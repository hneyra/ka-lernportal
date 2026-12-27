/** Kleiner Rechner für LaTeX-Ausdrücke: liest Terme und wertet sie aus, damit das Prüfskript jede Rechnung nachrechnen kann. */
class Unklar extends Error {}
const FUNKTIONEN = new Set([...'fghkpstGFTPBL']); // f(…) ist ein Funktionswert, kein Produkt

/** „48\,300“ ist eine Zahl: Die schmale Lücke trennt nur Dreierblöcke. Falsch geteilte Zahlen wie „1234\,567“ oder „1\,000\,00“ bleiben getrennt und fallen dadurch auf. */
export const ohneLuecken = (s) => s.replace(/(?<![\d.^_]|\\frac|\d\\,)\d{1,3}(?:\\,\d{3})+(?!\d|\\,\d)/g, (z) => z.replaceAll('\\,', ''));

function zerlege(s) {
  s = ohneLuecken(s).replace(/\\left|\\right|\\[bB]igg?(?![a-z])|\\,|\\;|\\!|\\ |&/g, ' ').replace(/\\[td]frac/g, '\\frac').replace(/°/g, '');
  return s.match(/\\[a-zA-Z]+|\d+(?:\.\d+)?|[A-Za-z]|'+|[-+^_(){}[\]:]|\S/g) ?? [];
}

const WINKEL = { '\\sin': [Math.sin, Math.asin], '\\cos': [Math.cos, Math.acos], '\\tan': [Math.tan, Math.atan] };
const ableitung = (f, n) => (n === 0 ? f : (x) => { const h = 2e-3, g = ableitung(f, n - 1), D = (k) => (g(x + k) - g(x - k)) / (2 * k); return (4 * D(h / 2) - D(h)) / 3; });

const fakultaet = (n) => { if (!Number.isInteger(n) || n < 0) return NaN; let p = 1; for (let k = 2; k <= n; k++) p *= k; return p; };
/** Bestimmtes Integral nach Simpson; für die glatten Funktionen der Aufgaben auf etwa zehn Stellen genau. */
export function simpson(f, a, b, n = 2000) { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return (s * h) / 3; }

/** Fläche unter der Standard-Glockenkurve bis z und die Umkehrung dazu */
export const phi = (z) => 0.5 + simpson((x) => Math.exp((-x * x) / 2) / Math.sqrt(2 * Math.PI), 0, Math.max(-9, Math.min(9, z)), 400);
export const quantil = (p) => { if (!(p > 0 && p < 1)) return NaN; let [a, b] = [-9, 9]; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (phi(m) < p) a = m; else b = m; } return (a + b) / 2; };
/** Einseitiger Grenzwert von f an der Stelle a (seite −1: von links, 1: von rechts): Zahl, Infinity oder −Infinity */
export function seitlich(f, a, seite) { const [p, q] = [f(a + seite * 1e-4), f(a + seite * 1e-7)]; return Math.abs(q) > 1e3 && Math.abs(q) > 100 * Math.abs(p) ? Math.sign(q) * Infinity : Math.round(q * 1e5) / 1e5; }

/** Gibt eine Funktion (Belegung → Zahl) zurück; `.vars` sind die vorkommenden Variablen. `e` ist immer die Eulersche Zahl.
 *  `defs` kennt die Funktionen der Aufgabe ({ f: {fn, ordnung} }), damit auch f(2), f'(x) oder f(x+h) berechnet werden. */
