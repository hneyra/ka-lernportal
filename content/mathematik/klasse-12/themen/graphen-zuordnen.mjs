import { t, r, s, zahl, menge, wahl } from '../../../helfer.mjs';

const { exp } = Math;
// Beispiel: F, f und f′
const F0 = (x) => x ** 4 / 2 - x ** 3 + 1, f0 = (x) => 2 * x ** 3 - 3 * x * x, g0 = (x) => 6 * x * x - 6 * x;
const dreier = (x) => 0.5 * (x + 1) * (x - 1) * (x - 4);
const eF = (x) => exp(x - 1) - x - 1, ef = (x) => exp(x - 1) - 1, eg = (x) => exp(x - 1);
// f′ aus zwei Strecken und die Funktion dazu
const strecken = (x) => (x <= 3 ? 2 : 8 - 2 * x), weg = (x) => (x <= 3 ? 1 + 2 * x : 7 + 2 * (x - 3) - (x - 3) ** 2);
const bogen = (x) => -x * x + 4 * x - 6, Bogen = (x) => -(x ** 3) / 3 + 2 * x * x - 6 * x + 32 / 3;
const buchstaben = ['A', 'B', 'C'].map((x) => t(`Graph ${x}`, `Gráfica ${x}`, `Graph ${x}`));

