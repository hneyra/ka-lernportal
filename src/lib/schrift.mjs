/** Beschriftung in Figuren und Graphen: Buchstaben kursiv, alles andere aufrecht (Zahlen, Einheiten, Rechen- und Satzzeichen, sin, cos, tan).
 *  Die kursive Formelschrift hat nur Buchstaben. Ein „+“ darin nähme der Browser schräg aus einer Ersatzschrift.
 *  Der Ableitungsstrich bleibt, wie er ist: In der aufrechten Schrift säße „′“ auf der Grundlinie. */
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const HOCH = '⁰¹²³⁴⁵⁶⁷⁸⁹', TIEF = '₀₁₂₃₄₅₆₇₈₉', KLEIN = /^[⁻⁰¹²³⁴-⁹]/;
const TEILE = /^(?:sin|cos|tan)(?!\p{L})|[⁻⁰¹²³⁴-⁹]+|[₀-₉]+|(?:&(?:lt|amp|quot);|[−+=·×÷:|()[\]>/%?!;√€]|[\d,.]+(?: ?(?:[cdkm]?m|ml|k?g|°C?|€|ct|%)(?!\p{L}))?)+/gu;

export function schrift(s) {
  let zurueck = 0; // Hochzahl und Index verschieben die Grundlinie; der nächste Teil holt sie zurück
  const stueck = (inhalt, klasse = '', dy = 0) => {
    const d = dy + zurueck; zurueck = -dy;
    return `<tspan${klasse && ` class="${klasse}"`}${d ? ` dy="${d}"` : ''}>${inhalt}</tspan>`;
  };
  const t = esc(s), aus = []; let ende = 0;
  const buchstaben = (x) => { if (x) aus.push(zurueck ? stueck(x, 'kursiv') : x); };
  for (const m of t.matchAll(TEILE)) {
    buchstaben(t.slice(ende, m.index)); ende = m.index + m[0].length;
    aus.push(KLEIN.test(m[0]) ? stueck([...m[0]].map((z) => (z === '⁻' ? '−' : HOCH.indexOf(z))).join(''), 'hoch', -5)
      : TIEF.includes(m[0][0]) ? stueck([...m[0]].map((z) => TIEF.indexOf(z)).join(''), 'hoch', 4)
        : stueck(m[0].replaceAll('·', '⋅'))); // der Malpunkt der Formelschrift ist U+22C5
  }
  buchstaben(t.slice(ende));
  return aus.join('');
}
