'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const LINKS = [
  { href: '#projects', label: 'PROJECTS' },
  { href: '#blog', label: 'BLOG' },
  { href: '#about', label: 'ABOUT' },
  { href: '#resume', label: 'RESUME' },
];

export default function CodeNestHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header className="absolute inset-x-0 top-0 z-50 px-5 pt-6 md:px-10 lg:px-14">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link
            href="/"
            className="font-[family-name:var(--font-inter)] text-lg font-semibold tracking-tight text-white"
            aria-label="CodeNest home"
          >
            CodeNest
          </Link>

          <nav className="hidden items-center gap-10 md:flex" aria-label="Main">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-[family-name:var(--font-inter)] text-[16px] text-white/85 transition-colors hover:text-[#5ed29c]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white md:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
        </div>
      </header>

      <div
        className={cn(
          'fixed inset-0 z-[60] bg-[#070b0a]/95 backdrop-blur-md transition-opacity duration-300 md:hidden',
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
        )}
        aria-hidden={!open}
      >
        <div className="flex h-full flex-col px-6 py-6">
          <div className="flex items-center justify-between">
            <span className="font-[family-name:var(--font-inter)] text-lg font-semibold text-white">CodeNest</span>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="mt-16 flex flex-col gap-8" aria-label="Mobile">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-[family-name:var(--font-inter)] text-2xl font-medium text-white transition-colors hover:text-[#5ed29c]"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link
            href="#get-started"
            className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#5ed29c] px-6 py-3 font-[family-name:var(--font-inter)] text-sm font-bold uppercase tracking-wide text-[#070b0a]"
            onClick={() => setOpen(false)}
          >
            Get Started
            <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </div>
    </>
  );
}
