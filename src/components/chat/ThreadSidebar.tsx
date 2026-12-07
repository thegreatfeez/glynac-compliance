"use client";

import { useState } from "react";
import { Check, PanelLeftClose, PanelLeftOpen, Pencil, Pin, PinOff, Plus, Trash2, X } from "lucide-react";
import { useChatStore } from "@/store/chatStore";
import { groupThreads } from "@/lib/chat";
import type { Thread } from "@/types/chat";

export function ThreadSidebar() {
  const threads = useChatStore((state) => state.threads);
  const activeThreadId = useChatStore((state) => state.activeThreadId);
  const collapsed = useChatStore((state) => state.sidebarCollapsed);
  const selectThread = useChatStore((state) => state.selectThread);
  const createThread = useChatStore((state) => state.createThread);
  const togglePin = useChatStore((state) => state.togglePin);
  const renameThread = useChatStore((state) => state.renameThread);
  const deleteThread = useChatStore((state) => state.deleteThread);
  const toggleSidebar = useChatStore((state) => state.toggleSidebar);

  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [draft, setDraft] = useState("");

  if (collapsed) {
    return (
      <aside className="flex shrink-0 items-center gap-2 border-b border-line bg-sidebar p-2 lg:w-14 lg:flex-col lg:border-r lg:border-b-0 lg:py-3">
        <button
          type="button"
          onClick={toggleSidebar}
          aria-label="Expand threads"
          title="Expand threads"
          className="grid size-9 place-items-center rounded-md text-muted hover:bg-selection hover:text-ink"
        >
          <PanelLeftOpen size={18} />
        </button>
        <button
          type="button"
          onClick={createThread}
          aria-label="New chat"
          title="New chat"
          className="grid size-9 place-items-center rounded-md text-muted hover:bg-selection hover:text-ink"
        >
          <Plus size={18} />
        </button>
      </aside>
    );
  }

  const groups = groupThreads(threads);

  const startRename = (thread: Thread) => {
    setRenamingId(thread.id);
    setDraft(thread.title);
  };

  const commitRename = () => {
    if (renamingId) renameThread(renamingId, draft);
    setRenamingId(null);
  };

  return (
    <aside className="flex max-h-40 shrink-0 flex-col border-b border-line bg-sidebar lg:max-h-none lg:w-64 lg:border-r lg:border-b-0">
      <div className="flex items-center justify-between gap-2 border-b border-line px-3 py-3">
        <h2 className="text-sm font-semibold">Chats</h2>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={createThread}
            aria-label="New chat"
            title="New chat"
            className="grid size-8 place-items-center rounded-md text-muted hover:bg-selection hover:text-ink"
          >
            <Plus size={16} />
          </button>
          <button
            type="button"
            onClick={toggleSidebar}
            aria-label="Collapse threads"
            title="Collapse threads"
            className="grid size-8 place-items-center rounded-md text-muted hover:bg-selection hover:text-ink"
          >
            <PanelLeftClose size={16} />
          </button>
        </div>
      </div>

      <nav className="min-h-0 flex-1 overflow-y-auto p-2" aria-label="Chat threads">
        {threads.length === 0 && <p className="p-4 text-sm text-muted">No chats yet.</p>}
        {groups.map((group) => (
          <div key={group.label} className="mb-2">
            <p className="px-2 py-1 text-xs font-semibold uppercase tracking-wider text-muted">{group.label}</p>
            <ul className="space-y-0.5">
              {group.threads.map((thread) => {
                const active = thread.id === activeThreadId;
                return (
                  <li key={thread.id} className="group relative">
                    {renamingId === thread.id ? (
                      <div className="flex items-center gap-1 rounded-md bg-selection px-2 py-1">
                        <input
                          autoFocus
                          value={draft}
                          onChange={(event) => setDraft(event.target.value)}
                          onKeyDown={(event) => {
                            if (event.key === "Enter") commitRename();
                            if (event.key === "Escape") setRenamingId(null);
                          }}
                          className="min-h-8 w-full rounded-md border border-line bg-canvas px-2 text-sm focus-visible:outline-2 focus-visible:outline-accent"
                        />
                        <button type="button" onClick={commitRename} aria-label="Save name" className="grid size-7 shrink-0 place-items-center rounded-md text-muted hover:text-ink">
                          <Check size={14} />
                        </button>
                        <button type="button" onClick={() => setRenamingId(null)} aria-label="Cancel" className="grid size-7 shrink-0 place-items-center rounded-md text-muted hover:text-ink">
                          <X size={14} />
                        </button>
                      </div>
                    ) : (
                      <div
                        className={`flex items-center gap-1 rounded-md pr-1 ${
                          active ? "bg-selection text-ink" : "text-muted hover:bg-selection hover:text-ink"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => selectThread(thread.id)}
                          className="flex min-h-9 min-w-0 flex-1 items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm"
                        >
                          {thread.pinned && <Pin size={13} className="shrink-0 text-accent" />}
                          <span className="truncate">{thread.title}</span>
                        </button>
                        <div className="flex items-center motion-safe:transition-opacity [@media(hover:hover)]:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100">
                          <button
                            type="button"
                            onClick={() => togglePin(thread.id)}
                            aria-label={thread.pinned ? "Unpin thread" : "Pin thread"}
                            title={thread.pinned ? "Unpin" : "Pin"}
                            className="grid size-7 place-items-center rounded-md text-muted hover:text-ink"
                          >
                            {thread.pinned ? <PinOff size={13} /> : <Pin size={13} />}
                          </button>
                          <button
                            type="button"
                            onClick={() => startRename(thread)}
                            aria-label="Rename thread"
                            title="Rename"
                            className="grid size-7 place-items-center rounded-md text-muted hover:text-ink"
                          >
                            <Pencil size={13} />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteThread(thread.id)}
                            aria-label="Delete thread"
                            title="Delete"
                            className="grid size-7 place-items-center rounded-md text-muted hover:text-unfavorable"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
