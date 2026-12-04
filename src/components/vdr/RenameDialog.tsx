"use client";
import { useState } from "react";
import { Modal } from "./Modal";
import type { Result } from "@/store/documentStore";

type Props = {
  kind: "file" | "folder";
  currentName: string;
  onClose: () => void;
  onRename: (name: string) => Result;
};

export function RenameDialog({ kind, currentName, onClose, onRename }: Props) {
  const [name, setName] = useState(currentName);
  const [error, setError] = useState<string | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = onRename(name);
    if (res.ok) onClose();
    else setError(res.error);
  };

  const label = kind === "file" ? "File name" : "Folder name";

  return (
    <Modal title={`Rename ${kind}`} onClose={onClose}>
      <form onSubmit={submit} className="space-y-3">
        <label className="grid gap-1 text-sm">
          <span className="text-muted">{label}</span>
          <input
            autoFocus
            value={name}
            onChange={(e) => { setName(e.target.value); setError(null); }}
            className="min-h-11 w-full rounded-lg border border-line bg-canvas px-3 py-2 focus-visible:outline-2 focus-visible:outline-accent"
          />
        </label>
        {error && <p role="alert" className="text-sm text-unfavorable">{error}</p>}
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="min-h-11 rounded-lg border border-line px-3 text-sm hover:bg-selection focus-visible:outline-2 focus-visible:outline-accent">Cancel</button>
          <button type="submit" className="min-h-11 rounded-lg bg-selection px-3 text-sm font-medium">Rename</button>
        </div>
      </form>
    </Modal>
  );
}
