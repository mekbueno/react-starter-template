import { NavLink, Outlet, useNavigation } from 'react-router';

import { featureNav } from '@/app/features';
import { cn } from '@/lib/utils';
import type { NavItem } from '@/types/feature';

import { ThemeToggle } from './theme-toggle';

const navItems: NavItem[] = [{ to: '/', label: 'Home' }, ...featureNav];

export function RootLayout() {
  const navigation = useNavigation();

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
          <nav aria-label="Main" className="flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100'
                      : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <ThemeToggle />
        </div>
        {navigation.state === 'loading' && (
          <div className="h-0.5 w-full animate-pulse bg-primary-500" aria-hidden="true" />
        )}
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
        <Outlet />
      </main>
    </div>
  );
}
