"use client";
import { useMemo } from "react";
import { File, FileCode, FileText, Pencil } from "lucide-react";
import { sensitivities, type DocFile, type FolderNode, type Sensitivity } from "@/types/document";
import type { SortKey } from "./FileToolbar";

export const sensitivityStyles: Record<Sensitivity, string> = {
  Public: "bg-selection text-accent",
  Restricted: "bg-unfavorable/10 text-unfavorable",
  Confidential: "bg-amber-500/10 text-amber-300 [[data-theme=light]_&]:text-amber-800",
  "Internal Only": "bg-favorable/10 text-favorable",
};

const typeIcons = {
  pdf: FileText,
  md: FileText,
  txt: FileText,
  image: File,
  json: FileCode,
  other: File,
} satisfies Record<DocFile["type"], typeof FileText>;

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  year: "numeric", month: "short", day: "numeric", timeZone: "UTC",
});

type Props = {
  files: DocFile[];
  folders: FolderNode[];
  folderId: string;
  query: string;
  sortKey: SortKey;
  selectedIds?: string[];
  onToggle?: (id: string) => void;
  previewId?: string;
  previewEnabled?: boolean;
  onPreview: (id: string) => void;
  onRename?: (id: string) => void;
};

export function FileExplorer({
  files, folders, folderId, query, sortKey,
  selectedIds = [], onToggle, onRename, previewId, previewEnabled = true, onPreview,
}: Props) {
  const q = query.trim().toLowerCase();
  const searching = q.length > 0;
  const folderNames = new Map(folders.map((f) => [f.id, f.name]));

  const visible = useMemo(() => {
    const pool = searching ? files : files.filter((f) => f.folderId === folderId);
    const filtered = pool.filter((f) => f.name.toLowerCase().includes(q));
    return [...filtered].sort((a, b) => {
      switch (sortKey) {
        case "date": return b.updatedAt.localeCompare(a.updatedAt); // newest first
        case "type": return a.type.localeCompare(b.type);
        case "sensitivity": return sensitivities.indexOf(a.sensitivity) - sensitivities.indexOf(b.sensitivity);
        default: return a.name.localeCompare(b.name);
      }
    });
  }, [files, folderId, searching, q, sortKey]);

  if (!searching && !files.some((f) => f.folderId === folderId))
    return <p className="p-6 text-center text-sm text-muted">This folder is empty.</p>;
  if (visible.length === 0)
    return <p className="p-6 text-center text-sm text-muted">No files match “{query}”.</p>;

  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,13rem),1fr))] gap-3">
      {visible.map((f) => {
        const Icon = typeIcons[f.type];
        const selected = selectedIds.includes(f.id);
        const folderName = folderNames.get(f.folderId);
        return (
          <article
            key={f.id}
            className={`rounded-xl border p-4 transition-colors ${selected ? "border-accent ring-1 ring-accent" : "border-line"}`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="grid size-9 place-items-center rounded-lg bg-selection text-accent">
                <Icon size={18} aria-hidden="true" />
              </span>
              <div className="flex items-center gap-1">
                <label className="grid size-10 cursor-pointer place-items-center rounded-md hover:bg-selection">
                  <input
                    type="checkbox"
                    checked={selected}
                    onChange={() => onToggle?.(f.id)}
                    aria-label={`Select ${f.name}`}
                    className="size-4 accent-accent"
                  />
                </label>
                {onRename && (
                  <button type="button" onClick={() => onRename(f.id)} aria-label={`Rename ${f.name}`}
                    className="grid size-10 place-items-center rounded-md text-muted hover:bg-selection hover:text-ink focus-visible:outline-2 focus-visible:outline-accent">
                    <Pencil size={14} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
            <button
              type="button"
              id={`vdr-file-${f.id}`}
              disabled={!previewEnabled}
              aria-pressed={previewId === f.id}
              onClick={() => onPreview(f.id)}
              className="mt-2 block min-h-10 w-full rounded-sm text-left font-medium [overflow-wrap:anywhere] enabled:hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
            >
              {f.name}
            </button>
            <p className="text-xs text-muted [overflow-wrap:anywhere]">
              {searching && folderName ? `${folderName} · ` : ""}
              Updated {dateFormat.format(new Date(f.updatedAt))} · {f.type.toUpperCase()}
            </p>
            <span className={`mt-3 inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${sensitivityStyles[f.sensitivity]}`}>
              {f.sensitivity}
            </span>
          </article>
        );
      })}
    </div>
  );
}
