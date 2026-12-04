"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

export function Modal({
  title, onClose, children, drawer = false,
}: { title: string; onClose: () => void; children: ReactNode; drawer?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      className={drawer
        ? "fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-md bg-panel p-0 text-ink backdrop:bg-black/55 motion-safe:open:animate-[vdr-slide-in_180ms_ease-out]"
        : "workspace-panel fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg p-0 text-ink backdrop:bg-black/55"}
    >
      <div className="min-h-full p-5">
        <div className="flex items-start justify-between gap-3">
          <h2 id={titleId} className="pt-1 text-lg font-semibold [overflow-wrap:anywhere]">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close"
            className="grid size-10 shrink-0 place-items-center rounded-md text-muted hover:bg-selection hover:text-ink focus-visible:outline-2 focus-visible:outline-accent">
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <div className="mt-4">{children}</div>
      </div>
    </dialog>
  );
}
