import { describe, expect, it } from "vitest";
import { applyLocalFilter, getTaskStatusLocal, nearestUpcomingTask } from "./deadline";

describe("deadline lib", () => {
  it("classifies status", () => {
    const now = new Date("2026-05-23T10:00:00.000Z");
    expect(getTaskStatusLocal("2026-05-22T10:00:00.000Z", now)).toBe("overdue");
    expect(getTaskStatusLocal("2026-05-24T10:00:00.000Z", now)).toBe("today_tomorrow");
    expect(getTaskStatusLocal("2026-05-30T10:00:00.000Z", now)).toBe("upcoming");
  });

  it("applies local filter", () => {
    const now = new Date("2026-05-23T10:00:00.000Z");
    const tasks = [
      { id: "1", pageId: "p", name: "A", description: null, deadlineAt: "2026-05-22T10:00:00.000Z", createdAt: "2026-05-20T10:00:00.000Z", updatedAt: "2026-05-20T10:00:00.000Z", status: "upcoming" as const },
      { id: "2", pageId: "p", name: "B", description: null, deadlineAt: "2026-05-30T10:00:00.000Z", createdAt: "2026-05-21T10:00:00.000Z", updatedAt: "2026-05-21T10:00:00.000Z", status: "upcoming" as const }
    ];
    expect(applyLocalFilter(tasks, "overdue", now)).toHaveLength(1);
  });

  it("returns nearest upcoming", () => {
    const tasks = [
      {
        id: "1",
        pageId: "p",
        name: "Later",
        description: null,
        deadlineAt: new Date(Date.now() + 7200000).toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        status: "upcoming" as const
      },
      {
        id: "2",
        pageId: "p",
        name: "Soon",
        description: null,
        deadlineAt: new Date(Date.now() + 3600000).toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        status: "today_tomorrow" as const
      }
    ];

    expect(nearestUpcomingTask(tasks)?.id).toBe("2");
  });
});
