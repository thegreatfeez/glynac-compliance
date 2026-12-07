import { layoutTree, type TreeNode } from "@/lib/complianceTree";

const defaults = {
  ruleId: "", severity: "Low", status: "Active", parameters: [], tags: [], x: 0, y: 0,
} satisfies Partial<TreeNode>;

export const mockTree = layoutTree([
  { ...defaults, id: "root", parentId: null, type: "Root", label: "Compliance review", description: "Review public communications and retention controls." },
  { ...defaults, id: "communications", parentId: "root", type: "Rule", label: "Public communications", ruleId: "FINRA-2210", severity: "High", description: "Review claims and disclosures before sharing." },
  { ...defaults, id: "retention", parentId: "root", type: "Rule", label: "Records retention", ruleId: "SEC-17a-4", description: "Check retention controls against the workspace policy." },
  { ...defaults, id: "returns", parentId: "communications", type: "Condition", label: "Guaranteed returns?", ruleId: "DISC-09", severity: "High", description: "Check whether the document promises a return." },
  { ...defaults, id: "escalate", parentId: "returns", type: "Action", label: "Send for review", status: "Draft", description: "Ask a compliance officer to review the claim." },
]);
