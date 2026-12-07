export const nodeTypes = ["Root", "Rule", "Condition", "Action"] as const;
export const severities = ["Low", "Medium", "High", "Critical"] as const;
export const statuses = ["Draft", "Active", "Disabled"] as const;

export type TreeNode = {
  id: string;
  parentId: string | null;
  type: typeof nodeTypes[number];
  label: string;
  ruleId: string;
  description: string;
  severity: typeof severities[number];
  status: typeof statuses[number];
  parameters: string[];
  tags: string[];
  x: number;
  y: number;
};

export const nodeWidth = 176;
export const nodeHeight = 76;
export const nodeLimit = 150;

export function makeNode(type: TreeNode["type"], parentId: string | null, x: number, y: number): TreeNode {
  return {
    id: crypto.randomUUID(), type, parentId, x, y,
    label: type, ruleId: "", description: "", severity: "Low",
    status: "Draft", parameters: [], tags: [],
  };
}

export function validateTree(nodes: TreeNode[]): string[] {
  const errors: string[] = [];
  const byId = new Map(nodes.map((node) => [node.id, node]));
  if (byId.size !== nodes.length) errors.push("Node IDs must be unique.");
  const roots = nodes.filter((node) => node.type === "Root");
  if (roots.length !== 1 || roots[0].parentId !== null) errors.push("The tree needs one Root with no parent.");
  for (const node of nodes) {
    if (node.type !== "Root" && (!node.parentId || !byId.has(node.parentId))) {
      errors.push(`Orphaned node “${node.label}” needs a parent.`);
    }
    const path = new Set<string>();
    let ancestor: TreeNode | undefined = node;
    while (ancestor) {
      if (path.has(ancestor.id)) {
        errors.push(`Circular reference in the parent chain for “${node.label}”.`);
        break;
      }
      path.add(ancestor.id);
      ancestor = ancestor.parentId === null ? undefined : byId.get(ancestor.parentId);
    }
  }
  return errors;
}

function isNode(value: unknown): value is TreeNode {
  if (!value || typeof value !== "object") return false;
  const node = value as Partial<TreeNode>;
  const text = (item: unknown) => typeof item === "string" && item.length <= 4000;
  const list = (item: unknown) => Array.isArray(item) && item.length <= 100 && item.every(text);
  const coordinate = (item: unknown) => typeof item === "number" && Number.isFinite(item) && Math.abs(item) <= 100_000;
  return typeof node.id === "string" && !!node.id.trim() && text(node.id)
    && (node.parentId === null || text(node.parentId))
    && !!node.type && nodeTypes.includes(node.type)
    && !!node.severity && severities.includes(node.severity)
    && !!node.status && statuses.includes(node.status)
    && text(node.label) && text(node.ruleId) && text(node.description)
    && list(node.parameters) && list(node.tags) && coordinate(node.x) && coordinate(node.y);
}

export function parseTree(source: string): TreeNode[] {
  if (source.length > 1_000_000) throw new Error("The JSON file exceeds the 1 MB demo limit.");
  let graph: { version?: unknown; nodes?: unknown };
  try {
    graph = JSON.parse(source);
  } catch {
    throw new Error("The JSON could not be read. Check the syntax and try again.");
  }
  if (graph?.version !== 1 || !Array.isArray(graph.nodes) || graph.nodes.length > nodeLimit || !graph.nodes.every(isNode)) {
    throw new Error(`Use the version 1 export format with at most ${nodeLimit} valid nodes.`);
  }
  const errors = validateTree(graph.nodes);
  if (errors.length) throw new Error(errors.slice(0, 3).join(" "));
  return graph.nodes;
}

export function layoutTree(nodes: TreeNode[]): TreeNode[] {
  const children = new Map<string | null, TreeNode[]>();
  const positions = new Map<string, { x: number; y: number }>();
  for (const node of nodes) {
    const siblings = children.get(node.parentId) ?? [];
    siblings.push(node);
    children.set(node.parentId, siblings);
  }
  let nextColumn = 0;
  function position(node: TreeNode, depth: number): number {
    const columns = (children.get(node.id) ?? []).map((child) => position(child, depth + 1));
    const column = columns.length ? (columns[0] + columns[columns.length - 1]) / 2 : nextColumn++;
    positions.set(node.id, { x: 32 + column * 230, y: 32 + depth * 138 });
    return column;
  }
  for (const root of children.get(null) ?? []) position(root, 0);
  return nodes.map((node) => ({ ...node, ...positions.get(node.id) }));
}
