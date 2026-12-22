/** Lösungshefte: nur mit dem Schalter --pdf, sonst entsteht hier keine einzige Datei. */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { MIT_PDF, PDF_ORDNER } from '../../../site.config.mjs';
import { faecher } from '../../lib/inhalt.mjs';

export function getStaticPaths() {
  if (!MIT_PDF) return [];
  return faecher.flatMap((f) => f.stufen).flatMap((s) => s.hefte).flatMap((h) => Object.values(h.datei)).map((d) => {
    const pfad = join(process.cwd(), PDF_ORDNER, d);
    if (!existsSync(pfad)) throw new Error(`${PDF_ORDNER}/${d} fehlt: zuerst npm run sync`);
    return { params: { datei: d.replace(/\.pdf$/, '') }, props: { pfad } };
  });
}
export const GET = ({ props }) => new Response(readFileSync(props.pfad), { headers: { 'Content-Type': 'application/pdf' } });
