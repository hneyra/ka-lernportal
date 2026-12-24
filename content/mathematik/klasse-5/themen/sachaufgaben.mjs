import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const alle = (a, b, p = () => true) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);
/** Balken untereinander: Reihe [Name, [[Breite, Text, gefärbt], …]] */
const balken = (...zeilen) => { const y = (i) => (zeilen.length - 1 - i) * 1.5; return { x: [-1.6, 6.4], y: [-0.2, y(0) + 1.2],
  flaechen: zeilen.flatMap(([, teile], i) => { let x = 0; return teile.flatMap(([b, , f]) => { const a = x; x += b; return f ? [{ ecken: [[a, y(i)], [a + b, y(i)], [a + b, y(i) + 1], [a, y(i) + 1]] }] : []; }); }),
  strecken: zeilen.flatMap(([, teile], i) => { let x = 0; return teile.flatMap(([b]) => { const a = x; x += b; return [[a, 0, x, 0], [x, 0, x, 1], [x, 1, a, 1], [a, 1, a, 0]].map(([p, q, u, v]) => ({ von: [p, y(i) + q], nach: [u, y(i) + v], stil: 'achse' })); }); }),
  texte: zeilen.flatMap(([name, teile], i) => { let x = 0; return [{ p: [-0.15, y(i) + 0.5], n: name, lage: 'l' }, ...teile.map(([b, n]) => { const a = x; x += b; return { p: [a + b / 2, y(i) + 0.5], n, lage: 'm' }; })]; }) }; };

