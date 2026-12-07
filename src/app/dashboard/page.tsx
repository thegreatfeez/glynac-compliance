"use client";

import Link from "next/link";
import { Activity, ArrowRight, FileWarning } from "lucide-react";
import { useAuditLog } from "@/providers/AuditLogProvider";
import { useDocumentStore } from "@/store/documentStore";
import { auditModuleLabels, auditStatusLabels } from "@/types/auditLog";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "UTC",
});
const countFormat = new Intl.NumberFormat("en-GB");

export default function DashboardPage() {
  const files = useDocumentStore((state) => state.files);
  const folders = useDocumentStore((state) => state.folders);
  const { entries } = useAuditLog();
  const flagged = files.filter((file) => file.flaggedText);
  const recent = entries.slice(0, 5);

  return (
    <main className="workspace-page">
      <h1 className="workspace-title">Compliance workspace</h1>
      <p className="mt-1 text-sm text-muted">Review flagged documents and follow activity across the workspace.</p>

      <div className="mt-6 grid items-start gap-4 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <section aria-labelledby="flagged-documents" className="workspace-panel min-w-0">
          <div className="flex flex-wrap items-center gap-3 border-b border-line px-4 py-4 sm:px-5">
            <FileWarning size={20} className="shrink-0 text-unfavorable" aria-hidden="true" />
            <h2 id="flagged-documents" className="font-semibold">Flagged for review</h2>
            <span className="rounded-full bg-canvas px-2.5 py-1 text-xs text-muted">
              {countFormat.format(flagged.length)} {flagged.length === 1 ? "document" : "documents"}
            </span>
          </div>
          {flagged.length ? (
            <ul className="divide-y divide-line">
              {flagged.map((file) => (
                <li key={file.id}>
                  <Link href={{ pathname: "/data-room", query: { document: file.id } }}
                    className="flex items-center gap-3 px-4 py-4 transition-colors hover:bg-selection/50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent sm:px-5">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold [overflow-wrap:anywhere]">{file.name}</p>
                      <p className="mt-1 text-xs text-muted">{folders.find((folder) => folder.id === file.folderId)?.name ?? "Data Room"} · {file.sensitivity}</p>
                      <p className="mt-2 border-l-2 border-unfavorable/60 pl-3 text-sm leading-relaxed text-muted [overflow-wrap:anywhere]">“{file.flaggedText}”</p>
                    </div>
                    <ArrowRight size={17} className="shrink-0 text-accent" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : <p className="px-5 py-6 text-sm text-muted">No documents have flagged passages.</p>}
        </section>

        <section aria-labelledby="recent-activity" className="workspace-panel min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3 sm:px-5">
            <div className="flex items-center gap-3">
              <Activity size={20} className="shrink-0 text-accent" aria-hidden="true" />
              <h2 id="recent-activity" className="font-semibold">Recent activity</h2>
            </div>
            <Link href="/admin/system" className="inline-flex min-h-10 items-center gap-1.5 rounded text-sm text-accent hover:underline focus-visible:outline-2 focus-visible:outline-accent">
              Activity log <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
          {recent.length ? (
            <ol className="divide-y divide-line">
              {recent.map((entry) => (
                <li key={entry.id} className="px-4 py-3 sm:px-5">
                  <p className="text-sm font-medium [overflow-wrap:anywhere]">{entry.description}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted">
                    <span>{auditModuleLabels[entry.module]}</span>
                    <time dateTime={entry.timestamp}>{dateFormat.format(new Date(entry.timestamp))} UTC</time>
                    {entry.status !== "success" && <span className="text-unfavorable">{auditStatusLabels[entry.status]}</span>}
                  </div>
                </li>
              ))}
            </ol>
          ) : <p className="px-5 py-6 text-sm text-muted">No activity recorded yet.</p>}
        </section>
      </div>
    </main>
  );
}
