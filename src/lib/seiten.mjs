/** Alle Seiten der Website mit ihren Adressen je Sprache. */
import { BASE, IMPRESSUM, SPRACHEN } from '../../site.config.mjs';
import { faecher } from './inhalt.mjs';
import { klartext } from './rich.mjs';

const T = (de, es, en) => ({ de, es, en });
const kette = (...slugs) => Object.fromEntries(SPRACHEN.map((l) => [l, slugs.map((s) => s[l]).join('/')]));

export const seiten = [
  { art: 'start', pfad: T('', '', '') },
  { art: 'finden', pfad: T('aufgaben', 'ejercicios', 'exercises') },
  { art: 'quellen', pfad: T('quellen', 'fuentes', 'sources') },
  { art: 'datenschutz', pfad: T('datenschutz', 'privacidad', 'privacy') },
  ...(IMPRESSUM ? [{ art: 'impressum', pfad: T('impressum', 'aviso-legal', 'legal-notice') }] : []),
];
const ueben = T('ueben', 'practicar', 'practise');
for (const fach of faecher) {
  seiten.push({ art: 'fach', fach, pfad: kette(fach.slug) });
  for (const stufe of fach.stufen) {
    seiten.push({ art: 'stufe', fach, stufe, pfad: kette(fach.slug, stufe.slug) });
    for (const thema of stufe.themen) {
      seiten.push({ art: 'thema', fach, stufe, thema, pfad: kette(fach.slug, stufe.slug, thema.slug) });
      seiten.push({ art: 'ueben', fach, stufe, thema, pfad: kette(fach.slug, stufe.slug, thema.slug, ueben) });
    }
  }
}

const basis = BASE === '/' ? '' : BASE;
export const adresse = (seite, l) => `${basis}/${l}/${seite.pfad[l] ? seite.pfad[l] + '/' : ''}`;
/** Adresse einer Seite: link('de', 'thema', thema) */
export const link = (l, art, objekt) => {
  const s = seiten.find((x) => x.art === art && (!objekt || x[art === 'ueben' ? 'thema' : art] === objekt));
  if (!s) throw new Error(`Seite ${art} fehlt`);
  return adresse(s, l);
};
export const datei = (pfad) => `${basis}/${pfad}`;
/** Gibt es nur eine Stufe, muss sie nirgends dazugesagt werden. */
/** Für die Suche nach „Klasse 12“: alle Stufen mit ihrem Namen in der Sprache l */
export const stufenListe = (l) => faecher.flatMap((f) => f.stufen.map((s) => ({ id: `${f.id}/${s.id}`, name: klartext(s.titel, l) })));
export const mehrereStufen = faecher.flatMap((f) => f.stufen).length > 1;
/** „Klasse 12“, bei mehreren Fächern „Mathematik, Klasse 12“ */
export const stufenName = (fach, stufe, l) => (faecher.length > 1 ? `${klartext(fach.titel, l)}, ` : '') + klartext(stufe.titel, l);
export const alleThemen = faecher.flatMap((fach) => fach.stufen.flatMap((stufe) => stufe.themen.map((thema) => ({ fach, stufe, thema }))));
