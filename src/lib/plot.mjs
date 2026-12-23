/** Funktionsgraph als SVG, exakt aus der Funktion berechnet. Läuft beim Bauen und im Browser.
 *  felder:[{von,bis,seite:'oben'|'unten'}] schraffiert gestrichene Felder.
 *  flaechen:[{f, g?, von, bis, stil?}] füllt die Fläche zwischen den Graphen von f und g (ohne g: x-Achse).
 *  linien:[x, …] gestrichelte Senkrechte; zeichen:[[x, '+'|'−'], …] Vorzeichen der ersten Kurve an der x-Achse; marke:'A' Name links; hoehe:110 feste Höhe.
 *  { x:[a,b], y:[c,d], sx?, sy? (Schrittweite), kurven:[{f, stil, von, bis, n, nx, ny}] (Name n rechts neben der Stelle nx, ny Pixel tiefer), punkte:[{x,y,n,lage}], achsen, breit } */
const zahl = (v, sprache) => { const s = String(Math.round(v * 1e6) / 1e6).replace('-', '−'); return sprache === 'en' ? s : s.replace('.', ','); };
const name = (n, sprache) => (n && typeof n === 'object' ? n[sprache] : n);
const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
/** Beschriftung: Buchstaben kursiv, Zahlen und Zeichen aufrecht, „⁻¹“ und „⁴“ hochgestellt */
const HOCH = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const schrift = (s) => e(s).replace(/[⁻⁰¹²³⁴-⁹]+|[\d=−]+(?: [\d=−]+)*/g, (m) => (/^[⁻⁰¹²³⁴-⁹]/.test(m) ? `<tspan class="hoch" dy="-5">${[...m].map((z) => (z === '⁻' ? '−' : HOCH.indexOf(z))).join('')}</tspan>` : `<tspan>${m}</tspan>`));
let nr = 0;

