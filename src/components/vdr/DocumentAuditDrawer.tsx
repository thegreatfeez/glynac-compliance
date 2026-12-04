import { mockUsers } from "@/data/mockUser";
import { useAuditLog } from "@/providers/AuditLogProvider";
import type { DocFile } from "@/types/document";
import { Modal } from "./Modal";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium", timeStyle: "short", timeZone: "UTC",
});

export function DocumentAuditDrawer({ file, onClose }: { file: DocFile; onClose: () => void }) {
  const { entries } = useAuditLog();
  const history = entries
    .filter((entry) => entry.module === "data-room" && entry.resourceId === file.id)
    .sort((a, b) => b.timestamp.localeCompare(a.timestamp));

  return (
    <Modal title="Document activity" onClose={onClose} drawer>
      <p className="mb-4 text-sm text-muted [overflow-wrap:anywhere]">{file.name}</p>
      {history.length === 0 ? <p className="text-sm text-muted">No activity recorded.</p> : (
        <ol className="divide-y divide-line border-y border-line">
          {history.map((entry) => {
            const name = mockUsers.find((user) => user.id === entry.userId)?.name ?? "Unknown user";
            const initials = name.split(" ").slice(0, 2).map((part) => part[0]).join("");
            return (
              <li key={entry.id} className="flex items-start gap-3 py-4 text-sm">
                <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-selection text-xs font-semibold text-accent">
                  {initials}
                </span>
                <div className="min-w-0 [overflow-wrap:anywhere]">
                  <p className="font-semibold capitalize">{entry.action.replaceAll("-", " ")}</p>
                  <p className="mt-0.5 text-muted">{entry.description}</p>
                  <p className="mt-1 text-xs text-muted">
                    {name} · <time dateTime={entry.timestamp}>{dateFormat.format(new Date(entry.timestamp))} UTC</time>
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </Modal>
  );
}
