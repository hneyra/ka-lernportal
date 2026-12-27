/** Helfer für Inhaltsdateien. t = drei Sprachen, r = Text ohne Sonderbedeutung von \ (für LaTeX). */
export const t = (de, es, en) => ({ de, es, en });
export const r = String.raw;
/** Lösungsschritt: s(Überschrift, Baustein, Baustein, …) */
export const s = (titel, ...text) => ({ titel, text });
/** Eingabefeld für eine Zahl */
export const zahl = (frage, wert, pruef, mehr = {}) => ({ typ: 'zahl', frage, wert, pruef, ...mehr });
/** Mehrere Zahlen, Reihenfolge egal (z. B. alle Lösungen einer Gleichung) */
export const menge = (frage, wert, pruef, mehr = {}) => ({ typ: 'menge', frage, wert, pruef, ...mehr });
/** Vektor mit drei Komponenten oder Punkt im Raum ({ punkt: true }); die Reihenfolge zählt */
export const vektor = (frage, wert, pruef, mehr = {}) => ({ typ: 'vektor', frage, wert, pruef, ...mehr });
/** LaTeX einer Geraden in Parameterform: gerade('g', [1, 2, 3], 'r', [0, 1, 1]) */
export const gerade = (name, p, parameter, u) => `${name}\\colon\\ \\vc{x}=\\ve{${p.join('}{')}}+${parameter}\\mul\\ve{${u.join('}{')}}`;
/** LaTeX einer Ebene in Koordinatenform: ebene('E', [2, -1, 3], 5) ergibt E: 2x₁−x₂+3x₃=5 */
export const ebene = (name, n, d) => `${name}\\colon\\ ${n.map((k, i) => (k ? `${k < 0 ? '-' : '+'}${Math.abs(k) === 1 ? '' : Math.abs(k)}x_${i + 1}` : '')).join('').replace(/^\+/, '')}=${d}`;
/** Summierte Binomialverteilung: kumuliert(20, 0.5)(13) = '0.9423', vier Nachkommastellen wie in einer Tabelle */
export const kumuliert = (n, p) => (k) => { let s = 0, b = 1; for (let i = 0; i <= k; i++) { s += b * p ** i * (1 - p) ** (n - i); b = (b * (n - i)) / (i + 1); } return s.toFixed(4); };
/** Tabellenwert Φ(z), vier Nachkommastellen: phi(1.5) = '0.9332' */
export const phi = (z) => { let s = 0.5, h = z / 400, g = (x) => Math.exp((-x * x) / 2) / Math.sqrt(2 * Math.PI); for (let i = 0; i < 400; i++) s += ((g(i * h) + 4 * g((i + 0.5) * h) + g((i + 1) * h)) * h) / 6; return s.toFixed(4); };
/** Auswahl; `richtig` ist der Index der richtigen Option (ab 0) */
export const wahl = (frage, optionen, richtig, pruef, mehr = {}) => ({ typ: 'wahl', frage, optionen, richtig, pruef, ...mehr });
/** Zahlengerade als Figur von a bis b: punkte [[Zahl, Name], …], spruenge [[von, nach], …] als Bögen mit Beschriftung,
 *  strahl { ab, nach: 1 | -1, offen } für die Lösungen einer Ungleichung (offener Kreis: Die Grenze gehört nicht dazu, sonst ist er gefüllt). */
export const zahlengerade = (a, b, { punkte = [], spruenge = [], strahl, schritt = 1 } = {}) => {
  const p = (b - a + 1.4) / 340, x = [a - 0.7, b + 0.7], achse = (von, nach) => ({ von, nach, stil: 'achse' }), o = strahl?.offen ? 5.5 * p : 0, g = strahl?.ab;
  return { x, y: [-30 * p, (spruenge.length ? 52 : punkte.length ? 26 : 14) * p],
    strecken: [
      ...(o ? [achse([x[0], 0], [g - o, 0]), achse([g + o, 0], [x[1], 0])] : [achse([x[0], 0], [x[1], 0])]),
      achse([x[1] - 6 * p, 4 * p], [x[1], 0]), achse([x[1] - 6 * p, -4 * p], [x[1], 0]),
      ...Array.from({ length: Math.floor((b - a) / schritt) + 1 }, (_, i) => a + i * schritt).filter((z) => !(o && z === g)).map((z) => achse([z, -4 * p], [z, 4 * p])),
      ...(strahl ? [{ von: [g + strahl.nach * o, 0], nach: [strahl.nach > 0 ? x[1] - 7 * p : x[0], 0] }] : []),
    ],
    boegen: [...(o ? [{ m: [g, 0], r: o, von: 0, bis: 360 }] : []), ...spruenge.map(([u, v]) => ({ m: [(u + v) / 2, 0], r: Math.abs(v - u) / 2, ry: 24 * p, von: v > u ? 180 : 0, bis: v > u ? 0 : 180, stil: 'sek', n: `${v > u ? '+' : '−'}${Math.abs(v - u)}` }))],
    punkte: [...punkte.map(([z, n]) => ({ p: [z, 0], n, lage: 'o' })), ...(strahl && !o ? [{ p: [g, 0], voll: true }] : [])],
    texte: Array.from({ length: Math.floor((b - a) / schritt) + 1 }, (_, i) => a + i * schritt).map((z) => ({ p: [z, -4 * p], n: String(z), lage: 'u' })) };
};
/** Streifen untereinander, alle gleich lang: streifen([4, 3], [8, 6, 7]). Jede Reihe [n, k, g, texte] hat n gleiche Felder;
 *  die ersten k sind gefärbt, die Felder k + 1 bis g in der zweiten Farbe; texte steht der Reihe nach in den Feldern. */
