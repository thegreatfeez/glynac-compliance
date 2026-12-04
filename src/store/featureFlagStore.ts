"use client";

import { useSyncExternalStore } from "react";
import { mockFeatureFlags } from "@/data/mockFeatureFlags";
import type { FeatureFlag } from "@/types/featureFlag";

const storageKey = "glynac.feature-flags.v1";
const changeEvent = "glynac:feature-flags";
type FlagSettings = Pick<FeatureFlag, "isEnabled" | "updatedAt" | "updatedBy">;

function subscribe(listener: () => void) {
    function onStorage(event: StorageEvent) {
        if (event.key === storageKey || event.key === null) listener();
    }

    window.addEventListener("storage", onStorage);
    window.addEventListener(changeEvent, listener);

    return () => {
        window.removeEventListener("storage", onStorage);
        window.removeEventListener(changeEvent, listener);
    };
}

function getSnapshot() {
    try {
        return window.localStorage.getItem(storageKey);
    } catch {
        return null;
    }
}

function getServerSnapshot() {
    return null;
}

function readSettings(snapshot: string | null) {
    const settings: Record<string, FlagSettings> = {};

    try {
        const saved: unknown = snapshot ? JSON.parse(snapshot) : null;
        if (!saved || typeof saved !== "object") return settings;
        for (const { key } of mockFeatureFlags) {
            const flag = (saved as Record<string, Partial<FlagSettings> | undefined>)[key];
            if (typeof flag?.isEnabled === "boolean" && typeof flag.updatedAt === "string" && typeof flag.updatedBy === "string") {
                settings[key] = { isEnabled: flag.isEnabled, updatedAt: flag.updatedAt, updatedBy: flag.updatedBy };
            }
        }
    } catch {
        // An unreadable saved value falls back to the demo defaults.
    }
    return settings;
}

export function useFeatureFlags(): readonly FeatureFlag[] {
    const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
    const settings = readSettings(snapshot);
    return mockFeatureFlags.map((flag) => ({ ...flag, ...settings[flag.key] }));
}

export function toggleFeatureFlag(key: string, userId: string) {
    const flag = mockFeatureFlags.find((item) => item.key === key);
    if (!flag) return null;

    const settings = readSettings(getSnapshot());
    const updated = {
        isEnabled: !(settings[key]?.isEnabled ?? flag.isEnabled),
        updatedAt: new Date().toISOString(),
        updatedBy: userId,
    };
    settings[key] = updated;

    try {
        window.localStorage.setItem(storageKey, JSON.stringify(settings));
    } catch {
        return null;
    }

    window.dispatchEvent(new Event(changeEvent));
    return { ...flag, ...updated };
}
