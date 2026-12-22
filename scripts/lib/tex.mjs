/** Kleiner Rechner für LaTeX-Ausdrücke: liest Terme und wertet sie aus, damit das Prüfskript jede Rechnung nachrechnen kann. */
class Unklar extends Error {}
const FUNKTIONEN = new Set([...'fghkpstGFTPBL']); // f(…) ist ein Funktionswert, kein Produkt

function zerlege(s) {
  s = s.replace(/\\left|\\right|\\,|\\;|\\!|\\ |&/g, ' ').replace(/\\[td]frac/g, '\\frac').replace(/°/g, '');
  return s.match(/\\[a-zA-Z]+|\d+(?:\.\d+)?|[A-Za-z]|'+|[-+^_(){}[\]:]|\S/g) ?? [];
}

const ableitung = (f, n) => (n === 0 ? f : (x) => { const h = 2e-3, g = ableitung(f, n - 1), D = (k) => (g(x + k) - g(x - k)) / (2 * k); return (4 * D(h / 2) - D(h)) / 3; });

/** Gibt eine Funktion (Belegung → Zahl) zurück; `.vars` sind die vorkommenden Variablen.
 *  `defs` kennt die Funktionen der Aufgabe ({ f: {fn, ordnung} }), damit auch f(2), f'(x) oder f(x+h) berechnet werden. */
export function lies(tex, defs = {}) {
  const z = zerlege(tex), vars = new Set();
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
      else if (da() && (/^[A-Za-z\d(]/.test(t) || ['\\frac', '\\sqrt', '\\ln', '\\left'].includes(t))) { const l = w, r = potenz(); w = (v) => l(v) * r(v); }
      else return w;
    }
  }
  function potenz() {
    const b = atom();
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
    if (t === '\\sqrt') { const a = gruppe(); return (v) => Math.sqrt(a(v)); }
    if (t === '\\ln') { const a = z[i] === '(' ? atom() : potenz(); return (v) => Math.log(a(v)); }
    if (t === '\\pz') { const a = gruppe(); return (v) => a(v) / 100; }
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
      if (z[i] === '_' || z[i]?.startsWith("'") || (FUNKTIONEN.has(t) && z[i] === '(')) throw new Unklar(`Name ${t}`);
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
const PROBEN = [0.37, 1.3, -0.71, 2.9, 5.2];
const belegung = (vars, k) => Object.fromEntries([...vars].map((n, j) => [n, PROBEN[(k + j) % 5] + 0.11 * j]));

/** Sucht in den Formeln einer Aufgabe die erste Definition f(x)=… (oder f'(x)=…) jeder Funktion. */
export function definitionen(formeln) {
  const defs = {};
  for (const tex of formeln) for (const m of tex.replace(/&/g, '').matchAll(/(?:^|\\\\|\\q?quad|,)\s*([A-Za-z])('*)\(([a-z])\)=((?:(?!=|\\approx|\\RA|\\\\|\\q?quad).)+)/g)) {
    const [, name, striche, variable, rechts] = m, w = versuch(rechts);
    if (defs[name] || !w || !w.vars.size || [...w.vars].some((v) => v !== variable)) continue;
    defs[name] = { fn: (x) => w({ [variable]: x }), ordnung: striche.length };
  }
  return defs;
}

/** Rechnet Gleichungsketten einer Formel nach. Liefert { geprueft, fehler:[…] }. */
export function pruefeKette(tex, defs = {}) {
  const fehler = [];
  let geprueft = 0;
  const flach = tex.replace(/\\begin\{aligned\}|\\end\{aligned\}/g, '').replace(/\\\\\s*&\s*=/g, '=').replace(/&/g, '');
  for (const aussage of flach.split(/\\RA|\\Rightarrow|\\q?quad|\\\\|\\to|,(?!\d)|<|>|\\[lg]e(?![a-z])|\\ne(?![a-z])/)) {
    if (/\\pm|\\text|\\lim|\\ueber|\\cap/.test(aussage) && !/=.*=/.test(aussage)) continue;
    const teile = aussage.split(/(=|\\approx)/);
    if (teile.length < 3) continue;
    const seiten = teile.filter((_, i) => i % 2 === 0), zeichen = teile.filter((_, i) => i % 2 === 1);
    let start = 0;
    while (start < seiten.length && !versuch(seiten[start], defs)?.ruft && (BENANNT.test(seiten[start]) || !versuch(seiten[start], defs))) start++;
    const benannt = start > 0 || seiten.some((x) => versuch(x, defs)?.ruft);
    for (let i = start; i + 1 < seiten.length; i++) {
      const l = versuch(seiten[i], defs), r = versuch(seiten[i + 1], defs);
      if (!l || !r) continue;
      const vars = new Set([...l.vars, ...r.vars]);
      // „2x−4=2“ ist eine Gleichung, keine Rechnung; nur nach f(x)=… oder als reine Zahlenkette ist es eine Identität
      if (vars.size && !benannt && !/^\s*\\?(frac|\(|\d*x\^2\\mul|3\\mul\()/.test(seiten[i])) continue;
      if (l.vars.size && r.vars.size === 0 && (!benannt || l.ruft)) { // f'(x)=0 ist eine Gleichung, außer f' ist überall gleich
        if (!l.ruft || Math.abs(l(belegung(vars, 0)) - l(belegung(vars, 1))) > 1e-6) continue;
      }
      geprueft++;
      const stellen = seiten[i + 1].trim().match(/^-?\d+(?:\.(\d+))?°?$/);
      const tol = zeichen[i] === '=' ? (l.ruft > 1 || r.ruft > 1 ? 1e-5 : 1e-9) : stellen ? 0.5 * 10 ** -(stellen[1]?.length ?? 0) + 1e-9 : 1e-2;
      for (let k = 0; k < (vars.size ? 5 : 1); k++) {
        const v = belegung(vars, k), a = l(v), b = r(v);
        if (vars.size && Number.isNaN(a) && Number.isNaN(b)) continue; // außerhalb des Definitionsbereichs
        if (!(Math.abs(a - b) <= tol * (zeichen[i] === '=' ? Math.max(1, Math.abs(a)) : 1))) { fehler.push(`${seiten[i].trim()} ${zeichen[i]} ${seiten[i + 1].trim()}   (${a} / ${b})`); break; }
      }
    }
  }
  return { geprueft, fehler };
}
