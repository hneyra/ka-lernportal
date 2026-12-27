import test from 'node:test';
import assert from 'node:assert/strict';
import { definitionen, pruefeKette, ohneLuecken } from '../scripts/lib/tex.mjs';
import { werkzeug } from '../scripts/lib/mathe.mjs';
import { raum, schraeg } from '../src/lib/raum.mjs';
import { ebene, kumuliert, zahlengerade } from '../content/helfer.mjs';
import { findeThema, ordnen } from '../src/lib/ordnen.mjs';
import { vorlesen } from '../src/lib/vorlesen.mjs';
import { baustein, klartext, zeile } from '../src/lib/rich.mjs';
import { pruefeFigur } from '../scripts/lib/figur.mjs';

const r = String.raw;
const pruefe = (tex, defs = []) => { const e = pruefeKette(tex, definitionen(defs)); return [e.geprueft > 0, e.fehler.length]; };

test('Umkehrfunktion: Der Definitionsbereich aus der Aufgabe entscheidet über den Zweig', () => {
  const f = r`f(x)=x^2-6x+11`, mit = (bereich, tex) => pruefeKette(tex, definitionen([f, bereich], [f, bereich])).fehler.length;
  for (const links of [r`\ivbis{3}`, r`x\le3`, r`\iv{-2}{3}`]) assert.deepEqual([mit(links, r`f^{-1}(x)=3-\sqrt{x-2}`), mit(links, r`f^{-1}(x)=3+\sqrt{x-2}`)], [0, 1], links);
  for (const rechts of [r`\ivab{3}`, r`x\ge3`]) assert.deepEqual([mit(rechts, r`f^{-1}(x)=3+\sqrt{x-2}`), mit(rechts, r`f^{-1}(x)=3-\sqrt{x-2}`)], [0, 1], rechts);
});
test('Tangens und Winkel werden in Grad nachgerechnet', () => {
  assert.deepEqual(pruefe(r`240\mal\tan35°\approx168`), [true, 0]);
  assert.deepEqual(pruefe(r`240\mal\tan35°\approx138`), [true, 1]);
  assert.deepEqual(pruefe(r`\alpha=\tan^{-1}(0.375)\approx20.6°`), [true, 0]);
  assert.deepEqual(pruefe(r`\alpha=\tan^{-1}(0.375)\approx0.36°`), [true, 1]);
});
test('Sinus und Kosinus rechnen in Grad', () => {
  assert.deepEqual(pruefe(r`\cos^{-1}\left(\frac{12}{13\mal1}\right)\approx22.6°`), [true, 0]);
  assert.deepEqual(pruefe(r`\cos^{-1}\left(\frac{12}{13\mal1}\right)\approx67.4°`), [true, 1]);
  assert.deepEqual(pruefe(r`\sin^{-1}\left(\frac{54}{9\mul\sqrt{41}}\right)\approx69.6°`), [true, 0]);
  assert.deepEqual(pruefe(r`2\mul\sin30°=1`), [true, 0]);
});
test('Skalarprodukt und Betrag eines Vektors sind Zahlen', () => {
  assert.deepEqual(pruefe(r`\ve{2}{3}{6}\cdot\ve{4}{0}{3}=2\mal4+3\mal0+6\mal3=26`), [true, 0]);
  assert.deepEqual(pruefe(r`\ve{2}{-3}{6}\cdot\ve{4}{1}{3}=29`), [true, 1]);
  assert.deepEqual(pruefe(r`|\ve{2}{-3}{6}|=7`), [true, 0]);
  assert.deepEqual(pruefe(r`\left|\ve{2}{3}{6}\right|=11`), [true, 1]);
  assert.deepEqual(pruefe(r`\ve{2}{3}{6}\mal\ve{4}{0}{3}=26`), [true, 1]); // im Englischen wäre \mal das Kreuzprodukt
  assert.deepEqual(pruefe(r`\ve{1}{2}{3}+2\mul\ve{4}{0}{-1}=\ve{9}{2}{1}`), [true, 0]);
});
test('Winkel, Ebene und Abstand auf unabhängigem Weg', () => {
  const m = werkzeug({}), [a, b, c] = [[6, 0, 0], [0, 4, 0], [0, 0, 2]];
  assert.deepEqual(m.ebene(a, b, c, 0, 2), [2, 3, 6, 12]);
  assert.equal(m.abstand([1, 2, 3], a, b, c), 2);
  assert.ok(Math.abs(m.winkel([1, 0, 0], [-1, 1, 0]) - 135) < 1e-9 && Math.abs(m.winkel([1, 0, 0], [-1, 1, 0], true) - 45) < 1e-9);
  assert.equal(ebene('E', [2, -1, 0], 5), 'E\\colon\\ 2x_1-x_2=5');
  assert.equal(kumuliert(20, 0.5)(13), '0.9423');
});
test('Schrägbild mit Fläche und gröberer Teilung', () => {
  const b = { achsen: [4, 4, 4], flaechen: [{ ecken: [[4, 0, 0], [0, 4, 0], [0, 0, 4]] }], strecken: [{ von: [4, 0, 0], nach: [0, 4, 0] }] };
  const ein = raum(b, 'de'), zwei = raum({ ...b, schritt: 2 }, 'de');
  assert.match(ein, /class="flaeche "/); assert.match(ein, />1<\/text>/); assert.match(zwei, />2<\/text>/);
  assert.ok(zwei.match(/viewBox="0 0 ([\d.]+)/)[1] * 1 < ein.match(/viewBox="0 0 ([\d.]+)/)[1] * 1);
});
test('Umkehrfunktionen werden durch Einsetzen geprüft, nur im Wertebereich', () => {
  const f = [r`f(x)=\sqrt{2x-8}+3`];
  assert.deepEqual(pruefe(r`f^{-1}(x)=0.5\mul(x-3)^2+4`, f), [true, 0]);
  assert.deepEqual(pruefe(r`f^{-1}(x)=0.5\mul(x+3)^2+4`, f), [true, 1]);
  assert.deepEqual(pruefe(r`f^{-1}(x)=3+\sqrt{x-2}`, [r`f(x)=x^2-6x+11`]), [true, 0]);
  assert.deepEqual(pruefe(r`f^{-1}(x)=\frac{1}{4x-10}`, [r`f(x)=4x-10`]), [true, 1]);
});
test('Die Lösung nach ⇒ muss die Gleichung davor erfüllen', () => {
  assert.deepEqual(pruefe(r`9x+24=-16x+124\RA x=4`), [true, 0]);
  assert.deepEqual(pruefe(r`9x+24=-16x+120\RA x=4`), [true, 1]);
});
test('Hefte ohne Seitenzahlen sind nur Quelle', () => {
  const k = (s) => [{ nr: 1, s, themen: ['x'] }], hefte = [{ id: '1', seiten: 8, kapitel: k(4) }, { id: '2', seiten: null, kapitel: k(null) }];
  const [st] = ordnen({ 'content/a/fach.mjs': { id: 'a' }, 'content/a/s/stufe.mjs': { id: 's' }, 'content/a/s/hefte.mjs': hefte, 'content/a/s/themen/x.mjs': { id: 'x' } })[0].stufen;
  assert.deepEqual(st.hefte.map((h) => h.id), ['1']); assert.deepEqual(st.alleHefte.map((h) => h.id), ['1', '2']);
});
test('Vorlesetext: Periode, Klammern und Auslassung', () => { assert.equal(vorlesen(r`$0.5\overline{3}$`, 'de'), '0,5 Periode 3'); assert.equal(vorlesen(r`$0.\overline{24}$`, 'en'), '0 point recurring 24'); assert.equal(vorlesen(r`$\left(1+2\right)\mal3,\ \dots$`, 'es'), '(1 más 2) por 3, y así sucesivamente'); });
test('Teilen mit Rest und Lücken', () => {
  assert.deepEqual(pruefe(String.raw`14\geteilt4=3\rest2`), [true, 0]); assert.deepEqual(pruefe(String.raw`14\geteilt4=3\rest3`), [true, 1]); assert.deepEqual(pruefe(String.raw`14\geteilt4=2\rest6`), [true, 1]);
  for (const x of [r`3\rest1=14\geteilt4`, r`14\geteilt4=3\rest{1}`, r`14\geteilt4=3\rest2=4`]) assert.deepEqual(pruefe(x), [true, 1], x); // nicht lesbar heißt nicht geprüft
  assert.deepEqual(pruefe(r`33\geteilt5=A\rest B`), [false, 0]);
  assert.equal(vorlesen(String.raw`$14\geteilt4=3\rest2$`, 'de'), '14 geteilt durch 4 gleich 3 Rest 2'); assert.equal(vorlesen(String.raw`$7\mal\square=49$`, 'es'), '7 por casilla igual a 49');
});
test('Vorlesetext: Betrag und Vektor', () => { assert.equal(vorlesen(r`Wie groß ist $|\vc{v}|$?`, 'de'), 'Wie groß ist Betrag von Vektor v?'); });
test('Vorlesetext für die Umkehrfunktion', () => {
  for (const l of ['de', 'es', 'en']) { const v = vorlesen(r`$f^{-1}(x)=$`, l); assert.ok(v && !/[\\^{}$]/.test(v), v); }
});
test('Das Eurozeichen bleibt in derselben Zeile wie der Betrag', () => {
  assert.match(zeile('Du bekommst $12$ €; sonst nichts.', 'de'), /<span class="nb">.*<\/span> €;<\/span> sonst/);
  assert.match(zeile('You get €$12$, otherwise nothing.', 'en'), /<span class="nb">€.*<\/span>,<\/span> otherwise/);
});
test('Vorwissen und Hefte dürfen auf eine andere Stufe desselben Fachs verweisen', () => {
  const stufe = (id, ...themen) => ({ id, themen: themen.map((x) => ({ id: x, wo: id })) });
  const elf = stufe('klasse-11', 'tangente', 'geraden'), zwoelf = stufe('klasse-12', 'tangente'), fach = { stufen: [elf, zwoelf] };
  assert.equal(findeThema(fach, zwoelf, 'tangente').wo, 'klasse-12');
  assert.equal(findeThema(fach, zwoelf, 'klasse-11/tangente').wo, 'klasse-11');
  assert.equal(findeThema(fach, zwoelf, 'geraden'), undefined);
  assert.equal(findeThema(fach, zwoelf, 'klasse-13/tangente'), undefined);
});
test('Vektoren werden in jeder Komponente nachgerechnet', () => {
  const k = (x) => pruefeKette(x).fehler.length;
  assert.equal(k(String.raw`\ve{1}{0}{2}+3\mul\ve{2}{5}{-1}=\ve{7}{15}{-1}`), 0);
  assert.equal(k(String.raw`\ve{1}{0}{2}+3\mul\ve{2}{5}{-1}=\ve{7}{15}{1}`), 1);
  assert.equal(k(String.raw`\overrightarrow{AB}=\ve{2-4}{4-1}{3-2}=\ve{-2}{3}{-1}`), 1);
  assert.equal(k(String.raw`\begin{aligned}\text{I:}&&4-2r&=-2&&\RA&r&=3\\\text{II:}&&1+3r&=10&&\RA&r&=3\end{aligned}`), 0);
  assert.equal(k(String.raw`\begin{aligned}\text{I:}&&4-2r&=-2&&\RA&r&=3\\\text{II:}&&1+3r&=10&&\RA&r&=4\end{aligned}`), 1);
});
test('Lage zweier Geraden', () => {
  const m = werkzeug({}), g = [[0, 0, 1], [1, 1, 0]];
  assert.deepEqual([[[2, 2, 1], [-3, -3, 0]], [[2, 2, 2], [-3, -3, 0]], [[2, 0, 3], [0, 2, -2]], [[2, 0, 3], [0, 2, -1]]].map((h) => m.lage(g, h)), [0, 1, 2, 3]);
  assert.deepEqual(m.naechste(g, [[2, 0, 3], [0, 2, -2]]), { r: 2, s: 1, punkt: [2, 2, 1] });
});
test('Schrägbild: eine Einheit nach vorn geht halb nach links und halb nach unten', () => {
  assert.deepEqual(schraeg([2, 1, 1]), schraeg([0, 0, 0])); assert.deepEqual(schraeg([1, 3, 2]), [2.5, 1.5]);
});
test('e-Funktionen, Fakultäten und Integrale werden nachgerechnet', () => {
  const F = [r`F(x)=(2x-4)\mul e^{0.5x}`];
  assert.deepEqual(pruefe(r`F'(x)=x\mul e^{0.5x}`, F), [true, 0]); assert.deepEqual(pruefe(r`F'(x)=(x+4)\mul e^{0.5x}`, F), [true, 1]);
  assert.deepEqual(pruefe(r`\binom{8}{3}=\frac{8\mal7\mal6}{3!}=56`), [true, 0]); assert.deepEqual(pruefe(r`\binom{8}{3}=\frac{8!}{3!}`), [true, 1]);
  assert.deepEqual(pruefe(r`\int_{-1}^2(4x^3+9x^2)\,dx=\Big[x^4+3x^3\Big]_{-1}^2=42`), [true, 0]);
  assert.deepEqual(pruefe(r`\int_{-1}^2(4x^3+9x^2)\,dx=\Big[x^4+3x^2\Big]_{-1}^2`), [true, 1]);
  assert.deepEqual(pruefe(r`\int_0^be^{-x}\,dx=1-e^{-b}`), [true, 0]); assert.deepEqual(pruefe(r`\int_0^be^{-x}\,dx=1+e^{-b}`), [true, 1]);
  assert.deepEqual(pruefe(r`e^{-b}=0.25\RA b=-\ln0.25`), [true, 0]); assert.deepEqual(pruefe(r`e^{-b}=0.25\RA b=\ln0.25`), [true, 1]);
  assert.deepEqual(pruefe(r`\left|\int_1^3(x^2-4x+3)\,dx\right|=\frac43`), [true, 0]);
});
test('Ein ≈ am Anfang einer Zeile gehört zur Zeile davor', () => {
  assert.deepEqual(pruefe(r`\begin{aligned}P(X=9)&=10\mal0.9^9\mal0.1\\&\approx0.387\end{aligned}`), [true, 0]);
  assert.deepEqual(pruefe(r`\begin{aligned}P(X=9)&=10\mal0.9^9\mal0.1\\&\approx0.378\end{aligned}`), [true, 1]);
});
test('Zählen, Trefferzahlen und Flächen ohne Formel', () => {
  const m = werkzeug({});
  assert.deepEqual([m.anzahl(8, 3, { ordnung: false }), m.anzahl(6, 2), m.anzahl(2, 4, { zurueck: true }), m.anzahl(3, 2, { ordnung: false, zurueck: true })], [56, 30, 16, 6]);
  assert.deepEqual(m.kette(2, 0.5), [0.25, 0.5, 0.25]);
  assert.ok(Math.abs(m.flaeche((x) => x * x - 4 * x + 3, 0, 3) - 8 / 3) < 1e-9); assert.ok(Math.abs(m.integral((x) => x * x - 4 * x + 3, 0, 3)) < 1e-9);
});
test('Histogramm und Fläche unter dem Graphen', () => {
  const h = baustein({ binomial: { n: 6, p: 0.4, an: [2] }, alt: 'x' }, 'de');
  assert.equal(h.match(/class="saeule/g).length, 7); assert.equal(h.match(/class="saeule an"/g).length, 1); assert.match(h, />0,311</);
  const p = baustein({ plot: { x: [0, 4], y: [0, 4], flaechen: [{ f: (x) => x, von: 1, bis: 3 }], kurven: [{ f: (x) => x }] }, alt: 'x' }, 'en');
  assert.match(p, /class="flaeche "/);
});
test('Neue Zeichen in Worten', () => {
  assert.equal(vorlesen(r`$\binom{7}{2}$ und $4!$`, 'de'), '7 über 2 und 4 Fakultät');
  assert.equal(vorlesen(r`Für $x\approx$`, 'de'), 'Für x ungefähr gleich');
  assert.equal(vorlesen(r`$\int_{-1}^2x\,dx$`, 'en'), 'integral from minus 1 to 2 of x dx');
});
test('Funktionen aus Bedingungen und die Rollen F, f, f′', () => {
  const m = werkzeug({});
  assert.deepEqual(m.steckbrief([3, 2, 1, 0], [[0, 0, 5], [2, 2, 0], [1, 2, -4], [0, 2, 1]]), [0.5, -3, 2, 5]);
  assert.throws(() => m.steckbrief([2, 1], [[0, 0, 0], [0, 2, 4]]), /eindeutig/);
  assert.deepEqual(m.rollen([(x) => 2 * x, (x) => x ** 3 / 3, (x) => x * x]), [1, 2, 0]);
  assert.throws(() => m.rollen([(x) => x, (x) => x * x, (x) => x ** 3]), /Zuordnung/);
});
test('Ein Ansatz mit offenen Koeffizienten ist kein Rechenfehler', () => {
  const F = [r`f(x)=0.5x^3-3x^2+2x+5`];
  assert.equal(pruefe(r`f'(x)=3ax^2+2bx+c`, F)[1], 0); assert.deepEqual(pruefe(r`f'(x)=1.5x^2-6x+3`, F), [true, 1]);
});
test('Stapel: mehrere Graphen in einem Bild mit Vorzeichen und Senkrechten', () => {
  const p = { x: [-2, 2], y: [-2, 2], hoehe: 130 };
  const h = baustein({ stapel: [{ ...p, marke: 'f', linien: [1], kurven: [{ f: (x) => x * x / 2 - x }] }, { ...p, marke: 'f′', kurven: [{ f: (x) => x - 1 }], zeichen: [[0, '−'], [2, '+']] }], alt: 'x' }, 'de');
  assert.equal(h.match(/<svg/g).length, 2); assert.equal(h.match(/role="img"/g).length, 1); assert.equal(h.match(/class="vorzeichen"/g).length, 2); assert.match(h, /class="kurve hilf"/);
});
test('Faktorisieren vor „= 0“ wird nachgerechnet', () => {
  assert.deepEqual(pruefe(r`u^2-u-12=(u-4)(u+3)=0`), [true, 0]); assert.deepEqual(pruefe(r`u^2-u-12=(u-4)(u-3)=0`), [true, 1]);
});
test('π wird als Zahl gerechnet', () => {
  assert.deepEqual(pruefe(r`25\pi+50\pi=75\pi\approx236`), [true, 0]); assert.deepEqual(pruefe(r`25\pi+50\pi=70\pi`), [true, 1]);
  assert.deepEqual(pruefe(r`A'(r)=2\pi r-\frac{250\pi}{r^2}`, [r`A(r)=\pi r^2+\frac{250\pi}{r}`]), [true, 0]);
});
test('Auch eine Definition in mehreren Zeilen zählt', () => {
  const E = [r`\begin{aligned}E(x)&=(20+x)\mul(90-3x)\\&=1800+30x-3x^2\end{aligned}`];
  assert.equal(pruefe(r`q(1)=5`, [r`\begin{aligned}q(t)&=4t^2\\&+(2-t)^2\end{aligned}`])[1], 0);
  assert.deepEqual(pruefe(r`E'(x)=30-6x`, E), [true, 0]); assert.deepEqual(pruefe(r`E'(x)=30-3x`, E), [true, 1]);
});
test('Φ, einseitige Grenzwerte und Φ-Tabellen', () => {
  assert.deepEqual(pruefe(r`1-\Phi(1.5)\approx0.0668`), [true, 0]); assert.equal(pruefe(r`P(X>3)=1-\Phi(1.5)\approx0.0686`)[1], 1);
  assert.deepEqual(pruefe(r`\Phi^{-1}(0.95)\approx1.64`), [true, 0]); assert.equal(pruefe(r`\Phi^{-1}(0.95)\approx1.96`)[1], 1);
  const f = [r`f(x)=\frac{x-1}{x+2}`];
  assert.deepEqual(pruefe(r`\lim_{x\to-2^-}f(x)=\infty`, f), [true, 0]); assert.equal(pruefe(r`\lim_{x\to-2^+}f(x)=\infty`, f)[1], 1);
  assert.equal(pruefe(r`\lim_{x\to-2}f(x)=\infty`, f)[1], 1); assert.equal(pruefe(r`\lim_{x\to\infty}f(x)=1`, f)[1], 0); assert.equal(pruefe(r`\lim_{x\to\infty}f(x)=2`, f)[1], 1);
});
test('Funktionenscharen mit Index', () => {
  const f = [r`f_a(x)=x+\frac{a^2}{x}`];
  assert.deepEqual(pruefe(r`f_a'(x)=1-\frac{a^2}{x^2}`, f), [true, 0]); assert.equal(pruefe(r`f_a'(x)=1+\frac{a^2}{x^2}`, f)[1], 1);
  assert.equal(pruefe(r`f_a(a)=a+\frac{a^2}{a}=2a`, f)[1], 0); assert.equal(pruefe(r`f_3(1)=10`, f)[1], 0); assert.equal(pruefe(r`f_3(1)=9`, f)[1], 1);
  assert.equal(pruefe(r`f_a'(x)=0`, f)[1], 0);
});
test('Umbruch vor einem Malzeichen', () => {
  const b = String.raw`\begin{aligned}b(t)&=(t^2+1)\\&\qquad\mul(t-3)\end{aligned}`;
  assert.deepEqual(pruefe(String.raw`b(5)=52`, [b]), [true, 0]); assert.equal(pruefe(String.raw`b(5)=26`, [b])[1], 1);
  assert.equal(pruefe(String.raw`\begin{aligned}2\mal3+4&=(2+3)\\&\qquad\mul(3-1)\end{aligned}`)[1], 0);
});
test('\\mul vor einer Zahl fällt auf', () => {
  assert.equal(pruefe(r`-6=k\mul3`)[1], 1); assert.equal(pruefe(r`8\mul\frac{a^3}{6}`)[1], 1); assert.equal(pruefe(r`3x\mul(x-2)=0`)[1], 0);
});
test('Potenzen und n-te Wurzeln: Umformungen werden nachgerechnet, Gleichungen nicht', () => {
  assert.deepEqual(pruefe(r`a^3\mal a^4=a^7`), [true, 0]); assert.deepEqual(pruefe(r`a^3\mal a^4=a^{12}`), [true, 1]);
  assert.deepEqual(pruefe(r`\sqrt[3]{x^2}=x^{\frac23}`), [true, 0]); assert.deepEqual(pruefe(r`\sqrt[3]{x^2}=x^{\frac32}`), [true, 1]);
  assert.deepEqual(pruefe(r`\sqrt[4]{81}=81^{\frac14}=3`), [true, 0]); assert.deepEqual(pruefe(r`\sqrt[4]{81}=9`), [true, 1]);
  assert.deepEqual(pruefe(r`\sqrt{x}=x-2`), [false, 0]); assert.deepEqual(pruefe(r`c\mal0.82^t=0.5\mal c`), [false, 0]); assert.deepEqual(pruefe(r`(c^5)^2=c^n`), [false, 0]);
});
test('Logarithmen: Werte und Gesetze werden nachgerechnet, Gleichungen nicht', () => {
  assert.deepEqual(pruefe(r`\log_{2}8=3`), [true, 0]); assert.deepEqual(pruefe(r`\log_28=4`), [true, 1]); assert.deepEqual(pruefe(r`\lg4+\lg25=\lg100=2`), [true, 0]);
  assert.deepEqual(pruefe(r`2\log_{\sqrt2}8=12`), [true, 0]); assert.deepEqual(pruefe(r`\log_25\approx\frac{\lg5}{\lg2}`), [true, 0]);
  assert.deepEqual(pruefe(r`\log_a(u\mul v)=\log_au+\log_av`), [true, 0]); assert.deepEqual(pruefe(r`\log_a(u\mul v)=\log_au\mul\log_av`), [true, 1]);
  assert.deepEqual(pruefe(r`\log_a b=\frac{\lg b}{\lg a}`), [true, 0]); assert.deepEqual(pruefe(r`\log_a b=\frac{\lg a}{\lg b}`), [true, 1]);
  assert.equal(pruefe(r`\begin{aligned}\log_a a^2&=2\\[4pt]\log_a\frac uv&=\log_au-\log_av\end{aligned}`)[1], 0); assert.equal(pruefe(r`\begin{aligned}5&=5\\[4pt]\log_a\frac uv&=\log_au+\log_av\end{aligned}`)[1], 1); // auch nach zusätzlichem Zeilenabstand
  assert.deepEqual(pruefe(r`\lg x=\lg(2x-3)`), [false, 0]); assert.equal(pruefe(r`\lg x=2\RA x=100`)[1], 0); assert.equal(pruefe(r`\lg x=2\RA x=20`)[1], 1);
});
test('Ausgerechnete Hochzahlen und Symmetrien am Einheitskreis', () => {
  assert.deepEqual(pruefe(r`x^{\frac23-1}=x^{-\frac13}`), [true, 0]); assert.deepEqual(pruefe(r`x^{\frac23-1}=x^{\frac13}`), [true, 1]);
  assert.deepEqual(pruefe(r`a^{-n}=\frac{1}{a^n}`), [true, 0]); assert.deepEqual(pruefe(r`a^{-n}=-\frac{1}{a^n}`), [true, 1]);
  assert.deepEqual(pruefe(r`x^2=x^3`), [false, 0]); assert.deepEqual(pruefe(r`x^{-2}=5`), [false, 0]); assert.deepEqual(pruefe(r`x^{-1}=x+1`), [false, 0]);
  assert.deepEqual(pruefe(r`\sin(180°-\alpha)=\sin\alpha`), [true, 0]); assert.deepEqual(pruefe(r`\sin(180°-\alpha)=-\sin\alpha`), [true, 1]); assert.deepEqual(pruefe(r`\cos(360°-\alpha)=\sin\alpha`), [true, 1]);
});
test('Mit π im Winkel rechnen Sinus und Kosinus im Bogenmaß', () => {
  assert.deepEqual(pruefe(r`\sin\left(\frac{\pi}{6}\right)=\sin30°=0.5`), [true, 0]); assert.deepEqual(pruefe(r`\cos\left(\frac{\pi}{6}\right)=0.5`), [true, 1]);
});
test('Ebene Figur: Maße, Winkel und Kommas je Sprache', () => {
  const b = { figur: { x: [-1, 5], y: [-1, 4], strecken: [{ von: [0, 0], nach: [4, 0], mass: 2.4, einheit: 'cm' }], winkel: [{ m: [0, 0], von: 0, bis: 37, mass: 37 }, { m: [4, 0], von: 90, bis: 180, recht: true }], sektoren: [{ m: [0, 0], r: 2, innen: 1, von: 0, bis: 90 }], punkte: [{ p: [0, 0], n: 'A' }], texte: [{ p: [2, 2], n: { de: 'Weg', es: 'camino', en: 'path' } }] }, alt: 'x' };
  assert.match(baustein(b, 'de'), /<tspan>2,4 cm<\/tspan>/); assert.match(baustein(b, 'en'), /<tspan>2\.4 cm<\/tspan>/); assert.match(baustein(b, 'es'), /class="wort"[^>]*>camino</); assert.match(baustein(b, 'es'), /<tspan>37°<\/tspan>/);
  const m = { figur: { x: [0, 5], y: [0, 5], texte: [{ p: [3, 0], von: [0, 0], mass: 3, einheit: 'cm' }] }, alt: 'x' }; assert.match(baustein(m, 'de'), /<tspan>3 cm<\/tspan>/);
});
test('Zahlengerade: Der Kreis an der Grenze ist nur bei ≤ und ≥ gefüllt', () => {
  const bild = (strahl) => baustein({ figur: zahlengerade(-5, 3, { strahl }), alt: 'x' }, 'de');
  assert.match(bild({ ab: -3, nach: 1 }), /class="punkt voll"/); assert.doesNotMatch(bild({ ab: -3, nach: 1, offen: true }), /class="punkt/);
});
test('Ebene Figur: Zeichnung und Beschriftung müssen zusammenpassen', () => {
  const seiten = [{ von: [0, 0], nach: [4, 0], mass: 4 }, { von: [4, 0], nach: [4, 3], mass: 3 }, { von: [0, 0], nach: [4, 3], mass: 5 }], w = { m: [0, 0], von: 0, bis: 36.9, mass: 37 };
  const f = (mehr) => pruefeFigur({ strecken: seiten, winkel: [w], ...mehr }).length;
  assert.equal(f({}), 0); assert.equal(f({ winkel: [{ m: [4, 0], von: 90, bis: 180, recht: true }] }), 0);
  assert.ok(f({ strecken: [{ von: [0, 0], nach: [4, 0], mass: 5 }, seiten[2]] })); // eine einzelne falsche Länge
  assert.ok(f({ winkel: [{ ...w, bis: 45 }] })); assert.ok(f({ winkel: [{ ...w, von: 10, bis: 47 }] })); // zu groß; richtig groß, aber verdreht
  assert.ok(f({ sektoren: [{ m: [0, 0], r: 1, von: 0, bis: 60 }] })); assert.ok(f({ texte: [{ p: [1, 1], n: '3 cm' }] })); assert.ok(f({ texte: [{ p: [4, 0], von: [0, 0], mass: 3 }] }));
});
test('Logarithmen in Worten; \\lg heißt auf Spanisch und Englisch log', () => {
  assert.equal(vorlesen(r`$\log_{2}8$`, 'de'), 'Logarithmus zur Basis 2 von 8'); assert.equal(vorlesen(r`$\log_{2}8$`, 'es'), 'logaritmo en base 2 de 8'); assert.equal(vorlesen(r`$\lg x$`, 'en'), 'logarithm of x');
  assert.equal(klartext(r`$\log_{12}5$ $\lg3$`, 'de'), 'log₁₂ 5 lg 3'); assert.equal(klartext(r`$\lg3$`, 'es'), 'log 3'); assert.match(baustein(r`$\lg3$`, 'en'), />log</);
});
test('Wurzeln in Worten', () => {
  assert.equal(vorlesen(r`$\sqrt[3]{8}$`, 'de'), 'dritte Wurzel aus 8'); assert.equal(vorlesen(r`$\sqrt[3]{8}$`, 'es'), 'raíz cúbica de 8'); assert.equal(vorlesen(r`$\sqrt[7]{x}$`, 'en'), '7th root of x');
});
test('Gemischte Zahlen: 2 3/4 heißt plus, nicht mal', () => {
  assert.deepEqual(pruefe(r`\frac{11}{4}=2\frac34`), [true, 0]); assert.deepEqual(pruefe(r`\frac64=2\frac34`), [true, 1]); assert.deepEqual(pruefe(r`3\frac{5}{12}-1\frac16=2\frac14`), [true, 0]);
  assert.deepEqual(pruefe(r`-1\frac12+4=2\frac12`), [true, 0]); assert.deepEqual(pruefe(r`2\mal\frac34=\frac32`), [true, 0]);
  assert.equal(vorlesen(r`$2\frac34$`, 'de'), '2 und 3 geteilt durch 4'); assert.equal(klartext(r`$2\frac34$`, 'en'), '2 3/4'); assert.equal(klartext(r`$1\frac{5}{12}\geteilt\frac{13}{20}$`, 'de'), '1 5/12:13/20');
  assert.equal(vorlesen(r`$2\frac{5}{12}$`, 'en'), '2 and 5 divided by 12'); assert.ok(!/ und /.test(vorlesen(r`$5\frac{\sqrt3}{2}$`, 'de')));
});
test('Tausenderlücken: 48\\,300 ist eine Zahl, kein Produkt', () => {
  assert.deepEqual(pruefe(r`4\mal10^5=400\,000`), [true, 0]); assert.deepEqual(pruefe(r`48\,300+1\,700=50\,000`), [true, 0]); assert.deepEqual(pruefe(r`3\mal2\,000\,000=600\,000`), [true, 1]);
  for (const x of [r`1234\,567=1234567`, r`1\,000\,00=100000`, r`12\,34\,567=1234567`, r`0.5\,123=0.5123`]) assert.deepEqual(pruefe(x), [true, 1], x); // falsch geteilt
  for (const x of [r`\{1;\,200\}`, r`(3;\,200)`, r`1,\,300`, r`5\,3000`, r`10^2\,300`, r`\frac12\,300`]) assert.equal(ohneLuecken(x), x); // Listen, Koordinaten, Hochzahlen, Brüche
});
test('Runden: Eine ganze Zahl neben ≈ wird auf die Stelle vor den Nullen geprüft', () => {
  const pruefe = (x) => pruefeKette(x).fehler.length;
  for (const x of [r`4962\approx5000`, r`52\,849\approx53\,000`, r`645\approx650`, r`20.4\approx20`]) assert.equal(pruefe(x), 0, x);
  for (const x of [r`7364\approx7300`, r`52\,849\approx52\,000`, r`644\approx650`, r`645\approx640`, r`52\,500\approx52\,000`, r`20.6\approx20`, r`3\mal41\approx120`]) assert.equal(pruefe(x), 1, x); // eine Rechnung zählt weiter genau
});
