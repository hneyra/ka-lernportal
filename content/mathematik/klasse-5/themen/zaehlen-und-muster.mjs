import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const alle = (a, b, p = () => true) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);
const summe = (l) => l.reduce((a, b) => a + b, 0);
/** Alle Reihenfolgen von k verschiedenen Dingen aus einer Liste */
const reihen = (l, k = l.length) => (k === 0 ? [[]] : l.flatMap((x, i) => reihen(l.filter((_, j) => j !== i), k - 1).map((w) => [x, ...w])));
/** Baumdiagramm: zuerst zwei Äste, dann je drei */
const baum = (oben, unten) => { const x = [-2.1, 2.1], d = [-1.35, 0, 1.35]; return { x: [-4.2, 4.2], y: [-0.5, 3.2],
  strecken: x.flatMap((a) => [{ von: [0, 3], nach: [a, 1.95], stil: 'achse' }, ...d.map((b) => ({ von: [a, 1.35], nach: [a + b, 0.35], stil: 'achse' }))]),
  texte: x.flatMap((a, i) => [{ p: [a, 1.65], n: oben[i], lage: 'm' }, ...d.map((b, j) => ({ p: [a + b, 0.05], n: unten[j], lage: 'm' }))]) }; };
/** Treppen aus Quadraten nebeneinander, eine je Höhe */
const treppen = (...hoehen) => { let x = 0; const f = []; for (const h of hoehen) { for (let i = 0; i < h; i++) for (let j = 0; j <= i; j++) f.push([x + i, j]); x += h + 1; } const rand = Math.max(0.4, (12 - x) / 2); return { x: [-rand, x - 1 + rand], y: [-0.4, Math.max(...hoehen) + 0.4],
  flaechen: f.map(([a, b]) => ({ ecken: [[a, b], [a + 1, b], [a + 1, b + 1], [a, b + 1]] })),
  strecken: f.flatMap(([a, b]) => [[a, b, a + 1, b], [a + 1, b, a + 1, b + 1], [a + 1, b + 1, a, b + 1], [a, b + 1, a, b]].map(([p, q, u, v]) => ({ von: [p, q], nach: [u, v], stil: 'achse' }))) }; };
/** Drei Orte in einer Reihe, dazwischen a und b Wege als Bögen */
const wege = (a, b) => { const bogen = (x, n) => alle(0, n - 1).flatMap((i) => { const h = n === 1 ? 0 : 1.1 * (1 - (2 * i) / (n - 1)); return alle(0, 11).map((k) => { const y = (q) => h * Math.sin((Math.PI * q) / 12); return { von: [x + 0.3 + (2.9 * k) / 12, y(k)], nach: [x + 0.3 + (2.9 * (k + 1)) / 12, y(k + 1)], stil: 'achse' }; }); }); return { x: [-0.6, 7.6], y: [-1.5, 1.5], strecken: [...bogen(0, a), ...bogen(3.5, b)], texte: [['A', 0], ['B', 3.5], ['C', 7]].map(([n, x]) => ({ p: [x, 0], n, lage: 'm' })) }; };

