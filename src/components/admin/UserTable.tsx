import { Ellipsis } from "lucide-react";
import type { User, UserRole } from "@/types/user";
import UserStatusBadge from "./UserStatusBadge";

export const roleLabels: Record<UserRole, string> = {
    admin: "Admin",
    "compliance-officer": "Compliance Officer",
    advisor: "Advisor",
    auditor: "Auditor",
};

interface UserTableProps {
    users: readonly User[];
    onEdit: (user: User) => void;
}

export default function UserTable({ users, onEdit }: UserTableProps) {
    return (
        <div className="min-w-0">
            <div
                role="region"
                aria-label="User accounts"
                tabIndex={0}
                className="overflow-x-auto rounded-xl focus-visible:outline-2 focus-visible:outline-accent"
            >
                <table className="w-full whitespace-nowrap text-left text-sm">
                    <caption className="sr-only">User accounts and roles</caption>
                    <thead className="border-b border-line bg-canvas/50 text-muted">
                        <tr>
                            <th scope="col" className="px-4 py-3 font-medium">User</th>
                            <th scope="col" className="px-4 py-3 font-medium">Role</th>
                            <th scope="col" className="px-4 py-3 font-medium">Status</th>
                            <th scope="col" className="px-4 py-3 text-right font-medium">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                        {users.length === 0 && (
                            <tr>
                                <td colSpan={4} className="px-4 py-10 text-center text-muted">
                                    No users match your search and filters.
                                </td>
                            </tr>
                        )}
                        {users.map((user) => (
                            <tr key={user.id}>
                                <th scope="row" className="px-4 py-3 font-medium">
                                    <div className="flex items-center gap-3">
                                        <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-selection text-xs text-accent">
                                            {user.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase()}
                                        </span>
                                        <div>
                                            <div>{user.name}</div>
                                            <div className="text-xs font-normal text-muted">{user.email}</div>
                                        </div>
                                    </div>
                                </th>
                                <td className="px-4 py-3">{roleLabels[user.role]}</td>
                                <td className="px-4 py-3"><UserStatusBadge status={user.status} /></td>
                                <td className="px-4 py-3 text-right">
                                    <button
                                        type="button"
                                        onClick={() => onEdit(user)}
                                        aria-label={`Edit ${user.name}`}
                                        className="inline-grid size-8 place-items-center rounded-md text-muted hover:bg-selection focus-visible:outline-2 focus-visible:outline-accent"
                                    >
                                        <Ellipsis aria-hidden="true" size={16} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
