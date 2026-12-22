import { defineConfig } from 'astro/config';
import { BASE, MIT_PDF, ORIGIN } from './site.config.mjs';

export default defineConfig({
  site: ORIGIN || undefined,
  base: BASE,
  outDir: MIT_PDF ? './dist-pdf' : './dist', // private Fassung nie im selben Ordner wie die öffentliche
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } }, // Schriften als Dateien, nicht als data:-Adressen (CSP)
  devToolbar: { enabled: false },
  server: { host: '127.0.0.1' },
});
