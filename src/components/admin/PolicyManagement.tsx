"use client";

import { demoAdminId } from "@/data/mockAuditLogs";
import { useAuditLog } from "@/providers/AuditLogProvider";

import { useState } from "react";
import { Plus, Search } from "lucide-react";
import { policySeverities, type ComplianceRule } from "@/types/policy";
import PolicyEditorModal from "./PolicyEditorModal";
import PolicyTable from "./PolicyTable";

const number = new Intl.NumberFormat("en-US");

export default function PolicyManagement({ initialRules }: { initialRules: readonly ComplianceRule[] }) {
    const { addEntry } = useAuditLog();
    const [rules, setRules] = useState(initialRules);
    const [search, setSearch] = useState("");
    const [severity, setSeverity] = useState("");
    const [editor, setEditor] = useState<{ rule: ComplianceRule | null } | null>(null);
    const query = search.trim().toLowerCase();
    const matches = rules.filter((rule) => (
        (!severity || rule.severity === severity) &&
        `${rule.ruleCode} ${rule.name}`.toLowerCase().includes(query)
    ));
    const summaries = [
        ["Total rules", rules.length],
        ["Active rules", rules.filter((rule) => rule.isActive).length],
        ["Critical rules", rules.filter((rule) => rule.severity === "critical").length],
    ] as const;

    function saveRule(rule: ComplianceRule) {
        addEntry({
            userId: demoAdminId,
            action: editor?.rule ? "updated" : "created",
            module: "admin",
            description: editor?.rule ? `Updated rule ${rule.ruleCode}.` : `Added rule ${rule.ruleCode}.`,
            status: "success",
            resourceId: rule.id,
        });
        if (editor?.rule) {
            setRules((previous) => previous.map((existing) => existing.id === rule.id ? rule : existing));
        } else {
            setRules((previous) => [rule, ...previous]);
            setSearch("");
            setSeverity("");
        }
    }

    function toggleRule(id: string) {
        const selected = rules.find((rule) => rule.id === id);
        if (!selected) return;

        addEntry({
            userId: demoAdminId,
            action: "updated",
            module: "admin",
            description: `${selected.isActive ? "Disabled" : "Enabled"} rule ${selected.ruleCode}.`,
            status: "success",
            resourceId: id,
        });
        const updatedAt = new Date().toISOString();
        setRules((previous) => previous.map((rule) => rule.id === id ? { ...rule, isActive: !rule.isActive, updatedAt } : rule));
    }

    return (
        <section className="workspace-panel min-w-0 space-y-5 p-4 sm:p-6" aria-labelledby="compliance-policies">
            <header className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <h1 id="compliance-policies" className="workspace-title">Compliance Policies</h1>
                    <p className="mt-1 text-sm text-muted">Manage the rules used in this demo.</p>
                </div>
                <button type="button" onClick={() => setEditor({ rule: null })} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-selection px-3 text-sm font-medium hover:bg-canvas focus-visible:outline-2 focus-visible:outline-accent">
                    <Plus size={16} aria-hidden="true" /> Add rule
                </button>
            </header>
            <dl className="grid grid-cols-3 gap-2">
                {summaries.map(([label, count]) => (
                    <div key={label} className="rounded-lg border border-line p-2 sm:p-4">
                        <dt className="text-xs text-muted sm:text-sm">{label}</dt>
                        <dd className="mt-1 font-mono text-xl font-semibold tabular-nums">{number.format(count)}</dd>
                    </div>
                ))}
            </dl>
            <div className="flex flex-wrap gap-2">
                <label className="relative w-full sm:w-auto sm:flex-1">
                    <span className="sr-only">Search rules</span>
                    <Search size={16} aria-hidden="true" className="pointer-events-none absolute top-3.5 left-3 text-muted" />
                    <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by rule name or code" className="min-h-11 w-full rounded-lg border border-line bg-canvas pr-3 pl-9 text-sm focus-visible:outline-2 focus-visible:outline-accent" />
                </label>
                <select aria-label="Filter by severity" value={severity} onChange={(event) => setSeverity(event.target.value)} className="min-h-11 rounded-lg border border-line bg-canvas px-3 text-sm focus-visible:outline-2 focus-visible:outline-accent">
                    <option value="">All severities</option>
                    {policySeverities.map((value) => <option key={value} value={value}>{value[0].toUpperCase() + value.slice(1)}</option>)}
                </select>
            </div>
            <PolicyTable rules={matches} onToggle={toggleRule} onEdit={(rule) => setEditor({ rule })} />
            {editor && <PolicyEditorModal rule={editor.rule} rules={rules} onSave={saveRule} onClose={() => setEditor(null)} />}
        </section>
    );
}
