import { pool } from "../db/pool.js";
import type { TaskDto, TaskFilter, TaskStatus } from "../types/index.js";
import { ApiError } from "../utils/errors.js";
import { filterTasksByType, getTaskStatus } from "../utils/deadline.js";

function toTaskDto(row: any): TaskDto {
  return {
    id: row.id,
    pageId: row.page_id,
    name: row.name,
    description: row.description,
    deadlineAt: row.deadline_at.toISOString(),
    createdAt: row.created_at.toISOString(),
    updatedAt: row.updated_at.toISOString(),
    status: getTaskStatus(row.deadline_at.toISOString())
  };
}

async function resolvePageId(slug: string): Promise<string> {
  const { rows } = await pool.query(`SELECT id FROM task_pages WHERE slug = $1`, [slug]);
  if (!rows[0]) throw new ApiError("PAGE_NOT_FOUND", "Task page not found", 404);
  return rows[0].id;
}

export async function createTask(slug: string, payload: { name: string; description: string | null; deadlineAt: string }): Promise<TaskDto> {
  const pageId = await resolvePageId(slug);
  const { rows } = await pool.query(
    `INSERT INTO tasks(page_id, name, description, deadline_at)
     VALUES ($1, $2, $3, $4)
     RETURNING id, page_id, name, description, deadline_at, created_at, updated_at`,
    [pageId, payload.name, payload.description, payload.deadlineAt]
  );

  return toTaskDto(rows[0]);
}

export async function listTasks(slug: string, filter: TaskFilter): Promise<{ tasks: TaskDto[]; counts: Record<TaskStatus, number> }> {
  const pageId = await resolvePageId(slug);
  const { rows } = await pool.query(
    `SELECT id, page_id, name, description, deadline_at, created_at, updated_at
     FROM tasks WHERE page_id = $1 ORDER BY deadline_at ASC`,
    [pageId]
  );

  const tasks = rows.map(toTaskDto);
  const counts = tasks.reduce(
    (acc, t) => {
      acc[t.status] += 1;
      return acc;
    },
    { overdue: 0, today_tomorrow: 0, upcoming: 0 } as Record<TaskStatus, number>
  );

  return { tasks: filterTasksByType(tasks, filter), counts };
}

export async function updateTask(id: string, payload: { name?: string; description?: string | null; deadlineAt?: string }): Promise<TaskDto> {
  const fields: string[] = [];
  const values: unknown[] = [];

  if (payload.name !== undefined) {
    fields.push(`name = $${fields.length + 1}`);
    values.push(payload.name);
  }
  if (payload.description !== undefined) {
    fields.push(`description = $${fields.length + 1}`);
    values.push(payload.description);
  }
  if (payload.deadlineAt !== undefined) {
    fields.push(`deadline_at = $${fields.length + 1}`);
    values.push(payload.deadlineAt);
  }

  fields.push(`updated_at = now()`);
  values.push(id);

  const { rows } = await pool.query(
    `UPDATE tasks SET ${fields.join(", ")} WHERE id = $${values.length}
     RETURNING id, page_id, name, description, deadline_at, created_at, updated_at`,
    values
  );

  if (!rows[0]) throw new ApiError("TASK_NOT_FOUND", "Task not found", 404);
  return toTaskDto(rows[0]);
}

export async function deleteTask(id: string): Promise<void> {
  const res = await pool.query(`DELETE FROM tasks WHERE id = $1`, [id]);
  if (res.rowCount === 0) throw new ApiError("TASK_NOT_FOUND", "Task not found", 404);
}
