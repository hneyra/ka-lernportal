#!/usr/bin/env node
/** Prüft die Inhalte: rechnet alle Antworten und alle Rechenschritte nach und vergleicht die drei Sprachen.
 *  Endet mit Fehlercode 1, sobald etwas nicht stimmt; `npm run build` läuft dann nicht weiter. */
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { SPRACHEN } from '../site.config.mjs';
import { baustein, klartext, waehle } from '../src/lib/rich.mjs';
import { pruefeZahl, pruefeMenge, pruefeVektor } from '../src/lib/zahl.mjs';
import { findeThema } from '../src/lib/ordnen.mjs';
import { schraeg, stelle } from '../src/lib/raum.mjs';
import { laden, WURZEL } from './lib/laden.mjs';
import { werkzeug } from './lib/mathe.mjs';
import { definitionen, lies, ohneLuecken, pruefeKette } from './lib/tex.mjs';
import { pruefeFigur } from './lib/figur.mjs';

const fehler = [], zahl = { themen: 0, aufgaben: 0, antworten: 0, begriff: 0, fallen: 0, ketten: 0, texte: 0 };
const melde = (wo, was) => fehler.push(`${wo}: ${was}`);
const gleich = (a, b, tol = 0) => Math.abs(a - b) <= tol + 1e-9 * Math.max(1, Math.abs(b));
const { faecher, dateien, module } = await laden();

