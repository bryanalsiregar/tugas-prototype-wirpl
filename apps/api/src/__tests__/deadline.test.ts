import { describe, expect, it } from "vitest";
import { filterTasksByType, getTaskStatus } from "../utils/deadline.js";

describe("deadline utils", () => {
  const now = new Date("2026-05-23T10:00:00.000Z");

  it("classifies overdue task", () => {
    expect(getTaskStatus("2026-05-22T10:00:00.000Z", now)).toBe("overdue");
  });

  it("classifies today/tomorrow task", () => {
    expect(getTaskStatus("2026-05-24T09:00:00.000Z", now)).toBe("today_tomorrow");
  });

  it("classifies upcoming task", () => {
    expect(getTaskStatus("2026-05-30T09:00:00.000Z", now)).toBe("upcoming");
  });

  it("filters newest", () => {
    const tasks = [
      { id: "1", deadlineAt: "2026-05-24T09:00:00.000Z", createdAt: "2026-05-01T00:00:00.000Z" },
      { id: "2", deadlineAt: "2026-05-21T09:00:00.000Z", createdAt: "2026-05-03T00:00:00.000Z" }
    ];

    const ids = filterTasksByType(tasks, "newest", now).map((t) => t.id);
    expect(ids).toEqual(["2", "1"]);
  });
});
