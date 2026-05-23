import { z } from "zod";

const safeString = (min: number, max: number) =>
  z
    .string()
    .trim()
    .min(min)
    .max(max)
    .transform((s) => s.replace(/\s+/g, " "));

export const createPageSchema = z.object({
  name: safeString(1, 120)
});

export const createTaskSchema = z.object({
  name: safeString(1, 160),
  description: z.string().trim().max(2000).optional().transform((v) => (v && v.length > 0 ? v : null)),
  deadlineAt: z.string().datetime()
});

export const updateTaskSchema = z
  .object({
    name: safeString(1, 160).optional(),
    description: z.string().trim().max(2000).optional().transform((v) => (v && v.length > 0 ? v : null)),
    deadlineAt: z.string().datetime().optional()
  })
  .refine((v) => Object.values(v).some((x) => x !== undefined), "At least one field is required");
