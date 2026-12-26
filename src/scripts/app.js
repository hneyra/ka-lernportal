import { TEXTE, SPRACHE, fuelle, geschafft, lies, loesche, schreib, schreibText, stand } from './speicher.js';
const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)];
const html = document.documentElement;

// ------------------------------------------------ Design und Sprache
const modusKnopf = $('[data-modus-knopf]');
const beschrifte = () => modusKnopf.setAttribute('aria-label', html.dataset.modus === 'dunkel' ? TEXTE.hell : TEXTE.dunkel);
beschrifte();
modusKnopf.addEventListener('click', () => { html.dataset.modus = html.dataset.modus === 'dunkel' ? 'hell' : 'dunkel'; schreibText('modus', html.dataset.modus); beschrifte(); });
$$('[data-sprachlink]').forEach((a) => a.addEventListener('click', () => { schreibText('sprache', a.dataset.sprachlink); a.hash = location.hash; if (location.search && $('[data-filter]')) a.search = location.search; }));

// ------------------------------------------------ Fortschritt anzeigen
function zeigeStand() {
  const s = stand();
  for (const el of $$('[data-stand]')) {
    const ids = el.dataset.ids.split(' '), n = ids.filter((i) => geschafft(s[`${el.dataset.stand}/${i}`])).length;
    if ('kurz' in el.dataset) el.textContent = n ? `${n}/${ids.length}` : ids.length;
    else { el.style.setProperty('--anteil', n / ids.length); el.classList.toggle('an', n > 0); const t = $('.stand', el); t.dataset.leer ??= t.textContent; t.textContent = n ? fuelle(el.dataset.text, { a: n }) : t.dataset.leer; }
  }
  for (const el of $$('[data-punkt]')) { const g = geschafft(s[el.dataset.punkt]); el.classList.toggle('fertig', g); $('[data-punkttext]', el).textContent = g ? ` (${TEXTE.geschafft})` : ''; }
  const z = lies('zuletzt'), kasten = $('[data-zuletzt]');
  if (kasten) { const da = z?.[SPRACHE]; kasten.hidden = !da; if (da) { const a = $('a', kasten); a.href = da.u; $('span', a).textContent = da.t; } }
}
zeigeStand();
document.addEventListener('stand', zeigeStand);
addEventListener('storage', zeigeStand);
addEventListener('pageshow', zeigeStand);

const besuch = $('[data-besuch]');
if (besuch) { // zuletzt geöffnetes Thema, mit der Adresse in jeder Sprache
  const titel = besuch.dataset.titel, alt = lies('zuletzt'), neu = { id: besuch.dataset.besuch };
  if (alt?.id === neu.id) Object.assign(neu, alt);
  neu[SPRACHE] = { u: location.pathname, t: titel };
  schreib('zuletzt', neu);
}
$('[data-loeschen]')?.addEventListener('click', () => { if (confirm(TEXTE.loeschenFrage)) { loesche(); $('[data-geloescht]').textContent = TEXTE.geloescht; } });

// ------------------------------------------------ Suche
const fenster = $('.suchfenster'), feld = $('input', fenster), liste = $('#treffer'), zahl = $('.trefferzahl');
let index, suchen, nachStufe;
async function lade() {
  if (index) return;
  const [m, d] = await Promise.all([import('../lib/suche.mjs'), fetch(html.dataset.suche).then((r) => r.json())]);
  suchen = m.suche; nachStufe = m.nachStufe; index = d;
}
function zeige() {
  if (!index) return;
  // „Klasse 12 …“ sucht nur in dieser Klasse; ohne weiteres Wort erscheinen ihre Themen
  const q = feld.value.trim(), { rest, stufen } = nachStufe(q, JSON.parse(fenster.dataset.stufen)), wort = rest.trim();
  const auswahl = stufen ? index.filter((e) => stufen.some((s) => e.i.startsWith(`${s}/`))) : index;
  let alle = wort ? suchen(wort, auswahl) : auswahl.filter((e) => e.a === 'thema');
  if (stufen?.length && wort && !alle.length) alle = suchen(q, index); // „función de grado 4“ meint den Grad, nicht die Klasse
  const t = wort ? alle.slice(0, 12) : alle;
  zahl.textContent = !q ? '' : alle.length ? `${alle.length} ${TEXTE.treffer[alle.length === 1 ? 0 : 1]}` : TEXTE.keineTreffer;
  liste.replaceChildren(...t.map((e) => {
    const li = document.createElement('li'), a = document.createElement('a');
    a.href = e.u; a.style.setProperty('--c', `var(--t-${e.f})`);
    for (const [tag, text] of [['strong', e.t], ['small', `${TEXTE[e.a]} · ${e.o}`]]) { const x = document.createElement(tag); x.textContent = text; a.append(x); }
    a.addEventListener('click', () => fenster.close());
    li.append(a); return li;
  }));
}
const oeffne = async () => { if (!fenster.open) fenster.showModal(); feld.select(); await lade(); zeige(); };
$$('[data-suche-auf]').forEach((b) => b.addEventListener('click', oeffne));
$('[data-suche-zu]').addEventListener('click', () => fenster.close());
fenster.addEventListener('click', (e) => { if (e.target === fenster) fenster.close(); });
feld.addEventListener('input', zeige);
$('form', fenster).addEventListener('submit', (e) => { e.preventDefault(); $('a', liste)?.click(); });
fenster.addEventListener('keydown', (e) => {
  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
  const orte = [feld, ...$$('a', liste)], i = orte.indexOf(document.activeElement);
  orte[(i + (e.key === 'ArrowDown' ? 1 : -1) + orte.length) % orte.length].focus(); e.preventDefault();
});
addEventListener('keydown', (e) => { if ((e.key === '/' && !e.target.closest('input,select,textarea')) || (e.key === 'k' && (e.ctrlKey || e.metaKey))) { e.preventDefault(); oeffne(); } });

// ------------------------------------------------ nur laden, was die Seite braucht
if ($('[data-aufgabe]')) import('./ueben.js');
if ($('[data-filter]')) import('./finden.js');
if ($('[data-werkzeug]') || $('[data-held]')) import('./werkzeug.js');
