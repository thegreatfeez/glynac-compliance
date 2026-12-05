"use client";

import { useState } from "react";
import { ArrowUp } from "lucide-react";
import { AttachmentPicker } from "./AttachmentPicker";
import { AttachmentChip } from "./AttachmentChip";
import type { Attachment } from "@/types/chat";

const MAX_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["pdf", "md", "txt", "json", "png", "jpg", "jpeg"];

export function ChatComposer({ onSend }: { onSend: (text: string, attachments: Attachment[]) => void }) {
  const [text, setText] = useState("");
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addFiles = (files: File[]) => {
    setError(null);
    const next: Attachment[] = [];
    for (const file of files) {
      const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
      if (!ALLOWED_TYPES.includes(extension)) {
        setError(`"${file.name}" has an unsupported file type.`);
        continue;
      }
      if (file.size > MAX_SIZE) {
        setError(`"${file.name}" exceeds the 5 MB demo limit.`);
        continue;
      }
      next.push({ id: crypto.randomUUID(), name: file.name, size: file.size, type: extension });
    }
    if (next.length) setAttachments((previous) => [...previous, ...next]);
  };

  const submit = () => {
    if (!text.trim() && attachments.length === 0) return;
    onSend(text.trim(), attachments);
    setText("");
    setAttachments([]);
    setError(null);
  };

  return (
    <div className="border-t border-line p-3">
      <div className="mx-auto max-w-3xl">
        {error && <p role="alert" className="mb-2 text-xs text-unfavorable">{error}</p>}
        {attachments.length > 0 && (
          <div className="mb-2 flex flex-wrap gap-1.5">
            {attachments.map((attachment) => (
              <AttachmentChip
                key={attachment.id}
                attachment={attachment}
                onRemove={() => setAttachments((previous) => previous.filter((a) => a.id !== attachment.id))}
              />
            ))}
          </div>
        )}
        <div
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            addFiles(Array.from(event.dataTransfer.files));
          }}
          className={`flex items-end gap-2 rounded-xl border border-line bg-panel p-2 ${
            dragging ? "border-accent ring-1 ring-accent" : ""
          }`}
        >
          <AttachmentPicker onPick={addFiles} />
          <textarea
            value={text}
            onChange={(event) => setText(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                submit();
              }
            }}
            placeholder="Ask about a compliance rule…"
            rows={1}
            className="min-h-11 flex-1 resize-none bg-transparent py-2.5 text-sm outline-none placeholder:text-muted"
          />
          <button
            type="button"
            onClick={submit}
            disabled={!text.trim() && attachments.length === 0}
            aria-label="Send message"
            className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent text-canvas disabled:opacity-40"
          >
            <ArrowUp size={18} />
          </button>
        </div>
        <p className="mt-1.5 text-center text-[11px] text-muted">
          Simulated assistant. Responses are mock data, not verified advice.
        </p>
      </div>
    </div>
  );
}
