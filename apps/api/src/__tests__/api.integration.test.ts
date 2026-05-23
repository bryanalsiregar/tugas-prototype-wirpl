import request from "supertest";
import { beforeAll, describe, expect, it } from "vitest";
import { createApp } from "../app.js";
import { migrate } from "../db/migrate.js";
import { pool } from "../db/pool.js";

const runIntegration = !!process.env.DATABASE_URL;
const suite = runIntegration ? describe : describe.skip;

suite("api integration", () => {
  const app = createApp();
  let slug = "";
  let taskId = "";

  beforeAll(async () => {
    await migrate();
  });

  it("creates page", async () => {
    const res = await request(app).post("/api/pages").send({ name: "Kelompok X" });
    expect(res.status).toBe(201);
    slug = res.body.slug;
  });

  it("gets page", async () => {
    const res = await request(app).get(`/api/pages/${slug}`);
    expect(res.status).toBe(200);
    expect(res.body.slug).toBe(slug);
  });

  it("creates and lists task", async () => {
    const created = await request(app)
      .post(`/api/pages/${slug}/tasks`)
      .send({ name: "Tugas 1", description: "Bab 1", deadlineAt: new Date(Date.now() + 86400000).toISOString() });

    expect(created.status).toBe(201);
    taskId = created.body.id;

    const listed = await request(app).get(`/api/pages/${slug}/tasks?filter=all`);
    expect(listed.status).toBe(200);
    expect(listed.body.tasks.length).toBeGreaterThan(0);
  });

  it("updates and deletes task", async () => {
    const updated = await request(app).patch(`/api/tasks/${taskId}`).send({ name: "Tugas 1 Revisi" });
    expect(updated.status).toBe(200);
    expect(updated.body.name).toBe("Tugas 1 Revisi");

    const deleted = await request(app).delete(`/api/tasks/${taskId}`);
    expect(deleted.status).toBe(200);
    expect(deleted.body.success).toBe(true);
  });

  it("returns validation error", async () => {
    const res = await request(app).post(`/api/pages/${slug}/tasks`).send({ name: "", deadlineAt: "invalid" });
    expect(res.status).toBe(400);
    expect(res.body.code).toBe("VALIDATION_ERROR");
  });

  it("returns page not found", async () => {
    const res = await request(app).get("/api/pages/unknown/tasks");
    expect(res.status).toBe(404);
    expect(res.body.code).toBe("PAGE_NOT_FOUND");
  });
});

process.on("beforeExit", async () => {
  await pool.end();
});