export default {
  id: 'zaehlen-und-muster', reihe: 80, bereich: 'muster', farbe: 'rot', vorher: ['terme-und-rechenregeln'],
  slug: t('zaehlen-und-muster', 'contar-y-patrones', 'counting-and-patterns'),
  titel: t('Möglichkeiten zählen und Muster fortsetzen', 'Contar posibilidades y seguir patrones', 'Counting possibilities and continuing patterns'),
  kurz: t(
    'Mit Baum und Malnehmen alle Möglichkeiten finden, Reihenfolgen zählen und Zahlenfolgen verstehen.',
    'Hallar todas las posibilidades con un árbol y multiplicando, contar ordenamientos y entender sucesiones.',
    'Finding all possibilities with a tree and by multiplying, counting arrangements and understanding number sequences.',
  ),
  suche: t(
    'Möglichkeiten zählen Kombinatorik Baumdiagramm Zählprinzip Reihenfolge anordnen Zahlenfolge Folge Regel fortsetzen Muster',
    'contar posibilidades combinatoria diagrama de árbol principio de multiplicación orden ordenar sucesión regla continuar patrón',
    'count possibilities combinations tree diagram counting principle arrangement order number sequence rule continue pattern',
  ),
  merke: [
    { titel: t('Ein Baum zeigt alle Möglichkeiten', 'Un árbol muestra todas las posibilidades', 'A tree shows all the possibilities'), text: [
      t('Du wählst ein Brot: hell (H) oder dunkel (D). Dann einen Belag: Käse (K), Ei (E) oder Tomate (T).', 'Eliges un pan: blanco (B) o integral (I). Después, el relleno: queso (Q), huevo (H) o tomate (T).', 'You choose a bread: white (W) or brown (B). Then a topping: cheese (C), egg (E) or tomato (T).'),
      { figur: baum([t('H', 'B', 'W'), t('D', 'I', 'B')], [t('K', 'Q', 'C'), t('E', 'H', 'E'), 'T']), alt: t('Baumdiagramm: oben zwei Äste für H und D, darunter an jedem drei Äste für K, E und T.', 'Diagrama de árbol: arriba dos ramas, B e I; debajo de cada una, tres ramas: Q, H y T.', 'Tree diagram: two branches at the top for W and B, and below each of them three branches for C, E and T.') },
      t(r`Zu jedem der $2$ Brote gibt es $3$ Beläge. Das sind $2\mal3=6$ Möglichkeiten.`, r`Para cada uno de los $2$ panes hay $3$ rellenos. Son $2\mal3=6$ posibilidades.`, r`For each of the $2$ breads there are $3$ toppings. That makes $2\mal3=6$ possibilities.`),
    ] },
    { titel: t('Schritt für Schritt malnehmen', 'Multiplicar paso a paso', 'Multiply step by step'), text: [
      t('Frag dich bei jedem Schritt: **Wie viele Möglichkeiten habe ich jetzt?** Nimm alle Zahlen miteinander mal.', 'Pregúntate en cada paso: **¿cuántas posibilidades tengo ahora?** Multiplica todos los números.', 'At each step, ask yourself: **how many choices do I have now?** Multiply all the numbers together.'),
      t(r`**Etwas darf wieder vorkommen:** Die Zahl bleibt gleich. Aus $5$ Farben zweimal wählen: $5\mal5=25$.`, r`**Algo se puede repetir:** el número no cambia. Elegir dos veces entre $5$ colores: $5\mal5=25$.`, r`**Something may be used again:** the number stays the same. Choosing twice from $5$ colours: $5\mal5=25$.`),
      t(r`**Alles nur einmal:** Die Zahl wird kleiner. $3$ Bücher nebeneinander ins Regal stellen: $3\mal2\mal1=6$.`, r`**Cada cosa una sola vez:** el número baja. Poner $3$ libros en fila en un estante: $3\mal2\mal1=6$.`, r`**Each thing only once:** the number gets smaller. Putting $3$ books in a row on a shelf: $3\mal2\mal1=6$.`),
    ] },
    { titel: t('Folgen: Schau auf die Abstände', 'Sucesiones: mira las diferencias', 'Sequences: look at the gaps'), text: [
      t(r`$4$, $10$, $16$, $22$ … Es kommt immer $6$ dazu. Als Nächstes kommt $28$.`, r`$4$, $10$, $16$, $22$… Siempre se suma $6$. Sigue $28$.`, r`$4$, $10$, $16$, $22$ … You always add $6$. Next comes $28$.`),
      t(r`Sind die Abstände nicht gleich? Dann schau, ob sie selbst eine Regel haben oder ob malgenommen wird: $5$, $10$, $20$, $40$ … wird immer verdoppelt.`, r`¿Las diferencias no son iguales? Entonces mira si ellas mismas siguen una regla o si se multiplica: $5$, $10$, $20$, $40$… siempre se duplica.`, r`Are the gaps not equal? Then check whether the gaps follow a rule, or whether you multiply: $5$, $10$, $20$, $40$ … doubles each time.`),
    ] },
    { titel: t('Muster aus Bildern', 'Patrones con dibujos', 'Patterns in pictures'), text: [
      { figur: treppen(1, 2, 3, 4), alt: t('Vier Treppen aus Quadraten. Die erste hat 1 Stufe, die zweite 2, die dritte 3 und die vierte 4 Stufen.', 'Cuatro escaleras de cuadrados. La primera tiene 1 escalón, la segunda 2, la tercera 3 y la cuarta 4.', 'Four staircases made of squares. The first has 1 step, the second 2, the third 3 and the fourth 4.') },
      t(r`Die Treppen haben $1$, $3$, $6$ und $10$ Quadrate. Dazu kommen immer $2$, dann $3$, dann $4$. Man nennt sie **Dreieckszahlen**.`, r`Las escaleras tienen $1$, $3$, $6$ y $10$ cuadrados. Se suman $2$, luego $3$, luego $4$. Se llaman **números triangulares**.`, r`The staircases have $1$, $3$, $6$ and $10$ squares. You add $2$, then $3$, then $4$. They are called **triangular numbers**.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Eine Flagge hat $3$ Streifen. Du hast $4$ Farben. Streifen nebeneinander sollen verschieden sein. Der erste und der dritte dürfen gleich sein. Wie viele Flaggen gibt es?`, r`Una bandera tiene $3$ franjas. Tienes $4$ colores. Dos franjas vecinas deben ser distintas. La primera y la tercera pueden ser iguales. ¿Cuántas banderas hay?`, r`A flag has $3$ stripes. You have $4$ colours. Stripes next to each other must be different. The first and third may be the same. How many flags are there?`)],
    schritte: [
      s(t('Erster Streifen', 'Primera franja', 'First stripe'), t(r`Hier geht jede Farbe: $4$ Möglichkeiten.`, r`Sirve cualquier color: $4$ posibilidades.`, r`Any colour works here: $4$ choices.`)),
      s(t('Zweiter Streifen', 'Segunda franja', 'Second stripe'), t(r`Die Farbe vom ersten ist verboten: $3$ Möglichkeiten.`, r`No se puede usar el color de la primera: $3$ posibilidades.`, r`The colour of the first stripe is not allowed: $3$ choices.`)),
      s(t('Dritter Streifen', 'Tercera franja', 'Third stripe'), t(r`Nur die Farbe vom zweiten ist verboten: wieder $3$.`, r`Solo está prohibido el color de la segunda: otra vez $3$.`, r`Only the colour of the second stripe is not allowed: $3$ again.`), r`$$4\mal3\mal3=36$$`),
    ],
    antwort: t(r`Es gibt $36$ verschiedene Flaggen.`, r`Hay $36$ banderas distintas.`, r`There are $36$ different flags.`),
  },
  fehler: [
    { titel: t('Addiert statt malgenommen', 'Sumar en vez de multiplicar', 'Adding instead of multiplying'), text: [t(r`Bei $4$ Mützen und $3$ Schals gibt es nicht $4+3=7$ Paare, sondern $4\mal3=12$. Jede Mütze passt zu jedem Schal.`, r`Con $4$ gorros y $3$ bufandas no hay $4+3=7$ parejas, sino $4\mal3=12$. Cada gorro va con cada bufanda.`, r`With $4$ hats and $3$ scarves there are not $4+3=7$ pairs but $4\mal3=12$. Every hat goes with every scarf.`)] },
    { titel: t('Vergessen, dass etwas schon weg ist', 'Olvidar que algo ya se usó', 'Forgetting that something is already used'), text: [t(r`Drei Kinder stellen sich in eine Reihe. Das sind $3\mal2\mal1=6$ Möglichkeiten, nicht $3\mal3\mal3=27$. Wer schon steht, kann nicht noch einmal kommen.`, r`Tres niños se ponen en fila. Son $3\mal2\mal1=6$ posibilidades, no $3\mal3\mal3=27$. Quien ya está en la fila no puede volver a ponerse.`, r`Three children line up. That is $3\mal2\mal1=6$ possibilities, not $3\mal3\mal3=27$. A child who is already in line cannot come again.`)] },
    { titel: t('Nur einen Abstand geprüft', 'Revisar una sola diferencia', 'Checking only one gap'), text: [t(r`$2$, $4$ … kann mit $6$ weitergehen, aber auch mit $8$. Prüfe deine Regel an allen Zahlen, die dastehen.`, r`$2$, $4$… puede seguir con $6$, pero también con $8$. Comprueba tu regla con todos los números que ves.`, r`$2$, $4$ … could go on with $6$, but also with $8$. Test your rule on all the numbers you can see.`)] },
  ],
  aufgaben: [
    { id: 'eis', niveau: 1, punkte: 4, rechner: false,
      titel: t('Am Eisstand', 'En la heladería', 'At the ice cream stand'),
      aufgabe: [t(r`Du kaufst eine Kugel Eis. Es gibt $5$ Sorten. Du kannst sie im Becher oder in der Waffel nehmen.`, r`Compras una bola de helado. Hay $5$ sabores. Puedes pedirla en vaso o en cono.`, r`You buy one scoop of ice cream. There are $5$ flavours. You can have it in a tub or in a cone.`)],
      felder: [
        zahl(t('Wie viele Möglichkeiten hast du?', '¿Cuántas posibilidades tienes?', 'How many choices do you have?'), 10, () => alle(1, 5).flatMap((x) => ['B', 'W'].map((y) => y + x)).length, { fallen: [[7, t('Jede Sorte gibt es im Becher und in der Waffel. Nimm mal.', 'Cada sabor se puede pedir en vaso y en cono. Multiplica.', 'You can have each flavour in a tub and in a cone. Multiply.'), () => 5 + 2]] }),
        zahl(t('Jetzt kannst du auch noch Streusel dazu nehmen oder sie weglassen. Wie viele Möglichkeiten sind es?', 'Ahora además puedes pedirla con chispas o sin chispas. ¿Cuántas posibilidades son?', 'Now you can also have sprinkles or leave them out. How many choices are there?'), 20, () => alle(1, 5).flatMap((x) => ['B', 'W'].flatMap((y) => ['', 's'].map((z) => y + x + z))).length, { fallen: [[12, t(r`Mit oder ohne: Das verdoppelt alles.`, r`Con o sin: eso duplica todo.`, r`With or without: that doubles everything.`), () => 10 + 2], [11, t('Jedes Eis gibt es mit und ohne Streusel.', 'Cada helado puede ir con chispas o sin ellas.', 'Every ice cream comes with or without sprinkles.'), () => 10 + 1]] }),
        zahl(t('Eine Sorte kommt neu dazu. Wie viele Möglichkeiten sind es jetzt, mit und ohne Streusel?', 'Se agrega un sabor. ¿Cuántas posibilidades hay ahora, con y sin chispas?', 'One new flavour is added. How many choices are there now, with and without sprinkles?'), 24, () => alle(1, 6).flatMap((x) => ['B', 'W'].flatMap((y) => ['', 's'].map((z) => y + x + z))).length, { fallen: [[21, t('Auch die neue Sorte gibt es auf mehrere Arten.', 'El sabor nuevo también se puede pedir de varias maneras.', 'You can have the new flavour in several ways too.'), () => 20 + 1]] }),
      ],
      tipp: t('Stell dir einen Baum vor: erst die Sorte, dann Becher oder Waffel.', 'Imagina un árbol: primero el sabor, después vaso o cono.', 'Imagine a tree: first the flavour, then tub or cone.'),
      schritte: [
        s(t('Zwei Schritte', 'Dos pasos', 'Two steps'), r`$$5\mal2=10$$`),
        s(t('Drei Schritte', 'Tres pasos', 'Three steps'), r`$$5\mal2\mal2=20$$`),
        s(t('Eine Sorte mehr', 'Un sabor más', 'One more flavour'), r`$$6\mal2\mal2=24$$`),
      ] },
    { id: 'wanderwege', niveau: 2, punkte: 5, rechner: false,
      titel: t('Viele Wege zum See', 'Muchos caminos al lago', 'Many paths to the lake'),
      aufgabe: [t(r`Vom Dorf $A$ zur Hütte $B$ und weiter zum See $C$ gibt es mehrere Wege.`, r`Del pueblo $A$ a la cabaña $B$, y de ahí al lago $C$, hay varios caminos.`, r`There are several paths from the village $A$ to the hut $B$ and on to the lake $C$.`),
        { figur: wege(3, 2), alt: t('Drei Orte in einer Reihe: A, B und C. Zwischen A und B sind drei Wege gezeichnet, zwischen B und C zwei.', 'Tres lugares en fila: A, B y C. Entre A y B hay tres caminos dibujados; entre B y C, dos.', 'Three places in a row: A, B and C. Three paths are drawn between A and B, and two between B and C.') }],
      felder: [
        zahl(t(r`Wie viele Möglichkeiten gibt es, von $A$ über $B$ nach $C$ zu gehen?`, r`¿De cuántas maneras se puede ir de $A$ a $C$ pasando por $B$?`, r`How many ways are there to go from $A$ to $C$ through $B$?`), 6, () => ['a', 'b', 'c'].flatMap((x) => ['d', 'e'].map((y) => x + y)).length, { fallen: [[5, t('So viele Wege sind gezeichnet. Du gehst aber immer zwei nacheinander.', 'Esos son los caminos dibujados. Pero siempre recorres dos seguidos.', 'That is how many paths are drawn. But you always take two, one after the other.'), () => 3 + 2]] }),
        zahl(t(r`Wie viele Möglichkeiten gibt es für hin und zurück, wenn du jeden Weg auch wieder benutzen darfst?`, r`¿Cuántas maneras hay de ir y volver, si puedes usar los mismos caminos?`, r`How many ways are there to go there and back if you may use the same paths again?`), 36, () => { const h = ['a', 'b', 'c'].flatMap((x) => ['d', 'e'].map((y) => x + y)); return h.flatMap((x) => h.map((y) => x + y)).length; }, { fallen: [[12, t(r`Zu jedem Hinweg gibt es $6$ Rückwege.`, r`Para cada ida hay $6$ vueltas.`, r`For every way there, there are $6$ ways back.`), () => 6 + 6]] }),
        zahl(t(r`Auf dem Rückweg willst du keinen Weg vom Hinweg benutzen. Wie viele Möglichkeiten bleiben für hin und zurück?`, r`Al volver no quieres usar ningún camino de la ida. ¿Cuántas maneras quedan de ir y volver?`, r`On the way back you do not want to use any path from the way there. How many ways are left to go there and back?`), 12, () => { const h = ['a', 'b', 'c'].flatMap((x) => ['d', 'e'].map((y) => x + y)); return h.flatMap((x) => h.filter((y) => ![...y].some((z) => x.includes(z)))).length; }, { fallen: [[30, t('Du darfst auch kein einzelnes Stück wieder benutzen.', 'Tampoco puedes repetir un solo tramo.', 'You may not repeat a single part either.'), () => 6 * 5]] }),
      ],
      tipp: t(r`Für den Rückweg: Zwischen $C$ und $B$ ist ein Weg verboten. Und zwischen $B$ und $A$?`, r`Para la vuelta: entre $C$ y $B$ hay un camino prohibido. ¿Y entre $B$ y $A$?`, r`For the way back: one path between $C$ and $B$ is not allowed. And between $B$ and $A$?`),
      schritte: [
        s(t('Hin', 'Ida', 'There'), r`$$3\mal2=6$$`),
        s(t('Hin und zurück', 'Ida y vuelta', 'There and back'), r`$$6\mal6=36$$`),
        s(t('Ohne Wiederholung', 'Sin repetir', 'Without repeating'), t(r`Zurück bleibt von $C$ nach $B$ nur $1$ Weg. Von $B$ nach $A$ sind es noch $2$.`, r`Para volver queda solo $1$ camino de $C$ a $B$. De $B$ a $A$ quedan $2$.`, r`On the way back only $1$ path is left from $C$ to $B$. From $B$ to $A$ there are $2$ left.`), r`$$3\mal2\mal1\mal2=12$$`),
      ] },
    { id: 'staffel', niveau: 2, punkte: 5, rechner: false,
      titel: t('Wer schwimmt zuerst?', '¿Quién nada primero?', 'Who swims first?'),
      aufgabe: [t(r`Fünf Kinder schwimmen nacheinander in einer Staffel.`, r`Cinco niños nadan uno tras otro en una carrera de relevos.`, r`Five children swim one after the other in a relay race.`)],
      felder: [
        zahl(t('Wie viele Reihenfolgen gibt es?', '¿Cuántos órdenes hay?', 'How many orders are there?'), 120, () => reihen([1, 2, 3, 4, 5]).length, { fallen: [[25, t(r`Es sind fünf Plätze, nicht zwei.`, r`Son cinco lugares, no dos.`, r`There are five places, not two.`), () => 5 * 5], [15, t('Du hast addiert. Nimm die Möglichkeiten miteinander mal.', 'Sumaste. Multiplica las posibilidades.', 'You added. Multiply the choices together.'), () => 5 + 4 + 3 + 2 + 1]] }),
        zahl(t('Juri soll unbedingt als Letztes schwimmen. Wie viele Reihenfolgen bleiben?', 'Juri tiene que nadar al final. ¿Cuántos órdenes quedan?', 'Juri has to swim last. How many orders are left?'), 24, () => reihen([1, 2, 3, 4, 5]).filter((w) => w[4] === 1).length, { fallen: [[119, t('Es fällt viel mehr weg als nur eine Reihenfolge.', 'Se pierden muchos más que un solo orden.', 'Far more than just one order is lost.'), () => 120 - 1]] }),
        zahl(t(r`Morgen schwimmen nur $3$ der $5$ Kinder. Wie viele Möglichkeiten gibt es für Platz eins, zwei und drei der Staffel?`, r`Mañana nadan solo $3$ de los $5$ niños. ¿Cuántas posibilidades hay para el primer, el segundo y el tercer lugar del relevo?`, r`Tomorrow only $3$ of the $5$ children swim. How many possibilities are there for first, second and third place in the relay?`), 60, () => reihen([1, 2, 3, 4, 5], 3).length, { fallen: [[6, t(r`Du kannst aus allen $5$ Kindern auswählen.`, r`Puedes elegir entre los $5$ niños.`, r`You can choose from all $5$ children.`), () => 3 * 2 * 1], [125, t('Kein Kind schwimmt zweimal.', 'Ningún niño nada dos veces.', 'No child swims twice.'), () => 5 ** 3]] }),
      ],
      tipp: t(r`Für den ersten Platz gibt es $5$ Möglichkeiten. Und für den zweiten?`, r`Para el primer lugar hay $5$ posibilidades. ¿Y para el segundo?`, r`There are $5$ choices for the first place. And for the second?`),
      schritte: [
        s(t('Alle fünf', 'Los cinco', 'All five'), r`$$5\mal4\mal3\mal2\mal1=120$$`),
        s(t('Der letzte Platz steht fest', 'El último lugar ya está ocupado', 'The last place is fixed'), t(r`Es bleiben $4$ Kinder für $4$ Plätze:`, r`Quedan $4$ niños para $4$ lugares:`, r`$4$ children are left for $4$ places:`), r`$$4\mal3\mal2\mal1=24$$`),
        s(t('Nur drei Plätze', 'Solo tres lugares', 'Only three places'), r`$$5\mal4\mal3=60$$`),
      ] },
    { id: 'folgen', niveau: 2, punkte: 5, rechner: false,
      titel: t('Wie geht es weiter?', '¿Cómo sigue?', 'What comes next?'),
      aufgabe: [t('Finde die Regel. Schreib dann die nächste Zahl auf.', 'Encuentra la regla. Después escribe el número que sigue.', 'Find the rule. Then write down the next number.')],
      felder: [
        zahl(r`$61,\;54,\;47,\;40,\;\ldots$`, 33, () => 40 - (61 - 54), { fallen: [[47, t('Die Folge wird kleiner.', 'La sucesión va bajando.', 'The sequence goes down.'), () => 40 + 7]] }),
        zahl(r`$3,\;4,\;6,\;9,\;13,\;\ldots$`, 18, () => 13 + (13 - 9) + 1, { fallen: [[17, t(r`Der Abstand wächst jedes Mal um $1$.`, r`La diferencia crece $1$ cada vez.`, r`The gap grows by $1$ each time.`), () => 13 + 4]] }),
        zahl(r`$2,\;5,\;11,\;23,\;47,\;\ldots$`, 95, () => [2, 5, 11, 23].every((x, i) => 2 * x + 1 === [5, 11, 23, 47][i]) && 2 * 47 + 1, { fallen: [[94, t('Fast. Prüfe die Regel an den ersten Zahlen.', 'Casi. Prueba la regla con los primeros números.', 'Nearly. Test the rule on the first numbers.'), () => 2 * 47], [71, t(r`Die Abstände sind $3$, $6$, $12$, $24$. Sie verdoppeln sich.`, r`Las diferencias son $3$, $6$, $12$, $24$. Se duplican.`, r`The gaps are $3$, $6$, $12$, $24$. They double.`), () => 47 + 24]] }),
        zahl(r`$100,\;95,\;85,\;70,\;50,\;\ldots$`, 25, () => 50 - (70 - 50) - 5, { fallen: [[30, t(r`Es wird jedes Mal um $5$ mehr abgezogen.`, r`Cada vez se restan $5$ más.`, r`You subtract $5$ more each time.`), () => 50 - 20]] }),
      ],
      tipp: t('Schreib die Abstände zwischen die Zahlen.', 'Escribe las diferencias entre los números.', 'Write the gaps between the numbers.'),
      schritte: [
        s(t('Erste Folge', 'Primera sucesión', 'First sequence'), t(r`Immer $7$ weniger:`, r`Siempre $7$ menos:`, r`Always $7$ less:`), r`$$40-7=33$$`),
        s(t('Zweite Folge', 'Segunda sucesión', 'Second sequence'), t(r`Die Abstände sind $1$, $2$, $3$, $4$. Jetzt kommt $5$:`, r`Las diferencias son $1$, $2$, $3$, $4$. Ahora toca $5$:`, r`The gaps are $1$, $2$, $3$, $4$. Now comes $5$:`), r`$$13+5=18$$`),
        s(t('Dritte Folge', 'Tercera sucesión', 'Third sequence'), t(r`Verdoppeln und $1$ dazu:`, r`Duplicar y sumar $1$:`, r`Double and add $1$:`), r`$$2\mal47+1=95$$`),
        s(t('Vierte Folge', 'Cuarta sucesión', 'Fourth sequence'), t(r`Abgezogen werden $5$, $10$, $15$, $20$. Jetzt sind es $25$:`, r`Se restan $5$, $10$, $15$, $20$. Ahora tocan $25$:`, r`You subtract $5$, $10$, $15$, $20$. Now it is $25$:`), r`$$50-25=25$$`),
      ] },
    { id: 'treppen', niveau: 2, punkte: 5, rechner: false,
      titel: t('Treppen aus Bausteinen', 'Escaleras de bloques', 'Staircases made of blocks'),
      aufgabe: [t(r`Lina baut Treppen aus Bausteinen. Das Bild zeigt eine mit $4$ Stufen.`, r`Lina arma escaleras con bloques. El dibujo muestra una de $4$ escalones.`, r`Lina builds staircases with blocks. The picture shows one with $4$ steps.`),
        { figur: treppen(4), alt: t('Treppe aus Quadraten mit vier Stufen: Die Türme sind 1, 2, 3 und 4 Quadrate hoch.', 'Escalera de cuadrados con cuatro escalones: las torres miden 1, 2, 3 y 4 cuadrados.', 'Staircase of squares with four steps: the towers are 1, 2, 3 and 4 squares high.') }],
      felder: [
        zahl(t(r`Wie viele Steine braucht sie für $5$ Stufen?`, r`¿Cuántos bloques necesita para $5$ escalones?`, r`How many blocks does she need for $5$ steps?`), 15, () => summe(alle(1, 5)), { fallen: [[14, t(r`Der neue Turm ist $5$ Steine hoch, nicht $4$.`, r`La torre nueva tiene $5$ bloques, no $4$.`, r`The new tower is $5$ blocks high, not $4$.`), () => 10 + 4]] }),
        zahl(t(r`Und für $10$ Stufen?`, r`¿Y para $10$ escalones?`, r`And for $10$ steps?`), 55, () => summe(alle(1, 10)), { fallen: [[30, t('Doppelt so viele Stufen brauchen mehr als doppelt so viele Steine.', 'El doble de escalones necesita más del doble de bloques.', 'Twice as many steps need more than twice as many blocks.'), () => 2 * 15]] }),
        zahl(t(r`Lina hat $40$ Steine. Wie viele Stufen kann ihre größte Treppe haben?`, r`Lina tiene $40$ bloques. ¿Cuántos escalones puede tener su escalera más grande?`, r`Lina has $40$ blocks. How many steps can her largest staircase have?`), 8, () => alle(1, 40, (n) => summe(alle(1, n)) <= 40).at(-1), { fallen: [[9, t(r`Für $9$ Stufen braucht sie $45$ Steine.`, r`Para $9$ escalones necesita $45$ bloques.`, r`She needs $45$ blocks for $9$ steps.`)]] }),
      ],
      tipp: t(r`Jede neue Stufe braucht einen Turm, der um $1$ höher ist.`, r`Cada escalón nuevo necesita una torre con $1$ bloque más.`, r`Every new step needs a tower that is $1$ block higher.`),
      schritte: [
        s(t('Fünf Stufen', 'Cinco escalones', 'Five steps'), r`$$1+2+3+4+5=15$$`),
        s(t('Zehn Stufen', 'Diez escalones', 'Ten steps'), r`$$15+6+7+8+9+10=55$$`),
        s(t('Vierzig Steine', 'Cuarenta bloques', 'Forty blocks'), t(r`$8$ Stufen brauchen $15+6+7+8=36$ Steine. Für die neunte fehlen Steine.`, r`$8$ escalones necesitan $15+6+7+8=36$ bloques. Para el noveno no alcanzan.`, r`$8$ steps need $15+6+7+8=36$ blocks. There are not enough for the ninth.`)),
      ] },
    { id: 'turnier', niveau: 3, punkte: 5, rechner: false,
      titel: t('Jeder gegen jeden', 'Todos contra todos', 'Everyone plays everyone'),
      aufgabe: [t(r`Beim Tischfußball spielt jedes Team genau einmal gegen jedes andere.`, r`En un torneo de futbolito, cada equipo juega exactamente una vez contra cada uno de los demás.`, r`In a table football tournament, each team plays every other team exactly once.`)],
      felder: [
        zahl(t(r`Es sind $6$ Teams. Wie viele Spiele gibt es?`, r`Hay $6$ equipos. ¿Cuántos partidos hay?`, r`There are $6$ teams. How many games are there?`), 15, () => alle(1, 6).flatMap((a) => alle(1, 6, (b) => b > a)).length, { fallen: [[30, t('Jedes Spiel ist hier doppelt gezählt: A gegen B und B gegen A.', 'Aquí cada partido se cuenta dos veces: A contra B y B contra A.', 'Every game is counted twice here: A against B and B against A.'), () => 6 * 5], [36, t('Kein Team spielt gegen sich selbst.', 'Ningún equipo juega contra sí mismo.', 'No team plays against itself.'), () => 6 * 6]] }),
        zahl(t(r`Ein siebtes Team kommt dazu. Wie viele Spiele sind es jetzt?`, r`Llega un séptimo equipo. ¿Cuántos partidos son ahora?`, r`A seventh team joins. How many games are there now?`), 21, () => alle(1, 7).flatMap((a) => alle(1, 7, (b) => b > a)).length, { fallen: [[16, t('Das neue Team spielt gegen alle anderen, nicht nur einmal.', 'El equipo nuevo juega contra todos los demás, no una sola vez.', 'The new team plays against all the others, not just once.'), () => 15 + 1]] }),
        zahl(t(r`Bei einem anderen Turnier gibt es $28$ Spiele. Wie viele Teams sind es?`, r`En otro torneo hay $28$ partidos. ¿Cuántos equipos son?`, r`In another tournament there are $28$ games. How many teams are there?`), 8, () => alle(1, 30, (n) => (n * (n - 1)) / 2 === 28)[0], { fallen: [[7, t(r`Bei $7$ Teams sind es erst $21$ Spiele.`, r`Con $7$ equipos son apenas $21$ partidos.`, r`With $7$ teams there are only $21$ games.`)]] }),
      ],
      tipp: t(r`Das erste Team hat $5$ Gegner. Beim zweiten zählst du nur noch die neuen Spiele.`, r`El primer equipo tiene $5$ rivales. Con el segundo, cuenta solo los partidos nuevos.`, r`The first team has $5$ opponents. For the second one, only count the new games.`),
      schritte: [
        s(t('Sechs Teams', 'Seis equipos', 'Six teams'), r`$$5+4+3+2+1=15$$`),
        s(t('Ein Team mehr', 'Un equipo más', 'One more team'), t(r`Das neue Team spielt gegen alle $6$:`, r`El equipo nuevo juega contra los $6$:`, r`The new team plays against all $6$:`), r`$$15+6=21$$`),
        s(t('Weiter so', 'Y así sigue', 'Keep going'), t(r`Mit dem achten Team kommen $7$ Spiele dazu:`, r`Con el octavo equipo se suman $7$ partidos:`, r`The eighth team adds $7$ games:`), r`$$21+7=28$$`, t(r`Es sind $8$ Teams.`, r`Son $8$ equipos.`, r`There are $8$ teams.`)),
      ] },
  ],
};
