import type { AnalyticsData, ReviewTrend, ViolationDistribution } from "@/types/analytics";

export const mockViolationDistribution: ViolationDistribution[] = [
    { rule: "FINRA-2210", count: 45 },
    { rule: "SEC-17a-4", count: 32 },
    { rule: "DISC-09", count: 28 },
    { rule: "Other", count: 21 },
];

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
            value: mockViolationDistribution.reduce((total, { count }) => total + count, 0),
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

export const mockReviewTrends: ReviewTrend[] = [
    { month: "January", reviewed: 240, violations: 32 },
    { month: "February", reviewed: 310, violations: 28 },
    { month: "March", reviewed: 280, violations: 22 },
    { month: "April", reviewed: 420, violations: 18 },
    { month: "May", reviewed: 530, violations: 14 },
    { month: "June", reviewed: 700, violations: 12 },
];