export function plot(p, sprache, alt = '') {
  const [a, b] = p.x, [c, d] = p.y, sx = p.sx ?? 1, sy = p.sy ?? 1;
  const B = 360, H = p.hoehe ?? (p.breit ? 230 : Math.min(330, Math.max(200, (B * (d - c)) / (b - a))));
  const links = p.breit ? 46 : 14, unten = p.breit ? 26 : 14, oben = p.breit ? 24 : 14, rechts = 22;
  const X = (v) => links + ((v - a) / (b - a)) * B, Y = (v) => oben + ((d - v) / (d - c)) * H;
  const f1 = (v) => v.toFixed(1), id = `k${(nr += 1)}${sprache}`;
  const Ox = X(Math.min(b, Math.max(a, 0))), Oy = Y(Math.min(d, Math.max(c, 0)));
  let g = '', zahlen = ''; // Achsenzahlen kommen über die Kurven, damit sie lesbar bleiben
  for (let v = Math.ceil(a / sx) * sx; v <= b + 1e-9; v += sx) {
    g += `<path class="gitter" d="M${f1(X(v))} ${f1(Y(d))}V${f1(Y(c))}"/>`;
    if (Math.abs(v) > 1e-9 && X(v) < X(b) - 8 && X(v) > X(a) + 8) zahlen += `<text class="tick" x="${f1(X(v))}" y="${f1(Oy + 13)}" text-anchor="middle">${zahl(v, sprache)}</text>`;
  }
  for (let v = Math.ceil(c / sy) * sy; v <= d + 1e-9; v += sy) {
    g += `<path class="gitter" d="M${f1(X(a))} ${f1(Y(v))}H${f1(X(b))}"/>`;
    if (Math.abs(v) > 1e-9 && Y(v) > Y(d) + 8 && Y(v) < Y(c) - 8) zahlen += `<text class="tick" x="${f1(Ox - 5)}" y="${f1(Y(v) + 4)}" text-anchor="end">${zahl(v, sprache)}</text>`;
  }
  if (p.felder) {
    g += `<pattern id="s${id}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path class="schraffur" d="M0 0V7"/></pattern>`;
    for (const q of p.felder) { const [o, u] = q.seite === 'oben' ? [d, 0] : [0, c]; g += `<rect x="${f1(X(q.von ?? a))}" y="${f1(Y(o))}" width="${f1(X(q.bis ?? b) - X(q.von ?? a))}" height="${f1(Y(u) - Y(o))}" fill="url(#s${id})"/>`; }
  }
  const [nx, ny] = p.achsen ?? ['x', 'y'];
  g += `<path class="achse" d="M${f1(X(a))} ${f1(Oy)}H${f1(X(b) + 9)}m-6 -3.5l6 3.5l-6 3.5M${f1(Ox)} ${f1(Y(c))}V${f1(Y(d) - 8)}m-3.5 6l3.5 -6l3.5 6"/>`;
  g += `<text class="name" x="${f1(X(b) + 9)}" y="${f1(Oy - 7)}" text-anchor="end">${nx}</text><text class="name" x="${f1(Ox + 8)}" y="${f1(Y(d) - 1)}">${ny}</text>`;
  g += `<clipPath id="${id}"><rect x="${f1(X(a))}" y="${f1(Y(d))}" width="${B}" height="${f1(H)}"/></clipPath><g clip-path="url(#${id})">`;
  for (const q of p.flaechen ?? []) {
    const n = 80, bei = (h) => Array.from({ length: n + 1 }, (_, i) => { const x = q.von + ((q.bis - q.von) * i) / n; return `${f1(X(x))} ${f1(Y(h(x)))}`; });
    g += `<path class="flaeche ${q.stil ?? ''}" d="M${[...bei(q.f), ...bei(q.g ?? (() => 0)).reverse()].join('L')}Z"/>`;
  }
  let texte = '';
  for (const x of p.linien ?? []) g += `<path class="kurve hilf" d="M${f1(X(x))} ${f1(Y(d))}V${f1(Oy)}${Y(c) > Oy + 18 ? `M${f1(X(x))} ${f1(Oy + 18)}V${f1(Y(c))}` : ''}"/>`; // Lücke für die Achsenzahl
  for (const [x, z] of p.zeichen ?? []) texte += `<text class="vorzeichen" x="${f1(X(x))}" y="${f1(Oy - 9)}" text-anchor="middle">${z}</text>`;
  // Der Name steht oben links, außer die Kurve läuft dort durch
  const imWeg = [0, 0.04, 0.08, 0.12].some((q) => { const w = p.kurven[0].f(a + q * (b - a)); return w > c + 0.65 * (d - c) && w < d + 0.4 * (d - c); });
  if (p.marke) texte += `<text class="marke" x="${f1(links + 7)}" y="${f1(imWeg ? Y(c) - 8 : oben + 16)}">${e(name(p.marke, sprache))}</text>`;
  for (const k of p.kurven) {
    const von = k.von ?? a, bis = k.bis ?? b, n = 160;
    let weg = '';
    for (let i = 0; i <= n; i++) {
      const x = von + ((bis - von) * i) / n, y = k.f(x);
      if (!Number.isFinite(y)) continue;
      weg += `${weg ? 'L' : 'M'}${f1(X(x))} ${f1(Math.max(-2000, Math.min(2000, Y(y))))}`;
    }
    g += `<path class="kurve ${k.stil ?? ''}" d="${weg}"/>`;
    if (k.n && k.nx != null) texte += `<text class="name kurvenname ${k.stil ?? ''}" x="${f1(X(k.nx) + 9)}" y="${f1(Y(k.f(k.nx)) + (k.ny ?? 4))}">${schrift(k.n)}</text>`;
  }
  g += '</g>' + zahlen + texte;
  const versatz = { o: [0, -9, 'middle'], u: [0, 19, 'middle'], ro: [8, -7, 'start'], lo: [-8, -7, 'end'], ru: [8, 16, 'start'], lu: [-8, 16, 'end'] };
  for (const q of p.punkte ?? []) {
    g += `<circle class="punkt" cx="${f1(X(q.x))}" cy="${f1(Y(q.y))}" r="4.2"/>`;
    if (q.n) { const [dx, dy, an] = versatz[q.lage ?? 'ro']; g += `<text class="name" x="${f1(X(q.x) + dx)}" y="${f1(Y(q.y) + dy)}" text-anchor="${an}">${schrift(name(q.n, sprache))}</text>`; }
  }
  return `<svg class="plot" viewBox="0 0 ${links + B + rechts} ${f1(oben + H + unten)}" role="img" aria-label="${e(alt)}">${g}</svg>`;
}
