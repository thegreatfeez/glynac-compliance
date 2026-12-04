import type { FeatureFlag } from "@/types/featureFlag";
import { demoAdminId } from "./mockAuditLogs";

const initialUpdate = { updatedAt: "2026-12-04", updatedBy: demoAdminId };

export const mockFeatureFlags: readonly FeatureFlag[] = [
    {
        ...initialUpdate,
        id: "flag-01",
        key: "ai_substring_validation",
        name: "AI Substring Validation",
        description: "Check AI-generated text for words or patterns that the team wants to review.",
        category: "ai",
        isEnabled: true,
    },
    {
        ...initialUpdate,
        id: "flag-02",
        key: "pii_masking",
        name: "Presidio PII Masking",
        description: "Hide personal information such as names, email addresses, and phone numbers in documents and messages.",
        category: "privacy",
        isEnabled: true,
    },
    {
        ...initialUpdate,
        id: "flag-03",
        key: "precedent_lookup",
        name: "Precedent Lookup",
        description: "Look up past compliance cases or decisions that may help answer a new question.",
        category: "compliance",
        isEnabled: false,
    },
    {
        ...initialUpdate,
        id: "flag-04",
        key: "document_preview",
        name: "Document Preview",
        description: "Let users open a preview of a file directly in the Data Room.",
        category: "documents",
        isEnabled: true,
    },
    {
        ...initialUpdate,
        id: "flag-05",
        key: "audit_logging",
        name: "Audit Logging",
        description: "Configure whether workspace activity is recorded for review.",
        category: "monitoring",
        isEnabled: true,
    },
    {
        ...initialUpdate,
        id: "flag-06",
        key: "ai_response_streaming",
        name: "AI Response Streaming",
        description: "Show each part of an AI answer as it becomes available.",
        category: "ai",
        isEnabled: false,
    },
];
