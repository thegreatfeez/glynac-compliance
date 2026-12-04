import type { User } from "@/types/user";
import { rolePermissions } from "./rolePermission";

const userRecords: Omit<User, "email" | "permissions">[] = [
    { id: "user-01", name: "Amara Okafor", role: "admin", status: "active", createdAt: "2026-01-08" },
    { id: "user-02", name: "Daniel Reyes", role: "compliance-officer", status: "active", createdAt: "2026-01-12" },
    { id: "user-03", name: "Maya Patel", role: "advisor", status: "active", createdAt: "2026-01-19" },
    { id: "user-04", name: "Liam Carter", role: "auditor", status: "active", createdAt: "2026-02-03" },
    { id: "user-05", name: "Zainab Bello", role: "advisor", status: "pending", createdAt: "2026-11-24" },
    { id: "user-06", name: "Ethan Brooks", role: "compliance-officer", status: "active", createdAt: "2026-02-17" },
    { id: "user-07", name: "Sofia Alvarez", role: "auditor", status: "suspended", createdAt: "2026-03-02" },
    { id: "user-08", name: "Noah Kim", role: "admin", status: "active", createdAt: "2026-03-11" },
    { id: "user-09", name: "Chidi Nwosu", role: "advisor", status: "active", createdAt: "2026-03-23" },
    { id: "user-10", name: "Isabel Morgan", role: "compliance-officer", status: "pending", createdAt: "2026-11-26" },
    { id: "user-11", name: "Aisha Mensah", role: "auditor", status: "active", createdAt: "2026-04-09" },
    { id: "user-12", name: "Lucas Chen", role: "advisor", status: "suspended", createdAt: "2026-04-21" },
    { id: "user-13", name: "Priya Shah", role: "compliance-officer", status: "active", createdAt: "2026-05-04" },
    { id: "user-14", name: "Oliver Grant", role: "auditor", status: "pending", createdAt: "2026-11-30" },
    { id: "user-15", name: "Nia Williams", role: "advisor", status: "active", createdAt: "2026-05-20" },
    { id: "user-16", name: "Elena Rossi", role: "admin", status: "active", createdAt: "2026-06-01" },
    { id: "user-17", name: "Kwame Boateng", role: "compliance-officer", status: "suspended", createdAt: "2026-06-18" },
    { id: "user-18", name: "Hannah Lee", role: "advisor", status: "active", createdAt: "2026-07-06" },
    { id: "user-19", name: "Yusuf Ibrahim", role: "auditor", status: "active", createdAt: "2026-07-22" },
    { id: "user-20", name: "Clara Dubois", role: "advisor", status: "pending", createdAt: "2026-12-02" },
];

export const mockUsers: User[] = userRecords.map((user) => ({
    ...user,
    email: `${user.name.toLowerCase().replaceAll(" ", ".")}@example.com`,
    permissions: structuredClone(rolePermissions[user.role]),
}));
