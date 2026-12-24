import { t, r, s, zahl, wahl, koordinaten } from '../../../helfer.mjs';

const st = (von, nach, stil) => ({ von, nach, stil });
const rand = (e, stil) => e.map((q, i) => st(q, e[(i + 1) % e.length], stil));
/** Fläche und Umfang aus den Ecken, unabhängig vom Rechenweg der Aufgabe */
const flaeche = (e) => Math.abs(e.reduce((q, [x, y], i) => { const [u, v] = e[(i + 1) % e.length]; return q + x * v - u * y; }, 0)) / 2;
const umfang = (e) => e.reduce((q, [x, y], i) => { const [u, v] = e[(i + 1) % e.length]; return q + Math.hypot(u - x, v - y); }, 0);
const BURG = [[1, 1], [8, 1], [8, 5], [7, 5], [7, 4], [6, 4], [6, 5], [5, 5], [5, 4], [4, 4], [4, 5], [3, 5], [3, 4], [2, 4], [2, 5], [1, 5]];
const BAHN = [[0, 0], [9, 0], [9, 4], [5, 4], [5, 7], [0, 7]];
const mit = (von, nach, mass, seite = 1) => ({ von, nach, mass, einheit: 'm', seite });
/** Pfütze: runder Umriss um [4.4, 3.4]; ein Kästchen zählt als ganz, wenn es ganz drin liegt, als angeschnitten, wenn der Rand hindurchgeht */
const RADIUS = (w) => 2.65 + 0.55 * Math.cos(2 * w - 1.6) + 0.2 * Math.sin(3 * w + 4.1), MITTE = [4.2, 3.9];
const PFUETZE = Array.from({ length: 72 }, (_, i) => { const w = (i * Math.PI) / 36; return [MITTE[0] + RADIUS(w) * Math.cos(w), MITTE[1] + RADIUS(w) * Math.sin(w)]; });
const drin = (x, y) => { const u = x - MITTE[0], v = y - MITTE[1]; return Math.hypot(u, v) <= RADIUS(Math.atan2(v, u)); };
const KAESTCHEN = Array.from({ length: 63 }, (_, i) => { const x = i % 9, y = Math.floor(i / 9); let n = 0; for (let a = 0; a <= 20; a++) for (let b = 0; b <= 20; b++) if (drin(x + a / 20, y + b / 20)) n++; return { p: [x, y], art: n === 441 ? 'ganz' : n ? 'teil' : 'leer' }; });
const GANZ = KAESTCHEN.filter((k) => k.art === 'ganz').length, TEIL = KAESTCHEN.filter((k) => k.art === 'teil').length;
const GEHEGE = { x: [-1.2, 9.2], y: [-1, 5.2], flaechen: [{ ecken: [[0, 0], [8, 0], [8, 4], [0, 4]] }, { ecken: [[-1, 4], [9, 4], [9, 4.5], [-1, 4.5]], stil: 'grau' }],
  strecken: [st([-1, 4], [9, 4], 'achse'), mit([0, 0], [8, 0], 8), mit([8, 0], [8, 4], 4), st([0, 4], [0, 0])], texte: [{ p: [4, 4.5], n: t('Hauswand', 'pared de la casa', 'house wall'), lage: 'o' }] };

