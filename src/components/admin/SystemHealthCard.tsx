import type { LucideIcon } from "lucide-react";

export default function SystemHealthCard({ label, value, detail, icon: Icon, tone = "neutral" }: {
    label: string;
    value: string;
    detail: string;
    icon: LucideIcon;
    tone?: "neutral" | "healthy" | "warning" | "error";
}) {
    const valueColors = {
        neutral: "text-ink",
        healthy: "text-favorable",
        warning: "text-amber-300 [[data-theme=light]_&]:text-amber-800",
        error: "text-unfavorable",
    };

    return (
        <div className="min-w-0 rounded-xl border border-line p-3 sm:p-4">
            <Icon aria-hidden="true" size={18} className="mb-2 text-accent" />
            <dt className="text-sm text-muted">{label}</dt>
            <dd className={`mt-1 break-words font-mono text-lg font-semibold tabular-nums sm:text-xl ${valueColors[tone]}`}>{value}</dd>
            <dd className="mt-2 text-xs text-muted">{detail}</dd>
        </div>
    );
}
