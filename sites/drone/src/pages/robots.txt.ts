import type { APIRoute } from 'astro';
import { indexar } from '../config';

// Se permite rastrear siempre: mientras indexar = false, las páginas llevan
// noindex y los buscadores tienen que poder leerlo.
export const GET: APIRoute = ({ site }) => {
  const lineas = ['User-agent: *', 'Allow: /'];
  if (indexar && site) lineas.push('', `Sitemap: ${new URL('/sitemap.xml', site).href}`);
  return new Response(lineas.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
