import { defineConfig } from 'astro/config';

// SITE_URL define o endereço usado em canonical, hreflang e Open Graph.
// Na Vercel, o domínio de produção do projeto é usado quando ela não existe.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL ?? (vercel ? `https://${vercel}` : 'http://localhost:4321');

export default defineConfig({
  site,
  i18n: { defaultLocale: 'pt', locales: ['pt', 'en'] },
  build: { inlineStylesheets: 'always' },
  // O minificador junta animation-timeline no atalho `animation`, que o Chrome
  // não aceita: as animações ligadas ao scroll param sem nenhum erro.
  vite: { build: { cssMinify: false } },
});
