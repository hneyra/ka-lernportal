import test from 'node:test';
import assert from 'node:assert/strict';
import { karo, kette, lege, mauer, rechneKette, rechneMauer, stellentafel } from '../src/lib/karo.mjs';
import { baustein } from '../src/lib/rich.mjs';

/** Die Kästchen als Text, Zeile für Zeile; die Überträge bleiben weg */
const bild = (b) => { const g = lege(b), z = Array.from({ length: g.zeilen }, () => []); for (const c of g.zellen) if (!c.klein) z[c.y][c.x] = c.z; return z.map((r) => Array.from(r, (c) => c ?? ' ').join('')); };
const alt = (html) => html.match(/aria-label="([^"]*)"/)[1];

test('Schriftliche Rechnungen: jede Ziffer steht in der richtigen Spalte', () => {
  assert.deepEqual(bild({ plus: [2768, 1554] }), [' 2768', '+1554', ' 4322']);
  assert.deepEqual(bild({ minus: [500, 87] }), [' 500', '- 87', ' 413']);
  assert.deepEqual(bild({ mal: [376, 4] }), ['376·4', ' 1504']);
  assert.deepEqual(bild({ mal: [128, 43] }), ['128·43', '  512', '   384', '  5504']);
  assert.deepEqual(bild({ geteilt: [745, 5] }), [' 745:5=149', '-5', ' 24', '-20', '  45', ' -45', '   0']);
  assert.deepEqual(bild({ geteilt: [500, 3] }).slice(0, 1), [' 500:3=166R2']);
  assert.deepEqual(bild({ geteilt: [312, 6] }), [' 312:6=52', '-30', '  12', ' -12', '   0']); // erste Ziffer zu klein
  assert.deepEqual(bild({ geteilt: [824, 4] }).slice(0, 5), [' 824:4=206', '-8', ' 02', ' -0', '  24']); // Null im Ergebnis
});
test('Teilen stimmt für viele Zahlen, auch mit Rest', () => {
  for (let p = 1; p < 3000; p += 7) for (const q of [2, 3, 7, 9, 12]) { const g = lege({ geteilt: [p, q] }); assert.equal(g.ergebnis * q + g.rest, p); const [a, b] = g.schritte.at(-1); assert.equal(a - b, g.rest); assert.ok(g.schritte.every(([x, y]) => x - y >= 0 && x - y < q)); assert.ok(g.zellen.every((c) => c.x >= 0 && c.x < g.spalten)); }
});
test('Überträge, Lücken und falsche Ergebnisse', () => {
  assert.deepEqual(lege({ plus: [2768, 1554], ueber: true }).ueber, [1, 1, 1]); assert.deepEqual(lege({ plus: [99, 99, 99], ueber: true }).ueber, [2, 2]);
  assert.deepEqual(bild({ plus: [3546, 2578], luecken: [['A', 0, 2], ['B', 1, 1]] }), [' 3A46', '+25B8', ' 6124']);
  assert.throws(() => lege({ plus: [1, 2], falsch: 3 })); assert.throws(() => lege({ plus: [12, 34], luecken: [['A', 0, 2]] })); assert.throws(() => lege({ minus: [3, 5] }));
});
test('Ergänzen mit Übertrag und Stellentafel mit weniger Spalten', () => {
  assert.deepEqual(lege({ minus: [642, 275], ueber: true }).ueberStellen, [1, 2]); assert.deepEqual(lege({ minus: [500, 87], ueber: true }).ueberStellen, [1, 2]); assert.deepEqual(lege({ minus: [678, 245], ueber: true }).ueber, []);
  assert.equal(alt(karo({ minus: [572, 138], ueber: true }, 'de')), 'Rechnung in Kästchen: 572 minus 138 gleich 434. Überträge: Zehner 1.');
  assert.equal((stellentafel({ stellen: [407], plaetze: 4 }, 'de').match(/class="kopf"/g) ?? []).length, 4);
});
test('Vorlesetexte je Sprache; Lücken verraten nichts', () => {
  assert.equal(alt(karo({ plus: [35, 27], luecken: [['A', 0, 0]] }, 'de')), 'Rechnung in Kästchen: 3 (Kästchen A) plus 27 gleich 62.');
  assert.equal(alt(karo({ geteilt: [17, 5] }, 'en')), 'Calculation on squared paper: 17 divided by 5 equals 3 remainder 2. Steps: 17 minus 15.');
  assert.ok(!alt(karo({ mal: [21, 4], offen: true }, 'es')).includes('84'));
  assert.equal(alt(kette({ kette: [18, '· 5', '- 40'], luecken: { 2: 'A' } }, 'de')), 'Rechenkette: 18, mal 5, gleich Kästchen A, minus 40, gleich 50.');
  assert.equal(alt(karo({ plus: [6052, 879], ueber: true }, 'de')), 'Rechnung in Kästchen: 6052 plus 879 gleich 6931. Überträge: Zehner 1, Hunderter 1.');
  assert.equal(alt(karo({ mal: [128, 43] }, 'es')), 'Cuenta en cuadrícula: 128 por 43 igual a 5504. Líneas intermedias: 512 (una columna más a la izquierda), 384.');
  assert.equal(alt(stellentafel({ stellen: [305] }, 'en')), 'Place value table: 3 hundreds, 0 tens, 5 ones.');
  assert.match(karo({ mal: [21, 4] }, 'en'), />×</); assert.match(karo({ mal: [21, 4] }, 'de'), />·</);
});
test('Rechenkette: nur natürliche Zahlen', () => { assert.deepEqual(rechneKette([18, '· 5', '- 40', ': 10']), [18, 90, 50, 5]); assert.throws(() => rechneKette([7, ': 2'])); assert.throws(() => rechneKette([7, '- 9'])); assert.throws(() => rechneKette([7, 'x 9'])); });
test('Die Figuren sind über Bausteine erreichbar', () => { for (const b of [{ karo: { plus: [1, 2] } }, { mauer: [1, 2] }, { kette: [1, '+ 2'] }, { stellen: [12] }]) assert.match(baustein(b, 'de'), /^<figure class="bild mittel"><svg/); });
test('Zahlenmauer: jeder Stein ist die Summe der beiden darunter', () => {
  assert.deepEqual(rechneMauer([1, 2, 3, 4]), [[1, 2, 3, 4], [3, 5, 7], [8, 12], [20]]);
  const b = { mauer: [30, 45, 20], luecken: [['A', 1, 0]] };
  assert.equal(mauer(b, 'de').match(/aria-label="([^"]*)"/)[1], 'Zahlenmauer von unten nach oben: 30, 45, 20; Kästchen A, 65; 140.');
  assert.equal((mauer(b, 'es').match(/class="luecke"/g) ?? []).length, 1);
  assert.throws(() => rechneMauer([5])); assert.throws(() => mauer({ mauer: [1, 2], luecken: [['A', 1, 1]] }, 'de'));
});
