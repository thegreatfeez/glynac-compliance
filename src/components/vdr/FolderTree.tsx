"use client";
import { useState } from "react";
import { ChevronRight, Pencil } from "lucide-react";
import type { FolderNode } from "@/types/document";

type Props = {
  folders: FolderNode[];
  selectedId: string;
  onSelect: (id: string) => void;
  onRename?: (id: string) => void;
};

export function FolderTree({ folders, selectedId, onSelect, onRename }: Props) {
  const [open, setOpen] = useState<Set<string>>(new Set(["root"]));

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });

  const renderLevel = (parentId: string | null, depth: number) =>
    folders
      .filter((f) => f.parentId === parentId)
      .map((f) => {
        const hasChildren = folders.some((c) => c.parentId === f.id);
        const isSelected = selectedId === f.id;
        const isOpen = open.has(f.id);
        return (
          <li key={f.id}>
            <div
              style={{ paddingLeft: Math.min(depth, 5) * 12 }}
              className={`flex items-center gap-1 rounded-md text-sm ${isSelected ? "bg-selection font-medium text-ink" : "text-muted"}`}
            >
              {hasChildren ? (
                <button
                  type="button"
                  onClick={() => toggle(f.id)}
                  aria-expanded={isOpen}
                  aria-label={`${isOpen ? "Collapse" : "Expand"} ${f.name}`}
                  className="grid size-8 shrink-0 place-items-center rounded-md hover:bg-selection hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
                >
                  <ChevronRight size={16} aria-hidden="true" className={`motion-safe:transition-transform ${isOpen ? "rotate-90" : ""}`} />
                </button>
              ) : (
                <span className="w-8 shrink-0" />
              )}
              <button
                type="button"
                onClick={() => onSelect(f.id)}
                aria-current={isSelected ? "true" : undefined}
                className="min-h-10 min-w-0 flex-1 [overflow-wrap:anywhere] rounded-md px-2 py-1.5 text-left hover:bg-selection hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
              >
                {f.name}
              </button>
              {onRename && (
                <button
                  type="button"
                  onClick={() => onRename(f.id)}
                  aria-label={`Rename ${f.name}`}
                  className="grid size-8 shrink-0 place-items-center rounded-md text-muted hover:bg-selection hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
                >
                  <Pencil size={14} aria-hidden="true" />
                </button>
              )}
            </div>
            {hasChildren && isOpen && (
              <ul>{renderLevel(f.id, depth + 1)}</ul>
            )}
          </li>
        );
      });

  return <ul className="space-y-0.5">{renderLevel(null, 0)}</ul>;
}
