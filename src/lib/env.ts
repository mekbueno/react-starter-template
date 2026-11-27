import { z } from 'zod';

/**
 * Validates `import.meta.env` at startup so misconfiguration fails fast
 * instead of surfacing as a confusing runtime bug. Add new variables here
 * and in `src/vite-env.d.ts` / `.env.example`.
 */
const envSchema = z.object({
  VITE_API_URL: z.string().min(1).default('/api'),
  VITE_ENABLE_MOCKS: z.stringbool().default(false),
});

const parsed = envSchema.safeParse(import.meta.env);

if (!parsed.success) {
  throw new Error(`Invalid environment variables:\n${z.prettifyError(parsed.error)}`);
}

export const env = parsed.data;
