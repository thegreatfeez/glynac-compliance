"use client";
import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Plus } from "lucide-react";
import { useFeatureFlags } from "@/store/featureFlagStore";
import { useDocumentStore } from "@/store/documentStore";
import { FolderTree } from "@/components/vdr/FolderTree";
import { Breadcrumbs } from "@/components/vdr/Breadcrumbs";
import { FileToolbar, type SortKey } from "@/components/vdr/FileToolbar";
import { FileExplorer } from "@/components/vdr/FileExplorer";
import { UploadModal } from "@/components/vdr/UploadModal";
import { CreateFolderModal } from "@/components/vdr/CreateFolderModal";
import { useAuditLog } from "@/providers/AuditLogProvider";
import { demoAdminId } from "@/data/mockAuditLogs";
import type { AuditAction } from "@/types/auditLog";
import type { DocFile } from "@/types/document";
import { DocumentPreview } from "@/components/vdr/DocumentPreview";
import { DocumentAuditDrawer } from "@/components/vdr/DocumentAuditDrawer";
import { PermissionEditor } from "@/components/vdr/PermissionEditor";
import { RenameDialog } from "@/components/vdr/RenameDialog";

type RenameTarget = { kind: "file" | "folder"; id: string };

export default function DataRoomPage() {
  return (
    <Suspense fallback={<main className="workspace-page"><h1 className="workspace-title">Data Room</h1><p role="status" className="mt-2 text-sm text-muted">Loading documents…</p></main>}>
      <DataRoom />
    </Suspense>
  );
}

