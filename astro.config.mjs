import { defineConfig } from 'astro/config';

// Strona statyczna na GitHub Pages pod domeną play-edu.pl.
// format: 'file' daje poznajmy-sie.html, więc adresy zostają takie jak w Drupalu (/poznajmy-sie, bez ukośnika).
export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://play-edu.pl',
  trailingSlash: 'never',
  build: { format: 'file' },
  redirects: {
    '/start': '/',
    '/skontaktuj-sie-z-nami': '/skontaktuj-sie-ze-mna',
  },
});
