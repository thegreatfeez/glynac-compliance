import type { LatencySample, SystemHealth } from "@/types/systemHealth";

export const mockSystemHealth: SystemHealth = {
    apiLatency: 124,
    databaseStatus: "connected",
    errorRate: 0.0002,
    uptime: 0.9998,
    lastChecked: "2026-12-03T14:00:00Z",
};

export const mockLatencyHistory: LatencySample[] = [
    { time: "08:00", latency: 110 },
    { time: "09:00", latency: 135 },
    { time: "10:00", latency: 120 },
    { time: "11:00", latency: 170 },
    { time: "12:00", latency: 142 },
    { time: "13:00", latency: 115 },
    { time: "14:00", latency: mockSystemHealth.apiLatency },
];
