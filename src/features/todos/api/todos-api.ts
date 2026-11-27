import { z } from 'zod';

import { apiClient } from '@/lib/api-client';

import { type CreateTodoInput, todoSchema, type UpdateTodoInput } from '../schemas';

// Raw HTTP calls. Responses are validated with Zod so the UI never sees malformed data.

export async function fetchTodos() {
  const { data } = await apiClient.get<unknown>('/todos');
  return z.array(todoSchema).parse(data);
}

export async function createTodo(input: CreateTodoInput) {
  const { data } = await apiClient.post<unknown>('/todos', input);
  return todoSchema.parse(data);
}

export async function updateTodo({ id, ...patch }: UpdateTodoInput) {
  const { data } = await apiClient.patch<unknown>(`/todos/${id}`, patch);
  return todoSchema.parse(data);
}

export async function deleteTodo(id: string) {
  await apiClient.delete(`/todos/${id}`);
}
