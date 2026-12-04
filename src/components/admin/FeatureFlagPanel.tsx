"use client";

import { useState } from "react";
import { demoAdminId } from "@/data/mockAuditLogs";
import { useAuditLog } from "@/providers/AuditLogProvider";
import { toggleFeatureFlag, useFeatureFlags } from "@/store/featureFlagStore";
import FeatureFlagCard from "./FeatureFlagCard";

const number = new Intl.NumberFormat("en-US");

export default function FeatureFlagPanel() {
    const flags = useFeatureFlags();
    const { addEntry } = useAuditLog();
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const enabledCount = flags.filter((flag) => flag.isEnabled).length;
    const summary = [
        { label: "Total flags", count: flags.length },
        { label: "Enabled", count: enabledCount, tone: "text-favorable" },
        { label: "Disabled", count: flags.length - enabledCount },
    ];

    function changeFlag(key: string) {
        const flag = toggleFeatureFlag(key, demoAdminId);
        if (!flag) {
            setMessage("");
            setError("Your browser couldn’t save this setting. The switch was left unchanged.");
            return;
        }

        const description = `${flag.isEnabled ? "Enabled" : "Disabled"} ${flag.name}.`;
        addEntry({ userId: demoAdminId, action: "updated", module: "admin", description, status: "success", resourceId: flag.id });
        setError("");
        setMessage(description);
    }

    return (
        <section className="workspace-panel min-w-0 space-y-5 p-4 sm:p-6" aria-labelledby="feature-flags">
            <header>
                <h1 id="feature-flags" className="workspace-title">Feature Flags</h1>
                <p className="mt-1 text-sm text-muted">These demo settings are saved in this browser.</p>
            </header>
            <dl className="grid grid-cols-3 gap-2">
                {summary.map(({ label, count, tone }) => (
                    <div key={label} className="rounded-lg border border-line p-2 sm:p-4">
                        <dt className="text-xs text-muted sm:text-sm">{label}</dt>
                        <dd className={`mt-1 font-mono text-xl font-semibold tabular-nums ${tone ?? ""}`}>{number.format(count)}</dd>
                    </div>
                ))}
            </dl>
            <p role="status" className="sr-only">{message}</p>
            {error && <p role="alert" className="text-sm text-unfavorable">{error}</p>}
            <div className="grid gap-3">
                {flags.map((flag) => <FeatureFlagCard key={flag.id} flag={flag} onToggle={() => changeFlag(flag.key)} />)}
            </div>
        </section>
    );
}
