import { t, r, s, zahl, wahl, strecke, kasten, rand, zusammen } from '../../../helfer.mjs';

/** Alle geordneten Paare aus zwei verschiedenen Dingen; ohne Reihenfolge nur die mit i < j */
const geordnet = (l) => l.flatMap((a, i) => l.filter((_, j) => j !== i).map((b) => [a, b])), paare = (l) => l.flatMap((a, i) => l.slice(i + 1).map((b) => [a, b]));
/** Angelteich: Fische und Stiefel */
const FISCHE = 5, STIEFEL = 2;
const fisch = ([x, y]) => { const e = [[x - 0.42, y], [x - 0.8, y + 0.3], [x - 0.8, y - 0.3]]; return { sektoren: [{ m: [x, y], r: 0.42, von: 0, bis: 360 }], boegen: [{ m: [x, y], r: 0.42, von: 0, bis: 360 }], flaechen: [{ ecken: e }], strecken: rand(e), punkte: [{ p: [x + 0.18, y + 0.12], voll: true }] }; };
const stiefel = ([x, y]) => { const e = [[-0.4, 0.5], [0, 0.5], [0, -0.1], [0.45, -0.1], [0.45, -0.5], [-0.4, -0.5]].map(([a, b]) => [x + a, y + b]); return { flaechen: [{ ecken: e, stil: 'sek' }], strecken: rand(e) }; };
const TEICH = zusammen({ x: [-1, 7.6], y: [-0.7, 2.5] }, ...[[0.6, 0.2], [2.7, 0], [0.3, 1.7], [4.4, 1.8], [6.7, 0.3]].slice(0, FISCHE).map(fisch), ...[[2.4, 1.6], [4.8, 0.1]].slice(0, STIEFEL).map(stiefel));
/** Zahlenkarten und alle zweistelligen Zahlen daraus */
const KARTEN = [3, 4, 8], ZAHLEN = geordnet(KARTEN).map(([a, b]) => 10 * a + b);
const FARBEN = [t('Rot', 'rojo', 'red'), t('Blau', 'azul', 'blue'), t('Gelb', 'amarillo', 'yellow'), t('Weiß', 'blanco', 'white')], TOEPFE = [0, 1, 2, 3];
const HUETE = 3, NASEN = 2, LEA = [1, 2], TOM = [3, 4, 5, 6];
/** So viele muss man blind ziehen, damit die Bedingung bei jeder möglichen Auswahl erfüllt ist */
const BONBON = [4, 3], sicher = (passt) => { for (let n = 1; ; n++) { const moeglich = Array.from({ length: n + 1 }, (_, e) => [e, n - e]).filter(([e, z]) => e <= BONBON[0] && z <= BONBON[1]); if (moeglich.length && moeglich.every(passt)) return n; } };

