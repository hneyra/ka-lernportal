/** Zweistufiges Baumdiagramm als SVG: [{n, p, dann:[{n, p, an}]}]. p ist ein Bruch „3/8“ oder eine Zahl. */
const w = (n, sprache) => (n && typeof n === 'object' ? n[sprache] : n);
const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

export function baum(aeste, sprache, alt = '') {
  const zeilen = aeste.flatMap((a) => a.dann).length, hoehe = zeilen * 58 + 10;
  const bruch = (p, x, y, an) => {
    const [z, n] = String(p).split('/');
    const k = an ? ' an' : '';
    return n ? `<g class="bruch${k}"><rect x="${x - 13}" y="${y - 17}" width="26" height="34" rx="6"/><text x="${x}" y="${y - 4}" text-anchor="middle">${z}</text><path d="M${x - 9} ${y}H${x + 9}"/><text x="${x}" y="${y + 13}" text-anchor="middle">${n}</text></g>`
      : `<g class="bruch${k}"><rect x="${x - 17}" y="${y - 10}" width="34" height="20" rx="6"/><text x="${x}" y="${y + 4}" text-anchor="middle">${sprache === 'en' ? z : z.replace('.', ',')}</text></g>`;
  };
  const knoten = (n, x, y, an) => `<g class="knoten${an ? ' an' : ''}"><rect x="${x}" y="${y - 14}" width="78" height="28" rx="14"/><text x="${x + 39}" y="${y + 5}" text-anchor="middle">${e(w(n, sprache))}</text></g>`;
  let linien = '', rest = '', i = 0;
  for (const a of aeste) {
    const ys = a.dann.map((_, j) => 34 + (i + j) * 58);
    i += a.dann.length;
    const y = (ys[0] + ys.at(-1)) / 2, an = a.dann.some((k) => k.an);
    linien += `<path class="ast${an ? ' an' : ''}" d="M12 ${hoehe / 2}L132 ${y}"/>`;
    rest += bruch(a.p, 72, (hoehe / 2 + y) / 2, an) + knoten(a.n, 132, y, an);
    a.dann.forEach((k, j) => {
      linien += `<path class="ast${k.an ? ' an' : ''}" d="M210 ${y}L318 ${ys[j]}"/>`;
      rest += bruch(k.p, 282, y + (ys[j] - y) * 2 / 3, k.an) + knoten(k.n, 318, ys[j], k.an);
    });
  }
  return `<svg class="baum" viewBox="0 0 404 ${hoehe}" role="img" aria-label="${e(alt)}">${linien}<circle class="wurzel" cx="12" cy="${hoehe / 2}" r="6"/>${rest}</svg>`;
}
