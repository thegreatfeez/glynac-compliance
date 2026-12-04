export const policySeverities = ["low", "medium", "high", "critical"] as const;
export type Severity = (typeof policySeverities)[number];
export type PolicyCategory = "regulatory" | "internal";

export type ComplianceRule = {
    id: string;
    ruleCode: string;
    name: string;
    description: string;
    consequence: string;
    severity: Severity;
    isActive: boolean;
    category: PolicyCategory;
    sourceUrl?: string;
    createdAt: string;
    updatedAt: string;
};
