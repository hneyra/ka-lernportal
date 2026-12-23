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
