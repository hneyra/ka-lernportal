import { t, r, s, zahl, wahl, lupe, bloecke } from '../../../helfer.mjs';

const alle = (a, b, p) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);
const quersumme = (n) => [...String(n)].reduce((k, x) => k + Number(x), 0);
/** Stellentafel H, Z, E mit Plättchen: plaettchen(0, 3, 1) */
const plaettchen = (...anzahl) => ({ x: [-1.2, 10.2], y: [-0.1, 3.3],
  strecken: [...[0, 3, 6, 9].map((x) => ({ von: [x, 0], nach: [x, 3.2], stil: 'achse' })), ...[0, 2.3, 3.2].map((y) => ({ von: [0, y], nach: [9, y], stil: 'achse' }))],
  texte: [t('H', 'C', 'H'), t('Z', 'D', 'T'), t('E', 'U', 'O')].map((n, i) => ({ p: [3 * i + 1.5, 2.75], n, lage: 'm' })),
  punkte: anzahl.flatMap((k, i) => Array.from({ length: k }, (_, j) => ({ p: [3 * i + 0.75 + 0.75 * (j % 3), 1.6 - 0.8 * Math.floor(j / 3)], voll: true }))) });

export default {
  id: 'zahlen-bis-1000', reihe: 10, bereich: 'zahlen', farbe: 'blau', vorher: ['klasse-2/zahlen-bis-100'],
  slug: t('zahlen-bis-1000', 'numeros-hasta-1000', 'numbers-to-1000'),
  titel: t('Zahlen bis 1000', 'Números hasta 1000', 'Numbers to 1000'),
  kurz: t(
    'Hunderter, Zehner und Einer erkennen, Zahlen vergleichen und auf dem Zahlenstrahl finden.',
    'Reconocer centenas, decenas y unidades, comparar números y ubicarlos en la recta.',
    'Spotting hundreds, tens and ones, comparing numbers and finding them on a number line.',
  ),
  suche: t(
    'Zahlenraum 1000 tausend Hunderter Zehner Einer Stellenwert Stellentafel Zahlenstrahl Nachbarzahl Nachbarzehner Nachbarhunderter vergleichen Zahlwort Zahlenfolge Grundschule',
    'números 1000 mil centenas decenas unidades valor posicional tabla recta numérica vecinos anterior siguiente comparar primaria',
    'numbers 1000 thousand hundreds tens ones place value table number line neighbours before after compare primary school',
  ),
  merke: [
    { titel: t('Hunderter, Zehner, Einer', 'Centenas, decenas, unidades', 'Hundreds, tens, ones'), text: [
      t(r`Aus $10$ kleinen Würfeln wird eine Stange. Aus $10$ Stangen wird eine Platte. In ihr stecken $100$ Würfel.`, r`Con $10$ cubitos se forma una barra. Con $10$ barras se forma una placa. En ella hay $100$ cubitos.`, r`$10$ small cubes make a rod. $10$ rods make a flat. There are $100$ cubes in it.`),
      { figur: bloecke(2, 3, 5), alt: t('Zwei Hunderterplatten, drei Zehnerstangen und fünf einzelne Würfel.', 'Dos placas de cien, tres barras de diez y cinco cubitos sueltos.', 'Two hundred flats, three ten rods and five single cubes.') },
      t(r`Das sind $2$ Hunderter, $3$ Zehner und $5$ Einer.`, r`Son $2$ centenas, $3$ decenas y $5$ unidades.`, r`That is $2$ hundreds, $3$ tens and $5$ ones.`),
      { stellen: [235], plaetze: 4 },
      r`$$200+30+5=235$$`,
      t(r`Zehn Hunderter sind **tausend**: $1000$.`, r`Diez centenas son **mil**: $1000$.`, r`Ten hundreds make **one thousand**: $1000$.`),
    ] },
    { titel: t('Zahlen lesen und schreiben', 'Leer y escribir números', 'Reading and writing numbers'), text: [
      t(r`$235$ heißt zweihundertfünfunddreißig. Die Einer hörst du vor den Zehnern. Geschrieben stehen sie aber ganz rechts.`, r`$235$ se lee doscientos treinta y cinco. Primero dices las centenas, luego las decenas y al final las unidades. En ese orden también las escribes.`, r`$235$ is two hundred and thirty-five. First you say the hundreds, then the tens, then the ones. You write them in the same order.`),
      t(r`Fehlt eine Stelle? Dann schreibst du dort eine $0$. Vierhundertsieben ist $407$.`, r`¿Falta un lugar? Ahí escribes un $0$. Cuatrocientos siete es $407$.`, r`Is a place empty? Then write a $0$ there. Four hundred and seven is $407$.`),
    ] },
    { titel: t('Welche Zahl ist größer?', '¿Qué número es mayor?', 'Which number is larger?'), text: [
      t('Vergleiche zuerst die Hunderter. Sind sie gleich? Dann vergleiche die Zehner. Zuletzt kommen die Einer.', 'Compara primero las centenas. ¿Son iguales? Entonces compara las decenas. Al final van las unidades.', 'Compare the hundreds first. Are they the same? Then compare the tens. The ones come last.'),
      r`$$564<581$$`,
      t(r`Die Hunderter sind gleich. $6$ Zehner sind weniger als $8$ Zehner. Die Spitze zeigt zur kleineren Zahl.`, r`Las centenas son iguales. $6$ decenas son menos que $8$ decenas. La punta señala el número menor.`, r`The hundreds are the same. $6$ tens are fewer than $8$ tens. The tip points to the smaller number.`),
    ] },
    { titel: t('Nachbarn auf dem Zahlenstrahl', 'Vecinos en la recta numérica', 'Neighbours on the number line'), text: [
      { figur: lupe(300, 400, 10, [[364, '364']]), alt: t('Zahlenstrahl von 300 bis 400 in zehn gleichen Teilen. Die Zahl 364 liegt zwischen dem sechsten und dem siebten Strich nach 300.', 'Recta numérica de 300 a 400 en diez partes iguales. El número 364 está entre la sexta y la séptima marca después de 300.', 'Number line from 300 to 400 in ten equal parts. The number 364 is between the sixth and the seventh mark after 300.') },
      { tabelle: [[t('Nachbarn von $364$', 'Vecinos de $364$', 'Neighbours of $364$'), t('kleiner', 'menor', 'smaller'), t('größer', 'mayor', 'larger')],
        [t('Nachbarzahlen', 'números vecinos', 'neighbouring numbers'), '$363$', '$365$'],
        [t('Nachbarzehner', 'decenas vecinas', 'neighbouring tens'), '$360$', '$370$'],
        [t('Nachbarhunderter', 'centenas vecinas', 'neighbouring hundreds'), '$300$', '$400$']] },
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Im Museum bekommt jeder Gast eine Nummer für seine Jacke. Pia hat die Nummer $398$. Nach ihr kommen drei Gäste. Welche Nummern bekommen sie?`, r`En el museo, cada visitante recibe un número para su chaqueta. Pia tiene el número $398$. Después llegan tres visitantes. ¿Qué números reciben?`, r`At the museum, every visitor gets a number for their coat. Pia has number $398$. Three visitors come after Pia. Which numbers do they get?`)],
    schritte: [
      s(t('Der erste Gast', 'El primer visitante', 'The first visitor'), r`$$398+1=399$$`),
      s(t('Der zweite Gast', 'El segundo visitante', 'The second visitor'), t(r`Nach $99$ kommt ein neuer Hunderter:`, r`Después de $99$ viene una centena nueva:`, r`After $99$ comes a new hundred:`), r`$$399+1=400$$`),
      s(t('Der dritte Gast', 'El tercer visitante', 'The third visitor'), r`$$400+1=401$$`),
    ],
    antwort: t(r`Sie bekommen die Nummern $399$, $400$ und $401$.`, r`Reciben los números $399$, $400$ y $401$.`, r`They get the numbers $399$, $400$ and $401$.`),
  },
  fehler: [
    { titel: t('Ziffern vertauscht', 'Cifras cambiadas de lugar', 'Digits swapped'), text: [t(r`Vierhundertachtundzwanzig ist $428$, nicht $482$. „Achtundzwanzig“ hat $2$ Zehner und $8$ Einer.`, r`Cuatrocientos veintiocho es $428$, no $482$. «Veintiocho» tiene $2$ decenas y $8$ unidades.`, r`Four hundred and twenty-eight is $428$, not $482$. “Twenty-eight” has $2$ tens and $8$ ones.`)] },
    { titel: t('Die Null fehlt', 'Falta el cero', 'The zero is missing'), text: [t(r`Sechshundertvier ist $604$, nicht $64$. Es ist auch nicht $6004$. Zahlen mit Hundertern haben drei Ziffern.`, r`Seiscientos cuatro es $604$, no $64$. Tampoco es $6004$. Los números con centenas tienen tres cifras.`, r`Six hundred and four is $604$, not $64$. It is not $6004$ either. Numbers with hundreds have three digits.`)] },
    { titel: t('Nicht jeder Strich ist 1', 'No toda marca vale 1', 'Not every mark is 1'), text: [t('Schau dir zuerst zwei beschriftete Zahlen an. Wie weit ist es dazwischen? Wie viele Teile sind es? Dann kennst du den Schritt.', 'Mira primero dos números escritos en la recta. ¿Cuánto hay entre ellos? ¿Cuántas partes son? Así conoces el paso.', 'First look at two numbers written on the line. How far apart are they? How many parts are there? Then you know the step.')] },
  ],
  aufgaben: [
    { id: 'platten-und-stangen', niveau: 1, punkte: 3, rechner: false,
      titel: t('Platten, Stangen, Würfel', 'Placas, barras, cubitos', 'Flats, rods, cubes'),
      aufgabe: [t('Tilda hat diese Zahl gelegt:', 'Tilda armó este número:', 'Tilda has made this number:'), { figur: bloecke(3, 1, 6), alt: t('Drei Hunderterplatten, eine Zehnerstange und sechs einzelne Würfel.', 'Tres placas de cien, una barra de diez y seis cubitos sueltos.', 'Three hundred flats, one ten rod and six single cubes.') }],
      felder: [
        zahl(t('Welche Zahl ist das?', '¿Qué número es?', 'Which number is it?'), 316, () => 3 * 100 + 1 * 10 + 6, { fallen: [[361, t('Schau noch einmal: Wie viele Stangen sind es? Wie viele Würfel?', 'Mira otra vez: ¿cuántas barras hay? ¿Cuántos cubitos?', 'Look again: how many rods are there? How many cubes?'), () => 300 + 6 * 10 + 1], [10, t(r`Du hast alle Teile gezählt. Eine Platte ist aber $100$ wert.`, r`Contaste todas las piezas. Pero una placa vale $100$.`, r`You counted all the pieces. But a flat is worth $100$.`), () => 3 + 1 + 6]] }),
        zahl(t('Tilda legt noch zwei Stangen dazu. Welche Zahl ist es jetzt?', 'Tilda agrega dos barras. ¿Qué número es ahora?', 'Tilda adds two more rods. Which number is it now?'), 336, () => 316 + 2 * 10, { fallen: [[516, t(r`Das wären zwei Platten. Eine Stange ist $10$ wert.`, r`Eso serían dos placas. Una barra vale $10$.`, r`That would be two flats. A rod is worth $10$.`), () => 316 + 200], [318, t(r`Das wären zwei Würfel. Eine Stange ist $10$ wert.`, r`Eso serían dos cubitos. Una barra vale $10$.`, r`That would be two cubes. A rod is worth $10$.`), () => 316 + 2]] }),
        zahl(t('Dann nimmt sie eine Platte weg. Welche Zahl bleibt?', 'Después quita una placa. ¿Qué número queda?', 'Then she takes one flat away. Which number is left?'), 236, () => 336 - 100, { fallen: [[216, t('Vergiss die zwei neuen Stangen nicht.', 'No olvides las dos barras nuevas.', 'Do not forget the two new rods.'), () => 316 - 100], [326, t('Das wäre eine Stange weniger.', 'Eso sería una barra menos.', 'That would be one rod fewer.'), () => 336 - 10]] }),
      ],
      tipp: t('Zähle zuerst die Platten, dann die Stangen, dann die Würfel.', 'Cuenta primero las placas, después las barras y al final los cubitos.', 'Count the flats first, then the rods, then the cubes.'),
      schritte: [
        s(t('Die Zahl lesen', 'Leer el número', 'Read the number'), r`$$300+10+6=316$$`),
        s(t('Zwei Stangen dazu', 'Dos barras más', 'Two more rods'), r`$$316+20=336$$`),
        s(t('Eine Platte weg', 'Una placa menos', 'One flat fewer'), r`$$336-100=236$$`),
      ] },
    { id: 'schatzkarte', niveau: 1, punkte: 3, rechner: false,
      titel: t('Die Schatzkarte', 'El mapa del tesoro', 'The treasure map'),
      aufgabe: [t('Eine Piratin liest vor, wie viele Schritte es sind. Schreib die Zahlen mit Ziffern.', 'Una pirata lee en voz alta cuántos pasos son. Escribe los números con cifras.', 'A pirate reads out how many steps it is. Write the numbers with digits.')],
      felder: [
        zahl(t('zweihundertneunzig', 'doscientos noventa', 'two hundred and ninety'), 290, () => 2 * 100 + 9 * 10, { fallen: [[209, t('Das ist zweihundertneun.', 'Eso es doscientos nueve.', 'That is two hundred and nine.'), () => 200 + 9], [20090, t('Schreib nur eine Ziffer für jede Stelle.', 'Escribe una sola cifra en cada lugar.', 'Write only one digit for each place.')]] }),
        zahl(t('siebenhundertfünf', 'setecientos cinco', 'seven hundred and five'), 705, () => 7 * 100 + 5, { fallen: [[75, t('Die Null für die Zehner fehlt.', 'Falta el cero de las decenas.', 'The zero for the tens is missing.'), () => 7 * 10 + 5], [750, t('Das ist siebenhundertfünfzig.', 'Eso es setecientos cincuenta.', 'That is seven hundred and fifty.'), () => 700 + 50], [7005, t('Das ist siebentausendfünf.', 'Eso es siete mil cinco.', 'That is seven thousand and five.'), () => 7000 + 5]] }),
        zahl(t('achthundertdreiundsechzig', 'ochocientos sesenta y tres', 'eight hundred and sixty-three'), 863, () => 8 * 100 + 6 * 10 + 3, { fallen: [[836, t('Sechzig sind sechs Zehner. Die Drei steht bei den Einern.', 'Sesenta son seis decenas. El tres va en las unidades.', 'Sixty is six tens. The three goes in the ones place.'), () => 800 + 3 * 10 + 6]] }),
      ],
      tipp: t('Schreib zuerst die Hunderter auf. Danach kommen immer noch genau zwei Ziffern.', 'Escribe primero las centenas. Después siempre van exactamente dos cifras más.', 'Write down the hundreds first. After that there are always exactly two more digits.'),
      schritte: [
        s(t('Keine Einer', 'Sin unidades', 'No ones'), t(r`$2$ Hunderter, $9$ Zehner, $0$ Einer:`, r`$2$ centenas, $9$ decenas, $0$ unidades:`, r`$2$ hundreds, $9$ tens, $0$ ones:`), r`$$290$$`),
        s(t('Keine Zehner', 'Sin decenas', 'No tens'), t(r`$7$ Hunderter, $0$ Zehner, $5$ Einer:`, r`$7$ centenas, $0$ decenas, $5$ unidades:`, r`$7$ hundreds, $0$ tens, $5$ ones:`), r`$$705$$`),
        s(t('Alle drei Stellen', 'Los tres lugares', 'All three places'), t(r`$8$ Hunderter, $6$ Zehner, $3$ Einer:`, r`$8$ centenas, $6$ decenas, $3$ unidades:`, r`$8$ hundreds, $6$ tens, $3$ ones:`), r`$$863$$`),
      ] },
    { id: 'zwei-drohnen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Zwei Drohnen über dem Zahlenstrahl', 'Dos drones sobre la recta numérica', 'Two drones above the number line'),
      aufgabe: [t('Drohne A und Drohne B stehen genau über einem Strich. Alle Teile sind gleich lang.', 'El dron A y el dron B están justo sobre una marca. Todas las partes miden lo mismo.', 'Drone A and drone B are exactly above a mark. All the parts are the same length.'),
        { figur: lupe(800, 900, 10, [[810, 'A'], [870, 'B']]), alt: t('Zahlenstrahl von 800 bis 900 in zehn gleichen Teilen. A steht über dem ersten Strich nach 800, B über dem siebten.', 'Recta numérica de 800 a 900 en diez partes iguales. A está sobre la primera marca después de 800 y B sobre la séptima.', 'Number line from 800 to 900 in ten equal parts. A is above the first mark after 800 and B above the seventh.') }],
      felder: [
        zahl(t('Über welcher Zahl steht Drohne A?', '¿Sobre qué número está el dron A?', 'Which number is drone A above?'), 810, () => 800 + 1 * ((900 - 800) / 10), { fallen: [[801, t(r`Ein Strich weiter ist nicht $1$ mehr. Es sind $10$ Teile für $100$.`, r`Una marca más no es $1$ más. Son $10$ partes para $100$.`, r`One mark further is not $1$ more. There are $10$ parts for $100$.`), () => 800 + 1], [900, t(r`Bis zum Ende sind es nur $100$, nicht $1000$.`, r`Hasta el final hay solo $100$, no $1000$.`, r`It is only $100$ to the end, not $1000$.`), () => 800 + 1 * 100]] }),
        zahl(t('Über welcher Zahl steht Drohne B?', '¿Sobre qué número está el dron B?', 'Which number is drone B above?'), 870, () => 800 + 7 * ((900 - 800) / 10), { fallen: [[807, t(r`Ein Strich weiter ist $10$ mehr.`, r`Una marca más es $10$ más.`, r`One mark further is $10$ more.`), () => 800 + 7], [930, t(r`B steht vor der $900$, nicht dahinter.`, r`B está antes del $900$, no después.`, r`B is before $900$, not after it.`), () => 900 + 3 * 10]] }),
        zahl(t('Eine dritte Drohne steht genau in der Mitte zwischen A und B. Über welcher Zahl?', 'Un tercer dron está justo en el medio entre A y B. ¿Sobre qué número?', 'A third drone is exactly halfway between A and B. Which number is it above?'), 840, () => alle(810, 870, (x) => x - 810 === 870 - x)[0], { fallen: [[30, t('So weit ist es von A bis zur Mitte. Zähle das zu A dazu.', 'Eso hay de A hasta el medio. Súmalo a A.', 'That is how far it is from A to the middle. Add it to A.'), () => (870 - 810) / 2], [60, t('So weit ist es von A bis B.', 'Eso hay de A a B.', 'That is how far it is from A to B.'), () => 870 - 810]] }),
      ],
      tipp: t(r`Von $800$ bis $900$ sind es $100$. Die Strecke hat $10$ gleiche Teile.`, r`De $800$ a $900$ hay $100$. El tramo tiene $10$ partes iguales.`, r`From $800$ to $900$ it is $100$. The line has $10$ equal parts.`),
      schritte: [
        s(t('Der Schritt', 'El paso', 'The step'), r`$$100\geteilt10=10$$`, t(r`Jeder Strich ist $10$ mehr.`, r`Cada marca es $10$ más.`, r`Each mark is $10$ more.`)),
        s(t('Drohne A', 'El dron A', 'Drone A'), r`$$800+10=810$$`),
        s(t('Drohne B', 'El dron B', 'Drone B'), r`$$800+70=870$$`),
        s(t('Die Mitte', 'El medio', 'The middle'), t(r`Von A bis B sind es $6$ Striche. Die Mitte ist nach $3$ Strichen:`, r`De A a B hay $6$ marcas. El medio está después de $3$ marcas:`, r`From A to B it is $6$ marks. The middle is after $3$ marks:`), r`$$810+30=840$$`),
      ] },
    { id: 'aquarium', niveau: 2, punkte: 4, rechner: false,
      titel: t('Nachbarn im Aquarium', 'Vecinos en el acuario', 'Neighbours at the aquarium'),
      aufgabe: [t(r`Im großen Aquarium schwimmen $697$ Fische. Suche die Nachbarn dieser Zahl.`, r`En el acuario grande nadan $697$ peces. Busca los vecinos de este número.`, r`There are $697$ fish in the big aquarium. Find the neighbours of this number.`)],
      felder: [
        zahl(t(r`Welche Zahl kommt direkt nach $697$?`, r`¿Qué número va justo después de $697$?`, r`Which number comes straight after $697$?`), 698, () => 697 + 1, { fallen: [[696, t('Das ist die Zahl davor.', 'Ese es el número anterior.', 'That is the number before.'), () => 697 - 1]] }),
        zahl(t('Wie heißt der kleinere Nachbarzehner?', '¿Cuál es la decena vecina menor?', 'What is the smaller neighbouring ten?'), 690, () => Math.floor(697 / 10) * 10, { fallen: [[700, t('Das ist der größere Nachbarzehner.', 'Esa es la decena vecina mayor.', 'That is the larger one.'), () => Math.ceil(697 / 10) * 10], [600, t('Das ist ein Nachbarhunderter.', 'Esa es una centena vecina.', 'That is a neighbouring hundred.'), () => Math.floor(697 / 100) * 100], [687, t(r`Ein Zehner endet auf $0$.`, r`Una decena termina en $0$.`, r`A ten ends in $0$.`), () => 697 - 10]] }),
        zahl(t('Wie heißt der größere Nachbarhunderter?', '¿Cuál es la centena vecina mayor?', 'What is the larger neighbouring hundred?'), 700, () => Math.ceil(697 / 100) * 100, { fallen: [[600, t('Das ist der kleinere Nachbarhunderter.', 'Esa es la centena vecina menor.', 'That is the smaller one.'), () => Math.floor(697 / 100) * 100], [797, t(r`Ein Hunderter endet auf zwei Nullen.`, r`Una centena termina en dos ceros.`, r`A hundred ends in two zeros.`), () => 697 + 100]] }),
      ],
      tipp: t(r`Zehner enden auf $0$. Hunderter enden auf zwei Nullen. Der Nachbar ist immer der nächste.`, r`Las decenas terminan en $0$. Las centenas terminan en dos ceros. El vecino es siempre el más cercano.`, r`Tens end in $0$. Hundreds end in two zeros. A neighbour is always the nearest one.`),
      schritte: [
        s(t('Die Zahl danach', 'El número siguiente', 'The number after'), r`$$697+1=698$$`),
        s(t('Der Zehner davor', 'La decena anterior', 'The ten before'), t(r`$697$ liegt zwischen $690$ und $700$. Der kleinere Zehner ist $690$.`, r`$697$ está entre $690$ y $700$. La decena menor es $690$.`, r`$697$ is between $690$ and $700$. The smaller ten is $690$.`)),
        s(t('Der Hunderter danach', 'La centena siguiente', 'The hundred after'), t(r`$697$ liegt zwischen $600$ und $700$. Der größere Hunderter ist $700$.`, r`$697$ está entre $600$ y $700$. La centena mayor es $700$.`, r`$697$ is between $600$ and $700$. The larger hundred is $700$.`)),
      ] },
    { id: 'raupe', niveau: 2, punkte: 4, rechner: false,
      titel: t('Die Raupe macht Pause', 'La oruga descansa', 'The caterpillar takes a break'),
      aufgabe: [t('Eine Raupe kriecht am Zahlenstrahl entlang. Von Pause zu Pause ist es immer gleich weit. An diesen Zahlen ruht sie sich aus:', 'Una oruga avanza por la recta numérica. De una pausa a la siguiente siempre hay lo mismo. Descansa en estos números:', 'A caterpillar crawls along the number line. It is always the same distance from break to break. It rests at these numbers:'), r`$$580,\quad 620,\quad 660,\quad 700$$`],
      felder: [
        zahl(t('Wie weit ist es von einer Pause zur nächsten?', '¿Cuánto hay de una pausa a la siguiente?', 'How far is it from one break to the next?'), 40, () => 620 - 580, { fallen: [[120, t('So weit ist es von der ersten bis zur letzten Pause.', 'Eso hay de la primera a la última pausa.', 'That is from the first break to the last one.'), () => 700 - 580], [60, t(r`Von $580$ bis $600$ sind es $20$. Dann noch einmal $20$.`, r`De $580$ a $600$ hay $20$. Después, $20$ más.`, r`From $580$ to $600$ it is $20$. Then another $20$.`)]] }),
        zahl(t(r`An welcher Zahl macht sie nach $700$ die nächste Pause?`, r`¿En qué número hace la siguiente pausa después de $700$?`, r`At which number does it take its next break after $700$?`), 740, () => 700 + 40, { fallen: [[704, t(r`Es geht $40$ weiter, nicht $4$.`, r`Avanza $40$, no $4$.`, r`It goes $40$ further, not $4$.`), () => 700 + 4], [660, t('Die Raupe kriecht nach vorn, nicht zurück.', 'La oruga va hacia delante, no hacia atrás.', 'The caterpillar crawls forwards, not back.'), () => 700 - 40]] }),
        wahl(t('Sie kriecht immer so weiter. An welcher dieser Zahlen ruht sie sich aus?', 'Sigue avanzando igual. ¿En cuál de estos números descansa?', 'It keeps crawling like this. At which of these numbers does it rest?'), ['$800$', '$810$', '$820$', '$830$'], 2, () => [800, 810, 820, 830].findIndex((x) => (x - 700) % 40 === 0), { warum: [t(r`Nach $780$ kriecht sie an der $800$ vorbei.`, r`Después de $780$ pasa de largo por el $800$.`, r`After $780$ it crawls straight past $800$.`), t(r`Geh weiter: $740$, $780$ …`, r`Sigue avanzando: $740$, $780$…`, r`Keep going: $740$, $780$ …`), null, t(r`Geh weiter: $740$, $780$ …`, r`Sigue avanzando: $740$, $780$…`, r`Keep going: $740$, $780$ …`)] }),
      ],
      tipp: t(r`Rechne $620-580$. Geh erst bis $600$ und dann weiter.`, r`Calcula $620-580$. Ve primero hasta $600$ y luego sigue.`, r`Work out $620-580$. Go to $600$ first and then on.`),
      schritte: [
        s(t('Ein Stück', 'Un tramo', 'One stretch'), r`$$620-580=40$$`),
        s(t('Die nächste Pause', 'La siguiente pausa', 'The next break'), r`$$700+40=740$$`),
        s(t('Noch zwei Pausen', 'Dos pausas más', 'Two more breaks'), r`$$740+40=780$$`, r`$$780+40=820$$`),
      ] },
    { id: 'plaettchen', niveau: 3, punkte: 5, rechner: false,
      titel: t('Vier Plättchen in der Tafel', 'Cuatro fichas en la tabla', 'Four counters in the table'),
      aufgabe: [t('Ein Plättchen zählt so viel wie seine Spalte. Hier siehst du die Zahl 31:', 'Una ficha vale lo que vale su columna. Aquí ves el número 31:', 'A counter is worth as much as its column. Here you can see the number 31:'),
        { figur: plaettchen(0, 3, 1), alt: t('Stellentafel. Bei den Hundertern liegt kein Plättchen, bei den Zehnern liegen drei und bei den Einern liegt eins.', 'Tabla de valor posicional. No hay fichas en las centenas, hay tres en las decenas y una en las unidades.', 'Place value table. There are no counters in the hundreds, three in the tens and one in the ones.') },
        t(r`Du legst immer alle $4$ Plättchen. Eine Spalte darf leer bleiben.`, r`Siempre pones las $4$ fichas. Una columna puede quedar vacía.`, r`You always use all $4$ counters. A column may stay empty.`)],
      felder: [
        zahl(t('Welche ist die größte Zahl, die du legen kannst?', '¿Cuál es el número más grande que puedes formar?', 'What is the largest number you can make?'), 400, () => alle(1, 999, (x) => quersumme(x) === 4).at(-1), { fallen: [[310, t('Es geht noch größer. Lege alle Plättchen in eine Spalte.', 'Se puede más. Pon todas las fichas en una columna.', 'You can go larger. Put all the counters in one column.')], [4, t('Das ist die kleinste Zahl.', 'Ese es el número más pequeño.', 'That is the smallest number.')], [900, t(r`Du hast nur $4$ Plättchen.`, r`Solo tienes $4$ fichas.`, r`You only have $4$ counters.`)]] }),
        zahl(t('Bei den Hundertern liegt genau ein Plättchen. Welche ist jetzt die kleinste Zahl?', 'En las centenas hay exactamente una ficha. ¿Cuál es ahora el número más pequeño?', 'There is exactly one counter in the hundreds. What is the smallest number now?'), 103, () => alle(100, 199, (x) => quersumme(x) === 4)[0], { fallen: [[100, t(r`Du brauchst alle $4$ Plättchen.`, r`Necesitas las $4$ fichas.`, r`You need all $4$ counters.`)], [112, t('Es geht noch kleiner. Lass die Zehner leer.', 'Se puede menos. Deja vacías las decenas.', 'You can go smaller. Leave the tens empty.')], [130, t('Bei den Einern sind die Plättchen weniger wert.', 'En las unidades las fichas valen menos.', 'The counters are worth less in the ones.')]] }),
        zahl(t(r`Wie viele verschiedene Zahlen zwischen $200$ und $300$ kannst du legen?`, r`¿Cuántos números distintos entre $200$ y $300$ puedes formar?`, r`How many different numbers between $200$ and $300$ can you make?`), 3, () => alle(201, 299, (x) => quersumme(x) === 4).length, { fallen: [[2, t('Eine fehlt noch. Beide Plättchen dürfen auch zusammen liegen.', 'Falta uno. Las dos fichas también pueden ir juntas.', 'One is missing. The two counters can also go together.')], [4, t('Schreib die Zahlen auf. Keine darf doppelt sein.', 'Anota los números. Ninguno puede repetirse.', 'Write the numbers down. None may appear twice.')]] }),
      ],
      tipp: t('Ein Plättchen bei den Hundertern ist am meisten wert. Bei den Einern ist es am wenigsten wert.', 'Una ficha en las centenas es la que más vale. En las unidades vale menos.', 'A counter in the hundreds is worth the most. In the ones it is worth the least.'),
      schritte: [
        s(t('Die größte Zahl', 'El número más grande', 'The largest number'), t(r`Alle $4$ Plättchen kommen zu den Hundertern: $400$.`, r`Las $4$ fichas van en las centenas: $400$.`, r`All $4$ counters go in the hundreds: $400$.`)),
        s(t('Ein Plättchen bei den Hundertern', 'Una ficha en las centenas', 'One counter in the hundreds'), t(r`Die anderen $3$ kommen zu den Einern: $103$.`, r`Las otras $3$ van en las unidades: $103$.`, r`The other $3$ go in the ones: $103$.`)),
        s(t(r`Zwischen $200$ und $300$`, r`Entre $200$ y $300$`, r`Between $200$ and $300$`), t(r`Zwei Plättchen liegen bei den Hundertern. Zwei bleiben übrig. So geht es: $202$, $211$, $220$. Das sind $3$ Zahlen.`, r`Dos fichas van en las centenas. Quedan dos. Así se puede: $202$, $211$, $220$. Son $3$ números.`, r`Two counters go in the hundreds. Two are left. These work: $202$, $211$, $220$. That is $3$ numbers.`)),
      ] },
  ],
};
