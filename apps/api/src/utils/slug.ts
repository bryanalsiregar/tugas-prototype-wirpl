import crypto from "node:crypto";

export function makeSlug(input: string): string {
  const base = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .slice(0, 40);

  const suffix = crypto.randomBytes(4).toString("hex");
  return `${base || "task-page"}-${suffix}`;
}