export default {
  id: 'umfang-und-flaecheninhalt', reihe: 170, bereich: 'flaechen', farbe: 'gruen', vorher: ['einheiten'],
  slug: t('umfang-und-flaecheninhalt', 'perimetro-y-area', 'perimeter-and-area'),
  titel: t('Umfang und Flächeninhalt', 'Perímetro y área', 'Perimeter and area'),
  kurz: t(
    'Kästchen zählen, Rechtecke berechnen, Figuren zerlegen und Flächeneinheiten umrechnen.',
    'Contar cuadritos, calcular rectángulos, dividir figuras y convertir unidades de área.',
    'Counting squares, working out rectangles, splitting shapes and converting units of area.',
  ),
  suche: t(
    'Umfang Fläche Flächeninhalt Rechteck Quadrat Kästchen zusammengesetzte Figur zerlegen ergänzen Quadratmeter Quadratzentimeter Ar Hektar schätzen Zaun',
    'perímetro área superficie rectángulo cuadrado cuadritos figura compuesta dividir completar metro cuadrado centímetro cuadrado área hectárea estimar cerca',
    'perimeter area rectangle square squares compound shape split complete square metre square centimetre are hectare estimate fence',
  ),
  merke: [
    { titel: t('Außen herum oder innen drin?', '¿Alrededor o adentro?', 'Around or inside?'), text: [
      { figur: koordinaten(0, 8, 0, 4, { achsen: false, flaechen: [{ ecken: [[1, 1], [7, 1], [7, 3], [1, 3]] }], strecken: rand([[1, 1], [7, 1], [7, 3], [1, 3]], 'sek') }), alt: t('Ein Rechteck auf Karopapier, 6 Kästchen breit und 2 hoch.', 'Un rectángulo en papel cuadriculado, de 6 cuadritos de ancho y 2 de alto.', 'A rectangle on squared paper, 6 squares wide and 2 high.') },
      t(r`**Umfang:** einmal außen herum. Hier sind es $6+2+6+2=16$ Kästchenlängen.`, r`**Perímetro:** una vuelta por fuera. Aquí son $6+2+6+2=16$ lados de cuadrito.`, r`**Perimeter:** once around the outside. Here it is $6+2+6+2=16$ square lengths.`),
      t(r`**Flächeninhalt:** So viele Kästchen passen hinein. In $2$ Reihen liegen je $6$: $2\mal6=12$.`, r`**Área:** la cantidad de cuadritos que caben. Hay $2$ filas de $6$: $2\mal6=12$.`, r`**Area:** how many squares fit inside. There are $2$ rows of $6$: $2\mal6=12$.`),
    ] },
    { titel: t('Rechteck und Quadrat', 'Rectángulo y cuadrado', 'Rectangle and square'), text: [
      t(r`**Rechteck:** Flächeninhalt $A=a\mal b$, Umfang $u=2\mal a+2\mal b$.`, r`**Rectángulo:** área $A=a\mal b$, perímetro $P=2\mal a+2\mal b$.`, r`**Rectangle:** area $A=a\mal b$, perimeter $P=2\mal a+2\mal b$.`),
      t(r`**Quadrat:** Flächeninhalt $A=a\mal a$, Umfang $u=4\mal a$.`, r`**Cuadrado:** área $A=a\mal a$, perímetro $P=4\mal a$.`, r`**Square:** area $A=a\mal a$, perimeter $P=4\mal a$.`),
      t('Beide Seiten brauchen dieselbe Einheit. Aus m mal m wird m².', 'Los dos lados necesitan la misma unidad. De m por m sale m².', 'Both sides need the same unit. m times m gives m².'),
    ] },
    { titel: t('Flächeneinheiten', 'Unidades de área', 'Units of area'), text: [
      { tabelle: [[t('Einheit', 'Unidad', 'Unit'), t('ist so viel wie', 'equivale a', 'is the same as'), t('Quadrat mit der Seite', 'cuadrado de lado', 'square with side')], [r`$1$ cm²`, r`$100$ mm²`, r`$1$ cm`], [r`$1$ dm²`, r`$100$ cm²`, r`$1$ dm`], [r`$1$ m²`, r`$100$ dm²`, r`$1$ m`], [r`$1$ a`, r`$100$ m²`, r`$10$ m`], [r`$1$ ha`, r`$100$ a`, r`$100$ m`], [r`$1$ km²`, r`$100$ ha`, r`$1$ km`]] },
      t(r`Von einer Zeile zur nächsten sind es immer $100$, denn in das größere Quadrat passen $10$ Reihen mit je $10$ kleinen.`, r`De una fila a la siguiente son siempre $100$, porque en el cuadrado grande caben $10$ filas de $10$ pequeños.`, r`From one row to the next it is always $100$, because $10$ rows of $10$ small squares fit into the larger one.`),
    ] },
    { titel: t('Zusammengesetzte Figuren', 'Figuras compuestas', 'Compound shapes'), text: [
      t('**Zerlegen:** Schneide die Figur in Rechtecke und addiere. **Ergänzen:** Denk dir ein großes Rechteck und zieh ab, was fehlt.', '**Dividir:** corta la figura en rectángulos y suma. **Completar:** imagina un rectángulo grande y resta lo que falta.', '**Split:** cut the shape into rectangles and add. **Complete:** imagine one large rectangle and subtract what is missing.'),
      t('Beim Umfang gehst du nur am Rand entlang. Schnittlinien im Inneren zählen nicht mit.', 'Para el perímetro recorres solo el borde. Los cortes de adentro no cuentan.', 'For the perimeter you only go along the edge. Cutting lines inside do not count.'),
    ] },
  ],
  beispiel: {
    aufgabe: [t('Auf einem Spielplatz entsteht ein großer Sandkasten. Rundherum kommt ein Rand aus Holz. Wie groß ist die Sandfläche, und wie lang wird der Rand?', 'En un parque infantil se construye un arenero grande. Alrededor va un borde de madera. ¿Cuánto mide el área de arena y cuánto el borde?', 'A large sandpit is being built in a playground. It gets a wooden edge all the way around. How large is the area of sand, and how long is the edge?'),
      { figur: { x: [-1.6, 9.6], y: [-1, 5.7], flaechen: [{ ecken: [[0, 0], [8, 0], [8, 2], [3, 2], [3, 5], [0, 5]] }], strecken: [{ von: [0, 0], nach: [8, 0], mass: 8, einheit: 'm' }, { von: [8, 0], nach: [8, 2], mass: 2, einheit: 'm' }, st([8, 2], [3, 2]), st([3, 2], [3, 5]), { von: [3, 5], nach: [0, 5], mass: 3, einheit: 'm' }, { von: [0, 5], nach: [0, 0], mass: 5, einheit: 'm' }, st([0, 2], [3, 2], 'hilf')] }, alt: t('Eine Figur wie ein L. Unten 8 m, rechts 2 m, oben 3 m, links 5 m. Eine gestrichelte Linie teilt sie in zwei Rechtecke.', 'Una figura en forma de L. Abajo 8 m, a la derecha 2 m, arriba 3 m, a la izquierda 5 m. Una línea punteada la divide en dos rectángulos.', 'A shape like an L. Bottom 8 m, right 2 m, top 3 m, left 5 m. A dashed line splits it into two rectangles.') }],
    schritte: [
      s(t('Zerlegen', 'Dividir', 'Split'), t(r`Das untere Rechteck ist $8$ m breit und $2$ m hoch. Das obere ist $3$ m breit und $5-2=3$ m hoch.`, r`El rectángulo de abajo mide $8$ m por $2$ m. El de arriba mide $3$ m de ancho y $5-2=3$ m de alto.`, r`The lower rectangle is $8$ m wide and $2$ m high. The upper one is $3$ m wide and $5-2=3$ m high.`), r`$$8\mal2+3\mal3=16+9=25$$`),
      s(t('Außen herum', 'Alrededor', 'Around the outside'), t(r`Es fehlt noch die Seite in der Mitte: $8-3=5$ m.`, r`Falta el lado del medio: $8-3=5$ m.`, r`The side in the middle is missing: $8-3=5$ m.`), r`$$8+2+5+3+3+5=26$$`),
    ],
    antwort: t(r`Die Fläche ist $25$ m² groß, der Rand ist $26$ m lang.`, r`El área mide $25$ m² y el borde, $26$ m.`, r`The area is $25$ m², and the edge is $26$ m long.`),
  },
  fehler: [
    { titel: t('Umfang und Fläche verwechselt', 'Confundir perímetro y área', 'Mixing up perimeter and area'), text: [t('Ein Zaun läuft außen herum: Umfang. Rasen bedeckt den Platz: Fläche. Überleg zuerst, worum es geht.', 'Una cerca va alrededor: perímetro. El pasto cubre el lugar: área. Piensa primero de qué se trata.', 'A fence goes around: perimeter. Grass covers the ground: area. Think first about which one it is.')] },
    { titel: t(r`Mit $10$ statt mit $100$ gerechnet`, r`Usar $10$ en vez de $100$`, r`Using $10$ instead of $100$`), text: [t(r`$1$ m sind $10$ dm. Aber $1$ m² sind $10\mal10=100$ dm².`, r`$1$ m son $10$ dm. Pero $1$ m² son $10\mal10=100$ dm².`, r`$1$ m is $10$ dm. But $1$ m² is $10\mal10=100$ dm².`)] },
    { titel: t('Eine Seite vergessen', 'Olvidar un lado', 'Forgetting a side'), text: [t('Bei Figuren mit Ecken nach innen steht nicht an jeder Seite eine Zahl. Zähl zuerst alle Seiten und rechne die fehlenden aus.', 'En las figuras con esquinas hacia adentro, no todos los lados tienen número. Cuenta primero todos los lados y calcula los que faltan.', 'In shapes with corners pointing inwards, not every side has a number. Count all the sides first and work out the missing ones.')] },
  ],
  aufgaben: [
    { id: 'burgmauer', niveau: 1, punkte: 3, rechner: false,
      titel: t('Eine Burg aus Kästchen', 'Un castillo de cuadritos', 'A castle made of squares'),
      aufgabe: [t('Frida malt eine Burgmauer mit vier Zinnen auf Karopapier.', 'Frida dibuja en papel cuadriculado la muralla de un castillo con cuatro almenas.', 'Frida draws a castle wall with four battlements on squared paper.'),
        { figur: koordinaten(0, 9, 0, 6, { achsen: false, flaechen: [{ ecken: BURG }], strecken: rand(BURG) }), alt: t('Eine Mauer, 7 Kästchen breit und 3 hoch. Oben stehen 4 Zinnen aus je einem Kästchen mit gleich breiten Lücken dazwischen.', 'Una muralla de 7 cuadritos de ancho y 3 de alto. Arriba hay 4 almenas de un cuadrito cada una, con huecos iguales entre ellas.', 'A wall, 7 squares wide and 3 high. On top there are 4 battlements of one square each with equal gaps between them.') }],
      felder: [
        zahl(t('Wie viele Kästchen hat die Burg?', '¿Cuántos cuadritos tiene el castillo?', 'How many squares does the castle have?'), 25, () => flaeche(BURG), { fallen: [[21, t('Die Zinnen fehlen noch.', 'Faltan las almenas.', 'The battlements are missing.'), () => 7 * 3], [28, t('In den Lücken oben sind keine Kästchen gefärbt.', 'En los huecos de arriba no hay cuadritos pintados.', 'The gaps at the top are not coloured.'), () => 7 * 4]] }),
        zahl(t('Wie viele Kästchenlängen misst der Rand?', '¿Cuántos lados de cuadrito mide el borde?', 'How many square lengths does the edge measure?'), 28, () => umfang(BURG), { fallen: [[22, t('An jeder Lücke geht der Rand einmal hinunter und wieder hinauf.', 'En cada hueco, el borde baja y vuelve a subir.', 'At each gap the edge goes down and up again.'), () => 2 * (7 + 4)]] }),
        zahl(t('Frida füllt alle Lücken zwischen den Zinnen aus. Wie lang ist der Rand dann?', 'Frida rellena todos los huecos entre las almenas. ¿Cuánto mide entonces el borde?', 'Frida fills all the gaps between the battlements. How long is the edge then?'), 22, () => 2 * (7 + 4), { fallen: [[31, t('Jetzt ist es ein Rechteck. Der Rand wird kürzer, obwohl die Fläche wächst.', 'Ahora es un rectángulo. El borde se acorta aunque el área crece.', 'Now it is a rectangle. The edge gets shorter although the area grows.'), () => 28 + 3]] }),
      ],
      tipp: t('Fahr den Rand mit dem Stift ab und zähl mit.', 'Recorre el borde con el lápiz y ve contando.', 'Follow the edge with your pencil and count along.'),
      schritte: [
        s(t('Kästchen', 'Cuadritos', 'Squares'), r`$$3\mal7+4=25$$`),
        s(t('Rand', 'Borde', 'Edge'), t(r`Unten $7$, links und rechts je $4$. Oben sind es $7$ waagerechte Stücke, dazu an jeder der $3$ Lücken $2$ senkrechte.`, r`Abajo $7$; a la izquierda y a la derecha, $4$ cada uno. Arriba hay $7$ tramos horizontales y, en cada uno de los $3$ huecos, $2$ verticales.`, r`$7$ at the bottom, $4$ each on the left and right. At the top there are $7$ horizontal pieces, plus $2$ vertical ones at each of the $3$ gaps.`), r`$$7+2\mal4+7+3\mal2=28$$`),
        s(t('Ohne Lücken', 'Sin huecos', 'Without gaps'), t(r`Es ist ein Rechteck, $7$ breit und $4$ hoch.`, r`Es un rectángulo de $7$ de ancho y $4$ de alto.`, r`It is a rectangle, $7$ wide and $4$ high.`), r`$$2\mal7+2\mal4=22$$`),
      ] },
    { id: 'gehege', niveau: 1, punkte: 3, rechner: false,
      titel: t('Ein Gehege für Kaninchen', 'Un corral para conejos', 'A run for rabbits'),
      aufgabe: [t(r`Ole baut ein Gehege direkt an die Hauswand. Es ist $8$ m lang und $4$ m breit. An der Wand braucht er keinen Zaun.`, r`Ole construye un corral pegado a la pared de la casa. Mide $8$ m de largo y $4$ m de ancho. Junto a la pared no necesita cerca.`, r`Ole builds a run right against the house wall. It is $8$ m long and $4$ m wide. He needs no fence along the wall.`),
        { figur: GEHEGE, alt: t('Ein Rechteck, 8 m lang und 4 m breit. Seine obere lange Seite liegt an der Hauswand.', 'Un rectángulo de 8 m de largo y 4 m de ancho. Su lado largo de arriba toca la pared de la casa.', 'A rectangle, 8 m long and 4 m wide. Its long top side lies against the house wall.') }],
      felder: [
        zahl(t('Wie viele Meter Zaun braucht er?', '¿Cuántos metros de cerca necesita?', 'How many metres of fence does he need?'), 16, () => 8 + 2 * 4, { einheit: 'm', fallen: [[24, t('An der Hauswand steht kein Zaun.', 'Junto a la pared no hay cerca.', 'There is no fence along the house wall.'), () => 2 * 8 + 2 * 4], [32, t('Das ist die Fläche. Der Zaun läuft am Rand entlang.', 'Esa es el área. La cerca va por el borde.', 'That is the area. The fence runs along the edge.'), () => 8 * 4]] }),
        zahl(t('Wie viele Quadratmeter Platz haben die Kaninchen?', '¿Cuántos metros cuadrados tienen los conejos?', 'How many square metres of space do the rabbits have?'), 32, () => 8 * 4, { einheit: 'm²' }),
        zahl(t(r`Mit denselben $16$ m Zaun baut er lieber ein Quadrat frei auf der Wiese. Wie viele Quadratmeter hat es?`, r`Con los mismos $16$ m de cerca prefiere hacer un cuadrado en medio del prado. ¿Cuántos metros cuadrados tiene?`, r`With the same $16$ m of fence he would rather build a square out on the lawn. How many square metres does it have?`), 16, () => (16 / 4) ** 2, { einheit: 'm²', fallen: [[256, t(r`Die $16$ m sind der ganze Rand, nicht eine Seite.`, r`Los $16$ m son todo el borde, no un lado.`, r`The $16$ m is the whole edge, not one side.`), () => 16 * 16]] }),
      ],
      tipp: t('Welche drei Seiten brauchen einen Zaun?', '¿Qué tres lados necesitan cerca?', 'Which three sides need a fence?'),
      schritte: [
        s(t('Der Zaun', 'La cerca', 'The fence'), r`$$4+8+4=16$$`),
        s(t('Der Platz', 'El espacio', 'The space'), r`$$8\mal4=32$$`),
        s(t('Das Quadrat', 'El cuadrado', 'The square'), t(r`Eine Seite ist $16\geteilt4=4$ m lang.`, r`Un lado mide $16\geteilt4=4$ m.`, r`One side is $16\geteilt4=4$ m long.`), r`$$4\mal4=16$$`),
      ] },
    { id: 'festplatz', niveau: 2, punkte: 4, rechner: false,
      titel: t('Der Festplatz', 'El terreno de la fiesta', 'The fairground'),
      aufgabe: [t(r`Für ein Dorffest wird ein Platz vorbereitet. Er ist $80$ m lang und $30$ m breit.`, r`Para la fiesta del pueblo se prepara un terreno. Mide $80$ m de largo y $30$ m de ancho.`, r`A field is being prepared for a village fair. It is $80$ m long and $30$ m wide.`)],
      felder: [
        zahl(t('Wie viele Quadratmeter hat der Platz?', '¿Cuántos metros cuadrados tiene el terreno?', 'How many square metres does the field have?'), 2400, () => 80 * 30, { einheit: 'm²', fallen: [[220, t('Das ist der Umfang.', 'Ese es el perímetro.', 'That is the perimeter.'), () => 2 * (80 + 30)]] }),
        zahl(t('Wie viele Ar sind das?', '¿Cuántas áreas (a) son?', 'How many ares (a) is that?'), 24, () => 2400 / 100, { einheit: 'a', fallen: [[240, t(r`$1$ a hat $100$ m², nicht $10$.`, r`$1$ a tiene $100$ m², no $10$.`, r`$1$ a has $100$ m², not $10$.`), () => 2400 / 10]] }),
        zahl(t(r`Das Zelt braucht $5$ a, die Buden brauchen $800$ m². Wie viele Quadratmeter bleiben frei?`, r`La carpa ocupa $5$ a y los puestos, $800$ m². ¿Cuántos metros cuadrados quedan libres?`, r`The tent needs $5$ a, the stalls need $800$ m². How many square metres are left free?`), 1100, () => 2400 - 5 * 100 - 800, { einheit: 'm²', fallen: [[1550, t(r`$5$ a sind $500$ m², nicht $50$ m².`, r`$5$ a son $500$ m², no $50$ m².`, r`$5$ a is $500$ m², not $50$ m².`), () => 2400 - 50 - 800], [1595, t(r`Rechne die $5$ a zuerst in m² um.`, r`Pasa primero los $5$ a a m².`, r`Change the $5$ a to m² first.`), () => 2400 - 5 - 800]] }),
      ],
      tipp: t(r`$1$ a ist ein Quadrat mit $10$ m Seite.`, r`$1$ a es un cuadrado de $10$ m de lado.`, r`$1$ a is a square with a side of $10$ m.`),
      schritte: [
        s(t('Quadratmeter', 'Metros cuadrados', 'Square metres'), r`$$80\mal30=2400$$`),
        s(t('Ar', 'Áreas', 'Ares'), r`$$2400\geteilt100=24$$`),
        s(t('Was frei bleibt', 'Lo que queda libre', 'What is left free'), t(r`Das Zelt braucht $5\mal100=500$ m².`, r`La carpa ocupa $5\mal100=500$ m².`, r`The tent needs $5\mal100=500$ m².`), r`$$2400-500-800=1100$$`),
      ] },
    { id: 'skatebahn', niveau: 2, punkte: 4, rechner: false,
      titel: t('Die Skatebahn', 'La pista de patinaje', 'The skate park'),
      aufgabe: [t('So sieht eine neue Skatebahn von oben aus. Alle Ecken sind rechtwinklig.', 'Así se ve desde arriba una nueva pista para patinetas. Todas las esquinas son rectas.', 'This is what a new skate park looks like from above. All the corners are right angles.'),
        { figur: { x: [-1.4, 10.4], y: [-1, 7.9], flaechen: [{ ecken: BAHN }], strecken: [mit([0, 0], [9, 0], 9), mit([9, 0], [9, 4], 4), st([9, 4], [5, 4]), st([5, 4], [5, 7]), mit([5, 7], [0, 7], 5), mit([0, 7], [0, 0], 7)] }, alt: t('Eine Fläche wie ein L. Unten 9 m, rechts 4 m, oben 5 m, links 7 m. Zwei Seiten sind nicht beschriftet.', 'Una superficie en forma de L. Abajo 9 m, a la derecha 4 m, arriba 5 m, a la izquierda 7 m. Dos lados no tienen número.', 'An area like an L. Bottom 9 m, right 4 m, top 5 m, left 7 m. Two sides have no label.') }],
      felder: [
        zahl(t('Wie lang ist die kürzeste Seite?', '¿Cuánto mide el lado más corto?', 'How long is the shortest side?'), 3, () => 7 - 4, { einheit: 'm', fallen: [[4, t('Eine Seite ohne Zahl ist noch kürzer.', 'Uno de los lados sin número es aún más corto.', 'One of the sides without a number is even shorter.'), () => 4]] }),
        zahl(t('Wie viele Quadratmeter hat die Bahn?', '¿Cuántos metros cuadrados tiene la pista?', 'How many square metres does the park have?'), 51, () => flaeche(BAHN), { einheit: 'm²', fallen: [[63, t('Oben rechts fehlt ein Stück. Zieh es ab.', 'Arriba a la derecha falta un pedazo. Réstalo.', 'A piece is missing at the top right. Subtract it.'), () => 9 * 7], [71, t('Ein Teil wurde doppelt gezählt.', 'Contaste una parte dos veces.', 'You counted one part twice.'), () => 9 * 4 + 5 * 7]] }),
        zahl(t('Rund um die Bahn kommt ein Geländer. Wie viele Meter sind das?', 'Alrededor de la pista va una baranda. ¿Cuántos metros son?', 'A railing goes all the way around the park. How many metres is that?'), 32, () => umfang(BAHN), { einheit: 'm', fallen: [[25, t('Zwei Seiten fehlen. Sie haben im Bild keine Zahl.', 'Faltan dos lados. En el dibujo no tienen número.', 'Two sides are missing. They have no number in the picture.'), () => 9 + 4 + 5 + 7]] }),
      ],
      tipp: t('Rechne zuerst die beiden Seiten ohne Zahl aus.', 'Calcula primero los dos lados sin número.', 'First work out the two sides without a number.'),
      schritte: [
        s(t('Fehlende Seiten', 'Lados que faltan', 'Missing sides'), r`$$7-4=3\qquad9-5=4$$`),
        s(t('Fläche', 'Área', 'Area'), t(r`Unten liegt ein Rechteck mit $9$ m und $4$ m, darüber eines mit $5$ m und $3$ m.`, r`Abajo hay un rectángulo de $9$ m por $4$ m y encima uno de $5$ m por $3$ m.`, r`At the bottom there is a rectangle of $9$ m by $4$ m, above it one of $5$ m by $3$ m.`), r`$$9\mal4+5\mal3=36+15=51$$`),
        s(t('Umfang', 'Perímetro', 'Perimeter'), r`$$9+4+4+3+5+7=32$$`),
      ] },
    { id: 'pfuetze', niveau: 2, punkte: 4, rechner: false,
      titel: t('Wie groß ist die Pfütze?', '¿Qué tan grande es el charco?', 'How big is the puddle?'),
      aufgabe: [t(r`Malik legt ein Gitter über das Foto einer Pfütze. Jedes Kästchen steht für $1$ dm². $12$ Kästchen liegen ganz im Wasser. Durch $20$ Kästchen läuft der Rand. Alle anderen sind trocken.`, r`Malik pone una cuadrícula sobre la foto de un charco. Cada cuadrito representa $1$ dm². $12$ cuadritos están enteros en el agua. Por $20$ cuadritos pasa el borde. Todos los demás están secos.`, r`Malik puts a grid over the photo of a puddle. Each square stands for $1$ dm². $12$ squares lie completely in the water. The edge runs through $20$ squares. All the others are dry.`),
        { figur: koordinaten(0, 9, 0, 7, { achsen: false, flaechen: [{ ecken: PFUETZE }], strecken: rand(PFUETZE) }), alt: t('Eine rundliche Pfütze auf einem Gitter. Einige Kästchen liegen ganz darin, andere schneidet der Rand.', 'Un charco redondeado sobre una cuadrícula. Algunos cuadritos están enteros adentro; por otros pasa el borde.', 'A roundish puddle on a grid. Some squares lie completely inside, others are cut by the edge.') }],
      felder: [
        zahl(t('Die Pfütze ist kleiner als alle Kästchen zusammen, in denen Wasser ist. Wie viele Quadratdezimeter haben diese Kästchen?', 'El charco es más pequeño que todos los cuadritos con agua juntos. ¿Cuántos decímetros cuadrados tienen esos cuadritos?', 'The puddle is smaller than all the squares with water in them put together. How many square decimetres do these squares have?'), 32, () => GANZ + TEIL, { einheit: 'dm²', fallen: [[20, t('Die Kästchen ganz im Wasser gehören auch dazu.', 'También cuentan los cuadritos que están enteros en el agua.', 'The squares completely in the water count too.'), () => TEIL], [12, t('Auch am Rand ist in jedem Kästchen etwas Wasser.', 'También en los cuadritos del borde hay algo de agua.', 'There is some water in each square at the edge too.'), () => GANZ]] }),
        wahl(t('Drei Kinder schätzen, wie groß die Pfütze ist. Wer kann recht haben?', 'Tres niños estiman el tamaño del charco. ¿Quién puede tener razón?', 'Three children estimate how big the puddle is. Who can be right?'), [t(r`Ole: $9$ dm²`, r`Ole: $9$ dm²`, r`Ole: $9$ dm²`), t(r`Selma: $21$ dm²`, r`Selma: $21$ dm²`, r`Selma: $21$ dm²`), t(r`Kian: $35$ dm²`, r`Kian: $35$ dm²`, r`Kian: $35$ dm²`)], 1, () => [9, 21, 35].findIndex((v) => v > GANZ && v < GANZ + TEIL), { warum: [t(r`Schon die ganzen Kästchen sind mehr als $9$ dm².`, r`Solo los cuadritos enteros ya son más de $9$ dm².`, r`The whole squares alone are more than $9$ dm².`), null, t('So viele Kästchen mit Wasser gibt es gar nicht.', 'No hay tantos cuadritos con agua.', 'There are not that many squares with water in them.')] }),
        zahl(t('Malik nimmt ein feineres Gitter. Die Seiten der neuen Kästchen sind halb so lang. Wie viele Quadratzentimeter hat ein neues Kästchen?', 'Malik usa una cuadrícula más fina. Los lados de los cuadritos nuevos miden la mitad. ¿Cuántos centímetros cuadrados tiene un cuadrito nuevo?', 'Malik uses a finer grid. The sides of the new squares are half as long. How many square centimetres does a new square have?'), 25, () => (10 / 2) ** 2, { einheit: 'cm²', fallen: [[50, t('Beide Seiten sind halb so lang. In ein altes Kästchen passen vier neue.', 'Los dos lados miden la mitad. En un cuadrito anterior caben cuatro nuevos.', 'Both sides are half as long. Four new squares fit into one old one.'), () => 100 / 2], [5, t('So lang ist eine Seite. Gefragt ist die Fläche.', 'Eso mide un lado. Se pregunta por el área.', 'That is the length of a side. The question asks for the area.'), () => 10 / 2]] }),
      ],
      tipp: t(r`$1$ dm ist $10$ cm lang.`, r`$1$ dm mide $10$ cm.`, r`$1$ dm is $10$ cm long.`),
      schritte: [
        s(t('Alle Kästchen mit Wasser', 'Todos los cuadritos con agua', 'All the squares with water'), r`$$12+20=32$$`),
        s(t('Wer kann recht haben?', '¿Quién puede tener razón?', 'Who can be right?'), t(r`Die Pfütze ist größer als $12$ dm² und kleiner als $32$ dm². Nur $21$ dm² liegt dazwischen.`, r`El charco mide más de $12$ dm² y menos de $32$ dm². Solo $21$ dm² está entre los dos.`, r`The puddle is larger than $12$ dm² and smaller than $32$ dm². Only $21$ dm² lies in between.`)),
        s(t('Das feinere Gitter', 'La cuadrícula más fina', 'The finer grid'), t(r`Eine Seite ist $10\geteilt2=5$ cm lang.`, r`Un lado mide $10\geteilt2=5$ cm.`, r`One side is $10\geteilt2=5$ cm long.`), r`$$5\mal5=25$$`),
      ] },
    { id: 'drei-decken', niveau: 3, punkte: 5, rechner: false,
      titel: t('Decken für Maus, Bär und Kind', 'Mantas para ratón, oso y niño', 'Blankets for mouse, bear and child'),
      aufgabe: [t(r`Emil näht eine Decke für seine Stoffmaus. Sie ist $15$ cm lang und $10$ cm breit. Für den Stoffbären macht er beide Seiten doppelt so lang.`, r`Emil cose una manta para su ratón de peluche. Mide $15$ cm de largo y $10$ cm de ancho. Para el oso de peluche hace los dos lados el doble de largos.`, r`Emil sews a blanket for his toy mouse. It is $15$ cm long and $10$ cm wide. For his teddy bear he makes both sides twice as long.`)],
      felder: [
        zahl(t('Wie viele Quadratzentimeter hat die Decke für den Bären?', '¿Cuántos centímetros cuadrados tiene la manta del oso?', 'How many square centimetres does the bear’s blanket have?'), 600, () => 30 * 20, { einheit: 'cm²', fallen: [[300, t('Beide Seiten werden doppelt so lang, nicht nur eine.', 'Se duplican los dos lados, no solo uno.', 'Both sides are doubled, not just one.'), () => 2 * 15 * 10]] }),
        zahl(t('Wie viele Mausdecken passen genau auf die Bärendecke?', '¿Cuántas mantas del ratón caben justo sobre la del oso?', 'How many mouse blankets fit exactly onto the bear’s blanket?'), 4, () => 600 / 150, { fallen: [[2, t('Zwei passen nebeneinander. Darüber ist noch Platz.', 'Dos caben una al lado de la otra. Arriba queda lugar.', 'Two fit side by side. There is still room above them.'), () => 30 / 15]] }),
        zahl(t(r`Für sich selbst macht er jede Seite der Mausdecke $10$-mal so lang. Wie viele Quadratmeter hat seine Decke?`, r`Para sí mismo hace cada lado de la manta del ratón $10$ veces más largo. ¿Cuántos metros cuadrados tiene su manta?`, r`For himself he makes each side of the mouse blanket $10$ times as long. How many square metres does his blanket have?`), 1.5, () => (15 * 10 * (10 * 10)) / 10000, { einheit: 'm²', fallen: [[150, t(r`$1$ m² hat $10000$ cm², nicht $100$.`, r`$1$ m² tiene $10000$ cm², no $100$.`, r`$1$ m² has $10000$ cm², not $100$.`), () => 15000 / 100], [0.15, t('Beide Seiten werden zehnmal so lang.', 'Los dos lados miden diez veces más.', 'Both sides become ten times as long.'), () => (15 * 10 * 10) / 10000]] }),
      ],
      tipp: t('Zeichne die Bärendecke und leg die kleinen Decken hinein.', 'Dibuja la manta del oso y acomoda dentro las pequeñas.', 'Draw the bear’s blanket and lay the small ones inside it.'),
      schritte: [
        s(t('Die Bärendecke', 'La manta del oso', 'The bear’s blanket'), t(r`Sie ist $30$ cm lang und $20$ cm breit.`, r`Mide $30$ cm de largo y $20$ cm de ancho.`, r`It is $30$ cm long and $20$ cm wide.`), r`$$30\mal20=600$$`),
        s(t('Kleine Decken darauf', 'Mantas pequeñas encima', 'Small blankets on top'), t(r`Zwei nebeneinander, zwei übereinander: $2\mal2=4$.`, r`Dos a lo ancho y dos a lo alto: $2\mal2=4$.`, r`Two across and two up: $2\mal2=4$.`)),
        s(t('Emils Decke', 'La manta de Emil', 'Emil’s blanket'), t(r`$150$ cm sind $1.5$ m, $100$ cm sind $1$ m.`, r`$150$ cm son $1.5$ m y $100$ cm son $1$ m.`, r`$150$ cm is $1.5$ m, $100$ cm is $1$ m.`), r`$$1.5\mal1=1.5$$`),
      ] },
  ],
};
