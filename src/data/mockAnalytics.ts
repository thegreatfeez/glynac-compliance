import type { AnalyticsData } from "@/types/analytics";

export const mockAnalyticsData: AnalyticsData = {
    metrics: [
        {
            label: "Total Documents Reviewed",
            value: 2480,
            iconKey: "documents",
            percentageChange: 12.5,
            trend: "up",
            isPositive: true,
        },
        {
            label: "Compliance Violations Flagged",
            value: 126,
            iconKey: "violations",
            percentageChange: -4.2,
            trend: "down",
            isPositive: true,
        },
        {
            label: "Pass Rate",
            value: 0.949,
            format: "percent",
            iconKey: "pass-rate",
            percentageChange: 2.1,
            trend: "up",
            isPositive: true,
        },
        {
            label: "Average Review Time",
            value: 17280,
            format: "duration",
            iconKey: "review-time",
            percentageChange: -8.3,
            trend: "down",
            isPositive: true,
        },
    ],
    lastUpdated: new Date(),
};
