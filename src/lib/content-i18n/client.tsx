'use client';

import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { makeCt, normalizeLocale, type ContentLocale, type Ct, type Dict } from './core';

/**
 * Client-side content translation: const ct = useCt(); ct('فارسی').
 * The [locale] layout passes only the strings client components use (client.<locale>.json), and nothing on fa.
 */
const Ctx = createContext<{ locale: ContentLocale; dict: Dict | null }>({ locale: 'fa', dict: null });

export function ContentLocaleProvider({ locale, dict, children }: { locale: string; dict: Dict | null; children: ReactNode }) {
  const value = useMemo(() => ({ locale: normalizeLocale(locale), dict }), [locale, dict]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCt(): Ct {
  const { locale, dict } = useContext(Ctx);
  return useMemo(() => makeCt(dict, locale), [dict, locale]);
}
