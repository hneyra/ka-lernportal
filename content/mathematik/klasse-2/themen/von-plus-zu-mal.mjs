import { t, r, s, zahl, wahl, feld, rahmen, tuerme, kasten, rand, strecke } from '../../../helfer.mjs';

/** Der unabhängige Rechenweg: mal als wiederholtes Plus */
const mal = (a, b) => Array(a).fill(b).reduce((x, y) => x + y, 0);
/** Drachen am Himmel, jeder mit k Schleifen am Schwanz */
const drachen = (n, k) => ({ x: [-0.1, 2 * n + 0.1], y: [-3.7, 1.1],
  flaechen: Array.from({ length: n }, (_, i) => ({ ecken: [[2 * i + 1, 1], [2 * i + 1.65, 0.2], [2 * i + 1, -1], [2 * i + 0.35, 0.2]], stil: i % 2 ? 'sek' : undefined })),
  strecken: Array.from({ length: n }, (_, i) => { const x = 2 * i + 1; return [...rand([[x, 1], [x + 0.65, 0.2], [x, -1], [x - 0.65, 0.2]], 'achse'), strecke([x, 1], [x, -3.5], 'achse'), strecke([x - 0.65, 0.2], [x + 0.65, 0.2], 'achse')]; }).flat(),
  punkte: Array.from({ length: n * k }, (_, i) => ({ p: [2 * Math.floor(i / k) + 1, -1.5 - 0.6 * (i % k)], voll: true })) });
/** Punktefeld, unten rechts verdeckt ein Tuch z Reihen und s Spalten */
const tuch = (reihen, spalten, z, sp) => { const e = kasten(spalten - sp, -reihen - 0.05, spalten + 0.15, -reihen + z);
  return { x: [-3, spalten + 3], y: [-reihen - 0.2, 0.1], flaechen: [{ ecken: e, stil: 'sek' }], strecken: rand(e, 'achse'), punkte: Array.from({ length: reihen * spalten }, (_, i) => [i % spalten, Math.floor(i / spalten)]).filter(([x, y]) => x < spalten - sp || y < reihen - z).map(([x, y]) => ({ p: [x + 0.5, -y - 0.5], voll: true })) }; };
const T = tuch(4, 6, 2, 4);

