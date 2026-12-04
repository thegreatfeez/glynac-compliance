"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { mockAuditLogs } from "@/data/mockAuditLogs";
import type { AuditLog } from "@/types/auditLog";

type NewAuditEvent = Omit<AuditLog, "id" | "timestamp">;

const AuditLogContext = createContext<{
    entries: readonly AuditLog[];
    addEntry: (event: NewAuditEvent) => void;
} | null>(null);

export function AuditLogProvider({ children }: { children: ReactNode }) {
    const [entries, setEntries] = useState(mockAuditLogs);
    const addEntry = useCallback((event: NewAuditEvent) => {
        const entry = { ...event, id: crypto.randomUUID(), timestamp: new Date().toISOString() };
        setEntries((previous) => [entry, ...previous].slice(0, 100));
    }, []);

    return <AuditLogContext.Provider value={{ entries, addEntry }}>{children}</AuditLogContext.Provider>;
}

export function useAuditLog() {
    const context = useContext(AuditLogContext);
    if (!context) throw new Error("useAuditLog requires AuditLogProvider");
    return context;
}
