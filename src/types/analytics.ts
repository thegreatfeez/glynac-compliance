
export type AnalyticsMetric = {
    label: string;
    value: number;
    // Percent values are ratios, and duration values are in seconds.
    format?: 'percent' | 'duration';
    iconKey?: 'documents' | 'violations' | 'pass-rate' | 'review-time';
    percentageChange?: number;
    trend?: 'up' | 'down' | 'flat';
    isPositive: boolean;
};

export type AnalyticsData = {
    metrics: AnalyticsMetric[];
    lastUpdated: Date;
};

export type ReviewTrend = {
    month: string;
    reviewed: number;
    violations: number;
}

export type ViolationDistribution = {
    rule: string;
    count: number;
};
