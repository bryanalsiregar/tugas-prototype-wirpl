import { Router } from "express";
import { deleteTask, updateTask } from "../services/taskService.js";
import { updateTaskSchema } from "../utils/validation.js";

export const tasksRouter = Router();

tasksRouter.patch("/:id", async (req, res, next) => {
  try {
    const body = updateTaskSchema.parse(req.body);
    const task = await updateTask(req.params.id, body);
    res.json(task);
  } catch (err) {
    next(err);
  }
});

tasksRouter.delete("/:id", async (req, res, next) => {
  try {
    await deleteTask(req.params.id);
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});
