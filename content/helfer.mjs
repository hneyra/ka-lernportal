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
/** Auswahl; `richtig` ist der Index der richtigen Option (ab 0) */
export const wahl = (frage, optionen, richtig, pruef, mehr = {}) => ({ typ: 'wahl', frage, optionen, richtig, pruef, ...mehr });
