import { t, r, s, zahl } from '../../../helfer.mjs';

/** Flächeninhalt aus den Eckpunkten (Gauß) und Umfang */
const flaeche = (e) => Math.abs(e.reduce((z, [x, y], i) => { const [u, v] = e[(i + 1) % e.length]; return z + x * v - u * y; }, 0)) / 2;
const umfang = (e) => e.reduce((z, p, i) => { const q = e[(i + 1) % e.length]; return z + Math.hypot(q[0] - p[0], q[1] - p[1]); }, 0);
/** Prisma aus Grundfläche und Höhe: Volumen und Oberfläche */
const prisma = (e, h) => ({ G: flaeche(e), M: umfang(e) * h, V: flaeche(e) * h, O: 2 * flaeche(e) + umfang(e) * h });
const vieleck = (n, a) => { const R = a / (2 * Math.sin(Math.PI / n)); return Array.from({ length: n }, (_, i) => [R * Math.cos((2 * Math.PI * i) / n), R * Math.sin((2 * Math.PI * i) / n)]); };

const BANK = [[0, 0], [70, 0], [55, 20], [15, 20]], KEIL = [[0, 0], [12, 0], [0, 3.5]], NETZ = [[0, 0], [16, 0], [8, 15]];
const HAUS = [[0, 0], [2.4, 0], [2.4, 1.8], [1.2, 2.3], [0, 1.8]], VASE = [[8, 0], [0, 6], [-8, 0], [0, -6]], STEIN = vieleck(6, 9);
const ring = (e) => e.map((p, i) => ({ von: p, nach: e[(i + 1) % e.length] }));

