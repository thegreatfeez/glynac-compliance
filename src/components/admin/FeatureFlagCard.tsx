import { Activity, BrainCircuit, FileText, Search, ShieldCheck } from "lucide-react";
import ToggleSwitch from "@/components/shared/ToggleSwitch";
import type { FeatureFlag, FeatureFlagCategory } from "@/types/featureFlag";

const categories = {
    ai: { label: "Artificial Intelligence", icon: BrainCircuit },
    privacy: { label: "Security & Privacy", icon: ShieldCheck },
    compliance: { label: "Compliance", icon: Search },
    documents: { label: "Document Management", icon: FileText },
    monitoring: { label: "Monitoring", icon: Activity },
} satisfies Record<FeatureFlagCategory, { label: string; icon: typeof Activity }>;

export default function FeatureFlagCard({ flag, onToggle }: {
    flag: FeatureFlag;
    onToggle: () => void;
}) {
    const { label, icon: Icon } = categories[flag.category];

    return (
        <article className="rounded-xl border border-line p-3 sm:p-4">
            <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                    <Icon size={19} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                    <div>
                        <h2 className="text-sm font-semibold sm:text-base">{flag.name}</h2>
                        <p className="mt-0.5 text-xs text-muted">{label}</p>
                    </div>
                </div>
                <ToggleSwitch label={flag.name} checked={flag.isEnabled} onToggle={onToggle} />
            </div>
            <p className="mt-2 text-sm text-muted">{flag.description}</p>
            <p className={`mt-3 inline-flex items-center gap-1.5 text-xs ${flag.isEnabled ? "text-favorable" : "text-muted"}`}>
                <span aria-hidden="true" className="size-2 rounded-full bg-current" />
                {flag.isEnabled ? "Enabled" : "Disabled"}
            </p>
        </article>
    );
}