export function lies(tex, defs = {}) {
  const z = zerlege(tex);
  let vars = new Set();
  let ruft = 0;
  let i = 0;
  const da = () => i < z.length, nimm = (x) => { if (z[i] !== x) throw new Unklar(`${x} erwartet, ${z[i]} gefunden in ${tex}`); i++; };
  const gruppe = () => { if (z[i] === '{') { i++; const w = summe(); nimm('}'); return w; } return atomKurz(); };
  function atomKurz() { // nach \frac oder ^ ohne Klammern: genau eine Ziffer oder ein Zeichen
    if (/^\d{2,}$/.test(z[i] ?? '')) { const [k, ...r] = z[i]; z.splice(i, 1, k, r.join('')); }
    return atom();
  }
  function summe() {
    let vz = 1, w;
    if (z[i] === '-' || z[i] === '+') vz = z[i++] === '-' ? -1 : 1;
    const erst = produkt(); w = (v) => vz * erst(v);
    while (z[i] === '+' || z[i] === '-') { const p = z[i++], l = w, r = produkt(); w = p === '+' ? (v) => l(v) + r(v) : (v) => l(v) - r(v); }
    return w;
  }
  function produkt() {
    let w = potenz();
    for (;;) {
      const t = z[i];
      if (t === '\\cdot' || t === '\\mal' || t === '\\mul' || t === '\\times') { i++; const l = w, r = potenz(); w = (v) => l(v) * r(v); }
      else if (t === ':' || t === '\\geteilt') { i++; const l = w, r = potenz(); w = (v) => l(v) / r(v); }
      else if (da() && (/^[A-Za-z\d(]/.test(t) || ['\\frac', '\\sqrt', '\\ln', '\\lg', '\\log', '\\pi', '\\sin', '\\cos', '\\tan', '\\binom', '\\int', '\\Phi'].includes(t))) { const l = w, r = potenz(); w = (v) => l(v) * r(v); }
      else return w;
    }
  }
  /** Term mit eigener Variablen (unter dem Integral, in der Stammfunktionsklammer): Sie zählt außen nicht mit. */
  function innen(ende) {
    const aussen = vars; vars = new Set();
    const w = summe(); nimm(ende);
    const eigene = vars; vars = aussen;
    return [w, eigene];
  }
  const nachAussen = (eigene, ohne) => eigene.forEach((n) => { if (n !== ohne) vars.add(n); });
  /** Gemischte Zahl: „2\\frac34“ heißt 2 + 3/4, nicht 2 · 3/4. Nur bei echten Brüchen aus Zahlen. */
  function gemischt() {
    const m = z.slice(i, i + 8).join(' ').match(/^(\d+) \\frac (?:(\d)(\d)(?= |$)|\{ (\d+) \} \{ (\d+) \})/);
    if (!m) return null;
    const [oben, unten] = m[2] ? [m[2], m[3]] : [m[4], m[5]];
    if (Number(oben) >= Number(unten)) return null;
    i += m[2] ? 3 : 8;
    const wert = Number(m[1]) + oben / unten;
    return () => wert;
  }
  function potenz() {
    let b = gemischt() ?? atom();
    while (z[i] === '!') { i++; const n = b; b = (v) => fakultaet(n(v)); }
    if (z[i] !== '^') return b;
    i++;
    const e = gruppe();
    return (v) => b(v) ** e(v);
  }
  function atom() {
    const t = z[i++];
    if (t === undefined) throw new Unklar('Ende');
    if (/^\d/.test(t)) return () => Number(t);
    if (t === '-') { const a = potenz(); return (v) => -a(v); }
    if (t === '(') { const w = summe(); nimm(')'); return w; }
    if (t === '{') { const w = summe(); nimm('}'); return w; }
    if (t === '\\frac') { const a = gruppe(), b = gruppe(); return (v) => a(v) / b(v); }
    if (t === '\\sqrt') { // \sqrt[3]{…}: n-te Wurzel, wie in der Schule nur aus Zahlen ab 0
      let n = null;
      if (z[i] === '[') { i++; n = summe(); nimm(']'); }
      const a = gruppe();
      return (v) => (n ? a(v) ** (1 / n(v)) : Math.sqrt(a(v)));
    }
    if (t === '\\pi') return () => Math.PI;
    if (t === '\\Phi') { // \Phi^{-1} ist die Umkehrung
      const um = z.slice(i, i + 5).join('') === '^{-1}';
      if (um) i += 5;
      if (z[i] !== '(') throw new Unklar('Name Phi');
      const a = atom();
      return um ? (v) => quantil(a(v)) : (v) => phi(a(v));
    }
    if (t === '\\ln') { const a = z[i] === '(' ? atom() : potenz(); return (v) => Math.log(a(v)); }
    if (t === '\\lg' || t === '\\log') { // \log_{2}8, \log_a(u\mul v); \lg hat die Basis 10, \log braucht eine Basis
      if (t === '\\log' && z[i] !== '_') throw new Unklar('Basis fehlt');
      const b = z[i] === '_' ? (i++, gruppe()) : () => 10, a = z[i] === '(' ? atom() : potenz();
      return (v) => Math.log(a(v)) / Math.log(b(v));
    }
    if (WINKEL[t]) { // Winkel in Grad, mit π im Winkel im Bogenmaß; \tan^{-1} ist die Umkehrung
      const um = z.slice(i, i + 5).join('') === '^{-1}';
      if (um) i += 5;
      const ab = i, a = z[i] === '(' ? atom() : potenz(), einheit = z.slice(ab, i).includes('\\pi') ? 1 : Math.PI / 180;
      return um ? (v) => (WINKEL[t][1](a(v)) * 180) / Math.PI : (v) => WINKEL[t][0](a(v) * einheit);
    }
    if (t === '\\binom') { const n = gruppe(), k = gruppe(); return (v) => fakultaet(n(v)) / fakultaet(k(v)) / fakultaet(n(v) - k(v)); }
    if (t === '|') { const w = summe(); nimm('|'); return (v) => Math.abs(w(v)); }
    if (t === '\\int') { // \int_a^b … dx: numerisch, damit eine Stammfunktion daran geprüft wird
      nimm('_'); const a = gruppe(); nimm('^'); const b = gruppe();
      ruft = Math.max(ruft, 1); // ein Integral ist ein Wert, keine Unbekannte: Gleichheit gilt für jede Grenze
      let j = i;
      for (let tief = 0; j < z.length && !(tief === 0 && z[j] === 'd' && /^[a-z]$/.test(z[j + 1] ?? '')); j++) tief += { '(': 1, '{': 1, ')': -1, '}': -1 }[z[j]] ?? 0;
      const x = z[j + 1];
      if (!x) throw new Unklar('dx fehlt');
      z.splice(j, 2, '§');
      const [f, eigene] = innen('§'); nachAussen(eigene, x);
      return (v) => simpson((u) => f({ ...v, [x]: u }), a(v), b(v));
    }
    if (t === '[') { // [F(x)]_a^b = F(b) − F(a)
      const [F, eigene] = innen(']'), [x] = eigene;
      nimm('_'); const a = gruppe(); nimm('^'); const b = gruppe();
      ruft = Math.max(ruft, 1);
      if (eigene.size > 1) throw new Unklar('Variable der Klammer');
      return (v) => F({ [x]: b(v) }) - F({ [x]: a(v) });
    }
    if (t === '\\pz') { const a = gruppe(); return (v) => a(v) / 100; }
    if (/^[A-Za-z]$/.test(t) && z[i] === '_' && defs[`${t}_`]) { // Schar: f_a(x), f_a'(x), f_2(x); der Index ist der Wert des Parameters
      const def = defs[`${t}_`]; i++;
      const name = /^[a-z]$/.test(z[i]) && z[i++]; // „a“ in f_a'(x): der Strich gehört zu f
      if (name) vars.add(name);
      const index = name ? (v) => v[name] : gruppe(), n = /^'+$/.test(z[i] ?? '') ? z[i++].length : 0;
      nimm('('); const arg = summe(); nimm(')');
      if (n < def.ordnung) throw new Unklar(`${t} unbekannt`);
      ruft = Math.max(ruft, n + 1);
      return (v) => ableitung((x) => def.schar(x, index(v)), n - def.ordnung)(arg(v));
    }
    if (/^[A-Za-z]$/.test(t)) {
      const def = defs[t];
      if (def && (z[i] === '(' || (/^'+$/.test(z[i] ?? '') && z[i + 1] === '('))) {
        const n = z[i] === '(' ? 0 : z[i++].length;
        nimm('('); const arg = summe(); nimm(')');
        if (n < def.ordnung) throw new Unklar(`${t} unbekannt`);
        ruft = Math.max(ruft, n + 1);
        const g = ableitung(def.fn, n - def.ordnung);
        return (v) => g(arg(v));
      }
      if (z.slice(i, i + 6).join('') === '^{-1}(') throw new Unklar(`Umkehrfunktion von ${t}`);
      if (z[i] === '_' || z[i]?.startsWith("'") || (FUNKTIONEN.has(t) && z[i] === '(')) throw new Unklar(`Name ${t}`);
      if (t === 'e') return () => Math.E;
      vars.add(t);
      return (v) => v[t];
    }
    throw new Unklar(t);
  }
  const w = summe();
  if (da()) throw new Unklar(`Rest ${z.slice(i).join('')}`);
  w.vars = vars; w.ruft = ruft;
  return w;
}

const versuch = (tex, defs) => { try { return lies(tex, defs); } catch (e) { if (e instanceof Unklar) return null; throw e; } };
const BENANNT = /^\s*\(?\s*(\\bed\{.*\}\{.*\}|[A-Za-z](_\{?\w+\}?)?'*(\s*\((?!.*[+\-]\s*\d+\)\s*\^).*\))?)\s*$/; // f(x), f'(2), m, x_1, P(B)
/** Steht links ein Produkt oder Quotient von Potenzen derselben Variablen oder eine Wurzel daraus und auf beiden Seiten keine Summe?
 *  Dann ist „a^3\mal a^4=a^7“ oder „\sqrt[3]{x^2}=x^{\frac23}“ eine Umformung und keine Gleichung. */
const POTENZTERM = /^\s*(\\sqrt(\[\w+\])?\{[a-z](\^(\{[^{}]*\}|\w))?\}|([a-z])(\^(\{[^{}]*\}|\w))?\s*\\(mal|mul|geteilt)\s*\5(?![a-z]))/;
/** „x^{\frac23-1}“ oder „a^{-n}“: eine Potenz, deren Hochzahl noch ausgerechnet oder umgeformt wird */
const RECHENHOCH = /^\s*[a-z]\^\{(-|[^{}]*(\{[^{}]*\}[^{}]*)*([+-]|\\mal|\\mul))[^{}]*(\{[^{}]*\}[^{}]*)*\}\s*$/;
/** „\sin(180°-\alpha)=\sin\alpha“ gilt für jeden Winkel */
const SYMMETRIE = /^\s*\\(?:sin|cos|tan)\((?:\d+°\s*[+-]|-)\s*\\alpha\)\s*$/;
const ohneSumme = (s) => !/.[+-]/.test(s.replace(/\^\{(?:[^{}]|\{[^{}]*\})*\}/g, '').replace(/\\(mal|mul|geteilt)\s*\(-/g, '('));
const potenzUmformung = (l, r) => (POTENZTERM.test(l) || RECHENHOCH.test(l)) && ohneSumme(l) && ohneSumme(r);
/** Zwei Terme mit Logarithmen, einer davon zu einer Basis aus einem Buchstaben: „\log_a(u\mul v)=\log_a u+\log_a v“ und „\log_a b=\frac{\lg b}{\lg a}“ sind Gesetze. Mit Zahlen als Basis kann es eine Gleichung sein. */
const logGesetz = (l, r) => [l, r].every((s) => /\\(log|lg|ln)(?![a-z])/.test(s)) && /\\log_\{?[a-w]/.test(l + r);
const PROBEN = [0.37, 1.3, -0.71, 2.9, 5.2];
const belegung = (vars, k) => Object.fromEntries([...vars].map((n, j) => [n, PROBEN[(k + j) % 5] + 0.11 * j]));

/** Definitionsbereich aus einer Formel der Aufgabenstellung: x\ge3, x\le3, 0\le t\le4, \ivab{3}, \ivbis{3}, \iv{0}{5} */
function grenzen(tex) {
  const z = String.raw`\s*(-?\d+(?:\.\d+)?)\s*`, v = String.raw`\s*[a-z]\s*`, m = (re) => tex.match(new RegExp(`^${re}$`))?.slice(1).map(Number);
  let q;
  if ((q = m(String.raw`${z}\\le${v}\\le${z}`) ?? m(String.raw`\\iv\{${z}\}\{${z}\}`))) return q;
  if ((q = m(String.raw`${v}\\ge${z}`) ?? m(String.raw`\\ivab\{${z}\}`))) return [q[0], Infinity];
  if ((q = m(String.raw`${v}\\le${z}`) ?? m(String.raw`\\ivbis\{${z}\}`))) return [-Infinity, q[0]];
  return null;
}

/** Sucht in den Formeln einer Aufgabe die erste Definition f(x)=… (oder f'(x)=…) jeder Funktion.
 *  Nennt die Aufgabenstellung genau einen Definitionsbereich und genau eine Funktion, gilt er für diese. */
export function definitionen(formeln, aufgabe = []) {
  const defs = {};
  for (const tex of formeln) for (const m of tex.replace(/\\\\\s*&\s*(?:\\qquad\s*)?(?=[+-]|\\mul|\\mal)/g, '').replace(/&|\\(?:begin|end)\{aligned\}/g, '').matchAll(/(?:^|\\\\|\\q?quad|,)\s*([A-Za-z])('*)\(([a-z])\)=((?:(?!=|\\approx|\\RA|\\\\|\\q?quad).)+)/g)) {
    const [, name, striche, variable, rechts] = m, w = versuch(rechts);
    if (defs[name] || !w || !w.vars.size || [...w.vars].some((v) => v !== variable)) continue;
    defs[name] = { fn: (x) => w({ [variable]: x }), ordnung: striche.length };
  }
  for (const tex of formeln) for (const [, name, a, b, striche, variable, rechts] of tex.replace(/\\\\\s*&\s*(?:\\qquad\s*)?(?=[+-]|\\mul|\\mal)/g, '').replace(/&|\\(?:begin|end)\{aligned\}/g, '').matchAll(/(?:^|\\\\|\\q?quad|,)\s*([A-Za-z])_(?:([a-z])|\{([a-z])\})('*)\(([a-z])\)=((?:(?!=|\\approx|\\RA|\\\\|\\q?quad).)+)/g)) {
    const w = versuch(rechts), p = a ?? b; // Funktionenschar f_a(x): unter „f_“, damit ein einfaches f daneben erlaubt bleibt
    if (defs[`${name}_`] || !w || p === variable || !w.vars.has(p) || [...w.vars].some((v) => v !== variable && v !== p)) continue;
    defs[`${name}_`] = { schar: (x, k) => w({ [variable]: x, [p]: k }), ordnung: striche.length };
  }
  const bereiche = aufgabe.map(grenzen).filter(Boolean), eigene = aufgabe.length ? Object.keys(definitionen(aufgabe)).filter((n) => !n.endsWith('_')) : [];
  if (bereiche.length === 1 && eigene.length === 1) defs[eigene[0]].bereich = bereiche[0];
  return defs;
}

/** Nimmt f den Wert b irgendwo an? (Vorzeichenwechsel auf einem Raster) */
const trifft = (f, b, [von, bis] = [-40, 40]) => { let vor = NaN; for (let x = Math.max(-40, von); x <= Math.min(40, bis); x += 0.125) { const d = f(x) - b; if (Math.abs(d) < 1e-9 || d * vor < 0) return true; vor = d; } return false; };

const VEKTOR = /\\(?:ve|pd\{[^{}]*\})((?:\{[^{}]*\}){3})/g;
const SPALTE = String.raw`\\ve\{([^{}]*)\}\{([^{}]*)\}\{([^{}]*)\}`;
/** Skalarprodukt und Betrag sind Zahlen: a·b wird zu a₁b₁+a₂b₂+a₃b₃, |a| zur Wurzel aus a·a. */
const zuZahlen = (tex) => tex.replace(/\\left\||\\right\|/g, '|')
  .replace(new RegExp(String.raw`${SPALTE}\s*\\cdot\s*${SPALTE}`, 'g'), (_, a, b, c, d, e, f) => String.raw`((${a})\cdot(${d})+(${b})\cdot(${e})+(${c})\cdot(${f}))`)
  .replace(new RegExp(String.raw`\|\s*${SPALTE}\s*\|`, 'g'), (_, a, b, c) => String.raw`\sqrt{(${a})^2+(${b})^2+(${c})^2}`);
/** Rechnet Gleichungsketten einer Formel nach, Vektoren in jeder Komponente. Liefert { geprueft, fehler:[…] }. */
export function pruefeKette(tex, defs = {}) {
  tex = ohneLuecken(tex).replace(/\\\\\[[\d.]+(?:pt|em|ex)\]/g, '\\\\'); // „\\[4pt]“: nur Zeilenabstand
  if (new RegExp(String.raw`${SPALTE}\s*\\(mal|mul)\s*\\ve`).test(tex)) return { geprueft: 1, fehler: ['Skalarprodukt mit \\cdot schreiben; \\mal wäre im Englischen das Kreuzprodukt'] };
  const luecke = tex.match(/\S*\\mul\s*-?\d\S{0,8}|\d\s*\\mul\s*\\[td]?frac\S{0,12}/);
  if (luecke) return { geprueft: 1, fehler: [`\\mal statt \\mul vor einer Zahl oder zwischen Zahl und Bruch; im Englischen steht sonst kein Malzeichen: ${luecke[0]}`] };
  tex = zuZahlen(tex);
  const grenz = pruefeGrenzwerte(tex, defs);
  if (grenz.geprueft) return grenz;
  if (!/\\ve\{/.test(tex)) return pruefeZeilen(tex, defs);
  const teile = [0, 1, 2].map((i) => pruefeZeilen(tex.replace(VEKTOR, (_, k) => `{${k.slice(1, -1).split('}{')[i]}}`), defs));
  return { geprueft: teile.reduce((n, x) => n + x.geprueft, 0), fehler: teile.flatMap((x, i) => x.fehler.map((f) => `Komponente ${i + 1}: ${f}`)) };
}

/** \lim_{x\to2^+}f(x)=-\infty: einseitig mit ^+ oder ^-, sonst müssen beide Seiten stimmen; auch x\to\infty */
function pruefeGrenzwerte(tex, defs) {
  const fehler = [], wert = (s) => (s.includes('\\infty') ? (s.trim()[0] === '-' ? -Infinity : Infinity) : versuch(s, defs)?.({}));
  let geprueft = 0;
  for (const [ganz, x, ziel, seite, term, rechts] of tex.matchAll(/\\lim_\{([a-z])\\to\s*(-?\\infty|-?[\d.]+)(?:\^([+-]))?\}\s*((?:(?!=|\\q?quad).)+)=((?:(?!=|\\q?quad|,\s|\\\\).)+)/g)) {
    const f = versuch(term, defs), soll = wert(rechts), a = wert(ziel);
    if (!f || soll === undefined) { fehler.push(`Grenzwert nicht lesbar: ${ganz}`); continue; }
    const g = (u) => f({ [x]: u }), ist = Number.isFinite(a) ? (seite ? [seite === '+' ? 1 : -1] : [-1, 1]).map((k) => seitlich(g, a, k)) : [Math.round(g(Math.sign(a) * 1e7) * 1e4) / 1e4];
    if (!Number.isFinite(a) && Math.abs(ist[0]) > 1e5) ist[0] = Math.sign(ist[0]) * Infinity;
    geprueft++;
    if (!ist.every((y) => y === soll || Math.abs(y - soll) < 2e-4)) fehler.push(`${ganz.trim()}   (${ist.join(' / ')})`);
  }
  return { geprueft: geprueft || (fehler.length ? 1 : 0), fehler };
}

function pruefeZeilen(tex, defs) {
  const fehler = [];
  let geprueft = 0;
  const flach = tex.replace(/\\[,;]/g, ' ').replace(/\\begin\{aligned\}|\\begin\{alignedat\}\{\d\}|\\end\{aligned(?:at)?\}|\\text\{I+:\}/g, '').replace(/\\\\\s*&*\s*\\RA/g, '\\RA').replace(/\\\\\s*&\s*(?:\\qquad\s*)?([=+-]|\\approx|\\mul|\\mal)/g, '$1').replace(/&/g, '');
  // „2.5x=5 ⇒ x=2“: Erfüllt die Lösung die Gleichung davor?
  for (const folge of flach.split('\\\\').map((z) => z.split(/\\RA|\\Rightarrow/).map((x) => x.split('=')))) for (let i = 0; i + 1 < folge.length; i++) {
    const [l, r] = folge[i].map((x) => versuch(x, defs)), n = folge[i + 1][0].trim(), w = versuch(folge[i + 1].at(-1), defs);
    if (folge[i].length !== 2 || !l || !r || !/^[a-z]$/.test(n) || !w || w.vars.size) continue;
    const vars = new Set([...l.vars, ...r.vars]);
    if (vars.size !== 1 || !vars.has(n)) continue;
    const v = { [n]: w({}) }; geprueft++;
    if (!(Math.abs(l(v) - r(v)) <= 1e-9 * Math.max(1, Math.abs(l(v))))) fehler.push(`${n}=${v[n]} löst ${folge[i].join('=').trim()} nicht (${l(v)} / ${r(v)})`);
  }
  for (const [ganz, a, b, q, rest] of flach.matchAll(/(\d+)\s*\\geteilt\s*(\d+)\s*=\s*(\d+)\s*\\rest\s*(\d+)/g)) { // Teilen mit Rest: 14 : 4 = 3 R 2
    geprueft++; if (Number(q) * b + Number(rest) !== Number(a) || Number(rest) >= Number(b)) fehler.push(`${ganz}   (${Math.floor(a / b)} Rest ${a % b})`);
  }
  for (const z of flach.split(/\\q?quad|\\\\|,(?!\d)/)) if (/\\rest/.test(z) && /\\geteilt/.test(z) && z.includes('=') && !/[A-Z]|\\square/.test(z) && !/^[\s$]*\d+\s*\\geteilt\s*\d+\s*=\s*\d+\s*\\rest\s*\d+[\s$.]*$/.test(z)) { geprueft++; fehler.push(`Teilen mit Rest nicht lesbar: ${z.trim()}`); }
  for (const aussage of flach.split(/\\RA|\\Rightarrow|\\q?quad|\\\\|\\to|,(?!\d)|<|>|\\[lg]e(?![a-z])|\\ne(?![a-z])/)) {
    if (/\\pm|\\rest|\\text|\\lim|\\ueber|\\cap/.test(aussage) && !/=.*=/.test(aussage)) continue;
    const teile = aussage.split(/(=|\\approx)/);
    if (teile.length < 3) continue;
    const seiten = teile.filter((_, i) => i % 2 === 0), zeichen = teile.filter((_, i) => i % 2 === 1);
    if (SYMMETRIE.test(seiten[0])) for (const seite of seiten.slice(1)) {
      const [l, r] = [seiten[0], seite].map((x) => versuch(x.replace(/\\alpha/g, ' x '), defs));
      if (!l || !r) continue;
      geprueft++;
      if ([17, 64, 115, 200].some((x) => Math.abs(l({ x }) - r({ x })) > 1e-9)) fehler.push(`${seiten[0].trim()} = ${seite.trim()} gilt nicht für jeden Winkel`);
    }
    let start = 0;
    const um = seiten[0].match(/^\s*([A-Za-z])\^\{-1\}\((.+)\)\s*$/), f = um && defs[um[1]]; // f^{-1}(x)=T: gilt f(T)=x?
    if (f?.ordnung === 0) for (const seite of seiten.slice(1)) {
      const arg = versuch(um[2], defs), wert = versuch(seite, defs);
      if (!arg || !wert) continue;
      const vars = new Set([...arg.vars, ...wert.vars]);
      let zahl = 0;
      for (let k = 0; k < (vars.size ? 10 : 1); k++) {
        const v = belegung(vars, k % 5);
        if (k > 4) for (const n in v) v[n] += 4;
        const a = f.fn(wert(v)), b = arg(v);
        if (Number.isNaN(a) || !trifft(f.fn, b, f.bereich)) continue; // außerhalb des Wertebereichs von f sagt f⁻¹ nichts aus
        zahl++;
        const [von, bis] = f.bereich ?? [-Infinity, Infinity], x = wert(v);
        if (x < von - 1e-9 || x > bis + 1e-9) { fehler.push(`${seiten[0].trim()} = ${seite.trim()} liefert ${x}, das liegt nicht im Definitionsbereich`); break; }
        if (Math.abs(a - b) > 1e-9 * Math.max(1, Math.abs(b))) { fehler.push(`${seiten[0].trim()} = ${seite.trim()} ist nicht die Umkehrung (${a} / ${b})`); break; }
      }
      if (zahl) geprueft++;
    }
    while (start < seiten.length && !versuch(seiten[start], defs)?.ruft && (BENANNT.test(seiten[start]) || !versuch(seiten[start], defs))) start++;
    const benannt = start > 0 || seiten.some((x) => versuch(x, defs)?.ruft);
    for (let i = start; i + 1 < seiten.length; i++) {
      const l = versuch(seiten[i], defs), r = versuch(seiten[i + 1], defs);
      if (!l || !r) continue;
      if (l.ruft && [...r.vars].filter((v) => 'abcd'.includes(v) && !l.vars.has(v)).length) continue; // Ansatz f(x)=ax^2+bx+c: Die Koeffizienten sind noch offen
      const vars = new Set([...l.vars, ...r.vars]);
      // „2x−4=2“ ist eine Gleichung, keine Rechnung; nur nach f(x)=… oder als reine Zahlenkette ist es eine Identität
      // „x^2-5x+4=(x-1)(x-4)=0“: Zwischen den ersten beiden Seiten steht eine Umformung
      const umgeformt = seiten.at(-1).trim() === '0' && l.vars.size && r.vars.size;
      const potenz = l.vars.size && r.vars.size && (potenzUmformung(seiten[i], seiten[i + 1]) || logGesetz(seiten[i], seiten[i + 1])); // gerechnet wird dort mit positiven Zahlen, sonst wären Bruchzahlen im Exponenten nicht erlaubt
      if (!benannt && [...r.vars].some((n) => !l.vars.has(n))) continue; // „a^6\mal a^3=a^n“: gesucht ist n
      if (vars.size && !benannt && !umgeformt && !/^\s*\\?(frac|\(|\d*x\^2\\mul|3\\mul\()/.test(seiten[i]) && !potenz) continue;
      if (l.vars.size && r.vars.size === 0 && (!benannt || l.ruft)) { // f'(x)=0 ist eine Gleichung, außer f' ist überall gleich
        if (!l.ruft || Math.abs(l(belegung(vars, 0)) - l(belegung(vars, 1))) > 1e-6) continue;
      }
      geprueft++;
      const stellen = seiten[i + 1].trim().match(/^-?\d+(?:\.(\d+))?°?$/);
      const nullen = /^\s*\d+\s*$/.test(seiten[i]) && seiten[i + 1].match(/^\s*[1-9]\d*?(0+)\s*$/)?.[1].length; // „4962 ≈ 5000“: eine ganze Zahl, gerundet auf Zehner, Hunderter …
      const tol = zeichen[i] === '=' ? (l.ruft > 1 || r.ruft > 1 ? 1e-5 : 1e-9) : nullen ? 0.5 * 10 ** nullen : stellen ? 0.5 * 10 ** -(stellen[1]?.length ?? 0) + 1e-9 : 1e-2;
      for (let k = 0; k < (vars.size ? 5 : 1); k++) {
        const v = belegung(vars, k);
        if (potenz) for (const n in v) v[n] = Math.abs(v[n]);
        const a = l(v), b = r(v);
        if (vars.size && Number.isNaN(a) && Number.isNaN(b)) continue; // außerhalb des Definitionsbereichs
        if (!(Math.abs(a - b) <= tol * (zeichen[i] === '=' ? Math.max(1, Math.abs(a)) : 1)) || (zeichen[i] !== '=' && nullen && a - b === tol)) { fehler.push(`${seiten[i].trim()} ${zeichen[i]} ${seiten[i + 1].trim()}   (${a} / ${b})`); break; } // die Mitte wird aufgerundet: 645 ≈ 650, nicht 640
      }
    }
  }
  return { geprueft, fehler };
}
