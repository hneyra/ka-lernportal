import { t, r, s, zahl, wahl, diagramm, strichliste, bilddiagramm } from '../../../helfer.mjs';

const summe = (l) => l.reduce((a, b) => a + b, 0);
const SCHUHE = [16, 9, 5];
const ZAEHNE = { Ada: 4, Ben: 8, Cem: 7, Dora: 2 };
/** Kerne in den Kürbissen A bis D */
const KERNE = { A: 250, B: 400, C: 100, D: 350 }, ZU_ZWEIT = [['A', 'B'], ['A', 'C'], ['B', 'C']];
/** Herbstfest: Waffeln und Tee am Vormittag und am Nachmittag */
const FEST = [[35, 48], [26, 39]];
/** Bäume im Park; ein Kreis steht für 10 Bäume */
const PARK = [35, 20, 45], KREIS = 10;
/** Blumen: so viele Linien hoch sind die Säulen; 3 Linien sind 12 Blumen */
const LINIEN = [3, 5, 2], SCHRITT = 12 / LINIEN[0];

export default {
  id: 'tabellen-und-diagramme', reihe: 130, bereich: 'daten', farbe: 'indigo', vorher: ['klasse-2/striche-tabellen-zufall', 'zahlen-bis-1000'],
  slug: t('tabellen-und-diagramme', 'tablas-y-graficos', 'tables-and-charts'),
  titel: t('Tabellen und Diagramme', 'Tablas y gráficos', 'Tables and charts'),
  kurz: t(
    'Strichlisten, Tabellen, Säulen und Bilder lesen und damit Fragen beantworten.',
    'Leer listas de rayas, tablas, columnas y dibujos, y responder preguntas con ellos.',
    'Reading tally charts, tables, bar charts and pictograms, and using them to answer questions.',
  ),
  suche: t(
    'Daten Umfrage Strichliste Tabelle Säulendiagramm Balken Bilddiagramm Schaubild ablesen vergleichen zählen',
    'datos encuesta rayas tabla gráfico de barras columnas pictograma leer comparar contar',
    'data survey tally chart table bar chart pictogram read compare count',
  ),
  merke: [
    { titel: t('Die Strichliste', 'La lista de rayas', 'The tally chart'), text: [
      t('Beim Zählen setzt du Strich neben Strich. Nummer fünf liegt schräg über den anderen. Dann ist das Bündel voll.', 'Al contar pones una raya al lado de otra. La número cinco va inclinada sobre las demás. Entonces el grupo está completo.', 'When you count, you put mark next to mark. Number five lies slanted across the others. Then the bundle is full.'),
      { figur: strichliste([[t('Möwen', 'gaviotas', 'gulls'), 17]]), alt: t('Strichliste für Möwen: drei volle Bündel und zwei einzelne Striche.', 'Lista de rayas de gaviotas: tres grupos completos y dos rayas sueltas.', 'Tally chart for gulls: three full bundles and two single marks.') }, r`$$5+5+5+2=17$$`,
    ] },
    { titel: t('Die Tabelle', 'La tabla', 'The table'), text: [
      { tafel: [[t('Boote', 'Barcos', 'Boats'), t('rot', 'rojos', 'red'), t('blau', 'azules', 'blue')], [t('am See', 'en el lago', 'on the lake'), '7', '4'], [t('am Fluss', 'en el río', 'on the river'), '2', '9']] },
      t(r`Such die Zeile und die Spalte. Wo sie sich treffen, steht die Zahl. Am Fluss sind $9$ blaue Boote.`, r`Busca la fila y la columna. Donde se cruzan está el número. En el río hay $9$ barcos azules.`, r`Find the row and the column. The number is where they meet. There are $9$ blue boats on the river.`),
    ] },
    { titel: t('Das Säulendiagramm', 'El gráfico de columnas', 'The bar chart'), text: [
      { figur: diagramm([15, 25], ['A', 'B'], 30, 5, { jede: 2, breit: 4 }), alt: t('Säulendiagramm mit Linien bei 0, 5, 10 und so weiter bis 30. Beschriftet sind 0, 10, 20 und 30. Säule A reicht bis 15, Säule B bis 25.', 'Gráfico de columnas con líneas en 0, 5, 10 y así hasta 30. Tienen número 0, 10, 20 y 30. La columna A llega a 15 y la B a 25.', 'Bar chart with lines at 0, 5, 10 and so on up to 30. The labels are 0, 10, 20 and 30. Bar A reaches 15 and bar B reaches 25.') },
      t(r`Geh von der Säule nach links zu den Zahlen. Nicht jede Linie hat eine Zahl. Zwischen $10$ und $20$ liegt hier die $15$.`, r`Ve desde la columna hacia la izquierda, a los números. No todas las líneas tienen número. Entre $10$ y $20$ está aquí el $15$.`, r`Go left from the bar to the numbers. Not every line has a number. Here, $15$ is between $10$ and $20$.`),
    ] },
    { titel: t('Das Bilddiagramm', 'El pictograma', 'The pictogram'), text: [
      t(r`Ein Bild steht für mehrere Dinge. Lies zuerst, für wie viele. Steht ein Kreis für $10$, dann ist ein halber Kreis $5$.`, r`Un dibujo representa varias cosas. Lee primero cuántas. Si un círculo representa $10$, medio círculo es $5$.`, r`One picture stands for several things. First read how many. If a circle stands for $10$, half a circle is $5$.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t('Drei Kinder lassen flache Steine über das Wasser hüpfen. Das Diagramm zeigt die Hüpfer. Wie viele Hüpfer schafft Lea mehr als Tom?', 'Tres niños hacen rebotar piedras planas sobre el agua. El gráfico muestra los rebotes. ¿Cuántos rebotes más que Tom logra Lea?', 'Three children skip flat stones across the water. The chart shows the bounces. How many more bounces does Lea manage than Tom?'), { figur: diagramm([6, 9, 1], ['Juri', 'Lea', 'Tom'], 10, 1, { jede: 2 }), alt: t('Säulendiagramm mit Linien von 0 bis 10. Beschriftet sind 0, 2, 4, 6, 8 und 10. Juri reicht bis 6, Lea bis zur Linie zwischen 8 und 10, Tom bis zur Linie zwischen 0 und 2.', 'Gráfico de columnas con líneas de 0 a 10. Tienen número 0, 2, 4, 6, 8 y 10. Juri llega a 6, Lea a la línea entre 8 y 10, Tom a la línea entre 0 y 2.', 'Bar chart with lines from 0 to 10. The labels are 0, 2, 4, 6, 8 and 10. Juri reaches 6, Lea the line between 8 and 10, Tom the line between 0 and 2.') }],
    schritte: [
      s(t('Lea ablesen', 'Leer a Lea', 'Read off Lea'), t(r`Ihre Säule endet zwischen $8$ und $10$. Das ist $9$.`, r`Su columna termina entre $8$ y $10$. Eso es $9$.`, r`Her bar ends between $8$ and $10$. That is $9$.`)),
      s(t('Tom ablesen', 'Leer a Tom', 'Read off Tom'), t(r`Seine Säule endet zwischen $0$ und $2$. Das ist $1$.`, r`Su columna termina entre $0$ y $2$. Eso es $1$.`, r`His bar ends between $0$ and $2$. That is $1$.`)),
      s(t('Den Unterschied rechnen', 'Calcular la diferencia', 'Work out the difference'), r`$$9-1=8$$`),
    ],
    antwort: t(r`Lea schafft $8$ Hüpfer mehr als Tom.`, r`Lea logra $8$ rebotes más que Tom.`, r`Lea manages $8$ more bounces than Tom.`),
  },
  fehler: [
    { titel: t('Linien ohne Zahl übersehen', 'No ver las líneas sin número', 'Missing the lines without a number'), text: [t('Die Säule endet zwischen zwei Zahlen? Dann überlege, welche Zahl zu dieser Linie gehört.', '¿La columna termina entre dos números? Entonces piensa qué número va en esa línea.', 'Does the bar end between two numbers? Then work out which number belongs to that line.')] },
    { titel: t('Nur die Bilder gezählt', 'Contar solo los dibujos', 'Only counting the pictures'), text: [t(r`Drei Kreise sind nicht immer $3$. Steht ein Kreis für $10$, dann sind es $30$.`, r`Tres círculos no siempre son $3$. Si un círculo representa $10$, son $30$.`, r`Three circles are not always $3$. If one circle stands for $10$, it is $30$.`)] },
    { titel: t('In der Zeile verrutscht', 'Equivocarse de fila', 'Slipping into the wrong row'), text: [t('Leg ein Lineal unter die Zeile. Dann bleibst du in der richtigen Reihe.', 'Pon una regla debajo de la fila. Así no te pierdes.', 'Put a ruler under the row. Then you stay in the right place.')] },
  ],
  aufgaben: [
    { id: 'schuhregal', niveau: 1, punkte: 3, rechner: false,
      titel: t('Schuhe vor der Turnhalle', 'Zapatos delante del gimnasio', 'Shoes outside the gym'),
      aufgabe: [t('Pia zählt die Paare vor der Turnhalle. Für jedes Paar macht sie einen Strich.', 'Pia cuenta los pares delante del gimnasio. Por cada par hace una raya.', 'Pia counts the pairs outside the gym. She makes one mark for each pair.'), { figur: strichliste([[t('Turnschuhe', 'zapatillas', 'trainers'), SCHUHE[0]], [t('Stiefel', 'botas', 'boots'), SCHUHE[1]], [t('Sandalen', 'sandalias', 'sandals'), SCHUHE[2]]]), alt: t('Strichliste. Turnschuhe: 3 volle Bündel und 1 Strich. Stiefel: 1 volles Bündel und 4 Striche. Sandalen: 1 volles Bündel.', 'Lista de rayas. Zapatillas: 3 grupos completos y 1 raya. Botas: 1 grupo completo y 4 rayas. Sandalias: 1 grupo completo.', 'Tally chart. Trainers: 3 full bundles and 1 mark. Boots: 1 full bundle and 4 marks. Sandals: 1 full bundle.') }],
      felder: [
        zahl(t('Wie viele Paar Turnschuhe sind es?', '¿Cuántos pares de zapatillas hay?', 'How many pairs of trainers are there?'), 16, () => SCHUHE[0], { fallen: [[13, t('Der Strich quer zählt auch mit. Ein Bündel ist fünf.', 'La raya cruzada también cuenta. Un grupo es cinco.', 'The mark across counts too. A bundle is five.'), () => 3 * 4 + 1], [32, t('Gezählt sind Paare, nicht einzelne Schuhe.', 'Se cuentan pares, no zapatos sueltos.', 'It counts pairs, not single shoes.'), () => 2 * SCHUHE[0]]] }),
        zahl(t('Wie viele Paare hat Pia insgesamt gezählt?', '¿Cuántos pares contó Pia en total?', 'How many pairs did Pia count altogether?'), 30, () => summe(SCHUHE), { fallen: [[25, t('Da fehlt eine Zeile. Zähl auch die Sandalen mit.', 'Falta una fila. Cuenta también las sandalias.', 'A row is missing. Count the sandals too.'), () => SCHUHE[0] + SCHUHE[1]], [60, t('Gezählt sind Paare, nicht einzelne Schuhe.', 'Se cuentan pares, no zapatos sueltos.', 'It counts pairs, not single shoes.'), () => 2 * summe(SCHUHE)]] }),
        zahl(t('Wie viele Paar Turnschuhe mehr als Sandalen sind es?', '¿Cuántos pares de zapatillas más que de sandalias hay?', 'How many more pairs of trainers than sandals are there?'), 11, () => SCHUHE[0] - SCHUHE[2], { fallen: [[7, t('Das ist der Unterschied zu den Stiefeln.', 'Esa es la diferencia con las botas.', 'That is the difference from the boots.'), () => SCHUHE[0] - SCHUHE[1]], [21, t('Du suchst den Unterschied. Rechne minus.', 'Buscas la diferencia. Resta.', 'You want the difference. Subtract.'), () => SCHUHE[0] + SCHUHE[2]]] }),
      ],
      tipp: t('Zähl zuerst die vollen Bündel in Fünfern.', 'Cuenta primero los grupos completos de cinco en cinco.', 'Count the full bundles in fives first.'),
      schritte: [
        s(t('Turnschuhe', 'Zapatillas', 'Trainers'), r`$$5+5+5+1=16$$`),
        s(t('Alle Paare', 'Todos los pares', 'All the pairs'), t(r`Stiefel sind es $9$, Sandalen $5$.`, r`Hay $9$ de botas y $5$ de sandalias.`, r`There are $9$ of boots and $5$ of sandals.`), r`$$16+9+5=30$$`),
        s(t('Der Unterschied', 'La diferencia', 'The difference'), r`$$16-5=11$$`),
      ] },
    { id: 'wackelzaehne', niveau: 1, punkte: 4, rechner: false,
      titel: t('Wer hat schon Zahnlücken?', '¿A quién le faltan dientes?', 'Who has gaps in their teeth?'),
      aufgabe: [t('Vier Kinder zählen, wie viele Milchzähne ihnen schon ausgefallen sind.', 'Cuatro niños cuentan cuántos dientes de leche ya se les cayeron.', 'Four children count how many of their milk teeth have already fallen out.'), { figur: diagramm(Object.values(ZAEHNE), Object.keys(ZAEHNE), 9, 1, { jede: 3 }), alt: t('Säulendiagramm mit Linien von 0 bis 9. Beschriftet sind 0, 3, 6 und 9. Ada reicht bis eine Linie über der 3, Ben bis eine Linie unter der 9, Cem bis eine Linie über der 6 und Dora bis eine Linie unter der 3.', 'Gráfico de columnas con líneas de 0 a 9. Tienen número 0, 3, 6 y 9. Ada llega una línea por encima del 3, Ben una línea por debajo del 9, Cem una línea por encima del 6 y Dora una línea por debajo del 3.', 'Bar chart with lines from 0 to 9. The labels are 0, 3, 6 and 9. Ada reaches one line above 3, Ben one line below 9, Cem one line above 6 and Dora one line below 3.') }],
      felder: [
        zahl(t('Wie viele Zähne sind Cem ausgefallen?', '¿Cuántos dientes se le cayeron a Cem?', 'How many teeth has Cem lost?'), 7, () => ZAEHNE.Cem, { fallen: [[6, t('Die Säule geht noch eine Linie über die 6.', 'La columna sube una línea más que el 6.', 'The bar goes one line above 6.'), () => 6], [8, t('So viele sind es bei Ben. Seine Säule ist etwas höher.', 'Esos son los de Ben. Su columna es un poco más alta.', 'That is Ben’s number. His bar is a little higher.'), () => ZAEHNE.Ben]] }),
        zahl(t('Wie viele Zähne sind Ben mehr ausgefallen als Dora?', '¿Cuántos dientes más que a Dora se le cayeron a Ben?', 'How many more teeth has Ben lost than Dora?'), 6, () => ZAEHNE.Ben - ZAEHNE.Dora, { fallen: [[7, t('Bens Säule reicht nicht ganz bis zur 9.', 'La columna de Ben no llega del todo al 9.', 'Ben’s bar does not quite reach 9.'), () => 9 - ZAEHNE.Dora], [8, t('So viele sind es bei Ben. Gefragt ist der Unterschied.', 'Esos son los de Ben. Se pregunta la diferencia.', 'That is Ben’s number. The question is about the difference.'), () => ZAEHNE.Ben], [10, t('Du suchst den Unterschied. Rechne minus.', 'Buscas la diferencia. Resta.', 'You want the difference. Subtract.'), () => ZAEHNE.Ben + ZAEHNE.Dora]] }),
        wahl(t('Morgen fällt Dora noch ein Zahn aus und übermorgen wieder einer. Wer hat dann so viele Lücken wie Dora?', 'Mañana a Dora se le cae otro diente, y pasado mañana uno más. ¿Quién tiene entonces tantos huecos como Dora?', 'Tomorrow Dora loses another tooth, and the day after one more. Who then has as many gaps as Dora?'), ['Ada', 'Ben', 'Cem'], 0, () => ['Ada', 'Ben', 'Cem'].findIndex((k) => ZAEHNE[k] === ZAEHNE.Dora + 2), { warum: [null, t('Dafür müssten Dora viel mehr Zähne ausfallen.', 'Para eso a Dora se le tendrían que caer muchos más dientes.', 'Dora would have to lose many more teeth for that.'), t('Dafür müssten Dora viel mehr Zähne ausfallen.', 'Para eso a Dora se le tendrían que caer muchos más dientes.', 'Dora would have to lose many more teeth for that.')] }),
        zahl(t('Wie viele Zähne sind heute bei allen vier Kindern zusammen ausgefallen?', '¿Cuántos dientes se les cayeron hasta hoy a los cuatro niños juntos?', 'How many teeth have all four children lost together up to today?'), 21, () => summe(Object.values(ZAEHNE)), { fallen: [[19, t('Ein Kind fehlt noch. Hast du Dora mitgezählt?', 'Falta un niño. ¿Contaste a Dora?', 'One child is missing. Did you count Dora?'), () => summe(Object.values(ZAEHNE)) - ZAEHNE.Dora], [23, t('Rechne mit den Säulen von heute.', 'Usa las columnas de hoy.', 'Use the bars from today.'), () => summe(Object.values(ZAEHNE)) + 2]] }),
      ],
      tipp: t('Eine Linie weiter heißt hier: ein Zahn mehr.', 'Aquí, una línea más quiere decir un diente más.', 'Here, one line further means one more tooth.'),
      schritte: [
        s(t('Cem', 'Cem', 'Cem'), t('Eine Linie über der 6:', 'Una línea por encima del 6:', 'One line above 6:'), r`$$6+1=7$$`),
        s(t('Ben und Dora', 'Ben y Dora', 'Ben and Dora'), t(r`Ben: eine Linie unter der 9, also $8$. Dora: eine Linie unter der 3, also $2$.`, r`Ben: una línea por debajo del 9, o sea $8$. Dora: una línea por debajo del 3, o sea $2$.`, r`Ben: one line below 9, so $8$. Dora: one line below 3, so $2$.`), r`$$8-2=6$$`),
        s(t('Zwei Zähne mehr', 'Dos dientes más', 'Two more teeth'), r`$$2+2=4$$`, t(r`Bei Ada sind es auch $4$.`, r`A Ada también se le cayeron $4$.`, r`Ada has lost $4$ too.`)),
        s(t('Alle zusammen', 'Todos juntos', 'All together'), r`$$4+8+7+2=21$$`),
      ] },
    { id: 'kuerbiskerne', niveau: 2, punkte: 4, rechner: false,
      titel: t('Wie viele Kerne hat ein Kürbis?', '¿Cuántas semillas tiene una calabaza?', 'How many seeds are in a pumpkin?'),
      aufgabe: [t('Die Klasse höhlt vier Kürbisse aus und zählt die Kerne.', 'La clase vacía cuatro calabazas y cuenta las semillas.', 'The class hollows out four pumpkins and counts the seeds.'), { figur: diagramm(Object.values(KERNE), Object.keys(KERNE), 400, 50, { jede: 2 }), alt: t('Säulendiagramm mit einer Linie alle 50 Kerne. Beschriftet sind 0, 100, 200, 300 und 400. A reicht bis eine Linie über 200, B bis 400, C bis 100, D bis eine Linie über 300.', 'Gráfico de columnas con una línea cada 50 semillas. Tienen número 0, 100, 200, 300 y 400. A llega una línea por encima de 200, B a 400, C a 100 y D una línea por encima de 300.', 'Bar chart with a line every 50 seeds. The labels are 0, 100, 200, 300 and 400. A reaches one line above 200, B 400, C 100 and D one line above 300.') }],
      felder: [
        zahl(t('Wie viele Kerne waren in Kürbis A?', '¿Cuántas semillas había en la calabaza A?', 'How many seeds were in pumpkin A?'), 250, () => KERNE.A, { fallen: [[210, t(r`Von Linie zu Linie sind es mehr als $10$ Kerne.`, r`De una línea a otra hay más de $10$ semillas.`, r`From line to line it is more than $10$ seeds.`), () => 200 + 10], [201, t(r`Eine Linie weiter heißt hier nicht $1$ mehr.`, r`Aquí, una línea más no es $1$ más.`, r`Here, one line further does not mean $1$ more.`), () => 200 + 1]] }),
        zahl(t('Wie viele Kerne hatte B mehr als A?', '¿Cuántas semillas más que A tenía B?', 'How many more seeds did B have than A?'), 150, () => KERNE.B - KERNE.A, { fallen: [[650, t('So viele sind es zusammen. Gesucht ist der Unterschied.', 'Esas son las dos juntas. Se busca la diferencia.', 'That is both together. You want the difference.'), () => KERNE.B + KERNE.A], [250, t(r`Prüfe mit plus: $250+250$ ist nicht $400$.`, r`Comprueba con una suma: $250+250$ no es $400$.`, r`Check with plus: $250+250$ is not $400$.`), () => 500 - KERNE.A]] }),
        wahl(t('Welche zwei Kürbisse hatten zusammen genau so viele Kerne wie D?', '¿Qué dos calabazas tenían juntas exactamente las mismas semillas que D?', 'Which two pumpkins together had exactly as many seeds as D?'), [t('A und B', 'A y B', 'A and B'), t('A und C', 'A y C', 'A and C'), t('B und C', 'B y C', 'B and C')], 1, () => ZU_ZWEIT.findIndex(([a, b]) => KERNE[a] + KERNE[b] === KERNE.D), { warum: [t('B allein hatte schon mehr Kerne als D.', 'B sola ya tenía más semillas que D.', 'B alone already had more seeds than D.'), null, t('B allein hatte schon mehr Kerne als D.', 'B sola ya tenía más semillas que D.', 'B alone already had more seeds than D.')] }),
      ],
      tipp: t(r`Zwischen $200$ und $300$ liegt genau eine Linie. Welche Zahl gehört dorthin?`, r`Entre $200$ y $300$ hay justo una línea. ¿Qué número va ahí?`, r`There is exactly one line between $200$ and $300$. Which number belongs there?`),
      schritte: [
        s(t('Kürbis A', 'Calabaza A', 'Pumpkin A'), t('Die Linie liegt in der Mitte zwischen zwei Hundertern:', 'La línea está en la mitad entre dos centenas:', 'The line is halfway between two hundreds:'), r`$$200+50=250$$`),
        s(t('B und A', 'B y A', 'B and A'), r`$$400-250=150$$`),
        s(t('So viele wie D', 'Tantas como D', 'As many as D'), t(r`D hatte $350$ Kerne.`, r`D tenía $350$ semillas.`, r`D had $350$ seeds.`), r`$$250+100=350$$`, t('Das sind A und C.', 'Son A y C.', 'That is A and C.')),
      ] },
    { id: 'herbstfest', niveau: 2, punkte: 3, rechner: false,
      titel: t('Flecken auf der Tabelle', 'Manchas en la tabla', 'Stains on the table'),
      aufgabe: [t('Beim Herbstfest gab es Waffeln und Tee zu kaufen. Auf der Liste der Verkäufe sind drei Flecken. Dort stehen jetzt die Buchstaben A, B und C.', 'En la fiesta de otoño se vendieron waffles y té. En la lista de ventas hay tres manchas. Ahí están ahora las letras A, B y C.', 'Waffles and tea were sold at the autumn fair. There are three stains on the sales list. The letters A, B and C are there now.'),
        { tafel: [[t('Zeit', 'hora', 'time'), t('Waffeln', 'waffles', 'waffles'), t('Tee', 'té', 'tea'), t('Summe', 'total', 'total')], [t('Vormittag', 'mañana', 'morning'), '35', '48', 'A'], [t('Nachmittag', 'tarde', 'afternoon'), '26', 'B', '65'], [t('Summe', 'total', 'total'), '61', '87', 'C']] }],
      felder: [
        zahl(t('Welche Zahl gehört zu A?', '¿Qué número va en A?', 'Which number belongs to A?'), 83, () => summe(FEST[0]), { fallen: [[73, t('Denk an den Übertrag: Fünf und acht sind mehr als zehn.', 'Recuerda la decena que se lleva: cinco y ocho son más de diez.', 'Remember to carry the ten: five and eight are more than ten.'), () => 35 + 48 - 10]] }),
        zahl(t('Welche Zahl gehört zu B?', '¿Qué número va en B?', 'Which number belongs to B?'), 39, () => 87 - FEST[0][1], { fallen: [[91, t('Zusammen sind es 65. B muss also kleiner sein.', 'El total es 65. Entonces B debe ser menor.', 'The total is 65. So B must be smaller.'), () => 65 + 26], [49, t('Prüfe mit plus: Kommt mit 26 wirklich 65 heraus?', 'Comprueba con una suma: ¿con 26 de verdad da 65?', 'Check with plus: does it really make 65 with 26?'), () => 39 + 10]] }),
        zahl(t('Welche Zahl gehört zu C?', '¿Qué número va en C?', 'Which number belongs to C?'), 148, () => summe(FEST.flat()), { fallen: [[296, t('Du hast doppelt gezählt. Nimm nur die letzte Zeile.', 'Contaste dos veces. Usa solo la última fila.', 'You counted twice. Use only the last row.'), () => 2 * summe(FEST.flat())]] }),
      ],
      tipp: t('Geh in die Zeile mit dem Fleck. Welche zwei Zahlen kennst du dort schon?', 'Ve a la fila de la mancha. ¿Qué dos números ya conoces ahí?', 'Go to the row with the stain. Which two numbers do you already know there?'),
      schritte: [
        s(t('Fleck A', 'Mancha A', 'Stain A'), r`$$35+48=83$$`),
        s(t('Fleck B', 'Mancha B', 'Stain B'), r`$$65-26=39$$`),
        s(t('Fleck C', 'Mancha C', 'Stain C'), r`$$61+87=148$$`, t('Zur Probe die letzte Spalte:', 'Para comprobar, la última columna:', 'To check, the last column:'), r`$$83+65=148$$`),
      ] },
    { id: 'baeume-im-park', niveau: 2, punkte: 4, rechner: false,
      titel: t('Bäume im Park', 'Árboles en el parque', 'Trees in the park'),
      aufgabe: [t(r`Die Gärtnerin hat alle Bäume im Park gezählt. Ein ganzer Kreis steht für $10$ Bäume.`, r`La jardinera contó todos los árboles del parque. Un círculo entero representa $10$ árboles.`, r`The gardener has counted all the trees in the park. A whole circle stands for $10$ trees.`), { figur: bilddiagramm([[t('Eichen', 'robles', 'oaks'), (4 * PARK[0]) / KREIS], [t('Birken', 'abedules', 'birches'), (4 * PARK[1]) / KREIS], [t('Ahorne', 'arces', 'maples'), (4 * PARK[2]) / KREIS]], 5.4), alt: t('Bilddiagramm. Eichen: drei ganze Kreise und ein halber. Birken: zwei ganze Kreise. Ahorne: vier ganze Kreise und ein halber.', 'Pictograma. Robles: tres círculos enteros y medio. Abedules: dos círculos enteros. Arces: cuatro círculos enteros y medio.', 'Pictogram. Oaks: three whole circles and a half. Birches: two whole circles. Maples: four whole circles and a half.') }],
      felder: [
        zahl(t('Wie viele Eichen stehen im Park?', '¿Cuántos robles hay en el parque?', 'How many oaks are there in the park?'), 35, () => PARK[0], { fallen: [[4, t(r`Zähl nicht nur die Kreise. Jeder steht für $10$ Bäume.`, r`No cuentes solo los círculos. Cada uno representa $10$ árboles.`, r`Do not just count the circles. Each one stands for $10$ trees.`), () => Math.ceil(PARK[0] / KREIS)], [40, t('Der letzte Kreis ist nur halb.', 'El último círculo es solo medio.', 'The last circle is only a half.'), () => 4 * KREIS], [30, t('Der halbe Kreis zählt auch mit.', 'El medio círculo también cuenta.', 'The half circle counts too.'), () => 3 * KREIS]] }),
        zahl(t('Wie viele Bäume hat die Gärtnerin insgesamt gezählt?', '¿Cuántos árboles contó la jardinera en total?', 'How many trees did the gardener count altogether?'), 100, () => summe(PARK), { fallen: [[90, t('Zwei halbe Kreise sind zusammen noch ein ganzer.', 'Dos medios círculos forman otro círculo entero.', 'Two half circles make another whole one.'), () => (3 + 2 + 4) * KREIS]] }),
        zahl(t(r`In einem anderen Park stehen $60$ Linden. Wie viele Kreise musst du dafür malen?`, r`En otro parque hay $60$ tilos. ¿Cuántos círculos debes dibujar para ellos?`, r`There are $60$ lime trees in another park. How many circles must you draw for them?`), 6, () => 60 / KREIS, { fallen: [[60, t('Ein Kreis steht schon für zehn Bäume.', 'Un círculo ya representa diez árboles.', 'One circle already stands for ten trees.'), () => 60]] }),
      ],
      tipp: t('Zähl die ganzen Kreise in Zehnern. Wie viel ist ein halber Kreis?', 'Cuenta los círculos enteros de diez en diez. ¿Cuánto es medio círculo?', 'Count the whole circles in tens. How much is half a circle?'),
      schritte: [
        s(t('Die Eichen', 'Los robles', 'The oaks'), r`$$3\mal10+5=35$$`),
        s(t('Alle Bäume', 'Todos los árboles', 'All the trees'), t(r`Birken sind es $20$, Ahorne $45$.`, r`Hay $20$ abedules y $45$ arces.`, r`There are $20$ birches and $45$ maples.`), r`$$35+20+45=100$$`),
        s(t('Die Linden', 'Los tilos', 'The lime trees'), r`$$60\geteilt10=6$$`),
      ] },
    { id: 'ohne-zahlen', niveau: 3, punkte: 5, rechner: false,
      titel: t('Wo sind die Zahlen?', '¿Dónde están los números?', 'Where are the numbers?'),
      aufgabe: [t(r`Im Beet blühen rote, blaue und weiße Blumen. Jonna hat ein Diagramm gemalt. Aber sie hat die Zahlen am Rand vergessen. Sie weiß noch: Es sind $12$ rote Blumen.`, r`En el jardín hay flores rojas, azules y blancas. Jonna dibujó un gráfico. Pero olvidó los números del borde. Todavía recuerda que hay $12$ flores rojas.`, r`There are red, blue and white flowers in the flower bed. Jonna has drawn a chart. But she forgot the numbers at the side. She still knows there are $12$ red flowers.`), { figur: diagramm(LINIEN.map((n) => n * SCHRITT), [t('rot', 'rojas', 'red'), t('blau', 'azules', 'blue'), t('weiß', 'blancas', 'white')], 6 * SCHRITT, SCHRITT, { jede: 99 }), alt: t('Säulendiagramm, nur die 0 ist beschriftet. Darüber sind sechs Linien im gleichen Abstand. Rot reicht bis zur dritten Linie, blau bis zur fünften, weiß bis zur zweiten.', 'Gráfico de columnas; solo el 0 tiene número. Encima hay seis líneas a la misma distancia. Las rojas llegan a la tercera línea, las azules a la quinta y las blancas a la segunda.', 'Bar chart with only the 0 labelled. Above it there are six evenly spaced lines. Red reaches the third line, blue the fifth and white the second.') }],
      felder: [
        zahl(t('Für wie viele Blumen steht ein Schritt von Linie zu Linie?', '¿Cuántas flores representa un paso de una línea a otra?', 'How many flowers does one step from line to line stand for?'), 4, () => 12 / LINIEN[0], { fallen: [[3, t('So viele Linien hoch ist die rote Säule.', 'Esas son las líneas que mide la columna roja.', 'That is how many lines high the red bar is.'), () => LINIEN[0]], [1, t(r`Dann wären es nur $3$ rote Blumen.`, r`Entonces habría solo $3$ flores rojas.`, r`Then there would be only $3$ red flowers.`), () => LINIEN[0] / LINIEN[0]]] }),
        zahl(t('Wie viele blaue Blumen sind es?', '¿Cuántas flores azules hay?', 'How many blue flowers are there?'), 20, () => LINIEN[1] * SCHRITT, { fallen: [[14, t('Zwei Linien mehr sind nicht zwei Blumen mehr.', 'Dos líneas más no son dos flores más.', 'Two more lines are not two more flowers.'), () => 12 + LINIEN[1] - LINIEN[0]], [5, t('Das sind die Linien. Gefragt sind die Blumen.', 'Esas son las líneas. Se pregunta por las flores.', 'Those are the lines. The question is about the flowers.'), () => LINIEN[1]]] }),
        zahl(t(r`Es gibt auch $16$ gelbe Blumen. Bis zur wievielten Linie über der $0$ muss die Säule gehen?`, r`También hay $16$ flores amarillas. ¿Hasta qué línea por encima del $0$ debe llegar la columna? Escribe su número.`, r`There are also $16$ yellow flowers. How many lines above $0$ must the bar go?`), 4, () => 16 / SCHRITT, { fallen: [[7, t('Vier Blumen mehr als rot sind nur ein Schritt mehr.', 'Cuatro flores más que las rojas son solo un paso más.', 'Four more flowers than red is only one more step.'), () => 3 + 4], [5, t(r`Die Linie bei $0$ zählt nicht mit.`, r`La línea del $0$ no se cuenta.`, r`The line at $0$ does not count.`), () => 16 / SCHRITT + 1]] }),
      ],
      tipp: t('Die rote Säule ist drei Schritte hoch. Verteile die zwölf Blumen auf diese Schritte.', 'La columna roja mide tres pasos. Reparte las doce flores entre esos pasos.', 'The red bar is three steps high. Share the twelve flowers between these steps.'),
      schritte: [
        s(t('Ein Schritt', 'Un paso', 'One step'), r`$$12\geteilt3=4$$`),
        s(t('Blaue Blumen', 'Flores azules', 'Blue flowers'), t('Die blaue Säule ist fünf Schritte hoch:', 'La columna azul mide cinco pasos:', 'The blue bar is five steps high:'), r`$$5\mal4=20$$`),
        s(t('Gelbe Blumen', 'Flores amarillas', 'Yellow flowers'), r`$$16\geteilt4=4$$`, t(r`Die Säule geht bis zur Linie $4$.`, r`La columna llega hasta la línea $4$.`, r`The bar goes up to line $4$.`)),
      ] },
  ],
};
