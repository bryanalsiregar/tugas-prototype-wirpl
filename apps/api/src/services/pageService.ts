import { pool } from "../db/pool.js";
import { ApiError } from "../utils/errors.js";
import { makeSlug } from "../utils/slug.js";
import type { PageDto } from "../types/index.js";

export async function createPage(name: string, appBaseUrl: string): Promise<PageDto> {
  for (let i = 0; i < 5; i += 1) {
    const slug = makeSlug(name);
    try {
      const { rows } = await pool.query(
        `INSERT INTO task_pages(name, slug) VALUES ($1, $2) RETURNING id, name, slug, created_at`,
        [name, slug]
      );
      const row = rows[0];
      return {
        id: row.id,
        name: row.name,
        slug: row.slug,
        shareUrl: `${appBaseUrl}/p/${row.slug}`,
        createdAt: row.created_at.toISOString()
      };
    } catch (err: any) {
      if (err?.code !== "23505") throw err;
    }
  }
  throw new ApiError("SLUG_COLLISION", "Failed to generate unique page link", 500);
}

export async function getPageBySlug(slug: string, appBaseUrl: string): Promise<PageDto> {
  const { rows } = await pool.query(`SELECT id, name, slug, created_at FROM task_pages WHERE slug = $1`, [slug]);
  const row = rows[0];
  if (!row) throw new ApiError("PAGE_NOT_FOUND", "Task page not found", 404);

  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    shareUrl: `${appBaseUrl}/p/${row.slug}`,
    createdAt: row.created_at.toISOString()
  };
}
