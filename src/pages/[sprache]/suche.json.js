import { SPRACHEN } from '../../../site.config.mjs';
import { klartext } from '../../lib/rich.mjs';
import { alleThemen, link } from '../../lib/seiten.mjs';

export const getStaticPaths = () => SPRACHEN.map((sprache) => ({ params: { sprache } }));
export function GET({ params: { sprache: l } }) {
  const k = (b) => klartext(b, l), liste = [];
  for (const { thema, stufe, fach } of alleThemen) {
    const ort = `${k(fach.titel)}, ${k(stufe.titel)}`;
    const teile = (x) => x.map((m) => k(m.titel) + ' ' + k(m.text)).join(' ');
    liste.push({ a: 'thema', t: k(thema.titel), o: ort, u: link(l, 'thema', thema), f: thema.farbe, s: k(thema.suche), x: `${k(thema.kurz)} ${teile(thema.merke)} ${teile(thema.fehler)}` });
    for (const a of thema.aufgaben) liste.push({ a: 'aufgabe', i: `${thema.schluessel}/${a.id}`, t: k(a.titel), o: k(thema.titel), u: `${link(l, 'ueben', thema)}#${a.id}`, f: thema.farbe, s: k(thema.titel), x: k(a.aufgabe) });
  }
  return new Response(JSON.stringify(liste), { headers: { 'Content-Type': 'application/json' } });
}
