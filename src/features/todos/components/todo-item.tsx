import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

import { useDeleteTodo, useUpdateTodo } from '../api/mutations';
import type { Todo } from '../schemas';

export function TodoItem({ todo }: { todo: Todo }) {
  const updateTodo = useUpdateTodo();
  const deleteTodo = useDeleteTodo();
  const checkboxId = `todo-${todo.id}`;

  return (
    <li className="flex items-center gap-3 px-4 py-3">
      <input
        id={checkboxId}
        type="checkbox"
        checked={todo.completed}
        onChange={(event) => {
          updateTodo.mutate({ id: todo.id, completed: event.target.checked });
        }}
        className="size-4 accent-primary-600"
      />
      <label
        htmlFor={checkboxId}
        className={cn('flex-1 text-sm', todo.completed && 'text-zinc-400 line-through')}
      >
        {todo.title}
      </label>
      <Button
        variant="danger"
        size="sm"
        disabled={deleteTodo.isPending}
        onClick={() => {
          deleteTodo.mutate(todo.id);
        }}
        aria-label={`Delete "${todo.title}"`}
      >
        Delete
      </Button>
    </li>
  );
}
