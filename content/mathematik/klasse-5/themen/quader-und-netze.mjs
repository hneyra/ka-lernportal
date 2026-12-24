import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

/** Schrägbild: x nach rechts, y schräg nach hinten auf die Hälfte verkürzt, z nach oben */
const D = Math.SQRT1_2 / 2, schraeg = ([x, y, z]) => [x + D * y, z + D * y];
const S = (von, nach, stil = 'achse', mehr = {}) => ({ von: schraeg(von), nach: schraeg(nach), stil, ...mehr });
const F = (ecken, stil) => ({ ecken: ecken.map(schraeg), stil });
/** Quader a × b × c an der Stelle o; teile: mit Einheitswürfeln, innen: verdeckte Kanten gestrichelt */
const quader = (a, b, c, { teile = false, innen = false, o = [0, 0, 0] } = {}) => {
  const p = (q) => q.map((v, i) => v + o[i]), l = (u, v, stil) => S(p(u), p(v), stil), n = (m) => Array.from({ length: m + 1 }, (_, i) => i).filter((i) => teile || i === 0 || i === m);
  return { flaechen: [F([[0, 0, 0], [a, 0, 0], [a, 0, c], [0, 0, c]].map(p)), F([[0, 0, c], [a, 0, c], [a, b, c], [0, b, c]].map(p), 'sek'), F([[a, 0, 0], [a, b, 0], [a, b, c], [a, 0, c]].map(p))],
    strecken: [...n(a).flatMap((x) => [l([x, 0, 0], [x, 0, c]), l([x, 0, c], [x, b, c])]), ...n(c).flatMap((z) => [l([0, 0, z], [a, 0, z]), l([a, 0, z], [a, b, z])]), ...n(b).flatMap((y) => [l([0, y, c], [a, y, c]), l([a, y, 0], [a, y, c])]),
      ...(innen ? [l([0, 0, 0], [0, b, 0], 'hilf'), l([0, b, 0], [a, b, 0], 'hilf'), l([0, b, 0], [0, b, c], 'hilf')] : [])] };
};
/** Rechtecke [x, y, Breite, Höhe, Text, stil] als Netz */
const netz = (l) => ({ flaechen: l.map(([x, y, b, h, , stil]) => ({ ecken: [[x, y], [x + b, y], [x + b, y + h], [x, y + h]], stil })),
  strecken: l.flatMap(([x, y, b, h]) => [[x, y, x + b, y], [x + b, y, x + b, y + h], [x + b, y + h, x, y + h], [x, y + h, x, y]].map(([u, v, w, z]) => ({ von: [u, v], nach: [w, z], stil: 'achse' }))),
  texte: l.filter((q) => q[4]).map(([x, y, b, h, n]) => ({ p: [x + b / 2, y + h / 2], n, lage: 'm' })) });
const zu = (rahmen, ...l) => ({ ...rahmen, ...Object.fromEntries(['flaechen', 'strecken', 'texte', 'punkte'].map((k) => [k, l.flatMap((q) => q[k] ?? [])])) });
/** Kantengerüst mit Kugeln an den Ecken: h Würfel übereinander */
const geruest = (h, x = 0) => { const e = [[0, 0], [1, 0], [1, 1], [0, 1]], z = Array.from({ length: h + 1 }, (_, i) => i), q = (p, k) => [p[0] * 2 + x, p[1] * 2, k * 2];
  const strecken = [...z.flatMap((k) => e.map((p, i) => S(q(p, k), q(e[(i + 1) % 4], k), (i === 2 || i === 3) && k < h ? 'hilf' : ''))), ...z.slice(1).flatMap((k) => e.map((p, i) => S(q(p, k - 1), q(p, k), i === 3 ? 'hilf' : '')))];
  return { strecken, punkte: z.flatMap((k) => e.map((p) => ({ p: schraeg(q(p, k)), voll: true }))) }; };
/** Zählt im rundum überzogenen Würfel aus n³ kleinen Würfeln, wie viele genau k überzogene Flächen haben */
const ueberzogen = (n, k) => { let z = 0; for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) for (let c = 0; c < n; c++) if ([a, b, c].flatMap((v) => [v === 0, v === n - 1]).filter(Boolean).length === k) z++; return z; };
/** Teedose 6 × 3 × 2: Deckel und Boden 6 × 3, Streifen ringsum */
const DOSE = [[2, 0, 6, 2, t('vorn', 'frente', 'front'), 'sek'], [2, 2, 6, 3, t('Boden', 'base', 'base')], [2, 5, 6, 2, t('hinten', 'atrás', 'back'), 'sek'], [2, 7, 6, 3, t('Deckel', 'tapa', 'lid')], [0, 2, 2, 3, undefined, 'grau'], [8, 2, 2, 3, undefined, 'grau']];

