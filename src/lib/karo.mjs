/** Figuren zum schriftlichen Rechnen. Jede Figur rechnet selbst; auch der Vorlesetext entsteht daraus.
 *  karo: { plus: [2768, 1554] | minus: [a, b] | mal: [376, 4] | geteilt: [745, 5],
 *          offen: true (ohne Ergebnis und Zwischenzeilen), ueber: true (Überträge bei plus und beim Ergänzen mit minus), falsch: 6151112 (ein falsches Ergebnis zeigen),
 *          luecken: [['A', zeile, stelle], …] }  zeile zählt ab 0, das Ergebnis ist die letzte; stelle 0 = Einer, 1 = Zehner …
 *  kette: [18, '· 5', '- 40', ': 10'] und dazu luecken: { 2: 'A' }: Glied 0 ist die Startzahl, 1 der erste Befehl, 2 die Zahl danach …
 *  mauer: [30, 45, 20] (nur die unterste Reihe; jeder Stein ist die Summe der beiden darunter) und dazu luecken: [['A', reihe, platz], …], beides ab 0, von unten und von links
 *  stellen: [264905] (Stellenwerttafel, eine Zahl je Zeile) und dazu plaetze: 4 (Zahl der Spalten, sonst mindestens 6) */
import { esc } from './schrift.mjs';
const Z = { '·': { de: '·', es: '·', en: '×' }, ':': { de: ':', es: ':', en: '÷' }, '+': '+', '-': '−', '=': '=', R: 'R' };
const zeichen = (z, l) => (typeof Z[z] === 'object' ? Z[z][l] : Z[z] ?? z);
const W = {
  de: { '+': 'plus', '-': 'minus', '·': 'mal', ':': 'geteilt durch', '=': 'gleich', R: 'Rest', rechnung: 'Rechnung in Kästchen', luecke: 'Kästchen', offen: 'Das Ergebnis fehlt noch', zwischen: 'Zwischenzeilen', versetzt: 'eine Spalte weiter links', schritte: 'Schritte', ueber: 'Überträge', kette: 'Rechenkette', mauer: 'Zahlenmauer von unten nach oben', tafel: 'Stellenwerttafel', leer: 'keine' },
  es: { '+': 'más', '-': 'menos', '·': 'por', ':': 'entre', '=': 'igual a', R: 'resto', rechnung: 'Cuenta en cuadrícula', luecke: 'casilla', offen: 'Falta el resultado', zwischen: 'Líneas intermedias', versetzt: 'una columna más a la izquierda', schritte: 'Pasos', ueber: 'Llevadas', kette: 'Cadena de cálculo', mauer: 'Muro de números de abajo hacia arriba', tafel: 'Tabla de valor posicional', leer: 'ninguna' },
  en: { '+': 'plus', '-': 'minus', '·': 'times', ':': 'divided by', '=': 'equals', R: 'remainder', rechnung: 'Calculation on squared paper', luecke: 'box', offen: 'The result is still missing', zwischen: 'Lines in between', versetzt: 'one column further left', schritte: 'Steps', ueber: 'Carried digits', kette: 'Number chain', mauer: 'Number wall from bottom to top', tafel: 'Place value table', leer: 'none' },
};
/** Stellen von den Einern bis zur Million: kurz für den Tabellenkopf, lang zum Vorlesen */
const STELLEN = {
  de: [['E', 'Einer'], ['Z', 'Zehner'], ['H', 'Hunderter'], ['T', 'Tausender'], ['ZT', 'Zehntausender'], ['HT', 'Hunderttausender'], ['M', 'Millionen']],
  es: [['U', 'unidades'], ['D', 'decenas'], ['C', 'centenas'], ['UM', 'unidades de millar'], ['DM', 'decenas de millar'], ['CM', 'centenas de millar'], ['M', 'millones']],
  en: [['O', 'ones'], ['T', 'tens'], ['H', 'hundreds'], ['Th', 'thousands'], ['TTh', 'ten thousands'], ['HTh', 'hundred thousands'], ['M', 'millions']],
};
const ganz = (...n) => { for (const x of n) if (!Number.isInteger(x) || x < 0) throw new Error(`keine natürliche Zahl: ${x}`); };
/** 12500 → 12 500 mit schmaler Lücke; vierstellige Zahlen bleiben zusammen wie in den Formeln */
const gruppiert = (n) => (n > 9999 ? String(n).replace(/(?<=\d)(?=(\d{3})+$)/g, '\u202f') : String(n));

