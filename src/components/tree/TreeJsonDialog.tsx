import { useState } from "react";
import { Modal } from "@/components/vdr/Modal";
import { parseTree, type TreeNode } from "@/lib/complianceTree";
import { treeButton, treeInput } from "./TreeInspector";

export function TreeJsonDialog({ nodes, onClose, onImport }: {
  nodes: TreeNode[];
  onClose: () => void;
  onImport: (nodes: TreeNode[]) => void;
}) {
  const exported = JSON.stringify({ version: 1, nodes }, null, 2);
  const [source, setSource] = useState(exported);
  const [error, setError] = useState("");

  function download() {
    const url = URL.createObjectURL(new Blob([exported], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "compliance-tree.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <Modal title="Tree JSON" onClose={onClose}>
      <form className="space-y-3" onSubmit={(event) => {
        event.preventDefault();
        try { onImport(parseTree(source)); }
        catch (error) { setError(error instanceof Error ? error.message : "Could not import the tree."); }
      }}>
        <label className="grid gap-1 text-sm">Tree definition
          <textarea value={source} rows={12} className={`${treeInput} font-mono`} onChange={(event) => { setSource(event.target.value); setError(""); }} />
        </label>
        <label className="grid gap-1 text-sm">Load a JSON file
          <input type="file" accept=".json,application/json" className={treeInput} onChange={async (event) => {
            const file = event.target.files?.[0];
            event.target.value = "";
            if (!file) return;
            if (file.size > 1_000_000) { setError("The JSON file exceeds the 1 MB demo limit."); return; }
            try { setSource(await file.text()); setError(""); }
            catch { setError("The file could not be read."); }
          }} />
        </label>
        {error && <p role="alert" className="text-sm text-unfavorable">{error}</p>}
        <div className="flex flex-wrap justify-end gap-2">
          <button type="button" className={treeButton} onClick={download}>Download current tree</button>
          <button type="submit" className={`${treeButton} bg-selection`}>Import tree</button>
        </div>
      </form>
    </Modal>
  );
}
