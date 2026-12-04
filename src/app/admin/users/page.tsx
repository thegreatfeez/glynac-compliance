import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import UserManagement from "@/components/admin/UserManagement";
import { mockUsers } from "@/data/mockUser";

export default function AdminUsersPage() {
    return (
        <main className="workspace-page">
            <Link href="/admin" className="mb-4 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm text-muted hover:bg-selection hover:text-ink focus-visible:outline-2 focus-visible:outline-accent">
                <ArrowLeft size={16} aria-hidden="true" />
                Admin Panel
            </Link>
            <UserManagement initialUsers={mockUsers} />
        </main>
    );
}
