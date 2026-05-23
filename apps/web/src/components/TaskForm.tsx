import { FormEvent, useState } from "react";

interface Props {
  onSubmit: (payload: { name: string; description: string; deadlineAt: string }) => Promise<void>;
}

export function TaskForm({ onSubmit }: Props) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [deadlineAt, setDeadlineAt] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !deadlineAt) return;

    setLoading(true);
    try {
      await onSubmit({
        name: name.trim(),
        description: description.trim(),
        deadlineAt: new Date(deadlineAt).toISOString()
      });
      setName("");
      setDescription("");
      setDeadlineAt("");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="panel" onSubmit={handleSubmit}>
      <h3>Tambah Tugas</h3>
      <label>
        Nama Tugas
        <input value={name} onChange={(e) => setName(e.target.value)} required maxLength={160} />
      </label>
      <label>
        Deskripsi
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} maxLength={2000} rows={3} />
      </label>
      <label>
        Deadline
        <input type="datetime-local" value={deadlineAt} onChange={(e) => setDeadlineAt(e.target.value)} required />
      </label>
      <button disabled={loading} type="submit">
        {loading ? "Menyimpan..." : "Simpan Tugas"}
      </button>
    </form>
  );
}