// ---------------------------------------------------------------- Sprachen und Formeln
const istT = (b) => b && typeof b === 'object' && 'de' in b;
const FREMD = { es: /[ßäö]|(?<!\p{L})(der|die|das|und|ist|nicht|the|and|with)(?!\p{L})/iu, en: /[ßäöü¿¡ñáéíó]|(?<!\p{L})(der|das|und|ist|nicht|el|los|las|una|con)(?!\p{L})/iu, de: /[¿¡ñáíó]|(?<!\p{L})(el|los|una|con|the|and|with|of)(?!\p{L})/iu };
const zahlen = (s) => (s.replace(/(\d),(?=\d)/g, '$1.').match(/\d+(?:\.\d+)?/g) ?? []).sort().join(' ');
const formeln = (s) => [...s.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$]+)\$/g)].map((m) => m[1] ?? m[2]);
const alleFormeln = (b, l) => (b == null ? [] : typeof b === 'string' ? formeln(b) : istT(b) ? formeln(b[l] ?? '') : typeof b === 'object' ? Object.values(b).flatMap((x) => alleFormeln(x, l)) : []);
function gehe(b, wo, defs = {}) {
  if (b == null || typeof b === 'function' || typeof b === 'number' || typeof b === 'boolean') return;
  if (Array.isArray(b)) return b.forEach((x, i) => gehe(x, `${wo}[${i}]`, defs));
  if (typeof b === 'string' || istT(b)) {
    zahl.texte++;
    const s = Object.fromEntries(SPRACHEN.map((l) => [l, waehle(b, l)]));
    for (const l of SPRACHEN) {
      if (typeof s[l] !== 'string' || !s[l].trim()) { if (istT(b)) melde(wo, `Text fehlt in ${l}`); return; }
      try { baustein(b, l); } catch (e) { melde(wo, `${l}: ${e.message}`); }
      const wort = s[l].replace(/\$[^$]+\$/g, ' ').match(FREMD[l]);
      if (istT(b) && wort) melde(wo, `${l}: fremdes Wort „${wort[0]}“ in: ${s[l]}`);
      for (const f of formeln(s[l])) { const k = pruefeKette(f, defs); zahl.ketten += k.geprueft; k.fehler.forEach((x) => melde(wo, `${l}: Rechnung stimmt nicht: ${x}`)); }
    }
    for (const l of SPRACHEN.slice(1)) if (zahlen(s[l]) !== zahlen(s.de)) melde(wo, `andere Zahlen als in de: „${s.de}“ / „${s[l]}“`);
    return;
  }
  if (b.tabelle && /^\$[a-z]\$$/.test(b.tabelle[0][0])) for (const reihe of b.tabelle.slice(1)) { // Wertetabelle: f(x)-Zeile nachrechnen
    const kopf = typeof reihe[0] === 'string' && reihe[0].replace(/\$/g, ''), v = b.tabelle[0][0].replace(/\$/g, '');
    if (!kopf || !(defs[kopf[0]] || kopf.startsWith('\\Phi('))) continue;
    reihe.slice(1).forEach((z, i) => { zahl.ketten++; const w = lies(b.tabelle[0][i + 1].replace(/\$/g, ''))({}), soll = lies(kopf, defs)({ [v]: w }), rundet = z.match(/\\approx-?\d+(?:\.(\d+))?/), ist = lies(z.replace(/\$|\\approx/g, ''))({}); if (!gleich(ist, soll, rundet ? 0.5 * 10 ** -(rundet[1]?.length ?? 0) : kopf[0] === '\\' ? 5e-5 : 1e-5)) melde(wo, `Tabelle: ${kopf} bei ${v}=${w} ist ${soll}, nicht ${ist}`); });
  }
  if (b.tabelle && /^\$x$|^\$?x\s*[<>]|<\s*x/.test(String(b.tabelle[0][1]).replace(/\$/g, ''))) for (const reihe of b.tabelle.slice(1)) { // Vorzeichentabelle: Köpfe „x<1“, „1<x<3“
    const kopf = typeof reihe[0] === 'string' && reihe[0].replace(/\$/g, '');
    if (!kopf || !defs[kopf[0]]) continue;
    reihe.slice(1).forEach((z, i) => {
      zahl.ketten++;
      const k = b.tabelle[0][i + 1].replace(/\$/g, ''), [, a] = k.match(/^(-?[\d.]+)<x/) ?? k.match(/^x>(-?[\d.]+)/) ?? [], [, c] = k.match(/x<(-?[\d.]+)$/) ?? [];
      const [von, bis] = [a === undefined ? Number(c) - 20 : Number(a), c === undefined ? Number(a) + 20 : Number(c)], f = lies(kopf, defs), soll = z.includes('+') ? 1 : -1;
      for (let j = 1; j < 40; j++) if (Math.sign(f({ x: von + ((bis - von) * j) / 40 })) !== soll) { melde(wo, `Vorzeichentabelle: ${kopf} hat für ${k} nicht überall das Zeichen ${z}`); break; }
    });
  }
  if (b.tabelle) for (const reihe of b.tabelle.slice(1)) if (/^\$P\([A-Z]=[a-z]\)\$$/.test(reihe[0]) && !reihe.includes('?')) { // Verteilung: Summe 1
    zahl.ketten++; const summe = reihe.slice(1).reduce((n, z) => n + lies(z.replace(/\$/g, ''))({}), 0); if (!gleich(summe, 1)) melde(wo, `Verteilung: Summe ${summe} statt 1`);
  }
  if (b.tabelle && b.tabelle[0].slice(1).every((x) => /^\$\d+°\$$/.test(x))) for (const reihe of b.tabelle.slice(1)) reihe.slice(1).forEach((z, i) => { // Grad oben, Bogenmaß darunter
    if (typeof z !== 'string' || !z.includes('\\pi')) return;
    zahl.ketten++; const [grad, bogen] = [b.tabelle[0][i + 1], z].map((x) => lies(x.replace(/\$/g, ''))({})); if (!gleich((grad * Math.PI) / 180, bogen)) melde(wo, `Tabelle: ${grad}° ist im Bogenmaß nicht ${z}`);
  });
  if (b.tafel) { // Vierfeldertafel: vollständige Zeilen und Spalten müssen aufgehen
    const z = b.tafel.slice(1).map((reihe) => reihe.slice(1)), spalten = z[0].map((_, i) => z.map((reihe) => reihe[i]));
    for (const linie of [...z, ...spalten]) {
      if (linie.some((x) => typeof x !== 'string' || !/^\$(\\pz\{)?[\d.]+\}?\$$/.test(x))) continue;
      const [x, y, sum] = linie.map((v) => Number(v.match(/[\d.]+/)[0])); zahl.ketten++;
      if (!gleich(x + y, sum)) melde(wo, `Tafel: ${x} + ${y} ist nicht ${sum}`);
    }
  }
  if (b.baum) { // Baumdiagramm: Die Äste an jedem Knoten ergeben zusammen 1
    const p = (x) => { const [z, n = 1] = String(x).split('/').map(Number); return z / n; };
    for (const knoten of [b.baum, ...b.baum.map((a) => a.dann)]) { zahl.ketten++; const summe = knoten.reduce((n, a) => n + p(a.p), 0); if (!gleich(summe, 1)) melde(wo, `Baumdiagramm: Äste ergeben ${summe} statt 1`); }
  }
  if (b.verteilung) {
    zahl.ketten++; const { werte, e } = b.verteilung, summe = werte.reduce((n, w) => n + w[1], 0), mitte = werte.reduce((n, w) => n + w[0] * w[1], 0);
    if (!gleich(summe, 1) || (e !== undefined && !gleich(e, mitte))) melde(wo, `Verteilung im Bild: Summe ${summe}, Erwartungswert ${mitte}`);
  }
  if (b.binomial) { const { n, p, an = [] } = b.binomial; zahl.ketten++; if (!(Number.isInteger(n) && n > 0 && n <= 60 && p > 0 && p < 1 && an.every((k) => Number.isInteger(k) && k >= 0 && k <= n))) melde(wo, 'Histogramm: n, p oder an ungültig'); }
  const plots = [b.plot, ...(b.stapel ?? [])].filter(Boolean);
  for (const p of plots) {
    for (const q of p.flaechen ?? []) { zahl.ketten++; if (!(q.von < q.bis && q.von >= p.x[0] && q.bis <= p.x[1])) melde(wo, 'Fläche liegt nicht im Bild'); }
    for (const [x, z] of p.zeichen ?? []) { zahl.ketten++; if (Math.sign(p.kurven[0].f(x)) !== (z === '+' ? 1 : -1)) melde(wo, `Vorzeichen im Bild: bei x=${x} steht ${z}`); }
  }
  if (b.stapel && !b.alt) melde(wo, 'Stapel ohne alt-Text');
  if (b.stapel?.some((p) => String(p.x) !== String(b.stapel[0].x))) melde(wo, 'Stapel: verschiedene x-Achsen');
  if (b.folge) b.stapel.slice(1).forEach((p, i) => { // Jede Kurve ist die Ableitung der Kurve darüber
    zahl.ketten++; const { d } = werkzeug({}), oben = b.stapel[i].kurven[0], [von, bis] = [oben.von ?? p.x[0], oben.bis ?? p.x[1]];
    for (let j = 1; j < 30; j++) { const x = von + ((bis - von) * (j + 0.137)) / 31, [ist, soll] = [p.kurven[0].f(x), d(oben.f)(x)]; if (!gleich(ist, soll, 1e-4)) { melde(wo, `Stapel: Bild ${i + 2} ist bei x=${x.toFixed(2)} nicht die Ableitung (${ist} statt ${soll})`); break; } }
  });
  for (const q of b.raum?.punkte ?? []) if (q.auf !== undefined) { // Schrägbild: Der Punkt liegt auf der gezeichneten Geraden
    zahl.ketten++; const { p, u, von, bis } = b.raum.geraden[q.auf], i = u.findIndex(Boolean), k = (q.p[i] - p[i]) / u[i];
    if (!stelle(p, u, k).every((x, j) => gleich(x, q.p[j])) || k < von || k > bis) melde(wo, `Schrägbild: ${JSON.stringify(q.p)} liegt nicht auf Gerade ${q.auf}`);
  }
  for (const g of [...(b.raum?.geraden ?? []).map((g) => g.u), ...[...(b.raum?.vektoren ?? []), ...(b.raum?.strecken ?? [])].map((v) => v.nach.map((x, i) => x - v.von[i]))]) { // in Blickrichtung wäre die Gerade im Bild nur ein Punkt
    zahl.ketten++; if (Math.hypot(...schraeg(g)) < 0.25 * Math.hypot(...g)) melde(wo, `Schrägbild: Richtung ${JSON.stringify(g)} erscheint fast als Punkt`);
  }
  for (const f of b.raum?.flaechen ?? []) { // Schrägbild: Alle Ecken eines Vielecks liegen in einer Ebene
    zahl.ketten++; const [p, q, s, ...rest] = f.ecken, { abstand } = werkzeug({});
    if (rest.some((x) => !gleich(abstand(x, p, q, s), 0))) melde(wo, 'Schrägbild: Die Fläche ist nicht eben');
  }
  if (b.figur) { zahl.ketten++; pruefeFigur(b.figur).forEach((x) => melde(wo, `Figur: ${x}`)); if (!b.alt) melde(wo, 'Figur ohne alt-Text'); }
  if (b.karo || b.kette || b.mauer || b.stellen) { zahl.ketten++; for (const l of SPRACHEN) try { baustein(b, l); } catch (e) { melde(wo, `Rechnung im Bild: ${e.message}`); break; } } // rechnet selbst, siehe src/lib/karo.mjs
  if (b.aufgabe) defs = definitionen(alleFormeln(b, 'de'), alleFormeln(b.aufgabe, 'de')); // Aufgabe oder Beispiel: eigene Funktionen
  for (const [k, v] of Object.entries(b)) if (!['id', 'farbe', 'bereich', 'vorher', 'werkzeug', 'stil', 'lage', 'typ', 'quelle', 'datei', 'themen', 'schluessel', 'slug', 'plot', 'stapel', 'baum', 'rad', 'verteilung', 'binomial', 'raum', 'figur', 'karo', 'kette', 'mauer', 'stellen', 'luecken', 'punkt', 'einheit', 'n', 'p'].includes(k)) gehe(v, `${wo}.${k}`, defs);
}

