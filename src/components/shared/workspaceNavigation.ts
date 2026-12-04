import { FolderClosed, LayoutDashboard, MessageSquare, Settings, ShieldCheck, UserRound, Workflow } from "lucide-react";

export const adminNavigation = [
    { label: "Overview", href: "/admin" },
    { label: "Users", href: "/admin/users" },
    { label: "Compliance Policies", href: "/admin/policies" },
    { label: "System Health & Activity Log", href: "/admin/system" },
    { label: "Feature Flags", href: "/admin/settings" },

];

export const workspaceNavigation = [
    {
        label: "Workspace",
        links: [
            { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
            { label: "Data Room", href: "/data-room", icon: FolderClosed },
            { label: "AI Assistant", href: "/chat", icon: MessageSquare },
            { label: "Tree Editor", href: "/tree-editor", icon: Workflow },
            { label: "Admin Panel", href: "/admin", icon: ShieldCheck },
        ],
    },
    {
        label: "Preferences",
        links: [
            { label: "Settings", href: "/settings", icon: Settings },
            { label: "User Profile", href: "/user-profile", icon: UserRound },
        ],
    },
];

export function isWorkspaceRoute(pathname: string, href: string) {
    return pathname === href || pathname.startsWith(href + "/");
}
