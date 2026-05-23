import { Router } from "express";
import { env } from "../config/env.js";
import { createPage, getPageBySlug } from "../services/pageService.js";
import { createTask, listTasks } from "../services/taskService.js";
import type { TaskFilter } from "../types/index.js";
import { createPageSchema, createTaskSchema } from "../utils/validation.js";

const ALLOWED_FILTERS: TaskFilter[] = ["all", "upcoming", "today_tomorrow", "overdue", "newest"];

export const pagesRouter = Router();

pagesRouter.post("/", async (req, res, next) => {
  try {
    const body = createPageSchema.parse(req.body);
    const page = await createPage(body.name, env.APP_BASE_URL);
    res.status(201).json(page);
  } catch (err) {
    next(err);
  }
});

pagesRouter.get("/:slug", async (req, res, next) => {
  try {
    const page = await getPageBySlug(req.params.slug, env.APP_BASE_URL);
    res.json(page);
  } catch (err) {
    next(err);
  }
});

pagesRouter.get("/:slug/tasks", async (req, res, next) => {
  try {
    const rawFilter = (req.query.filter as string | undefined) ?? "all";
    const filter = ALLOWED_FILTERS.includes(rawFilter as TaskFilter) ? (rawFilter as TaskFilter) : "all";
    const result = await listTasks(req.params.slug, filter);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

pagesRouter.post("/:slug/tasks", async (req, res, next) => {
  try {
    const body = createTaskSchema.parse(req.body);
    const task = await createTask(req.params.slug, body);
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
});
