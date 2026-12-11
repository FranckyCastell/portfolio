import type { APIRoute } from 'astro';
import { idiomas, rutaInicio } from '../i18n/idiomas';

// Una URL por idioma, cada una con sus alternativas hreflang.
export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('http://localhost');
  const url = (ruta: string) => new URL(ruta, base).href;
  const alternativas = [
    ...idiomas.map((i) => `    <xhtml:link rel="alternate" hreflang="${i}" href="${url(rutaInicio(i))}"/>`),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${url('/')}"/>`,
  ].join('\n');
  const entradas = idiomas
    .map((i) => `  <url>\n    <loc>${url(rutaInicio(i))}</loc>\n${alternativas}\n  </url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entradas}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
