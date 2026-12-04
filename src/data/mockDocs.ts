import type { FolderNode, DocFile } from "@/types/document";

export const folders: FolderNode[] = [
  { id: "root", name: "Secure documents", parentId: null },
  { id: "agreements", name: "Agreements", parentId: "root" },
  { id: "disclosures", name: "Disclosures", parentId: "root" },
  { id: "audits", name: "Audits", parentId: "root" },
  { id: "audits-2026", name: "2026", parentId: "audits" },
];

const seedFiles: DocFile[] = [
  { id: "f1", name: "Investment_Agreement_2026.pdf", folderId: "agreements", type: "pdf", sensitivity: "Restricted", updatedAt: "2026-03-02" },
  { id: "f2", name: "Risk_Disclosure.md", folderId: "agreements", type: "md", sensitivity: "Internal Only", updatedAt: "2026-02-11" },
  { id: "f3", name: "Portfolio.json", folderId: "agreements", type: "json", sensitivity: "Confidential", updatedAt: "2026-04-20" },
  { id: "f4", name: "Disclosure_Statement.pdf", folderId: "disclosures", type: "pdf", sensitivity: "Confidential", updatedAt: "2026-01-15" },
  { id: "f6", name: "Investor_Notice.txt", folderId: "disclosures", type: "txt", sensitivity: "Public", updatedAt: "2026-02-05" },
  { id: "f5", name: "Audit_Report_2026.pdf", folderId: "audits-2026", type: "pdf", sensitivity: "Restricted", updatedAt: "2026-05-10" },
];
const samples: Record<string, { content: string; flaggedText?: string }> = {
  f1: {
    content: "Investment Agreement 2026\n\nThe fund guarantees a 12% annual return.\n\nSubscriptions are subject to eligibility review and final approval.",
    flaggedText: "The fund guarantees a 12% annual return.",
  },
  f2: {
    content: "# Risk Disclosure\n\nInvestments may lose value. Historical performance does not predict future results.\n\nThis investment is suitable for every investor.",
    flaggedText: "This investment is suitable for every investor.",
  },
  f3: { content: JSON.stringify({ fund: "Glynac Growth Fund", currency: "USD", holdings: [{ asset: "Treasury bills", allocation: 0.35 }, { asset: "Equities", allocation: 0.65 }] }, null, 2) },
  f4: { content: "Disclosure Statement\n\nFund expenses and conflicts of interest are disclosed to investors before subscription." },
  f6: { content: "Investor Notice\n\nThe annual investor meeting will review the fund’s performance and planned reporting updates." },
  f5: { content: "Audit Report 2026\n\nThe review covered disclosure controls, approvals, and evidence retention." },
};

export const files = seedFiles.map((file) => ({ ...file, ...samples[file.id] }));
