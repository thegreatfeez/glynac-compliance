import type { UserRole } from "@/types/user";

export const sensitivities = ["Restricted", "Confidential", "Internal Only", "Public"] as const;
export type Sensitivity = (typeof sensitivities)[number];
export type FileType = "pdf" | "txt" | "md" | "json" | "image" | "other";
export type DocumentRight = "View" | "Edit" | "Share";
export type DocumentPermissions = Record<UserRole, DocumentRight[]>;

export interface FolderNode {
  id: string;
  name: string;
  parentId: string | null;
}

export interface DocFile {
  id: string;
  name: string;
  folderId: string;
  type: FileType;
  sensitivity: Sensitivity;
  updatedAt: string;
  permissions?: DocumentPermissions;
  content?: string;
  flaggedText?: string;
  source?: File;
}
