import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        fa: ["'Estedad'", 'Tahoma', 'sans-serif'],
        en: ["'Montserrat'", "'Inter'", 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          primary: 'var(--color-primary)',
          secondary: 'var(--color-secondary)',
          accent: 'var(--color-accent)',
          bg: 'var(--bg-primary)',
          surface: 'var(--bg-surface)',
          border: 'var(--bg-border)',
          text: 'var(--text-primary)',
          muted: 'var(--text-muted)',
        },
      },
    },
  },
  plugins: [],
};

export default config;
