import { queryOptions } from '@tanstack/react-query';

import { fetchTodos } from './todos-api';

/** Query key factory: one source of truth for cache keys and invalidation. */
export const todoKeys = {
  all: ['todos'] as const,
  lists: () => [...todoKeys.all, 'list'] as const,
};

export const todosQueryOptions = () =>
  queryOptions({
    queryKey: todoKeys.lists(),
    queryFn: fetchTodos,
  });