export default {
  id: 'prismen', reihe: 90, bereich: 'koerper', farbe: 'rot', vorher: ['pythagoras', 'klasse-8/prismen-und-zylinder'],
  slug: t('prismen', 'prismas', 'prisms'),
  titel: t('Prismen', 'Prismas', 'Prisms'),
  kurz: t(
    'Netz, Mantel, Oberfläche und Volumen: Alles beginnt mit der Grundfläche.',
    'Desarrollo, área lateral, área total y volumen: todo empieza por la base.',
    'Net, lateral area, surface area and volume: everything starts with the base.',
  ),
  suche: t(
    'Prisma Grundfläche Deckfläche Mantelfläche Oberfläche Volumen Netz Körperhöhe Dreiecksprisma Trapezprisma Sechseckprisma Dichte Masse Liter',
    'prisma base área lateral área total superficie volumen desarrollo plano altura prisma triangular trapezoidal hexagonal densidad masa litros',
    'prism base lateral area surface area volume net height triangular prism trapezium hexagonal prism density mass litres cross-section',
  ),
  merke: [
    { titel: t('Was ist ein Prisma?', '¿Qué es un prisma?', 'What is a prism?'), text: [
      t('Schiebst du ein Vieleck senkrecht nach oben, entsteht ein **gerades Prisma**. Unten liegt die **Grundfläche**, oben die genau gleiche **Deckfläche**. Ringsherum stehen lauter Rechtecke: der **Mantel**. Auch Quader und Würfel entstehen so.', 'Si desplazas un polígono verticalmente hacia arriba, se forma un **prisma recto**. Abajo y arriba quedan dos polígonos idénticos: las **bases**. Alrededor hay solo rectángulos: la **superficie lateral**. Las cajas rectangulares y los cubos también se forman así.', 'If you push a polygon straight upwards, you get a **right prism**. The polygon at the bottom is the **base**, the identical one above it is the **top**. All around there are only rectangles: the **lateral surface**. Cuboids and cubes are made this way too.'),
      t(r`Die **Höhe** $h$ ist der Abstand der beiden Vielecke. Liegt das Prisma auf der Seite, ist $h$ waagerecht. Suche also zuerst die zwei gleichen Vielecke.`, r`La **altura** $h$ es la distancia entre los dos polígonos. Si el prisma está acostado, $h$ es horizontal. Por eso, busca primero los dos polígonos iguales.`, r`The **height** $h$ is the distance between the two polygons. If the prism lies on its side, $h$ is horizontal. So first look for the two identical polygons.`),
    ] },
    { titel: t('Netz und Formeln', 'Desarrollo y fórmulas', 'Net and formulas'), text: [
      t(r`Klappst du das Prisma auf, wird der Mantel zu einem einzigen Rechteck. Es ist so lang wie der Umfang $u$ der Grundfläche und so breit wie die Höhe $h$.`, r`Si despliegas el prisma, la superficie lateral forma un solo rectángulo. Mide de largo el perímetro $u$ de la base y de ancho la altura $h$.`, r`When you unfold the prism, the lateral surface becomes one single rectangle. It is as long as the perimeter $u$ of the base and as wide as the height $h$.`),
      { figur: { x: [-1.4, 13.6], y: [-3.6, 7], flaechen: [{ ecken: [[3, 0], [8, 0], [4.8, -2.4]], stil: 'sek' }, { ecken: [[3, 4], [8, 4], [4.8, 6.4]], stil: 'sek' }], strecken: [{ von: [0, 0], nach: [12, 0] }, { von: [12, 0], nach: [12, 4], n: 'h' }, { von: [12, 4], nach: [0, 4] }, { von: [0, 4], nach: [0, 0] }, { von: [3, 0], nach: [3, 4], stil: 'hilf' }, { von: [8, 0], nach: [8, 4], stil: 'hilf' }, { von: [3, 0], nach: [4.8, -2.4] }, { von: [4.8, -2.4], nach: [8, 0] }, { von: [3, 4], nach: [4.8, 6.4] }, { von: [4.8, 6.4], nach: [8, 4] }], texte: [{ p: [5.5, 2], n: 'M', lage: 'm' }, { p: [5.3, -0.9], n: 'G', lage: 'm' }, { p: [5.3, 4.9], n: 'G', lage: 'm' }] },
        alt: t('Netz eines Dreiecksprismas: in der Mitte der Mantel M aus drei Rechtecken mit der Breite h, oben und unten je ein Dreieck G.', 'Desarrollo de un prisma triangular: en el centro, la superficie lateral M formada por tres rectángulos de ancho h; arriba y abajo, un triángulo G.', 'Net of a triangular prism: in the middle the lateral surface M made of three rectangles of width h, with a triangle G at the top and at the bottom.') },
      r`$$V=G\mul h$$`, r`$$M=u\mul h$$`, r`$$O=2\mul G+M$$`,
      t(r`$G$ ist die Grundfläche, $M$ der Mantel, $O$ die Oberfläche und $V$ das Volumen.`, r`$G$ es el área de la base, $M$ el área lateral, $O$ el área total y $V$ el volumen.`, r`$G$ is the area of the base, $M$ the lateral area, $O$ the surface area and $V$ the volume.`),
    ] },
    { titel: t('Einheiten und Masse', 'Unidades y masa', 'Units and mass'), text: [
      t(r`$1$ Liter ist $1$ dm³, also $1000$ cm³. Ein Kubikmeter hat $1000$ Liter. Die Masse bekommst du mit der Dichte: Masse = Dichte mal Volumen.`, r`$1$ litro es $1$ dm³, es decir, $1000$ cm³. Un metro cúbico tiene $1000$ litros. La masa se obtiene con la densidad: masa = densidad por volumen.`, r`$1$ litre is $1$ dm³, which is $1000$ cm³. One cubic metre is $1000$ litres. You get the mass from the density: mass = density times volume.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Eine Sitzbank aus Schaumstoff ist $150$ cm lang. Links und rechts sieht man gleiche Trapeze: oben $40$ cm breit, unten $70$ cm, $20$ cm hoch, die schrägen Seiten $25$ cm. Wie viel Stoff braucht man, um sie ganz zu beziehen? Wie schwer ist sie, wenn $1$ dm³ Schaumstoff $30$ g wiegt?`, r`Un banco de espuma mide $150$ cm de largo. A la izquierda y a la derecha se ven trapecios iguales: $40$ cm de ancho arriba, $70$ cm abajo, $20$ cm de alto y lados inclinados de $25$ cm. ¿Cuánta tela hace falta para forrarlo por completo? ¿Cuánto pesa si $1$ dm³ de espuma pesa $30$ g?`, r`A foam bench is $150$ cm long. On the left and right you see identical trapeziums: $40$ cm wide at the top, $70$ cm at the bottom, $20$ cm high, with sloping sides of $25$ cm. How much fabric is needed to cover it completely? How heavy is it if $1$ dm³ of foam weighs $30$ g?`)],
    schritte: [
      s(t('Grundfläche', 'Base', 'Base'), t('Die gleichen Vielecke sind die Trapeze:', 'Los polígonos iguales son los trapecios:', 'The identical polygons are the trapeziums:'), r`$$G=\frac{40+70}{2}\mal20=1100$$`),
      s(t('Mantel', 'Área lateral', 'Lateral area'), t('Oben, unten und zwei schräge Flächen, alle gleich lang:', 'Arriba, abajo y dos caras inclinadas, todas igual de largas:', 'Top, bottom and two sloping faces, all of the same length:'), r`$$u=40+70+2\mal25=160$$`, r`$$M=160\mal150=24000$$`),
      s(t('Stoff', 'Tela', 'Fabric'), r`$$O=2\mal1100+24000=26200$$`),
      s(t('Masse', 'Masa', 'Mass'), r`$$V=1100\mal150=165000$$`, t(r`Das sind cm³, also $165$ dm³. Jeder wiegt $30$ g:`, r`Son cm³, es decir, $165$ dm³. Cada uno pesa $30$ g:`, r`These are cm³, so $165$ dm³. Each one weighs $30$ g:`), r`$$165\mal30=4950$$`),
    ],
    bild: { figur: { x: [-10, 80], y: [-7, 27], flaechen: [{ ecken: BANK }], strecken: [{ von: [0, 0], nach: [70, 0], mass: 70, einheit: 'cm' }, { von: [70, 0], nach: [55, 20], mass: 25, einheit: 'cm' }, { von: [55, 20], nach: [15, 20], mass: 40, einheit: 'cm' }, { von: [15, 20], nach: [0, 0] }, { von: [35, 0], nach: [35, 20], mass: 20, einheit: 'cm', stil: 'hilf' }], winkel: [{ m: [35, 0], von: 0, bis: 90, recht: true }] },
      alt: t('Trapez: oben 40 cm, unten 70 cm, Höhe 20 cm, schräge Seite 25 cm.', 'Trapecio: arriba 40 cm, abajo 70 cm, altura 20 cm, lado inclinado 25 cm.', 'Trapezium: 40 cm at the top, 70 cm at the bottom, height 20 cm, sloping side 25 cm.') },
    antwort: t(r`Man braucht $26200$ cm² Stoff, das sind $2.62$ m². Die Bank wiegt $4950$ g, also fast $5$ kg.`, r`Hacen falta $26200$ cm² de tela, es decir, $2.62$ m². El banco pesa $4950$ g, casi $5$ kg.`, r`You need $26200$ cm² of fabric, which is $2.62$ m². The bench weighs $4950$ g, almost $5$ kg.`),
  },
  fehler: [
    { titel: t('Die Unterseite für die Grundfläche halten', 'Tomar la cara de abajo como base', 'Taking the underside as the base'), text: [t('Die Grundfläche ist das Vieleck, das zweimal vorkommt. Bei der Sitzbank steht sie senkrecht.', 'La base es el polígono que aparece dos veces. En el banco está en vertical.', 'The base is the polygon that appears twice. For the foam bench it stands upright.')] },
    { titel: t('Zwei verschiedene Höhen', 'Dos alturas distintas', 'Two different heights'), text: [t(r`Ein Dreieck oder Trapez hat eine eigene Höhe. Sie gehört in die Formel für $G$. Die Höhe $h$ des Prismas kommt erst danach.`, r`Un triángulo o un trapecio tiene su propia altura. Esa va en la fórmula de $G$. La altura $h$ del prisma viene después.`, r`A triangle or trapezium has a height of its own. That one belongs in the formula for $G$. The height $h$ of the prism comes afterwards.`)] },
    { titel: t('Falsch umgerechnet', 'Conversión equivocada', 'Wrong conversion'), text: [t(r`$1$ m² sind $10000$ cm², nicht $100$ cm². $1$ dm³ sind $1000$ cm³.`, r`$1$ m² son $10000$ cm², no $100$ cm². $1$ dm³ son $1000$ cm³.`, r`$1$ m² is $10000$ cm², not $100$ cm². $1$ dm³ is $1000$ cm³.`)] },
  ],
  aufgaben: [
    { id: 'ecken-kanten', niveau: 1, punkte: 4, rechner: false,
      titel: t('Ecken, Kanten, Flächen', 'Vértices, aristas y caras', 'Corners, edges, faces'),
      aufgabe: [t('Ein Prisma hat ein Fünfeck als Grundfläche. Stell es dir vor und zähle.', 'Un prisma tiene un pentágono como base. Imagínalo y cuenta.', 'A prism has a pentagon as its base. Imagine it and count.')],
      felder: [
        zahl(t('Ecken', 'Vértices', 'Corners'), 10, () => new Set([0, 1].flatMap((z) => vieleck(5, 1).map((p) => `${p.map((v) => v.toFixed(6))} ${z}`))).size),
        zahl(t('Kanten', 'Aristas', 'Edges'), 15, () => ring(vieleck(5, 1)).length * 2 + vieleck(5, 1).length, { fallen: [[10, t('Es fehlen die Kanten zwischen Grund- und Deckfläche.', 'Faltan las aristas que unen las dos bases.', 'The edges between the base and the top are missing.'), () => 2 * 5]] }),
        zahl(t('Flächen', 'Caras', 'Faces'), 7, () => ring(vieleck(5, 1)).length + 2, { fallen: [[5, t('Zähle Grund- und Deckfläche mit.', 'Cuenta también las dos bases.', 'Count the base and the top as well.'), () => ring(vieleck(5, 1)).length]] }),
        zahl(t(r`Ein anderes Prisma hat $24$ Kanten. Wie viele Ecken hat seine Grundfläche?`, r`Otro prisma tiene $24$ aristas. ¿Cuántos vértices tiene su base?`, r`Another prism has $24$ edges. How many corners does its base have?`), 8, () => { let n = 3; while (ring(vieleck(n, 1)).length * 2 + n !== 24) n++; return n; }, { fallen: [[12, t('Teile durch drei: Es gibt Kanten unten, oben und dazwischen.', 'Divide entre tres: hay aristas abajo, arriba y entre las bases.', 'Divide by three: there are edges at the bottom, at the top and in between.'), () => 24 / 2]] }),
      ],
      tipp: t('Zähle getrennt: unten, oben und dazwischen.', 'Cuenta por separado: abajo, arriba y entre las bases.', 'Count separately: at the bottom, at the top and in between.'),
      schritte: [
        s(t('Ecken', 'Vértices', 'Corners'), r`$$5+5=10$$`),
        s(t('Kanten', 'Aristas', 'Edges'), r`$$5+5+5=15$$`),
        s(t('Flächen', 'Caras', 'Faces'), r`$$5+2=7$$`),
        s(t('Rückwärts', 'Al revés', 'Backwards'), r`$$24\geteilt3=8$$`, t('Die Grundfläche ist ein Achteck.', 'La base es un octágono.', 'The base is an octagon.')),
      ] },
    { id: 'tuerkeil', niveau: 1, punkte: 4, rechner: false,
      titel: t('Ein Keil für die Tür', 'Una cuña para la puerta', 'A wedge for the door'),
      aufgabe: [t(r`Ein Türkeil aus Holz ist ein Prisma. Seine Grundfläche ist das rechtwinklige Dreieck im Bild. Die schräge Seite $s$ ist $12.5$ cm lang, der Keil ist $4$ cm breit.`, r`Una cuña de madera para la puerta es un prisma. Su base es el triángulo rectángulo de la figura. El lado inclinado $s$ mide $12.5$ cm y la cuña tiene $4$ cm de ancho.`, r`A wooden door wedge is a prism. Its base is the right-angled triangle in the picture. The sloping side $s$ is $12.5$ cm long, and the wedge is $4$ cm wide.`),
        { figur: { x: [-2.4, 13], y: [-1.6, 4.6], flaechen: [{ ecken: KEIL }], strecken: [{ von: [0, 0], nach: [12, 0], mass: 12, einheit: 'cm' }, { von: [12, 0], nach: [0, 3.5], n: 's', seite: 1 }, { von: [0, 3.5], nach: [0, 0], mass: 3.5, einheit: 'cm', seite: 1 }], winkel: [{ m: [0, 0], von: 0, bis: 90, recht: true }] },
          alt: t('Rechtwinkliges Dreieck mit den Katheten 12 cm und 3,5 cm. Die schräge Seite heißt s.', 'Triángulo rectángulo con catetos de 12 cm y 3,5 cm. El lado inclinado se llama s.', 'Right-angled triangle with shorter sides of 12 cm and 3.5 cm. The sloping side is called s.') }],
      felder: [
        zahl(t('Grundfläche', 'Área de la base', 'Area of the base'), 21, () => prisma(KEIL, 4).G, { einheit: 'cm²', fallen: [[42, t('Das ist das ganze Rechteck. Ein Dreieck ist nur halb so groß.', 'Ese es el rectángulo completo. El triángulo es la mitad.', 'That is the whole rectangle. A triangle is only half of it.'), () => 12 * 3.5]] }),
        zahl(t('Volumen', 'Volumen', 'Volume'), 84, () => prisma(KEIL, 4).V, { einheit: 'cm³' }),
        zahl(t('Oberfläche', 'Área total', 'Surface area'), 154, () => prisma(KEIL, 4).O, { einheit: 'cm²', fallen: [[133, t('Es gibt zwei Dreiecke, vorn und hinten.', 'Hay dos triángulos, delante y detrás.', 'There are two triangles, front and back.'), () => 21 + 112], [112, t('Das ist nur der Mantel.', 'Esa es solo el área lateral.', 'That is only the lateral area.'), () => prisma(KEIL, 4).M]] }),
      ],
      tipp: t(r`Der Mantel ist ein Rechteck mit der Länge $12+3.5+12.5$ und der Breite $4$.`, r`La superficie lateral es un rectángulo de largo $12+3.5+12.5$ y ancho $4$.`, r`The lateral surface is a rectangle of length $12+3.5+12.5$ and width $4$.`),
      schritte: [
        s(t('Grundfläche', 'Base', 'Base'), r`$$G=\frac{12\mal3.5}{2}=21$$`),
        s(t('Volumen', 'Volumen', 'Volume'), r`$$V=21\mal4=84$$`),
        s(t('Mantel', 'Área lateral', 'Lateral area'), r`$$M=(12+3.5+12.5)\mal4=112$$`),
        s(t('Oberfläche', 'Área total', 'Surface area'), r`$$O=2\mal21+112=154$$`),
      ] },
    { id: 'netz-lesen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Vom Netz zum Körper', 'Del desarrollo al cuerpo', 'From the net to the solid'),
      aufgabe: [t('Das Netz wird zu einem Prisma gefaltet. Alle nötigen Längen stehen im Bild.', 'El desarrollo se pliega y forma un prisma. En la figura están todas las longitudes necesarias.', 'The net is folded into a prism. All the lengths you need are in the picture.'),
        { figur: { x: [-20, 40], y: [-17, 27], flaechen: [{ ecken: [[0, 0], [16, 0], [8, -15]], stil: 'sek' }, { ecken: [[0, 10], [16, 10], [8, 25]], stil: 'sek' }], strecken: [{ von: [-17, 0], nach: [33, 0] }, { von: [33, 0], nach: [33, 10], mass: 10, einheit: 'cm', seite: -1 }, { von: [33, 10], nach: [-17, 10] }, { von: [-17, 10], nach: [-17, 0] }, { von: [0, 0], nach: [0, 10], stil: 'hilf' }, { von: [16, 0], nach: [16, 10], stil: 'hilf' }, { von: [0, 0], nach: [8, -15] }, { von: [8, -15], nach: [16, 0], mass: 17, einheit: 'cm' }, { von: [0, 10], nach: [8, 25] }, { von: [8, 25], nach: [16, 10] }, { von: [16, 10], nach: [0, 10], mass: 16, einheit: 'cm', seite: -1 }, { von: [8, 10], nach: [8, 25], stil: 'hilf' }, { von: [-2, 25], nach: [-2, 10], mass: 15, einheit: 'cm', stil: 'grau' }], winkel: [{ m: [8, 10], von: 0, bis: 90, recht: true }] },
          alt: t('Netz: drei nebeneinanderliegende Rechtecke mit der Breite 10 cm. Am mittleren hängen oben und unten gleichschenklige Dreiecke mit Grundseite 16 cm, Schenkeln 17 cm und Höhe 15 cm.', 'Desarrollo: tres rectángulos contiguos de 10 cm de ancho. En el del centro hay arriba y abajo triángulos isósceles de base 16 cm, lados iguales de 17 cm y altura 15 cm.', 'Net: three rectangles side by side, each 10 cm wide. Isosceles triangles with base 16 cm, equal sides 17 cm and height 15 cm are attached above and below the middle one.') }],
      felder: [
        zahl(t('Volumen', 'Volumen', 'Volume'), 1200, () => prisma(NETZ, 10).V, { einheit: 'cm³', fallen: [[1360, t(r`Die Höhe des Dreiecks ist $15$ cm, nicht $17$ cm.`, r`La altura del triángulo es $15$ cm, no $17$ cm.`, r`The height of the triangle is $15$ cm, not $17$ cm.`), () => ((16 * 17) / 2) * 10], [2400, t('Beim Dreieck musst du noch halbieren.', 'En el triángulo falta dividir entre dos.', 'For the triangle, you still have to halve.'), () => 16 * 15 * 10]] }),
        zahl(t('Länge des großen Rechtecks (alle drei zusammen)', 'Largo del rectángulo grande (los tres juntos)', 'Length of the large rectangle (all three together)'), 50, () => umfang(NETZ), { einheit: 'cm', fallen: [[48, t(r`Die äußeren Rechtecke gehören zu den Seiten mit $17$ cm.`, r`Los rectángulos de los extremos corresponden a los lados de $17$ cm.`, r`The outer rectangles belong to the sides of $17$ cm.`), () => 3 * 16]] }),
        zahl(t('Oberfläche', 'Área total', 'Surface area'), 740, () => prisma(NETZ, 10).O, { einheit: 'cm²' }),
      ],
      tipp: t('Beim Falten treffen die äußeren Rechtecke auf die schrägen Seiten der Dreiecke.', 'Al plegar, los rectángulos de los extremos se unen con los lados inclinados de los triángulos.', 'When you fold the net, the outer rectangles meet the sloping sides of the triangles.'),
      schritte: [
        s(t('Dreieck', 'Triángulo', 'Triangle'), r`$$G=\frac{16\mal15}{2}=120$$`),
        s(t('Volumen', 'Volumen', 'Volume'), r`$$V=120\mal10=1200$$`),
        s(t('Mantel', 'Área lateral', 'Lateral area'), r`$$u=17+16+17=50$$`, r`$$M=50\mal10=500$$`),
        s(t('Oberfläche', 'Área total', 'Surface area'), r`$$O=2\mal120+500=740$$`),
      ] },
    { id: 'gewaechshaus', niveau: 2, punkte: 5, rechner: true,
      titel: t('Glas für das Gewächshaus', 'Vidrio para el invernadero', 'Glass for the greenhouse'),
      aufgabe: [t(r`Ein Gewächshaus ist $4$ m lang. Das Bild zeigt die Vorderseite. Wände, Dach, Vorder- und Rückseite sind aus Glas, der Boden nicht.`, r`Un invernadero mide $4$ m de largo. La figura muestra la parte delantera. Las paredes, el techo y las partes delantera y trasera son de vidrio; el suelo, no.`, r`A greenhouse is $4$ m long. The picture shows the front. The walls, the roof, the front and the back are made of glass, but not the floor.`),
        { figur: { x: [-1, 3.4], y: [-0.4, 2.7], flaechen: [{ ecken: HAUS }], strecken: [{ von: [0, 0], nach: [2.4, 0], mass: 2.4, einheit: 'm' }, { von: [2.4, 0], nach: [2.4, 1.8], mass: 1.8, einheit: 'm' }, { von: [2.4, 1.8], nach: [1.2, 2.3], mass: 1.3, einheit: 'm' }, { von: [1.2, 2.3], nach: [0, 1.8] }, { von: [0, 1.8], nach: [0, 0] }, { von: [0, 1.8], nach: [2.4, 1.8], stil: 'hilf' }, { von: [1.2, 1.8], nach: [1.2, 2.3], stil: 'hilf' }, { von: [-0.15, 2.3], nach: [-0.15, 1.8], mass: 0.5, einheit: 'm', stil: 'grau' }], winkel: [{ m: [1.2, 1.8], von: 90, bis: 180, recht: true }] },
          alt: t('Vorderseite: ein Rechteck, 2,4 m breit und 1,8 m hoch, darüber ein Dreieck mit der Höhe 0,5 m und Dachschrägen von 1,3 m.', 'Parte delantera: un rectángulo de 2,4 m de ancho y 1,8 m de alto y, encima, un triángulo de 0,5 m de altura con lados inclinados de 1,3 m.', 'Front: a rectangle 2.4 m wide and 1.8 m high, with a triangle on top that is 0.5 m high and has sloping sides of 1.3 m.') }],
      felder: [
        zahl(t('Fläche der Vorderseite', 'Área de la parte delantera', 'Area of the front'), 4.92, () => flaeche(HAUS), { einheit: 'm²', fallen: [[5.52, t('Das Dreieck ist halb so groß wie ein Rechteck mit denselben Maßen.', 'El triángulo es la mitad de un rectángulo con las mismas medidas.', 'The triangle is half as large as a rectangle with the same measurements.'), () => 2.4 * 1.8 + 2.4 * 0.5]] }),
        zahl(t('Rauminhalt', 'Volumen', 'Volume'), 19.68, () => prisma(HAUS, 4).V, { einheit: 'm³' }),
        zahl(t('Glasfläche insgesamt', 'Área total de vidrio', 'Total area of glass'), 34.64, () => prisma(HAUS, 4).O - 2.4 * 4, { einheit: 'm²', fallen: [[44.24, t('Der Boden ist nicht aus Glas.', 'El suelo no es de vidrio.', 'The floor is not made of glass.'), () => prisma(HAUS, 4).O], [29.72, t('Vorder- und Rückseite zählen beide.', 'Cuentan tanto la parte delantera como la trasera.', 'The front and the back both count.'), () => 4.92 + 24.8]] }),
      ],
      tipp: t('Zerlege die Vorderseite in ein Rechteck und ein Dreieck.', 'Divide la parte delantera en un rectángulo y un triángulo.', 'Split the front into a rectangle and a triangle.'),
      schritte: [
        s(t('Vorderseite', 'Parte delantera', 'Front'), r`$$2.4\mal1.8+\frac{2.4\mal0.5}{2}=4.92$$`),
        s(t('Rauminhalt', 'Volumen', 'Volume'), r`$$V=4.92\mal4=19.68$$`),
        s(t('Wände und Dach', 'Paredes y techo', 'Walls and roof'), t('Umfang ohne die Bodenkante:', 'Perímetro sin el lado del suelo:', 'Perimeter without the floor edge:'), r`$$2\mal1.8+2\mal1.3=6.2$$`, r`$$6.2\mal4=24.8$$`),
        s(t('Mit Vorder- und Rückseite', 'Con las partes delantera y trasera', 'With front and back'), r`$$24.8+2\mal4.92=34.64$$`),
      ] },
    { id: 'vase', niveau: 3, punkte: 5, rechner: true,
      titel: t('Eine Vase mit Rautenboden', 'Un florero con base de rombo', 'A vase with a rhombus base'),
      aufgabe: [t(r`Eine Glasvase ist innen ein $25$ cm hohes Prisma. Die Grundfläche ist eine Raute mit den Diagonalen $16$ cm und $12$ cm.`, r`Por dentro, un florero de vidrio es un prisma de $25$ cm de alto. Su base es un rombo con diagonales de $16$ cm y $12$ cm.`, r`The inside of a glass vase is a prism $25$ cm high. The base is a rhombus with diagonals of $16$ cm and $12$ cm.`)],
      felder: [
        zahl(t('Seitenlänge der Raute', 'Lado del rombo', 'Side of the rhombus'), 10, () => umfang(VASE) / 4, { einheit: 'cm', fallen: [[20, t('Die Diagonalen halbieren sich. Nimm die beiden Hälften als Katheten.', 'Las diagonales se cortan por la mitad. Usa las dos mitades como catetos.', 'The diagonals cut each other in half. Use the two halves as the shorter sides.'), () => Math.hypot(16, 12)]] }),
        zahl(t('Wie groß ist die innere Glasfläche (Boden und Wände, oben offen)?', '¿Cuánto mide el área interior de vidrio (fondo y paredes, abierta arriba)?', 'What is the inner area of glass (bottom and walls, open at the top)?'), 1096, () => prisma(VASE, 25).M + flaeche(VASE), { einheit: 'cm²', fallen: [[1192, t('Oben ist die Vase offen. Zähle die Raute nur einmal.', 'El florero está abierto por arriba. Cuenta el rombo una sola vez.', 'The vase is open at the top. Count the rhombus only once.'), () => prisma(VASE, 25).O]] }),
        zahl(t('Die Vase ist zu drei Vierteln mit Wasser gefüllt. Wie viele Liter sind das?', 'El florero está lleno de agua hasta tres cuartos. ¿Cuántos litros son?', 'The vase is three quarters full of water. How many litres is that?'), 1.8, () => prisma(VASE, 25 * 0.75).V / 1000, { einheit: 'l', fallen: [[3.6, t('Das wäre ein Rechteck als Boden. Die Raute ist halb so groß.', 'Eso sería con una base rectangular. El rombo es la mitad.', 'That would be a rectangular base. The rhombus is half as large.'), () => (16 * 12 * 25 * 0.75) / 1000], [2.4, t('So viel passt in die volle Vase.', 'Eso cabe en el florero lleno.', 'That is how much the full vase holds.'), () => prisma(VASE, 25).V / 1000]] }),
      ],
      tipp: t('Zeichne die Raute mit ihren Diagonalen. Sie zerlegen die Raute in vier gleiche rechtwinklige Dreiecke.', 'Dibuja el rombo con sus diagonales. Lo dividen en cuatro triángulos rectángulos iguales.', 'Draw the rhombus with its diagonals. They split it into four identical right-angled triangles.'),
      schritte: [
        s(t('Seite der Raute', 'Lado del rombo', 'Side of the rhombus'), t(r`Die halben Diagonalen sind $8$ cm und $6$ cm lang:`, r`Las mitades de las diagonales miden $8$ cm y $6$ cm:`, r`Half the diagonals are $8$ cm and $6$ cm long:`), r`$$\sqrt{8^2+6^2}=\sqrt{100}=10$$`),
        s(t('Grundfläche', 'Base', 'Base'), r`$$G=\frac{16\mal12}{2}=96$$`),
        s(t('Glas', 'Vidrio', 'Glass'), t('Vier Wände und ein Boden:', 'Cuatro paredes y un fondo:', 'Four walls and one bottom:'), r`$$4\mal10\mal25+96=1096$$`),
        s(t('Wasser', 'Agua', 'Water'), r`$$V=96\mal25=2400$$`, r`$$0.75\mal2400=1800$$`, t(r`Das sind cm³, also $1.8$ Liter.`, r`Son cm³, es decir, $1.8$ litros.`, r`These are cm³, so $1.8$ litres.`)),
      ] },
    { id: 'pflasterstein', niveau: 3, punkte: 5, rechner: true,
      titel: t('Ein sechseckiger Pflasterstein', 'Un adoquín hexagonal', 'A hexagonal paving stone'),
      aufgabe: [t(r`Ein Pflasterstein aus Beton ist $8$ cm dick. Von oben gesehen ist er ein regelmäßiges Sechseck, jede Seite ist $9$ cm lang. Die Linien von der Mitte zu den Ecken zerlegen es in gleichseitige Dreiecke. $1$ cm³ Beton wiegt $2.4$ g.`, r`Un adoquín de concreto tiene $8$ cm de grosor. Visto desde arriba es un hexágono regular y cada lado mide $9$ cm. Las líneas del centro a los vértices lo dividen en triángulos equiláteros. $1$ cm³ de concreto pesa $2.4$ g.`, r`A concrete paving stone is $8$ cm thick. Seen from above it is a regular hexagon, and each side is $9$ cm long. The lines from the centre to the corners split it into equilateral triangles. $1$ cm³ of concrete weighs $2.4$ g.`),
        { figur: { x: [-12, 12], y: [-10.2, 9], flaechen: [{ ecken: [[0, 0], STEIN[4], STEIN[5]] }], strecken: [...ring(STEIN).map((q, i) => (i === 4 ? { ...q, mass: 9, einheit: 'cm' } : q)), ...STEIN.map((p) => ({ von: [0, 0], nach: p, stil: 'hilf' })), { von: [0, 0], nach: [0, -4.5 * Math.sqrt(3)], n: 'x', stil: 'sek', seite: -1 }], winkel: [{ m: [0, -4.5 * Math.sqrt(3)], von: 0, bis: 90, recht: true }] },
          alt: t('Regelmäßiges Sechseck mit der Seitenlänge 9 cm, in sechs gleichseitige Dreiecke zerlegt. In einem davon ist die Höhe x eingezeichnet.', 'Hexágono regular de 9 cm de lado, dividido en seis triángulos equiláteros. En uno está dibujada la altura x.', 'Regular hexagon with side length 9 cm, divided into six equilateral triangles. The height x is drawn in one of them.') }],
      felder: [
        zahl(t(r`Höhe $x$ eines der Dreiecke (zwei Nachkommastellen)`, r`Altura $x$ de uno de los triángulos (dos decimales)`, r`Height $x$ of one of the triangles (two decimal places)`), 7.79, () => -Math.min(...STEIN.map((p) => p[1])), { tol: 0.006, einheit: 'cm', fallen: [[9, t('Die Höhe ist kürzer als die Seite.', 'La altura es más corta que el lado.', 'The height is shorter than the side.')], [10.06, t(r`$9$ cm ist hier die Hypotenuse: subtrahieren.`, r`$9$ cm es aquí la hipotenusa: hay que restar.`, r`Here $9$ cm is the hypotenuse: subtract.`), () => Math.hypot(9, 4.5)]] }),
        zahl(t('Grundfläche (eine Nachkommastelle)', 'Área de la base (un decimal)', 'Area of the base (one decimal place)'), 210.4, () => flaeche(STEIN), { tol: 0.06, einheit: 'cm²' }),
        zahl(t('Masse eines Steins in Kilogramm (eine Nachkommastelle)', 'Masa de un adoquín en kilogramos (un decimal)', 'Mass of one stone in kilograms (one decimal place)'), 4, () => (prisma(STEIN, 8).V * 2.4) / 1000, { tol: 0.06, einheit: 'kg' }),
      ],
      tipp: t(r`Die Höhe teilt die Grundseite in zwei Stücke von $4.5$ cm. Dann hilft Pythagoras.`, r`La altura divide la base del triángulo en dos partes de $4.5$ cm. Después ayuda Pitágoras.`, r`The height splits the side into two pieces of $4.5$ cm. Then use Pythagoras.`),
      schritte: [
        s(t('Höhe des Dreiecks', 'Altura del triángulo', 'Height of the triangle'), r`$$\begin{aligned}x&=\sqrt{9^2-4.5^2}\\&=\sqrt{60.75}\approx7.79\end{aligned}$$`),
        s(t('Sechseck', 'Hexágono', 'Hexagon'), r`$$G=6\mal\frac{9\mal\sqrt{60.75}}{2}\approx210.4$$`),
        s(t('Volumen', 'Volumen', 'Volume'), r`$$V=210.4\mal8\approx1683$$`),
        s(t('Masse', 'Masa', 'Mass'), r`$$1683\mal2.4\approx4039$$`, t(r`Das sind Gramm, also rund $4$ kg.`, r`Son gramos, es decir, unos $4$ kg.`, r`These are grams, so about $4$ kg.`)),
      ] },
  ],
};
