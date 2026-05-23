export type TaskStatus = "overdue" | "today_tomorrow" | "upcoming";
export type TaskFilter = "all" | "upcoming" | "today_tomorrow" | "overdue" | "newest";

export interface PageDto {
  id: string;
  name: string;
  slug: string;
  shareUrl: string;
  createdAt: string;
}

export interface TaskDto {
  id: string;
  pageId: string;
  name: string;
  description: string | null;
  deadlineAt: string;
  createdAt: string;
  updatedAt: string;
  status: TaskStatus;
}

export interface TaskListResponse {
  tasks: TaskDto[];
  counts: Record<TaskStatus, number>;
}
