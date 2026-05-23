import { describe, expect, it } from "vitest";
import { createPageSchema, createTaskSchema } from "../utils/validation.js";

describe("validation", () => {
  it("accepts valid page", () => {
    const data = createPageSchema.parse({ name: " Pemrograman Web " });
    expect(data.name).toBe("Pemrograman Web");
  });

  it("rejects invalid task deadline", () => {
    expect(() =>
      createTaskSchema.parse({ name: "A", description: "desc", deadlineAt: "not-a-date" })
    ).toThrow();
  });
});
