/** Formeln in Worten, für Vorleseprogramme: Browser lassen Formeln in Beschriftungen von Eingabefeldern sonst weg. */
import { klartext, waehle } from './rich.mjs';
const W = {
  de: { log: 'Logarithmus zur Basis', lg: 'Zehnerlogarithmus', betrag: 'Betrag von', oder: 'oder', invers: 'Umkehrfunktion von', kg: 'kleiner oder gleich', gg: 'größer oder gleich', ungleich: 'ungleich', von: 'von', strich: 'Strich', minus: 'minus', plus: 'plus', gleich: 'gleich', kleiner: 'kleiner als', groesser: 'größer als', mal: 'mal', durch: 'geteilt durch', hoch: 'hoch', gegen: 'gegen', unendlich: 'unendlich', nicht: 'nicht', und: 'und', bis: 'bis', bed: 'unter der Bedingung', reell: 'alle reellen Zahlen', prozent: 'Prozent', wurzel: 'Wurzel aus', vektor: 'Vektor', ueber: 'über', fak: 'Fakultät', integral: 'Integral von', etwa: 'ungefähr gleich', periode: 'Periode', komma: 'Komma', usw: 'und so weiter', rest: 'Rest', luecke: 'Kästchen' },
  es: { log: 'logaritmo en base', lg: 'logaritmo decimal', betrag: 'módulo de', oder: 'o', invers: 'inversa de', kg: 'menor o igual que', gg: 'mayor o igual que', ungleich: 'distinto de', von: 'de', strich: 'prima', minus: 'menos', plus: 'más', gleich: 'igual a', kleiner: 'menor que', groesser: 'mayor que', mal: 'por', durch: 'entre', hoch: 'elevado a', gegen: 'tiende a', unendlich: 'infinito', nicht: 'no', und: 'y', bis: 'hasta', bed: 'dado', reell: 'todos los números reales', prozent: 'por ciento', wurzel: 'raíz de', vektor: 'vector', ueber: 'sobre', fak: 'factorial', integral: 'integral desde', etwa: 'aproximadamente igual a', periode: 'período', komma: 'coma', usw: 'y así sucesivamente', rest: 'resto', luecke: 'casilla' },
  en: { log: 'logarithm to base', lg: 'logarithm', betrag: 'magnitude of', oder: 'or', invers: 'inverse of', kg: 'less than or equal to', gg: 'greater than or equal to', ungleich: 'not equal to', von: 'of', strich: 'prime', minus: 'minus', plus: 'plus', gleich: 'equals', kleiner: 'less than', groesser: 'greater than', mal: 'times', durch: 'divided by', hoch: 'to the power of', gegen: 'tends to', unendlich: 'infinity', nicht: 'not', und: 'and', bis: 'to', bed: 'given', reell: 'all real numbers', prozent: 'percent', wurzel: 'root of', vektor: 'vector', ueber: 'choose', fak: 'factorial', integral: 'integral from', etwa: 'approximately equals', periode: 'recurring', komma: 'point', usw: 'and so on', rest: 'remainder', luecke: 'box' },
};
const ab = { de: 'Intervall von', es: 'intervalo desde', en: 'interval from' };
/** „dritte Wurzel aus“; bei Buchstaben und ab der fünften Wurzel mit der Zahl */
const nte = {
  de: (n) => `${{ 3: 'dritte', 4: 'vierte', 5: 'fünfte', 6: 'sechste' }[n] ?? `${n}-te`} Wurzel aus`,
  es: (n) => `raíz ${{ 3: 'cúbica', 4: 'cuarta', 5: 'quinta', 6: 'sexta' }[n] ?? `de índice ${n}`} de`,
  en: (n) => `${{ 3: 'cube', 4: 'fourth', 5: 'fifth', 6: 'sixth' }[n] ?? `${n}th`} root of`,
};
function worte(tex, l) {
  const w = W[l], g = '\\{([^{}]*)\\}';
  return tex.replace(/\\log_(?:\{([^{}]*)\}|(\w))/g, (_, a, b) => ` ${w.log} ${a ?? b} ${w.von} `).replace(/\\lg(?![a-z])/g, ` ${w.lg} ${w.von} `).replace(/\|([^|]+)\|/g, ` ${w.betrag} $1 `).replace(/\\mathbb ?R/g, ` ${w.reell} `).replace(/\\(?:[bB]igg?|left|right)(?![a-z])/g, '').replace(/(\.?)\\overline\{([^{}]*)\}/g, (_, p, z) => `${p ? ` ${w.komma}` : ''} ${w.periode} ${z} `).replace(/\\dots/g, ` ${w.usw} `).replace(/\\[,;]/g, ' ')
    .replace(new RegExp(`\\\\binom${g}${g}`, 'g'), ` $1 ${w.ueber} $2 `).replace(/(\w)!/g, `$1 ${w.fak} `)
    .replace(/\\int_(?:\{([^{}]*)\}|(\w))\^(?:\{([^{}]*)\}|(\w))/g, (_, a, b, c, d) => ` ${w.integral} ${a ?? b} ${w.bis} ${c ?? d} ${w.von} `)
    .replace(new RegExp(`\\\\ve${g}${g}${g}`, 'g'), ` ${w.vektor} ($1; $2; $3) `).replace(new RegExp(`\\\\(?:vc|overrightarrow)${g}`, 'g'), ` ${w.vektor} $1 `)
    .replace(new RegExp(`\\\\pd${g}${g}${g}${g}`, 'g'), ' $1 ($2; $3; $4) ').replace(/\\colon/g, ': ')
    .replace(new RegExp(`\\\\ueber${g}`, 'g'), ` ${w.nicht} $1 `)
    .replace(new RegExp(`\\\\bed${g}${g}`, 'g'), ` P ${w.von} $1 ${w.bed} $2 `)
    .replace(new RegExp(`\\\\ivab${g}`, 'g'), ` ${ab[l]} $1 ${w.bis} ${w.unendlich} `).replace(new RegExp(`\\\\ivbis${g}`, 'g'), ` ${ab[l]} -${w.unendlich} ${w.bis} $1 `).replace(new RegExp(`\\\\iv${g}${g}`, 'g'), ` ${ab[l]} $1 ${w.bis} $2 `)
    .replace(new RegExp(`\\\\pt${g}${g}${g}`, 'g'), ' $1 ($2; $3) ').replace(new RegExp(`\\\\pz${g}`, 'g'), ` $1 ${w.prozent} `)
    .replace(/(\d)(?=\\[td]?frac(?:\d\d|\{\d+\}\{\d+\}))/g, `$1 ${w.und} `).replace(/\\[td]?frac(?:\{([^{}]*)\}|(\d))(?:\{([^{}]*)\}|(\d))/g, (_, a, b, c, d) => ` ${a ?? b} ${w.durch} ${c ?? d} `)
    .replace(/([a-zA-Z])\^\{-1\}/g, ` ${w.invers} $1`).replace(/_(?:\{(\w+)\}|(\w))/g, (_, a, b) => ` ${a ?? b} `).replace(/\\le(?![a-z])/g, ` ${w.kg} `).replace(/\\ge(?![a-z])/g, ` ${w.gg} `).replace(/\\ne(?![a-z])/g, ` ${w.ungleich} `)
    .replace(/(?<![\\a-zA-Z])([a-zA-Z])('*)\(/g, (_, f, s) => `${f}${` ${w.strich}`.repeat(s.length)} ${w.von} (`)
    .replace(/\\infty/g, ` ${w.unendlich} `).replace(/\\to/g, ` ${w.gegen} `).replace(/\\cap/g, ` ${w.und} `).replace(/\\cup/g, ` ${w.oder} `).replace(/\\approx/g, ` ${w.etwa} `).replace(/\\geteilt/g, ` ${w.durch} `).replace(/\\rest(?![a-z])/g, ` ${w.rest} `).replace(/\\square/g, ` ${w.luecke} `).replace(/\\(mul|mal|cdot)/g, ` ${w.mal} `).replace(/\\sqrt\[(\w+)\]/g, (_, n) => ` ${nte[l](n)} `).replace(/\\sqrt/g, ` ${w.wurzel} `)
    .replace(/\^(?:\{([^{}]*)\}|(\w))/g, (_, a, b) => ` ${w.hoch} ${a ?? b} `).replace(/=/g, ` ${w.gleich} `).replace(/</g, ` ${w.kleiner} `).replace(/>/g, ` ${w.groesser} `).replace(/\+/g, ` ${w.plus} `).replace(/[-−]/g, ` ${w.minus} `)
    .replace(/\\([a-zA-Z]+)/g, ' $1 ').replace(/[{}\\]/g, ' ').replace(/(\d)\.(?=\d)/g, l === 'en' ? '$1.' : '$1,');
}
/** Beschriftung in Worten; undefined, wenn keine Formel vorkommt und der sichtbare Text genügt. */
export function vorlesen(b, l) {
  const s = waehle(b, l);
  if (!s.includes('$')) return undefined;
  return s.split('$').map((x, i) => (i % 2 ? worte(x, l) : klartext(x, l).replace(/^(?=\w)/, ' '))).join(' ').replace(/\s+/g, ' ').replace(/ (?=[,.;:?!)])/g, '').replace(/\( /g, '(').replace(/ -(?=\p{L})/gu, '-').trim();
}
