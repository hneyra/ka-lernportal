/** Prüft eine ebene Figur (Format in src/lib/figur.mjs): Stimmt die Zeichnung mit ihrer Beschriftung überein? Liefert eine Liste von Fehlern.
 *  Die Koordinaten stehen in der Einheit der Beschriftung. So fällt auch eine falsche Länge auf, wenn sie als einzige beschriftet ist. */
const lang = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const dreh = (a, b) => Math.abs(((((a - b) % 360) + 540) % 360) - 180); // Unterschied zweier Richtungen, 0 bis 180
const MASS = /\d\s*(?:[ckm]?m(?!\p{L})|°)/u;

export function pruefeFigur({ strecken = [], winkel = [], sektoren = [], boegen = [], punkte = [], texte = [], skizze }) {
  const fehler = [];
  const mass = (von, nach, soll) => { const ist = lang(von, nach); if (!skizze && Math.abs(ist - soll) > 0.005 * soll) fehler.push(`Länge ${soll} ist mit ${ist.toFixed(3)} gezeichnet`); };
  for (const s of strecken) if (s.mass !== undefined) mass(s.von, s.nach, s.mass);
  for (const q of [...punkte, ...texte]) if (q.mass !== undefined) { if (q.von) mass(q.von, q.p, q.mass); else fehler.push(`Text mit mass ${q.mass} braucht von`); }
  for (const q of [...strecken, ...winkel, ...boegen, ...punkte, ...texte]) for (const n of typeof q.n === 'object' ? Object.values(q.n) : [q.n]) if (MASS.test(n ?? '')) fehler.push(`„${n}“ als mass angeben, sonst wird die Länge nicht geprüft`);
  /** Richtungen aller Strecken, die durch den Punkt m gehen oder dort enden */
  const arme = (m) => strecken.flatMap((s) => {
    const l = lang(s.von, s.nach);
    if (lang(s.von, m) + lang(m, s.nach) - l > 1e-6 * l) return [];
    return [s.von, s.nach].filter((p) => lang(m, p) > 1e-6 * l).map((p) => (Math.atan2(p[1] - m[1], p[0] - m[0]) * 180) / Math.PI);
  });
  for (const w of winkel) {
    const soll = w.recht ? 90 : w.mass;
    if (soll !== undefined && Math.abs(w.bis - w.von - soll) > 0.6) fehler.push(`Winkel ${soll}° ist mit ${w.bis - w.von}° gezeichnet`);
    const da = arme(w.m);
    for (const r of [w.von, w.bis]) if (!da.some((a) => dreh(a, r) < 0.6)) fehler.push(`Winkel ${w.n ?? `${soll}°`}: In Richtung ${r.toFixed(1)}° geht vom Scheitel keine Strecke aus`);
  }
  for (const s of sektoren) { // Ausschnitt und beschrifteter Winkel am selben Mittelpunkt gehören zusammen
    const dort = winkel.filter((w) => lang(w.m, s.m) < 1e-9);
    if (dort.length && !dort.some((w) => Math.abs(w.von - s.von) < 0.6 && Math.abs(w.bis - s.bis) < 0.6)) fehler.push(`Ausschnitt von ${s.von}° bis ${s.bis}° passt zu keinem Winkel am Mittelpunkt`);
  }
  return fehler;
}
