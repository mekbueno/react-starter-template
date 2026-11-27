import type { RouteObject } from 'react-router';

export interface NavItem {
  to: string;
  label: string;
}

/**
 * Contract for a self-contained feature. Any `src/features/<name>/feature.ts`
 * default-exporting this shape is picked up automatically by the router and nav,
 * so adding or deleting a feature folder needs no changes elsewhere.
 */
export interface FeatureModule {
  routes: RouteObject[];
  nav?: NavItem[];
}
