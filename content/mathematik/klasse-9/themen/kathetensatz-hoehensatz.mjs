import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

/** Rechtwinkliges Dreieck aus den Hypotenusenabschnitten, über den Thaleskreis gezeichnet. Liefert alle Längen, ohne Katheten- und Höhensatz. */
const dreieck = (p, q) => { const c = p + q, m = c / 2, h = Math.sqrt(m * m - (q - m) ** 2); return { c, h, a: Math.hypot(p, h), b: Math.hypot(q, h) }; };
/** Der einzige wahre Eintrag */
const einzig = (l) => { if (l.filter(Boolean).length !== 1) throw new Error('nicht eindeutig'); return l.indexOf(true); };
const gl = (x, y) => Math.abs(x - y) < 1e-9;
const u = 3.6, v = 6.4, D = dreieck(v, u); // im Bild: r liegt an u, s an v

export default {
  id: 'kathetensatz-hoehensatz', reihe: 60, bereich: 'dreiecke', farbe: 'violett', vorher: ['pythagoras'],
  slug: t('kathetensatz-und-hoehensatz', 'teoremas-del-cateto-y-de-la-altura', 'altitude-and-leg-rules'),
  titel: t('Kathetensatz und Höhensatz', 'Teoremas del cateto y de la altura', 'The leg rule and the altitude rule'),
  kurz: t(
    'Die Höhe teilt die Hypotenuse in zwei Stücke. Mit ihnen findest du alle anderen Längen.',
    'La altura divide la hipotenusa en dos partes. Con ellas encuentras todas las demás longitudes.',
    'The altitude splits the hypotenuse into two pieces. They give you all the other lengths.',
  ),
  suche: t(
    'Kathetensatz Höhensatz Satzgruppe des Pythagoras Hypotenusenabschnitt Höhe Quadratur Rechteck in Quadrat verwandeln Thaleskreis Euklid',
    'teorema del cateto teorema de la altura Euclides proyección de los catetos altura sobre la hipotenusa media geométrica convertir rectángulo en cuadrado',
    'geometric mean theorem altitude rule leg rule Euclid projection hypotenuse right triangle altitude turn a rectangle into a square',
  ),
  merke: [
    { titel: t('Die Höhe auf die Hypotenuse', 'La altura sobre la hipotenusa', 'The altitude to the hypotenuse'), text: [
      t(r`In einem **rechtwinkligen** Dreieck teilt die Höhe $h$ die Hypotenuse $c$ in zwei Abschnitte. $p$ liegt an der Kathete $a$, $q$ liegt an der Kathete $b$. Es ist $c=p+q$.`, r`En un triángulo **rectángulo**, la altura $h$ divide la hipotenusa $c$ en dos segmentos. $p$ está junto al cateto $a$ y $q$, junto al cateto $b$. Se cumple $c=p+q$.`, r`In a **right-angled** triangle, the altitude $h$ splits the hypotenuse $c$ into two pieces. $p$ is next to side $a$, $q$ is next to side $b$. We have $c=p+q$.`),
      { figur: { x: [-1, 14], y: [-1.6, 7], strecken: [{ von: [0, 0], nach: [4, 0], n: 'q', stil: 'sek' }, { von: [4, 0], nach: [13, 0], n: 'p' }, { von: [13, 0], nach: [4, 6], n: 'a' }, { von: [4, 6], nach: [0, 0], n: 'b' }, { von: [4, 0], nach: [4, 6], n: 'h', stil: 'hilf' }], winkel: [{ m: [4, 6], von: 236.31, bis: 326.31, recht: true }, { m: [4, 0], von: 0, bis: 90, recht: true }] },
        alt: t('Rechtwinkliges Dreieck mit der Hypotenuse unten. Die Höhe h teilt sie in q links, an der Kathete b, und p rechts, an der Kathete a.', 'Triángulo rectángulo con la hipotenusa abajo. La altura h la divide en q, a la izquierda junto al cateto b, y p, a la derecha junto al cateto a.', 'Right-angled triangle with the hypotenuse at the bottom. The altitude h splits it into q on the left, next to side b, and p on the right, next to side a.') },
    ] },
    { titel: t('Kathetensatz', 'Teorema del cateto', 'Leg rule'), text: [
      t('Kathete² = Hypotenuse mal Abschnitt, der an dieser Kathete liegt:', 'Cateto² = hipotenusa por el segmento que está junto a ese cateto:', 'Leg² = hypotenuse times the piece next to that leg:'),
      r`$$a^2=c\mul p\qquad b^2=c\mul q$$`,
    ] },
    { titel: t('Höhensatz', 'Teorema de la altura', 'Altitude rule'), text: [
      t('Höhe² = Abschnitt mal Abschnitt:', 'Altura² = segmento por segmento:', 'Altitude² = piece times piece:'),
      r`$$h^2=p\mul q$$`,
      t('Warum? Die Höhe zerlegt das Dreieck in zwei kleinere, die dieselben Winkel haben. Alle drei Dreiecke sind einander ähnlich, also stimmen ihre Seitenverhältnisse überein.', '¿Por qué? La altura divide el triángulo en dos más pequeños con los mismos ángulos. Los tres triángulos son semejantes, así que las razones entre sus lados coinciden.', 'Why? The altitude splits the triangle into two smaller ones with the same angles. All three triangles are similar, so the ratios of their sides agree.'),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`In einem rechtwinkligen Dreieck sind die Hypotenusenabschnitte $p=7.2$ cm und $q=12.8$ cm lang. Berechne $c$, $a$, $b$ und $h$.`, r`En un triángulo rectángulo, los segmentos de la hipotenusa miden $p=7.2$ cm y $q=12.8$ cm. Calcula $c$, $a$, $b$ y $h$.`, r`In a right-angled triangle, the pieces of the hypotenuse are $p=7.2$ cm and $q=12.8$ cm. Find $c$, $a$, $b$ and $h$.`)],
    schritte: [
      s(t('Hypotenuse', 'Hipotenusa', 'Hypotenuse'), r`$$c=7.2+12.8=20$$`),
      s(t('Kathetensatz', 'Teorema del cateto', 'Leg rule'), r`$$a^2=20\mal7.2=144\RA a=12$$`, r`$$b^2=20\mal12.8=256\RA b=16$$`),
      s(t('Höhensatz', 'Teorema de la altura', 'Altitude rule'), r`$$h^2=7.2\mal12.8=92.16\RA h=9.6$$`),
      s(t('Probe', 'Comprobación', 'Check'), t('Mit Pythagoras:', 'Con Pitágoras:', 'Using Pythagoras:'), r`$$12^2+16^2=144+256=400=20^2$$`),
    ],
    antwort: t(r`$c=20$ cm, $a=12$ cm, $b=16$ cm und $h=9.6$ cm.`, r`$c=20$ cm, $a=12$ cm, $b=16$ cm y $h=9.6$ cm.`, r`$c=20$ cm, $a=12$ cm, $b=16$ cm and $h=9.6$ cm.`),
  },
  fehler: [
    { titel: t('Den falschen Abschnitt nehmen', 'Tomar el segmento equivocado', 'Taking the wrong piece'), text: [t('Zur Kathete gehört immer der Abschnitt, der sie berührt, nicht der gegenüber.', 'A cada cateto le corresponde el segmento que lo toca, no el del otro lado.', 'Each leg goes with the piece that touches it, not with the one on the other side.')] },
    { titel: t('Abschnitte addieren statt malnehmen', 'Sumar los segmentos en lugar de multiplicarlos', 'Adding the pieces instead of multiplying'), text: [t(r`$p+q$ ist die Hypotenuse. Für $h^2$ brauchst du das **Produkt**.`, r`$p+q$ es la hipotenusa. Para $h^2$ necesitas el **producto**.`, r`$p+q$ is the hypotenuse. For $h^2$ you need the **product**.`)] },
    { titel: t('Kein rechter Winkel', 'Sin ángulo recto', 'No right angle'), text: [t('Alle diese Sätze gelten nur im rechtwinkligen Dreieck. Prüfe das zuerst.', 'Todos estos teoremas valen solo en triángulos rectángulos. Compruébalo primero.', 'All these rules only work in right-angled triangles. Check that first.')] },
  ],
  aufgaben: [
    { id: 'andere-namen', niveau: 1, punkte: 2, rechner: false,
      titel: t('Dasselbe Dreieck, andere Namen', 'El mismo triángulo con otros nombres', 'Same triangle, other names'),
      aufgabe: [t(r`Hier steht die Hypotenuse $t$ senkrecht. Sie besteht aus den Abschnitten $u$ und $v$.`, r`Aquí la hipotenusa $t$ está en vertical. Se compone de los segmentos $u$ y $v$.`, r`Here the hypotenuse $t$ is vertical. It is made up of the pieces $u$ and $v$.`),
        { figur: { x: [-4, 9], y: [-0.5, 10.5], strecken: [{ von: [0, 0], nach: [0, u], n: 'u', seite: -1, stil: 'sek' }, { von: [0, u], nach: [0, 10], n: 'v', seite: -1 }, { von: [0, 10], nach: [D.h, u], n: 's', seite: -1 }, { von: [D.h, u], nach: [0, 0], n: 'r', seite: -1 }, { von: [0, u], nach: [D.h, u], n: 'w', seite: -1, stil: 'hilf' }], winkel: [{ m: [D.h, u], von: 126.87, bis: 216.87, recht: true }, { m: [0, u], von: 0, bis: 90, recht: true }] },
          alt: t('Rechtwinkliges Dreieck mit senkrechter Hypotenuse links. Unten liegt der Abschnitt u neben der Seite r, oben der Abschnitt v neben der Seite s. Die Höhe heißt w.', 'Triángulo rectángulo con la hipotenusa vertical a la izquierda. Abajo está el segmento u junto al lado r; arriba, el segmento v junto al lado s. La altura se llama w.', 'Right-angled triangle with a vertical hypotenuse on the left. The piece u at the bottom is next to side r, the piece v at the top is next to side s. The altitude is called w.') }],
      felder: [
        wahl(t(r`Welche Gleichung stimmt?`, r`¿Qué ecuación es correcta?`, r`Which equation is right?`), [r`$r^2=t\mul v$`, r`$s^2=t\mul v$`, r`$s^2=u\mul v$`, r`$r^2=u+t$`], 1, () => einzig([gl(D.b ** 2, D.c * v), gl(D.a ** 2, D.c * v), gl(D.a ** 2, u * v), gl(D.b ** 2, u + D.c)]),
          { warum: [t(r`$v$ liegt nicht an $r$, sondern an $s$.`, r`$v$ no está junto a $r$, sino junto a $s$.`, r`$v$ is not next to $r$ but next to $s$.`), null, t(r`$u\mul v$ ergibt das Quadrat der Höhe.`, r`$u\mul v$ da el cuadrado de la altura.`, r`$u\mul v$ gives the square of the altitude.`), t('Hier wird malgenommen, nicht addiert.', 'Aquí se multiplica, no se suma.', 'You have to multiply here, not add.')] }),
        wahl(t(r`Womit berechnest du $w^2$?`, r`¿Con qué calculas $w^2$?`, r`How do you find $w^2$?`), [r`$r\mul s$`, r`$t\mul u$`, r`$u\mul v$`, r`$u^2+v^2$`], 2, () => einzig([D.a * D.b, D.c * u, u * v, u * u + v * v].map((x) => gl(x, D.h ** 2))),
          { warum: [t(r`$r\mul s$ ist das Doppelte des Flächeninhalts.`, r`$r\mul s$ es el doble del área.`, r`$r\mul s$ is twice the area.`), t(r`Das ist $r^2$.`, r`Eso es $r^2$.`, r`That is $r^2$.`), null, t(r`$u$ und $v$ sind keine Katheten eines rechtwinkligen Dreiecks.`, r`$u$ y $v$ no son catetos de un triángulo rectángulo.`, r`$u$ and $v$ are not the legs of a right-angled triangle.`)] }),
      ],
      tipp: t('Welcher Abschnitt berührt welche Kathete?', '¿Qué segmento toca a qué cateto?', 'Which piece touches which leg?'),
      schritte: [
        s(t('Kathetensatz', 'Teorema del cateto', 'Leg rule'), t(r`$u$ berührt $r$, $v$ berührt $s$. Also gilt:`, r`$u$ toca a $r$ y $v$ toca a $s$. Por eso:`, r`$u$ touches $r$, $v$ touches $s$. So:`), r`$$r^2=t\mul u\qquad s^2=t\mul v$$`),
        s(t('Höhensatz', 'Teorema de la altura', 'Altitude rule'), r`$$w^2=u\mul v$$`),
      ] },
    { id: 'zwei-abschnitte', niveau: 1, punkte: 4, rechner: false,
      titel: t('Aus zwei Stücken wird alles', 'Con dos segmentos basta', 'Two pieces are enough'),
      aufgabe: [t(r`In einem rechtwinkligen Dreieck mit der Hypotenuse $c$ ist $p=4.5$ cm und $q=8$ cm. $p$ liegt an $a$, $q$ liegt an $b$.`, r`En un triángulo rectángulo con hipotenusa $c$, $p=4.5$ cm y $q=8$ cm. $p$ está junto a $a$ y $q$, junto a $b$.`, r`In a right-angled triangle with hypotenuse $c$, $p=4.5$ cm and $q=8$ cm. $p$ is next to $a$, $q$ is next to $b$.`)],
      felder: [
        zahl(r`$h=$`, 6, () => dreieck(4.5, 8).h, { einheit: 'cm', fallen: [[36, t(r`Das ist $h^2$.`, r`Eso es $h^2$.`, r`That is $h^2$.`), () => 4.5 * 8], [6.25, t(r`Du hast die Mitte von $p$ und $q$ genommen. Nimm das Produkt und ziehe die Wurzel.`, r`Tomaste el promedio de $p$ y $q$. Usa el producto y saca la raíz.`, r`You took the average of $p$ and $q$. Use the product and take the root.`), () => (4.5 + 8) / 2]] }),
        zahl(r`$a=$`, 7.5, () => dreieck(4.5, 8).a, { einheit: 'cm', fallen: [[10, t(r`Das ist $b$. An $a$ liegt der Abschnitt $p$.`, r`Eso es $b$. Junto a $a$ está el segmento $p$.`, r`That is $b$. The piece next to $a$ is $p$.`), () => dreieck(4.5, 8).b]] }),
        zahl(r`$b=$`, 10, () => dreieck(4.5, 8).b, { einheit: 'cm' }),
      ],
      tipp: t(r`Berechne zuerst $c=p+q$.`, r`Calcula primero $c=p+q$.`, r`Work out $c=p+q$ first.`),
      schritte: [
        s(t('Höhensatz', 'Teorema de la altura', 'Altitude rule'), r`$$h^2=4.5\mal8=36\RA h=6$$`),
        s(t('Hypotenuse', 'Hipotenusa', 'Hypotenuse'), r`$$c=4.5+8=12.5$$`),
        s(t('Kathetensatz', 'Teorema del cateto', 'Leg rule'), r`$$\begin{aligned}a^2&=12.5\mal4.5=56.25\\a&=\sqrt{56.25}=7.5\end{aligned}$$`, r`$$\begin{aligned}b^2&=12.5\mal8=100\\b&=\sqrt{100}=10\end{aligned}$$`),
      ] },
    { id: 'rueckwaerts', niveau: 2, punkte: 5, rechner: true,
      titel: t('Rückwärts rechnen', 'Calcular al revés', 'Working backwards'),
      aufgabe: [t(r`Von einem rechtwinkligen Dreieck kennst du die Kathete $a=21$ cm und den Abschnitt $p=9$ cm, der an $a$ liegt.`, r`De un triángulo rectángulo conoces el cateto $a=21$ cm y el segmento $p=9$ cm, que está junto a $a$.`, r`You know one leg of a right-angled triangle, $a=21$ cm, and the piece $p=9$ cm next to $a$.`)],
      felder: [
        zahl(r`$c=$`, 49, (m) => m.nullstellen((q) => dreieck(9, q).a - 21, 1, 200)[0] + 9, { einheit: 'cm', fallen: [[2.33, t(r`Teile $a^2$ durch $p$, nicht $a$ durch $p$.`, r`Divide $a^2$ entre $p$, no $a$ entre $p$.`, r`Divide $a^2$ by $p$, not $a$ by $p$.`), () => 21 / 9]] }),
        zahl(r`$q=$`, 40, (m) => m.nullstellen((q) => dreieck(9, q).a - 21, 1, 200)[0], { einheit: 'cm' }),
        zahl(t(r`$h$ (zwei Nachkommastellen)`, r`$h$ (dos decimales)`, r`$h$ (two decimal places)`), 18.97, () => Math.sqrt(21 ** 2 - 9 ** 2), { tol: 0.006, einheit: 'cm', fallen: [[22.85, t(r`Im Teildreieck aus $h$, $p$ und $a$ ist $a$ die Hypotenuse.`, r`En el triángulo pequeño formado por $h$, $p$ y $a$, la hipotenusa es $a$.`, r`In the small triangle with $h$, $p$ and $a$, side $a$ is the hypotenuse.`), () => Math.hypot(21, 9)]] }),
      ],
      tipp: t(r`Setze in $a^2=c\mul p$ ein und löse nach $c$ auf.`, r`Sustituye en $a^2=c\mul p$ y despeja $c$.`, r`Put the values into $a^2=c\mul p$ and solve for $c$.`),
      schritte: [
        s(t('Kathetensatz', 'Teorema del cateto', 'Leg rule'), r`$$21^2=9c\RA c=\frac{441}{9}$$`, r`$$c=49$$`),
        s(t('Zweiter Abschnitt', 'Segundo segmento', 'Second piece'), r`$$q=49-9=40$$`),
        s(t('Höhensatz', 'Teorema de la altura', 'Altitude rule'), r`$$h=\sqrt{9\mal40}=\sqrt{360}\approx18.97$$`),
      ] },
    { id: 'wurzel-zeichnen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Eine Wurzel zeichnen', 'Dibujar una raíz', 'Drawing a square root'),
      aufgabe: [t(r`Du willst eine Strecke zeichnen, die genau $\sqrt{21}$ cm lang ist. Dazu zeichnest du eine Hypotenuse aus den Abschnitten $p=3$ cm und $q$, darüber einen Halbkreis und an der Teilstelle die Höhe. Jeder Winkel im Halbkreis ist ein rechter (Satz des Thales).`, r`Quieres dibujar un segmento que mida exactamente $\sqrt{21}$ cm. Para ello dibujas una hipotenusa con los segmentos $p=3$ cm y $q$, encima una semicircunferencia y la altura en el punto de división. Todo ángulo inscrito en una semicircunferencia es recto.`, r`You want to draw a line that is exactly $\sqrt{21}$ cm long. You draw a hypotenuse from the pieces $p=3$ cm and $q$, a semicircle above it, and the altitude at the point where the pieces meet. Every angle in a semicircle is a right angle.`),
        { figur: { x: [-1.5, 11.5], y: [-1.3, 5.6], strecken: [{ von: [0, 0], nach: [7, 0], n: 'q', stil: 'sek' }, { von: [7, 0], nach: [10, 0], mass: 3, einheit: 'cm' }, { von: [7, 0], nach: [7, Math.sqrt(21)], n: 'h', seite: -1 }, { von: [0, 0], nach: [7, Math.sqrt(21)], stil: 'hilf' }, { von: [7, Math.sqrt(21)], nach: [10, 0], stil: 'hilf' }], boegen: [{ m: [5, 0], r: 5, von: 0, bis: 180, stil: 'hilf' }], winkel: [{ m: [7, 0], von: 0, bis: 90, recht: true }] },
          alt: t('Halbkreis über einer Strecke. Sie ist in q und 3 cm geteilt. An der Teilstelle steht die Höhe h bis zum Halbkreis.', 'Semicircunferencia sobre un segmento dividido en q y 3 cm. En el punto de división se levanta la altura h hasta la semicircunferencia.', 'Semicircle above a line that is divided into q and 3 cm. At the point of division, the altitude h goes up to the semicircle.') }],
      felder: [
        zahl(t(r`Wie lang muss $q$ sein?`, r`¿Cuánto debe medir $q$?`, r`How long must $q$ be?`), 7, (m) => m.nullstellen((q) => dreieck(3, q).h ** 2 - 21, 0.5, 60)[0], { einheit: 'cm', fallen: [[18, t(r`$p$ und $q$ werden malgenommen, nicht addiert.`, r`$p$ y $q$ se multiplican, no se suman.`, r`$p$ and $q$ are multiplied, not added.`), () => 21 - 3]] }),
        zahl(t('Welchen Radius hat der Halbkreis?', '¿Qué radio tiene la semicircunferencia?', 'What is the radius of the semicircle?'), 5, (m) => dreieck(3, m.nullstellen((q) => dreieck(3, q).h ** 2 - 21, 0.5, 60)[0]).c / 2, { einheit: 'cm', fallen: [[10, t('Das ist der Durchmesser.', 'Ese es el diámetro.', 'That is the diameter.'), () => 3 + 7]] }),
        zahl(t(r`Ein Rechteck ist $20$ cm lang und $5$ cm breit. Welche Seitenlänge hat ein Quadrat mit demselben Flächeninhalt?`, r`Un rectángulo mide $20$ cm de largo y $5$ cm de ancho. ¿Qué lado tiene un cuadrado de la misma área?`, r`A rectangle is $20$ cm long and $5$ cm wide. What is the side length of a square with the same area?`), 10, () => dreieck(20, 5).h, { einheit: 'cm', fallen: [[12.5, t('Gleicher Umfang ist nicht gleicher Flächeninhalt.', 'El mismo perímetro no significa la misma área.', 'Equal perimeter does not mean equal area.'), () => (2 * (20 + 5)) / 4]] }),
      ],
      tipp: t(r`Der Höhensatz sagt $h^2=p\mul q$. Hier soll $h^2=21$ sein.`, r`El teorema de la altura dice $h^2=p\mul q$. Aquí debe ser $h^2=21$.`, r`The altitude rule says $h^2=p\mul q$. Here $h^2$ should be $21$.`),
      schritte: [
        s(t('Abschnitt', 'Segmento', 'Piece'), r`$$3q=21\RA q=7$$`),
        s(t('Radius', 'Radio', 'Radius'), r`$$(3+7)\geteilt2=5$$`),
        s(t('Rechteck und Quadrat', 'Rectángulo y cuadrado', 'Rectangle and square'), t(r`Mit $p=20$ und $q=5$ ist $h^2$ genau der Flächeninhalt des Rechtecks:`, r`Con $p=20$ y $q=5$, $h^2$ es justo el área del rectángulo:`, r`With $p=20$ and $q=5$, $h^2$ is exactly the area of the rectangle:`), r`$$h=\sqrt{20\mal5}=\sqrt{100}=10$$`),
      ] },
    { id: 'fahnenmast', niveau: 3, punkte: 5, rechner: true,
      titel: t('Den Fahnenmast mit dem Geodreieck messen', 'Medir un asta con una escuadra', 'Measuring a flagpole with a set square'),
      aufgabe: [t(r`Lea hält die rechtwinklige Ecke eines Geodreiecks ans Auge. Sie geht so weit zurück, bis sie an der einen Kante entlang genau den Fuß des Mastes sieht und an der anderen genau die Spitze. Ihr Auge ist $1.6$ m über dem Boden, sie steht $4.8$ m vom Mast entfernt.`, r`Lea sostiene junto al ojo la esquina recta de una escuadra. Retrocede hasta ver, a lo largo de un borde, justo el pie del asta y, a lo largo del otro, justo la punta. Su ojo está a $1.6$ m del suelo y ella está a $4.8$ m del asta.`, r`Lea holds the right-angled corner of a set square to her eye. She steps back until she sees the foot of the pole exactly along one edge and the top exactly along the other. Her eye is $1.6$ m above the ground and she is $4.8$ m away from the pole.`),
        { figur: { x: [-7, 12], y: [-0.8, 16.9], strecken: [{ von: [-2, 0], nach: [8, 0], stil: 'achse' }, { von: [4.8, 0], nach: [4.8, 1.6], mass: 1.6, einheit: 'm' }, { von: [4.8, 1.6], nach: [4.8, 16], n: 'p' }, { von: [0, 1.6], nach: [4.8, 1.6], stil: 'hilf' }, { von: [0, 1.6], nach: [4.8, 16], stil: 'sek' }, { von: [0, 1.6], nach: [4.8, 0], stil: 'sek' }, { von: [0, 0], nach: [0, 1.6], stil: 'achse' }], winkel: [{ m: [0, 1.6], von: -18.435, bis: 71.565, recht: true }], punkte: [{ p: [0, 1.6], n: { de: 'Auge', es: 'ojo', en: 'eye' }, lage: 'l' }] },
          alt: t('Vom Auge gehen zwei Linien im rechten Winkel zum Fuß und zur Spitze des Mastes. Eine waagerechte Linie trifft den Mast in 1,6 m Höhe. Der Teil darüber heißt p.', 'Del ojo salen dos líneas en ángulo recto hacia el pie y la punta del asta. Una línea horizontal llega al asta a 1,6 m de altura. La parte de arriba se llama p.', 'Two lines at right angles go from the eye to the foot and the top of the pole. A horizontal line meets the pole at a height of 1.6 m. The part above it is called p.') }],
      felder: [
        zahl(t(r`Mastteil $p$ über der Augenhöhe`, r`Parte $p$ del asta por encima del ojo`, r`Part $p$ of the pole above eye level`), 14.4, (m) => m.nullstellen((p) => dreieck(p, 1.6).h - 4.8, 0.5, 90)[0], { einheit: 'm', fallen: [[3, t(r`$4.8$ m ist die Höhe des Dreiecks. Ihr Quadrat ist das Produkt der beiden Mastteile.`, r`$4.8$ m es la altura del triángulo. Su cuadrado es el producto de las dos partes del asta.`, r`$4.8$ m is the altitude of the triangle. Its square is the product of the two parts of the pole.`), () => 4.8 / 1.6]] }),
        zahl(t('Höhe des ganzen Mastes', 'Altura total del asta', 'Height of the whole pole'), 16, (m) => dreieck(m.nullstellen((p) => dreieck(p, 1.6).h - 4.8, 0.5, 90)[0], 1.6).c, { einheit: 'm' }),
        zahl(t(r`Bei einem anderen Mast steht sie nur $3.2$ m entfernt. Wie hoch ist er?`, r`Con otra asta está a solo $3.2$ m. ¿Qué altura tiene?`, r`For another pole she stands only $3.2$ m away. How high is it?`), 8, (m) => dreieck(m.nullstellen((p) => dreieck(p, 1.6).h - 3.2, 0.5, 90)[0], 1.6).c, { einheit: 'm', fallen: [[6.4, t(r`Die Augenhöhe kommt noch dazu.`, r`Falta sumar la altura del ojo.`, r`You still have to add the eye level.`), () => 3.2 ** 2 / 1.6], [10.67, t(r`Die Entfernung steht im Quadrat. Zwei Drittel der Entfernung heißt nicht zwei Drittel der Höhe.`, r`La distancia está al cuadrado. Dos tercios de la distancia no significan dos tercios de la altura.`, r`The distance is squared. Two thirds of the distance does not mean two thirds of the height.`), () => (16 * 3.2) / 4.8]] }),
      ],
      tipp: t(r`Der Mast ist die Hypotenuse. Die waagerechte Entfernung ist die Höhe dieses Dreiecks.`, r`El asta es la hipotenusa. La distancia horizontal es la altura de este triángulo.`, r`The pole is the hypotenuse. The horizontal distance is the altitude of this triangle.`),
      schritte: [
        s(t('Höhensatz', 'Teorema de la altura', 'Altitude rule'), t(r`Der untere Mastteil ist $1.6$ m lang:`, r`La parte de abajo del asta mide $1.6$ m:`, r`The lower part of the pole is $1.6$ m long:`), r`$$4.8^2=1.6p\RA p=\frac{23.04}{1.6}$$`, r`$$p=14.4$$`),
        s(t('Ganzer Mast', 'Asta completa', 'Whole pole'), r`$$14.4+1.6=16$$`),
        s(t('Anderer Mast', 'Otra asta', 'Other pole'), r`$$3.2^2=1.6p\RA p=6.4$$`, r`$$6.4+1.6=8$$`),
      ] },
  ],
};