function DataRoom() {
  const linkedDocumentId = useSearchParams().get("document");
  const folders = useDocumentStore((s) => s.folders);
  const files = useDocumentStore((s) => s.files);
  const selectedFolderId = useDocumentStore((s) => s.selectedFolderId);
  const selectedIds = useDocumentStore((s) => s.selectedFileIds);
  const setFolder = useDocumentStore((s) => s.selectFolder);
  const toggleFile = useDocumentStore((s) => s.toggleFile);
  const addFiles = useDocumentStore((s) => s.addFiles);
  const createFolder = useDocumentStore((s) => s.createFolder);
  const renameItem = useDocumentStore((s) => s.renameItem);

  const updateAccess = useDocumentStore((s) => s.updateAccess);
  const { addEntry } = useAuditLog();
  const [previewId, setPreviewId] = useState<string>();
  const [documentDialog, setDocumentDialog] = useState<"permissions" | "audit">();

  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [uploadOpen, setUploadOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [renameTarget, setRenameTarget] = useState<RenameTarget | null>(null);

  const previewEnabled = useFeatureFlags().find((flag) => flag.key === "document_preview")?.isEnabled ?? true;
  const linkedDocument = files.find((file) => file.id === linkedDocumentId);
  const folderId = linkedDocument?.folderId ?? selectedFolderId;
  const preview = previewEnabled ? files.find((file) => file.id === (linkedDocument?.id ?? previewId)) : undefined;
  const linkedViewId = previewEnabled ? linkedDocument?.id : undefined;
  const lastLinkedView = useRef<string | undefined>(undefined);

  useEffect(() => {
    if (linkedViewId && lastLinkedView.current !== linkedViewId) {
      addEntry({
        module: "data-room", resourceId: linkedViewId, userId: demoAdminId,
        action: "viewed", description: "Opened the document preview.", status: "success",
      });
    }
    lastLinkedView.current = linkedViewId;
  }, [addEntry, linkedViewId]);

  function clearDocumentLink() {
    if (!linkedDocumentId) return;
    const url = new URL(window.location.href);
    url.searchParams.delete("document");
    window.history.replaceState(null, "", url);
  }
  const record = (file: DocFile, action: AuditAction, description: string) =>
    addEntry({ module: "data-room", resourceId: file.id, userId: demoAdminId, action, description, status: "success" });

  const selectFolder = (id: string) => {
    clearDocumentLink();
    setFolder(id);
    setQuery("");
    setPreviewId(undefined);
  };

  const openPreview = (id: string) => {
    const file = files.find((item) => item.id === id);
    if (!previewEnabled || !file || preview?.id === id) return;
    clearDocumentLink();
    if (linkedDocument) setFolder(folderId);
    setPreviewId(id);
    record(file, "viewed", "Opened the document preview.");
  };

  const download = (file: DocFile) => {
    if (!file.source && !file.content) return;
    const source = file.source ?? new Blob([file.content ?? ""], { type: "text/plain" });
    const url = URL.createObjectURL(source);
    const link = document.createElement("a");
    link.href = url;
    link.download = !file.source && file.type === "pdf" ? `${file.name}.txt` : file.name;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    record(file, "downloaded", "Requested a document download.");
  };

  const currentFolder = folders.find((f) => f.id === folderId);
  const renameSubject = renameTarget
    ? renameTarget.kind === "file"
      ? files.find((f) => f.id === renameTarget.id)
      : folders.find((f) => f.id === renameTarget.id)
    : null;

  return (
    <main className="workspace-page">
      <h1 className="workspace-title">Data Room</h1>
      <p className="mt-1 text-sm text-muted">Browse, upload, and manage fund documents by folder.</p>
      <div className="mt-7 grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-[clamp(11rem,18vw,16rem)_minmax(0,1fr)]">
        <aside className="workspace-panel h-fit min-w-0 p-3" aria-label="Folders">
          <div className="flex items-center justify-between px-2 pb-2">
            <h2 className="text-xs font-semibold tracking-wider text-muted uppercase">Folders</h2>
            <button
              type="button"
              onClick={() => setCreateOpen(true)}
              aria-label="New folder"
              title="New folder"
              className="grid size-8 place-items-center rounded-md text-muted hover:bg-selection hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
            >
              <Plus size={16} aria-hidden="true" />
            </button>
          </div>
          <FolderTree
            folders={folders}
            selectedId={folderId}
            onSelect={selectFolder}
            onRename={(id) => setRenameTarget({ kind: "folder", id })}
          />
        </aside>
        <div className="@container min-w-0">
          <div className={preview ? "grid min-w-0 items-start gap-4 @min-[44rem]:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]" : ""}>
            <section className="workspace-panel min-w-0 space-y-4 p-4 sm:p-6" aria-label="Files">
              <Breadcrumbs folders={folders} selectedId={folderId} onSelect={selectFolder} />
              <FileToolbar
                query={query}
                onQuery={setQuery}
                sortKey={sortKey}
                onSort={setSortKey}
                selectedCount={selectedIds.length}
                onUpload={() => setUploadOpen(true)}
              />
              {!previewEnabled && <p role="status" className="text-sm text-muted">Document previews are disabled in Feature Flags.</p>}
              <FileExplorer
                files={files}
                folders={folders}
                folderId={folderId}
                query={query}
                sortKey={sortKey}
                selectedIds={selectedIds}
                onToggle={toggleFile}
                previewId={preview?.id}
                previewEnabled={previewEnabled}
                onPreview={openPreview}
                onRename={(id) => setRenameTarget({ kind: "file", id })}
              />
            </section>
            {preview && (
              <DocumentPreview
                file={preview}
                onClose={() => {
                  clearDocumentLink();
                  if (linkedDocument) setFolder(folderId);
                  setPreviewId(undefined);
                  document.getElementById(`vdr-file-${preview.id}`)?.focus();
                }}
                onPermissions={() => setDocumentDialog("permissions")}
                onAudit={() => setDocumentDialog("audit")}
                onDownload={() => download(preview)}
              />
            )}
          </div>
        </div>
      </div>

      {preview && documentDialog === "permissions" && (
        <PermissionEditor
          file={preview}
          onClose={() => setDocumentDialog(undefined)}
          onSave={(sensitivity, permissions) => {
            updateAccess(preview.id, sensitivity, permissions);
            record(preview, "permission-changed", `Saved document access settings. Sensitivity: ${sensitivity}.`);
            setDocumentDialog(undefined);
          }}
        />
      )}
      {preview && documentDialog === "audit" && (
        <DocumentAuditDrawer file={preview} onClose={() => setDocumentDialog(undefined)} />
      )}
      {uploadOpen && (
        <UploadModal
          destination={currentFolder?.name ?? "this folder"}
          onClose={() => setUploadOpen(false)}
          onUpload={(picked) => {
            const added = addFiles(folderId, picked);
            added.forEach((file) => record(file, "uploaded", "Added this document to the data room."));
            setQuery("");
          }}
        />
      )}
      {createOpen && (
        <CreateFolderModal
          parentName={currentFolder?.name ?? "this folder"}
          onClose={() => setCreateOpen(false)}
          onCreate={(name) => createFolder(folderId, name)}
        />
      )}
      {renameTarget && renameSubject && (
        <RenameDialog
          kind={renameTarget.kind}
          currentName={renameSubject.name}
          onClose={() => setRenameTarget(null)}
          onRename={(name) => renameItem(renameTarget.kind, renameTarget.id, name)}
        />
      )}
    </main>
  );
}
