import { t, r, s, zahl, wahl, rahmen, kasten, rand, linie } from '../../../helfer.mjs';

const ZEICHEN = ['$+$', '$-$', r`$\mal$`, r`$\geteilt$`];
/** Socken an zwei Leinen, je Zeile n Stück */
const socke = (x, y, stil) => [[0, 0], [0.32, 0], [0.32, -0.5], [0.66, -0.62], [0.66, -0.86], [0, -0.86]].map(([a, b]) => [x + a, y + b]);
const leine = (n, zeilen) => { const alle = Array.from({ length: n * zeilen }, (_, i) => socke((i % n) + 0.17, -1.3 * Math.floor(i / n))); return { x: [-0.3, n + 0.3], y: [-1.3 * zeilen + 0.2, 0.2], flaechen: alle.map((ecken, i) => ({ ecken, stil: i % 2 ? 'sek' : undefined })), strecken: [...Array.from({ length: zeilen }, (_, j) => linie([-0.2, -1.3 * j], [n + 0.2, -1.3 * j])), ...alle.flatMap((e) => rand(e, 'achse'))] }; };
/** Seeungeheuer: Kopf und Arme mit Ringen */
const monster = (arme, ringe) => { const w = Array.from({ length: arme }, (_, i) => ((200 + (140 * i) / (arme - 1)) * Math.PI) / 180), p = (g, q) => [q * Math.cos(g), q * Math.sin(g)];
  return { x: [-5.2, 5.2], y: [-4.9, 1.2], sektoren: [{ m: [0, 0], r: 1, von: 0, bis: 360 }], boegen: [{ m: [0, 0], r: 1, von: 0, bis: 360, stil: 'achse' }, { m: [0, -0.2], r: 0.45, von: 200, bis: 340, stil: 'achse' }],
    strecken: w.map((g) => linie(p(g, 1), p(g, 4.7))), punkte: [{ p: [-0.35, 0.3], voll: true }, { p: [0.35, 0.3], voll: true }, ...w.flatMap((g) => Array.from({ length: ringe }, (_, k) => ({ p: p(g, 1.45 + 0.5 * k) })))] }; };
/** Rechenbild: zwei Balken untereinander */
const ANTON = 43, MEHR = 8;
const balken = { gross: true, x: [-11, 47], y: [-1, 14], flaechen: [{ ecken: kasten(0, 8, ANTON, 12) }, { ecken: kasten(0, 1, ANTON - MEHR, 5), stil: 'sek' }], strecken: [...rand(kasten(0, 8, ANTON, 12), 'achse'), ...rand(kasten(0, 1, ANTON - MEHR, 5), 'achse'), ...rand(kasten(ANTON - MEHR, 1, ANTON, 5), 'hilf')], texte: [{ p: [-0.5, 10], n: 'Anton', lage: 'l' }, { p: [-0.5, 3], n: 'Mila', lage: 'l' }, { p: [ANTON / 2, 10], n: String(ANTON), lage: 'm' }, { p: [(ANTON - MEHR) / 2, 3], n: '?', lage: 'm' }, { p: [ANTON - MEHR / 2, 3], n: String(MEHR), lage: 'm' }] };
/** Eine Reihe von Kamelen, Nala ist eines davon */
const VOR = 6, HINTER = 8;
const karawane = [...Array(VOR).fill('.'), 'N', ...Array(HINTER).fill('.')];
const bild = (l) => ({ x: [-0.7, l.length - 0.3], y: [-1.7, 0.6], sektoren: l.flatMap((q, i) => (q === 'N' ? [{ m: [i, 0], r: 0.4, von: 0, bis: 360, stil: 'sek' }] : [])), boegen: l.map((_, i) => ({ m: [i, 0], r: 0.4, von: 0, bis: 360, stil: 'achse' })), texte: l.flatMap((q, i) => (q === 'N' ? [{ p: [i, -0.4], n: 'Nala', lage: 'u' }] : [])) });

