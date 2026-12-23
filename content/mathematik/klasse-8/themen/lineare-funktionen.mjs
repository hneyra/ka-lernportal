import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

/** Steigung und Achsenabschnitt der Geraden durch zwei Punkte, über den Wert bei 0 und bei 1 */
const gerade = ([x1, y1], [x2, y2]) => { const f = (x) => (y1 * (x2 - x) + y2 * (x - x1)) / (x2 - x1); return { f, m: f(1) - f(0), b: f(0) }; };
/** Steigungsdreieck: waagerecht von x1 nach x2 in Höhe f(x1), dann senkrecht bis f(x2) */
const dreieck = (f, x1, x2) => [
  { f: () => f(x1), von: x1, bis: x2, stil: 'hilf' },
  { f: (x) => f(x1) + ((x - x2) / 0.0001) * (f(x2) - f(x1)), von: x2, bis: x2 + 0.0001, stil: 'hilf' },
];

export default {
  id: 'lineare-funktionen', reihe: 70, bereich: 'funktionen', farbe: 'pink', vorher: ['lineare-gleichungen', 'proportional-antiproportional'],
  slug: t('lineare-funktionen', 'funciones-lineales', 'linear-functions'),
  titel: t('Lineare Funktionen', 'Funciones lineales', 'Linear functions'),
  kurz: t(
    'Steigung und Achsenabschnitt ablesen, Geraden zeichnen und ihre Gleichung aus zwei Punkten finden.',
    'Leer la pendiente y la ordenada al origen, dibujar rectas y hallar su ecuación con dos puntos.',
    'Reading off the gradient and the intercept, drawing lines and finding their equation from two points.',
  ),
  suche: t(
    'lineare Funktion Gerade Steigung Steigungsdreieck y-Achsenabschnitt Nullstelle Wertetabelle Funktionsgleichung zwei Punkte Punktprobe parallel zeichnen',
    'función lineal recta pendiente triángulo de pendiente ordenada al origen cero raíz tabla de valores ecuación de la recta dos puntos paralelas dibujar',
    'linear function straight line gradient slope triangle y-intercept zero table of values equation of a line two points parallel draw',
  ),
  merke: [
    { titel: t(r`Was $m$ und $b$ bedeuten`, r`Qué significan $m$ y $b$`, r`What $m$ and $b$ mean`), text: [
      r`$$y=mx+b$$`,
      t(r`$b$ ist der **Startwert**: Dort schneidet die Gerade die $y$-Achse. $m$ ist die **Steigung**: So viel kommt bei jedem Schritt um $1$ nach rechts dazu. In manchen Büchern heißt $b$ auch $n$, $t$ oder $c$.`, r`$b$ es el **valor inicial**: ahí corta la recta al eje $y$. $m$ es la **pendiente**: lo que se suma con cada paso de $1$ hacia la derecha. En algunos libros, $b$ se llama $n$, $t$ o $c$.`, r`$b$ is the **starting value**: that is where the line crosses the $y$-axis. $m$ is the **gradient**: how much is added with every step of $1$ to the right. In some books $b$ is called $n$, $t$ or $c$.`),
    ] },
    { titel: t('Zeichnen mit dem Steigungsdreieck', 'Dibujar con el triángulo de pendiente', 'Drawing with a gradient triangle'), text: [
      t(r`So zeichnest du $y=\frac25x+2$: Markiere $b=2$ auf der $y$-Achse. Geh von dort $5$ nach rechts und $2$ nach oben. Verbinde die beiden Punkte.`, r`Así dibujas $y=\frac25x+2$: marca $b=2$ en el eje $y$. Desde ahí avanza $5$ a la derecha y $2$ hacia arriba. Une los dos puntos.`, r`This is how to draw $y=\frac25x+2$: mark $b=2$ on the $y$-axis. From there go $5$ to the right and $2$ up. Join the two points.`),
      { plot: { x: [-3, 7], y: [-1, 6], kurven: [{ f: (x) => 0.4 * x + 2 }, ...dreieck((x) => 0.4 * x + 2, 0, 5)], punkte: [{ x: 0, y: 2, n: t('(0|2)', '(0; 2)', '(0, 2)'), lage: 'lo' }, { x: 5, y: 4, n: t('(5|4)', '(5; 4)', '(5, 4)'), lage: 'lo' }] }, alt: t('Gerade durch (0|2) und (5|4) mit Steigungsdreieck: 5 nach rechts, 2 nach oben.', 'Recta por (0; 2) y (5; 4) con triángulo de pendiente: 5 a la derecha, 2 hacia arriba.', 'Line through (0, 2) and (5, 4) with a gradient triangle: 5 to the right, 2 up.') },
      t(r`Ist $m$ negativ, gehst du nach unten statt nach oben. Bei $m=0$ verläuft die Gerade waagerecht, zum Beispiel $y=3$.`, r`Si $m$ es negativa, vas hacia abajo en vez de hacia arriba. Con $m=0$ la recta es horizontal, por ejemplo $y=3$.`, r`If $m$ is negative, go down instead of up. For $m=0$ the line is horizontal, for example $y=3$.`),
    ] },
    { titel: t('Gleichung aus zwei Punkten', 'Ecuación con dos puntos', 'Equation from two points'), text: [
      t(r`Für $\pt{P}{x_1}{y_1}$ und $\pt{Q}{x_2}{y_2}$ berechnest du zuerst die Steigung. Danach setzt du einen der Punkte ein und bekommst $b$.`, r`Con $\pt{P}{x_1}{y_1}$ y $\pt{Q}{x_2}{y_2}$ calculas primero la pendiente. Después sustituyes uno de los puntos y obtienes $b$.`, r`For $\pt{P}{x_1}{y_1}$ and $\pt{Q}{x_2}{y_2}$, work out the gradient first. Then put in one of the points to get $b$.`),
      r`$$m=\frac{y_2-y_1}{x_2-x_1}$$`,
    ] },
    { titel: t('Nullstelle, Punktprobe, Parallelen', 'Cero, comprobar un punto, paralelas', 'Zero, testing a point, parallel lines'), text: [
      t(r`**Nullstelle:** Hier schneidet die Gerade die $x$-Achse. Setze $y=0$ und löse nach $x$ auf.`, r`**Cero:** ahí corta la recta al eje $x$. Pon $y=0$ y despeja $x$.`, r`**Zero:** this is where the line crosses the $x$-axis. Set $y=0$ and solve for $x$.`),
      t(r`**Punktprobe:** Setze $x$ ein. Kommt das $y$ des Punktes heraus, liegt er auf der Geraden.`, r`**Comprobar un punto:** sustituye $x$. Si sale la $y$ del punto, está en la recta.`, r`**Testing a point:** put in $x$. If you get the $y$ of the point, it lies on the line.`),
      t(r`**Parallele** Geraden haben dieselbe Steigung $m$.`, r`Las rectas **paralelas** tienen la misma pendiente $m$.`, r`**Parallel** lines have the same gradient $m$.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Eine Gerade geht durch $\pt{P}{-5}{6}$ und $\pt{Q}{5}{2}$. Bestimme ihre Gleichung und ihre Nullstelle.`, r`Una recta pasa por $\pt{P}{-5}{6}$ y $\pt{Q}{5}{2}$. Halla su ecuación y su cero.`, r`A line passes through $\pt{P}{-5}{6}$ and $\pt{Q}{5}{2}$. Find its equation and its zero.`)],
    schritte: [
      s(t('Steigung', 'Pendiente', 'Gradient'), r`$$m=\frac{2-6}{5-(-5)}=\frac{-4}{10}=-0.4$$`),
      s(t('Achsenabschnitt', 'Ordenada al origen', 'Intercept'), t(r`Setze $Q$ in $y=-0.4x+b$ ein:`, r`Sustituye $Q$ en $y=-0.4x+b$:`, r`Put $Q$ into $y=-0.4x+b$:`), r`$$2=-0.4\mal5+b$$`, r`$$2=-2+b\RA b=4$$`),
      s(t('Nullstelle', 'Cero', 'Zero'), r`$$0=-0.4x+4$$`, r`$$0.4x=4\RA x=10$$`),
      s(t('Kontrolle am Bild', 'Comprobar con el dibujo', 'Check with the graph'), { plot: { x: [-6, 14], y: [-2, 8], sx: 2, sy: 2, kurven: [{ f: (x) => -0.4 * x + 4 }], punkte: [{ x: -5, y: 6, n: 'P', lage: 'ro' }, { x: 5, y: 2, n: 'Q', lage: 'ro' }, { x: 10, y: 0, n: t('(10|0)', '(10; 0)', '(10, 0)'), lage: 'ro' }] }, alt: t('Fallende Gerade durch P(−5|6), Q(5|2) und (10|0).', 'Recta decreciente por P(−5; 6), Q(5; 2) y (10; 0).', 'Falling line through P(−5, 6), Q(5, 2) and (10, 0).') }),
    ],
    antwort: t(r`Die Gleichung ist $y=-0.4x+4$, die Nullstelle ist $x=10$.`, r`La ecuación es $y=-0.4x+4$ y el cero es $x=10$.`, r`The equation is $y=-0.4x+4$ and the zero is $x=10$.`),
  },
  fehler: [
    { titel: t(r`$m$ und $b$ vertauscht`, r`Confundir $m$ y $b$`, r`Mixing up $m$ and $b$`), text: [t(r`In $y=2-5x$ ist $m=-5$, nicht $2$. Die Steigung ist immer die Zahl **vor** $x$, egal wo sie steht.`, r`En $y=2-5x$ la pendiente es $m=-5$, no $2$. Siempre es el número que **acompaña** a $x$, esté donde esté.`, r`In $y=2-5x$ the gradient is $m=-5$, not $2$. It is always the number **in front of** $x$, wherever it is written.`)] },
    { titel: t('Steigung auf dem Kopf', 'La pendiente al revés', 'Gradient upside down'), text: [t(r`Oben im Bruch steht der Unterschied bei $y$, unten der bei $x$. Merke: hoch durch rechts.`, r`Arriba en la fracción va la diferencia de las $y$; abajo, la de las $x$. Recuerda: lo que sube entre lo que avanza.`, r`The difference in $y$ goes on top, the difference in $x$ below. Remember: up divided by along.`)] },
    { titel: t('Punkte in verschiedener Reihenfolge', 'Puntos en distinto orden', 'Points in a different order'), text: [t(r`Beginnst du oben mit $y_2$, musst du unten mit $x_2$ beginnen. Sonst stimmt das Vorzeichen nicht.`, r`Si arriba empiezas con $y_2$, abajo tienes que empezar con $x_2$. Si no, el signo sale mal.`, r`If you start with $y_2$ on top, you must start with $x_2$ below. Otherwise the sign is wrong.`)] },
  ],
  aufgaben: [
    { id: 'wertetabelle', niveau: 1, punkte: 3, rechner: false,
      titel: t('Von der Tabelle zur Gleichung', 'De la tabla a la ecuación', 'From the table to the equation'),
      aufgabe: [t(r`Diese Wertetabelle gehört zu einer linearen Funktion $y=mx+b$.`, r`Esta tabla de valores pertenece a una función lineal $y=mx+b$.`, r`This table of values belongs to a linear function $y=mx+b$.`),
        { tabelle: [[r`$x$`, r`$-1$`, r`$0$`, r`$1$`, r`$2$`], [r`$y$`, r`$5$`, r`$2$`, r`$-1$`, r`$-4$`]] }],
      felder: [
        zahl(r`$m=$`, -3, () => gerade([-1, 5], [2, -4]).m, { fallen: [[3, t(r`Die $y$-Werte werden kleiner.`, r`Los valores de $y$ disminuyen.`, r`The $y$-values get smaller.`)]] }),
        zahl(r`$b=$`, 2, () => gerade([-1, 5], [2, -4]).b, { fallen: [[5, t(r`Gesucht ist der Wert bei $x=0$, nicht der erste in der Tabelle.`, r`Se busca el valor en $x=0$, no el primero de la tabla.`, r`You need the value at $x=0$, not the first one in the table.`)]] }),
        zahl(t(r`Welcher Wert gehört zu $x=10$?`, r`¿Qué valor corresponde a $x=10$?`, r`Which value belongs to $x=10$?`), -28, () => { let y = -4; for (let x = 2; x < 10; x++) y -= 3; return y; }, { fallen: [[-30, t(r`Der Startwert $2$ fehlt.`, r`Falta el valor inicial $2$.`, r`The starting value $2$ is missing.`), () => -3 * 10], [32, t('Die Steigung ist negativ.', 'La pendiente es negativa.', 'The gradient is negative.'), () => 30 + 2]] }),
      ],
      tipp: t(r`Wie ändert sich $y$, wenn $x$ um $1$ größer wird?`, r`¿Cómo cambia $y$ cuando $x$ aumenta en $1$?`, r`How does $y$ change when $x$ goes up by $1$?`),
      schritte: [
        s(t('Steigung', 'Pendiente', 'Gradient'), t(r`Bei jedem Schritt wird $y$ um $3$ kleiner: $5, 2, -1, -4$. Also ist $m=-3$.`, r`En cada paso, $y$ baja $3$: $5, 2, -1, -4$. Entonces $m=-3$.`, r`With every step $y$ goes down by $3$: $5, 2, -1, -4$. So $m=-3$.`)),
        s(t('Startwert', 'Valor inicial', 'Starting value'), t(r`Bei $x=0$ steht $2$, also $b=2$:`, r`En $x=0$ está $2$, así que $b=2$:`, r`At $x=0$ the value is $2$, so $b=2$:`), r`$$y=-3x+2$$`),
        s(t('Einsetzen', 'Sustituir', 'Substitute'), r`$$-3\mal10+2=-28$$`),
      ] },
    { id: 'ablesen', niveau: 1, punkte: 4, rechner: false,
      titel: t('Zwei Geraden ablesen', 'Leer dos rectas', 'Reading two lines'),
      aufgabe: [t(r`Lies zu beiden Geraden die Steigung $m$ und den Achsenabschnitt $b$ ab.`, r`Lee la pendiente $m$ y la ordenada al origen $b$ de las dos rectas.`, r`Read off the gradient $m$ and the intercept $b$ for both lines.`),
        { plot: { x: [-4, 5], y: [-4, 5], kurven: [{ f: (x) => 0.25 * x + 2, n: 'g', nx: -3.6, ny: -10 }, { f: (x) => -2.5 * x - 1, stil: 'sek', n: 'h', nx: -1.6, ny: 4 }], punkte: [{ x: 0, y: 2 }, { x: 4, y: 3 }, { x: 0, y: -1 }, { x: -2, y: 4 }] }, alt: t('Gerade g durch (0|2) und (4|3), Gerade h durch (−2|4) und (0|−1).', 'Recta g por (0; 2) y (4; 3); recta h por (−2; 4) y (0; −1).', 'Line g through (0, 2) and (4, 3), line h through (−2, 4) and (0, −1).') }],
      felder: [
        zahl(t(r`$g$: $m=$`, r`$g$: $m=$`, r`$g$: $m=$`), 0.25, () => gerade([0, 2], [4, 3]).m, { zeige: r`$\frac14$`, fallen: [[4, t(r`$1$ nach oben, geteilt durch $4$ nach rechts.`, r`$1$ hacia arriba, entre $4$ a la derecha.`, r`$1$ up, divided by $4$ to the right.`), () => 4 / 1]] }),
        zahl(r`$g$: $b=$`, 2, () => gerade([0, 2], [4, 3]).b),
        zahl(r`$h$: $m=$`, -2.5, () => gerade([-2, 4], [0, -1]).m, { fallen: [[2.5, t(r`$h$ fällt von links nach rechts.`, r`$h$ baja de izquierda a derecha.`, r`$h$ falls from left to right.`)], [-0.4, t('Der Bruch steht auf dem Kopf.', 'La fracción está al revés.', 'The fraction is upside down.'), () => 2 / -5]] }),
        zahl(r`$h$: $b=$`, -1, () => gerade([-2, 4], [0, -1]).b, { fallen: [[1, t('Achte auf das Vorzeichen.', 'Fíjate en el signo.', 'Mind the sign.')]] }),
      ],
      tipp: t('Such auf jeder Geraden zwei Punkte, die genau auf dem Gitter liegen.', 'Busca en cada recta dos puntos que estén justo en la cuadrícula.', 'On each line, find two points that lie exactly on the grid.'),
      schritte: [
        s(r`$g$`, t(r`Achsenabschnitt $2$. Von $\pt{}{0}{2}$ zu $\pt{}{4}{3}$: $4$ nach rechts, $1$ nach oben.`, r`Ordenada al origen $2$. De $\pt{}{0}{2}$ a $\pt{}{4}{3}$: $4$ a la derecha, $1$ hacia arriba.`, r`Intercept $2$. From $\pt{}{0}{2}$ to $\pt{}{4}{3}$: $4$ to the right, $1$ up.`), r`$$m=\frac14=0.25$$`),
        s(r`$h$`, t(r`Achsenabschnitt $-1$. Von $\pt{}{-2}{4}$ zu $\pt{}{0}{-1}$: $2$ nach rechts, $5$ nach unten.`, r`Ordenada al origen $-1$. De $\pt{}{-2}{4}$ a $\pt{}{0}{-1}$: $2$ a la derecha, $5$ hacia abajo.`, r`Intercept $-1$. From $\pt{}{-2}{4}$ to $\pt{}{0}{-1}$: $2$ to the right, $5$ down.`), r`$$m=\frac{-5}{2}=-2.5$$`),
      ] },
    { id: 'zwei-punkte', niveau: 2, punkte: 4, rechner: false,
      titel: t('Durch zwei Punkte', 'Por dos puntos', 'Through two points'),
      aufgabe: [t(r`Eine Gerade geht durch $\pt{A}{-3}{-8}$ und $\pt{B}{5}{8}$.`, r`Una recta pasa por $\pt{A}{-3}{-8}$ y $\pt{B}{5}{8}$.`, r`A line passes through $\pt{A}{-3}{-8}$ and $\pt{B}{5}{8}$.`)],
      felder: [
        zahl(r`$m=$`, 2, () => gerade([-3, -8], [5, 8]).m, { fallen: [[0, t(r`$8-(-8)$ ist $16$, nicht $0$.`, r`$8-(-8)$ es $16$, no $0$.`, r`$8-(-8)$ is $16$, not $0$.`), () => (8 - 8) / 8], [8, t(r`$5-(-3)$ ist $8$, nicht $2$.`, r`$5-(-3)$ es $8$, no $2$.`, r`$5-(-3)$ is $8$, not $2$.`), () => 16 / 2], [0.5, t('Der Bruch steht auf dem Kopf.', 'La fracción está al revés.', 'The fraction is upside down.'), () => 8 / 16]] }),
        zahl(r`$b=$`, -2, () => gerade([-3, -8], [5, 8]).b, { fallen: [[18, t(r`$8=10+b$, also ziehst du $10$ ab.`, r`$8=10+b$, así que hay que restar $10$.`, r`$8=10+b$, so you subtract $10$.`), () => 8 + 10], [-14, t(r`$2\mal(-3)$ ist $-6$. Zieh $-6$ von $-8$ ab.`, r`$2\mal(-3)$ es $-6$. Resta $-6$ a $-8$.`, r`$2\mal(-3)$ is $-6$. Subtract $-6$ from $-8$.`), () => -8 - 6]] }),
        wahl(t(r`Liegt $\pt{C}{-10}{-22}$ auf der Geraden?`, r`¿Está $\pt{C}{-10}{-22}$ en la recta?`, r`Is $\pt{C}{-10}{-22}$ on the line?`), [t('ja', 'sí', 'yes'), t('nein, C liegt darüber', 'no, C está por encima', 'no, C is above it'), t('nein, C liegt darunter', 'no, C está por debajo', 'no, C is below it')], 0, () => { const d = -22 - gerade([-3, -8], [5, 8]).f(-10); return Math.abs(d) < 1e-9 ? 0 : d > 0 ? 1 : 2; }, { warum: [null, t(r`Setze $x=-10$ ein und vergleiche mit $-22$.`, r`Sustituye $x=-10$ y compara con $-22$.`, r`Put in $x=-10$ and compare with $-22$.`), t(r`Setze $x=-10$ ein und vergleiche mit $-22$.`, r`Sustituye $x=-10$ y compara con $-22$.`, r`Put in $x=-10$ and compare with $-22$.`)] }),
      ],
      tipp: t('Setze negative Zahlen in Klammern, wenn du sie abziehst.', 'Pon los números negativos entre paréntesis cuando los restes.', 'Put negative numbers in brackets when you subtract them.'),
      schritte: [
        s(t('Steigung', 'Pendiente', 'Gradient'), r`$$m=\frac{8-(-8)}{5-(-3)}=\frac{16}{8}=2$$`),
        s(t('Achsenabschnitt', 'Ordenada al origen', 'Intercept'), t(r`Mit dem Punkt $B$:`, r`Con el punto $B$:`, r`With the point $B$:`), r`$$8=2\mal5+b\RA b=-2$$`),
        s(t('Punktprobe', 'Comprobar el punto', 'Test the point'), t(r`Die Gerade ist $y=2x-2$. Für $x=-10$:`, r`La recta es $y=2x-2$. Para $x=-10$:`, r`The line is $y=2x-2$. For $x=-10$:`), r`$$2\mal(-10)-2=-22$$`, t(r`Das ist genau das $y$ von $C$. Der Punkt liegt auf der Geraden.`, r`Es justo la $y$ de $C$. El punto está en la recta.`, r`This is exactly the $y$ of $C$. The point is on the line.`)),
      ] },
    { id: 'nullstelle', niveau: 2, punkte: 3, rechner: false,
      titel: t('Zwei parallele Geraden', 'Dos rectas paralelas', 'Two parallel lines'),
      aufgabe: [t(r`Gegeben ist die Gerade $y=-1.2x+9$.`, r`Considera la recta $y=-1.2x+9$.`, r`Here is the line $y=-1.2x+9$.`)],
      felder: [
        wahl(t(r`Eine zweite Gerade ist parallel dazu und geht durch $\pt{}{0}{-6}$. Welche Gleichung hat sie?`, r`Otra recta es paralela a ella y pasa por $\pt{}{0}{-6}$. ¿Qué ecuación tiene?`, r`A second line is parallel to it and passes through $\pt{}{0}{-6}$. What is its equation?`), [r`$y=-6x+9$`, r`$y=-1.2x-6$`, r`$y=1.2x-6$`, r`$y=-1.2x+6$`], 1, () => [[-6, 9], [-1.2, -6], [1.2, -6], [-1.2, 6]].findIndex(([m, b]) => m === -1.2 && m * 0 + b === -6), { warum: [t(r`$-6$ ist der Achsenabschnitt, nicht die Steigung.`, r`$-6$ es la ordenada al origen, no la pendiente.`, r`$-6$ is the intercept, not the gradient.`), null, t('Parallel heißt: genau dieselbe Steigung, auch im Vorzeichen.', 'Paralela significa: exactamente la misma pendiente, también en el signo.', 'Parallel means exactly the same gradient, including the sign.'), t(r`Diese Gerade geht durch $\pt{}{0}{6}$.`, r`Esta recta pasa por $\pt{}{0}{6}$.`, r`This line passes through $\pt{}{0}{6}$.`)] }),
        zahl(t('Nullstelle der ersten Geraden: $x=$', 'Cero de la primera recta: $x=$', 'Zero of the first line: $x=$'), 7.5, (m) => m.nullstellen((x) => -1.2 * x + 9)[0], { fallen: [[9, t(r`$9$ ist der Schnittpunkt mit der $y$-Achse.`, r`$9$ es el corte con el eje $y$.`, r`$9$ is where it crosses the $y$-axis.`)], [-7.5, t(r`$1.2x=9$: Beide Seiten sind positiv.`, r`$1.2x=9$: los dos lados son positivos.`, r`$1.2x=9$: both sides are positive.`)]] }),
        zahl(t('Nullstelle der zweiten Geraden: $x=$', 'Cero de la segunda recta: $x=$', 'Zero of the second line: $x=$'), -5, (m) => m.nullstellen((x) => -1.2 * x - 6)[0], { fallen: [[5, t(r`$1.2x=-6$: Die rechte Seite ist negativ.`, r`$1.2x=-6$: el lado derecho es negativo.`, r`$1.2x=-6$: the right-hand side is negative.`)]] }),
      ],
      tipp: t(r`Bei der Parallelen bleibt $m$ gleich, nur $b$ ändert sich. Für die Nullstellen setzt du $y=0$.`, r`En la paralela, $m$ no cambia; solo cambia $b$. Para los ceros, pon $y=0$.`, r`For the parallel line, $m$ stays the same and only $b$ changes. For the zeros, set $y=0$.`),
      schritte: [
        s(t('Parallele', 'Paralela', 'Parallel line'), t(r`Gleiche Steigung $-1.2$, Achsenabschnitt $-6$:`, r`Misma pendiente $-1.2$, ordenada al origen $-6$:`, r`Same gradient $-1.2$, intercept $-6$:`), r`$$y=-1.2x-6$$`),
        s(t('Erste Nullstelle', 'Primer cero', 'First zero'), r`$$0=-1.2x+9$$`, r`$$1.2x=9\RA x=7.5$$`),
        s(t('Zweite Nullstelle', 'Segundo cero', 'Second zero'), r`$$0=-1.2x-6$$`, r`$$1.2x=-6\RA x=-5$$`),
      ] },
    { id: 'haare', niveau: 2, punkte: 5, rechner: true,
      titel: t('Haare wachsen lassen', 'Dejarse crecer el pelo', 'Growing your hair'),
      aufgabe: [t(r`Lenis Haare sind $8$ cm lang und wachsen jeden Monat um $1.2$ cm. Leni lässt sie nicht schneiden. Samir hat vor einiger Zeit auch angefangen: Nach $2$ Monaten waren seine Haare $10.5$ cm lang, nach $7$ Monaten $17$ cm. Auch sie wachsen gleichmäßig.`, r`El pelo de Leni mide $8$ cm y crece $1.2$ cm al mes. Leni no se lo corta. Samir empezó hace un tiempo: a los $2$ meses su pelo medía $10.5$ cm y a los $7$ meses, $17$ cm. También crece de forma uniforme.`, r`Leni’s hair is $8$ cm long and grows by $1.2$ cm every month. Leni does not have it cut. Samir started some time ago as well: after $2$ months his hair was $10.5$ cm long, after $7$ months it was $17$ cm. It grows steadily too.`)],
      felder: [
        zahl(t(r`Länge von Lenis Haaren nach $5$ Monaten`, r`Largo del pelo de Leni a los $5$ meses`, r`Length of Leni’s hair after $5$ months`), 14, () => { let l = 8; for (let i = 0; i < 5; i++) l += 1.2; return l; }, { einheit: 'cm', tol: 0.001, fallen: [[6, t(r`Das ist nur der Zuwachs. Die $8$ cm vom Anfang fehlen.`, r`Eso es solo lo que creció. Faltan los $8$ cm del principio.`, r`That is only the growth. The $8$ cm from the start are missing.`), () => 5 * 1.2]] }),
        zahl(t(r`Nach wie vielen Monaten sind Lenis Haare $26$ cm lang?`, r`¿A los cuántos meses mide $26$ cm el pelo de Leni?`, r`After how many months is Leni’s hair $26$ cm long?`), 15, (m) => m.nullstellen((x) => 8 + 1.2 * x - 26)[0], { fallen: [[21.7, t(r`Zieh zuerst die $8$ cm vom Anfang ab.`, r`Resta primero los $8$ cm del principio.`, r`Subtract the $8$ cm from the start first.`), () => Math.round(260 / 1.2) / 10]] }),
        zahl(t('Wie viel wachsen Samirs Haare in einem Monat?', '¿Cuánto crece el pelo de Samir en un mes?', 'How much does Samir’s hair grow in one month?'), 1.3, () => gerade([2, 10.5], [7, 17]).m, { einheit: 'cm', fallen: [[6.5, t(r`Das ist der Zuwachs in $5$ Monaten.`, r`Eso es lo que creció en $5$ meses.`, r`That is the growth in $5$ months.`), () => 17 - 10.5]] }),
        zahl(t('Wie lang waren Samirs Haare ganz am Anfang?', '¿Cuánto medía el pelo de Samir al principio?', 'How long was Samir’s hair at the very start?'), 7.9, () => gerade([2, 10.5], [7, 17]).b, { einheit: 'cm', fallen: [[9.2, t('Du musst zwei Monate zurückrechnen, nicht einen.', 'Hay que retroceder dos meses, no uno.', 'You need to go back two months, not one.'), () => 10.5 - 1.3]] }),
      ],
      tipp: t(r`Startwert plus Zuwachs mal Monate. Bei Samir kennst du zwei Punkte: $\pt{}{2}{10.5}$ und $\pt{}{7}{17}$.`, r`Valor inicial más crecimiento por meses. De Samir conoces dos puntos: $\pt{}{2}{10.5}$ y $\pt{}{7}{17}$.`, r`Starting value plus growth times months. For Samir you know two points: $\pt{}{2}{10.5}$ and $\pt{}{7}{17}$.`),
      schritte: [
        s('Leni', r`$$y=1.2x+8$$`, t(r`Nach $5$ Monaten: $1.2\mal5+8=14$. Für $26$ cm:`, r`A los $5$ meses: $1.2\mal5+8=14$. Para $26$ cm:`, r`After $5$ months: $1.2\mal5+8=14$. For $26$ cm:`), r`$$26=1.2x+8$$`, r`$$1.2x=18\RA x=15$$`),
        s(t('Samirs Steigung', 'La pendiente de Samir', 'Samir’s gradient'), r`$$m=\frac{17-10.5}{7-2}=\frac{6.5}{5}=1.3$$`),
        s(t('Samirs Startwert', 'El valor inicial de Samir', 'Samir’s starting value'), r`$$10.5=1.3\mal2+b\RA b=7.9$$`),
      ] },
    { id: 'dreieck', niveau: 3, punkte: 4, rechner: false,
      titel: t('Ein Dreieck an den Achsen', 'Un triángulo junto a los ejes', 'A triangle on the axes'),
      aufgabe: [t(r`Die Gerade $y=-0.75x+6$ bildet mit den beiden Achsen ein Dreieck.`, r`La recta $y=-0.75x+6$ forma un triángulo con los dos ejes.`, r`The line $y=-0.75x+6$ forms a triangle with the two axes.`),
        { plot: { x: [-1, 9], y: [-1, 7], kurven: [{ f: (x) => -0.75 * x + 6 }], flaechen: [{ f: (x) => -0.75 * x + 6, von: 0, bis: 8 }] }, alt: t('Fallende Gerade. Die Fläche zwischen der Geraden und den beiden Achsen ist markiert.', 'Recta decreciente. La zona entre la recta y los dos ejes está marcada.', 'Falling line. The area between the line and the two axes is shaded.') }],
      felder: [
        zahl(t(r`Schnittstelle mit der $x$-Achse: $x=$`, r`Corte con el eje $x$: $x=$`, r`Crossing point on the $x$-axis: $x=$`), 8, (m) => m.nullstellen((x) => -0.75 * x + 6)[0], { fallen: [[4.5, t(r`Teile durch $0.75$, statt zu multiplizieren.`, r`Divide entre $0.75$ en lugar de multiplicar.`, r`Divide by $0.75$ instead of multiplying.`), () => 6 * 0.75]] }),
        zahl(t('Flächeninhalt des Dreiecks in Kästchen', 'Área del triángulo en cuadritos', 'Area of the triangle in grid squares'), 24, (m) => m.integral((x) => -0.75 * x + 6, 0, 8), { fallen: [[48, t('Das ist das ganze Rechteck. Das Dreieck ist die Hälfte.', 'Eso es todo el rectángulo. El triángulo es la mitad.', 'That is the whole rectangle. The triangle is half of it.'), () => 8 * 6]] }),
        wahl(t(r`Eine andere Gerade geht durch $\pt{}{0}{6}$. Ihr Dreieck mit den Achsen soll halb so groß sein. Welche passt?`, r`Otra recta pasa por $\pt{}{0}{6}$. Su triángulo con los ejes debe tener la mitad del área. ¿Cuál es?`, r`Another line passes through $\pt{}{0}{6}$. Its triangle with the axes is to be half as large. Which one fits?`), [r`$y=-0.375x+6$`, r`$y=-1.5x+6$`, r`$y=-0.75x+3$`], 1, () => [[-0.375, 6], [-1.5, 6], [-0.75, 3]].findIndex(([m, b]) => b === 6 && (b * (b / -m)) / 2 === 12), { warum: [t('Diese Gerade ist flacher. Ihr Dreieck ist größer.', 'Esta recta es menos inclinada. Su triángulo es mayor.', 'This line is less steep. Its triangle is larger.'), null, t(r`Diese Gerade geht nicht durch $\pt{}{0}{6}$.`, r`Esta recta no pasa por $\pt{}{0}{6}$.`, r`This line does not pass through $\pt{}{0}{6}$.`)] }),
      ],
      tipp: t('Das Dreieck hat einen rechten Winkel im Ursprung. Die beiden Achsenstücke sind Grundseite und Höhe.', 'El triángulo tiene un ángulo recto en el origen. Los dos trozos de eje son la base y la altura.', 'The triangle has a right angle at the origin. The two pieces of the axes are its base and height.'),
      schritte: [
        s(t('Nullstelle', 'Cero', 'Zero'), r`$$0=-0.75x+6$$`, r`$$0.75x=6\RA x=8$$`),
        s(t('Fläche', 'Área', 'Area'), t(r`Grundseite $8$, Höhe $6$:`, r`Base $8$, altura $6$:`, r`Base $8$, height $6$:`), r`$$\frac{8\mal6}{2}=24$$`),
        s(t('Halb so groß', 'La mitad', 'Half as large'), t(r`Die Höhe bleibt $6$, also muss die Nullstelle bei $4$ liegen. Dafür fällt die Gerade doppelt so steil:`, r`La altura sigue siendo $6$, así que el cero debe estar en $4$. Para eso la recta baja con el doble de pendiente:`, r`The height stays $6$, so the zero must be at $4$. For that, the line falls twice as steeply:`), r`$$y=-1.5x+6$$`),
      ] },
  ],
};
