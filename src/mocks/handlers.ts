import type { RequestHandler } from 'msw';

/**
 * Collects MSW handlers from every `src/features/<name>/mocks/handlers.ts`
 * (named export `handlers`). Add shared handlers to the array below.
 */
const featureHandlers = import.meta.glob<RequestHandler[]>('../features/*/mocks/handlers.ts', {
  eager: true,
  import: 'handlers',
});

export const handlers: RequestHandler[] = [...Object.values(featureHandlers).flat()];
