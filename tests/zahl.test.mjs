import test from 'node:test';
import assert from 'node:assert/strict';
import { deute, kuerzbar, pruefeMenge, pruefeVektor, pruefeZahl } from '../src/lib/zahl.mjs';

test('Komma, Punkt, Minus, Brüche und Prozent', () => {
  for (const [ein, aus] of [['2,85', 2.85], ['2.85', 2.85], ['-1,5', -1.5], ['−1.5', -1.5], [' x = 3 ', 3], ['3/4', 0.75], ['-1/3', -1 / 3], ['25 %', 0.25], [',5', 0.5], ['7,36 m', 7.36], ["f'(2)=12", 12], ['+4', 4]]) assert.deepEqual(deute(ein), [aus], ein);
});
test('Tausendertrennung wird nur als Möglichkeit gelesen', () => { assert.deepEqual(deute('1.125'), [1.125, 1125]); assert.deepEqual(deute('1.234,5'), [1234.5]); assert.deepEqual(deute('0,125'), [0.125]); });
test('Gemischte Zahlen', () => { assert.deepEqual(deute('2 3/4'), [2.75]); assert.deepEqual(deute('−1 1/2'), [-1.5]); assert.deepEqual(deute('1 250'), [1250]); assert.deepEqual(deute('23/4'), [5.75]); assert.equal(pruefeZahl('4 1/6', { wert: 25 / 6 }), 'ok');
  for (const [ein, aus] of [['2 3/4 m', 2.75], ['x = 2 3/4', 2.75], ['x=-2 3/4', -2.75], ['2 1/2 %', 0.025], ['2 5/4', 3.25], ['1 250/4', 312.5], ['12 / 4', 3], ['2 3 / 4', 2.75]]) assert.deepEqual(deute(ein), [aus], ein);
  assert.deepEqual(deute('2 3/0'), []); assert.deepEqual(['14/30', '7/15', '0,5', '4 2/6', '3'].map(kuerzbar), [true, false, false, true, false]);
});
test('Unsinn ist keine Zahl', () => { for (const x of ['abc', '1/2/3', '1,2,3', '--2', '1/0', '2x', '']) assert.deepEqual(deute(x), [], x); });
test('Rückmeldungen', () => {
  const f = { wert: 5.42, tol: 0.006, fallen: [4.17] };
  assert.equal(pruefeZahl('5,42', f), 'ok'); assert.equal(pruefeZahl('5.4', f), 'nah'); assert.equal(pruefeZahl('9', f), 'falsch'); assert.equal(pruefeZahl('', f), 'leer'); assert.equal(pruefeZahl('zwei', f), 'unlesbar');
  assert.deepEqual(pruefeZahl('4,17', f), { falle: 0 }); assert.equal(pruefeZahl('96 %', { wert: 96, prozent: true }), 'ok'); assert.equal(pruefeZahl('7', { wert: 7.36, tol: 0.006 }), 'falsch');
  const nahe = { wert: 1273.45, tol: 0.006, fallen: [1272] }; assert.equal(pruefeZahl('1273.4', nahe), 'nah'); assert.deepEqual(pruefeZahl('1272', nahe), { falle: 0 });
  const ganz = { wert: 609000, fallen: [609400] }; assert.equal(pruefeZahl('609 480', ganz), 'falsch'); assert.deepEqual(pruefeZahl('609.400', ganz), { falle: 0 }); assert.equal(pruefeZahl('609.000', ganz), 'ok'); // lauter ganze Zahlen: nur der genaue Wert ist die Falle
});
test('Einheit mitgeschrieben: nur die gefragte Einheit gilt', () => {
  const p = (text, wert, einheit, fallen = []) => pruefeZahl(text, { wert, einheit, fallen });
  for (const [text, wert, e] of [['200 g', 200, 'g'], ['3kg', 3, 'kg'], ['5 t', 5, 't'], ['750 ml', 750, 'ml'], ['2 L', 2, 'l'], ['35 min', 35, 'min'], ['360 s', 360, 's'], ['12 mm', 12, 'mm'], ['54 m²', 54, 'm²'], ['54 m2', 54, 'm²'], ['4 cm2', 4, 'cm²'], ['25 €', 25, '€'], ['1.250 ml', 1250, 'ml'], ['25', 25, '€']]) assert.equal(p(text, wert, e), 'ok', text);
  for (const [text, wert, e] of [['6000 cm', 6000, 'm'], ['6 km', 6000, 'm'], ['2 g', 2, 'kg'], ['35 h', 35, 'min'], ['54 m', 54, 'm²'], ['30 m²', 30, 'm'], ['54 m2', 54, 'm']]) assert.equal(p(text, wert, e), 'einheit', text);
  assert.equal(p('54 g', 54, ''), 'unlesbar'); assert.equal(p('54', 54, ''), 'ok'); assert.equal(p('2 h 35 min', 155, 'min'), 'unlesbar'); assert.deepEqual(p('235 min', 155, 'min', [235]), { falle: 0 });
  // Ohne Angabe bleibt es wie bisher: Eine Einheit wird gelesen, aber nicht verglichen
  assert.equal(pruefeZahl('7 cm', { wert: 7 }), 'ok'); assert.equal(pruefeZahl('200 g', { wert: 200 }), 'unlesbar');
});
test('Geld: Euro, Cent und die Schreibweisen von Kindern', () => {
  const p = (text, wert, einheit) => pruefeZahl(text, { wert, einheit });
  for (const x of ['3,05', '3.05 €', '€3.05', '3,05 Euro', '3 € 5 ct', '3 Euro und 5 Cent', '3 € 05', '€3 and 5 ct', '€3 05', '3 euros con 5 céntimos', '3,05 EUR']) assert.equal(p(x, 3.05, '€'), 'ok', x);
  for (const x of ['45', '45 ct', '45 Cent', '45c', '45 céntimos']) assert.equal(p(x, 45, 'ct'), 'ok', x);
  assert.equal(p('305 ct', 3.05, '€'), 'einheit'); assert.equal(p('3 €', 300, 'ct'), 'einheit'); assert.equal(p('3 € 50 ct', 3.05, '€'), 'falsch'); assert.equal(p('5 cm', 5, 'ct'), 'einheit'); assert.equal(p('5 €', 5, ''), 'unlesbar');
  assert.equal(p('3 € 5', 3.05, '€'), 'unlesbar'); assert.equal(p('3 € 5', 3.5, '€'), 'unlesbar'); assert.equal(p('€35 ct', 3.05, '€'), 'einheit'); assert.equal(p('3 5', 3.05, '€'), 'falsch');
  const k = (text) => pruefeZahl(text, { wert: 7.08, einheit: '€', komma: true }); // „Schreib 7 € und 8 ct mit Komma“
  assert.equal(k('7,08 €'), 'ok'); assert.equal(k('€7.08'), 'ok'); assert.equal(k('7 € 8 ct'), 'einheit'); assert.equal(k('7 € 08'), 'unlesbar');
});
test('Lösungsmenge ohne Reihenfolge, ohne Doppelte', () => {
  const f = { wert: [-3, 0, 3] };
  assert.equal(pruefeMenge(['3', '-3', '0'], f).status, 'ok'); assert.equal(pruefeMenge(['3', '3', '0'], f).status, 'falsch'); assert.deepEqual(pruefeMenge(['3', '-3', ''], f).offen, [0]); assert.equal(pruefeMenge(['', '', ''], f).status, 'leer');
});
test('Vektor: die Reihenfolge zählt, typische Fehler werden erkannt', () => {
  const v = { wert: [1.5, -2, 0], fallen: [[-1.5, 2, 0]] };
  assert.equal(pruefeVektor(['1,5', '-2', '0'], v).status, 'ok'); assert.equal(pruefeVektor(['-2', '1.5', '0'], v).status, 'falsch');
  assert.equal(pruefeVektor(['-3/2', '2', '0'], v).falle, 0); assert.equal(pruefeVektor(['', ' ', ''], v).status, 'leer');
  assert.deepEqual(pruefeVektor(['1.5', 'x', ''], v).einzeln, ['ok', 'unlesbar', 'leer']);
});
test('Punkt am Satzende', () => {
  const p = (text) => pruefeZahl(text, { wert: 1.07, einheit: 'm', fallen: [107] });
  for (const x of ['1,07.', '1.07.', '1,07 m.']) assert.equal(p(x), 'ok', x);
  assert.deepEqual(p('107.'), { falle: 0 }); assert.equal(p('107 cm.'), 'einheit');
  assert.equal(pruefeZahl('6.000.', { wert: 6000 }), 'ok');
});
