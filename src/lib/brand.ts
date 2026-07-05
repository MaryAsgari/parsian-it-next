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

/** Horizontal wordmark aspect ratio (520×130) */
export const LOGO_WORDMARK_ASPECT = 520 / 130;

export const LOGO_PATHS = {
  /** Wordmark for dark backgrounds / dark theme */
  wordmarkDark: '/logo-horizontal-dark.svg',
  /** Wordmark for light backgrounds / light theme */
  wordmarkLight: '/logo-horizontal-light.svg',
  /** P icon only */
  icon: '/logo-icon.png',
} as const;
