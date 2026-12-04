"use client";

import { useEffect, useRef, useState } from "react";
import { FileText, MessageSquare, ShieldCheck, Workflow } from "lucide-react";
import { mockAuditEvents } from "@/data/mockAuditLogs";
import { mockUsers } from "@/data/mockUser";
import { useAuditLog } from "@/providers/AuditLogProvider";
import { auditModuleLabels, auditStatusLabels, type AuditModule, type AuditStatus } from "@/types/auditLog";
import ActivityLogFilters from "./ActivityLogFilters";

const updateIntervalMs = 10_000;
const userNames = new Map(mockUsers.map(({ id, name }) => [id, name]));
const timestampFormat = new Intl.DateTimeFormat("en-GB", {
    month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "UTC", timeZoneName: "short",
});
const moduleIcons = {
    admin: ShieldCheck,
    "data-room": FileText,
    chat: MessageSquare,
    "tree-editor": Workflow,
} satisfies Record<AuditModule, typeof ShieldCheck>;
const outcomeColors: Record<AuditStatus, string> = {
    success: "text-favorable",
    warning: "text-amber-300 [[data-theme=light]_&]:text-amber-800",
    failed: "text-unfavorable",
};

export default function ActivityLog() {
    const { entries, addEntry } = useAuditLog();
    const [search, setSearch] = useState("");
    const [module, setModule] = useState("");
    const [status, setStatus] = useState("");
    const [isLive, setIsLive] = useState(true);
    const eventIndex = useRef(0);

    useEffect(() => {
        if (!isLive) return;

        const timer = window.setInterval(() => {
            const event = mockAuditEvents[eventIndex.current % mockAuditEvents.length];
            eventIndex.current += 1;
            addEntry({ ...event, description: `Simulated: ${event.description}` });
        }, updateIntervalMs);
        return () => window.clearInterval(timer);
    }, [isLive, addEntry]);

    const query = search.trim().toLowerCase();
    const matches = entries.filter((entry) => {
        const searchable = [
            userNames.get(entry.userId), entry.action.replaceAll("-", " "),
            auditModuleLabels[entry.module], entry.description, entry.resourceId,
        ].join(" ").toLowerCase();
        return (!module || entry.module === module) && (!status || entry.status === status) && searchable.includes(query);
    });

    return (
        <section aria-labelledby="activity-log" className="space-y-4 border-t border-line pt-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 id="activity-log" className="font-semibold">Activity Log</h2>
                <div className="flex items-center gap-3 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-muted">
                        <span aria-hidden="true" className={`size-2 rounded-full ${isLive ? "bg-favorable" : "bg-muted"}`} />
                        {isLive ? "Simulated live" : "Paused"}
                    </span>
                    <button type="button" onClick={() => setIsLive(!isLive)} className="min-h-11 rounded-lg border border-line px-3 hover:bg-selection focus-visible:outline-2 focus-visible:outline-accent">
                        {isLive ? "Pause simulation" : "Resume simulation"}
                    </button>
                </div>
            </div>
            <ActivityLogFilters search={search} module={module} status={status} onSearch={setSearch} onModule={setModule} onStatus={setStatus} />
            {matches.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted">No activity matches your filters.</p>
            ) : (
                <div role="region" aria-label="Recent activity" tabIndex={0} className="max-h-96 overflow-auto rounded-md focus-visible:outline-2 focus-visible:outline-accent">
                    <ul className="divide-y divide-line">
                        {matches.map((entry) => {
                            const Icon = moduleIcons[entry.module];
                            return (
                                <li key={entry.id} className="flex items-start gap-3 py-3 text-sm">
                                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-selection text-accent">
                                        <Icon size={16} aria-hidden="true" />
                                    </span>
                                    <div className="flex min-w-0 flex-1 flex-wrap justify-between gap-x-4 gap-y-1">
                                        <div className="min-w-0 break-words">
                                            <p className="font-medium">{userNames.get(entry.userId) ?? entry.userId}</p>
                                            <p className="text-muted">{entry.description}</p>
                                            <p className="mt-1 text-xs text-muted">
                                                {auditModuleLabels[entry.module]} · <span className={outcomeColors[entry.status]}>{auditStatusLabels[entry.status]}</span>
                                            </p>
                                        </div>
                                        <time dateTime={entry.timestamp} className="shrink-0 font-mono text-xs tabular-nums text-muted">
                                            {timestampFormat.format(new Date(entry.timestamp))}
                                        </time>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            )}
        </section>
    );
}
