import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { TaskForm } from "./TaskForm";

describe("TaskForm", () => {
  it("submits valid payload", async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    render(<TaskForm onSubmit={onSubmit} />);

    await userEvent.type(screen.getByLabelText(/Nama Tugas/i), "Tugas A");
    await userEvent.type(screen.getByLabelText(/Deskripsi/i), "Deskripsi A");
    await userEvent.type(screen.getByLabelText(/Deadline/i), "2026-05-24T10:00");

    await userEvent.click(screen.getByRole("button", { name: /Simpan Tugas/i }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });
});
