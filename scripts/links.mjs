#!/usr/bin/env node
/** Prüft die gebaute Website: interne Links und Anker, nichts Externes zur Laufzeit, keine PDF und keine Impressum-Reste. */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, posix } from 'node:path';
import { BASE, IMPRESSUM, MIT_PDF, SPRACHEN } from '../site.config.mjs';
const dist = join(import.meta.dirname, '..', MIT_PDF ? 'dist-pdf' : 'dist'), basis = BASE === '/' ? '' : BASE, fehler = new Set();
const dateien = readdirSync(dist, { recursive: true }).map((d) => d.replaceAll('\\', '/')).filter((d) => statSync(join(dist, d)).isFile());
const html = new Map(dateien.filter((d) => d.endsWith('.html')).map((d) => [d, readFileSync(join(dist, d), 'utf8')]));
const ids = new Map([...html].map(([d, t]) => [d, [...t.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])]));
let links = 0;
function pruefe(ziel, von) {
  links++;
  const [ohne, anker] = ziel.replaceAll('&amp;', '&').split('#'), pfad = ohne.split('?')[0];
  let d = von;
  if (pfad) {
    const abs = pfad.startsWith('/') ? pfad : posix.join(basis, '/', posix.dirname(von), pfad);
    if (basis && !abs.startsWith(basis + '/')) return fehler.add(`${von}: ${ziel} liegt außerhalb von ${basis}/`);
    d = decodeURIComponent(abs.slice(basis.length + 1)); if (!d || d.endsWith('/')) d += 'index.html';
    if (!existsSync(join(dist, d)) || statSync(join(dist, d)).isDirectory()) return fehler.add(`${von}: ${ziel} fehlt`);
  }
  if (anker && !anker.startsWith('page=') && html.has(d) && !ids.get(d).includes(anker)) fehler.add(`${von}: Anker ${ziel} fehlt`);
}
for (const [d, t] of html) {
  const doppelt = ids.get(d).filter((x, i, a) => a.indexOf(x) !== i); if (doppelt.length) fehler.add(`${d}: doppelte id ${doppelt[0]}`);
  for (const m of t.matchAll(/<(\w+)[^>]*?\s(href|src|data-suche)="([^"]+)"/g)) {
    const [, tag, , ziel] = m;
    if (/^(https?:)?\/\//.test(ziel)) { if (tag !== 'a' && !/rel="(canonical|alternate)"/.test(m[0])) fehler.add(`${d}: lädt extern ${ziel}`); }
    else if (!/^(mailto:|data:)/.test(ziel)) pruefe(ziel, d);
  }
  if (/katex-error/.test(t)) fehler.add(`${d}: Formel nicht gesetzt`);
  if (/\bundefined\b|\bNaN\b|\[object Object\]/.test(t.replace(/<script[\s\S]*?<\/script>/g, ''))) fehler.add(`${d}: undefined/NaN im Text`);
}
for (const d of dateien.filter((x) => /\.(css|js)$/.test(x))) for (const m of readFileSync(join(dist, d), 'utf8').matchAll(/url\(["']?([^"')]+)|(?:fetch|import)\(["'`](https?:[^"'`]+)/g)) {
  const z = m[1] ?? m[2]; if (/^(https?:)?\/\//.test(z)) fehler.add(`${d}: lädt extern ${z}`); else if (!z.startsWith('data:') && d.endsWith('.css')) pruefe(z, d);
}
for (const l of SPRACHEN) for (const e of JSON.parse(readFileSync(join(dist, l, 'suche.json')))) pruefe(e.u, `${l}/suche.json`);
const pdf = dateien.filter((d) => /\.pdf$/i.test(d) || readFileSync(join(dist, d)).subarray(0, 5).toString() === '%PDF-');
if (!MIT_PDF && (pdf.length || [...html.values()].some((t) => /\.pdf["#]/i.test(t)))) fehler.add('PDF in der öffentlichen Fassung');
if (!IMPRESSUM && dateien.some((d) => /(impressum|aviso-legal|legal-notice)\//.test(d))) fehler.add('Impressum-Seite ohne Daten');
if (fehler.size) { console.error(`${fehler.size} Fehler in ${dist}:\n- ${[...fehler].slice(0, 40).join('\n- ')}`); process.exit(1); }
console.log(`Website geprüft: ${html.size} Seiten, ${links} interne Links, Basis „${BASE}“, ${pdf.length} PDF, nichts Externes.`);
