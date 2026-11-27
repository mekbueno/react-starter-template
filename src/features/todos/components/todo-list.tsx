import { useQuery } from '@tanstack/react-query';

import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { getErrorMessage } from '@/lib/api-error';

import { todosQueryOptions } from '../api/queries';
import { TodoItem } from './todo-item';

export function TodoList() {
  const { data: todos, isPending, isError, error, refetch } = useQuery(todosQueryOptions());

  if (isPending) {
    return (
      <div className="flex justify-center py-8 text-zinc-500">
        <Spinner label="Loading todos" />
      </div>
    );
  }

  if (isError) {
    return (
      <div role="alert" className="space-y-3 py-8 text-center">
        <p className="text-red-600 dark:text-red-400">{getErrorMessage(error)}</p>
        <Button variant="secondary" onClick={() => void refetch()}>
          Retry
        </Button>
      </div>
    );
  }

  if (todos.length === 0) {
    return <p className="py-8 text-center text-zinc-500">Nothing to do yet. Add a todo above.</p>;
  }

  const remaining = todos.filter((todo) => !todo.completed).length;

  return (
    <div className="space-y-2">
      <ul className="divide-y divide-zinc-200 rounded-lg border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>
      <p className="text-sm text-zinc-500">{remaining} remaining</p>
    </div>
  );
}
