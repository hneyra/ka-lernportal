/** Macht aus einem Baustein HTML. Baustein = Text | {de,es,en} | [Bausteine] | {plot|stapel|baum|rad|verteilung|binomial|raum|figur|karo|kette|mauer|stellen|tafel|tabelle}.
 *  Im Text: $…$ und $$…$$ Formeln (KaTeX), **fett**, Leerzeile = neuer Absatz.
 *  Zahlen immer mit Punkt schreiben (2.85); hier wird daraus je Sprache 2,85 oder 2.85. */
import katex from 'katex';
import { plot } from './plot.mjs';
import { baum } from './baum.mjs';
import { binomial, rad, verteilung } from './zufall.mjs';
import { raum } from './raum.mjs';
import { figur } from './figur.mjs';
import { karo, kette, mauer, stellentafel } from './karo.mjs';

const makros = {
  de: { '\\mal': '\\cdot', '\\mul': '\\cdot', '\\geteilt': ':', '\\pz': '#1\\,\\%', '\\pt': '#1({#2}\\,|\\,{#3})', '\\pd': '#1({#2}\\,|\\,{#3}\\,|\\,{#4})', '\\iv': '[#1;\\,#2]', '\\ivab': '[#1;\\,\\infty[', '\\ivbis': ']{-\\infty};\\,#1]', '\\ueber': '\\overline{#1}', '\\bed': 'P_{#2}(#1)' },
  es: { '\\lg': '\\log', '\\mal': '\\cdot', '\\mul': '\\cdot', '\\geteilt': ':', '\\pz': '#1\\,\\%', '\\pt': '#1(#2;\\,#3)', '\\pd': '#1(#2;\\,#3;\\,#4)', '\\iv': '[#1;\\,#2]', '\\ivab': '[#1;\\,\\infty)', '\\ivbis': '(-\\infty;\\,#1]', '\\ueber': '\\overline{#1}', '\\bed': 'P(#1\\mid #2)' },
  en: { '\\lg': '\\log', '\\mal': '\\times', '\\mul': '\\,', '\\geteilt': '\\div', '\\pz': '#1\\%', '\\pt': '#1(#2,\\,#3)', '\\pd': '#1(#2,\\,#3,\\,#4)', '\\iv': '[#1,\\,#2]', '\\ivab': '[#1,\\,\\infty)', '\\ivbis': '(-\\infty,\\,#1]', '\\ueber': "#1'", '\\bed': 'P(#1\\mid #2)' },
};
const gemeinsam = { '\\ve': '\\begin{pmatrix}#1\\\\#2\\\\#3\\end{pmatrix}', '\\vc': '\\vec{#1}', '\\RA': '\\;\\Rightarrow\\;', '\\rest': '\\;\\mathrm{R}\\;' };

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const waehle = (b, sprache) => (b && typeof b === 'object' && 'de' in b ? b[sprache] : b);
const dezimal = (s, sprache, komma) => (sprache === 'en' ? s : s.replace(/(\d)\.(?=\d)/g, `$1${komma}`));

const speicher = new Map();
export function formel(tex, sprache, displayMode = false) {
  const key = sprache + displayMode + tex;
  if (!speicher.has(key)) {
    speicher.set(key, katex.renderToString(dezimal(tex, sprache, '{,}'), {
      displayMode, throwOnError: true, strict: (code) => (code === 'unicodeTextInMathMode' ? 'ignore' : 'error'),
      macros: { ...makros[sprache], ...gemeinsam },
    }));
  }
  return speicher.get(key);
}

/** Einheiten, die bei ihrer Zahl bleiben, auch am Zeilenende */
const EINHEIT = String.raw`(?:km/h|m/s|[cdkm]?m[²³]?|k?g|mg|m?l|L|h|min|s|°C?|€|ct|%|dB|GB|t|ha|lux|Grad|grados|degrees)(?![\p{L}\d²³/])`;
const FORMEL = new RegExp(String.raw`\$\$([\s\S]+?)\$\$|([(„«“€]?)(?:\$([\d.]+)\$–(?=\$[\d.]+\$))?(\*\*(?=\$[^$]+\$\*\*))?\$([^$]+)\$(?:(?<=\*\*\$[^$]+\$)\*\*)?((?:-\p{L}+| ${EINHEIT})?[.,;:!?…)“”»]*)`, 'gu');
const VOR_EINHEIT = new RegExp(String.raw`(\d) (?=${EINHEIT})`, 'gu');

