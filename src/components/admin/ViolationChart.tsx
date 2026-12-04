"use client";

import { useState } from "react";
import { Pie, PieChart, ResponsiveContainer, Sector } from "recharts";
import type { ViolationDistribution } from "@/types/analytics";

interface ViolationChartProps {
    data: ViolationDistribution[];
}

const colors = ["#4b83ce", "#39834f", "#c15d34", "#d5a137"];
const countFormatter = new Intl.NumberFormat("en-US");
const percentFormatter = new Intl.NumberFormat("en-US", {
    style: "percent",
    maximumFractionDigits: 1,
});

export default function ViolationChart({ data }: ViolationChartProps) {
    const [hoveredRule, setHoveredRule] = useState<string | null>(null);
    const [selectedRule, setSelectedRule] = useState<string | null>(null);
    const slices = data.filter(({ count }) => count > 0).map((item, index) => ({
        ...item,
        fill: colors[index % colors.length],
    }));
    const total = slices.reduce((sum, { count }) => sum + count, 0);
    const activeSlice = slices.find(({ rule }) => rule === (hoveredRule ?? selectedRule));

    function toggleRule(rule: string) {
        setSelectedRule((selected) => selected === rule ? null : rule);
    }

    if (!total) {
        return <p className="mt-4 text-sm text-muted">No flagged violations.</p>;
    }

    return (
        <>
            <div className="relative mx-auto mt-4 h-64 w-full max-w-md sm:h-80" aria-hidden="true">
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                    <PieChart accessibilityLayer={false}>
                        <Pie
                            data={slices}
                            dataKey="count"
                            nameKey="rule"
                            innerRadius="57%"
                            outerRadius="90%"
                            startAngle={90}
                            endAngle={-270}
                            stroke="var(--color-panel)"
                            strokeWidth={2}
                            rootTabIndex={-1}
                            isAnimationActive={false}
                            onMouseEnter={(_, index) => setHoveredRule(slices[index].rule)}
                            onMouseLeave={() => setHoveredRule(null)}
                            onClick={(_, index) => toggleRule(slices[index].rule)}
                            shape={({ index, ...sector }) => (
                                <Sector
                                    {...sector}
                                    className="cursor-pointer"
                                    opacity={activeSlice && activeSlice !== slices[index] ? 0.4 : 1}
                                />
                            )}
                        />
                    </PieChart>
                </ResponsiveContainer>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="font-mono text-2xl font-semibold tabular-nums">
                        {countFormatter.format(activeSlice?.count ?? total)}
                    </span>
                    <span className="text-xs text-muted">{activeSlice?.rule ?? "Flagged violations"}</span>
                    {activeSlice && (
                        <span className="mt-1 font-mono text-xs tabular-nums text-muted">
                            {percentFormatter.format(activeSlice.count / total)}
                        </span>
                    )}
                </div>
            </div>
            <ul className="mt-2 flex flex-wrap justify-center gap-2" aria-label="Violation breakdown by rule">
                {slices.map(({ rule, count, fill }) => (
                    <li key={rule}>
                        <button
                            type="button"
                            aria-pressed={selectedRule === rule}
                            aria-label={`${rule}, ${countFormatter.format(count)} violations, ${percentFormatter.format(count / total)} of total`}
                            onClick={() => toggleRule(rule)}
                            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-transparent px-3 text-sm hover:bg-selection focus-visible:outline-2 focus-visible:outline-accent aria-pressed:border-line aria-pressed:bg-selection"
                        >
                            <span className="size-2.5 rounded-full" style={{ backgroundColor: fill }} />
                            {rule}
                            <span className="font-mono tabular-nums">
                                {countFormatter.format(count)}
                            </span>
                            <span className="font-mono tabular-nums text-muted">
                                ({percentFormatter.format(count / total)})
                            </span>
                        </button>
                    </li>
                ))}
            </ul>
            <p className="mt-4 text-xs text-muted">Illustrative dataset</p>
        </>
    );
}
