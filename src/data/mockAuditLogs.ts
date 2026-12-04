import type { AuditLog } from "@/types/auditLog";

export const demoAdminId = "user-01";

export const mockAuditEvents: Omit<AuditLog, "id" | "timestamp">[] = [
    { userId: demoAdminId, action: "permission-changed", module: "admin", description: "Updated a user’s permissions.", status: "success", resourceId: "user-03" },
    { userId: "user-02", action: "uploaded", module: "data-room", description: "Uploaded an investment agreement.", status: "success", resourceId: "doc-01" },
    { userId: "user-06", action: "updated", module: "admin", description: "Updated the DISC-09 risk disclosure rule.", status: "success", resourceId: "policy-03" },
    { userId: "user-03", action: "created", module: "chat", description: "Started a compliance chat thread.", status: "success", resourceId: "thread-01" },
    { userId: "user-04", action: "viewed", module: "tree-editor", description: "Opened a rule tree with an unlinked node.", status: "warning", resourceId: "tree-01" },
    { userId: "user-09", action: "downloaded", module: "data-room", description: "Could not download a restricted document.", status: "failed", resourceId: "doc-02" },
];

export const mockAuditLogs: AuditLog[] = mockAuditEvents.map((event, index) => ({
    ...event,
    id: `sample-${index + 1}`,
    timestamp: `2026-12-03T13:${String(59 - index * 3).padStart(2, "0")}:00Z`,
}));
