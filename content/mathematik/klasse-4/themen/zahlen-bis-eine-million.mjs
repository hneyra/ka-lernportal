import { t, r, s, zahl, wahl, lupe } from '../../../helfer.mjs';

const alle = (a, b, p) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);
/** Beschriftung am Zahlenstrahl mit schmaler Lücke: 36 000 */
const z = (x) => [x, String(x).replace(/(?<=\d)(?=(\d{3})+$)/g, '\u202f')];

export default {
  id: 'zahlen-bis-eine-million', reihe: 10, bereich: 'zahlen', farbe: 'blau', vorher: [],
  slug: t('zahlen-bis-eine-million', 'numeros-hasta-un-millon', 'numbers-to-one-million'),
  titel: t('Zahlen bis eine Million', 'Números hasta un millón', 'Numbers to one million'),
  kurz: t(
    'Große Zahlen lesen, in die Stellenwerttafel schreiben, vergleichen und auf dem Zahlenstrahl finden.',
    'Leer números grandes, escribirlos en la tabla de valor posicional, compararlos y ubicarlos en la recta.',
    'Reading large numbers, writing them in a place value table, comparing them and finding them on a number line.',
  ),
  suche: t(
    'Zahlenraum Million Stellenwerttafel Stellenwert Hunderttausender Zehntausender Tausender Zahlwort Zahlenstrahl Nachbarzahlen Vorgänger Nachfolger vergleichen ordnen Grundschule',
    'números millón tabla de valor posicional centena de millar decena de millar recta numérica anterior siguiente comparar ordenar primaria',
    'numbers million place value table hundred thousands ten thousands number line neighbours before after compare order primary school',
  ),
  merke: [
    { titel: t('Sechs Plätze', 'Seis lugares', 'Six places'), text: [
      t('Jede Ziffer hat ihren Platz. Ganz rechts stehen die Einer. Ein Platz weiter links ist immer zehnmal so viel wert.', 'Cada cifra tiene su lugar. A la derecha están las unidades. Un lugar más a la izquierda siempre vale diez veces más.', 'Every digit has its place. The ones are on the far right. One place further left is always worth ten times as much.'),
      { stellen: [264905] },
      t(r`Die $6$ steht bei den Zehntausendern. Sie ist $60\,000$ wert. So setzt sich die Zahl zusammen:`, r`El $6$ está en las decenas de millar. Vale $60\,000$. Así se forma el número:`, r`The $6$ is in the ten thousands place. It is worth $60\,000$. This is how the number is made up:`),
      r`$$\begin{aligned}&200\,000+60\,000+4000\\&\qquad+900+5=264\,905\end{aligned}$$`,
    ] },
    { titel: t('So liest du große Zahlen', 'Así se leen los números grandes', 'How to read large numbers'), text: [
      t(r`Die Lücke hilft dir. Lies zuerst die Zahl **vor** der Lücke und sag „tausend“. Lies dann den Rest. $264\,905$ heißt zweihundertvierundsechzigtausendneunhundertfünf.`, r`El espacio te ayuda. Lee primero el número **antes** del espacio y di «mil». Después lee el resto. $264\,905$ se lee doscientos sesenta y cuatro mil novecientos cinco.`, r`The gap helps you. First read the number **before** the gap and say “thousand”. Then read the rest. $264\,905$ is two hundred and sixty-four thousand, nine hundred and five.`),
      t(r`Zehn Hunderttausender sind **eine Million**: $1\,000\,000$. Das ist eine $1$ mit $6$ Nullen.`, r`Diez centenas de millar son **un millón**: $1\,000\,000$. Es un $1$ con $6$ ceros.`, r`Ten hundred thousands make **one million**: $1\,000\,000$. That is a $1$ with $6$ zeros.`),
    ] },
    { titel: t('Welche Zahl ist größer?', '¿Qué número es mayor?', 'Which number is larger?'), text: [
      t(r`Mehr Stellen heißt: größer. Bei gleich vielen Stellen vergleichst du von **links**. Die erste verschiedene Ziffer entscheidet.`, r`Más cifras significa mayor. Si tienen la misma cantidad de cifras, compara desde la **izquierda**. Decide la primera cifra distinta.`, r`More digits means larger. If both have the same number of digits, compare from the **left**. The first digit that is different decides.`),
      r`$$84\,310<84\,390$$`,
      t(r`Hier sind $8$, $4$ und $3$ gleich. Bei den Zehnern ist $1$ kleiner als $9$. Die Spitze von $<$ zeigt zur kleineren Zahl.`, r`Aquí $8$, $4$ y $3$ son iguales. En las decenas, $1$ es menor que $9$. La punta de $<$ señala el número menor.`, r`Here $8$, $4$ and $3$ are the same. In the tens place, $1$ is smaller than $9$. The tip of $<$ points to the smaller number.`),
    ] },
    { titel: t('Nachbarn auf dem Zahlenstrahl', 'Vecinos en la recta numérica', 'Neighbours on the number line'), text: [
      { figur: lupe(36000, 37000, 10, [[36400, '36\u202f400']], [z(36000), z(37000)]), alt: t('Zahlenstrahl von 36000 bis 37000 in zehn gleichen Teilen. Die Zahl 36400 ist markiert.', 'Recta numérica de 36000 a 37000 en diez partes iguales. Está marcado el número 36400.', 'Number line from 36000 to 37000 in ten equal parts. The number 36400 is marked.') },
      t(r`Die **Nachbartausender** von $36\,400$ sind $36\,000$ und $37\,000$. Von Strich zu Strich sind es hier $100$.`, r`Los **millares vecinos** de $36\,400$ son $36\,000$ y $37\,000$. Aquí, de marca a marca hay $100$.`, r`The **neighbouring thousands** of $36\,400$ are $36\,000$ and $37\,000$. Here each step from mark to mark is $100$.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Eine Maschine wickelt Bonbons ein. Ihre Anzeige zählt rückwärts: Noch $300\,002$ Bonbons fehlen. Dann wickelt sie $5$ Bonbons ein. Was steht jetzt da?`, r`Una máquina envuelve caramelos. Su pantalla cuenta hacia atrás: todavía faltan $300\,002$ caramelos. Luego envuelve $5$ caramelos. ¿Qué número aparece ahora?`, r`A machine wraps sweets. Its display counts backwards: $300\,002$ sweets are still to be wrapped. Then it wraps $5$ sweets. What does it show now?`)],
    schritte: [
      s(t('Rückwärts zählen', 'Contar hacia atrás', 'Count back'), t(r`Nach $2$ Bonbons steht da $300\,000$.`, r`Después de $2$ caramelos aparece $300\,000$.`, r`After $2$ sweets it shows $300\,000$.`)),
      s(t('Alle Nullen springen um', 'Cambian todos los ceros', 'All the zeros change'), t(r`Noch ein Bonbon. Aus jeder $0$ wird eine $9$, und aus der $3$ wird eine $2$:`, r`Un caramelo más. Cada $0$ se convierte en $9$, y el $3$ pasa a ser $2$:`, r`One more sweet. Each $0$ turns into a $9$, and the $3$ turns into a $2$:`), r`$$300\,000-1=299\,999$$`),
      s(t('Noch zwei Bonbons', 'Dos caramelos más', 'Two more sweets'), r`$$299\,999-2=299\,997$$`),
    ],
    antwort: t(r`Auf der Anzeige steht $299\,997$.`, r`La pantalla muestra $299\,997$.`, r`The display shows $299\,997$.`),
  },
  fehler: [
    { titel: t('Eine Null fehlt', 'Falta un cero', 'A zero is missing'), text: [t(r`Vierzigtausendsechs ist $40\,006$, nicht $406$ und nicht $4006$. Hinter „tausend“ kommen immer genau $3$ Ziffern.`, r`Cuarenta mil seis es $40\,006$, no $406$ ni $4006$. Después de «mil» siempre van exactamente $3$ cifras.`, r`Forty thousand and six is $40\,006$, not $406$ and not $4006$. There are always exactly $3$ digits after “thousand”.`)] },
    { titel: t('Von hinten verglichen', 'Comparar desde el final', 'Comparing from the back'), text: [t(r`$61\,208$ ist größer als $58\,999$. Die vielen Neunen helfen nicht. Links steht $6$ gegen $5$, und das entscheidet.`, r`$61\,208$ es mayor que $58\,999$. Tantos nueves no ayudan. A la izquierda está $6$ contra $5$, y eso decide.`, r`$61\,208$ is larger than $58\,999$. All those nines do not help. On the left it is $6$ against $5$, and that decides.`)] },
    { titel: t('Striche gezählt, Schritt vergessen', 'Contar marcas y olvidar el paso', 'Counting marks, forgetting the step'), text: [t('Nicht jeder Strich auf dem Zahlenstrahl bedeutet 1. Schau zuerst: Wie weit ist es von einer Zahl zur nächsten? Wie viele Teile sind dazwischen?', 'No toda marca de la recta significa 1. Mira primero: ¿cuánto hay de un número al siguiente? ¿Cuántas partes hay en medio?', 'Not every mark on the number line means 1. Look first: how far is it from one number to the next? How many parts are in between?')] },
  ],
  aufgaben: [
    { id: 'bienen', niveau: 1, punkte: 3, rechner: false,
      titel: t('Im Bienenstock', 'En la colmena', 'In the beehive'),
      aufgabe: [t('Eine Imkerin hat ihre Bienen geschätzt. So viele sind es:', 'Una apicultora estimó cuántas abejas tiene. Son estas:', 'A beekeeper has estimated how many bees she has. This many:'), { stellen: [48315] }],
      felder: [
        zahl(t(r`Wie viel ist die $8$ wert?`, r`¿Cuánto vale el $8$?`, r`What is the $8$ worth?`), 8000, () => Math.floor(48315 / 1000) % 10 * 1000, { fallen: [[8, t(r`$8$ ist die Ziffer. Sie steht bei den Tausendern.`, r`$8$ es la cifra. Está en las unidades de millar.`, r`$8$ is the digit. It is in the thousands place.`)], [800, t('Schau noch einmal, in welcher Spalte sie steht.', 'Mira otra vez en qué columna está.', 'Look again at which column it is in.'), () => 8 * 100]] }),
        zahl(t(r`Es schlüpfen $100$ Bienen. Wie viele sind es jetzt?`, r`Nacen $100$ abejas. ¿Cuántas hay ahora?`, r`$100$ bees hatch. How many are there now?`), 48415, () => 48315 + 100, { fallen: [[49315, t(r`Das sind $1000$ mehr.`, r`Eso es $1000$ más.`, r`That is $1000$ more.`), () => 48315 + 1000], [48325, t(r`Das sind nur $10$ mehr.`, r`Eso es solo $10$ más.`, r`That is only $10$ more.`), () => 48315 + 10]] }),
        zahl(t(r`In einem anderen Jahr waren es $10\,000$ Bienen weniger als in der Tafel. Wie viele?`, r`Otro año había $10\,000$ abejas menos que en la tabla. ¿Cuántas eran?`, r`In another year there were $10\,000$ bees fewer than in the table. How many?`), 38315, () => 48315 - 10000, { fallen: [[47315, t(r`Das sind nur $1000$ weniger.`, r`Eso es solo $1000$ menos.`, r`That is only $1000$ fewer.`), () => 48315 - 1000]] }),
      ],
      tipp: t('Bei 100 mehr ändert sich nur die Spalte der Hunderter.', 'Con 100 más solo cambia la columna de las centenas.', 'With 100 more, only the hundreds column changes.'),
      schritte: [
        s(t('Der Wert der 8', 'El valor del 8', 'The value of the 8'), t(r`Die $8$ steht bei den Tausendern. Sie ist $8000$ wert.`, r`El $8$ está en las unidades de millar. Vale $8000$.`, r`The $8$ is in the thousands place. It is worth $8000$.`)),
        s(t('100 mehr', '100 más', '100 more'), t(r`Aus $3$ Hundertern werden $4$:`, r`De $3$ centenas pasamos a $4$:`, r`$3$ hundreds become $4$:`), r`$$48\,315+100=48\,415$$`),
        s(t('Ein Zehntausender weniger', 'Una decena de millar menos', 'One ten thousand fewer'), t(r`Aus $4$ Zehntausendern werden $3$:`, r`De $4$ decenas de millar pasamos a $3$:`, r`$4$ ten thousands become $3$:`), r`$$48\,315-10\,000=38\,315$$`),
      ] },
    { id: 'roboter', niveau: 1, punkte: 3, rechner: false,
      titel: t('Ein Roboter sagt Zahlen', 'Un robot dice números', 'A robot says numbers'),
      aufgabe: [t('Der Roboter kann nur sprechen. Schreib seine Zahlen mit Ziffern auf.', 'El robot solo sabe hablar. Escribe sus números con cifras.', 'The robot can only speak. Write its numbers with digits.')],
      felder: [
        zahl(t('sechzigtausenddreihundert', 'sesenta mil trescientos', 'sixty thousand three hundred'), 60300, () => 60 * 1000 + 300, { fallen: [[6300, t('Das ist nur sechstausenddreihundert.', 'Eso es solo seis mil trescientos.', 'That is only six thousand three hundred.'), () => 6 * 1000 + 300], [60003, t('Die 3 gehört zu den Hundertern.', 'El 3 va en las centenas.', 'The 3 belongs in the hundreds place.'), () => 60 * 1000 + 3]] }),
        zahl(t('einhundertzwanzigtausendvier', 'ciento veinte mil cuatro', 'one hundred and twenty thousand and four'), 120004, () => 120 * 1000 + 4, { fallen: [[1204, t('Hinter „tausend“ kommen immer drei Ziffern.', 'Después de «mil» siempre van tres cifras.', 'There are always three digits after “thousand”.')], [120400, t('Die 4 gehört zu den Einern.', 'El 4 va en las unidades.', 'The 4 belongs in the ones place.'), () => 120 * 1000 + 400]] }),
        zahl(t('fünfhunderttausendneunzig', 'quinientos mil noventa', 'five hundred thousand and ninety'), 500090, () => 500 * 1000 + 90, { fallen: [[50090, t('Das ist nur fünfzigtausendneunzig.', 'Eso es solo cincuenta mil noventa.', 'That is only fifty thousand and ninety.'), () => 50 * 1000 + 90], [500900, t('Neunzig ist nicht neunhundert.', 'Noventa no es novecientos.', 'Ninety is not nine hundred.'), () => 500 * 1000 + 900]] }),
      ],
      tipp: t('Schreib zuerst die Zahl vor „tausend“. Dann kommen genau drei Ziffern. Fehlt etwas, füllst du mit 0 auf.', 'Escribe primero el número antes de «mil». Después van exactamente tres cifras. Si falta algo, completa con 0.', 'First write the number before “thousand”. Then exactly three digits follow. If something is missing, fill it with 0.'),
      schritte: [
        s(t('Erste Zahl', 'Primer número', 'First number'), t(r`Vorn $60$, hinten $300$:`, r`Delante $60$, detrás $300$:`, r`$60$ in front, $300$ behind:`), r`$$60\,300$$`),
        s(t('Zweite Zahl', 'Segundo número', 'Second number'), t(r`Vorn $120$, hinten nur eine $4$. Davor kommen zwei Nullen:`, r`Delante $120$, detrás solo un $4$. Antes van dos ceros:`, r`$120$ in front, only a $4$ behind. Two zeros go before it:`), r`$$120\,004$$`),
        s(t('Dritte Zahl', 'Tercer número', 'Third number'), t(r`Vorn $500$, hinten $90$. Davor kommt eine Null:`, r`Delante $500$, detrás $90$. Antes va un cero:`, r`$500$ in front, $90$ behind. One zero goes before it:`), r`$$500\,090$$`),
      ] },
    { id: 'zwei-froesche', niveau: 2, punkte: 4, rechner: false,
      titel: t('Zwei Frösche auf dem Zahlenstrahl', 'Dos ranas en la recta numérica', 'Two frogs on the number line'),
      aufgabe: [t('Frosch A und Frosch B sitzen auf dem Zahlenstrahl. Alle Teile sind gleich lang.', 'La rana A y la rana B están en la recta numérica. Todas las partes miden lo mismo.', 'Frog A and frog B are sitting on the number line. All the parts are the same length.'),
        { figur: lupe(720000, 730000, 10, [[723000, 'A'], [728000, 'B']], [z(720000), z(730000)]), alt: t('Zahlenstrahl von 720000 bis 730000 in zehn gleichen Teilen. A sitzt auf dem dritten Strich nach 720000, B auf dem achten.', 'Recta numérica de 720000 a 730000 en diez partes iguales. A está en la tercera marca después de 720000 y B en la octava.', 'Number line from 720000 to 730000 in ten equal parts. A is on the third mark after 720000 and B on the eighth.') }],
      felder: [
        zahl(t('Wie groß ist der Schritt von Strich zu Strich?', '¿Cuánto hay de una marca a la siguiente?', 'How big is the step from mark to mark?'), 1000, () => (730000 - 720000) / 10, { fallen: [[10000, t('So weit ist es vom Anfang bis zum Ende.', 'Eso es del principio al final.', 'That is from the start to the end.'), () => 730000 - 720000], [1, t(r`Es sind $10$ Teile für $10\,000$.`, r`Son $10$ partes para $10\,000$.`, r`There are $10$ parts for $10\,000$.`)]] }),
        zahl(t('Wo sitzt Frosch A?', '¿Dónde está la rana A?', 'Where is frog A?'), 723000, () => 720000 + 3 * 1000, { fallen: [[720003, t('Jeder Schritt ist mehr als 1.', 'Cada paso es más que 1.', 'Each step is more than 1.'), () => 720000 + 3], [750000, t(r`Jeder Schritt ist $1000$, nicht $10\,000$.`, r`Cada paso es $1000$, no $10\,000$.`, r`Each step is $1000$, not $10\,000$.`), () => 720000 + 3 * 10000]] }),
        zahl(t('Wie weit ist es von A bis B?', '¿Cuánto hay de A a B?', 'How far is it from A to B?'), 5000, () => (8 - 3) * 1000, { fallen: [[5, t('Das sind die Schritte. Wie groß ist jeder?', 'Esos son los pasos. ¿Cuánto mide cada uno?', 'Those are the steps. How big is each one?'), () => 8 - 3]] }),
      ],
      tipp: t(r`Vom Anfang bis zum Ende sind es $10\,000$. Teile das durch die $10$ Teile.`, r`Del principio al final hay $10\,000$. Divídelo entre las $10$ partes.`, r`From start to end it is $10\,000$. Divide that by the $10$ parts.`),
      schritte: [
        s(t('Der Schritt', 'El paso', 'The step'), r`$$10\,000\geteilt10=1000$$`),
        s(t('Frosch A', 'La rana A', 'Frog A'), t(r`A sitzt $3$ Schritte nach $720\,000$:`, r`A está $3$ pasos después de $720\,000$:`, r`A is $3$ steps after $720\,000$:`), r`$$720\,000+3000=723\,000$$`),
        s(t('Von A bis B', 'De A a B', 'From A to B'), t(r`Das sind $5$ Schritte, also $5000$.`, r`Son $5$ pasos, es decir, $5000$.`, r`That is $5$ steps, so $5000$.`)),
      ] },
    { id: 'nachbarn', niveau: 2, punkte: 4, rechner: false,
      titel: t('Wer wohnt nebenan?', '¿Quién vive al lado?', 'Who lives next door?'),
      aufgabe: [t(r`Es geht um die Zahl $609\,480$.`, r`Se trata del número $609\,480$.`, r`This is about the number $609\,480$.`)],
      felder: [
        zahl(t('Wie heißt der kleinere Nachbartausender?', '¿Cuál es el millar vecino menor?', 'What is the smaller neighbouring thousand?'), 609000, () => Math.floor(609480 / 1000) * 1000, { fallen: [[609, t('Schreib auch die drei Nullen.', 'Escribe también los tres ceros.', 'Write the three zeros as well.'), () => Math.floor(609480 / 1000)], [609400, t('Das ist ein Nachbarhunderter.', 'Esa es una centena vecina.', 'That is a neighbouring hundred.'), () => Math.floor(609480 / 100) * 100]] }),
        zahl(t('Wie heißt der größere Nachbartausender?', '¿Cuál es el millar vecino mayor?', 'What is the larger neighbouring thousand?'), 610000, () => Math.ceil(609480 / 1000) * 1000, { fallen: [[700000, t('Das ist der Nachbar bei den Hunderttausendern.', 'Ese es el vecino en las centenas de millar.', 'That is the neighbour in the hundred thousands.'), () => Math.ceil(609480 / 100000) * 100000], [609500, t('Das ist ein Nachbarhunderter.', 'Esa es una centena vecina.', 'That is a neighbouring hundred.'), () => Math.ceil(609480 / 100) * 100]] }),
        wahl(t('Welcher der beiden Tausender liegt näher?', '¿Cuál de los dos millares está más cerca?', 'Which of the two thousands is closer?'), [t('der kleinere', 'el menor', 'the smaller one'), t('der größere', 'el mayor', 'the larger one'), t('beide gleich nah', 'los dos igual de cerca', 'both equally close')], 0, () => (609480 - 609000 < 610000 - 609480 ? 0 : 1), { warum: [null, t(r`Bis dahin sind es noch $520$.`, r`Hasta ahí faltan $520$.`, r`It is still $520$ to that one.`), t(r`Dafür müsste die Zahl auf $500$ enden.`, r`Para eso tendría que terminar en $500$.`, r`For that the number would have to end in $500$.`)] }),
      ],
      tipp: t(r`Schau auf die Zahl vor der Lücke: $609$. Welche Zahl kommt danach?`, r`Mira el número antes del espacio: $609$. ¿Qué número sigue?`, r`Look at the number before the gap: $609$. Which number comes next?`),
      schritte: [
        s(t('Nach unten', 'Hacia abajo', 'Going down'), t(r`Mach aus den letzten drei Ziffern Nullen: $609\,000$.`, r`Cambia las tres últimas cifras por ceros: $609\,000$.`, r`Turn the last three digits into zeros: $609\,000$.`)),
        s(t('Nach oben', 'Hacia arriba', 'Going up'), t(r`Nach $609$ kommt $610$. Der größere Nachbar ist $610\,000$.`, r`Después de $609$ viene $610$. El vecino mayor es $610\,000$.`, r`After $609$ comes $610$. The larger neighbour is $610\,000$.`)),
        s(t('Wer ist näher?', '¿Cuál está más cerca?', 'Which is closer?'), t(r`Nach unten sind es $480$, nach oben $520$. Der kleinere liegt näher.`, r`Hacia abajo hay $480$; hacia arriba, $520$. El menor está más cerca.`, r`It is $480$ down and $520$ up. The smaller one is closer.`)),
      ] },
    { id: 'dominosteine', niveau: 2, punkte: 4, rechner: false,
      titel: t('Die lange Dominoreihe', 'La larga fila de dominó', 'The long line of dominoes'),
      aufgabe: [t(r`In einer Halle steht eine Reihe aus Dominosteinen. Um $9$ Uhr sind es $38\,750$ Steine. Jede Stunde kommen $500$ dazu.`, r`En un salón hay una fila de fichas de dominó. A las $9$ hay $38\,750$ fichas. Cada hora se agregan $500$.`, r`There is a line of dominoes in a hall. At $9$ o'clock there are $38\,750$ dominoes. $500$ are added every hour.`)],
      felder: [
        zahl(t(r`Wie viele Steine sind es um $10$ Uhr?`, r`¿Cuántas fichas hay a las $10$?`, r`How many dominoes are there at $10$ o'clock?`), 39250, () => 38750 + 500, { fallen: [[43750, t(r`Das sind $5000$ mehr.`, r`Eso es $5000$ más.`, r`That is $5000$ more.`), () => 38750 + 5000], [38800, t(r`Das sind nur $50$ mehr.`, r`Eso es solo $50$ más.`, r`That is only $50$ more.`), () => 38750 + 50]] }),
        zahl(t(r`Wie viele sind es um $12$ Uhr?`, r`¿Cuántas hay a las $12$?`, r`How many are there at $12$ o'clock?`), 40250, () => [10, 11, 12].reduce((n) => n + 500, 38750), { fallen: [[39750, t(r`Das ist um $11$ Uhr.`, r`Eso es a las $11$.`, r`That is at $11$ o'clock.`), () => 38750 + 2 * 500], [40750, t(r`Von $9$ bis $12$ Uhr sind es $3$ Stunden.`, r`De las $9$ a las $12$ son $3$ horas.`, r`From $9$ to $12$ o'clock it is $3$ hours.`), () => 38750 + 4 * 500]] }),
        zahl(t(r`Nach wie vielen ganzen Stunden sind es zum ersten Mal mehr als $41\,000$?`, r`¿Después de cuántas horas enteras hay por primera vez más de $41\,000$?`, r`After how many whole hours are there more than $41\,000$ for the first time?`), 5, () => alle(1, 24, (h) => 38750 + h * 500 > 41000)[0], { fallen: [[4, t(r`Nach $4$ Stunden sind es erst $40\,750$.`, r`Después de $4$ horas hay apenas $40\,750$.`, r`After $4$ hours there are only $40\,750$.`), () => Math.floor((41000 - 38750) / 500)]] }),
      ],
      tipp: t(r`Zähle in Schritten von $500$. Zwei Schritte sind $1000$.`, r`Cuenta en pasos de $500$. Dos pasos son $1000$.`, r`Count in steps of $500$. Two steps make $1000$.`),
      schritte: [
        s(t('Eine Stunde später', 'Una hora después', 'One hour later'), r`$$38\,750+500=39\,250$$`),
        s(t('Um 12 Uhr', 'A las 12', 'At 12 o’clock'), r`$$39\,250+500=39\,750$$`, r`$$39\,750+500=40\,250$$`),
        s(t(r`Mehr als $41\,000$`, r`Más de $41\,000$`, r`More than $41\,000$`), t(r`Nach $4$ Stunden sind es $40\,750$, nach $5$ Stunden $41\,250$.`, r`Después de $4$ horas hay $40\,750$; después de $5$ horas, $41\,250$.`, r`After $4$ hours there are $40\,750$, after $5$ hours $41\,250$.`)),
      ] },
    { id: 'zahlenschloss', niveau: 3, punkte: 5, rechner: false,
      titel: t('Das Zahlenschloss', 'El candado de números', 'The combination lock'),
      aufgabe: [t('Ein Schloss hat sechs Räder. Auf jedem Rad sind die Ziffern 0 bis 9. So ist es eingestellt:', 'Un candado tiene seis ruedas. Cada rueda lleva las cifras del 0 al 9. Está puesto así:', 'A lock has six wheels. Each wheel has the digits 0 to 9. This is how it is set:'), { stellen: [340581] }],
      felder: [
        zahl(t('Drehe nur das Rad der Tausender um eine Ziffer höher. Welche Zahl steht da?', 'Sube una cifra solo la rueda de las unidades de millar. ¿Qué número aparece?', 'Turn only the thousands wheel up by one digit. What number do you see?'), 341581, () => 340581 + 1000, { fallen: [[340681, t('Du hast das Rad der Hunderter gedreht.', 'Giraste la rueda de las centenas.', 'You turned the hundreds wheel.'), () => 340581 + 100], [350581, t('Du hast das Rad der Zehntausender gedreht.', 'Giraste la rueda de las decenas de millar.', 'You turned the ten thousands wheel.'), () => 340581 + 10000]] }),
        wahl(t(r`Vom ersten Bild aus soll die Zahl um $10\,000$ kleiner werden. Welches Rad drehst du?`, r`A partir de la primera imagen, el número debe bajar $10\,000$. ¿Qué rueda giras?`, r`Starting from the first picture, the number should get $10\,000$ smaller. Which wheel do you turn?`), [t('Hunderttausender', 'centenas de millar', 'hundred thousands'), t('Zehntausender', 'decenas de millar', 'ten thousands'), t('Tausender', 'unidades de millar', 'thousands'), t('Hunderter', 'centenas', 'hundreds')], 1, () => [240581, 330581, 339581, 340481].indexOf(340581 - 10000), { warum: [t(r`Das wären $100\,000$ weniger.`, r`Eso sería $100\,000$ menos.`, r`That would be $100\,000$ less.`), null, t(r`Dort steht eine $0$. Und ein Schritt ist nur $1000$ wert.`, r`Ahí hay un $0$. Y un paso vale solo $1000$.`, r`There is a $0$ there. And one step is only worth $1000$.`), t(r`Ein Schritt ist hier nur $100$ wert.`, r`Aquí un paso vale solo $100$.`, r`One step is only worth $100$ here.`)] }),
        zahl(t('Vom ersten Bild aus darfst du genau ein Rad beliebig drehen. Was ist die größte Zahl, die du schaffst?', 'A partir de la primera imagen puedes girar una sola rueda como quieras. ¿Cuál es el número más grande que logras?', 'Starting from the first picture, you may turn exactly one wheel as you like. What is the largest number you can make?'), 940581, () => Math.max(...[0, 1, 2, 3, 4, 5].map((i) => { const d = [...'340581']; d[i] = '9'; return Number(d.join('')); })), { fallen: [[390581, t('Ein anderes Rad ist noch mehr wert.', 'Otra rueda vale todavía más.', 'Another wheel is worth even more.'), () => 300000 + 90000 + 581], [999999, t('Du darfst nur ein einziges Rad drehen.', 'Solo puedes girar una rueda.', 'You may only turn one wheel.')], [349581, t('Ein Rad weiter links ist mehr wert.', 'Una rueda más a la izquierda vale más.', 'A wheel further left is worth more.'), () => 340000 + 9000 + 581]] }),
      ],
      tipp: t('Das Rad ganz links ist am meisten wert.', 'La rueda de la izquierda es la que más vale.', 'The wheel on the far left is worth the most.'),
      schritte: [
        s(t('Tausender', 'Unidades de millar', 'Thousands'), t(r`Aus der $0$ wird eine $1$:`, r`El $0$ pasa a ser $1$:`, r`The $0$ turns into a $1$:`), r`$$340\,581+1000=341\,581$$`),
        s(t('Ein Zehntausender weniger', 'Una decena de millar menos', 'One ten thousand less'), t(r`Das ist ein Zehntausender weniger. Aus der $4$ wird eine $3$.`, r`Es una decena de millar menos. El $4$ pasa a ser $3$.`, r`That is one ten thousand less. The $4$ turns into a $3$.`)),
        s(t('Die größte Zahl', 'El número más grande', 'The largest number'), t(r`Stell das Rad ganz links auf $9$: $940\,581$.`, r`Pon la rueda de la izquierda en $9$: $940\,581$.`, r`Set the wheel on the far left to $9$: $940\,581$.`)),
      ] },
  ],
};
