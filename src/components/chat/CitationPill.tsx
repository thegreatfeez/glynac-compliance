"use client";

import { useState } from "react";
import { mockCitations } from "@/data/mockCitations";
import { CitationPopover } from "./CitationPopover";

export function CitationPill({ citationId }: { citationId: string }) {
  const citation = mockCitations[citationId];
  const [open, setOpen] = useState(false);

  if (!citation) {
    return <span className="rounded bg-selection px-1.5 py-0.5 text-xs text-muted">[{citationId}]</span>;
  }

  return (
    <span className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="inline-flex items-center rounded-full border border-line bg-canvas px-2 py-0.5 text-xs text-accent hover:bg-selection"
      >
        {citation.label}
      </button>
      {open && <CitationPopover citation={citation} onClose={() => setOpen(false)} />}
    </span>
  );
}