export default {
  id: 'quader-und-netze', reihe: 180, bereich: 'flaechen', farbe: 'blau', vorher: ['umfang-und-flaecheninhalt'],
  slug: t('quader-und-netze', 'prismas-y-desarrollos', 'cuboids-and-nets'),
  titel: t('Quader, Würfel und Netze', 'Prismas, cubos y desarrollos', 'Cuboids, cubes and nets'),
  kurz: t(
    'Ecken und Kanten zählen, Schrägbilder und Netze zeichnen, Oberfläche und Volumen berechnen.',
    'Contar vértices y aristas, dibujar en perspectiva y hacer desarrollos, calcular superficie y volumen.',
    'Counting vertices and edges, drawing oblique views and nets, working out surface area and volume.',
  ),
  suche: t(
    'Quader Würfel Körper Ecke Kante Fläche Netz Schrägbild Oberfläche Volumen Rauminhalt Liter Kubikzentimeter Kubikdezimeter Kubikmeter Einheitswürfel',
    'prisma rectangular cubo cuerpo vértice arista cara desarrollo perspectiva superficie volumen litro centímetro cúbico decímetro cúbico metro cúbico cubito',
    'cuboid cube solid vertex edge face net oblique drawing surface area volume litre cubic centimetre cubic decimetre cubic metre unit cube',
  ),
  merke: [
    { titel: t('Der Quader und der Würfel', 'El prisma rectangular y el cubo', 'The cuboid and the cube'), text: [
      { figur: zu({ x: [-1.4, 7], y: [-0.3, 3.5] }, quader(4.4, 3, 2.1, { innen: true })), alt: t('Ein Quader schräg von vorn. Drei verdeckte Kanten sind gestrichelt.', 'Un prisma rectangular visto en perspectiva. Tres aristas ocultas van punteadas.', 'A cuboid seen at an angle. Three hidden edges are dashed.') },
      t(r`Ein Quader hat $8$ Ecken, $12$ Kanten und $6$ Flächen. Je zwei Flächen gegenüber sind gleich. Sind alle Kanten gleich lang, ist es ein Würfel.`, r`Un prisma rectangular tiene $8$ vértices, $12$ aristas y $6$ caras. Las caras opuestas son iguales. Si todas las aristas miden lo mismo, es un cubo.`, r`A cuboid has $8$ vertices, $12$ edges and $6$ faces. Opposite faces are the same. If all the edges are equally long, it is a cube.`),
    ] },
    { titel: t('Ein Schrägbild zeichnen', 'Dibujar en perspectiva', 'Drawing an oblique view'), text: [
      t('Zeichne zuerst die Vorderseite in echter Größe.', 'Dibuja primero la cara de adelante en su tamaño real.', 'First draw the front face in its true size.'),
      t(r`Zeichne die Kanten nach hinten **schräg** ($45°$) und nur **halb so lang**. Auf Karopapier gehst du schräg durch die Kästchen.`, r`Dibuja las aristas hacia atrás **inclinadas** ($45°$) y solo con la **mitad del largo**. En papel cuadriculado vas en diagonal por los cuadritos.`, r`Draw the edges going back at a **slant** ($45°$) and only **half as long**. On squared paper you go diagonally through the squares.`),
      t('Verbinde die Enden. Kanten, die man nicht sieht, werden gestrichelt.', 'Une los extremos. Las aristas que no se ven van punteadas.', 'Join the ends. Edges you cannot see are dashed.'),
    ] },
    { titel: t('Netz und Oberfläche', 'Desarrollo y superficie', 'Net and surface area'), text: [
      t('Schneidest du eine Schachtel auf und klappst sie flach, siehst du ihr **Netz**. Alle Flächen des Netzes zusammen sind die **Oberfläche**.', 'Si cortas una caja y la extiendes, ves su **desarrollo**. Todas sus caras juntas son la **superficie**.', 'If you cut a box open and fold it flat, you see its **net**. All the faces of the net together are the **surface area**.'),
      t(r`Rechne drei verschiedene Flächen aus, addiere sie und verdopple. Bei $4$ cm, $2$ cm und $1$ cm:`, r`Calcula tres caras distintas, súmalas y duplica. Con $4$ cm, $2$ cm y $1$ cm:`, r`Work out three different faces, add them and double. For $4$ cm, $2$ cm and $1$ cm:`), r`$$2\mal(4\mal2+4\mal1+2\mal1)=28$$`,
      t(r`Die Oberfläche ist $28$ cm² groß.`, r`La superficie mide $28$ cm².`, r`The surface area is $28$ cm².`),
    ] },
    { titel: t('Volumen', 'Volumen', 'Volume'), text: [
      { figur: zu({ x: [-1.6, 6.6], y: [-0.2, 3] }, quader(4, 2, 2, { teile: true })), alt: t('Ein Quader aus kleinen Würfeln, 4 breit, 2 tief und 2 hoch.', 'Un prisma de cubitos: 4 de ancho, 2 de fondo y 2 de alto.', 'A cuboid made of small cubes, 4 wide, 2 deep and 2 high.') },
      t(r`Das **Volumen** sagt, wie viele Einheitswürfel hineinpassen. In einer Schicht liegen $4\mal2=8$, zwei Schichten sind $8\mal2=16$. Also: Länge mal Breite mal Höhe.`, r`El **volumen** dice cuántos cubitos caben. En una capa hay $4\mal2=8$; dos capas son $8\mal2=16$. Es decir: largo por ancho por alto.`, r`The **volume** says how many unit cubes fit inside. One layer has $4\mal2=8$, two layers are $8\mal2=16$. So: length times width times height.`),
      t(r`$1$ dm³ ist genau $1$ Liter. $1$ m³ sind $1000$ Liter.`, r`$1$ dm³ es exactamente $1$ litro. $1$ m³ son $1000$ litros.`, r`$1$ dm³ is exactly $1$ litre. $1$ m³ is $1000$ litres.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Ein Katzenklo aus Kunststoff ist innen $5$ dm lang, $4$ dm breit und $2$ dm hoch. Oben ist es offen. Wie viele Liter passen bis zum Rand hinein? Wie viele Quadratdezimeter hat die Innenseite?`, r`Una bandeja de plástico para gatos mide por dentro $5$ dm de largo, $4$ dm de ancho y $2$ dm de alto. Arriba está abierta. ¿Cuántos litros caben hasta el borde? ¿Cuántos decímetros cuadrados tiene por dentro?`, r`A plastic litter tray is $5$ dm long, $4$ dm wide and $2$ dm high on the inside. It is open at the top. How many litres fit in up to the rim? How many square decimetres does the inside have?`)],
    schritte: [
      s(t('Volumen', 'Volumen', 'Volume'), r`$$5\mal4\mal2=40$$`, t(r`$40$ dm³ sind $40$ Liter.`, r`$40$ dm³ son $40$ litros.`, r`$40$ dm³ is $40$ litres.`)),
      s(t('Nur fünf Flächen', 'Solo cinco caras', 'Only five faces'), t('Der Deckel fehlt. Es gibt einen Boden und vier Wände.', 'Falta la tapa. Hay una base y cuatro paredes.', 'There is no lid. There is one base and four walls.'), t(r`Der Boden hat $5\mal4=20$ dm², die langen Wände haben $2\mal5\mal2=20$ dm², die kurzen $2\mal4\mal2=16$ dm².`, r`La base tiene $5\mal4=20$ dm²; las paredes largas, $2\mal5\mal2=20$ dm²; las cortas, $2\mal4\mal2=16$ dm².`, r`The base has $5\mal4=20$ dm², the long walls have $2\mal5\mal2=20$ dm², the short ones $2\mal4\mal2=16$ dm².`), r`$$20+20+16=56$$`),
    ],
    antwort: t(r`Es passen $40$ Liter hinein. Die Innenseite ist $56$ dm² groß.`, r`Caben $40$ litros. Por dentro mide $56$ dm².`, r`It holds $40$ litres. The inside is $56$ dm².`),
  },
  fehler: [
    { titel: t('Nach hinten nicht verkürzt', 'No acortar hacia atrás', 'Not shortening the edges going back'), text: [t(r`Im Schrägbild sind die Kanten nach hinten nur halb so lang. Aus $6$ cm werden $3$ cm.`, r`En perspectiva, las aristas hacia atrás miden solo la mitad. $6$ cm pasan a ser $3$ cm.`, r`In an oblique view the edges going back are only half as long. $6$ cm becomes $3$ cm.`)] },
    { titel: t('Nur drei Flächen gezählt', 'Contar solo tres caras', 'Counting only three faces'), text: [t('Du siehst drei Flächen, aber hinten, unten und links gibt es noch einmal die gleichen. Verdopple am Ende.', 'Ves tres caras, pero atrás, abajo y a la izquierda están otra vez las mismas. Duplica al final.', 'You see three faces, but at the back, bottom and left there are the same ones again. Double at the end.')] },
    { titel: t(r`Mit $100$ statt mit $1000$ gerechnet`, r`Usar $100$ en vez de $1000$`, r`Using $100$ instead of $1000$`), text: [t(r`$1$ dm³ sind $10\mal10\mal10=1000$ cm³. Bei Flächen sind es $100$, bei Körpern $1000$.`, r`$1$ dm³ son $10\mal10\mal10=1000$ cm³. En las áreas son $100$; en los cuerpos, $1000$.`, r`$1$ dm³ is $10\mal10\mal10=1000$ cm³. For areas it is $100$, for solids $1000$.`)] },
  ],
  aufgaben: [
    { id: 'strohhalme', niveau: 1, punkte: 3, rechner: false,
      titel: t('Türme aus Strohhalmen', 'Torres de pajillas', 'Towers made of straws'),
      aufgabe: [t('Fatma baut einen Würfel und einen Turm aus zwei Würfeln. Jede Kante ist ein Strohhalm, jede Ecke eine Knetkugel. Wo sich die beiden Würfel berühren, braucht sie alles nur einmal.', 'Fatma arma un cubo y una torre de dos cubos. Cada arista es una pajilla y cada vértice, una bolita de plastilina. Donde se tocan los dos cubos, todo va una sola vez.', 'Fatma builds a cube and a tower of two cubes. Each edge is a straw, each vertex a ball of clay. Where the two cubes touch, she needs everything only once.'),
        { figur: zu({ x: [-1.2, 7.4], y: [-0.4, 5.1] }, geruest(1), geruest(2, 4)), alt: t('Links das Kantengerüst eines Würfels, rechts zwei Würfel übereinander mit gemeinsamer Zwischenebene. An jeder Ecke sitzt eine Kugel.', 'A la izquierda, el armazón de un cubo; a la derecha, dos cubos uno sobre otro que comparten el piso del medio. En cada vértice hay una bolita.', 'On the left the frame of a cube, on the right two cubes on top of each other sharing the middle level. There is a ball at each vertex.') }],
      felder: [
        zahl(t('Wie viele Strohhalme braucht sie für den Würfel?', '¿Cuántas pajillas necesita para el cubo?', 'How many straws does she need for the cube?'), 12, () => geruest(1).strecken.length, { fallen: [[8, t('Das sind die Knetkugeln.', 'Esas son las bolitas.', 'Those are the balls of clay.'), () => geruest(1).punkte.length], [9, t('Hinten gibt es noch drei verdeckte Kanten.', 'Atrás hay otras tres aristas ocultas.', 'There are three more hidden edges at the back.'), () => 12 - 3]] }),
        zahl(t('Wie viele Knetkugeln braucht sie für den Turm?', '¿Cuántas bolitas necesita para la torre?', 'How many balls of clay does she need for the tower?'), 12, () => geruest(2).punkte.length, { fallen: [[16, t('In der Mitte teilen sich beide Würfel vier Kugeln.', 'En el medio, los dos cubos comparten cuatro bolitas.', 'In the middle both cubes share four balls.'), () => 2 * 8]] }),
        zahl(t('Wie viele Strohhalme braucht sie für den Turm?', '¿Cuántas pajillas necesita para la torre?', 'How many straws does she need for the tower?'), 20, () => geruest(2).strecken.length, { fallen: [[24, t('Die vier Kanten in der Mitte gibt es nur einmal.', 'Las cuatro aristas del medio van una sola vez.', 'The four edges in the middle are only there once.'), () => 2 * 12]] }),
      ],
      tipp: t('Zähl der Reihe nach: unten, in der Mitte, oben und dazwischen.', 'Cuenta en orden: abajo, en el medio, arriba y entre ellos.', 'Count in order: bottom, middle, top and in between.'),
      schritte: [
        s(t('Der Würfel', 'El cubo', 'The cube'), t(r`$4$ Kanten unten, $4$ oben und $4$ dazwischen:`, r`$4$ aristas abajo, $4$ arriba y $4$ entre ellas:`, r`$4$ edges at the bottom, $4$ at the top and $4$ in between:`), r`$$3\mal4=12$$`),
        s(t('Kugeln am Turm', 'Bolitas de la torre', 'Balls on the tower'), t(r`Unten, in der Mitte und oben sind je $4$: $3\mal4=12$.`, r`Abajo, en el medio y arriba hay $4$: $3\mal4=12$.`, r`There are $4$ each at the bottom, middle and top: $3\mal4=12$.`)),
        s(t('Halme am Turm', 'Pajillas de la torre', 'Straws in the tower'), t(r`Der zweite Würfel braucht nur noch $8$ neue Halme.`, r`El segundo cubo necesita solo $8$ pajillas nuevas.`, r`The second cube only needs $8$ new straws.`), r`$$12+8=20$$`),
      ] },
    { id: 'schraegbild', niveau: 1, punkte: 3, rechner: false,
      titel: t('Ein Aquarium im Heft', 'Un acuario en el cuaderno', 'An aquarium in your exercise book'),
      aufgabe: [t(r`Theo hat ein kleines Aquarium als Schrägbild gezeichnet. Im Heft ist es vorn $7$ cm breit und $3$ cm hoch. Die schrägen Kanten nach hinten sind im Heft $2.5$ cm lang.`, r`Theo dibujó un acuario pequeño en perspectiva. En el cuaderno mide $7$ cm de ancho por delante y $3$ cm de alto. Las aristas inclinadas hacia atrás miden $2.5$ cm en el cuaderno.`, r`Theo has drawn a small aquarium as an oblique view. In his exercise book the front is $7$ cm wide and $3$ cm high. The slanting edges going back are $2.5$ cm long in the exercise book.`),
        { figur: zu({ x: [-0.8, 9.6], y: [-0.9, 5] }, quader(7, 5, 3), { strecken: [{ von: [0, 0], nach: [7, 0], mass: 7, einheit: 'cm', stil: 'achse' }, { von: [0, 3], nach: [0, 0], mass: 3, einheit: 'cm', stil: 'achse', seite: -1 }, { von: [7, 0], nach: schraeg([7, 5, 0]), mass: 2.5, einheit: 'cm', stil: 'achse' }] }), alt: t('Schrägbild eines Quaders. Vorn 7 cm breit und 3 cm hoch, die schräge Kante ist 2.5 cm lang.', 'Prisma rectangular en perspectiva. Por delante, 7 cm de ancho y 3 cm de alto; la arista inclinada mide 2.5 cm.', 'Oblique view of a cuboid. The front is 7 cm wide and 3 cm high, the slanting edge is 2.5 cm long.') }],
      felder: [
        zahl(t('Wie viele Zentimeter ist der gezeichnete Quader wirklich tief?', '¿Cuántos centímetros de fondo tiene en realidad el prisma dibujado?', 'How many centimetres deep is the cuboid really?'), 5, () => 2.5 * 2, { einheit: 'cm', fallen: [[2.5, t('So lang ist die Kante nur im Bild. Nach hinten wird halbiert.', 'Eso mide la arista solo en el dibujo. Hacia atrás se toma la mitad.', 'That is only the length in the drawing. Edges going back are halved.'), () => 2.5]] }),
        zahl(t('Wie viele Kanten sieht man nicht? Sie fehlen in Theos Bild.', '¿Cuántas aristas no se ven? Faltan en el dibujo de Theo.', 'How many edges cannot be seen? They are missing in Theo’s drawing.'), 3, () => 12 - 9, { fallen: [[9, t('So viele Kanten sieht man.', 'Esas son las aristas que se ven.', 'That is how many edges can be seen.'), () => 9]] }),
        wahl(t('Welche Fläche zeigt das Bild in ihrer echten Form?', '¿Qué cara muestra el dibujo con su forma real?', 'Which face does the drawing show in its true shape?'), [t('die vordere', 'la de adelante', 'the front'), t('die obere', 'la de arriba', 'the top'), t('die rechte', 'la de la derecha', 'the right-hand side')], 0, 'begriff', { warum: [null, t('Sie ist in echt ein Rechteck, im Bild aber schief.', 'En realidad es un rectángulo, pero en el dibujo sale inclinada.', 'It is really a rectangle, but it slants in the drawing.'), t('Sie ist in echt ein Rechteck, im Bild aber schief.', 'En realidad es un rectángulo, pero en el dibujo sale inclinada.', 'It is really a rectangle, but it slants in the drawing.')] }),
      ],
      tipp: t('Schau oben nach: Wie zeichnet man Kanten, die nach hinten gehen?', 'Mira arriba: ¿cómo se dibujan las aristas que van hacia atrás?', 'Look above: how do you draw edges that go back?'),
      schritte: [
        s(t('Die Tiefe', 'El fondo', 'The depth'), t('Im Bild ist sie halb so lang. Also verdoppeln:', 'En el dibujo mide la mitad. Entonces, duplica:', 'In the drawing it is half as long. So double it:'), r`$$2\mal2.5=5$$`),
        s(t('Verdeckte Kanten', 'Aristas ocultas', 'Hidden edges'), t(r`Man sieht $9$ von $12$ Kanten.`, r`Se ven $9$ de $12$ aristas.`, r`You can see $9$ of the $12$ edges.`), r`$$12-9=3$$`),
        s(t('Echte Form', 'Forma real', 'True shape'), t('Nur die Vorderseite hat im Bild rechte Winkel und die richtigen Längen.', 'Solo la cara de adelante tiene en el dibujo ángulos rectos y las medidas correctas.', 'Only the front face has right angles and the correct lengths in the drawing.')),
      ] },
    { id: 'teedose', niveau: 2, punkte: 4, rechner: false,
      titel: t('Die aufgeschnittene Teedose', 'La lata de té desplegada', 'The tea tin cut open'),
      aufgabe: [t(r`Das ist das Netz einer kleinen Teedose. Sie ist $6$ cm lang, $3$ cm breit und $2$ cm hoch.`, r`Este es el desarrollo de una latita de té. Mide $6$ cm de largo, $3$ cm de ancho y $2$ cm de alto.`, r`This is the net of a small tea tin. It is $6$ cm long, $3$ cm wide and $2$ cm high.`),
        { figur: zu({ x: [-0.3, 10.3], y: [-0.2, 10.2] }, netz(DOSE)), alt: t('Netz aus sechs Rechtecken. Übereinander liegen vorn, Boden, hinten und Deckel. Links und rechts am Boden hängt je ein kleineres Rechteck.', 'Desarrollo de seis rectángulos. En columna están el frente, la base, la parte de atrás y la tapa. A la izquierda y a la derecha de la base hay un rectángulo más pequeño.', 'A net of six rectangles. Front, base, back and lid lie one above the other. A smaller rectangle is attached to the left and right of the base.') }],
      felder: [
        zahl(t('Wie viele Quadratzentimeter hat eines der beiden kleinen Rechtecke an der Seite?', '¿Cuántos centímetros cuadrados tiene uno de los dos rectángulos pequeños de los lados?', 'How many square centimetres does one of the two small rectangles at the side have?'), 6, () => DOSE[4][2] * DOSE[4][3], { einheit: 'cm²', fallen: [[12, t('So groß ist die Vorderseite.', 'Eso mide el frente.', 'That is the size of the front.'), () => 6 * 2]] }),
        zahl(t('Wie groß ist die ganze Oberfläche?', '¿Cuánto mide toda la superficie?', 'How large is the whole surface area?'), 72, () => DOSE.reduce((n, q) => n + q[2] * q[3], 0), { einheit: 'cm²', fallen: [[36, t('Jede Fläche gibt es zweimal.', 'Cada cara aparece dos veces.', 'Each face is there twice.'), () => 6 * 3 + 6 * 2 + 3 * 2]] }),
        zahl(t('Das ganze Netz wird aus einem rechteckigen Stück Karton geschnitten, das so klein wie möglich ist. Wie viele Quadratzentimeter Karton bleiben übrig?', 'Todo el desarrollo se corta de un cartón rectangular lo más pequeño posible. ¿Cuántos centímetros cuadrados de cartón sobran?', 'The whole net is cut from a rectangular piece of card that is as small as possible. How many square centimetres of card are left over?'), 28, () => 10 * 10 - 72, { einheit: 'cm²', fallen: [[100, t('So groß ist der ganze Karton.', 'Eso mide todo el cartón.', 'That is the size of the whole piece of card.'), () => 10 * 10]] }),
      ],
      tipp: t('Schreib die Längen an jedes Rechteck im Netz.', 'Escribe las medidas en cada rectángulo del desarrollo.', 'Write the lengths on each rectangle in the net.'),
      schritte: [
        s(t('Ein kleines Rechteck', 'Un rectángulo pequeño', 'A small rectangle'), r`$$3\mal2=6$$`),
        s(t('Alle sechs Flächen', 'Las seis caras', 'All six faces'), r`$$6\mal3+6\mal2+3\mal2=36$$`, r`$$2\mal36=72$$`),
        s(t('Der Karton', 'El cartón', 'The card'), t(r`Er ist $2+6+2=10$ cm breit und $2+3+2+3=10$ cm hoch.`, r`Mide $2+6+2=10$ cm de ancho y $2+3+2+3=10$ cm de alto.`, r`It is $2+6+2=10$ cm wide and $2+3+2+3=10$ cm high.`), r`$$10\mal10-72=28$$`),
      ] },
    { id: 'hochbeet', niveau: 2, punkte: 4, rechner: false,
      titel: t('Erde für das Hochbeet', 'Tierra para el huerto elevado', 'Soil for the raised bed'),
      aufgabe: [t(r`Ein Hochbeet ist innen $2$ m lang, $1$ m breit und $40$ cm hoch. Es soll ganz mit Erde gefüllt werden.`, r`Un huerto elevado mide por dentro $2$ m de largo, $1$ m de ancho y $40$ cm de alto. Hay que llenarlo de tierra.`, r`A raised bed is $2$ m long, $1$ m wide and $40$ cm high on the inside. It is to be filled completely with soil.`)],
      felder: [
        zahl(t('Wie viele Kubikdezimeter Erde passen hinein?', '¿Cuántos decímetros cúbicos de tierra caben?', 'How many cubic decimetres of soil fit in?'), 800, () => (200 * 100 * 40) / 1000, { einheit: 'dm³', fallen: [[80, t('Meter und Zentimeter wurden gemischt. Schreib alle Längen in dm.', 'Mezclaste metros y centímetros. Escribe todo en dm.', 'Metres and centimetres were mixed. Write all the lengths in dm.'), () => 2 * 1 * 40]] }),
        zahl(t(r`In einem Sack sind $50$ Liter Erde. Wie viele Säcke braucht man?`, r`Un saco tiene $50$ litros de tierra. ¿Cuántos sacos se necesitan?`, r`One bag holds $50$ litres of soil. How many bags are needed?`), 16, () => 800 / 50, {}),
        zahl(t(r`Nach einem Jahr ist die Erde um $5$ cm gesunken. Wie viele Liter muss man nachfüllen?`, r`Después de un año, la tierra bajó $5$ cm. ¿Cuántos litros hay que agregar?`, r`After a year the soil has sunk by $5$ cm. How many litres must be added?`), 100, () => (200 * 100 * 5) / 1000, { einheit: 'l', fallen: [[1000, t(r`$5$ cm sind $0.5$ dm, nicht $5$ dm.`, r`$5$ cm son $0.5$ dm, no $5$ dm.`, r`$5$ cm is $0.5$ dm, not $5$ dm.`), () => 20 * 10 * 5]] }),
      ],
      tipp: t(r`Schreib alles in dm. $1$ dm³ ist $1$ Liter.`, r`Escribe todo en dm. $1$ dm³ es $1$ litro.`, r`Write everything in dm. $1$ dm³ is $1$ litre.`),
      schritte: [
        s(t('Alles in dm', 'Todo en dm', 'Everything in dm'), t(r`$20$ dm, $10$ dm und $4$ dm.`, r`$20$ dm, $10$ dm y $4$ dm.`, r`$20$ dm, $10$ dm and $4$ dm.`), r`$$20\mal10\mal4=800$$`),
        s(t('Die Säcke', 'Los sacos', 'The bags'), t(r`$800$ dm³ sind $800$ Liter.`, r`$800$ dm³ son $800$ litros.`, r`$800$ dm³ is $800$ litres.`), r`$$800\geteilt50=16$$`),
        s(t('Nachfüllen', 'Agregar tierra', 'Topping up'), t(r`Es fehlt eine Schicht von $0.5$ dm.`, r`Falta una capa de $0.5$ dm.`, r`A layer of $0.5$ dm is missing.`), r`$$20\mal10\mal0.5=100$$`),
      ] },
    { id: 'wuerfelschlange', niveau: 2, punkte: 4, rechner: false,
      titel: t('Eine Schlange aus Zentimeterwürfeln', 'Una fila de cubitos', 'A line of centimetre cubes'),
      aufgabe: [t(r`Eine Kiste ist innen $1$ dm lang, breit und hoch. Sie ist randvoll mit kleinen Würfeln. Jeder hat eine Kante von $1$ cm.`, r`Una caja mide por dentro $1$ dm de largo, de ancho y de alto. Está llena de cubitos. Cada uno tiene una arista de $1$ cm.`, r`A box is $1$ dm long, wide and high on the inside. It is completely full of small cubes. Each one has an edge of $1$ cm.`)],
      felder: [
        zahl(t('Wie viele kleine Würfel sind in der Kiste?', '¿Cuántos cubitos hay en la caja?', 'How many small cubes are in the box?'), 1000, () => 10 ** 3, { fallen: [[100, t(r`Das ist nur eine Schicht. Es gibt $10$ Schichten.`, r`Eso es solo una capa. Hay $10$ capas.`, r`That is only one layer. There are $10$ layers.`), () => 10 * 10], [30, t('Länge, Breite und Höhe werden malgenommen, nicht addiert.', 'Largo, ancho y alto se multiplican, no se suman.', 'Length, width and height are multiplied, not added.'), () => 10 + 10 + 10]] }),
        zahl(t('Selma legt alle Würfel in eine lange Reihe. Wie viele Meter lang wird sie?', 'Selma pone todos los cubitos en una fila larga. ¿Cuántos metros mide?', 'Selma lays all the cubes in one long line. How many metres long is it?'), 10, () => (1000 * 1) / 100, { einheit: 'm', fallen: [[1000, t('Das sind Zentimeter.', 'Eso son centímetros.', 'That is centimetres.'), () => 1000]] }),
        zahl(t(r`Aus $27$ der Würfel baut sie einen größeren Würfel. Wie viele Zentimeter ist seine Kante lang?`, r`Con $27$ cubitos arma un cubo más grande. ¿Cuántos centímetros mide su arista?`, r`She builds a larger cube from $27$ of the cubes. How many centimetres long is its edge?`), 3, () => Math.cbrt(27), { einheit: 'cm', fallen: [[9, t(r`$9$ Würfel liegen in einer Schicht. Wie lang ist die Schicht?`, r`En una capa hay $9$ cubitos. ¿Cuánto mide la capa?`, r`There are $9$ cubes in one layer. How long is the layer?`), () => 27 / 3]] }),
      ],
      tipp: t('Überleg: Wie viele liegen in einer Reihe, in einer Schicht, in der ganzen Kiste?', 'Piensa: ¿cuántos hay en una fila, en una capa, en toda la caja?', 'Think: how many are in a row, in a layer, in the whole box?'),
      schritte: [
        s(t('Die Kiste', 'La caja', 'The box'), r`$$10\mal10\mal10=1000$$`),
        s(t('Die Reihe', 'La fila', 'The line'), t(r`$1000$ cm sind $10$ m.`, r`$1000$ cm son $10$ m.`, r`$1000$ cm is $10$ m.`)),
        s(t('Der größere Würfel', 'El cubo más grande', 'The larger cube'), r`$$3\mal3\mal3=27$$`),
      ] },
    { id: 'marzipanwuerfel', niveau: 3, punkte: 5, rechner: false,
      titel: t('Marzipan mit Schokolade', 'Mazapán con chocolate', 'Marzipan with chocolate'),
      aufgabe: [t(r`Kian taucht einen Würfel aus Marzipan in flüssige Schokolade. Als sie fest ist, schneidet er ihn in gleich große kleine Würfel: $3$ in jeder Richtung.`, r`Kian baña un cubo de mazapán en chocolate derretido. Cuando el chocolate está duro, corta el cubo en cubitos iguales: $3$ en cada dirección.`, r`Kian dips a cube of marzipan into melted chocolate. When the chocolate has set, he cuts the cube into small cubes of equal size: $3$ in each direction.`),
        { figur: zu({ x: [-1.7, 5.9], y: [-0.2, 4.2] }, quader(3, 3, 3, { teile: true })), alt: t('Ein Würfel, der in jeder Richtung in 3 kleine Würfel geteilt ist.', 'Un cubo dividido en 3 cubitos en cada dirección.', 'A cube split into 3 small cubes in each direction.') }],
      felder: [
        zahl(t('Fatma mag viel Schokolade. Wie viele kleine Würfel haben an genau drei Seiten Schokolade?', 'A Fatma le gusta mucho el chocolate. ¿Cuántos cubitos tienen chocolate en exactamente tres caras?', 'Fatma likes lots of chocolate. How many small cubes have chocolate on exactly three faces?'), 8, () => ueberzogen(3, 3), { fallen: [[7, t('Eine Ecke ist im Bild verdeckt.', 'En el dibujo hay un vértice que no se ve.', 'One corner is hidden in the picture.'), () => 8 - 1]] }),
        zahl(t('Wie viele haben an genau zwei Seiten Schokolade?', '¿Cuántos tienen chocolate en exactamente dos caras?', 'How many have chocolate on exactly two faces?'), 12, () => ueberzogen(3, 2), { fallen: [[9, t('An drei Kanten kannst du nicht sehen, was dort liegt.', 'Hay tres aristas que no se ven.', 'There are three edges you cannot see.'), () => 12 - 3]] }),
        zahl(t('Ole mag keine Schokolade. Wie viele kleine Würfel kann er essen?', 'A Ole no le gusta el chocolate. ¿Cuántos cubitos puede comer?', 'Ole does not like chocolate. How many small cubes can he eat?'), 1, () => ueberzogen(3, 0), { fallen: [[0, t('Denk an die Mitte im Inneren des Würfels.', 'Piensa en el centro, dentro del cubo.', 'Think of the middle, inside the cube.'), () => 0]] }),
      ],
      tipp: t('Wo liegen die kleinen Würfel: an einer Ecke, an einer Kante, in der Mitte einer Fläche oder ganz innen?', '¿Dónde está cada cubito: en un vértice, en una arista, en el medio de una cara o adentro?', 'Where are the small cubes: at a corner, along an edge, in the middle of a face or right inside?'),
      schritte: [
        s(t('An den Ecken', 'En los vértices', 'At the corners'), t(r`Dort ist an drei Seiten Schokolade. Ein Würfel hat $8$ Ecken.`, r`Ahí hay chocolate en tres caras. Un cubo tiene $8$ vértices.`, r`There is chocolate on three faces there. A cube has $8$ corners.`)),
        s(t('An den Kanten', 'En las aristas', 'Along the edges'), t(r`In der Mitte jeder Kante liegt ein Würfel mit Schokolade an zwei Seiten. Das sind $12$.`, r`En el medio de cada arista hay un cubito con chocolate en dos caras. Son $12$.`, r`In the middle of each edge there is one cube with chocolate on two faces. That is $12$.`)),
        s(t('Ganz innen', 'Adentro', 'Right inside'), t(r`In der Mitte jeder der $6$ Flächen liegt ein Würfel mit Schokolade an einer Seite. Es bleibt $27-8-12-6=1$ übrig.`, r`En el centro de cada una de las $6$ caras hay un cubito con chocolate en una cara. Queda $27-8-12-6=1$.`, r`In the middle of each of the $6$ faces there is a cube with chocolate on one face. That leaves $27-8-12-6=1$.`)),
      ] },
  ],
};
