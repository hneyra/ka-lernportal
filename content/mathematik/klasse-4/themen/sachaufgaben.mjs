import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const alle = (a, b, p) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);
/** Strecke mit Orten: orte [[Meter, Name], …]; über jedem Stück steht seine Länge */
const weg = (orte) => { const lang = orte.at(-1)[0], h = lang / 45; return { x: [-lang / 7, (lang * 8) / 7], y: [-6 * h, 5 * h],
  strecken: [...orte.slice(1).map(([x], i) => ({ von: [x, 0], nach: [orte[i][0], 0], mass: x - orte[i][0], einheit: 'm', stil: i % 2 ? 'sek' : '' })), ...orte.map(([x]) => ({ von: [x, -h], nach: [x, h], stil: 'achse' }))],
  texte: orte.map(([x, n]) => ({ p: [x, -h], n, lage: 'u' })) }; };
/** Ein Seil, in n gleiche Stücke geschnitten */
const seil = (n, l) => ({ x: [-0.4, n * l + 0.4], y: [-1.3, 1.3],
  strecken: [...Array.from({ length: n }, (_, i) => ({ von: [(i + 1) * l, 0], nach: [i * l, 0], mass: l, einheit: 'm' })), ...Array.from({ length: n - 1 }, (_, i) => ({ von: [(i + 1) * l, -0.7], nach: [(i + 1) * l, 0.7], stil: 'sek' }))],
  texte: Array.from({ length: n - 1 }, (_, i) => ({ p: [(i + 1) * l, -0.6], n: String(i + 1), lage: 'u' })) });

