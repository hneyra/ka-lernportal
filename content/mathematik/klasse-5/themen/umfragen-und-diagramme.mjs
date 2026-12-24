import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const st = (von, nach, stil) => ({ von, nach, stil });
const kasten = (a, b, c, d) => [[a, b], [c, b], [c, d], [a, d]];
const rand = (e) => e.map((q, i) => st(q, e[(i + 1) % e.length]));
/** Liegende Balken: Namen links, Zahlen unten, eine Linie je Schritt */
const balken = (werte, namen, oben, schritt) => { const X = (v) => (6 * v) / oben, y = (i) => werte.length - 1 - i, l = Array.from({ length: oben / schritt + 1 }, (_, i) => i * schritt);
  return { x: [-2.3, 6.4], y: [-0.6, werte.length + 0.1], flaechen: werte.map((v, i) => ({ ecken: kasten(0, y(i) + 0.2, X(v), y(i) + 0.8) })),
    strecken: [...l.slice(1).map((v) => st([X(v), 0], [X(v), werte.length], 'gitter')), st([0, 0], [6.2, 0], 'achse'), st([0, 0], [0, werte.length], 'achse'), ...werte.flatMap((v, i) => rand(kasten(0, y(i) + 0.2, X(v), y(i) + 0.8)))],
    texte: [...l.map((v) => ({ p: [X(v), 0], n: String(v), lage: 'u' })), ...namen.map((n, i) => ({ p: [0, y(i) + 0.5], n, lage: 'l' }))] }; };
/** Säulen; null lässt eine Säule weg und zeigt ein Fragezeichen */
const saeulen = (werte, namen, oben, schritt, mit = (v) => v) => { const n = werte.length, X = (i) => ((i + 0.5) * 6) / n, Y = (v) => (4 * v) / oben, b = 1.9 / n, l = Array.from({ length: oben / schritt + 1 }, (_, i) => i * schritt), k = werte.map((v, i) => [v, i]).filter(([v]) => v !== null);
  return { x: [-0.75, 6.3], y: [-0.6, 4.4], flaechen: k.map(([v, i]) => ({ ecken: kasten(X(i) - b, 0, X(i) + b, Y(v)) })),
    strecken: [...l.slice(1).map((v) => st([0, Y(v)], [6.1, Y(v)], 'gitter')), st([0, 0], [6.2, 0], 'achse'), st([0, 0], [0, 4.25], 'achse'), ...k.flatMap(([v, i]) => rand(kasten(X(i) - b, 0, X(i) + b, Y(v))))],
    texte: [...l.filter(mit).map((v) => ({ p: [0.05, Y(v)], n: String(v), lage: 'l' })), ...namen.map((q, i) => ({ p: [X(i), 0], n: q, lage: 'u' })), ...werte.flatMap((v, i) => (v === null ? [{ p: [X(i), 0.35], n: '?', lage: 'm' }] : []))] }; };
/** Strichliste in Fünferbündeln */
const striche = (zeilen) => ({ x: [-3.2, 7.4], y: [-0.4, zeilen.length * 1.1 + 0.1],
  strecken: zeilen.flatMap(([, n], j) => { const y = (zeilen.length - 1 - j) * 1.1; return Array.from({ length: n }, (_, i) => { const x = Math.floor(i / 5) * 2 + (i % 5) * 0.35; return i % 5 === 4 ? st([x - 1.6, y + 0.1], [x - 0.15, y + 0.62]) : st([x, y], [x, y + 0.72]); }); }),
  texte: zeilen.map(([n], j) => ({ p: [-0.4, (zeilen.length - 1 - j) * 1.1 + 0.36], n, lage: 'l' })) });
/** Bilddiagramm: ein Kreis steht für vier, ein halber für zwei */
const kugeln = (zeilen) => { const y = (j) => zeilen.length - 1 - j, l = zeilen.flatMap(([, v], j) => Array.from({ length: Math.ceil(v / 4) }, (_, i) => ({ m: [i * 0.95 + 0.5, y(j) + 0.5], halb: (i + 1) * 4 > v })));
  return { x: [-2.6, 6.2], y: [-0.1, zeilen.length + 0.1], sektoren: l.map((q) => ({ m: q.m, r: 0.38, von: 90, bis: q.halb ? 270 : 450 })), boegen: l.map((q) => ({ m: q.m, r: 0.38, von: 90, bis: q.halb ? 270 : 450 })),
    strecken: l.filter((q) => q.halb).map((q) => st([q.m[0], q.m[1] - 0.38], [q.m[0], q.m[1] + 0.38])), texte: zeilen.map(([n], j) => ({ p: [0, y(j) + 0.5], n, lage: 'l' })) }; };
