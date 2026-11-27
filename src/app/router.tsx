import { createBrowserRouter } from 'react-router';

import { RootLayout } from '@/components/layout/root-layout';
import { RouteError } from '@/components/layout/route-error';
import { FullPageSpinner } from '@/components/ui/spinner';

import { featureRoutes } from './features';

export function createRouter() {
  return createBrowserRouter([
    {
      path: '/',
      element: <RootLayout />,
      errorElement: <RouteError />,
      hydrateFallbackElement: <FullPageSpinner />,
      children: [
        {
          index: true,
          lazy: async () => ({ Component: (await import('@/pages/home-page')).HomePage }),
        },
        // Routes contributed by src/features/*/feature.ts
        ...featureRoutes,
        {
          path: '*',
          lazy: async () => ({ Component: (await import('@/pages/not-found-page')).NotFoundPage }),
        },
      ],
    },
  ]);
}
