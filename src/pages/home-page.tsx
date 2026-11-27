const stack = [
  'React 19 + TypeScript',
  'Vite',
  'Tailwind CSS v4',
  'React Router',
  'TanStack Query',
  'Zustand',
  'Axios',
  'React Hook Form + Zod',
  'Vitest + Testing Library + MSW',
];

export function HomePage() {
  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">React Starter</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Edit <code className="font-mono text-sm">src/pages/home-page.tsx</code> to get started.
        </p>
      </div>
      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {stack.map((item) => (
          <li
            key={item}
            className="rounded-lg border border-zinc-200 px-4 py-3 text-sm dark:border-zinc-800"
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
