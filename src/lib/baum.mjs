/** Zweistufiges Baumdiagramm als SVG: [{n, p, dann:[{n, p, an}]}]. p ist ein Bruch „3/8“ oder eine Zahl. */
const w = (n, sprache) => (n && typeof n === 'object' ? n[sprache] : n);
const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

export function baum(aeste, sprache, alt = '') {
  const zeilen = aeste.flatMap((a) => a.dann).length, hoehe = zeilen * 58 + 10;
  const bruch = (p, x, y, an) => {
    const [z, n] = String(p).split('/');
    const k = an ? ' an' : '';
    return n ? `<g class="bruch${k}"><rect x="${x - 13}" y="${y - 18}" width="26" height="36" rx="6"/><text x="${x}" y="${y - 4}" text-anchor="middle">${z}</text><path d="M${x - 9} ${y}H${x + 9}"/><text x="${x}" y="${y + 14}" text-anchor="middle">${n}</text></g>`
      : `<g class="bruch${k}"><rect x="${x - 18}" y="${y - 10}" width="36" height="20" rx="6"/><text x="${x}" y="${y + 4}" text-anchor="middle">${sprache === 'en' ? z : z.replace('.', ',')}</text></g>`;
  };
  const knoten = (n, x, y, an) => `<g class="knoten${an ? ' an' : ''}"><rect x="${x}" y="${y - 14}" width="76" height="28" rx="14"/><text x="${x + 38}" y="${y + 5}" text-anchor="middle">${e(w(n, sprache))}</text></g>`;
  let linien = '', rest = '', i = 0;
  for (const a of aeste) {
    const ys = a.dann.map((_, j) => 34 + (i + j) * 58);
    i += a.dann.length;
    const y = (ys[0] + ys.at(-1)) / 2, an = a.dann.some((k) => k.an);
    linien += `<path class="ast${an ? ' an' : ''}" d="M8 ${hoehe / 2}L72 ${y}"/>`;
    rest += bruch(a.p, 41, hoehe / 2 + (y - hoehe / 2) * 33 / 64, an) + knoten(a.n, 72, y, an);
    a.dann.forEach((k, j) => {
      linien += `<path class="ast${k.an ? ' an' : ''}" d="M148 ${y}L222 ${ys[j]}"/>`;
      rest += bruch(k.p, 198, y + (ys[j] - y) * 50 / 74, k.an) + knoten(k.n, 222, ys[j], k.an);
    });
  }
  return `<svg class="baum" viewBox="0 0 300 ${hoehe}" role="img" aria-label="${e(alt)}">${linien}<circle class="wurzel" cx="8" cy="${hoehe / 2}" r="6"/>${rest}</svg>`;
}
