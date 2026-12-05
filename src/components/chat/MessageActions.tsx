"use client";

import { useState } from "react";
import { Check, Copy, Pencil, RefreshCw, ThumbsDown, ThumbsUp } from "lucide-react";
import { useChatStore } from "@/store/chatStore";
import type { Message } from "@/types/chat";

const iconButton =
  "grid size-7 place-items-center rounded-md text-muted hover:bg-selection hover:text-ink focus-visible:outline-2 focus-visible:outline-accent";

export function MessageActions({
  threadId,
  message,
  onEdit,
}: {
  threadId: string | null;
  message: Message;
  onEdit?: () => void;
}) {
  const setFeedback = useChatStore((state) => state.setFeedback);
  const regenerate = useChatStore((state) => state.regenerate);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="mt-1 flex items-center gap-0.5">
      <button type="button" onClick={copy} aria-label="Copy message" title="Copy" className={iconButton}>
        {copied ? <Check size={14} /> : <Copy size={14} />}
      </button>
      {message.role === "assistant" && threadId && (
        <>
          <button
            type="button"
            onClick={() => regenerate(threadId, message.id)}
            aria-label="Regenerate response"
            title="Regenerate"
            className={iconButton}
          >
            <RefreshCw size={14} />
          </button>
          <button
            type="button"
            onClick={() => setFeedback(threadId, message.id, message.feedback === "up" ? null : "up")}
            aria-label="Good response"
            title="Good response"
            className={`${iconButton} ${message.feedback === "up" ? "text-favorable" : ""}`}
          >
            <ThumbsUp size={14} />
          </button>
          <button
            type="button"
            onClick={() => setFeedback(threadId, message.id, message.feedback === "down" ? null : "down")}
            aria-label="Poor response"
            title="Poor response"
            className={`${iconButton} ${message.feedback === "down" ? "text-unfavorable" : ""}`}
          >
            <ThumbsDown size={14} />
          </button>
        </>
      )}
      {message.role === "user" && onEdit && (
        <button type="button" onClick={onEdit} aria-label="Edit prompt" title="Edit prompt" className={iconButton}>
          <Pencil size={14} />
        </button>
      )}
    </div>
  );
}
