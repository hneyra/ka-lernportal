import { t, r, s, zahl, wahl, linie } from '../../../helfer.mjs';

/** Balken aus gleichen Teilen untereinander: zeilen [[Name, Anzahl, Beschriftung im Teil], …] */
const balken = (zeilen, breit = 62) => { const y = (i) => 36 * (zeilen.length - 1 - i), kasten = (x, h) => [[x, h], [x + breit, h], [x + breit, h + 26], [x, h + 26]];
  const teile = zeilen.flatMap(([, n, text], i) => Array.from({ length: n }, (_, j) => ({ e: kasten(72 + j * breit, y(i)), text, i })));
  return { x: [0, 340], y: [-6, y(0) + 32], flaechen: teile.map(({ e, i }) => ({ ecken: e, stil: i % 2 ? 'sek' : undefined })), strecken: teile.flatMap(({ e }) => e.map((p, j) => linie(p, e[(j + 1) % 4]))),
    texte: [...zeilen.map(([n], i) => ({ p: [66, y(i) + 13], n, lage: 'l' })), ...teile.filter((q) => q.text).map(({ e, text }) => ({ p: [e[0][0] + breit / 2, e[0][1] + 13], n: text, lage: 'm' }))] }; };
/** Aufzug: Etagen, die er von `start` aus erreicht */
const FAHRT = [5, -8, 2], etagen = (start) => FAHRT.reduce((l, d) => [...l, l.at(-1) + d], [start]), START = Array.from({ length: 21 }, (_, i) => i).find((e) => etagen(e).at(-1) === 6);
/** Zapfen von Mara: das Dreifache ist 26 mehr */
const MARA = Array.from({ length: 60 }, (_, i) => i).find((m) => 3 * m - m === 26);
/** Igel: Gewicht im Heim und Zuwachs in jeder Woche, in g */
const IGEL = 320, WOCHE = 40, ZIEL = 600;
/** Fahrräder und Dreiräder: alle Verteilungen mit 7 Rädern und 17 Reifen */
const HOF = Array.from({ length: 8 }, (_, drei) => [7 - drei, drei]).filter(([zwei, drei]) => 2 * zwei + 3 * drei === 17);
const RECHNUNG = [r`$24+6$`, r`$24-6$`, r`$24\mal6$`, r`$24\geteilt6$`];
const KLETTERN = { kinder: 36, gruppe: 9, minuten: 5 };

