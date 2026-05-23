import { useCallback, useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { addTask, getPage, listTasks, removeTask, updateTask } from "../api/client";
import { FilterTabs } from "../components/FilterTabs";
import { TaskForm } from "../components/TaskForm";
import { TaskList } from "../components/TaskList";
import { usePolling } from "../hooks/usePolling";
import { applyLocalFilter, nearestUpcomingTask, formatDeadline } from "../lib/deadline";
import { POLLING_INTERVAL_MS } from "../lib/config";
import { PageDto, TaskDto, TaskFilter } from "../types";

export function TaskPage() {
  const { slug = "" } = useParams();
  const [page, setPage] = useState<PageDto | null>(null);
  const [allTasks, setAllTasks] = useState<TaskDto[]>([]);
  const [filter, setFilter] = useState<TaskFilter>("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const [pageData, taskData] = await Promise.all([getPage(slug), listTasks(slug, "all")]);
      setPage(pageData);
      setAllTasks(taskData.tasks);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memuat data");
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    load();
  }, [load]);

  usePolling(load, POLLING_INTERVAL_MS);

  const tasks = useMemo(() => applyLocalFilter(allTasks, filter), [allTasks, filter]);
  const nearestTask = useMemo(() => nearestUpcomingTask(tasks), [tasks]);

  async function handleAdd(payload: { name: string; description: string; deadlineAt: string }) {
    await addTask(slug, payload);
    await load();
  }

  async function handleEdit(task: TaskDto) {
    await updateTask(task.id, { name: task.name });
    await load();
  }

  async function handleDelete(id: string) {
    if (!confirm("Hapus tugas ini?")) return;
    await removeTask(id);
    await load();
  }

  async function copyLink() {
    if (!page) return;
    await navigator.clipboard.writeText(page.shareUrl);
    alert("Link tersalin");
  }

  if (loading) return <main className="container"><p>Memuat...</p></main>;
  if (error) return <main className="container"><p className="error">{error}</p></main>;
  if (!page) return null;

  return (
    <main className="container task-page">
      <section className="panel header-panel">
        <h1>{page.name}</h1>
        <div className="row">
          <p>{page.shareUrl}</p>
          <button onClick={copyLink}>Copy Link</button>
        </div>
      </section>

      {nearestTask && (
        <section className="panel reminder">
          <strong>Pengingat:</strong> Deadline terdekat adalah <b>{nearestTask.name}</b> ({formatDeadline(nearestTask.deadlineAt)})
        </section>
      )}

      <TaskForm onSubmit={handleAdd} />

      <section className="panel">
        <FilterTabs value={filter} onChange={setFilter} />
        <TaskList tasks={tasks} onEdit={handleEdit} onDelete={handleDelete} />
      </section>
    </main>
  );
}
