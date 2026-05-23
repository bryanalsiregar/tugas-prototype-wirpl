import { TaskDto, TaskFilter, TaskStatus } from "../types";

function dayKey(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

export function getTaskStatusLocal(deadlineAt: string, now = new Date()): TaskStatus {
  const deadline = new Date(deadlineAt);
  if (deadline.getTime() < now.getTime()) return "overdue";
  const dayDiff = Math.floor((dayKey(deadline) - dayKey(now)) / (1000 * 60 * 60 * 24));
  if (dayDiff <= 1) return "today_tomorrow";
  return "upcoming";
}

export function applyLocalFilter(tasks: TaskDto[], filter: TaskFilter, now = new Date()): TaskDto[] {
  const mapped = tasks.map((task) => ({ ...task, status: getTaskStatusLocal(task.deadlineAt, now) }));

  if (filter === "all") return mapped;
  if (filter === "newest") return [...mapped].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
  return mapped.filter((t) => t.status === filter);
}

export function nearestUpcomingTask(tasks: TaskDto[]): TaskDto | null {
  const now = Date.now();
  const sorted = tasks
    .filter((t) => new Date(t.deadlineAt).getTime() >= now)
    .sort((a, b) => +new Date(a.deadlineAt) - +new Date(b.deadlineAt));
  return sorted[0] ?? null;
}

export function formatDeadline(dateIso: string): string {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(dateIso));
}