export default {
  id: 'geschichten-mit-zahlen', reihe: 130, bereich: 'sachaufgaben', farbe: 'rot', vorher: ['einmaleins-reihen', 'verteilen-und-teilen'],
  slug: t('geschichten-mit-zahlen', 'historias-para-calcular', 'stories-with-numbers'),
  titel: t('Geschichten mit Zahlen', 'Historias para calcular', 'Stories with numbers'),
  kurz: t('Lesen, fragen, rechnen und einen Antwortsatz finden.', 'Leer, preguntar, calcular y encontrar la respuesta.', 'Read, ask, calculate and find an answer sentence.'),
  suche: t(
    'Textaufgabe Sachaufgabe Rechengeschichte Frage Rechnung Antwort Antwortsatz Rechenzeichen Grundschule',
    'problema enunciado historia pregunta cuenta respuesta signo sumar restar primaria',
    'word problem story question calculation answer sentence sign plus minus primary school',
  ),
  merke: [
    { titel: t('Vier Schritte', 'Cuatro pasos', 'Four steps'), text: [
      { tabelle: [[t(r`$1$. Ich weiß …`, r`$1$. Sé…`, r`$1$. I know …`), t('Was steht in der Geschichte?', '¿Qué dice la historia?', 'What does the story say?')], [t(r`$2$. Ich suche …`, r`$2$. Busco…`, r`$2$. I want to find …`), t('Was ist die Frage?', '¿Cuál es la pregunta?', 'What is the question?')], [t(r`$3$. Ich rechne …`, r`$3$. Calculo…`, r`$3$. I calculate …`), t('Welche Rechnung passt?', '¿Qué cuenta va bien?', 'Which calculation fits?')], [t(r`$4$. Ich antworte …`, r`$4$. Respondo…`, r`$4$. I answer …`), t('Passt mein Satz zur Frage?', '¿Mi frase responde la pregunta?', 'Does my sentence answer the question?')]] },
    ] },
    { titel: t('Welches Zeichen?', '¿Qué signo?', 'Which sign?'), text: [
      { tabelle: [[t('Noch zwei Vögel landen.', 'Llegan dos pájaros más.', 'Two more birds land.'), '$+$'], [t('Drei Vögel fliegen weg.', 'Tres pájaros se van.', 'Three birds fly away.'), '$-$'], [t('Jeder Vogel hat zwei Flügel.', 'Cada pájaro tiene dos alas.', 'Each bird has two wings.'), r`$\mal$`], [t('Die Vögel teilen sich die Körner gerecht.', 'Los pájaros se reparten los granos por igual.', 'The birds share the seeds equally.'), r`$\geteilt$`]] },
      t('Spiel die Geschichte im Kopf. Was passiert?', 'Imagina la historia. ¿Qué pasa?', 'Play the story in your head. What happens?'),
    ] },
    { titel: t('Zahlen, die du nicht brauchst', 'Números que no necesitas', 'Numbers you do not need'), text: [
      t(r`„Ein Zug hat $4$ Türen. $13$ Leute sitzen drin, $5$ steigen aus. Wie viele bleiben?“`, r`«Un tren tiene $4$ puertas. Hay $13$ personas y bajan $5$. ¿Cuántas quedan?»`, r`“A train has $4$ doors. There are $13$ people on it, and $5$ get off. How many are left?”`),
      t('Die Türen sind hier egal.', 'Aquí las puertas no importan.', 'The doors do not matter here.'),
      r`$$13-5=8$$`,
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Ein Drache hat $4$ Köpfe. Jeder Kopf isst $6$ Klöße. Im Topf waren $30$ Klöße. Wie viele bleiben übrig?`, r`Un dragón tiene $4$ cabezas. Cada cabeza come $6$ albóndigas. En la olla había $30$ albóndigas. ¿Cuántas quedan?`, r`A dragon has $4$ heads. Each head eats $6$ dumplings. There were $30$ dumplings in the pot. How many are left?`), rahmen(4, 6)],
    schritte: [
      s(t('Ich weiß', 'Sé', 'I know'), t(r`$4$ Köpfe, jeder isst $6$. Im Topf waren $30$.`, r`$4$ cabezas, cada una come $6$. En la olla había $30$.`, r`$4$ heads, each eats $6$. There were $30$ in the pot.`)),
      s(t('Ich suche', 'Busco', 'I want to find'), t('Wie viele Klöße bleiben übrig?', '¿Cuántas albóndigas quedan?', 'How many dumplings are left?')),
      s(t('Ich rechne', 'Calculo', 'I calculate'), r`$$4\mal6=24$$`, r`$$30-24=6$$`),
    ],
    antwort: t(r`Es bleiben $6$ Klöße übrig.`, r`Quedan $6$ albóndigas.`, r`$6$ dumplings are left.`),
  },
  fehler: [
    { titel: t('Alles zusammengezählt', 'Sumar todos los números', 'Adding up everything'), text: [
      t('Nicht jede Zahl gehört in die Rechnung. Lies zuerst die Frage.', 'No todos los números van en la cuenta. Lee primero la pregunta.', 'Not every number belongs in the calculation. Read the question first.')] },
    { titel: t('„Mehr“ heißt nicht immer plus', '«Más» no siempre es sumar', '“More” does not always mean plus'), text: [
      t(r`„Tom hat $12$ Nüsse. Das sind $4$ mehr als bei Kai.“ Kai hat weniger.`, r`«Tom tiene $12$ nueces. Son $4$ más que Kai.» Kai tiene menos.`, r`“Tom has $12$ nuts. That is $4$ more than Kai.” Kai has fewer.`), r`$$12-4=8$$`] },
    { titel: t('Zu früh aufgehört', 'Parar antes de tiempo', 'Stopping too soon'), text: [
      t('Manche Geschichten haben zwei Teile. Rechne beide.', 'Algunas historias tienen dos partes. Calcula las dos.', 'Some stories have two parts. Work out both.')] },
  ],
  aufgaben: [
    { id: 'socken-im-wind', niveau: 1, punkte: 3, rechner: false,
      titel: t('Socken im Wind', 'Calcetines al viento', 'Socks in the wind'),
      aufgabe: [t(r`$14$ Socken hängen an der Leine. Dann kommt Wind. $6$ Socken fliegen weg.`, r`Hay $14$ calcetines en la cuerda. Llega el viento. $6$ calcetines salen volando.`, r`$14$ socks are hanging on the line. Then the wind comes. $6$ socks fly away.`), { figur: leine(7, 2), alt: t('Zwei Leinen. An jeder hängen 7 Socken.', 'Dos cuerdas. En cada una cuelgan 7 calcetines.', 'Two lines. There are 7 socks on each.') }],
      felder: [
        wahl(t('Welche Frage kannst du ausrechnen?', '¿Qué pregunta puedes calcular?', 'Which question can you work out?'), [t('Wem gehören die Socken?', '¿De quién son los calcetines?', 'Whose socks are they?'), t('Wie viele Socken hängen noch da?', '¿Cuántos calcetines quedan colgados?', 'How many socks are still hanging there?'), t('Wie lange weht der Wind?', '¿Cuánto tiempo sopla el viento?', 'How long does the wind blow?')], 1, 'begriff', { warum: [t('Das steht nicht in der Geschichte.', 'Eso no está en la historia.', 'The story does not tell you that.'), null, t('Von der Zeit steht nichts da.', 'No dice nada del tiempo que dura.', 'It says nothing about time.')] }),
        zahl(t('Rechne diese Frage aus.', 'Calcula esa pregunta.', 'Work out that question.'), 8, () => 7 * 2 - 6, { fallen: [[20, t('Die Socken fliegen weg. Rechne minus.', 'Los calcetines se van. Resta.', 'The socks fly away. Subtract.'), () => 14 + 6], [6, t('So viele sind weggeflogen.', 'Esos salieron volando.', 'That is how many flew away.')], [12, t(r`Rechne in Schritten: $14-4=10$, dann noch $2$ weg.`, r`Calcula por pasos: $14-4=10$, y quita $2$ más.`, r`Go in steps: $14-4=10$, then take away $2$ more.`), () => 10 + 6 - 4]] }),
        wahl(t('Was sagt dir das Ergebnis?', '¿Qué te dice el resultado?', 'What does the result tell you?'), [t('So viele Socken sind weg.', 'Los calcetines que se fueron.', 'How many socks are gone.'), t('So viele Socken waren es am Anfang.', 'Los calcetines que había al inicio.', 'How many socks there were at the start.'), t('So viele Socken hängen noch.', 'Los calcetines que quedan colgados.', 'How many socks are still hanging.')], 2, 'begriff', { warum: [t(r`Das weißt du schon: Es sind $6$.`, r`Eso ya lo sabes: son $6$.`, r`You already know that: it is $6$.`), t(r`Das weißt du schon: Es sind $14$.`, r`Eso ya lo sabes: son $14$.`, r`You already know that: it is $14$.`), null] }),
      ],
      tipp: t('Streiche im Bild die Socken weg, die wegfliegen.', 'Tacha en el dibujo los calcetines que salen volando.', 'Cross out the socks that fly away in the picture.'),
      schritte: [
        s(t('Ich suche', 'Busco', 'I want to find'), t('Wie viele Socken hängen noch da?', '¿Cuántos calcetines quedan colgados?', 'How many socks are still hanging there?')),
        s(t('Ich rechne', 'Calculo', 'I calculate'), r`$$14-6=8$$`),
        s(t('Ich antworte', 'Respondo', 'I answer'), t(r`Es hängen noch $8$ Socken da.`, r`Quedan colgados $8$ calcetines.`, r`There are still $8$ socks hanging there.`)),
      ] },
    { id: 'welches-zeichen-passt', niveau: 1, punkte: 4, rechner: false,
      titel: t('Welches Zeichen fehlt?', '¿Qué signo falta?', 'Which sign is missing?'),
      aufgabe: [t('Lies jede kleine Geschichte. Wähle das Zeichen für die Rechnung.', 'Lee cada historia corta. Elige el signo de la cuenta.', 'Read each little story. Choose the sign for the calculation.')],
      felder: [
        wahl(t(r`$4$ Handschuhe haben je $5$ Finger. Wie viele Finger sind das? $4\;\square\;5$`, r`$4$ guantes tienen $5$ dedos cada uno. ¿Cuántos dedos son? $4\;\square\;5$`, r`$4$ gloves have $5$ fingers each. How many fingers is that? $4\;\square\;5$`), ZEICHEN, 2, () => [4 + 5, 4 - 5, 4 * 5, 4 / 5].indexOf(5 + 5 + 5 + 5), { warum: [t('Dann hätte nur ein Handschuh Finger.', 'Entonces solo un guante tendría dedos.', 'Then only one glove would have fingers.'), t('Es geht nichts weg.', 'No se va nada.', 'Nothing goes away.'), null, t('Es wird nichts aufgeteilt.', 'No se reparte nada.', 'Nothing is shared out.')] }),
        wahl(t(r`$15$ Fledermäuse schlafen in der Höhle. $7$ fliegen hinaus. Wie viele bleiben drin? $15\;\square\;7$`, r`$15$ murciélagos duermen en la cueva. $7$ salen volando. ¿Cuántos quedan dentro? $15\;\square\;7$`, r`$15$ bats are asleep in the cave. $7$ fly out. How many stay inside? $15\;\square\;7$`), ZEICHEN, 1, () => [15 + 7, 15 - 7, 15 * 7, 15 / 7].indexOf(8), { warum: [t('Es kommen keine dazu.', 'No llega ninguno más.', 'No more come in.'), null, t('Es sind nicht immer gleich viele.', 'No son siempre la misma cantidad.', 'There are not always equally many.'), t('Es wird nichts gleich aufgeteilt.', 'No se reparte en partes iguales.', 'Nothing is shared equally.')] }),
        wahl(t(r`$18$ Löffel werden gebündelt, immer $3$ in ein Bündel. Wie viele Bündel werden es? $18\;\square\;3$`, r`$18$ cucharas se atan en grupos de $3$. ¿Cuántos grupos salen? $18\;\square\;3$`, r`$18$ spoons are tied into bundles of $3$. How many bundles are there? $18\;\square\;3$`), ZEICHEN, 3, () => { let n = 0; for (let x = 18; x > 0; x -= 3) n++; return [18 + 3, 18 - 3, 18 * 3, 18 / 3].indexOf(n); }, { warum: [t('Es kommen keine Löffel dazu.', 'No llegan más cucharas.', 'No more spoons are added.'), t(r`Dann wäre nur ein Bündel weg.`, r`Así quitas solo un grupo.`, r`That takes away just one bundle.`), t(r`Es sind schon alle $18$ Löffel da.`, r`Ya están las $18$ cucharas.`, r`All $18$ spoons are already there.`), null] }),
        zahl(t('Wie viele Bündel Löffel werden es?', '¿Cuántos grupos de cucharas salen?', 'How many bundles of spoons are there?'), 6, () => { let n = 0; for (let x = 18; x > 0; x -= 3) n++; return n; }, { fallen: [[15, t('Rechne geteilt, nicht minus.', 'Divide, no restes.', 'Divide, do not subtract.'), () => 18 - 3], [21, t('Rechne geteilt, nicht plus.', 'Divide, no sumes.', 'Divide, do not add.'), () => 18 + 3], [5, t(r`$5$ Bündel sind erst $15$ Löffel.`, r`$5$ grupos son solo $15$ cucharas.`, r`$5$ bundles are only $15$ spoons.`), () => 15 / 3]] }),
      ],
      tipp: t('Kommt etwas dazu? Geht etwas weg? Ist es immer gleich viel? Wird aufgeteilt?', '¿Llega algo? ¿Se va algo? ¿Es siempre la misma cantidad? ¿Se reparte?', 'Is something added? Does something go away? Is it always the same amount? Is it shared out?'),
      schritte: [
        s(t('Handschuhe', 'Guantes', 'Gloves'), t('Immer gleich viele Finger:', 'Siempre la misma cantidad de dedos:', 'Always the same number of fingers:'), r`$$4\mal5=20$$`),
        s(t('Fledermäuse', 'Murciélagos', 'Bats'), t('Sie fliegen weg:', 'Se van:', 'They go away:'), r`$$15-7=8$$`),
        s(t('Löffel', 'Cucharas', 'Spoons'), t('Es wird gleich aufgeteilt:', 'Se reparte en partes iguales:', 'They are shared equally:'), r`$$18\geteilt3=6$$`),
      ] },
    { id: 'im-baumhaus', niveau: 2, punkte: 3, rechner: false,
      titel: t('Im Baumhaus', 'En la casa del árbol', 'In the tree house'),
      aufgabe: [t(r`Eine Leiter mit $9$ Sprossen führt ins Baumhaus. $6$ Kinder sind schon oben. $5$ Kinder klettern noch hinauf. Jedes Kind bekommt $2$ Kissen.`, r`Una escalera de $9$ peldaños sube a la casa del árbol. $6$ niños ya están arriba. Suben $5$ niños más. Cada niño recibe $2$ cojines.`, r`A ladder with $9$ rungs leads up to the tree house. $6$ children are already up there. $5$ more children climb up. Each child gets $2$ cushions.`)],
      felder: [
        zahl(t('Wie viele Kinder sind am Ende oben?', '¿Cuántos niños hay arriba al final?', 'How many children are up there in the end?'), 11, () => 6 + 5, { fallen: [[20, t('Die Sprossen sind keine Kinder.', 'Los peldaños no son niños.', 'The rungs are not children.'), () => 9 + 6 + 5], [1, t('Es klettern Kinder dazu. Rechne plus.', 'Suben más niños. Suma.', 'More children climb up. Add.'), () => 6 - 5], [13, t('Die Kissen zählen hier nicht.', 'Los cojines no cuentan aquí.', 'The cushions do not count here.'), () => 6 + 5 + 2]] }),
        zahl(t('Wie viele Kissen brauchen sie zusammen?', '¿Cuántos cojines necesitan en total?', 'How many cushions do they need altogether?'), 22, () => { let n = 0; for (let k = 0; k < 6 + 5; k++) n += 2; return n; }, { fallen: [[13, t(r`Jedes Kind bekommt $2$. Rechne mal, nicht plus.`, r`Cada niño recibe $2$. Multiplica, no sumes.`, r`Each child gets $2$. Multiply, do not add.`), () => 11 + 2], [12, t('Zähle auch die Kinder, die noch hinaufklettern.', 'Cuenta también a los niños que suben después.', 'Count the children who climb up later too.'), () => 6 * 2], [10, t('Zähle auch die Kinder, die schon oben sind.', 'Cuenta también a los niños que ya están arriba.', 'Count the children who are already up there too.'), () => 5 * 2]] }),
        zahl(t('Welche Zahl aus der Geschichte hast du nicht gebraucht?', '¿Qué número de la historia no necesitaste?', 'Which number in the story did you not need?'), 9, () => [9, 6, 5, 2].find((x) => ![6, 5, 2].includes(x)), { fallen: [[6, t('Die brauchst du für die Kinder.', 'Ese lo necesitas para los niños.', 'You need that for the children.')], [5, t('Die brauchst du für die Kinder.', 'Ese lo necesitas para los niños.', 'You need that for the children.')], [2, t('Die brauchst du für die Kissen.', 'Ese lo necesitas para los cojines.', 'You need that for the cushions.')]] }),
      ],
      tipp: t('Lies die Frage. Suche dann nur die Zahlen, die dazu passen.', 'Lee la pregunta. Después busca solo los números que sirven.', 'Read the question. Then look only for the numbers that fit.'),
      schritte: [
        s(t('Die Kinder', 'Los niños', 'The children'), r`$$6+5=11$$`),
        s(t('Die Kissen', 'Los cojines', 'The cushions'), r`$$11\mal2=22$$`),
        s(t('Übrig', 'Lo que sobra', 'Not needed'), t(r`Die $9$ Sprossen brauchst du für keine Frage.`, r`Los $9$ peldaños no sirven para ninguna pregunta.`, r`You do not need the $9$ rungs for any question.`)),
      ] },
    { id: 'seil-huepfen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Wer springt öfter?', '¿Quién salta más veces?', 'Who does more skips?'),
      aufgabe: [t(r`Anton macht $43$ Sprünge mit dem Seil. Er schafft $8$ Sprünge mehr als Mila.`, r`Anton da $43$ saltos con la cuerda. Da $8$ saltos más que Mila.`, r`Anton does $43$ skips with his rope. He does $8$ skips more than Mila.`), { figur: balken, alt: t('Zwei Balken. Bei Anton steht 43. Der Balken von Mila ist um 8 kürzer. Darin steht ein Fragezeichen.', 'Dos barras. En la de Anton dice 43. La barra de Mila es 8 más corta. Dentro hay un signo de pregunta.', 'Two bars. Anton’s shows 43. Mila’s bar is 8 shorter. There is a question mark in it.') }],
      felder: [
        zahl(t('Wie viele Sprünge macht Mila?', '¿Cuántos saltos da Mila?', 'How many skips does Mila do?'), 35, () => 43 - 10 + 2, { fallen: [[51, t('Anton macht mehr Sprünge. Mila macht also weniger.', 'Anton salta más. O sea, Mila salta menos.', 'Anton skips more. So Mila skips less.'), () => ANTON + MEHR], [45, t(r`Prüfe: $45$ ist sogar mehr als $43$.`, r`Comprueba: $45$ es más que $43$.`, r`Check: $45$ is even more than $43$.`), () => 53 - 8], [33, t(r`Du hast $10$ weggenommen. Das sind $2$ zu viel.`, r`Quitaste $10$. Son $2$ de más.`, r`You took away $10$. That is $2$ too many.`), () => 43 - 10]] }),
        zahl(t('Wie viele Sprünge machen beide zusammen?', '¿Cuántos saltos dan los dos juntos?', 'How many skips do they do altogether?'), 78, () => ANTON + ANTON - MEHR, { fallen: [[51, t(r`Die $8$ ist nur der Unterschied. Nimm die Sprünge von Mila.`, r`El $8$ es solo la diferencia. Usa los saltos de Mila.`, r`$8$ is only the difference. Use Mila’s number.`), () => 43 + 8], [68, t(r`Prüfe die Zehner: $40+30$.`, r`Revisa las decenas: $40+30$.`, r`Check the tens: $40+30$.`), () => 78 - 10]] }),
        zahl(t(r`Mila möchte $50$ Sprünge schaffen. Wie viele fehlen ihr noch?`, r`Mila quiere llegar a $50$ saltos. ¿Cuántos le faltan?`, r`Mila wants to reach $50$ skips. How many more does she need?`), 15, () => { let n = 0; for (let x = 43 - 8; x < 50; x++) n++; return n; }, { fallen: [[7, t('So viele fehlen Anton.', 'Esos le faltan a Anton.', 'That is how many Anton needs.'), () => 50 - ANTON], [35, t('So viele hat sie schon.', 'Esos ya los tiene.', 'That is how many she already has.'), () => 43 - 8]] }),
      ],
      tipp: t('Schau auf die Balken. Wer hat den längeren?', 'Mira las barras. ¿De quién es la más larga?', 'Look at the bars. Whose is longer?'),
      schritte: [
        s(t('Milas Sprünge', 'Los saltos de Mila', 'Mila’s skips'), r`$$43-8=35$$`),
        s(t('Zusammen', 'Los dos juntos', 'Altogether'), r`$$43+35=78$$`),
        s(t(r`Bis $50$`, r`Hasta $50$`, r`Up to $50$`), r`$$50-35=15$$`),
      ] },
    { id: 'das-seeungeheuer', niveau: 2, punkte: 4, rechner: false,
      titel: t('Das Seeungeheuer', 'El monstruo del lago', 'The lake monster'),
      aufgabe: [t(r`Das Seeungeheuer hat $5$ Arme. Auf jedem Arm stecken $7$ goldene Ringe.`, r`El monstruo del lago tiene $5$ brazos. En cada brazo lleva $7$ anillos de oro.`, r`The lake monster has $5$ arms. There are $7$ gold rings on each arm.`), { figur: monster(5, 7), alt: t('Ein rundes Ungeheuer mit 5 Armen. Auf jedem Arm sind 7 Punkte für die Ringe.', 'Un monstruo redondo con 5 brazos. En cada brazo hay 7 puntos que son los anillos.', 'A round monster with 5 arms. There are 7 dots on each arm for the rings.') }],
      felder: [
        zahl(t('Wie viele Ringe sind das?', '¿Cuántos anillos son?', 'How many rings is that?'), 35, () => 7 + 7 + 7 + 7 + 7, { fallen: [[12, t('Auf jedem Arm sind gleich viele. Rechne mal.', 'En cada brazo hay la misma cantidad. Multiplica.', 'There are equally many on each arm. Multiply.'), () => 5 + 7], [28, t(r`Das sind erst $4$ Arme.`, r`Eso son solo $4$ brazos.`, r`That is only $4$ arms.`), () => 4 * 7], [30, t(r`Auf jedem Arm sind $7$ Ringe, nicht $6$.`, r`En cada brazo hay $7$ anillos, no $6$.`, r`There are $7$ rings on each arm, not $6$.`), () => 5 * 6]] }),
        zahl(t(r`Beim Winken fallen $6$ Ringe ins Wasser. Wie viele trägt es noch?`, r`Al saludar se le caen $6$ anillos al agua. ¿Cuántos lleva todavía?`, r`While it is waving, $6$ rings fall into the water. How many does it still wear?`), 29, () => 5 * 7 - 6, { fallen: [[41, t('Die Ringe sind weg. Rechne minus.', 'Los anillos se perdieron. Resta.', 'The rings are gone. Subtract.'), () => 35 + 6], [31, t(r`Prüfe mit plus: $31+6$ ist mehr als $35$.`, r`Comprueba sumando: $31+6$ es más de $35$.`, r`Check by adding: $31+6$ is more than $35$.`), () => 30 + 6 - 5]] }),
        zahl(t(r`Sein Bruder trägt $49$ Ringe, auch $7$ auf jedem Arm. Wie viele Arme hat er?`, r`Su hermano lleva $49$ anillos, también $7$ en cada brazo. ¿Cuántos brazos tiene?`, r`Its brother wears $49$ rings, also $7$ on each arm. How many arms does it have?`), 7, () => { let n = 0; for (let x = 49; x > 0; x -= 7) n++; return n; }, { fallen: [[42, t('Rechne geteilt, nicht minus.', 'Divide, no restes.', 'Divide, do not subtract.'), () => 49 - 7], [5, t(r`Das sind nur $35$ Ringe.`, r`Eso son solo $35$ anillos.`, r`That is only $35$ rings.`), () => 35 / 7], [6, t(r`$6\mal7$ sind erst $42$.`, r`$6\mal7$ son solo $42$.`, r`$6\mal7$ is only $42$.`), () => 42 / 7]] }),
      ],
      tipp: t(r`Zähle in Siebenerschritten: $7$, $14$, $21$, …`, r`Cuenta de siete en siete: $7$, $14$, $21$, …`, r`Count in sevens: $7$, $14$, $21$, …`),
      schritte: [
        s(t('Alle Ringe', 'Todos los anillos', 'All the rings'), r`$$5\mal7=35$$`),
        s(t('Nach dem Winken', 'Después de saludar', 'After waving'), r`$$35-6=29$$`),
        s(t('Der Bruder', 'El hermano', 'The brother'), r`$$49\geteilt7=7$$`),
      ] },
    { id: 'kamele-in-der-wueste', niveau: 3, punkte: 4, rechner: false,
      titel: t('Kamele in der Wüste', 'Camellos en el desierto', 'Camels in the desert'),
      aufgabe: [t(r`$15$ Kamele gehen hintereinander durch die Wüste. Nala ist das siebte Kamel.`, r`$15$ camellos caminan en fila por el desierto. Nala es el séptimo camello.`, r`$15$ camels walk through the desert in a line. Nala is the seventh camel.`)],
      felder: [
        zahl(t('Wie viele Kamele gehen vor Nala?', '¿Cuántos camellos van delante de Nala?', 'How many camels are in front of Nala?'), 6, () => karawane.indexOf('N'), { fallen: [[7, t('Nala geht nicht vor sich selbst.', 'Nala no va delante de sí misma.', 'Nala is not in front of herself.'), () => VOR + 1], [8, t('So viele gehen hinter Nala.', 'Esos van detrás de Nala.', 'That is how many are behind Nala.'), () => HINTER]] }),
        zahl(t('Wie viele Kamele gehen hinter Nala?', '¿Cuántos camellos van detrás de Nala?', 'How many camels are behind Nala?'), 8, () => karawane.length - karawane.indexOf('N') - 1, { fallen: [[9, t('Nala selbst zählt nicht mit.', 'Nala misma no cuenta.', 'Nala herself does not count.'), () => 15 - 6], [6, t('So viele gehen vor Nala.', 'Esos van delante de Nala.', 'That is how many are in front of Nala.'), () => VOR], [7, t(r`Zähle ab dem achten Kamel: $8$, $9$, $10$, … bis $15$.`, r`Cuenta desde el octavo camello: $8$, $9$, $10$, … hasta $15$.`, r`Count from the eighth camel: $8$, $9$, $10$, … up to $15$.`), () => HINTER - 1]] }),
        zahl(t(r`Nala ist müde. Die $2$ Kamele direkt hinter ihr gehen an ihr vorbei. Das wievielte Kamel ist sie nun?`, r`Nala está cansada. Los $2$ camellos que van justo detrás la adelantan. ¿Qué lugar tiene ahora?`, r`Nala is tired. The $2$ camels right behind her walk past her. What number in the line is she now?`), 9, () => { const l = [...karawane], i = l.indexOf('N'); l.splice(i, 1); l.splice(i + 2, 0, 'N'); return l.indexOf('N') + 1; }, { fallen: [[8, t('So viele Kamele gehen jetzt vor ihr. Danach kommt Nala.', 'Esos camellos van ahora delante. Después viene Nala.', 'That is how many are in front of her now. Then comes Nala.'), () => VOR + 2], [5, t('Nala kommt weiter nach hinten, nicht nach vorn.', 'Nala queda más atrás, no más adelante.', 'Nala moves further back, not further forward.'), () => VOR + 1 - 2], [7, t('Das war ihr Platz am Anfang.', 'Ese era su lugar al inicio.', 'That was her place at the start.'), () => VOR + 1]] }),
      ],
      tipp: t('Male die Reihe mit Kreisen. Mach Nala bunt.', 'Dibuja la fila con círculos. Pinta a Nala de un color.', 'Draw the line with circles. Colour Nala in.'),
      schritte: [
        s(t('Vor Nala', 'Delante de Nala', 'In front of Nala'), { figur: bild(karawane), alt: t('Eine Reihe aus 15 Kreisen. Der siebte ist gefärbt: Das ist Nala.', 'Una fila de 15 círculos. El séptimo tiene color: es Nala.', 'A row of 15 circles. The seventh is coloured: that is Nala.') }, r`$$7-1=6$$`),
        s(t('Hinter Nala', 'Detrás de Nala', 'Behind Nala'), r`$$15-7=8$$`),
        s(t('Zwei Kamele gehen vorbei', 'Pasan dos camellos', 'Two camels walk past'), t(r`Jetzt gehen $6+2=8$ Kamele vor Nala. Sie ist das $9$. Kamel.`, r`Ahora van $6+2=8$ camellos delante de Nala. Ella es la número $9$.`, r`Now there are $6+2=8$ camels in front of Nala. She is number $9$.`)),
      ] },
  ],
};
