import { useState } from "react";
import { sensitivities, type DocFile, type DocumentPermissions, type DocumentRight } from "@/types/document";
import { roleLabels } from "@/components/admin/UserTable";
import { Modal } from "./Modal";

const rights: DocumentRight[] = ["View", "Edit", "Share"];
const roles = Object.keys(roleLabels) as (keyof DocumentPermissions)[];
const defaults: DocumentPermissions = {
  admin: rights,
  "compliance-officer": ["View", "Edit"],
  advisor: ["View"],
  auditor: ["View"],
};

export function PermissionEditor({ file, onClose, onSave }: {
  file: DocFile;
  onClose: () => void;
  onSave: (sensitivity: DocFile["sensitivity"], permissions: DocumentPermissions) => void;
}) {
  const [sensitivity, setSensitivity] = useState(file.sensitivity);
  const [permissions, setPermissions] = useState(file.permissions ?? defaults);

  return (
    <Modal title="Document permissions" onClose={onClose}>
      <form className="space-y-4" onSubmit={(event) => { event.preventDefault(); onSave(sensitivity, permissions); }}>
        <p className="text-sm text-muted [overflow-wrap:anywhere]">{file.name}</p>
        <label className="grid gap-1 text-sm">
          Sensitivity
          <select value={sensitivity} onChange={(event) => setSensitivity(event.target.value as DocFile["sensitivity"])}
            className="min-h-11 rounded-lg border border-line bg-canvas px-3 focus-visible:outline-2 focus-visible:outline-accent">
            {sensitivities.map((value) => <option key={value}>{value}</option>)}
          </select>
        </label>
        <table className="w-full table-fixed text-sm">
          <thead><tr>
            <th scope="col" className="w-2/5 text-left">Role</th>
            {rights.map((right) => <th key={right} scope="col" className="text-center">{right}</th>)}
          </tr></thead>
          <tbody>
            {roles.map((role) => (
              <tr key={role} className="border-t border-line">
                <th scope="row" className="py-2 text-left font-medium">{roleLabels[role]}</th>
                {rights.map((right) => (
                  <td key={right}>
                    <label className="grid min-h-11 cursor-pointer place-items-center hover:bg-selection">
                      <input type="checkbox" aria-label={`${roleLabels[role]}: ${right}`} className="size-4 accent-accent"
                        checked={permissions[role].includes(right)}
                        onChange={(event) => {
                          const checked = event.target.checked;
                          setPermissions((current) => ({
                            ...current,
                            [role]: checked ? [...current[role], right] : current[role].filter((value) => value !== right),
                          }));
                        }} />
                    </label>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-xs text-muted">Permissions are simulated in this workspace.</p>
        <div className="flex flex-wrap justify-end gap-2">
          <button type="button" onClick={onClose} className="min-h-11 rounded-lg border border-line px-3 text-sm hover:bg-selection focus-visible:outline-2 focus-visible:outline-accent">Cancel</button>
          <button type="submit" className="min-h-11 rounded-lg bg-selection px-3 text-sm font-medium hover:bg-canvas focus-visible:outline-2 focus-visible:outline-accent">Save permissions</button>
        </div>
      </form>
    </Modal>
  );
}
