"use client";

import { demoAdminId } from "@/data/mockAuditLogs";
import { useAuditLog } from "@/providers/AuditLogProvider";

import { ChevronLeft, ChevronRight, Filter, Plus, Search } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { rolePermissions } from "@/data/rolePermission";
import type { User, UserRole, UserStatus } from "@/types/user";
import UserTable, { roleLabels } from "./UserTable";

const statuses: UserStatus[] = ["active", "pending", "suspended"];
const pageSize = 5;
const number = new Intl.NumberFormat("en-US");
const controlClass = "min-h-11 rounded-lg border border-line bg-canvas px-3 text-sm focus-visible:outline-2 focus-visible:outline-accent";
const buttonClass = "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line px-3 text-sm hover:bg-selection focus-visible:outline-2 focus-visible:outline-accent disabled:opacity-40";

function UserEditor({ user, onClose, onSave }: {
    user: User | null;
    onClose: () => void;
    onSave: (user: User) => void;
}) {
    const dialog = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        dialog.current?.showModal();
    }, []);

    function save(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const name = String(form.get("name")).trim();
        if (!name) {
            const nameInput = event.currentTarget.elements.namedItem("name") as HTMLInputElement;
            nameInput.setCustomValidity("Enter a name.");
            nameInput.reportValidity();
            return;
        }
        const role = form.get("role") as UserRole;
        onSave({
            ...user,
            id: user?.id ?? crypto.randomUUID(),
            name,
            email: String(form.get("email")).trim(),
            role,
            status: form.get("status") as UserStatus,
            createdAt: user?.createdAt ?? new Date().toISOString(),
            permissions: user?.role === role ? user.permissions : structuredClone(rolePermissions[role]),
        });
        dialog.current?.close();
    }

    return (
        <dialog ref={dialog} onClose={onClose} aria-labelledby="user-editor-title" className="workspace-panel fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md p-5 text-ink backdrop:bg-black/60">
            <h2 id="user-editor-title" className="text-lg font-semibold">{user ? "Edit user" : "Add user"}</h2>
            <form onSubmit={save} className="mt-4 grid gap-4">
                <label className="grid gap-1 text-sm">
                    Name
                    <input name="name" required defaultValue={user?.name} className={controlClass} onChange={(event) => event.currentTarget.setCustomValidity("")} />
                </label>
                <label className="grid gap-1 text-sm">
                    Email
                    <input name="email" type="email" required defaultValue={user?.email} className={controlClass} />
                </label>
                <label className="grid gap-1 text-sm">
                    Role
                    <select name="role" defaultValue={user?.role ?? "advisor"} className={controlClass}>
                        {Object.entries(roleLabels).map(([role, label]) => <option key={role} value={role}>{label}</option>)}
                    </select>
                </label>
                <label className="grid gap-1 text-sm">
                    Status
                    <select name="status" defaultValue={user?.status ?? "pending"} className={controlClass}>
                        {statuses.map((status) => <option key={status} value={status}>{status[0].toUpperCase() + status.slice(1)}</option>)}
                    </select>
                </label>
                <div className="flex justify-end gap-2">
                    <button type="button" onClick={() => dialog.current?.close()} className={buttonClass}>Cancel</button>
                    <button type="submit" className={`${buttonClass} bg-selection font-medium`}>Save user</button>
                </div>
            </form>
        </dialog>
    );
}