/** Formel, an der vorn oder hinten etwas hängen bleibt. Eine lange Formel darf zwischen ihren Blöcken umbrechen; nur der Block neben `vor` oder `nach` hält fest.
 *  Dafür stehen die Blöcke in getrennten Hüllen: Mit einem umbrechenden Element innerhalb von .nb trennt der Browser doch. Das MathML bleibt ganz, im ersten Teil. */
function fest(vor, html, nach, fett = (h) => h) {
  if (!vor && !nach) return fett(html);
  const [kopf, ...bloecke] = html.split('<span class="katex-base">'), innen = '<span class="katex-html" aria-hidden="true">';
  if (bloecke.length < 2) return `<span class="nb">${vor}${fett(html)}${nach}</span>`;
  bloecke.push(bloecke.pop().slice(0, -'</span></span>'.length));
  let anfang = kopf;
  const teil = (b) => { const h = `${anfang}<span class="katex-base">${b.join('<span class="katex-base">')}</span></span>`; anfang = `<span class="katex">${innen}`; return fett(h); };
  const a = vor ? `<span class="nb">${vor}${teil([bloecke.shift()])}</span>` : '', z = nach ? bloecke.pop() : null;
  return a + (bloecke.length ? teil(bloecke) : '') + (z === null ? '' : `<span class="nb">${teil([z])}${nach}</span>`);
}

/** Text mit Formeln, ohne Absätze (für Überschriften, Knöpfe, Beschriftungen). */
export function zeile(b, sprache) {
  const s = waehle(b, sprache);
  if (s == null) return '';
  let html = '';
  let pos = 0;
  const text = (x) => dezimal(esc(x), sprache, ',').replace(VOR_EINHEIT, '$1&nbsp;');
  for (const m of s.matchAll(FORMEL)) {
    html += text(s.slice(pos, m.index));
    // Satzzeichen, „€“ davor, Einheiten dahinter und „-Achse“ bleiben an der Formel hängen, auch an einer fetten; „$20$–$40$“ bleibt ganz
    const [, block, vor, von, fett, tex, nach] = m;
    html += block ? `<span class="formel" tabindex="0">${formel(block, sprache, true)}</span>`
      : fest(esc(vor) + (von ? `${formel(von, sprache)}–` : ''), formel(tex, sprache), esc(nach), fett && ((h) => `<strong>${h}</strong>`));
    pos = m.index + m[0].length;
  }
  return (html + text(s.slice(pos))).replace(/\*\*(.+?)\*\*/gs, '<strong>$1</strong>'); // erst am Ende: Auch Formeln dürfen fett sein
}

/** Nur Text, ohne Auszeichnung: für Suche, Titel und alt-Texte. */
export function klartext(b, sprache) {
  if (Array.isArray(b)) return b.map((x) => klartext(x, sprache)).join(' ');
  const s = waehle(b, sprache);
  if (typeof s !== 'string') return '';
  return dezimal(s, sprache, ',')
    .replace(/\\binom\{(.*?)\}\{(.*?)\}/g, { de: '($1 über $2)', es: '($1 sobre $2)', en: '($1 choose $2)' }[sprache]).replace(/\\int_\{?(-?[\w.]+)\}?\^\{?([\w.]+)\}?/g, '∫ $1…$2 ').replace(/\\ln(?![a-z])/g, 'ln ').replace(/\\lg(?![a-z])/g, sprache === 'de' ? 'lg ' : 'log ').replace(/\\log_(?:\{(\w+)\}|(\w))\s*/g, (_, a, b) => `log${(a ?? b).replace(/\d/g, (z) => '₀₁₂₃₄₅₆₇₈₉'[z])} `).replace(/\\[,;]/g, ' ')
    .replace(/\\(mul|mal|cdot)(?![a-z])/g, '·').replace(/\\geteilt/g, ':').replace(/\\rest(?![a-z])/g, ' R ').replace(/\\square/g, '□').replace(/(\d)(?=\\t?frac)/g, '$1 ').replace(/\\t?frac\{(\d+)\}\{(\d+)\}/g, '$1/$2').replace(/\\t?frac\{?([^{}])\}?\{?([^{}])\}?/g, '$1/$2').replace(/\\(sin|cos|tan)(?![a-z])/g, '$1 ').replace(/\\sqrt\[(\w+)\]/g, (_, n) => ({ 3: '∛', 4: '∜' })[n] ?? `${n}√`).replace(/\\sqrt/g, '√').replace(/\\pz\{(.+?)\}/g, '$1 %')
    .replace(/\\(pd\{(.*?)\}|ve)\{(.*?)\}\{(.*?)\}\{(.*?)\}/g, (_, art, n, ...x) => `${n ?? ''}(${x.slice(0, 3).join({ de: ' | ', es: '; ', en: ', ' }[sprache])})`)
    .replace(/\\pt\{(.*?)\}\{(.*?)\}\{(.*?)\}/g, { de: '$1($2 | $3)', es: '$1($2; $3)', en: '$1($2, $3)' }[sprache]).replace(/\\iv\{(.*?)\}\{(.*?)\}/g, '[$1; $2]').replace(/\\infty/g, '∞').replace(/\\Phi/g, 'Φ').replace(/\\pi(?![a-z])/g, 'π').replace(/\\alpha/g, 'α').replace(/\\beta/g, 'β').replace(/\\mu(?!l)/g, 'μ').replace(/\\sigma/g, 'σ').replace(/\\to/g, '→').replace(/\\l?eq?(?![a-z])/g, '≤').replace(/\\ge/g, '≥')
    .replace(/\^2/g, '²').replace(/\^3/g, '³').replace(/\\[a-zA-Z]+/g, ' ').replace(/[${}*]/g, '').replace(/\s+/g, ' ').trim();
}

