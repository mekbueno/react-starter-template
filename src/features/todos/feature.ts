import type { FeatureModule } from '@/types/feature';

/**
 * Example feature. Delete the whole `src/features/todos` folder to remove it;
 * routes, nav and mocks are discovered automatically, so nothing else needs to change.
 */
const todosFeature: FeatureModule = {
  routes: [
    {
      path: 'todos',
      lazy: async () => ({ Component: (await import('./pages/todos-page')).TodosPage }),
    },
  ],
  nav: [{ to: '/todos', label: 'Todos' }],
};

export default todosFeature;
