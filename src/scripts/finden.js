/** Aufgabenliste filtern. Der Zustand steht in der Adresse, damit man ihn teilen und zurückgehen kann. */
import { TEXTE, fuelle, geschafft, stand } from './speicher.js';
import { nachStufe, suche } from '../lib/suche.mjs';
const form = document.querySelector('[data-filter]'), eintraege = [...document.querySelectorAll('.fundliste > li')];
const anzahl = document.querySelector('[data-anzahl]'), leer = document.querySelector('[data-leer]'), zurueck = document.querySelector('[data-zurueck]');
const texte = eintraege.map((li) => ({ li, t: li.querySelector('strong').textContent, s: li.querySelector('.themenname').textContent }));

// Volltext und Stichworte kommen aus dem Suchindex
fetch(document.documentElement.dataset.suche).then((r) => r.json()).then((d) => {
  const wort = {}, text = {};
  for (const e of d) if (e.a === 'thema') wort[e.i] = e; else text[e.i] = e;
  for (const e of texte) { const q = text[e.li.dataset.id]; if (q) Object.assign(e, { t: q.t, s: `${q.s} ${wort[e.li.dataset.thema]?.s ?? ''}`, x: q.x, _: undefined }); }
  filtere();
}).catch(() => {});

// Zur gewählten Klasse nur deren Themen anbieten; ein Thema aus einer anderen Klasse wird abgewählt
const alleStufen = JSON.parse(form.dataset.stufen), wahlStufe = form.elements.stufe, wahlThema = form.elements.thema;
function passeThemenAn() {
  if (!wahlStufe) return;
  for (const g of wahlThema.querySelectorAll('optgroup')) g.hidden = g.disabled = Boolean(wahlStufe.value) && g.dataset.stufe !== wahlStufe.value;
  if (wahlThema.selectedOptions[0]?.parentElement.disabled) wahlThema.value = '';
}

function filtere() {
  passeThemenAn();
  const w = Object.fromEntries(new FormData(form)), s = stand();
  let { rest, stufen } = nachStufe(w.q ?? '', alleStufen), gefunden = rest.trim() ? new Set(suche(rest, texte).map((e) => e.li)) : null;
  if (stufen?.length && gefunden && ![...gefunden].some((li) => stufen.includes(li.dataset.stufe))) { stufen = null; gefunden = new Set(suche(w.q, texte).map((e) => e.li)); } // „función de grado 4“ meint den Grad, nicht die Klasse
  let n = 0;
  for (const li of eintraege) {
    const d = li.dataset, e = s[d.id], fertig = geschafft(e);
    li.classList.toggle('fertig', fertig);
    const passt = (!gefunden || gefunden.has(li)) && (!stufen || stufen.includes(d.stufe)) && (!w.stufe || w.stufe === d.stufe) && (!w.thema || w.thema === d.thema) && (!w.niveau || w.niveau === d.niveau) && (!w.rechner || w.rechner === d.rechner)
      && (!w.punkte || (w.punkte === '3' ? d.punkte <= 3 : d.punkte >= 4)) && (!w.stand || (w.stand === 'gut' ? fertig : w.stand === 'nochmal' ? e?.s === 'nochmal' || e?.s === 'unsicher' : !fertig));
    li.hidden = !passt;
    n += passt;
  }
  anzahl.textContent = fuelle(TEXTE.aufgabenZahl[n === 1 ? 0 : 1], { n });
  leer.hidden = n > 0;
  const p = new URLSearchParams(Object.entries(w).filter(([, v]) => v.trim()));
  zurueck.hidden = !p.size;
  history.replaceState(null, '', p.size ? `?${p}` : location.pathname);
}
function ausAdresse() { for (const [k, v] of new URLSearchParams(location.search)) { const f = form.elements[k]; if (f) f.value = v; } filtere(); }
form.addEventListener('input', filtere);
form.addEventListener('submit', (e) => e.preventDefault());
zurueck.addEventListener('click', () => { form.reset(); filtere(); form.elements.q.focus(); });
document.addEventListener('stand', filtere);
addEventListener('pageshow', ausAdresse);
ausAdresse();
