// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Dominio público: se usa en canonical, hreflang, sitemap y Open Graph.
  site: 'https://mydrone.francastell.com',
  i18n: {
    locales: ['es', 'ca', 'en'],
    defaultLocale: 'es',
    routing: { prefixDefaultLocale: false },
  },
  // 'preserve': ca/404.astro → ca/404.html, que es el que busca Workers Static Assets
  // (not_found_handling = "404-page") para las rutas de /ca/. Los index siguen en /ca/index.html.
  build: { format: 'preserve' },
  vite: {
    plugins: [tailwindcss()],
  },
});
