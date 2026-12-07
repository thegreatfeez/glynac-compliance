import { X } from "lucide-react";
import { severities, statuses, type TreeNode } from "@/lib/complianceTree";

export const treeButton = "min-h-10 rounded-lg border border-line px-3 text-sm font-medium hover:bg-selection focus-visible:outline-2 focus-visible:outline-accent disabled:opacity-45";
export const treeInput = "min-h-10 w-full min-w-0 rounded-lg border border-line bg-canvas px-2 py-1.5 text-sm focus-visible:outline-2 focus-visible:outline-accent";

export function TreeInspector({ node, parents, onChange, onClose, onAdd, onDuplicate, onDelete }: {
  node: TreeNode;
  parents: TreeNode[];
  onChange: (patch: Partial<TreeNode>) => void;
  onClose: () => void;
  onAdd: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
}) {
  return (
    <aside aria-label="Node properties" className="workspace-panel min-w-0 space-y-3 p-4 motion-safe:animate-[tree-inspector-in_150ms_ease-out]">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-semibold">Node properties</h2>
        <button type="button" className={treeButton} onClick={onClose} aria-label="Close properties"><X size={16} /></button>
      </div>
      <div className="grid gap-3 text-sm">
        <label className="grid gap-1">Label
          <input className={treeInput} value={node.label} maxLength={80} onChange={(event) => onChange({ label: event.target.value })} />
        </label>
        <label className="grid gap-1">Rule ID
          <input className={treeInput} list="policy-ids" value={node.ruleId} maxLength={80} onChange={(event) => onChange({ ruleId: event.target.value })} />
          <datalist id="policy-ids"><option value="FINRA-2210" /><option value="SEC-17a-4" /><option value="DISC-09" /></datalist>
        </label>
        {node.type !== "Root" && <label className="grid gap-1">Parent
          <select className={treeInput} value={node.parentId ?? ""} onChange={(event) => onChange({ parentId: event.target.value })}>
            {parents.map((parent) => <option key={parent.id} value={parent.id}>{parent.label || parent.type}</option>)}
          </select>
        </label>}
        <label className="grid gap-1">Description
          <textarea className={treeInput} rows={2} value={node.description} maxLength={4000} onChange={(event) => onChange({ description: event.target.value })} />
        </label>
        <div className="grid grid-cols-2 gap-2">
          <label className="grid gap-1">Severity
            <select className={treeInput} value={node.severity} onChange={(event) => onChange({ severity: event.target.value as TreeNode["severity"] })}>
              {severities.map((severity) => <option key={severity}>{severity}</option>)}
            </select>
          </label>
          <label className="grid gap-1">Status
            <select className={treeInput} value={node.status} onChange={(event) => onChange({ status: event.target.value as TreeNode["status"] })}>
              {statuses.map((status) => <option key={status}>{status}</option>)}
            </select>
          </label>
        </div>
        <label className="grid gap-1">Parameters <span className="text-xs text-muted">One per line</span>
          <textarea className={treeInput} rows={2} maxLength={4000} value={node.parameters.join("\n")} onChange={(event) => onChange({ parameters: event.target.value.split("\n").slice(0, 100) })} />
        </label>
        <label className="grid gap-1">Tags <span className="text-xs text-muted">Comma separated</span>
          <input className={treeInput} maxLength={4000} value={node.tags.join(",")} onChange={(event) => onChange({ tags: event.target.value.split(",").slice(0, 100) })} />
        </label>
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={treeButton} onClick={onAdd}>Add child</button>
        {node.type !== "Root" && <>
          <button type="button" className={treeButton} onClick={onDuplicate}>Duplicate</button>
          <button type="button" className={`${treeButton} text-unfavorable`} onClick={onDelete}>Delete</button>
        </>}
      </div>
    </aside>
  );
}