export function baustein(b, sprache) {
  if (b == null) return '';
  if (Array.isArray(b)) return b.map((x) => baustein(x, sprache)).join('');
  if (b.plot) return `<figure class="bild karo">${plot(b.plot, sprache, waehle(b.alt, sprache))}</figure>`;
  if (b.stapel) return `<figure class="bild karo stapel" role="img" aria-label="${esc(waehle(b.alt, sprache))}">${b.stapel.map((p) => plot(p, sprache).replace('role="img" aria-label=""', 'aria-hidden="true"')).join('')}</figure>`; // Graphen untereinander, gleiche x-Achse
  if (b.baum) return `<figure class="bild mittel">${baum(b.baum, sprache, waehle(b.alt, sprache))}</figure>`;
  if (b.rad) return `<figure class="bild schmal">${rad(b.rad, sprache, waehle(b.alt, sprache))}</figure>`;
  if (b.verteilung) return `<figure class="bild">${verteilung(b.verteilung, sprache, waehle(b.alt, sprache))}</figure>`;
  if (b.binomial) return `<figure class="bild mittel">${binomial(b.binomial, sprache, waehle(b.alt, sprache))}</figure>`;
  if (b.raum) return `<figure class="bild mittel">${raum(b.raum, sprache, waehle(b.alt, sprache))}</figure>`;
  if (b.figur) return `<figure class="bild mittel">${figur(b.figur, sprache, waehle(b.alt, sprache))}</figure>`;
  const rechnung = b.karo ? karo(b.karo, sprache) : b.kette ? kette(b, sprache) : b.mauer ? mauer(b, sprache) : b.stellen && stellentafel(b, sprache); // Vorlesetext entsteht in der Figur
  if (rechnung) return `<figure class="bild mittel">${rechnung}</figure>`;
  if (b.tafel || b.tabelle) {
    const [kopf, ...zeilen] = b.tafel ?? b.tabelle;
    const z = (x) => (x === '?' ? '<span class="luecke">?</span>' : zeile(x, sprache));
    // tafel: erste Zeile und erste Spalte sind Köpfe; tabelle: jede Zeile beginnt mit ihrem Kopf
    const reihe = (r, tag) => `<tr>${r.map((x, i) => (i === 0 || tag === 'th' ? (waehle(x, sprache) ? `<th scope="${tag === 'th' && i ? 'col' : 'row'}">${z(x)}</th>` : '<td></td>') : `<td>${z(x)}</td>`)).join('')}</tr>`;
    return `<div class="tabelle" tabindex="0"><table class="${b.tafel ? 'tafel' : ''}"><tbody>${reihe(kopf, b.tafel ? 'th' : 'td')}${zeilen.map((r) => reihe(r, 'td')).join('')}</tbody></table></div>`;
  }
  const s = waehle(b, sprache);
  return s.split(/\n\s*\n/).map((p) => (/^\s*\$\$[\s\S]+\$\$\s*$/.test(p) ? zeile(p, sprache) : `<p>${zeile(p, sprache)}</p>`)).join('');
}
