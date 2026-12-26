import test from 'node:test';
import assert from 'node:assert/strict';
import { SPRACHEN } from '../site.config.mjs';
import { UI, zaehle } from '../src/lib/ui.mjs';
import { nachStufe, suche } from '../src/lib/suche.mjs';
import { ordnen } from '../src/lib/ordnen.mjs';
import { formel, klartext, zeile } from '../src/lib/rich.mjs';
import { plot } from '../src/lib/plot.mjs';
import { schrift } from '../src/lib/schrift.mjs';
import { vorlesen } from '../src/lib/vorlesen.mjs';

const form = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, Array.isArray(v) ? v.length : (v.match(/\{\w+\}/g) ?? []).sort().join()]));
test('jede Sprache hat dieselben Texte und Platzhalter', () => { for (const l of SPRACHEN) { assert.deepEqual(form(UI[l]), form(UI.de), l); for (const v of Object.values(UI[l]).flat()) assert.ok(typeof v === 'string'); } });
test('Suche verzeiht Umlaute, Akzente und einen Tippfehler', () => {
  const e = [{ t: 'Änderungsraten' }, { t: 'Tangente', s: 'Berührpunkt' }, { t: 'Función raíz' }];
  for (const [q, t] of [['aenderung', 0], ['änderungsrate', 0], ['anderungs', 0], ['tangete', 1], ['beruehrpunkt', 1], ['funcion raiz', 2]]) assert.equal(suche(q, e)[0], e[t], q);
  assert.equal(suche('xyz', e).length, 0); assert.equal(suche('tangente raiz', e).length, 0);
});
test('Notation je Sprache', () => {
  const t = (l) => formel(r`\pt{P}{2.85}{20}`, l).match(/<annotation[^>]*>/) && formel(r`\pt{P}{2.85}{20}`, l).replace(/<math[\s\S]*?<\/math>/, '').replace(/<[^>]+>/g, '').replace(/[\s\u200b]/g, '');
  assert.equal(t('de'), 'P(2,85|20)'.replace('|', '∣')); assert.equal(t('es'), 'P(2,85;20)'); assert.equal(t('en'), 'P(2.85,20)');
});
test('neue Fächer brauchen nur Dateien; leere werden nicht angezeigt', () => {
  const m = { 'content/a/fach.mjs': { id: 'a', reihe: 2 }, 'content/a/s/stufe.mjs': { id: 's' }, 'content/a/s/themen/x.mjs': { id: 'x' }, 'content/b/fach.mjs': { id: 'b', reihe: 1 }, 'content/b/s/stufe.mjs': { id: 's' } };
  const f = ordnen(m); assert.deepEqual(f.map((x) => x.id), ['a']); assert.equal(f[0].stufen[0].themen[0].schluessel, 'a/s/x');
});
const r = String.raw;
test('Formeln in Beschriftungen haben einen Vorlesetext', () => {
  assert.equal(vorlesen(r`$f'(2)=$`, 'de'), 'f Strich von (2) gleich'); assert.equal(vorlesen(r`$\bed{B}{A}=$`, 'es'), 'P de B dado A igual a'); assert.equal(vorlesen(r`$2.5x^2$`, 'en'), '2.5x to the power of 2');
  assert.equal(vorlesen('Steigung', 'de'), undefined);
  assert.equal(vorlesen(r`$g\colon\ \vc{x}=\ve{2}{0}{5}+r\mul\ve{-1}{1.5}{3}$`, 'de'), 'g: Vektor x gleich Vektor (2; 0; 5) plus r mal Vektor (minus 1; 1,5; 3)');
  assert.equal(vorlesen(r`$\overrightarrow{AB}=$`, 'en'), 'vector AB equals'); assert.equal(vorlesen(r`$\pd{Q}{9}{1}{-4}$`, 'es'), 'Q (9; 1; menos 4)');
  assert.equal(klartext(r`$\pd{P}{1}{2.5}{3}$ $\ve{1}{2}{3}$`, 'es'), 'P(1; 2,5; 3) (1; 2; 3)');
});
test('Suche nach einer Klasse', () => {
  const stufen = [{ id: 'a', name: 'Klasse 11' }, { id: 'b', name: 'Klasse 12' }], grado = [{ id: 'a', name: 'Grado 11' }];
  assert.deepEqual(nachStufe('Klasse 12', stufen), { rest: '', stufen: ['b'] }); assert.deepEqual(nachStufe('tangente 12. klasse', stufen), { rest: 'tangente', stufen: ['b'] });
  assert.deepEqual(nachStufe('Klasse 13', stufen).stufen, []); assert.equal(nachStufe('Würfel 12', stufen).stufen, null);
  assert.equal(nachStufe('función de grado 3', grado).stufen, null); assert.deepEqual(nachStufe('grado 11', grado).stufen, ['a']);
});
test('Einzahl und Mehrzahl', () => { assert.deepEqual([0, 1, 2].map((n) => zaehle(UI.es.themenZahl, n)), ['0 temas', '1 tema', '2 temas']); });
test('Auch Formeln dürfen fett sein', () => { const h = zeile('Rot: $8$, **$24$**, **fett**.', 'de'); assert.ok(!h.includes('**')); assert.equal(h.match(/<strong>/g).length, 2); });

