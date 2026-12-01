import { LOGO_PATHS } from '@/lib/brand';

export type Theme = 'dark' | 'light';

export const THEME_STORAGE_KEY = 'parsian-theme';

export function getStoredTheme(): Theme | null {
  if (typeof window === 'undefined') return null;
  try {
    const v = localStorage.getItem(THEME_STORAGE_KEY);
    return v === 'light' || v === 'dark' ? v : null;
  } catch {
    return null;
  }
}

export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.remove('dark', 'light');
  root.classList.add(theme);
  root.style.colorScheme = theme;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    /* ignore */
  }
}

export function getInitialTheme(): Theme {
  const stored = getStoredTheme();
  if (stored) return stored;
  return 'light';
}

/** تم تیره / پس‌زمینه تیره → وردمارک روشن | تم روشن → وردمارک تیره */
export function getLogoSrc(theme: Theme): string {
  return theme === 'light' ? LOGO_PATHS.wordmarkLight : LOGO_PATHS.wordmarkDark;
}
