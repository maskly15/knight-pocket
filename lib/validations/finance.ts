import { z } from "zod";

export const transactionCreateSchema = z.object({
  type: z.enum(["income", "expense"]),
  amount: z.number().positive(),
  description: z.string().min(1).max(200),
  categoryId: z.number().int().positive(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  note: z.string().max(500).optional()
});

export const transactionUpdateSchema = transactionCreateSchema.partial();

export const categorySchema = z.object({
  name: z.string().min(1).max(100),
  type: z.enum(["income", "expense", "both"]),
  color: z.string().default("#6366f1"),
  icon: z.string().default("tag")
});