export default {
  id: 'sachaufgaben', reihe: 90, bereich: 'muster', farbe: 'blau', vorher: ['rechenvorteile', 'schriftlich-rechnen'],
  slug: t('sachaufgaben', 'problemas-de-varios-pasos', 'word-problems'),
  titel: t('Sachaufgaben Schritt für Schritt', 'Problemas de varios pasos', 'Word problems step by step'),
  kurz: t(
    'Texte genau lesen, Wichtiges finden, eine Skizze zeichnen, in Schritten rechnen und die Antwort prüfen.',
    'Leer con atención, hallar lo importante, hacer un dibujo, calcular por pasos y revisar la respuesta.',
    'Reading carefully, finding what matters, drawing a sketch, calculating in steps and checking the answer.',
  ),
  suche: t(
    'Sachaufgabe Textaufgabe Rechenweg mehrere Schritte Skizze Balken rückwärts rechnen Rest Probe Antwortsatz unwichtige Angaben',
    'problema de varios pasos enunciado dibujo barras trabajar al revés resto comprobar respuesta datos que sobran',
    'word problem multi-step sketch bar model work backwards remainder check answer sentence extra information',
  ),
  merke: [
    { titel: t('Fünf Schritte', 'Cinco pasos', 'Five steps'), text: [
      { tabelle: [[t('Schritt', 'Paso', 'Step'), t('Was du tust', 'Qué haces', 'What you do')],
        ['$1$', t('Frage suchen und unterstreichen', 'Buscar y subrayar la pregunta', 'Find the question and underline it')],
        ['$2$', t('Wichtige Angaben notieren', 'Anotar los datos importantes', 'Write down the important facts')],
        ['$3$', t('Skizze oder Tabelle machen', 'Hacer un dibujo o una tabla', 'Draw a sketch or a table')],
        ['$4$', t('In kleinen Schritten rechnen', 'Calcular por pasos cortos', 'Calculate in small steps')],
        ['$5$', t('Prüfen und antworten', 'Revisar y responder', 'Check and answer')]] },
      t('Manche Angaben brauchst du gar nicht. Frag dich bei jeder Zahl: Hilft sie bei der Frage?', 'Algunos datos no se necesitan. Pregúntate con cada número: ¿sirve para la pregunta?', 'You do not need every fact. For each number, ask: does it help with the question?'),
    ] },
    { titel: t('Balken zeichnen', 'Dibujar barras', 'Drawing bars'), text: [
      t(r`Eine Katze und ein Hund wiegen zusammen $28$ kg. Der Hund ist $6$-mal so schwer wie die Katze.`, r`Un gato y un perro pesan juntos $28$ kg. El perro pesa $6$ veces lo que pesa el gato.`, r`A cat and a dog weigh $28$ kg together. The dog is $6$ times as heavy as the cat.`),
      { figur: balken([t('Katze', 'Gato', 'Cat'), [[1, '', 1]]], [t('Hund', 'Perro', 'Dog'), alle(1, 6).map(() => [1, '', 0])]), alt: t('Zwei Balken. Der für die Katze hat ein Kästchen, der für den Hund sechs gleich große.', 'Dos barras. La del gato tiene una casilla; la del perro, seis iguales.', 'Two bars. The one for the cat has one box, the one for the dog has six boxes of the same size.') },
      t(r`Das sind $7$ gleiche Kästchen. Jedes steht für $28\geteilt7=4$ kg. Die Katze wiegt $4$ kg, der Hund $24$ kg.`, r`Son $7$ casillas iguales. Cada una vale $28\geteilt7=4$ kg. El gato pesa $4$ kg y el perro, $24$ kg.`, r`That is $7$ equal boxes. Each one stands for $28\geteilt7=4$ kg. The cat weighs $4$ kg and the dog $24$ kg.`),
    ] },
    { titel: t('Rückwärts rechnen', 'Trabajar al revés', 'Working backwards'), text: [
      t(r`Kennst du nur das Ende? Dann geh zurück und drehe jeden Schritt um: aus $+$ wird $-$, aus „halbiert“ wird „verdoppelt“.`, r`¿Solo conoces el final? Entonces regresa y da vuelta cada paso: $+$ se vuelve $-$ y «la mitad» se vuelve «el doble».`, r`Do you only know the end? Then go back and undo each step: $+$ becomes $-$, and “halved” becomes “doubled”.`),
    ] },
    { titel: t('Passt die Antwort?', '¿Tiene sentido la respuesta?', 'Does the answer fit?'), text: [
      t(r`Rechne eine Probe und denk an die Wirklichkeit. Für $26$ Kinder und Autos mit $4$ Plätzen ist $26\geteilt4$ gleich $6$, Rest $2$. Du brauchst aber $7$ Autos.`, r`Haz la comprobación y piensa en la realidad. Para $26$ niños y autos de $4$ lugares, $26\geteilt4$ da $6$, resto $2$. Pero necesitas $7$ autos.`, r`Do a check and think about real life. For $26$ children and cars with $4$ seats, $26\geteilt4$ gives $6$, remainder $2$. But you need $7$ cars.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Tara ist $11$ Jahre alt und liest ein Buch mit $230$ Seiten. Am Montag liest sie $50$ Seiten. Den Rest teilt sie gleich auf $4$ Tage auf. Wie viele Seiten liest sie an jedem dieser Tage?`, r`Tara tiene $11$ años y lee un libro de $230$ páginas. El lunes lee $50$ páginas. El resto lo reparte por igual en $4$ días. ¿Cuántas páginas lee cada uno de esos días?`, r`Tara is $11$ years old and is reading a book with $230$ pages. On Monday she reads $50$ pages. She splits the rest equally over $4$ days. How many pages does she read on each of these days?`)],
    schritte: [
      s(t('Was ist wichtig?', '¿Qué es importante?', 'What matters?'), t('Ihr Alter brauchst du nicht.', 'Su edad no se necesita.', 'You do not need her age.')),
      s(t('Der Rest', 'Lo que falta', 'What is left'), r`$$230-50=180$$`),
      s(t('Aufteilen', 'Repartir', 'Share out'), r`$$180\geteilt4=45$$`),
      s(t('Probe', 'Comprobación', 'Check'), r`$$50+4\mal45=230$$`),
    ],
    antwort: t(r`Tara liest an jedem der vier Tage $45$ Seiten.`, r`Tara lee $45$ páginas cada uno de los cuatro días.`, r`Tara reads $45$ pages on each of the four days.`),
  },
  fehler: [
    { titel: t('Alle Zahlen benutzt', 'Usar todos los números', 'Using every number'), text: [t('Nicht jede Zahl im Text gehört in die Rechnung. Lies zuerst die Frage und streiche dann, was du nicht brauchst.', 'No todos los números del texto van en el cálculo. Lee primero la pregunta y tacha lo que no necesitas.', 'Not every number in the text belongs in the calculation. Read the question first and cross out what you do not need.')] },
    { titel: t('Zu früh aufgehört', 'Parar demasiado pronto', 'Stopping too early'), text: [t('Oft ist das erste Ergebnis nur ein Zwischenschritt. Lies die Frage am Ende noch einmal: Hast du genau das ausgerechnet?', 'Muchas veces el primer resultado es solo un paso intermedio. Al final, lee otra vez la pregunta: ¿calculaste justo eso?', 'Often the first result is only a step on the way. Read the question again at the end: is this exactly what you worked out?')] },
    { titel: t('Pfosten und Lücken verwechselt', 'Confundir postes y espacios', 'Mixing up posts and gaps'), text: [t(r`Ein Zaun ist $10$ m lang, alle $2$ m steht ein Pfosten. Das sind $5$ Lücken, aber $6$ Pfosten: Auch am Anfang steht einer.`, r`Una cerca mide $10$ m y tiene un poste cada $2$ m. Son $5$ espacios, pero $6$ postes: también hay uno al principio.`, r`A fence is $10$ m long, with a post every $2$ m. That is $5$ gaps but $6$ posts: there is one at the start too.`)] },
  ],
  aufgaben: [
    { id: 'chor', niveau: 1, punkte: 4, rechner: false,
      titel: t('Der Chor kauft T-Shirts', 'El coro compra camisetas', 'The choir buys T-shirts'),
      aufgabe: [t(r`Im Chor singen $30$ Kinder. Sie üben $90$ Minuten pro Woche. Jedes Kind bekommt ein T-Shirt für $9$ €. Der Laden gibt auf den ganzen Einkauf $30$ € Rabatt.`, r`En el coro cantan $30$ niños. Ensayan $90$ minutos por semana. Cada niño recibe una camiseta de $9$ €. La tienda descuenta $30$ € de toda la compra.`, r`$30$ children sing in the choir. They practise for $90$ minutes a week. Each child gets a T-shirt for $9$ €. The shop takes $30$ € off the whole order.`)],
      felder: [
        wahl(t('Welche Angabe brauchst du nicht?', '¿Qué dato no necesitas?', 'Which fact do you not need?'), [t(r`$30$ Kinder`, r`$30$ niños`, r`$30$ children`), t(r`$90$ Minuten`, r`$90$ minutos`, r`$90$ minutes`), t(r`$9$ € pro Shirt`, r`$9$ € por camiseta`, r`$9$ € per shirt`), t(r`$30$ € Rabatt`, r`$30$ € de descuento`, r`$30$ € off`)], 1, 'begriff', { warum: [t('Für jedes Kind wird ein T-Shirt gekauft.', 'Se compra una camiseta para cada niño.', 'A T-shirt is bought for each child.'), null, t('Ohne den Preis kannst du nicht rechnen.', 'Sin el precio no puedes calcular.', 'You cannot work it out without the price.'), t('Der Rabatt macht den Einkauf billiger.', 'El descuento abarata la compra.', 'The discount makes the order cheaper.')] }),
        zahl(t('Wie viel kostet der ganze Einkauf?', '¿Cuánto cuesta toda la compra?', 'How much does the whole order cost?'), 240, () => 30 * 9 - 30, { einheit: '€', fallen: [[270, t('Zieh noch den Rabatt ab.', 'Resta todavía el descuento.', 'Take off the discount as well.'), () => 30 * 9], [300, t('Rabatt heißt: Es wird billiger.', 'Descuento quiere decir que cuesta menos.', 'A discount makes it cheaper.'), () => 30 * 9 + 30]] }),
        zahl(t('Alle zahlen gleich viel. Wie viel bezahlt jedes Kind?', 'Todos pagan lo mismo. ¿Cuánto paga cada niño?', 'Everyone pays the same. How much does each child pay?'), 8, () => 240 / 30, { einheit: '€', fallen: [[9, t('Das ist der Preis ohne Rabatt.', 'Ese es el precio sin descuento.', 'That is the price without the discount.'), () => 270 / 30]] }),
      ],
      tipp: t('Rechne erst alle T-Shirts zusammen. Der Rabatt gilt nur einmal.', 'Calcula primero todas las camisetas. El descuento se aplica una sola vez.', 'First work out all the T-shirts. The discount only counts once.'),
      schritte: [
        s(t('Unwichtig', 'No importa', 'Not needed'), t(r`Die $90$ Minuten haben nichts mit dem Preis zu tun.`, r`Los $90$ minutos no tienen que ver con el precio.`, r`The $90$ minutes have nothing to do with the price.`)),
        s(t('Der Einkauf', 'La compra', 'The order'), r`$$30\mal9-30=270-30=240$$`),
        s(t('Aufteilen', 'Repartir', 'Share out'), r`$$240\geteilt30=8$$`),
      ] },
    { id: 'laternen', niveau: 2, punkte: 5, rechner: false,
      titel: t('Laternen am Weg', 'Faroles en el camino', 'Lamps along the path'),
      aufgabe: [t(r`Ein gerader Weg im Park ist $120$ m lang. An einer Seite steht alle $15$ m eine Laterne, auch ganz am Anfang und ganz am Ende.`, r`Un camino recto del parque mide $120$ m. En un lado hay un farol cada $15$ m, también justo al principio y al final.`, r`A straight path in a park is $120$ m long. On one side there is a lamp every $15$ m, including at the very start and the very end.`)],
      felder: [
        zahl(t('Wie viele Laternen sind es?', '¿Cuántos faroles hay?', 'How many lamps are there?'), 9, () => alle(0, 120, (x) => x % 15 === 0).length, { fallen: [[8, t('So viele Lücken sind es. Vergiss die Laterne am Anfang nicht.', 'Esos son los espacios. No olvides el farol del principio.', 'That is the number of gaps. Do not forget the lamp at the start.'), () => 120 / 15]] }),
        zahl(t('Auf der anderen Seite stehen die Laternen genauso. Wie viele sind es auf beiden Seiten?', 'En el otro lado, los faroles están igual. ¿Cuántos hay en los dos lados?', 'The lamps on the other side are placed in the same way. How many are there on both sides?'), 18, () => 2 * alle(0, 120, (x) => x % 15 === 0).length, { fallen: [[17, t('Jede Seite hat ihre eigene erste Laterne.', 'Cada lado tiene su propio primer farol.', 'Each side has its own first lamp.'), () => 2 * 8 + 1]] }),
        zahl(t(r`Rund um den Teich führt ein Weg, der auch $120$ m lang ist. Auch dort steht alle $15$ m eine Laterne. Wie viele sind es?`, r`Alrededor del estanque hay un camino que también mide $120$ m. Ahí también hay un farol cada $15$ m. ¿Cuántos son?`, r`A path runs around the pond. It is also $120$ m long, with a lamp every $15$ m. How many are there?`), 8, () => new Set(alle(0, 8).map((i) => (i * 15) % 120)).size, { fallen: [[9, t('Im Kreis ist die letzte Laterne wieder die erste.', 'En un círculo, el último farol es otra vez el primero.', 'In a circle, the last lamp is the first one again.'), () => 120 / 15 + 1]] }),
      ],
      tipp: t('Zeichne den Weg als Strich und mach für jede Laterne einen Punkt.', 'Dibuja el camino como una línea y marca un punto por cada farol.', 'Draw the path as a line and make a dot for each lamp.'),
      schritte: [
        s(t('Lücken zählen', 'Contar los espacios', 'Count the gaps'), r`$$120\geteilt15=8$$`, t(r`Zu $8$ Lücken gehören $9$ Laternen, denn auch am Anfang steht eine.`, r`A $8$ espacios les corresponden $9$ faroles, porque también hay uno al principio.`, r`$8$ gaps go with $9$ lamps, because there is one at the start too.`)),
        s(t('Beide Seiten', 'Los dos lados', 'Both sides'), r`$$2\mal9=18$$`),
        s(t('Rund um den Teich', 'Alrededor del estanque', 'Around the pond'), t(r`Der Kreis schließt sich. Es gibt so viele Laternen wie Lücken: $8$.`, r`El círculo se cierra. Hay tantos faroles como espacios: $8$.`, r`The circle closes. There are as many lamps as gaps: $8$.`)),
      ] },
    { id: 'muscheln', niveau: 2, punkte: 5, rechner: false,
      titel: t('Muscheln am Strand', 'Conchas en la playa', 'Shells on the beach'),
      aufgabe: [t(r`Ava und Milo haben zusammen $59$ Muscheln gesammelt. Milo hat $11$ mehr als Ava.`, r`Ava y Milo juntaron $59$ conchas en total. Milo tiene $11$ más que Ava.`, r`Ava and Milo have collected $59$ shells together. Milo has $11$ more than Ava.`),
        { figur: balken(['Ava', [[2.6, '', 1]]], ['Milo', [[2.6, '', 1], [1.4, '11', 0]]]), alt: t('Zwei Balken. Der von Milo ist so lang wie der von Ava und hat noch ein Stück mit einer 11 dazu.', 'Dos barras. La de Milo es tan larga como la de Ava y tiene además un trozo con un 11.', 'Two bars. The one for Milo is as long as the one for Ava, plus an extra piece labelled 11.') }],
      felder: [
        zahl(t('Wie viele Muscheln hat Ava?', '¿Cuántas conchas tiene Ava?', 'How many shells does Ava have?'), 24, () => alle(0, 59, (a) => a + a + 11 === 59)[0], { fallen: [[35, t('So viele hat Milo.', 'Esas son las de Milo.', 'That is how many Milo has.'), () => (59 + 11) / 2], [48, t('Teile noch auf zwei gleiche Balken auf.', 'Falta repartirlo entre las dos barras iguales.', 'You still have to split this between the two equal bars.'), () => 59 - 11]] }),
        zahl(t('Und Milo?', '¿Y Milo?', 'And Milo?'), 35, () => alle(0, 59, (b) => b + b - 11 === 59)[0], { fallen: [[24, t('So viele hat Ava.', 'Esas son las de Ava.', 'That is how many Ava has.'), () => (59 - 11) / 2]] }),
        zahl(t('Dann kommt Cleo. Cleo hat doppelt so viele Muscheln wie Ava. Wie viele haben alle drei zusammen?', 'Después llega Cleo, con el doble de conchas que Ava. ¿Cuántas tienen entre los tres?', 'Then Cleo arrives with twice as many shells as Ava. How many do all three have together?'), 107, () => 59 + 2 * 24, { fallen: [[48, t('So viele hat Cleo allein.', 'Esas son solo las de Cleo.', 'That is how many Cleo has alone.'), () => 2 * 24], [83, t('Cleo hat doppelt so viele wie Ava, nicht gleich viele.', 'Cleo tiene el doble que Ava, no lo mismo.', 'Cleo has twice as many as Ava, not the same number.'), () => 59 + 24]] }),
      ],
      tipp: t(r`Nimm die $11$ zusätzlichen Muscheln weg. Dann sind beide Balken gleich lang.`, r`Quita las $11$ conchas de más. Así las dos barras quedan iguales.`, r`Take away the $11$ extra shells. Then both bars are the same length.`),
      schritte: [
        s(t('Gleich machen', 'Igualar', 'Make them equal'), r`$$59-11=48$$`),
        s(t('Aufteilen', 'Repartir', 'Share out'), r`$$48\geteilt2=24$$`, r`$$24+11=35$$`),
        s(t('Mit Cleo', 'Con Cleo', 'With Cleo'), t(r`Cleo hat $2\mal24=48$ Muscheln.`, r`Cleo tiene $2\mal24=48$ conchas.`, r`Cleo has $2\mal24=48$ shells.`), r`$$59+48=107$$`),
      ] },
    { id: 'sparen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Sparen für ein Teleskop', 'Ahorrar para un telescopio', 'Saving for a telescope'),
      aufgabe: [t(r`Emil möchte ein Teleskop für $119$ €. Er hat schon $35$ €. Jeden Monat legt er $12$ € zur Seite.`, r`Emil quiere un telescopio de $119$ €. Ya tiene $35$ €. Cada mes guarda $12$ €.`, r`Emil wants a telescope for $119$ €. He already has $35$ €. Each month he puts $12$ € aside.`)],
      felder: [
        zahl(t('Wie viel Geld fehlt ihm noch?', '¿Cuánto dinero le falta?', 'How much money does he still need?'), 84, () => 119 - 35, { einheit: '€' }),
        zahl(t('Nach wie vielen Monaten hat er genug?', '¿Después de cuántos meses le alcanza?', 'After how many months does he have enough?'), 7, () => alle(0, 50, (m) => 35 + 12 * m >= 119)[0], { fallen: [[10, t(r`Denk an die $35$ €, die er schon hat.`, r`Piensa en los $35$ € que ya tiene.`, r`Remember the $35$ € he already has.`), () => alle(0, 50, (m) => 12 * m >= 119)[0]]] }),
        zahl(t(r`Zum Geburtstag bekommt er $30$ € geschenkt. Wie viele Monate muss er dann nur sparen?`, r`Para su cumpleaños le regalan $30$ €. ¿Cuántos meses tiene que ahorrar entonces?`, r`He gets $30$ € for his birthday. How many months does he have to save then?`), 5, () => alle(0, 50, (m) => 35 + 30 + 12 * m >= 119)[0], { fallen: [[4, t(r`Nach $4$ Monaten fehlen ihm noch $6$ €.`, r`Después de $4$ meses todavía le faltan $6$ €.`, r`After $4$ months he is still $6$ € short.`), () => Math.floor(54 / 12)]] }),
      ],
      tipp: t('Rechne zuerst aus, wie viel noch fehlt.', 'Calcula primero cuánto falta.', 'First work out how much is missing.'),
      schritte: [
        s(t('Es fehlt noch', 'Falta', 'Still missing'), r`$$119-35=84$$`),
        s(t('Monate', 'Meses', 'Months'), r`$$84\geteilt12=7$$`),
        s(t('Mit dem Geschenk', 'Con el regalo', 'With the present'), r`$$84-30=54$$`, t(r`$4$ Monate sind $48$ €. Das reicht nicht. Nach $5$ Monaten hat er genug.`, r`$4$ meses son $48$ €. No alcanza. Después de $5$ meses ya tiene suficiente.`, r`$4$ months make $48$ €. That is not enough. After $5$ months he has enough.`)),
      ] },
    { id: 'boote', niveau: 3, punkte: 5, rechner: false,
      titel: t('Welche Boote sind am billigsten?', '¿Qué botes salen más baratos?', 'Which boats are cheapest?'),
      aufgabe: [t(r`$26$ Personen wollen auf den See. Es gibt Boote für $4$ Personen, sie kosten $14$ € pro Stunde. Boote für $6$ Personen kosten $18$ €. Plätze dürfen leer bleiben. Alle fahren eine Stunde.`, r`$26$ personas quieren pasear por el lago. Hay botes para $4$ personas, que cuestan $14$ € por hora. Los botes para $6$ personas cuestan $18$ €. Pueden quedar lugares vacíos. Todos pasean una hora.`, r`$26$ people want to go out on the lake. There are boats for $4$ people, which cost $14$ € per hour. Boats for $6$ people cost $18$ €. Seats may stay empty. Everyone goes out for one hour.`)],
      felder: [
        zahl(t(r`Was kostet es, wenn sie nur Boote für $4$ Personen nehmen?`, r`¿Cuánto cuesta si solo toman botes para $4$ personas?`, r`What does it cost if they only take boats for $4$ people?`), 98, () => alle(0, 20, (n) => 4 * n >= 26)[0] * 14, { einheit: '€', fallen: [[84, t(r`In $6$ Boote passen nur $24$ Personen.`, r`En $6$ botes caben solo $24$ personas.`, r`Only $24$ people fit into $6$ boats.`), () => 6 * 14]] }),
        zahl(t(r`Und wenn sie nur Boote für $6$ Personen nehmen?`, r`¿Y si solo toman botes para $6$ personas?`, r`And if they only take boats for $6$ people?`), 90, () => alle(0, 20, (n) => 6 * n >= 26)[0] * 18, { einheit: '€', fallen: [[72, t(r`In $4$ Boote passen nur $24$ Personen.`, r`En $4$ botes caben solo $24$ personas.`, r`Only $24$ people fit into $4$ boats.`), () => 4 * 18]] }),
        zahl(t('Sie dürfen auch mischen. Was ist der kleinste Preis?', 'También pueden combinar. ¿Cuál es el menor precio?', 'They may also mix them. What is the lowest price?'), 82, () => Math.min(...alle(0, 9).flatMap((a) => alle(0, 9, (b) => 4 * a + 6 * b >= 26).map((b) => 14 * a + 18 * b))), { einheit: '€', fallen: [[86, t('Das geht, aber zwei Plätze bleiben leer. Such weiter.', 'Se puede, pero dos lugares quedan vacíos. Sigue buscando.', 'That works, but two seats stay empty. Keep looking.'), () => 4 * 18 + 14]] }),
      ],
      tipp: t('Mit welchen Booten bleibt kein Platz leer?', '¿Con qué botes no queda ningún lugar vacío?', 'Which boats leave no seat empty?'),
      schritte: [
        s(t('Nur kleine Boote', 'Solo botes chicos', 'Only small boats'), t(r`$6$ Boote reichen für $24$ Personen. Sie brauchen $7$:`, r`$6$ botes alcanzan para $24$ personas. Necesitan $7$:`, r`$6$ boats are enough for $24$ people. They need $7$:`), r`$$7\mal14=98$$`),
        s(t('Nur große Boote', 'Solo botes grandes', 'Only large boats'), t(r`$4$ Boote reichen für $24$ Personen. Sie brauchen $5$:`, r`$4$ botes alcanzan para $24$ personas. Necesitan $5$:`, r`$4$ boats are enough for $24$ people. They need $5$:`), r`$$5\mal18=90$$`),
        s(t('Gemischt', 'Combinados', 'Mixed'), t(r`Ein Platz im großen Boot ist billiger. Nimm viele große und fülle genau auf: $3$ große und $2$ kleine haben $18+8=26$ Plätze.`, r`Un lugar en el bote grande es más barato. Toma muchos grandes y completa justo: $3$ grandes y $2$ chicos tienen $18+8=26$ lugares.`, r`A seat in a large boat is cheaper. Take many large ones and fill up exactly: $3$ large and $2$ small boats have $18+8=26$ seats.`), r`$$3\mal18+2\mal14=54+28=82$$`),
      ] },
    { id: 'kuerbisse', niveau: 3, punkte: 5, rechner: false,
      titel: t('Kürbisse vom Bauernhof', 'Calabazas de la granja', 'Pumpkins from the farm'),
      aufgabe: [t(r`Ein Bauer verkauft Kürbisse. Am Vormittag verkauft er die Hälfte. Am Nachmittag verkauft er $10$ Stück. Am Abend verkauft er noch einmal die Hälfte vom Rest. Danach sind $12$ Kürbisse übrig.`, r`Un granjero vende calabazas. Por la mañana vende la mitad. Por la tarde vende $10$. Al anochecer vende otra vez la mitad de lo que queda. Al final sobran $12$ calabazas.`, r`A farmer sells pumpkins. In the morning the farmer sells half of them. In the afternoon $10$ more are sold. In the evening, half of what is left is sold. Then $12$ pumpkins remain.`)],
      felder: [
        zahl(t('Wie viele Kürbisse waren es, bevor der Abendverkauf begann?', '¿Cuántas calabazas había antes de la venta del anochecer?', 'How many pumpkins were there before the evening sale began?'), 24, () => alle(0, 100, (x) => x - x / 2 === 12)[0], { fallen: [[6, t('Geh zurück: Vorher waren es mehr, nicht weniger.', 'Regresa: antes había más, no menos.', 'Go back: there were more before, not fewer.'), () => 12 / 2]] }),
        zahl(t('Wie viele waren es ganz am Anfang?', '¿Cuántas había al principio de todo?', 'How many were there at the very start?'), 68, () => alle(0, 500, (x) => (x / 2 - 10) / 2 === 12)[0], { fallen: [[34, t('Das war nach dem Vormittag. Vorher waren es doppelt so viele.', 'Eso fue después de la mañana. Antes había el doble.', 'That was after the morning. Before that there were twice as many.'), () => 2 * 12 + 10], [58, t(r`Zähle die $10$ dazu, bevor du verdoppelst.`, r`Suma los $10$ antes de duplicar.`, r`Add the $10$ before you double.`), () => 2 * 24 + 10]] }),
        zahl(t('Wie viele Kürbisse hat er insgesamt verkauft?', '¿Cuántas calabazas vendió en total?', 'How many pumpkins were sold altogether?'), 56, () => 34 + 10 + 12),
      ],
      tipp: t(r`Beginne hinten bei den $12$ und drehe jeden Schritt um.`, r`Empieza por el final, con las $12$, y da vuelta cada paso.`, r`Start at the end with the $12$ and undo each step.`),
      schritte: [
        s(t('Abend umdrehen', 'Dar vuelta el anochecer', 'Undo the evening'), t(r`Die Hälfte war weg, also verdoppeln:`, r`Se fue la mitad; entonces se duplica:`, r`Half were gone, so double:`), r`$$12\mal2=24$$`),
        s(t('Nachmittag umdrehen', 'Dar vuelta la tarde', 'Undo the afternoon'), r`$$24+10=34$$`),
        s(t('Vormittag umdrehen', 'Dar vuelta la mañana', 'Undo the morning'), r`$$34\mal2=68$$`),
        s(t('Verkauft', 'Vendidas', 'Sold'), r`$$68-12=56$$`),
      ] },
  ],
};
