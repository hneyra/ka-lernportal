/** Ebene Figur als SVG, maßstäblich aus Koordinaten: Dreiecke, Kreise, Kreisausschnitte und die Umrisse einfacher Körper.
 *  { x:[a, b], y:[c, d] (Ausschnitt; Koordinaten in der Einheit der Beschriftung), skizze: true (Längen nicht maßstäblich),
 *    flaechen:[{ecken:[[x, y], …], stil}], sektoren:[{m, r, innen, von, bis, stil}] (Winkel in Grad, gegen den Uhrzeigersinn ab rechts),
 *    strecken:[{von, nach, n | mass + einheit, seite, stil}], boegen:[{m, r, ry, von, bis, n, stil}] (ry: Ellipse),
 *    winkel:[{m, von, bis, n | mass, r, recht, bei}], punkte:[{p, n, lage, voll}] (voll: ausgefüllt), texte:[{p, n | mass + einheit + von, lage}] }
 *  Winkel: r in Bildpunkten; `bei` ist die Richtung der Beschriftung, sonst steht sie auf der Winkelhalbierenden.
 *  Die Beschriftung steht rechts der Strecke von → nach; mit seite: -1 links. stil: '', 'sek', 'grau', 'hilf', 'achse' oder 'gitter'.
 *  `check` prüft (scripts/lib/figur.mjs): Jede Länge mit `mass` ist so lang wie gezeichnet, bei einem Text von `von` bis `p` gemessen.
 *  Jeder Winkel ist so groß wie gezeichnet und liegt zwischen zwei Strecken, die von seinem Scheitel ausgehen. */
const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const f1 = (v) => v.toFixed(1), grad = (w) => (w * Math.PI) / 180;
const versatz = { o: [0, -10, 'middle'], u: [0, 20, 'middle'], r: [9, 5, 'start'], l: [-9, 5, 'end'], ro: [7, -7, 'start'], lo: [-7, -7, 'end'], ru: [7, 17, 'start'], lu: [-7, 17, 'end'], m: [0, 5, 'middle'] };

export function figur(b, sprache, alt = '') {
  const [a, z] = b.x, [c, d] = b.y, k = 340 / (z - a), X = (v) => 10 + (v - a) * k, Y = (v) => 10 + (d - v) * k;
  const { flaechen = [], sektoren = [], strecken = [], boegen = [], winkel = [], punkte = [], texte = [] } = b;
  const ort = ([x, y], w, r, ry = r) => [x + r * Math.cos(grad(w)), y + ry * Math.sin(grad(w))];
  const P = (p) => `${f1(X(p[0]))} ${f1(Y(p[1]))}`;
  /** Bogen als Linienzug: gilt für Kreis und Ellipse und auch für volle Umdrehungen */
  const bogen = (m, r, von, bis, ry = r) => Array.from({ length: 73 }, (_, i) => P(ort(m, von + ((bis - von) * i) / 72, r, ry))).join('L');
  const komma = (s) => (sprache === 'en' ? String(s) : String(s).replace(/(\d)\.(?=\d)/g, '$1,')).replace(/-(?=\d)/g, '−');
  const name = (q) => (q.mass === undefined ? (typeof q.n === 'object' ? q.n[sprache] : q.n) : `${q.mass}${q.einheit ? ` ${q.einheit}` : ''}`);
  /** Buchstaben kursiv, Zahlen mit Einheit und sin, cos, tan aufrecht, Wörter in der Textschrift */
  const wort = (x, y, n, an, stil = '') => {
    const s = komma(n), klasse = /\p{L}{3}/u.test(s) && !/^(sin|cos|tan) /.test(s) ? 'wort' : `name${stil === 'sek' ? ' kurvenname sek' : ''}`;
    return `<text class="${klasse}" x="${f1(x)}" y="${f1(y)}" text-anchor="${an}">${klasse === 'wort' ? e(s) : e(s).replace(/^(?:sin|cos|tan)|[−=]?[\d,.]+(?: ?(?:[cdkm]?m|k?g|°))?/g, (q) => `<tspan>${q}</tspan>`)}</text>`;
  };
  /** Beschriftung neben einer Linie, in Richtung (nx, ny) auf dem Bildschirm versetzt */
  const neben = (x, y, nx, ny, n, ab, stil) => wort(x + nx * ab, y + ny * ab + 5 + 3 * ny, n, nx > 0.35 ? 'start' : nx < -0.35 ? 'end' : 'middle', stil);
  let g = '', t = '';
  for (const f of flaechen) g += `<path class="flaeche ${f.stil ?? ''}" d="M${f.ecken.map(P).join('L')}Z"/>`;
  for (const s of sektoren) g += `<path class="flaeche ${s.stil ?? ''}" d="M${bogen(s.m, s.r, s.von, s.bis)}L${s.innen ? bogen(s.m, s.innen, s.bis, s.von) : P(s.m)}Z"/>`;
  for (const w of winkel) {
    const r = (w.r ?? 26) / k, mitte = (w.von + w.bis) / 2;
    g += w.recht ? `<path class="achse" d="M${[ort(w.m, w.von, 11 / k), ort(w.m, mitte, (11 * Math.SQRT2) / k), ort(w.m, w.bis, 11 / k)].map(P).join('L')}"/>` : `<path class="achse" d="M${bogen(w.m, r, w.von, w.bis)}"/>`;
    const n = w.mass === undefined ? name(w) : `${w.mass}°`;
    if (n) { const [x, y] = ort(w.m, w.bei ?? mitte, r + (w.mass === undefined ? 14 : 19) / k); t += wort(X(x), Y(y) + 5, n, 'middle'); }
  }
  const linie = (stil) => (stil === 'achse' ? stil : stil === 'gitter' ? 'gitter karo' : `kurve ${stil ?? ''}`);
  for (const q of boegen) {
    g += `<path class="${linie(q.stil)}" d="M${bogen(q.m, q.r, q.von, q.bis, q.ry)}"/>`;
    if (q.n) { const w = (q.von + q.bis) / 2, [x, y] = ort(q.m, w, q.r, q.ry); t += neben(X(x), Y(y), Math.cos(grad(w)), -Math.sin(grad(w)), name(q), 10, q.stil); }
  }
  for (const s of strecken) {
    g += `<path class="${linie(s.stil)}" d="M${P(s.von)}L${P(s.nach)}"/>`;
    if (name(s) === undefined) continue;
    const dx = X(s.nach[0]) - X(s.von[0]), dy = Y(s.nach[1]) - Y(s.von[1]), l = Math.hypot(dx, dy) * (s.seite ?? 1);
    t += neben(X((s.von[0] + s.nach[0]) / 2), Y((s.von[1] + s.nach[1]) / 2), -dy / l, dx / l, name(s), 10, s.stil);
  }
  for (const q of [...punkte, ...texte]) {
    if (punkte.includes(q)) g += `<circle class="punkt${q.voll ? ' voll' : ''}" cx="${f1(X(q.p[0]))}" cy="${f1(Y(q.p[1]))}" r="${q.voll ? 5.5 : 4.2}"/>`;
    if (name(q) !== undefined) { const [dx, dy, an] = versatz[q.lage ?? 'ro']; t += wort(X(q.p[0]) + dx, Y(q.p[1]) + dy, name(q), an); }
  }
  return `<svg class="plot" viewBox="0 0 360 ${f1(20 + (d - c) * k)}" role="img" aria-label="${e(alt)}">${g}${t}</svg>`;
}
