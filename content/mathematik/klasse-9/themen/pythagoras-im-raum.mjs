import { t, r, s, zahl } from '../../../helfer.mjs';

/** Abstand zweier Punkte im Raum, Schritt für Schritt in zwei rechtwinkligen Dreiecken */
const raum = (a, b) => Math.hypot(Math.hypot(b[0] - a[0], b[1] - a[1]), b[2] - a[2]);
/** Schrägbild: x nach rechts, y schräg nach hinten, z nach oben */
const P = ([x, y, z]) => [x + 0.42 * y, z + 0.32 * y];
const kante = (a, b, mehr = {}) => ({ von: P(a), nach: P(b), ...mehr });
/** Quader im Schrägbild; `n` beschriftet Länge, Breite und Höhe */
const quader = (a, b, c, [na = {}, nb = {}, nc = {}] = []) => [
  kante([0, 0, 0], [a, 0, 0], na), kante([a, 0, 0], [a, b, 0], nb), kante([a, b, 0], [a, b, c], nc),
  kante([a, 0, 0], [a, 0, c]), kante([0, 0, 0], [0, 0, c]), kante([0, 0, c], [a, 0, c]), kante([0, 0, c], [0, b, c]), kante([a, 0, c], [a, b, c]), kante([0, b, c], [a, b, c]),
  kante([0, 0, 0], [0, b, 0], { stil: 'hilf' }), kante([0, b, 0], [a, b, 0], { stil: 'hilf' }), kante([0, b, 0], [0, b, c], { stil: 'hilf' }),
];
/** Kürzester Weg über Boden und Wand: Der Punkt auf der Kante wird gesucht, nicht abgewickelt. */
const ueberKante = (m, l, b, h) => -m.gipfel((x) => -(Math.hypot(x, b) + Math.hypot(l - x, h)), 0, l);

