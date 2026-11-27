import { z } from 'zod';

export const todoSchema = z.object({
  id: z.string(),
  title: z.string(),
  completed: z.boolean(),
  createdAt: z.iso.datetime(),
});

export type Todo = z.infer<typeof todoSchema>;

export const createTodoSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Title is required')
    .max(100, 'Title must be 100 characters or less'),
});

export type CreateTodoInput = z.infer<typeof createTodoSchema>;

export type UpdateTodoInput = Pick<Todo, 'id'> & Partial<Pick<Todo, 'title' | 'completed'>>;
