import { t, r, s, zahl, wahl, lupe, stangen, tafel, reihe } from '../../../helfer.mjs';

const alle = (a, b, p) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);
const z = (n) => Math.floor(n / 10), e = (n) => n % 10;
/** Punkte zu zweit übereinander; bei einer ungeraden Zahl bleibt der letzte allein */
const paare = (n) => ({ x: [-3, 8.4], y: [-2.1, 0.1], punkte: Array.from({ length: n }, (_, i) => ({ p: [Math.floor(i / 2) + 0.2 + (i === n - 1 && n % 2 ? 0.8 : 0), -0.5 - (i % 2)], voll: true })) });
const PUNKTE = [['Ada', 49], ['Ben', 64], ['Cem', 61]];

export default {
  id: 'zahlen-bis-100', reihe: 10, bereich: 'zahlen', farbe: 'blau', vorher: [],
  slug: t('zahlen-bis-100', 'numeros-hasta-100', 'numbers-to-100'),
  titel: t('Zahlen bis 100', 'Números hasta 100', 'Numbers to 100'),
  kurz: t('Zehner und Einer sehen, Zahlen finden und vergleichen.', 'Ver decenas y unidades, buscar y comparar números.', 'Seeing tens and ones, finding and comparing numbers.'),
  suche: t(
    'Zahlenraum 100 hundert Zehner Einer Hundertertafel Zahlenstrahl Vorgänger Nachfolger Nachbarzahl Nachbarzehner vergleichen größer kleiner gerade ungerade Grundschule',
    'números 100 cien decenas unidades tabla del cien recta numérica anterior siguiente vecinos comparar mayor menor pares impares primaria',
    'numbers 100 hundred tens ones hundred square number line before after neighbours compare greater less even odd primary school',
  ),
  merke: [
    { titel: t('Zehner und Einer', 'Decenas y unidades', 'Tens and ones'), text: [
      t(r`$10$ Würfel zusammen sind eine Stange.`, r`$10$ cubitos juntos son una barra.`, r`$10$ cubes together make a rod.`),
      stangen(3, 6),
      t(r`Das sind $3$ Zehner und $6$ Einer.`, r`Son $3$ decenas y $6$ unidades.`, r`That is $3$ tens and $6$ ones.`),
      { stellen: [36], plaetze: 2 },
      r`$$30+6=36$$`,
      t('Du sagst: **sechsunddreißig**. Die Einer sprichst du zuerst.', 'Se dice: **treinta y seis**. Primero dices las decenas.', 'You say: **thirty-six**. You say the tens first.'),
    ] },
    { titel: t('Die Hundertertafel', 'La tabla del cien', 'The hundred square'), text: [
      tafel(21, 50, { an: [35], sek: [36, 45] }),
      t(r`Ein Feld nach rechts: $1$ mehr.`, r`Una casilla a la derecha: $1$ más.`, r`One square to the right: $1$ more.`),
      t(r`Ein Feld nach unten: $10$ mehr.`, r`Una casilla hacia abajo: $10$ más.`, r`One square down: $10$ more.`),
    ] },
    { titel: t('Nachbarn am Zahlenstrahl', 'Vecinos en la recta', 'Neighbours on the number line'), text: [
      { figur: { ...lupe(60, 70, 10, [[67, '67']], [60, 70]), gross: true }, alt: t('Zahlenstrahl von 60 bis 70. Die Zahl 67 ist markiert.', 'Recta de 60 a 70. El número 67 está marcado.', 'Number line from 60 to 70. The number 67 is marked.') },
      t(r`Direkt vor $67$ kommt $66$.`, r`Justo antes de $67$ está $66$.`, r`Just before $67$ comes $66$.`),
      t(r`Direkt nach $67$ kommt $68$.`, r`Justo después de $67$ está $68$.`, r`Just after $67$ comes $68$.`),
      t(r`Die Nachbarzehner sind $60$ und $70$.`, r`Las decenas vecinas son $60$ y $70$.`, r`The neighbouring tens are $60$ and $70$.`),
    ] },
    { titel: t('Welche Zahl ist größer?', '¿Qué número es mayor?', 'Which number is greater?'), text: [
      t('Schau zuerst auf die Zehner.', 'Mira primero las decenas.', 'Look at the tens first.'),
      r`$$38<52$$`,
      t(r`$3$ Zehner sind weniger als $5$ Zehner.`, r`$3$ decenas son menos que $5$ decenas.`, r`$3$ tens are fewer than $5$ tens.`),
      t('Die Spitze zeigt zur kleineren Zahl.', 'La punta señala el número menor.', 'The tip points to the smaller number.'),
    ] },
    { titel: t('Gerade und ungerade', 'Pares e impares', 'Even and odd'), text: [
      { figur: paare(8), alt: t('8 Punkte, immer zwei übereinander. Keiner ist allein.', '8 puntos, siempre dos juntos. Ninguno está solo.', '8 dots, always two together. None is alone.') },
      t(r`$8$ ist **gerade**. Jeder Punkt hat einen Partner.`, r`$8$ es **par**. Cada punto tiene pareja.`, r`$8$ is **even**. Every dot has a partner.`),
      { figur: paare(9), alt: t('9 Punkte. Vier Paare, und ein Punkt ist allein.', '9 puntos. Cuatro parejas y un punto solo.', '9 dots. Four pairs, and one dot is alone.') },
      t(r`$9$ ist **ungerade**. Ein Punkt bleibt allein.`, r`$9$ es **impar**. Un punto queda solo.`, r`$9$ is **odd**. One dot is left alone.`),
      t(r`Gerade Zahlen enden auf $0$, $2$, $4$, $6$ oder $8$.`, r`Los pares terminan en $0$, $2$, $4$, $6$ u $8$.`, r`Even numbers end in $0$, $2$, $4$, $6$ or $8$.`),
    ] },
  ],
  beispiel: {
    aufgabe: [
      t(r`Tom legt $3$ Stangen und $8$ Würfel.`, r`Tom pone $3$ barras y $8$ cubitos.`, r`Tom puts down $3$ rods and $8$ cubes.`),
      stangen(3, 8),
      t(r`Er legt noch $2$ Würfel dazu.`, r`Después pone $2$ cubitos más.`, r`Then he adds $2$ more cubes.`),
      t('Welche Zahl ist es jetzt?', '¿Qué número es ahora?', 'Which number is it now?'),
    ],
    schritte: [
      s(t('Am Anfang', 'Al principio', 'At the start'), r`$$30+8=38$$`),
      s(t('Zwei Würfel dazu', 'Dos cubitos más', 'Two more cubes'), r`$$8+2=10$$`, t(r`$10$ Würfel sind eine neue Stange!`, r`¡$10$ cubitos son una barra nueva!`, r`$10$ cubes make a new rod!`)),
      s(t('Jetzt', 'Ahora', 'Now'), t(r`Es sind $4$ Stangen und kein Würfel.`, r`Hay $4$ barras y ningún cubito.`, r`There are $4$ rods and no cubes.`), r`$$38+2=40$$`),
    ],
    antwort: t(r`Jetzt ist es die Zahl $40$.`, r`Ahora es el número $40$.`, r`Now it is the number $40$.`),
  },
  fehler: [
    { titel: t('Ziffern vertauscht', 'Cifras cambiadas', 'Digits swapped'), text: [
      t(r`Dreiundneunzig ist $93$, nicht $39$.`, r`Noventa y tres es $93$, no $39$.`, r`Ninety-three is $93$, not $39$.`),
      t(r`Es sind $9$ Zehner und $3$ Einer.`, r`Son $9$ decenas y $3$ unidades.`, r`It has $9$ tens and $3$ ones.`)] },
    { titel: t('Nur auf die Einer geschaut', 'Mirar solo las unidades', 'Only looking at the ones'), text: [
      t(r`$29$ ist kleiner als $41$.`, r`$29$ es menor que $41$.`, r`$29$ is less than $41$.`),
      t(r`Die $9$ hilft nicht. Die Zehner kommen zuerst.`, r`El $9$ no ayuda. Primero van las decenas.`, r`The $9$ does not help. The tens come first.`)] },
    { titel: t('Beim Zehner gestolpert', 'Tropezar en la decena', 'Tripping at the ten'), text: [
      t(r`Nach $79$ kommt $80$, nicht $70$.`, r`Después de $79$ viene $80$, no $70$.`, r`After $79$ comes $80$, not $70$.`)] },
  ],
  aufgaben: [
    { id: 'stangen-und-wuerfel', niveau: 1, punkte: 3, rechner: false,
      titel: t('Stangen und Würfel', 'Barras y cubitos', 'Rods and cubes'),
      aufgabe: [t('Schau dir das Bild an.', 'Mira el dibujo.', 'Look at the picture.'), stangen(5, 7)],
      felder: [
        zahl(t('Wie viele Zehner sind es?', '¿Cuántas decenas hay?', 'How many tens are there?'), 5, () => z(57), { fallen: [[7, t('Das sind die Einer. Zähle die Stangen.', 'Esas son las unidades. Cuenta las barras.', 'Those are the ones. Count the rods.'), () => e(57)], [50, t('Zähle nur die Stangen, nicht ihre Würfel.', 'Cuenta solo las barras, no sus cubitos.', 'Count only the rods, not their cubes.'), () => 5 * 10]] }),
        zahl(t('Welche Zahl ist das?', '¿Qué número es?', 'Which number is it?'), 57, () => 5 * 10 + 7, { fallen: [[75, t('Die Stangen sind die Zehner. Sie stehen vorn.', 'Las barras son las decenas. Van primero.', 'The rods are the tens. They come first.'), () => 7 * 10 + 5], [12, t(r`Eine Stange zählt $10$, nicht $1$.`, r`Una barra vale $10$, no $1$.`, r`A rod counts as $10$, not $1$.`), () => 5 + 7]] }),
        zahl(t(r`Es kommen $3$ Würfel dazu. Welche Zahl ist es jetzt?`, r`Llegan $3$ cubitos más. ¿Qué número es ahora?`, r`$3$ more cubes are added. Which number is it now?`), 60, () => 57 + 3, { fallen: [[87, t('Das wären drei Stangen mehr.', 'Eso serían tres barras más.', 'That would be three more rods.'), () => 57 + 30], [50, t('Es wird mehr, nicht weniger.', 'El número crece, no baja.', 'It gets more, not less.')], [59, t(r`Zähle weiter: $58$, $59$, …`, r`Sigue contando: $58$, $59$, …`, r`Count on: $58$, $59$, …`)]] }),
      ],
      tipp: t(r`Zähle die Stangen: $10$, $20$, $30$, …`, r`Cuenta las barras: $10$, $20$, $30$, …`, r`Count the rods: $10$, $20$, $30$, …`),
      schritte: [
        s(t('Die Zehner', 'Las decenas', 'The tens'), t(r`Es sind $5$ Stangen, also $5$ Zehner.`, r`Hay $5$ barras; son $5$ decenas.`, r`There are $5$ rods, so $5$ tens.`)),
        s(t('Die ganze Zahl', 'El número completo', 'The whole number'), r`$$50+7=57$$`),
        s(t('Drei Würfel dazu', 'Tres cubitos más', 'Three more cubes'), r`$$57+3=60$$`),
      ] },
    { id: 'tafel-mit-luecken', niveau: 1, punkte: 3, rechner: false,
      titel: t('Versteckte Zahlen', 'Números escondidos', 'Hidden numbers'),
      aufgabe: [t('Hier fehlen Zahlen in der Tafel.', 'En la tabla faltan números.', 'Some numbers are missing.'), t('Welche Zahl steht bei A, B und C?', '¿Qué número va en A, B y C?', 'Which number goes at A, B and C?'), tafel(41, 80, { namen: { 54: 'A', 67: 'B', 72: 'C' } })],
      felder: [
        zahl(t('Zahl A', 'Número A', 'Number A'), 54, () => 44 + 10, { fallen: [[45, t('Die Zehner stehen vorn.', 'Las decenas van primero.', 'The tens come first.'), () => 4 * 10 + 5]] }),
        zahl(t('Zahl B', 'Número B', 'Number B'), 67, () => 66 + 1, { fallen: [[76, t('Die Zehner stehen vorn.', 'Las decenas van primero.', 'The tens come first.'), () => 7 * 10 + 6]] }),
        zahl(t('Zahl C', 'Número C', 'Number C'), 72, () => 62 + 10, { fallen: [[27, t('Die Zehner stehen vorn.', 'Las decenas van primero.', 'The tens come first.'), () => 2 * 10 + 7], [63, t(r`Nach unten sind es $10$ mehr, nicht $1$.`, r`Hacia abajo son $10$ más, no $1$.`, r`Going down is $10$ more, not $1$.`), () => 62 + 1]] }),
      ],
      tipp: t('Schau, welche Zahl links daneben steht.', 'Mira qué número está a la izquierda.', 'Look at the number on its left.'),
      schritte: [
        s(t('Feld A', 'Casilla A', 'Square A'), t(r`Links steht $53$. Eins mehr ist $54$.`, r`A la izquierda está $53$. Uno más es $54$.`, r`$53$ is on the left. One more is $54$.`)),
        s(t('Feld B', 'Casilla B', 'Square B'), t(r`Links steht $66$. Eins mehr ist $67$.`, r`A la izquierda está $66$. Uno más es $67$.`, r`$66$ is on the left. One more is $67$.`)),
        s(t('Feld C', 'Casilla C', 'Square C'), t(r`Links steht $71$. Eins mehr ist $72$.`, r`A la izquierda está $71$. Uno más es $72$.`, r`$71$ is on the left. One more is $72$.`)),
      ] },
    { id: 'voegel-am-zahlenstrahl', niveau: 2, punkte: 3, rechner: false,
      titel: t('Zwei Vögel auf dem Zahlenstrahl', 'Dos pájaros en la recta', 'Two birds on the number line'),
      aufgabe: [t('Vogel A und Vogel B sitzen auf dem Zahlenstrahl.', 'El pájaro A y el pájaro B están en la recta.', 'Bird A and bird B sit on the number line.'), t(r`Von Strich zu Strich ist es immer $1$.`, r`De marca a marca siempre hay $1$.`, r`From mark to mark it is always $1$.`),
        { figur: { ...lupe(50, 70, 20, [[53, 'A'], [66, 'B']], [50, 60, 70]), gross: true }, alt: t('Zahlenstrahl von 50 bis 70 mit einem Strich für jede Zahl. A sitzt drei Striche nach 50, B sechs Striche nach 60.', 'Recta de 50 a 70 con una marca para cada número. A está tres marcas después de 50 y B seis marcas después de 60.', 'Number line from 50 to 70 with one mark for each number. A is three marks after 50, B is six marks after 60.') }],
      felder: [
        zahl(t('Auf welcher Zahl sitzt Vogel A?', '¿En qué número está el pájaro A?', 'Which number is bird A on?'), 53, () => 50 + 3, { fallen: [[54, t(r`Fang bei $50$ an. Der nächste Strich ist $51$.`, r`Empieza en $50$. La marca siguiente es $51$.`, r`Start at $50$. The next mark is $51$.`), () => 50 + 4], [80, t(r`Ein kleiner Strich ist $1$, nicht $10$.`, r`Una marca pequeña es $1$, no $10$.`, r`A small mark is $1$, not $10$.`), () => 50 + 3 * 10]] }),
        zahl(t('Auf welcher Zahl sitzt Vogel B?', '¿En qué número está el pájaro B?', 'Which number is bird B on?'), 66, () => 60 + 6, { fallen: [[67, t(r`Fang bei $60$ an. Der nächste Strich ist $61$.`, r`Empieza en $60$. La marca siguiente es $61$.`, r`Start at $60$. The next mark is $61$.`), () => 60 + 7], [56, t(r`B sitzt hinter der $60$.`, r`B está después de $60$.`, r`B is after $60$.`), () => 50 + 6], [65, t('Zähle die Striche noch einmal.', 'Cuenta otra vez las marcas.', 'Count the marks again.'), () => 60 + 5]] }),
        zahl(t(r`B hüpft weiter bis zur $70$. Immer von Strich zu Strich. Wie viele Hüpfer sind das?`, r`B salta hasta el $70$. Siempre de marca en marca. ¿Cuántos saltos son?`, r`B hops on to $70$, always from mark to mark. How many hops is that?`), 4, () => 70 - 66, { fallen: [[5, t('Zähle die Hüpfer, nicht die Striche.', 'Cuenta los saltos, no las marcas.', 'Count the hops, not the marks.'), () => 70 - 66 + 1], [17, t(r`Das ist der Weg von A bis zur $70$.`, r`Ese es el camino de A hasta $70$.`, r`That is the way from A to $70$.`), () => 70 - 53]] }),
      ],
      tipp: t(r`Such zuerst die Zahl $50$ oder $60$. Zähle dann weiter.`, r`Busca primero el $50$ o el $60$. Después sigue contando.`, r`First find $50$ or $60$. Then count on.`),
      schritte: [
        s(t('Vogel A', 'Pájaro A', 'Bird A'), t(r`Von $50$ sind es $3$ Striche weiter:`, r`Desde $50$ son $3$ marcas más:`, r`From $50$ it is $3$ marks on:`), r`$$50+3=53$$`),
        s(t('Vogel B', 'Pájaro B', 'Bird B'), t(r`Von $60$ sind es $6$ Striche weiter:`, r`Desde $60$ son $6$ marcas más:`, r`From $60$ it is $6$ marks on:`), r`$$60+6=66$$`),
        s(t(r`Bis zur $70$`, r`Hasta el $70$`, r`Up to $70$`), r`$$66+4=70$$`),
      ] },
    { id: 'plaetze-im-theater', niveau: 2, punkte: 3, rechner: false,
      titel: t('Plätze im Theater', 'Asientos en el teatro', 'Seats at the theatre'),
      aufgabe: [t('Im Theater hat jeder Platz eine Nummer.', 'En el teatro cada asiento tiene un número.', 'Every seat in the theatre has a number.'), t(r`Lino sitzt auf Platz $60$. Neben ihm sind A und B.`, r`Lino está en el $60$. A su lado están A y B.`, r`Lino sits on seat $60$. Next to him are A and B.`), reihe([58, 'A', 60, 'B', 62])],
      felder: [
        zahl(t('Welche Nummer hat Platz A?', '¿Qué número tiene el asiento A?', 'What is the number of seat A?'), 59, () => 60 - 1, { fallen: [[50, t(r`Geh nur $1$ zurück, nicht $10$.`, r`Retrocede solo $1$, no $10$.`, r`Go back only $1$, not $10$.`), () => 60 - 10], [69, t(r`Vor der $60$ kommen Zahlen mit $5$ Zehnern.`, r`Antes del $60$ hay números con $5$ decenas.`, r`Before $60$ the numbers have $5$ tens.`), () => 60 + 9]] }),
        zahl(t('Welche Nummer hat Platz B?', '¿Qué número tiene el asiento B?', 'What is the number of seat B?'), 61, () => 60 + 1, { fallen: [[70, t(r`Geh nur $1$ weiter, nicht $10$.`, r`Avanza solo $1$, no $10$.`, r`Go on only $1$, not $10$.`), () => 60 + 10]] }),
        zahl(t(r`Rosa sitzt auf Platz $84$. Welche Zehnerzahl kommt als nächste danach?`, r`Rosa está en el $84$. ¿Cuál es la siguiente decena completa?`, r`Rosa sits on seat $84$. Which full ten comes next?`), 90, () => alle(85, 100, (x) => e(x) === 0)[0], { fallen: [[80, t(r`$80$ kommt vor $84$.`, r`$80$ está antes de $84$.`, r`$80$ comes before $84$.`), () => 84 - 4], [85, t(r`Eine Zehnerzahl endet auf $0$.`, r`Una decena completa termina en $0$.`, r`A full ten ends in $0$.`), () => 84 + 1], [94, t(r`Eine Zehnerzahl endet auf $0$.`, r`Una decena completa termina en $0$.`, r`A full ten ends in $0$.`), () => 84 + 10]] }),
      ],
      tipp: t(r`Zehnerzahlen sind $10$, $20$, $30$ und so weiter.`, r`Las decenas completas son $10$, $20$, $30$ y así.`, r`Full tens are $10$, $20$, $30$ and so on.`),
      schritte: [
        s(t('Platz A', 'Asiento A', 'Seat A'), t('Eins weniger:', 'Uno menos:', 'One less:'), r`$$60-1=59$$`),
        s(t('Platz B', 'Asiento B', 'Seat B'), t('Eins mehr:', 'Uno más:', 'One more:'), r`$$60+1=61$$`),
        s(t('Der nächste Zehner', 'La siguiente decena', 'The next ten'), t(r`$84$ liegt zwischen $80$ und $90$. Danach kommt $90$.`, r`$84$ está entre $80$ y $90$. Después viene $90$.`, r`$84$ is between $80$ and $90$. After it comes $90$.`)),
      ] },
    { id: 'wer-hat-mehr', niveau: 2, punkte: 3, rechner: false,
      titel: t('Wer hat mehr Punkte?', '¿Quién tiene más puntos?', 'Who has more points?'),
      aufgabe: [t('Drei Kinder werfen Ringe. So viele Punkte haben sie:', 'Tres niños lanzan aros. Estos son sus puntos:', 'Three children throw hoops. These are their points:'), { tabelle: [[t('Kind', 'Niño', 'Child'), ...PUNKTE.map((q) => q[0])], [t('Punkte', 'Puntos', 'Points'), ...PUNKTE.map((q) => `$${q[1]}$`)]] }],
      felder: [
        wahl(t('Wer hat die meisten Punkte?', '¿Quién tiene más puntos?', 'Who has the most points?'), PUNKTE.map((q) => q[0]), 1, () => PUNKTE.findIndex((q) => q[1] === Math.max(...PUNKTE.map((x) => x[1]))), { warum: [t(r`$49$ hat nur $4$ Zehner.`, r`$49$ tiene solo $4$ decenas.`, r`$49$ has only $4$ tens.`), null, t(r`Ben hat auch $6$ Zehner. Vergleiche die Einer.`, r`Ben también tiene $6$ decenas. Compara las unidades.`, r`Ben has $6$ tens too. Compare the ones.`)] }),
        wahl(t('Wer hat die wenigsten Punkte?', '¿Quién tiene menos puntos?', 'Who has the fewest points?'), PUNKTE.map((q) => q[0]), 0, () => PUNKTE.findIndex((q) => q[1] === Math.min(...PUNKTE.map((x) => x[1]))), { warum: [null, t('Ben hat die meisten Punkte.', 'Ben tiene más puntos que nadie.', 'Ben has the most points.'), t(r`$1$ Einer ist wenig. Aber die Zehner kommen zuerst.`, r`$1$ unidad es poco. Pero primero van las decenas.`, r`$1$ one is not much. But the tens come first.`)] }),
        zahl(t('Dana hat mehr Punkte als Cem. Sie hat weniger als Ben. Ihre Zahl ist gerade. Wie viele Punkte hat Dana?', 'Dana tiene más puntos que Cem. Tiene menos que Ben. Su número es par. ¿Cuántos puntos tiene Dana?', 'Dana has more points than Cem. She has fewer than Ben. Her number is even. How many points does Dana have?'), 62, () => alle(62, 63, (x) => x % 2 === 0)[0], { fallen: [[63, t(r`$63$ ist ungerade.`, r`$63$ es impar.`, r`$63$ is odd.`)], [64, t('So viele hat Ben. Dana hat weniger.', 'Esos tiene Ben. Dana tiene menos.', 'That is what Ben has. Dana has fewer.')], [60, t('Cem hat schon mehr.', 'Cem ya tiene más.', 'Cem already has more.')]] }),
      ],
      tipp: t('Vergleiche zuerst die Zehner. Sind sie gleich? Dann vergleiche die Einer.', 'Compara primero las decenas. ¿Son iguales? Entonces compara las unidades.', 'Compare the tens first. Are they the same? Then compare the ones.'),
      schritte: [
        s(t('Der Größe nach', 'De menor a mayor', 'In order'), r`$$49<61<64$$`, t('Ada hat am wenigsten. Ben hat am meisten.', 'Ada tiene menos que todos. Ben tiene más que todos.', 'Ada has the fewest. Ben has the most.')),
        s(t('Danas Zahl', 'El número de Dana', 'Dana’s number'), t(r`Zwischen $61$ und $64$ liegen $62$ und $63$. Gerade ist nur $62$.`, r`Entre $61$ y $64$ están $62$ y $63$. Par es solo $62$.`, r`Between $61$ and $64$ are $62$ and $63$. Only $62$ is even.`)),
      ] },
    { id: 'tanz-zu-zweit', niveau: 3, punkte: 4, rechner: false,
      titel: t('Tanzen zu zweit', 'Bailar en parejas', 'Dancing in pairs'),
      aufgabe: [t('Beim Tanz gehen immer zwei Kinder zusammen.', 'En el baile van siempre dos niños juntos.', 'At the dance, two children always go together.'), { figur: paare(11), alt: t('11 Punkte. Fünf Paare, und ein Punkt ist allein.', '11 puntos. Cinco parejas y un punto solo.', '11 dots. Five pairs, and one dot is alone.') }, t(r`Bei $11$ Kindern bleibt eines allein.`, r`Con $11$ niños, uno queda solo.`, r`With $11$ children, one is left alone.`)],
      felder: [
        wahl(t('Bei welcher Zahl bleibt auch ein Kind allein?', '¿Con qué número también queda un niño solo?', 'With which number is a child also left alone?'), ['$34$', '$50$', '$27$', '$68$'], 2, () => [34, 50, 27, 68].findIndex((x) => x % 2 === 1), { warum: [t(r`$34$ endet auf $4$. Alle finden einen Partner.`, r`$34$ termina en $4$. Todos tienen pareja.`, r`$34$ ends in $4$. Everyone has a partner.`), t(r`$50$ endet auf $0$. Alle finden einen Partner.`, r`$50$ termina en $0$. Todos tienen pareja.`, r`$50$ ends in $0$. Everyone has a partner.`), null, t(r`$68$ endet auf $8$. Alle finden einen Partner.`, r`$68$ termina en $8$. Todos tienen pareja.`, r`$68$ ends in $8$. Everyone has a partner.`)] }),
        zahl(t(r`Welche ungerade Zahl kommt als nächste nach $45$?`, r`¿Cuál es el siguiente número impar después de $45$?`, r`Which odd number comes next after $45$?`), 47, () => alle(46, 60, (x) => x % 2 === 1)[0], { fallen: [[46, t(r`$46$ ist gerade.`, r`$46$ es par.`, r`$46$ is even.`), () => 45 + 1], [43, t(r`$43$ kommt vor $45$.`, r`$43$ está antes de $45$.`, r`$43$ comes before $45$.`), () => 45 - 2]] }),
        zahl(t(r`$13$ Kinder tanzen im Saal und $15$ im Hof. Jetzt kommen alle zusammen. Wie viele Kinder bleiben allein?`, r`$13$ niños bailan en el salón y $15$ en el patio. Ahora se juntan todos. ¿Cuántos niños quedan solos?`, r`$13$ children dance in the hall and $15$ in the yard. Now they all come together. How many children are left alone?`), 0, () => (13 + 15) % 2, { fallen: [[2, t('Diese zwei können jetzt zusammen tanzen.', 'Esos dos ya pueden bailar juntos.', 'Those two can dance together now.'), () => 13 % 2 + 15 % 2], [1, t(r`$13+15=28$. Schau auf die letzte Ziffer.`, r`$13+15=28$. Mira la última cifra.`, r`$13+15=28$. Look at the last digit.`)], [28, t('So viele Kinder sind es. Wie viele haben keinen Partner?', 'Esos son todos los niños. ¿Cuántos no tienen pareja?', 'That is all the children. How many have no partner?'), () => 13 + 15]] }),
      ],
      tipp: t('Schau auf die letzte Ziffer. Sie verrät dir: gerade oder ungerade.', 'Mira la última cifra. Te dice si es par o impar.', 'Look at the last digit. It tells you: even or odd.'),
      schritte: [
        s(t('Einer bleibt allein', 'Uno queda solo', 'One is left alone'), t(r`$27$ endet auf $7$. Die Zahl ist ungerade.`, r`$27$ termina en $7$. El número es impar.`, r`$27$ ends in $7$. The number is odd.`)),
        s(t('Die nächste ungerade Zahl', 'El siguiente impar', 'The next odd number'), t(r`$46$ ist gerade. Dann kommt $47$.`, r`$46$ es par. Después viene $47$.`, r`$46$ is even. Then comes $47$.`)),
        s(t('Alle zusammen', 'Todos juntos', 'All together'), r`$$13+15=28$$`, t(r`$28$ ist gerade. Es bleiben $0$ Kinder allein.`, r`$28$ es par. Quedan $0$ niños solos.`, r`$28$ is even. $0$ children are left alone.`)),
      ] },
  ],
};