export default {
  id: 'von-plus-zu-mal', reihe: 60, bereich: 'mal-geteilt', farbe: 'ocker', vorher: ['plus-und-minus-ohne-uebergang'],
  slug: t('von-plus-zu-mal', 'de-sumar-a-multiplicar', 'from-plus-to-times'),
  titel: t('Von Plus zu Mal', 'De sumar a multiplicar', 'From plus to times'),
  kurz: t('Immer gleich viele: Aus einer langen Plusaufgabe wird eine kurze Malaufgabe.', 'Siempre la misma cantidad: una suma larga se vuelve una multiplicación corta.', 'Always the same number: a long plus sum becomes a short times sum.'),
  suche: t(
    'mal malnehmen multiplizieren Malaufgabe Plusaufgabe wiederholte Addition gleiche Gruppen Punktefeld Tauschaufgabe Grundschule',
    'por multiplicar multiplicación suma repetida grupos iguales puntos filas cambiar el orden primaria',
    'times multiply multiplication repeated addition equal groups array dots rows swap primary school',
  ),
  merke: [
    { titel: t('Immer gleich viele', 'Siempre la misma cantidad', 'Always the same number'), text: [
      rahmen(3, 7),
      t(r`Das sind $3$ Rahmen. In jedem sind $7$ Punkte.`, r`Son $3$ marcos. En cada uno hay $7$ puntos.`, r`There are $3$ frames. Each one has $7$ dots.`),
      r`$$7+7+7=21$$`,
      t(r`Kürzer: $3$-mal die $7$.`, r`Más corto: $3$ veces $7$.`, r`Shorter: $3$ times $7$.`),
      r`$$3\mal7=21$$`,
    ] },
    { titel: t('Reihen aus Punkten', 'Filas de puntos', 'Rows of dots'), text: [
      feld(2, 7),
      t(r`$2$ Reihen mit je $7$ Punkten:`, r`$2$ filas con $7$ puntos cada una:`, r`$2$ rows with $7$ dots each:`),
      r`$$2\mal7=14$$`,
      t('Dreh das Bild. Es bleiben gleich viele Punkte:', 'Gira el dibujo. Hay los mismos puntos:', 'Turn the picture. There are still as many dots:'),
      r`$$7\mal2=14$$`,
    ] },
    { titel: t(r`Mal $1$ und mal $0$`, r`Por $1$ y por $0$`, r`Times $1$ and times $0$`), text: [
      t(r`Ein Korb mit $6$ Nüssen: $1\mal6=6$.`, r`Una cesta con $6$ nueces: $1\mal6=6$.`, r`One basket with $6$ nuts: $1\mal6=6$.`),
      t(r`Kein Korb, keine Nüsse: $0\mal6=0$.`, r`Ninguna cesta, ninguna nuez: $0\mal6=0$.`, r`No basket, no nuts: $0\mal6=0$.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Am See stehen $6$ Zelte. In jedem Zelt schlafen $2$ Kinder.`, r`Junto al lago hay $6$ carpas. En cada carpa duermen $2$ niños.`, r`There are $6$ tents by the lake. $2$ children sleep in each tent.`), rahmen(6, 2), t('Wie viele Kinder sind das zusammen?', '¿Cuántos niños son en total?', 'How many children is that altogether?')],
    schritte: [
      s(t('Als Plusaufgabe', 'Como suma', 'As a plus sum'), r`$$2+2+2+2+2+2=12$$`),
      s(t('Als Malaufgabe', 'Como multiplicación', 'As a times sum'), t(r`$6$ Zelte, immer $2$ Kinder:`, r`$6$ carpas, siempre $2$ niños:`, r`$6$ tents, always $2$ children:`), r`$$6\mal2=12$$`),
    ],
    antwort: t(r`Es sind $12$ Kinder.`, r`Son $12$ niños.`, r`There are $12$ children.`),
  },
  fehler: [
    { titel: t('Mal ist nicht plus', 'Multiplicar no es sumar', 'Times is not plus'), text: [
      t(r`$6\mal2$ ist nicht $8$. Es sind $6$ Gruppen mit je $2$.`, r`$6\mal2$ no es $8$. Son $6$ grupos de $2$.`, r`$6\mal2$ is not $8$. It is $6$ groups of $2$.`)] },
    { titel: t('Nicht überall gleich viele', 'No hay lo mismo en todas partes', 'Not the same everywhere'), text: [
      t(r`$3+3+5$: Diese Gruppen sind nicht gleich.`, r`$3+3+5$: estos grupos no son iguales.`, r`$3+3+5$: these groups are not equal.`),
      t('Mal geht nur mit gleichen Gruppen.', 'Solo se multiplica con grupos iguales.', 'Times only works with equal groups.')] },
  ],
  aufgaben: [
    { id: 'gleiche-rahmen', niveau: 1, punkte: 3, rechner: false,
      titel: t('Gleiche Rahmen', 'Marcos iguales', 'Equal frames'),
      aufgabe: [t('Schau dir die Rahmen an.', 'Mira los marcos.', 'Look at the frames.'), rahmen(6, 4)],
      felder: [
        zahl(t('Wie viele Rahmen sind es?', '¿Cuántos marcos hay?', 'How many frames are there?'), 6, () => 24 / 4, { fallen: [[4, t('So viele Punkte sind in einem Rahmen.', 'Esos son los puntos de un marco.', 'That is the number of dots in one frame.')], [3, t('Unten sind auch noch Rahmen.', 'Abajo hay más marcos.', 'There are more frames below.')]] }),
        zahl(t('Wie viele Punkte sind in jedem Rahmen?', '¿Cuántos puntos hay en cada marco?', 'How many dots are in each frame?'), 4, () => rahmen(6, 4).figur.punkte.length / 6, { fallen: [[6, t('So viele Rahmen sind es.', 'Esos son los marcos.', 'That is the number of frames.')], [24, t('Zähle nur einen Rahmen.', 'Cuenta solo un marco.', 'Count just one frame.'), () => mal(6, 4)]] }),
        zahl(r`$6\mal4=$`, 24, () => mal(6, 4), { fallen: [[10, t('Das ist plus. Zähle alle Punkte.', 'Eso es una suma. Cuenta todos los puntos.', 'That is plus. Count all the dots.'), () => 6 + 4], [20, t('Ein Rahmen fehlt noch.', 'Falta un marco.', 'One frame is missing.'), () => mal(5, 4)]] }),
      ],
      tipp: t(r`Zähle in Schritten: $4$, $8$, $12$, …`, r`Cuenta de cuatro en cuatro: $4$, $8$, $12$, …`, r`Count in steps: $4$, $8$, $12$, …`),
      schritte: [
        s(t('Rahmen', 'Marcos', 'Frames'), t(r`Oben sind $3$ Rahmen, unten auch. Das sind $6$.`, r`Arriba hay $3$ marcos y abajo también. Son $6$.`, r`There are $3$ frames on top and below. That is $6$.`)),
        s(t('Punkte', 'Puntos', 'Dots'), t(r`In jedem Rahmen sind $4$ Punkte.`, r`En cada marco hay $4$ puntos.`, r`There are $4$ dots in each frame.`)),
        s(t('Alle Punkte', 'Todos los puntos', 'All the dots'), r`$$4+4+4+4+4+4=24$$`, r`$$6\mal4=24$$`),
      ] },
    { id: 'lang-und-kurz', niveau: 1, punkte: 3, rechner: false,
      titel: t('Lang und kurz', 'Larga y corta', 'Long and short'),
      aufgabe: [t('Eine lange Plusaufgabe wird mit mal ganz kurz.', 'Una suma larga queda corta al multiplicar.', 'Times makes a long plus sum short.')],
      felder: [
        wahl(t(r`Welche Plusaufgabe hat das gleiche Ergebnis wie $3\mal8$?`, r`¿Qué suma da lo mismo que $3\mal8$?`, r`Which plus sum has the same answer as $3\mal8$?`), ['$3+8$', '$8+8+8$', '$3+3+3$'], 1, () => [3 + 8, mal(3, 8), mal(3, 3)].indexOf(24), { warum: [t('Hier steht jede Zahl nur einmal.', 'Aquí cada número está solo una vez.', 'Each number is only there once.'), null, t(r`Das ist $3\mal3$.`, r`Eso es $3\mal3$.`, r`That is $3\mal3$.`)] }),
        wahl(t(r`Wie schreibst du $7+7+7+7+7$ kurz?`, r`¿Cómo escribes $7+7+7+7+7$ más corto?`, r`How do you write $7+7+7+7+7$ in a short way?`), [r`$7\mal7$`, r`$4\mal7$`, r`$5\mal7$`], 2, () => [mal(7, 7), mal(4, 7), mal(5, 7)].indexOf(7 + 7 + 7 + 7 + 7), { warum: [t(r`Zähle, wie oft die $7$ dasteht.`, r`Cuenta cuántas veces está el $7$.`, r`Count how many times the $7$ is there.`), t('Zähle die Siebener, nicht die Pluszeichen.', 'Cuenta los números, no los signos.', 'Count the sevens, not the plus signs.'), null] }),
        zahl(r`$4+4=\square\mal4$`, 2, () => (4 + 4) / 4, { fallen: [[8, t('Das ist das Ergebnis. Gesucht ist: wie oft?', 'Ese es el resultado. Se busca cuántas veces.', 'That is the answer. The question is: how many times?'), () => 4 + 4], [1, t('Zähle die Vierer, nicht das Pluszeichen.', 'Cuenta los números, no el signo.', 'Count the fours, not the plus sign.')]] }),
      ],
      tipp: t('Wie oft steht die gleiche Zahl da?', '¿Cuántas veces está el mismo número?', 'How many times is the same number there?'),
      schritte: [
        s(r`$3\mal8$`, t(r`Das heißt: $3$-mal die $8$.`, r`Es decir: $3$ veces $8$.`, r`That means: $3$ lots of $8$.`), r`$$8+8+8=24$$`),
        s('$7+7+7+7+7$', t(r`Die $7$ steht $5$-mal da.`, r`El $7$ está $5$ veces.`, r`The $7$ is there $5$ times.`), r`$$5\mal7=35$$`),
        s('$4+4$', t(r`Die $4$ steht $2$-mal da.`, r`El $4$ está $2$ veces.`, r`The $4$ is there $2$ times.`), r`$$2\mal4=8$$`),
      ] },
    { id: 'gedrehtes-feld', niveau: 2, punkte: 3, rechner: false,
      titel: t('Das gedrehte Feld', 'El dibujo girado', 'The turned picture'),
      aufgabe: [t('Pia legt Steine in Reihen:', 'Pia pone piedras en filas:', 'Pia puts stones in rows:'), feld(2, 8)],
      felder: [
        zahl(t('Wie viele Steine sind es?', '¿Cuántas piedras hay?', 'How many stones are there?'), 16, () => feld(2, 8).figur.punkte.length, { fallen: [[10, t(r`Das ist $2+8$. Es sind $2$ Reihen mit je $8$.`, r`Eso es $2+8$. Son $2$ filas de $8$.`, r`That is $2+8$. There are $2$ rows of $8$.`), () => 2 + 8]] }),
        zahl(t(r`Pia legt die gleichen Steine in $8$ Reihen. Alle Reihen sind gleich lang. Wie viele liegen in jeder Reihe?`, r`Pia pone las mismas piedras en $8$ filas iguales. ¿Cuántas hay en cada fila?`, r`Pia puts the same stones in $8$ equal rows. How many are in each row?`), 2, () => [1, 2, 3, 4].find((x) => mal(8, x) === 16), { fallen: [[8, t('So viele Reihen sind es.', 'Esas son las filas.', 'That is the number of rows.')]] }),
        zahl(t(r`Dann kommt noch eine Reihe mit $2$ Steinen dazu. Wie viel ist $9\mal2$?`, r`Después llega otra fila de $2$ piedras. ¿Cuánto es $9\mal2$?`, r`Then another row of $2$ stones is added. How much is $9\mal2$?`), 18, () => mal(9, 2), { fallen: [[17, t(r`Es kommen $2$ Steine dazu, nicht nur $1$.`, r`Llegan $2$ piedras, no solo $1$.`, r`$2$ stones are added, not just $1$.`), () => 16 + 1], [11, t('Das ist plus. Hier steht mal.', 'Eso es una suma. Aquí se multiplica.', 'That is plus. This is times.'), () => 9 + 2]] }),
      ],
      tipp: t('Beim Drehen kommt kein Stein dazu und keiner weg.', 'Al girar no llega ni se va ninguna piedra.', 'Turning does not add or remove any stones.'),
      schritte: [
        s(t('Zwei Reihen', 'Dos filas', 'Two rows'), r`$$2\mal8=8+8=16$$`),
        s(t('Acht Reihen', 'Ocho filas', 'Eight rows'), feld(8, 2), r`$$8\mal2=16$$`),
        s(t('Neun Reihen', 'Nueve filas', 'Nine rows'), r`$$16+2=18$$`, r`$$9\mal2=18$$`),
      ] },
    { id: 'drachen', niveau: 2, punkte: 3, rechner: false,
      titel: t('Drachen am Himmel', 'Cometas en el cielo', 'Kites in the sky'),
      aufgabe: [t(r`Jeder Drachen hat $4$ Schleifen am Schwanz.`, r`Cada cometa tiene $4$ lazos en la cola.`, r`Every kite has $4$ bows on its tail.`), { figur: drachen(5, 4), alt: t('5 Drachen. Jeder hat 4 Schleifen am Schwanz.', '5 cometas. Cada una tiene 4 lazos en la cola.', '5 kites. Each one has 4 bows on its tail.') }],
      felder: [
        zahl(t('Wie viele Schleifen sind es zusammen?', '¿Cuántos lazos hay en total?', 'How many bows are there altogether?'), 20, () => drachen(5, 4).punkte.length, { fallen: [[9, t('Du hast Drachen und Schleifen zusammengezählt.', 'Sumaste cometas y lazos.', 'You added kites and bows.'), () => 5 + 4]] }),
        zahl(t('Ein Drachen landet. Wie viele Schleifen sind noch in der Luft?', 'Una cometa aterriza. ¿Cuántos lazos quedan en el aire?', 'One kite lands. How many bows are still in the air?'), 16, () => mal(4, 4), { fallen: [[19, t(r`Mit dem Drachen landen $4$ Schleifen.`, r`Con la cometa aterrizan $4$ lazos.`, r`$4$ bows land with the kite.`), () => 20 - 1], [4, t('So viele Drachen sind noch oben. Zähle ihre Schleifen.', 'Esas cometas quedan arriba. Cuenta sus lazos.', 'That many kites are still up. Count their bows.'), () => 5 - 1]] }),
        zahl(t(r`Wie viele Drachen haben zusammen $12$ Schleifen?`, r`¿Cuántas cometas tienen juntas $12$ lazos?`, r`How many kites have $12$ bows altogether?`), 3, () => [1, 2, 3, 4, 5].find((x) => mal(x, 4) === 12), { fallen: [[8, t(r`Rechne nicht minus. Wie oft passt die $4$ in die $12$?`, r`No restes. ¿Cuántas veces cabe el $4$ en $12$?`, r`Do not subtract. How many times does $4$ go into $12$?`), () => 12 - 4], [48, t(r`Alle Schleifen zusammen sind nur $12$.`, r`Todos los lazos juntos son solo $12$.`, r`There are only $12$ bows altogether.`), () => mal(12, 4)]] }),
      ],
      tipp: t(r`Zähle von Drachen zu Drachen: $4$, $8$, $12$, …`, r`Cuenta de cometa en cometa: $4$, $8$, $12$, …`, r`Count from kite to kite: $4$, $8$, $12$, …`),
      schritte: [
        s(t('Fünf Drachen', 'Cinco cometas', 'Five kites'), r`$$5\mal4=20$$`),
        s(t('Noch vier Drachen', 'Quedan cuatro cometas', 'Four kites left'), r`$$20-4=16$$`, r`$$4\mal4=16$$`),
        s(t(r`$12$ Schleifen`, r`$12$ lazos`, r`$12$ bows`), r`$$4+4+4=12$$`, t(r`Das sind $3$ Drachen.`, r`Son $3$ cometas.`, r`That is $3$ kites.`)),
      ] },
    { id: 'tuch-auf-dem-feld', niveau: 2, punkte: 4, rechner: false,
      titel: t('Ein Tuch auf dem Feld', 'Un paño sobre los puntos', 'A cloth on the dots'),
      aufgabe: [t('Hier liegen Punkte in gleichen Reihen. Ein Tuch deckt einige zu.', 'Aquí hay puntos en filas iguales. Un paño tapa algunos.', 'Here are dots in equal rows. A cloth covers some of them.'), { figur: T, alt: t('4 gleiche Reihen aus Punkten. In den oberen 2 Reihen siehst du je 6 Punkte. In den unteren 2 Reihen siehst du je 2 Punkte, rechts daneben liegt das Tuch.', '4 filas iguales de puntos. En las 2 filas de arriba se ven 6 puntos en cada una. En las 2 de abajo se ven 2 puntos en cada una y a la derecha está el paño.', '4 equal rows of dots. In the top 2 rows you can see 6 dots each. In the bottom 2 rows you can see 2 dots each, with the cloth to the right.') }],
      felder: [
        zahl(t('Wie viele Punkte hat jede Reihe ohne das Tuch?', '¿Cuántos puntos tiene cada fila sin el paño?', 'How many dots does each row have without the cloth?'), 6, () => T.punkte.filter((q) => q.p[1] === -0.5).length, { fallen: [[2, t('Unter dem Tuch geht die Reihe weiter.', 'La fila sigue debajo del paño.', 'The row goes on under the cloth.')]] }),
        zahl(t('Wie viele Punkte sind es zusammen, mit den versteckten?', '¿Cuántos puntos hay en total, con los escondidos?', 'How many dots are there altogether, with the hidden ones?'), 24, () => mal(4, 6), { fallen: [[16, t('So viele siehst du. Die versteckten fehlen.', 'Esos se ven. Faltan los escondidos.', 'That is how many you see. The hidden ones are missing.'), () => T.punkte.length], [10, t('Das ist plus. Rechne mal.', 'Eso es una suma. Multiplica.', 'That is plus. Use times.'), () => 4 + 6]] }),
        zahl(t('Wie viele Punkte liegen unter dem Tuch?', '¿Cuántos puntos hay debajo del paño?', 'How many dots are under the cloth?'), 8, () => mal(4, 6) - T.punkte.length, { fallen: [[4, t(r`Das Tuch liegt auf $2$ Reihen.`, r`El paño está sobre $2$ filas.`, r`The cloth lies on $2$ rows.`), () => 8 / 2], [16, t('Diese Punkte siehst du.', 'Esos puntos se ven.', 'Those are the dots you can see.')]] }),
      ],
      tipp: t('Oben siehst du ganze Reihen. Unten sind sie genauso lang.', 'Arriba ves filas enteras. Las de abajo son igual de largas.', 'The top rows are complete. The bottom rows are just as long.'),
      schritte: [
        s(t('Eine Reihe', 'Una fila', 'One row'), t(r`Oben liegen $6$ Punkte in jeder Reihe.`, r`Arriba hay $6$ puntos en cada fila.`, r`The top rows have $6$ dots each.`)),
        s(t('Alle Punkte', 'Todos los puntos', 'All the dots'), r`$$4\mal6=24$$`),
        s(t('Unter dem Tuch', 'Debajo del paño', 'Under the cloth'), t(r`In $2$ Reihen fehlen je $4$ Punkte.`, r`En $2$ filas faltan $4$ puntos en cada una.`, r`In $2$ rows there are $4$ dots missing each.`), r`$$2\mal4=8$$`),
      ] },
    { id: 'gleich-hohe-tuerme', niveau: 3, punkte: 4, rechner: false,
      titel: t('Gleich hohe Türme', 'Torres de igual altura', 'Towers of equal height'),
      aufgabe: [t('Diese Türme sind nicht gleich hoch:', 'Estas torres no son iguales:', 'These towers are not the same height:'), tuerme([3, 4, 5]), t('Nimm Klötze vom hohen Turm. Leg sie auf den kleinen.', 'Quita bloques de la torre alta. Ponlos en la baja.', 'Take blocks from the tall tower. Put them on the short one.')],
      felder: [
        zahl(t('Jetzt sind alle drei gleich hoch. Wie viele Klötze hat jeder Turm?', 'Ahora las tres son iguales. ¿Cuántos bloques tiene cada torre?', 'Now all three are the same height. How many blocks does each tower have?'), 4, () => (3 + 4 + 5) / 3, { fallen: [[5, t('Der hohe Turm gibt einen Klotz ab.', 'La torre alta entrega un bloque.', 'The tall tower gives away a block.')], [12, t('Das sind alle Klötze zusammen.', 'Esos son todos los bloques juntos.', 'That is all the blocks together.'), () => 3 + 4 + 5]] }),
        zahl(r`$3+4+5=\square\mal4$`, 3, () => (3 + 4 + 5) / 4, { fallen: [[12, t('Das ist das Ergebnis. Gesucht ist: wie viele Türme?', 'Ese es el resultado. Se busca cuántas torres.', 'That is the answer. The question is: how many towers?'), () => 3 + 4 + 5]] }),
        zahl(r`$6+7+8+9+10=\square\mal8$`, 5, () => (6 + 7 + 8 + 9 + 10) / 8, { fallen: [[40, t('Das ist das Ergebnis. Gesucht ist: wie viele Türme?', 'Ese es el resultado. Se busca cuántas torres.', 'That is the answer. The question is: how many towers?'), () => 6 + 7 + 8 + 9 + 10], [4, t('Zähle die Zahlen, nicht die Pluszeichen.', 'Cuenta los números, no los signos.', 'Count the numbers, not the plus signs.')]] }),
      ],
      tipp: t(r`Leg einen Klotz von der $5$ auf die $3$.`, r`Pasa un bloque del $5$ al $3$.`, r`Move one block from the $5$ to the $3$.`),
      schritte: [
        s(t('Einen Klotz umlegen', 'Pasar un bloque', 'Move one block'), tuerme([4, 4, 4]), t(r`Jeder Turm hat $4$ Klötze.`, r`Cada torre tiene $4$ bloques.`, r`Each tower has $4$ blocks.`)),
        s(t('Als Malaufgabe', 'Como multiplicación', 'As a times sum'), r`$$3+4+5=12$$`, r`$$3\mal4=12$$`),
        s(t('Fünf Türme', 'Cinco torres', 'Five towers'), t(r`Die $10$ gibt der $6$ zwei Klötze. Die $9$ gibt der $7$ einen Klotz. Dann hat jeder Turm $8$.`, r`El $10$ le da dos bloques al $6$. El $9$ le da un bloque al $7$. Cada torre queda con $8$.`, r`The $10$ gives two blocks to the $6$. The $9$ gives one block to the $7$. Then each tower has $8$.`), r`$$5\mal8=40$$`),
      ] },
  ],
};
