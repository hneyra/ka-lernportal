/** Liest eine eingegebene Zahl. Akzeptiert Komma und Punkt, −, Brüche (3/4), gemischte Zahlen (2 3/4), Prozent und „x = 3“.
 *  Gibt alle möglichen Deutungen zurück (1.125 kann eins Komma … oder tausend… sein), [] wenn es keine Zahl ist. */
export function deute(text, { prozent = false } = {}) {
  const roh = String(text).trim().replace(/[−–—]/g, '-');
  let s = roh.replace(/[\s\u00a0\u202f']/g, '');
  s = s.replace(/^[A-Za-z]\w*'?(\([^)]*\))?[=≈]/, '').replace(/^[=≈]/, '');
  let teiler = 1;
  if (s.endsWith('%')) { s = s.slice(0, -1); teiler = prozent ? 1 : 100; }
  s = s.replace(/(€|°C|°|mg|cm|km|m|h)$/, '');
  // Gemischte Zahl „2 3/4“, auch mit „x =“ davor oder Einheit dahinter. „1 250/3“ bleibt eine Tausendertrennung.
  const g = roh.match(/(?:^|[=≈+\s-])(\d+)\s+(\d+)\s*\/\s*(\d+)(?!.*\d)/);
  if (g && s === `${/^[+-]/.exec(s) ?? ''}${g[1]}${g[2]}/${g[3]}` && Number(g[3]) && (Number(g[2]) < Number(g[3]) || g[2].length !== 3)) return [((s[0] === '-' ? -1 : 1) * (Number(g[1]) + g[2] / g[3])) / teiler];
  const teile = s.split('/');
  if (teile.length > 2) return [];
  const [z, n] = teile.map(eine);
  if (!z.length || (n && !n.length)) return [];
  const werte = n ? z.flatMap((a) => n.map((b) => a / b)) : z;
  return [...new Set(werte.map((w) => w / teiler))].filter(Number.isFinite);
}

function eine(s) {
  if (!/^[+-]?(\d[\d.,]*|[.,]\d+)$/.test(s)) return [];
  const trenner = s.match(/[.,]/g) ?? [];
  if (!trenner.length) return [Number(s)];
  const letzter = Math.max(s.lastIndexOf(','), s.lastIndexOf('.'));
  const dezimal = Number(s.slice(0, letzter).replace(/[.,]/g, '') + '.' + s.slice(letzter + 1));
  const tausender = /^[+-]?[1-9]\d{0,2}([.,]\d{3})+$/.test(s) && new Set(trenner).size === 1;
  if (trenner.length > 1 && new Set(trenner).size === 1) return tausender ? [Number(s.replace(/[.,]/g, ''))] : [];
  if (Number.isNaN(dezimal)) return [];
  return tausender ? [dezimal, Number(s.replace(/[.,]/g, ''))] : [dezimal];
}

const passt = (a, b, tol) => Math.abs(a - b) <= tol + 1e-9 * Math.max(1, Math.abs(b));

/** Einheit hinter der Zahl. „m2“ zählt als m²: Die Hochzahl fehlt auf vielen Tastaturen. */
const EINHEIT = /(?<=\d)\s*(€|eur|euros?|cts?|c|cents?|céntimos?|centimos?|°C?|mg|k?g|t|ml|l|min|s|h|[ckdm]?m[²2]?)$/i;
const gleicheEinheit = (a, b) => { const [x, y] = [a, b].map((e) => e.toLowerCase().replace('2', '²').replace(/^euro?s?$/, '€').replace(/^c(ts?|ents?|[ée]ntimos?)?$/, 'ct')); return x === y; };
/** Geld: „€3.50“ wird „3.50 €“, „3 € 5 ct“ und „€3 and 5 ct“ werden „3.05 €“. Ohne „ct“ müssen es zwei Ziffern sein: „3 € 5“ kann 3,05 € oder 3,50 € heißen.
 *  komma: true lässt nur die Kommaschreibweise gelten („Schreib 7 € und 8 ct mit Komma“) */
const GELD = /^(?:€\s*(\d+)\s|(\d+)\s*(?:€|eur|euros?))\s*(?:(?:und|y|con|and)\s)?\s*(\d{1,2})\s*(cts?|c|cents?|c[ée]ntimos?)?$/i;
const geld = (s, komma) => { const m = komma ? null : s.match(GELD); return m && (m[4] || m[3].length === 2) ? `${m[1] ?? m[2]}.${m[3].padStart(2, '0')} €` : s.replace(/^€\s*(\d[\d.,]*)$/, '$1 €'); };

/** 'ok' | 'nah' (nur falsch gerundet) | {falle: i} | 'falsch' | 'leer' | 'unlesbar' | 'einheit' (Zahl in einer anderen Einheit als gefragt)
 *  einheit: Einheit des Feldes, '' ohne Einheit. Nur wenn sie angegeben ist, wird eine mitgeschriebene Einheit verglichen. */
export function pruefeZahl(text, { wert, tol = 0, fallen = [], prozent = false, einheit, komma }) {
  if (!String(text).trim()) return 'leer';
  text = String(text).trim().replace(/(?<=[\d\p{L}€])\.$/u, ''); // Punkt am Satzende: „1,07.“ ist nicht 107
  if (einheit !== undefined) text = geld(text, komma);
  const e = einheit === undefined ? null : String(text).trim().match(EINHEIT);
  if (e) {
    if (!einheit) return 'unlesbar'; // „54 g“ bei „Wie viele Fische?“: nur die Zahl ist gefragt
    if (!gleicheEinheit(e[1], einheit)) return 'einheit';
    text = String(text).trim().slice(0, -e[0].length);
  }
  const w = deute(text, { prozent });
  if (!w.length) return 'unlesbar';
  if (w.some((x) => passt(x, wert, tol))) return 'ok';
  // Liegt eine Falle nahe an der Antwort (1272 neben 1273.45), darf eine bloß grob gerundete Antwort nicht als Falle gelten
  // Bei lauter ganzen Zahlen zählt nur der genaue Wert: 609480 ist nicht der Nachbarhunderter 609400
  const ganz = (...n) => !tol && n.every(Number.isInteger);
  const i = fallen.findIndex((f) => w.some((x) => passt(x, f, ganz(x, f, wert) ? 0 : Math.max(tol, Math.min(0.004 * Math.abs(f), Math.abs(f - wert) / 3)))));
  if (i >= 0) return { falle: i };
  if (tol && w.some((x) => passt(x, wert, Math.max(tol * 10, Math.abs(wert) * 0.01)))) return 'nah';
  return 'falsch';
}

/** Lässt sich der eingegebene Bruch noch kürzen? „14/30“ ja, „7/15“ und „0,5“ nein. */
export function kuerzbar(text) {
  const [, z, n] = String(text).match(/(\d+)\s*\/\s*(\d+)/) ?? [], ggt = (a, b) => (b ? ggt(b, a % b) : a);
  return Boolean(n) && ggt(Number(z), Number(n)) > 1;
}

/** Vergleicht die Komponenten eines Vektors oder Punktes der Reihe nach. */
export function pruefeVektor(texte, { wert, tol = 0, fallen = [] }) {
  if (texte.every((x) => !String(x).trim())) return { status: 'leer' };
  const w = texte.map((x) => deute(x)), wie = (soll) => w.map((z, i) => z.some((x) => passt(x, soll[i], tol)));
  const gut = wie(wert), einzeln = texte.map((x, i) => (!String(x).trim() ? 'leer' : !w[i].length ? 'unlesbar' : gut[i] ? 'ok' : 'falsch'));
  return { status: gut.every(Boolean) ? 'ok' : 'falsch', einzeln, falle: fallen.findIndex((f) => wie(f).every(Boolean)) };
}

/** Vergleicht eine Menge von Zahlen ohne Rücksicht auf die Reihenfolge. */
export function pruefeMenge(texte, { wert, tol = 0 }) {
  if (texte.every((x) => !String(x).trim())) return { status: 'leer' };
  const offen = [...wert];
  const einzeln = texte.map((x) => {
    if (!String(x).trim()) return 'leer';
    const w = deute(x);
    if (!w.length) return 'unlesbar';
    const i = offen.findIndex((o) => w.some((y) => passt(y, o, tol)));
    if (i < 0) return 'falsch';
    offen.splice(i, 1);
    return 'ok';
  });
  return { status: offen.length ? 'falsch' : 'ok', einzeln, offen };
}
