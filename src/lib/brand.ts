/**
 * Parsian IT — Brand Kit v4
 * Source: parsian_brand_kit_v4.html
 */
export const BRAND = {
  teal: '#00c9a7',
  purple: '#802392',
  orange: '#e85d2f',
  dark: '#0d0d1a',
  dark2: '#12122a',
  mid: '#1e1e3a',
  light: '#f4f4f8',
  gray: '#888888',
  pageBg: '#08080f',
} as const;

export const BRAND_FONT = 'Montserrat';

/** Horizontal lockup aspect ratio (753×240) — design system vector rebuild, 1405-08-16 */
export const LOGO_WORDMARK_ASPECT = 753 / 240;

export const LOGO_PATHS = {
  /** Wordmark for dark backgrounds / dark theme */
  wordmarkDark: '/brand/logo-on-dark.svg',
  /** Wordmark for light backgrounds / light theme */
  wordmarkLight: '/brand/logo-on-light.svg',
  /** P icon only */
  icon: '/logo.png',
} as const;