export default {
  id: 'rechengeschichten', reihe: 120, bereich: 'sachaufgaben', farbe: 'gruen', vorher: ['klasse-2/geschichten-mit-zahlen', 'plus-und-minus-in-schritten', 'einmaleins'],
  slug: t('rechengeschichten', 'historias-con-numeros', 'number-stories'),
  titel: t('Rechengeschichten', 'Historias con números', 'Number stories'),
  kurz: t(
    'Eine Geschichte lesen, das Wichtige finden, ein Bild zeichnen und eine Antwort schreiben.',
    'Leer una historia, encontrar lo importante, hacer un dibujo y escribir una respuesta.',
    'Reading a story, finding what matters, drawing a picture and writing an answer.',
  ),
  suche: t(
    'Sachaufgabe Textaufgabe Rechengeschichte Frage Rechnung Antwort Skizze Zeichnung Tabelle rückwärts',
    'problema con texto historia pregunta operación respuesta dibujo esquema tabla hacia atrás',
    'word problem story question calculation answer sketch drawing table backwards',
  ),
  merke: [
    { titel: t('Drei Fragen zum Text', 'Tres preguntas al texto', 'Three questions about the text'), text: [
      t('Lies die Geschichte in Ruhe. Frag dich dann:', 'Lee la historia con calma. Después pregúntate:', 'Read the story calmly. Then ask yourself:'),
      t('**Was steht im Text?** Schreib die Zahlen auf, die du brauchst.', '**¿Qué dice el texto?** Escribe los números que necesitas.', '**What does the text say?** Write down the numbers you need.'),
      t('**Was ist die Frage?** Sag sie mit deinen Worten.', '**¿Cuál es la pregunta?** Dila con tus palabras.', '**What is the question?** Say it in your own words.'),
      t('**Was ist nicht wichtig?** Manche Zahlen brauchst du gar nicht.', '**¿Qué no importa?** Algunos números no los necesitas.', '**What does not matter?** You do not need some of the numbers at all.'),
    ] },
    { titel: t('Mal ein Bild', 'Haz un dibujo', 'Draw a picture'), text: [
      t(r`Kim hat $15$ Muscheln. Timo hat doppelt so viele.`, r`Kim tiene $15$ conchas. Timo tiene el doble.`, r`Kim has $15$ shells. Timo has twice as many.`),
      { figur: balken([['Kim', 1, '15'], ['Timo', 2, '15']]), alt: t('Zwei Zeilen mit gleich großen Kästen. Kim hat einen Kasten mit 15. Timo hat zwei Kästen mit je 15.', 'Dos filas con cajas iguales. Kim tiene una caja con 15. Timo tiene dos cajas con 15 cada una.', 'Two rows of equal boxes. Kim has one box with 15. Timo has two boxes with 15 each.') },
      t(r`Das Bild zeigt: Zusammen sind es $3$ gleiche Teile.`, r`El dibujo muestra que juntos son $3$ partes iguales.`, r`The picture shows that together it is $3$ equal parts.`), r`$$3\mal15=45$$`,
    ] },
    { titel: t('Welche Rechnung passt?', '¿Qué operación va?', 'Which calculation fits?'), text: [
      { tabelle: [[t('Das passiert', 'Esto pasa', 'This happens'), t('So rechnest du', 'Así calculas', 'You calculate')], [t('Es kommt etwas dazu.', 'Se agrega algo.', 'Something is added.'), t('plus', 'más', 'plus')], [t('Etwas geht weg.', 'Se quita algo.', 'Something goes away.'), t('minus', 'menos', 'minus')], [t('Du suchst den Unterschied.', 'Buscas la diferencia.', 'You want the difference.'), t('minus', 'menos', 'minus')], [t('Immer gleich viele.', 'Siempre la misma cantidad.', 'Always the same number.'), t('mal', 'por', 'times')], [t('Du verteilst gerecht.', 'Repartes en partes iguales.', 'You share equally.'), t('geteilt', 'entre', 'divide')]] },
      t('Achte auf die Geschichte, nicht nur auf ein Wort. „Mehr“ heißt nicht immer plus.', 'Fíjate en la historia, no solo en una palabra. «Más» no siempre es sumar.', 'Look at the story, not just at one word. “More” does not always mean plus.'),
    ] },
    { titel: t('Kann das stimmen?', '¿Puede ser?', 'Can that be right?'), text: [
      t('Erzähl die Geschichte noch einmal, diesmal mit deinem Ergebnis. Klingt sie richtig? Dann schreib einen ganzen Satz als Antwort.', 'Cuenta la historia otra vez, ahora con tu resultado. ¿Suena bien? Entonces escribe una frase completa como respuesta.', 'Tell the story again, this time with your result. Does it sound right? Then write a full sentence as your answer.'),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Im Gewächshaus stehen $5$ Kisten mit je $8$ Blumentöpfen. Es gibt $52$ kleine Tomatenpflanzen. Jede soll in einen eigenen Topf. Wie viele Töpfe fehlen?`, r`En el invernadero hay $5$ cajas con $8$ macetas cada una. Hay $52$ plantitas de tomate. Cada una necesita su propia maceta. ¿Cuántas macetas faltan?`, r`There are $5$ boxes of $8$ flower pots in the greenhouse. There are $52$ small tomato plants. Each one needs its own pot. How many pots are missing?`)],
    schritte: [
      s(t('Was weiß ich schon?', '¿Qué sé ya?', 'What do I know?'), t('Fünf Kisten mit gleich vielen Töpfen: Das ist eine Malaufgabe.', 'Cinco cajas con la misma cantidad de macetas: es una multiplicación.', 'Five boxes with the same number of pots: that is a multiplication.'), r`$$5\mal8=40$$`),
      s(t('Was ist die Frage?', '¿Cuál es la pregunta?', 'What is the question?'), t('Ich suche den Unterschied zwischen Pflanzen und Töpfen.', 'Busco la diferencia entre plantas y macetas.', 'I want the difference between plants and pots.'), r`$$52-40=12$$`),
      s(t('Kann das stimmen?', '¿Puede ser?', 'Can that be right?'), t(r`Mit $12$ Töpfen mehr sind es $52$. Das passt.`, r`Con $12$ macetas más son $52$. Encaja.`, r`With $12$ more pots there are $52$. That fits.`)),
    ],
    antwort: t(r`Es fehlen $12$ Töpfe.`, r`Faltan $12$ macetas.`, r`$12$ pots are missing.`),
  },
  fehler: [
    { titel: t('Eine Zahl zu viel genommen', 'Usar un número de más', 'Using one number too many'), text: [t('Manche Zahlen stehen nur zum Erzählen da. Beispiel: „Das Haus Nummer 70 hat 12 Fenster.“ Für die Fenster ist die Hausnummer egal.', 'Algunos números están solo para contar la historia. Ejemplo: «La casa número 70 tiene 12 ventanas». Para las ventanas, el número de la casa da igual.', 'Some numbers are only there to tell the story. Example: “House number 70 has 12 windows.” For the windows, the house number does not matter.')] },
    { titel: t('Zu früh fertig', 'Terminar demasiado pronto', 'Finished too early'), text: [t('Oft brauchst du zwei Rechnungen. Lies am Ende die Frage noch einmal. Hast du sie wirklich beantwortet?', 'Muchas veces necesitas dos cuentas. Al final lee otra vez la pregunta. ¿De verdad la respondiste?', 'You often need two calculations. Read the question again at the end. Have you really answered it?')] },
    { titel: t('Antwort ohne Wort', 'Respuesta sin palabras', 'An answer without words'), text: [t(r`„$12$“ ist noch keine Antwort. $12$ was? Schreib „$12$ Töpfe“.`, r`«$12$» todavía no es una respuesta. ¿$12$ qué? Escribe «$12$ macetas».`, r`“$12$” is not an answer yet. $12$ what? Write “$12$ pots”.`)] },
  ],
  aufgaben: [
    { id: 'gleiche-zahlen', niveau: 1, punkte: 3, rechner: false,
      titel: t('Gleiche Zahlen, andere Geschichte', 'Mismos números, otra historia', 'Same numbers, different story'),
      aufgabe: [t(r`In jeder Geschichte kommen die Zahlen $24$ und $6$ vor. Welche Rechnung passt?`, r`En cada historia aparecen los números $24$ y $6$. ¿Qué operación va?`, r`The numbers $24$ and $6$ are in every story. Which calculation fits?`)],
      felder: [
        wahl(t(r`Ida pflanzt $24$ Tulpen in $6$ gleich lange Reihen. Wie viele Tulpen stehen in jeder Reihe?`, r`Ida planta $24$ tulipanes en $6$ filas iguales. ¿Cuántos tulipanes hay en cada fila?`, r`Ida plants $24$ tulips in $6$ equal rows. How many tulips are in each row?`), RECHNUNG, 3, () => [24 + 6, 24 - 6, 24 * 6, 24 / 6].findIndex((n) => n * 6 === 24), { warum: [t('Es kommen keine Tulpen dazu.', 'No se agregan tulipanes.', 'No tulips are added.'), t(r`Die $6$ zählt die Reihen, nicht die Tulpen. Es kommt nichts weg.`, r`El $6$ cuenta las filas, no los tulipanes. No se quita nada.`, r`The $6$ counts the rows, not the tulips. Nothing is taken away.`), t(r`So viele in einer Reihe? Ida hat doch nur $24$ Tulpen.`, r`¿Tantos en una fila? Ida solo tiene $24$ tulipanes.`, r`That many in one row? Ida only has $24$ tulips.`), null] }),
        wahl(t(r`Auf dem Teich schwimmen $24$ Enten. $6$ fliegen weg. Wie viele Enten bleiben?`, r`En el estanque nadan $24$ patos. $6$ se van volando. ¿Cuántos patos quedan?`, r`There are $24$ ducks on the pond. $6$ fly away. How many ducks are left?`), RECHNUNG, 1, () => [24 + 6, 24 - 6, 24 * 6, 24 / 6].findIndex((n) => n + 6 === 24), { warum: [t('Die Enten fliegen weg. Es werden weniger.', 'Los patos se van. Quedan menos.', 'The ducks fly away. There are fewer.'), null, t('Die Enten fliegen weg. Es werden weniger.', 'Los patos se van. Quedan menos.', 'The ducks fly away. There are fewer.'), t('Hier wird nichts gerecht verteilt.', 'Aquí no se reparte nada.', 'Nothing is shared equally here.')] }),
        wahl(t(r`Lio ist $24$ Kilogramm schwer. Er ist $6$ Kilogramm schwerer als Nina. Wie schwer ist Nina?`, r`Lio pesa $24$ kilogramos. Pesa $6$ kilogramos más que Nina. ¿Cuánto pesa Nina?`, r`Lio weighs $24$ kilograms. He is $6$ kilograms heavier than Nina. How heavy is Nina?`), RECHNUNG, 1, () => [24 + 6, 24 - 6, 24 * 6, 24 / 6].findIndex((n) => 24 - n === 6), { warum: [t('Vorsicht: Lio ist schwerer. Also ist Nina leichter als er.', 'Cuidado: Lio pesa más. Entonces Nina pesa menos que él.', 'Careful: Lio is heavier. So Nina is lighter than him.'), null, t('Dann wäre Nina so schwer wie zwei Erwachsene.', 'Entonces Nina pesaría tanto como dos adultos.', 'Then Nina would weigh as much as two adults.'), t(r`Dann wäre Nina nur $4$ Kilogramm schwer.`, r`Entonces Nina pesaría solo $4$ kilogramos.`, r`Then Nina would weigh only $4$ kilograms.`)] }),
      ],
      tipp: t('Spiel die Geschichte mit Stiften oder Steinchen nach. Wird es mehr oder weniger?', 'Representa la historia con lápices o piedritas. ¿Hay más o hay menos?', 'Act out the story with pencils or little stones. Does it get more or less?'),
      schritte: [
        s(t('Die Tulpen', 'Los tulipanes', 'The tulips'), t('Alle Tulpen werden gerecht auf die Reihen verteilt. Das ist Teilen:', 'Todos los tulipanes se reparten por igual en las filas. Eso es dividir:', 'All the tulips are shared equally between the rows. That is dividing:'), r`$$24\geteilt6=4$$`),
        s(t('Die Enten', 'Los patos', 'The ducks'), t('Es werden weniger:', 'Quedan menos:', 'There are fewer:'), r`$$24-6=18$$`),
        s(t('Lio und Nina', 'Lio y Nina', 'Lio and Nina'), t('Nina ist leichter als Lio:', 'Nina pesa menos que Lio:', 'Nina is lighter than Lio:'), r`$$24-6=18$$`),
      ] },
    { id: 'kletternetz', niveau: 1, punkte: 3, rechner: false,
      titel: t('Warten am Kletternetz', 'Esperar en la red para trepar', 'Waiting at the climbing net'),
      aufgabe: [t(r`Auf dem Spielplatz steht ein Kletternetz. Es ist $7$ m hoch. $36$ Kinder wollen klettern. Immer $9$ Kinder dürfen gleichzeitig hinauf. Jede Gruppe bleibt $5$ Minuten oben.`, r`En el parque hay una red para trepar. Mide $7$ m de alto. $36$ niños quieren trepar. Siempre pueden subir $9$ niños a la vez. Cada grupo se queda arriba $5$ minutos.`, r`There is a climbing net in the playground. It is $7$ m high. $36$ children want to climb. $9$ children can go up at the same time. Each group stays up for $5$ minutes.`)],
      felder: [
        zahl(t('Wie viele Gruppen werden es?', '¿Cuántos grupos se forman?', 'How many groups are there?'), 4, () => KLETTERN.kinder / KLETTERN.gruppe, { fallen: [[27, t('So viele Kinder warten noch, wenn die erste Gruppe klettert. Gefragt sind die Gruppen.', 'Esos niños esperan mientras trepa el primer grupo. Se pregunta por los grupos.', 'That is how many children wait while the first group climbs. The question is about groups.'), () => KLETTERN.kinder - KLETTERN.gruppe]] }),
        zahl(t('Die Gruppen klettern gleich nacheinander, ohne Pause. Wie lange dauert es, bis alle dran waren?', 'Los grupos trepan uno tras otro, sin pausa. ¿Cuánto tiempo pasa hasta que todos treparon?', 'The groups climb one straight after the other, with no break. How long does it take until everyone has had a turn?'), 20, () => (KLETTERN.kinder / KLETTERN.gruppe) * KLETTERN.minuten, { einheit: 'min', fallen: [[180, t(r`Immer $9$ Kinder klettern gleichzeitig. Rechne mit den Gruppen.`, r`Trepan $9$ niños a la vez. Calcula con los grupos.`, r`$9$ children climb at the same time. Use the groups.`), () => KLETTERN.kinder * KLETTERN.minuten], [9, t('Du hast plus gerechnet. Jede Gruppe braucht aber ihre eigene Zeit.', 'Sumaste. Pero cada grupo necesita su propio tiempo.', 'You added. But each group needs its own time.'), () => 4 + 5]] }),
        wahl(t('Welche Zahl aus der Geschichte hast du gar nicht gebraucht?', '¿Qué número de la historia no necesitaste?', 'Which number from the story did you not need at all?'), [r`$5$`, r`$7$`, r`$9$`, r`$36$`], 1, 'begriff', { warum: [t('Die Minuten brauchst du für die zweite Frage.', 'Los minutos los necesitas para la segunda pregunta.', 'You need the minutes for the second question.'), null, t('So groß ist eine Gruppe. Das brauchst du.', 'Así de grande es un grupo. Eso lo necesitas.', 'That is the size of a group. You need it.'), t('So viele Kinder sind da. Das brauchst du.', 'Esos son los niños que hay. Eso lo necesitas.', 'That is how many children there are. You need it.')] }),
      ],
      tipp: t(r`Wie oft passt die $9$ in die $36$?`, r`¿Cuántas veces cabe el $9$ en el $36$?`, r`How many times does $9$ go into $36$?`),
      schritte: [
        s(t('Die Gruppen', 'Los grupos', 'The groups'), r`$$36\geteilt9=4$$`),
        s(t('Die Zeit', 'El tiempo', 'The time'), t('Jede der vier Gruppen klettert fünf Minuten:', 'Cada uno de los cuatro grupos trepa cinco minutos:', 'Each of the four groups climbs for five minutes:'), r`$$4\mal5=20$$`),
        s(t('Nicht gebraucht', 'No hace falta', 'Not needed'), t(r`Wie hoch das Netz ist, hilft bei keiner Frage. Die $7$ ist überflüssig.`, r`La altura de la red no ayuda en ninguna pregunta. El $7$ sobra.`, r`The height of the net does not help with any question. The $7$ is not needed.`)),
      ] },
    { id: 'tannenzapfen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Tannenzapfen sammeln', 'Juntar piñas de pino', 'Collecting pine cones'),
      aufgabe: [t(r`Mara und Ben sammeln Tannenzapfen. Ben hat $3$-mal so viele wie Mara. Das sind $26$ Zapfen mehr, als Mara hat. Alle Kästen im Bild sind gleich viel wert.`, r`Mara y Ben juntan piñas de pino. Ben tiene $3$ veces las que tiene Mara. Son $26$ piñas más que las de Mara. Todas las cajas del dibujo valen lo mismo.`, r`Mara and Ben are collecting pine cones. Ben has $3$ times as many as Mara. That is $26$ cones more than Mara has. All the boxes in the picture are worth the same.`), { figur: balken([['Mara', 1], ['Ben', 3]]), alt: t('Zwei Zeilen mit gleich großen Kästen. Mara hat einen Kasten, Ben hat drei Kästen.', 'Dos filas con cajas iguales. Mara tiene una caja y Ben tiene tres.', 'Two rows of equal boxes. Mara has one box and Ben has three.') }],
      felder: [
        zahl(t('Wie viele Zapfen hat Mara?', '¿Cuántas piñas tiene Mara?', 'How many cones does Mara have?'), 13, () => MARA, { fallen: [[26, t('So viel ist der Unterschied. Wie viele Kästen hat Ben mehr?', 'Esa es la diferencia. ¿Cuántas cajas más tiene Ben?', 'That is the difference. How many more boxes does Ben have?'), () => 2 * MARA]] }),
        zahl(t('Wie viele Zapfen haben beide zusammen?', '¿Cuántas piñas tienen los dos juntos?', 'How many cones do they have together?'), 52, () => MARA + 3 * MARA, { fallen: [[39, t('So viele hat Ben allein.', 'Esas tiene Ben solo.', 'That is how many Ben has on his own.'), () => 3 * MARA]] }),
        zahl(t('Ben schenkt Mara so viele Zapfen, dass beide gleich viele haben. Wie viele Zapfen hat dann jedes Kind?', 'Ben le regala a Mara tantas piñas que los dos quedan con la misma cantidad. ¿Cuántas piñas tiene entonces cada uno?', 'Ben gives Mara enough cones so that they both have the same number. How many cones does each child have then?'), 26, () => (MARA + 3 * MARA) / 2, { fallen: [[13, t('So viele schenkt Ben her. Wie viele hat Mara danach?', 'Esas regala Ben. ¿Cuántas tiene Mara después?', 'That is how many Ben gives away. How many does Mara have after that?'), () => 3 * MARA - 2 * MARA]] }),
      ],
      tipp: t('Schau auf das Bild. Wie viele Kästen hat Ben mehr als Mara?', 'Mira el dibujo. ¿Cuántas cajas más que Mara tiene Ben?', 'Look at the picture. How many more boxes does Ben have than Mara?'),
      schritte: [
        s(t('Ein Kasten', 'Una caja', 'One box'), t('Ben hat zwei Kästen mehr. Das sind 26 Zapfen:', 'Ben tiene dos cajas más. Son 26 piñas:', 'Ben has two more boxes. That is 26 cones:'), r`$$26\geteilt2=13$$`),
        s(t('Beide zusammen', 'Los dos juntos', 'Both together'), t('Es sind vier Kästen:', 'Son cuatro cajas:', 'There are four boxes:'), r`$$4\mal13=52$$`),
        s(t('Gerecht geteilt', 'En partes iguales', 'Shared equally'), t('Jedes Kind bekommt zwei Kästen:', 'A cada uno le tocan dos cajas:', 'Each child gets two boxes:'), r`$$2\mal13=26$$`),
      ] },
    { id: 'igelheim', niveau: 2, punkte: 4, rechner: false,
      titel: t('Ein Igel wird schwerer', 'Un erizo engorda', 'A hedgehog puts on weight'),
      aufgabe: [t(r`Im Herbst kommt ein kleiner Igel ins Tierheim. Er wiegt $320$ g. Jede Woche nimmt er $40$ g zu. Mit $600$ g darf er wieder in den Garten.`, r`En otoño llega un erizo pequeño al refugio. Pesa $320$ g. Cada semana aumenta $40$ g. Cuando pese $600$ g, podrá volver al jardín.`, r`In autumn a small hedgehog comes to the animal shelter. It weighs $320$ g. Every week it gains $40$ g. Once it weighs $600$ g, it may go back to the garden.`)],
      felder: [
        zahl(t('Wie viel muss er insgesamt noch zunehmen?', '¿Cuánto le falta aumentar en total?', 'How much does it still have to gain altogether?'), 280, () => ZIEL - IGEL, { einheit: 'g', fallen: [[380, t(r`Prüfe mit plus: $320+380$ ist mehr als $600$.`, r`Comprueba con una suma: $320+380$ es más que $600$.`, r`Check with plus: $320+380$ is more than $600$.`), () => 700 - 320], [240, t(r`In einer Woche nimmt er $40$ g zu. Frag zuerst: Wie weit ist es von $320$ bis $600$?`, r`En una semana aumenta $40$ g. Pregúntate primero: ¿cuánto hay de $320$ a $600$?`, r`It gains $40$ g in a week. First ask: how far is it from $320$ to $600$?`), () => ZIEL - IGEL - WOCHE]] }),
        zahl(t(r`Wie viel wiegt er nach $3$ Wochen?`, r`¿Cuánto pesa después de $3$ semanas?`, r`How much does it weigh after $3$ weeks?`), 440, () => [1, 2, 3].reduce((g) => g + WOCHE, IGEL), { einheit: 'g', fallen: [[120, t(r`So viel nimmt er zu. Er wog aber schon $320$ g.`, r`Eso aumenta. Pero ya pesaba $320$ g.`, r`That is how much it gains. But it already weighed $320$ g.`), () => 3 * WOCHE], [360, t('Das ist erst nach einer Woche.', 'Eso es después de una sola semana.', 'That is after only one week.'), () => IGEL + WOCHE]] }),
        zahl(t('Nach wie vielen Wochen darf er in den Garten?', '¿Después de cuántas semanas puede volver al jardín?', 'After how many weeks may it go back to the garden?'), 7, () => Array.from({ length: 30 }, (_, i) => i).find((w) => IGEL + w * WOCHE >= ZIEL), { fallen: [[15, t(r`Der Igel fängt nicht bei $0$ an.`, r`El erizo no empieza en $0$.`, r`The hedgehog does not start at $0$.`), () => ZIEL / WOCHE], [4, t(r`Nach $3$ Wochen wiegt er $440$ g. So viele Wochen kommen noch **dazu**.`, r`Después de $3$ semanas pesa $440$ g. Esas semanas se suman a las otras.`, r`After $3$ weeks it weighs $440$ g. That is how many **more** weeks it takes.`), () => 7 - 3]] }),
      ],
      tipp: t('Schreib für jede Woche auf, wie schwer der Igel ist.', 'Escribe para cada semana cuánto pesa el erizo.', 'Write down for each week how heavy the hedgehog is.'),
      schritte: [
        s(t('Was fehlt noch?', '¿Cuánto falta?', 'What is still missing?'), r`$$600-320=280$$`),
        s(t('Nach drei Wochen', 'Después de tres semanas', 'After three weeks'), r`$$3\mal40=120$$`, r`$$320+120=440$$`),
        s(t('Bis zum Garten', 'Hasta el jardín', 'Until the garden'), t(r`Wie oft passen $40$ g in $280$ g?`, r`¿Cuántas veces caben $40$ g en $280$ g?`, r`How many times does $40$ g fit into $280$ g?`), r`$$280\geteilt40=7$$`),
      ] },
    { id: 'aufzug', niveau: 2, punkte: 4, rechner: false,
      titel: t('Mit dem Aufzug auf und ab', 'Arriba y abajo en el ascensor', 'Up and down in the lift'),
      aufgabe: [t(r`Emil steigt in den Aufzug. Er fährt erst $5$ Stockwerke nach oben. Dann fährt er $8$ Stockwerke nach unten. Zuletzt geht es $2$ Stockwerke nach oben. Jetzt ist er im $6$. Stock.`, r`Emil entra en el ascensor. Primero sube $5$ pisos. Después baja $8$ pisos. Al final sube $2$ pisos. Ahora está en el piso $6$.`, r`Emil gets into the lift. First it goes up $5$ floors. Then it goes down $8$ floors. Last, it goes up $2$ floors. Now he is on floor $6$.`)],
      felder: [
        zahl(t('In welchem Stock ist Emil eingestiegen?', '¿En qué piso entró Emil?', 'On which floor did Emil get in?'), 7, () => START, { fallen: [[5, t(r`Du bist vom $6$. Stock vorwärts gefahren. Geh rückwärts: Aus oben wird unten.`, r`Desde el piso $6$ avanzaste hacia delante. Ve hacia atrás: subir se vuelve bajar.`, r`You went forwards from floor $6$. Go backwards: up becomes down.`), () => etagen(6).at(-1)]] }),
        zahl(t('Welcher war der höchste Stock auf der ganzen Fahrt?', '¿Cuál fue el piso más alto de todo el viaje?', 'What was the highest floor on the whole ride?'), 12, () => Math.max(...etagen(START)), { fallen: [[7, t('Dort ist er eingestiegen. Danach ging es erst noch nach oben.', 'Ahí entró. Después el ascensor todavía subió.', 'That is where he got in. After that the lift went up.'), () => START]] }),
        zahl(t('Wie viele Stockwerke ist er insgesamt gefahren, nach oben und nach unten?', '¿Cuántos pisos viajó en total, hacia arriba y hacia abajo?', 'How many floors did he travel altogether, up and down?'), 15, () => FAHRT.reduce((n, d) => n + Math.abs(d), 0), { fallen: [[1, t('Das ist der Unterschied zwischen Anfang und Ende. Zähle jede Fahrt mit.', 'Esa es la diferencia entre el inicio y el final. Cuenta cada viaje.', 'That is the difference between start and end. Count every ride.'), () => Math.abs(FAHRT.reduce((n, d) => n + d, 0))], [7, t(r`Das ist nur nach oben. Es ging auch $8$ nach unten.`, r`Eso es solo hacia arriba. También bajó $8$.`, r`That is only up. It also went $8$ down.`), () => 5 + 2]] }),
      ],
      tipp: t('Fang hinten an und fahr zurück. Zeichne dir ein Haus mit Stockwerken.', 'Empieza por el final y viaja hacia atrás. Dibuja una casa con pisos.', 'Start at the end and ride back. Draw a building with floors.'),
      schritte: [
        s(t('Rückwärts fahren', 'Viajar hacia atrás', 'Ride backwards'), r`$$6-2=4$$`, r`$$4+8=12$$`, r`$$12-5=7$$`),
        s(t('Der höchste Stock', 'El piso más alto', 'The highest floor'), t(r`Er war im Stock $7$, dann $12$, dann $4$, dann $6$. Am höchsten war $12$.`, r`Estuvo en el piso $7$, luego $12$, luego $4$ y luego $6$. El más alto fue el $12$.`, r`He was on floor $7$, then $12$, then $4$, then $6$. The highest was $12$.`)),
        s(t('Alle Fahrten', 'Todos los viajes', 'All the rides'), r`$$5+8+2=15$$`),
      ] },
    { id: 'raeder-im-hof', niveau: 3, punkte: 5, rechner: false,
      titel: t('Räder im Hof', 'Ruedas en el patio', 'Wheels in the yard'),
      aufgabe: [t(r`Im Hof stehen Fahrräder und Dreiräder. Es sind zusammen $7$. Ein Fahrrad hat $2$ Reifen, ein Dreirad hat $3$. Yara zählt $17$ Reifen.`, r`En el patio hay bicicletas y triciclos. Son $7$ en total. Una bicicleta tiene $2$ ruedas y un triciclo tiene $3$. Yara cuenta $17$ ruedas.`, r`There are bicycles and tricycles in the yard. There are $7$ altogether. A bicycle has $2$ wheels and a tricycle has $3$. Yara counts $17$ wheels.`)],
      felder: [
        zahl(t(r`Stell dir vor, alle $7$ wären Fahrräder. Wie viele Reifen wären es dann?`, r`Imagina que las $7$ fueran bicicletas. ¿Cuántas ruedas habría?`, r`Imagine all $7$ were bicycles. How many wheels would there be?`), 14, () => 7 * 2, { fallen: [[21, t('So viele wären es, wenn alle Dreiräder wären.', 'Tantas habría si todos fueran triciclos.', 'That is how many there would be if they were all tricycles.'), () => 7 * 3], [9, t('Jedes Fahrrad hat zwei Reifen. Rechne mal.', 'Cada bicicleta tiene dos ruedas. Multiplica.', 'Each bicycle has two wheels. Multiply.'), () => 7 + 2]] }),
        zahl(t('Wie viele Dreiräder stehen wirklich im Hof?', '¿Cuántos triciclos hay de verdad en el patio?', 'How many tricycles are really in the yard?'), 3, () => (HOF.length === 1 ? HOF[0][1] : NaN), { fallen: [[4, t('So viele Fahrräder sind es. Prüfe die Reifen.', 'Esas son las bicicletas. Comprueba las ruedas.', 'That is the number of bicycles. Check the wheels.'), () => HOF[0][0]]] }),
        zahl(t(r`Am Abend sind es immer noch $7$, aber $19$ Reifen. Wie viele Dreiräder sind es jetzt?`, r`Por la noche siguen siendo $7$, pero hay $19$ ruedas. ¿Cuántos triciclos hay ahora?`, r`In the evening there are still $7$, but $19$ wheels. How many tricycles are there now?`), 5, () => Array.from({ length: 8 }, (_, d) => d).find((d) => 2 * (7 - d) + 3 * d === 19), { fallen: [[2, t('So viele Fahrräder sind es dann noch.', 'Esas son las bicicletas que quedan.', 'That is how many bicycles there are then.'), () => 7 - 5], [4, t(r`Prüfe: $4$ Dreiräder und $3$ Fahrräder haben $18$ Reifen.`, r`Comprueba: $4$ triciclos y $3$ bicicletas tienen $18$ ruedas.`, r`Check: $4$ tricycles and $3$ bicycles have $18$ wheels.`), () => 3 + 1]] }),
      ],
      tipp: t('Tausche ein Fahrrad gegen ein Dreirad. Wie viele Reifen kommen dazu?', 'Cambia una bicicleta por un triciclo. ¿Cuántas ruedas más hay?', 'Swap a bicycle for a tricycle. How many more wheels are there?'),
      schritte: [
        s(t('Lauter Fahrräder', 'Solo bicicletas', 'Only bicycles'), r`$$7\mal2=14$$`),
        s(t('Es fehlen Reifen', 'Faltan ruedas', 'Some wheels are missing'), r`$$17-14=3$$`, t(r`Jedes Dreirad bringt einen Reifen mehr. Also sind es $3$ Dreiräder und $4$ Fahrräder.`, r`Cada triciclo aporta una rueda más. Entonces hay $3$ triciclos y $4$ bicicletas.`, r`Each tricycle brings one more wheel. So there are $3$ tricycles and $4$ bicycles.`), r`$$3\mal3+4\mal2=17$$`),
        s(t('Am Abend', 'Por la noche', 'In the evening'), r`$$19-14=5$$`),
      ] },
  ],
};
