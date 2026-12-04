import { useEffect, useRef, useState } from "react";
import { Download, FileImage, History, Shield, X } from "lucide-react";
import type { DocFile } from "@/types/document";
import { sensitivityStyles } from "./FileExplorer";

const actionClass = "inline-flex min-h-10 items-center gap-2 rounded-lg border border-line px-3 text-sm hover:bg-selection focus-visible:outline-2 focus-visible:outline-accent";

function PreviewContent({ file }: { file: DocFile }) {
  const [loaded, setLoaded] = useState<{ value?: string; error?: string }>();
  const { source, type } = file;

  useEffect(() => {
    if (!source) return;
    if (type === "image") {
      const url = URL.createObjectURL(source);
      // Let the browser paint the loading state before setting the preview URL.
      const frame = requestAnimationFrame(() => setLoaded({ value: url }));
      return () => {
        cancelAnimationFrame(frame);
        URL.revokeObjectURL(url);
      };
    }
    if (type !== "txt" && type !== "md" && type !== "json") return;
    let active = true;
    source.text().then(
      (value) => { if (active) setLoaded({ value }); },
      () => { if (active) setLoaded({ error: "This document could not be read." }); },
    );
    return () => { active = false; };
  }, [source, type]);

  if (loaded?.error) return <p role="alert" className="text-sm text-unfavorable">{loaded.error}</p>;
  if (type === "other") return <p className="text-sm text-muted">Preview is unavailable for this file type. You can still download it.</p>;
  if (source && type !== "pdf" && !loaded) return <p role="status" className="text-sm text-muted">Loading preview…</p>;

  if (type === "image") {
    return loaded?.value ? (
      // The local upload already has a browser object URL.
      // eslint-disable-next-line @next/next/no-img-element
      <img src={loaded.value} alt={file.name} onError={() => setLoaded({ error: "This image could not be displayed." })}
        className="max-h-96 w-full rounded-lg object-contain" />
    ) : (
      <div className="grid min-h-36 place-content-center justify-items-center gap-2 rounded-lg border border-dashed border-line text-sm text-muted">
        <FileImage size={32} aria-hidden="true" />
        Image mock
      </div>
    );
  }

  const content = loaded?.value ?? file.content ?? "This upload is available for download. PDF rendering is simulated.";
  if (type === "json") {
    let formatted: string | undefined;
    try {
      formatted = JSON.stringify(JSON.parse(content), null, 2);
    } catch {
      // Retain invalid JSON as plain text so the source remains readable.
    }
    return (
      <>
        {formatted === undefined && <p role="status" className="text-sm text-unfavorable">Invalid JSON. Showing the original text.</p>}
        <pre className="max-h-96 overflow-auto rounded-lg border border-line bg-canvas p-3 text-xs" tabIndex={0}><code>{formatted ?? content}</code></pre>
      </>
    );
  }

  const segments = file.flaggedText ? content.split(file.flaggedText) : [content];
  return (
    <div className="rounded-lg border border-line bg-canvas p-4 text-sm leading-relaxed">
      {type === "pdf" && <p className="mb-3 border-b border-line pb-2 text-xs text-muted">PDF mock · Page 1</p>}
      {file.flaggedText && <p className="mb-2 font-medium text-unfavorable">Flagged for compliance review</p>}
      <div className="whitespace-pre-wrap [overflow-wrap:anywhere]">
        {segments.map((segment, index) => (
          <span key={index}>
            {index > 0 && <mark className="rounded bg-amber-500/20 px-0.5 text-ink">{file.flaggedText}</mark>}
            {segment}
          </span>
        ))}
      </div>
    </div>
  );
}

export function DocumentPreview({ file, onClose, onPermissions, onAudit, onDownload }: {
  file: DocFile;
  onClose: () => void;
  onPermissions: () => void;
  onAudit: () => void;
  onDownload: () => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus();
  }, [file.id]);

  return (
    <section aria-label="Document preview" className="min-w-0 space-y-3 rounded-xl border border-line bg-panel p-4">
      <div className="flex items-start justify-between gap-2">
        <h2 ref={heading} tabIndex={-1} className="pt-2 font-semibold [overflow-wrap:anywhere]">{file.name}</h2>
        <button type="button" onClick={onClose} aria-label="Close preview"
          className="grid size-10 shrink-0 place-items-center rounded-md text-muted hover:bg-selection hover:text-ink focus-visible:outline-2 focus-visible:outline-accent">
          <X size={18} aria-hidden="true" />
        </button>
      </div>
      <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${sensitivityStyles[file.sensitivity]}`}>{file.sensitivity}</span>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={onPermissions} className={actionClass}><Shield size={15} aria-hidden="true" />Permissions</button>
        <button type="button" onClick={onAudit} className={actionClass}><History size={15} aria-hidden="true" />Activity</button>
        {(file.source || file.content) && <button type="button" onClick={onDownload} className={actionClass}><Download size={15} aria-hidden="true" />Download</button>}
      </div>
      <PreviewContent key={file.id} file={file} />
    </section>
  );
}
