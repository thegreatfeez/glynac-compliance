import { ChevronRight } from "lucide-react";
import type { FolderNode } from "@/types/document";

function getPath(folders: FolderNode[], id: string): FolderNode[] {
  const path: FolderNode[] = [];
  let current = folders.find((f) => f.id === id);
  while (current) {
    path.unshift(current);
    const parentId: string | null = current.parentId;
    current = parentId ? folders.find((f) => f.id === parentId) : undefined;
  }
  return path;
}

export function Breadcrumbs({
  folders, selectedId, onSelect,
}: { folders: FolderNode[]; selectedId: string; onSelect: (id: string) => void }) {
  const path = getPath(folders, selectedId);
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm">
      {path.map((f, i) => {
        const isLast = i === path.length - 1;
        return (
          <span key={f.id} className="flex min-w-0 items-center gap-1">
            {i > 0 && <ChevronRight size={14} aria-hidden="true" className="shrink-0 text-muted" />}
            {isLast ? (
              <span aria-current="location" className="font-medium text-ink [overflow-wrap:anywhere]">{f.name}</span>
            ) : (
              <button
                type="button"
                onClick={() => onSelect(f.id)}
                className="text-left text-muted [overflow-wrap:anywhere] hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
              >
                {f.name}
              </button>
            )}
          </span>
        );
      })}
    </nav>
  );
}
