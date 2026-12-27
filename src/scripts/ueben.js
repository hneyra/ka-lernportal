/** Übungsseite: Antworten prüfen, Lösung Schritt für Schritt, Selbsteinschätzung. */
import { TEXTE, fuelle, geschafft, merke, stand } from './speicher.js';
import { kuerzbar, pruefeMenge, pruefeVektor, pruefeZahl } from '../lib/zahl.mjs';
const $ = (s, w) => w.querySelector(s), $$ = (s, w) => [...w.querySelectorAll(s)];

function melde(feld, gut, text, vorlage) {
  const r = $('.rueckmeldung', feld);
  r.className = `rueckmeldung ${gut === null ? 'neutral' : gut ? 'gut' : 'schlecht'}`;
  const p = document.createElement('p');
  p.textContent = text;
  r.replaceChildren(...(text ? [p] : []));
  if (vorlage) r.append(vorlage.content.cloneNode(true));
}
const hinweis = (feld, i) => (i < 0 ? null : $(`template[data-hinweis="${i}"]`, feld));

/** true richtig, false falsch, null nicht beantwortet */
function pruefeFeld(feld) {
  const d = JSON.parse(feld.dataset.feld), ein = $$('input', feld);
  const mark = (x, w) => (w === null ? x.removeAttribute('aria-invalid') : x.setAttribute('aria-invalid', String(w)));
  if (d.typ === 'wahl') {
    const x = ein.find((i) => i.checked);
    if (!x) { melde(feld, null, TEXTE.leerWahl); return null; }
    const i = Number(x.value), ok = i === d.richtig, h = hinweis(feld, i);
    melde(feld, ok, ok ? TEXTE.richtig : h ? '' : TEXTE.falsch, ok ? null : h);
    return ok;
  }
  if (d.typ === 'zahl') {
    const s = pruefeZahl(ein[0].value, d), ok = s === 'ok';
    mark(ein[0], ok || s === 'leer' ? null : true);
    if (s === 'leer') { melde(feld, null, TEXTE.leer); return null; }
    const h = typeof s === 'object' ? hinweis(feld, s.falle) : null;
    melde(feld, ok, ok ? (d.gekuerzt && kuerzbar(ein[0].value) ? TEXTE.kuerzen : TEXTE.richtig) : h ? '' : d.komma && ['einheit', 'unlesbar'].includes(s) ? TEXTE.komma : s === 'einheit' ? fuelle(TEXTE.einheit, { e: d.einheit }) : TEXTE[s] ?? TEXTE.falsch, h);
    return ok;
  }
  if (d.typ === 'vektor') {
    const { status, einzeln, falle } = pruefeVektor(ein.map((x) => x.value), d);
    ein.forEach((x, i) => mark(x, ['falsch', 'unlesbar'].includes(einzeln?.[i]) ? true : null));
    if (status === 'leer') { melde(feld, null, TEXTE.leer); return null; }
    if (status === 'ok') { melde(feld, true, TEXTE.richtig); return true; }
    if (einzeln.includes('unlesbar')) { melde(feld, false, TEXTE.unlesbar); return false; }
    const h = hinweis(feld, falle);
    melde(feld, false, h ? '' : einzeln.includes('ok') ? TEXTE.teilVektor : TEXTE.falsch, h);
    return false;
  }
  const { status, einzeln, offen } = pruefeMenge(ein.map((x) => x.value), d);
  ein.forEach((x, i) => mark(x, ['falsch', 'unlesbar'].includes(einzeln?.[i]) ? true : null));
  if (status === 'leer') { melde(feld, null, TEXTE.leer); return null; }
  if (status === 'ok') { melde(feld, true, TEXTE.richtig); return true; }
  if (einzeln.includes('unlesbar')) { melde(feld, false, TEXTE.unlesbar); return false; }
  const i = (d.fehlt ?? []).findIndex((w) => offen.includes(w)), teil = einzeln.includes('ok');
  melde(feld, false, teil ? TEXTE.teilweise : i >= 0 ? '' : TEXTE.falsch, hinweis(feld, i));
  return false;
}

for (const a of document.querySelectorAll('[data-aufgabe]')) {
  const id = a.dataset.aufgabe, felder = $$('[data-feld]', a), selbst = $$('.selbst input', a);
  $('form', a).addEventListener('submit', (e) => {
    e.preventDefault();
    const erg = felder.map(pruefeFeld);
    if (erg.every(Boolean)) merke(id, { ok: true });
    else { const f = felder[erg.findIndex((x) => !x)]; ($('input[aria-invalid]', f) ?? $$('input', f).find((x) => !x.value.trim()) ?? $('input', f)).focus(); }
  });
  a.addEventListener('input', (e) => { const f = e.target.closest('[data-feld]'); if (f) { $('.rueckmeldung', f).replaceChildren(); $('.rueckmeldung', f).className = 'rueckmeldung'; e.target.removeAttribute('aria-invalid'); } });

  const vorher = stand()[id]?.s;
  selbst.forEach((x) => { x.checked = x.value === vorher; x.addEventListener('change', () => merke(id, { s: x.value })); });

  const loesung = $('.loesung', a), schritte = $$('.schritte > li', loesung), weiter = $('[data-weiter]', loesung), alle = $('[data-alle]', loesung);
  let n = 1;
  const zeige = () => { schritte.forEach((s, i) => { s.hidden = i >= n; }); weiter.parentElement.hidden = n >= schritte.length; };
  zeige();
  const hin = (i) => { const h = schritte[i].firstElementChild; h.tabIndex = -1; h.focus({ preventScroll: true }); schritte[i].scrollIntoView({ block: 'nearest' }); };
  weiter.addEventListener('click', () => { n += 1; zeige(); hin(n - 1); });
  alle.addEventListener('click', () => { const i = n; n = schritte.length; zeige(); hin(i); });
}

const fertig = document.querySelector('[data-fertig]');
const pruefeAlle = () => { const s = stand(); fertig.textContent = $$('[data-aufgabe]', document).every((a) => geschafft(s[a.dataset.aufgabe])) ? TEXTE.alleGeschafft : ''; };
pruefeAlle();
document.addEventListener('stand', () => { pruefeAlle(); const s = stand(); if (!Object.keys(s).length) $$('.selbst input', document).forEach((x) => { x.checked = false; }); });
