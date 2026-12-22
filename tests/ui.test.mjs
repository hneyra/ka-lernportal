import test from 'node:test';
import assert from 'node:assert/strict';
import { SPRACHEN } from '../site.config.mjs';
import { UI } from '../src/lib/ui.mjs';
import { suche } from '../src/lib/suche.mjs';
import { ordnen } from '../src/lib/ordnen.mjs';
import { formel, klartext } from '../src/lib/rich.mjs';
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
