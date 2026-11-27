import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';

/** React 19 passes `ref` as a regular prop, so this works with react-hook-form's `register`. */
export function Input({ className, ...props }: ComponentProps<'input'>) {
  return (
    <input
      className={cn(
        'h-10 w-full rounded-md border border-zinc-300 bg-white px-3 text-sm shadow-xs',
        'placeholder:text-zinc-400 dark:border-zinc-700 dark:bg-zinc-900',
        'focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:outline-none',
        'aria-invalid:border-red-500 aria-invalid:focus-visible:ring-red-500',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  );
}
