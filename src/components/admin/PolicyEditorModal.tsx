"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { policySeverities, type ComplianceRule, type Severity } from "@/types/policy";

export default function PolicyEditorModal({ rule, rules, onSave, onClose }: {
    rule: ComplianceRule | null;
    rules: readonly ComplianceRule[];
    onSave: (rule: ComplianceRule) => void;
    onClose: () => void;
}) {
    const dialog = useRef<HTMLDialogElement>(null);
    const [error, setError] = useState("");

    useEffect(() => {
        dialog.current?.showModal();
    }, []);

    function save(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const ruleCode = String(form.get("ruleCode")).trim().toUpperCase();
        const name = String(form.get("name")).trim();
        const description = String(form.get("description")).trim();
        const consequence = String(form.get("consequence")).trim();

        if (!ruleCode || !name || !description || !consequence) {
            setError("Fill in the code, name, summary, and consequence.");
            return;
        }
        if (rules.some((item) => item.id !== rule?.id && item.ruleCode.toUpperCase() === ruleCode)) {
            setError("A rule already uses that code.");
            return;
        }

        const now = new Date().toISOString();
        onSave({
            ...rule,
            id: rule?.id ?? crypto.randomUUID(),
            ruleCode,
            name,
            description,
            consequence,
            severity: form.get("severity") as Severity,
            isActive: form.has("isActive"),
            category: rule?.category ?? "internal",
            createdAt: rule?.createdAt ?? now,
            updatedAt: now,
        });
        dialog.current?.close();
    }

    const inputClass = "min-h-11 w-full rounded-lg border border-line bg-canvas px-3 py-2 focus-visible:outline-2 focus-visible:outline-accent";
    return (
        <dialog ref={dialog} onClose={onClose} aria-labelledby="policy-editor-title" className="workspace-panel fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto p-5 text-ink backdrop:bg-black/60">
            <h2 id="policy-editor-title" className="text-lg font-semibold">{rule ? "Edit rule" : "Add internal rule"}</h2>
            <form onSubmit={save} className="mt-4 grid gap-3 text-sm">
                <label className="grid gap-1">Rule code
                    <input name="ruleCode" defaultValue={rule?.ruleCode} readOnly={rule?.category === "regulatory"} required className={inputClass} />
                </label>
                <label className="grid gap-1">Rule name
                    <input name="name" defaultValue={rule?.name} required className={inputClass} />
                </label>
                <label className="grid gap-1">What this rule means
                    <textarea name="description" defaultValue={rule?.description} required rows={3} className={inputClass} />
                </label>
                <label className="grid gap-1">What happens if it’s broken
                    <textarea name="consequence" defaultValue={rule?.consequence} required rows={3} className={inputClass} />
                </label>
                <label className="grid gap-1">Severity
                    <select name="severity" defaultValue={rule?.severity ?? "medium"} className={inputClass}>
                        {policySeverities.map((severity) => <option key={severity} value={severity}>{severity[0].toUpperCase() + severity.slice(1)}</option>)}
                    </select>
                </label>
                <label className="flex items-center gap-2">
                    <input type="checkbox" name="isActive" defaultChecked={rule?.isActive ?? true} />
                    Active
                </label>
                {error && <p role="alert" className="text-unfavorable">{error}</p>}
                <div className="flex justify-end gap-2">
                    <button type="button" onClick={() => dialog.current?.close()} className="min-h-11 rounded-lg border border-line px-3 hover:bg-selection">Cancel</button>
                    <button type="submit" className="min-h-11 rounded-lg bg-selection px-3 font-medium">Save rule</button>
                </div>
            </form>
        </dialog>
    );
}