export const streifen = (...reihen) => {
  const h = 0.11, abstand = 0.17, y0 = (i) => (reihen.length - 1 - i) * abstand;
  const feld = (i, a, b, n, stil) => ({ ecken: [[a / n, y0(i)], [b / n, y0(i)], [b / n, y0(i) + h], [a / n, y0(i) + h]], stil });
  return { x: [-0.02, 1.02], y: [-0.02, y0(0) + h + 0.02],
    flaechen: reihen.flatMap(([n, k, g = k], i) => [...(k ? [feld(i, 0, k, n)] : []), ...(g > k ? [feld(i, k, g, n, 'sek')] : [])]),
    strecken: reihen.flatMap(([n], i) => [y0(i), y0(i) + h].map((y) => ({ von: [0, y], nach: [1, y], stil: 'achse' })).concat(Array.from({ length: n + 1 }, (_, j) => ({ von: [j / n, y0(i)], nach: [j / n, y0(i) + h], stil: 'achse' })))),
    texte: reihen.flatMap(([n, , , texte = []], i) => texte.map((x, j) => ({ p: [(j + 0.5) / n, y0(i) + h / 2], n: x, lage: 'm' }))) };
};
/** Kreise nebeneinander, jeder in n gleiche Stücke geteilt; k Stücke sind gefärbt, oben beginnend im Uhrzeigersinn: kreise([4, 4], [4, 3]) */
export const kreise = (...liste) => {
  const m = (i) => [2.5 * i, 0], breit = 2.5 * (liste.length - 1), rand = liste.length > 1 ? 1.25 : 2.1;
  return { x: [-rand, breit + rand], y: [-1.06, 1.06],
    sektoren: liste.flatMap(([n, k], i) => (k ? [{ m: m(i), r: 1, von: 90 - (360 * k) / n, bis: 90 }] : [])),
    boegen: liste.map((_, i) => ({ m: m(i), r: 1, von: 0, bis: 360, stil: 'achse' })),
    strecken: liste.flatMap(([n], i) => (n < 2 ? [] : Array.from({ length: n }, (_, j) => { const w = ((90 - (360 * j) / n) * Math.PI) / 180; return { von: m(i), nach: [m(i)[0] + Math.cos(w), Math.sin(w)], stil: 'achse' }; }))) };
};
/** Rechteck aus Spalten und Zeilen: Die ersten a Spalten sind gefärbt, davon die unteren b Zeilen in der zweiten Farbe */
export const gitter = (spalten, zeilen, a = 0, b = 0) => ({ x: [-0.2 * spalten, 1.2 * spalten], y: [-0.1, zeilen + 0.1],
  flaechen: [...(a && b < zeilen ? [{ ecken: [[0, b], [a, b], [a, zeilen], [0, zeilen]] }] : []), ...(b ? [{ ecken: [[0, 0], [a, 0], [a, b], [0, b]], stil: 'sek' }] : [])],
  strecken: [...Array.from({ length: spalten + 1 }, (_, i) => ({ von: [i, 0], nach: [i, zeilen], stil: 'achse' })), ...Array.from({ length: zeilen + 1 }, (_, i) => ({ von: [0, i], nach: [spalten, i], stil: 'achse' }))] });
/** Vergrößertes Stück der Zahlengeraden von a bis b in n gleichen Teilen: punkte [[Zahl, Name, Lage], …], zahlen stehen darunter */
export const lupe = (a, b, n, punkte = [], zahlen = [a, b]) => { const p = (b - a) / 296; return { x: [a - 22 * p, b + 22 * p], y: [-28 * p, 26 * p],
  strecken: [{ von: [a - 18 * p, 0], nach: [b + 18 * p, 0], stil: 'achse' }, ...Array.from({ length: n + 1 }, (_, i) => { const x = a + ((b - a) * i) / n, h = (zahlen.some((z) => Math.abs((Array.isArray(z) ? z[0] : z) - x) < 1e-9) ? 8 : 4) * p; return { von: [x, -h], nach: [x, h], stil: 'achse' }; })],
  punkte: punkte.map(([x, name, lage = 'o']) => ({ p: [x, 0], n: name, lage })), texte: zahlen.map((z) => (Array.isArray(z) ? z : [z, String(z)])).map(([z, n]) => ({ p: [z, -6 * p], n, lage: 'u' })) }; };
