"use client";

import { useState } from "react";
import { FileJson, Plus, Search } from "lucide-react";
import { mockTree } from "@/data/mockTree";
import { demoAdminId } from "@/data/mockAuditLogs";
import { useAuditLog } from "@/providers/AuditLogProvider";
import { paletteTransferType, TreeCanvas } from "@/components/tree/TreeCanvas";
import { TreeInspector, treeButton, treeInput } from "@/components/tree/TreeInspector";
import { TreeJsonDialog } from "@/components/tree/TreeJsonDialog";
import { layoutTree, makeNode, nodeLimit, nodeTypes, validateTree, type TreeNode } from "@/lib/complianceTree";
import type { AuditAction } from "@/types/auditLog";

export default function TreeEditorPage() {
  const [nodes, setNodes] = useState(mockTree);
  const [selectedId, setSelectedId] = useState<string>();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [showJson, setShowJson] = useState(false);
  const [canvasVersion, setCanvasVersion] = useState(0);
  const { addEntry } = useAuditLog();

  const selected = nodes.find((node) => node.id === selectedId);
  const root = nodes.find((node) => node.type === "Root")!;
  const query = search.trim().toLowerCase();
  const matchCount = query
    ? nodes.filter((node) => `${node.label} ${node.ruleId} ${node.type}`.toLowerCase().includes(query)).length
    : 0;
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const parents = nodes.filter((node) => {
    for (let ancestor: TreeNode | undefined = node; ancestor; ancestor = ancestor.parentId ? byId.get(ancestor.parentId) : undefined) {
      if (ancestor.id === selectedId) return false;
    }
    return true;
  });

  function audit(action: AuditAction, description: string, resourceId: string) {
    addEntry({ module: "tree-editor", userId: demoAdminId, action, description, resourceId, status: "success" });
  }

  function addNode(type: string, position?: { x: number; y: number }) {
    if (type !== "Rule" && type !== "Condition" && type !== "Action") return;
    if (nodes.length >= nodeLimit) { setStatus("The tree is at its node limit."); return; }
    const parent = selected ?? root;
    const node = makeNode(type, parent.id, position?.x ?? parent.x + 36, position?.y ?? parent.y + 108);
    setNodes([...nodes, node]);
    setSelectedId(node.id);
    setStatus(`Added ${type.toLowerCase()} under ${parent.label || parent.type}.`);
    audit("created", `Added a ${type.toLowerCase()} node.`, node.id);
  }

  function updateNode(id: string, patch: Partial<TreeNode>) {
    setNodes((current) => current.map((node) => node.id === id ? { ...node, ...patch } : node));
    if (patch.parentId) audit("updated", "Changed a workflow node’s parent.", id);
  }

  function duplicate(node: TreeNode) {
    if (nodes.length >= nodeLimit) { setStatus("The tree is at its node limit."); return; }
    const copy = {
      ...node,
      id: crypto.randomUUID(),
      x: Math.min(100_000, node.x + 36),
      y: Math.min(100_000, node.y + 36),
      label: `${node.label || node.type} copy`.slice(0, 80),
    };
    setNodes([...nodes, copy]);
    setSelectedId(copy.id);
    setStatus(`Duplicated ${node.label || node.type}.`);
    audit("created", "Duplicated a workflow node.", copy.id);
  }

  function deleteNode(node: TreeNode) {
    setNodes(nodes.filter((item) => item.id !== node.id).map((item) =>
      item.parentId === node.id ? { ...item, parentId: node.parentId } : item,
    ));
    setSelectedId(node.parentId ?? undefined);
    setStatus("Node deleted. Its children were moved to its parent.");
    audit("deleted", "Deleted a workflow node.", node.id);
  }

  return (
    <main className="workspace-page">
      <h1 className="workspace-title">Visual Tree Editor</h1>
      <p className="mt-1 text-sm text-muted">Build and validate a compliance workflow.</p>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <label className="relative min-w-[min(100%,14rem)] flex-1">
          <span className="sr-only">Search nodes</span>
          <Search size={16} aria-hidden="true" className="pointer-events-none absolute top-3 left-3 text-muted" />
          <input type="search" className={`${treeInput} pl-9`} value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search nodes or rule IDs…" />
        </label>
        <button type="button" className={treeButton} onClick={() => {
          const errors = validateTree(nodes);
          setStatus(errors[0] ?? "Tree is valid. Every node connects to the root.");
        }}>Validate tree</button>
        <button type="button" className={`${treeButton} inline-flex items-center gap-2`} onClick={() => setShowJson(true)}>
          <FileJson size={16} aria-hidden="true" /> JSON import/export
        </button>
      </div>
      <p role="status" className="my-2 min-h-5 text-sm text-muted">{query ? (matchCount ? `${matchCount} matching ${matchCount === 1 ? "node" : "nodes"}` : "No matching nodes") : status}</p>

      <div className="workspace-panel mb-3 flex flex-wrap items-center gap-2 p-2" aria-label="Node palette">
        <span className="px-2 text-sm font-medium">Add node</span>
        {nodeTypes.filter((type) => type !== "Root").map((type) => (
          <button key={type} type="button" draggable
            className={`${treeButton} inline-flex items-center gap-1.5`}
            onClick={() => addNode(type)}
            onDragStart={(event) => { event.dataTransfer.setData(paletteTransferType, type); event.dataTransfer.effectAllowed = "copy"; }}>
            <Plus size={14} aria-hidden="true" />{type}
          </button>
        ))}
        <span className="px-2 text-xs text-muted">Drag onto the canvas or click to add under {selected?.label || root.label}.</span>
      </div>

      <div className={`grid min-w-0 items-start gap-3 ${selected ? "xl:grid-cols-[minmax(0,1fr)_minmax(15rem,18rem)]" : ""}`}>
        <TreeCanvas key={canvasVersion} nodes={nodes} query={query} selectedId={selectedId}
          onSelect={setSelectedId}
          onMove={(id, x, y) => updateNode(id, { x, y })}
          onAdd={addNode}
          onLayout={() => { setNodes(layoutTree(nodes)); setStatus("Arranged nodes by hierarchy."); }}
        />
        {selected && <TreeInspector key={selected.id} node={selected} parents={parents}
          onChange={(patch) => updateNode(selected.id, patch)}
          onClose={() => setSelectedId(undefined)}
          onAdd={() => addNode(selected.type === "Root" ? "Rule" : selected.type === "Rule" ? "Condition" : "Action")}
          onDuplicate={() => duplicate(selected)}
          onDelete={() => deleteNode(selected)}
        />}
      </div>

      {showJson && <TreeJsonDialog nodes={nodes} onClose={() => setShowJson(false)} onImport={(next) => {
        setNodes(next);
        setSelectedId(undefined);
        setCanvasVersion((version) => version + 1);
        setShowJson(false);
        setStatus("Tree imported.");
        audit("updated", "Imported a workflow from JSON.", "compliance-tree");
      }} />}
    </main>
  );
}