// ---------------------------------------------------------------- Aufgaben
function pruefeFeld(f, wo, loesung) {
  zahl.antworten++;
  const m = werkzeug(f);
  if (f.pruef === 'begriff') { zahl.begriff++; if (f.typ !== 'wahl') melde(wo, '„begriff“ geht nur bei Auswahlfragen'); }
  else {
    let soll;
    try { soll = f.pruef(m); } catch (e) { return melde(wo, `pruef: ${e.message}`); }
    if (f.typ === 'zahl' && !gleich(f.wert, soll, f.tol)) melde(wo, `Antwort ${f.wert}, nachgerechnet ${soll}`);
    if (f.typ === 'wahl' && f.richtig !== soll) melde(wo, `richtige Option ${f.richtig}, nachgerechnet ${soll}`);
    if (f.typ === 'vektor' && !(soll?.length === 3 && f.wert.length === 3 && f.wert.every((x, i) => gleich(x, soll[i], f.tol)))) melde(wo, `Antwort ${f.wert}, nachgerechnet ${soll}`);
    if (f.typ === 'menge' && !(Array.isArray(soll) && soll.length === f.wert.length && [...soll].sort((a, b) => a - b).every((x, i) => gleich([...f.wert].sort((a, b) => a - b)[i], x, f.tol)))) melde(wo, `Antwort ${f.wert}, nachgerechnet ${soll}`);
  }
  if (f.typ === 'menge' && f.fallen) melde(wo, '„fallen“ zeigt die Seite bei einer Menge nie an, dafür gibt es „fehlt“');
  for (const [w, , weg] of f.fallen ?? []) if (weg) { // [Wert, Hinweis, Rechenweg]: Führt der beschriebene Fehler wirklich zu diesem Wert?
    zahl.fallen++;
    const ist = [weg(m)].flat(), soll = [w].flat();
    if (ist.length !== soll.length || !soll.every((x, i) => gleich(x, ist[i], 0.5 * 10 ** -(String(x).split('.')[1]?.length ?? 9)))) melde(wo, `Falle ${w}: Der beschriebene Fehler ergibt ${ist}`);
  }
  if (f.typ === 'wahl') {
    if (!f.optionen[f.richtig]) melde(wo, 'richtige Option fehlt');
    if (f.warum && (f.warum.length !== f.optionen.length || f.warum[f.richtig] !== null)) melde(wo, '„warum“ passt nicht zu den Optionen');
    for (const l of SPRACHEN) if (new Set(f.optionen.map((o) => waehle(o, l))).size !== f.optionen.length) melde(wo, `${l}: doppelte Option`);
    return;
  }
  if (f.typ === 'vektor') {
    const p = { ...f, fallen: (f.fallen ?? []).map((x) => x[0]) }, w = f.wert.map(String);
    if (pruefeVektor(w, p).status !== 'ok' || pruefeVektor(w.map((x) => x.replace('.', ',')), p).status !== 'ok') melde(wo, 'die eigene Antwort wird nicht angenommen');
    p.fallen.forEach((x, i) => { const e = pruefeVektor(x.map(String), p); if (e.status === 'ok' || e.falle !== i) melde(wo, `Falle ${x} wird nicht erkannt`); });
    if (!loesung.includes(`{${w.join('}{')}}`)) melde(wo, `Antwort ${w} steht nicht in der Lösung`);
    return;
  }
  if (f.typ === 'zahl') {
    const p = { ...f, fallen: (f.fallen ?? []).map((x) => x[0]) };
    const erg = (w, komma) => pruefeZahl(komma ? String(w).replace('.', ',') : String(w), p);
    if (erg(f.wert) !== 'ok' || erg(f.wert, true) !== 'ok') melde(wo, 'die eigene Antwort wird nicht angenommen');
    p.fallen.forEach((w, i) => { const e = erg(w); if (e?.falle !== i) melde(wo, `Falle ${w} wird als ${JSON.stringify(e)} erkannt`); });
  } else if (pruefeMenge(f.wert.map(String).reverse(), f).status !== 'ok') melde(wo, 'die eigene Antwort wird nicht angenommen');
  // Die Antwort muss in der Lösung stehen (Zahl oder gekürzter Bruch)
  for (const w of [f.wert].flat()) {
    const bruch = f.zeige?.match(/-?\\frac\{?(\d+?)\}?\{?(\d+)\}?/);
    const da = bruch ? new RegExp(String.raw`\\frac\{?${bruch[1]}\}?\{?${bruch[2]}\}?`).test(loesung)
      : new RegExp(`(^|[^\\d.])${String(Math.abs(w)).replace('.', '\\.')}(${Number.isInteger(w) ? '\\.0+' : '0+'})?(?![\\d]|\\.\\d)`).test(loesung) || (f.typ === 'menge' && gleich(w, 0));
    if (!da) melde(wo, `Antwort ${w} steht nicht in der Lösung`);
  }
}