export default {
  id: 'graphen-zuordnen', reihe: 80, bereich: 'integrale', farbe: 'violett', vorher: ['stammfunktion', 'klasse-11/monotonie', 'klasse-11/kurvendiskussion'],
  slug: t('graphen-von-stammfunktion-und-ableitung', 'graficas-de-primitiva-y-derivada', 'graphs-of-antiderivative-and-derivative'),
  titel: t('Graphen von F, f und f′', 'Gráficas de F, f y f′', 'Graphs of F, f and f′'),
  kurz: t(
    'Drei Graphen, eine Familie: erkennen, welcher zu welcher Funktion gehört.',
    'Tres gráficas, una familia: reconocer cuál corresponde a cada función.',
    'Three graphs, one family: recognise which one belongs to which function.',
  ),
  suche: t(
    'Zuordnung Graph Ableitungsgraph Stammfunktion Zusammenhang graphisch ableiten graphisch integrieren Vorzeichenwechsel Wendepunkt',
    'relacionar gráfica derivada primitiva antiderivada correspondencia cambio de signo punto de inflexión',
    'matching graph gradient function antiderivative sketch derivative sign change point of inflection',
  ),
  merke: [
    { titel: t('Eine Stufe tiefer steht die Steigung', 'Un nivel más abajo está la pendiente', 'One level down is the gradient'), text: [t(
      r`Es gilt $F'=f$. Der Graph von $f$ zeigt also die Steigung von $F$, und der Graph von $f'$ zeigt die Steigung von $f$. Beide Paare funktionieren gleich.`,
      r`Se cumple $F'=f$. La gráfica de $f$ muestra, por tanto, la pendiente de $F$, y la gráfica de $f'$ muestra la pendiente de $f$. Las dos parejas funcionan igual.`,
      r`We have $F'=f$. So the graph of $f$ shows the gradient of $F$, and the graph of $f'$ shows the gradient of $f$. Both pairs work the same way.`)] },
    { titel: t('Übersetzen', 'Traducir', 'Translating'), text: [
      { tabelle: [
        [t('Ableitung', 'Derivada', 'Derivative'), t('Funktion', 'Función', 'Function')],
        [t('positiv', 'positiva', 'positive'), t('steigt', 'crece', 'increases')],
        [t('Nullstelle, Zeichen wechselt', 'cero, cambia el signo', 'zero, sign changes'), t('Extrempunkt', 'extremo', 'turning point')],
        [t('Nullstelle, Zeichen bleibt', 'cero, el signo se mantiene', 'zero, sign stays'), t('Sattelpunkt', 'punto de silla', 'saddle point')],
        [t('Extrempunkt', 'extremo', 'turning point'), t('Wendepunkt', 'punto de inflexión', 'point of inflection')],
      ] },
    ] },
    { titel: t('Die Höhe bleibt offen', 'La altura queda abierta', 'The height stays open'), text: [t(
      r`Aus $f$ kennst du nur die Form von $F$. Der Graph darf nach oben oder unten verschoben sein. Fest liegt der Unterschied: $F(b)-F(a)$ ist das Integral von $f$ zwischen $a$ und $b$.`,
      r`A partir de $f$ solo conoces la forma de $F$. La gráfica puede estar desplazada hacia arriba o hacia abajo. Lo que sí está fijado es la diferencia: $F(b)-F(a)$ es la integral de $f$ entre $a$ y $b$.`,
      r`From $f$ you only know the shape of $F$. The graph may be shifted up or down. What is fixed is the difference: $F(b)-F(a)$ is the integral of $f$ between $a$ and $b$.`)] },
  ],
  beispiel: {
    aufgabe: [
      t(r`Die Graphen gehören zu $F$, $f$ und $f'$, aber die Reihenfolge ist durcheinander. Ordne sie zu.`, r`Las gráficas son de $F$, $f$ y $f'$, pero están desordenadas. Asigna cada una.`, r`The graphs belong to $F$, $f$ and $f'$, but they are out of order. Match them.`),
      { stapel: [
        { marke: 'A', x: [-2, 3], y: [-2, 3], hoehe: 130, kurven: [{ f: g0 }] },
        { marke: 'B', x: [-2, 3], y: [-2, 3], hoehe: 130, kurven: [{ f: F0 }] },
        { marke: 'C', x: [-2, 3], y: [-2, 3], hoehe: 130, kurven: [{ f: f0 }] },
      ], alt: t('A: Parabel mit den Nullstellen 0 und 1. B: Graph mit Sattelpunkt bei 0 und Tiefpunkt bei 1,5. C: Graph mit Hochpunkt bei 0, Tiefpunkt bei 1 und Nullstelle 1,5.', 'A: parábola con ceros en 0 y 1. B: gráfica con punto de silla en 0 y mínimo en 1,5. C: gráfica con máximo en 0, mínimo en 1 y cero en 1,5.', 'A: parabola with zeros at 0 and 1. B: graph with a saddle point at 0 and a minimum at 1.5. C: graph with a maximum at 0, a minimum at 1 and a zero at 1.5.') },
    ],
    schritte: [
      s(t('Extrempunkte suchen', 'Buscar los extremos', 'Look for turning points'), t(r`C hat Extrempunkte bei $x=0$ und $x=1$. Genau dort wechselt A das Vorzeichen. Also ist A die Ableitung von C.`, r`C tiene extremos en $x=0$ y $x=1$. Justo ahí cambia de signo A. Por tanto, A es la derivada de C.`, r`C has turning points at $x=0$ and $x=1$. That is exactly where A changes sign. So A is the derivative of C.`)),
      s(t('Zweites Paar', 'Segunda pareja', 'Second pair'), t(r`B hat einen Tiefpunkt bei $x=1.5$. Dort wechselt C von $-$ nach $+$. Also ist C die Ableitung von B.`, r`B tiene un mínimo en $x=1.5$. Ahí C cambia de $-$ a $+$. Por tanto, C es la derivada de B.`, r`B has a minimum at $x=1.5$. There C changes from $-$ to $+$. So C is the derivative of B.`)),
      s(t('Gegenprobe', 'Comprobación', 'Cross-check'), t(r`Bei $x=0$ berührt C die $x$-Achse nur, das Vorzeichen bleibt. Passend dazu hat B dort einen Sattelpunkt.`, r`En $x=0$, C solo toca el eje $x$ y el signo se mantiene. En efecto, B tiene ahí un punto de silla.`, r`At $x=0$, C only touches the $x$-axis and the sign stays the same. Accordingly, B has a saddle point there.`)),
    ],
    bild: {
      folge: true,
      stapel: [
        { marke: 'F', x: [-2, 3], y: [-2, 3], hoehe: 130, linien: [1.5], kurven: [{ f: F0 }], punkte: [{ x: 1.5, y: F0(1.5) }] },
        { marke: 'f', x: [-2, 3], y: [-2, 3], hoehe: 130, linien: [1, 1.5], kurven: [{ f: f0 }], punkte: [{ x: 1.5, y: 0 }, { x: 1, y: f0(1) }], zeichen: [[0.6, '−'], [2.3, '+']] },
        { marke: 'f′', x: [-2, 3], y: [-2, 3], hoehe: 130, linien: [1], kurven: [{ f: g0 }], punkte: [{ x: 1, y: 0 }], zeichen: [[0.5, '−'], [1.8, '+']] },
      ],
      alt: t('Untereinander F, f und f′: Unter dem Tiefpunkt von F bei 1,5 wechselt f von minus nach plus; unter dem Tiefpunkt von f bei 1 wechselt f′ von minus nach plus.', 'De arriba abajo F, f y f′: bajo el mínimo de F en 1,5, f cambia de menos a más; bajo el mínimo de f en 1, f′ cambia de menos a más.', 'From top to bottom F, f and f′: below the minimum of F at 1.5, f changes from minus to plus; below the minimum of f at 1, f′ changes from minus to plus.'),
    },
    antwort: t(r`B zeigt $F$, C zeigt $f$ und A zeigt $f'$.`, r`B muestra $F$, C muestra $f$ y A muestra $f'$.`, r`B shows $F$, C shows $f$ and A shows $f'$.`),
  },
  fehler: [
    { titel: t('Höhe und Steigung verwechseln', 'Confundir altura y pendiente', 'Mixing up height and gradient'), text: [t(
      r`Ist $f(x)$ negativ, dann fällt $F$. Ob $F(x)$ selbst negativ ist, weißt du damit nicht.`,
      r`Si $f(x)$ es negativa, $F$ decrece. Con eso no sabes si $F(x)$ es negativa.`,
      r`If $f(x)$ is negative, $F$ decreases. This does not tell you whether $F(x)$ itself is negative.`)] },
    { titel: t('Jede Nullstelle für einen Extrempunkt halten', 'Tomar cada cero por un extremo', 'Taking every zero for a turning point'), text: [t(
      'Entscheidend ist der Vorzeichenwechsel. Berührt die Ableitung die Achse nur, bleibt die Richtung gleich.',
      'Lo decisivo es el cambio de signo. Si la derivada solo toca el eje, la dirección no cambia.',
      'The sign change is what counts. If the derivative only touches the axis, the direction stays the same.')] },
    { titel: t('Zwei Stufen überspringen', 'Saltarse un nivel', 'Skipping a level'), text: [t(
      r`Vergleiche immer Nachbarn: $F$ mit $f$ oder $f$ mit $f'$. Zwischen $F$ und $f'$ liegt noch eine Funktion.`,
      r`Compara siempre vecinas: $F$ con $f$, o $f$ con $f'$. Entre $F$ y $f'$ hay otra función.`,
      r`Always compare neighbours: $F$ with $f$, or $f$ with $f'$. There is another function between $F$ and $f'$.`)] },
  ],
  aufgaben: [
    {
      id: 'vorzeichen-und-form', niveau: 1, punkte: 3, rechner: false,
      titel: t('Vom Vorzeichen zur Form', 'Del signo a la forma', 'From sign to shape'),
      aufgabe: [
        t(r`Das Bild zeigt $f$. Beantworte damit Fragen zu einer Stammfunktion $F$ von $f$.`, r`La figura muestra $f$. Úsala para responder preguntas sobre una primitiva $F$ de $f$.`, r`The picture shows $f$. Use it to answer questions about an antiderivative $F$ of $f$.`),
        { plot: { x: [-2, 5], y: [-5, 4], kurven: [{ f: dreier, n: 'f', nx: 4.3, ny: 6 }] }, alt: t('Graph von f mit den Nullstellen −1, 1 und 4; zwischen −1 und 1 sowie rechts von 4 liegt er über der x-Achse, sonst darunter. Er schneidet die y-Achse bei 2.', 'Gráfica de f con ceros en −1, 1 y 4; entre −1 y 1 y a la derecha de 4 está sobre el eje x, en el resto por debajo. Corta el eje y en 2.', 'Graph of f with zeros at −1, 1 and 4; between −1 and 1 and to the right of 4 it is above the x-axis, otherwise below. It crosses the y-axis at 2.') },
      ],
      felder: [
        zahl(t(r`Wie steil ist der Graph von $F$ bei $x=0$? Steigung:`, r`¿Qué inclinación tiene la gráfica de $F$ en $x=0$? Pendiente:`, r`How steep is the graph of $F$ at $x=0$? Gradient:`), 2, () => dreier(0), { fallen: [[-0.5, t(r`Das ist ungefähr die Steigung von $f$. Gefragt ist die von $F$.`, r`Esa es más o menos la pendiente de $f$. Se pregunta la de $F$.`, r`That is roughly the gradient of $f$. The question is about $F$.`), (m) => m.d(dreier)(0)]] }),
        menge(t(r`An welchen Stellen hat $F$ einen Tiefpunkt?`, r`¿Para qué valores de $x$ tiene $F$ un mínimo?`, r`For which values of $x$ does $F$ have a minimum?`), [-1, 4], (m) => m.nullstellen(dreier, -9.3, 9.1).filter((x) => m.art(dreier, x) === 1)),
        wahl(t(r`Wo ist $F$ auf $\iv{1}{4}$ am größten?`, r`¿Dónde alcanza $F$ su mayor valor en $\iv{1}{4}$?`, r`Where is $F$ greatest on $\iv{1}{4}$?`), [
          t('am linken Rand', 'en el extremo izquierdo', 'at the left end'), t('am rechten Rand', 'en el extremo derecho', 'at the right end'), t(r`dort, wo $f$ am kleinsten ist`, r`donde $f$ es más pequeña`, r`where $f$ is smallest`),
        ], 0, (m) => { const x = m.maxStelle((b) => m.integral(dreier, 1, b), 1, 4); return x < 1.01 ? 0 : x > 3.99 ? 1 : 2; }, { warum: [null,
          t(r`Zwischen $1$ und $4$ ist $f$ negativ. Was macht $F$ dort?`, r`Entre $1$ y $4$, $f$ es negativa. ¿Qué hace $F$ ahí?`, r`Between $1$ and $4$, $f$ is negative. What does $F$ do there?`),
          t(r`Dort fällt $F$ am steilsten. Das sagt nichts über die Höhe.`, r`Ahí $F$ baja con más pendiente. Eso no dice nada de la altura.`, r`That is where $F$ falls most steeply. This says nothing about the height.`)] }),
      ],
      tipp: t(r`$f$ ist die Ableitung von $F$. Schreibe an jeden Abschnitt, ob $f$ dort positiv oder negativ ist.`, r`$f$ es la derivada de $F$. Anota en cada tramo si $f$ es positiva o negativa.`, r`$f$ is the derivative of $F$. Mark each section where $f$ is positive or negative.`),
      schritte: [
        s(t('Steigung ablesen', 'Leer la pendiente', 'Read the gradient'), t(r`Die Steigung von $F$ ist die Höhe von $f$. Der Graph von $f$ schneidet die $y$-Achse bei $2$. Also hat $F$ dort die Steigung $2$.`, r`La pendiente de $F$ es la altura de $f$. La gráfica de $f$ corta el eje $y$ en $2$. Por tanto, $F$ tiene ahí pendiente $2$.`, r`The gradient of $F$ is the height of $f$. The graph of $f$ crosses the $y$-axis at $2$. So $F$ has gradient $2$ there.`)),
        s(t('Vorzeichen ablesen', 'Leer los signos', 'Read off the signs'),
          { tabelle: [
            [t('Bereich', 'Tramo', 'Range'), r`$f$`, r`$F$`],
            [r`$x<-1$`, r`$-$`, t('fällt', 'decrece', 'decreases')],
            [r`$-1<x<1$`, r`$+$`, t('steigt', 'crece', 'increases')],
            [r`$1<x<4$`, r`$-$`, t('fällt', 'decrece', 'decreases')],
            [r`$x>4$`, r`$+$`, t('steigt', 'crece', 'increases')],
          ] }),
        s(t('Tiefpunkte von F', 'Mínimos de F', 'Minima of F'), t(r`Von „fällt“ zu „steigt“ wechselt $F$ bei $x=-1$ und $x=4$.`, r`$F$ pasa de decrecer a crecer en $x=-1$ y $x=4$.`, r`$F$ changes from decreasing to increasing at $x=-1$ and $x=4$.`)),
        s(t('Größter Wert im Intervall', 'Mayor valor en el intervalo', 'Greatest value on the interval'), t(r`Zwischen $1$ und $4$ fällt $F$ die ganze Zeit. Am größten ist $F$ also am linken Rand.`, r`Entre $1$ y $4$, $F$ decrece todo el tiempo. Por eso $F$ es mayor en el extremo izquierdo.`, r`Between $1$ and $4$, $F$ decreases all the time. So $F$ is greatest at the left end.`)),
      ],
    },
    {
      id: 'zwei-stammfunktionen', niveau: 1, punkte: 3, rechner: false,
      titel: t('Zwei Stammfunktionen, eine Funktion', 'Dos primitivas, una función', 'Two antiderivatives, one function'),
      aufgabe: [t(r`$F$ und $G$ sind Stammfunktionen derselben Funktion $f$. Bekannt sind $F(2)=5$, $F(6)=12$ und $G(2)=1$.`, r`$F$ y $G$ son primitivas de la misma función $f$. Se conocen $F(2)=5$, $F(6)=12$ y $G(2)=1$.`, r`$F$ and $G$ are antiderivatives of the same function $f$. You know $F(2)=5$, $F(6)=12$ and $G(2)=1$.`)],
      felder: [
        wahl(t(r`Wie liegt der Graph von $G$ zum Graphen von $F$?`, r`¿Cómo está la gráfica de $G$ respecto a la de $F$?`, r`How is the graph of $G$ placed relative to the graph of $F$?`), [
          t(r`überall um $4$ tiefer`, r`$4$ más abajo en todas partes`, r`$4$ lower everywhere`),
          t(r`überall um $4$ weiter rechts`, r`$4$ más a la derecha en todas partes`, r`$4$ further right everywhere`),
          t(r`nur bei $x=2$ um $4$ tiefer`, r`$4$ más abajo solo en $x=2$`, r`$4$ lower at $x=2$ only`),
        ], 0, 'begriff', { warum: [null, t('Die Konstante verschiebt nach oben oder unten.', 'La constante desplaza hacia arriba o hacia abajo.', 'The constant shifts the graph up or down.'), t('Beide haben überall dieselbe Steigung. Der Abstand bleibt also gleich.', 'Las dos tienen en todas partes la misma pendiente. La distancia se mantiene.', 'Both have the same gradient everywhere. So the distance stays the same.')] }),
        zahl(r`$G(6)=$`, 8, () => 12 + (1 - 5), { fallen: [[2.4, t('Die beiden unterscheiden sich um einen Summanden, nicht um einen Faktor.', 'Las dos se diferencian en un sumando, no en un factor.', 'They differ by a constant term, not by a factor.'), () => 12 / 5]] }),
        zahl(r`$\int_2^6f(x)\,dx=$`, 7, () => 12 - 5, { fallen: [[17, t('Zieh ab, statt zu addieren: obere Grenze minus untere Grenze.', 'Resta en lugar de sumar: límite superior menos límite inferior.', 'Subtract instead of adding: upper limit minus lower limit.'), () => 12 + 5]] }),
      ],
      tipp: t('Zwei Stammfunktionen derselben Funktion unterscheiden sich nur um eine Konstante.', 'Dos primitivas de la misma función se diferencian solo en una constante.', 'Two antiderivatives of the same function differ only by a constant.'),
      schritte: [
        s(t('Unterschied', 'Diferencia', 'Difference'), r`$$G(2)-F(2)=1-5=-4$$`, t(r`$G$ liegt überall um $4$ tiefer.`, r`$G$ está en todas partes $4$ más abajo.`, r`$G$ is $4$ lower everywhere.`)),
        s(t('Zweiter Wert', 'Segundo valor', 'Second value'), r`$$G(6)=12-4=8$$`),
        s(t('Integral', 'Integral', 'Integral'), r`$$\int_2^6f(x)\,dx=12-5=7$$`, t(r`Mit $G$ kommt dasselbe heraus: $8-1=7$.`, r`Con $G$ sale lo mismo: $8-1=7$.`, r`Using $G$ gives the same: $8-1=7$.`)),
      ],
    },
    {
      id: 'drei-graphen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Wer gehört zu wem?', '¿Quién es quién?', 'Which is which?'),
      aufgabe: [
        t(r`Bei diesen drei Bildern fehlen die Namen. Gezeichnet sind $F$, $f$ und $f'$, und es gilt $F'=f$.`, r`A estas tres figuras les faltan los nombres. Están dibujadas $F$, $f$ y $f'$, y se cumple $F'=f$.`, r`The names are missing from these three pictures. They show $F$, $f$ and $f'$, where $F'=f$.`),
        { stapel: [
          { marke: 'A', x: [-3, 3], y: [-2, 4], hoehe: 130, kurven: [{ f: ef }] },
          { marke: 'B', x: [-3, 3], y: [-2, 4], hoehe: 130, kurven: [{ f: eg }] },
          { marke: 'C', x: [-3, 3], y: [-2, 4], hoehe: 130, kurven: [{ f: eF }] },
        ], alt: t('A: steigender Graph mit der Nullstelle 1, links nahe an −1. B: steigender Graph, immer über der x-Achse, Höhe 1 bei x = 1. C: Graph mit einem Tiefpunkt bei x = 1.', 'A: gráfica creciente con cero en 1, a la izquierda cerca de −1. B: gráfica creciente, siempre sobre el eje x, altura 1 en x = 1. C: gráfica con un mínimo en x = 1.', 'A: rising graph with a zero at 1, close to −1 on the left. B: rising graph, always above the x-axis, height 1 at x = 1. C: graph with a minimum at x = 1.') },
      ],
      felder: [
        wahl(t(r`Welcher Graph gehört zu $F$?`, r`¿Qué gráfica es la de $F$?`, r`Which graph belongs to $F$?`), buchstaben, 2, (m) => m.rollen([ef, eg, eF])[0], { warum: [
          t('Seine Nullstelle passt zum Tiefpunkt eines anderen Graphen.', 'Su cero coincide con el mínimo de otra gráfica.', 'Its zero matches the minimum of another graph.'), t('Dieser Graph ist immer positiv. Welche Funktion steigt immer?', 'Esta gráfica es siempre positiva. ¿Qué función crece siempre?', 'This graph is always positive. Which function always increases?'), null] }),
        wahl(t(r`Welcher Graph gehört zu $f'$?`, r`¿Qué gráfica es la de $f'$?`, r`Which graph belongs to $f'$?`), buchstaben, 1, (m) => m.rollen([ef, eg, eF])[2], { warum: [
          t('Dieser Graph ist die Ableitung von C. Es geht noch eine Stufe tiefer: Welcher Graph zeigt die Steigung von A?', 'Esta gráfica es la derivada de C. Falta bajar un nivel más: ¿qué gráfica muestra la pendiente de A?', 'This graph is the derivative of C. Go one level further down: which graph shows the gradient of A?'), null, t(r`Dieser Graph wechselt zweimal das Vorzeichen. Dann hätte $f$ zwei Extrempunkte, aber keiner der Graphen hat zwei.`, r`Esta gráfica cambia de signo dos veces. Entonces $f$ tendría dos extremos, pero ninguna gráfica tiene dos.`, r`This graph changes sign twice. Then $f$ would have two turning points, but none of the graphs has two.`)] }),
        zahl(t(r`Welche Steigung hat der Graph von $f$ bei $x=1$?`, r`¿Qué pendiente tiene la gráfica de $f$ en $x=1$?`, r`What is the gradient of the graph of $f$ at $x=1$?`), 1, (m) => m.d(ef)(1), { fallen: [[0, t(r`Das ist die Höhe $f(1)$. Die Steigung liest du bei $f'$ ab.`, r`Esa es la altura $f(1)$. La pendiente se lee en $f'$.`, r`That is the height $f(1)$. You read the gradient from $f'$.`), () => ef(1)]] }),
      ],
      tipp: t('Beginne mit dem Graphen, der einen Extrempunkt hat. Welcher andere Graph wechselt an derselben Stelle das Vorzeichen?', 'Empieza por la gráfica que tiene un extremo. ¿Qué otra gráfica cambia de signo en el mismo lugar?', 'Start with the graph that has a turning point. Which other graph changes sign at the same place?'),
      schritte: [
        s(t('Extrempunkt und Nullstelle', 'Extremo y cero', 'Turning point and zero'), t(r`C hat bei $x=1$ einen Tiefpunkt. Dort wechselt A von $-$ nach $+$. Also ist A die Ableitung von C.`, r`C tiene un mínimo en $x=1$. Ahí A cambia de $-$ a $+$. Por tanto, A es la derivada de C.`, r`C has a minimum at $x=1$. There A changes from $-$ to $+$. So A is the derivative of C.`)),
        s(t('Der dritte Graph', 'La tercera gráfica', 'The third graph'), t(r`A steigt überall, und B ist überall positiv. Also ist B die Ableitung von A. Damit gehört C zu $F$, A zu $f$ und B zu $f'$.`, r`A crece en todas partes y B es positiva en todas partes. Por tanto, B es la derivada de A. Así, C es $F$, A es $f$ y B es $f'$.`, r`A increases everywhere and B is positive everywhere. So B is the derivative of A. Hence C is $F$, A is $f$ and B is $f'$.`)),
        s(t('Steigung ablesen', 'Leer la pendiente', 'Read the gradient'), t(r`Graph B hat bei $x=1$ die Höhe $1$. So groß ist dort die Steigung von $f$.`, r`La gráfica B tiene altura $1$ en $x=1$. Esa es ahí la pendiente de $f$.`, r`Graph B has height $1$ at $x=1$. That is the gradient of $f$ there.`),
          { folge: true, stapel: [
            { marke: 'F', x: [-3, 3], y: [-2, 4], hoehe: 130, linien: [1], kurven: [{ f: eF }], punkte: [{ x: 1, y: -1 }] },
            { marke: 'f', x: [-3, 3], y: [-2, 4], hoehe: 130, linien: [1], kurven: [{ f: ef }], punkte: [{ x: 1, y: 0 }], zeichen: [[-0.5, '−'], [2.6, '+']] },
            { marke: 'f′', x: [-3, 3], y: [-2, 4], hoehe: 130, linien: [1], kurven: [{ f: eg }], punkte: [{ x: 1, y: 1 }] },
          ], alt: t('Untereinander F, f und f′ mit einer gestrichelten Linie bei x = 1: Tiefpunkt von F, Nullstelle von f, Höhe 1 bei f′.', 'De arriba abajo F, f y f′ con una línea discontinua en x = 1: mínimo de F, cero de f, altura 1 en f′.', 'From top to bottom F, f and f′ with a dashed line at x = 1: minimum of F, zero of f, height 1 on f′.') }),
      ],
    },
    {
      id: 'nur-flaechen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Rechnen ohne Term', 'Calcular sin fórmula', 'No formula needed'),
      aufgabe: [
        t(r`Der Graph von $f'$ besteht aus zwei Strecken. Außerdem ist $f(0)=1$.`, r`La gráfica de $f'$ está formada por dos segmentos. Además, $f(0)=1$.`, r`The graph of $f'$ consists of two line segments. Also, $f(0)=1$.`),
        { plot: { x: [-1, 6], y: [-3, 3], kurven: [{ f: () => 2, von: 0, bis: 3 }, { f: strecken, von: 3, bis: 5, n: 'f′', nx: 3.6, ny: -4 }] }, alt: t('Graph von f′: von x = 0 bis 3 waagerecht auf der Höhe 2, dann geradlinig fallend bis zum Punkt (5|−2), Nullstelle bei 4.', 'Gráfica de f′: de x = 0 a 3 horizontal a la altura 2, después baja en línea recta hasta el punto (5; −2), con cero en 4.', 'Graph of f′: horizontal at height 2 from x = 0 to 3, then falling in a straight line to the point (5, −2), zero at 4.') },
      ],
      felder: [
        zahl(r`$f(3)=$`, 7, (m) => 1 + m.integral(strecken, 0, 3), { fallen: [
          [6, t(r`Das ist der Zuwachs. $f$ startet bei $1$.`, r`Ese es el aumento. $f$ empieza en $1$.`, r`That is the increase. $f$ starts at $1$.`), (m) => m.integral(strecken, 0, 3)],
          [2, t(r`Das ist $f'(3)$, die Steigung.`, r`Eso es $f'(3)$, la pendiente.`, r`That is $f'(3)$, the gradient.`), () => strecken(3)]] }),
        zahl(t(r`$f$ hat den größten Wert bei $x=$`, r`$f$ alcanza el mayor valor en $x=$`, r`$f$ has its greatest value at $x=$`), 4, (m) => m.maxStelle((x) => (x <= 3 ? 1 + m.integral(strecken, 0, x) : 7 + m.integral(strecken, 3, x)), 0.5, 5), { fallen: [[3, t(r`Dort wird $f'$ kleiner, bleibt aber positiv: $f$ steigt noch.`, r`Ahí $f'$ empieza a bajar, pero sigue siendo positiva: $f$ todavía crece.`, r`There $f'$ starts to fall but is still positive: $f$ keeps increasing.`), (m) => m.erste((x) => x >= 0 && strecken(x + 0.01) < strecken(x))]] }),
        zahl(t(r`Dieser größte Wert ist`, r`Ese mayor valor es`, r`This greatest value is`), 8, (m) => 1 + m.integral(strecken, 0, 3) + m.integral(strecken, 3, 4)),
      ],
      tipp: t(r`Die Fläche zwischen dem Graphen von $f'$ und der $x$-Achse gibt an, um wie viel $f$ wächst. Hier sind es ein Rechteck und Dreiecke.`, r`El área entre la gráfica de $f'$ y el eje $x$ indica cuánto crece $f$. Aquí son un rectángulo y triángulos.`, r`The area between the graph of $f'$ and the $x$-axis tells you how much $f$ increases. Here it is a rectangle and triangles.`),
      schritte: [
        s(t('Rechteck', 'Rectángulo', 'Rectangle'), t(r`Von $0$ bis $3$ kommt die Rechtecksfläche $3\mal2=6$ dazu:`, r`De $0$ a $3$ se suma el área del rectángulo, $3\mal2=6$:`, r`From $0$ to $3$ the area of the rectangle, $3\mal2=6$, is added:`), r`$$f(3)=1+6=7$$`),
        s(t('Größter Wert', 'Mayor valor', 'Greatest value'), t(r`Bei $x=4$ wechselt $f'$ von $+$ nach $-$. Bis dahin kommt noch ein Dreieck dazu:`, r`En $x=4$, $f'$ cambia de $+$ a $-$. Hasta ahí se suma todavía un triángulo:`, r`At $x=4$, $f'$ changes from $+$ to $-$. Up to there a triangle is added:`), r`$$\frac12\mal1\mal2=1$$`, r`$$f(4)=7+1=8$$`,
          { stapel: [
            { marke: 'f', x: [-1, 6], y: [-1, 9], sy: 3, hoehe: 170, linien: [3, 4], kurven: [{ f: weg, von: 0, bis: 5 }], punkte: [{ x: 3, y: 7 }, { x: 4, y: 8 }] },
            { marke: 'f′', x: [-1, 6], y: [-3, 3], hoehe: 130, linien: [3, 4], flaechen: [{ f: strecken, von: 0, bis: 3 }, { f: strecken, von: 3, bis: 4 }, { f: strecken, von: 4, bis: 5, stil: 'sek' }], kurven: [{ f: strecken, von: 0, bis: 5 }], zeichen: [[1.5, '+'], [5, '−']] },
          ], alt: t('Oben der Graph von f mit Hochpunkt (4|8), darunter f′ mit gefärbtem Rechteck und Dreieck über der Achse und einem Dreieck darunter.', 'Arriba la gráfica de f con máximo (4; 8); debajo f′ con un rectángulo y un triángulo coloreados sobre el eje y un triángulo por debajo.', 'Top: graph of f with maximum (4, 8); below: f′ with a shaded rectangle and triangle above the axis and a triangle below it.') }),
      ],
    },
    {
      id: 'wendetangente', niveau: 3, punkte: 5, rechner: false,
      titel: t('Ein Hochpunkt eine Stufe tiefer', 'Un máximo un nivel más abajo', 'A maximum one level down'),
      aufgabe: [t(r`Der Graph von $f(x)=-x^2+4x-6$ hat seinen Hochpunkt bei $x=2$. $F$ ist die Stammfunktion von $f$ mit $F(2)=4$.`, r`La gráfica de $f(x)=-x^2+4x-6$ tiene su máximo en $x=2$. $F$ es la primitiva de $f$ con $F(2)=4$.`, r`The graph of $f(x)=-x^2+4x-6$ has its maximum at $x=2$. $F$ is the antiderivative of $f$ with $F(2)=4$.`)],
      felder: [
        wahl(t(r`Was hat der Graph von $F$ bei $x=2$?`, r`¿Qué tiene la gráfica de $F$ en $x=2$?`, r`What does the graph of $F$ have at $x=2$?`), [
          t('einen Hochpunkt', 'un máximo', 'a maximum'),
          t('einen Wendepunkt, dort fällt der Graph', 'un punto de inflexión donde la gráfica baja', 'a point of inflection where the graph falls'),
          t('einen Wendepunkt, dort steigt der Graph', 'un punto de inflexión donde la gráfica sube', 'a point of inflection where the graph rises'),
        ], 1, (m) => (m.art(bogen, 2) === 0 ? 0 : Math.abs(m.d(bogen)(2)) < 1e-9 && bogen(2) < 0 ? 1 : 2), { warum: [
          t(r`Der Hochpunkt gehört zu $f$, nicht zu $F$.`, r`El máximo es de $f$, no de $F$.`, r`The maximum belongs to $f$, not to $F$.`), null, t(r`Berechne $f(2)$ und achte auf das Vorzeichen.`, r`Calcula $f(2)$ y fíjate en el signo.`, r`Work out $f(2)$ and look at its sign.`)] }),
        zahl(t(r`Steigung der Tangente an den Graphen von $F$ bei $x=2$`, r`Pendiente de la tangente a la gráfica de $F$ en $x=2$`, r`Gradient of the tangent to the graph of $F$ at $x=2$`), -2, (m) => m.d(Bogen)(2), { fallen: [[0, t(r`Das ist $f'(2)$. Die Steigung von $F$ ist $f(2)$.`, r`Eso es $f'(2)$. La pendiente de $F$ es $f(2)$.`, r`That is $f'(2)$. The gradient of $F$ is $f(2)$.`), (m) => m.d(bogen)(2)]] }),
        zahl(t(r`Diese Tangente schneidet die $x$-Achse bei $x=$`, r`Esa tangente corta el eje $x$ en $x=$`, r`This tangent crosses the $x$-axis at $x=$`), 4, (m) => { const [k, n] = m.tangente(Bogen, 2); return -n / k; }, { fallen: [[2, t(r`$4$ ist die Höhe bei $x=2$, nicht der $y$-Achsenabschnitt.`, r`$4$ es la altura en $x=2$, no la ordenada en el origen.`, r`$4$ is the height at $x=2$, not the $y$-intercept.`), () => 4 / 2]] }),
      ],
      tipp: t(r`Für die Tangente brauchst du nur $F(2)$ und $F'(2)$. Den Term von $F$ musst du nicht bestimmen.`, r`Para la tangente solo necesitas $F(2)$ y $F'(2)$. No hace falta hallar la expresión de $F$.`, r`For the tangent you only need $F(2)$ and $F'(2)$. You do not have to find the expression for $F$.`),
      schritte: [
        s(t('Art des Punktes', 'Tipo de punto', 'Type of point'), r`$$f(2)=-4+8-6=-2$$`, t(r`$F$ fällt also bei $x=2$. Weil die Steigung $f$ dort einen Extrempunkt hat, ist es ein Wendepunkt von $F$.`, r`Por tanto, $F$ baja en $x=2$. Como la pendiente $f$ tiene ahí un extremo, es un punto de inflexión de $F$.`, r`So $F$ falls at $x=2$. Since the gradient $f$ has a turning point there, it is a point of inflection of $F$.`)),
        s(t('Tangente', 'Tangente', 'Tangent'), t(r`Steigung $-2$, durch $\pt{W}{2}{4}$:`, r`Pendiente $-2$, por $\pt{W}{2}{4}$:`, r`Gradient $-2$, through $\pt{W}{2}{4}$:`), r`$$4=-2\mal2+n\RA n=8$$`),
        s(t('Schnitt mit der x-Achse', 'Corte con el eje x', 'Crossing the x-axis'), r`$$-2x+8=0\RA x=4$$`,
          { stapel: [
            { marke: 'F', x: [-1, 5], y: [-2, 8], sy: 2, hoehe: 170, linien: [2], kurven: [{ f: Bogen }, { f: (x) => -2 * x + 8, stil: 'sek' }], punkte: [{ x: 2, y: 4, n: 'W', lage: 'ro' }, { x: 4, y: 0 }] },
            { marke: 'f', x: [-1, 5], y: [-6, 1], sy: 2, hoehe: 150, linien: [2], kurven: [{ f: bogen }], punkte: [{ x: 2, y: -2 }] },
          ], folge: true, alt: t('Oben F mit Wendepunkt W(2|4) und Tangente durch (4|0), darunter die nach unten geöffnete Parabel f mit Hochpunkt (2|−2).', 'Arriba F con el punto de inflexión W(2; 4) y la tangente que pasa por (4; 0); debajo la parábola f, abierta hacia abajo, con máximo (2; −2).', 'Top: F with the point of inflection W(2, 4) and the tangent through (4, 0); below: the downward-opening parabola f with maximum (2, −2).') }),
      ],
    },
  ],
};