/** Faktorbaum: knoten { a: [x, y, Text], … }, kanten ['ab', 'ac', …] von oben nach unten */
export const faktorbaum = (knoten, kanten) => ({ x: [0, 9], y: [-0.35, Math.max(...Object.values(knoten).map((k) => k[1])) + 0.35],
  strecken: kanten.map(([o, u]) => { const [[x, y], [v, w]] = [knoten[o], knoten[u]], l = Math.hypot(v - x, w - y), dx = ((v - x) / l) * 0.32, dy = ((w - y) / l) * 0.32; return { von: [x + dx, y + dy], nach: [v - dx, w - dy], stil: 'achse' }; }),
  texte: Object.values(knoten).map(([x, y, n]) => ({ p: [x, y], n: String(n), lage: 'm' })) });
/** Karopapier oder Koordinatensystem von (a|c) bis (b|d): koordinaten(-4, 4, -3, 3, { punkte, flaechen, … }). Alles aus `mehr` liegt darüber.
 *  achsen: false lässt Achsen und Zahlen weg; ohneX und ohneY sind Zahlen, die an der Achse fehlen sollen. */
export const koordinaten = (a, b, c, d, { achsen = true, ohneX = [], ohneY = [], ...mehr } = {}) => {
  const p = (b - a + (achsen ? 1.6 : 0.4)) / 340, liste = (u, v) => Array.from({ length: v - u + 1 }, (_, i) => u + i), linie = (von, nach, stil = 'achse') => ({ von, nach, stil }), xe = b + 0.7, ye = d + 0.7;
  return { ...mehr, x: achsen ? [a - 0.7, b + 0.9] : [a - 0.2, b + 0.2], y: achsen ? [c - 0.7, d + 0.8] : [c - 0.2, d + 0.2],
    strecken: [...liste(a, b).map((x) => linie([x, c], [x, d], 'gitter')), ...liste(c, d).map((y) => linie([a, y], [b, y], 'gitter')),
      ...(achsen ? [linie([a - 0.3, 0], [xe, 0]), linie([xe - 6 * p, 4 * p], [xe, 0]), linie([xe - 6 * p, -4 * p], [xe, 0]), linie([0, c - 0.3], [0, ye]), linie([4 * p, ye - 6 * p], [0, ye]), linie([-4 * p, ye - 6 * p], [0, ye])] : []), ...(mehr.strecken ?? [])],
    texte: [...(achsen ? [...liste(a, b).filter((x) => x && !ohneX.includes(x)).map((x) => ({ p: [x, 2 * p], n: String(x), lage: 'u' })), ...liste(c, d).filter((y) => y && !ohneY.includes(y)).map((y) => ({ p: [3 * p, y], n: String(y), lage: 'l' })), { p: [xe, 0], n: 'x', lage: 'o' }, { p: [0, ye - 6 * p], n: 'y', lage: 'r' }] : []), ...(mehr.texte ?? [])] };
};
/** Zifferblatt um [x, 0] mit Stunden- und Minutenzeiger und einem Namen darunter: uhr(0, 15, 35, t(…)) */
const zeiger = (w, l, m = [0, 0]) => [m[0] + l * Math.cos((w * Math.PI) / 180), m[1] + l * Math.sin((w * Math.PI) / 180)];
export const uhr = (x, h, min, name) => { const m = [x, 0], zw = Array.from({ length: 12 }, (_, i) => i + 1); return {
  boegen: [{ m, r: 1, von: 0, bis: 360, stil: 'achse' }],
  strecken: [...Array.from({ length: 60 }, (_, i) => ({ von: zeiger(6 * i, i % 5 ? 0.96 : 0.91, m), nach: zeiger(6 * i, 1, m), stil: 'achse' })), { von: m, nach: zeiger(90 - 30 * h - min / 2, 0.45, m) }, { von: m, nach: zeiger(90 - 6 * min, 0.68, m), stil: 'sek' }],
  punkte: [{ p: m, voll: true }],
  texte: [...zw.map((n) => ({ p: zeiger(90 - 30 * n, 0.79, m), n: String(n), lage: 'm' })), { p: [x, -1.05], n: name, lage: 'u' }] }; };
/** Mehrere Uhren nebeneinander: uhren(uhr(0, …), uhr(2.6, …)) */
export const uhren = (...l) => ({ x: [-1.1, 2.6 * (l.length - 1) + 1.1], y: [-1.35, 1.05], ...Object.fromEntries(['boegen', 'strecken', 'punkte', 'texte'].map((k) => [k, l.flatMap((q) => q[k])])) });
