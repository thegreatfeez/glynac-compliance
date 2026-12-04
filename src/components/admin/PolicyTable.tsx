import { Fragment, useState } from "react";
import { ChevronDown, Pencil } from "lucide-react";
import type { ComplianceRule, Severity } from "@/types/policy";

const severityStyles: Record<Severity, string> = {
    low: "text-favorable",
    medium: "text-amber-300 [[data-theme=light]_&]:text-amber-800",
    high: "text-orange-300 [[data-theme=light]_&]:text-orange-800",
    critical: "text-unfavorable",
};

export default function PolicyTable({ rules, onToggle, onEdit }: {
    rules: readonly ComplianceRule[];
    onToggle: (id: string) => void;
    onEdit: (rule: ComplianceRule) => void;
}) {
    const [openRuleId, setOpenRuleId] = useState<string | null>(null);

    return (
        <div role="region" aria-label="Compliance rules" tabIndex={0} className="overflow-x-auto rounded-lg focus-visible:outline-2 focus-visible:outline-accent">
            <table className="w-full text-left text-sm">
                <thead className="border-b border-line text-muted">
                    <tr>
                        <th scope="col" className="w-full px-2 py-3 font-medium">Rule</th>
                        <th scope="col" className="px-2 py-3 font-medium">Severity</th>
                        <th scope="col" className="px-2 py-3 font-medium">Active</th>
                        <th scope="col" className="px-2 py-3 font-medium">Edit</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-line">
                    {rules.length === 0 && <tr><td colSpan={4} className="py-8 text-center text-muted">No matching rules.</td></tr>}
                    {rules.map((rule) => {
                        const isOpen = openRuleId === rule.id;
                        const detailsId = `details-${rule.id}`;
                        return (
                            <Fragment key={rule.id}>
                                <tr>
                                    <th scope="row" className="px-2 py-2 font-medium">
                                        <button
                                            type="button"
                                            aria-expanded={isOpen}
                                            aria-controls={detailsId}
                                            onClick={() => setOpenRuleId(isOpen ? null : rule.id)}
                                            className="flex min-h-11 w-full items-center gap-2 rounded-md text-left hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
                                        >
                                            <ChevronDown size={16} aria-hidden="true" className={`shrink-0 text-muted ${isOpen ? "rotate-180" : ""}`} />
                                            <span className="min-w-0 break-words">
                                                {rule.ruleCode}
                                                <span className="block font-normal text-muted">{rule.name}</span>
                                            </span>
                                        </button>
                                    </th>
                                    <td className={`px-2 py-2 capitalize ${severityStyles[rule.severity]}`}>{rule.severity}</td>
                                    <td className="px-2 py-2">
                                        <button
                                            type="button"
                                            role="switch"
                                            aria-label={`Enable ${rule.ruleCode}`}
                                            aria-checked={rule.isActive}
                                            onClick={() => onToggle(rule.id)}
                                            className="group inline-flex h-11 w-11 items-center rounded-md focus-visible:outline-2 focus-visible:outline-accent"
                                        >
                                            <span aria-hidden="true" className="flex h-6 w-11 items-center rounded-full bg-line p-1 group-aria-checked:bg-favorable">
                                                <span className="size-4 rounded-full bg-ink group-aria-checked:translate-x-5 group-aria-checked:bg-panel" />
                                            </span>
                                        </button>
                                    </td>
                                    <td className="px-2 py-2">
                                        <button type="button" aria-label={`Edit ${rule.ruleCode}`} onClick={() => onEdit(rule)} className="grid size-11 place-items-center rounded-md text-muted hover:bg-selection focus-visible:outline-2 focus-visible:outline-accent">
                                            <Pencil size={16} aria-hidden="true" />
                                        </button>
                                    </td>
                                </tr>
                                <tr id={detailsId} hidden={!isOpen}>
                                    <td colSpan={4} className="bg-canvas/50 px-4 py-4 sm:px-8">
                                        <dl className="max-w-3xl space-y-3">
                                            <div>
                                                <dt className="font-medium">What this rule means</dt>
                                                <dd className="mt-1 text-muted">{rule.description}</dd>
                                            </div>
                                            <div>
                                                <dt className="font-medium">What happens if it’s broken</dt>
                                                <dd className="mt-1 text-muted">{rule.consequence}</dd>
                                            </div>
                                        </dl>
                                        {rule.sourceUrl ? (
                                            <a href={rule.sourceUrl} target="_blank" rel="noreferrer" className="mt-3 inline-block text-accent underline underline-offset-4">Official source</a>
                                        ) : <p className="mt-3 text-xs text-muted">Illustrative internal policy</p>}
                                    </td>
                                </tr>
                            </Fragment>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
