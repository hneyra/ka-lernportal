/** Kleine Experimente mit Reglern und das Bild auf der Startseite. */
import { SPRACHE, TEXTE } from './speicher.js';
import { plot } from '../lib/plot.mjs';
const z = (v) => { const s = String(Math.round(v * 100) / 100).replace('-', '−'); return SPRACHE === 'en' ? s : s.replace('.', ','); };
const P = (n, x, y) => `${n}(${z(x)}${{ de: ' | ', es: '; ', en: ', ' }[SPRACHE]}${z(y)})`;

const arten = {
  sekante({ h }) {
    const f = (x) => 0.5 * x * x, m = 1 + h / 2, g = (x) => m * (x - 1) + 0.5; // f(1)=0,5; Differenzenquotient 1+h/2
    const punkte = [{ x: 1, y: 0.5, n: 'P', lage: 'ru' }, ...(h ? [{ x: 1 + h, y: f(1 + h), n: 'Q', lage: 'lo' }] : [])];
    return [{ x: [-2, 5], y: [-1.5, 8], kurven: [{ f, n: 'f', nx: -1.7 }, { f: g, stil: 'sek' }], punkte }, `${h ? '' : `${TEXTE.tangente}: `}${TEXTE.steigung} m = ${z(m * 1)}`, `f(x) = ${z(0.5)}x², ${P('P', 1, 0.5)}`];
  },
  transformation({ a, d, e }) {
    const mal = SPRACHE === 'en' ? '' : '·', kl = d ? `(x ${d > 0 ? '−' : '+'} ${z(Math.abs(d))})²` : 'x²';
    const vor = a === 1 ? '' : a === -1 ? '−' : z(a) + mal, term = a === 0 ? z(e) : `${vor}${kl}${e ? ` ${e > 0 ? '+' : '−'} ${z(Math.abs(e))}` : ''}`;
    return [{ x: [-6, 6], y: [-5, 6], kurven: [{ f: (x) => x * x, stil: 'grau' }, { f: (x) => a * (x - d) ** 2 + e }], punkte: a ? [{ x: d, y: e, n: 'S', lage: a > 0 ? 'ru' : 'ro' }] : [] }, `g(x) = ${term}`, a ? P('S', d, e) : ''];
  },
};
for (const w of document.querySelectorAll('[data-werkzeug]')) {
  const regler = [...w.querySelectorAll('input')], bild = w.querySelector('[data-bild]'), aus = w.querySelector('[data-aus]');
  const zeichne = () => {
    const v = Object.fromEntries(regler.map((r) => [r.name, Number(r.value)])), [p, ...text] = arten[w.dataset.werkzeug](v);
    regler.forEach((r) => { r.nextElementSibling.textContent = z(Number(r.value)); });
    bild.innerHTML = plot(p, SPRACHE, text.join('. '));
    aus.replaceChildren(...text.filter(Boolean).map((t) => Object.assign(document.createElement('span'), { textContent: t })));
  };
  regler.forEach((r) => r.addEventListener('input', zeichne));
  zeichne();
}

// Startseite: die Tangente wandert einmal den Graphen entlang
const held = document.querySelector('[data-held]');
if (held && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const f = (x) => 0.22 * x ** 3 - 0.2 * x ** 2 - 1.6 * x + 1.4, m = (x) => 0.66 * x * x - 0.4 * x - 1.6;
  const start = performance.now(), dauer = 4200;
  const bild = (jetzt) => {
    const t = Math.min(1, Math.max(0, (jetzt - start) / dauer)), k = t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2, p = -2.35 + 5.6 * k;
    held.innerHTML = plot({ x: [-4, 5], y: [-3, 5], kurven: [{ f }, { f: (x) => m(p) * (x - p) + f(p), stil: 'sek' }], punkte: [{ x: p, y: f(p) }] }, SPRACHE, '');
    if (t < 1) requestAnimationFrame(bild);
  };
  requestAnimationFrame(bild);
}
