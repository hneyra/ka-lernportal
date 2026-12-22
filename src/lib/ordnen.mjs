const vollstaendig = (h) => h.seiten > 0 && h.kapitel.every((k) => k.s > 0);

/** Findet ein Thema: 'tangente' in derselben Stufe, 'klasse-11/tangente' in einer anderen Stufe desselben Fachs. */
export function findeThema(fach, stufe, verweis) {
  const [st, id] = verweis.includes('/') ? verweis.split('/') : [stufe.id, verweis];
  return fach.stufen.find((x) => x.id === st)?.themen.find((x) => x.id === id);
}

/** Baut aus den Inhaltsdateien den Fächerbaum. Eingabe: { 'content/<fach>/…/datei.mjs': default-Export }.
 *  Neue Fächer, Stufen und Themen brauchen nur neue Dateien. */
export function ordnen(module) {
  const nachReihe = (a, b) => (a.reihe ?? 99) - (b.reihe ?? 99) || a.id.localeCompare(b.id);
  const faecher = new Map();
  const teile = (p) => p.replace(/^.*?content\//, '').split('/');
  const eintraege = Object.entries(module).map(([pfad, m]) => [teile(pfad), m]);
  for (const [t, m] of eintraege) if (t.length === 2 && t[1] === 'fach.mjs') faecher.set(t[0], { ...m, stufen: new Map() });
  for (const [t, m] of eintraege) if (t.length === 3 && t[2] === 'stufe.mjs') faecher.get(t[0])?.stufen.set(t[1], { ...m, themen: [], hefte: [] });
  for (const [t, m] of eintraege) {
    const stufe = faecher.get(t[0])?.stufen.get(t[1]);
    if (!stufe) continue;
    if (t[2] === 'hefte.mjs') stufe.hefte = m;
    if (t[2] === 'themen') stufe.themen.push({ ...m });
  }
  return [...faecher.values()].sort(nachReihe).map((f) => ({
    ...f,
    stufen: [...f.stufen.values()].sort(nachReihe).map((st) => ({
      ...st,
      hefte: st.hefte.filter(vollstaendig), alleHefte: st.hefte, // ohne Seitenzahlen wird ein Heft nur als Quelle genannt
      themen: st.themen.sort(nachReihe).map((th, i) => ({ ...th, nr: i + 1, schluessel: `${f.id}/${st.id}/${th.id}` })),
    })).filter((st) => st.themen.length), // leere Stufen und Fächer werden nicht angezeigt
  })).filter((f) => f.stufen.length);
}
