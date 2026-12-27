import { t, r, s, zahl, menge, wahl, stangen, strich, tafel, reihe } from '../../../helfer.mjs';

const z = (n) => Math.floor(n / 10), e = (n) => n % 10;
/** Der unabhängige Rechenweg: Zehner und Einer einzeln. Bricht ab, wenn es doch über den Zehner geht */
const plus = (a, b) => { if (e(a) + e(b) > 9) throw new Error('Zehnerübergang'); return 10 * (z(a) + z(b)) + e(a) + e(b); };
const minus = (a, b) => { if (e(a) < e(b)) throw new Error('Zehnerübergang'); return 10 * (z(a) - z(b)) + e(a) - e(b); };
const KARTEN = [12, 26, 35, 42];
const zwei = (p) => { const l = KARTEN.flatMap((a, i) => KARTEN.slice(i + 1).map((b) => [a, b])).filter(([a, b]) => p(a, b)); if (l.length !== 1) throw new Error('nicht eindeutig'); return l[0]; };
const dreh = (n) => 10 * e(n) + z(n);

export default {
  id: 'plus-und-minus-ohne-uebergang', reihe: 20, bereich: 'plus-minus', farbe: 'gruen', vorher: ['zahlen-bis-100'],
  slug: t('plus-und-minus-ohne-uebergang', 'sumar-y-restar-sin-pasar-la-decena', 'plus-and-minus-without-crossing-ten'),
  titel: t('Plus und Minus ohne Zehnerübergang', 'Sumar y restar sin pasar la decena', 'Plus and minus without crossing a ten'),
  kurz: t('Einer zu Einern, Zehner zu Zehnern: so rechnest du bis 100.', 'Unidades con unidades, decenas con decenas: así calculas hasta 100.', 'Ones with ones, tens with tens: how to work up to 100.'),
  suche: t(
    'plus minus addieren subtrahieren Addition Subtraktion ohne Zehnerübergang bis 100 Zehner Einer Rechenstrich Kopfrechnen Grundschule',
    'más menos sumar restar suma resta sin llevar hasta 100 decenas unidades recta cálculo mental primaria',
    'plus minus add subtract addition subtraction without regrouping to 100 tens ones number line mental maths primary school',
  ),
  merke: [
    { titel: t('Die kleine Aufgabe hilft', 'La cuenta pequeña ayuda', 'The small sum helps'), text: [
      stangen(3, 4),
      t(r`Du rechnest $34+5$. Es kommen nur Einer dazu.`, r`Calculas $34+5$. Solo llegan unidades.`, r`You work out $34+5$. Only ones are added.`),
      r`$$4+5=9$$`, r`$$34+5=39$$`,
      t(r`Die $3$ Zehner bleiben gleich.`, r`Las $3$ decenas no cambian.`, r`The $3$ tens stay the same.`),
    ] },
    { titel: t('Zehner dazu, Zehner weg', 'Más decenas, menos decenas', 'Adding tens, taking tens'), text: [
      tafel(21, 70, { an: [23, 33, 43, 53, 63] }),
      t('Jeder Schritt nach unten ist ein Zehner mehr.', 'Cada paso hacia abajo es una decena más.', 'Each step down is one more ten.'),
      r`$$23+40=63$$`,
      t('Jeder Schritt nach oben ist ein Zehner weniger.', 'Cada paso hacia arriba es una decena menos.', 'Each step up is one ten fewer.'),
      r`$$63-40=23$$`,
    ] },
    { titel: t('Große Zahlen: zwei Sprünge', 'Números grandes: dos saltos', 'Bigger numbers: two jumps'), text: [
      t('Spring zuerst die Zehner. Spring dann die Einer.', 'Salta primero las decenas. Después salta las unidades.', 'Jump the tens first. Then jump the ones.'),
      strich(42, [30, 6]),
      r`$$42+36=78$$`,
      t('Bei Minus springst du zurück.', 'En la resta saltas hacia atrás.', 'For minus you jump back.'),
      strich(87, [-50, -4]),
      r`$$87-54=33$$`,
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Auf dem Teich schwimmen $26$ Papierboote.`, r`En el estanque flotan $26$ barcos de papel.`, r`There are $26$ paper boats on the pond.`), t(r`Es kommen $43$ dazu. Wie viele sind es jetzt?`, r`Llegan $43$ más. ¿Cuántos hay ahora?`, r`$43$ more join them. How many are there now?`)],
    schritte: [
      s(t('Erst die Zehner', 'Primero las decenas', 'Tens first'), r`$$26+40=66$$`),
      s(t('Dann die Einer', 'Después las unidades', 'Then the ones'), r`$$66+3=69$$`),
    ],
    antwort: t(r`Jetzt schwimmen dort $69$ Boote.`, r`Ahora flotan $69$ barcos.`, r`Now there are $69$ boats.`),
  },
  fehler: [
    { titel: t('Zehner und Einer gemischt', 'Mezclar decenas y unidades', 'Mixing tens and ones'), text: [
      t(r`$32+4$ ist $36$, nicht $72$.`, r`$32+4$ es $36$, no $72$.`, r`$32+4$ is $36$, not $72$.`),
      t(r`Die $4$ sind Einer. Sie gehören zu den Einern.`, r`El $4$ son unidades. Va con las unidades.`, r`The $4$ is ones. It goes with the ones.`)] },
    { titel: t('Falsche Richtung', 'Dirección equivocada', 'Wrong direction'), text: [
      t(r`$48-5$ ist $43$, nicht $53$.`, r`$48-5$ es $43$, no $53$.`, r`$48-5$ is $43$, not $53$.`),
      t('Bei Minus wird es weniger.', 'En la resta queda menos.', 'With minus you get less.')] },
  ],
  aufgaben: [
    { id: 'kleine-aufgabe', niveau: 1, punkte: 3, rechner: false,
      titel: t('Klein hilft groß', 'La pequeña ayuda a la grande', 'Small helps big'),
      aufgabe: [t(r`Hier liegt die Zahl $62$.`, r`Aquí está el número $62$.`, r`Here is the number $62$.`), stangen(6, 2)],
      felder: [
        zahl(r`$2+5=$`, 7, () => plus(2, 5), { fallen: [[6, t(r`Zähle ab $3$: $3$, $4$, $5$, $6$, $7$.`, r`Cuenta desde $3$: $3$, $4$, $5$, $6$, $7$.`, r`Count from $3$: $3$, $4$, $5$, $6$, $7$.`)]] }),
        zahl(r`$62+5=$`, 67, () => plus(62, 5), { fallen: [[7, t(r`Vergiss die $6$ Zehner nicht.`, r`No olvides las $6$ decenas.`, r`Do not forget the $6$ tens.`), () => 2 + 5], [112, t(r`Es sind $5$ Einer, nicht $5$ Zehner.`, r`Son $5$ unidades, no $5$ decenas.`, r`It is $5$ ones, not $5$ tens.`), () => 62 + 50], [66, t('Fast! Zähle noch einmal weiter.', '¡Casi! Cuenta otra vez.', 'Nearly! Count on again.')]] }),
        zahl(r`$67-2=$`, 65, () => minus(67, 2), { fallen: [[69, t('Hier steht minus. Es wird weniger.', 'Aquí dice menos. Queda menos.', 'This is minus. You get less.'), () => 67 + 2], [47, t(r`Nimm $2$ Einer weg, nicht $2$ Zehner.`, r`Quita $2$ unidades, no $2$ decenas.`, r`Take away $2$ ones, not $2$ tens.`), () => 67 - 20]] }),
      ],
      tipp: t('Die Zehner bleiben gleich. Rechne nur mit den Einern.', 'Las decenas no cambian. Calcula solo con las unidades.', 'The tens stay the same. Only work with the ones.'),
      schritte: [
        s(t('Klein', 'Pequeña', 'Small'), r`$$2+5=7$$`),
        s(t('Groß', 'Grande', 'Big'), r`$$62+5=67$$`),
        s(t('Einer weg', 'Quitar unidades', 'Take ones away'), r`$$7-2=5$$`, r`$$67-2=65$$`),
      ] },
    { id: 'zwei-spruenge', niveau: 1, punkte: 3, rechner: false,
      titel: t('Zwei Sprünge', 'Dos saltos', 'Two jumps'),
      aufgabe: [t('Hier springt jemand von Zahl zu Zahl.', 'Aquí alguien salta de número en número.', 'Someone is jumping from number to number.'), strich(31, [40, 7], { zahlen: { 1: 'A', 2: 'B' } })],
      felder: [
        zahl(t('Zahl A', 'Número A', 'Number A'), 71, () => plus(31, 40), { fallen: [[35, t(r`Der Sprung ist $40$, nicht $4$.`, r`El salto es $40$, no $4$.`, r`The jump is $40$, not $4$.`), () => 31 + 4], [40, t(r`$40$ ist der Sprung. Er beginnt bei $31$.`, r`$40$ es el salto. Empieza en $31$.`, r`$40$ is the jump. It starts at $31$.`)]] }),
        zahl(t('Zahl B', 'Número B', 'Number B'), 78, () => plus(71, 7), { fallen: [[38, t('Spring von A aus weiter.', 'Sigue saltando desde A.', 'Jump on from A.'), () => 31 + 7], [77, t('Zähle noch einmal von A aus weiter.', 'Cuenta otra vez desde A.', 'Count on from A again.')]] }),
        wahl(t('Welche Aufgabe zeigt das Bild?', '¿Qué cuenta muestra el dibujo?', 'Which sum does the picture show?'), ['$31+47$', '$31+11$', '$40+7$'], 0, () => [31 + 47, 31 + 11, 40 + 7].indexOf(31 + 40 + 7), { warum: [null, t(r`Der erste Sprung ist $40$, nicht $4$.`, r`El primer salto es $40$, no $4$.`, r`The first jump is $40$, not $4$.`), t(r`Der Start ist $31$. Er fehlt hier.`, r`Se empieza en $31$. Aquí falta.`, r`It starts at $31$. That is missing here.`)] }),
      ],
      tipp: t(r`Leg zu $31$ zuerst $4$ Stangen dazu.`, r`Al $31$ agrégale primero $4$ barras.`, r`Add $4$ rods to $31$ first.`),
      schritte: [
        s(t('Der große Sprung', 'El salto grande', 'The big jump'), r`$$31+40=71$$`),
        s(t('Der kleine Sprung', 'El salto pequeño', 'The small jump'), r`$$71+7=78$$`),
        s(t('Beide zusammen', 'Los dos juntos', 'Both together'), t(r`$40$ und $7$ sind $47$. Also:`, r`$40$ y $7$ son $47$. Entonces:`, r`$40$ and $7$ make $47$. So:`), r`$$31+47=78$$`),
      ] },
    { id: 'ellas-muscheln', niveau: 2, punkte: 3, rechner: false,
      titel: t('Ellas Muscheln', 'Las conchas de Ella', 'Ella’s shells'),
      aufgabe: [t(r`Ella hat $54$ Muscheln.`, r`Ella tiene $54$ conchas.`, r`Ella has $54$ shells.`), stangen(5, 4), t(r`$23$ sind weiß. Alle anderen sind braun.`, r`$23$ son blancas. Todas las demás son cafés.`, r`$23$ are white. All the others are brown.`)],
      felder: [
        zahl(t('Wie viele Muscheln sind braun?', '¿Cuántas conchas son cafés?', 'How many shells are brown?'), 31, () => minus(54, 23), { fallen: [[77, t(r`Es sind zusammen nur $54$. Rechne minus.`, r`En total son solo $54$. Resta.`, r`There are only $54$ altogether. Take away.`), () => 54 + 23], [34, t(r`Nimm auch die $3$ Einer weg.`, r`Quita también las $3$ unidades.`, r`Take away the $3$ ones too.`), () => 54 - 20], [51, t(r`Nimm auch die $2$ Zehner weg.`, r`Quita también las $2$ decenas.`, r`Take away the $2$ tens too.`), () => 54 - 3]] }),
        zahl(t(r`Ella findet noch $5$ braune. Wie viele braune hat sie jetzt?`, r`Ella encuentra $5$ cafés más. ¿Cuántas cafés tiene ahora?`, r`Ella finds $5$ more brown ones. How many brown ones does she have now?`), 36, () => plus(31, 5), { fallen: [[59, t('So viele sind es zusammen. Gefragt sind die braunen.', 'Esas son todas. Se pregunta por las cafés.', 'That is all of them. The question is about the brown ones.'), () => 54 + 5], [81, t(r`Es sind $5$ mehr, nicht $50$.`, r`Son $5$ más, no $50$.`, r`It is $5$ more, not $50$.`), () => 31 + 50]] }),
        zahl(t('Wie viele Muscheln hat sie jetzt zusammen?', '¿Cuántas conchas tiene ahora en total?', 'How many shells does she have altogether now?'), 59, () => plus(23, 36), { fallen: [[54, t(r`So viele waren es am Anfang. $5$ kommen dazu.`, r`Esas eran al principio. Llegan $5$ más.`, r`That was at the start. $5$ more are added.`), () => 59 - 5], [90, t(r`Die braunen stecken schon in den $54$.`, r`Las cafés ya están en las $54$.`, r`The brown ones are already in the $54$.`), () => 54 + 36]] }),
      ],
      tipp: t('Weiße und braune zusammen sind alle Muscheln.', 'Las blancas y las cafés juntas son todas.', 'White and brown together make all the shells.'),
      schritte: [
        s(t('Die braunen', 'Las cafés', 'The brown ones'), r`$$54-20=34$$`, r`$$34-3=31$$`),
        s(t('Fünf mehr', 'Cinco más', 'Five more'), r`$$31+5=36$$`),
        s(t('Alle zusammen', 'Todas juntas', 'All together'), r`$$54+5=59$$`),
      ] },
    { id: 'plus-und-minus-gemischt', niveau: 2, punkte: 3, rechner: false,
      titel: t('Plus oder minus?', '¿Más o menos?', 'Plus or minus?'),
      aufgabe: [t('Schau genau auf das Zeichen.', 'Mira bien el signo.', 'Look closely at the sign.'), t('Rechne in zwei Sprüngen, zum Beispiel so:', 'Calcula en dos saltos, por ejemplo así:', 'Work in two jumps, for example like this:'), strich(98, [-60, -5], { zahlen: { 2: '?' } })],
      felder: [
        zahl(r`$98-65=$`, 33, () => minus(98, 65), { fallen: [[38, t(r`Nimm auch die $5$ Einer weg.`, r`Quita también las $5$ unidades.`, r`Take away the $5$ ones too.`), () => 98 - 60], [93, t(r`Nimm auch die $6$ Zehner weg.`, r`Quita también las $6$ decenas.`, r`Take away the $6$ tens too.`), () => 98 - 5], [43, t(r`$9$ Zehner minus $6$ Zehner sind $3$ Zehner.`, r`$9$ decenas menos $6$ decenas son $3$ decenas.`, r`$9$ tens minus $6$ tens is $3$ tens.`)]] }),
        zahl(r`$35+42=$`, 77, () => plus(35, 42), { fallen: [[75, t(r`Die $2$ Einer fehlen noch.`, r`Faltan las $2$ unidades.`, r`The $2$ ones are still missing.`), () => 35 + 40], [37, t(r`Die $4$ Zehner fehlen noch.`, r`Faltan las $4$ decenas.`, r`The $4$ tens are still missing.`), () => 35 + 2]] }),
        zahl(r`$79-46=$`, 33, () => minus(79, 46), { fallen: [[39, t(r`Nimm auch die $6$ Einer weg.`, r`Quita también las $6$ unidades.`, r`Take away the $6$ ones too.`), () => 79 - 40], [73, t(r`Nimm auch die $4$ Zehner weg.`, r`Quita también las $4$ decenas.`, r`Take away the $4$ tens too.`), () => 79 - 6]] }),
      ],
      tipp: t('Erst die Zehner, dann die Einer.', 'Primero las decenas, después las unidades.', 'Tens first, then ones.'),
      schritte: [
        s('$98-65$', r`$$98-60=38$$`, r`$$38-5=33$$`),
        s('$35+42$', r`$$35+40=75$$`, r`$$75+2=77$$`),
        s('$79-46$', r`$$79-40=39$$`, r`$$39-6=33$$`),
      ] },
    { id: 'vier-karten', niveau: 2, punkte: 4, rechner: false,
      titel: t('Vier Karten', 'Cuatro tarjetas', 'Four cards'),
      aufgabe: [t('Auf dem Tisch liegen vier Karten.', 'En la mesa hay cuatro tarjetas.', 'There are four cards on the table.'), reihe(KARTEN)],
      felder: [
        menge(t(r`Welche zwei Karten ergeben zusammen $68$?`, r`¿Qué dos tarjetas suman $68$?`, r`Which two cards make $68$ together?`), [26, 42], () => zwei((a, b) => a + b === 68)),
        menge(t(r`Bei welchen zwei Karten ist die eine um $23$ größer als die andere?`, r`¿En qué dos tarjetas una es $23$ mayor que la otra?`, r`With which two cards is one $23$ greater than the other?`), [12, 35], () => zwei((a, b) => Math.abs(a - b) === 23)),
      ],
      tipp: t(r`Schau zuerst auf die Einer. Welche ergeben zusammen $8$?`, r`Mira primero las unidades. ¿Cuáles suman $8$?`, r`Look at the ones first. Which make $8$ together?`),
      schritte: [
        s(t(r`Zusammen $68$`, r`Juntas $68$`, r`Together $68$`), t(r`$6$ Einer und $2$ Einer sind $8$ Einer.`, r`$6$ unidades y $2$ unidades son $8$ unidades.`, r`$6$ ones and $2$ ones make $8$ ones.`), r`$$26+42=68$$`),
        s(t(r`$23$ größer`, r`$23$ mayor`, r`$23$ greater`), r`$$12+23=35$$`),
      ] },
    { id: 'spiegelzahlen', niveau: 3, punkte: 4, rechner: false,
      titel: t('Spiegelzahlen', 'Números espejo', 'Mirror numbers'),
      aufgabe: [t(r`Vertausche bei $32$ die Ziffern. Du bekommst $23$.`, r`Cambia de lugar las cifras de $32$. Obtienes $23$.`, r`Swap the digits of $32$. You get $23$.`), reihe([32, 23]), t(r`$23$ ist die **Spiegelzahl** von $32$. Zähle beide zusammen:`, r`$23$ es el **número espejo** de $32$. Suma los dos:`, r`$23$ is the **mirror number** of $32$. Add them:`), r`$$32+23=55$$`],
      felder: [
        zahl(t(r`Wie viel ist $41$ plus seine Spiegelzahl?`, r`¿Cuánto es $41$ más su número espejo?`, r`What is $41$ plus its mirror number?`), 55, () => plus(41, dreh(41)), { fallen: [[14, t('Das ist die Spiegelzahl. Zähle noch zusammen.', 'Ese es el número espejo. Falta sumar.', 'That is the mirror number. Now add.'), () => dreh(41)], [82, t(r`Du hast $41$ zweimal genommen.`, r`Tomaste $41$ dos veces.`, r`You took $41$ twice.`), () => 41 + 41]] }),
        zahl(t(r`Wie viel ist $62$ plus seine Spiegelzahl?`, r`¿Cuánto es $62$ más su número espejo?`, r`What is $62$ plus its mirror number?`), 88, () => plus(62, dreh(62)), { fallen: [[26, t('Das ist die Spiegelzahl. Zähle noch zusammen.', 'Ese es el número espejo. Falta sumar.', 'That is the mirror number. Now add.'), () => dreh(62)]] }),
        zahl(t(r`Meine Zahl ist größer als ihre Spiegelzahl. Beide zusammen sind $33$. Keine Ziffer ist $0$. Wie heißt meine Zahl?`, r`Mi número es mayor que su número espejo. Los dos juntos son $33$. Ninguna cifra es $0$. ¿Cuál es mi número?`, r`My number is greater than its mirror number. Together they make $33$. No digit is $0$. What is my number?`), 21, () => Array.from({ length: 90 }, (_, i) => i + 10).filter((n) => n + dreh(n) === 33 && n > dreh(n) && e(n))[0], { fallen: [[12, t('Das ist die kleinere der beiden Zahlen.', 'Ese es el menor de los dos.', 'That is the smaller of the two.'), () => dreh(21)], [30, t(r`Hier ist eine Ziffer $0$.`, r`Aquí hay una cifra $0$.`, r`One digit here is $0$.`)]] }),
      ],
      tipp: t('Probiere mit kleinen Ziffern.', 'Prueba con cifras pequeñas.', 'Try small digits.'),
      schritte: [
        s(t(r`$41$ und $14$`, r`$41$ y $14$`, r`$41$ and $14$`), r`$$41+14=55$$`),
        s(t(r`$62$ und $26$`, r`$62$ y $26$`, r`$62$ and $26$`), r`$$62+26=88$$`),
        s(t('Das Rätsel', 'La adivinanza', 'The riddle'), t(r`Beide Ziffern sind zusammen $3$. Das geht mit $2$ und $1$.`, r`Las dos cifras suman $3$. Sirven el $2$ y el $1$.`, r`The two digits add up to $3$. That works with $2$ and $1$.`), r`$$21+12=33$$`),
      ] },
  ],
};
