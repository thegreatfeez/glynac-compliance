"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, PanelLeftClose, PanelLeftOpen, ShieldCheck } from "lucide-react";
import { adminNavigation, isWorkspaceRoute, workspaceNavigation } from "./workspaceNavigation";

export default function Sidebar() {
    const pathname = usePathname();
    const adminActive = isWorkspaceRoute(pathname, "/admin");
    const [isOpen, setIsOpen] = useState(true);
    const ToggleIcon = isOpen ? PanelLeftClose : PanelLeftOpen;
    const toggleLabel = isOpen ? "Close sidebar" : "Open sidebar";

    return (
        <aside className={`shrink-0 border-b border-line bg-sidebar md:border-r md:border-b-0 ${isOpen ? "md:w-56" : "md:w-16"}`}>
            <div className="flex min-h-16 items-center justify-between gap-2 px-3">
                {isOpen && (
                    <Link href="/" className="flex items-center gap-2 rounded-md text-sm font-semibold tracking-widest">
                        <span aria-hidden="true" className="size-6 rounded-md bg-accent" />
                        GLYNAC
                    </Link>
                )}
                <button
                    type="button"
                    aria-label={toggleLabel}
                    aria-expanded={isOpen}
                    aria-controls="sidebar-navigation"
                    title={toggleLabel}
                    onClick={() => setIsOpen((open) => !open)}
                    className="inline-grid size-9 shrink-0 place-items-center rounded-md text-muted hover:bg-selection hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
                >
                    <ToggleIcon size={19} aria-hidden="true" />
                </button>
            </div>
            <nav id="sidebar-navigation" aria-label="Main navigation" hidden={!isOpen}>
                <div className={`flex gap-4 px-3 pb-3 md:flex-col md:gap-6 md:pt-5 ${adminActive ? "flex-col" : "overflow-x-auto"}`}>
                    {workspaceNavigation.map(({ label, links }) => (
                        <div key={label} className="shrink-0">
                            <p className="mb-2 hidden px-2 text-xs font-semibold tracking-wider text-muted uppercase md:block">{label}</p>
                            <ul className={`flex gap-1 md:flex-col ${adminActive ? "flex-wrap" : ""}`}>
                                {links.map(({ href, label, icon: Icon }) => {
                                    const active = isWorkspaceRoute(pathname, href);
                                    const isAdmin = href === "/admin";
                                    return (
                                        <li key={href} className={isAdmin && adminActive ? "w-full" : undefined}>
                                            {isAdmin && adminActive ? (
                                                <AdminNavigation pathname={pathname} />
                                            ) : (
                                                <Link
                                                    href={href}
                                                    aria-current={active ? "page" : undefined}
                                                    className={`flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm whitespace-nowrap hover:bg-selection hover:text-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent ${active ? "bg-selection font-medium text-ink" : "text-muted"}`}
                                                >
                                                    <Icon size={17} aria-hidden="true" />
                                                    {label}
                                                </Link>
                                            )}
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    ))}
                </div>
            </nav>
        </aside>
    );
}

function AdminNavigation({ pathname }: { pathname: string }) {
    const [expanded, setExpanded] = useState(true);
    const label = expanded ? "Collapse Admin navigation" : "Expand Admin navigation";

    return (
        <>
            <div className="flex items-center rounded-md bg-selection text-ink">
                <Link
                    href="/admin"
                    aria-current={!expanded && pathname === "/admin" ? "page" : undefined}
                    onClick={() => setExpanded(true)}
                    className="flex flex-1 items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
                >
                    <ShieldCheck size={17} aria-hidden="true" />
                    Admin Panel
                </Link>
                <button
                    type="button"
                    aria-label={label}
                    aria-expanded={expanded}
                    aria-controls="admin-navigation"
                    onClick={() => setExpanded((open) => !open)}
                    className="grid size-11 shrink-0 place-items-center rounded-md hover:bg-canvas/40 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
                >
                    <ChevronDown size={16} aria-hidden="true" className={expanded ? "rotate-180" : undefined} />
                </button>
            </div>
            <ul id="admin-navigation" aria-label="Admin pages" hidden={!expanded} className={expanded ? "mt-1 ml-4 flex flex-wrap gap-1 border-l border-line pl-2 md:flex-col" : undefined}>
                {adminNavigation.map((page) => {
                    const current = page.href === "/admin" ? pathname === page.href : isWorkspaceRoute(pathname, page.href);
                    return (
                        <li key={page.href}>
                            <Link
                                href={page.href}
                                aria-current={current ? "page" : undefined}
                                className={`block rounded-md px-2.5 py-2 text-sm hover:bg-selection hover:text-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent ${current ? "bg-selection font-medium text-ink" : "text-muted"}`}
                            >
                                {page.label}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </>
    );
}
