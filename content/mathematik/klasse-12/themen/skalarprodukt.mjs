import { t, r, s, zahl, wahl, vektor } from '../../../helfer.mjs';

const minus = (a, b) => a.map((x, i) => x - b[i]);
const plus = (a, b) => a.map((x, i) => x + b[i]);
const skalar = (a, b) => a.reduce((n, x, i) => n + x * b[i], 0);
const lang = (a) => Math.hypot(...a);
// Aufgabe „laenge-und-mitte“
const K = [-3, 5, 1], L = [1, -7, 7];
// Aufgabe „fehlende-komponente“
const senkrechtZu = [[1, 0, 2], [0, 1, -1]], kandidaten = [[2, 1, 1], [2, 0, -1], [-2, 1, 1], [0, 1, 1]];
// Aufgabe „groesster-winkel“
const RR = [4, 3, 9], SS = [0, -1, 2], TT = [2, 2, -4];
// Aufgabe „vierte-ecke“
const A = [2, 1, 3], B = [6, 0, 4], C = [7, 4, 5], D = [3, 5, 4];
// Aufgabe „mast“
const M = [2, 3, 12], P1 = [6, 6, 0], P2 = [-1, 7, 0];

export default {
  id: 'skalarprodukt', reihe: 102, bereich: 'geometrie', farbe: 'blau', vorher: ['klasse-11/geraden-im-raum'],
  slug: t('laenge-winkel-skalarprodukt', 'longitud-angulo-producto-escalar', 'length-angle-scalar-product'),
  titel: t('Länge, Winkel und Skalarprodukt', 'Longitud, ángulo y producto escalar', 'Length, angle and scalar product'),
  kurz: t(
    'Abstände zwischen Punkten, rechte Winkel erkennen und beliebige Winkel im Raum berechnen.',
    'Distancias entre puntos, reconocer ángulos rectos y calcular cualquier ángulo en el espacio.',
    'Distances between points, spotting right angles and calculating any angle in space.',
  ),
  suche: t(
    'Betrag Vektor orthogonal senkrecht rechter Winkel Kosinus Mittelpunkt Abstand Punkte Dreieck Parallelogramm Raute Viereck Schnittwinkel',
    'módulo norma vector ortogonal perpendicular ángulo recto coseno punto medio distancia triángulo paralelogramo rombo cuadrilátero producto punto',
    'magnitude modulus vector orthogonal perpendicular right angle cosine midpoint distance triangle parallelogram rhombus dot product',
  ),
  merke: [
    { titel: t('Länge und Abstand', 'Longitud y distancia', 'Length and distance'), text: [
      r`$$|\vc{a}|=\sqrt{a_1^2+a_2^2+a_3^2}$$`,
      t(r`Der Abstand zweier Punkte $A$ und $B$ ist die Länge von $\overrightarrow{AB}$.`, r`La distancia entre dos puntos $A$ y $B$ es la longitud de $\overrightarrow{AB}$.`, r`The distance between two points $A$ and $B$ is the length of $\overrightarrow{AB}$.`),
    ] },
    { titel: t('Mittelpunkt', 'Punto medio', 'Midpoint'), text: [
      t(r`Den Mittelpunkt einer Strecke bekommst du als Mittelwert der Koordinaten:`, r`El punto medio de un segmento es el promedio de las coordenadas:`, r`The midpoint of a line segment is the average of the coordinates:`),
      r`$$\vc{m}=\frac12\mul\left(\vc{a}+\vc{b}\right)$$`,
    ] },
    { titel: t('Skalarprodukt', 'Producto escalar', 'Scalar product'), text: [
      r`$$\vc{a}\cdot\vc{b}=a_1b_1+a_2b_2+a_3b_3$$`,
      t(r`Das Ergebnis ist eine Zahl, kein Vektor. Sind beide Vektoren nicht der Nullvektor, dann gilt: Sie stehen genau dann senkrecht aufeinander, wenn das Skalarprodukt $0$ ist.`, r`El resultado es un número, no un vector. Si ninguno de los dos es el vector nulo, son perpendiculares exactamente cuando el producto escalar es $0$.`, r`The result is a number, not a vector. If neither vector is the zero vector, they are perpendicular exactly when the scalar product is $0$.`),
    ] },
    { titel: t('Winkel', 'Ángulo', 'Angle'), text: [
      r`$$\cos\varphi=\frac{\vc{a}\cdot\vc{b}}{|\vc{a}|\mul|\vc{b}|}$$`,
      t(r`Der Winkel zwischen zwei Vektoren liegt zwischen $0°$ und $180°$. Bei zwei Geraden ist immer der kleinere Winkel gemeint, höchstens $90°$. Nimm dann im Zähler den Betrag.`, r`El ángulo entre dos vectores está entre $0°$ y $180°$. Entre dos rectas siempre se toma el ángulo menor, como máximo $90°$. En ese caso, usa el valor absoluto en el numerador.`, r`The angle between two vectors lies between $0°$ and $180°$. For two lines we always mean the smaller angle, at most $90°$. In that case use the absolute value in the numerator.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Das Dreieck $ABC$ hat die Ecken $\pd{A}{1}{3}{1}$, $\pd{B}{3}{6}{7}$ und $\pd{C}{7}{1}{4}$. Wie groß ist der Winkel $\alpha$ bei $A$?`, r`El triángulo $ABC$ tiene los vértices $\pd{A}{1}{3}{1}$, $\pd{B}{3}{6}{7}$ y $\pd{C}{7}{1}{4}$. ¿Cuánto mide el ángulo $\alpha$ en $A$?`, r`Triangle $ABC$ has the vertices $\pd{A}{1}{3}{1}$, $\pd{B}{3}{6}{7}$ and $\pd{C}{7}{1}{4}$. What is the size of the angle $\alpha$ at $A$?`)],
    schritte: [
      s(t('Beide Vektoren starten in A', 'Los dos vectores salen de A', 'Both vectors start at A'), r`$$\overrightarrow{AB}=\ve{3-1}{6-3}{7-1}=\ve{2}{3}{6}$$`, r`$$\overrightarrow{AC}=\ve{7-1}{1-3}{4-1}=\ve{6}{-2}{3}$$`),
      s(t('Skalarprodukt', 'Producto escalar', 'Scalar product'), r`$$\begin{aligned}&\ve{2}{3}{6}\cdot\ve{6}{-2}{3}\\&=2\mal6+3\mal(-2)+6\mal3\\&=24\end{aligned}$$`),
      s(t('Längen', 'Longitudes', 'Lengths'), r`$$|\overrightarrow{AB}|=\sqrt{2^2+3^2+6^2}=7$$`, r`$$|\overrightarrow{AC}|=\sqrt{6^2+(-2)^2+3^2}=7$$`),
      s(t('Winkel', 'Ángulo', 'Angle'), r`$$\cos\alpha=\frac{24}{7\mal7}=\frac{24}{49}$$`, r`$$\alpha=\cos^{-1}\left(\frac{24}{49}\right)\approx60.7°$$`),
    ],
    bild: {
      raum: {
        achsen: [8, 7, 7], flaechen: [{ ecken: [[1, 3, 1], [3, 6, 7], [7, 1, 4]] }],
        strecken: [{ von: [3, 6, 7], nach: [7, 1, 4], stil: 'grau' }],
        vektoren: [{ von: [1, 3, 1], nach: [3, 6, 7] }, { von: [1, 3, 1], nach: [7, 1, 4], stil: 'sek' }],
        punkte: [{ p: [1, 3, 1], n: 'A', lage: 'ru' }, { p: [3, 6, 7], n: 'B', lage: 'ro' }, { p: [7, 1, 4], n: 'C', lage: 'lo' }],
      },
      alt: t('Schrägbild des Dreiecks ABC. Von A aus zeigen zwei Pfeile nach B und nach C.', 'Dibujo en perspectiva del triángulo ABC. Desde A salen dos flechas hacia B y hacia C.', 'Oblique drawing of triangle ABC. Two arrows go from A to B and to C.'),
    },
    antwort: t(r`Der Winkel bei $A$ ist etwa $60.7°$ groß.`, r`El ángulo en $A$ mide aproximadamente $60.7°$.`, r`The angle at $A$ is about $60.7°$.`),
  },
  fehler: [
    { titel: t('Ein Pfeil zeigt zur Ecke hin', 'Una flecha apunta hacia el vértice', 'One arrow points towards the vertex'), text: [t(r`Für den Winkel bei $A$ müssen beide Vektoren in $A$ **beginnen**. Mit $\overrightarrow{BA}$ statt $\overrightarrow{AB}$ bekommst du den Nebenwinkel, also $180°-\alpha$.`, r`Para el ángulo en $A$, los dos vectores tienen que **empezar** en $A$. Con $\overrightarrow{BA}$ en lugar de $\overrightarrow{AB}$ obtienes el ángulo suplementario, $180°-\alpha$.`, r`For the angle at $A$ both vectors must **start** at $A$. With $\overrightarrow{BA}$ instead of $\overrightarrow{AB}$ you get the supplementary angle $180°-\alpha$.`)] },
    { titel: t('Koordinaten addiert statt quadriert', 'Sumar las componentes sin elevarlas al cuadrado', 'Adding components without squaring'), text: [t(r`Die Länge von $\ve{2}{3}{6}$ ist nicht $2+3+6=11$, sondern $\sqrt{4+9+36}=7$.`, r`La longitud de $\ve{2}{3}{6}$ no es $2+3+6=11$, sino $\sqrt{4+9+36}=7$.`, r`The length of $\ve{2}{3}{6}$ is not $2+3+6=11$ but $\sqrt{4+9+36}=7$.`)] },
    { titel: t('Skalarprodukt als Vektor geschrieben', 'Escribir el producto escalar como vector', 'Writing the scalar product as a vector'), text: [t(r`Die drei Produkte werden noch addiert. Übrig bleibt eine einzige Zahl.`, r`Los tres productos todavía se suman. Queda un solo número.`, r`The three products still have to be added. A single number remains.`)] },
  ],
  aufgaben: [
    { id: 'laenge-und-mitte', niveau: 1, punkte: 4, rechner: false,
      titel: t('Von K nach L', 'De K a L', 'From K to L'),
      aufgabe: [t(r`Gegeben sind $\pd{K}{-3}{5}{1}$ und $\pd{L}{1}{-7}{7}$.`, r`Se conocen $\pd{K}{-3}{5}{1}$ y $\pd{L}{1}{-7}{7}$.`, r`You are given $\pd{K}{-3}{5}{1}$ and $\pd{L}{1}{-7}{7}$.`)],
      felder: [
        zahl(t(r`Wie weit sind $K$ und $L$ voneinander entfernt?`, r`¿A qué distancia están $K$ y $L$?`, r`How far apart are $K$ and $L$?`), 14, () => lang(minus(L, K)), { fallen: [
          [22, t('Du hast die drei Unterschiede addiert. Quadriere sie zuerst und ziehe am Ende die Wurzel.', 'Sumaste las tres diferencias. Primero elévalas al cuadrado y al final saca la raíz.', 'You added the three differences. Square them first and take the root at the end.'), () => minus(L, K).reduce((n, x) => n + Math.abs(x), 0)],
          [196, t('Es fehlt noch die Wurzel.', 'Todavía falta la raíz.', 'The square root is still missing.'), () => skalar(minus(L, K), minus(L, K))]] }),
        vektor(t(r`Mittelpunkt der Strecke $KL$`, r`Punto medio del segmento $KL$`, r`Midpoint of the segment $KL$`), [-1, -1, 4], () => [0, 1, 2].map((i) => K[i] + (L[i] - K[i]) / 2), { punkt: true, fallen: [
          [[2, -6, 3], t(r`Das ist der halbe Vektor von $K$ nach $L$. Er muss noch an $K$ angehängt werden.`, r`Eso es la mitad del vector de $K$ a $L$. Todavía hay que sumarlo a $K$.`, r`That is half the vector from $K$ to $L$. It still has to be added on to $K$.`), () => minus(L, K).map((x) => x / 2)]] }),
        vektor(t(r`$L$ ist auch der Mittelpunkt einer Strecke $KN$. Wo liegt $N$?`, r`$L$ también es el punto medio de un segmento $KN$. ¿Dónde está $N$?`, r`$L$ is also the midpoint of a segment $KN$. Where is $N$?`), [5, -19, 13], () => minus(L.map((x) => 2 * x), K), { punkt: true, fallen: [
          [[-7, 17, -5], t(r`Du bist von $K$ aus in die falsche Richtung gegangen.`, r`Desde $K$ avanzaste en la dirección contraria.`, r`You went the wrong way from $K$.`), () => minus(K, minus(L, K))]] }),
      ],
      tipp: t(r`Alles beginnt mit $\overrightarrow{KL}$. Von $L$ nach $N$ ist es derselbe Weg noch einmal.`, r`Todo empieza con $\overrightarrow{KL}$. De $L$ a $N$ es otra vez el mismo camino.`, r`Everything starts with $\overrightarrow{KL}$. From $L$ to $N$ it is the same step again.`),
      schritte: [
        s(t('Vektor und Länge', 'Vector y longitud', 'Vector and length'), r`$$\overrightarrow{KL}=\ve{1-(-3)}{-7-5}{7-1}=\ve{4}{-12}{6}$$`, r`$$\sqrt{4^2+(-12)^2+6^2}=\sqrt{196}=14$$`),
        s(t('Mittelpunkt', 'Punto medio', 'Midpoint'), r`$$\ve{-3}{5}{1}+\ve{1}{-7}{7}=\ve{-2}{-2}{8}$$`, r`$$\frac12\mul\ve{-2}{-2}{8}=\ve{-1}{-1}{4}$$`),
        s(t('Noch einmal weiter', 'Un paso más', 'One step further'), r`$$\ve{1}{-7}{7}+\ve{4}{-12}{6}=\ve{5}{-19}{13}$$`),
      ] },
    { id: 'fehlende-komponente', niveau: 1, punkte: 4, rechner: false,
      titel: t('Eine Komponente fehlt', 'Falta una componente', 'One component is missing'),
      aufgabe: [t(r`Die Zahlen $a$ und $b$ sind zu bestimmen, danach ein Vektor.`, r`Hay que hallar los números $a$ y $b$, y después un vector.`, r`Find the numbers $a$ and $b$, and then a vector.`), r`$$\vc{u}=\ve{3}{a}{-2}\qquad\vc{v}=\ve{4}{1}{5}$$`, r`$$\vc{w}=\ve{6}{b}{2}$$`],
      felder: [
        zahl(t(r`$\vc{u}$ und $\vc{v}$ sind senkrecht zueinander. $a=$`, r`$\vc{u}$ y $\vc{v}$ son perpendiculares. $a=$`, r`$\vc{u}$ and $\vc{v}$ are perpendicular. $a=$`), -2, (m) => m.erste((a) => skalar([3, a, -2], [4, 1, 5]) === 0), { fallen: [
          [-22, t(r`Achte auf das Vorzeichen: $-2\mal5$ ist negativ.`, r`Cuidado con el signo: $-2\mal5$ es negativo.`, r`Watch the sign: $-2\mal5$ is negative.`), (m) => m.erste((a) => skalar([3, a, 2], [4, 1, 5]) === 0)],
          [2, t(r`Fast: Beim Auflösen wechselt das Vorzeichen.`, r`Casi: al despejar cambia el signo.`, r`Almost: the sign changes when you solve for $a$.`), () => 3 * 4 - 2 * 5]] }),
        zahl(t(r`$\vc{w}$ hat die Länge $7$, und $b$ ist positiv. $b=$`, r`$\vc{w}$ tiene longitud $7$ y $b$ es positivo. $b=$`, r`$\vc{w}$ has length $7$ and $b$ is positive. $b=$`), 3, (m) => m.nullstellen((b) => lang([6, b, 2]) - 7, 0.13, 9.3)[0], { fallen: [
          [9, t(r`Das ist $b^2$.`, r`Eso es $b^2$.`, r`That is $b^2$.`), () => 7 ** 2 - 6 ** 2 - 2 ** 2]] }),
        wahl(t(r`Welcher Vektor ist zu $\ve{1}{0}{2}$ **und** zu $\ve{0}{1}{-1}$ senkrecht?`, r`¿Qué vector es perpendicular a $\ve{1}{0}{2}$ **y también** a $\ve{0}{1}{-1}$?`, r`Which vector is perpendicular to $\ve{1}{0}{2}$ **and** to $\ve{0}{1}{-1}$?`), kandidaten.map((v) => `$\\ve{${v.join('}{')}}$`), 2, () => { const gut = kandidaten.map((v) => senkrechtZu.every((u) => skalar(u, v) === 0)); return gut.filter(Boolean).length === 1 ? gut.indexOf(true) : -1; }, { warum: [
          t(r`Mit dem ersten Vektor ergibt sich $4$. Hier fehlt ein Minuszeichen.`, r`Con el primer vector sale $4$. Aquí falta un signo menos.`, r`With the first vector you get $4$. A minus sign is missing here.`),
          t(r`Zum ersten Vektor passt er, mit dem zweiten ergibt sich aber $1$.`, r`Con el primer vector funciona, pero con el segundo sale $1$.`, r`It works with the first vector, but with the second you get $1$.`),
          null,
          t(r`Zum zweiten Vektor passt er, mit dem ersten ergibt sich aber $2$.`, r`Con el segundo vector funciona, pero con el primero sale $2$.`, r`It works with the second vector, but with the first you get $2$.`),
        ] }),
      ],
      tipp: t(r`Senkrecht heißt: Skalarprodukt gleich null.`, r`Perpendicular significa: producto escalar igual a cero.`, r`Perpendicular means: the scalar product is zero.`),
      schritte: [
        s(t(r`$a$ aus dem Skalarprodukt`, r`$a$ con el producto escalar`, r`$a$ from the scalar product`), r`$$3\mal4+a\mal1+(-2)\mal5=0$$`, r`$$12+a-10=0\RA a=-2$$`),
        s(t(r`$b$ aus der Länge`, r`$b$ con la longitud`, r`$b$ from the length`), r`$$6^2+b^2+2^2=7^2$$`, r`$$b^2=49-40=9$$`, t(r`Weil $b$ positiv ist, gilt $b=3$.`, r`Como $b$ es positivo, $b=3$.`, r`As $b$ is positive, $b=3$.`)),
        s(t('Beide Skalarprodukte prüfen', 'Comprobar los dos productos escalares', 'Test both scalar products'), r`$$\ve{1}{0}{2}\cdot\ve{-2}{1}{1}=-2+0+2=0$$`, r`$$\ve{0}{1}{-1}\cdot\ve{-2}{1}{1}=0+1-1=0$$`),
      ] },
    { id: 'groesster-winkel', niveau: 2, punkte: 5, rechner: true,
      titel: t('Der größte Winkel im Dreieck', 'El ángulo mayor del triángulo', 'The largest angle in the triangle'),
      aufgabe: [t(r`Ein Dreieck hat die Ecken $\pd{R}{4}{3}{9}$, $\pd{S}{0}{-1}{2}$ und $\pd{T}{2}{2}{-4}$.`, r`Un triángulo tiene los vértices $\pd{R}{4}{3}{9}$, $\pd{S}{0}{-1}{2}$ y $\pd{T}{2}{2}{-4}$.`, r`A triangle has the vertices $\pd{R}{4}{3}{9}$, $\pd{S}{0}{-1}{2}$ and $\pd{T}{2}{2}{-4}$.`)],
      felder: [
        zahl(t(r`Wie lang ist die Seite $RS$?`, r`¿Cuánto mide el lado $RS$?`, r`How long is side $RS$?`), 9, () => lang(minus(SS, RR)), { fallen: [
          [15, t('Das ist die Summe der drei Unterschiede. Addiere ihre Quadrate und ziehe die Wurzel.', 'Eso es la suma de las tres diferencias. Suma sus cuadrados y saca la raíz.', 'That is the sum of the three differences. Add their squares and take the root.'), () => minus(SS, RR).reduce((n, x) => n + Math.abs(x), 0)]] }),
        wahl(t('An welcher Ecke liegt der größte Winkel?', '¿En qué vértice está el ángulo mayor?', 'At which vertex is the largest angle?'), ['$R$', '$S$', '$T$'], 1, (m) => { const w = [m.winkel(minus(SS, RR), minus(TT, RR)), m.winkel(minus(RR, SS), minus(TT, SS)), m.winkel(minus(RR, TT), minus(SS, TT))]; return w.indexOf(Math.max(...w)); }, { warum: [
          t(r`Gegenüber von $R$ liegt $ST$, die kürzeste Seite. Dort ist der Winkel am kleinsten.`, r`Frente a $R$ está $ST$, el lado más corto. Allí el ángulo es el menor.`, r`Opposite $R$ is $ST$, the shortest side. The angle there is the smallest.`),
          null,
          t(r`Gegenüber von $T$ liegt $RS$. Es gibt eine noch längere Seite.`, r`Frente a $T$ está $RS$. Hay un lado aún más largo.`, r`Opposite $T$ is $RS$. There is an even longer side.`),
        ] }),
        zahl(t('Wie groß ist dieser Winkel in Grad (eine Nachkommastelle)?', '¿Cuántos grados mide ese ángulo (un decimal)?', 'What is the size of this angle in degrees (one decimal place)?'), 110.4, (m) => m.winkel(minus(RR, SS), minus(TT, SS)), { tol: 0.06, fallen: [
          [69.6, t(r`Einer deiner Vektoren zeigt zur Ecke hin statt von ihr weg. Oder du hast das Minuszeichen im Zähler weggelassen.`, r`Uno de tus vectores apunta hacia el vértice en lugar de salir de él. O dejaste fuera el signo menos del numerador.`, r`One of your vectors points towards the vertex instead of away from it. Or you dropped the minus sign in the numerator.`), (m) => m.winkel(minus(SS, RR), minus(TT, SS))]] }),
      ],
      tipp: t('Der größte Winkel liegt immer gegenüber der längsten Seite.', 'El ángulo mayor siempre está frente al lado más largo.', 'The largest angle is always opposite the longest side.'),
      schritte: [
        s(t('Alle drei Seiten', 'Los tres lados', 'All three sides'), r`$$\begin{aligned}|\overrightarrow{RS}|&=\sqrt{(-4)^2+(-4)^2+(-7)^2}\\&=\sqrt{81}=9\end{aligned}$$`, r`$$\begin{aligned}|\overrightarrow{ST}|&=\sqrt{2^2+3^2+(-6)^2}\\&=\sqrt{49}=7\end{aligned}$$`, r`$$\begin{aligned}|\overrightarrow{RT}|&=\sqrt{4+1+169}\\&=\sqrt{174}\approx13.2\end{aligned}$$`),
        s(t('Ecke finden', 'Hallar el vértice', 'Find the vertex'), t(r`$RT$ ist am längsten. Gegenüber liegt $S$.`, r`$RT$ es el más largo. Enfrente está $S$.`, r`$RT$ is the longest. Opposite it is $S$.`)),
        s(t(r`Von $S$ aus rechnen`, r`Calcular desde $S$`, r`Work from $S$`), r`$$\begin{aligned}\overrightarrow{SR}\cdot\overrightarrow{ST}&=\ve{4}{4}{7}\cdot\ve{2}{3}{-6}\\&=8+12-42=-22\end{aligned}$$`, r`$$\cos\varphi=\frac{-22}{9\mal7}=-\frac{22}{63}$$`, r`$$\varphi=\cos^{-1}\left(-\frac{22}{63}\right)\approx110.4°$$`, t(r`Ein negatives Skalarprodukt bedeutet: Der Winkel ist größer als $90°$.`, r`Un producto escalar negativo significa que el ángulo es mayor que $90°$.`, r`A negative scalar product means that the angle is greater than $90°$.`)),
      ] },
    { id: 'vierte-ecke', niveau: 2, punkte: 5, rechner: false,
      titel: t('Was für ein Viereck?', '¿Qué cuadrilátero es?', 'What kind of quadrilateral?'),
      aufgabe: [t(r`$\pd{A}{2}{1}{3}$, $\pd{B}{6}{0}{4}$ und $\pd{C}{7}{4}{5}$ sind drei Ecken des Parallelogramms $ABCD$.`, r`$\pd{A}{2}{1}{3}$, $\pd{B}{6}{0}{4}$ y $\pd{C}{7}{4}{5}$ son tres vértices del paralelogramo $ABCD$.`, r`$\pd{A}{2}{1}{3}$, $\pd{B}{6}{0}{4}$ and $\pd{C}{7}{4}{5}$ are three vertices of the parallelogram $ABCD$.`)],
      felder: [
        vektor(t(r`Koordinaten von $D$`, r`Coordenadas de $D$`, r`Coordinates of $D$`), [3, 5, 4], () => minus(plus(A, C), B), { punkt: true, fallen: [
          [[11, 3, 6], t(r`So entsteht das Parallelogramm $ABDC$. Die Ecken heißen aber der Reihe nach $A$, $B$, $C$, $D$.`, r`Así se forma el paralelogramo $ABDC$. Pero los vértices van en el orden $A$, $B$, $C$, $D$.`, r`That gives the parallelogram $ABDC$. But the vertices are in the order $A$, $B$, $C$, $D$.`), () => plus(B, minus(C, A))],
          [[1, -3, 2], t(r`Du bist von $A$ aus in die Richtung von $C$ nach $B$ gegangen. Es muss die Richtung von $B$ nach $C$ sein.`, r`Desde $A$ avanzaste en la dirección de $C$ a $B$. Tiene que ser de $B$ a $C$.`, r`From $A$ you went in the direction from $C$ to $B$. It has to be from $B$ to $C$.`), () => plus(A, minus(B, C))]] }),
        zahl(t(r`Berechne $\overrightarrow{AC}\cdot\overrightarrow{BD}$.`, r`Calcula $\overrightarrow{AC}\cdot\overrightarrow{BD}$.`, r`Calculate $\overrightarrow{AC}\cdot\overrightarrow{BD}$.`), 0, () => skalar(minus(C, A), minus(D, B))),
        wahl(t(r`Was ist $ABCD$ genau?`, r`¿Qué es $ABCD$ exactamente?`, r`What exactly is $ABCD$?`), [
          t('Ein Quadrat', 'Un cuadrado', 'A square'), t('Ein Rechteck, aber kein Quadrat', 'Un rectángulo, pero no un cuadrado', 'A rectangle but not a square'),
          t('Eine Raute, aber kein Quadrat', 'Un rombo, pero no un cuadrado', 'A rhombus but not a square'), t('Weder Rechteck noch Raute', 'Ni rectángulo ni rombo', 'Neither a rectangle nor a rhombus'),
        ], 2, () => { const gleich = Math.abs(lang(minus(B, A)) - lang(minus(C, B))) < 1e-9, recht = Math.abs(lang(minus(C, A)) - lang(minus(D, B))) < 1e-9; return gleich && recht ? 0 : recht ? 1 : gleich ? 2 : 3; }, { warum: [
          t(r`Prüfe den Winkel bei $B$. Er ist kein rechter.`, r`Revisa el ángulo en $B$. No es recto.`, r`Check the angle at $B$. It is not a right angle.`),
          t(r`Für ein Rechteck müsste bei $B$ ein rechter Winkel sein.`, r`Para que fuera un rectángulo, en $B$ tendría que haber un ángulo recto.`, r`For a rectangle there would have to be a right angle at $B$.`),
          null,
          t('Die Diagonalen stehen senkrecht aufeinander. Das ist nur bei besonderen Parallelogrammen so.', 'Las diagonales son perpendiculares. Eso solo ocurre en paralelogramos especiales.', 'The diagonals are perpendicular. This only happens in special parallelograms.'),
        ] }),
      ],
      tipp: t(r`Im Parallelogramm $ABCD$ ist der Weg von $A$ nach $D$ derselbe wie der von $B$ nach $C$.`, r`En el paralelogramo $ABCD$, el camino de $A$ a $D$ es el mismo que el de $B$ a $C$.`, r`In the parallelogram $ABCD$ the path from $A$ to $D$ is the same as the path from $B$ to $C$.`),
      schritte: [
        s(t('Vierte Ecke', 'Cuarto vértice', 'Fourth vertex'), r`$$\overrightarrow{BC}=\ve{7-6}{4-0}{5-4}=\ve{1}{4}{1}$$`, r`$$\ve{2}{1}{3}+\ve{1}{4}{1}=\ve{3}{5}{4}$$`),
        s(t('Diagonalen', 'Diagonales', 'Diagonals'), r`$$\begin{aligned}\overrightarrow{AC}\cdot\overrightarrow{BD}&=\ve{5}{3}{2}\cdot\ve{-3}{5}{0}\\&=-15+15+0=0\end{aligned}$$`, t('Die Diagonalen stehen senkrecht aufeinander. Ein Parallelogramm mit dieser Eigenschaft ist eine Raute.', 'Las diagonales son perpendiculares. Un paralelogramo con esta propiedad es un rombo.', 'The diagonals are perpendicular. A parallelogram with this property is a rhombus.')),
        s(t(r`Winkel bei $B$`, r`Ángulo en $B$`, r`Angle at $B$`), r`$$\begin{aligned}\overrightarrow{BA}\cdot\overrightarrow{BC}&=\ve{-4}{1}{-1}\cdot\ve{1}{4}{1}\\&=-4+4-1=-1\end{aligned}$$`, t(r`Das ist nicht $0$, also gibt es bei $B$ keinen rechten Winkel. $ABCD$ ist kein Quadrat.`, r`No es $0$, así que en $B$ no hay ángulo recto. $ABCD$ no es un cuadrado.`, r`This is not $0$, so there is no right angle at $B$. $ABCD$ is not a square.`)),
      ] },
    { id: 'mast', niveau: 3, punkte: 6, rechner: true,
      titel: t('Ein Mast mit zwei Seilen', 'Un mástil con dos cables', 'A mast with two cables'),
      aufgabe: [t(r`Ein Mast steht senkrecht auf dem ebenen Boden ($x_1x_2$-Ebene). Seine Spitze ist $\pd{S}{2}{3}{12}$. Zwei straffe Seile führen von $S$ zu den Haken $\pd{P}{6}{6}{0}$ und $\pd{Q}{-1}{7}{0}$ im Boden. Eine Einheit ist ein Meter. Gib Winkel in Grad mit einer Nachkommastelle an.`, r`Un mástil está en posición vertical sobre el suelo plano (plano $x_1x_2$). Su punta es $\pd{S}{2}{3}{12}$. Dos cables tensos van de $S$ a los ganchos $\pd{P}{6}{6}{0}$ y $\pd{Q}{-1}{7}{0}$ en el suelo. Una unidad es un metro. Da los ángulos en grados con un decimal.`, r`A mast stands vertically on level ground (the $x_1x_2$-plane). Its top is $\pd{S}{2}{3}{12}$. Two taut cables run from $S$ to the hooks $\pd{P}{6}{6}{0}$ and $\pd{Q}{-1}{7}{0}$ in the ground. One unit is one metre. Give angles in degrees to one decimal place.`),
        { raum: { achsen: [8, 8, 14], schritt: 2, strecken: [{ von: [2, 3, 0], nach: M, stil: 'grau' }, { von: M, nach: P1 }, { von: M, nach: P2, stil: 'sek' }], punkte: [{ p: M, n: 'S', lage: 'ro' }, { p: P1, n: 'P', lage: 'ru' }, { p: P2, n: 'Q', lage: 'ro' }] },
          alt: t('Schrägbild: ein senkrechter Mast mit der Spitze S und zwei Seilen von S zu den Bodenpunkten P und Q.', 'Dibujo en perspectiva: un mástil vertical con la punta S y dos cables de S a los puntos P y Q del suelo.', 'Oblique drawing: a vertical mast with top S and two cables from S to the ground points P and Q.') }],
      felder: [
        zahl(t('Wie viel Meter Seil braucht man insgesamt?', '¿Cuántos metros de cable se necesitan en total?', 'How many metres of cable are needed altogether?'), 26, () => lang(minus(P1, M)) + lang(minus(P2, M)), { fallen: [
          [13, t('So lang ist eines der Seile. Es sind zwei.', 'Eso mide uno de los cables. Son dos.', 'That is the length of one cable. There are two.'), () => lang(minus(P1, M))]] }),
        zahl(t(r`Welchen Winkel bildet das Seil $SP$ mit dem Mast?`, r`¿Qué ángulo forma el cable $SP$ con el mástil?`, r`What angle does the cable $SP$ make with the mast?`), 22.6, (m) => m.winkel(minus(P1, M), [0, 0, -1]), { tol: 0.06, fallen: [
          [67.4, t('Das ist der Winkel zwischen Seil und Boden.', 'Ese es el ángulo entre el cable y el suelo.', 'That is the angle between the cable and the ground.'), (m) => m.winkel(minus(P1, M), [4, 3, 0])],
          [157.4, t('Der Vektor für den Mast zeigt nach oben. Von der Spitze aus geht es aber nach unten.', 'El vector del mástil apunta hacia arriba. Pero desde la punta se va hacia abajo.', 'Your vector for the mast points upwards. But from the top you go down.'), (m) => m.winkel(minus(P1, M), [0, 0, 1])]] }),
        zahl(t('Welchen Winkel bilden die beiden Seile miteinander?', '¿Qué ángulo forman los dos cables entre sí?', 'What angle do the two cables make with each other?'), 31.6, (m) => m.winkel(minus(P1, M), minus(P2, M)), { tol: 0.06, fallen: [
          [45.2, t('Du hast den Winkel zum Mast verdoppelt. Das ginge nur, wenn beide Seile und der Mast in einer Ebene lägen.', 'Duplicaste el ángulo con el mástil. Eso solo valdría si los dos cables y el mástil estuvieran en un mismo plano.', 'You doubled the angle with the mast. That would only work if both cables and the mast were in one plane.'), (m) => 2 * m.winkel(minus(P1, M), [0, 0, -1])]] }),
      ],
      tipp: t(r`Lass alle Vektoren in $S$ beginnen, auch den für den Mast.`, r`Haz que todos los vectores empiecen en $S$, también el del mástil.`, r`Let all vectors start at $S$, including the one for the mast.`),
      schritte: [
        s(t('Seillängen', 'Longitud de los cables', 'Cable lengths'), r`$$\begin{aligned}|\overrightarrow{SP}|&=\sqrt{4^2+3^2+(-12)^2}\\&=\sqrt{169}=13\end{aligned}$$`, r`$$\begin{aligned}|\overrightarrow{SQ}|&=\sqrt{(-3)^2+4^2+(-12)^2}\\&=\sqrt{169}=13\end{aligned}$$`, t(r`Zusammen sind das $26$ Meter.`, r`En total son $26$ metros.`, r`Together that is $26$ metres.`)),
        s(t('Seil und Mast', 'Cable y mástil', 'Cable and mast'), t(r`Der Mast zeigt von $S$ aus senkrecht nach unten.`, r`Desde $S$, el mástil va en vertical hacia abajo.`, r`From $S$ the mast points straight down.`), r`$$\ve{4}{3}{-12}\cdot\ve{0}{0}{-1}=12$$`, r`$$\cos^{-1}\left(\frac{12}{13\mal1}\right)\approx22.6°$$`),
        s(t('Beide Seile', 'Los dos cables', 'Both cables'), r`$$\begin{aligned}&\ve{4}{3}{-12}\cdot\ve{-3}{4}{-12}\\&=-12+12+144\\&=144\end{aligned}$$`, r`$$\cos^{-1}\left(\frac{144}{13\mal13}\right)\approx31.6°$$`),
      ] },
  ],
};
