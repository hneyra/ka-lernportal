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

/** Zehnersystem-Blöcke: h Platten (je 100 Würfel), z Stangen (je 10) und e einzelne Würfel: bloecke(2, 3, 5) */
export const bloecke = (h, z, e) => {
  const flaechen = [], strecken = [], linie = (a, b, c, d, stil) => strecken.push({ von: [a, b], nach: [c, d], stil });
  const block = (x, breit, hoch, stil) => { flaechen.push({ ecken: [[x, 0], [x + breit, 0], [x + breit, hoch], [x, hoch]], stil }); for (let i = 1; i < breit; i++) linie(x + i, 0, x + i, hoch, 'gitter'); for (let j = 1; j < hoch; j++) linie(x, j, x + breit, j, 'gitter'); for (const [a, b, c, d] of [[0, 0, breit, 0], [breit, 0, breit, hoch], [breit, hoch, 0, hoch], [0, hoch, 0, 0]]) linie(x + a, b, x + c, d, 'achse'); };
  let x = 0;
  for (let i = 0; i < h; i++) { block(x, 10, 10); x += 11.5; }
  if (z) { x += 0.8; for (let i = 0; i < z; i++) { block(x, 1, 10, 'sek'); x += 1.8; } }
  if (e) { x += 1; for (let i = 0; i < e; i++) { const a = x + 1.6 * Math.floor(i / 5), b = 1.6 * (i % 5); flaechen.push({ ecken: [[a, b], [a + 1, b], [a + 1, b + 1], [a, b + 1]] }); for (const [p, q, r2, s2] of [[0, 0, 1, 0], [1, 0, 1, 1], [1, 1, 0, 1], [0, 1, 0, 0]]) linie(a + p, b + q, a + r2, b + s2, 'achse'); } x += 1.6 * Math.ceil(e / 5); }
  const rand = Math.max(0.5, (44 - x) / 2); return { x: [-rand, x + rand], y: [-0.4, 10.4], flaechen, strecken };
};
/** Rechenstrich ohne Maßstab: rechenstrich(437, [200, 50, 6]) springt vor, rechenstrich(762, [-300, -40]) zurück.
 *  zahlen: { 1: 'A' } ersetzt die Zahl unter dem Strich (0 = Start), boegen: { 0: 'B' } die Beschriftung über dem Sprung. */
