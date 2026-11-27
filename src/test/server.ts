import { setupServer } from 'msw/node';

import { handlers } from '@/mocks/handlers';

/** MSW server for tests. Override per test with `server.use(...)`. */
export const server = setupServer(...handlers);
