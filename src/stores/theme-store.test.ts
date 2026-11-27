import { beforeEach, describe, expect, it } from 'vitest';

import { useThemeStore } from './theme-store';

describe('useThemeStore', () => {
  beforeEach(() => {
    useThemeStore.setState({ theme: 'system' });
    localStorage.clear();
  });

  it('defaults to the system theme', () => {
    expect(useThemeStore.getState().theme).toBe('system');
  });

  it('updates and persists the theme', () => {
    useThemeStore.getState().setTheme('dark');

    expect(useThemeStore.getState().theme).toBe('dark');
    expect(localStorage.getItem('theme')).toContain('"theme":"dark"');
  });
});
