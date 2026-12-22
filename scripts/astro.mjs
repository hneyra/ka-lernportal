#!/usr/bin/env node
/** dev | build | preview, mit --pdf für die private Fassung mit Lösungsheften. Liest .env (nicht im Repository). */
import { spawnSync } from 'node:child_process';
import { existsSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const w = join(import.meta.dirname, '..'), [befehl, ...rest] = process.argv.slice(2);
if (existsSync(join(w, '.env'))) process.loadEnvFile(join(w, '.env'));
process.env.ASTRO_TELEMETRY_DISABLED = '1';
process.env.MIT_PDF = rest.includes('--pdf') ? '1' : '0'; // nur dieser Schalter zählt
const { IMPRESSUM_FEHLT, MIT_PDF } = await import('../site.config.mjs');
const lauf = (...a) => { const r = spawnSync(process.execPath, a, { cwd: w, stdio: 'inherit' }); if (r.status) process.exit(r.status ?? 1); };

if (befehl === 'build') {
  lauf('scripts/check.mjs');
  rmSync(join(w, MIT_PDF ? 'dist-pdf' : 'dist'), { recursive: true, force: true });
}
lauf('node_modules/astro/bin/astro.mjs', befehl, ...rest.filter((x) => x !== '--pdf'));
if (befehl === 'build') {
  lauf('scripts/links.mjs');
  if (IMPRESSUM_FEHLT.length) {
    const text = `Ohne Impressum gebaut: ${IMPRESSUM_FEHLT.join(', ')} fehlt. Die Seite wird weder erzeugt noch verlinkt (siehe README, „Impressum“).`;
    console.warn(process.env.GITHUB_ACTIONS ? `::warning title=Impressum fehlt::${text}` : `\n⚠  ${text}\n`);
  }
  if (MIT_PDF) console.warn('⚠  Private Fassung mit PDF in dist-pdf/: nicht veröffentlichen.\n');
}
