/** Lädt alle Inhaltsdateien (ohne Astro), für die Prüfskripte. */
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ordnen } from '../../src/lib/ordnen.mjs';

export const WURZEL = join(import.meta.dirname, '..', '..');
export async function laden() {
  const dateien = readdirSync(join(WURZEL, 'content'), { recursive: true }).map((d) => d.replaceAll('\\', '/')).filter((d) => d.endsWith('.mjs') && d !== 'helfer.mjs').sort();
  const module = {};
  for (const d of dateien) module[`content/${d}`] = (await import(pathToFileURL(join(WURZEL, 'content', d)))).default;
  return { faecher: ordnen(module), dateien, module };
}