export default {
  id: 'pythagoras-im-raum', reihe: 70, bereich: 'dreiecke', farbe: 'indigo', vorher: ['pythagoras'],
  slug: t('pythagoras-im-raum', 'pitagoras-en-el-espacio', 'pythagoras-in-three-dimensions'),
  titel: t('Pythagoras im Raum', 'Pitágoras en el espacio', 'Pythagoras in three dimensions'),
  kurz: t(
    'Diagonalen in Quader, Würfel und Pyramide: Suche rechtwinklige Dreiecke, dann rechnest du wie in der Ebene.',
    'Diagonales en prismas rectangulares, cubos y pirámides: busca triángulos rectángulos y calcula como en el plano.',
    'Diagonals in cuboids, cubes and pyramids: look for right-angled triangles, then calculate as you do in the plane.',
  ),
  suche: t(
    'Raumdiagonale Flächendiagonale Quader Würfel Pyramide Seitenhöhe Seitenkante Entfernung im Raum kürzester Weg Netz',
    'diagonal del espacio diagonal de la cara prisma rectangular cubo pirámide apotema arista lateral distancia en el espacio camino más corto desarrollo',
    'space diagonal face diagonal cuboid cube pyramid slant height lateral edge distance in space shortest path net',
  ),
  merke: [
    { titel: t('Die Raumdiagonale', 'La diagonal del espacio', 'The space diagonal'), text: [
      t(r`Sie verbindet zwei gegenüberliegende Ecken quer durch den Quader. Rechne in zwei Schritten: erst die Diagonale $g$ der Grundfläche, dann mit der Höhe $c$ die Raumdiagonale $d$. $g$ und $c$ stehen senkrecht aufeinander.`, r`Une dos vértices opuestos a través del cuerpo. Calcula en dos pasos: primero la diagonal $g$ de la base y después, con la altura $c$, la diagonal del espacio $d$. $g$ y $c$ son perpendiculares.`, r`It joins two opposite corners straight through the cuboid. Work in two steps: first the diagonal $g$ of the base, then use the height $c$ to find the space diagonal $d$. $g$ and $c$ are at right angles.`),
      { figur: { x: [-1.6, 9.6], y: [-0.9, 5.6], skizze: true, flaechen: [{ ecken: [[0, 0, 0], [6, 4, 0], [6, 4, 3.6]].map(P), stil: 'sek' }], strecken: [...quader(6, 4, 3.6, [{ n: 'a' }, { n: 'b' }, { n: 'c' }]), kante([0, 0, 0], [6, 4, 0], { n: 'g', seite: -1, stil: 'sek' }), kante([0, 0, 0], [6, 4, 3.6], { n: 'd', seite: -1, stil: 'sek' })] },
        alt: t('Quader mit den Kanten a, b und c. Die Diagonale g der Grundfläche, die Kante c und die Raumdiagonale d bilden ein rechtwinkliges Dreieck.', 'Prisma rectangular con aristas a, b y c. La diagonal g de la base, la arista c y la diagonal del espacio d forman un triángulo rectángulo.', 'Cuboid with edges a, b and c. The diagonal g of the base, the edge c and the space diagonal d form a right-angled triangle.') },
      r`$$g^2=a^2+b^2$$`, r`$$d^2=g^2+c^2=a^2+b^2+c^2$$`,
    ] },
    { titel: t('Der Trick für alle Körper', 'El truco para todos los cuerpos', 'The trick for every solid'), text: [
      t('Suche ein **rechtwinkliges Dreieck**, in dem die gesuchte Strecke vorkommt und in dem du zwei Seiten kennst. Zeichne dieses Dreieck einzeln und flach auf. Fehlt noch eine Seite, brauchst du davor ein zweites Dreieck.', 'Busca un **triángulo rectángulo** que contenga el segmento buscado y del que conozcas dos lados. Dibújalo aparte, en el plano. Si todavía falta un lado, necesitas antes otro triángulo.', 'Look for a **right-angled triangle** that contains the length you want and in which you know two sides. Draw this triangle on its own, flat on paper. If a side is still missing, you need another triangle first.'),
    ] },
    { titel: t('Die quadratische Pyramide', 'La pirámide cuadrada', 'The square-based pyramid'), text: [
      t(r`Die Höhe $h$ steht in der Mitte der Grundfläche. Bis zur Mitte einer Kante ist es $\frac a2$. So entstehen die Höhe $h_s$ einer Seitenfläche und daraus die Seitenkante $s$:`, r`La altura $h$ sale del centro de la base. Hasta el punto medio de una arista hay $\frac a2$. Así se obtienen la altura $h_s$ de una cara lateral y, con ella, la arista lateral $s$:`, r`The height $h$ stands at the centre of the base. From there to the middle of an edge it is $\frac a2$. This gives the height $h_s$ of a side face and then the sloping edge $s$:`),
      r`$$h_s^2=h^2+\left(\frac a2\right)^2$$`, r`$$s^2=h_s^2+\left(\frac a2\right)^2$$`,
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Ein Festsaal ist $16$ m lang, $11$ m breit und $8$ m hoch. Eine Lichterkette wird von einer Ecke am Boden straff zur gegenüberliegenden Ecke an der Decke gespannt. Wie lang ist sie?`, r`Un salón de fiestas mide $16$ m de largo, $11$ m de ancho y $8$ m de alto. Una guirnalda de luces va tensa desde una esquina del suelo hasta la esquina opuesta del techo. ¿Cuánto mide?`, r`A ballroom is $16$ m long, $11$ m wide and $8$ m high. A string of lights is stretched from one corner on the floor to the opposite corner at the ceiling. How long is it?`)],
    schritte: [
      s(t('Diagonale am Boden', 'Diagonal del suelo', 'Diagonal of the floor'), r`$$g^2=16^2+11^2=256+121=377$$`),
      s(t('Raumdiagonale', 'Diagonal del espacio', 'Space diagonal'), t(r`Rechne mit $g^2$ weiter, ohne die Wurzel zu ziehen:`, r`Sigue con $g^2$, sin sacar la raíz:`, r`Carry on with $g^2$, without taking the root:`), r`$$d^2=377+8^2=377+64=441$$`, r`$$d=\sqrt{441}=21$$`),
    ],
    bild: { figur: { x: [-3, 25], y: [-2.6, 12.6], skizze: true, strecken: [...quader(16, 11, 8, [{ mass: 16, einheit: 'm' }, { mass: 11, einheit: 'm' }, { mass: 8, einheit: 'm' }]), kante([0, 0, 0], [16, 11, 0], { n: 'g', seite: -1, stil: 'hilf' }), kante([0, 0, 0], [16, 11, 8], { n: 'd', seite: -1, stil: 'sek' })] },
      alt: t('Saal als Quader, 16 m lang, 11 m breit, 8 m hoch, mit der Bodendiagonale g und der Raumdiagonale d.', 'El salón como prisma rectangular de 16 m de largo, 11 m de ancho y 8 m de alto, con la diagonal g del suelo y la diagonal d del espacio.', 'The ballroom as a cuboid, 16 m long, 11 m wide, 8 m high, with the floor diagonal g and the space diagonal d.') },
    antwort: t(r`Die Lichterkette ist $21$ m lang.`, r`La guirnalda mide $21$ m.`, r`The string of lights is $21$ m long.`),
  },
  fehler: [
    { titel: t('Zu früh runden', 'Redondear demasiado pronto', 'Rounding too early'), text: [t(r`Schreibe $g^2=377$ auf und rechne damit weiter. Mit dem gerundeten Wert $19.4$ wird das Ergebnis ungenau.`, r`Anota $g^2=377$ y sigue con ese valor. Con el valor redondeado $19.4$ el resultado pierde exactitud.`, r`Write down $g^2=377$ and carry on with it. With the rounded value $19.4$ the result becomes inaccurate.`)] },
    { titel: t('Seitenhöhe und Seitenkante verwechselt', 'Confundir altura lateral y arista lateral', 'Mixing up slant height and sloping edge'), text: [t(r`$h_s$ endet in der **Mitte** einer Grundkante, $s$ an einer **Ecke**. Deshalb ist immer $s>h_s>h$.`, r`$h_s$ termina en el **punto medio** de una arista de la base; $s$, en un **vértice**. Por eso siempre $s>h_s>h$.`, r`$h_s$ ends at the **middle** of a base edge, $s$ at a **corner**. So it is always true that $s>h_s>h$.`)] },
    { titel: t('Dem Schrägbild glauben', 'Fiarse del dibujo', 'Trusting the perspective drawing'), text: [t('Im Schrägbild sehen rechte Winkel oft schief aus. Überlege am echten Körper, wo sie liegen.', 'En la perspectiva, los ángulos rectos suelen parecer torcidos. Piensa en el cuerpo real para saber dónde están.', 'In a perspective drawing, right angles often look slanted. Think of the real solid to see where they are.')] },
  ],
  aufgaben: [
    { id: 'zwei-schritte', niveau: 1, punkte: 5, rechner: true,
      titel: t('Auf der Fläche und mitten hindurch', 'Por una cara y por dentro', 'Across a face and straight through'),
      aufgabe: [t(r`Ein Holzklotz ist ein Quader mit den Kanten $6$ cm, $10$ cm und $15$ cm.`, r`Un bloque de madera es un prisma rectangular con aristas de $6$ cm, $10$ cm y $15$ cm.`, r`A wooden block is a cuboid with edges of $6$ cm, $10$ cm and $15$ cm.`)],
      felder: [
        zahl(t('Raumdiagonale', 'Diagonal del espacio', 'Space diagonal'), 19, () => raum([0, 0, 0], [15, 10, 6]), { tol: 0.006, einheit: 'cm', fallen: [[31, t('Das ist der Weg an drei Kanten entlang.', 'Ese es el camino siguiendo tres aristas.', 'That is the way along three edges.'), () => 15 + 10 + 6]] }),
        zahl(t('Die kürzeste aller Flächendiagonalen (eine Nachkommastelle)', 'La más corta de todas las diagonales de las caras (un decimal)', 'The shortest of all the face diagonals (one decimal place)'), 11.7, () => Math.min(raum([0, 0, 0], [15, 10, 0]), raum([0, 0, 0], [15, 0, 6]), raum([0, 0, 0], [0, 10, 6])), { tol: 0.06, einheit: 'cm', fallen: [[16.2, t(r`Es gibt eine kürzere. Welche Fläche hat die beiden kürzesten Kanten?`, r`Hay una más corta. ¿Qué cara tiene las dos aristas más cortas?`, r`There is a shorter one. Which face has the two shortest edges?`), () => raum([0, 0, 0], [15, 0, 6])], [18.03, t('Das ist die längste Flächendiagonale.', 'Esa es la diagonal de cara más larga.', 'That is the longest face diagonal.'), () => raum([0, 0, 0], [15, 10, 0])]] }),
        zahl(t(r`Ein anderer Quader hat die Grundfläche $15$ cm mal $10$ cm und eine $25$ cm lange Raumdiagonale. Wie hoch ist er (eine Nachkommastelle)?`, r`Otro prisma rectangular tiene una base de $15$ cm por $10$ cm y una diagonal del espacio de $25$ cm. ¿Qué altura tiene (un decimal)?`, r`Another cuboid has a base of $15$ cm by $10$ cm and a space diagonal of $25$ cm. How high is it (one decimal place)?`), 17.3, (m) => m.nullstellen((h) => raum([0, 0, 0], [15, 10, h]) - 25, 0.1, 40)[0], { tol: 0.06, einheit: 'cm', fallen: [[6.97, t('Subtrahiere die Quadrate, nicht die Längen.', 'Resta los cuadrados, no las longitudes.', 'Subtract the squares, not the lengths.'), () => 25 - raum([0, 0, 0], [15, 10, 0])]] }),
      ],
      tipp: t(r`Merke dir $15^2+10^2$. Diesen Wert brauchst du zweimal.`, r`Anota $15^2+10^2$. Necesitas ese valor dos veces.`, r`Write down $15^2+10^2$. You need this value twice.`),
      schritte: [
        s(t('Raumdiagonale', 'Diagonal del espacio', 'Space diagonal'), r`$$\begin{aligned}d^2&=15^2+10^2+6^2\\&=325+36=361\end{aligned}$$`, r`$$d=\sqrt{361}=19$$`),
        s(t('Kürzeste Flächendiagonale', 'Diagonal de cara más corta', 'Shortest face diagonal'), t(r`Sie liegt auf der Fläche mit den kürzesten Kanten, $10$ cm und $6$ cm:`, r`Está en la cara con las aristas más cortas, $10$ cm y $6$ cm:`, r`It is on the face with the shortest edges, $10$ cm and $6$ cm:`), r`$$\sqrt{10^2+6^2}=\sqrt{136}\approx11.7$$`),
        s(t('Höhe des anderen Quaders', 'Altura del otro prisma', 'Height of the other cuboid'), r`$$h=\sqrt{25^2-325}=\sqrt{300}\approx17.3$$`),
      ] },
    { id: 'wuerfel-rueckwaerts', niveau: 2, punkte: 4, rechner: true,
      titel: t('Von der Diagonale zum Würfel', 'De la diagonal al cubo', 'From the diagonal to the cube'),
      aufgabe: [t(r`Die Raumdiagonale eines Würfels ist $9$ cm lang. Runde auf zwei Nachkommastellen.`, r`La diagonal del espacio de un cubo mide $9$ cm. Redondea a dos decimales.`, r`The space diagonal of a cube is $9$ cm long. Round to two decimal places.`)],
      felder: [
        zahl(t('Kantenlänge', 'Longitud de la arista', 'Length of an edge'), 5.2, (m) => m.nullstellen((a) => raum([0, 0, 0], [a, a, a]) - 9, 0.1, 9)[0], { tol: 0.006, einheit: 'cm', fallen: [[3, t(r`Aus $3a^2=81$ folgt $a^2=27$. Du hast die Wurzel zu früh gezogen.`, r`De $3a^2=81$ se deduce $a^2=27$. Sacaste la raíz demasiado pronto.`, r`From $3a^2=81$ it follows that $a^2=27$. You took the root too early.`), () => 9 / 3]] }),
        zahl(t('Diagonale einer Seitenfläche', 'Diagonal de una cara', 'Diagonal of a face'), 7.35, (m) => { const a = m.nullstellen((x) => raum([0, 0, 0], [x, x, x]) - 9, 0.1, 9)[0]; return raum([0, 0, 0], [a, a, 0]); }, { tol: 0.006, einheit: 'cm' }),
      ],
      tipp: t(r`Alle drei Kanten sind gleich lang: $d^2=a^2+a^2+a^2$.`, r`Las tres aristas son iguales: $d^2=a^2+a^2+a^2$.`, r`All three edges are equal: $d^2=a^2+a^2+a^2$.`),
      schritte: [
        s(t('Gleichung', 'Ecuación', 'Equation'), r`$$3a^2=9^2=81$$`, r`$$a^2=27$$`),
        s(t('Kante', 'Arista', 'Edge'), r`$$a=\sqrt{27}=3\sqrt3\approx5.20$$`),
        s(t('Flächendiagonale', 'Diagonal de la cara', 'Face diagonal'), r`$$\sqrt{27+27}=\sqrt{54}\approx7.35$$`),
      ] },
    { id: 'drohne', niveau: 2, punkte: 5, rechner: true,
      titel: t('Die Drohne über dem Feld', 'El dron sobre el campo', 'The drone above the field'),
      aufgabe: [t(r`Nora startet eine Drohne vom Boden. Sie steigt senkrecht auf $11$ m, fliegt dann $36$ m nach Osten und zuletzt $48$ m nach Norden, immer in derselben Höhe.`, r`Nora hace despegar un dron desde el suelo. Sube en vertical hasta $11$ m, vuela $36$ m hacia el este y por último $48$ m hacia el norte, siempre a la misma altura.`, r`Nora launches a drone from the ground. It rises straight up to $11$ m, then flies $36$ m east and finally $48$ m north, always at the same height.`)],
      felder: [
        zahl(t('Wie weit ist der Punkt am Boden genau unter der Drohne vom Start entfernt?', '¿A qué distancia del despegue está el punto del suelo justo debajo del dron?', 'How far from the start is the point on the ground directly below the drone?'), 60, () => raum([0, 0, 0], [36, 48, 0]), { einheit: 'm', fallen: [[84, t('So weit ist sie waagerecht geflogen, mit einer Ecke. Gesucht ist die gerade Entfernung.', 'Eso es lo que voló en horizontal, con un giro. Se busca la distancia en línea recta.', 'That is how far it flew horizontally, with a turn. You need the straight line.'), () => 36 + 48]] }),
        zahl(t('Wie weit ist die Drohne selbst vom Startpunkt entfernt?', '¿A qué distancia del punto de despegue está el propio dron?', 'How far is the drone itself from the starting point?'), 61, () => raum([0, 0, 0], [36, 48, 11]), { einheit: 'm', fallen: [[71, t(r`Die Höhe steht senkrecht. Benutze noch einmal Pythagoras.`, r`La altura es perpendicular. Usa Pitágoras otra vez.`, r`The height is at a right angle. Use Pythagoras once more.`), () => 60 + 11]] }),
        zahl(t(r`Das Funksignal reicht vom Startpunkt aus $65$ m weit. Wie hoch darf die Drohne an dieser Stelle höchstens steigen?`, r`La señal alcanza $65$ m desde el punto de despegue. ¿Hasta qué altura puede subir el dron en ese lugar?`, r`The radio signal reaches $65$ m from the starting point. What is the greatest height the drone can reach at this place?`), 25, (m) => m.nullstellen((h) => raum([0, 0, 0], [36, 48, h]) - 65, 1, 90)[0], { einheit: 'm', fallen: [[5, t('Subtrahiere die Quadrate, nicht die Längen.', 'Resta los cuadrados, no las longitudes.', 'Subtract the squares, not the lengths.'), () => 65 - 60]] }),
      ],
      tipp: t('Zeichne zuerst den Plan von oben: ein rechtwinkliges Dreieck am Boden.', 'Dibuja primero el plano visto desde arriba: un triángulo rectángulo en el suelo.', 'First draw the plan from above: a right-angled triangle on the ground.'),
      schritte: [
        s(t('Am Boden', 'En el suelo', 'On the ground'), r`$$\sqrt{36^2+48^2}=\sqrt{3600}=60$$`),
        s(t('Mit Höhe', 'Con la altura', 'With the height'), r`$$\sqrt{60^2+11^2}=\sqrt{3721}=61$$`),
        s(t('Reichweite', 'Alcance', 'Range'), r`$$h=\sqrt{65^2-60^2}=\sqrt{625}=25$$`),
      ] },
    { id: 'kletterpyramide', niveau: 2, punkte: 5, rechner: true,
      titel: t('Die Seilpyramide auf dem Spielplatz', 'La pirámide de cuerdas del parque', 'The rope pyramid in the playground'),
      aufgabe: [t(r`Ein Klettergerüst ist eine Pyramide mit quadratischer Grundfläche. Die Grundseite ist $6.6$ m lang, der Mast in der Mitte $5.6$ m hoch. Von der Spitze führen vier Seile zu den Ecken.`, r`Un juego para trepar es una pirámide de base cuadrada. El lado de la base mide $6.6$ m y el mástil central, $5.6$ m de alto. Desde la punta salen cuatro cuerdas hacia las esquinas.`, r`A climbing frame is a pyramid with a square base. Each side of the base is $6.6$ m long, and the pole in the middle is $5.6$ m high. Four ropes run from the top to the corners.`),
        { figur: { x: [-1.6, 11], y: [-1, 7.4], skizze: true, strecken: [kante([0, 0, 0], [6.6, 0, 0], { mass: 6.6, einheit: 'm' }), kante([6.6, 0, 0], [6.6, 6.6, 0]), kante([0, 0, 0], [0, 6.6, 0], { stil: 'hilf' }), kante([0, 6.6, 0], [6.6, 6.6, 0], { stil: 'hilf' }), kante([0, 0, 0], [3.3, 3.3, 5.6]), kante([6.6, 0, 0], [3.3, 3.3, 5.6]), kante([6.6, 6.6, 0], [3.3, 3.3, 5.6], { n: 's' }), kante([0, 6.6, 0], [3.3, 3.3, 5.6], { stil: 'hilf' }), kante([3.3, 3.3, 0], [3.3, 3.3, 5.6], { n: 'h', stil: 'hilf' }), kante([3.3, 0, 0], [3.3, 3.3, 5.6], { n: 'k', seite: -1, stil: 'sek' }), kante([3.3, 0, 0], [3.3, 3.3, 0], { stil: 'hilf' })] },
          alt: t('Quadratische Pyramide mit der Grundseite 6,6 m, der Höhe h in der Mitte, der Seitenhöhe k zur Mitte der vorderen Kante und der Seitenkante s.', 'Pirámide cuadrada con lado de la base 6,6 m, altura h en el centro, altura lateral k hasta el punto medio de la arista delantera y arista lateral s.', 'Square-based pyramid with base side 6.6 m, height h in the middle, slant height k to the middle of the front edge and sloping edge s.') }],
      felder: [
        zahl(t(r`Höhe $k$ einer Seitenfläche`, r`Altura $k$ de una cara lateral`, r`Height $k$ of a side face`), 6.5, () => raum([3.3, 3.3, 5.6], [3.3, 0, 0]), { tol: 0.006, einheit: 'm', fallen: [[8.66, t('Vom Mast bis zur Mitte der Kante ist es nur die halbe Grundseite.', 'Del mástil al punto medio de la arista hay solo la mitad del lado.', 'From the pole to the middle of the edge it is only half the side.'), () => Math.hypot(5.6, 6.6)]] }),
        zahl(t(r`Länge $s$ eines Seils (zwei Nachkommastellen)`, r`Longitud $s$ de una cuerda (dos decimales)`, r`Length $s$ of one rope (two decimal places)`), 7.29, () => raum([3.3, 3.3, 5.6], [0, 0, 0]), { tol: 0.006, einheit: 'm' }),
        zahl(t('Seillänge für alle vier Kanten zusammen (eine Nachkommastelle)', 'Longitud de cuerda para las cuatro aristas juntas (un decimal)', 'Rope needed for all four edges together (one decimal place)'), 29.2, () => 4 * raum([3.3, 3.3, 5.6], [6.6, 6.6, 0]), { tol: 0.06, einheit: 'm', fallen: [[26, t(r`Das sind viermal die Seitenhöhen $k$. Die Seile führen aber zu den Ecken.`, r`Eso son cuatro veces la altura lateral $k$. Pero las cuerdas van a las esquinas.`, r`That is four times the slant height $k$. But the ropes go to the corners.`), () => 4 * raum([3.3, 3.3, 5.6], [3.3, 0, 0])]] }),
      ],
      tipp: t(r`Erstes Dreieck: Mast, halbe Grundseite und $k$. Zweites Dreieck: $k$, halbe Grundseite und $s$.`, r`Primer triángulo: mástil, mitad del lado y $k$. Segundo triángulo: $k$, mitad del lado y $s$.`, r`First triangle: pole, half the side and $k$. Second triangle: $k$, half the side and $s$.`),
      schritte: [
        s(t('Seitenhöhe', 'Altura lateral', 'Slant height'), r`$$\begin{aligned}k^2&=5.6^2+3.3^2\\&=31.36+10.89=42.25\end{aligned}$$`, r`$$k=\sqrt{42.25}=6.5$$`),
        s(t('Seil', 'Cuerda', 'Rope'), r`$$\begin{aligned}s&=\sqrt{42.25+3.3^2}\\&=\sqrt{53.14}\approx7.29\end{aligned}$$`),
        s(t('Vier Seile', 'Cuatro cuerdas', 'Four ropes'), r`$$4\mal\sqrt{53.14}\approx29.2$$`),
      ] },
    { id: 'ameise', niveau: 3, punkte: 6, rechner: true,
      titel: t('Der kürzeste Weg der Ameise', 'El camino más corto de la hormiga', "The ant's shortest route"),
      aufgabe: [t(r`Ein Zimmer ist $7.2$ m lang, $4$ m breit und $2.5$ m hoch. Eine Ameise sitzt in einer Ecke am Boden und will in die am weitesten entfernte Ecke an der Decke. Sie läuft über den Boden und dann über die lange Wand. Klappt man die Wand um, liegen beide Flächen in einer Ebene. Runde auf eine Nachkommastelle.`, r`Una habitación mide $7.2$ m de largo, $4$ m de ancho y $2.5$ m de alto. Una hormiga está en una esquina del suelo y quiere llegar a la esquina más lejana del techo. Camina por el suelo y después por la pared larga. Si se abate la pared, las dos superficies quedan en un mismo plano. Redondea a un decimal.`, r`A room is $7.2$ m long, $4$ m wide and $2.5$ m high. An ant sits in a corner on the floor and wants to get to the farthest corner at the ceiling. It walks across the floor and then up the long wall. If you fold the wall down, both surfaces lie in one plane. Round to one decimal place.`),
        { figur: { x: [-1.6, 8.9], y: [-0.9, 7], strecken: [{ von: [0, 0], nach: [7.2, 0], mass: 7.2, einheit: 'm' }, { von: [7.2, 0], nach: [7.2, 4], mass: 4, einheit: 'm' }, { von: [7.2, 4], nach: [7.2, 6.5], mass: 2.5, einheit: 'm' }, { von: [7.2, 6.5], nach: [0, 6.5] }, { von: [0, 6.5], nach: [0, 0] }, { von: [0, 4], nach: [7.2, 4], stil: 'hilf' }, { von: [0, 0], nach: [7.2, 6.5], stil: 'sek' }], punkte: [{ p: [0, 0] }, { p: [7.2, 6.5] }], texte: [{ p: [5.3, 1.8], n: t('Boden', 'suelo', 'floor'), lage: 'm' }, { p: [2, 5.1], n: t('Wand', 'pared', 'wall'), lage: 'm' }] },
          alt: t('Boden und umgeklappte Wand als ein Rechteck: 7,2 m lang, 4 m und 2,5 m hoch. Eine gerade Linie führt von der Ecke unten links zur Ecke oben rechts.', 'Suelo y pared abatida como un solo rectángulo: 7,2 m de largo y 4 m más 2,5 m de alto. Una línea recta va de la esquina inferior izquierda a la superior derecha.', 'Floor and folded-down wall as one rectangle: 7.2 m long, 4 m plus 2.5 m high. A straight line runs from the bottom left corner to the top right corner.') }],
      felder: [
        zahl(t('Länge des Weges in der Zeichnung', 'Longitud del camino en el dibujo', 'Length of the path in the drawing'), 9.7, (m) => ueberKante(m, 7.2, 4, 2.5), { tol: 0.06, einheit: 'm', fallen: [[13.7, t('Das wäre der Weg an den Kanten entlang.', 'Ese sería el camino siguiendo las aristas.', 'That would be the way along the edges.'), () => 7.2 + 4 + 2.5]] }),
        zahl(t('Wie weit hätte es eine Fliege in Luftlinie?', '¿Qué distancia recorrería una mosca en línea recta?', 'How far would it be for a fly in a straight line?'), 8.6, () => raum([0, 0, 0], [7.2, 4, 2.5]), { tol: 0.06, einheit: 'm' }),
        zahl(t('Die Ameise könnte auch über den Boden und die kurze Wand laufen. Wie lang ist der kürzeste Weg dann?', 'La hormiga también podría ir por el suelo y la pared corta. ¿Cuánto mide entonces el camino más corto?', 'The ant could also walk across the floor and up the short wall. How long is the shortest route then?'), 10.5, (m) => ueberKante(m, 4, 7.2, 2.5), { tol: 0.06, einheit: 'm' }),
      ],
      tipp: t(r`In der Ebene ist die gerade Linie am kürzesten. Die Katheten sind $7.2$ und $4+2.5$.`, r`En el plano, el camino más corto es la línea recta. Los catetos son $7.2$ y $4+2.5$.`, r`In a plane, the straight line is the shortest route. The shorter sides are $7.2$ and $4+2.5$.`),
      schritte: [
        s(t('Lange Wand', 'Pared larga', 'Long wall'), r`$$\begin{aligned}&\sqrt{7.2^2+(4+2.5)^2}\\&=\sqrt{94.09}=9.7\end{aligned}$$`),
        s(t('Luftlinie', 'Línea recta', 'Straight line'), r`$$\begin{aligned}&\sqrt{7.2^2+4^2+2.5^2}\\&=\sqrt{74.09}\approx8.6\end{aligned}$$`),
        s(t('Kurze Wand', 'Pared corta', 'Short wall'), t(r`Jetzt klappt man die kurze Wand um. Die Höhe verlängert die lange Seite:`, r`Ahora se abate la pared corta. La altura alarga el lado largo:`, r`Now fold down the short wall. The height is added to the long side:`), r`$$\begin{aligned}&\sqrt{(7.2+2.5)^2+4^2}\\&=\sqrt{110.09}\approx10.5\end{aligned}$$`, t('Der Weg über die lange Wand ist kürzer.', 'El camino por la pared larga es más corto.', 'The route up the long wall is shorter.')),
      ] },
  ],
};
