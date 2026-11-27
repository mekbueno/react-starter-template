import type { FeatureModule } from '@/types/feature';

const modules = import.meta.glob<FeatureModule>('../features/*/feature.ts', {
  eager: true,
  import: 'default',
});

const features = Object.values(modules);

export const featureRoutes = features.flatMap((feature) => feature.routes);
export const featureNav = features.flatMap((feature) => feature.nav ?? []);
