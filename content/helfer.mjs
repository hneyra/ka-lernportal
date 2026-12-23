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