/** Rechnet und legt jede Ziffer in ein Kästchen: { spalten, zeilen, zellen: [{ x, y, z, klein, luecke }], striche: [[x1, x2, y]], zahlen, ergebnis, … } */
export function lege(b) {
  const art = ['plus', 'minus', 'mal', 'geteilt'].find((k) => b[k]), zahlen = b[art], z = [], striche = [], reihen = [];
  ganz(...zahlen);
  /** Schreibt eine Zahl so, dass ihre Einer in Spalte x stehen; `nr` macht Lücken möglich */
  const zahl = (n, x, y, nr) => { [...String(n)].reverse().forEach((d, i) => { const l = nr === undefined ? null : (b.luecken ?? []).find((q) => q[1] === nr && q[2] === i)?.[0]; z.push({ x: x - i, y, z: l ?? d, luecke: Boolean(l) }); }); if (nr !== undefined) reihen[nr] = String(n).length; };
  const setze = (x, y, zchn) => z.push({ x, y, z: zchn, zeichen: true });
  let ergebnis, spalten, zeilen, info = {};
  if (art === 'plus' || art === 'minus') {
    ergebnis = art === 'plus' ? zahlen.reduce((s, n) => s + n, 0) : zahlen[0] - zahlen[1];
    if (ergebnis < 0 || (art === 'minus' && zahlen.length !== 2)) throw new Error('minus: zwei Zahlen, die größere zuerst');
    const zeige = b.falsch ?? ergebnis, breit = Math.max(...zahlen.map((n) => String(n).length), String(zeige).length), rechts = breit;
    zahlen.forEach((n, i) => { zahl(n, rechts, i, i); if (i) setze(rechts - Math.max(...zahlen.map((q) => String(q).length)), i, art === 'plus' ? '+' : '-'); });
    let y = zahlen.length;
    if (b.ueber) {
      const ueber = [], stellen = []; let u = 0;
      const an = (n, i) => Math.floor(n / 10 ** i) % 10; // Ergänzen: Reicht die obere Ziffer nicht, wird sie um 10 größer, und die nächste Spalte bekommt eine 1
      for (let i = 0; i < breit; i++) { u = art === 'plus' ? Math.floor((zahlen.reduce((s, n) => s + an(n, i), 0) + u) / 10) : Number(an(zahlen[1], i) + u > an(zahlen[0], i)); if (u) { ueber.push(u); stellen.push(i + 1); z.push({ x: rechts - i - 1, y, z: String(u), klein: true }); } }
      info.ueber = ueber; info.ueberStellen = stellen; y += 1;
    }
    striche.push([Math.min(0, rechts - breit), rechts, y]);
    if (!b.offen) zahl(zeige, rechts, y, zahlen.length);
    spalten = breit + 1; zeilen = y + 1;
  } else if (art === 'mal') {
    const [p, q] = zahlen, lp = String(p).length, lq = String(q).length, rechts = lp + lq; // Spalten: a, Malzeichen, b
    ergebnis = p * q;
    zahl(p, lp - 1, 0, 0); setze(lp, 0, '·'); zahl(q, rechts, 0, 1); striche.push([0, rechts, 1]);
    const links = Math.min(0, rechts - String(b.falsch ?? ergebnis).length + 1), teile = [...String(q)].map((d) => p * Number(d));
    let y = 1;
    if (!b.offen) {
      if (lq > 1) { teile.forEach((n, i) => zahl(n, lp + 1 + i, y + i)); y += lq; striche.push([links, rechts, y]); info.zwischen = teile; }
      zahl(b.falsch ?? ergebnis, rechts, y, 2);
    }
    spalten = rechts + 1; zeilen = y + 1;
    if (links < 0) { for (const c of z) c.x -= links; for (const s of striche) { s[0] -= links; s[1] -= links; } spalten -= links; }
  } else {
    const [p, q] = zahlen, ziffern = [...String(p)], lp = ziffern.length, lq = String(q).length;
    if (!q) throw new Error('durch 0 teilen'); if (b.falsch !== undefined) throw new Error('falsch gibt es beim Teilen nicht');
    ergebnis = Math.floor(p / q); const rest = p % q, le = String(ergebnis).length;
    zahl(p, lp, 0, 0); setze(lp + 1, 0, ':'); zahl(q, lp + 1 + lq, 0, 1); setze(lp + 2 + lq, 0, '=');
    spalten = lp + 3 + lq + le; zeilen = 1; info.rest = rest;
    if (!b.offen) {
      zahl(ergebnis, lp + 2 + lq + le, 0, 2);
      if (rest) { setze(spalten, 0, 'R'); zahl(rest, spalten + String(rest).length, 0); spalten += 1 + String(rest).length; }
      let i = lp - le, teil = Number(ziffern.slice(0, i + 1).join('')), y = 1; info.schritte = [];
      for (; i < lp; i++) {
        const ab = Math.floor(teil / q) * q, x = i + 1; info.schritte.push([teil, ab]);
        zahl(ab, x, y); setze(x - Math.max(String(teil).length, String(ab).length), y, '-'); striche.push([x - Math.max(String(teil).length, String(ab).length), x, y + 1]);
        teil -= ab; const neu = i + 1 < lp ? `${teil}${ziffern[i + 1]}` : `${teil}`; [...neu].forEach((d, k) => z.push({ x: x + (i + 1 < lp ? 1 : 0) - neu.length + 1 + k, y: y + 1, z: d }));
        teil = Number(neu); y += 2;
      }
      zeilen = y;
    }
  }
  if (b.falsch === ergebnis) throw new Error('„falsch“ ist das richtige Ergebnis');
  for (const [name, nr, stelle] of b.luecken ?? []) if (!(stelle < reihen[nr]) || (b.offen && nr === zahlen.length)) throw new Error(`Lücke ${name} liegt auf keiner Ziffer`);
  return { art, zahlen, zellen: z, striche, spalten, zeilen, ergebnis, ...info };
}

