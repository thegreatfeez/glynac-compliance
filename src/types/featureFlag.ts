export type FeatureFlagCategory = "ai" | "privacy" | "compliance" | "documents" | "monitoring";

export type FeatureFlag = {
    id: string;
    key: string;
    name: string;
    description: string;
    isEnabled: boolean;
    category: FeatureFlagCategory;
    updatedAt: string;
    updatedBy: string;
};
