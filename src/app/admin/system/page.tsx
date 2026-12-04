import { Activity, ArrowLeft, CircleCheck, Database, Server, TriangleAlert } from "lucide-react";
import Link from "next/link";
import ActivityLog from "@/components/admin/ActivityLog";
import LatencyChart from "@/components/admin/LatencyChart";
import SystemHealthCard from "@/components/admin/SystemHealthCard";
import { mockLatencyHistory, mockSystemHealth } from "@/data/mockSystemHealth";

const milliseconds = new Intl.NumberFormat("en-US", { style: "unit", unit: "millisecond" });
const percentage = new Intl.NumberFormat("en-US", { style: "percent", maximumFractionDigits: 2 });
const dateTime = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium", timeStyle: "short", timeZone: "UTC",
});
const databaseStates = {
    connected: { label: "Connected", tone: "healthy", detail: "Responding to checks" },
    degraded: { label: "Degraded", tone: "warning", detail: "Connection is unstable" },
    disconnected: { label: "Disconnected", tone: "error", detail: "Unable to reach the database" },
} as const;

export default function SystemHealthPage() {
    const health = mockSystemHealth;
    const database = databaseStates[health.databaseStatus];
    const operational = health.databaseStatus === "connected";
    const StatusIcon = operational ? CircleCheck : TriangleAlert;

    return (
        <main className="workspace-page">
            <Link href="/admin" className="mb-4 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm text-muted hover:bg-selection hover:text-ink focus-visible:outline-2 focus-visible:outline-accent">
                <ArrowLeft size={16} aria-hidden="true" />
                Admin Panel
            </Link>
            <section className="workspace-panel min-w-0 space-y-5 p-4 sm:p-6" aria-labelledby="system-health">
                <header className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                        <h1 id="system-health" className="workspace-title">System Health</h1>
                        <p className="mt-1 text-sm text-muted">Simulated platform performance and availability.</p>
                    </div>
                    <span className={`inline-flex items-center gap-1.5 text-sm ${operational ? "text-favorable" : "text-unfavorable"}`}>
                        <StatusIcon aria-hidden="true" size={16} />
                        {operational ? "Operational" : "Service issue"}
                    </span>
                </header>
                <dl className="grid grid-cols-2 gap-3">
                    <SystemHealthCard label="API Latency" value={milliseconds.format(health.apiLatency)} detail="Latest response time" icon={Activity} />
                    <SystemHealthCard label="Database Connection" value={database.label} detail={database.detail} icon={Database} tone={database.tone} />
                    <SystemHealthCard label="Error Rate" value={percentage.format(health.errorRate)} detail="Share of requests that failed" icon={TriangleAlert} />
                    <SystemHealthCard label="System Uptime" value={percentage.format(health.uptime)} detail="Last 30 days" icon={Server} />
                </dl>
                <p className="text-xs text-muted">
                    Last checked <time dateTime={health.lastChecked}>{dateTime.format(new Date(health.lastChecked))} UTC</time>
                </p>
                <section aria-labelledby="response-time" className="border-t border-line pt-5">
                    <h2 id="response-time" className="font-semibold">API Response Time</h2>
                    <p className="mt-1 text-xs text-muted">Hourly response times in UTC</p>
                    <LatencyChart data={mockLatencyHistory} />
                </section>
                <ActivityLog />
            </section>
        </main>
    );
}
