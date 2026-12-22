/** Helfer für Inhaltsdateien. t = drei Sprachen, r = Text ohne Sonderbedeutung von \ (für LaTeX). */
export const t = (de, es, en) => ({ de, es, en });
export const r = String.raw;
/** Lösungsschritt: s(Überschrift, Baustein, Baustein, …) */
export const s = (titel, ...text) => ({ titel, text });
/** Eingabefeld für eine Zahl */
export const zahl = (frage, wert, pruef, mehr = {}) => ({ typ: 'zahl', frage, wert, pruef, ...mehr });
/** Mehrere Zahlen, Reihenfolge egal (z. B. alle Lösungen einer Gleichung) */
export const menge = (frage, wert, pruef, mehr = {}) => ({ typ: 'menge', frage, wert, pruef, ...mehr });
/** Auswahl; `richtig` ist der Index der richtigen Option (ab 0) */
export const wahl = (frage, optionen, richtig, pruef, mehr = {}) => ({ typ: 'wahl', frage, optionen, richtig, pruef, ...mehr });
