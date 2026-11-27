import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { Todo, UpdateTodoInput } from '../schemas';
import { todoKeys, todosQueryOptions } from './queries';
import { createTodo, deleteTodo, updateTodo } from './todos-api';

export function useCreateTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTodo,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: todoKeys.all }),
  });
}

/** Optimistic update: the UI changes immediately and rolls back if the request fails. */
export function useUpdateTodo() {
  const queryClient = useQueryClient();
  const { queryKey } = todosQueryOptions();

  return useMutation({
    mutationFn: updateTodo,
    onMutate: async (patch: UpdateTodoInput) => {
      await queryClient.cancelQueries({ queryKey });
      const previous = queryClient.getQueryData(queryKey);

      queryClient.setQueryData(queryKey, (old) =>
        old?.map((todo): Todo => (todo.id === patch.id ? { ...todo, ...patch } : todo)),
      );

      return { previous };
    },
    onError: (_error, _patch, context) => {
      if (context?.previous) queryClient.setQueryData(queryKey, context.previous);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: todoKeys.all }),
  });
}

export function useDeleteTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: todoKeys.all }),
  });
}
