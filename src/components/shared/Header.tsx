"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Moon, Sun, UserRound } from "lucide-react";
import { isWorkspaceRoute, workspaceNavigation } from "./workspaceNavigation";

export default function Header() {
    const pathname = usePathname();
    const currentLink = workspaceNavigation.flatMap((group) => group.links)
        .find((link) => isWorkspaceRoute(pathname, link.href));
    const [isDarkMode, setIsDarkMode] = useState(true);
    const themeLabel = isDarkMode ? "Switch to light mode" : "Switch to dark mode";
    const ThemeIcon = isDarkMode ? Sun : Moon;

    function toggleTheme() {
        const nextTheme = isDarkMode ? "light" : "dark";
        document.documentElement.dataset.theme = nextTheme;
        setIsDarkMode(!isDarkMode);
    }

    return (
        <header className="flex min-h-16 items-center justify-between gap-3 border-b border-line px-4 sm:px-6 lg:px-8">
            <p className="min-w-0 truncate text-sm">
                <span className="text-muted">Workspace</span>
                {currentLink && (
                    <>
                        <span className="mx-2 text-muted" aria-hidden="true">/</span>
                        <span className="font-medium">{currentLink.label}</span>
                    </>
                )}
            </p>
            <div className="flex shrink-0 items-center gap-2.5">
                <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label={themeLabel}
                    title={themeLabel}
                    className="grid size-9 place-items-center rounded-md text-muted hover:bg-selection hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
                >
                    <ThemeIcon size={18} aria-hidden="true" />
                </button>
                <Bell size={18} role="img" aria-label="Notifications" className="hidden text-muted sm:block" />
                <Link
                    href="/user-profile"
                    aria-label="User profile"
                    className="grid size-9 place-items-center rounded-full bg-selection text-accent focus-visible:outline-2 focus-visible:outline-accent"
                >
                    <UserRound size={18} aria-hidden="true" />
                </Link>
            </div>
        </header>
    );
}
