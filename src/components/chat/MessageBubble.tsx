"use client";

import { useState } from "react";
import { Bot, User } from "lucide-react";
import { useChatStore } from "@/store/chatStore";
import type { Message } from "@/types/chat";
import { MarkdownMessage } from "./MarkdownMessage";
import { CitationPill } from "./CitationPill";
import { AttachmentChip } from "./AttachmentChip";
import { MessageActions } from "./MessageActions";

const citationPattern = /(\[\[cite:[^\]]+\]\])/g;

function AssistantContent({ content, streaming }: { content: string; streaming?: boolean }) {
  const parts = content.split(citationPattern);
  return (
    <div className="text-sm">
      {parts.map((part, index) => {
        const match = part.match(/^\[\[cite:([^\]]+)\]\]$/);
        if (match) return <CitationPill key={index} citationId={match[1]} />;
        return part ? <MarkdownMessage key={index} content={part} /> : null;
      })}
      {streaming && (
        <span aria-hidden="true" className="ml-1 inline-block h-4 w-2 animate-pulse bg-accent align-text-bottom" />
      )}
    </div>
  );
}

export function MessageBubble({
  message,
  isMatch,
  isActiveMatch,
}: {
  message: Message;
  isMatch?: boolean;
  isActiveMatch?: boolean;
}) {
  const activeThreadId = useChatStore((state) => state.activeThreadId);
  const editPrompt = useChatStore((state) => state.editPrompt);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(message.content);

  const isUser = message.role === "user";

  const commitEdit = () => {
    if (activeThreadId) editPrompt(activeThreadId, message.id, draft);
    setEditing(false);
  };

  return (
    <div
      id={`message-${message.id}`}
      className={`flex gap-3 ${isUser ? "flex-row-reverse" : ""} ${
        isActiveMatch ? "rounded-lg ring-2 ring-accent" : isMatch ? "rounded-lg ring-1 ring-line" : ""
      }`}
    >
      <span
        className={`grid size-8 shrink-0 place-items-center rounded-full ${
          isUser ? "bg-selection text-accent" : "bg-accent/15 text-accent"
        }`}
      >
        {isUser ? <User size={16} /> : <Bot size={16} />}
      </span>

      <div className={`min-w-0 max-w-[80%] flex flex-col ${isUser ? "items-end" : "items-start"}`}>
        {editing ? (
          <div className="w-full space-y-2">
            <textarea
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              className="min-h-20 w-full rounded-lg border border-line bg-canvas p-2 text-sm focus-visible:outline-2 focus-visible:outline-accent"
            />
            <div className="flex gap-2">
              <button type="button" onClick={commitEdit} className="rounded-lg bg-selection px-3 py-1.5 text-xs font-medium">
                Save & regenerate
              </button>
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="rounded-lg border border-line px-3 py-1.5 text-xs hover:bg-selection"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className={`rounded-xl border border-line p-3 ${isUser ? "bg-selection/40" : "bg-panel"}`}>
              {message.attachments && message.attachments.length > 0 && (
                <div className="mb-2 flex flex-wrap gap-1.5">
                  {message.attachments.map((attachment) => (
                    <AttachmentChip key={attachment.id} attachment={attachment} />
                  ))}
                </div>
              )}
              {isUser ? (
                <p className="whitespace-pre-wrap break-words text-sm">{message.content}</p>
              ) : (
                <AssistantContent content={message.content} streaming={message.isStreaming} />
              )}
            </div>
            {!message.isStreaming && (
              <MessageActions
                threadId={activeThreadId}
                message={message}
                onEdit={
                  isUser
                    ? () => {
                        setDraft(message.content);
                        setEditing(true);
                      }
                    : undefined
                }
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