export default function UserManagement({ initialUsers }: { initialUsers: readonly User[] }) {
    const { addEntry } = useAuditLog();
    const [users, setUsers] = useState(initialUsers);
    const [search, setSearch] = useState("");
    const [role, setRole] = useState("");
    const [status, setStatus] = useState("");
    const [filtersOpen, setFiltersOpen] = useState(false);
    const [page, setPage] = useState(1);
    const [editor, setEditor] = useState<{ user: User | null } | null>(null);

    const query = search.trim().toLowerCase();
    const matches = users.filter((user) => (
        (user.name.toLowerCase().includes(query) || user.email.toLowerCase().includes(query)) &&
        (!role || user.role === role) &&
        (!status || user.status === status)
    ));
    const pageCount = Math.max(1, Math.ceil(matches.length / pageSize));
    const currentPage = Math.min(page, pageCount);
    const start = (currentPage - 1) * pageSize;
    const summaries = [
        ["Total users", users.length],
        ["Active users", users.filter((user) => user.status === "active").length],
        ["Pending users", users.filter((user) => user.status === "pending").length],
    ] as const;

    function saveUser(user: User) {
        const existing = editor?.user;
        addEntry({
            userId: demoAdminId,
            action: existing ? (existing.role === user.role ? "updated" : "permission-changed") : "created",
            module: "admin",
            description: existing ? `Updated the account for ${user.name}.` : `Added the account for ${user.name}.`,
            status: "success",
            resourceId: user.id,
        });
        if (existing) {
            setUsers((previous) => previous.map((item) => item.id === user.id ? user : item));
            return;
        }
        setUsers((previous) => [user, ...previous]);
        setSearch("");
        setRole("");
        setStatus("");
        setPage(1);
    }

    return (
        <section className="workspace-panel min-w-0 space-y-5 p-4 sm:p-6" aria-labelledby="user-management">
            <header className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <h1 id="user-management" className="workspace-title">User Management</h1>
                    <p className="mt-1 text-sm text-muted">Manage user accounts, roles, and statuses.</p>
                </div>
                <button type="button" className={`${buttonClass} bg-canvas`} onClick={() => setEditor({ user: null })}>
                    <Plus size={16} aria-hidden="true" />
                    Add user
                </button>
            </header>

            <dl className="grid gap-2 sm:grid-cols-3">
                {summaries.map(([label, count]) => (
                    <div key={label} className="rounded-lg border border-line px-3 py-2.5 sm:p-4">
                        <dt className="text-sm text-muted">{label}</dt>
                        <dd className="mt-1 font-mono text-xl font-semibold tabular-nums">{number.format(count)}</dd>
                    </div>
                ))}
            </dl>

            <div className="flex flex-wrap gap-2">
                <label className="relative w-full sm:w-auto sm:flex-1">
                    <span className="sr-only">Search users</span>
                    <Search size={16} aria-hidden="true" className="pointer-events-none absolute top-3.5 left-3 text-muted" />
                    <input type="search" placeholder="Search by name or email" value={search} className={`${controlClass} w-full pl-9`} onChange={(event) => { setSearch(event.target.value); setPage(1); }} />
                </label>
                <select aria-label="Filter by role" value={role} className={controlClass} onChange={(event) => { setRole(event.target.value); setPage(1); }}>
                    <option value="">All roles</option>
                    {Object.entries(roleLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </select>
                <button type="button" aria-expanded={filtersOpen} aria-controls="user-status-filter" className={buttonClass} onClick={() => setFiltersOpen(!filtersOpen)}>
                    <Filter size={16} aria-hidden="true" />
                    {status ? `Filter (${status})` : "Filter"}
                </button>
            </div>
            <div id="user-status-filter" hidden={!filtersOpen}>
                <label className="flex flex-wrap items-center gap-2 text-sm">
                    Status
                    <select value={status} className={controlClass} onChange={(event) => { setStatus(event.target.value); setPage(1); }}>
                        <option value="">All statuses</option>
                        {statuses.map((value) => <option key={value} value={value}>{value[0].toUpperCase() + value.slice(1)}</option>)}
                    </select>
                </label>
            </div>

            <UserTable users={matches.slice(start, start + pageSize)} onEdit={(user) => setEditor({ user })} />

            <footer className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm text-muted" role="status">
                    {matches.length ? `Showing ${number.format(start + 1)}–${number.format(Math.min(start + pageSize, matches.length))} of ${number.format(matches.length)} users` : "0 users"}
                </p>
                {pageCount > 1 && (
                    <nav aria-label="User table pages" className="flex flex-wrap items-center gap-1">
                        <button type="button" aria-label="Previous page" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)} className={buttonClass}>
                            <ChevronLeft size={16} aria-hidden="true" />
                        </button>
                        {Array.from({ length: pageCount }, (_, index) => index + 1).map((value) => (
                            <button type="button" key={value} aria-label={`Page ${value}`} aria-current={value === currentPage ? "page" : undefined} className={`${buttonClass} aria-[current=page]:bg-selection`} onClick={() => setPage(value)}>
                                {number.format(value)}
                            </button>
                        ))}
                        <button type="button" aria-label="Next page" disabled={currentPage === pageCount} onClick={() => setPage(currentPage + 1)} className={buttonClass}>
                            <ChevronRight size={16} aria-hidden="true" />
                        </button>
                    </nav>
                )}
            </footer>
            {editor && <UserEditor user={editor.user} onSave={saveUser} onClose={() => setEditor(null)} />}
        </section>
    );
}