export const rechenstrich = (start, spruenge, { zahlen = {}, boegen = {}, name = String } = {}) => {
  const vor = spruenge[0] > 0, breit = spruenge.map((d) => (Math.abs(d) >= 100 ? 1.5 : Math.abs(d) >= 10 ? 1.2 : 1)), summe = breit.reduce((a, b) => a + b, 0), px = summe / 262;
  let ort = vor ? 0 : summe, wert = start; const orte = [ort], werte = [wert];
  spruenge.forEach((d, i) => { ort += vor ? breit[i] : -breit[i]; wert = Math.round((wert + d) * 100) / 100; orte.push(ort); werte.push(wert); });
  return { x: [-39 * px, summe + 39 * px], y: [-30 * px, 58 * px], strecken: [{ von: [-34 * px, 0], nach: [summe + 34 * px, 0], stil: 'achse' }, ...orte.map((x) => ({ von: [x, -5 * px], nach: [x, 5 * px], stil: 'achse' }))],
    boegen: spruenge.map((d, i) => { const [a, b] = [orte[i], orte[i + 1]]; return { m: [(a + b) / 2, 0], r: Math.abs(b - a) / 2, ry: 26 * px, von: vor ? 180 : 0, bis: vor ? 0 : 180, stil: 'sek', n: boegen[i] ?? `${vor ? '+' : '−'}${name(Math.abs(d))}` }; }),
    texte: orte.map((x, i) => ({ p: [x, -5 * px], n: zahlen[i] ?? name(werte[i]), lage: 'u' })) };
};
/** Malfeld: a Reihen, die Spalten in Teile zerlegt, je ein Kästchen für jedes Teil: malfeld(6, [10, 7]) zeigt 6 · 17. Bis 20 Spalten mit Gitter */
export const malfeld = (a, teile) => {
  const n = teile.reduce((x, y) => x + y, 0), hoch = Math.max(a, n * 0.16), ab = teile.map((_, i) => teile.slice(0, i).reduce((x, y) => x + y, 0)), px = (n * 1.24) / 340, z = hoch / a;
  return { x: [-0.14 * n, 1.1 * n], y: [-4 * px, hoch + 26 * px],
    flaechen: teile.map((t2, i) => ({ ecken: [[ab[i], 0], [ab[i] + t2, 0], [ab[i] + t2, hoch], [ab[i], hoch]], stil: i % 2 ? 'sek' : undefined })),
    strecken: [...(n <= 20 ? [...Array.from({ length: n - 1 }, (_, i) => ({ von: [i + 1, 0], nach: [i + 1, hoch], stil: 'gitter' })), ...Array.from({ length: a - 1 }, (_, j) => ({ von: [0, (j + 1) * z], nach: [n, (j + 1) * z], stil: 'gitter' }))] : []),
      ...[0, hoch].map((y) => ({ von: [0, y], nach: [n, y], stil: 'achse' })), ...[...ab, n].map((x) => ({ von: [x, 0], nach: [x, hoch], stil: 'achse' }))],
    texte: [...teile.map((t2, i) => ({ p: [ab[i] + t2 / 2, hoch], n: String(t2), lage: 'o' })), { p: [0, hoch / 2], n: String(a), lage: 'l' }] };
};
/** Punktefeld: Reihen mal Punkte in jeder Reihe; ab der Spalte `trenn` leere Punkte: punktefeld(4, 6), punktefeld(6, 8, { trenn: 5 }) */
export const punktefeld = (reihen, spalten, { trenn = spalten } = {}) => {
  const rand = Math.max(0, (14 - spalten) / 2);
  return { x: [-rand, spalten + rand], y: [-reihen - 0.1, 0.1], punkte: Array.from({ length: reihen * spalten }, (_, i) => ({ p: [(i % spalten) + 0.5, -Math.floor(i / spalten) - 0.5], voll: i % spalten < trenn })) };
};
/** Punkte in Gruppen zu je g, dahinter der Rest: gruppen(14, 4). Höchstens drei Gruppen stehen in einer Zeile */
export const gruppen = (n, g) => {
  const voll = Math.floor(n / g), rest = n % g, sp = Math.ceil(g / 2), breit = sp + 0.9, punkte = [], flaechen = [], strecken = [], teile = voll + (rest ? 1 : 0), spalten = Math.min(3, teile), zeilen = Math.ceil(teile / 3);
  for (let i = 0; i < teile; i++) { const x = (i % 3) * breit, y = -2.6 * Math.floor(i / 3), k = i < voll ? g : rest;
    for (let j = 0; j < k; j++) punkte.push({ p: [x + 0.8 + (j % sp), y - 0.5 - Math.floor(j / sp)], voll: i < voll });
    if (i < voll) { const e = [[x + 0.25, y + 0.05], [x + 0.35 + sp, y + 0.05], [x + 0.35 + sp, y - 2.05], [x + 0.25, y - 2.05]]; flaechen.push({ ecken: e }); e.forEach((p, j) => strecken.push({ von: p, nach: e[(j + 1) % 4], stil: 'achse' })); } }
  const b = spalten * breit + 0.2, rand = Math.max(0, (14 - b) / 2); return { x: [-rand, b + rand], y: [-2.6 * zeilen + 0.3, 0.3], flaechen, strecken, punkte };
};
/** Münzen und Scheine, Werte in Cent, in der angegebenen Reihenfolge: geld([500, 200, 50, 5]) */
export const geld = (liste) => {
  const teile = liste.map((w) => ({ w, schein: w >= 500, b: w >= 500 ? 88 : 52 })), zeilen = [[]]; let x = 0;
  for (const q of teile) { if (x + q.b > 320) { zeilen.push([]); x = 0; } zeilen.at(-1).push({ ...q, x }); x += q.b + 6; }
  const flaechen = [], sektoren = [], boegen = [], strecken = [], texte = [];
  zeilen.forEach((z, i) => { const y = -58 * i, ganz = z.at(-1).x + z.at(-1).b, l = (340 - ganz) / 2;
    for (const { w, schein, b, x: a } of z) { const m = [l + a + b / 2, y], n = w >= 100 ? { de: `${w / 100} €`, es: `${w / 100} €`, en: `€${w / 100}` } : `${w} ct`;
      if (schein) { const e = [[m[0] - 43, y - 22], [m[0] + 43, y - 22], [m[0] + 43, y + 22], [m[0] - 43, y + 22]]; flaechen.push({ ecken: e }); e.forEach((p, j) => strecken.push({ von: p, nach: e[(j + 1) % 4], stil: 'achse' })); }
      else { sektoren.push({ m, r: 25, von: 0, bis: 360, stil: w >= 100 ? undefined : 'sek' }); boegen.push({ m, r: 25, von: 0, bis: 360, stil: 'achse' }); }
      texte.push({ p: m, n, lage: 'm' }); } });
  return { x: [0, 340], y: [-58 * (zeilen.length - 1) - 30, 30], flaechen, sektoren, boegen, strecken, texte };
};
/** Zeitstrahl mit Sprüngen: zeiten ['14:50', '15:00', …], spruenge ['15 min', '2 h', …] immer von einer Zeit zur nächsten.
 *  Alle Sprünge sind gleich breit gezeichnet, damit die Schrift Platz hat. Rückwärts: Die Pfeile zeigen nach links. */
export const zeitstrahl = (zeiten, spruenge, zurueck = false) => { const n = zeiten.length - 1, p = (n + 0.7) / 340, h = 30 * p; return { x: [-0.35, n + 0.35], y: [-30 * p, 58 * p],
  strecken: [{ von: [-0.3, 0], nach: [n + 0.3, 0], stil: 'achse' }, ...zeiten.map((_, i) => ({ von: [i, -5 * p], nach: [i, 5 * p], stil: 'achse' })),
    ...spruenge.flatMap((_, i) => { const [x, d] = zurueck ? [i, 1] : [i + 1, -1]; return [{ von: [x + d * 9 * p, 7 * p], nach: [x, 0], stil: 'sek' }, { von: [x + d * p, 10 * p], nach: [x, 0], stil: 'sek' }]; })],
  boegen: spruenge.map((q, i) => ({ m: [i + 0.5, 0], r: 0.5, ry: h, von: 180, bis: 0, stil: 'sek', n: q })),
  texte: zeiten.map((z, i) => ({ p: [i, -5 * p], n: z, lage: 'u' })) }; };
