import type { Thread, ThreadGroup, ThreadGroupLabel } from "@/types/chat";

const DAY = 86_400_000;
const NOW = Date.now();

function startOfDay(timestamp: number): number {
  const date = new Date(timestamp);
  date.setHours(0, 0, 0, 0);
  return date.getTime();
}

function byPinnedThenRecent(a: Thread, b: Thread): number {
  if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
  return b.updatedAt - a.updatedAt;
}

export function groupThreads(threads: Thread[]): ThreadGroup[] {
  const today = startOfDay(NOW);
  const yesterday = today - DAY;
  const weekAgo = today - 7 * DAY;

  const buckets: Record<ThreadGroupLabel, Thread[]> = {
    Today: [],
    Yesterday: [],
    "Last 7 days": [],
    Older: [],
  };

  for (const thread of threads) {
    const day = startOfDay(thread.updatedAt);
    if (day >= today) buckets.Today.push(thread);
    else if (day >= yesterday) buckets.Yesterday.push(thread);
    else if (day >= weekAgo) buckets["Last 7 days"].push(thread);
    else buckets.Older.push(thread);
  }

  const order: ThreadGroupLabel[] = ["Today", "Yesterday", "Last 7 days", "Older"];
  return order
    .filter((label) => buckets[label].length > 0)
    .map((label) => ({ label, threads: buckets[label].sort(byPinnedThenRecent) }));
}
