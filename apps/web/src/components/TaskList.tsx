import { TaskDto } from "../types";
import { formatDeadline } from "../lib/deadline";

interface Props {
  tasks: TaskDto[];
  onEdit: (task: TaskDto) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

function statusLabel(status: TaskDto["status"]): string {
  if (status === "overdue") return "Terlambat";
  if (status === "today_tomorrow") return "Hari Ini/Besok";
  return "Mendatang";
}

export function TaskList({ tasks, onEdit, onDelete }: Props) {
  if (tasks.length === 0) return <p className="empty">Belum ada tugas.</p>;

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <article className="task-card" key={task.id}>
          <header>
            <h4>{task.name}</h4>
            <span className={`badge ${task.status}`}>{statusLabel(task.status)}</span>
          </header>
          {task.description && <p>{task.description}</p>}
          <small>Deadline: {formatDeadline(task.deadlineAt)}</small>
          <div className="actions">
            <button
              onClick={() => {
                const name = prompt("Ubah nama tugas", task.name);
                if (!name) return;
                onEdit({ ...task, name });
              }}
            >
              Edit
            </button>
            <button className="danger" onClick={() => onDelete(task.id)}>
              Hapus
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
