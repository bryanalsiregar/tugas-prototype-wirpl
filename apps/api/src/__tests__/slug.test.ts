import { describe, expect, it } from "vitest";
import { makeSlug } from "../utils/slug.js";

describe("slug", () => {
  it("is url-safe", () => {
    const slug = makeSlug("Tugas Pemrograman Web !!!");
    expect(slug).toMatch(/^[a-z0-9-]+$/);
  });

  it("includes random suffix", () => {
    const a = makeSlug("same");
    const b = makeSlug("same");
    expect(a).not.toBe(b);
  });
});
