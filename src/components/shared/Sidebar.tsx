"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { isWorkspaceRoute, workspaceNavigation } from "./workspaceNavigation";

export default function Sidebar() {
    const pathname = usePathname();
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
                <div className="flex gap-4 overflow-x-auto px-3 pb-3 md:flex-col md:gap-6 md:pt-5">
                    {workspaceNavigation.map(({ label, links }) => (
                        <div key={label} className="shrink-0">
                            <p className="mb-2 hidden px-2 text-xs font-semibold tracking-wider text-muted uppercase md:block">{label}</p>
                            <ul className="flex gap-1 md:flex-col">
                                {links.map(({ href, label, icon: Icon }) => {
                                    const active = isWorkspaceRoute(pathname, href);
                                    return (
                                        <li key={href}>
                                            <Link
                                                href={href}
                                                aria-current={active ? "page" : undefined}
                                                className={`flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm whitespace-nowrap hover:bg-selection hover:text-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent ${active ? "bg-selection font-medium text-ink" : "text-muted"}`}
                                            >
                                                <Icon size={17} aria-hidden="true" />
                                                {label}
                                            </Link>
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
