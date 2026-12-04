import type { UserPermissions, UserRole } from "@/types/user";

export const rolePermissions: Record<UserRole, UserPermissions> = {
    admin: {
        "data-room": ["read", "write", "approve", "admin"],
        chat: ["read", "write", "approve", "admin"],
        "tree-editor": ["read", "write", "approve", "admin"],
        admin: ["read", "write", "approve", "admin"],
    },
    "compliance-officer": {
        "data-room": ["read", "write", "approve"],
        chat: ["read", "write"],
        "tree-editor": ["read", "write", "approve"],
        admin: ["read"],
    },
    advisor: {
        "data-room": ["read", "write"],
        chat: ["read", "write"],
        "tree-editor": ["read"],
    },
    auditor: {
        "data-room": ["read"],
        "tree-editor": ["read"],
        admin: ["read"],
    },
};
