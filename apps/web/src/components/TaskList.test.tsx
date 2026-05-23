import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TaskList } from "./TaskList";

const tasks = [
  {
    id: "1",
    pageId: "p",
    name: "Task Late",
    description: "desc",
    deadlineAt: "2026-05-20T10:00:00.000Z",
    createdAt: "2026-05-20T10:00:00.000Z",
    updatedAt: "2026-05-20T10:00:00.000Z",
    status: "overdue" as const
  }
];

describe("TaskList", () => {
  it("renders task status badge", () => {
    render(<TaskList tasks={tasks} onDelete={vi.fn()} onEdit={vi.fn()} />);
    expect(screen.getByText("Terlambat")).toBeInTheDocument();
  });
});
