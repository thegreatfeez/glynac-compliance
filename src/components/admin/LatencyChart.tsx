"use client";

import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { LatencySample } from "@/types/systemHealth";

const latencyFormatter = new Intl.NumberFormat("en-US", {
    style: "unit",
    unit: "millisecond",
});

function formatLatency(value: number) {
    return Number.isFinite(value) ? latencyFormatter.format(value) : "--";
}

export default function LatencyChart({ data }: { data: LatencySample[] }) {
    return (
        <div className="mt-4 h-56 min-w-0 text-xs tabular-nums sm:h-72">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <LineChart data={data} margin={{ top: 8, right: 12, bottom: 4 }}>
                    <CartesianGrid vertical={false} stroke="var(--color-line)" strokeDasharray="3 3" />
                    <XAxis dataKey="time" axisLine={false} tickLine={false} tickMargin={8} tick={{ fill: "var(--color-muted)" }} padding={{ left: 8, right: 8 }} />
                    <YAxis axisLine={false} tickLine={false} width={60} domain={["auto", "auto"]} tickFormatter={formatLatency} tick={{ fill: "var(--color-muted)" }} />
                    <Tooltip
                        formatter={(value) => value == null ? "--" : formatLatency(Number(value))}
                        contentStyle={{ backgroundColor: "var(--color-panel)", border: "1px solid var(--color-line)", borderRadius: 8 }}
                        labelStyle={{ color: "var(--color-ink)" }}
                    />
                    <Line dataKey="latency" name="Response time" type="linear" stroke="var(--color-accent)" strokeWidth={2} dot={{ r: 3 }} isAnimationActive={false} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}
