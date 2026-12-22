#!/usr/bin/env node
/** Kopiert CSS, woff2-Schriften und Lizenz von KaTeX aus node_modules ins Repository (nach jedem KaTeX-Update). */
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const w = join(import.meta.dirname, '..'), von = join(w, 'node_modules/katex'), nach = join(w, 'src/assets/katex');
rmSync(nach, { recursive: true, force: true });
mkdirSync(join(nach, 'fonts'), { recursive: true });
for (const f of readdirSync(join(von, 'dist/fonts'))) if (f.endsWith('.woff2')) cpSync(join(von, 'dist/fonts', f), join(nach, 'fonts', f));
const css = readFileSync(join(von, 'dist/katex-swap.min.css'), 'utf8').replace(/,url\([^)]*\.(woff|ttf)\) format\("[^"]*"\)/g, '');
if (/\.(woff|ttf)\)/.test(css)) throw new Error('unerwartetes Format der KaTeX-CSS');
writeFileSync(join(nach, 'katex.css'), css);
writeFileSync(join(nach, 'VERSION'), JSON.parse(readFileSync(join(von, 'package.json'))).version + '\n');
mkdirSync(join(w, 'public/lizenzen'), { recursive: true });
cpSync(join(von, 'LICENSE'), join(w, 'public/lizenzen/KaTeX-MIT.txt'));
console.log('KaTeX übernommen:', readdirSync(join(nach, 'fonts')).length, 'Schriften');