export default {
  id: 'kombinieren-und-zufall', reihe: 160, bereich: 'daten', farbe: 'pink', vorher: ['einmaleins'],
  slug: t('kombinieren-und-zufall', 'combinar-y-azar', 'combining-and-chance'),
  titel: t('Kombinieren und Zufall', 'Combinar y azar', 'Combining and chance'),
  kurz: t(
    'Alle Möglichkeiten finden und sagen, was sicher, möglich oder unmöglich ist.',
    'Encontrar todas las posibilidades y decir qué es seguro, posible o imposible.',
    'Finding all the possibilities and saying what is certain, possible or impossible.',
  ),
  suche: t(
    'Kombinatorik Möglichkeiten Reihenfolge Paare Zufall Wahrscheinlichkeit Chance sicher möglich unmöglich Würfel ziehen fair',
    'combinatoria posibilidades orden parejas azar probabilidad seguro posible imposible dado sacar justo',
    'combinations possibilities order pairs chance probability certain possible impossible dice draw fair',
  ),
  merke: [
    { titel: t('Ordnung hilft beim Suchen', 'El orden ayuda a buscar', 'Being orderly helps'), text: [
      t('Bau ein Segelboot. Du hast zwei Boote und drei Segel. Eine Tabelle zeigt alle Möglichkeiten:', 'Arma un velero. Tienes dos barcos y tres velas. Una tabla muestra todas las posibilidades:', 'Build a sailing boat. You have two boats and three sails. A table shows all the possibilities:'),
      { tafel: [[t('Segel', 'Vela', 'Sail'), t('Stern', 'estrella', 'star'), t('Mond', 'luna', 'moon'), t('Sonne', 'sol', 'sun')], [t('kleines Boot', 'barco pequeño', 'small boat'), '1', '2', '3'], [t('großes Boot', 'barco grande', 'big boat'), '4', '5', '6']] },
      t('Zu jedem Boot passen drei Segel:', 'Para cada barco hay tres velas:', 'There are three sails for each boat:'), r`$$2\mal3=6$$`,
    ] },
    { titel: t('Zählt die Reihenfolge?', '¿Importa el orden?', 'Does the order matter?'), text: [
      t(r`Bei Zahlen ist die Reihenfolge wichtig: $25$ und $52$ sind verschieden. Wenn zwei Kinder sich die Hand geben, ist sie egal: Ada mit Ben ist das Gleiche wie Ben mit Ada.`, r`En los números el orden importa: $25$ y $52$ son distintos. Cuando dos niños se dan la mano, da igual: Ada con Ben es lo mismo que Ben con Ada.`, r`With numbers the order matters: $25$ and $52$ are different. When two children shake hands it does not: Ada with Ben is the same as Ben with Ada.`),
    ] },
    { titel: t('Sicher, möglich, unmöglich', 'Seguro, posible, imposible', 'Certain, possible, impossible'), text: [
      { tabelle: [[t('sicher', 'seguro', 'certain'), t('Morgen bist du älter als heute.', 'Mañana serás mayor que hoy.', 'Tomorrow you will be older than today.')], [t('möglich', 'posible', 'possible'), t('Heute ruft Oma an.', 'Hoy llama la abuela.', 'Grandma will ring today.')], [t('unmöglich', 'imposible', 'impossible'), t('Ein Hund liest dir ein Buch vor.', 'Un perro te lee un libro.', 'A dog reads you a book.')]] },
      t('Was öfter da ist, hat die größere Chance. Es muss aber nicht passieren.', 'Lo que hay en mayor cantidad tiene más posibilidades. Pero no tiene que pasar.', 'Whatever there is more of has the better chance. But it does not have to happen.'),
    ] },
  ],
  beispiel: {
    aufgabe: [t('Ada, Ben und Cem stellen sich an der Rutsche an. Wer steht vorn, wer in der Mitte, wer hinten? Wie viele Reihenfolgen gibt es?', 'Ada, Ben y Cem hacen fila en el tobogán. ¿Quién va primero, quién en el medio y quién al final? ¿Cuántos órdenes hay?', 'Ada, Ben and Cem queue for the slide. Who is first, who is in the middle, who is last? How many orders are there?')],
    schritte: [
      s(t('Ada steht vorn', 'Ada va primero', 'Ada is first'), t(r`Dann kommt Ben, Cem oder Cem, Ben. Das sind $2$ Reihenfolgen.`, r`Después van Ben, Cem o Cem, Ben. Son $2$ órdenes.`, r`Then come Ben, Cem or Cem, Ben. That is $2$ orders.`)),
      s(t('Jedes Kind darf nach vorn', 'Cada uno puede ir primero', 'Each child can be first'), t('Mit Ben vorn und mit Cem vorn sind es auch je zwei:', 'Con Ben primero y con Cem primero también hay dos en cada caso:', 'With Ben first and with Cem first there are also two each:'), r`$$3\mal2=6$$`),
    ],
    antwort: t(r`Es gibt $6$ Reihenfolgen.`, r`Hay $6$ órdenes.`, r`There are $6$ orders.`),
  },
  fehler: [
    { titel: t('Ohne Plan gesucht', 'Buscar sin plan', 'Searching without a plan'), text: [t('Wer wild sucht, vergisst etwas. Halte zuerst ein Ding fest. Probier dann alle anderen dazu.', 'Quien busca sin orden olvida algo. Deja primero una cosa fija. Después prueba todas las demás con ella.', 'If you search at random, you miss some. Keep one thing fixed first. Then try all the others with it.')] },
    { titel: t('Plus statt mal', 'Sumar en vez de multiplicar', 'Plus instead of times'), text: [t(r`Zwei Boote und drei Segel sind nicht $5$ Möglichkeiten. Jedes Boot kann jedes Segel haben, also $2\mal3$.`, r`Dos barcos y tres velas no son $5$ posibilidades. Cada barco puede llevar cada vela, o sea, $2\mal3$.`, r`Two boats and three sails are not $5$ possibilities. Each boat can have each sail, so $2\mal3$.`)] },
    { titel: t('„Fast immer“ ist nicht „sicher“', '«Casi siempre» no es «seguro»', '“Nearly always” is not “certain”'), text: [t('Sicher ist etwas nur, wenn es gar nicht anders geht.', 'Algo es seguro solo si no puede pasar otra cosa.', 'Something is only certain if nothing else can happen.')] },
  ],
  aufgaben: [
    { id: 'angelteich', niveau: 1, punkte: 4, rechner: false,
      titel: t('Fisch oder Stiefel?', '¿Pez o bota?', 'Fish or boot?'),
      aufgabe: [t('Beim Angelspiel siehst du nicht, was am Haken hängt. Im Teich sind nur diese Fische und Stiefel aus Holz. Du angelst genau ein Ding.', 'En el juego de pesca no ves qué engancha tu anzuelo. En el estanque solo hay estos peces y botas de madera. Pescas exactamente una cosa.', 'In the fishing game you cannot see what is on your hook. There are only these wooden fish and boots in the pond. You catch exactly one thing.'), { figur: TEICH, alt: t('Fünf Fische und zwei Stiefel.', 'Cinco peces y dos botas.', 'Five fish and two boots.') }],
      felder: [
        wahl(t('Du angelst einen Stiefel. Das ist', 'Pescas una bota. Eso es', 'You catch a boot. That is'), [t('sicher', 'seguro', 'certain'), t('möglich, aber nicht sicher', 'posible, pero no seguro', 'possible, but not certain'), t('unmöglich', 'imposible', 'impossible')], 1, () => (STIEFEL === 0 ? 2 : FISCHE === 0 ? 0 : 1), { warum: [t('Es kann auch ein Fisch sein.', 'También puede ser un pez.', 'It could also be a fish.'), null, t('Es sind doch Stiefel im Teich.', 'Pero sí hay botas en el estanque.', 'But there are boots in the pond.')] }),
        wahl(t('Du angelst einen Frosch. Das ist', 'Pescas una rana. Eso es', 'You catch a frog. That is'), [t('sicher', 'seguro', 'certain'), t('möglich, aber nicht sicher', 'posible, pero no seguro', 'possible, but not certain'), t('unmöglich', 'imposible', 'impossible')], 2, 'begriff', { warum: [t('Im Teich ist gar kein Frosch.', 'En el estanque no hay ninguna rana.', 'There is no frog in the pond.'), t('Im Teich ist gar kein Frosch.', 'En el estanque no hay ninguna rana.', 'There is no frog in the pond.'), null] }),
        zahl(t('Du willst ganz sicher einen Fisch angeln. Wie viele Stiefel musst du vorher mindestens aus dem Teich nehmen?', 'Quieres pescar un pez con toda seguridad. ¿Cuántas botas debes sacar antes del estanque, como mínimo?', 'You want to be certain of catching a fish. How many boots must you take out of the pond first, at least?'), 2, () => STIEFEL, { fallen: [[1, t('Dann liegt noch ein Stiefel im Teich. Den könntest du angeln.', 'Entonces queda una bota en el estanque. Podrías pescarla.', 'Then there is still one boot in the pond. You could catch it.'), () => STIEFEL - 1], [5, t('Das sind die Fische. Die bleiben im Teich.', 'Esos son los peces. Ellos se quedan en el estanque.', 'Those are the fish. They stay in the pond.'), () => FISCHE]] }),
      ],
      tipp: t('Zähl die Fische und die Stiefel.', 'Cuenta los peces y las botas.', 'Count the fish and the boots.'),
      schritte: [
        s(t('Ein Stiefel', 'Una bota', 'A boot'), t('Es gibt Stiefel, aber auch Fische. Also ist es möglich, aber nicht sicher.', 'Hay botas, pero también peces. Entonces es posible, pero no seguro.', 'There are boots, but also fish. So it is possible, but not certain.')),
        s(t('Ein Frosch', 'Una rana', 'A frog'), t('Kein Frosch ist im Teich. Das ist unmöglich.', 'No hay ninguna rana en el estanque. Es imposible.', 'There is no frog in the pond. That is impossible.')),
        s(t('Sicher ein Fisch', 'Seguro un pez', 'Certain of a fish'), t(r`Solange ein Stiefel da ist, kann er am Haken hängen. Also müssen alle $2$ Stiefel heraus.`, r`Mientras haya una bota, puede quedar en el anzuelo. Entonces hay que sacar las $2$ botas.`, r`As long as there is a boot, it can end up on the hook. So all $2$ boots must come out.`)),
      ] },
    { id: 'schneemann', niveau: 1, punkte: 3, rechner: false,
      titel: t('Jeder Schneemann sieht anders aus', 'Cada muñeco de nieve es distinto', 'Every snowman looks different'),
      aufgabe: [t('Ein Schneemann bekommt genau einen Hut und genau eine Nase.', 'Un muñeco de nieve lleva exactamente un sombrero y exactamente una nariz.', 'A snowman gets exactly one hat and exactly one nose.'), { tabelle: [[t('Hüte', 'sombreros', 'hats'), t('Topf, Eimer, Zylinder', 'olla, balde, sombrero de copa', 'pot, bucket, top hat')], [t('Nasen', 'narices', 'noses'), t('Karotte, Zapfen', 'zanahoria, piña de pino', 'carrot, pine cone')]] }],
      felder: [
        zahl(t('Wie viele verschiedene Schneemänner kannst du bauen?', '¿Cuántos muñecos distintos puedes hacer?', 'How many different snowmen can you build?'), 6, () => HUETE * NASEN, { fallen: [[5, t('Rechne nicht plus. Jeder Hut passt zu jeder Nase.', 'No sumes. Cada sombrero va con cada nariz.', 'Do not add. Every hat goes with every nose.'), () => HUETE + NASEN], [3, t('Jeder Hut geht mit zwei verschiedenen Nasen.', 'Cada sombrero va con dos narices distintas.', 'Each hat goes with two different noses.'), () => HUETE]] }),
        zahl(t('Wie viele davon haben eine Karotte als Nase?', '¿Cuántos de ellos tienen una zanahoria de nariz?', 'How many of them have a carrot for a nose?'), 3, () => HUETE, { fallen: [[1, t('Die Karotte passt zu jedem Hut.', 'La zanahoria va con cada sombrero.', 'The carrot goes with every hat.'), () => 1], [2, t('So viele Nasen gibt es. Zähl die Hüte.', 'Esas son las narices. Cuenta los sombreros.', 'That is the number of noses. Count the hats.'), () => NASEN]] }),
        zahl(t('Du findest noch eine Mütze als vierten Hut. Wie viele verschiedene Schneemänner gehen jetzt?', 'Encuentras un gorro como cuarto sombrero. ¿Cuántos muñecos distintos se pueden hacer ahora?', 'You find a woolly cap as a fourth hat. How many different snowmen are possible now?'), 8, () => (HUETE + 1) * NASEN, { fallen: [[7, t('Die Mütze passt zu beiden Nasen.', 'El gorro va con las dos narices.', 'The cap goes with both noses.'), () => HUETE * NASEN + 1], [2, t('So viele kommen neu dazu. Zähl die alten auch mit.', 'Esos son los nuevos. Cuenta también los de antes.', 'That is how many new ones there are. Count the old ones too.'), () => NASEN]] }),
      ],
      tipp: t('Nimm zuerst den Topf. Welche Nasen gehen dazu? Dann den Eimer.', 'Toma primero la olla. ¿Qué narices van con ella? Después, el balde.', 'Take the pot first. Which noses go with it? Then the bucket.'),
      schritte: [
        s(t('Hut mal Nase', 'Sombrero por nariz', 'Hat times nose'), r`$$3\mal2=6$$`),
        s(t('Nur mit Karotte', 'Solo con zanahoria', 'Only with a carrot'), t(r`Topf, Eimer oder Zylinder: Das sind $3$.`, r`Olla, balde o sombrero de copa: son $3$.`, r`Pot, bucket or top hat: that is $3$.`)),
        s(t('Vier Hüte', 'Cuatro sombreros', 'Four hats'), r`$$4\mal2=8$$`),
      ] },
    { id: 'drei-karten', niveau: 2, punkte: 4, rechner: false,
      titel: t('Drei Karten, viele Zahlen', 'Tres tarjetas, muchos números', 'Three cards, lots of numbers'),
      aufgabe: [t('Leg immer zwei von diesen Karten nebeneinander. So entsteht eine Zahl mit zwei Ziffern. Jede Karte gibt es nur einmal.', 'Pon siempre dos de estas tarjetas una al lado de la otra. Así se forma un número de dos cifras. De cada tarjeta hay solo una.', 'Always put two of these cards side by side. That makes a two-digit number. There is only one of each card.'), { figur: { x: [-1.5, 6.1], y: [-0.2, 1.8], ...zusammen({}, ...KARTEN.map((n, i) => { const e = kasten(1.7 * i, 0, 1.7 * i + 1.2, 1.6); return { flaechen: [{ ecken: e }], strecken: rand(e), texte: [{ p: [1.7 * i + 0.6, 0.8], n: String(n), lage: 'm' }] }; })) }, alt: t('Drei Karten mit den Ziffern 3, 4 und 8.', 'Tres tarjetas con las cifras 3, 4 y 8.', 'Three cards with the digits 3, 4 and 8.') }],
      felder: [
        zahl(t('Wie viele verschiedene Zahlen kannst du legen?', '¿Cuántos números distintos puedes formar?', 'How many different numbers can you make?'), 6, () => new Set(ZAHLEN).size, { fallen: [[3, t('Vertausche die Karten: Aus 34 wird 43.', 'Cambia las tarjetas de lugar: de 34 sale 43.', 'Swap the cards: 34 becomes 43.'), () => paare(KARTEN).length], [9, t('Jede Karte gibt es nur einmal. Zahlen wie 33 gehen nicht.', 'De cada tarjeta hay solo una. Números como 33 no se pueden.', 'There is only one of each card. Numbers like 33 are not possible.'), () => 3 * 3]] }),
        zahl(t('Wie viele davon sind gerade?', '¿Cuántos de ellos son pares?', 'How many of them are even?'), 4, () => ZAHLEN.filter((n) => n % 2 === 0).length, { fallen: [[2, t('Hinten darf die 4 stehen und auch die 8.', 'Al final puede ir el 4 y también el 8.', 'The last digit can be 4 and also 8.'), () => ZAHLEN.filter((n) => n % 10 === 4).length]] }),
        zahl(t('Wie viele davon sind kleiner als 45?', '¿Cuántos de ellos son menores que 45?', 'How many of them are less than 45?'), 3, () => ZAHLEN.filter((n) => n < 45).length, { fallen: [[2, t('Auch mit der 4 vorn geht eine.', 'Con el 4 delante también hay uno.', 'There is also one with 4 at the front.'), () => ZAHLEN.filter((n) => n < 40).length], [4, t('48 ist schon größer als 45.', '48 ya es mayor que 45.', '48 is already more than 45.'), () => ZAHLEN.filter((n) => n < 50).length]] }),
      ],
      tipp: t('Halte die 3 vorn fest. Was kann dahinter liegen? Mach das dann mit der 4 und der 8.', 'Deja el 3 delante. ¿Qué puede ir detrás? Después haz lo mismo con el 4 y el 8.', 'Keep 3 at the front. What can go behind it? Then do the same with 4 and 8.'),
      schritte: [
        s(t('Alle Zahlen', 'Todos los números', 'All the numbers'), t('Vorn 3: 34, 38. Vorn 4: 43, 48. Vorn 8: 83, 84.', 'Delante 3: 34, 38. Delante 4: 43, 48. Delante 8: 83, 84.', '3 in front: 34, 38. 4 in front: 43, 48. 8 in front: 83, 84.'), r`$$3\mal2=6$$`),
        s(t('Gerade Zahlen', 'Números pares', 'Even numbers'), t(r`34, 38, 48 und 84. Das sind $4$.`, r`34, 38, 48 y 84. Son $4$.`, r`34, 38, 48 and 84. That is $4$.`)),
        s(t('Kleiner als 45', 'Menores que 45', 'Less than 45'), t(r`34, 38 und 43. Das sind $3$.`, r`34, 38 y 43. Son $3$.`, r`34, 38 and 43. That is $3$.`)),
      ] },
    { id: 'farben-mischen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Farben mischen', 'Mezclar colores', 'Mixing colours'),
      aufgabe: [t('Nour hat vier Farbtöpfe. Für eine Mischung nimmt sie immer genau zwei verschiedene Farben. Rot mit Blau ist die gleiche Mischung wie Blau mit Rot.', 'Nour tiene cuatro botes de pintura. Para cada mezcla usa siempre dos colores distintos. Rojo con azul es la misma mezcla que azul con rojo.', 'Nour has four pots of paint. For a mixture she always takes exactly two different colours. Red with blue is the same mixture as blue with red.'), { figur: { x: [-0.8, 6.8], y: [-1.1, 1], ...zusammen({}, ...FARBEN.map((n, i) => { const e = kasten(1.8 * i - 0.55, -0.4, 1.8 * i + 0.55, 0.7); return { flaechen: [{ ecken: e }], strecken: [...rand(e), strecke([1.8 * i - 0.65, 0.7], [1.8 * i + 0.65, 0.7])], texte: [{ p: [1.8 * i, -0.4], n, lage: 'u' }] }; })) }, alt: t('Vier Farbtöpfe: Rot, Blau, Gelb und Weiß.', 'Cuatro botes de pintura: rojo, azul, amarillo y blanco.', 'Four pots of paint: red, blue, yellow and white.') }],
      felder: [
        zahl(t('Wie viele verschiedene Mischungen gibt es?', '¿Cuántas mezclas distintas hay?', 'How many different mixtures are there?'), 6, () => paare(TOEPFE).length, { fallen: [[12, t('Du hast jede Mischung zweimal gezählt.', 'Contaste cada mezcla dos veces.', 'You counted every mixture twice.'), () => geordnet(TOEPFE).length], [4, t('So viele Töpfe sind es. Verbinde immer zwei mit einem Strich.', 'Esos son los botes. Une siempre dos con una línea.', 'That is the number of pots. Join two at a time with a line.'), () => TOEPFE.length], [3, t('Jeder Topf darf in mehreren Mischungen vorkommen.', 'Cada bote puede estar en varias mezclas.', 'Each pot can be used in several mixtures.'), () => TOEPFE.length - 1]] }),
        zahl(t('In wie vielen davon ist Blau?', '¿En cuántas de ellas hay azul?', 'How many of them contain blue?'), 3, () => paare(TOEPFE).filter((p) => p.includes(1)).length, { fallen: [[2, t('Blau geht mit Rot, mit Gelb und mit Weiß.', 'El azul va con rojo, con amarillo y con blanco.', 'Blue goes with red, with yellow and with white.'), () => 3 - 1]] }),
        zahl(t('Nour bekommt einen fünften Topf mit Schwarz. Wie viele Mischungen kommen neu dazu?', 'Nour recibe un quinto bote con negro. ¿Cuántas mezclas nuevas hay?', 'Nour gets a fifth pot with black. How many new mixtures are there?'), 4, () => paare([...TOEPFE, 4]).length - paare(TOEPFE).length, { fallen: [[10, t('So viele sind es dann insgesamt. Gefragt sind nur die neuen.', 'Esas son en total. Se pregunta solo por las nuevas.', 'That is how many there are altogether. The question is only about the new ones.'), () => paare([...TOEPFE, 4]).length], [1, t('Schwarz geht mit jeder alten Farbe.', 'El negro va con cada color de antes.', 'Black goes with every old colour.'), () => 1]] }),
      ],
      tipp: t('Fang mit Rot an: Rot geht mit drei Farben. Dann Blau, aber ohne Rot.', 'Empieza con rojo: va con tres colores. Después azul, pero sin rojo.', 'Start with red: red goes with three colours. Then blue, but without red.'),
      schritte: [
        s(t('Der Reihe nach', 'En orden', 'One after the other'), t('Rot mit drei Farben, Blau noch mit zwei, Gelb noch mit einer:', 'Rojo con tres colores, azul con dos más y amarillo con uno más:', 'Red with three colours, blue with two more, yellow with one more:'), r`$$3+2+1=6$$`),
        s(t('Mit Blau', 'Con azul', 'With blue'), t(r`Blau mit Rot, Gelb oder Weiß. Das sind $3$.`, r`Azul con rojo, amarillo o blanco. Son $3$.`, r`Blue with red, yellow or white. That is $3$.`)),
        s(t('Schwarz ist neu', 'El negro es nuevo', 'Black is new'), t(r`Schwarz geht mit jeder der alten Farben. Das sind $4$ neue.`, r`El negro va con cada color de antes. Son $4$ nuevas.`, r`Black goes with each of the old colours. That is $4$ new ones.`)),
      ] },
    { id: 'schnecken-rennen', niveau: 2, punkte: 3, rechner: false,
      titel: t('Das Schneckenrennen', 'La carrera de caracoles', 'The snail race'),
      aufgabe: [t(r`Lea und Tom würfeln mit einem Würfel von $1$ bis $6$. Bei $1$ oder $2$ darf Leas Schnecke ein Feld vor. Bei allen anderen Zahlen darf Toms Schnecke vor.`, r`Lea y Tom tiran un dado del $1$ al $6$. Con $1$ o $2$ avanza el caracol de Lea. Con todos los demás números avanza el caracol de Tom.`, r`Lea and Tom roll a dice from $1$ to $6$. With $1$ or $2$ Lea’s snail moves one space. With all the other numbers Tom’s snail moves.`)],
      felder: [
        zahl(t('Bei wie vielen Zahlen darf Toms Schnecke vor?', '¿Con cuántos números avanza el caracol de Tom?', 'With how many numbers does Tom’s snail move?'), 4, () => TOM.length, { fallen: [[2, t('So viele Zahlen gehören Lea.', 'Esos números son de Lea.', 'That is how many numbers Lea has.'), () => LEA.length], [6, t('Zwei Zahlen gehören Lea.', 'Dos números son de Lea.', 'Two of the numbers are Lea’s.'), () => LEA.length + TOM.length]] }),
        wahl(t('Sie würfeln ein einziges Mal. Was stimmt?', 'Tiran una sola vez. ¿Qué es verdad?', 'They roll just once. Which is true?'), [t('Leas Schnecke darf sicher vor.', 'Seguro que avanza el caracol de Lea.', 'Lea’s snail is certain to move.'), t('Toms Schnecke hat die größere Chance.', 'El caracol de Tom tiene más posibilidades.', 'Tom’s snail has the better chance.'), t('Toms Schnecke darf sicher vor.', 'Seguro que avanza el caracol de Tom.', 'Tom’s snail is certain to move.'), t('Beide haben die gleiche Chance.', 'Los dos tienen las mismas posibilidades.', 'Both have the same chance.')], 1, () => (TOM.length === LEA.length ? 3 : TOM.length === 6 ? 2 : TOM.length > LEA.length ? 1 : 0), { warum: [t('Sicher ist es nicht. Es kann auch eine 5 kommen.', 'No es seguro. También puede salir un 5.', 'It is not certain. A 5 could come up too.'), null, t('Sicher ist es nicht. Es kann auch eine 1 kommen.', 'No es seguro. También puede salir un 1.', 'It is not certain. A 1 could come up too.'), t('Tom hat mehr Zahlen als Lea.', 'Tom tiene más números que Lea.', 'Tom has more numbers than Lea.')] }),
        zahl(t('Das Spiel soll fair werden. Jede Zahl gehört dann Lea oder Tom. Wie viele Zahlen bekommt jedes Kind?', 'El juego debe ser justo. Cada número será de Lea o de Tom. ¿Cuántos números recibe cada uno?', 'The game should be fair. Each number then belongs to Lea or Tom. How many numbers does each child get?'), 3, () => (LEA.length + TOM.length) / 2, { fallen: [[1, t('So viele Zahlen gibt Tom an Lea ab. Wie viele hat dann jeder?', 'Ese número le pasa Tom a Lea. ¿Cuántos tiene entonces cada uno?', 'That is how many Tom gives to Lea. How many does each have then?'), () => (TOM.length - LEA.length) / 2]] }),
      ],
      tipp: t('Schreib die Zahlen von 1 bis 6 auf. Mal Leas Zahlen rot an.', 'Escribe los números del 1 al 6. Pinta de rojo los de Lea.', 'Write down the numbers from 1 to 6. Colour Lea’s numbers red.'),
      schritte: [
        s(t('Toms Zahlen', 'Los números de Tom', 'Tom’s numbers'), t(r`3, 4, 5 und 6. Das sind $4$ Zahlen.`, r`3, 4, 5 y 6. Son $4$ números.`, r`3, 4, 5 and 6. That is $4$ numbers.`)),
        s(t('Die Chance', 'Las posibilidades', 'The chance'), t('Tom hat vier Zahlen, Lea nur zwei. Toms Chance ist größer, aber sicher ist es nicht.', 'Tom tiene cuatro números y Lea solo dos. Tom tiene más posibilidades, pero no es seguro.', 'Tom has four numbers, Lea only two. Tom’s chance is better, but it is not certain.')),
        s(t('Fair', 'Justo', 'Fair'), r`$$6\geteilt2=3$$`),
      ] },
    { id: 'blind-gegriffen', niveau: 3, punkte: 5, rechner: false,
      titel: t('Bonbons im Dunkeln', 'Caramelos a oscuras', 'Sweets in the dark'),
      aufgabe: [t(r`In einer Dose liegen $4$ Erdbeerbonbons und $3$ Zitronenbonbons. Es ist dunkel, und alle fühlen sich gleich an. Du nimmst Bonbons heraus und legst keins zurück. Du willst ganz **sicher** sein, nicht nur Glück haben.`, r`En una lata hay $4$ caramelos de fresa y $3$ de limón. Está oscuro y todos se sienten iguales al tocarlos. Sacas caramelos y no devuelves ninguno. Quieres estar completamente **seguro**, no solo tener suerte.`, r`There are $4$ strawberry sweets and $3$ lemon sweets in a tin. It is dark and they all feel the same. You take sweets out and do not put any back. You want to be completely **certain**, not just lucky.`)],
      felder: [
        zahl(t('Wie viele musst du mindestens nehmen, damit sicher ein Zitronenbonbon dabei ist?', '¿Cuántos debes sacar como mínimo para tener seguro uno de limón?', 'How many must you take at least to be certain of a lemon sweet?'), 5, () => sicher(([, z]) => z >= 1), { fallen: [[1, t('Mit Glück ja. Aber das erste kann auch Erdbeere sein.', 'Con suerte, sí. Pero el primero también puede ser de fresa.', 'With luck, yes. But the first one could be strawberry.'), () => 1], [4, t('Die ersten vier könnten alle Erdbeere sein. Dann fehlt noch eins.', 'Los primeros cuatro podrían ser todos de fresa. Entonces falta uno más.', 'The first four could all be strawberry. Then you need one more.'), () => BONBON[0]]] }),
        zahl(t('Wie viele musst du mindestens nehmen, damit sicher ein Erdbeerbonbon dabei ist?', '¿Cuántos debes sacar como mínimo para tener seguro uno de fresa?', 'How many must you take at least to be certain of a strawberry sweet?'), 4, () => sicher(([e]) => e >= 1), { fallen: [[3, t('Die ersten drei könnten alle Zitrone sein. Dann fehlt noch eins.', 'Los primeros tres podrían ser todos de limón. Entonces falta uno más.', 'The first three could all be lemon. Then you need one more.'), () => BONBON[1]]] }),
        zahl(t('Wie viele musst du mindestens nehmen, damit sicher zwei gleiche dabei sind? Die Sorte ist egal.', '¿Cuántos debes sacar como mínimo para tener seguro dos iguales? El sabor da igual.', 'How many must you take at least to be certain of two the same? Either flavour is fine.'), 3, () => sicher((b) => Math.max(...b) >= 2), { fallen: [[2, t('Das könnten ein Erdbeerbonbon und ein Zitronenbonbon sein.', 'Podrían ser uno de fresa y uno de limón.', 'That could be one strawberry and one lemon.'), () => 2], [6, t('Es geht mit viel weniger. Probier es mit zwei Farben Steinchen aus.', 'Se puede con muchos menos. Pruébalo con piedritas de dos colores.', 'You need far fewer. Try it with little stones in two colours.')]] }),
      ],
      tipp: t('Stell dir vor, du hast großes Pech. Welche Bonbons kommen dann zuerst?', 'Imagina que tienes muy mala suerte. ¿Qué caramelos salen primero?', 'Imagine you are very unlucky. Which sweets come out first?'),
      schritte: [
        s(t('Sicher Zitrone', 'Seguro limón', 'Certain of lemon'), t('Im schlimmsten Fall kommen zuerst alle Erdbeerbonbons. Das nächste ist Zitrone:', 'En el peor caso salen primero todos los de fresa. El siguiente es de limón:', 'In the worst case all the strawberry sweets come first. The next one is lemon:'), r`$$4+1=5$$`),
        s(t('Sicher Erdbeere', 'Seguro fresa', 'Certain of strawberry'), t('Im schlimmsten Fall kommen zuerst alle Zitronenbonbons:', 'En el peor caso salen primero todos los de limón:', 'In the worst case all the lemon sweets come first:'), r`$$3+1=4$$`),
        s(t('Zwei gleiche', 'Dos iguales', 'Two the same'), t('Die ersten beiden können verschieden sein. Das dritte passt dann sicher zu einem davon:', 'Los dos primeros pueden ser distintos. El tercero seguro coincide con uno de ellos:', 'The first two can be different. The third is then certain to match one of them:'), r`$$2+1=3$$`),
      ] },
  ],
};
