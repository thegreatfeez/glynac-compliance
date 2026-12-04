import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import PolicyManagement from "@/components/admin/PolicyManagement";
import { mockPolicies } from "@/data/mockPolicies";

export default function AdminPoliciesPage() {
    return (
        <main className="workspace-page">
            <Link href="/admin" className="mb-4 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm text-muted hover:bg-selection hover:text-ink focus-visible:outline-2 focus-visible:outline-accent">
                <ArrowLeft size={16} aria-hidden="true" />
                Admin Panel
            </Link>
            <PolicyManagement initialRules={mockPolicies} />
        </main>
    );
}
