export type UserRole = "admin" | "compliance-officer" | "advisor" | "auditor";

export type UserStatus = "active" | "pending" | "suspended";

export type PermissionAction = "read" | "write" | "approve" | "admin";

export type PermissionModule = "data-room" | "chat" | "tree-editor" | "admin";

// Each module lists its granted actions. An omitted module has no grants.
export type UserPermissions = Partial<Record<PermissionModule, PermissionAction[]>>;

export type User = {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    status: UserStatus;
    avatar?: string;
    createdAt: string;
    permissions: UserPermissions;
};
