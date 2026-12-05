import { FileText, X } from "lucide-react";
import type { Attachment } from "@/types/chat";

export function AttachmentChip({ attachment, onRemove }: { attachment: Attachment; onRemove?: () => void }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-2.5 py-1 text-xs text-muted">
      <FileText size={13} aria-hidden="true" />
      <span className="max-w-[160px] truncate">{attachment.name}</span>
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${attachment.name}`}
          className="text-muted hover:text-ink"
        >
          <X size={13} />
        </button>
      )}
    </span>
  );
}
