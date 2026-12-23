/** Bilder zur Wahrscheinlichkeit als SVG.
 *  rad: gleich große Felder [{n, an}] (an = hervorgehoben), im Uhrzeigersinn ab dem Zeiger oben.
 *  verteilung: { werte:[[x, p], …], e } mit Balken an der richtigen Stelle x und Erwartungswert e als Dreieck.
 *  binomial: { n, p, an:[k, …], stellen } Histogramm der Trefferzahl, `an` hervorgehoben; die Werte rechnet das Bild selbst.
 *    Mit glocke: true liegt die Glockenkurve mit demselben Erwartungswert und derselben Standardabweichung darüber. */
const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const zahl = (v, sprache) => { const s = String(v).replace('-', '−'); return sprache === 'en' ? s : s.replace('.', ','); };
const f1 = (v) => v.toFixed(1);

export function rad(felder, sprache, alt = '') {
  const n = felder.length, M = 110, R = 92, ort = (w, r) => [M + r * Math.sin(w), M + 8 - r * Math.cos(w)].map(f1).join(' ');
  let g = '', texte = '';
  felder.forEach((q, i) => {
    const a = (2 * Math.PI * (i - 0.5)) / n, b = (2 * Math.PI * (i + 0.5)) / n, [x, y] = ort((a + b) / 2, R * 0.74).split(' ');
    g += `<path class="sektor${q.an ? ' an' : ''}" d="M${M} ${M + 8}L${ort(a, R)}A${R} ${R} 0 0 1 ${ort(b, R)}Z"/>`;
    texte += `<text class="${q.an ? 'an' : ''}" x="${x}" y="${Number(y) + 5}" text-anchor="middle">${e(zahl(q.n, sprache))}</text>`;
  });
  return `<svg class="rad" viewBox="0 0 220 222" role="img" aria-label="${e(alt)}">${g}${texte}<circle class="wurzel" cx="${M}" cy="${M + 8}" r="6"/><path class="zeiger" d="M${M - 9} 6h18l-9 18z"/></svg>`;
}

export function binomial({ n, p, an = [], stellen = 3, glocke = false }, sprache, alt = '') {
  let w = [1];
  for (let i = 0; i < n; i++) w = [...w, 0].map((x, k) => x * (1 - p) + (w[k - 1] ?? 0) * p);
  const breit = 356 / (n + 1), H = 150, unten = 178, hoch = Math.max(...w);
  let g = '';
  w.forEach((q, k) => {
    const h = (q / hoch) * H, x = 12 + k * breit, m = f1(x + breit / 2), wert = q.toFixed(stellen);
    g += `<rect class="saeule${an.includes(k) ? ' an' : ''}" x="${f1(x)}" y="${f1(unten - h)}" width="${f1(breit)}" height="${f1(h)}"/>`;
    if (n < 8) g += `<text class="anteil${an.includes(k) ? ' an' : ''}" x="${m}" y="${f1(unten - h - 6)}" text-anchor="middle">${zahl(wert, sprache)}</text>`;
    if (n < 13 || k % (n > 25 ? 5 : 2) === 0) g += `<text x="${m}" y="${unten + 20}" text-anchor="middle">${k}</text>`;
  });
  if (glocke) {
    const mu = n * p, sigma = Math.sqrt(mu * (1 - p)), y = (x) => Math.exp(-(((x - mu) / sigma) ** 2) / 2) / (sigma * Math.sqrt(2 * Math.PI));
    g += `<path class="glocke" d="M${Array.from({ length: 161 }, (_, i) => { const x = -0.5 + ((n + 1) * i) / 160; return `${f1(12 + (x + 0.5) * breit)} ${f1(unten - (y(x) / hoch) * H)}`; }).join('L')}"/>`;
  }
  return `<svg class="verteilung" viewBox="0 0 380 206\" role="img" aria-label="${e(alt)}">${g}<path class="achse" d="M4 ${unten}H376"/></svg>`;
}

export function verteilung({ werte, e: mitte }, sprache, alt = '') {
  const xs = werte.map((w) => w[0]), a = Math.min(...xs), b = Math.max(...xs), hoch = Math.max(...werte.map((w) => w[1]));
  const X = (v) => 34 + ((v - a) / (b - a)) * 312, H = 130, unten = 160;
  let g = `<path class="achse" d="M8 ${unten}H372"/>`;
  for (const [x, p] of werte) {
    const h = (p / hoch) * H;
    g += `<rect class="balkenwert" x="${f1(X(x) - 13)}" y="${f1(unten - h)}" width="26" height="${f1(h)}"/><text class="anteil" x="${f1(X(x))}" y="${f1(unten - h - 6)}" text-anchor="middle">${zahl(p, sprache)}</text><text x="${f1(X(x))}" y="${unten + 18}" text-anchor="middle">${zahl(x, sprache)}</text>`;
  }
  if (mitte !== undefined) g += `<path class="zeiger" d="M${f1(X(mitte))} ${unten + 25}l9 15h-18z"/><text class="mitte" x="${f1(X(mitte) + 15)}" y="${unten + 40}"><tspan>E</tspan>(<tspan>X</tspan>) = ${zahl(mitte, sprache)}</text>`;
  return `<svg class="verteilung" viewBox="0 0 380 ${mitte === undefined ? 186 : 208}" role="img" aria-label="${e(alt)}">${g}</svg>`;
}
