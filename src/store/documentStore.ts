import { create } from "zustand";
import { folders as seedFolders, files as seedFiles } from "@/data/mockDocs";
import type { DocFile, DocumentPermissions, FileType, FolderNode, Sensitivity } from "@/types/document";

export type Result = { ok: true } | { ok: false; error: string };

export function getType(name: string): FileType {
  const ext = name.includes(".") ? name.split(".").pop()?.toLowerCase() : undefined;
  if (ext === "pdf" || ext === "md" || ext === "txt" || ext === "json") return ext;
  if (ext && ["png", "jpg", "jpeg", "gif", "webp", "avif", "bmp"].includes(ext)) return "image";
  return "other";
}

const today = () => new Date().toISOString().slice(0, 10);


function uniqueName(name: string, taken: string[]) {
  const lower = taken.map((n) => n.toLowerCase());
  if (!lower.includes(name.toLowerCase())) return name;
  const dot = name.lastIndexOf(".");
  const base = dot > 0 ? name.slice(0, dot) : name;
  const ext = dot > 0 ? name.slice(dot) : "";
  let n = 1;
  while (lower.includes(`${base} (${n})${ext}`.toLowerCase())) n++;
  return `${base} (${n})${ext}`;
}

function validate(name: string, siblings: string[]): string | null {
  const t = name.trim();
  if (!t) return "Name cannot be empty.";
  if (/[\\/]/.test(t)) return "Name cannot contain / or \\.";
  if (siblings.some((s) => s.toLowerCase() === t.toLowerCase()))
    return `"${t}" already exists here.`;
  return null;
}

interface DocumentState {
  folders: FolderNode[];
  files: DocFile[];
  selectedFolderId: string;
  selectedFileIds: string[];
  selectFolder: (id: string) => void;
  toggleFile: (id: string) => void;
  addFiles: (folderId: string, picked: File[]) => DocFile[];
  updateAccess: (id: string, sensitivity: Sensitivity, permissions: DocumentPermissions) => void;
  createFolder: (parentId: string, name: string) => Result;
  renameItem: (kind: "file" | "folder", id: string, name: string) => Result;
}

export const useDocumentStore = create<DocumentState>((set, get) => ({
  folders: seedFolders,
  files: seedFiles,
  selectedFolderId: "agreements",
  selectedFileIds: [],

  
  selectFolder: (id) => set({ selectedFolderId: id, selectedFileIds: [] }),

  toggleFile: (id) =>
    set((s) => ({
      selectedFileIds: s.selectedFileIds.includes(id)
        ? s.selectedFileIds.filter((x) => x !== id)
        : [...s.selectedFileIds, id],
    })),

  addFiles: (folderId, picked) => {
    const { files, folders } = get();
    if (!folders.some((folder) => folder.id === folderId)) return [];
    const taken = files.filter((file) => file.folderId === folderId).map((file) => file.name);
    const added: DocFile[] = picked.map((source) => {
      const name = uniqueName(source.name, taken);
      taken.push(name);
      return {
        id: crypto.randomUUID(),
        name,
        folderId,
        type: getType(name),
        sensitivity: "Internal Only",
        updatedAt: today(),
        source,
      };
    });
    set({ files: [...files, ...added] });
    return added;
  },

  updateAccess: (id, sensitivity, permissions) =>
    set((state) => ({
      files: state.files.map((file) =>
        file.id === id ? { ...file, sensitivity, permissions, updatedAt: today() } : file,
      ),
    })),

  createFolder: (parentId, name) => {
    const siblings = get().folders.filter((f) => f.parentId === parentId).map((f) => f.name);
    const error = validate(name, siblings);
    if (error) return { ok: false, error };
    set((s) => ({
      folders: [...s.folders, { id: crypto.randomUUID(), name: name.trim(), parentId }],
    }));
    return { ok: true };
  },

  renameItem: (kind, id, name) => {
    const { files, folders } = get();
    const clean = name.trim();

    if (kind === "file") {
      const me = files.find((f) => f.id === id);
      if (!me) return { ok: false, error: "File not found." };
      const siblings = files
        .filter((f) => f.folderId === me.folderId && f.id !== id)
        .map((f) => f.name);
      const error = validate(clean, siblings);
      if (error) return { ok: false, error };
      set({ files: files.map((f) => (f.id === id ? { ...f, name: clean, updatedAt: today() } : f)) });
      return { ok: true };
    }

    const me = folders.find((f) => f.id === id);
    if (!me) return { ok: false, error: "Folder not found." };
    const siblings = folders
      .filter((f) => f.parentId === me.parentId && f.id !== id)
      .map((f) => f.name);
    const error = validate(clean, siblings);
    if (error) return { ok: false, error };
    set({ folders: folders.map((f) => (f.id === id ? { ...f, name: clean } : f)) });
    return { ok: true };
  },
}));