const summe = (l) => l.reduce((a, b) => a + b, 0);
const AUTO = [7, 11, 14, 3], FARBE = [t('Rot', 'rojo', 'red'), t('Blau', 'azul', 'blue'), t('Silber', 'plateado', 'silver'), t('Grün', 'verde', 'green')];
const LEINE = [8, 13, 10, 3], WAESCHE = [t('T-Shirts', 'camisetas', 'T-shirts'), t('Socken', 'calcetines', 'socks'), t('Handtücher', 'toallas', 'towels'), t('Hosen', 'pantalones', 'trousers')];
const KROETE = [16, 10, 14], TAG = [t('Montag', 'lunes', 'Monday'), t('Dienstag', 'martes', 'Tuesday'), t('Mittwoch', 'miércoles', 'Wednesday')];
const BLUME = [45, 120, 180, 75];

export default {
  id: 'umfragen-und-diagramme', reihe: 190, bereich: 'daten', farbe: 'gruen', vorher: [],
  slug: t('umfragen-und-diagramme', 'encuestas-y-graficos', 'surveys-and-charts'),
  titel: t('Umfragen und Diagramme', 'Encuestas y gráficos', 'Surveys and charts'),
  kurz: t(
    'Gute Fragen stellen, Strichlisten führen und Säulen-, Balken- und Bilddiagramme lesen und zeichnen.',
    'Hacer buenas preguntas, llevar listas de rayitas y leer y dibujar gráficos de columnas, de barras y de dibujos.',
    'Asking good questions, keeping tallies and reading and drawing column charts, bar charts and pictograms.',
  ),
  suche: t(
    'Umfrage Daten Strichliste Häufigkeit Tabelle Diagramm Säulendiagramm Balkendiagramm Bilddiagramm Achse Einteilung ablesen zeichnen Befragung',
    'encuesta datos lista de rayitas frecuencia tabla gráfico de columnas gráfico de barras pictograma eje escala leer dibujar',
    'survey data tally frequency table chart column chart bar chart pictogram axis scale read draw questionnaire',
  ),
  merke: [
    { titel: t('Eine gute Umfrage', 'Una buena encuesta', 'A good survey'), text: [
      t('**Klare Frage:** Alle verstehen sie gleich. Am besten gibst du Antworten zum Ankreuzen vor.', '**Pregunta clara:** todos la entienden igual. Lo mejor es dar respuestas para marcar.', '**A clear question:** everyone understands it the same way. It is best to give answers to tick.'),
      t('**Die richtigen Leute:** Willst du etwas über die ganze Schule wissen, frag Kinder aus allen Klassen, nicht nur deine Freunde.', '**Las personas adecuadas:** si quieres saber algo de toda la escuela, pregunta a niños de todos los grados, no solo a tus amigos.', '**The right people:** if you want to know something about the whole school, ask children from all classes, not just your friends.'),
    ] },
    { titel: t('Strichliste', 'Lista de rayitas', 'Tally chart'), text: [
      { figur: striche([[t('Hund', 'perro', 'dog'), 8], [t('Katze', 'gato', 'cat'), 6]]), alt: t('Strichliste: Hund 8 Striche, Katze 6 Striche. Jeder fünfte Strich liegt quer über vier anderen.', 'Lista de rayitas: perro 8, gato 6. Cada quinta rayita cruza a otras cuatro.', 'Tally chart: dog 8 marks, cat 6 marks. Every fifth mark crosses the four before it.') },
      t(r`Ein Bündel besteht aus vier Strichen, die stehen, und einem, der quer darüberliegt. Beim Hund siehst du ein Bündel und $3$ einzelne Striche: $5+3=8$.`, r`Un grupo tiene cuatro rayitas de pie y una que las cruza. En el perro ves un grupo y $3$ rayitas sueltas: $5+3=8$.`, r`A bundle is made of four upright marks and one that lies across them. For the dog you see one bundle and $3$ single marks: $5+3=8$.`),
    ] },
    { titel: t('Säulen, Balken, Bilder', 'Columnas, barras, dibujos', 'Columns, bars, pictures'), text: [
      t('Im **Säulendiagramm** stehen die Rechtecke, im **Balkendiagramm** liegen sie. Je länger, desto mehr.', 'En el **gráfico de columnas** los rectángulos están de pie; en el de **barras**, acostados. Cuanto más largos, más hay.', 'In a **column chart** the rectangles stand up, in a **bar chart** they lie down. The longer they are, the more there is.'),
      t('Im **Bilddiagramm** steht jedes Bild für eine feste Anzahl. Lies zuerst, für wie viele.', 'En un **pictograma**, cada dibujo vale una cantidad fija. Lee primero cuánto vale.', 'In a **pictogram** each picture stands for a fixed number. First read how many it stands for.'),
    ] },
    { titel: t('Selbst zeichnen', 'Dibujar uno mismo', 'Drawing your own'), text: [
      t(r`Such die größte Zahl und überleg dir eine Einteilung, die auf dein Blatt passt. Bei Werten bis $90$ passt zum Beispiel $1$ Kästchen für $10$.`, r`Busca el número mayor y elige una escala que quepa en tu hoja. Para valores hasta $90$ sirve, por ejemplo, $1$ cuadrito para $10$.`, r`Find the largest number and choose a scale that fits on your page. For values up to $90$, for example, $1$ square for $10$ works well.`),
      t(r`Die Achse beginnt bei $0$, und alle Schritte sind gleich groß. Schreib an beide Achsen, was sie zeigen.`, r`El eje empieza en $0$ y todos los pasos son iguales. Escribe en los dos ejes qué muestran.`, r`The axis starts at $0$, and all the steps are equal. Write on both axes what they show.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Juna fragt $25$ Kinder: „Wie kommst du zum Training?“ $9$ kommen mit dem Rad, $4$ mit dem Auto, $5$ mit der Bahn. Die übrigen gehen zu Fuß. Zeichne ein Säulendiagramm.`, r`Juna pregunta a $25$ niños: «¿Cómo vienes al entrenamiento?». $9$ vienen en bici, $4$ en auto y $5$ en tren. Los demás vienen a pie. Dibuja un gráfico de columnas.`, r`Juna asks $25$ children: “How do you get to training?” $9$ come by bike, $4$ by car, $5$ by train. The others walk. Draw a column chart.`)],
    schritte: [
      s(t('Die fehlende Zahl', 'El número que falta', 'The missing number'), r`$$25-9-4-5=7$$`),
      s(t('Die Achse einteilen', 'Dividir el eje', 'Mark the axis'), t(r`Die größte Zahl ist $9$. Ein Kästchen für ein Kind passt gut.`, r`El número mayor es $9$. Un cuadrito por niño queda bien.`, r`The largest number is $9$. One square per child works well.`)),
      s(t('Zeichnen', 'Dibujar', 'Draw'), { figur: saeulen([9, 4, 5, 7], [t('Rad', 'bici', 'bike'), t('Auto', 'auto', 'car'), t('Bahn', 'tren', 'train'), t('zu Fuß', 'a pie', 'walk')], 10, 1, (v) => v % 2 === 0), alt: t('Säulendiagramm: Rad 9, Auto 4, Bahn 5, zu Fuß 7.', 'Gráfico de columnas: bici 9, auto 4, tren 5, a pie 7.', 'Column chart: bike 9, car 4, train 5, walk 7.') }),
    ],
    antwort: t(r`$7$ Kinder gehen zu Fuß. Alle vier Säulen zusammen ergeben $25$.`, r`$7$ niños vienen a pie. Las cuatro columnas juntas suman $25$.`, r`$7$ children walk. All four columns together add up to $25$.`),
  },
  fehler: [
    { titel: t('Kästchen gezählt statt Zahlen gelesen', 'Contar cuadritos en vez de leer números', 'Counting squares instead of reading numbers'), text: [t(r`Schau immer auf die Achse. Ein Schritt kann $1$, aber auch $5$ oder $20$ bedeuten.`, r`Mira siempre el eje. Un paso puede valer $1$, pero también $5$ o $20$.`, r`Always look at the axis. One step can mean $1$, but also $5$ or $20$.`)] },
    { titel: t('Die Achse beginnt nicht bei null', 'El eje no empieza en cero', 'The axis does not start at zero'), text: [t('Dann sehen kleine Unterschiede riesig aus. Lies die Zahlen ab, bevor du etwas behauptest.', 'Entonces las diferencias pequeñas parecen enormes. Lee los números antes de afirmar algo.', 'Then small differences look huge. Read the numbers before you claim anything.')] },
    { titel: t('Ungleiche Schritte', 'Pasos desiguales', 'Unequal steps'), text: [t(r`Auf der Achse darf nicht $0$, $5$, $10$, $20$ in gleichen Abständen stehen. Gleicher Abstand heißt immer gleich viel mehr.`, r`En el eje no pueden ir $0$, $5$, $10$, $20$ a distancias iguales. La misma distancia vale siempre lo mismo.`, r`The axis must not show $0$, $5$, $10$, $20$ at equal distances. Equal distance always means the same increase.`)] },
  ],
  aufgaben: [
    { id: 'autofarben', niveau: 1, punkte: 3, rechner: false,
      titel: t('Autos am Fenster', 'Autos por la ventana', 'Cars at the window'),
      aufgabe: [t('Ole sitzt krank am Fenster. Für jedes Auto, das vorbeifährt, macht er einen Strich.', 'Ole está enfermo y mira por la ventana. Por cada auto que pasa hace una rayita.', 'Ole is ill and sits by the window. He makes a mark for every car that goes past.'),
        { figur: striche(FARBE.map((n, i) => [n, AUTO[i]])), alt: t('Strichliste: Rot 7, Blau 11, Silber 14, Grün 3 Striche.', 'Lista de rayitas: rojo 7, azul 11, plateado 14, verde 3.', 'Tally chart: red 7, blue 11, silver 14, green 3 marks.') }],
      felder: [
        zahl(t('Wie viele blaue Autos waren es?', '¿Cuántos autos azules pasaron?', 'How many blue cars were there?'), 11, () => AUTO[1], { fallen: [[9, t('Der Querstrich zählt auch mit.', 'La rayita cruzada también cuenta.', 'The mark going across counts too.'), () => 2 * 4 + 1]] }),
        zahl(t('Ole schreibt alle Striche, egal welche Farbe, neu hintereinander auf. Wie viele volle Bündel werden es?', 'Ole vuelve a escribir todas las rayitas seguidas, sin importar el color. ¿Cuántos grupos completos salen?', 'Ole writes all the marks out again in one row, whatever the colour. How many full bundles does he get?'), 7, () => Math.floor(summe(AUTO) / 5), { fallen: [[5, t('Das sind die Bündel, die schon da sind. Die einzelnen Striche ergeben noch mehr.', 'Esos son los grupos que ya están. Con las rayitas sueltas salen más.', 'Those are the bundles already there. The single marks make some more.'), () => summe(AUTO.map((v) => Math.floor(v / 5)))], [35, t('Das sind alle Striche. In ein Bündel passen fünf.', 'Esas son todas las rayitas. En un grupo caben cinco.', 'That is all the marks. Five fit into one bundle.'), () => summe(AUTO)]] }),
        zahl(t('Wie viele silberne Autos müssten noch kommen, damit alle Bündel bei Silber voll sind?', '¿Cuántos autos plateados más harían falta para que todos los grupos de plateado queden completos?', 'How many more silver cars would have to come so that all the silver bundles are full?'), 1, () => (5 - (AUTO[2] % 5)) % 5, { fallen: [[4, t('So viele Striche sind im letzten Bündel schon da.', 'Esas rayitas ya están en el último grupo.', 'That is how many marks are already in the last bundle.'), () => AUTO[2] % 5]] }),
      ],
      tipp: t('Ein volles Bündel hat fünf Striche.', 'Un grupo completo tiene cinco rayitas.', 'A full bundle has five marks.'),
      schritte: [
        s(t('Blau', 'Azul', 'Blue'), r`$$5+5+1=11$$`),
        s(t('Alle Autos', 'Todos los autos', 'All the cars'), r`$$7+11+14+3=35$$`, r`$$35\geteilt5=7$$`),
        s(t('Silber', 'Plateado', 'Silver'), t(r`Es sind $14=5+5+4$. Im letzten Bündel fehlt $1$ Strich.`, r`Son $14=5+5+4$. Al último grupo le falta $1$ rayita.`, r`There are $14=5+5+4$. $1$ mark is missing in the last bundle.`)),
      ] },
    { id: 'waescheleine', niveau: 1, punkte: 3, rechner: false,
      titel: t('Auf der Wäscheleine', 'En el tendedero', 'On the washing line'),
      aufgabe: [t('Amira hat gezählt, was heute im Hof auf der Wäscheleine hängt.', 'Amira contó lo que hay hoy en el tendedero del patio.', 'Amira has counted what is hanging on the washing line in the yard today.'),
        { figur: balken(LEINE, WAESCHE, 14, 2), alt: t('Balkendiagramm mit einer Linie für je 2 Stück. T-Shirts bis 8, Socken in der Mitte zwischen 12 und 14, Handtücher bis 10, Hosen in der Mitte zwischen 2 und 4.', 'Gráfico de barras con una línea cada 2. Camisetas hasta 8, calcetines en el medio entre 12 y 14, toallas hasta 10, pantalones en el medio entre 2 y 4.', 'Bar chart with a line for every 2. T-shirts up to 8, socks halfway between 12 and 14, towels up to 10, trousers halfway between 2 and 4.') }],
      felder: [
        zahl(t('Wie viele Socken hängen auf der Leine?', '¿Cuántos calcetines hay en el tendedero?', 'How many socks are on the line?'), 13, () => LEINE[1], { fallen: [[6.5, t('Eine Linie steht für zwei Stück.', 'Una línea vale dos prendas.', 'One line stands for two things.'), () => LEINE[1] / 2], [12.5, t(r`Die Mitte zwischen $12$ und $14$ ist eine ganze Zahl.`, r`La mitad entre $12$ y $14$ es un número entero.`, r`Halfway between $12$ and $14$ is a whole number.`), () => 12 + 0.5]] }),
        zahl(t('Socken gehören zu zweit. Wie viele Paare könnten das höchstens sein?', 'Los calcetines van de dos en dos. ¿Cuántos pares podrían ser como máximo?', 'Socks come in twos. How many pairs could that be at most?'), 6, () => Math.floor(LEINE[1] / 2), { fallen: [[7, t('Für sieben Paare fehlt eine Socke.', 'Para siete pares falta un calcetín.', 'For seven pairs one sock is missing.'), () => Math.ceil(LEINE[1] / 2)], [26, t('Ein Paar sind zwei Socken. Teile.', 'Un par son dos calcetines. Divide.', 'A pair is two socks. Divide.'), () => LEINE[1] * 2]] }),
        wahl(t('Was kannst du aus dem Diagramm sicher ablesen?', '¿Qué puedes leer con seguridad en el gráfico?', 'What can you read from the chart for certain?'), [t('In dem Haus wohnen genau acht Menschen.', 'En la casa viven exactamente ocho personas.', 'Exactly eight people live in the house.'), t('Socken trocknen am schnellsten.', 'Los calcetines son lo que más rápido se seca.', 'Socks dry fastest.'), t('Es hängen mehr Handtücher als T-Shirts auf der Leine.', 'Hay más toallas que camisetas en el tendedero.', 'There are more towels than T-shirts on the line.')], 2, () => (LEINE[2] > LEINE[0] ? 2 : -1), { warum: [t('Eine Person kann auch zwei T-Shirts gewaschen haben.', 'Una persona pudo haber lavado dos camisetas.', 'One person may have washed two T-shirts.'), t('Darüber sagt das Diagramm nichts.', 'De eso el gráfico no dice nada.', 'The chart says nothing about that.'), null] }),
      ],
      tipp: t('Schau unten auf die Zahlen: Wie viel ist ein Schritt?', 'Mira los números de abajo: ¿cuánto vale un paso?', 'Look at the numbers at the bottom: how much is one step?'),
      schritte: [
        s(t('Socken', 'Calcetines', 'Socks'), t(r`Der Balken endet in der Mitte zwischen $12$ und $14$, also bei $13$.`, r`La barra termina en el medio entre $12$ y $14$, o sea, en $13$.`, r`The bar ends halfway between $12$ and $14$, so at $13$.`)),
        s(t('Paare', 'Pares', 'Pairs'), t(r`$6$ Paare sind $6\mal2=12$ Socken. Eine bleibt allein.`, r`$6$ pares son $6\mal2=12$ calcetines. Uno queda solo.`, r`$6$ pairs is $6\mal2=12$ socks. One is left on its own.`)),
        s(t('Was sicher ist', 'Lo que es seguro', 'What is certain'), t(r`$10$ Handtücher sind mehr als $8$ T-Shirts. Alles andere ist nur vermutet.`, r`$10$ toallas son más que $8$ camisetas. Lo demás es solo una suposición.`, r`$10$ towels is more than $8$ T-shirts. Everything else is only a guess.`)),
      ] },
    { id: 'fahrradstaender', niveau: 2, punkte: 3, rechner: false,
      titel: t('Wen soll man fragen?', '¿A quién hay que preguntar?', 'Who should you ask?'),
      aufgabe: [t(r`Selma möchte wissen, wie die $400$ Kinder ihrer Schule morgens zur Schule kommen. Sie stellt sich an den Fahrradständer und fragt $50$ Kinder. $45$ sagen: „Mit dem Rad.“`, r`Selma quiere saber cómo llegan en la mañana los $400$ niños de su escuela. Se pone junto al estacionamiento de bicicletas y pregunta a $50$ niños. $45$ dicen: «En bici».`, r`Selma wants to know how the $400$ children at her school get to school in the morning. She stands at the bike rack and asks $50$ children. $45$ say: “By bike.”`)],
      felder: [
        wahl(t('Warum hilft ihr das Ergebnis nicht?', '¿Por qué no le sirve el resultado?', 'Why does the result not help her?'), [t('Sie hat zu viele Kinder gefragt.', 'Preguntó a demasiados niños.', 'She asked too many children.'), t('Am Fahrradständer trifft sie fast nur Kinder mit Rad.', 'Junto a las bicis encuentra casi solo a niños que vienen en bici.', 'At the bike rack she meets almost only children with bikes.'), t('Die Frage hat keine richtige Antwort.', 'La pregunta no tiene una respuesta correcta.', 'The question has no right answer.')], 1, 'begriff', { warum: [t('Mehr Antworten machen eine Umfrage nicht schlechter.', 'Más respuestas no empeoran una encuesta.', 'More answers do not make a survey worse.'), null, t('Bei einer Umfrage gibt es kein Richtig oder Falsch.', 'En una encuesta no hay respuestas correctas ni incorrectas.', 'In a survey there is no right or wrong.')] }),
        wahl(t('Was ist besser?', '¿Qué es mejor?', 'What is better?'), [t('aus jeder Klasse ein paar Kinder auslosen', 'sortear algunos niños de cada salón', 'pick a few children from each class by drawing lots'), t('alle Kinder im Fußballverein fragen', 'preguntar a todos los del club de fútbol', 'ask everyone in the football club'), t('noch einen Tag am Fahrradständer fragen', 'preguntar un día más junto a las bicis', 'ask at the bike rack for another day')], 0, 'begriff', { warum: [null, t('Das sind wieder nur bestimmte Kinder.', 'Otra vez son solo ciertos niños.', 'That is only certain children again.'), t('Dann trifft sie wieder dieselben Kinder.', 'Entonces encuentra otra vez a los mismos niños.', 'Then she meets the same children again.')] }),
        zahl(t(r`In der neuen Umfrage fahren $12$ von $50$ Kindern Rad. Wie viele wären das ungefähr in der ganzen Schule?`, r`En la nueva encuesta, $12$ de $50$ niños vienen en bici. ¿Cuántos serían más o menos en toda la escuela?`, r`In the new survey $12$ out of $50$ children cycle. About how many would that be in the whole school?`), 96, () => (400 / 50) * 12, { fallen: [[362, t('Nicht addieren: Die Schule hat achtmal so viele Kinder.', 'No sumes: la escuela tiene ocho veces más niños.', 'Do not add: the school has eight times as many children.'), () => 400 - 50 + 12]] }),
      ],
      tipp: t('Hat jedes Kind der Schule die gleiche Chance, gefragt zu werden?', '¿Todos los niños de la escuela tienen la misma posibilidad de que les pregunten?', 'Does every child in the school have the same chance of being asked?'),
      schritte: [
        s(t('Der Ort', 'El lugar', 'The place'), t('Am Fahrradständer stehen vor allem Kinder mit Rad. Wer zu Fuß oder mit dem Bus kommt, wird kaum gefragt.', 'Junto a las bicis hay sobre todo niños con bici. A quien viene a pie o en autobús casi no le preguntan.', 'At the bike rack there are mostly children with bikes. Those who walk or come by bus are hardly asked.')),
        s(t('Besser auslosen', 'Mejor sortear', 'Better to draw lots'), t('Beim Losen in jeder Klasse kann jedes Kind drankommen.', 'Con un sorteo en cada salón, le puede tocar a cualquiera.', 'With lots drawn in each class, any child can be picked.')),
        s(t('Hochrechnen', 'Llevarlo a toda la escuela', 'Scaling up'), r`$$400\geteilt50=8\qquad8\mal12=96$$`),
      ] },
    { id: 'kroeten', niveau: 2, punkte: 4, rechner: false,
      titel: t('Kröten über die Straße tragen', 'Sapos que cruzan la calle', 'Carrying toads across the road'),
      aufgabe: [t(r`Im Frühling wandern Kröten zu ihrem Teich. Fatma und ihre Tante tragen sie abends sicher über die Straße. Fatma malt für jeden Tag Kreise. Ein ganzer Kreis bedeutet $4$ Kröten.`, r`En primavera, los sapos van a su estanque. Por la noche, Fatma y su tía los ayudan a cruzar la calle sin peligro. Fatma dibuja círculos para cada día. Un círculo entero vale $4$ sapos.`, r`In spring toads walk to their pond. In the evenings Fatma and her aunt carry them safely across the road. Fatma draws circles for each day. A full circle means $4$ toads.`),
        { figur: kugeln(TAG.map((n, i) => [n, KROETE[i]])), alt: t('Bilddiagramm. Montag: 4 ganze Kreise. Dienstag: 2 ganze und ein halber. Mittwoch: 3 ganze und ein halber.', 'Pictograma. Lunes: 4 círculos enteros. Martes: 2 enteros y medio. Miércoles: 3 enteros y medio.', 'Pictogram. Monday: 4 full circles. Tuesday: 2 full ones and a half. Wednesday: 3 full ones and a half.') }],
      felder: [
        zahl(t('Wie viele Kröten waren es am Mittwoch?', '¿Cuántos sapos fueron el miércoles?', 'How many toads were there on Wednesday?'), 14, () => 3 * 4 + 2, { fallen: [[3.5, t('Das sind die Kreise. Jeder steht für mehrere Kröten.', 'Esos son los círculos. Cada uno vale varios sapos.', 'Those are the circles. Each stands for several toads.'), () => 14 / 4], [16, t('Der letzte Kreis ist nur halb.', 'El último círculo es solo medio.', 'The last circle is only half.'), () => 4 * 4]] }),
        zahl(t('Wie viele Kröten waren es an allen drei Tagen zusammen?', '¿Cuántos sapos fueron en los tres días juntos?', 'How many toads were there on all three days together?'), 40, () => summe(KROETE)),
        zahl(t(r`Am Donnerstag waren es $18$ Kröten. Wie viele Kreise muss Fatma dafür malen?`, r`El jueves fueron $18$ sapos. ¿Cuántos círculos debe dibujar Fatma?`, r`On Thursday there were $18$ toads. How many circles must Fatma draw for them?`), 4.5, () => 18 / 4, { fallen: [[72, t('Nicht mal, sondern geteilt: Vier Kröten gehören zu einem Kreis.', 'No multipliques, divide: un círculo vale cuatro sapos.', 'Do not multiply, divide: one circle stands for four toads.'), () => 18 * 4], [4, t('Zwei Kröten fehlen noch.', 'Faltan dos sapos.', 'Two toads are missing.'), () => 16 / 4]] }),
      ],
      tipp: t('Ein halber Kreis bedeutet halb so viele Kröten.', 'Medio círculo vale la mitad de sapos.', 'Half a circle means half as many toads.'),
      schritte: [
        s(t('Mittwoch', 'Miércoles', 'Wednesday'), r`$$3\mal4+2=14$$`),
        s(t('Alle drei Tage', 'Los tres días', 'All three days'), t(r`Montag $4\mal4=16$, Dienstag $2\mal4+2=10$, Mittwoch $14$.`, r`Lunes $4\mal4=16$, martes $2\mal4+2=10$, miércoles $14$.`, r`Monday $4\mal4=16$, Tuesday $2\mal4+2=10$, Wednesday $14$.`), r`$$16+10+14=40$$`),
        s(t('Donnerstag', 'Jueves', 'Thursday'), r`$$18\geteilt4=4.5$$`, t('Das sind vier ganze Kreise und ein halber.', 'Son cuatro círculos enteros y uno medio.', 'That is four full circles and a half.')),
      ] },
    { id: 'sonnenblumen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Sonnenblumen im Schulgarten', 'Girasoles en el huerto escolar', 'Sunflowers in the school garden'),
      aufgabe: [t(r`Vier Kinder haben ihre Sonnenblumen gemessen: Emil $45$ cm, Juna $120$ cm, Malik $180$ cm und Frida $75$ cm. Zeichne ein Säulendiagramm. Auf der Achse soll $1$ Kästchen für $15$ cm stehen.`, r`Cuatro niños midieron sus girasoles: Emil $45$ cm, Juna $120$ cm, Malik $180$ cm y Frida $75$ cm. Dibuja un gráfico de columnas. En el eje, $1$ cuadrito debe valer $15$ cm.`, r`Four children have measured their sunflowers: Emil $45$ cm, Juna $120$ cm, Malik $180$ cm and Frida $75$ cm. Draw a column chart. On the axis, $1$ square should stand for $15$ cm.`)],
      felder: [
        zahl(t('Wie viele Kästchen hoch wird Fridas Säule?', '¿Cuántos cuadritos de alto tiene la columna de Frida?', 'How many squares high is Frida’s column?'), 5, () => BLUME[3] / 15, {}),
        zahl(t('Wie viele Kästchen hoch muss die Achse mindestens sein?', '¿Cuántos cuadritos de alto debe tener el eje como mínimo?', 'How many squares high must the axis be at least?'), 12, () => Math.max(...BLUME) / 15, { fallen: [[8, t('Junas Blume ist nicht die höchste.', 'El girasol de Juna no es el más alto.', 'Juna’s flower is not the tallest.'), () => 120 / 15]] }),
        wahl(t('Eine andere Einteilung ist schlecht, weil kaum etwas zu erkennen ist. Welche?', 'Una de estas escalas es mala porque casi no se distingue nada. ¿Cuál?', 'One of these scales is bad because you can hardly make anything out. Which one?'), [t(r`$1$ Kästchen für $10$ cm`, r`$1$ cuadrito para $10$ cm`, r`$1$ square for $10$ cm`), t(r`$1$ Kästchen für $20$ cm`, r`$1$ cuadrito para $20$ cm`, r`$1$ square for $20$ cm`), t(r`$1$ Kästchen für $100$ cm`, r`$1$ cuadrito para $100$ cm`, r`$1$ square for $100$ cm`)], 2, 'begriff', { warum: [t(r`Dann wird die höchste Säule $18$ Kästchen hoch. Das passt ins Heft.`, r`Así la columna más alta mide $18$ cuadritos. Cabe en el cuaderno.`, r`Then the tallest column is $18$ squares high. That fits in the exercise book.`), t(r`Dann wird die höchste Säule $9$ Kästchen hoch. Das passt gut.`, r`Así la columna más alta mide $9$ cuadritos. Queda bien.`, r`Then the tallest column is $9$ squares high. That works well.`), null] }),
      ],
      tipp: t(r`Wie oft passen $15$ cm in die Höhe?`, r`¿Cuántas veces caben $15$ cm en la altura?`, r`How many times does $15$ cm fit into the height?`),
      schritte: [
        s(t('Fridas Säule', 'La columna de Frida', 'Frida’s column'), r`$$75\geteilt15=5$$`),
        s(t('Die höchste Säule', 'La columna más alta', 'The tallest column'), r`$$180\geteilt15=12$$`),
        s(t('Die Einteilung', 'La escala', 'The scale'), t(r`Bei $100$ cm je Kästchen ist keine Säule höher als zwei Kästchen. Die Unterschiede sieht man kaum.`, r`Con $100$ cm por cuadrito, ninguna columna pasa de dos cuadritos. Casi no se ven las diferencias.`, r`With $100$ cm per square no column is higher than two squares. You can hardly see the differences.`)),
      ] },
    { id: 'ausflugsziel', niveau: 3, punkte: 5, rechner: false,
      titel: t('Die verdeckten Säulen', 'Las columnas tapadas', 'The hidden columns'),
      aufgabe: [t(r`Eine Klasse mit $30$ Kindern hat über das Ausflugsziel abgestimmt. Jedes Kind hatte eine Stimme. Auf zwei Säulen ist Saft gelaufen. Amira weiß noch: Der Zoo bekam doppelt so viele Stimmen wie der Kletterwald.`, r`Una clase de $30$ niños votó adónde ir de paseo. Cada niño tenía un voto. Sobre dos columnas cayó jugo. Amira recuerda: el zoológico tuvo el doble de votos que el parque de cuerdas.`, r`A class of $30$ children voted on where to go for a trip. Each child had one vote. Juice was spilt over two of the columns. Amira remembers: the zoo got twice as many votes as the climbing park.`),
        { figur: saeulen([6, 9, null, null], [t('Museum', 'museo', 'museum'), t('Bad', 'piscina', 'pool'), t('Zoo', 'zoo', 'zoo'), t('Klettern', 'cuerdas', 'climbing')], 12, 1, (v) => v % 3 === 0), alt: t('Säulendiagramm: Museum 6, Bad 9. Beim Zoo und beim Kletterwald steht nur ein Fragezeichen.', 'Gráfico de columnas: museo 6, piscina 9. En el zoo y en el parque de cuerdas hay solo un signo de pregunta.', 'Column chart: museum 6, pool 9. For the zoo and the climbing park there is only a question mark.') }],
      felder: [
        zahl(t('Wie viele Stimmen fehlen im Bild?', '¿Cuántos votos faltan en el gráfico?', 'How many votes are missing in the picture?'), 15, () => 30 - 6 - 9, { fallen: [[24, t('Das Bad muss auch noch weg.', 'También hay que restar la piscina.', 'You must subtract the pool too.'), () => 30 - 6]] }),
        zahl(t('Wie viele Stimmen bekam der Zoo?', '¿Cuántos votos tuvo el zoológico?', 'How many votes did the zoo get?'), 10, () => { for (let k = 0; k <= 15; k++) if (2 * k + k === 30 - 6 - 9) return 2 * k; return NaN; }, { fallen: [[7.5, t('Nicht halbieren: Der Zoo bekam doppelt so viele wie der Kletterwald.', 'No es la mitad: el zoológico tuvo el doble que el parque de cuerdas.', 'Do not halve: the zoo got twice as many as the climbing park.'), () => 15 / 2], [5, t('So viele bekam der Kletterwald.', 'Esos tuvo el parque de cuerdas.', 'That is how many the climbing park got.'), () => 15 / 3]] }),
        wahl(t('Wer hat gewonnen?', '¿Quién ganó?', 'Which one won?'), [t('das Bad', 'la piscina', 'the pool'), t('der Zoo', 'el zoológico', 'the zoo'), t('Bad und Zoo zugleich', 'la piscina y el zoológico a la vez', 'the pool and the zoo together')], 1, () => (9 > 10 ? 0 : 9 < 10 ? 1 : 2), { warum: [t('Das sieht nur so aus, weil die Säule vom Zoo fehlt.', 'Solo lo parece porque falta la columna del zoológico.', 'It only looks like it because the zoo’s column is missing.'), null, t('Der Zoo hat eine Stimme mehr.', 'El zoológico tiene un voto más.', 'The zoo has one more vote.')] }),
      ],
      tipp: t('Teile die fehlenden Stimmen in drei gleiche Teile. Zwei davon gehören dem Zoo.', 'Divide los votos que faltan en tres partes iguales. Dos son del zoológico.', 'Split the missing votes into three equal parts. Two of them belong to the zoo.'),
      schritte: [
        s(t('Was fehlt', 'Lo que falta', 'What is missing'), r`$$30-6-9=15$$`),
        s(t('Drei gleiche Teile', 'Tres partes iguales', 'Three equal parts'), t(r`$15\geteilt3=5$. Der Kletterwald bekam $5$ Stimmen, der Zoo $2\mal5=10$.`, r`$15\geteilt3=5$. El parque de cuerdas tuvo $5$ votos y el zoológico, $2\mal5=10$.`, r`$15\geteilt3=5$. The climbing park got $5$ votes, the zoo $2\mal5=10$.`)),
        s(t('Der Sieger', 'El ganador', 'The winner'), t(r`$10$ ist mehr als $9$. Der Zoo hat gewonnen.`, r`$10$ es más que $9$. Ganó el zoológico.`, r`$10$ is more than $9$. The zoo won.`)),
      ] },
  ],
};
