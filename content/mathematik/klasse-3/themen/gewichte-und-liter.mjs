import { t, r, s, zahl, wahl, waage, messbecher } from '../../../helfer.mjs';

const summe = (l) => l.reduce((a, b) => a + b, 0);
/** Gewichtsstücke neben der Kokosnuss, in g */
const STUECKE = [500, 100, 50, 20];
/** Der Zaubertrank im Messbecher, in ml */
const BECHER = 500, STRICH = 50, STAND = 350;
/** Sachen für das Baumhaus, in g */
const SACHEN = { A: 540, B: 570, C: 430, D: 290 }, KORB = 1000, PAARE = [['A', 'B'], ['A', 'C'], ['B', 'C'], ['B', 'D']];
/** So oft muss der Korb mindestens hinauf: alle Aufteilungen der Sachen probieren */
const fahrten = (l, k = 1) => { const geht = (i, last) => i === l.length || last.some((g, j) => g + l[i] <= KORB && geht(i + 1, last.map((q, n) => (n === j ? q + l[i] : q)))); return geht(0, Array(k).fill(0)) ? k : fahrten(l, k + 1); };
/** Würfel und Kugel in g aus den beiden Waagen: 3 W = 600, K + W = 500 */
const [W, K] = Array.from({ length: 499 }, (_, i) => [i + 1, 499 - i]).find(([w]) => 3 * w === 600);
const wuerfel = { n: '', form: 'wuerfel' }, kugel = { n: '', form: 'kugel' };

