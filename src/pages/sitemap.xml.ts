import type { APIRoute } from 'astro';
import { casePath, cases } from '../content/cases';

/** Páginas que devem aparecer na busca, em pares [português, inglês]. */
const pairs = [['/', '/en/'], ...cases.pt.map(({ slug }) => [casePath('pt', slug), casePath('en', slug)])];

export const GET: APIRoute = ({ site }) => {
  const abs = (path: string) => new URL(path, site).href;
  const link = (lang: string, path: string) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${abs(path)}"/>`;
  const urls = pairs.flatMap(([pt, en]) =>
    [pt, en].map((path) => `<url><loc>${abs(path)}</loc>${link('pt-BR', pt)}${link('en', en)}${link('x-default', en)}</url>`));
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
