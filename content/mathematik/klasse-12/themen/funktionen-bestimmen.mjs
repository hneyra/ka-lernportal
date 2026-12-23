import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const { exp } = Math;
const kubisch = (x) => x ** 3 - 6 * x * x + 7 * x + 4;
const sprung = (x) => x - 0.25 * x * x, wanne = (x) => 0.5 * x ** 4 - 4 * x * x + 5, mulde = (x) => (4 * x - 3) * exp(2 * x);
const schiene = (x) => 0.05 * x ** 3 - 1.35 * x + 4;
const schar = (a) => (x) => x + (a * a) / x;

export default {
  id: 'funktionen-bestimmen', reihe: 40, bereich: 'ableitungen', farbe: 'blau', vorher: ['klasse-11/kurvendiskussion', 'klasse-11/tangente', 'klasse-11/funktionenschar', 'produkt-kettenregel'],
  slug: t('funktionen-aus-bedingungen', 'funciones-a-partir-de-condiciones', 'functions-from-conditions'),
  titel: t('Funktionen aus Bedingungen', 'Funciones a partir de condiciones', 'Functions from conditions'),
  kurz: t(
    'Aus Punkten, Steigungen und Wendepunkten den passenden Funktionsterm finden.',
    'Hallar la fórmula de una función a partir de puntos, pendientes y puntos de inflexión.',
    'Find the formula of a function from points, gradients and points of inflection.',
  ),
  suche: t(
    'Steckbriefaufgabe Funktionsterm bestimmen aufstellen Gleichungssystem Ansatz Koeffizienten modellieren knickfrei Trassierung Funktionenschar Parameter Ortskurve',
    'determinar función condiciones sistema de ecuaciones planteamiento coeficientes modelizar sin esquinas empalme familia de funciones parámetro lugar geométrico',
    'curve fitting find the equation simultaneous equations unknown coefficients modelling smooth join family of functions parameter locus',
  ),
  merke: [
    { titel: t('Sätze in Gleichungen übersetzen', 'Traducir frases a ecuaciones', 'Turning sentences into equations'), text: [
      { tabelle: [
        [t('Der Graph …', 'La gráfica…', 'The graph …'), t('Gleichung', 'Ecuación', 'Equation')],
        [t(r`geht durch $\pt{P}{u}{v}$`, r`pasa por $\pt{P}{u}{v}$`, r`passes through $\pt{P}{u}{v}$`), r`$f(u)=v$`],
        [t(r`hat bei $u$ die Steigung $m$`, r`tiene en $u$ la pendiente $m$`, r`has gradient $m$ at $u$`), r`$f'(u)=m$`],
        [t(r`hat bei $u$ einen Extrempunkt`, r`tiene un extremo en $u$`, r`has a turning point at $u$`), r`$f'(u)=0$`],
        [t(r`hat bei $u$ einen Wendepunkt`, r`tiene un punto de inflexión en $u$`, r`has a point of inflection at $u$`), r`$f''(u)=0$`],
      ] },
      t('Ist auch die Höhe des Punktes bekannt, bekommst du eine Gleichung mehr.', 'Si además se conoce la altura del punto, obtienes una ecuación más.', 'If you also know the height of the point, you get one more equation.'),
    ] },
    { titel: t('So gehst du vor', 'Así se procede', 'How to proceed'), text: [t(
      'Schreibe den Ansatz mit unbekannten Koeffizienten auf und leite ihn ab. Übersetze dann jeden Satz in eine Gleichung und löse das Gleichungssystem. Du brauchst so viele unabhängige Gleichungen wie Unbekannte.',
      'Escribe la función con coeficientes desconocidos y derívala. Después traduce cada frase a una ecuación y resuelve el sistema. Necesitas tantas ecuaciones independientes como incógnitas.',
      'Write down the function with unknown coefficients and differentiate it. Then turn each sentence into an equation and solve the system. You need as many independent equations as unknowns.')] },
    { titel: t('Symmetrie spart Arbeit', 'La simetría ahorra trabajo', 'Symmetry saves work'), text: [t(
      r`Ist der Graph einer ganzrationalen Funktion symmetrisch zur $y$-Achse, kommen nur gerade Hochzahlen vor. Bei Punktsymmetrie zum Ursprung sind es nur ungerade.`,
      r`Si la gráfica de un polinomio es simétrica respecto al eje $y$, solo hay exponentes pares. Si es simétrica respecto al origen, solo impares.`,
      r`If the graph of a polynomial is symmetrical about the $y$-axis, only even powers occur. With point symmetry about the origin, only odd powers occur.`)] },
    { titel: t('Am Ende prüfen', 'Comprobar al final', 'Check at the end'), text: [t(
      r`$f'(u)=0$ gilt auch an einem Sattelpunkt. Und $f''(u)=0$ allein sichert noch keinen Wendepunkt. Prüfe also mit dem fertigen Term, ob wirklich der verlangte Punkt entsteht.`,
      r`$f'(u)=0$ también se cumple en un punto de silla. Y $f''(u)=0$ por sí solo no asegura un punto de inflexión. Comprueba con la función ya hallada que sale de verdad el punto pedido.`,
      r`$f'(u)=0$ also holds at a saddle point. And $f''(u)=0$ alone does not guarantee a point of inflection. So use the finished formula to check that you really get the required point.`)] },
  ],
  beispiel: {
    aufgabe: [t(
      r`Gesucht ist $f(x)=ax^3+bx^2+cx+d$. Der Graph geht durch $\pt{S}{0}{4}$ und fällt im Wendepunkt $\pt{W}{2}{2}$ mit der Steigung $-5$. Wie lautet der Term?`,
      r`Se busca $f(x)=ax^3+bx^2+cx+d$. La gráfica pasa por $\pt{S}{0}{4}$ y en el punto de inflexión $\pt{W}{2}{2}$ baja con pendiente $-5$. ¿Cuál es la fórmula?`,
      r`We are looking for $f(x)=ax^3+bx^2+cx+d$. The graph passes through $\pt{S}{0}{4}$ and falls at the point of inflection $\pt{W}{2}{2}$ with gradient $-5$. What is the formula?`)],
    schritte: [
      s(t('Ableitungen', 'Derivadas', 'Derivatives'), r`$$f'(x)=3ax^2+2bx+c$$`, r`$$f''(x)=6ax+2b$$`),
      s(t('Bedingungen', 'Condiciones', 'Conditions'), r`$$\begin{aligned}f(0)=4&\RA d=4\\f''(2)=0&\RA 12a+2b=0\\f'(2)=-5&\RA 12a+4b+c=-5\\f(2)=2&\RA 8a+4b+2c+d=2\end{aligned}$$`),
      s(t('Gleichungssystem lösen', 'Resolver el sistema', 'Solve the system'), t(r`Aus der zweiten Zeile folgt $b=-6a$. Eingesetzt in die dritte Zeile ist $c=12a-5$. Beides kommt in die letzte Zeile:`, r`De la segunda línea sale $b=-6a$. Al sustituir en la tercera, $c=12a-5$. Ambas se llevan a la última línea:`, r`The second line gives $b=-6a$. Put into the third line, this gives $c=12a-5$. Both go into the last line:`),
        r`$$8a-24a+24a-10+4=2$$`, r`$$8a-6=2\RA a=1$$`, t(r`Damit sind $b=-6$ und $c=7$.`, r`Así, $b=-6$ y $c=7$.`, r`Hence $b=-6$ and $c=7$.`)),
      s(t('Probe', 'Comprobación', 'Check'), r`$$f(2)=8-24+14+4=2$$`, t(r`$f''(x)=6x-12$ wechselt bei $x=2$ das Vorzeichen. Es ist also wirklich ein Wendepunkt.`, r`$f''(x)=6x-12$ cambia de signo en $x=2$. Así que es de verdad un punto de inflexión.`, r`$f''(x)=6x-12$ changes sign at $x=2$. So it really is a point of inflection.`)),
    ],
    bild: {
      plot: { x: [-2, 6], y: [-4, 8], kurven: [{ f: kubisch, n: 'f', nx: 4.6, ny: 6 }, { f: (x) => 12 - 5 * x, stil: 'sek' }], punkte: [{ x: 2, y: 2, n: 'W', lage: 'ro' }] },
      alt: t('Graph dritten Grades durch (0|4) mit dem Wendepunkt W(2|2); die Tangente dort fällt mit der Steigung −5', 'Gráfica de tercer grado que pasa por (0; 4) con el punto de inflexión W(2; 2); la tangente en él baja con pendiente −5', 'Cubic graph through (0, 4) with the point of inflection W(2, 2); the tangent there falls with gradient −5'),
    },
    antwort: t(r`Die Funktion ist $f(x)=x^3-6x^2+7x+4$.`, r`La función es $f(x)=x^3-6x^2+7x+4$.`, r`The function is $f(x)=x^3-6x^2+7x+4$.`),
  },
  fehler: [
    { titel: t('Eine Bedingung übersehen', 'Pasar por alto una condición', 'Missing a condition'), text: [t(
      r`„Tiefpunkt $\pt{T}{2}{7}$“ enthält zwei Angaben: $f(2)=7$ und $f'(2)=0$.`,
      r`«Mínimo $\pt{T}{2}{7}$» contiene dos datos: $f(2)=7$ y $f'(2)=0$.`,
      r`“Minimum $\pt{T}{2}{7}$” contains two facts: $f(2)=7$ and $f'(2)=0$.`)] },
    { titel: t('In die falsche Funktion einsetzen', 'Sustituir en la función equivocada', 'Using the wrong function'), text: [t(
      r`Höhen gehören zu $f$, Steigungen zu $f'$, Wendestellen zu $f''$.`,
      r`Las alturas van con $f$, las pendientes con $f'$ y los puntos de inflexión con $f''$.`,
      r`Heights belong to $f$, gradients to $f'$, points of inflection to $f''$.`)] },
    { titel: t('Beim Ableiten die Buchstaben verlieren', 'Perder las letras al derivar', 'Losing the letters when differentiating'), text: [t(
      r`$a$, $b$ und $c$ sind feste Zahlen. Aus $ax^3$ wird $3ax^2$, und ein einzelnes $d$ fällt weg.`,
      r`$a$, $b$ y $c$ son números fijos. De $ax^3$ sale $3ax^2$, y una $d$ suelta desaparece.`,
      r`$a$, $b$ and $c$ are fixed numbers. $ax^3$ becomes $3ax^2$, and a single $d$ disappears.`)] },
  ],
  aufgaben: [
    {
      id: 'saetze-uebersetzen', niveau: 1, punkte: 3, rechner: false,
      titel: t('Was steckt in dem Satz?', '¿Qué dice la frase?', 'What does the sentence say?'),
      aufgabe: [t(r`Übersetze die Aussagen über den Graphen von $f$ in Gleichungen.`, r`Traduce a ecuaciones las afirmaciones sobre la gráfica de $f$.`, r`Turn the statements about the graph of $f$ into equations.`)],
      felder: [
        wahl(t(r`„Der Graph berührt bei $x=-3$ die $x$-Achse.“`, r`«La gráfica toca el eje $x$ en $x=-3$, sin cruzarlo».`, r`“The graph touches the $x$-axis at $x=-3$.”`), [
          r`$f(-3)=0,\; f''(-3)=0$`, r`$f(0)=-3,\; f'(0)=0$`, r`$f(-3)=0,\; f'(-3)=0$`,
        ], 2, 'begriff', { warum: [
          t(r`$f''$ gehört zu einem Wendepunkt. Wie steil ist der Graph an der Berührstelle?`, r`$f''$ corresponde a un punto de inflexión. ¿Qué pendiente tiene la gráfica donde toca el eje?`, r`$f''$ belongs to a point of inflection. How steep is the graph where it touches?`),
          t(r`Hier sind Stelle und Höhe vertauscht.`, r`Aquí están cambiados el valor de $x$ y la altura.`, r`Here the $x$-value and the height are swapped.`), null] }),
        wahl(t(r`„Im Wendepunkt bei $x=4$ hat der Graph die Steigung $2$.“`, r`«En el punto de inflexión en $x=4$ la gráfica tiene pendiente $2$».`, r`“At the point of inflection at $x=4$ the graph has gradient $2$.”`), [
          r`$f'(4)=0,\; f''(4)=2$`, r`$f'(4)=2,\; f''(4)=0$`, r`$f(4)=2,\; f''(4)=0$`,
        ], 1, 'begriff', { warum: [
          t(r`Die Steigung ist der Wert von $f'$.`, r`La pendiente es el valor de $f'$.`, r`The gradient is the value of $f'$.`), null,
          t(r`$f(4)$ ist die Höhe, nicht die Steigung.`, r`$f(4)$ es la altura, no la pendiente.`, r`$f(4)$ is the height, not the gradient.`)] }),
        zahl(t(r`Die Tangente bei $x=2$ hat die Gleichung $y=3x+1$. Dann ist $f(2)=$`, r`La tangente en $x=2$ tiene la ecuación $y=3x+1$. Entonces $f(2)=$`, r`The tangent at $x=2$ has the equation $y=3x+1$. Then $f(2)=$`), 7, () => 3 * 2 + 1, { fallen: [
          [3, t(r`Das ist die Steigung, also $f'(2)$.`, r`Esa es la pendiente, es decir, $f'(2)$.`, r`That is the gradient, so $f'(2)$.`), (m) => m.d((x) => 3 * x + 1)(2)],
          [1, t(r`Das ist die Höhe der Tangente bei $x=0$.`, r`Esa es la altura de la tangente en $x=0$.`, r`That is the height of the tangent at $x=0$.`), () => 3 * 0 + 1]] }),
      ],
      tipp: t(r`Frage bei jedem Satz: Geht es um eine Höhe, eine Steigung oder um die Krümmung?`, r`Pregúntate en cada frase: ¿habla de una altura, de una pendiente o de la curvatura?`, r`Ask yourself for each sentence: is it about a height, a gradient or the curvature?`),
      schritte: [
        s(t('Berühren', 'Tocar', 'Touching'), t(r`Der Punkt liegt auf der $x$-Achse: $f(-3)=0$. Dort verläuft der Graph waagerecht: $f'(-3)=0$.`, r`El punto está en el eje $x$: $f(-3)=0$. Ahí la gráfica es horizontal: $f'(-3)=0$.`, r`The point is on the $x$-axis: $f(-3)=0$. The graph is horizontal there: $f'(-3)=0$.`)),
        s(t('Wendepunkt mit Steigung', 'Punto de inflexión con pendiente', 'Point of inflection with gradient'), t(r`Der Wendepunkt liefert $f''(4)=0$, die Steigung liefert $f'(4)=2$.`, r`El punto de inflexión da $f''(4)=0$ y la pendiente da $f'(4)=2$.`, r`The point of inflection gives $f''(4)=0$, the gradient gives $f'(4)=2$.`)),
        s(t('Tangente', 'Tangente', 'Tangent'), t('Graph und Tangente haben den Berührpunkt gemeinsam:', 'La gráfica y la tangente comparten el punto de contacto:', 'The graph and the tangent share the point of contact:'), r`$$3\mal2+1=7$$`),
      ],
    },
    {
      id: 'delfinsprung', niveau: 1, punkte: 4, rechner: false,
      titel: t('Der Delfin springt', 'El salto del delfín', 'The dolphin jumps'),
      aufgabe: [t(r`Ein Delfin springt aus dem Wasser und taucht $4$ m weiter wieder ein. Seine Bahn beschreibt $f(x)=ax^2+bx$ in Metern; die Wasseroberfläche ist die $x$-Achse. Beim Absprung im Ursprung ist die Steigung $1$.`, r`Un delfín salta fuera del agua y vuelve a entrar $4$ m más allá. Su trayectoria es $f(x)=ax^2+bx$, en metros; la superficie del agua es el eje $x$. Al saltar, en el origen, la pendiente es $1$.`, r`A dolphin jumps out of the water and dives back in $4$ m further on. Its path is $f(x)=ax^2+bx$ in metres; the surface of the water is the $x$-axis. At the take-off in the origin the gradient is $1$.`)],
      felder: [
        zahl(r`$b=$`, 1, (m) => m.steckbrief([2, 1], [[1, 0, 1], [0, 4, 0]])[1]),
        zahl(r`$a=$`, -0.25, (m) => m.steckbrief([2, 1], [[1, 0, 1], [0, 4, 0]])[0], { fallen: [[-0.125, t(r`Du hast $f'(4)=0$ benutzt. Beim Eintauchen ist aber die Höhe null.`, r`Usaste $f'(4)=0$. Pero al entrar en el agua lo que vale cero es la altura.`, r`You used $f'(4)=0$. But when it dives in, it is the height that is zero.`), (m) => m.steckbrief([2, 1], [[1, 0, 1], [1, 4, 0]])[0]]] }),
        zahl(t('Größte Höhe über dem Wasser (in Metern)', 'Altura máxima sobre el agua (en metros)', 'Greatest height above the water (in metres)'), 1, (m) => m.gipfel(sprung, 0, 4), { fallen: [[2, t('Das ist die Stelle. Gefragt ist die Höhe dort.', 'Ese es el valor de $x$. Se pregunta la altura en ese punto.', 'That is the position. The question asks for the height there.'), (m) => m.maxStelle(sprung, 0, 4)]] }),
      ],
      tipp: t(r`Eine Angabe betrifft die Steigung bei $x=0$, die andere die Höhe bei $x=4$.`, r`Un dato habla de la pendiente en $x=0$ y el otro de la altura en $x=4$.`, r`One fact is about the gradient at $x=0$, the other about the height at $x=4$.`),
      schritte: [
        s(t('Steigung am Anfang', 'Pendiente al inicio', 'Gradient at the start'), r`$$f'(x)=2ax+b$$`, r`$$f'(0)=1\RA b=1$$`),
        s(t('Eintauchen', 'Entrada en el agua', 'Diving in'), r`$$f(4)=0\RA 16a+4=0$$`, r`$$a=-\frac{4}{16}=-0.25$$`),
        s(t('Höchster Punkt', 'Punto más alto', 'Highest point'), r`$$-0.5x+1=0\RA x=2$$`, r`$$-0.25\mal2^2+2=1$$`, t('Die Parabel ist nach unten geöffnet. Also ist das der höchste Punkt.', 'La parábola se abre hacia abajo. Por eso es el punto más alto.', 'The parabola opens downwards. So this is the highest point.'),
          { plot: { x: [-1, 5], y: [-1, 2], kurven: [{ f: sprung, von: 0, bis: 4 }], punkte: [{ x: 0, y: 0 }, { x: 4, y: 0 }, { x: 2, y: 1, n: 'H', lage: 'o' }] }, alt: t('Parabelbogen vom Ursprung bis (4|0) mit dem Hochpunkt H(2|1)', 'Arco de parábola del origen a (4; 0) con el máximo H(2; 1)', 'Parabolic arc from the origin to (4, 0) with the maximum H(2, 1)') }),
      ],
    },
    {
      id: 'symmetrie-nutzen', niveau: 2, punkte: 5, rechner: false,
      titel: t('Symmetrie nutzen', 'Aprovechar la simetría', 'Using symmetry'),
      aufgabe: [t(r`Ein Graph vierten Grades ist symmetrisch zur $y$-Achse und geht durch $\pt{S}{0}{5}$. An der Stelle $x=2$ berührt er die waagerechte Gerade $y=-3$.`, r`La gráfica de un polinomio de cuarto grado es simétrica respecto al eje $y$ y pasa por $\pt{S}{0}{5}$. En $x=2$ toca la recta horizontal $y=-3$.`, r`The graph of a polynomial of degree four is symmetrical about the $y$-axis and passes through $\pt{S}{0}{5}$. At $x=2$ it touches the horizontal line $y=-3$.`)],
      felder: [
        wahl(t('Welcher Ansatz passt?', '¿Qué planteamiento sirve?', 'Which general form fits?'), [r`$ax^4+bx^3+c$`, r`$ax^4+bx^2+c$`, r`$ax^4+bx^2+cx$`], 1, 'begriff', { warum: [
          t(r`$x^3$ hat eine ungerade Hochzahl.`, r`$x^3$ tiene exponente impar.`, r`$x^3$ has an odd power.`), null,
          t(r`$cx$ stört die Symmetrie, und der Graph ginge durch den Ursprung.`, r`$cx$ rompe la simetría y la gráfica pasaría por el origen.`, r`$cx$ breaks the symmetry, and the graph would pass through the origin.`)] }),
        zahl(t(r`Koeffizient von $x^4$`, r`Coeficiente de $x^4$`, r`Coefficient of $x^4$`), 0.5, (m) => m.steckbrief([4, 2, 0], [[0, 0, 5], [0, 2, -3], [1, 2, 0]])[0]),
        zahl(t(r`Koeffizient von $x^2$`, r`Coeficiente de $x^2$`, r`Coefficient of $x^2$`), -4, (m) => m.steckbrief([4, 2, 0], [[0, 0, 5], [0, 2, -3], [1, 2, 0]])[1], { fallen: [[4, t(r`Prüfe das Vorzeichen in der Gleichung für $f'(2)=0$.`, r`Revisa el signo en la ecuación de $f'(2)=0$.`, r`Check the sign in the equation for $f'(2)=0$.`), () => 8 * 0.5]] }),
      ],
      tipp: t(r`„Berührt“ liefert zwei Gleichungen: eine für die Höhe und eine für die Steigung.`, r`«Toca» da dos ecuaciones: una para la altura y otra para la pendiente.`, r`“Touches” gives two equations: one for the height and one for the gradient.`),
      schritte: [
        s(t('Ansatz', 'Planteamiento', 'General form'), t('Nur gerade Hochzahlen:', 'Solo exponentes pares:', 'Only even powers:'), r`$$f(x)=ax^4+bx^2+c$$`, r`$$f'(x)=4ax^3+2bx$$`),
        s(t('Bedingungen', 'Condiciones', 'Conditions'), t(r`In der zweiten Zeile ist $c=5$ schon eingesetzt.`, r`En la segunda línea ya se sustituyó $c=5$.`, r`The second line already uses $c=5$.`), r`$$\begin{aligned}f(0)=5&\RA c=5\\f(2)=-3&\RA 16a+4b=-8\\f'(2)=0&\RA 32a+4b=0\end{aligned}$$`),
        s(t('Lösen', 'Resolver', 'Solve'), t(r`Die letzte Zeile gibt $b=-8a$. Eingesetzt:`, r`La última línea da $b=-8a$. Al sustituir:`, r`The last line gives $b=-8a$. Substituting:`), r`$$16a-32a=-8\RA a=0.5$$`, r`$$b=-8\mal0.5=-4$$`),
        s(t('Probe', 'Comprobación', 'Check'), r`$$0.5\mal16-4\mal4+5=-3$$`, t(r`$f'(x)=2x\mul(x^2-4)$ ist bei $x=2$ null, die Tangente ist also waagerecht.`, r`$f'(x)=2x\mul(x^2-4)$ vale cero en $x=2$, así que la tangente es horizontal.`, r`$f'(x)=2x\mul(x^2-4)$ is zero at $x=2$, so the tangent is horizontal.`),
          { plot: { x: [-4, 4], y: [-4, 6], kurven: [{ f: () => -3, stil: 'sek' }, { f: wanne }], punkte: [{ x: 2, y: -3 }] }, alt: t('W-förmiger Graph, symmetrisch zur y-Achse, durch (0|5); bei x = 2 berührt er die Gerade y = −3', 'Gráfica en forma de W, simétrica respecto al eje y, que pasa por (0; 5); en x = 2 toca la recta y = −3', 'W-shaped graph, symmetrical about the y-axis, through (0, 5); at x = 2 it touches the line y = −3') }),
      ],
    },
    {
      id: 'ansatz-mit-e', niveau: 2, punkte: 5, rechner: false,
      titel: t('Ein Ansatz mit e', 'Un planteamiento con e', 'A form with e'),
      aufgabe: [t(r`Der Graph von $f(x)=(ax+b)\mul e^{2x}$ geht durch $\pt{P}{0}{-3}$ und hat dort die Steigung $-2$.`, r`La gráfica de $f(x)=(ax+b)\mul e^{2x}$ pasa por $\pt{P}{0}{-3}$ y tiene ahí la pendiente $-2$.`, r`The graph of $f(x)=(ax+b)\mul e^{2x}$ passes through $\pt{P}{0}{-3}$ and has gradient $-2$ there.`)],
      felder: [
        zahl(r`$b=$`, -3, (m) => m.nullstellen((b) => b * exp(2 * 0) + 3, -7.3, 9.1)[0]),
        zahl(r`$a=$`, 4, (m) => m.nullstellen((a) => m.d((x) => (a * x - 3) * exp(2 * x))(0) + 2, -7.3, 9.1)[0], { fallen: [
          [-2, t(r`Auch $e^{2x}$ muss abgeleitet werden: Produktregel.`, r`También hay que derivar $e^{2x}$: regla del producto.`, r`$e^{2x}$ has to be differentiated as well: product rule.`), (m) => m.d((x) => -2 * x - 3)(0)],
          [1, t(r`Die innere Ableitung fehlt: $e^{2x}$ hat die Ableitung $2e^{2x}$.`, r`Falta la derivada interior: la derivada de $e^{2x}$ es $2e^{2x}$.`, r`The inner derivative is missing: $e^{2x}$ has the derivative $2e^{2x}$.`), () => -2 + 3]] }),
        zahl(t(r`Der Tiefpunkt liegt bei $x=$`, r`El mínimo está en $x=$`, r`The minimum is at $x=$`), 0.25, (m) => m.maxStelle((x) => -mulde(x), -2, 1), { tol: 0.005, fallen: [[0.75, t(r`Das ist die Nullstelle von $f$.`, r`Ese es el cero de $f$.`, r`That is the zero of $f$.`), (m) => m.nullstellen(mulde, -3.3, 3.1)[0]]] }),
      ],
      tipp: t(r`Setze zuerst $x=0$ in $f$ ein. Für die Steigung brauchst du die Produktregel.`, r`Primero sustituye $x=0$ en $f$. Para la pendiente necesitas la regla del producto.`, r`First put $x=0$ into $f$. For the gradient you need the product rule.`),
      schritte: [
        s(t('Punkt einsetzen', 'Sustituir el punto', 'Use the point'), r`$$f(0)=b\mul e^0=b\RA b=-3$$`),
        s(t('Ableiten', 'Derivar', 'Differentiate'), r`$$\begin{aligned}f'(x)&=a\mul e^{2x}+(ax-3)\mul2e^{2x}\\&=(2ax+a-6)\mul e^{2x}\end{aligned}$$`),
        s(t('Steigung einsetzen', 'Sustituir la pendiente', 'Use the gradient'), r`$$f'(0)=-2\RA a-6=-2$$`, t(r`Also ist $a=4$ und $f(x)=(4x-3)\mul e^{2x}$.`, r`Por tanto, $a=4$ y $f(x)=(4x-3)\mul e^{2x}$.`, r`So $a=4$ and $f(x)=(4x-3)\mul e^{2x}$.`)),
        s(t('Tiefpunkt', 'Mínimo', 'Minimum'), t(r`Mit $a=4$ ist $f'(x)=(8x-2)\mul e^{2x}$. Der Faktor $e^{2x}$ ist immer positiv.`, r`Con $a=4$ queda $f'(x)=(8x-2)\mul e^{2x}$. El factor $e^{2x}$ siempre es positivo.`, r`With $a=4$ we get $f'(x)=(8x-2)\mul e^{2x}$. The factor $e^{2x}$ is always positive.`), r`$$8x-2=0\RA x=0.25$$`, t(r`Davor ist $8x-2$ negativ, danach positiv: Tiefpunkt.`, r`Antes, $8x-2$ es negativo; después, positivo: mínimo.`, r`Before that $8x-2$ is negative, afterwards positive: a minimum.`)),
      ],
    },
    {
      id: 'tiefpunkte-einer-schar', niveau: 3, punkte: 5, rechner: false,
      titel: t('Tiefpunkte auf einer Linie', 'Mínimos sobre una línea', 'Minima on a line'),
      aufgabe: [t(r`Für jedes $a>0$ gibt es eine Funktion $f_a(x)=x+\frac{a^2}{x}$ mit $x>0$. Jeder Graph dieser Schar hat genau einen Tiefpunkt.`, r`Para cada $a>0$ hay una función $f_a(x)=x+\frac{a^2}{x}$ con $x>0$. Cada gráfica de esta familia tiene exactamente un mínimo.`, r`For each $a>0$ there is a function $f_a(x)=x+\frac{a^2}{x}$ with $x>0$. Each graph of this family has exactly one minimum.`)],
      felder: [
        wahl(t('An welcher Stelle liegt der Tiefpunkt?', '¿En qué valor de x está el mínimo?', 'At which value of x is the minimum?'), [r`$x=a^2$`, r`$x=2a$`, r`$x=a$`, r`$x=\sqrt{a}$`], 2, (m) => { const q = m.extrem(schar(3), 1, 20); return [9, 6, 3, Math.sqrt(3)].findIndex((x) => Math.abs(x - q) < 1e-6); }, { warum: [
          t(r`Aus $x^2=a^2$ musst du noch die Wurzel ziehen.`, r`En $x^2=a^2$ falta sacar la raíz.`, r`You still have to take the square root of $x^2=a^2$.`),
          t(r`Das ist die Höhe des Tiefpunkts, nicht die Stelle.`, r`Esa es la altura del mínimo, no su posición.`, r`That is the height of the minimum, not its position.`), null,
          t(r`In der Ableitung steht $a^2$, nicht $a$.`, r`En la derivada aparece $a^2$, no $a$.`, r`The derivative contains $a^2$, not $a$.`)] }),
        zahl(t(r`Für welches $a$ hat der Tiefpunkt die Höhe $10$?`, r`¿Para qué $a$ tiene el mínimo altura $10$?`, r`For which $a$ does the minimum have height $10$?`), 5, (m) => m.erste((a) => a > 0 && Number.isInteger(a) && Math.abs(-m.gipfel((x) => -schar(a)(x), 0.01, 60) - 10) < 1e-6), { fallen: [
          [10, t(r`Bei $a=10$ liegt der Tiefpunkt an der Stelle $x=10$. Gefragt ist nach der Höhe.`, r`Con $a=10$, el mínimo está en $x=10$. Se pregunta por la altura.`, r`For $a=10$ the minimum is at $x=10$. The question is about the height.`), (m) => Math.round(m.extrem(schar(10), 1, 40))]] }),
        wahl(t('Auf welchem Graphen liegen alle Tiefpunkte der Schar?', '¿Sobre qué gráfica están todos los mínimos de la familia?', 'On which graph do all the minima of the family lie?'), [r`$y=x$`, r`$y=x^2$`, r`$y=\frac2x$`, r`$y=2x$`], 3, (m) => { const w = [1.5, 3].map((a) => { const x = m.extrem(schar(a), 0.5, 20); return [x, schar(a)(x)]; }); return [(x) => x, (x) => x * x, (x) => 2 / x, (x) => 2 * x].findIndex((g) => w.every(([x, y]) => Math.abs(g(x) - y) < 1e-5)); }, { warum: [
          t(r`Für $a=1$ liegt der Tiefpunkt bei $\pt{}{1}{2}$. Dieser Punkt passt nicht.`, r`Para $a=1$, el mínimo está en $\pt{}{1}{2}$. Ese punto no encaja.`, r`For $a=1$ the minimum is at $\pt{}{1}{2}$. This point does not fit.`),
          t(r`Das passt nur zu $a=2$. Prüfe auch $a=1$: Der Tiefpunkt ist $\pt{}{1}{2}$.`, r`Eso solo encaja con $a=2$. Prueba también $a=1$: el mínimo es $\pt{}{1}{2}$.`, r`This only fits $a=2$. Check $a=1$ as well: the minimum is $\pt{}{1}{2}$.`),
          t(r`Das passt nur zu $a=1$. Prüfe auch $a=2$: Der Tiefpunkt ist $\pt{}{2}{4}$.`, r`Eso solo encaja con $a=1$. Prueba también $a=2$: el mínimo es $\pt{}{2}{4}$.`, r`This only fits $a=1$. Check $a=2$ as well: the minimum is $\pt{}{2}{4}$.`), null] }),
      ],
      tipp: t(r`$a^2$ ist beim Ableiten eine feste Zahl. Die Ableitung von $\frac1x$ ist $-\frac1{x^2}$.`, r`Al derivar, $a^2$ es un número fijo. La derivada de $\frac1x$ es $-\frac1{x^2}$.`, r`When you differentiate, $a^2$ is a fixed number. The derivative of $\frac1x$ is $-\frac1{x^2}$.`),
      schritte: [
        s(t('Stelle', 'Posición', 'Position'), r`$$f_a'(x)=1-\frac{a^2}{x^2}$$`, r`$$1-\frac{a^2}{x^2}=0\RA x^2=a^2$$`, t(r`Wegen $x>0$ und $a>0$ bleibt nur $x=a$. Links davon ist die Ableitung negativ, rechts positiv: Tiefpunkt.`, r`Como $x>0$ y $a>0$, solo queda $x=a$. A la izquierda la derivada es negativa y a la derecha, positiva: mínimo.`, r`Since $x>0$ and $a>0$, only $x=a$ remains. To the left the derivative is negative, to the right positive: a minimum.`)),
        s(t('Höhe', 'Altura', 'Height'), r`$$f_a(a)=a+\frac{a^2}{a}=2a$$`, r`$$2a=10\RA a=5$$`),
        s(t('Gemeinsame Linie', 'Línea común', 'Common line'), t(r`Der Tiefpunkt ist $\pt{T}{a}{2a}$. Seine Höhe ist immer das Doppelte von $x$. Alle Tiefpunkte liegen auf $y=2x$.`, r`El mínimo es $\pt{T}{a}{2a}$. Su altura siempre es el doble de $x$. Todos los mínimos están sobre $y=2x$.`, r`The minimum is $\pt{T}{a}{2a}$. Its height is always twice $x$. All the minima lie on $y=2x$.`),
          { plot: { x: [-1, 7], y: [-1, 9], kurven: [...[1, 2, 3].map((a) => ({ f: schar(a), von: 0.1, bis: 7 })), { f: (x) => 2 * x, von: 0, bis: 4.5, stil: 'sek' }], punkte: [1, 2, 3].map((a) => ({ x: a, y: 2 * a })) },
            alt: t('Drei Graphen der Schar für a = 1, 2 und 3; ihre Tiefpunkte liegen auf der Geraden y = 2x', 'Tres gráficas de la familia para a = 1, 2 y 3; sus mínimos están sobre la recta y = 2x', 'Three graphs of the family for a = 1, 2 and 3; their minima lie on the line y = 2x') }),
      ],
    },
    {
      id: 'kugelbahn', niveau: 3, punkte: 6, rechner: false,
      titel: t('Die Kugelbahn', 'La pista de canicas', 'The marble run'),
      aufgabe: [
        t(r`Eine gerade Schiene verläuft entlang $g(x)=4-1.35x$ für $x\le0$. Bei $\pt{A}{0}{4}$ soll ein gebogenes Stück $f(x)=ax^3+bx^2+cx+d$ anschließen, das bei $x=3$ waagerecht endet. Einheit: Dezimeter. Am Übergang sollen Höhe, Steigung und zweite Ableitung übereinstimmen.`, r`Un carril recto sigue la línea $g(x)=4-1.35x$ para $x\le0$. En $\pt{A}{0}{4}$ debe continuar un tramo curvo $f(x)=ax^3+bx^2+cx+d$ que termina horizontal en $x=3$. Unidad: decímetros. En la unión deben coincidir la altura, la pendiente y la segunda derivada.`, r`A straight rail follows $g(x)=4-1.35x$ for $x\le0$. At $\pt{A}{0}{4}$ a curved piece $f(x)=ax^3+bx^2+cx+d$ is to follow, ending horizontally at $x=3$. Unit: decimetres. Where they join, height, gradient and second derivative are to agree.`),
      ],
      felder: [
        wahl(t('Welche Bedingung verhindert einen Knick am Übergang?', '¿Qué condición evita una esquina en la unión?', 'Which condition prevents a sharp corner at the join?'), [r`$f(0)=4$`, r`$f'(3)=0$`, r`$f''(0)=0$`, r`$f'(0)=-1.35$`], 3, 'begriff', { warum: [
          t('Damit passt nur die Höhe. Eine Ecke wäre noch möglich.', 'Con eso solo coincide la altura. Aún podría haber una esquina.', 'This only makes the heights agree. There could still be a corner.'),
          t('Das betrifft das Ende der Bahn.', 'Eso se refiere al final de la pista.', 'This is about the end of the run.'),
          t('Das betrifft die Krümmung. Ein Knick ist ein Sprung der Steigung.', 'Eso se refiere a la curvatura. Una esquina es un salto de la pendiente.', 'This is about curvature. A corner is a jump in the gradient.'), null] }),
        zahl(r`$a=$`, 0.05, (m) => m.steckbrief([3, 2, 1, 0], [[0, 0, 4], [1, 0, -1.35], [2, 0, 0], [1, 3, 0]])[0], { tol: 0.0005, fallen: [[0.15, t(r`Beim Ableiten wird aus $ax^3$ der Term $3ax^2$. Die $3$ fehlt.`, r`Al derivar, $ax^3$ pasa a ser $3ax^2$. Falta el $3$.`, r`Differentiating turns $ax^3$ into $3ax^2$. The $3$ is missing.`), () => 1.35 / 3 ** 2]] }),
        zahl(t(r`In welcher Höhe endet die Bahn (in Dezimetern)?`, r`¿A qué altura termina la pista (en decímetros)?`, r`At what height does the run end (in decimetres)?`), 1.3, () => schiene(3), { fallen: [[0, t('Dort ist die Steigung null, nicht die Höhe.', 'Ahí lo que vale cero es la pendiente, no la altura.', 'The gradient is zero there, not the height.'), (m) => m.d(schiene)(3)]] }),
      ],
      tipp: t(r`Drei der vier Bedingungen gelten bei $x=0$. Sie liefern $b$, $c$ und $d$ fast ohne Rechnung.`, r`Tres de las cuatro condiciones se refieren a $x=0$. Dan $b$, $c$ y $d$ casi sin cálculos.`, r`Three of the four conditions apply at $x=0$. They give $b$, $c$ and $d$ with hardly any work.`),
      schritte: [
        s(t(r`Bedingungen bei $x=0$`, r`Condiciones en $x=0$`, r`Conditions at $x=0$`), t(r`Die Schiene hat bei $x=0$ die Höhe $4$, die Steigung $-1.35$ und die zweite Ableitung $0$. Ohne Knick heißt: gleiche Steigung.`, r`En $x=0$ el carril tiene altura $4$, pendiente $-1.35$ y segunda derivada $0$. Sin esquina significa: igual pendiente.`, r`At $x=0$ the rail has height $4$, gradient $-1.35$ and second derivative $0$. No corner means: equal gradient.`), r`$$\begin{aligned}f(0)=4&\RA d=4\\f'(0)=-1.35&\RA c=-1.35\\f''(0)=0&\RA b=0\end{aligned}$$`),
        s(t('Waagerechtes Ende', 'Final horizontal', 'Horizontal end'), r`$$f'(x)=3ax^2-1.35$$`, r`$$f'(3)=0\RA 27a-1.35=0$$`, r`$$a=\frac{1.35}{27}=0.05$$`),
        s(t('Höhe am Ende', 'Altura al final', 'Height at the end'), r`$$0.05\mal3^3-1.35\mal3+4=1.3$$`,
          { plot: { x: [-1, 4], y: [0, 6], kurven: [{ f: (x) => 4 - 1.35 * x, von: -1, bis: 0, stil: 'sek', n: 'g', nx: -0.6, ny: -12 }, { f: schiene, von: 0, bis: 3, n: 'f', nx: 1.4, ny: -10 }], punkte: [{ x: 0, y: 4, n: 'A', lage: 'ro' }, { x: 3, y: 1.3 }] }, alt: t('Fallende Gerade g bis A(0|4), danach ohne Knick die Kurve f bis zum waagerechten Ende bei (3|1,3)', 'Recta descendente g hasta A(0; 4) y después, sin esquina, la curva f hasta el final horizontal en (3; 1,3)', 'Falling line g up to A(0, 4), then without a corner the curve f to its horizontal end at (3, 1.3)') }),
      ],
    },
  ],
};