/** Schrägbild: x nach rechts, y schräg nach hinten (verkürzt), z nach oben */
export const schraeg = ([x, y, z]) => [x + 0.35 * y, z + 0.35 * y];
export const vieleck = (e, stil) => ({ ecken: e.map(schraeg), stil }), umriss = (e, stil = 'achse') => e.map((p, i) => ({ von: p, nach: e[(i + 1) % e.length], stil }));
export const zusammen = (rahmen, ...teile) => ({ ...rahmen, ...Object.fromEntries(['flaechen', 'sektoren', 'strecken', 'boegen', 'punkte', 'texte'].map((k) => [k, teile.flatMap((q) => q[k] ?? [])])) });
/** Quader a × b × c mit der vorderen linken Ecke in o; innen: verdeckte Kanten gestrichelt */
export const quader = (a, b, c, o = [0, 0, 0], innen = false) => { const p = (...q) => q.map((v, i) => v + o[i]), k = (u, v) => ({ von: schraeg(u), nach: schraeg(v), stil: 'hilf' });
  const f = [[p(0, 0, 0), p(a, 0, 0), p(a, 0, c), p(0, 0, c)], [p(0, 0, c), p(a, 0, c), p(a, b, c), p(0, b, c)], [p(a, 0, 0), p(a, b, 0), p(a, b, c), p(a, 0, c)]];
  return { flaechen: f.map((e, i) => vieleck(e, i === 1 ? 'sek' : undefined)), strecken: [...f.flatMap((e) => umriss(e.map(schraeg))), ...(innen ? [[0, 0, 0], [a, b, 0], [0, b, c]].map((q) => k(p(0, b, 0), p(...q))) : [])] }; };
const oval = ([x, y], rx, ry, von = 0, bis = 360) => Array.from({ length: 41 }, (_, i) => { const w = ((von + ((bis - von) * i) / 40) * Math.PI) / 180; return [x + rx * Math.cos(w), y + ry * Math.sin(w)]; });
export const bogen = (m, rx, ry, von, bis, stil = 'achse') => ({ m, r: rx, ry, von, bis, stil }), linie = (von, nach, stil = 'achse') => ({ von, nach, stil });
/** Runde Körper und Pyramide; m ist die Mitte der Grundfläche */
export const kugel = ([x, y], q) => ({ sektoren: [{ m: [x, y + q], r: q, von: 0, bis: 360 }], boegen: [bogen([x, y + q], q, q, 0, 360), bogen([x, y + q], q, q / 4, 180, 360), bogen([x, y + q], q, q / 4, 0, 180, 'hilf')] });
export const zylinder = ([x, y], q, h) => ({ flaechen: [{ ecken: [...oval([x, y], q, q / 4, 180, 360), ...oval([x, y + h], q, q / 4, 0, 180)] }], boegen: [bogen([x, y + h], q, q / 4, 0, 360), bogen([x, y], q, q / 4, 180, 360), bogen([x, y], q, q / 4, 0, 180, 'hilf')], strecken: [-q, q].map((d) => linie([x + d, y], [x + d, y + h])) });
export const kegel = ([x, y], q, h) => ({ flaechen: [{ ecken: [...oval([x, y], q, q / 4, 180, 360), [x, y + h]] }], boegen: [bogen([x, y], q, q / 4, 180, 360), bogen([x, y], q, q / 4, 0, 180, 'hilf')], strecken: [-q, q].map((d) => linie([x + d, y], [x, y + h])) });
export const pyramide = ([x, y], a, h) => { const [A, B, C, D] = [[0, 0, 0], [a, 0, 0], [a, a, 0], [0, a, 0]].map(schraeg).map(([u, v]) => [x + u - a * 0.675, y + v]), S = [x, y + h]; return { flaechen: [{ ecken: [A, B, S] }, { ecken: [B, C, S], stil: 'sek' }], strecken: [linie(A, B), linie(B, C), linie(A, S), linie(B, S), linie(C, S), linie(A, D, 'hilf'), linie(C, D, 'hilf'), linie(D, S, 'hilf')] }; };
export const schild = (p, n) => ({ texte: [{ p, n, lage: 'u' }] });
/** Balkenwaage im Gleichgewicht: waage(['A'], ['500 g', '20 g']). Ein Eintrag ist ein Gewichtsstück oder { n, form: 'kugel' | 'wuerfel' } */
export const waage = (links, rechts) => {
  const flaechen = [], sektoren = [], boegen = [], strecken = [], texte = [], kiste = (a, b, c, d, stil) => { const e = [[a, b], [c, b], [c, d], [a, d]]; flaechen.push({ ecken: e, stil }); strecken.push(...umriss(e)); };
  const seite = (l, m) => l.forEach((q, i) => {
    const n = typeof q === 'object' && 'n' in q ? q.n : q, form = q.form ?? 'gewicht', j = Math.floor(i / 3), reihe = l.slice(3 * j, 3 * j + 3), b = form === 'gewicht' ? 48 : 40, x = m + (i % 3 - (reihe.length - 1) / 2) * (b + 3), y = 42 + j * 36;
    if (form === 'kugel') { sektoren.push({ m: [x, y + 19], r: 19, von: 0, bis: 360, stil: 'sek' }); boegen.push({ m: [x, y + 19], r: 19, von: 0, bis: 360, stil: 'achse' }); } else kiste(x - b / 2, y, x + b / 2, y + (form === 'gewicht' ? 32 : 40), form === 'gewicht' ? 'sek' : undefined);
    if (n) texte.push({ p: [x, y + (form === 'gewicht' ? 16 : 19)], n, lage: 'm' }); });
  seite(links, 85); seite(rechts, 255);
  const hoch = 42 + 36 * Math.ceil(Math.max(links.length, rechts.length) / 3) + 8;
  strecken.push(...[[[8, 42], [162, 42]], [[178, 42], [332, 42]]].map(([a, b]) => ({ von: a, nach: b })), linie([85, 42], [85, 26]), linie([255, 42], [255, 26]), linie([85, 26], [255, 26]), ...umriss([[170, 26], [150, 2], [190, 2]]));
  return { x: [0, 340], y: [0, hoch], flaechen, sektoren, boegen, strecken, texte };
};
/** Messbecher bis `voll` Milliliter: ein Strich je `schritt`, eine Zahl an jedem `jede`-ten Strich, gefüllt bis `stand` */
export const messbecher = (voll, schritt, stand, jede = 2) => { const h = (v) => (130 * v) / voll, n = voll / schritt;
  return { x: [0, 340], y: [-8, 150], flaechen: stand ? [{ ecken: [[130, 0], [230, 0], [230, h(stand)], [130, h(stand)]] }] : [],
    strecken: [linie([130, 145], [130, 0]), linie([130, 0], [230, 0]), linie([230, 0], [230, 145]), ...(stand ? [{ von: [130, h(stand)], nach: [230, h(stand)] }] : []), ...Array.from({ length: n }, (_, i) => linie([130, h((i + 1) * schritt)], [(i + 1) % jede ? 142 : 152, h((i + 1) * schritt)]))],
    texte: Array.from({ length: n }, (_, i) => i + 1).filter((i) => i % jede === 0).map((i) => ({ p: [130, h(i * schritt)], n: `${i * schritt} ml`, lage: 'l' })) }; };
