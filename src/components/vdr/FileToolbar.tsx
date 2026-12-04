import { Search, Upload } from "lucide-react";

export type SortKey = "name" | "date" | "type" | "sensitivity";

type Props = {
  query: string;
  onQuery: (q: string) => void;
  sortKey: SortKey;
  onSort: (k: SortKey) => void;
  selectedCount?: number;
  onUpload?: () => void;
};

export function FileToolbar({ query, onQuery, sortKey, onSort, selectedCount = 0, onUpload }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <label className="relative min-w-[min(100%,12rem)] flex-1">
        <span className="sr-only">Search files</span>
        <Search size={16} aria-hidden="true" className="pointer-events-none absolute top-3.5 left-3 text-muted" />
        <input
          type="search"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="Search files…"
          className="min-h-11 w-full rounded-lg border border-line bg-canvas pr-3 pl-9 text-sm focus-visible:outline-2 focus-visible:outline-accent"
        />
      </label>
      <select
        aria-label="Sort files"
        value={sortKey}
        onChange={(e) => onSort(e.target.value as SortKey)}
        className="min-h-11 rounded-lg border border-line bg-canvas px-3 text-sm focus-visible:outline-2 focus-visible:outline-accent"
      >
        <option value="name">Name</option>
        <option value="date">Date</option>
        <option value="type">Type</option>
        <option value="sensitivity">Sensitivity</option>
      </select>
      {selectedCount > 0 && (
        <span role="status" className="inline-flex items-center rounded-full bg-selection px-2.5 py-1 text-xs font-medium">
          {selectedCount} selected
        </span>
      )}
      {onUpload && (
        <button
          type="button"
          onClick={onUpload}
          className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-selection px-3 text-sm font-medium hover:bg-canvas focus-visible:outline-2 focus-visible:outline-accent"
        >
          <Upload size={16} aria-hidden="true" />
          Upload
        </button>
      )}
    </div>
  );
}