export default {
  id: 'sachaufgaben', reihe: 80, bereich: 'knobeln', farbe: 'indigo', vorher: ['schriftlich-multiplizieren', 'schriftlich-dividieren'],
  slug: t('sachaufgaben', 'problemas-con-texto', 'word-problems'),
  titel: t('Sachaufgaben knacken', 'Resolver problemas', 'Cracking word problems'),
  kurz: t(
    'Aus einer Geschichte eine Rechnung machen: mit Skizze, Tabelle und einem prüfenden Blick.',
    'Convertir una historia en una cuenta: con un dibujo, una tabla y una revisión final.',
    'Turning a story into a calculation: with a sketch, a table and a final check.',
  ),
  suche: t(
    'Sachaufgabe Textaufgabe Rechengeschichte Skizze Tabelle Frage Rechnung Antwort Antwortsatz Knobelaufgabe probieren',
    'problema con texto historia dibujo tabla pregunta cuenta respuesta acertijo probar',
    'word problem story sketch table question calculation answer sentence puzzle trying out',
  ),
  merke: [
    { titel: t('Erzähl die Geschichte nach', 'Cuenta la historia', 'Retell the story'), text: [
      t('Lies den Text zweimal. Erzähle ihn dann mit eigenen Worten. Kannst du das? Dann beantworte diese drei Fragen:', 'Lee el texto dos veces. Después cuéntalo con tus palabras. ¿Puedes? Entonces responde estas tres preguntas:', 'Read the text twice. Then tell it in your own words. Can you do that? Then answer these three questions:'),
      t('**Was weiß ich schon?** **Was will ich wissen?** **Was fehlt mir dazwischen?**', '**¿Qué sé ya?** **¿Qué quiero saber?** **¿Qué me falta en el medio?**', '**What do I know already?** **What do I want to know?** **What is missing in between?**'),
    ] },
    { titel: t('Eine Skizze hilft beim Denken', 'Un dibujo ayuda a pensar', 'A sketch helps you think'), text: [
      t(r`Ein Seil ist $12$ m lang. Du brauchst Stücke von $3$ m. Wie oft musst du schneiden?`, r`Una cuerda mide $12$ m. Necesitas trozos de $3$ m. ¿Cuántas veces tienes que cortar?`, r`A rope is $12$ m long. You need pieces of $3$ m. How many times do you have to cut?`),
      { figur: seil(4, 3), alt: t('Ein Seil aus vier Stücken mit je 3 m. Dazwischen sind drei Schnitte.', 'Una cuerda con cuatro trozos de 3 m. Entre ellos hay tres cortes.', 'A rope made of four pieces of 3 m each. There are three cuts in between.') },
      t(r`Es werden $12\geteilt3=4$ Stücke. Die Skizze zeigt aber: Es sind nur $3$ Schnitte.`, r`Salen $12\geteilt3=4$ trozos. Pero el dibujo muestra que son solo $3$ cortes.`, r`You get $12\geteilt3=4$ pieces. But the sketch shows that there are only $3$ cuts.`),
    ] },
    { titel: t('Eine Tabelle macht Ordnung', 'Una tabla pone orden', 'A table keeps things tidy'), text: [
      t(r`$3$ Tüten Futter kosten $24$ €. Was kosten $5$ Tüten? Geh über **eine** Tüte:`, r`$3$ bolsas de comida cuestan $24$ €. ¿Cuánto cuestan $5$ bolsas? Pasa por **una** bolsa:`, r`$3$ bags of feed cost $24$ €. How much do $5$ bags cost? Go through **one** bag:`),
      { tabelle: [[t('Tüten', 'bolsas', 'bags'), '$3$', '$1$', '$5$'], [t('Preis in €', 'precio en €', 'price in €'), '$24$', '$8$', '$40$']] },
      r`$$24\geteilt3=8$$`, r`$$5\mal8=40$$`,
    ] },
    { titel: t('Passt das zur Geschichte?', '¿Encaja con la historia?', 'Does it fit the story?'), text: [
      t('Setz dein Ergebnis in die Geschichte ein. Manchmal bleibt ein Rest. Dann überlege: Brauchst du eine Kiste **mehr**? Oder ist eine nicht ganz voll und zählt nicht?', 'Pon tu resultado en la historia. A veces queda un resto. Entonces piensa: ¿necesitas una caja **más**? ¿O hay una que no se llena y no cuenta?', 'Put your result into the story. Sometimes there is a remainder. Then think: do you need one **more** box? Or is one not quite full and does not count?'),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Zwei Kinder paddeln auf einem Fluss. Von der Hütte bis zur Insel sind es $650$ m. Von der Insel bis zur Brücke ist es doppelt so weit. Wie weit ist es von der Hütte bis zur Brücke?`, r`Dos niños reman por un río. De la cabaña a la isla hay $650$ m. De la isla al puente hay el doble. ¿Cuánto hay de la cabaña al puente?`, r`Two children are paddling on a river. From the hut to the island it is $650$ m. From the island to the bridge it is twice as far. How far is it from the hut to the bridge?`)],
    schritte: [
      s(t('Skizze machen', 'Hacer un dibujo', 'Make a sketch'), { figur: weg([[0, t('Hütte', 'cabaña', 'hut')], [650, t('Insel', 'isla', 'island')], [1950, t('Brücke', 'puente', 'bridge')]]), alt: t('Eine Strecke mit drei Orten: Hütte, Insel und Brücke. Das erste Stück ist 650 m lang, das zweite 1300 m.', 'Un camino con tres lugares: cabaña, isla y puente. El primer tramo mide 650 m; el segundo, 1300 m.', 'A route with three places: hut, island and bridge. The first part is 650 m long, the second 1300 m.') }),
      s(t('Das zweite Stück', 'El segundo tramo', 'The second part'), t('Doppelt so weit heißt mal 2:', 'El doble significa por 2:', 'Twice as far means times 2:'), r`$$650\mal2=1300$$`),
      s(t('Beide Stücke zusammen', 'Los dos tramos juntos', 'Both parts together'), r`$$650+1300=1950$$`),
    ],
    antwort: t(r`Von der Hütte bis zur Brücke sind es $1950$ m.`, r`De la cabaña al puente hay $1950$ m.`, r`From the hut to the bridge it is $1950$ m.`),
  },
  fehler: [
    { titel: t('Ohne Nachdenken gerechnet', 'Calcular sin pensar', 'Calculating without thinking'), text: [t('Auf einem Schiff sind 30 Schafe. Wie alt ist der Kapitän? Das kann niemand ausrechnen! Prüfe immer: Was haben die Zahlen mit der Frage zu tun?', 'En un barco hay 30 ovejas. ¿Cuántos años tiene el capitán? ¡Nadie puede calcularlo! Revisa siempre: ¿qué tienen que ver los números con la pregunta?', 'There are 30 sheep on a ship. How old is the captain? Nobody can work that out! Always check: what do the numbers have to do with the question?')] },
    { titel: t('Auf halbem Weg stehen geblieben', 'Quedarse a mitad de camino', 'Stopping halfway'), text: [t('Du hast eine Zahl heraus. Aber ist das die gesuchte? Lies die Frage nach dem Rechnen noch einmal laut vor.', 'Ya tienes un número. ¿Pero es el que buscabas? Después de calcular, lee otra vez la pregunta en voz alta.', 'You have got a number. But is it the one you were looking for? After calculating, read the question out loud once more.')] },
    { titel: t('Was macht der Rest?', '¿Qué pasa con el resto?', 'What about the remainder?'), text: [t(r`$50$ Eier sollen in Kartons, immer $8$ in einen. In $6$ Kartons sind erst $48$ Eier. Für die letzten $2$ Eier brauchst du noch einen Karton.`, r`Hay que guardar $50$ huevos en cajas de $8$. En $6$ cajas hay apenas $48$ huevos. Para los últimos $2$ huevos necesitas otra caja.`, r`$50$ eggs go into boxes, always $8$ to a box. $6$ boxes only hold $48$ eggs. You need one more box for the last $2$ eggs.`)] },
  ],
  aufgaben: [
    { id: 'robben', niveau: 1, punkte: 3, rechner: false,
      titel: t('Hungrige Robben', 'Focas con hambre', 'Hungry seals'),
      aufgabe: [t(r`In einer Station leben $6$ Robben. Jede bekommt morgens $4$ Fische und abends $5$ Fische. In einen Eimer passen $20$ Fische.`, r`En una estación viven $6$ focas. Cada una recibe $4$ peces por la mañana y $5$ por la tarde. En un balde caben $20$ peces.`, r`$6$ seals live at a rescue centre. Each one gets $4$ fish in the morning and $5$ fish in the evening. A bucket holds $20$ fish.`)],
      felder: [
        zahl(t('Wie viele Fische frisst eine Robbe am Tag?', '¿Cuántos peces come una foca al día?', 'How many fish does one seal eat in a day?'), 9, () => 4 + 5, { fallen: [[20, t('Morgens und abends zusammen heißt plus, nicht mal.', 'La mañana y la tarde juntas es más, no por.', 'Morning and evening together means plus, not times.'), () => 4 * 5]] }),
        zahl(t('Wie viele Fische fressen alle zusammen am Tag?', '¿Cuántos peces comen todas juntas al día?', 'How many fish do they all eat together in a day?'), 54, () => 6 * 4 + 6 * 5, { fallen: [[24, t('Das ist nur die Portion am Morgen.', 'Eso es solo la porción de la mañana.', 'That is only the morning portion.'), () => 6 * 4], [15, t('Jede Robbe bekommt so viel. Rechne mal, nicht plus.', 'Cada foca recibe esa cantidad. Usa por, no más.', 'Each seal gets that many. Use times, not plus.'), () => 6 + 9]] }),
        zahl(t('Wie viele Eimer braucht man dafür mindestens?', '¿Cuántos baldes se necesitan como mínimo?', 'What is the smallest number of buckets needed?'), 3, () => Math.ceil(54 / 20), { fallen: [[2, t(r`In $2$ Eimer passen nur $40$ Fische.`, r`En $2$ baldes solo caben $40$ peces.`, r`$2$ buckets only hold $40$ fish.`), () => Math.floor(54 / 20)]] }),
      ],
      tipp: t('Fang mit einer einzigen Robbe an.', 'Empieza con una sola foca.', 'Start with just one seal.'),
      schritte: [
        s(t('Eine Robbe', 'Una foca', 'One seal'), r`$$4+5=9$$`),
        s(t('Alle Robben', 'Todas las focas', 'All the seals'), r`$$6\mal9=54$$`),
        s(t('Die Eimer', 'Los baldes', 'The buckets'), t(r`In $2$ Eimer passen $40$ Fische, in $3$ Eimer passen $60$. Also braucht man $3$ Eimer.`, r`En $2$ baldes caben $40$ peces y en $3$ caben $60$. Entonces se necesitan $3$ baldes.`, r`$2$ buckets hold $40$ fish, $3$ buckets hold $60$. So $3$ buckets are needed.`)),
      ] },
    { id: 'flohmarkt', niveau: 1, punkte: 3, rechner: false,
      titel: t('Rania auf dem Flohmarkt', 'Rania en el mercado de pulgas', 'Rania at the flea market'),
      aufgabe: [t(r`Rania verkauft $3$ Puzzles für je $4$ €, $5$ Comics für je $2$ € und einen Kreisel für $3$ €. Sie möchte Inliner für $40$ € kaufen.`, r`Rania vende $3$ rompecabezas a $4$ € cada uno, $5$ cómics a $2$ € cada uno y un trompo a $3$ €. Quiere comprar unos patines de $40$ €.`, r`Rania sells $3$ jigsaws for $4$ € each, $5$ comics for $2$ € each and a spinning top for $3$ €. She wants to buy inline skates for $40$ €.`)],
      felder: [
        zahl(t('Wie viel Geld nimmt sie ein?', '¿Cuánto dinero gana?', 'How much money does she take?'), 25, () => 3 * 4 + 5 * 2 + 3, { einheit: '€', fallen: [[9, t('„Je“ heißt: für jedes Stück. Rechne mal.', '«Cada uno» significa por pieza. Usa por.', '“Each” means for every single one. Use times.'), () => 4 + 2 + 3], [22, t('Der Kreisel fehlt noch.', 'Falta el trompo.', 'The spinning top is still missing.'), () => 3 * 4 + 5 * 2]] }),
        zahl(t('Wie viel fehlt ihr noch für die Inliner?', '¿Cuánto le falta para los patines?', 'How much more does she need for the skates?'), 15, () => alle(0, 40, (x) => 25 + x === 40)[0], { einheit: '€', fallen: [[65, t('Fehlen heißt: Du suchst den Unterschied.', 'Si falta algo, buscas la diferencia.', 'If something is missing, you are looking for the difference.'), () => 40 + 25]] }),
        zahl(t('Sie hat noch mehr Comics. Wie viele muss sie mindestens noch verkaufen?', 'Tiene más cómics. ¿Cuántos más debe vender como mínimo?', 'She has more comics. How many more must she sell at least?'), 8, () => alle(0, 40, (n) => 25 + 2 * n >= 40)[0], { fallen: [[7, t(r`$7$ Comics bringen nur $14$ €. Es fehlt noch $1$ €.`, r`$7$ cómics dan solo $14$ €. Todavía falta $1$ €.`, r`$7$ comics only bring $14$ €. She is still $1$ € short.`), () => Math.floor(15 / 2)]] }),
      ],
      tipp: t('Rechne erst jede Sorte einzeln aus.', 'Calcula primero cada cosa por separado.', 'Work out each kind on its own first.'),
      schritte: [
        s(t('Die Einnahmen', 'Lo que gana', 'What she takes'), r`$$3\mal4=12$$`, r`$$5\mal2=10$$`, r`$$12+10+3=25$$`),
        s(t('Das fehlt noch', 'Lo que falta', 'What is missing'), r`$$40-25=15$$`),
        s(t('Noch mehr Comics', 'Más cómics', 'More comics'), t(r`$7$ Comics bringen $14$ €, das reicht nicht. $8$ Comics bringen $16$ €.`, r`$7$ cómics dan $14$ €, no alcanza. $8$ cómics dan $16$ €.`, r`$7$ comics bring $14$ €, which is not enough. $8$ comics bring $16$ €.`)),
      ] },
    { id: 'faehre', niveau: 2, punkte: 4, rechner: false,
      titel: t('Autos auf der Fähre', 'Autos en el ferri', 'Cars on the ferry'),
      aufgabe: [t(r`Eine Fähre hat $3$ Decks. Auf jedes Deck passen $28$ Autos. Sie ist ganz voll. An der ersten Insel fahren $17$ Autos hinunter. Dort warten schon $25$ andere Autos.`, r`Un ferri tiene $3$ cubiertas. En cada una caben $28$ autos. Está completamente lleno. En la primera isla bajan $17$ autos. Allí ya esperan otros $25$ autos.`, r`A ferry has $3$ decks. Each deck holds $28$ cars. It is completely full. At the first island, $17$ cars drive off. $25$ other cars are already waiting there.`)],
      felder: [
        zahl(t('Wie viele Autos passen auf die Fähre?', '¿Cuántos autos caben en el ferri?', 'How many cars fit on the ferry?'), 84, () => 28 + 28 + 28, { fallen: [[31, t('Auf jedes Deck passen so viele. Rechne mal.', 'Esa cantidad cabe en cada cubierta. Usa por.', 'That many fit on each deck. Use times.'), () => 28 + 3]] }),
        zahl(t(r`Wie viele Autos sind noch drauf, wenn die $17$ weg sind?`, r`¿Cuántos autos quedan cuando bajan los $17$?`, r`How many cars are left on board once the $17$ have gone?`), 67, () => 3 * 28 - 17, { fallen: [[101, t('Hinunter heißt: Es werden weniger.', 'Bajar significa que quedan menos.', 'Driving off means there are fewer.'), () => 84 + 17]] }),
        zahl(t('Wie viele der wartenden Autos können nicht mit?', '¿Cuántos de los autos que esperan no pueden subir?', 'How many of the waiting cars cannot come along?'), 8, () => 67 + 25 - 84, { fallen: [[92, t('So viele wären es, wenn alle mitkämen. Das sind mehr, als auf die Fähre passen.', 'Serían tantos si subieran todos. Son más de los que caben en el ferri.', 'That is how many there would be if they all came. That is more than the ferry can hold.'), () => 67 + 25], [17, t('So viele können mit. Gefragt ist, wie viele warten müssen.', 'Esos sí pueden subir. Se pregunta cuántos deben esperar.', 'That many can come along. The question is how many have to wait.'), () => 84 - 67]] }),
      ],
      tipp: t('Wie viele Plätze werden an der Insel frei?', '¿Cuántos lugares quedan libres en la isla?', 'How many spaces become free at the island?'),
      schritte: [
        s(t('Die volle Fähre', 'El ferri lleno', 'The full ferry'), r`$$3\mal28=84$$`),
        s(t('Nach dem Hinunterfahren', 'Después de bajar', 'After they drive off'), r`$$84-17=67$$`),
        s(t('Wer muss warten?', '¿Quién debe esperar?', 'Who has to wait?'), t(r`Es sind genau $17$ Plätze frei geworden:`, r`Quedaron libres justo $17$ lugares:`, r`Exactly $17$ spaces have become free:`), r`$$25-17=8$$`),
      ] },
    { id: 'schluesselanhaenger', niveau: 2, punkte: 4, rechner: false,
      titel: t('Perlen für Schlüsselanhänger', 'Cuentas para llaveros', 'Beads for key rings'),
      aufgabe: [t(r`Enna bastelt gleiche Schlüsselanhänger. Für $4$ Stück braucht sie $92$ Perlen.`, r`Enna hace llaveros iguales. Para $4$ llaveros necesita $92$ cuentas.`, r`Enna is making key rings that are all the same. She needs $92$ beads for $4$ of them.`),
        { tabelle: [[t('Anhänger', 'llaveros', 'key rings'), '$4$', '$1$', '$6$'], [t('Perlen', 'cuentas', 'beads'), '$92$', '?', '?']] }],
      felder: [
        zahl(t('Wie viele Perlen braucht ein Anhänger?', '¿Cuántas cuentas necesita un llavero?', 'How many beads does one key ring need?'), 23, () => alle(1, 92, (x) => 4 * x === 92)[0], { fallen: [[88, t('Für einen Anhänger brauchst du den vierten Teil. Teile.', 'Para un llavero necesitas la cuarta parte. Divide.', 'For one key ring you need a quarter of them. Divide.'), () => 92 - 4]] }),
        zahl(t(r`Wie viele Perlen brauchen $6$ Anhänger?`, r`¿Cuántas cuentas necesitan $6$ llaveros?`, r`How many beads do $6$ key rings need?`), 138, () => 92 + 92 / 2, { fallen: [[94, t(r`$2$ Anhänger mehr brauchen viel mehr als $2$ Perlen mehr.`, r`$2$ llaveros más necesitan mucho más que $2$ cuentas más.`, r`$2$ more key rings need far more than $2$ extra beads.`), () => 92 + 2]] }),
        zahl(t(r`In der Dose sind $200$ Perlen. Wie viele ganze Anhänger werden das?`, r`En la lata hay $200$ cuentas. ¿Cuántos llaveros completos salen?`, r`There are $200$ beads in the tin. How many complete key rings will that make?`), 8, () => Math.floor(200 / 23), { fallen: [[9, t(r`Für $9$ Anhänger braucht sie $207$ Perlen. So viele hat sie nicht.`, r`Para $9$ llaveros necesita $207$ cuentas. No tiene tantas.`, r`She needs $207$ beads for $9$ key rings. She does not have that many.`), () => Math.ceil(200 / 23)]] }),
      ],
      tipp: t('Wie viele Perlen stecken in einem einzigen Anhänger?', '¿Cuántas cuentas hay en un solo llavero?', 'How many beads are there in just one key ring?'),
      schritte: [
        s(t('Ein Anhänger', 'Un llavero', 'One key ring'), r`$$92\geteilt4=23$$`),
        s(t('Sechs Anhänger', 'Seis llaveros', 'Six key rings'), r`$$6\mal23=138$$`),
        s(t('Die ganze Dose', 'Toda la lata', 'The whole tin'), r`$$8\mal23=184$$`, r`$$9\mal23=207$$`, t(r`$207$ ist zu viel. Es werden $8$ Anhänger, und $16$ Perlen bleiben übrig.`, r`$207$ es demasiado. Salen $8$ llaveros y sobran $16$ cuentas.`, r`$207$ is too many. She can make $8$ key rings, with $16$ beads left over.`)),
      ] },
    { id: 'genau-bezahlt', niveau: 3, punkte: 4, rechner: false,
      titel: t('Ganz genau bezahlt', 'Pagar justo', 'Paying the exact amount'),
      aufgabe: [t(r`Ilja kauft ein Mikroskop für $23$ €. Er bezahlt genau. Er hat nur $5$-€-Scheine und $2$-€-Münzen, aber viele davon.`, r`Ilja compra un microscopio de $23$ €. Paga justo. Solo tiene billetes de $5$ € y monedas de $2$ €, pero muchos.`, r`Ilja buys a microscope for $23$ €. He pays the exact amount. He only has $5$ € notes and $2$ € coins, but plenty of them.`)],
      felder: [
        zahl(t('Er gibt nur einen Schein. Wie viele Münzen braucht er?', 'Da solo un billete. ¿Cuántas monedas necesita?', 'He gives only one note. How many coins does he need?'), 9, () => alle(0, 20, (m) => 5 + 2 * m === 23)[0], { fallen: [[18, t(r`$18$ € fehlen noch. Jede Münze ist aber $2$ € wert.`, r`Faltan $18$ €. Pero cada moneda vale $2$ €.`, r`$18$ € are still missing. But every coin is worth $2$ €.`), () => 23 - 5]] }),
        zahl(t('Er gibt möglichst viele Scheine. Wie viele Scheine sind das?', 'Da la mayor cantidad posible de billetes. ¿Cuántos son?', 'He gives as many notes as possible. How many notes is that?'), 3, () => Math.max(...alle(0, 4, (n) => (23 - 5 * n) % 2 === 0)), { fallen: [[4, t(r`Nach $4$ Scheinen fehlen noch $3$ €. Das geht mit $2$-€-Münzen nicht genau.`, r`Con $4$ billetes faltan $3$ €. Con monedas de $2$ € no se puede pagar justo.`, r`After $4$ notes, $3$ € are still missing. That cannot be paid exactly with $2$ € coins.`), () => Math.floor(23 / 5)]] }),
        zahl(t('Wie viele Münzen gibt er dann dazu?', '¿Cuántas monedas agrega entonces?', 'How many coins does he add then?'), 4, () => (23 - 3 * 5) / 2, { fallen: [[8, t(r`$8$ € fehlen noch. Jede Münze ist $2$ € wert.`, r`Faltan $8$ €. Cada moneda vale $2$ €.`, r`$8$ € are still missing. Every coin is worth $2$ €.`), () => 23 - 3 * 5]] }),
      ],
      tipp: t('Probiere der Reihe nach: ein Schein, zwei Scheine, drei Scheine …', 'Prueba en orden: un billete, dos billetes, tres billetes…', 'Try them in order: one note, two notes, three notes …'),
      schritte: [
        s(t('Mit einem Schein', 'Con un billete', 'With one note'), r`$$23-5=18$$`, r`$$18\geteilt2=9$$`),
        s(t('Mehr Scheine probieren', 'Probar con más billetes', 'Trying more notes'), { tabelle: [[t('Scheine', 'billetes', 'notes'), '$1$', '$2$', '$3$', '$4$'], [t('es fehlen noch', 'faltan', 'still missing'), '$18$ €', '$13$ €', '$8$ €', '$3$ €']] }, t(r`Mit $2$-€-Münzen gehen nur gerade Beträge: $18$ € und $8$ €. Also sind es höchstens $3$ Scheine.`, r`Con monedas de $2$ € solo se pagan cantidades pares: $18$ € y $8$ €. Entonces son como máximo $3$ billetes.`, r`With $2$ € coins only even amounts work: $18$ € and $8$ €. So it is $3$ notes at most.`)),
        s(t('Die Münzen dazu', 'Las monedas', 'The coins'), r`$$8\geteilt2=4$$`),
      ] },
    { id: 'zwei-kerzen', niveau: 3, punkte: 4, rechner: false,
      titel: t('Zwei Kerzen brennen', 'Dos velas encendidas', 'Two burning candles'),
      aufgabe: [t(r`Eine dünne Kerze ist $24$ cm lang. Jede Stunde wird sie $3$ cm kürzer. Eine dicke Kerze ist $18$ cm lang. Sie wird jede Stunde $2$ cm kürzer. Beide werden gleichzeitig angezündet.`, r`Una vela delgada mide $24$ cm. Cada hora se acorta $3$ cm. Una vela gruesa mide $18$ cm. Cada hora se acorta $2$ cm. Las dos se encienden al mismo tiempo.`, r`A thin candle is $24$ cm long. Every hour it gets $3$ cm shorter. A thick candle is $18$ cm long. Every hour it gets $2$ cm shorter. Both are lit at the same time.`)],
      felder: [
        zahl(t(r`Wie lang ist die dünne Kerze nach $5$ Stunden?`, r`¿Cuánto mide la vela delgada después de $5$ horas?`, r`How long is the thin candle after $5$ hours?`), 9, () => 24 - 5 * 3, { einheit: 'cm', fallen: [[15, t('So viel ist abgebrannt. Gefragt ist, was noch da ist.', 'Eso es lo que se quemó. Se pregunta lo que queda.', 'That much has burned away. The question is what is left.'), () => 5 * 3], [21, t('Das ist die Länge nach einer Stunde.', 'Esa es la longitud después de una hora.', 'That is the length after one hour.'), () => 24 - 3]] }),
        zahl(t('Nach wie vielen Stunden sind beide gleich lang?', '¿Después de cuántas horas miden lo mismo?', 'After how many hours are both the same length?'), 6, () => alle(0, 8, (h) => 24 - 3 * h === 18 - 2 * h)[0], { einheit: 'h', fallen: [[2, t(r`Dann ist die dünne Kerze $18$ cm lang. Aber die dicke ist auch kürzer geworden.`, r`Entonces la vela delgada mide $18$ cm. Pero la gruesa también se acortó.`, r`By then the thin candle is $18$ cm long. But the thick one has got shorter too.`), () => (24 - 18) / 3]] }),
        wahl(t('Welche Kerze geht zuerst aus?', '¿Qué vela se apaga primero?', 'Which candle goes out first?'), [t('die dünne', 'la delgada', 'the thin one'), t('die dicke', 'la gruesa', 'the thick one'), t('beide gleichzeitig', 'las dos a la vez', 'both at the same time')], 0, () => (24 / 3 < 18 / 2 ? 0 : 24 / 3 > 18 / 2 ? 1 : 2), { warum: [null, t('Die dicke ist am Anfang kürzer. Aber sie brennt auch langsamer.', 'La gruesa es más corta al principio. Pero también se quema más despacio.', 'The thick one is shorter at the start. But it also burns more slowly.'), t('Gleich lang sind sie nur in einem Moment. Danach brennt die dünne weiter schneller ab.', 'Miden lo mismo solo en un momento. Después la delgada se sigue quemando más rápido.', 'They are the same length only at one moment. After that the thin one keeps burning faster.')] }),
      ],
      tipp: t('Mach eine Tabelle: eine Zeile für jede Stunde.', 'Haz una tabla: una fila por cada hora.', 'Make a table: one row for each hour.'),
      schritte: [
        s(t(r`Nach $5$ Stunden`, r`Después de $5$ horas`, r`After $5$ hours`), r`$$5\mal3=15$$`, r`$$24-15=9$$`),
        s(t('Eine Tabelle', 'Una tabla', 'A table'), { tabelle: [[t('Zeit', 'tiempo', 'time'), t('dünne', 'delgada', 'thin'), t('dicke', 'gruesa', 'thick')], ...[4, 5, 6, 7].map((h) => [t(`nach $${h}$ h`, `tras $${h}$ h`, `after $${h}$ h`), `$${24 - 3 * h}$ cm`, `$${18 - 2 * h}$ cm`])] }, t(r`Nach $6$ Stunden sind beide $6$ cm lang.`, r`Después de $6$ horas, las dos miden $6$ cm.`, r`After $6$ hours both are $6$ cm long.`)),
        s(t('Wann gehen sie aus?', '¿Cuándo se apagan?', 'When do they go out?'), t('Die dünne:', 'La delgada:', 'The thin one:'), r`$$24\geteilt3=8$$`, t('Die dicke:', 'La gruesa:', 'The thick one:'), r`$$18\geteilt2=9$$`, t(r`Die dünne geht nach $8$ Stunden aus, die dicke erst nach $9$.`, r`La delgada se apaga después de $8$ horas; la gruesa, después de $9$.`, r`The thin one goes out after $8$ hours, the thick one only after $9$.`)),
      ] },
  ],
};