const K = 24;
export function karo(b, l, alt) {
  const g = lege(b), w = W[l], breit = Math.max(g.spalten + 2, 13), links = Math.floor((breit - g.spalten) / 2), X = (x) => 2 + (x + links) * K, Y = (y) => 2 + (y + 0.5) * K, B = breit * K, H = (g.zeilen + 1) * K;
  const feld = g.zellen.filter((c) => c.luecke).map((c) => `<rect class="luecke" x="${X(c.x) + 1.5}" y="${Y(c.y) + 1.5}" width="${K - 3}" height="${K - 3}" rx="3"/>`).join('');
  const netz = [...Array.from({ length: breit + 1 }, (_, i) => `M${2 + i * K} 2V${H + 2}`), ...Array.from({ length: g.zeilen }, (_, i) => `M2 ${Y(i)}H${B + 2}`), `M2 2H${B + 2}`, `M2 ${H + 2}H${B + 2}`].join('');
  const text = g.zellen.map((c) => `<text class="${c.klein ? 'klein' : c.luecke ? 'feldname' : 'ziffer'}" x="${X(c.x) + K / 2}" y="${Y(c.y) + (c.klein ? K - 5 : K / 2 + 6)}" text-anchor="middle">${esc(zeichen(c.z, l))}</text>`).join('');
  // Vorlesetext: „3546 plus 2578 gleich 6124“; eine Lücke heißt „3 (Kästchen A) 4 6“
  const lies = (n, nr) => { const q = (b.luecken ?? []).filter((x) => x[1] === nr); return q.length ? [...String(n)].map((d, i, a) => { const x = q.find((y) => y[2] === a.length - 1 - i); return x ? `(${w.luecke} ${x[0]})` : d; }).join(' ') : String(n); };
  const op = { plus: '+', minus: '-', mal: '·', geteilt: ':' }[g.art], zeige = b.falsch ?? g.ergebnis;
  const worte = `${w.rechnung}: ${g.zahlen.map(lies).join(` ${w[op]} `)}${b.offen ? '' : ` ${w['=']} ${lies(zeige, g.zahlen.length)}${g.rest ? ` ${w.R} ${g.rest}` : ''}`}.`
    + (b.offen ? ` ${w.offen}.` : '') + (g.ueber ? ` ${w.ueber}: ${g.ueber.map((u, i) => `${STELLEN[l][g.ueberStellen[i]][1]} ${u}`).join(', ') || w.leer}.` : '') + (g.zwischen ? ` ${w.zwischen}: ${g.zwischen.map((n, i, a) => (i < a.length - 1 ? `${n} (${w.versetzt})` : n)).join(', ')}.` : '') + (g.schritte ? ` ${w.schritte}: ${g.schritte.map(([a, c]) => `${a} ${w['-']} ${c}`).join(', ')}.` : '');
  return `<svg class="plot rechnung" viewBox="0 0 ${B + 4} ${H + 4}" role="img" aria-label="${esc(alt ?? worte)}"><path class="gitter karo" d="${netz}"/>${feld}<path class="strich" d="${g.striche.map(([a, c, y]) => `M${X(a)} ${Y(y)}H${X(c + 1)}`).join('')}"/>${text}</svg>`;
}

