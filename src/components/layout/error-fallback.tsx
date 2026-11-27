import type { FallbackProps } from 'react-error-boundary';

import { Button } from '@/components/ui/button';
import { getErrorMessage } from '@/lib/api-error';

/** Last-resort fallback for errors thrown outside the router (e.g. in providers). */
export function ErrorFallback({ error, resetErrorBoundary }: FallbackProps) {
  return (
    <div role="alert" className="mx-auto max-w-lg px-4 py-24 text-center">
      <h1 className="text-2xl font-semibold">Something went wrong</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">{getErrorMessage(error)}</p>
      <Button className="mt-6" onClick={resetErrorBoundary}>
        Try again
      </Button>
    </div>
  );
}
