'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import type { Locale } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { WIDGETS_LABEL, WIDGETS_NAV, isCurrentNav, localizeNavHref, type WidgetNavItem } from '@/config/widgets-nav';

/**
 * Desktop dropdown («ویجت‌ها» by default; pass label/items/activePrefix for other menus). Opens on click or hover, closes on Escape,
 * outside click or after choosing an item. Arrow keys move between items.
 */
interface Props {
  locale: Locale;
  pathname: string;
  label?: string;
  items?: WidgetNavItem[];
  /** the trigger looks active when the path contains this */
  activePrefix?: string;
}

export default function WidgetsMenu({ locale, pathname, label, items: list = WIDGETS_NAV, activePrefix = '/plugins/' }: Props) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLLIElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const lastPointer = useRef<string>('');
  const menuId = useId();
  const active = pathname.includes(activePrefix);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onDoc);
    return () => document.removeEventListener('pointerdown', onDoc);
  }, [open]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const items = () => Array.from(rootRef.current?.querySelectorAll<HTMLAnchorElement>('.widgets-menu__item') ?? []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape' && open) {
      e.preventDefault();
      setOpen(false);
      btnRef.current?.focus();
      return;
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) setOpen(true);
      window.requestAnimationFrame(() => {
        const list = items();
        if (!list.length) return;
        const i = list.indexOf(document.activeElement as HTMLAnchorElement);
        const next = e.key === 'ArrowDown' ? (i + 1) % list.length : (i - 1 + list.length) % list.length;
        list[i === -1 ? 0 : next].focus();
      });
    }
  };

  return (
    <li
      ref={rootRef}
      className="widgets-menu"
      onPointerEnter={(e) => {
        if (e.pointerType !== 'mouse') return;
        window.clearTimeout(closeTimer.current);
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'mouse') return;
        closeTimer.current = window.setTimeout(() => setOpen(false), 180);
      }}
      onKeyDown={onKeyDown}
    >
      <button
        ref={btnRef}
        type="button"
        className={cn('navbar__link widgets-menu__trigger', active && 'navbar__link--active')}
        aria-expanded={open}
        aria-controls={menuId}
        onPointerDown={(e) => {
          lastPointer.current = e.pointerType;
        }}
        onClick={() => {
          // a mouse has already opened it on hover, so a click must not close it again
          if (lastPointer.current === 'mouse') setOpen(true);
          else setOpen((v) => !v);
          lastPointer.current = '';
        }}
      >
        {label ?? WIDGETS_LABEL[locale]}
        <ChevronDown size={14} aria-hidden className="widgets-menu__chev" />
      </button>
      <div id={menuId} className={cn('widgets-menu__panel', list.length > 6 && 'widgets-menu__panel--wide', open && 'is-open')} hidden={!open}>
        <ul>
          {list.map((w) => (
            <li key={w.slug}>
              <Link
                href={localizeNavHref(w.href, locale)}
                className={cn('widgets-menu__item', isCurrentNav(pathname, localizeNavHref(w.href, locale)) && 'is-current')}
                aria-current={isCurrentNav(pathname, localizeNavHref(w.href, locale)) ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                <span className="widgets-menu__name">{w.label[locale]}</span>
                <span className="widgets-menu__note">{w.note[locale]}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
