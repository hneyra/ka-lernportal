import { t, r, s, zahl, koordinaten } from '../../../helfer.mjs';

const alle = (a, b, p) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);
/** Figur aus Kästchen, Zeile für Zeile von oben: ['###.#', '######']. felder zählt die Kästchen, rand die Kästchenlängen außen herum. */
const bild = (zeilen) => { const da = (x, y) => zeilen[zeilen.length - 1 - y]?.[x] === '#', zellen = zeilen.flatMap((z, i) => [...z].flatMap((c, x) => (c === '#' ? [[x, zeilen.length - 1 - i]] : [])));
  const kanten = zellen.flatMap(([x, y]) => [[-1, 0, [x, y], [x, y + 1]], [1, 0, [x + 1, y], [x + 1, y + 1]], [0, -1, [x, y], [x + 1, y]], [0, 1, [x, y + 1], [x + 1, y + 1]]].filter(([a, b]) => !da(x + a, y + b)).map(([, , von, nach]) => ({ von, nach })));
  return { felder: zellen.length, rand: kanten.length, kanten, flaechen: zellen.map(([x, y]) => ({ ecken: [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]] })) }; };
const FISCH = bild(['.###.#', '######', '.###.#']);
const FISCH_TEILE = [bild(['.###.', '#####', '.###.']), bild(['#', '#', '#'])];
/** Eckige Figur aus Eckpunkten (gegen den Uhrzeigersinn): Fläche und Rand */
const inhalt = (e) => Math.abs(e.reduce((n, [x, y], i) => { const [v, w] = e[(i + 1) % e.length]; return n + x * w - v * y; }, 0)) / 2;
const rundum = (e) => e.reduce((n, [x, y], i) => { const [v, w] = e[(i + 1) % e.length]; return n + Math.hypot(v - x, w - y); }, 0);
/** Umriss mit Längen: nur die Seiten in `zeige` (ab 0) sind beschriftet */
const umriss = (e, zeige, seite = 1) => e.map((p, i) => ({ von: p, nach: e[(i + 1) % e.length], ...(zeige.includes(i) ? { mass: Math.hypot(e[(i + 1) % e.length][0] - p[0], e[(i + 1) % e.length][1] - p[1]), einheit: 'm', seite } : {}) }));
const BECKEN = [[0, 0], [10, 0], [10, 7], [7, 7], [7, 4], [3, 4], [3, 7], [0, 7]];