/** Lineal in Zentimetern mit Millimeterstrichen; dinge [{ von, bis, n }] liegen darüber, jedes in einer eigenen Reihe */
export const lineal = (lang, dinge = [], mm = true) => { const ende = lang + (mm ? 0.35 : 0.5), oben = (i) => 0.55 + (mm ? 1.15 : 1.5) * i, ding = ({ von, bis }, i) => [[von, oben(i)], [bis, oben(i)], [bis, oben(i) + 0.5], [von, oben(i) + 0.5]];
  return { x: [-0.5, ende + 0.15], y: [-1.6, dinge.length ? oben(dinge.length - 1) + 1.2 : 0.2], flaechen: dinge.map((d, i) => ({ ecken: ding(d, i), stil: i % 2 ? 'sek' : undefined })),
    strecken: [...umriss([[-0.35, -1.5], [ende, -1.5], [ende, 0], [-0.35, 0]]), ...Array.from({ length: 10 * lang + 1 }, (_, i) => linie([i / 10, 0], [i / 10, i % 10 ? (i % 5 ? -0.25 : -0.4) : -0.55])).filter((_, i) => mm || i % 10 === 0),
      ...dinge.flatMap((d, i) => [...umriss(ding(d, i)), { von: [d.von, oben(i)], nach: [d.von, 0], stil: 'hilf' }, { von: [d.bis, oben(i)], nach: [d.bis, 0], stil: 'hilf' }])],
    texte: [...Array.from({ length: lang + 1 }, (_, i) => ({ p: [i, -1.05], n: String(i), lage: 'm' })), ...dinge.map((d, i) => ({ p: [(d.von + d.bis) / 2, oben(i) + 0.5], n: d.n, lage: 'o' }))] }; };
/** Monatsblatt: erster ist der Wochentag des 1. (0 = Montag), tage die Länge des Monats */
export const TAGE = [t('Mo', 'lun', 'Mon'), t('Di', 'mar', 'Tue'), t('Mi', 'mié', 'Wed'), t('Do', 'jue', 'Thu'), t('Fr', 'vie', 'Fri'), t('Sa', 'sáb', 'Sat'), t('So', 'dom', 'Sun')];
export const monat = (erster, tage) => { const n = Math.ceil((erster + tage) / 7), h = 0.72; return { x: [0, 7], y: [-h * n, h],
  flaechen: [{ ecken: [[0, 0], [7, 0], [7, h], [0, h]] }],
  strecken: [...Array.from({ length: 8 }, (_, i) => linie([i, h], [i, -h * n])), ...Array.from({ length: n + 2 }, (_, i) => linie([0, h - i * h], [7, h - i * h]))],
  texte: [...TAGE.map((q, i) => ({ p: [i + 0.5, h / 2], n: q, lage: 'm' })), ...Array.from({ length: tage }, (_, i) => ({ p: [((erster + i) % 7) + 0.5, -h * (Math.floor((erster + i) / 7) + 0.5)], n: String(i + 1), lage: 'm' }))] }; };
/** Würfelbau aus einem Bauplan. plan: Reihen von hinten nach vorn, jede Zahl ist die Höhe des Turms: bauwerk([[2, 1], [1, 0]]).
 *  Ein Würfel geht je Schritt nach hinten um 0.5 nach rechts und nach oben. Für jedes kleine Dreieck im Bild wird gesucht, welche Fläche
 *  man dort zuerst sieht; so verdeckt vorn immer hinten. `gesehen` nennt die sichtbaren Flächen (x, y, z, Seite), y zählt von vorn. */
