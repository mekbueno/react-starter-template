import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getErrorMessage } from '@/lib/api-error';

import { useCreateTodo } from '../api/mutations';
import { type CreateTodoInput, createTodoSchema } from '../schemas';

export function TodoForm() {
  const createTodo = useCreateTodo();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateTodoInput>({
    resolver: zodResolver(createTodoSchema),
    defaultValues: { title: '' },
  });

  const onSubmit = async (values: CreateTodoInput) => {
    await createTodo.mutateAsync(values);
    reset();
  };

  const errorMessage =
    errors.title?.message ?? (createTodo.isError ? getErrorMessage(createTodo.error) : undefined);

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-2">
      <div className="flex gap-2">
        <label htmlFor="todo-title" className="sr-only">
          New todo
        </label>
        <Input
          id="todo-title"
          placeholder="What needs to be done?"
          autoComplete="off"
          aria-invalid={errorMessage ? true : undefined}
          aria-describedby={errorMessage ? 'todo-title-error' : undefined}
          {...register('title')}
        />
        <Button type="submit" disabled={createTodo.isPending}>
          {createTodo.isPending ? 'Adding…' : 'Add'}
        </Button>
      </div>
      {errorMessage && (
        <p id="todo-title-error" role="alert" className="text-sm text-red-600 dark:text-red-400">
          {errorMessage}
        </p>
      )}
    </form>
  );
}