export default {
  id: 'gewichte-und-liter', reihe: 110, bereich: 'groessen', farbe: 'petrol', vorher: ['laengen'],
  slug: t('gewichte-und-liter', 'pesos-y-litros', 'weights-and-litres'),
  titel: t('Gewichte und Liter', 'Pesos y litros', 'Weights and litres'),
  kurz: t(
    'Gramm, Kilogramm und Tonne, Liter und Milliliter: schätzen, ablesen und ausrechnen.',
    'Gramos, kilogramos y toneladas, litros y mililitros: estimar, leer y calcular.',
    'Grams, kilograms and tonnes, litres and millilitres: estimating, reading scales and calculating.',
  ),
  suche: t(
    'Gewicht wiegen Waage schwer leicht Gramm Kilogramm Tonne Liter Milliliter Messbecher umrechnen Einheit Hohlmaße',
    'peso pesar balanza pesado liviano gramo kilogramo tonelada litro mililitro vaso medidor convertir unidad capacidad',
    'weight weigh scales heavy light gram kilogram tonne litre millilitre measuring jug convert unit capacity',
  ),
  merke: [
    { titel: t('Wie schwer ist das?', '¿Cuánto pesa?', 'How heavy is it?'), text: [
      { tabelle: [[t('1 Gramm (g)', '1 gramo (g)', '1 gram (g)'), t('eine Büroklammer', 'un clip de papel', 'a paper clip')], [t('100 Gramm', '100 gramos', '100 grams'), t('ein Stück Seife', 'un jabón', 'a bar of soap')], [t('1 Kilogramm (kg)', '1 kilogramo (kg)', '1 kilogram (kg)'), t('eine Packung Mehl', 'un paquete de harina', 'a bag of flour')], [t('1 Tonne (t)', '1 tonelada (t)', '1 tonne (t)'), t('zwei Pferde', 'dos caballos', 'two horses')]] },
      t(r`$1$ kg sind $1000$ g. $1$ t sind $1000$ kg.`, r`$1$ kg son $1000$ g. $1$ t son $1000$ kg.`, r`$1$ kg is $1000$ g. $1$ t is $1000$ kg.`),
    ] },
    { titel: t('Die Waage im Gleichgewicht', 'La balanza en equilibrio', 'The scales are balanced'), text: [
      { figur: waage([{ n: '', form: 'kugel' }], ['200 g', '50 g']), alt: t('Eine Balkenwaage im Gleichgewicht. Links liegt ein Ball. Rechts liegen Gewichte mit 200 g und 50 g.', 'Una balanza en equilibrio. A la izquierda hay una pelota. A la derecha hay pesas de 200 g y 50 g.', 'Balanced scales. There is a ball on the left. On the right there are weights of 200 g and 50 g.') },
      t(r`Beide Seiten sind gleich hoch. Also ist der Ball so schwer wie die Gewichte zusammen: $250$ g.`, r`Los dos lados están a la misma altura. Entonces la pelota pesa lo mismo que las pesas juntas: $250$ g.`, r`Both sides are at the same height. So the ball is as heavy as the weights together: $250$ g.`),
    ] },
    { titel: t('Wie viel passt hinein?', '¿Cuánto cabe?', 'How much fits in?'), text: [
      t(r`$1$ Liter (l) sind $1000$ Milliliter (ml). Ein halber Liter sind $500$ ml. In eine große Milchpackung passt $1$ l.`, r`$1$ litro (l) son $1000$ mililitros (ml). Medio litro son $500$ ml. En un cartón grande de leche cabe $1$ l.`, r`$1$ litre (l) is $1000$ millilitres (ml). Half a litre is $500$ ml. A big carton of milk holds $1$ l.`),
      { figur: messbecher(1000, 100, 600), alt: t('Ein Messbecher bis 1000 ml mit einem Strich je 100 ml. Das Wasser steht bei 600 ml.', 'Un vaso medidor hasta 1000 ml con una raya cada 100 ml. El agua llega a 600 ml.', 'A measuring jug up to 1000 ml with a mark every 100 ml. The water reaches 600 ml.') },
      t(r`Schau, wie viel ein Schritt von Strich zu Strich ist. Hier sind es $100$ ml. Im Becher sind $600$ ml.`, r`Mira cuánto vale el paso de una raya a otra. Aquí son $100$ ml. En el vaso hay $600$ ml.`, r`See how much one step from mark to mark is. Here it is $100$ ml. There are $600$ ml in the jug.`),
    ] },
    { titel: t(r`Bis zum Tausender ergänzen`, r`Completar hasta mil`, r`Making up to a thousand`), text: [
      t(r`Wie viele Gramm fehlen von $710$ g bis $1$ kg? Geh erst zum nächsten Hunderter: $90$. Dann bis $1000$: $200$.`, r`¿Cuántos gramos faltan de $710$ g a $1$ kg? Ve primero a la centena siguiente: $90$. Luego hasta $1000$: $200$.`, r`How many grams are missing from $710$ g to $1$ kg? Go to the next hundred first: $90$. Then to $1000$: $200$.`), r`$$710+290=1000$$`,
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Nuri rührt Teig für Pfannkuchen. Er nimmt $450$ g Mehl aus einer vollen Packung mit $1$ kg. Danach streut er noch $50$ g auf den Tisch. Wie viel Mehl ist noch in der Packung?`, r`Nuri prepara masa para panqueques. Toma $450$ g de harina de un paquete lleno de $1$ kg. Después echa $50$ g más sobre la mesa. ¿Cuánta harina queda en el paquete?`, r`Nuri is making pancake batter. He takes $450$ g of flour from a full $1$ kg bag. Then he sprinkles another $50$ g on the table. How much flour is left in the bag?`)],
    schritte: [
      s(t('Gleiche Einheit', 'La misma unidad', 'The same unit'), t(r`$1$ kg sind $1000$ g.`, r`$1$ kg son $1000$ g.`, r`$1$ kg is $1000$ g.`)),
      s(t('Was wird verbraucht?', '¿Cuánto se usa?', 'How much is used?'), r`$$450+50=500$$`),
      s(t('Was bleibt übrig?', '¿Cuánto queda?', 'How much is left?'), r`$$1000-500=500$$`),
    ],
    antwort: t(r`In der Packung sind noch $500$ g Mehl. Das ist ein halbes Kilogramm.`, r`En el paquete quedan $500$ g de harina. Es medio kilogramo.`, r`There are $500$ g of flour left in the bag. That is half a kilogram.`),
  },
  fehler: [
    { titel: t('Groß heißt nicht schwer', 'Grande no quiere decir pesado', 'Big does not mean heavy'), text: [t('Ein Luftballon ist viel größer als ein Stein. Trotzdem ist der Stein schwerer. Nimm beides in die Hand oder leg es auf die Waage.', 'Un globo es mucho más grande que una piedra. Pero la piedra pesa más. Tómalos con la mano o ponlos en la balanza.', 'A balloon is much bigger than a stone. But the stone is heavier. Hold them both or put them on the scales.')] },
    { titel: t('Mit 100 statt mit 1000 gerechnet', 'Usar 100 en lugar de 1000', 'Using 100 instead of 1000'), text: [t(r`Ein Meter hat $100$ Zentimeter. Aber ein Kilogramm hat $1000$ Gramm. Auch ein Liter hat $1000$ Milliliter.`, r`Un metro tiene $100$ centímetros. Pero un kilogramo tiene $1000$ gramos. Y un litro también tiene $1000$ mililitros.`, r`A metre has $100$ centimetres. But a kilogram has $1000$ grams. A litre has $1000$ millilitres too.`)] },
    { titel: t('Striche falsch gezählt', 'Contar mal las rayas', 'Counting the marks wrongly'), text: [t(r`Nicht jeder Strich bedeutet $1$ mehr. Suche zwei Zahlen und zähle die Schritte dazwischen.`, r`No toda raya significa $1$ más. Busca dos números y cuenta los pasos entre ellos.`, r`Not every mark means $1$ more. Find two numbers and count the steps between them.`)] },
  ],
  aufgaben: [
    { id: 'was-stimmt', niveau: 1, punkte: 3, rechner: false,
      titel: t('Winzig oder riesig?', '¿Diminuto o gigante?', 'Tiny or giant?'),
      aufgabe: [t('Was passt am besten? Stell es dir vor.', '¿Qué va mejor? Imagínatelo.', 'What fits best? Picture it.')],
      felder: [
        wahl(t('Ein Zwerghamster wiegt ungefähr', 'Un hámster enano pesa unos', 'A dwarf hamster weighs about'), [r`$30$ g`, r`$30$ kg`, r`$30$ t`], 0, 'begriff', { warum: [null, t('So viel wiegt ein Kind.', 'Eso pesa un niño.', 'That is what a child weighs.'), t('So viel wiegt ein voller Lastwagen.', 'Eso pesa un camión lleno.', 'That is what a full lorry weighs.')] }),
        wahl(t('Ein Nilpferd wiegt ungefähr', 'Un hipopótamo pesa unos', 'A hippo weighs about'), [r`$2$ g`, r`$2$ kg`, r`$2$ t`], 2, 'begriff', { warum: [t('So viel wiegen zwei Büroklammern.', 'Eso pesan dos clips de papel.', 'That is what two paper clips weigh.'), t('So viel wiegen zwei Packungen Mehl.', 'Eso pesan dos paquetes de harina.', 'That is what two bags of flour weigh.'), null] }),
        wahl(t('In einen Putzeimer passen ungefähr', 'En un balde de limpieza caben unos', 'A cleaning bucket holds about'), [r`$10$ ml`, r`$10$ l`, r`$1000$ l`], 1, 'begriff', { warum: [t('Das sind nur zwei Teelöffel voll.', 'Eso son solo dos cucharaditas.', 'That is only two teaspoons.'), null, t('So viel passt in mehrere volle Badewannen.', 'Eso llena varias bañeras.', 'That fills several bathtubs.')] }),
      ],
      tipp: t(r`Denk an eine Packung Milch. Sie hat $1$ l und wiegt ungefähr $1$ kg.`, r`Piensa en un cartón de leche. Tiene $1$ l y pesa más o menos $1$ kg.`, r`Think of a carton of milk. It holds $1$ l and weighs about $1$ kg.`),
      schritte: [
        s(t('Der Hamster', 'El hámster', 'The hamster'), t(r`Er passt in deine Hand und ist leichter als ein Stück Seife: $30$ g.`, r`Cabe en tu mano y pesa menos que un jabón: $30$ g.`, r`It fits in your hand and is lighter than a bar of soap: $30$ g.`)),
        s(t('Das Nilpferd', 'El hipopótamo', 'The hippo'), t(r`Es ist noch viel schwerer als ein Pferd: $2$ t.`, r`Pesa mucho más que un caballo: $2$ t.`, r`It is much heavier than a horse: $2$ t.`)),
        s(t('Der Eimer', 'El balde', 'The bucket'), t(r`Zehn Milchpackungen passen hinein: $10$ l.`, r`Caben diez cartones de leche: $10$ l.`, r`Ten cartons of milk go into it: $10$ l.`)),
      ] },
    { id: 'kokosnuss', niveau: 1, punkte: 4, rechner: false,
      titel: t('Eine Kokosnuss auf der Waage', 'Un coco en la balanza', 'A coconut on the scales'),
      aufgabe: [t('Links liegt die Kokosnuss. Die Waage ist im Gleichgewicht.', 'A la izquierda está el coco. La balanza está en equilibrio.', 'The coconut is on the left. The scales are balanced.'), { figur: waage([kugel], STUECKE.map((g) => `${g} g`)), alt: t('Balkenwaage im Gleichgewicht. Links liegt die Kokosnuss, rechts liegen Gewichte mit 500 g, 100 g, 50 g und 20 g.', 'Balanza en equilibrio. A la izquierda está el coco, a la derecha hay pesas de 500 g, 100 g, 50 g y 20 g.', 'Balanced scales. The coconut is on the left. On the right there are weights of 500 g, 100 g, 50 g and 20 g.') }],
      felder: [
        zahl(t('Wie schwer ist die Kokosnuss?', '¿Cuánto pesa el coco?', 'How heavy is the coconut?'), 670, () => summe(STUECKE), { einheit: 'g', fallen: [[650, t('Oben liegt noch ein kleines Gewicht.', 'Arriba hay una pesa pequeña más.', 'There is another small weight on top.'), () => summe(STUECKE.slice(0, 3))]] }),
        zahl(t(r`Wie viele Gramm fehlen ihr bis $1$ kg?`, r`¿Cuántos gramos le faltan para $1$ kg?`, r`How many grams short of $1$ kg is it?`), 330, () => 1000 - summe(STUECKE), { einheit: 'g', fallen: [[430, t(r`Prüfe mit plus: $670+430$ ist mehr als $1000$.`, r`Comprueba con una suma: $670+430$ es más que $1000$.`, r`Check with plus: $670+430$ is more than $1000$.`), () => 1100 - 670], [30, t(r`$1$ kg sind $1000$ g. Bis $700$ sind es erst $30$.`, r`$1$ kg son $1000$ g. Hasta $700$ son apenas $30$.`, r`$1$ kg is $1000$ g. It is only $30$ up to $700$.`), () => 700 - 670]] }),
        zahl(t(r`Rosa legt links eine Orange dazu. Rechts tauscht sie das Stück mit $20$ g gegen eines mit $200$ g. Wieder Gleichgewicht! Wie schwer ist die Orange?`, r`Rosa agrega una naranja a la izquierda. A la derecha cambia la pesa de $20$ g por una de $200$ g. ¡Otra vez en equilibrio! ¿Cuánto pesa la naranja?`, r`Rosa adds an orange on the left. On the right she swaps the $20$ g weight for a $200$ g one. Balanced again! How heavy is the orange?`), 180, () => summe([500, 100, 50, 200]) - summe(STUECKE), { einheit: 'g', fallen: [[200, t(r`Es kommen $200$ g dazu. Aber $20$ g gehen weg.`, r`Se agregan $200$ g. Pero se quitan $20$ g.`, r`$200$ g is added. But $20$ g is taken away.`), () => 180 + 20], [220, t(r`Die $20$ g kommen weg. Zieh sie ab.`, r`Los $20$ g se quitan. Réstalos.`, r`The $20$ g is taken away. Subtract it.`), () => 200 + 20], [850, t('So schwer sind Kokosnuss und Orange zusammen.', 'Eso pesan el coco y la naranja juntos.', 'That is the weight of the coconut and the orange together.'), () => summe([500, 100, 50, 200])]] }),
      ],
      tipp: t('Zähl die Gewichte auf der rechten Seite zusammen. Fang mit dem größten an.', 'Suma las pesas del lado derecho. Empieza por la más grande.', 'Add up the weights on the right. Start with the largest.'),
      schritte: [
        s(t('Alle Gewichte', 'Todas las pesas', 'All the weights'), r`$$500+100+50+20=670$$`),
        s(t('Bis zum Kilogramm', 'Hasta el kilogramo', 'Up to a kilogram'), r`$$670+330=1000$$`),
        s(t('Die Orange', 'La naranja', 'The orange'), t('So viel wird es rechts mehr:', 'Esto aumenta a la derecha:', 'This is how much more there is on the right:'), r`$$200-20=180$$`),
      ] },
    { id: 'gramm-und-milliliter', niveau: 1, punkte: 3, rechner: false,
      titel: t('Immer die Tausend', 'Siempre el mil', 'Always a thousand'),
      aufgabe: [t(r`Denk daran: $1$ kg sind $1000$ g und $1$ l sind $1000$ ml.`, r`Recuerda: $1$ kg son $1000$ g y $1$ l son $1000$ ml.`, r`Remember: $1$ kg is $1000$ g and $1$ l is $1000$ ml.`)],
      felder: [
        zahl(t(r`$6$ Liter sind`, r`$6$ litros son`, r`$6$ litres is`), 6000, () => summe(Array(6).fill(1000)), { einheit: 'ml', fallen: [[600, t(r`Ein Liter hat $1000$ ml, nicht $100$.`, r`Un litro tiene $1000$ ml, no $100$.`, r`A litre has $1000$ ml, not $100$.`), () => 6 * 100]] }),
        zahl(t(r`Ein halbes Kilogramm und noch $120$ g sind zusammen`, r`Medio kilogramo y $120$ g más son en total`, r`Half a kilogram and another $120$ g is altogether`), 620, () => 1000 / 2 + 120, { einheit: 'g', fallen: [[170, t(r`Ein halbes Kilogramm sind $500$ g, nicht $50$ g.`, r`Medio kilogramo son $500$ g, no $50$ g.`, r`Half a kilogram is $500$ g, not $50$ g.`), () => 50 + 120], [1120, t('Es ist nur ein halbes Kilogramm.', 'Es solo medio kilogramo.', 'It is only half a kilogram.'), () => 1000 + 120]] }),
        zahl(t(r`Wie viele Gramm fehlen von $215$ g bis $1$ kg?`, r`¿Cuántos gramos faltan de $215$ g a $1$ kg?`, r`How many grams are missing from $215$ g to $1$ kg?`), 785, () => 1000 - 215, { einheit: 'g', fallen: [[885, t(r`Von $300$ bis $1000$ sind es nur $700$.`, r`De $300$ a $1000$ hay solo $700$.`, r`From $300$ to $1000$ it is only $700$.`), () => 1100 - 215], [85, t(r`So viel fehlt bis $300$ g. Geh weiter bis $1000$ g.`, r`Eso falta hasta $300$ g. Sigue hasta $1000$ g.`, r`That is how much is missing to $300$ g. Go on to $1000$ g.`), () => 300 - 215]] }),
      ],
      tipp: t('Rechne zuerst alles in die kleine Einheit um.', 'Pasa primero todo a la unidad pequeña.', 'Change everything into the small unit first.'),
      schritte: [
        s(t('Sechs Liter', 'Seis litros', 'Six litres'), r`$$6\mal1000=6000$$`),
        s(t('Ein halbes Kilogramm und mehr', 'Medio kilogramo y más', 'Half a kilogram and more'), r`$$500+120=620$$`),
        s(t('Bis zum Kilogramm', 'Hasta el kilogramo', 'Up to a kilogram'), t(r`Bis $300$ fehlen $85$. Bis $1000$ fehlen noch $700$.`, r`Hasta $300$ faltan $85$. Hasta $1000$ faltan $700$ más.`, r`To $300$ it is $85$. To $1000$ it is another $700$.`), r`$$85+700=785$$`),
      ] },
    { id: 'zaubertrank', niveau: 2, punkte: 4, rechner: false,
      titel: t('Der Zaubertrank', 'La poción mágica', 'The magic potion'),
      aufgabe: [t('Hexe Trudi hat Zaubertrank in ihren Messbecher gegossen.', 'La bruja Trudi echó poción mágica en su vaso medidor.', 'Trudi the witch has poured magic potion into her measuring jug.'), { figur: messbecher(BECHER, STRICH, STAND), alt: t('Ein Messbecher. An jedem zweiten Strich steht eine Zahl: 100, 200, 300, 400 und 500 ml. Der Trank steht einen Strich über 300 ml.', 'Un vaso medidor. En una de cada dos rayas hay un número: 100, 200, 300, 400 y 500 ml. La poción llega una raya por encima de 300 ml.', 'A measuring jug. Every second mark has a number: 100, 200, 300, 400 and 500 ml. The potion is one mark above 300 ml.') }],
      felder: [
        zahl(t('Wie viel Trank ist im Becher?', '¿Cuánta poción hay en el vaso?', 'How much potion is in the jug?'), 350, () => STRICH * (STAND / STRICH), { einheit: 'ml', fallen: [[310, t(r`Von Strich zu Strich sind es hier mehr als $10$ ml.`, r`Aquí, de una raya a otra hay más de $10$ ml.`, r`Here it is more than $10$ ml from mark to mark.`), () => 300 + 10], [301, t(r`Ein Strich ist nicht $1$ ml. Zwei Schritte sind $100$ ml.`, r`Una raya no es $1$ ml. Dos pasos son $100$ ml.`, r`One mark is not $1$ ml. Two steps are $100$ ml.`), () => 300 + 1]] }),
        zahl(t('Für den Zauber braucht sie einen halben Liter. Wie viel fehlt noch?', 'Para el hechizo necesita medio litro. ¿Cuánto falta?', 'She needs half a litre for the spell. How much is still missing?'), 150, () => 1000 / 2 - STAND, { einheit: 'ml', fallen: [[650, t(r`Das fehlt bis zu einem ganzen Liter.`, r`Eso falta para un litro entero.`, r`That is what is missing to a whole litre.`), () => 1000 - STAND], [250, t(r`Prüfe mit plus: $350+250$ ist mehr als $500$.`, r`Comprueba con una suma: $350+250$ es más que $500$.`, r`Check with plus: $350+250$ is more than $500$.`), () => 600 - 350]] }),
        zahl(t(r`Trudi schöpft den ganzen Trank aus dem Becher. In ihre Kelle passen $50$ ml. Wie viele volle Kellen sind das?`, r`Trudi saca toda la poción del vaso. En su cucharón caben $50$ ml. ¿Cuántos cucharones llenos son?`, r`Trudi ladles all the potion out of the jug. Her ladle holds $50$ ml. How many full ladles is that?`), 7, () => STAND / STRICH, { fallen: [[10, t('So viele wären es, wenn der Becher ganz voll wäre.', 'Serían tantos si el vaso estuviera lleno.', 'That would be right if the jug were completely full.'), () => BECHER / STRICH], [3, t(r`In $100$ ml passen schon zwei Kellen.`, r`En $100$ ml ya caben dos cucharones.`, r`There are already two ladles in $100$ ml.`), () => 300 / 100]] }),
      ],
      tipp: t(r`Von $300$ bis $400$ sind es zwei Schritte. Wie viel ist ein Schritt?`, r`De $300$ a $400$ hay dos pasos. ¿Cuánto vale un paso?`, r`From $300$ to $400$ it is two steps. How much is one step?`),
      schritte: [
        s(t('Ein Schritt', 'Un paso', 'One step'), r`$$100\geteilt2=50$$`, r`$$300+50=350$$`),
        s(t('Bis zum halben Liter', 'Hasta medio litro', 'Up to half a litre'), t(r`Ein halber Liter sind $500$ ml.`, r`Medio litro son $500$ ml.`, r`Half a litre is $500$ ml.`), r`$$500-350=150$$`),
        s(t('Die Kellen', 'Los cucharones', 'The ladles'), r`$$350\geteilt50=7$$`),
      ] },
    { id: 'baumhaus', niveau: 2, punkte: 4, rechner: false,
      titel: t('Ein Korb für das Baumhaus', 'Una canasta para la casa del árbol', 'A basket for the tree house'),
      aufgabe: [t(r`Finn zieht Sachen mit einem Korb ins Baumhaus. In den Korb darf höchstens $1$ kg.`, r`Finn sube cosas a la casa del árbol con una canasta. La canasta puede llevar como máximo $1$ kg.`, r`Finn pulls things up to the tree house in a basket. The basket can hold at most $1$ kg.`), { tabelle: [['A', t('Fernglas', 'binoculares', 'binoculars'), r`$540$ g`], ['B', t('Buch', 'libro', 'book'), r`$570$ g`], ['C', t('Äpfel', 'manzanas', 'apples'), r`$430$ g`], ['D', t('Lampe', 'lámpara', 'lamp'), r`$290$ g`]] }],
      felder: [
        wahl(t(r`Welche zwei Sachen wiegen zusammen genau $1$ kg?`, r`¿Qué dos cosas pesan juntas exactamente $1$ kg?`, r`Which two things weigh exactly $1$ kg together?`), [t('A und B', 'A y B', 'A and B'), t('A und C', 'A y C', 'A and C'), t('B und C', 'B y C', 'B and C'), t('B und D', 'B y D', 'B and D')], 2, () => PAARE.findIndex(([a, b]) => SACHEN[a] + SACHEN[b] === KORB), { warum: [t(r`Das sind mehr als $1000$ g.`, r`Eso es más de $1000$ g.`, r`That is more than $1000$ g.`), t(r`Das sind nur $970$ g.`, r`Eso son solo $970$ g.`, r`That is only $970$ g.`), null, t(r`Das sind nur $860$ g.`, r`Eso son solo $860$ g.`, r`That is only $860$ g.`)] }),
        zahl(t(r`Im Korb liegen Fernglas und Lampe. Finn legt noch Walnüsse dazu. Jede wiegt $10$ g. Wie viele Nüsse dürfen höchstens hinein?`, r`En la canasta están los binoculares y la lámpara. Finn agrega nueces. Cada una pesa $10$ g. ¿Cuántas nueces pueden entrar como máximo?`, r`The binoculars and the lamp are in the basket. Finn adds walnuts. Each one weighs $10$ g. How many nuts can go in at most?`), 17, () => Math.floor((KORB - SACHEN.A - SACHEN.D) / 10), { fallen: [[170, t('Das sind die Gramm, die noch frei sind. Eine Nuss wiegt aber zehn Gramm.', 'Esos son los gramos libres. Pero una nuez pesa diez gramos.', 'Those are the grams still free. But one nut weighs ten grams.'), () => KORB - SACHEN.A - SACHEN.D], [46, t('Die Lampe liegt auch im Korb.', 'La lámpara también está en la canasta.', 'The lamp is in the basket too.'), () => (KORB - SACHEN.A) / 10], [27, t(r`Prüfe mit plus: $830+270$ ist mehr als $1000$.`, r`Comprueba con una suma: $830+270$ es más que $1000$.`, r`Check with plus: $830+270$ is more than $1000$.`), () => (1100 - 830) / 10]] }),
        zahl(t('Wie oft muss Finn den Korb mindestens hochziehen, bis alles oben ist?', '¿Cuántas veces como mínimo debe subir la canasta para que todo esté arriba?', 'At least how many times must Finn pull the basket up until everything is at the top?'), 2, () => fahrten(Object.values(SACHEN)), { fallen: [[4, t('Es dürfen auch zwei Sachen zusammen in den Korb.', 'También pueden ir dos cosas juntas en la canasta.', 'Two things can go in the basket together.'), () => Object.keys(SACHEN).length], [1, t(r`Alles zusammen ist schwerer als $1$ kg.`, r`Todo junto pesa más de $1$ kg.`, r`Everything together is heavier than $1$ kg.`), () => Math.floor(summe(Object.values(SACHEN)) / KORB)], [3, t('Es geht mit weniger. Pack das Buch und die Äpfel zusammen.', 'Se puede con menos. Junta el libro y las manzanas.', 'You can do it in fewer. Pack the book and the apples together.')]] }),
      ],
      tipp: t(r`$1$ kg sind $1000$ g. Welche zwei Zahlen ergeben zusammen glatt $1000$?`, r`$1$ kg son $1000$ g. ¿Qué dos números dan justo $1000$?`, r`$1$ kg is $1000$ g. Which two numbers make exactly $1000$?`),
      schritte: [
        s(t('Genau ein Kilogramm', 'Exactamente un kilogramo', 'Exactly one kilogram'), r`$$570+430=1000$$`, t('Das sind das Buch und die Äpfel.', 'Son el libro y las manzanas.', 'That is the book and the apples.')),
        s(t('Fernglas und Lampe', 'Binoculares y lámpara', 'Binoculars and lamp'), r`$$540+290=830$$`, r`$$1000-830=170$$`, t('In 170 stecken so viele Zehner:', 'En 170 hay estas decenas:', 'This is how many tens there are in 170:'), r`$$170\geteilt10=17$$`),
        s(t('Alles nach oben', 'Todo arriba', 'Everything to the top'), t(r`Erst Buch und Äpfel, dann Fernglas und Lampe. Das sind $2$ Fahrten. Mit einer geht es nicht, denn alles zusammen wiegt mehr als $1$ kg.`, r`Primero el libro y las manzanas, luego los binoculares y la lámpara. Son $2$ viajes. Con uno no se puede, porque todo junto pesa más de $1$ kg.`, r`First the book and the apples, then the binoculars and the lamp. That is $2$ trips. One trip is not enough, because everything together weighs more than $1$ kg.`)),
      ] },
    { id: 'kugel-und-wuerfel', niveau: 3, punkte: 5, rechner: false,
      titel: t('Wie schwer ist die Kugel?', '¿Cuánto pesa la bola?', 'How heavy is the ball?'),
      aufgabe: [t('Beide Waagen sind im Gleichgewicht. Alle Würfel sind gleich schwer.', 'Las dos balanzas están en equilibrio. Todos los cubos pesan lo mismo.', 'Both scales are balanced. All the cubes weigh the same.'), { figur: waage([wuerfel, wuerfel, wuerfel], ['500 g', '100 g']), alt: t('Erste Waage: links drei Würfel, rechts Gewichte mit 500 g und 100 g.', 'Primera balanza: a la izquierda tres cubos, a la derecha pesas de 500 g y 100 g.', 'First scales: three cubes on the left, weights of 500 g and 100 g on the right.') }, { figur: waage([kugel, wuerfel], ['500 g']), alt: t('Zweite Waage: links eine Kugel und ein Würfel, rechts ein Gewicht mit 500 g.', 'Segunda balanza: a la izquierda una bola y un cubo, a la derecha una pesa de 500 g.', 'Second scales: a ball and a cube on the left, a weight of 500 g on the right.') }],
      felder: [
        zahl(t('Wie schwer ist ein Würfel?', '¿Cuánto pesa un cubo?', 'How heavy is one cube?'), 200, () => W, { einheit: 'g', fallen: [[600, t('So schwer sind alle drei Würfel zusammen.', 'Eso pesan los tres cubos juntos.', 'That is the weight of all three cubes together.'), () => 3 * W], [300, t('Es sind drei Würfel, nicht zwei.', 'Son tres cubos, no dos.', 'There are three cubes, not two.'), () => 600 / 2]] }),
        zahl(t('Wie schwer ist die Kugel?', '¿Cuánto pesa la bola?', 'How heavy is the ball?'), 300, () => K, { einheit: 'g', fallen: [[250, t('Kugel und Würfel sind nicht gleich schwer. Nimm den Würfel von der ersten Waage.', 'La bola y el cubo no pesan lo mismo. Usa el cubo de la primera balanza.', 'The ball and the cube do not weigh the same. Use the cube from the first scales.'), () => 500 / 2], [500, t('Der Würfel liegt auch auf der Waage.', 'El cubo también está en la balanza.', 'The cube is on the scales too.'), () => K + W]] }),
        zahl(t('Auf einer leeren Waage liegen links zwei solche Kugeln. Wie viele Würfel musst du rechts hinlegen?', 'En una balanza vacía pones dos bolas iguales a la izquierda. ¿Cuántos cubos debes poner a la derecha?', 'On empty scales there are two of these balls on the left. How many cubes must you put on the right?'), 3, () => (2 * K) / W, { fallen: [[2, t('Eine Kugel ist schwerer als ein Würfel.', 'Una bola pesa más que un cubo.', 'A ball is heavier than a cube.'), () => Math.floor((2 * K) / K)], [6, t(r`So viele Hunderter sind es. Ein Würfel wiegt aber $200$ g.`, r`Esas son las centenas. Pero un cubo pesa $200$ g.`, r`That is the number of hundreds. But a cube weighs $200$ g.`), () => (2 * K) / 100]] }),
      ],
      tipp: t('Fang mit der ersten Waage an. Dort liegen nur Würfel.', 'Empieza con la primera balanza. Ahí solo hay cubos.', 'Start with the first scales. There are only cubes on them.'),
      schritte: [
        s(t('Der Würfel', 'El cubo', 'The cube'), r`$$500+100=600$$`, r`$$600\geteilt3=200$$`),
        s(t('Die Kugel', 'La bola', 'The ball'), r`$$500-200=300$$`),
        s(t('Zwei Kugeln', 'Dos bolas', 'Two balls'), r`$$2\mal300=600$$`, t(r`Drei Würfel wiegen auch $600$ g. Du brauchst also $3$ Würfel.`, r`Tres cubos también pesan $600$ g. Entonces necesitas $3$ cubos.`, r`Three cubes weigh $600$ g too. So you need $3$ cubes.`)),
      ] },
  ],
};
