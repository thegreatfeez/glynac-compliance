"use client";

import { useEffect, useRef } from "react";
import { ExternalLink, X } from "lucide-react";
import type { Citation } from "@/types/chat";

export function CitationPopover({ citation, onClose }: { citation: Citation; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (ref.current && !ref.current.parentElement?.contains(event.target as Node)) onClose();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        ref.current?.parentElement?.querySelector("button")?.focus();
        onClose();
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      ref={ref}
      role="dialog"
      aria-label={`Reference for ${citation.source}`}
      className="absolute left-0 top-full z-30 mt-2 w-[min(18rem,calc(100vw-5rem))] rounded-xl border border-line bg-panel p-3 text-left shadow-xl"
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-semibold">{citation.source}</p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="grid size-6 shrink-0 place-items-center rounded-md text-muted hover:bg-selection hover:text-ink"
        >
          <X size={14} />
        </button>
      </div>
      <p className="mt-1.5 text-xs text-muted">“{citation.excerpt}”</p>
      <a
        href={citation.link}
        target="_blank"
        rel="noreferrer"
        className="mt-2 inline-flex items-center gap-1 text-xs text-accent hover:underline"
      >
        View source <ExternalLink size={12} />
      </a>
      <p className="mt-2 text-[10px] text-muted">Simulated excerpt for demonstration only.</p>
    </div>
  );
}
