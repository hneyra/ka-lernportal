/** Unabhängige Rechenhilfen für `pruef` in den Aufgaben: numerisch oder durch Auszählen, nie mit den gedruckten Ergebnissen. */
import { lies, phi, quantil, seitlich, simpson } from './tex.mjs';

const rund = (x) => { const y = Math.round(x * 1e6) / 1e6; return Math.abs(x - y) < 2e-7 ? y + 0 : x; };
const bisektion = (f, a, b) => { let fa = f(a); for (let i = 0; i < 200; i++) { const m = (a + b) / 2, fm = f(m); if (fm === 0) return m; if (fa * fm < 0) b = m; else { a = m; fa = fm; } } return (a + b) / 2; };

const minus = (a, b) => a.map((x, i) => x - b[i]), mal = (a, b) => a.reduce((n, x, i) => n + x * b[i], 0);

export function werkzeug(feld) {
  const m = {
    /** numerische Ableitung (Richardson) */
    d: (f) => (x) => { const h = 1e-3, D = (k) => (f(x + k) - f(x - k)) / (2 * k); return (4 * D(h / 2) - D(h)) / 3; },
    nullstellen(f, a = -40, b = 40) {
      const n = 16001, w = [], s = (b - a) / n; // ungerade Zahl von Schritten: glatte Werte liegen nicht auf dem Raster
      for (let i = 0; i < n; i++) {
        const x = a + i * s, y = x + s, fx = f(x), fy = f(y);
        if (fx * fy < 0) w.push(rund(bisektion(f, x, y)));
        else if (i && Math.abs(fx) < 1e-4 && Math.abs(fx) < Math.abs(fy) && Math.abs(fx) <= Math.abs(f(x - s))) { // Berührstelle
          const g = m.d(f), l = x - s; if (g(l) * g(y) < 0) { const q = rund(bisektion(g, l, y)); if (Math.abs(f(q)) < 1e-9) w.push(q); }
        }
      }
      return w;
    },
    extrem: (f, a, b) => m.nullstellen(m.d(f), a, b)[0],
    /** Stelle des größten Werts in [a;b], Ränder eingeschlossen */
    maxStelle: (f, a, b) => [a, b, ...m.nullstellen(m.d(f), a, b)].reduce((p, q) => (f(q) > f(p) ? q : p)),
    /** Größter Wert einer Funktion mit nur einem Gipfel in [a;b]; schnell genug für verschachtelte Suchen */
    gipfel(f, a, b) { for (let i = 0; i < 90; i++) { const d = (b - a) / 3; if (f(a + d) < f(b - d)) a += d; else b -= d; } return f((a + b) / 2); },
    /** 0 Hochpunkt, 1 Tiefpunkt, 2 Sattelpunkt – aus dem Vorzeichenwechsel der Ableitung */
    art: (f1, x) => { const l = Math.sign(f1(x - 0.01)), r = Math.sign(f1(x + 0.01)); return l > 0 && r < 0 ? 0 : l < 0 && r > 0 ? 1 : 2; },
    erste: (p) => { for (let i = -10000; i <= 10000; i++) if (p(i / 100)) return i / 100; return NaN; },
    sekante: (f, a, b) => (f(b) - f(a)) / (b - a),
    tangente: (f, x) => { const k = m.d(f)(x); return [k, rund(f(x) - k * x)]; },
    gleich: (l) => (l.every((x) => Math.abs(x - l[0]) < 1e-9) ? l[0] : NaN),
    /** Welche Bedingung stimmt auf dem ganzen Raster mit `wahr` überein? */
    index: (bed, wahr) => nur(bed.map((p) => { for (let x = -20.05; x < 20; x += 0.1) if (p(x) !== wahr(x)) return false; return true; })),
    punkt: (liste, q) => nur(liste.map((p) => p.every((x, i) => Math.abs(x - q[i]) < 1e-6))),
    /** Welche Option (LaTeX) ist als Funktion gleich fn? */
    eine: (fn, vars = ['x']) => nur(terme(feld).map((t) => gleichwertig((v) => t(v), (v) => fn(...vars.map((n) => v[n])), vars))),
    /** Welche Option hat die Ableitung fn? Mit `stellen` nur dort geprüft, zum Beispiel für x > 0. */
    ableitungIst: (fn, stellen) => nur(terme(feld).map((t) => (stellen ? stellen.every((x) => Math.abs(m.d((y) => t({ x: y }))(x) - fn(x)) < 1e-5) : gleichwertig((v) => m.d((x) => t({ x }))(v.x), (v) => fn(v.x), ['x'], 1e-5)))),
    /** Koeffizienten zu den Potenzen (z. B. [3, 2, 1, 0]) aus Bedingungen [Ordnung der Ableitung, Stelle, Wert]; LGS mit dem Gauß-Verfahren */
    steckbrief(potenzen, bed) {
      const faktor = (p, n) => (n ? p * faktor(p - 1, n - 1) : 1), M = bed.map(([n, x, y]) => [...potenzen.map((p) => (p < n ? 0 : faktor(p, n) * x ** (p - n))), y]);
      if (M.length !== potenzen.length) throw new Error('so viele Bedingungen wie Koeffizienten');
      for (let i = 0; i < M.length; i++) {
        const j = M.slice(i).reduce((q, z, k, l) => (Math.abs(z[i]) > Math.abs(l[q][i]) ? k : q), 0) + i; [M[i], M[j]] = [M[j], M[i]];
        if (Math.abs(M[i][i]) < 1e-9) throw new Error('nicht eindeutig lösbar');
        M.forEach((z, k) => { if (k !== i) { const q = z[i] / M[i][i]; z.forEach((_, s) => { z[s] -= q * M[i][s]; }); } });
      }
      return M.map((z, i) => rund(z.at(-1) / z[i]));
    },
    /** Drei Graphen, einer davon f, einer F mit F' = f, einer f': Nummern [F, f, f'] */
    rollen(g) {
      const abl = (a, b) => [-0.7, 0.4, 1.3, 2.1].every((x) => Math.abs(m.d(a)(x) - b(x)) < 1e-6), l = [];
      for (const [i, j, k] of [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]) if (abl(g[i], g[j]) && abl(g[j], g[k])) l.push([i, j, k]);
      if (l.length !== 1) throw new Error('Zuordnung nicht eindeutig');
      return l[0];
    },
    /** Welche Option macht f rückgängig? Geprüft wird Option(f(x)) = x an den angegebenen Stellen. */
    umkehrung: (f, stellen) => nur(terme(feld).map((t) => stellen.every((x) => Math.abs(t({ x: f(x) }) - x) < 1e-9))),
    /** Grenzwert für x → ∞ (seite 1) oder x → −∞ (seite −1): Zahl, Infinity oder −Infinity */
    grenzwert(f, seite = 1) {
      const [p, q] = [f(seite * 1e4), f(seite * 1e10)];
      return Math.abs(q) > 1e3 && Math.abs(q) > 100 * Math.abs(p) ? Math.sign(q) * Infinity : rund(Math.round(q * 1e6) / 1e6);
    },
    /** Einseitiger Grenzwert an der Stelle a: seite −1 von links, 1 von rechts */
    seitlich,
    /** Glockenkurve zu μ und σ; Wahrscheinlichkeiten als Fläche darunter, numerisch; z zu einer Fläche links davon */
    glocke: (mu, sigma) => (x) => Math.exp(-(((x - mu) / sigma) ** 2) / 2) / (sigma * Math.sqrt(2 * Math.PI)),
    normal: (mu, sigma, a, b) => simpson(m.glocke(mu, sigma), Math.max(a, mu - 9 * sigma), Math.min(b, mu + 9 * sigma)),
    phi, quantil,
    /** Auf welcher Seite sind zu verschiedenen x auch verschiedene Werte? (umkehrbar auf dem Raster) */
    umkehrbar: (liste) => nur(liste.map(([f, a, b]) => { const w = Array.from({ length: 401 }, (_, i) => f(a + ((b - a) * i) / 400)), r = Math.sign(w[1] - w[0]); return r !== 0 && w.slice(1).every((y, i) => Math.sign(y - w[i]) === r); })),
    /** Kreuzprodukt */
    kreuz: ([a, b, c], [d, e, f]) => [b * f - c * e, c * d - a * f, a * e - b * d],
    /** Winkel in Grad zwischen zwei Vektoren, über Kreuz- und Skalarprodukt statt über den Kosinus; `spitz` nimmt den Winkel zwischen den Geraden */
    winkel: (a, b, spitz = false) => { const s = mal(a, b); return (Math.atan2(Math.hypot(...m.kreuz(a, b)), spitz ? Math.abs(s) : s) * 180) / Math.PI; },
    /** Ebene durch drei Punkte als [n₁, n₂, n₃, d] mit n·x = d, so gestreckt, dass die Komponente `i` den Wert `soll` hat */
    ebene(a, b, c, i = 0, soll = 1) { const n = m.kreuz(minus(b, a), minus(c, a)), k = soll / n[i]; return [...n, mal(n, a)].map((x) => rund(x * k)); },
    /** Abstand des Punktes p von der Ebene durch a, b, c: Volumen des Spats durch Grundfläche */
    abstand: (p, a, b, c) => { const n = m.kreuz(minus(b, a), minus(c, a)); return rund(Math.abs(mal(minus(p, a), n)) / Math.hypot(...n)); },
    /** Abstand des Punktes q von der Geraden durch p mit Richtung u: Parallelogramm durch Grundseite */
    abstandGerade: ([p, u], q) => rund(Math.hypot(...m.kreuz(minus(q, p), u)) / Math.hypot(...u)),
    /** Punkt der Ebene durch a, b, c, der p am nächsten liegt: Minimum der Entfernung, ohne Normalenvektor */
    fusspunkt(p, a, b, c) {
      const u = minus(b, a), v = minus(c, a), w = minus(p, a), [uu, uv, vv, uw, vw] = [mal(u, u), mal(u, v), mal(v, v), mal(u, w), mal(v, w)], D = uu * vv - uv * uv;
      const [r, s] = [(uw * vv - vw * uv) / D, (vw * uu - uw * uv) / D];
      return a.map((x, i) => rund(x + r * u[i] + s * v[i]));
    },
    /** Liegt q auf der Geraden durch p mit Richtung u? Abstand über das Kreuzprodukt, ohne Punktprobe. */
    liegtAuf: ([p, u], q) => Math.hypot(...m.kreuz(minus(q, p), u)) < 1e-9 * Math.hypot(...u),
    /** 0 identisch, 1 echt parallel, 2 schneiden sich, 3 windschief – über Kreuz- und Spatprodukt */
    lage([p, u], [q, v]) {
      const n = m.kreuz(u, v), d = minus(q, p);
      if (Math.hypot(...n) < 1e-9) return m.liegtAuf([p, u], q) ? 0 : 1;
      return Math.abs(mal(d, n)) < 1e-9 ? 2 : 3;
    },
    /** Parameter r und s der Stellen, an denen sich zwei nicht parallele Geraden am nächsten kommen, und der Punkt auf der ersten */
    naechste([p, u], [q, v]) {
      const n = m.kreuz(u, v), d = minus(q, p), nn = mal(n, n), r = mal(m.kreuz(d, v), n) / nn, s = mal(m.kreuz(d, u), n) / nn;
      return { r: rund(r), s: rund(s), punkt: p.map((x, i) => rund(x + r * u[i])) };
    },
    /** Bestimmtes Integral, numerisch */
    integral: (f, a, b) => simpson(f, a, b),
    /** Flächeninhalt zwischen Graph und x-Achse: zwischen den Nullstellen einzeln, jeweils der Betrag */
    flaeche(f, a, b) { const g = [a, ...m.nullstellen(f, a, b).filter((x) => x > a + 1e-6 && x < b - 1e-6), b]; return g.slice(1).reduce((n, x, i) => n + Math.abs(simpson(f, g[i], x)), 0); },
    /** Trefferzahl bei n unabhängigen Versuchen: P(X=0), …, P(X=n), Versuch für Versuch aufgebaut, ohne die Formel */
    kette(n, p) { let w = [1]; for (let i = 0; i < n; i++) w = [...w, 0].map((x, k) => x * (1 - p) + (w[k - 1] ?? 0) * p); return w; },
    /** Anzahl der Möglichkeiten, k von n Dingen zu ziehen, durch Aufschreiben aller Listen.
     *  Ohne `ordnung` zählt jede Auswahl nur einmal; `pred` prüft die Liste der Nummern 0 … n−1. */
    anzahl(n, k, { ordnung = true, zurueck = false, pred = () => true } = {}) {
      let z = 0;
      const geh = (l) => { if (l.length === k) { if (pred(l)) z++; return; } for (let i = ordnung || !l.length ? 0 : l.at(-1) + (zurueck ? 0 : 1); i < n; i++) if (!ordnung || zurueck || !l.includes(i)) geh([...l, i]); };
      geh([]);
      return z;
    },
    /** Wahrscheinlichkeit durch Auszählen aller Ziehungen */
    zaehle(kugeln, n, zurueck, pred) {
      let alle = 0, gut = 0;
      const geh = (z, idx) => { if (z.length === n) { alle++; if (pred(z)) gut++; return; } kugeln.forEach((k, i) => { if (zurueck || !idx.includes(i)) geh([...z, k], [...idx, i]); }); };
      geh([], []);
      return gut / alle;
    },
  };
  return m;
}
const terme = (feld) => feld.optionen.map((o) => lies(o.replace(/^\$|\$$/g, '')));
const nur = (l) => { const i = l.indexOf(true); if (i < 0 || l.lastIndexOf(true) !== i) throw new Error(`${l.filter(Boolean).length} passende Optionen statt genau einer`); return i; };
function gleichwertig(f, g, vars, tol = 1e-6) {
  return [0.31, 1.7, -0.83, 2.6, -1.9].every((x, i) => { const v = Object.fromEntries(vars.map((n, j) => [n, x + 0.37 * j * (i + 1)])); return Math.abs(f(v) - g(v)) < tol * Math.max(1, Math.abs(g(v))); });
}
