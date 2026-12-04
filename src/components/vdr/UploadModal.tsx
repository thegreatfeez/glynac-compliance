"use client";
import { useState } from "react";
import { Upload, X } from "lucide-react";
import { Modal } from "./Modal";

type Props = {
  destination: string;
  onClose: () => void;
  onUpload: (files: File[]) => void;
};

export function UploadModal({ destination, onClose, onUpload }: Props) {
  const [staged, setStaged] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);

  const stage = (list: FileList | null) => {
    const arr = list ? Array.from(list) : [];
    setStaged((prev) => [...prev, ...arr]);
  };

  const submit = () => {
    onUpload(staged);
    onClose();
  };

  return (
    <Modal title="Upload documents" onClose={onClose}>
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          stage(e.dataTransfer.files);
        }}
        className={`rounded-xl border-2 border-dashed p-8 text-center ${
          dragging ? "border-accent bg-selection/40" : "border-line bg-canvas"
        }`}
      >
        <Upload size={24} aria-hidden="true" className="mx-auto text-muted" />
        <p className="mt-2 font-semibold">Drop documents here</p>
        <p className="mb-3 text-sm text-muted">or select files for a mock upload</p>
        <label className="inline-flex min-h-11 cursor-pointer items-center rounded-lg bg-selection px-3 text-sm font-medium hover:bg-canvas focus-within:outline-2 focus-within:outline-accent">
          Choose files
          <input
            type="file"
            multiple
            className="sr-only"
            onChange={(e) => {
              stage(e.target.files);
              e.target.value = "";
            }}
          />
        </label>
      </div>

      {staged.length > 0 && (
        <ul className="mt-3 max-h-40 space-y-1 overflow-auto text-sm">
          {staged.map((f, i) => (
            <li key={`${f.name}-${i}`} className="flex items-center justify-between gap-2 rounded-lg border border-line bg-canvas px-3 py-2">
              <span className="truncate">{f.name}</span>
              <button
                type="button"
                onClick={() => setStaged((p) => p.filter((_, j) => j !== i))}
                aria-label={`Remove ${f.name}`}
                className="grid size-7 shrink-0 place-items-center rounded-md text-muted hover:bg-selection hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
              >
                <X size={14} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <span className="min-w-0 text-sm text-muted [overflow-wrap:anywhere]">
          Destination: <span className="font-medium text-ink">{destination}</span>
          <span className="ml-2 rounded-full bg-favorable/10 px-2 py-0.5 text-xs text-favorable">Mock upload</span>
        </span>
        <div className="flex gap-2">
          <button type="button" onClick={onClose} className="min-h-11 rounded-lg border border-line px-3 text-sm hover:bg-selection focus-visible:outline-2 focus-visible:outline-accent">Cancel</button>
          <button
            type="button"
            onClick={submit}
            disabled={staged.length === 0}
            className="min-h-11 rounded-lg bg-selection px-3 text-sm font-medium hover:bg-canvas focus-visible:outline-2 focus-visible:outline-accent disabled:opacity-40"
          >
            Upload {staged.length || ""}
          </button>
        </div>
      </div>
    </Modal>
  );
}
