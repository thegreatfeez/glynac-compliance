"use client";

import { useMemo, useState } from "react";
import { MessageSquarePlus } from "lucide-react";
import { useChatStore } from "@/store/chatStore";
import { ThreadSidebar } from "@/components/chat/ThreadSidebar";
import { MessageFeed } from "@/components/chat/MessageFeed";
import { ChatComposer } from "@/components/chat/ChatComposer";
import { MessageSearch } from "@/components/chat/MessageSearch";
import { useChatStream } from "@/hooks/useChatStream";
import { useAuditLog } from "@/providers/AuditLogProvider";
import { demoAdminId } from "@/data/mockAuditLogs";
import type { Attachment } from "@/types/chat";

export default function ChatPage() {
  const activeThreadId = useChatStore((state) => state.activeThreadId);
  const threads = useChatStore((state) => state.threads);
  const sendMessage = useChatStore((state) => state.sendMessage);
  const createThread = useChatStore((state) => state.createThread);

  const [searchQuery, setSearchQuery] = useState("");
  const [matchIndex, setMatchIndex] = useState(0);

  const { addEntry } = useAuditLog();
  useChatStream(activeThreadId);

  const thread = activeThreadId ? threads.find((t) => t.id === activeThreadId) : undefined;
  const messages = thread?.messages ?? [];

  const matchingIds = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query || !thread) return [];
    return thread.messages.filter((m) => m.content.toLowerCase().includes(query)).map((m) => m.id);
  }, [thread, searchQuery]);

  const activeMatchId = matchingIds[matchIndex] ?? null;

  const send = (text: string, attachments: Attachment[] = []) => {
    if (!activeThreadId || (!text.trim() && !attachments.length)) return;
    sendMessage(activeThreadId, text.trim() || "Review the attached documents.", attachments);
    addEntry({
      module: "chat", userId: demoAdminId, action: "created", status: "success",
      resourceId: activeThreadId, description: attachments.some((attachment) => attachment.documentId)
        ? "Sent a chat message with a Data Room sample."
        : "Sent a chat message.",
    });
  };

  const goNext = () => setMatchIndex((index) => (matchingIds.length ? (index + 1) % matchingIds.length : 0));
  const goPrev = () => setMatchIndex((index) => (matchingIds.length ? (index - 1 + matchingIds.length) % matchingIds.length : 0));

  return (
    <main className="flex h-[max(36rem,calc(100dvh-4rem))] min-h-0 flex-col overflow-hidden lg:flex-row">
      <ThreadSidebar />

      {activeThreadId ? (
        <section className="flex min-h-0 min-w-0 flex-1 flex-col">
          <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
            <h1 className="truncate text-sm font-semibold">{thread?.title ?? "AI Assistant"}</h1>
            <MessageSearch
              query={searchQuery}
              onQuery={(query) => {
                setSearchQuery(query);
                setMatchIndex(0);
              }}
              count={matchingIds.length}
              index={matchIndex}
              onPrev={goPrev}
              onNext={goNext}
            />
          </header>
          <MessageFeed
            messages={messages}
            matchingIds={matchingIds}
            activeMatchId={activeMatchId}
            onPrompt={send}
          />
          <ChatComposer key={activeThreadId} onSend={send} />
        </section>
      ) : (
        <section className="flex min-w-0 flex-1 items-center justify-center p-6">
          <div className="text-center">
            <p className="text-sm text-muted">No conversations yet.</p>
            <button
              type="button"
              onClick={createThread}
              className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg bg-selection px-3 text-sm font-medium hover:bg-canvas"
            >
              <MessageSquarePlus size={16} aria-hidden="true" />
              New chat
            </button>
          </div>
        </section>
      )}
    </main>
  );
}
