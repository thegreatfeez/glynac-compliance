"use client";

import type { ReviewTrend } from "@/types/analytics";
import {
    CartesianGrid,
    Legend,
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

interface ReviewTrendChartProps {
    data: ReviewTrend[];
}

const countFormatter = new Intl.NumberFormat("en-US");

function formatCount(value: number | string) {
    const count = Number(value);
    return Number.isFinite(count) ? countFormatter.format(count) : "--";
}

export default function ReviewTrendChart({ data }: ReviewTrendChartProps) {
    return (
        <div className="mt-4 h-64 min-w-0 w-full text-xs tabular-nums sm:h-96">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <LineChart data={data} margin={{ top: 12, right: 12, bottom: 4 }}>
                    <CartesianGrid vertical={false} stroke="var(--color-line)" strokeDasharray="3 3" />
                    <XAxis
                        dataKey="month"
                        tickFormatter={(month: string) => month.slice(0, 3)}
                        tick={{ fill: "var(--color-muted)" }}
                        tickMargin={8}
                        axisLine={false}
                        tickLine={false}
                        padding={{ left: 6, right: 6 }}
                    />
                    <YAxis
                        allowDecimals={false}
                        tickFormatter={formatCount}
                        tick={{ fill: "var(--color-muted)", fontFamily: "var(--font-mono)" }}
                        width={46}
                        axisLine={false}
                        tickLine={false}
                    />
                    <Tooltip
                        formatter={(value) => value == null ? "--" : formatCount(Number(value))}
                        cursor={{ stroke: "var(--color-line)" }}
                        contentStyle={{
                            backgroundColor: "var(--color-panel)",
                            border: "1px solid var(--color-line)",
                            borderRadius: 8,
                        }}
                        labelStyle={{ color: "var(--color-ink)" }}
                    />
                    <Legend iconType="circle" iconSize={8} wrapperStyle={{ paddingTop: 12 }} />
                    <Line
                        dataKey="reviewed"
                        name="Documents reviewed"
                        stroke="var(--color-accent)"
                        strokeWidth={2}
                        dot={{ r: 3, fill: "var(--color-accent)" }}
                        isAnimationActive={false}
                    />
                    <Line
                        dataKey="violations"
                        name="Violations flagged"
                        stroke="var(--color-favorable)"
                        strokeWidth={2}
                        dot={{ r: 3, fill: "var(--color-favorable)" }}
                        isAnimationActive={false}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}
