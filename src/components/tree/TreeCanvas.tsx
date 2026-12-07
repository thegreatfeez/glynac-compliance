import { useRef, useState, type PointerEvent } from "react";
import { nodeHeight, nodeWidth, type TreeNode } from "@/lib/complianceTree";
import { treeButton } from "./TreeInspector";

export const paletteTransferType = "application/glynac-node";

const tones: Record<TreeNode["type"], string> = {
  Root: "bg-selection text-accent",
  Rule: "bg-accent/10 text-accent",
  Condition: "bg-amber-500/15 text-amber-300 [[data-theme=light]_&]:text-amber-800",
  Action: "bg-favorable/10 text-favorable",
};

const startView = { x: 8, y: 8, scale: 0.85 };
const clampZoom = (scale: number) => Math.min(2, Math.max(0.2, scale));
type Drag = { id?: string; pointerId: number; startX: number; startY: number; x: number; y: number; moved: boolean };

export function TreeCanvas({ nodes, selectedId, query, onSelect, onMove, onAdd, onLayout }: {
  nodes: TreeNode[];
  selectedId?: string;
  query: string;
  onSelect: (id: string) => void;
  onMove: (id: string, x: number, y: number) => void;
  onAdd: (type: string, position: { x: number; y: number }) => void;
  onLayout: () => void;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);
  const [view, setView] = useState(startView);
  const [grid, setGrid] = useState(true);
  const [movingNode, setMovingNode] = useState<{ id: string; x: number; y: number }>();
  const [panning, setPanning] = useState(false);
  const drawnNodes = nodes.map((node) => node.id === movingNode?.id ? { ...node, ...movingNode } : node);
  const byId = new Map(drawnNodes.map((node) => [node.id, node]));
  const left = Math.min(0, ...drawnNodes.map((node) => node.x)) - 24;
  const top = Math.min(0, ...drawnNodes.map((node) => node.y)) - 24;
  const width = Math.max(nodeWidth, ...drawnNodes.map((node) => node.x + nodeWidth)) - left + 24;
  const height = Math.max(nodeHeight, ...drawnNodes.map((node) => node.y + nodeHeight)) - top + 24;

  function startDrag(event: PointerEvent, node?: TreeNode) {
    if (event.button !== 0 || !event.isPrimary) return;
    drag.current = {
      id: node?.id, pointerId: event.pointerId,
      startX: event.clientX, startY: event.clientY,
      x: node?.x ?? view.x, y: node?.y ?? view.y, moved: false,
    };
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const current = drag.current;
    if (!current || event.pointerId !== current.pointerId) return;
    const dx = event.clientX - current.startX;
    const dy = event.clientY - current.startY;
    if (!current.moved && Math.hypot(dx, dy) < 5) return;
    if (!current.moved) event.currentTarget.setPointerCapture(event.pointerId);
    current.moved = true;
    if (current.id) {
      setMovingNode({ id: current.id, x: current.x + dx / view.scale, y: current.y + dy / view.scale });
    } else {
      setPanning(true);
      setView((previous) => ({ ...previous, x: current.x + dx, y: current.y + dy }));
    }
  }

  function endDrag(event: PointerEvent, cancelled = false) {
    const current = drag.current;
    if (!current || current.pointerId !== event.pointerId) return;
    if (!cancelled && current.id && current.moved) {
      const clamp = (value: number) => Math.round(Math.min(100_000, Math.max(-100_000, value)));
      onMove(
        current.id,
        clamp(current.x + (event.clientX - current.startX) / view.scale),
        clamp(current.y + (event.clientY - current.startY) / view.scale),
      );
    }
    drag.current = null;
    setMovingNode(undefined);
    setPanning(false);
  }

  function centerOn(x: number, y: number, scale = view.scale) {
    const frame = viewport.current;
    if (!frame) return;
    setView({ x: frame.clientWidth / 2 - x * scale, y: frame.clientHeight / 2 - y * scale, scale });
  }

  function zoom(factor: number) {
    const frame = viewport.current;
    if (!frame) return;
    centerOn((frame.clientWidth / 2 - view.x) / view.scale, (frame.clientHeight / 2 - view.y) / view.scale, clampZoom(view.scale * factor));
  }

  function fit() {
    const frame = viewport.current;
    if (!frame) return;
    const scale = Math.min(1, clampZoom(Math.min(frame.clientWidth / width, frame.clientHeight / height)));
    centerOn(left + width / 2, top + height / 2, scale);
  }

  return (
    <div className="workspace-panel min-w-0 overflow-hidden">
      <div className="flex flex-wrap items-center gap-2 border-b border-line p-2">
        <button type="button" className={treeButton} onClick={() => zoom(1 / 1.25)} aria-label="Zoom out">−</button>
        <button type="button" className={treeButton} onClick={() => zoom(1.25)} aria-label="Zoom in">+</button>
        <button type="button" className={treeButton} onClick={fit}>Fit tree</button>
        <button type="button" className={treeButton} onClick={() => setView(startView)}>Reset view</button>
        <button type="button" className={treeButton} aria-pressed={grid} onClick={() => setGrid(!grid)}>Grid</button>
        <button type="button" className={treeButton} onClick={() => { onLayout(); setView(startView); }}>Auto-layout</button>
      </div>
      <div className="relative">
        <div ref={viewport} aria-label="Tree canvas"
          className={`relative h-[min(65dvh,36rem)] min-h-80 touch-none overflow-hidden bg-canvas ${panning ? "cursor-grabbing" : "cursor-grab"}`}
          style={grid ? {
            backgroundImage: "radial-gradient(circle, var(--workspace-line) 1px, transparent 1px)",
            backgroundSize: `${22 * view.scale}px ${22 * view.scale}px`,
            backgroundPosition: `${view.x}px ${view.y}px`,
          } : undefined}
          onPointerDown={(event) => startDrag(event)}
          onPointerMove={moveDrag}
          onPointerUp={(event) => endDrag(event)}
          onPointerCancel={(event) => endDrag(event, true)}
          onPointerLeave={(event) => { if (!drag.current?.moved) endDrag(event, true); }}
          onDragOver={(event) => { if (event.dataTransfer.types.includes(paletteTransferType)) event.preventDefault(); }}
          onDrop={(event) => {
            event.preventDefault();
            const frame = event.currentTarget.getBoundingClientRect();
            onAdd(event.dataTransfer.getData(paletteTransferType), {
              x: Math.round((event.clientX - frame.left - view.x) / view.scale),
              y: Math.round((event.clientY - frame.top - view.y) / view.scale),
            });
          }}>
          <div className="absolute origin-top-left" style={{ transform: `translate(${view.x}px,${view.y}px) scale(${view.scale})` }}>
            <svg aria-hidden="true" className="pointer-events-none absolute size-px overflow-visible text-muted">
              <defs><marker id="tree-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" /></marker></defs>
              {drawnNodes.map((node) => {
                const parent = node.parentId ? byId.get(node.parentId) : undefined;
                if (!parent) return null;
                const x1 = parent.x + nodeWidth / 2;
                const x2 = node.x + nodeWidth / 2;
                const y1 = parent.y + nodeHeight;
                const y2 = node.y - 4;
                const bend = (y1 + y2) / 2;
                return <path key={node.id} d={`M${x1},${y1} C${x1},${bend} ${x2},${bend} ${x2},${y2}`} fill="none" stroke="currentColor" strokeWidth={1.5} markerEnd="url(#tree-arrow)" />;
              })}
            </svg>
            {drawnNodes.map((node) => {
              const matches = query && `${node.label} ${node.ruleId} ${node.type}`.toLowerCase().includes(query);
              return (
                <button key={node.id} type="button" aria-pressed={selectedId === node.id}
                  className={`absolute flex cursor-pointer select-none flex-col justify-center gap-1 rounded-xl border bg-panel px-3 text-left text-sm shadow-sm focus-visible:outline-2 focus-visible:outline-accent ${selectedId === node.id || matches ? "border-accent ring-2 ring-accent" : "border-line hover:border-accent"}`}
                  style={{ left: node.x, top: node.y, width: nodeWidth, height: nodeHeight }}
                  onPointerDown={(event) => { event.stopPropagation(); startDrag(event, node); }}
                  onClick={(event) => {
                    onSelect(node.id);
                    if (event.detail === 0) centerOn(node.x + nodeWidth / 2, node.y + nodeHeight / 2);
                  }}>
                  <span className="flex w-full items-center justify-between gap-1">
                    <span className={`rounded px-1.5 py-0.5 text-xs font-medium ${tones[node.type]}`}>{node.type}</span>
                    <span className={`text-xs ${node.status === "Active" ? "text-favorable" : "text-muted"}`}>{node.status}</span>
                  </span>
                  <span className="max-w-full truncate font-semibold">{node.label || node.type}</span>
                  {node.ruleId && <span className="max-w-full truncate text-xs text-muted">{node.ruleId}</span>}
                </button>
              );
            })}
          </div>
        </div>
        <button type="button" aria-label="Mini-map, click to center canvas" title="Click to center the canvas"
          className="absolute right-3 bottom-3 h-20 w-28 overflow-hidden rounded-lg border border-line bg-panel text-accent focus-visible:outline-2 focus-visible:outline-accent sm:h-24 sm:w-36"
          onClick={(event) => {
            if (!event.detail) { fit(); return; }
            const rect = event.currentTarget.getBoundingClientRect();
            centerOn(left + (event.clientX - rect.left) / rect.width * width, top + (event.clientY - rect.top) / rect.height * height);
          }}>
          <svg viewBox={`${left} ${top} ${width} ${height}`} preserveAspectRatio="none" aria-hidden="true" className="size-full">
            {drawnNodes.map((node) => <rect key={node.id} x={node.x} y={node.y} width={nodeWidth} height={nodeHeight} fill="currentColor" opacity={node.id === selectedId ? 1 : 0.5} />)}
          </svg>
        </button>
      </div>
    </div>
  );
}
