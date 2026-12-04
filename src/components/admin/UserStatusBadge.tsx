import type { UserStatus } from "@/types/user";

const statusStyles: Record<UserStatus, string> = {
    active: "bg-favorable/10 text-favorable",
    pending: "bg-amber-500/10 text-amber-300 [[data-theme=light]_&]:text-amber-800",
    suspended: "bg-unfavorable/10 text-unfavorable",
};

export default function UserStatusBadge({ status }: { status: UserStatus }) {
    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium capitalize ${statusStyles[status]}`}>
            <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
            {status}
        </span>
    );
}
