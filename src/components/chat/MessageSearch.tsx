"use client";

import { ChevronDown, ChevronUp, Search, X } from "lucide-react";

type Props = {
  query: string;
  onQuery: (query: string) => void;
  count: number;
  index: number;
  onPrev: () => void;
  onNext: () => void;
};

export function MessageSearch({ query, onQuery, count, index, onPrev, onNext }: Props) {
  return (
    <div className="flex items-center gap-1">
      <label className="relative">
        <span className="sr-only">Search messages</span>
        <Search size={14} aria-hidden="true" className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted" />
        <input
          type="search"
          value={query}
          onChange={(event) => onQuery(event.target.value)}
          placeholder="Search"
          className="min-h-9 w-44 rounded-lg border border-line bg-canvas pl-8 pr-7 text-sm focus-visible:outline-2 focus-visible:outline-accent"
        />
        {query && (
          <button
            type="button"
            onClick={() => onQuery("")}
            aria-label="Clear search"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
          >
            <X size={14} />
          </button>
        )}
      </label>
      {query.trim() && count === 0 && <span role="status" className="text-xs text-muted">No matches</span>}
      {query && count > 0 && (
        <div className="flex items-center gap-0.5 text-xs text-muted">
          <span className="px-1 tabular-nums">
            {index + 1}/{count}
          </span>
          <button type="button" onClick={onPrev} aria-label="Previous match" className="grid size-7 place-items-center rounded-md hover:bg-selection hover:text-ink">
            <ChevronUp size={14} />
          </button>
          <button type="button" onClick={onNext} aria-label="Next match" className="grid size-7 place-items-center rounded-md hover:bg-selection hover:text-ink">
            <ChevronDown size={14} />
          </button>
        </div>
      )}
    </div>
  );
}
