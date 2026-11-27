import { delay, http, HttpResponse } from 'msw';

import { env } from '@/lib/env';

import type { CreateTodoInput, Todo, UpdateTodoInput } from '../schemas';

const url = (path: string) => `${env.VITE_API_URL}${path}`;

const seed = (): Todo[] => [
  {
    id: '1',
    title: 'Explore the project structure',
    completed: true,
    createdAt: new Date('2026-01-01T09:00:00Z').toISOString(),
  },
  {
    id: '2',
    title: 'Delete src/features/todos when you are ready',
    completed: false,
    createdAt: new Date('2026-01-01T10:00:00Z').toISOString(),
  },
];

let todos = seed();

/** Restore the in-memory database (call in tests' beforeEach). */
export function resetTodos() {
  todos = seed();
}

export const handlers = [
  http.get(url('/todos'), async () => {
    await delay();
    return HttpResponse.json(todos);
  }),

  http.post(url('/todos'), async ({ request }) => {
    await delay();
    const { title } = (await request.json()) as CreateTodoInput;
    const todo: Todo = {
      id: crypto.randomUUID(),
      title,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    todos = [...todos, todo];
    return HttpResponse.json(todo, { status: 201 });
  }),

  http.patch<{ id: string }>(url('/todos/:id'), async ({ params, request }) => {
    await delay();
    const patch = (await request.json()) as Omit<UpdateTodoInput, 'id'>;
    const existing = todos.find((todo) => todo.id === params.id);
    if (!existing) return HttpResponse.json({ message: 'Todo not found' }, { status: 404 });

    const updated = { ...existing, ...patch };
    todos = todos.map((todo) => (todo.id === params.id ? updated : todo));
    return HttpResponse.json(updated);
  }),

  http.delete<{ id: string }>(url('/todos/:id'), async ({ params }) => {
    await delay();
    todos = todos.filter((todo) => todo.id !== params.id);
    return new HttpResponse(null, { status: 204 });
  }),
];