const slugs = new Set(), hinweise = [];
const pruefeSlug = (slug, ebene, wo) => { for (const l of SPRACHEN) { const k = `${l}/${ebene}/${slug?.[l]}`; if (!/^[a-z0-9-]+$/.test(slug?.[l] ?? '')) melde(wo, `slug ${l} ungültig`); if (slugs.has(k)) melde(wo, `slug doppelt: ${k}`); slugs.add(k); } };
for (const f of faecher) {
  pruefeSlug(f.slug, '', f.id); gehe(f.titel, f.id); gehe(f.kurz, f.id);
  for (const st of f.stufen) {
    pruefeSlug(st.slug, f.id, st.id); gehe(st.titel, st.id); gehe(st.kurz, st.id); gehe(st.bereiche, st.id);
    const ids = new Set(st.themen.map((x) => x.id)), bereiche = new Set(st.bereiche.map((b) => b.id));
    if (ids.size !== st.themen.length) melde(st.id, 'Themen-id doppelt');
    st.alleHefte.forEach((h) => { gehe(h.titel, `Heft ${h.id}`); h.kapitel.forEach((k) => { gehe(k.titel, `Heft ${h.id}.${k.nr}`); k.themen.forEach((x) => findeThema(f, st, x) || melde(`Heft ${h.id}.${k.nr}`, `unbekanntes Thema ${x}`)); if ((k.s === null) !== (h.seiten === null)) melde(`Heft ${h.id}.${k.nr}`, 'Seitenzahlen nur teilweise eingetragen'); else if (h.seiten !== null && !(k.s >= 1 && k.s <= h.seiten)) melde(`Heft ${h.id}.${k.nr}`, 'Seite außerhalb'); }); if (h.seiten === null) hinweise.push(`Heft ${h.id}: Seitenzahlen fehlen noch, es wird nicht angezeigt (npm run sync nennt sie).`); });
    for (const th of st.themen) {
      const wo = `${f.id}/${st.id}/${th.id}`;
      zahl.themen++;
      pruefeSlug(th.slug, `${f.id}/${st.id}`, wo); gehe(th, wo);
      if (!bereiche.has(th.bereich)) melde(wo, `unbekannter Bereich ${th.bereich}`);
      th.vorher.forEach((v) => findeThema(f, st, v) || melde(wo, `unbekanntes Vorthema ${v}`));
      for (const teil of ['merke', 'fehler', 'aufgaben']) if (!th[teil]?.length) melde(wo, `${teil} fehlt`);
      if (new Set(th.aufgaben.map((a) => a.id)).size !== th.aufgaben.length) melde(wo, 'Aufgaben-id doppelt');
      if (th.beispiel.bild) for (const l of SPRACHEN) baustein(th.beispiel.bild, l);
      for (const a of th.aufgaben) {
        const w = `${wo}/${a.id}`;
        zahl.aufgaben++;
        if (![1, 2, 3].includes(a.niveau) || !(a.punkte > 0) || typeof a.rechner !== 'boolean') melde(w, 'niveau, punkte oder rechner fehlt');
        if (!a.felder?.length || !a.tipp || a.schritte?.length < 1) melde(w, 'Feld, Tipp oder Lösung fehlt');
        const loesung = ohneLuecken(JSON.stringify(a.schritte.map((x) => x.text)).replaceAll('\\\\', '\\'));
        a.felder.forEach((x, i) => pruefeFeld(x, `${w}#${i + 1}`, loesung));
      }
    }
  }
}
for (const [d, m] of Object.entries(module)) if (d.includes('/themen/') && !d.endsWith(`/${m.id}.mjs`)) melde(d, `Dateiname und id (${m.id}) sind verschieden`);

