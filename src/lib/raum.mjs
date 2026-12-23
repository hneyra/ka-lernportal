/** Schrägbild eines räumlichen Koordinatensystems als SVG, aus den Koordinaten berechnet.
 *  { achsen:[a1, a2, a3] (Längen), geraden:[{p, u, von, bis, n, bei, lage, stil}] (Name n an der Stelle des Parameters bei),
 *    vektoren:[{von, nach, n, lage, stil}], punkte:[{p, n, lage, lot, auf}],
 *    flaechen:[{ecken:[p, …], stil}] (ebene Vielecke), strecken:[{von, nach, stil}], schritt: Einheiten pro Teilstrich (1) }
 *  lage: o, u, l, r, lo, ro, lu, ru oder [dx, dy, 'start'|'middle'|'end'] in Pixeln.
 *  lot zeichnet die Höhe über der x₁x₂-Ebene; auf nennt die Gerade (Index), auf der der Punkt liegen muss: `check` prüft es. */
const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
/** Eine Einheit nach vorn (x₁) erscheint als halbe Einheit nach links und halbe Einheit nach unten. */
export const schraeg = ([a, b, c]) => [b - a / 2, c - a / 2];
export const stelle = (p, u, r) => p.map((x, i) => x + r * u[i]);
const EINHEIT = 34, f1 = (v) => v.toFixed(1);
const versatz = { o: [0, -10, 'middle'], u: [0, 20, 'middle'], r: [10, 5, 'start'], l: [-10, 5, 'end'], ro: [8, -7, 'start'], lo: [-8, -7, 'end'], ru: [8, 17, 'start'], lu: [-8, 17, 'end'] };

