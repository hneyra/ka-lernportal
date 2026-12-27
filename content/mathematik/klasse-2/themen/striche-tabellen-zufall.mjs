import { t, r, s, zahl, wahl, strichliste, diagramm, bilddiagramm, reihe } from '../../../helfer.mjs';

const summe = (l) => l.reduce((a, b) => a + b, 0);
const VOEGEL = [13, 6, 9], NAMEN = [t('Spatz', 'gorrión', 'sparrow'), t('Fink', 'pinzón', 'finch'), t('Amsel', 'mirlo', 'blackbird')];
const STEINE = { Ute: [4, 8], Max: [6, 5] };
const TEICH = [7, 5, 8, 9], TIERE = [t('Frosch', 'rana', 'frog'), t('Ente', 'pato', 'duck'), t('Libelle', 'libélula', 'dragonfly'), t('Molch', 'tritón', 'newt')];
const KARTEN = [2, 4, 6, 8];
/** Ein Kreis steht für 2 Kinder: Werte in Vierteln eines Kreises */
const KURS = [10, 7, 4], kreise = (n) => (n / 2) * 4;
const RAD = ['A', 'B', 'A', 'A', 'B', 'A', 'A', 'B'];
const felder = (b) => RAD.filter((x) => x === b).length;
/** Was für alle, für manche oder für keine Karte stimmt */
const urteil = (l, f) => (l.every(f) ? 0 : l.some(f) ? 1 : 2);
const DREI = [t('sicher', 'seguro', 'certain'), t('möglich, aber nicht sicher', 'posible, pero no seguro', 'possible, but not certain'), t('unmöglich', 'imposible', 'impossible')];