/** [18, '· 5', '- 40'] → alle Zahlen der Kette: [18, 90, 50] */
export function rechneKette([start, ...befehle]) {
  const zahlen = [start];
  for (const s of befehle) {
    const [, op, n] = s.match(/^([-+·:]) (\d+)$/) ?? []; if (!op) throw new Error(`Befehl nicht lesbar: ${s}`);
    const a = zahlen.at(-1), k = Number(n); zahlen.push({ '+': a + k, '-': a - k, '·': a * k, ':': a / k }[op]);
  }
  ganz(...zahlen); return zahlen;
}
export function kette(b, l, alt) {
  const w = W[l], zahlen = rechneKette(b.kette), befehle = b.kette.slice(1), n = zahlen.length, F = 62, A = (356 - n * F) / (n - 1), L = b.luecken ?? {};
  if (n < 2 || n > 4) throw new Error('eine Kette hat zwei bis vier Zahlen');
  if (Object.keys(L).some((i) => !(i >= 0 && i <= 2 * befehle.length))) throw new Error('Lücke liegt außerhalb der Kette');
  const X = (i) => 2 + i * (F + A), befehl = (s) => `${zeichen(s[0], l)} ${gruppiert(Number(s.slice(2)))}`;
  const felder = zahlen.map((z, i) => `<rect class="${L[2 * i] ? 'luecke' : 'feld'}" x="${X(i).toFixed(1)}" y="28" width="${F}" height="34" rx="8"/><text class="${L[2 * i] ? 'feldname' : 'ziffer'}" x="${(X(i) + F / 2).toFixed(1)}" y="51" text-anchor="middle">${esc(L[2 * i] ?? gruppiert(z))}</text>`).join('');
  const pfeile = befehle.map((s, i) => { const a = X(i) + F, m = a + A / 2; return `<path class="pfeil" d="M${(a + 4).toFixed(1)} 45H${(a + A - 4).toFixed(1)}m-6 -4l6 4l-6 4"/><text class="${L[2 * i + 1] ? 'feldname' : 'befehl'}" x="${m.toFixed(1)}" y="19" text-anchor="middle">${esc(L[2 * i + 1] ?? befehl(s))}</text>`; }).join('');
  const sag = (i, x) => (L[i] ? `${w.luecke} ${L[i]}` : x), worte = `${w.kette}: ${sag(0, zahlen[0])}, ${befehle.map((s, i) => `${sag(2 * i + 1, `${w[s[0]]} ${s.slice(2)}`)}, ${w['=']} ${sag(2 * i + 2, zahlen[i + 1])}`).join(', ')}.`;
  return `<svg class="plot rechnung" viewBox="0 0 360 66" role="img" aria-label="${esc(alt ?? worte)}">${pfeile}${felder}</svg>`;
}