const blicke = (plan) => {
  const ny = plan.length, nx = plan[0].length, hoch = Math.max(...plan.flat()), voll = (x, y, z) => y >= 0 && y < ny && x >= 0 && z >= 0 && z < (plan[ny - 1 - y][x] ?? 0), felder = new Map();
  const treffer = (u, v) => { let alt = null; for (let y = -0.001; y < ny; y += 0.01) { const c = [Math.floor(u - 0.5 * y), Math.floor(y), Math.floor(v - 0.5 * y)]; if (voll(...c)) return [...c, alt[1] !== c[1] ? 'vorn' : alt[2] !== c[2] ? 'oben' : 'rechts'].join(); alt = c; } return null; };
  for (let i = 0; i < 2 * nx + ny; i++) for (let j = 0; j < 2 * hoch + ny; j++) { const [a, b] = [i / 2, j / 2], c = [[a, b], [a + 0.5, b + 0.5]];
    for (const d of [[a + 0.5, b], [a, b + 0.5]]) { const e = [c[0], d, c[1]], f = treffer(e.reduce((q, p) => q + p[0], 0) / 3, e.reduce((q, p) => q + p[1], 0) / 3); if (f) felder.set(f, [...(felder.get(f) ?? []), e]); } }
  return { felder, breit: nx + ny / 2, hoch: hoch + ny / 2 };
};
export const gesehen = (plan) => [...blicke(plan).felder.keys()];
export const bauwerk = (plan) => {
  const { felder, breit, hoch } = blicke(plan), flaechen = [], kanten = new Map(), k = (p) => p.join();
  for (const [f, dreiecke] of felder) { const rand = new Map();
    for (const e of dreiecke) e.forEach((p, i) => { const q = e[(i + 1) % 3], name = [k(p), k(q)].sort().join('|'); if (rand.has(name)) rand.delete(name); else rand.set(name, [p, q]); });
    for (const [name, kante] of rand) kanten.set(name, kante);
    const offen = [...rand.values()]; while (offen.length) { const weg = [...offen.pop()]; for (let i; (i = offen.findIndex((q) => q.some((p) => k(p) === k(weg.at(-1))))) >= 0;) { const [q] = offen.splice(i, 1); weg.push(k(q[0]) === k(weg.at(-1)) ? q[1] : q[0]); } const flaeche = { ecken: weg, stil: f.endsWith('oben') ? 'sek' : undefined }; flaechen.push(flaeche, ...(f.endsWith('rechts') ? [flaeche] : [])); } } // rechts doppelt gefärbt: dunkler
  const b = Math.max(breit + 0.2, 7); return { x: [breit / 2 - b / 2, breit / 2 + b / 2], y: [-0.1, hoch + 0.1], flaechen, strecken: [...kanten.values()].map(([p, q]) => linie(p, q)) };
};
/** Bauplan von oben: Karopapier mit den Höhen, leere Plätze bleiben leer; unten steht `vorn` */
export const bauplan = (plan, vorn, w = 6) => { const ny = plan.length, nx = plan[0].length; return { x: [nx / 2 - w / 2, nx / 2 + w / 2], y: [-0.6, ny + 0.1],
  strecken: [...Array.from({ length: nx + 1 }, (_, i) => linie([i, 0], [i, ny])), ...Array.from({ length: ny + 1 }, (_, i) => linie([0, i], [nx, i]))],
  texte: [...plan.flatMap((z, j) => z.flatMap((h, i) => (h ? [{ p: [i + 0.5, ny - j - 0.5], n: String(h), lage: 'm' }] : []))), { p: [nx / 2, 0], n: vorn, lage: 'u' }] }; };
/** Strecke, ohne Angabe in der Farbe des Themas; Rechteck von (a|b) bis (c|d); Rand eines Vielecks; Werte von 0 bis oben */
export const strecke = (von, nach, stil) => ({ von, nach, ...(stil ? { stil } : {}) });
export const kasten = (a, b, c, d) => [[a, b], [c, b], [c, d], [a, d]];
export const rand = (e, stil) => e.map((q, i) => strecke(q, e[(i + 1) % e.length], stil));
export const stufen = (oben, schritt) => Array.from({ length: oben / schritt + 1 }, (_, i) => i * schritt);
/** Säulen (oder liegend: Balken): eine Linie je Schritt, Zahlen nur an jeder `jede`-ten Linie */
export const diagramm = (werte, namen, oben, schritt, { jede = 1, liegend = false, breit = 6, hoch = 4 } = {}) => {
  const n = werte.length, l = stufen(oben, schritt), k = liegend ? breit : hoch, q = liegend ? hoch : breit, V = (v) => (k * v) / oben, M = (i) => ((liegend ? n - 1 - i : i) + 0.5) * (q / n), b = (0.3 * q) / n;
  const p = (u, v) => (liegend ? [v, u] : [u, v]), saeule = (v, i) => [p(M(i) - b, 0), p(M(i) + b, 0), p(M(i) + b, V(v)), p(M(i) - b, V(v))];
  return { x: liegend ? [-2.6, breit + 0.4] : [-0.8, breit + 0.3], y: [-0.7, hoch + 0.4], flaechen: werte.map((v, i) => ({ ecken: saeule(v, i) })),
    strecken: [...l.slice(1).map((v) => strecke(p(0, V(v)), p(q, V(v)), 'gitter')), strecke(p(0, 0), p(q + 0.1, 0), 'achse'), strecke(p(0, 0), p(0, k + 0.2), 'achse'), ...werte.flatMap((v, i) => rand(saeule(v, i)))],
    texte: [...l.filter((_, i) => i % jede === 0).map((v) => ({ p: p(0, V(v)), n: String(v), lage: liegend ? 'u' : 'l' })), ...namen.map((name, i) => ({ p: p(M(i), 0), n: name, lage: liegend ? 'l' : 'u' }))] };
};
export const strichliste = (zeilen) => ({ x: [-4.2, 6.4], y: [-0.3, zeilen.length * 1.1],
  strecken: zeilen.flatMap(([, n], j) => { const y = (zeilen.length - 1 - j) * 1.1; return Array.from({ length: n }, (_, i) => { const x = Math.floor(i / 5) * 2 + (i % 5) * 0.35; return i % 5 === 4 ? strecke([x - 1.6, y + 0.1], [x - 0.15, y + 0.62]) : strecke([x, y], [x, y + 0.72]); }); }),
  texte: zeilen.map(([n], j) => ({ p: [-0.4, (zeilen.length - 1 - j) * 1.1 + 0.36], n, lage: 'l' })) });
