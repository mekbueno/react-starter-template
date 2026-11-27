import { isRouteErrorResponse, Link, useRouteError } from 'react-router';

import { getErrorMessage } from '@/lib/api-error';

/** Rendered by the router when a route throws while rendering or loading. */
export function RouteError() {
  const error = useRouteError();

  const title = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : 'Unexpected error';
  const message = isRouteErrorResponse(error) ? undefined : getErrorMessage(error);

  if (import.meta.env.DEV) console.error(error);

  return (
    <div role="alert" className="mx-auto max-w-lg px-4 py-24 text-center">
      <h1 className="text-2xl font-semibold">{title}</h1>
      {message && <p className="mt-2 text-zinc-600 dark:text-zinc-400">{message}</p>}
      <Link to="/" className="mt-6 inline-block font-medium text-primary-600 hover:underline">
        Back to home
      </Link>
    </div>
  );
}