export default {
  id: 'striche-tabellen-zufall', reihe: 160, bereich: 'daten', farbe: 'petrol', vorher: ['zahlen-bis-100'],
  slug: t('striche-tabellen-zufall', 'rayitas-tablas-y-azar', 'tallies-tables-and-chance'),
  titel: t('Striche, Tabellen, Zufall', 'Rayitas, tablas y azar', 'Tallies, tables and chance'),
  kurz: t('Mit Strichen zählen, Tabellen und Bilder lesen. Was ist sicher, möglich, unmöglich?', 'Contar con rayitas, leer tablas y gráficos. ¿Qué es seguro, posible o imposible?', 'Count with tallies, read tables and charts. What is certain, possible or impossible?'),
  suche: t(
    'Strichliste Striche zählen Tabelle Säulendiagramm Bilddiagramm Daten Zufall sicher möglich unmöglich Wahrscheinlichkeit Grundschule',
    'conteo rayitas palitos tabla gráfico de barras pictograma datos azar seguro posible imposible probabilidad primaria',
    'tally marks count table bar chart pictogram data chance certain possible impossible probability primary school',
  ),
  merke: [
    { titel: t('Strichliste', 'Lista de rayitas', 'Tally chart'), text: [
      { figur: strichliste([[t('Hüte', 'gorros', 'hats'), 8]]), alt: t('Strichliste für Hüte: ein Bündel aus 5 Strichen und 3 einzelne Striche.', 'Rayitas para gorros: un grupo de 5 y 3 sueltas.', 'Tallies for hats: one bundle of 5 and 3 single marks.') },
      t('Zähle mit Strichen: ein Strich für jeden Hut. Der fünfte Strich geht quer.', 'Cuenta con rayitas: una rayita por cada gorro. La quinta va cruzada.', 'Count with marks: one mark for each hat. The fifth mark goes across.'),
      r`$$5+3=8$$`,
    ] },
    { titel: t('Tabelle', 'Tabla', 'Table'), text: [
      { tabelle: [['', t('Birnen', 'peras', 'pears'), t('Pflaumen', 'ciruelas', 'plums')], [t('Korb', 'cesta', 'basket'), '$7$', '$3$'], [t('Kiste', 'caja', 'box'), '$2$', '$9$']] },
      t(r`Geh in der Zeile nach rechts und in der Spalte nach unten. In der Kiste sind $9$ Pflaumen.`, r`Avanza por la fila hacia la derecha y por la columna hacia abajo. En la caja hay $9$ ciruelas.`, r`Go across the row and down the column. There are $9$ plums in the box.`),
    ] },
    { titel: t('Säulen', 'Barras', 'Bars'), text: [
      { figur: diagramm([5, 2], ['A', 'B'], 6, 1), alt: t('Zwei Säulen. A reicht bis 5, B bis 2.', 'Dos barras. A llega a 5 y B a 2.', 'Two bars. A goes up to 5, B up to 2.') },
      t('Schau, wo die Säule oben aufhört. Geh dann nach links zur Zahl.', 'Mira dónde termina la barra arriba. Después ve a la izquierda hasta el número.', 'See where the bar ends at the top. Then go left to the number.'),
    ] },
    { titel: t('Sicher, möglich, unmöglich', 'Seguro, posible, imposible', 'Certain, possible, impossible'), text: [
      { tabelle: [[t('sicher', 'seguro', 'certain'), t('Es passiert immer. Nach der Nacht kommt der Morgen.', 'Pasa siempre. Después de la noche viene la mañana.', 'It always happens. After the night comes the morning.')], [t('möglich', 'posible', 'possible'), t('Es kann passieren. Du findest heute eine Feder.', 'Puede pasar. Hoy encuentras una pluma.', 'It can happen. You find a feather today.')], [t('unmöglich', 'imposible', 'impossible'), t('Es passiert nie. Ein Stein singt ein Lied.', 'No pasa nunca. Una piedra canta una canción.', 'It never happens. A stone sings a song.')]] },
    ] },
  ],
  beispiel: {
    aufgabe: [t('Juna sammelt Flaschendeckel und führt eine Strichliste. Wie viele blaue Deckel sind es mehr als gelbe?', 'Juna junta tapas de botella y las anota con rayitas. ¿Cuántas tapas azules hay más que amarillas?', 'Juna collects bottle tops and keeps a tally chart. How many more blue tops are there than yellow ones?'), { figur: strichliste([[t('blau', 'azules', 'blue'), 11], [t('gelb', 'amarillas', 'yellow'), 7]]), alt: t('Strichliste. Blau: 2 Bündel und 1 Strich. Gelb: 1 Bündel und 2 Striche.', 'Lista de rayitas. Azules: 2 grupos y 1 rayita. Amarillas: 1 grupo y 2 rayitas.', 'Tally chart. Blue: 2 bundles and 1 mark. Yellow: 1 bundle and 2 marks.') }],
    schritte: [
      s(t('Blaue Deckel', 'Tapas azules', 'Blue tops'), r`$$5+5+1=11$$`),
      s(t('Gelbe Deckel', 'Tapas amarillas', 'Yellow tops'), r`$$5+2=7$$`),
      s(t('Der Unterschied', 'La diferencia', 'The difference'), r`$$11-7=4$$`),
    ],
    antwort: t(r`Es sind $4$ blaue Deckel mehr.`, r`Hay $4$ tapas azules más.`, r`There are $4$ more blue tops.`),
  },
  fehler: [
    { titel: t('Das Bündel falsch gezählt', 'Contar mal el grupo', 'Counting the bundle wrongly'), text: [
      t(r`Vier Striche und ein Querstrich sind $5$, nicht $4$ und nicht $6$.`, r`Cuatro rayitas y una cruzada son $5$, no $4$ ni $6$.`, r`Four marks and one across make $5$, not $4$ and not $6$.`)] },
    { titel: t('In der falschen Zeile gelesen', 'Leer en la fila equivocada', 'Reading the wrong row'), text: [
      t('Leg den Finger auf die Zeile. Dann verrutschst du nicht.', 'Pon el dedo en la fila. Así no te equivocas.', 'Put your finger on the row. Then you do not slip.')] },
    { titel: t('Möglich ist nicht sicher', 'Posible no es seguro', 'Possible is not certain'), text: [
      t('Etwas kann oft passieren und trotzdem einmal nicht. Dann ist es nicht sicher.', 'Algo puede pasar muchas veces y una vez no. Entonces no es seguro.', 'Something can happen often and still not happen once. Then it is not certain.')] },
  ],
  aufgaben: [
    { id: 'voegel-am-fenster', niveau: 1, punkte: 3, rechner: false,
      titel: t('Vögel am Fenster', 'Pájaros en la ventana', 'Birds at the window'),
      aufgabe: [t('Karim zählt im Winter die Vögel am Futterhaus.', 'En invierno, Karim cuenta los pájaros en el comedero.', 'In winter Karim counts the birds at the bird table.'), { figur: strichliste(NAMEN.map((n, i) => [n, VOEGEL[i]])), alt: t('Strichliste. Spatz: 2 Bündel und 3 Striche. Fink: 1 Bündel und 1 Strich. Amsel: 1 Bündel und 4 Striche.', 'Lista de rayitas. Gorrión: 2 grupos y 3 rayitas. Pinzón: 1 grupo y 1 rayita. Mirlo: 1 grupo y 4 rayitas.', 'Tally chart. Sparrow: 2 bundles and 3 marks. Finch: 1 bundle and 1 mark. Blackbird: 1 bundle and 4 marks.') }],
      felder: [
        zahl(t('Wie viele Spatzen hat er gezählt?', '¿Cuántos gorriones contó?', 'How many sparrows did he count?'), 13, () => 5 + 5 + 3, { fallen: [[11, t('Der Querstrich zählt auch. Jedes Bündel ist fünf.', 'La rayita cruzada también cuenta. Cada grupo es cinco.', 'The mark across counts too. Each bundle is five.'), () => 4 + 4 + 3], [5, t('Zähle die Striche, nicht die Bündel.', 'Cuenta las rayitas, no los grupos.', 'Count the marks, not the bundles.'), () => 2 + 3], [23, t(r`Ein Bündel ist $5$, nicht $10$.`, r`Un grupo es $5$, no $10$.`, r`A bundle is $5$, not $10$.`), () => 10 + 10 + 3]] }),
        zahl(t('Wie viele Amseln fehlen noch, bis das zweite Bündel voll ist?', '¿Cuántos mirlos faltan para completar el segundo grupo?', 'How many more blackbirds are needed to fill the second bundle?'), 1, () => 2 * 5 - VOEGEL[2], { fallen: [[4, t('So viele Striche stehen schon im zweiten Bündel.', 'Esas rayitas ya están en el segundo grupo.', 'That is how many marks are already in the second bundle.'), () => VOEGEL[2] - 5]] }),
        zahl(t('Wie viele Vögel sind es insgesamt?', '¿Cuántos pájaros son en total?', 'How many birds are there in total?'), 28, () => summe(VOEGEL), { fallen: [[24, t('Der Querstrich zählt bei jedem Bündel mit.', 'La rayita cruzada cuenta en cada grupo.', 'The mark across counts in every bundle.'), () => 4 * 4 + 3 + 1 + 4], [22, t('Die Finken fehlen noch.', 'Faltan los pinzones.', 'The finches are missing.'), () => VOEGEL[0] + VOEGEL[2]], [3, t('Zähle alle Vögel, nicht die Sorten.', 'Cuenta todos los pájaros, no los tipos.', 'Count all the birds, not the kinds.'), () => VOEGEL.length]] }),
      ],
      tipp: t(r`Zähle zuerst die Bündel: $5$, $10$, …`, r`Cuenta primero los grupos: $5$, $10$, …`, r`Count the bundles first: $5$, $10$, …`),
      schritte: [
        s(t('Spatzen', 'Gorriones', 'Sparrows'), r`$$5+5+3=13$$`),
        s(t('Amseln', 'Mirlos', 'Blackbirds'), t(r`Im zweiten Bündel stehen $4$ Striche. Es fehlt $1$.`, r`En el segundo grupo hay $4$ rayitas. Falta $1$.`, r`There are $4$ marks in the second bundle. $1$ is missing.`)),
        s(t('Alle Vögel', 'Todos los pájaros', 'All the birds'), r`$$13+6+9=28$$`),
      ] },
    { id: 'steine-suchen', niveau: 1, punkte: 4, rechner: false,
      titel: t('Glitzersteine im Sand', 'Piedras brillantes en la arena', 'Sparkling stones in the sand'),
      aufgabe: [t('Ute und Max haben Glitzersteine gesucht.', 'Ute y Max buscaron piedras brillantes.', 'Ute and Max looked for sparkling stones.'), { tabelle: [['', t('rote', 'rojas', 'red'), t('grüne', 'verdes', 'green')], ['Ute', '$4$', '$8$'], ['Max', '$6$', '$5$']] }],
      felder: [
        zahl(t('Wie viele grüne Steine hat Max?', '¿Cuántas piedras verdes tiene Max?', 'How many green stones does Max have?'), 5, () => STEINE.Max[1], { fallen: [[6, t('Das sind seine roten Steine.', 'Esas son sus piedras rojas.', 'Those are his red stones.'), () => STEINE.Max[0]], [8, t('Das ist die Zeile von Ute.', 'Esa es la fila de Ute.', 'That is Ute’s row.'), () => STEINE.Ute[1]]] }),
        zahl(t('Wie viele Steine hat Ute zusammen?', '¿Cuántas piedras tiene Ute en total?', 'How many stones does Ute have altogether?'), 12, () => summe(STEINE.Ute), { fallen: [[10, t('Das sind alle roten Steine. Bleib in der Zeile von Ute.', 'Esas son todas las rojas. Quédate en la fila de Ute.', 'Those are all the red stones. Stay in Ute’s row.'), () => STEINE.Ute[0] + STEINE.Max[0]], [11, t('Das sind die Steine von Max.', 'Esas son las piedras de Max.', 'Those are Max’s stones.'), () => summe(STEINE.Max)], [4, t('Zähle rote und grüne zusammen.', 'Suma las rojas y las verdes.', 'Add the red and the green ones.')]] }),
        zahl(t('Wie viele rote Steine haben beide zusammen?', '¿Cuántas piedras rojas tienen los dos juntos?', 'How many red stones do they have altogether?'), 10, () => STEINE.Ute[0] + STEINE.Max[0], { fallen: [[13, t('Das sind die grünen Steine.', 'Esas son las verdes.', 'Those are the green ones.'), () => STEINE.Ute[1] + STEINE.Max[1]], [12, t('Das sind die Steine von Ute. Geh nach unten, nicht nach rechts.', 'Esas son las de Ute. Ve hacia abajo, no hacia la derecha.', 'Those are Ute’s stones. Go down, not across.'), () => summe(STEINE.Ute)]] }),
      ],
      tipp: t('Such zuerst den Namen, dann die Farbe.', 'Busca primero el nombre y después el color.', 'Find the name first, then the colour.'),
      schritte: [
        s(t('Max und Grün', 'Max y verde', 'Max and green'), t(r`Zeile Max, Spalte grün: $5$.`, r`Fila de Max, columna verde: $5$.`, r`Row Max, column green: $5$.`)),
        s(t('Alle von Ute', 'Todas las de Ute', 'All of Ute’s'), r`$$4+8=12$$`),
        s(t('Alle roten', 'Todas las rojas', 'All the red ones'), r`$$4+6=10$$`),
      ] },
    { id: 'tiere-am-teich', niveau: 2, punkte: 4, rechner: false,
      titel: t('Tiere am Teich', 'Animales en el estanque', 'Animals at the pond'),
      aufgabe: [t('So viele Tiere hat Edda am Teich gesehen:', 'Estos son los animales que Edda vio en el estanque:', 'This is how many animals Edda saw at the pond:'), { figur: diagramm(TEICH, TIERE, 10, 1, { jede: 2 }), alt: t('Säulendiagramm. Frosch: eine Linie über 6. Ente: eine Linie über 4. Libelle: bis 8. Molch: eine Linie über 8.', 'Gráfico de barras. Rana: una línea por encima del 6. Pato: una línea por encima del 4. Libélula: hasta 8. Tritón: una línea por encima del 8.', 'Bar chart. Frog: one line above 6. Duck: one line above 4. Dragonfly: up to 8. Newt: one line above 8.') }],
      felder: [
        zahl(t('Wie viele Frösche sind es?', '¿Cuántas ranas son?', 'How many frogs are there?'), 7, () => TEICH[0], { fallen: [[6, t('Die Säule geht noch eine Linie höher.', 'La barra sube una línea más.', 'The bar goes one line higher.'), () => TEICH[0] - 1], [8, t(r`Bis zur Linie mit der $8$ reicht die Säule nicht.`, r`La barra no llega a la línea del $8$.`, r`The bar does not reach the line with the $8$.`), () => TEICH[0] + 1]] }),
        zahl(t('Wie viele Libellen sind es mehr als Enten?', '¿Cuántas libélulas hay más que patos?', 'How many more dragonflies are there than ducks?'), 3, () => TEICH[2] - TEICH[1], { fallen: [[13, t('„Mehr als“ heißt hier: Suche den Unterschied.', '«Más que» aquí es buscar la diferencia.', '“More than” means here: find the difference.'), () => TEICH[2] + TEICH[1]], [8, t('So viele Libellen sind es. Vergleiche mit den Enten.', 'Esas son las libélulas. Compara con los patos.', 'That is the number of dragonflies. Compare with the ducks.'), () => TEICH[2]], [4, t('Bei den Enten ist es eine Linie über der Vier.', 'Los patos llegan a una línea por encima del cuatro.', 'The ducks are one line above four.'), () => 8 - 4]] }),
        wahl(t(r`Jetzt landen noch $4$ Enten. Von welchen Tieren gibt es dann genauso viele?`, r`Ahora llegan $4$ patos más. ¿De qué animales hay entonces la misma cantidad?`, r`Now $4$ more ducks land. Which animals are there just as many of then?`), [t('Frösche', 'ranas', 'frogs'), t('Libellen', 'libélulas', 'dragonflies'), t('Molche', 'tritones', 'newts')], 2, () => [TEICH[0], TEICH[2], TEICH[3]].indexOf(TEICH[1] + 4), { warum: [t(r`Dann wären es nur $7$ Enten.`, r`Entonces serían solo $7$ patos.`, r`Then there would be only $7$ ducks.`), t(r`Dann wären es nur $8$ Enten.`, r`Entonces serían solo $8$ patos.`, r`Then there would be only $8$ ducks.`), null] }),
      ],
      tipp: t('Jede Linie ist ein Tier. Nur jede zweite Linie hat eine Zahl.', 'Cada línea es un animal. Solo una de cada dos líneas tiene número.', 'Each line is one animal. Only every second line has a number.'),
      schritte: [
        s(t('Frösche', 'Ranas', 'Frogs'), t(r`Eine Linie über der $6$: Das ist $7$.`, r`Una línea por encima del $6$: es $7$.`, r`One line above $6$: that is $7$.`)),
        s(t('Libellen und Enten', 'Libélulas y patos', 'Dragonflies and ducks'), r`$$8-5=3$$`),
        s(t('Mehr Enten', 'Más patos', 'More ducks'), r`$$5+4=9$$`, t(r`Es gibt auch $9$ Molche.`, r`También hay $9$ tritones.`, r`There are $9$ newts too.`)),
      ] },
    { id: 'karten-ziehen', niveau: 2, punkte: 3, rechner: false,
      titel: t('Karten aus dem Hut', 'Cartas del sombrero', 'Cards from the hat'),
      aufgabe: [t('In einem Hut liegen diese vier Karten. Du ziehst eine, ohne hinzuschauen.', 'En un sombrero están estas cuatro cartas. Sacas una sin mirar.', 'These four cards are in a hat. You take one without looking.'), reihe(KARTEN)],
      felder: [
        wahl(t(r`Die Zahl ist kleiner als $10$. Das ist …`, r`El número es menor que $10$. Eso es…`, r`The number is less than $10$. That is …`), DREI, 0, () => urteil(KARTEN, (x) => x < 10), { warum: [null, t('Probiere alle vier Karten. Es stimmt bei jeder.', 'Prueba las cuatro cartas. Se cumple en todas.', 'Try all four cards. It is true for every one.'), t(r`Alle vier Zahlen sind kleiner als $10$.`, r`Los cuatro números son menores que $10$.`, r`All four numbers are less than $10$.`)] }),
        wahl(t(r`Du ziehst die $3$. Das ist …`, r`Sacas el $3$. Eso es…`, r`You take the $3$. That is …`), DREI, 2, () => urteil(KARTEN, (x) => x === 3), { warum: [t(r`Schau genau: Gibt es eine $3$?`, r`Mira bien: ¿hay un $3$?`, r`Look closely: is there a $3$?`), t(r`Im Hut liegt gar keine $3$.`, r`En el sombrero no hay ningún $3$.`, r`There is no $3$ in the hat.`), null] }),
        wahl(t(r`Die Zahl ist größer als $5$. Das ist …`, r`El número es mayor que $5$. Eso es…`, r`The number is greater than $5$. That is …`), DREI, 1, () => urteil(KARTEN, (x) => x > 5), { warum: [t(r`Du kannst auch die $2$ oder die $4$ ziehen.`, r`También puedes sacar el $2$ o el $4$.`, r`You can also take the $2$ or the $4$.`), null, t(r`Mit der $6$ oder der $8$ klappt es.`, r`Con el $6$ o el $8$ se cumple.`, r`It works with the $6$ or the $8$.`)] }),
      ],
      tipp: t('Prüfe jede Karte. Stimmt es immer, manchmal oder nie?', 'Revisa cada carta. ¿Se cumple siempre, a veces o nunca?', 'Check every card. Is it true always, sometimes or never?'),
      schritte: [
        s(t(r`Kleiner als $10$`, r`Menor que $10$`, r`Less than $10$`), t('Das stimmt bei allen Karten. Es ist sicher.', 'Se cumple en todas las cartas. Es seguro.', 'It is true for all the cards. It is certain.')),
        s(t(r`Die $3$`, r`El $3$`, r`The $3$`), t('Diese Karte gibt es nicht. Es ist unmöglich.', 'Esa carta no está. Es imposible.', 'That card is not there. It is impossible.')),
        s(t(r`Größer als $5$`, r`Mayor que $5$`, r`Greater than $5$`), t(r`Es stimmt nur bei $6$ und $8$. Es ist möglich, aber nicht sicher.`, r`Se cumple solo con $6$ y $8$. Es posible, pero no seguro.`, r`It is only true for $6$ and $8$. It is possible, but not certain.`)),
      ] },
    { id: 'im-zirkuskurs', niveau: 2, punkte: 4, rechner: false,
      titel: t('Im Zirkuskurs', 'En el taller de circo', 'At circus club'),
      aufgabe: [t(r`Jedes Kind übt genau eine Sache. Ein ganzer Kreis steht für $2$ Kinder.`, r`Cada niño practica una sola cosa. Un círculo entero vale $2$ niños.`, r`Each child practises exactly one thing. A whole circle stands for $2$ children.`), { figur: bilddiagramm([[t('Bälle', 'pelotas', 'balls'), kreise(KURS[0])], [t('Seil', 'cuerda', 'rope'), kreise(KURS[1])], [t('Clown', 'payaso', 'clown'), kreise(KURS[2])]], 5.4), alt: t('Bilddiagramm. Bälle: 5 ganze Kreise. Seil: 3 ganze Kreise und ein halber. Clown: 2 ganze Kreise.', 'Pictograma. Pelotas: 5 círculos enteros. Cuerda: 3 círculos enteros y medio más. Payaso: 2 círculos enteros.', 'Pictogram. Balls: 5 whole circles. Rope: 3 whole circles and a half one. Clown: 2 whole circles.') }],
      felder: [
        zahl(t('Wie viele Kinder üben mit Bällen?', '¿Cuántos niños practican con pelotas?', 'How many children practise with balls?'), 10, () => KURS[0], { fallen: [[5, t('Das sind die Kreise. Jeder steht für zwei Kinder.', 'Esos son los círculos. Cada uno vale dos niños.', 'Those are the circles. Each one stands for two children.'), () => KURS[0] / 2]] }),
        zahl(t('Wie viele Kinder üben auf dem Seil?', '¿Cuántos niños practican en la cuerda?', 'How many children practise on the rope?'), 7, () => 2 + 2 + 2 + 1, { fallen: [[8, t('Der letzte Kreis ist nur halb.', 'El último círculo es solo la mitad.', 'The last circle is only a half.'), () => 4 * 2], [6, t('Der halbe Kreis ist auch ein Kind.', 'El medio círculo también es un niño.', 'The half circle is a child too.'), () => 3 * 2], [4, t('Jeder ganze Kreis steht für zwei Kinder.', 'Cada círculo entero vale dos niños.', 'Each whole circle stands for two children.'), () => 3 + 1], [3.5, t('Das sind die Kreise. Zähle die Kinder.', 'Esos son los círculos. Cuenta los niños.', 'Those are the circles. Count the children.'), () => 7 / 2]] }),
        zahl(t('Ein Kind wechselt vom Seil zu den Clowns. Wie viele ganze Kreise bleiben beim Seil?', 'Un niño pasa de la cuerda a los payasos. ¿Cuántos círculos enteros quedan en la cuerda?', 'One child changes from the rope to the clowns. How many whole circles are left for the rope?'), 3, () => (KURS[1] - 1) / 2, { fallen: [[2, t('Ein Kind ist nur ein halber Kreis.', 'Un niño es solo medio círculo.', 'One child is only half a circle.'), () => 3 - 1], [6, t('So viele Kinder sind es dann. Zähle die Kreise.', 'Esos son los niños. Cuenta los círculos.', 'That is the number of children. Count the circles.'), () => KURS[1] - 1]] }),
      ],
      tipp: t('Zähle bei jedem ganzen Kreis zwei weiter, beim halben eins.', 'Por cada círculo entero suma dos, por el medio suma uno.', 'Count on two for each whole circle and one for the half.'),
      schritte: [
        s(t('Bälle', 'Pelotas', 'Balls'), r`$$2+2+2+2+2=10$$`),
        s(t('Seil', 'Cuerda', 'Rope'), r`$$2+2+2+1=7$$`),
        s(t('Ein Kind wechselt', 'Un niño cambia', 'One child changes'), r`$$7-1=6$$`, t(r`$6$ Kinder sind $3$ ganze Kreise. Der halbe Kreis fällt weg.`, r`$6$ niños son $3$ círculos enteros. El medio círculo desaparece.`, r`$6$ children are $3$ whole circles. The half circle goes away.`)),
      ] },
    { id: 'ein-gerechtes-rad', niveau: 3, punkte: 4, rechner: false,
      titel: t('Ein gerechtes Rad?', '¿Una ruleta justa?', 'A fair wheel?'),
      aufgabe: [t(r`Das Rad hat $8$ gleich große Felder. Bleibt es auf A stehen, gewinnt Anna. Bleibt es auf B stehen, gewinnt Bo.`, r`La ruleta tiene $8$ partes iguales. Si se detiene en A, gana Anna. Si se detiene en B, gana Bo.`, r`The wheel has $8$ equal sections. If it stops on A, Anna wins. If it stops on B, Bo wins.`), { rad: RAD.map((n) => ({ n, an: n === 'B' })), alt: t('Rad mit 8 gleich großen Feldern: A, B, A, A, B, A, A, B.', 'Ruleta con 8 partes iguales: A, B, A, A, B, A, A, B.', 'Wheel with 8 equal sections: A, B, A, A, B, A, A, B.') }],
      felder: [
        wahl(t('Bo dreht einmal und gewinnt. Das ist …', 'Bo gira una vez y gana. Eso es…', 'Bo spins once and wins. That is …'), DREI, 1, () => urteil(RAD, (x) => x === 'B'), { warum: [t('Das Rad kann auch auf A stehen bleiben.', 'La ruleta también puede detenerse en A.', 'The wheel can stop on A as well.'), null, t('Es gibt Felder mit B.', 'Hay partes con B.', 'There are sections with B.')] }),
        zahl(t('Anna schummelt. Sie will ganz sicher gewinnen. Wie viele Felder muss sie übermalen?', 'Anna hace trampa. Quiere ganar con toda seguridad. ¿Cuántas partes tiene que cambiar?', 'Anna cheats. She wants to be certain to win. How many sections does she have to change?'), 3, () => felder('B'), { fallen: [[5, t('Das sind die Felder, die schon A sind.', 'Esas ya son A.', 'Those are the sections that are already A.'), () => felder('A')], [8, t('Manche Felder sind schon A.', 'Algunas partes ya son A.', 'Some sections are already A.'), () => RAD.length], [2, t('Dann bleibt noch ein Feld mit B.', 'Entonces queda una parte con B.', 'Then there is still one section with B.'), () => felder('B') - 1]] }),
        zahl(t('Zurück zum Rad im Bild. Es soll gerecht sein: für beide gleich viele Felder. Wie viele Felder mit A muss man zu B machen?', 'De vuelta a la ruleta del dibujo. Debe ser justa: la misma cantidad de partes para los dos. ¿Cuántas partes con A hay que cambiar a B?', 'Back to the wheel in the picture. It should be fair: the same number of sections for both. How many sections with A must be changed to B?'), 1, () => { let a = felder('A'), b = felder('B'), n = 0; while (a > b) { a--; b++; n++; } return a === b ? n : NaN; }, { fallen: [[2, t(r`Dann hätte Anna $3$ Felder und Bo $5$.`, r`Entonces Anna tendría $3$ partes y Bo $5$.`, r`Then Anna would have $3$ sections and Bo $5$.`), () => felder('A') - felder('B')], [4, t('So viele Felder hat dann jeder. Wie viele musst du ändern?', 'Esas partes tiene entonces cada uno. ¿Cuántas cambias?', 'That is how many each of them has then. How many do you change?'), () => RAD.length / 2]] }),
      ],
      tipp: t('Zähle zuerst die Felder mit A und die Felder mit B.', 'Cuenta primero las partes con A y las partes con B.', 'First count the sections with A and the sections with B.'),
      schritte: [
        s(t('Bo dreht', 'Bo gira', 'Bo spins'), t(r`Es gibt $5$ Felder mit A und $3$ mit B. Bo kann gewinnen, aber nicht sicher.`, r`Hay $5$ partes con A y $3$ con B. Bo puede ganar, pero no es seguro.`, r`There are $5$ sections with A and $3$ with B. Bo can win, but it is not certain.`)),
        s(t('Sicher für Anna', 'Seguro para Anna', 'Certain for Anna'), t(r`Kein B darf übrig bleiben. Sie übermalt $3$ Felder.`, r`No puede quedar ninguna B. Cambia $3$ partes.`, r`No B may be left. She changes $3$ sections.`)),
        s(t('Gerecht', 'Justa', 'Fair'), t(r`Jeder braucht $4$ Felder. $1$ Feld mit A wird zu B.`, r`Cada uno necesita $4$ partes. $1$ parte con A pasa a B.`, r`Each of them needs $4$ sections. $1$ section with A becomes B.`), r`$$5-1=4$$`, r`$$3+1=4$$`),
      ] },
  ],
};
