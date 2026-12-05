"use client";

import { useRef } from "react";
import { Paperclip } from "lucide-react";

export function AttachmentPicker({ onPick }: { onPick: (files: File[]) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        aria-label="Attach files"
        title="Attach files"
        className="grid size-9 shrink-0 place-items-center rounded-md text-muted hover:bg-selection hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
      >
        <Paperclip size={18} />
      </button>
      <input
        ref={inputRef}
        type="file"
        multiple
        className="sr-only"
        onChange={(event) => {
          onPick(Array.from(event.target.files ?? []));
          event.target.value = "";
        }}
      />
    </>
  );
}