/** Alle Reihen einer Zahlenmauer, die unterste zuerst: [1, 2, 3] → [[1, 2, 3], [3, 5], [8]] */
export function rechneMauer(unten) {
  ganz(...unten); if (unten.length < 2 || unten.length > 4) throw new Error('eine Mauer hat unten zwei bis vier Steine');
  const reihen = [unten]; while (reihen.at(-1).length > 1) reihen.push(reihen.at(-1).slice(1).map((x, i) => x + reihen.at(-1)[i]));
  return reihen;
}
export function mauer(b, l, alt) {
  const w = W[l], reihen = rechneMauer(b.mauer), n = reihen.length, F = Math.min(100, 356 / n), H = 38, X = (r, i) => 180 + (i - (n - r) / 2) * F, Y = (r) => 2 + (n - 1 - r) * H;
  for (const [name, r, i] of b.luecken ?? []) if (reihen[r]?.[i] === undefined) throw new Error(`Lücke ${name} liegt auf keinem Stein`);
  const name = (r, i) => (b.luecken ?? []).find((q) => q[1] === r && q[2] === i)?.[0];
  const steine = reihen.flatMap((reihe, r) => reihe.map((z, i) => `<rect class="${name(r, i) ? 'luecke' : 'feld'}" x="${(X(r, i) + 1.5).toFixed(1)}" y="${Y(r) + 1.5}" width="${(F - 3).toFixed(1)}" height="${H - 3}" rx="4"/><text class="${name(r, i) ? 'feldname' : 'ziffer'}" x="${(X(r, i) + F / 2).toFixed(1)}" y="${Y(r) + 25}" text-anchor="middle">${esc(name(r, i) ?? gruppiert(z))}</text>`)).join('');
  const worte = `${w.mauer}: ${reihen.map((reihe, r) => reihe.map((z, i) => (name(r, i) ? `${w.luecke} ${name(r, i)}` : z)).join(', ')).join('; ')}.`;
  return `<svg class="plot rechnung" viewBox="0 0 360 ${n * H + 4}" role="img" aria-label="${esc(alt ?? worte)}">${steine}</svg>`;
}

export function stellentafel(b, l, alt) {
  const zahlen = b.stellen, n = Math.max(b.plaetze ?? 6, ...zahlen.map((z) => String(z).length)), F = 356 / n, w = W[l], S = STELLEN[l]; ganz(...zahlen);
  if (n > 7) throw new Error('die Tafel reicht bis zu den Millionen');
  const X = (i) => 2 + (n - 1 - i) * F, H = 30 * (zahlen.length + 1);
  const kopf = Array.from({ length: n }, (_, i) => `<text class="kopf" x="${(X(i) + F / 2).toFixed(1)}" y="22" text-anchor="middle">${S[i][0]}</text>`).join('');
  const ziffern = zahlen.map((z, j) => [...String(z)].reverse().map((d, i) => `<text class="ziffer" x="${(X(i) + F / 2).toFixed(1)}" y="${2 + 30 * (j + 1) + 21}" text-anchor="middle">${d}</text>`).join('')).join('');
  const netz = [...Array.from({ length: n + 1 }, (_, i) => `M${(2 + i * F).toFixed(1)} 2V${H + 2}`), ...Array.from({ length: zahlen.length + 2 }, (_, j) => `M2 ${2 + 30 * j}H358`)].join('');
  const worte = `${w.tafel}: ${zahlen.map((z) => [...String(z)].map((d, i, a) => `${d} ${S[a.length - 1 - i][1]}`).join(', ')).join('; ')}.`;
  return `<svg class="plot rechnung" viewBox="0 0 360 ${H + 4}" role="img" aria-label="${esc(alt ?? worte)}"><rect class="flaeche" x="2" y="2" width="356" height="30"/><path class="achse" d="${netz}"/>${kopf}${ziffern}</svg>`;
}
