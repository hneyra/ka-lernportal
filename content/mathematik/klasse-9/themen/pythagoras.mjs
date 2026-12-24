import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const ARTEN = [t('rechtwinklig', 'rectángulo', 'right-angled'), t('stumpfwinklig', 'obtusángulo', 'obtuse-angled'), t('spitzwinklig', 'acutángulo', 'acute-angled')];
/** Art des Dreiecks aus dem größten Winkel: Das Dreieck wird gezeichnet, dann der Winkel gemessen. */
const art = (a, b, c) => { const x = (c * c + b * b - a * a) / (2 * c), y = Math.sqrt(b * b - x * x), w = (Math.atan2(y, x) + Math.atan2(y, c - x)) * (180 / Math.PI), g = 180 - w; return Math.abs(g - 90) < 1e-6 ? 0 : g > 90 ? 1 : 2; };
const lang = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

export default {
  id: 'pythagoras', reihe: 50, bereich: 'dreiecke', farbe: 'blau', vorher: ['quadratwurzeln', 'klasse-7/dreieck-und-parallelogramm'],
  slug: t('satz-des-pythagoras', 'teorema-de-pitagoras', 'pythagoras-theorem'),
  titel: t('Der Satz des Pythagoras', 'El teorema de Pitágoras', "Pythagoras' theorem"),
  kurz: t(
    'Längen im rechtwinkligen Dreieck berechnen und umgekehrt prüfen, ob ein Winkel wirklich ein rechter ist.',
    'Calcular longitudes en un triángulo rectángulo y, al revés, comprobar si un ángulo es realmente recto.',
    'Find lengths in a right-angled triangle and, the other way round, check whether an angle really is a right angle.',
  ),
  suche: t(
    'Pythagoras Hypotenuse Kathete rechtwinkliges Dreieck Umkehrung Abstand zweier Punkte Diagonale Raute spitz stumpf',
    'Pitágoras hipotenusa cateto triángulo rectángulo recíproco distancia entre dos puntos diagonal rombo acutángulo obtusángulo',
    'Pythagoras hypotenuse leg right-angled triangle converse distance between two points diagonal rhombus acute obtuse',
  ),
  merke: [
    { titel: t('Der Satz', 'El teorema', 'The theorem'), text: [
      t(r`Die Seite gegenüber dem rechten Winkel heißt **Hypotenuse**. Sie ist die längste. Die beiden anderen heißen **Katheten**. Die Quadrate über den Katheten sind zusammen so groß wie das Quadrat über der Hypotenuse:`, r`El lado opuesto al ángulo recto se llama **hipotenusa**. Es el más largo. Los otros dos se llaman **catetos**. Los cuadrados sobre los catetos tienen juntos la misma área que el cuadrado sobre la hipotenusa:`, r`The side opposite the right angle is called the **hypotenuse**. It is the longest side. The other two are the **shorter sides** (legs). Together, the squares on the shorter sides are as large as the square on the hypotenuse:`),
      { figur: { x: [-3.4, 8.4], y: [-5.2, 5.8], flaechen: [{ ecken: [[0, 0], [5, 0], [5, -5], [0, -5]] }, { ecken: [[5, 0], [1.8, 2.4], [4.2, 5.6], [7.4, 3.2]], stil: 'sek' }, { ecken: [[0, 0], [1.8, 2.4], [-0.6, 4.2], [-2.4, 1.8]], stil: 'sek' }], strecken: [{ von: [0, 0], nach: [5, 0], n: 'c', seite: -1 }, { von: [5, 0], nach: [1.8, 2.4], n: 'a', seite: -1 }, { von: [1.8, 2.4], nach: [0, 0], n: 'b', seite: -1 }], winkel: [{ m: [1.8, 2.4], von: 233.13, bis: 323.13, recht: true }], texte: [{ p: [2.5, -2.5], n: 'c²', lage: 'm' }, { p: [4.6, 2.8], n: 'a²', lage: 'm' }, { p: [-0.3, 2.1], n: 'b²', lage: 'm' }] },
        alt: t('Rechtwinkliges Dreieck mit den Katheten a und b und der Hypotenuse c. Über jeder Seite steht ein Quadrat.', 'Triángulo rectángulo con catetos a y b e hipotenusa c. Sobre cada lado hay un cuadrado.', 'Right-angled triangle with shorter sides a and b and hypotenuse c. There is a square on each side.') },
      r`$$a^2+b^2=c^2$$`,
      t(r`Das gilt, wenn der rechte Winkel gegenüber von $c$ liegt. Heißen die Seiten anders, dann merke dir: Kathete² + Kathete² = Hypotenuse².`, r`Vale cuando el ángulo recto está frente a $c$. Si los lados tienen otros nombres, recuerda: cateto² + cateto² = hipotenusa².`, r`This is true when the right angle is opposite $c$. If the sides have other names, remember: leg² + leg² = hypotenuse².`),
    ] },
    { titel: t('Nach der gesuchten Seite auflösen', 'Despejar el lado buscado', 'Solving for the side you need'), text: [
      t(r`Hypotenuse gesucht: addieren. Kathete gesucht: **subtrahieren**. Zum Schluss immer die Wurzel ziehen.`, r`Si buscas la hipotenusa: suma. Si buscas un cateto: **resta**. Al final, saca siempre la raíz.`, r`Looking for the hypotenuse: add. Looking for a shorter side: **subtract**. Always take the root at the end.`),
      r`$$c=\sqrt{a^2+b^2}\qquad a=\sqrt{c^2-b^2}$$`,
    ] },
    { titel: t('Die Umkehrung', 'El recíproco', 'The converse'), text: [
      t(r`Vergleiche das Quadrat der **längsten** Seite $c$ mit der Summe der beiden anderen Quadrate:`, r`Compara el cuadrado del lado **más largo** $c$ con la suma de los otros dos cuadrados:`, r`Compare the square of the **longest** side $c$ with the sum of the other two squares:`),
      { tabelle: [
        [t('Dreieck', 'Triángulo', 'Triangle'), t('Vergleich', 'Comparación', 'Comparison')],
        [t('rechtwinklig', 'rectángulo', 'right-angled'), r`$a^2+b^2=c^2$`],
        [t('stumpfwinklig', 'obtusángulo', 'obtuse-angled'), r`$a^2+b^2<c^2$`],
        [t('spitzwinklig', 'acutángulo', 'acute-angled'), r`$a^2+b^2>c^2$`],
      ] },
    ] },
    { titel: t('Abstand zweier Punkte', 'Distancia entre dos puntos', 'Distance between two points'), text: [
      t(r`Im Koordinatensystem sind die Unterschiede in $x$ und in $y$ die Katheten. Die direkte Verbindung ist die Hypotenuse:`, r`En el plano cartesiano, las diferencias en $x$ y en $y$ son los catetos. La línea directa es la hipotenusa:`, r`In a coordinate system, the differences in $x$ and in $y$ are the shorter sides. The direct line is the hypotenuse:`),
      r`$$d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$$`,
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Eine rechteckige Wiese ist $55$ m lang und $48$ m breit. Mia läuft quer von Ecke zu Ecke, Ben geht außen am Rand entlang. Wie viel Weg spart Mia?`, r`Un prado rectangular mide $55$ m de largo y $48$ m de ancho. Mia lo cruza en diagonal de esquina a esquina y Ben camina por el borde. ¿Cuánto camino se ahorra Mia?`, r`A rectangular meadow is $55$ m long and $48$ m wide. Mia walks straight across from corner to corner, Ben walks along the edge. How much shorter is Mia's route?`)],
    schritte: [
      s(t('Rechten Winkel finden', 'Encontrar el ángulo recto', 'Find the right angle'), t('Er liegt an der Ecke der Wiese. Länge und Breite sind die Katheten, die Diagonale ist die Hypotenuse.', 'Está en la esquina del prado. El largo y el ancho son los catetos; la diagonal es la hipotenusa.', 'It is at the corner of the meadow. Length and width are the shorter sides, the diagonal is the hypotenuse.')),
      s(t('Diagonale', 'Diagonal', 'Diagonal'), r`$$\begin{aligned}d^2&=55^2+48^2\\&=3025+2304=5329\end{aligned}$$`, r`$$d=\sqrt{5329}=73$$`),
      s(t('Vergleichen', 'Comparar', 'Compare'), t('Ben geht Länge plus Breite:', 'Ben camina el largo más el ancho:', 'Ben walks the length plus the width:'), r`$$55+48=103\qquad103-73=30$$`),
    ],
    bild: { figur: { x: [-14, 69], y: [-8, 51], strecken: [{ von: [0, 0], nach: [55, 0], mass: 55, einheit: 'm' }, { von: [55, 0], nach: [55, 48], mass: 48, einheit: 'm' }, { von: [55, 48], nach: [0, 48] }, { von: [0, 48], nach: [0, 0] }, { von: [0, 0], nach: [55, 48], n: 'd', seite: -1, stil: 'sek' }], winkel: [{ m: [55, 0], von: 90, bis: 180, recht: true }] },
      alt: t('Rechteck, 55 m lang und 48 m breit, mit der Diagonale d.', 'Rectángulo de 55 m de largo y 48 m de ancho, con la diagonal d.', 'Rectangle, 55 m long and 48 m wide, with the diagonal d.') },
    antwort: t(r`Mia läuft $73$ m und spart $30$ m.`, r`Mia camina $73$ m y se ahorra $30$ m.`, r`Mia walks $73$ m and saves $30$ m.`),
  },
  fehler: [
    { titel: t('Immer addieren', 'Sumar siempre', 'Always adding'), text: [t('Ist die Hypotenuse schon bekannt, musst du subtrahieren. Kontrolle: Eine Kathete ist immer kürzer als die Hypotenuse.', 'Si ya conoces la hipotenusa, tienes que restar. Comprueba: un cateto siempre es más corto que la hipotenusa.', 'If you already know the hypotenuse, you have to subtract. Check: a shorter side is always shorter than the hypotenuse.')] },
    { titel: t('Die Wurzel einzeln ziehen', 'Sacar la raíz por separado', 'Taking the roots separately'), text: [t(r`$\sqrt{a^2+b^2}$ ist nicht $a+b$. Sonst wäre der Weg quer über die Wiese genauso lang wie der außen herum.`, r`$\sqrt{a^2+b^2}$ no es $a+b$. Si lo fuera, cruzar el prado sería tan largo como rodearlo.`, r`$\sqrt{a^2+b^2}$ is not $a+b$. Otherwise walking across the meadow would be as long as walking round it.`)] },
    { titel: t(r`Blind $a^2+b^2=c^2$ schreiben`, r`Escribir $a^2+b^2=c^2$ sin mirar`, r`Writing $a^2+b^2=c^2$ without looking`), text: [t(r`Liegt der rechte Winkel bei $A$, dann ist $a$ die Hypotenuse und es gilt $b^2+c^2=a^2$.`, r`Si el ángulo recto está en $A$, la hipotenusa es $a$ y se cumple $b^2+c^2=a^2$.`, r`If the right angle is at $A$, then $a$ is the hypotenuse and $b^2+c^2=a^2$.`)] },
  ],
  aufgaben: [
    { id: 'fehlende-seite', niveau: 1, punkte: 4, rechner: true,
      titel: t('Wo liegt der rechte Winkel?', '¿Dónde está el ángulo recto?', 'Where is the right angle?'),
      aufgabe: [t(r`Dreieck I (im Bild) hat den rechten Winkel bei $A$. Dreieck II hat den rechten Winkel bei $B$, und es ist $b=8.5$ cm und $a=7.7$ cm. Jede Seite liegt der Ecke mit demselben Buchstaben gegenüber.`, r`El triángulo I (en la figura) tiene el ángulo recto en $A$. El triángulo II tiene el ángulo recto en $B$, con $b=8.5$ cm y $a=7.7$ cm. Cada lado está frente al vértice de la misma letra.`, r`Triangle I (in the picture) has its right angle at $A$. Triangle II has its right angle at $B$, with $b=8.5$ cm and $a=7.7$ cm. Each side is opposite the corner with the same letter.`),
        { figur: { x: [-0.7, 4.2], y: [-0.45, 1.6], strecken: [{ von: [0, 0], nach: [3.5, 0], mass: 3.5, einheit: 'cm' }, { von: [3.5, 0], nach: [0, 1.2], n: 'a', seite: -1 }, { von: [0, 1.2], nach: [0, 0], mass: 1.2, einheit: 'cm' }], winkel: [{ m: [0, 0], von: 0, bis: 90, recht: true }], punkte: [{ p: [0, 0], n: 'A', lage: 'lu' }, { p: [3.5, 0], n: 'B', lage: 'r' }, { p: [0, 1.2], n: 'C', lage: 'o' }] },
          alt: t('Dreieck I mit rechtem Winkel bei A. Die Seite von A nach B ist 3,5 cm lang, die von A nach C 1,2 cm. Gesucht ist a.', 'Triángulo I con ángulo recto en A. El lado de A a B mide 3,5 cm y el de A a C, 1,2 cm. Se busca a.', 'Triangle I with its right angle at A. The side from A to B is 3.5 cm long, the one from A to C is 1.2 cm. Side a is unknown.') }],
      felder: [
        zahl(t(r`Dreieck I: $a=$`, r`Triángulo I: $a=$`, r`Triangle I: $a=$`), 3.7, () => lang([3.5, 0], [0, 1.2]), { einheit: 'cm', fallen: [[3.29, t(r`Der rechte Winkel liegt bei $A$. Also ist $a$ die Hypotenuse: addieren.`, r`El ángulo recto está en $A$. Por eso $a$ es la hipotenusa: hay que sumar.`, r`The right angle is at $A$. So $a$ is the hypotenuse: add.`), () => Math.sqrt(3.5 ** 2 - 1.2 ** 2)], [4.7, t('Erst quadrieren, dann addieren, dann die Wurzel ziehen.', 'Primero eleva al cuadrado, luego suma y después saca la raíz.', 'Square first, then add, then take the root.'), () => 3.5 + 1.2]] }),
        zahl(t(r`Dreieck II: $c=$`, r`Triángulo II: $c=$`, r`Triangle II: $c=$`), 3.6, (m) => m.nullstellen((c) => c * c + 7.7 ** 2 - 8.5 ** 2, 0, 20)[0], { einheit: 'cm', fallen: [[11.47, t(r`$b$ liegt gegenüber dem rechten Winkel und ist schon die Hypotenuse. $c$ muss kürzer sein.`, r`$b$ está frente al ángulo recto y ya es la hipotenusa. $c$ debe ser más corto.`, r`$b$ is opposite the right angle, so it already is the hypotenuse. $c$ must be shorter.`), () => Math.hypot(8.5, 7.7)], [0.8, t('Du musst die Quadrate subtrahieren, nicht die Längen.', 'Hay que restar los cuadrados, no las longitudes.', 'You have to subtract the squares, not the lengths.'), () => 8.5 - 7.7]] }),
      ],
      tipp: t('Suche in jedem Dreieck zuerst die Hypotenuse. Sie liegt dem rechten Winkel gegenüber.', 'En cada triángulo busca primero la hipotenusa. Está frente al ángulo recto.', 'In each triangle, find the hypotenuse first. It is opposite the right angle.'),
      schritte: [
        s(t('Dreieck I', 'Triángulo I', 'Triangle I'), t(r`$a$ ist die Hypotenuse:`, r`$a$ es la hipotenusa:`, r`$a$ is the hypotenuse:`), r`$$\begin{aligned}a^2&=1.2^2+3.5^2\\&=1.44+12.25=13.69\end{aligned}$$`, r`$$a=\sqrt{13.69}=3.7$$`),
        s(t('Dreieck II', 'Triángulo II', 'Triangle II'), t(r`$b$ ist die Hypotenuse, $c$ eine Kathete:`, r`$b$ es la hipotenusa y $c$, un cateto:`, r`$b$ is the hypotenuse, $c$ is a shorter side:`), r`$$\begin{aligned}c^2&=8.5^2-7.7^2\\&=72.25-59.29=12.96\end{aligned}$$`, r`$$c=\sqrt{12.96}=3.6$$`),
      ] },
    { id: 'drei-leisten', niveau: 1, punkte: 3, rechner: true,
      titel: t('Dreiecke aus Holzleisten', 'Triángulos con listones', 'Triangles made of wooden strips'),
      aufgabe: [t('Je drei Holzleisten werden zu einem Dreieck gelegt. Die Längen sind in Zentimetern angegeben. Was für ein Dreieck entsteht?', 'Con tres listones de madera se forma un triángulo. Las longitudes están en centímetros. ¿Qué tipo de triángulo resulta?', 'Three wooden strips are laid out to make a triangle. The lengths are in centimetres. What kind of triangle do you get?')],
      felder: [
        wahl(r`$9,\ 40,\ 41$`, ARTEN, 0, () => art(9, 40, 41), { warum: [null, t(r`Rechne nach: $81+1600=1681$ und $41^2=1681$.`, r`Comprueba: $81+1600=1681$ y $41^2=1681$.`, r`Check: $81+1600=1681$ and $41^2=1681$.`), t(r`Rechne nach: $81+1600=1681$ und $41^2=1681$.`, r`Comprueba: $81+1600=1681$ y $41^2=1681$.`, r`Check: $81+1600=1681$ and $41^2=1681$.`)] }),
        wahl(r`$7,\ 9,\ 12$`, ARTEN, 1, () => art(7, 9, 12), { warum: [t(r`$49+81=130$, aber $12^2=144$.`, r`$49+81=130$, pero $12^2=144$.`, r`$49+81=130$, but $12^2=144$.`), null, t(r`$144$ ist größer als $130$. Die lange Seite drückt den Winkel weiter auf.`, r`$144$ es mayor que $130$. El lado largo abre más el ángulo.`, r`$144$ is greater than $130$. The long side pushes the angle open further.`)] }),
        wahl(r`$10,\ 12,\ 15$`, ARTEN, 2, () => art(10, 12, 15), { warum: [t(r`$100+144=244$, aber $15^2=225$.`, r`$100+144=244$, pero $15^2=225$.`, r`$100+144=244$, but $15^2=225$.`), t(r`$225$ ist kleiner als $244$. Der größte Winkel ist also kleiner als $90°$.`, r`$225$ es menor que $244$. El ángulo mayor mide menos de $90°$.`, r`$225$ is less than $244$. So the largest angle is less than $90°$.`), null] }),
      ],
      tipp: t('Quadriere alle drei Längen. Vergleiche das größte Quadrat mit der Summe der beiden anderen.', 'Eleva al cuadrado las tres longitudes. Compara el cuadrado mayor con la suma de los otros dos.', 'Square all three lengths. Compare the largest square with the sum of the other two.'),
      schritte: [
        s(r`$9,\ 40,\ 41$`, r`$$\begin{aligned}9^2+40^2&=81+1600\\&=1681=41^2\end{aligned}$$`, t('Gleich: rechtwinklig.', 'Iguales: triángulo rectángulo.', 'Equal: right-angled.')),
        s(r`$7,\ 9,\ 12$`, r`$$7^2+9^2=130<12^2=144$$`, t('Die Summe ist kleiner: stumpfwinklig.', 'La suma es menor: obtusángulo.', 'The sum is smaller: obtuse-angled.')),
        s(r`$10,\ 12,\ 15$`, r`$$10^2+12^2=244>15^2=225$$`, t('Die Summe ist größer: spitzwinklig.', 'La suma es mayor: acutángulo.', 'The sum is greater: acute-angled.')),
      ] },
    { id: 'fensterraute', niveau: 2, punkte: 4, rechner: true,
      titel: t('Ein Fenster in Rautenform', 'Una ventana en forma de rombo', 'A diamond-shaped window'),
      aufgabe: [t(r`Ein Fenster hat die Form einer Raute. Die Diagonalen sind $160$ cm und $78$ cm lang. Bei einer Raute stehen die Diagonalen senkrecht aufeinander und halbieren sich.`, r`Una ventana tiene forma de rombo. Sus diagonales miden $160$ cm y $78$ cm. En un rombo, las diagonales son perpendiculares y se cortan por la mitad.`, r`A window has the shape of a rhombus. Its diagonals are $160$ cm and $78$ cm long. In a rhombus, the diagonals are perpendicular and cut each other in half.`),
        { figur: { x: [-90, 90], y: [-50, 50], strecken: [{ von: [-80, 0], nach: [0, 39] }, { von: [0, 39], nach: [80, 0], n: 's', seite: -1 }, { von: [80, 0], nach: [0, -39] }, { von: [0, -39], nach: [-80, 0] }, { von: [-80, 0], nach: [80, 0], stil: 'hilf' }, { von: [0, -39], nach: [0, 39], stil: 'hilf' }], winkel: [{ m: [0, 0], von: 0, bis: 90, recht: true }] },
          alt: t('Raute mit zwei gestrichelten Diagonalen, die sich in der Mitte senkrecht schneiden. Eine Seite heißt s.', 'Rombo con dos diagonales discontinuas que se cortan en el centro en ángulo recto. Un lado se llama s.', 'Rhombus with two dashed diagonals that cross at right angles in the middle. One side is labelled s.') }],
      felder: [
        zahl(t(r`Seitenlänge $s$`, r`Longitud del lado $s$`, r`Side length $s$`), 89, () => lang([80, 0], [0, 39]), { einheit: 'cm', fallen: [[178, t('Nimm nur die halben Diagonalen als Katheten.', 'Usa solo la mitad de cada diagonal como cateto.', 'Use only half of each diagonal as a shorter side.'), () => lang([160, 0], [0, 78])]] }),
        zahl(t('Länge des Rahmens rundherum', 'Longitud del marco alrededor', 'Length of the frame all the way round'), 356, () => 4 * lang([80, 0], [0, 39]), { einheit: 'cm' }),
        zahl(t('Flächeninhalt der Scheibe', 'Área del vidrio', 'Area of the glass'), 6240, () => 4 * ((80 * 39) / 2), { einheit: 'cm²', fallen: [[12480, t('Das wäre ein Rechteck um die Raute herum. Die Raute ist nur halb so groß.', 'Ese sería un rectángulo alrededor del rombo. El rombo mide solo la mitad.', 'That would be a rectangle around the rhombus. The rhombus is only half as large.'), () => 160 * 78]] }),
      ],
      tipp: t('Die Diagonalen teilen die Raute in vier gleiche rechtwinklige Dreiecke.', 'Las diagonales dividen el rombo en cuatro triángulos rectángulos iguales.', 'The diagonals split the rhombus into four equal right-angled triangles.'),
      schritte: [
        s(t('Halbe Diagonalen', 'Mitad de las diagonales', 'Half the diagonals'), r`$$160\geteilt2=80\qquad78\geteilt2=39$$`),
        s(t('Pythagoras', 'Pitágoras', 'Pythagoras'), r`$$s=\sqrt{80^2+39^2}=\sqrt{7921}=89$$`),
        s(t('Rahmen', 'Marco', 'Frame'), r`$$4\mal89=356$$`),
        s(t('Fläche', 'Área', 'Area'), t('Vier Dreiecke:', 'Cuatro triángulos:', 'Four triangles:'), r`$$4\mal\frac{80\mal39}{2}=6240$$`),
      ] },
    { id: 'auf-dem-kreis', niveau: 2, punkte: 4, rechner: true,
      titel: t('Innen, außen oder auf dem Kreis?', '¿Dentro, fuera o sobre la circunferencia?', 'Inside, outside or on the circle?'),
      aufgabe: [t(r`Ein Kreis hat den Mittelpunkt $\pt{M}{2}{-1}$ und den Radius $7.4$. Alle Längen sind in Längeneinheiten angegeben.`, r`Una circunferencia tiene centro $\pt{M}{2}{-1}$ y radio $7.4$. Todas las longitudes están en unidades de longitud.`, r`A circle has centre $\pt{M}{2}{-1}$ and radius $7.4$. All lengths are in units of length.`)],
      felder: [
        zahl(t(r`Abstand von $M$ zu $\pt{P}{9}{1.4}$`, r`Distancia de $M$ a $\pt{P}{9}{1.4}$`, r`Distance from $M$ to $\pt{P}{9}{1.4}$`), 7.4, () => lang([2, -1], [9, 1.4]), { fallen: [[7.01, t(r`Von $-1$ bis $1.4$ sind es $2.4$, nicht $0.4$.`, r`De $-1$ a $1.4$ hay $2.4$, no $0.4$.`, r`From $-1$ to $1.4$ it is $2.4$, not $0.4$.`), () => Math.hypot(7, 0.4)], [9.4, t('Das ist der Weg entlang der Achsen, nicht der direkte.', 'Ese es el camino siguiendo los ejes, no el directo.', 'That is the way along the axes, not the direct one.'), () => 7 + 2.4]] }),
        zahl(t(r`Abstand von $M$ zu $\pt{Q}{-2}{5}$ (zwei Nachkommastellen)`, r`Distancia de $M$ a $\pt{Q}{-2}{5}$ (dos decimales)`, r`Distance from $M$ to $\pt{Q}{-2}{5}$ (two decimal places)`), 7.21, () => lang([2, -1], [-2, 5]), { tol: 0.006, fallen: [[4, t(r`Achte auf die Vorzeichen: Von $2$ bis $-2$ sind es $4$, von $-1$ bis $5$ sind es $6$.`, r`Cuidado con los signos: de $2$ a $-2$ hay $4$; de $-1$ a $5$ hay $6$.`, r`Mind the signs: from $2$ to $-2$ it is $4$, from $-1$ to $5$ it is $6$.`), () => Math.hypot(2 - 2, 5 - 1)]] }),
        wahl(t(r`Wo liegt $\pt{R}{-3}{-6.5}$?`, r`¿Dónde está $\pt{R}{-3}{-6.5}$?`, r`Where is $\pt{R}{-3}{-6.5}$?`), [t('innerhalb des Kreises', 'dentro del círculo', 'inside the circle'), t('auf dem Kreis', 'sobre la circunferencia', 'on the circle'), t('außerhalb des Kreises', 'fuera del círculo', 'outside the circle')], 2, () => { const d = lang([2, -1], [-3, -6.5]); return Math.abs(d - 7.4) < 1e-9 ? 1 : d < 7.4 ? 0 : 2; },
          { warum: [t(r`Der Abstand ist $\sqrt{55.25}$. Vergleiche mit $7.4^2=54.76$.`, r`La distancia es $\sqrt{55.25}$. Compara con $7.4^2=54.76$.`, r`The distance is $\sqrt{55.25}$. Compare with $7.4^2=54.76$.`), t(r`Der Abstand ist $\sqrt{55.25}$. Vergleiche mit $7.4^2=54.76$.`, r`La distancia es $\sqrt{55.25}$. Compara con $7.4^2=54.76$.`, r`The distance is $\sqrt{55.25}$. Compare with $7.4^2=54.76$.`), null] }),
      ],
      tipp: t('Zeichne eine Skizze. Ein Punkt liegt auf dem Kreis, wenn sein Abstand zum Mittelpunkt gleich dem Radius ist.', 'Haz un dibujo. Un punto está sobre la circunferencia si su distancia al centro es igual al radio.', 'Draw a sketch. A point is on the circle if its distance from the centre equals the radius.'),
      schritte: [
        s(r`$P$`, r`$$\begin{aligned}&\sqrt{(9-2)^2+(1.4+1)^2}\\&=\sqrt{54.76}=7.4\end{aligned}$$`, t(r`$P$ liegt genau auf dem Kreis.`, r`$P$ está justo sobre la circunferencia.`, r`$P$ is exactly on the circle.`)),
        s(r`$Q$`, r`$$\begin{aligned}&\sqrt{(-2-2)^2+(5+1)^2}\\&=\sqrt{52}\approx7.21\end{aligned}$$`, t(r`$Q$ liegt knapp innerhalb.`, r`$Q$ está dentro, por poco.`, r`$Q$ is just inside.`)),
        s(r`$R$`, r`$$\begin{aligned}&\sqrt{(-3-2)^2+(-6.5+1)^2}\\&=\sqrt{55.25}\approx7.43\end{aligned}$$`, t(r`Das ist mehr als $7.4$: $R$ liegt knapp außerhalb.`, r`Es más que $7.4$: $R$ está fuera, por poco.`, r`That is more than $7.4$: $R$ is just outside.`)),
      ] },
    { id: 'zwei-laeufe', niveau: 3, punkte: 5, rechner: true,
      titel: t('Im rechten Winkel auseinander', 'En ángulo recto', 'Heading apart at right angles'),
      aufgabe: [t(r`Aylin und Tom starten an derselben Wegkreuzung. Aylin joggt mit $2.8$ m pro Sekunde nach Norden. Tom läuft gleichzeitig mit $4.5$ m pro Sekunde nach Osten.`, r`Aylin y Tom salen del mismo cruce de caminos. Aylin trota hacia el norte a $2.8$ m por segundo. Al mismo tiempo, Tom corre hacia el este a $4.5$ m por segundo.`, r`Aylin and Tom start at the same crossroads. Aylin jogs north at $2.8$ m per second. At the same time, Tom runs east at $4.5$ m per second.`)],
      felder: [
        zahl(t(r`Wie weit sind sie nach $20$ Sekunden voneinander entfernt (Luftlinie)?`, r`¿A qué distancia están uno del otro después de $20$ segundos (en línea recta)?`, r`How far apart are they after $20$ seconds (in a straight line)?`), 106, () => lang([0, 2.8 * 20], [4.5 * 20, 0]), { einheit: 'm', fallen: [[146, t('Das wäre der Weg über die Kreuzung. Gefragt ist die Luftlinie.', 'Ese es el camino que pasa por el cruce. Se pide la línea recta.', 'That is the way via the crossroads. You need the straight line.'), () => 56 + 90]] }),
        zahl(t(r`Um wie viele Meter wächst die Entfernung in jeder Sekunde?`, r`¿Cuántos metros aumenta la distancia en cada segundo?`, r`By how many metres does the distance grow every second?`), 5.3, () => lang([0, 2.8], [4.5, 0]), { einheit: 'm', fallen: [[7.3, t('Die Geschwindigkeiten stehen senkrecht aufeinander. Du kannst sie nicht einfach addieren.', 'Las velocidades son perpendiculares. No se pueden sumar sin más.', 'The speeds are at right angles to each other. You cannot simply add them.'), () => 2.8 + 4.5]] }),
        zahl(t(r`Nach wie vielen Sekunden sind sie $265$ m voneinander entfernt?`, r`¿Después de cuántos segundos están a $265$ m de distancia?`, r`After how many seconds are they $265$ m apart?`), 50, (m) => m.nullstellen((x) => (2.8 * x) ** 2 + (4.5 * x) ** 2 - 265 ** 2, 1, 200)[0]),
      ],
      tipp: t(r`Berechne zuerst, wie weit jede Person in $20$ Sekunden kommt. Das sind die Katheten.`, r`Calcula primero cuánto avanza cada persona en $20$ segundos. Esos son los catetos.`, r`First work out how far each person gets in $20$ seconds. Those are the shorter sides.`),
      schritte: [
        s(t('Wege', 'Recorridos', 'Distances'), r`$$2.8\mal20=56\qquad4.5\mal20=90$$`),
        s(t('Luftlinie', 'Línea recta', 'Straight line'), r`$$\sqrt{56^2+90^2}=\sqrt{11236}=106$$`),
        s(t('Pro Sekunde', 'Por segundo', 'Per second'), r`$$\sqrt{2.8^2+4.5^2}=\sqrt{28.09}=5.3$$`),
        s(t('Zeit', 'Tiempo', 'Time'), t(r`Die Entfernung wächst gleichmäßig um $5.3$ m pro Sekunde:`, r`La distancia crece de manera uniforme, $5.3$ m por segundo:`, r`The distance grows steadily by $5.3$ m per second:`), r`$$\frac{265}{5.3}=50$$`, t(r`Nach $50$ Sekunden.`, r`Después de $50$ segundos.`, r`After $50$ seconds.`)),
      ] },
    { id: 'schilfrohr', niveau: 3, punkte: 5, rechner: true,
      titel: t('Das Schilfrohr im Teich', 'La caña en el estanque', 'The reed in the pond'),
      aufgabe: [t(r`Ein altes Rätsel: Ein Schilfrohr wächst senkrecht vom Grund eines Teichs und ragt $0.5$ m aus dem Wasser. Zieht man seine Spitze zur Seite, erreicht sie genau $2$ m neben der Stelle die Wasseroberfläche, an der das Rohr vorher aus dem Wasser kam. Wie tief ist der Teich?`, r`Un acertijo antiguo: una caña crece vertical desde el fondo de un estanque y sobresale $0.5$ m del agua. Si se tira de la punta hacia un lado, la punta llega a la superficie justo a $2$ m del lugar por donde la caña salía del agua. ¿Qué profundidad tiene el estanque?`, r`An old puzzle: a reed grows straight up from the bottom of a pond and sticks out $0.5$ m above the water. If you pull its tip to one side, it reaches the surface of the water exactly $2$ m from the spot where the reed used to come out of the water. How deep is the pond?`),
        { figur: { x: [-3.2, 4.2], y: [-0.4, 4.7], strecken: [{ von: [-2.6, 3.75], nach: [3.4, 3.75], stil: 'achse' }, { von: [-2.6, 0], nach: [3.4, 0], stil: 'achse' }, { von: [0, 0], nach: [0, 3.75], n: 'x', seite: -1 }, { von: [0, 3.75], nach: [0, 4.25], mass: 0.5, einheit: 'm', seite: -1 }, { von: [0, 0], nach: [2, 3.75], stil: 'sek' }, { von: [0, 3.75], nach: [2, 3.75], mass: 2, einheit: 'm', seite: -1 }], winkel: [{ m: [0, 3.75], von: 270, bis: 360, recht: true }] },
          alt: t('Das Schilfrohr steht senkrecht im Wasser und ragt 0,5 m heraus. Schräg gezogen reicht es 2 m weiter rechts bis zur Wasseroberfläche. x ist die Wassertiefe.', 'La caña está vertical en el agua y sobresale 0,5 m. Inclinada, llega a la superficie 2 m más a la derecha. x es la profundidad del agua.', 'The reed stands upright in the water and sticks out 0.5 m. Pulled to the side, it reaches the surface 2 m further to the right. x is the depth of the water.') }],
      felder: [
        zahl(t(r`Wassertiefe $x$`, r`Profundidad $x$`, r`Depth $x$`), 3.75, (m) => m.nullstellen((x) => Math.hypot(x, 2) - x - 0.5, 0, 30)[0], { einheit: 'm', fallen: [[4, t(r`Beim Auflösen von $(x+0.5)^2$ entsteht auch $0.25$.`, r`Al desarrollar $(x+0.5)^2$ aparece también $0.25$.`, r`Expanding $(x+0.5)^2$ also gives $0.25$.`), () => 2 ** 2]] }),
        zahl(t('Länge des Schilfrohrs', 'Longitud de la caña', 'Length of the reed'), 4.25, (m) => m.nullstellen((x) => Math.hypot(x, 2) - x - 0.5, 0, 30)[0] + 0.5, { einheit: 'm' }),
      ],
      tipp: t(r`Das Rohr ist $x+0.5$ lang. Schräg gezogen ist es die Hypotenuse.`, r`La caña mide $x+0.5$. Cuando está inclinada, es la hipotenusa.`, r`The reed has length $x+0.5$. When it is pulled to the side, it is the hypotenuse.`),
      schritte: [
        s(t('Gleichung', 'Ecuación', 'Equation'), r`$$x^2+2^2=(x+0.5)^2$$`),
        s(t('Klammer auflösen', 'Desarrollar', 'Expand'), r`$$x^2+4=x^2+x+0.25$$`),
        s(t(r`$x^2$ fällt weg`, r`$x^2$ se cancela`, r`$x^2$ cancels`), r`$$4=x+0.25\RA x=3.75$$`, t(r`Der Teich ist $3.75$ m tief, das Rohr ist $4.25$ m lang. Probe: $\sqrt{3.75^2+2^2}=4.25$.`, r`El estanque tiene $3.75$ m de profundidad y la caña mide $4.25$ m. Comprobación: $\sqrt{3.75^2+2^2}=4.25$.`, r`The pond is $3.75$ m deep and the reed is $4.25$ m long. Check: $\sqrt{3.75^2+2^2}=4.25$.`)),
      ] },
  ],
};
