export const auditModuleLabels = {
    admin: "Admin Panel",
    "data-room": "Data Room",
    chat: "AI Assistant",
    "tree-editor": "Tree Editor",
} as const;

export const auditStatusLabels = {
    success: "Success",
    warning: "Warning",
    failed: "Failed",
} as const;

export type AuditModule = keyof typeof auditModuleLabels;
export type AuditStatus = keyof typeof auditStatusLabels;
export type AuditAction = "created" | "updated" | "deleted" | "viewed" | "uploaded" | "downloaded" | "flagged" | "permission-changed";

export type AuditLog = {
    id: string;
    userId: string;
    action: AuditAction;
    module: AuditModule;
    description: string;
    timestamp: string;
    status: AuditStatus;
    resourceId?: string;
};
