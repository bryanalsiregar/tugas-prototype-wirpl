import { API_BASE_URL } from "../lib/config";
import { PageDto, TaskDto, TaskFilter, TaskListResponse } from "../types";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: "Unknown error" }));
    throw new Error(err.message || "Request failed");
  }

  return res.json();
}

export function createPage(name: string): Promise<PageDto> {
  return request<PageDto>("/api/pages", {
    method: "POST",
    body: JSON.stringify({ name })
  });
}

export function getPage(slug: string): Promise<PageDto> {
  return request<PageDto>(`/api/pages/${slug}`);
}

export function listTasks(slug: string, filter: TaskFilter): Promise<TaskListResponse> {
  return request<TaskListResponse>(`/api/pages/${slug}/tasks?filter=${filter}`);
}

export function addTask(slug: string, payload: { name: string; description?: string; deadlineAt: string }): Promise<TaskDto> {
  return request<TaskDto>(`/api/pages/${slug}/tasks`, {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function updateTask(id: string, payload: Partial<{ name: string; description: string; deadlineAt: string }>): Promise<TaskDto> {
  return request<TaskDto>(`/api/tasks/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload)
  });
}

export function removeTask(id: string): Promise<{ success: boolean }> {
  return request<{ success: boolean }>(`/api/tasks/${id}`, {
    method: "DELETE"
  });
}
