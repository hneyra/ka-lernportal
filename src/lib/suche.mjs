/** Kleine Suche im Browser: Groß/klein, Akzente, ae/ä und ein Tippfehler stören nicht. */
export const normal = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').replace(/([aou])e/g, '$1');
const worte = (s) => normal(s).split(/[^a-z0-9]+/).filter(Boolean);

function einFehler(a, b) { // höchstens ein Zeichen zu viel, zu wenig, falsch oder zwei vertauscht
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i) || a.slice(i) === b.slice(i + 1)
    || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
}
function treffer(wort, liste, genau) {
  let best = 0;
  for (const w of liste) {
    if (w === wort) return 3;
    if (w.startsWith(wort)) best = Math.max(best, 2);
    else if (wort.length >= 4 && w.includes(wort)) best = Math.max(best, 1);
    else if (!genau && wort.length >= 5 && (einFehler(wort, w) || einFehler(wort, w.slice(0, wort.length)))) best = Math.max(best, 0.5);
  }
  return best;
}
/** eintraege: [{t: Titel, s: Stichworte, x: Text}] → sortierte Treffer; jedes Suchwort muss vorkommen. */
export function suche(frage, eintraege) {
  const q = worte(frage);
  if (!q.length) return [];
  return eintraege.map((e) => {
    e._ ??= [worte(e.t), worte(e.s ?? ''), worte(e.x ?? '')];
    let punkte = 0;
    for (const wort of q) {
      const p = Math.max(treffer(wort, e._[0]) * 4, treffer(wort, e._[1]) * 3, treffer(wort, e._[2], true));
      if (!p) return null;
      punkte += p;
    }
    return { e, punkte: punkte + (e.a === 'thema' ? 2 : 0) };
  }).filter(Boolean).sort((a, b) => b.punkte - a.punkte).map((r) => r.e);
}