// ---------------------------------------------------------------- mitgelieferte KaTeX-Dateien passen zum Paket
const v = JSON.parse(readFileSync(join(WURZEL, 'node_modules/katex/package.json'))).version;
if (!readFileSync(join(WURZEL, 'src/assets/katex/VERSION'), 'utf8').startsWith(v)) melde('src/assets/katex', `Version passt nicht zu katex ${v}; npm run vendor ausführen`);

// ---------------------------------------------------------------- Kontrast der Themenfarben (WCAG AA)
const css = readFileSync(join(WURZEL, 'src/styles/farben.css'), 'utf8');
const lum = (h) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const kontrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const misch = (a, b, p) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * p + parseInt(b.slice(i, i + 2), 16) * (1 - p)).toString(16).padStart(2, '0')).join('');
for (const [modus, block] of [['hell', css.split('/* dunkel */')[0]], ['dunkel', css.split('/* dunkel */')[1]]]) {
  const w = Object.fromEntries([...block.matchAll(/--([\w-]+):\s*(#[0-9A-Fa-f]{6})/g)].map((m) => [m[1], m[2]]));
  const paar = (n, a, b, min = 4.5) => { const k = kontrast(a, b); if (k < min) melde(`Farbe ${modus}`, `${n}: Kontrast ${k.toFixed(2)} < ${min}`); };
  for (const g of ['grund', 'karte']) { paar(`tinte/${g}`, w.tinte, w[g]); paar(`leise/${g}`, w.leise, w[g]); paar(`gut/${g}`, w.gut, w[g]); paar(`schlecht/${g}`, w.schlecht, w[g]); }
  for (const [n, c] of Object.entries(w).filter(([n]) => n.startsWith('t-'))) {
    for (const g of ['grund', 'karte']) paar(`${n}/${g}`, c, w[g]);
    paar(`${n}/tönung`, c, misch(c, w.karte, 0.1)); paar(`tinte/${n}-tönung`, w.tinte, misch(c, w.karte, 0.1)); paar(`aufFarbe/${n}`, w['auf-farbe'], c);
    // Zweifarbige Bilder: Schrift bleibt auf beiden Flächen lesbar; im dunklen Design trennt die Helligkeit die zwei Farben
    const [eins, zwei] = [['flaeche', c], ['flaeche-sek', w[/pink|rot/.test(n) ? 't-indigo' : 't-pink']]].map(([k, f]) => misch(f, w.karte, Number(block.match(new RegExp(`--${k}: (\\d+)%`))[1]) / 100));
    paar(`tinte/${n}-fläche`, w.tinte, eins); paar(`tinte/${n}-fläche 2`, w.tinte, zwei); if (modus === 'dunkel') paar(`${n}: Fläche 1/Fläche 2`, eins, zwei, 1.7);
  }
  for (const th of faecher.flatMap((f) => f.stufen).flatMap((s) => s.themen)) if (!w[`t-${th.farbe}`]) melde(th.id, `Farbe ${th.farbe} fehlt (${modus})`);
}

if (fehler.length) { console.error(`\n${fehler.length} Fehler:\n- ${fehler.join('\n- ')}\n`); process.exit(1); }
for (const h of hinweise) console.log(`Hinweis: ${h}`);
console.log(`Inhalt geprüft: ${zahl.themen} Themen, ${zahl.aufgaben} Aufgaben, ${zahl.antworten} Antworten (${zahl.antworten - zahl.begriff} nachgerechnet, ${zahl.begriff} Verständnisfragen), ${zahl.fallen} typische Fehler, ${zahl.ketten} Rechenschritte nachgerechnet, ${zahl.texte} Texte in ${SPRACHEN.length} Sprachen verglichen, Farbkontraste AA.`);
