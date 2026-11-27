import { Button } from '@/components/ui/button';
import { type Theme, useThemeStore } from '@/stores/theme-store';

const order: Theme[] = ['light', 'dark', 'system'];
const icons: Record<Theme, string> = { light: '☀️', dark: '🌙', system: '💻' };

export function ThemeToggle() {
  const theme = useThemeStore((state) => state.theme);
  const setTheme = useThemeStore((state) => state.setTheme);
  const next = order[(order.indexOf(theme) + 1) % order.length] ?? 'system';

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => {
        setTheme(next);
      }}
      aria-label={`Theme: ${theme}. Switch to ${next}.`}
      title={`Theme: ${theme}`}
    >
      <span aria-hidden="true">{icons[theme]}</span>
    </Button>
  );
}
