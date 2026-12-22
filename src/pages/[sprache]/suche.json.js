import { SPRACHEN } from '../../../site.config.mjs';
import { klartext } from '../../lib/rich.mjs';
import { alleThemen, link, mehrereStufen, stufenName } from '../../lib/seiten.mjs';

export const getStaticPaths = () => SPRACHEN.map((sprache) => ({ params: { sprache } }));
export function GET({ params: { sprache: l } }) {
  const k = (b) => klartext(b, l), liste = [];
  for (const { thema, stufe, fach } of alleThemen) {
    const ort = `${k(fach.titel)}, ${k(stufe.titel)}`;
    const stufenwort = mehrereStufen ? stufenName(fach, stufe, l) : ''; // „Klasse 12 Tangente“ soll treffen
    const teile = (x) => x.map((m) => k(m.titel) + ' ' + k(m.text)).join(' ');
    liste.push({ a: 'thema', i: thema.schluessel, t: k(thema.titel), o: ort, u: link(l, 'thema', thema), f: thema.farbe, s: `${k(thema.suche)} ${stufenwort}`.trim(), x: `${k(thema.kurz)} ${teile(thema.merke)} ${teile(thema.fehler)}` });
    for (const a of thema.aufgaben) liste.push({ a: 'aufgabe', i: `${thema.schluessel}/${a.id}`, t: k(a.titel), o: [stufenwort, k(thema.titel)].filter(Boolean).join(' · '), u: `${link(l, 'ueben', thema)}#${a.id}`, f: thema.farbe, s: `${k(thema.titel)} ${stufenwort}`.trim(), x: k(a.aufgabe) });
  }
  return new Response(JSON.stringify(liste), { headers: { 'Content-Type': 'application/json' } });
}
