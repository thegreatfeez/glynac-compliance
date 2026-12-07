import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Attachment, Feedback, Message, Thread } from "@/types/chat";
import { mockThreads } from "@/data/mockChats";

interface ChatState {
  threads: Thread[];
  activeThreadId: string | null;
  sidebarCollapsed: boolean;
  createThread: () => void;
  selectThread: (id: string) => void;
  togglePin: (id: string) => void;
  renameThread: (id: string, title: string) => void;
  deleteThread: (id: string) => void;
  toggleSidebar: () => void;
  sendMessage: (threadId: string, content: string, attachments: Attachment[]) => string;
  appendChunk: (threadId: string, messageId: string, chunk: string) => void;
  finishStream: (threadId: string, messageId: string) => void;
  setFeedback: (threadId: string, messageId: string, feedback: Feedback | null) => void;
  regenerate: (threadId: string, messageId: string) => void;
  editPrompt: (threadId: string, messageId: string, content: string) => string | null;
}

const emptyAssistantMessage = (): Message => ({
  id: crypto.randomUUID(),
  role: "assistant",
  content: "",
  createdAt: Date.now(),
  isStreaming: true,
});

async function requestThreadTitle(content: string): Promise<string | undefined> {
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ titleFor: content }),
    });
    if (!response.ok || response.status === 204) return;
    const { title } = (await response.json()) as { title?: unknown };
    if (typeof title === "string" && title.trim()) return title.trim();
  } catch {
    // Keep the numbered title when the naming request cannot finish.
  }
}

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      threads: mockThreads,
      activeThreadId: mockThreads.length > 0 ? mockThreads[0].id : null,
      sidebarCollapsed: false,

      createThread: () =>
        set((state) => {
          const titles = new Set(state.threads.map((thread) => thread.title.toLowerCase()));
          let number = 1;
          while (titles.has(`chat ${number}`)) number += 1;

          const now = Date.now();
          const newThread: Thread = {
            id: crypto.randomUUID(),
            title: `Chat ${number}`,
            needsTitle: true,
            pinned: false,
            messages: [],
            createdAt: now,
            updatedAt: now,
          };
          return {
            threads: [newThread, ...state.threads],
            activeThreadId: newThread.id,
          };
        }),

      selectThread: (id) => set({ activeThreadId: id }),

      togglePin: (id) =>
        set((state) => ({
          threads: state.threads.map((t) =>
            t.id === id ? { ...t, pinned: !t.pinned } : t
          ),
        })),

      renameThread: (id, title) => {
        const trimmed = title.trim();
        if (!trimmed) return;
        set((state) => ({
          threads: state.threads.map((t) =>
            t.id === id ? { ...t, title: trimmed, needsTitle: false } : t
          ),
        }));
      },

      deleteThread: (id) =>
        set((state) => {
          const remaining = state.threads.filter((t) => t.id !== id);
          const wasActive = state.activeThreadId === id;
          return {
            threads: remaining,
            activeThreadId: wasActive
              ? remaining[0]?.id ?? null
              : state.activeThreadId,
          };
        }),

      toggleSidebar: () =>
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

      sendMessage: (threadId, content, attachments) => {
        const now = Date.now();
        const userMessage: Message = {
          id: crypto.randomUUID(),
          role: "user",
          content,
          attachments: attachments.length > 0 ? attachments : undefined,
          createdAt: now,
        };
        const assistantMessage = emptyAssistantMessage();
        const thread = get().threads.find((item) => item.id === threadId);
        const shouldName = thread?.needsTitle && thread.messages.length === 0;
        set((state) => ({
          threads: state.threads.map((t) =>
            t.id === threadId
              ? {
                  ...t,
                  messages: [...t.messages, userMessage, assistantMessage],
                  updatedAt: now,
                }
              : t
          ),
        }));
        if (shouldName) {
          void requestThreadTitle(content).then((title) => {
            if (!title) return;
            set((state) => ({
              threads: state.threads.map((item) =>
                item.id === threadId && item.needsTitle && item.messages[0]?.id === userMessage.id
                  && item.messages[0].content === content
                  ? { ...item, title, needsTitle: false }
                  : item,
              ),
            }));
          });
        }

        return assistantMessage.id;
      },

      appendChunk: (threadId, messageId, chunk) =>
        set((state) => ({
          threads: state.threads.map((t) =>
            t.id === threadId
              ? {
                  ...t,
                  messages: t.messages.map((m) =>
                    m.id === messageId ? { ...m, content: m.content + chunk } : m
                  ),
                }
              : t
          ),
        })),

      finishStream: (threadId, messageId) =>
        set((state) => ({
          threads: state.threads.map((t) =>
            t.id === threadId
              ? {
                  ...t,
                  updatedAt: Date.now(),
                  messages: t.messages.map((m) =>
                    m.id === messageId ? { ...m, isStreaming: false } : m
                  ),
                }
              : t
          ),
        })),

      setFeedback: (threadId, messageId, feedback) =>
        set((state) => ({
          threads: state.threads.map((t) =>
            t.id === threadId
              ? {
                  ...t,
                  messages: t.messages.map((m) =>
                    m.id === messageId ? { ...m, feedback } : m
                  ),
                }
              : t
          ),
        })),

      regenerate: (threadId, messageId) =>
        set((state) => ({
          threads: state.threads.map((t) =>
            t.id === threadId
              ? {
                  ...t,
                  updatedAt: Date.now(),
                  messages: t.messages.map((m) =>
                    m.id === messageId
                      ? { ...m, content: "", feedback: null, isStreaming: true }
                      : m
                  ),
                }
              : t
          ),
        })),

      editPrompt: (threadId, messageId, content) => {
        const trimmed = content.trim();
        if (!trimmed) return null;
        const assistantMessage = emptyAssistantMessage();
        set((state) => ({
          threads: state.threads.map((t) => {
            if (t.id !== threadId) return t;
            const index = t.messages.findIndex((m) => m.id === messageId);
            if (index === -1) return t;
            const updated = t.messages.slice(0, index + 1).map((m) =>
              m.id === messageId ? { ...m, content: trimmed } : m
            );
            return {
              ...t,
              messages: [...updated, assistantMessage],
              updatedAt: Date.now(),
            };
          }),
        }));
        return assistantMessage.id;
      },
    }),
    {
      name: "chat-store-v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        threads: state.threads.map((t) => ({
          ...t,
          messages: t.messages.map((m) => ({
            id: m.id,
            role: m.role,
            content: m.content,
            createdAt: m.createdAt,
            attachments: m.attachments,
            feedback: m.feedback,
          })),
        })),
        activeThreadId: state.activeThreadId,
        sidebarCollapsed: state.sidebarCollapsed,
      }),
    }
  )
);