export function raum(b, sprache, alt = '') {
  const weite = b.schritt ?? 1, klein = (p) => p.map((x) => x / weite);
  if (weite !== 1) b = { ...b, achsen: klein(b.achsen), geraden: b.geraden?.map((g) => ({ ...g, p: klein(g.p), u: klein(g.u) })), vektoren: b.vektoren?.map((v) => ({ ...v, von: klein(v.von), nach: klein(v.nach) })), punkte: b.punkte?.map((q) => ({ ...q, p: klein(q.p) })), flaechen: b.flaechen?.map((f) => ({ ...f, ecken: f.ecken.map(klein) })), strecken: b.strecken?.map((s) => ({ ...s, von: klein(s.von), nach: klein(s.nach) })) };
  const [a1, a2, a3] = b.achsen, { geraden = [], vektoren = [], punkte = [], flaechen = [], strecken = [] } = b;
  const alle = [
    [0, 0, 0], [a1, 0, 0], [0, a2, 0], [0, 0, a3],
    ...geraden.flatMap((g) => [stelle(g.p, g.u, g.von), stelle(g.p, g.u, g.bis)]),
    ...vektoren.flatMap((v) => [v.von, v.nach]),
    ...flaechen.flatMap((f) => f.ecken), ...strecken.flatMap((s) => [s.von, s.nach]),
    ...punkte.flatMap((q) => (q.lot ? [q.p, [q.p[0], q.p[1], 0]] : [q.p])),
  ].map(schraeg);
  const xs = alle.map((q) => q[0]), ys = alle.map((q) => q[1]);
  const l = Math.floor(Math.min(...xs)), r = Math.ceil(Math.max(...xs)), u = Math.floor(Math.min(...ys)), o = Math.ceil(Math.max(...ys));
  const X = (v) => 28 + (v - l) * EINHEIT, Y = (v) => 16 + (o - v) * EINHEIT;
  const P = (p) => { const [x, y] = schraeg(p); return [X(x), Y(y)]; };
  const strich = (von, nach, klasse) => {
    const [x, y] = P(von), [s, t] = P(nach);
    return `<path class="${klasse}" d="M${f1(x)} ${f1(y)}L${f1(s)} ${f1(t)}"/>`;
  };
  const spitze = (von, nach, g, klasse) => {
    const [x, y] = P(von), [s, t] = P(nach), w = Math.atan2(t - y, s - x);
    const d = (k) => `${f1(s - g * Math.cos(w + k))} ${f1(t - g * Math.sin(w + k))}`;
    return `<path class="${klasse}" d="M${d(0.45)}L${f1(s)} ${f1(t)}L${d(-0.45)}"/>`;
  };
  const tief = (n) => e(n).replace(/[₁₂₃]/g, (z) => `<tspan class="hoch" dy="4">${'₀₁₂₃'.indexOf(z)}</tspan>`);
  const wort = (p, n, lage, klasse = '') => {
    const [x, y] = P(p), [dx, dy, an] = versatz[lage] ?? lage;
    return `<text class="name ${klasse}" x="${f1(x + dx)}" y="${f1(y + dy)}" text-anchor="${an}">${tief(typeof n === 'object' ? n[sprache] : n)}</text>`;
  };
  let bild = '', texte = '';
  for (let i = l; i <= r; i++) bild += `<path class="gitter" d="M${f1(X(i))} ${f1(Y(o))}V${f1(Y(u))}"/>`;
  for (let i = u; i <= o; i++) bild += `<path class="gitter" d="M${f1(X(l))} ${f1(Y(i))}H${f1(X(r))}"/>`;
  [[a1, 'x₁', 'l'], [a2, 'x₂', 'u'], [a3, 'x₃', 'r']].forEach(([laenge, name, lage], i) => {
    const ein = (v) => [0, 1, 2].map((j) => (j === i ? v : 0));
    bild += strich([0, 0, 0], ein(laenge), 'achse') + spitze([0, 0, 0], ein(laenge), 8, 'achse');
    texte += wort(ein(laenge), name, lage);
    for (let v = 1; v < laenge; v++) {
      const [x, y] = P(ein(v));
      bild += `<path class="achse" d="${i === 1 ? `M${f1(x)} ${f1(y - 3)}v6` : `M${f1(x - 3)} ${f1(y)}h6`}"/>`;
      if (v === 1) texte += `<text class="tick" x="${f1(x + [-6, 0, -7][i])}" y="${f1(y + [-3, 16, 4][i])}" text-anchor="${i === 1 ? 'middle' : 'end'}">${weite}</text>`;
    }
  });
  for (const f of flaechen) bild += `<path class="flaeche ${f.stil ?? ''}" d="M${f.ecken.map((p) => P(p).map(f1).join(' ')).join('L')}Z"/>`;
  for (const s of strecken) bild += strich(s.von, s.nach, `kurve ${s.stil ?? ''}`);
  for (const q of punkte.filter((x) => x.lot)) {
    const fuss = [q.p[0], q.p[1], 0];
    bild += strich([q.p[0], 0, 0], fuss, 'kurve hilf') + strich([0, q.p[1], 0], fuss, 'kurve hilf') + strich(fuss, q.p, 'kurve hilf');
  }
  for (const g of geraden) {
    bild += strich(stelle(g.p, g.u, g.von), stelle(g.p, g.u, g.bis), `kurve ${g.stil ?? ''}`);
    if (g.n) texte += wort(stelle(g.p, g.u, g.bei ?? g.bis), g.n, g.lage ?? 'o', `kurvenname ${g.stil ?? ''}`);
  }
  for (const v of vektoren) {
    bild += strich(v.von, v.nach, `kurve ${v.stil ?? ''}`) + spitze(v.von, v.nach, 13, `kurve ${v.stil ?? ''}`);
    if (!v.n) continue;
    const mitte = v.von.map((x, i) => (x + v.nach[i]) / 2), lage = v.lage ?? 'o', [x, y] = P(mitte), [dx, dy, an] = versatz[lage] ?? lage;
    const m = x + dx + { start: 5, middle: 1, end: -3 }[an]; // kleiner Pfeil über dem Buchstaben
    texte += wort(mitte, v.n, lage, `kurvenname ${v.stil ?? ''}`) + `<path class="achse" d="M${f1(m - 5)} ${f1(y + dy - 12)}h10m-3 -2.5l3 2.5l-3 2.5"/>`;
  }
  for (const q of punkte) {
    const [x, y] = P(q.p);
    bild += `<circle class="punkt" cx="${f1(x)}" cy="${f1(y)}" r="4.2"/>`;
    if (q.n) texte += wort(q.p, q.n, q.lage ?? 'ro');
  }
  return `<svg class="plot" viewBox="0 0 ${f1(X(r) + 24)} ${f1(Y(u) + 20)}" role="img" aria-label="${e(alt)}">${bild}${texte}</svg>`;
}
