import { ArrowDown, ArrowRight, ArrowUp, CircleCheck, Clock, FileText, TriangleAlert } from "lucide-react";
import type { AnalyticsMetric } from "@/types/analytics";

const metricIcons = {
    documents: FileText,
    violations: TriangleAlert,
    "pass-rate": CircleCheck,
    "review-time": Clock,
};

const trendIcons = {
    up: ArrowUp,
    down: ArrowDown,
    flat: ArrowRight,
};

const valueFormatter = new Intl.NumberFormat("en-US");
const percentFormatter = new Intl.NumberFormat("en-US", {
    style: "percent",
    maximumFractionDigits: 2,
});
const hoursFormatter = new Intl.NumberFormat("en-US", {
    style: "unit",
    unit: "hour",
    maximumFractionDigits: 2,
});
const changeFormatter = new Intl.NumberFormat("en-US", {
    style: "percent",
    maximumFractionDigits: 2,
    signDisplay: "exceptZero",
});

interface MetricCardProps {
    metric: AnalyticsMetric;
}

function formatValue(value: number, format: AnalyticsMetric["format"]) {
    if (!Number.isFinite(value)) return "--";
    if (format === "percent") return percentFormatter.format(value);
    if (format === "duration") return hoursFormatter.format(value / 3600);
    return valueFormatter.format(value);
}

export default function MetricCard({ metric }: MetricCardProps) {
    const { label, value, format, iconKey, percentageChange, trend, isPositive } = metric;
    const Icon = iconKey ? metricIcons[iconKey] : undefined;
    const TrendIcon = trend ? trendIcons[trend] : undefined;
    const trendColor = isPositive ? "text-favorable" : "text-unfavorable";

    return (
        <article className="workspace-panel flex min-w-0 flex-col p-4">
            <div className="flex flex-1 items-start justify-between gap-2">
                <h3 className="text-sm font-medium text-muted">{label}</h3>
                {Icon && <Icon size={18} aria-hidden="true" className="shrink-0 text-accent" />}
            </div>
            <div className="mt-3">
                <p className="font-mono text-2xl leading-tight font-semibold tracking-tight tabular-nums">
                    {formatValue(value, format)}
                </p>
                {percentageChange !== undefined && (
                    Number.isFinite(percentageChange) ? (
                        <span className={`mt-2 inline-flex items-center gap-1 font-mono text-xs tabular-nums ${trendColor}`}>
                            <span className="sr-only">{isPositive ? "Favorable change" : "Unfavorable change"}: </span>
                            {TrendIcon && <TrendIcon size={16} aria-hidden="true" />}
                            {changeFormatter.format(percentageChange / 100)}
                        </span>
                    ) : "--"
                )}
            </div>
        </article>
    );
}