test('Einheiten bleiben bei ihrer Zahl', () => {
  assert.match(zeile('Das sind $8$ cm.', 'de'), /<span class="nb">.*<\/span> cm\.<\/span>$/);
  assert.match(zeile('$2.5$ m² Stoff', 'de'), /<\/span> m²<\/span> Stoff$/);
  assert.match(zeile('Bei $50$ km/h, also', 'de'), /<\/span> km\/h,<\/span> also$/);
  assert.match(zeile('Nimm 30 min und 5 cm², dann', 'de'), /30&nbsp;min und 5&nbsp;cm², dann/);
  assert.match(zeile('$3$ ha Wald', 'de'), /<\/span> ha<\/span> Wald$/);
  assert.match(zeile('Schneidet sie die $x$-Achse?', 'de'), /<\/span>-Achse\?<\/span>$/); assert.match(zeile('$32$, $40$… Vielfache', 'de'), /<\/span>…<\/span> Vielfache$/);
  // Auch an einer fetten Formel und in einem Bereich
  assert.match(zeile('Rot: **$48$**. Dann', 'de'), /^Rot: <span class="nb"><strong><span class="katex">.*<\/span><\/strong>\.<\/span> Dann$/);
  assert.match(zeile('**$48$** und **das $5$**, ja', 'de'), /^<strong><span class="katex">.*<\/strong> und <strong>das <span class="katex">.*<\/strong>, ja$/);
  assert.match(zeile('Klasse $20$–$40$ bedeutet', 'de'), /^Klasse <span class="nb"><span class="katex">.*<\/span>–<span class="katex">.*<\/span><\/span> bedeutet$/);
  // Lange Formel: Nur der letzte Block hängt an der Einheit, kein Block geht verloren, das MathML steht einmal da
  const bloecke = (h) => h.split('<span class="katex-base">').length - 1, zaehl = (h, x) => h.split(x).length - 1;
  for (const [text, nb] of [['$2+5=7$ cm', 1], ['(nur $2+5=7$)', 1], ['($2+5=7$)', 2], ['($2+5$ cm)', 2]]) {
    const h = zeile(text, 'de'), roh = zeile(text.replace(/[^$]*(\$.*\$).*/, '$1'), 'de');
    assert.equal(zaehl(h, '<span class="nb">'), nb, text); assert.equal(bloecke(h), bloecke(roh), text); assert.equal(zaehl(h, '<math'), 1, text); assert.equal(zaehl(h, '<span'), zaehl(h, '</span>'), text);
  }
  for (const x of ['$3$ mal', '$2$ sind', '$4$ mit', '$n$ geht', '$1$ kgV']) assert.ok(!zeile(x, 'de').includes('class="nb"'), x);
});
test('Beschriftungen: Buchstaben kursiv, Zahlen, Einheiten und Zeichen aufrecht', () => {
  assert.equal(schrift('+'), '<tspan>+</tspan>'); assert.equal(schrift('· 4'), '<tspan>⋅</tspan> <tspan>4</tspan>');
  assert.equal(schrift('12 cm'), '<tspan>12 cm</tspan>'); assert.equal(schrift('2a'), '<tspan>2</tspan>a'); assert.equal(schrift('sin α'), '<tspan>sin</tspan> α');
  assert.equal(schrift('D < 0'), 'D <tspan>&lt;</tspan> <tspan>0</tspan>'); assert.equal(schrift('A & B'), 'A <tspan>&amp;</tspan> B');
  assert.equal(schrift('C₁'), 'C<tspan class="hoch" dy="4">1</tspan>');
  assert.equal(schrift('x⁻²'), 'x<tspan class="hoch" dy="-5">−2</tspan>');
  assert.equal(schrift('x²+y'), 'x<tspan class="hoch" dy="-5">2</tspan><tspan dy="5">+</tspan>y'); // danach wieder auf der Grundlinie
  assert.equal(schrift('€'), '<tspan>€</tspan>'); assert.equal(schrift('f′'), 'f′');
  assert.match(plot({ x: [0, 1], y: [0, 1], kurven: [{ f: (x) => x }], achsen: ['t', 'f(t)'] }, 'de'), />f<tspan>\(<\/tspan>t<tspan>\)<\/tspan><\/text>/); // auch an den Achsen
});
