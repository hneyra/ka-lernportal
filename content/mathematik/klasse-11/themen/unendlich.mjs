import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const ziele = [r`$f(x)\to0$`, r`$f(x)\to\infty$`, r`$f(x)\to-\infty$`];
const ziel = (m, f, seite) => [0, Infinity, -Infinity].indexOf(m.grenzwert(f, seite));

export default {
  id: 'unendlich', reihe: 100, bereich: 'funktionen', farbe: 'indigo', vorher: ['graphen'],
  slug: t('verhalten-im-unendlichen', 'comportamiento-en-el-infinito', 'behaviour-at-infinity'),
  titel: t('Verhalten im Unendlichen', 'Comportamiento en el infinito', 'Behaviour at infinity'),
  kurz: t(
    'Was passiert mit einem Bruch, wenn x riesig wird? Die höchsten Potenzen verraten es.',
    '¿Qué pasa con una fracción cuando x se hace enorme? Lo revelan las potencias mayores.',
    'What happens to a fraction when x becomes huge? The highest powers tell you.',
  ),
  suche: t(
    'Grenzwert Limes gebrochenrationale Funktion Asymptote Zählergrad Nennergrad x gegen unendlich',
    'límite función racional asíntota grado del numerador grado del denominador x tiende a infinito',
    'limit rational function asymptote degree of numerator degree of denominator x tends to infinity',
  ),
  merke: [
    { titel: t('Der Trick', 'El truco', 'The trick'), text: [t(r`Teile Zähler und Nenner durch die höchste Potenz im Nenner. Terme wie $\frac5x$ oder $\frac{3}{x^2}$ gehen dann gegen $0$, für $x\to\infty$ und für $x\to-\infty$.`, r`Divide el numerador y el denominador entre la potencia mayor del denominador. Los términos como $\frac5x$ o $\frac{3}{x^2}$ tienden entonces a $0$, para $x\to\infty$ y para $x\to-\infty$.`, r`Divide numerator and denominator by the highest power in the denominator. Terms such as $\frac5x$ or $\frac{3}{x^2}$ then tend to $0$, as $x\to\infty$ and as $x\to-\infty$.`)] },
    { titel: t('Drei Fälle', 'Tres casos', 'Three cases'), text: [t('Zählergrad kleiner: Der Bruch geht gegen null.', 'Grado del numerador menor: la fracción tiende a cero.', 'Degree of the numerator smaller: the fraction tends to zero.'), t('Grade gleich: Er geht gegen den Quotienten der Zahlen vor den höchsten Potenzen.', 'Grados iguales: tiende al cociente de los números delante de las potencias mayores.', 'Degrees equal: it tends to the quotient of the numbers in front of the highest powers.'), t(r`Zählergrad größer: Er geht gegen $\infty$ oder $-\infty$. Das Vorzeichen liest du an den höchsten Potenzen ab.`, r`Grado del numerador mayor: tiende a $\infty$ o a $-\infty$. El signo se lee en las potencias mayores.`, r`Degree of the numerator larger: it tends to $\infty$ or $-\infty$. You read the sign from the highest powers.`)] },
    { titel: t('Waagerechte Asymptote', 'Asíntota horizontal', 'Horizontal asymptote'), text: [t(r`Geht $f(x)$ gegen eine Zahl $c$, nähert sich der Graph der Geraden $y=c$ beliebig genau.`, r`Si $f(x)$ tiende a un número $c$, la gráfica se acerca tanto como se quiera a la recta $y=c$.`, r`If $f(x)$ tends to a number $c$, the graph gets as close as you like to the line $y=c$.`)] },
  ],
  beispiel: {
    aufgabe: [t(r`Untersuche $f(x)=\frac{6x^2-5x}{2x^2+1}$ und $g(x)=\frac{x^3+4}{2x-2x^2}$ für $x\to\infty$ und $x\to-\infty$.`, r`Estudia $f(x)=\frac{6x^2-5x}{2x^2+1}$ y $g(x)=\frac{x^3+4}{2x-2x^2}$ para $x\to\infty$ y $x\to-\infty$.`, r`Investigate $f(x)=\frac{6x^2-5x}{2x^2+1}$ and $g(x)=\frac{x^3+4}{2x-2x^2}$ as $x\to\infty$ and as $x\to-\infty$.`)],
    schritte: [
      s(t(r`$f$: durch $x^2$ teilen`, r`$f$: dividir entre $x^2$`, r`$f$: divide by $x^2$`), r`$$f(x)=\frac{6-\frac5x}{2+\frac{1}{x^2}}$$`, t(r`Die kleinen Brüche gehen gegen $0$. Übrig bleibt $\frac62=3$, auf beiden Seiten.`, r`Las fracciones pequeñas tienden a $0$. Queda $\frac62=3$, en los dos lados.`, r`The small fractions tend to $0$. What remains is $\frac62=3$, on both sides.`)),
      s(t('Mit Werten prüfen', 'Comprobar con valores', 'Check with values'), { tabelle: [['$x$', '$10$', '$100$', '$1000$'], ['$f(x)$', r`$\approx2.736$`, r`$\approx2.975$`, r`$\approx2.997$`]] }),
      s(t(r`$g$: durch $x^2$ teilen`, r`$g$: dividir entre $x^2$`, r`$g$: divide by $x^2$`), r`$$g(x)=\frac{x+\frac{4}{x^2}}{\frac2x-2}$$`, t(r`Der Zähler verhält sich wie $x$, der Nenner geht gegen $-2$. Weit draußen verhält sich $g(x)$ also wie $-0.5x$.`, r`El numerador se comporta como $x$ y el denominador tiende a $-2$. Muy lejos del origen, $g(x)$ se comporta, pues, como $-0.5x$.`, r`The numerator behaves like $x$, the denominator tends to $-2$. So far from the origin $g(x)$ behaves like $-0.5x$.`)),
      s(t('Vorzeichen ablesen', 'Leer el signo', 'Read off the sign'), t(r`Für $x\to\infty$ ist $-0.5x$ negativ: $g(x)\to-\infty$. Für $x\to-\infty$ ist es positiv: $g(x)\to\infty$.`, r`Para $x\to\infty$, $-0.5x$ es negativo: $g(x)\to-\infty$. Para $x\to-\infty$ es positivo: $g(x)\to\infty$.`, r`As $x\to\infty$, $-0.5x$ is negative: $g(x)\to-\infty$. As $x\to-\infty$, it is positive: $g(x)\to\infty$.`)),
    ],
    bild: { plot: { x: [-10, 10], y: [-2, 6], sx: 2, kurven: [{ f: () => 3, stil: 'hilf' }, { f: (x) => (6 * x * x - 5 * x) / (2 * x * x + 1), n: 'f', nx: -6, ny: -9 }] },
      alt: t('Der Graph von f nähert sich links von oben und rechts von unten der gestrichelten Geraden y = 3.', 'La gráfica de f se acerca a la recta discontinua y = 3, por la izquierda desde arriba y por la derecha desde abajo.', 'The graph of f approaches the dashed line y = 3, from above on the left and from below on the right.') },
    antwort: t(r`$f(x)\to3$ auf beiden Seiten. $g(x)$ geht für $x\to\infty$ gegen $-\infty$ und für $x\to-\infty$ gegen $\infty$.`, r`$f(x)\to3$ en los dos lados. Para $x\to\infty$, $g(x)$ tiende a $-\infty$; para $x\to-\infty$, a $\infty$.`, r`$f(x)\to3$ on both sides. As $x\to\infty$, $g(x)$ tends to $-\infty$; as $x\to-\infty$, it tends to $\infty$.`),
  },
  fehler: [
    { titel: t('Nach Reihenfolge statt nach Grad', 'Mirar el orden y no el grado', 'Going by order instead of degree'), text: [t(r`In $5-2x^3$ steht die höchste Potenz hinten. Ordne zuerst.`, r`En $5-2x^3$, la potencia mayor está al final. Ordena primero.`, r`In $5-2x^3$ the highest power is at the end. Sort the terms first.`)] },
    { titel: t(r`$x\to-\infty$ vergessen`, r`Olvidar $x\to-\infty$`, r`Forgetting $x\to-\infty$`), text: [t(r`Bei ungeraden Potenzen wechselt links das Vorzeichen: $(-10)^3=-1000$, aber $(-10)^2=100$.`, r`Con potencias impares cambia el signo a la izquierda: $(-10)^3=-1000$, pero $(-10)^2=100$.`, r`With odd powers the sign changes on the left: $(-10)^3=-1000$, but $(-10)^2=100$.`)] },
    { titel: t(r`Mit $\infty$ rechnen`, r`Calcular con $\infty$`, r`Calculating with $\infty$`), text: [t(r`$\infty$ ist keine Zahl. „$\infty$ durch $\infty$“ sagt nichts aus. Forme erst um.`, r`$\infty$ no es un número. «$\infty$ entre $\infty$» no dice nada. Transforma primero la expresión.`, r`$\infty$ is not a number. “$\infty$ divided by $\infty$” tells you nothing. Rewrite the expression first.`)] },
  ],
  aufgaben: [
    { id: 'gleicher-grad', niveau: 1, punkte: 2, rechner: false,
      titel: t('Gleicher Grad oben und unten', 'El mismo grado arriba y abajo', 'Same degree top and bottom'),
      aufgabe: [t(r`Gegen welche Zahl gehen $f(x)=\frac{10x^2+3x-1}{4x^2-x}$ und $g(x)=\frac{2-9x^3}{3x^3+x}$ für $x\to\infty$?`, r`¿A qué número tienden $f(x)=\frac{10x^2+3x-1}{4x^2-x}$ y $g(x)=\frac{2-9x^3}{3x^3+x}$ para $x\to\infty$?`, r`Which number do $f(x)=\frac{10x^2+3x-1}{4x^2-x}$ and $g(x)=\frac{2-9x^3}{3x^3+x}$ tend to as $x\to\infty$?`)],
      felder: [
        zahl(t(r`$f(x)$ geht gegen`, r`$f(x)$ tiende a`, r`$f(x)$ tends to`), 2.5, (m) => m.grenzwert((x) => (10 * x * x + 3 * x - 1) / (4 * x * x - x)), { fallen: [[0.4, t('Zähler und Nenner sind vertauscht.', 'Están intercambiados el numerador y el denominador.', 'Numerator and denominator are swapped.')], [-3, t('Nimm die Zahlen vor den höchsten Potenzen, nicht die vor x.', 'Usa los números delante de las potencias mayores, no los de delante de x.', 'Use the numbers in front of the highest powers, not those in front of x.')]] }),
        zahl(t(r`$g(x)$ geht gegen`, r`$g(x)$ tiende a`, r`$g(x)$ tends to`), -3, (m) => m.grenzwert((x) => (2 - 9 * x ** 3) / (3 * x ** 3 + x)), { fallen: [[0.6667, t(r`Die höchste Potenz im Zähler ist $-9x^3$, nicht die $2$.`, r`La potencia mayor del numerador es $-9x^3$, no el $2$.`, r`The highest power in the numerator is $-9x^3$, not the $2$.`)], [3, t(r`Vergiss das Minus vor $9x^3$ nicht.`, r`No olvides el menos delante de $9x^3$.`, r`Do not forget the minus in front of $9x^3$.`)]] }),
      ],
      tipp: t(r`Teile oben und unten durch $x^2$ bzw. durch $x^3$.`, r`Divide arriba y abajo entre $x^2$ o entre $x^3$, según el caso.`, r`Divide top and bottom by $x^2$ and by $x^3$ respectively.`),
      schritte: [
        s(t(r`Funktion $f$`, r`Función $f$`, r`Function $f$`), r`$$f(x)=\frac{10+\frac3x-\frac{1}{x^2}}{4-\frac1x}$$`, t(r`Der Bruch geht gegen $\frac{10}{4}=2.5$.`, r`La fracción tiende a $\frac{10}{4}=2.5$.`, r`The fraction tends to $\frac{10}{4}=2.5$.`)),
        s(t(r`Funktion $g$`, r`Función $g$`, r`Function $g$`), r`$$g(x)=\frac{\frac{2}{x^3}-9}{3+\frac{1}{x^2}}$$`, t(r`Der Bruch geht gegen $\frac{-9}{3}=-3$.`, r`La fracción tiende a $\frac{-9}{3}=-3$.`, r`The fraction tends to $\frac{-9}{3}=-3$.`)),
      ] },
    { id: 'welcher-fall', niveau: 1, punkte: 2, rechner: false,
      titel: t('Oben oder unten stärker?', '¿Más fuerte arriba o abajo?', 'Stronger top or bottom?'),
      aufgabe: [t(r`Vergleiche die Grade von Zähler und Nenner in $a(x)=\frac{5x+8}{x^2+1}$ und $b(x)=\frac{x^4-x}{3x^2+2}$.`, r`Compara los grados del numerador y del denominador en $a(x)=\frac{5x+8}{x^2+1}$ y $b(x)=\frac{x^4-x}{3x^2+2}$.`, r`Compare the degrees of numerator and denominator in $a(x)=\frac{5x+8}{x^2+1}$ and $b(x)=\frac{x^4-x}{3x^2+2}$.`)],
      felder: [
        wahl(t(r`Für $x\to\infty$ gilt`, r`Para $x\to\infty$`, r`As $x\to\infty$`), ziele.map((z) => z.replace('f', 'a')), 0, (m) => ziel(m, (x) => (5 * x + 8) / (x * x + 1), 1), { warum: [null, t('Der Nenner wächst schneller als der Zähler.', 'El denominador crece más rápido que el numerador.', 'The denominator grows faster than the numerator.'), t('Der Nenner wächst schneller als der Zähler.', 'El denominador crece más rápido que el numerador.', 'The denominator grows faster than the numerator.')] }),
        wahl(t(r`Für $x\to-\infty$ gilt`, r`Para $x\to-\infty$`, r`As $x\to-\infty$`), ziele.map((z) => z.replace('f', 'b')), 1, (m) => ziel(m, (x) => (x ** 4 - x) / (3 * x * x + 2), -1), { warum: [t('Hier wächst der Zähler schneller.', 'Aquí crece más rápido el numerador.', 'Here the numerator grows faster.'), null, t(r`$x^4$ und $x^2$ sind auch für negative $x$ positiv.`, r`$x^4$ y $x^2$ también son positivos para $x$ negativo.`, r`$x^4$ and $x^2$ are positive for negative $x$ as well.`)] }),
      ],
      tipp: t('Lass alles außer den höchsten Potenzen weg und kürze.', 'Quita todo salvo las potencias mayores y simplifica.', 'Leave out everything except the highest powers and cancel.'),
      schritte: [
        s(t(r`Funktion $a$`, r`Función $a$`, r`Function $a$`), t(r`Grad $1$ oben, Grad $2$ unten. Weit draußen verhält sich der Bruch wie $\frac5x$ und geht gegen $0$.`, r`Grado $1$ arriba, grado $2$ abajo. Muy lejos del origen, la fracción se comporta como $\frac5x$ y tiende a $0$.`, r`Degree $1$ on top, degree $2$ below. Far from the origin the fraction behaves like $\frac5x$ and tends to $0$.`)),
        s(t(r`Funktion $b$`, r`Función $b$`, r`Function $b$`), t(r`Grad $4$ oben, Grad $2$ unten. Der Bruch verhält sich wie $\frac{x^2}{3}$. Das ist auch für negative $x$ positiv und wächst über alle Grenzen.`, r`Grado $4$ arriba, grado $2$ abajo. La fracción se comporta como $\frac{x^2}{3}$. Eso también es positivo para $x$ negativo y crece sin límite.`, r`Degree $4$ on top, degree $2$ below. The fraction behaves like $\frac{x^2}{3}$. This is positive for negative $x$ as well and grows without bound.`)),
      ] },
    { id: 'beide-seiten', niveau: 2, punkte: 3, rechner: false,
      titel: t('Links anders als rechts', 'A la izquierda, distinto que a la derecha', 'Different on the left and right'),
      aufgabe: [t(r`Untersuche $f(x)=\frac{7-2x^3}{x^2+5}$ auf beiden Seiten.`, r`Estudia $f(x)=\frac{7-2x^3}{x^2+5}$ en los dos lados.`, r`Investigate $f(x)=\frac{7-2x^3}{x^2+5}$ on both sides.`)],
      felder: [
        wahl(t(r`Für $x\to\infty$ gilt`, r`Para $x\to\infty$`, r`As $x\to\infty$`), ziele, 2, (m) => ziel(m, (x) => (7 - 2 * x ** 3) / (x * x + 5), 1), { warum: [t('Der Zähler hat den größeren Grad.', 'El numerador tiene el grado mayor.', 'The numerator has the larger degree.'), t(r`Vor $x^3$ steht ein Minus.`, r`Delante de $x^3$ hay un menos.`, r`There is a minus in front of $x^3$.`), null] }),
        wahl(t(r`Für $x\to-\infty$ gilt`, r`Para $x\to-\infty$`, r`As $x\to-\infty$`), ziele, 1, (m) => ziel(m, (x) => (7 - 2 * x ** 3) / (x * x + 5), -1), { warum: [t('Der Zähler hat den größeren Grad.', 'El numerador tiene el grado mayor.', 'The numerator has the larger degree.'), null, t(r`Für negative $x$ ist $x^3$ negativ, also $-2x^3$ positiv.`, r`Para $x$ negativo, $x^3$ es negativo; por tanto, $-2x^3$ es positivo.`, r`For negative $x$, $x^3$ is negative, so $-2x^3$ is positive.`)] }),
      ],
      tipp: t(r`Weit draußen verhält sich der Bruch wie $\frac{-2x^3}{x^2}$.`, r`Muy lejos del origen, la fracción se comporta como $\frac{-2x^3}{x^2}$.`, r`Far from the origin the fraction behaves like $\frac{-2x^3}{x^2}$.`),
      schritte: [
        s(t(r`Durch $x^2$ teilen`, r`Dividir entre $x^2$`, r`Divide by $x^2$`), r`$$f(x)=\frac{\frac{7}{x^2}-2x}{1+\frac{5}{x^2}}$$`, t(r`Der Nenner geht gegen $1$, der Zähler verhält sich wie $-2x$.`, r`El denominador tiende a $1$ y el numerador se comporta como $-2x$.`, r`The denominator tends to $1$, the numerator behaves like $-2x$.`)),
        s(t('Beide Seiten', 'Los dos lados', 'Both sides'), t(r`Für $x\to\infty$ ist $-2x$ negativ: $f(x)\to-\infty$. Für $x\to-\infty$ ist $-2x$ positiv: $f(x)\to\infty$.`, r`Para $x\to\infty$, $-2x$ es negativo: $f(x)\to-\infty$. Para $x\to-\infty$, $-2x$ es positivo: $f(x)\to\infty$.`, r`As $x\to\infty$, $-2x$ is negative: $f(x)\to-\infty$. As $x\to-\infty$, $-2x$ is positive: $f(x)\to\infty$.`)),
      ] },
    { id: 'jahrbuch', niveau: 2, punkte: 4, rechner: true,
      titel: t('Das Jahrbuch', 'El anuario', 'The yearbook'),
      aufgabe: [t(r`Eine Druckerei verlangt für ein Jahrbuch $450$ € Grundpreis und $6$ € pro Stück. Bei $x$ Büchern kostet eines im Schnitt $k(x)=\frac{450+6x}{x}$ Euro.`, r`Una imprenta cobra por un anuario $450$ € fijos y $6$ € por ejemplar. Con $x$ ejemplares, cada uno cuesta en promedio $k(x)=\frac{450+6x}{x}$ euros.`, r`A printer charges a fixed price of €$450$ for a yearbook plus €$6$ per copy. For $x$ copies, one costs $k(x)=\frac{450+6x}{x}$ euros on average.`)],
      felder: [
        zahl(t(r`Durchschnittspreis bei $90$ Büchern`, r`Precio medio con $90$ ejemplares`, r`Average price for $90$ copies`), 11, () => { let summe = 450; for (let i = 0; i < 90; i++) summe += 6; return summe / 90; }, { einheit: '€', fallen: [[990, t('Das ist der Gesamtpreis.', 'Ese es el precio total.', 'That is the total price.')], [5, t(r`Die $6$ € pro Stück fehlen noch.`, r`Faltan los $6$ € por ejemplar.`, r`The €$6$ per copy are still missing.`)]] }),
        zahl(t('Welchem Preis nähert man sich bei sehr vielen Büchern?', '¿A qué precio se acerca con muchísimos ejemplares?', 'Which price do you approach for a very large number of copies?'), 6, (m) => m.grenzwert((x) => (450 + 6 * x) / x), { einheit: '€', fallen: [[0, t('Der Stückpreis bleibt, egal wie viele Bücher man bestellt.', 'El precio por ejemplar se mantiene, sin importar cuántos se pidan.', 'The price per copy remains, however many you order.')]] }),
        zahl(t(r`Bei wie vielen Büchern kostet eines genau $7.50$ €?`, r`¿Con cuántos ejemplares cuesta cada uno exactamente $7.50$ €?`, r`For how many copies does one cost exactly €$7.50$?`), 300, (m) => m.nullstellen((x) => (450 + 6 * x) / x - 7.5, 10, 2000)[0], { fallen: [[60, t(r`Vom Preis gehen erst die $6$ € pro Stück ab.`, r`Al precio hay que restarle primero los $6$ € por ejemplar.`, r`First take the €$6$ per copy off the price.`)]] }),
      ],
      tipp: t(r`Schreibe $k(x)=\frac{450}{x}+6$.`, r`Escribe $k(x)=\frac{450}{x}+6$.`, r`Write $k(x)=\frac{450}{x}+6$.`),
      schritte: [
        s(t('Aufteilen', 'Separar', 'Split up'), r`$$k(x)=\frac{450}{x}+6$$`),
        s(t(r`$90$ Bücher`, r`$90$ ejemplares`, r`$90$ copies`), r`$$k(90)=\frac{450}{90}+6=11$$`),
        s(t('Sehr viele Bücher', 'Muchísimos ejemplares', 'Very many copies'), t(r`$\frac{450}{x}$ geht gegen $0$. Der Preis nähert sich $6$ €.`, r`$\frac{450}{x}$ tiende a $0$. El precio se acerca a $6$ €.`, r`$\frac{450}{x}$ tends to $0$. The price approaches €$6$.`)),
        s(t('Preis vorgeben', 'Fijar el precio', 'Set the price'), r`$$\frac{450}{x}+6=7.5\RA\frac{450}{x}=1.5$$`, r`$$x=\frac{450}{1.5}=300$$`),
      ] },
    { id: 'parameter', niveau: 3, punkte: 4, rechner: false,
      titel: t('Den Grenzwert vorgeben', 'Fijar el límite', 'Choosing the limit'),
      aufgabe: [t(r`Wähle $a$ so, dass $f(x)=\frac{ax^2+4x}{5x^2+3}$ gegen $0.6$ geht. Wähle die natürliche Zahl $n$ so, dass $g(x)=\frac{6x^n-1}{2x^4+x^2}$ gegen eine Zahl ungleich $0$ geht. Beides für $x\to\infty$.`, r`Elige $a$ para que $f(x)=\frac{ax^2+4x}{5x^2+3}$ tienda a $0.6$. Elige el número natural $n$ para que $g(x)=\frac{6x^n-1}{2x^4+x^2}$ tienda a un número distinto de $0$. Ambos casos para $x\to\infty$.`, r`Choose $a$ so that $f(x)=\frac{ax^2+4x}{5x^2+3}$ tends to $0.6$. Choose the natural number $n$ so that $g(x)=\frac{6x^n-1}{2x^4+x^2}$ tends to a number other than $0$. Both as $x\to\infty$.`)],
      felder: [
        zahl(r`$a=$`, 3, (m) => m.nullstellen((a) => m.grenzwert((x) => (a * x * x + 4 * x) / (5 * x * x + 3)) - 0.6, 0, 10)[0], { tol: 1e-5, fallen: [[0.6, t(r`Durch die $5$ im Nenner wird noch geteilt.`, r`Todavía se divide entre el $5$ del denominador.`, r`You still divide by the $5$ in the denominator.`)]] }),
        zahl(r`$n=$`, 4, (m) => [1, 2, 3, 4, 5, 6].find((n) => { const q = m.grenzwert((x) => (6 * x ** n - 1) / (2 * x ** 4 + x * x)); return Number.isFinite(q) && Math.abs(q) > 1e-6; }), { fallen: [[2, t(r`Entscheidend ist die höchste Potenz im Nenner.`, r`Lo decisivo es la potencia mayor del denominador.`, r`What matters is the highest power in the denominator.`)]] }),
        zahl(t(r`Grenzwert von $g$ für dieses $n$`, r`Límite de $g$ para ese $n$`, r`Limit of $g$ for this $n$`), 3, (m) => m.grenzwert((x) => (6 * x ** 4 - 1) / (2 * x ** 4 + x * x)), { fallen: [[6, t(r`Teile noch durch die $2$ im Nenner.`, r`Falta dividir entre el $2$ del denominador.`, r`You still have to divide by the $2$ in the denominator.`)]] }),
      ],
      tipp: t('Eine Zahl ungleich null gibt es nur, wenn beide Grade gleich sind.', 'Un número distinto de cero solo se obtiene si los dos grados son iguales.', 'You only get a number other than zero if both degrees are equal.'),
      schritte: [
        s(t(r`$a$ bestimmen`, r`Hallar $a$`, r`Find $a$`), t(r`$f(x)$ geht gegen $\frac a5$:`, r`$f(x)$ tiende a $\frac a5$:`, r`$f(x)$ tends to $\frac a5$:`), r`$$\frac a5=0.6\RA a=3$$`),
        s(t(r`$n$ bestimmen`, r`Hallar $n$`, r`Find $n$`), t(r`Der Nenner hat den Grad $4$. Der Zähler braucht denselben Grad, also $n=4$.`, r`El denominador tiene grado $4$. El numerador necesita el mismo grado; por tanto, $n=4$.`, r`The denominator has degree $4$. The numerator needs the same degree, so $n=4$.`)),
        s(t('Grenzwert', 'Límite', 'Limit'), r`$$\frac62=3$$`),
      ] },
  ],
};
