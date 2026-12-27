#!/usr/bin/env node
/** Kopiert die Lösungshefte (PDF) in den Ordner hefte-pdf/ (nicht im Repository) und prüft Seitenzahl und Startseiten gegen content/…/hefte.mjs.
 *  Aufruf: npm run sync [-- /pfad/zu/ka-luesung]; Standard: Nachbarordner ../ka-luesung oder HEFTE_QUELLE. Die Quelle wird nur gelesen. */
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { inflateSync } from 'node:zlib';
import { PDF_ORDNER, SPRACHEN } from '../site.config.mjs';
import { laden, WURZEL } from './lib/laden.mjs';

const quelle = resolve(process.argv[2] ?? process.env.HEFTE_QUELLE ?? join(WURZEL, '../ka-luesung')), ziel = join(WURZEL, PDF_ORDNER);
if (!existsSync(join(quelle, 'pdf'))) { console.error(`Ordner ${quelle}/pdf nicht gefunden.`); process.exit(1); }
/** Seitenzahl aus dem PDF selbst: größtes /Count der Seitenbäume, auch in komprimierten Objekten */
function seiten(pfad) {
  const b = readFileSync(pfad), roh = b.toString('latin1'); let t = roh;
  for (const m of roh.matchAll(/\/Type\s*\/ObjStm[\s\S]*?stream\r?\n/g)) { try { t += inflateSync(b.subarray(m.index + m[0].length), { finishFlush: 2 }).toString('latin1'); } catch { /* anderes Format */ } }
  return Math.max(0, ...[...t.matchAll(/\/Type\s*\/Pages[\s\S]{0,400}?\/Count\s+(\d+)|\/Count\s+(\d+)[\s\S]{0,400}?\/Type\s*\/Pages/g)].map((m) => Number(m[1] ?? m[2])));
}
/** „1:4 2:6 …“ aus dem LaTeX-Inhaltsverzeichnis (Grundschulhefte schreiben \gs@tz statt \numberline) */
const startseiten = (toc) => [...readFileSync(toc, 'utf8').matchAll(/\\(?:numberline|gs@tz)\s*\{(\d+)\}.*\}\{(\d+)\}\{[^{}]*\}%?\s*$/gm)].map((m) => `${m[1]}:${m[2]}`).join(' ');
const fehler = [], hefte = (await laden()).faecher.flatMap((f) => f.stufen).flatMap((s) => s.alleHefte), kopie = [];
for (const h of hefte) for (const l of SPRACHEN) {
  const von = join(quelle, 'pdf', h.datei[l]), toc = join(quelle, h.quelle, 'build', `heft-${l}.toc`);
  if (h.seiten === null) { // noch nicht eingetragen: nur melden, was im Heft steht
    const start = existsSync(toc) ? startseiten(toc) : 'kein Inhaltsverzeichnis gefunden';
    console.warn(`${h.id} ${l}: Seitenzahlen fehlen in hefte.mjs. ${existsSync(von) ? `PDF: ${seiten(von)} Seiten, Startseiten ${start}` : 'PDF noch nicht vorhanden'}`);
    continue;
  }
  if (!existsSync(von)) { fehler.push(`${h.datei[l]} fehlt`); continue; }
  const n = seiten(von); if (n !== h.seiten) fehler.push(`${h.datei[l]}: ${n} Seiten statt ${h.seiten}`);
  if (existsSync(toc)) {
    const start = startseiten(toc), soll = h.kapitel.map((k) => `${k.nr}:${k.s}`).join(' ');
    if (start !== soll) fehler.push(`${h.id} ${l}: Startseiten ${start}, in hefte.mjs ${soll}`);
  } else console.warn(`${h.id} ${l}: kein Inhaltsverzeichnis gefunden, Startseiten nicht geprüft`);
  kopie.push([von, h.datei[l]]);
}
if (fehler.length) { console.error(`Nichts kopiert:\n- ${fehler.join('\n- ')}`); process.exit(1); }
mkdirSync(ziel, { recursive: true });
for (const d of readdirSync(ziel)) if (d.endsWith('.pdf') && !kopie.some((k) => k[1] === d)) rmSync(join(ziel, d));
for (const [von, d] of kopie) copyFileSync(von, join(ziel, d));
console.log(`${kopie.length} PDF nach ${PDF_ORDNER}/ kopiert, Seitenzahlen und Startseiten stimmen.`);
