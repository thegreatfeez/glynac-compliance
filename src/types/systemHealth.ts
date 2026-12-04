export type DatabaseStatus = "connected" | "disconnected" | "degraded";

export type SystemHealth = {
    apiLatency: number; // Milliseconds
    databaseStatus: DatabaseStatus;
    errorRate: number; // Fraction of requests
    uptime: number; // Fraction of time available
    lastChecked: string;
};

export type LatencySample = {
    time: string;
    latency: number;
};
