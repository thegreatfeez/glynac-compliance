import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import FeatureFlagPanel from "@/components/admin/FeatureFlagPanel";

export default function FeatureFlagsPage() {
    return (
        <main className="workspace-page">
            <Link href="/admin" className="mb-4 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm text-muted hover:bg-selection hover:text-ink focus-visible:outline-2 focus-visible:outline-accent">
                <ArrowLeft size={16} aria-hidden="true" />
                Admin Panel
            </Link>
            <FeatureFlagPanel />
        </main>
    );
}
