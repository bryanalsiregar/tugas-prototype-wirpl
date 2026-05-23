import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPage } from "../api/client";

export function HomePage() {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const page = await createPage(name.trim());
      navigate(`/p/${page.slug}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal membuat halaman");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container home">
      <section className="hero panel">
        <h1>WIRPL Task Board</h1>
        <p>Buat satu halaman tugas, bagikan link, dan kelola deadline bersama kelompokmu.</p>
        <form onSubmit={handleSubmit}>
          <label>
            Nama Halaman Tugas
            <input value={name} onChange={(e) => setName(e.target.value)} maxLength={120} required />
          </label>
          <button type="submit" disabled={loading}>
            {loading ? "Membuat..." : "Buat Halaman Tugas Baru"}
          </button>
        </form>
        {error && <p className="error">{error}</p>}
      </section>
    </main>
  );
}
