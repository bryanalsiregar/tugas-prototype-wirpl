import type { TaskFilter, TaskStatus } from "../types/index.js";

function dayKey(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

export function getTaskStatus(deadlineIso: string, now = new Date()): TaskStatus {
  const deadline = new Date(deadlineIso);
  if (Number.isNaN(deadline.getTime())) return "upcoming";

  if (deadline.getTime() < now.getTime()) return "overdue";

  const diffDays = Math.floor((dayKey(deadline) - dayKey(now)) / (1000 * 60 * 60 * 24));
  if (diffDays <= 1) return "today_tomorrow";

  return "upcoming";
}

export function filterTasksByType<T extends { deadlineAt: string; createdAt: string; status?: TaskStatus }>(
  tasks: T[],
  filter: TaskFilter,
  now = new Date()
): T[] {
  const withStatus = tasks.map((t) => ({ ...t, status: t.status ?? getTaskStatus(t.deadlineAt, now) }));

  if (filter === "all") return withStatus;
  if (filter === "newest") return [...withStatus].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));

  return withStatus.filter((t) => t.status === filter);
}