/** Bilddiagramm aus Kreisen: Werte in Vierteln eines Kreises */
export const bilddiagramm = (zeilen, breit = 4.4) => { const teile = zeilen.flatMap(([, v], j) => Array.from({ length: Math.ceil(v / 4) }, (_, i) => ({ m: [i * 1.05 + 0.5, zeilen.length - 0.5 - j], w: 90 * Math.min(4, v - 4 * i) })));
  return { x: [-2.4, breit], y: [-0.05, zeilen.length + 0.05], sektoren: teile.map(({ m, w }) => ({ m, r: 0.42, von: 90 - w, bis: 90 })), boegen: teile.map(({ m, w }) => ({ m, r: 0.42, von: 90 - w, bis: 90 })),
    strecken: teile.filter(({ w }) => w < 360).flatMap(({ m, w }) => [90, 90 - w].map((g) => strecke(m, [m[0] + 0.42 * Math.cos((g * Math.PI) / 180), m[1] + 0.42 * Math.sin((g * Math.PI) / 180)]))),
    texte: zeilen.map(([n], j) => ({ p: [0, zeilen.length - 0.5 - j], n, lage: 'l' })) }; };

// ---------------------------------------------------------------- Bilder für die ersten Klassen: fertige Bausteine { figur, alt }, der Vorlesetext entsteht mit
/** viele(3, 'Punkt', 'Punkte') = '3 Punkte' */
const viele = (n, eins, mehr) => `${n} ${n === 1 ? eins : mehr}`;
const aufzaehlen = (l, und) => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} ${und} ${l.at(-1)}`);
const drei = (f) => t(f('de'), f('es'), f('en'));
const buchstabe = (x) => typeof x === 'string';
/** Schneidet den leeren Rand links und rechts ab, bis das Bild `breit` Einheiten breit ist (oder so breit wie sein Inhalt) */
const enger = (f, breit) => { const x = f.flaechen.flatMap((q) => q.ecken.map((p) => p[0])), m = (Math.min(...x) + Math.max(...x)) / 2, h = Math.max(breit, Math.max(...x) - Math.min(...x) + 1) / 2; return { ...f, x: [m - h, m + h] }; };
/** Zehnerstangen und einzelne Würfel: stangen(4, 6) */
export const stangen = (z, e) => ({ figur: enger(bloecke(0, z, e), 26), alt: t(
  [z && viele(z, 'Zehnerstange', 'Zehnerstangen'), e && viele(e, 'einzelner Würfel', 'einzelne Würfel')].filter(Boolean).join(' und ') + '.',
  [z && viele(z, 'barra de diez', 'barras de diez'), e && viele(e, 'cubito suelto', 'cubitos sueltos')].filter(Boolean).join(' y ') + '.',
  [z && viele(z, 'ten rod', 'ten rods'), e && viele(e, 'single cube', 'single cubes')].filter(Boolean).join(' and ') + '.') });
/** Punktefeld mit Vorlesetext: feld(3, 5), feld(7, 8, 5) mit leeren Punkten ab der sechsten Spalte */
export const feld = (reihen, spalten, trenn = spalten) => { const leer = spalten - trenn; return { figur: punktefeld(reihen, spalten, { trenn }), alt: t(
  `Punktefeld: ${viele(reihen, 'Reihe', 'Reihen')}. In jeder Reihe: ${leer ? `${trenn} volle und ${leer} leere Punkte` : viele(spalten, 'Punkt', 'Punkte')}.`,
  `Puntos ordenados: ${viele(reihen, 'fila', 'filas')}. En cada fila: ${leer ? `${trenn} puntos llenos y ${leer} vacíos` : viele(spalten, 'punto', 'puntos')}.`,
  `Dots: ${viele(reihen, 'row', 'rows')}. In each row: ${leer ? `${trenn} filled and ${leer} empty dots` : viele(spalten, 'dot', 'dots')}.`) }; };
/** Gleiche Gruppen im Rahmen, ohne Rest: rahmen(4, 3) sind 4 Rahmen mit je 3 Punkten */
export const rahmen = (anzahl, je) => ({ figur: gruppen(anzahl * je, je), alt: t(
  `${viele(anzahl, 'Rahmen', 'Rahmen')}. In jedem: ${viele(je, 'Punkt', 'Punkte')}.`, `${viele(anzahl, 'marco', 'marcos')}. En cada uno: ${viele(je, 'punto', 'puntos')}.`, `${viele(anzahl, 'frame', 'frames')}. In each one: ${viele(je, 'dot', 'dots')}.`) });
/** Rechenstrich mit Vorlesetext, Angaben wie bei `rechenstrich` */
export const strich = (start, spruenge, opt = {}) => { let wert = start; const { zahlen = {}, boegen = {} } = opt;
  const teile = spruenge.map((d, i) => { wert += d; return [d, String(boegen[i] ?? Math.abs(d)).replace(/^[+−-]/, ''), zahlen[i + 1] ?? wert]; }), w = { de: ['Rechenstrich: Start bei', 'plus', 'minus', 'bis'], es: ['Recta vacía: empieza en', 'más', 'menos', 'hasta'], en: ['Empty number line: start at', 'plus', 'minus', 'to'] };
  return { figur: { ...rechenstrich(start, spruenge, opt), gross: true }, alt: drei((l) => `${w[l][0]} ${zahlen[0] ?? start}${teile.map(([d, n, z]) => `, ${w[l][d > 0 ? 1 : 2]} ${n} ${w[l][3]} ${z}`).join('')}.`) }; };
/** Ausschnitt der Hundertertafel in ganzen Zeilen: tafel(41, 70, { an: [54], sek: [55], namen: { 62: 'A' } }).
 *  an und sek färben Felder, namen ersetzt eine Zahl durch einen Buchstaben, leer lässt Zahlen weg */
export const tafel = (von, bis, { an = [], sek = [], namen = {}, leer = [] } = {}) => {
  const zeilen = (bis - von + 1) / 10, liste = Array.from({ length: bis - von + 1 }, (_, i) => von + i), ort = (n) => [(n - von) % 10, -Math.floor((n - von) / 10)], kachel = (n, stil) => { const [x, y] = ort(n); return { ecken: kasten(x, y - 1, x + 1, y), stil }; };
  const bunt = (l, w) => (l.length ? ` ${w} ${l.join(', ')}.` : ''), stellen = Object.entries(namen).map(([n, a]) => [Number(n), a]);
  return { figur: { gross: true, x: [-0.1, 10.1], y: [-zeilen - 0.1, 0.1], flaechen: [...an.map((n) => kachel(n)), ...[...sek, ...stellen.map(([n]) => n)].map((n) => kachel(n, 'sek'))],
    strecken: [...Array.from({ length: 11 }, (_, i) => linie([i, 0], [i, -zeilen])), ...Array.from({ length: zeilen + 1 }, (_, i) => linie([0, -i], [10, -i]))],
    texte: liste.filter((n) => !leer.includes(n)).map((n) => { const [x, y] = ort(n); return { p: [x + 0.5, y - 0.5], n: namen[n] ?? String(n), lage: 'm' }; }) },
  alt: t(`Hundertertafel, Zahlen von ${von} bis ${bis}.${bunt([...an, ...sek], 'Gefärbt:')}${stellen.map(([n, a]) => ` ${a} steht rechts neben ${n - 1}.`).join('')}`,
    `Tabla del cien, números de ${von} a ${bis}.${bunt([...an, ...sek], 'Con color:')}${stellen.map(([n, a]) => ` ${a} está a la derecha de ${n - 1}.`).join('')}`,
    `Hundred square, numbers from ${von} to ${bis}.${bunt([...an, ...sek], 'Coloured:')}${stellen.map(([n, a]) => ` ${a} is to the right of ${n - 1}.`).join('')}`) };
};
/** Zwanzigerfeld: zwei Reihen mit je 10 Plätzen, leere Plätze gestrichelt. Erst a Punkte, dann b in der zweiten Farbe; die letzten `weg` sind durchgestrichen */
export const zwanzigerfeld = (a, b = 0, weg = 0) => {
  const m = (i) => [(i % 10) + 0.5 + (i % 10 > 4 ? 0.4 : 0), i < 10 ? -0.5 : -1.65], n = a + b, plaetze = Array.from({ length: 20 }, (_, i) => i);
  return { figur: { x: [-0.1, 10.5], y: [-2.2, 0.1], sektoren: plaetze.slice(0, n).map((i) => ({ m: m(i), r: 0.4, von: 0, bis: 360, stil: i < a ? undefined : 'sek' })), boegen: plaetze.map((i) => bogen(m(i), 0.4, 0.4, 0, 360, i < n ? 'achse' : 'hilf')),
    strecken: plaetze.slice(n - weg, n).map((i) => { const [x, y] = m(i); return strecke([x - 0.42, y - 0.42], [x + 0.42, y + 0.42], 'sek'); }) },
  alt: t(`Zwanzigerfeld: 2 Reihen mit je 10 Plätzen. ${viele(a, 'Punkt', 'Punkte')}${b ? ` und ${b} in einer anderen Farbe` : ''}.${weg ? ` ${weg} davon sind durchgestrichen.` : ''}`,
    `Tablero de veinte: 2 filas de 10 lugares. ${viele(a, 'punto', 'puntos')}${b ? ` y ${b} de otro color` : ''}.${weg ? ` ${weg} están tachados.` : ''}`,
    `Twenty frame: 2 rows of 10 places. ${viele(a, 'dot', 'dots')}${b ? ` and ${b} in another colour` : ''}.${weg ? ` ${weg} of them are crossed out.` : ''}`) };
};
/** Zahlen in Kästchen nebeneinander, ein Buchstabe ist eine Lücke: reihe([15, 20, 'A', 30]) */
export const reihe = (werte) => { const n = werte.length, b = Math.max(5.4, n), l = (b - n) / 2; return {
  figur: { gross: true, x: [-l, n + l], y: [-0.62, 0.05], flaechen: werte.flatMap((w, i) => (buchstabe(w) ? [{ ecken: kasten(i + 0.05, -0.57, i + 0.95, 0) }] : [])), strecken: werte.flatMap((_, i) => rand(kasten(i + 0.05, -0.57, i + 0.95, 0), 'achse')), texte: werte.map((w, i) => ({ p: [i + 0.5, -0.285], n: String(w), lage: 'm' })) },
  alt: t(`Kästchen: ${werte.join(', ')}.`, `Casillas: ${werte.join(', ')}.`, `Boxes: ${werte.join(', ')}.`) }; };
/** Zahlenhaus: In jedem Stockwerk ergeben zwei Zahlen zusammen das Dach. zahlenhaus(24, [[20, 4], [13, 'A']]) */
export const zahlenhaus = (dach, stock) => { const n = stock.length, h = 0.9; return {
  figur: { gross: true, x: [-2.4, 6.4], y: [-n * h - 0.1, 1.5], flaechen: [{ ecken: [[-0.4, 0], [4.4, 0], [2, 1.4]] }, ...stock.flatMap((z, i) => z.flatMap((w, j) => (buchstabe(w) ? [{ ecken: kasten(2 * j, -(i + 1) * h, 2 * j + 2, -i * h), stil: 'sek' }] : [])))],
    strecken: [...umriss([[-0.4, 0], [4.4, 0], [2, 1.4]]), ...[0, 2, 4].map((x) => linie([x, 0], [x, -n * h])), ...stock.map((_, i) => linie([0, -(i + 1) * h], [4, -(i + 1) * h]))],
    texte: [{ p: [2, 0.5], n: String(dach), lage: 'm' }, ...stock.flatMap((z, i) => z.map((w, j) => ({ p: [2 * j + 1, -(i + 0.5) * h], n: String(w), lage: 'm' })))] },
  alt: drei((l) => { const [haus, etage, und] = { de: ['Zahlenhaus. Im Dach steht', 'Stockwerke', 'und'], es: ['Casa de números. En el techo dice', 'Pisos', 'y'], en: ['Number house. The roof says', 'Floors', 'and'] }[l]; return `${haus} ${dach}. ${etage}: ${stock.map((z) => z.join(` ${und} `)).join('; ')}.`; }) }; };
/** Türme aus Klötzen nebeneinander: tuerme([3, 4, 5]) */
export const tuerme = (hoehen) => { const n = hoehen.length, b = Math.max(11, 1.6 * n), l = (b - (1.6 * n - 0.6)) / 2, klotz = (i, j) => kasten(1.6 * i, j, 1.6 * i + 1, j + 1); return {
  figur: { x: [-l, b - l], y: [-0.2, Math.max(...hoehen) + 0.2], flaechen: hoehen.flatMap((h, i) => Array.from({ length: h }, (_, j) => ({ ecken: klotz(i, j), stil: i % 2 ? 'sek' : undefined }))), strecken: [...hoehen.flatMap((h, i) => Array.from({ length: h }, (_, j) => umriss(klotz(i, j))).flat()), linie([-0.5, 0], [1.6 * n - 0.1, 0])] },
  alt: t(`Türme aus Klötzen. So hoch sind sie: ${aufzaehlen(hoehen, 'und')}.`, `Torres de bloques. Sus alturas: ${aufzaehlen(hoehen, 'y')}.`, `Towers of blocks. Their heights: ${aufzaehlen(hoehen, 'and')}.`) }; };
/** Scheine und Münzen mit Vorlesetext, Werte in Cent: muenzen([500, 100, 100, 20]) */
export const muenzen = (liste) => { const arten = [...new Set(liste)].map((w) => [w, liste.filter((x) => x === w).length]);
  const w = { de: ['Schein zu', 'Scheine zu', 'Münze zu', 'Münzen zu', 'und'], es: ['billete de', 'billetes de', 'moneda de', 'monedas de', 'y'], en: ['note of', 'notes of', 'coin of', 'coins of', 'and'] };
  return { figur: geld(liste), alt: drei((l) => { const s = `${aufzaehlen(arten.map(([x, n]) => `${viele(n, w[l][x >= 500 ? 0 : 2], w[l][x >= 500 ? 1 : 3])} ${x < 100 ? `${x} ct` : l === 'en' ? `€${x / 100}` : `${x / 100} €`}`), w[l][4])}.`; return s; }) }; };
/** Uhren mit Vorlesetext, je [Stunde, Minuten, Name]: uhrbild([4, 0, 'A'], [7, 30, 'B']). Der Vorlesetext nennt nur, wo die Zeiger stehen. */
export const uhrbild = (...l) => { const f = uhren(...l.map(([h, min, name = ''], i) => uhr(2.6 * i, h, min, name)));
  const w = { de: ['Uhr', 'Der kurze Zeiger steht', 'der lange auf der'], es: ['Reloj', 'La aguja corta está', 'la larga en el'], en: ['Clock', 'The short hand is', 'the long one on the'] };
  const kurz = { de: (h, m, n) => (m === 0 ? `auf der ${h}` : m <= 15 ? `kurz nach der ${h}` : m >= 45 ? `kurz vor der ${n}` : `${m === 30 ? 'in der Mitte ' : ''}zwischen ${h} und ${n}`), es: (h, m, n) => (m === 0 ? `en el ${h}` : m <= 15 ? `un poco después del ${h}` : m >= 45 ? `un poco antes del ${n}` : `${m === 30 ? 'en el medio, ' : ''}entre el ${h} y el ${n}`), en: (h, m, n) => (m === 0 ? `on the ${h}` : m <= 15 ? `just after the ${h}` : m >= 45 ? `just before the ${n}` : `${m === 30 ? 'halfway ' : ''}between ${h} and ${n}`) };
  return { figur: l.length > 1 ? f : { ...f, gross: true, x: [-2.1, 2.1], y: [l[0][2] ? -1.4 : -1.08, 1.08] }, alt: drei((s) => l.map(([h, min, name]) => `${w[s][0]}${name ? ` ${name[s] ?? name}` : ''}: ${w[s][1]} ${kurz[s](((h + 11) % 12) + 1, min, (h % 12) + 1)}, ${w[s][2]} ${min / 5 || 12}.`).join(' ')) }; };
/** Lineal nur mit ganzen Zentimetern und Vorlesetext: messen(10, [{ von: 0, bis: 4, n: t('Raupe', …) }]) */
export const messen = (lang, dinge) => ({ figur: lineal(lang, dinge, false), alt: drei((l) => { const w = { de: ['Lineal von 0 bis', 'von', 'bis'], es: ['Regla de 0 a', 'de', 'a'], en: ['Ruler from 0 to', 'from', 'to'] }[l]; return `${w[0]} ${lang}. ${dinge.map((d) => `${d.n[l] ?? d.n}: ${w[1]} ${d.von} ${w[2]} ${d.bis}.`).join(' ')}`; }) });
