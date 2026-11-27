import { TodoForm } from '../components/todo-form';
import { TodoList } from '../components/todo-list';

export function TodosPage() {
  return (
    <section className="mx-auto max-w-xl space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight">Todos</h1>
        <p className="text-sm text-zinc-500">
          Example feature: TanStack Query + Axios + React Hook Form + Zod, served by MSW.
        </p>
      </div>
      <TodoForm />
      <TodoList />
    </section>
  );
}