export default {
  id: 'flaeche-und-umfang', reihe: 120, bereich: 'geometrie', farbe: 'ocker', vorher: ['schriftlich-multiplizieren', 'laengen-gewichte-liter'],
  slug: t('flaeche-und-umfang', 'area-y-perimetro', 'area-and-perimeter'),
  titel: t('Fläche und Umfang', 'Área y perímetro', 'Area and perimeter'),
  kurz: t(
    'Kästchen zählen, Rechtecke berechnen und wissen, wann der Rand und wann die Fläche gefragt ist.',
    'Contar cuadritos, calcular rectángulos y saber cuándo se pregunta por el borde y cuándo por el área.',
    'Counting squares, working out rectangles, and knowing when the edge and when the area is wanted.',
  ),
  suche: t(
    'Fläche Flächeninhalt Umfang Rand Rechteck Quadrat Kästchen Länge Breite Quadratmeter Quadratzentimeter Zaun auslegen zerlegen',
    'área superficie perímetro borde rectángulo cuadrado cuadritos largo ancho metro cuadrado centímetro cuadrado cerca descomponer',
    'area surface perimeter edge rectangle square squares length width square metre square centimetre fence split up',
  ),
  merke: [
    { titel: t('Rand oder Inneres?', '¿El borde o lo de adentro?', 'The edge or the inside?'), text: [
      { figur: koordinaten(0, 7, 0, 5, { achsen: false, flaechen: [{ ecken: [[1, 1], [6, 1], [6, 4], [1, 4]] }], strecken: umriss([[1, 1], [6, 1], [6, 4], [1, 4]], []) }), alt: t('Karopapier mit einem Rechteck, 5 Kästchen breit und 3 hoch.', 'Papel cuadriculado con un rectángulo de 5 cuadritos de ancho y 3 de alto.', 'Squared paper with a rectangle, 5 squares wide and 3 high.') },
      t(r`**Umfang** ist der Weg einer Ameise, die einmal am Rand entlangläuft. Hier sind es $16$ Kästchenlängen:`, r`El **perímetro** es el camino de una hormiga que da una vuelta por el borde. Aquí son $16$ lados de cuadrito:`, r`The **perimeter** is the path of an ant walking once around the edge. Here it is $16$ square sides:`), r`$$5+3+5+3=16$$`,
      t(r`**Fläche** ist alles, was du ausmalen kannst: $3$ Reihen mit je $5$ Kästchen.`, r`El **área** es todo lo que puedes colorear: $3$ filas de $5$ cuadritos.`, r`The **area** is everything you can colour in: $3$ rows of $5$ squares.`), r`$$3\mal5=15$$`,
    ] },
    { titel: t('Rechnen statt zählen', 'Calcular en vez de contar', 'Calculating instead of counting'), text: [
      { tabelle: [[t('gesucht', 'se busca', 'wanted'), t('Rechteck', 'rectángulo', 'rectangle'), t('Quadrat', 'cuadrado', 'square')],
        [t('Fläche', 'área', 'area'), t('Länge mal Breite', 'largo por ancho', 'length times width'), t('Seite mal Seite', 'lado por lado', 'side times side')], [t('Umfang', 'perímetro', 'perimeter'), t('Länge plus Breite, dann mal 2', 'largo más ancho, luego por 2', 'length plus width, then times 2'), t('Seite mal 4', 'lado por 4', 'side times 4')]] },
    ] },
    { titel: t('cm oder cm²?', '¿cm o cm²?', 'cm or cm²?'), text: [
      t(r`Der Umfang ist eine **Länge**: cm oder m. Die Fläche misst du mit kleinen **Quadraten**. Ein Quadrat mit $1$ cm langen Seiten heißt $1$ cm² („ein Quadratzentimeter“). Bei Metern sind es m².`, r`El perímetro es una **longitud**: cm o m. El área se mide con pequeños **cuadrados**. Un cuadrado con lados de $1$ cm se llama $1$ cm² («un centímetro cuadrado»). Con metros son m².`, r`The perimeter is a **length**: cm or m. You measure the area with little **squares**. A square with sides of $1$ cm is called $1$ cm² (“one square centimetre”). With metres it is m².`),
    ] },
    { titel: t('Eine Seite fehlt', 'Falta un lado', 'One side is missing'), text: [
      t(r`Ein Rechteck hat $28$ m² Fläche und ist $7$ m lang. Rechne rückwärts: $7$ mal wie viel ist $28$?`, r`Un rectángulo tiene $28$ m² de área y mide $7$ m de largo. Calcula hacia atrás: ¿$7$ por cuánto es $28$?`, r`A rectangle has an area of $28$ m² and is $7$ m long. Work backwards: $7$ times what makes $28$?`), r`$$28\geteilt7=4$$`, t(r`Es ist $4$ m breit.`, r`Mide $4$ m de ancho.`, r`It is $4$ m wide.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Das ist eine Eisbahn. Um den ganzen Rand wird ein Seil mit bunten Fähnchen gespannt. Wie lang ist das Seil? Und wie viel Platz ist auf dem Eis?`, r`Esta es una pista de hielo. Alrededor de todo el borde va una cuerda con banderines de colores. ¿Cuánto mide la cuerda? ¿Y cuánto espacio hay sobre el hielo?`, r`This is an ice rink. A rope with coloured flags is put up all the way round the edge. How long is the rope? And how much space is there on the ice?`),
      { figur: { x: [-1.6, 10.6], y: [-1.2, 7.2], flaechen: [{ ecken: [[0, 0], [9, 0], [9, 6], [5, 6], [5, 2], [0, 2]] }], strecken: umriss([[0, 0], [9, 0], [9, 6], [5, 6], [5, 2], [0, 2]], [0, 1, 2, 5]) }, alt: t('Eine Figur mit einer Stufe. Sie ist unten 9 m breit und rechts 6 m hoch. Oben misst sie 4 m, links 2 m.', 'Una figura con un escalón. Abajo mide 9 m de ancho y a la derecha 6 m de alto. Arriba mide 4 m y a la izquierda 2 m.', 'A shape with a step. It is 9 m wide at the bottom and 6 m high on the right. The top measures 4 m, the left side 2 m.') }],
    schritte: [
      s(t('Die Seiten ohne Zahl', 'Los lados sin número', 'The sides without a number'), r`$$9-4=5$$`, r`$$6-2=4$$`),
      s(t('Einmal außen herum', 'Una vuelta por fuera', 'Once around the outside'), r`$$9+6+4+4+5+2=30$$`),
      s(t('In zwei Rechtecke zerlegen', 'Dividir en dos rectángulos', 'Split into two rectangles'), t('Das untere:', 'El de abajo:', 'The bottom one:'), r`$$9\mal2=18$$`, t('Das obere:', 'El de arriba:', 'The top one:'), r`$$4\mal4=16$$`, r`$$18+16=34$$`),
    ],
    antwort: t(r`Das Seil ist $30$ m lang. Auf dem Eis sind $34$ m² Platz.`, r`La cuerda mide $30$ m. Sobre el hielo hay $34$ m² de espacio.`, r`The rope is $30$ m long. There is $34$ m² of space on the ice.`),
  },
  fehler: [
    { titel: t('Nur zwei Seiten gezählt', 'Contar solo dos lados', 'Counting only two sides'), text: [t(r`Die Ameise muss **ganz** herum. Bei einem Rechteck mit $8$ cm und $3$ cm sind es nicht $11$ cm, sondern $22$ cm.`, r`La hormiga debe dar la vuelta **completa**. En un rectángulo de $8$ cm y $3$ cm no son $11$ cm, sino $22$ cm.`, r`The ant has to go **all** the way round. For a rectangle with $8$ cm and $3$ cm it is not $11$ cm, it is $22$ cm.`)] },
    { titel: t('Zaun und Rasen verwechselt', 'Confundir cerca y césped', 'Mixing up fence and grass'), text: [t('Ein Zaun steht am Rand: Umfang. Rasen wächst überall: Fläche. Zeig zuerst mit dem Finger, was gemeint ist.', 'Una cerca va por el borde: perímetro. El césped crece en todas partes: área. Señala primero con el dedo a qué se refiere.', 'A fence stands on the edge: perimeter. Grass grows everywhere: area. First point with your finger to what is meant.')] },
    { titel: t('Eine Seite übersehen', 'Olvidar un lado', 'Missing a side'), text: [t('Bei Figuren mit vielen Ecken stehen nicht alle Längen da. Zähle die Ecken. Es müssen genauso viele Seiten sein.', 'En las figuras con muchas esquinas no están todas las longitudes. Cuenta las esquinas. Debe haber la misma cantidad de lados.', 'In shapes with many corners not all the lengths are given. Count the corners. There must be just as many sides.')] },
  ],
  aufgaben: [
    { id: 'pixelfisch', niveau: 1, punkte: 3, rechner: false,
      titel: t('Der Pixelfisch', 'El pez de píxeles', 'The pixel fish'),
      aufgabe: [t('Dieser Fisch besteht aus lauter Kästchen.', 'Este pez está hecho de cuadritos.', 'This fish is made of squares.'), { figur: koordinaten(-1, 7, -1, 4, { achsen: false, flaechen: FISCH.flaechen, strecken: FISCH.kanten }), alt: t('Ein Fisch aus Kästchen. In der mittleren Reihe liegen 6 Kästchen. Darüber und darunter liegen je 3 Kästchen für den Bauch und 1 für die Schwanzflosse.', 'Un pez de cuadritos. En la fila del medio hay 6 cuadritos. Arriba y abajo hay 3 para la panza y 1 para la cola.', 'A fish made of squares. There are 6 squares in the middle row. Above and below there are 3 for the belly and 1 for the tail fin.') }],
      felder: [
        zahl(t(r`Denk dir ein Rechteck um den Fisch, $6$ Kästchen breit und $3$ hoch. Wie viele Kästchen davon sind leer?`, r`Imagina un rectángulo alrededor del pez, de $6$ cuadritos de ancho y $3$ de alto. ¿Cuántos de sus cuadritos están vacíos?`, r`Imagine a rectangle around the fish, $6$ squares wide and $3$ high. How many of its squares are empty?`), 4, () => 6 * 3 - FISCH.felder, { fallen: [[14, t('So viele Kästchen hat der Fisch. Gefragt sind die leeren.', 'Esos son los cuadritos del pez. Se pregunta por los vacíos.', 'That is how many squares the fish has. The question is about the empty ones.'), () => FISCH.felder], [2, t('Schau vorn am Maul **und** hinten bei der Schwanzflosse.', 'Mira adelante, en la boca, **y** atrás, junto a la cola.', 'Look at the front near the mouth **and** at the back near the tail fin.'), () => 4 / 2]] }),
        zahl(t('Wie viele Kästchenlängen misst der Rand vom Fisch?', '¿Cuántos lados de cuadrito mide el borde del pez?', 'How many square sides long is the edge of the fish?'), 22, () => FISCH.rand, { fallen: [[18, t('Vor der Schwanzflosse geht der Rand nach innen und wieder heraus. Zähle diese Stücke mit.', 'Antes de la cola el borde va hacia adentro y vuelve a salir. Cuenta también esos tramos.', 'In front of the tail fin the edge goes in and out again. Count those parts too.'), () => 2 * (6 + 3)], [14, t('Das ist die Fläche. Gefragt ist der Weg am Rand.', 'Esa es el área. Se pregunta por el camino del borde.', 'That is the area. The question is about the path along the edge.'), () => FISCH.felder]] }),
        zahl(t('Schnipp! Du schneidest die Schwanzflosse ab. Wie lang sind die Ränder von beiden Teilen zusammen?', '¡Chas! Cortas la cola. ¿Cuánto miden juntos los bordes de las dos partes?', 'Snip! You cut off the tail fin. How long are the edges of both parts together?'), 24, () => FISCH_TEILE[0].rand + FISCH_TEILE[1].rand, { fallen: [[22, t('Wo du schneidest, entsteht neuer Rand.', 'Donde cortas aparece un borde nuevo.', 'Where you cut, there is new edge.'), () => FISCH.rand], [23, t('Der Schnitt gibt an **beiden** Teilen ein neues Stück Rand.', 'El corte da un tramo nuevo de borde en **las dos** partes.', 'The cut gives a new bit of edge on **both** parts.'), () => FISCH.rand + 1]] }),
      ],
      tipp: t('Mach am Rand einen Startpunkt. So zählst du nichts doppelt.', 'Marca un punto de inicio en el borde. Así no cuentas nada dos veces.', 'Mark a starting point on the edge. That way you count nothing twice.'),
      schritte: [
        s(t('Leere Kästchen', 'Cuadritos vacíos', 'Empty squares'), t(r`Das Rechteck hat $18$ Kästchen, der Fisch nur $14$:`, r`El rectángulo tiene $18$ cuadritos y el pez solo $14$:`, r`The rectangle has $18$ squares, the fish only $14$:`), r`$$18-14=4$$`),
        s(t('Der Rand', 'El borde', 'The edge'), t(r`Oben sind $6$ Kästchenlängen, unten auch $6$. Links und rechts sind es je $3$. In jeder Lücke vor der Schwanzflosse kommen $2$ dazu:`, r`Arriba hay $6$ lados y abajo también $6$. A la izquierda y a la derecha hay $3$. En cada hueco antes de la cola se suman $2$:`, r`There are $6$ sides along the top and $6$ along the bottom. On the left and right there are $3$ each. Each gap in front of the tail fin adds $2$ more:`), r`$$6+6+3+3+2+2=22$$`),
        s(t('Nach dem Schnitt', 'Después del corte', 'After the cut'), t(r`Der Schnitt ist $1$ Kästchen lang. Jeder Teil bekommt dort neuen Rand:`, r`El corte mide $1$ cuadrito. Cada parte gana ahí un borde nuevo:`, r`The cut is $1$ square long. Each part gets new edge there:`), r`$$22+1+1=24$$`),
      ] },
    { id: 'floss', niveau: 1, punkte: 4, rechner: false,
      titel: t('Brett an Brett wird ein Floß', 'Tabla a tabla se hace una balsa', 'Board by board to a raft'),
      aufgabe: [t(r`Bretter für ein Floß sind $6$ m lang und $1$ m breit. Kim legt $9$ Bretter dicht nebeneinander.`, r`Las tablas para una balsa miden $6$ m de largo y $1$ m de ancho. Kim pone $9$ tablas bien juntas, una al lado de otra.`, r`The boards for a raft are $6$ m long and $1$ m wide. Kim puts $9$ boards side by side with no gaps.`),
        { figur: { x: [-1.6, 9.6], y: [-1, 6.4], flaechen: [{ ecken: [[0, 0], [9, 0], [9, 6], [0, 6]] }], strecken: [...umriss([[0, 0], [9, 0], [9, 6], [0, 6]], [3]), ...Array.from({ length: 8 }, (_, i) => ({ von: [i + 1, 0], nach: [i + 1, 6], stil: 'grau' })), { von: [0, 0], nach: [1, 0], mass: 1, einheit: 'm', seite: 1 }] }, alt: t('Ein Rechteck aus 9 schmalen Brettern nebeneinander. Jedes Brett ist 6 m lang und 1 m breit.', 'Un rectángulo hecho de 9 tablas angostas, una al lado de otra. Cada tabla mide 6 m de largo y 1 m de ancho.', 'A rectangle made of 9 narrow boards side by side. Each board is 6 m long and 1 m wide.') }],
      felder: [
        zahl(t('Welche Fläche hat ein einzelnes Brett?', '¿Qué área tiene una sola tabla?', 'What is the area of a single board?'), 6, () => inhalt([[0, 0], [1, 0], [1, 6], [0, 6]]), { einheit: 'm²', fallen: [[14, t('Das ist der Umfang. Für die Fläche rechnest du mal.', 'Ese es el perímetro. Para el área usas por.', 'That is the perimeter. For the area you use times.'), () => 2 * (6 + 1)], [7, t('Für die Fläche rechnest du mal, nicht plus.', 'Para el área usas por, no más.', 'For the area you use times, not plus.'), () => 6 + 1]] }),
        zahl(t('Welche Fläche hat das ganze Floß?', '¿Qué área tiene la balsa completa?', 'What is the area of the whole raft?'), 54, () => inhalt([[0, 0], [9, 0], [9, 6], [0, 6]]), { einheit: 'm²', fallen: [[15, t(r`Es sind $9$ Bretter mit je $6$ m². Rechne mal.`, r`Son $9$ tablas de $6$ m² cada una. Usa por.`, r`There are $9$ boards of $6$ m² each. Use times.`), () => 9 + 6]] }),
        zahl(t('Ein Seil soll einmal außen um das Floß gehen. Wie lang ist es mindestens?', 'Una cuerda debe dar una vuelta por fuera de la balsa. ¿Cuánto mide como mínimo?', 'A rope has to go once around the outside of the raft. How long is it at least?'), 30, () => rundum([[0, 0], [9, 0], [9, 6], [0, 6]]), { einheit: 'm', fallen: [[126, t('Zwischen den Brettern liegt kein Seil. Nur außen zählt.', 'Entre las tablas no hay cuerda. Solo cuenta lo de afuera.', 'There is no rope between the boards. Only the outside counts.'), () => 9 * 14], [15, t('Das ist erst eine lange und eine kurze Seite.', 'Eso es solo un lado largo y uno corto.', 'That is only one long side and one short side.'), () => 9 + 6]] }),
      ],
      tipp: t('Ein Brett ist wie eine Reihe aus Quadraten, die 1 m lang und 1 m breit sind.', 'Una tabla es como una fila de cuadrados de 1 m de largo y 1 m de ancho.', 'A board is like a row of squares that are 1 m long and 1 m wide.'),
      schritte: [
        s(t('Ein Brett', 'Una tabla', 'One board'), r`$$6\mal1=6$$`),
        s(t('Das ganze Floß', 'La balsa completa', 'The whole raft'), r`$$9\mal6=54$$`),
        s(t('Das Seil', 'La cuerda', 'The rope'), t(r`Das Floß ist $9$ m lang und $6$ m breit:`, r`La balsa mide $9$ m de largo y $6$ m de ancho:`, r`The raft is $9$ m long and $6$ m wide:`), r`$$9+6+9+6=30$$`),
      ] },
    { id: 'draht', niveau: 2, punkte: 4, rechner: false,
      titel: t('Suri biegt einen Draht', 'Suri dobla un alambre', 'Suri bends a wire'),
      aufgabe: [t(r`Suri hat einen Draht. Er ist $36$ cm lang. Sie biegt daraus ein Rechteck. Es bleibt nichts übrig. Eine Seite ist $11$ cm lang.`, r`Suri tiene un alambre. Mide $36$ cm. Lo dobla para formar un rectángulo. No sobra nada. Un lado mide $11$ cm.`, r`Suri has a piece of wire. It is $36$ cm long. She bends it into a rectangle. Nothing is left over. One side is $11$ cm long.`)],
      felder: [
        zahl(t('Wie lang ist die andere Seite?', '¿Cuánto mide el otro lado?', 'How long is the other side?'), 7, () => alle(1, 36, (x) => 11 + x + 11 + x === 36)[0], { einheit: 'cm', fallen: [[25, t(r`Es gibt zwei Seiten mit $11$ cm. Und der Rest verteilt sich auch auf zwei Seiten.`, r`Hay dos lados de $11$ cm. Y el resto también se reparte en dos lados.`, r`There are two sides of $11$ cm. And the rest is shared between two sides as well.`), () => 36 - 11], [14, t('So viel Draht ist noch für beide kurzen Seiten zusammen da.', 'Ese alambre queda para los dos lados cortos juntos.', 'That much wire is left for both short sides together.'), () => 36 - 2 * 11]] }),
        zahl(t('Sie biegt denselben Draht zu einem Quadrat. Wie lang ist jetzt jede Seite?', 'Dobla el mismo alambre para formar un cuadrado. ¿Cuánto mide ahora cada lado?', 'She bends the same wire into a square. How long is each side now?'), 9, () => alle(1, 36, (x) => x + x + x + x === 36)[0], { einheit: 'cm', fallen: [[18, t(r`Ein Quadrat hat $4$ gleiche Seiten, nicht $2$.`, r`Un cuadrado tiene $4$ lados iguales, no $2$.`, r`A square has $4$ equal sides, not $2$.`), () => 36 / 2], [6, t(r`$6\mal6$ ist $36$. Aber der Draht ist der Rand, nicht die Fläche.`, r`$6\mal6$ es $36$. Pero el alambre es el borde, no el área.`, r`$6\mal6$ is $36$. But the wire is the edge, not the area.`), () => alle(1, 36, (x) => x * x === 36)[0]]] }),
        zahl(t('Wie viel mehr Fläche hat das Quadrat als das Rechteck?', '¿Cuánta más área tiene el cuadrado que el rectángulo?', 'How much more area does the square have than the rectangle?'), 4, () => inhalt([[0, 0], [9, 0], [9, 9], [0, 9]]) - inhalt([[0, 0], [11, 0], [11, 7], [0, 7]]), { einheit: 'cm²', fallen: [[0, t('Der Rand ist gleich lang. Die Flächen sind trotzdem verschieden. Rechne beide aus.', 'El borde mide lo mismo. Pero las áreas son distintas. Calcula las dos.', 'The edge is the same length. The areas are still different. Work out both.'), () => 4 * 9 - 2 * (11 + 7)]] }),
      ],
      tipp: t('Der Draht liegt überall am Rand. Er ist so lang wie der Umfang.', 'El alambre va por todo el borde. Mide lo mismo que el perímetro.', 'The wire goes all along the edge. It is as long as the perimeter.'),
      schritte: [
        s(t('Das Rechteck', 'El rectángulo', 'The rectangle'), t('Eine lange und eine kurze Seite brauchen den halben Draht:', 'Un lado largo y uno corto usan la mitad del alambre:', 'One long and one short side use half the wire:'), r`$$36\geteilt2=18$$`, r`$$18-11=7$$`),
        s(t('Das Quadrat', 'El cuadrado', 'The square'), r`$$36\geteilt4=9$$`),
        s(t('Die Flächen', 'Las áreas', 'The areas'), r`$$11\mal7=77$$`, r`$$9\mal9=81$$`, r`$$81-77=4$$`),
      ] },
    { id: 'schwimmbecken', niveau: 2, punkte: 4, rechner: false,
      titel: t('Ein Becken wie ein U', 'Una piscina en forma de U', 'A pool shaped like a U'),
      aufgabe: [t('Das ist ein Schwimmbecken aus der Luft. An jeder Ecke ist ein rechter Winkel.', 'Esta es una piscina vista desde el aire. En cada esquina hay un ángulo recto.', 'This is a swimming pool seen from the air. There is a right angle at every corner.'),
        { figur: { x: [-1.8, 11.8], y: [-1.2, 8.2], flaechen: [{ ecken: BECKEN }], strecken: umriss(BECKEN, [0, 1, 2, 4, 5, 6]) }, alt: t('Eine Figur wie ein U. Unten 10 m, rechts 7 m. Oben links und oben rechts je 3 m. Dazwischen ist ein Einschnitt, 4 m breit und 3 m tief.', 'Una figura con forma de U. Abajo 10 m, a la derecha 7 m. Arriba a la izquierda y arriba a la derecha, 3 m cada lado. En medio hay un corte de 4 m de ancho y 3 m de fondo.', 'A shape like a U. Bottom 10 m, right 7 m. Top left and top right 3 m each. In between is a gap, 4 m wide and 3 m deep.') }],
      felder: [
        zahl(t('Denk dir den Einschnitt weg. Wie groß wäre das ganze Rechteck?', 'Imagina que no hay corte. ¿Qué área tendría el rectángulo completo?', 'Imagine the gap is not there. How big would the whole rectangle be?'), 70, () => inhalt([[0, 0], [10, 0], [10, 7], [0, 7]]), { einheit: 'm²', fallen: [[34, t('Das ist der Umfang. Für die Fläche rechnest du mal.', 'Ese es el perímetro. Para el área usas por.', 'That is the perimeter. For the area you use times.'), () => 2 * (10 + 7)]] }),
        zahl(t('Wie groß ist die Fläche vom Becken?', '¿Cuál es el área de la piscina?', 'How big is the area of the pool?'), 58, () => inhalt(BECKEN), { einheit: 'm²', fallen: [[82, t('Der Einschnitt fehlt. Du musst ihn abziehen.', 'El corte es un hueco. Tienes que restarlo.', 'The gap is missing from the pool. You have to subtract it.'), () => 70 + 4 * 3], [63, t(r`Der Einschnitt ist $4$ m breit und $3$ m tief. Rechne mal, nicht plus.`, r`El corte mide $4$ m de ancho y $3$ m de fondo. Usa por, no más.`, r`The gap is $4$ m wide and $3$ m deep. Use times, not plus.`), () => 70 - (4 + 3)]] }),
        zahl(t('Mara läuft einmal genau am Rand entlang. Wie weit ist das?', 'Mara da una vuelta justo por el borde. ¿Cuánto recorre?', 'Mara walks once exactly along the edge. How far is that?'), 40, () => rundum(BECKEN), { einheit: 'm', fallen: [[34, t('Am Einschnitt läuft Mara auch hinein und wieder heraus.', 'En el corte, Mara también entra y vuelve a salir.', 'At the gap, Mara also walks in and out again.'), () => 2 * (10 + 7)], [37, t(r`Beim Einschnitt gibt es zwei Seiten mit $3$ m.`, r`En el corte hay dos lados de $3$ m.`, r`At the gap there are two sides of $3$ m.`), () => 34 + 3]] }),
      ],
      tipp: t('Das Becken hat 8 Ecken. Also musst du 8 Seiten zusammenzählen.', 'La piscina tiene 8 esquinas. Entonces debes sumar 8 lados.', 'The pool has 8 corners. So you have to add up 8 sides.'),
      schritte: [
        s(t('Das ganze Rechteck', 'El rectángulo completo', 'The whole rectangle'), r`$$10\mal7=70$$`),
        s(t('Den Einschnitt abziehen', 'Restar el corte', 'Subtract the gap'), r`$$4\mal3=12$$`, r`$$70-12=58$$`),
        s(t('Am Rand entlang', 'Por el borde', 'Along the edge'), t(r`Unten, rechts und links:`, r`Abajo, derecha e izquierda:`, r`Bottom, right and left:`), r`$$10+7+7=24$$`, t('Oben mit dem Einschnitt:', 'Arriba, con el corte:', 'Top, with the gap:'), r`$$3+3+4+3+3=16$$`, r`$$24+16=40$$`),
      ] },
    { id: 'pinnwand', niveau: 3, punkte: 4, rechner: false,
      titel: t('Eine Pinnwand voller Postkarten', 'Un tablero lleno de postales', 'A pinboard full of postcards'),
      aufgabe: [t(r`Eine Pinnwand ist $120$ cm breit und $80$ cm hoch. Eine Postkarte ist $15$ cm breit und $10$ cm hoch. Die Karten hängen quer, dicht an dicht und ohne Lücke.`, r`Un tablero mide $120$ cm de ancho y $80$ cm de alto. Una postal mide $15$ cm de ancho y $10$ cm de alto. Las postales se cuelgan horizontales, una junto a otra y sin huecos.`, r`A pinboard is $120$ cm wide and $80$ cm high. A postcard is $15$ cm wide and $10$ cm high. The cards hang sideways, right next to each other with no gaps.`)],
      felder: [
        zahl(t('Wie viele Karten passen in eine Reihe nebeneinander?', '¿Cuántas postales caben en una fila?', 'How many cards fit side by side in one row?'), 8, () => alle(1, 100, (n) => 15 * n <= 120).at(-1), { fallen: [[12, t(r`Eine Karte ist $15$ cm breit, nicht $10$ cm.`, r`Una postal mide $15$ cm de ancho, no $10$ cm.`, r`A card is $15$ cm wide, not $10$ cm.`), () => 120 / 10], [105, t(r`Frag dich: Wie oft passt $15$ in $120$?`, r`Pregúntate: ¿cuántas veces cabe $15$ en $120$?`, r`Ask yourself: how many times does $15$ fit into $120$?`), () => 120 - 15]] }),
        zahl(t('Wie viele Karten passen auf die ganze Pinnwand?', '¿Cuántas postales caben en todo el tablero?', 'How many cards fit on the whole pinboard?'), 64, () => (120 * 80) / (15 * 10), { fallen: [[16, t('Es sind mehrere Reihen übereinander. Rechne mal, nicht plus.', 'Hay varias filas, una encima de otra. Usa por, no más.', 'There are several rows on top of each other. Use times, not plus.'), () => 8 + 8]] }),
        zahl(t(r`Yunus hat $44$ Karten und hängt sie Reihe für Reihe auf. Wie viele Reihen werden ganz voll?`, r`Yunus tiene $44$ postales y las cuelga fila por fila. ¿Cuántas filas se llenan del todo?`, r`Yunus has $44$ cards and hangs them up row by row. How many rows will be completely full?`), 5, () => Math.floor(44 / 8), { fallen: [[6, t(r`Für $6$ volle Reihen braucht er $48$ Karten.`, r`Para $6$ filas llenas necesita $48$ postales.`, r`For $6$ full rows he needs $48$ cards.`), () => Math.ceil(44 / 8)]] }),
      ],
      tipp: t('Rechne die Breite und die Höhe getrennt.', 'Calcula el ancho y el alto por separado.', 'Work out the width and the height separately.'),
      schritte: [
        s(t('Eine Reihe', 'Una fila', 'One row'), r`$$120\geteilt15=8$$`),
        s(t('Alle Reihen', 'Todas las filas', 'All the rows'), t('So viele Reihen passen übereinander:', 'Tantas filas caben una encima de otra:', 'This many rows fit on top of each other:'), r`$$80\geteilt10=8$$`, r`$$8\mal8=64$$`),
        s(t('Volle Reihen', 'Filas llenas', 'Full rows'), r`$$5\mal8=40$$`, r`$$6\mal8=48$$`, t(r`$48$ Karten hat er nicht. $5$ Reihen werden voll.`, r`No tiene $48$ postales. Se llenan $5$ filas.`, r`He does not have $48$ cards. $5$ rows will be full.`)),
      ] },
    { id: 'trampolin', niveau: 3, punkte: 4, rechner: false,
      titel: t('Weiche Matten um das Trampolin', 'Colchonetas alrededor del trampolín', 'Soft mats around the trampoline'),
      aufgabe: [t(r`Ein großes Trampolin misst $7$ m mal $4$ m. Rundherum liegen weiche Matten. Dieser Streifen ist überall $1$ m breit.`, r`Un trampolín grande mide $7$ m por $4$ m. Alrededor hay colchonetas. Esa franja mide $1$ m de ancho en todas partes.`, r`A big trampoline measures $7$ m by $4$ m. There are soft mats all the way round. This strip is $1$ m wide everywhere.`),
        { figur: { x: [-0.5, 9.5], y: [-0.3, 6.3], flaechen: [{ ecken: [[0, 0], [9, 0], [9, 6], [0, 6]], stil: 'sek' }, { ecken: [[1, 1], [8, 1], [8, 5], [1, 5]] }],
          strecken: [...umriss([[0, 0], [9, 0], [9, 6], [0, 6]], []).map((q) => ({ ...q, stil: 'sek' })), ...umriss([[1, 1], [8, 1], [8, 5], [1, 5]], [0, 1], -1), { von: [8, 0.5], nach: [9, 0.5], mass: 1, einheit: 'm', seite: -1, stil: 'achse' }] }, alt: t('Ein Rechteck in einem größeren Rechteck. Das innere misst 7 m mal 4 m. Der Streifen darum ist überall 1 m breit.', 'Un rectángulo dentro de otro más grande. El de adentro mide 7 m por 4 m. La franja de alrededor mide 1 m de ancho en todas partes.', 'A rectangle inside a bigger rectangle. The inner one measures 7 m by 4 m. The strip around it is 1 m wide everywhere.') }],
      felder: [
        zahl(t('Wie lang ist das große Rechteck, also Trampolin mit Matten?', '¿Cuánto mide de largo el rectángulo grande, es decir, el trampolín con las colchonetas?', 'How long is the big rectangle, that is, the trampoline with the mats?'), 9, () => 1 + 7 + 1, { einheit: 'm', fallen: [[8, t('Die Matten liegen links **und** rechts.', 'Hay colchonetas a la izquierda **y** a la derecha.', 'There are mats on the left **and** on the right.'), () => 7 + 1]] }),
        zahl(t('Wie groß ist die Fläche vom großen Rechteck?', '¿Cuál es el área del rectángulo grande?', 'How big is the area of the big rectangle?'), 54, () => inhalt([[0, 0], [9, 0], [9, 6], [0, 6]]), { einheit: 'm²', fallen: [[36, t('Auch die Breite wird größer, oben und unten.', 'El ancho también crece, arriba y abajo.', 'The width gets bigger too, at the top and at the bottom.'), () => 9 * 4], [40, t(r`Die Matten liegen an allen Seiten. Es kommen je $2$ m dazu, nicht $1$ m.`, r`Hay colchonetas en todos los lados. Se suman $2$ m cada vez, no $1$ m.`, r`There are mats on every side. You add $2$ m each time, not $1$ m.`), () => 8 * 5]] }),
        zahl(t('Wie viele Quadratmeter Matten sind das?', '¿Cuántos metros cuadrados de colchonetas son?', 'How many square metres of mats is that?'), 26, () => inhalt([[0, 0], [9, 0], [9, 6], [0, 6]]) - inhalt([[1, 1], [8, 1], [8, 5], [1, 5]]), { einheit: 'm²', fallen: [[22, t('In den vier Ecken liegen auch Matten.', 'En las cuatro esquinas también hay colchonetas.', 'There are mats in the four corners too.'), () => 2 * 7 + 2 * 4], [28, t('Das ist das Trampolin selbst.', 'Ese es el trampolín.', 'That is the trampoline itself.'), () => 7 * 4]] }),
      ],
      tipp: t('Zieh vom großen Rechteck das kleine ab.', 'Resta el rectángulo pequeño del grande.', 'Take the small rectangle away from the big one.'),
      schritte: [
        s(t('Das große Rechteck', 'El rectángulo grande', 'The big rectangle'), t('Länge:', 'Largo:', 'Length:'), r`$$1+7+1=9$$`, t('Breite:', 'Ancho:', 'Width:'), r`$$1+4+1=6$$`, t('Fläche:', 'Área:', 'Area:'), r`$$9\mal6=54$$`),
        s(t('Das Trampolin', 'El trampolín', 'The trampoline'), r`$$7\mal4=28$$`),
        s(t('Nur die Matten', 'Solo las colchonetas', 'Only the mats'), r`$$54-28=26$$`),
      ] },
  ],
};
