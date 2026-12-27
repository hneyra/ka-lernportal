import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const alle = (a, b, p) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);
const minus = (a, b) => alle(0, 1000, (x) => x + b === a)[0];
const plus = (a, b) => alle(0, 1000, (x) => x - b === a)[0];
const ziffern = (n) => [...String(n)].reverse().map(Number);
/** Typischer Fehler: spaltenweise addiert, alle Überträge vergessen */
const ohneUebertrag = (...n) => { const z = n.map(ziffern), l = Math.max(...z.map((x) => x.length)); return Number(Array.from({ length: l }, (_, i) => z.reduce((k, x) => k + (x[i] ?? 0), 0) % 10).reverse().join('')); };
/** Typischer Fehler: in jeder Spalte die kleinere von der größeren Ziffer abgezogen */
const vertauscht = (a, b) => { const y = ziffern(b); return Number(ziffern(a).map((x, i) => Math.abs(x - (y[i] ?? 0))).reverse().join('')); };
/** Typischer Fehler beim Ergänzen: die kleine 1 vergessen */
const ohneEins = (a, b) => { const y = ziffern(b); return Number(ziffern(a).map((x, i) => (x - (y[i] ?? 0) + 10) % 10).reverse().join('')); };
/** Die vier Zahlen der letzten Aufgabe */
const VIER = [186, 275, 348, 463];

export default {
  id: 'schriftlich-plus-und-minus', reihe: 40, bereich: 'plus-minus', farbe: 'indigo', vorher: ['plus-und-minus-in-schritten', 'runden-bis-1000'],
  slug: t('schriftlich-plus-und-minus', 'sumar-y-restar-por-escrito', 'column-addition-and-subtraction'),
  titel: t('Plus und Minus untereinander', 'Sumar y restar por escrito', 'Plus and minus in columns'),
  kurz: t(
    'Bis 1000 im Karoheft rechnen: mit Übertrag, durch Ergänzen und mit Probe.',
    'Calcular hasta 1000 en el cuaderno: llevando, completando y comprobando.',
    'Working up to 1000 on squared paper: carrying, counting up and checking.',
  ),
  suche: t(
    'schriftlich addieren subtrahieren untereinander Übertrag ergänzen kleine Eins Probe Umkehraufgabe Summe Unterschied fehlende Ziffern Ziffernkarten',
    'suma resta por escrito llevar completar comprobar operación inversa diferencia cifras que faltan tarjetas',
    'column addition subtraction written carry carrying count up check inverse sum difference missing digits digit cards',
  ),
  merke: [
    { titel: t('Plus: rechts anfangen', 'Suma: empieza por la derecha', 'Plus: start on the right'), text: [
      t('Gleiche Stellen stehen genau untereinander: Einer, Zehner, Hunderter.', 'Las cifras del mismo lugar van una debajo de otra: unidades, decenas, centenas.', 'Digits with the same place value go exactly under each other: ones, tens, hundreds.'),
      { karo: { plus: [368, 274], ueber: true } },
      t(r`Einer: $8+4=12$. Schreib die $2$. Die $1$ kommt klein zu den Zehnern. Das ist der **Übertrag**.`, r`Unidades: $8+4=12$. Escribe el $2$. El $1$ va pequeño en las decenas. Es lo que **llevas**.`, r`Ones: $8+4=12$. Write the $2$. The $1$ goes in small print under the tens. This is what you **carry**.`),
      t(r`Zehner: $6+7+1=14$. Schreib die $4$. Die $1$ kommt klein zu den Hundertern.`, r`Decenas: $6+7+1=14$. Escribe el $4$. El $1$ va pequeño en las centenas.`, r`Tens: $6+7+1=14$. Write the $4$. The $1$ goes in small print under the hundreds.`),
      t(r`Hunderter: $3+2+1=6$.`, r`Centenas: $3+2+1=6$.`, r`Hundreds: $3+2+1=6$.`),
    ] },
    { titel: t('Minus: von unten nach oben ergänzen', 'Resta: completar de abajo hacia arriba', 'Minus: count up from bottom to top'), text: [
      t('Frag in jeder Spalte: Wie viel fehlt von unten bis oben?', 'Pregunta en cada columna: ¿cuánto falta de abajo hasta arriba?', 'In every column, ask: how much is missing from the bottom to the top?'),
      { karo: { minus: [942, 385], ueber: true } },
      t(r`Einer: Von $5$ bis $2$ geht es nicht. Mach aus der $2$ eine $12$. Von $5$ bis $12$ fehlen $7$. Dafür kommt eine kleine $1$ zu den Zehnern.`, r`Unidades: de $5$ a $2$ no se puede. Convierte el $2$ en $12$. De $5$ a $12$ faltan $7$. Por eso va un $1$ pequeño en las decenas.`, r`Ones: you cannot go up from $5$ to $2$. Turn the $2$ into $12$. From $5$ to $12$ it is $7$. That is why a small $1$ goes under the tens.`),
      t(r`Zehner: $8+1=9$. Von $9$ bis $14$ fehlen $5$. Wieder kommt eine kleine $1$ dazu, jetzt zu den Hundertern.`, r`Decenas: $8+1=9$. De $9$ a $14$ faltan $5$. Otra vez va un $1$ pequeño, ahora en las centenas.`, r`Tens: $8+1=9$. From $9$ to $14$ it is $5$. Again there is a small $1$, now under the hundreds.`),
      t(r`Hunderter: $3+1=4$. Von $4$ bis $9$ fehlen $5$.`, r`Centenas: $3+1=4$. De $4$ a $9$ faltan $5$.`, r`Hundreds: $3+1=4$. From $4$ to $9$ it is $5$.`),
      t('Vielleicht tauschst du in der Schule einen Zehner. Das ist genauso richtig.', 'Quizás en tu escuela cambian una decena. También es correcto.', 'Maybe you exchange a ten at school. That is just as correct.'),
    ] },
    { titel: t('Die Probe', 'La comprobación', 'The check'), text: [
      t('Zähl zum Ergebnis die untere Zahl dazu. Kommt die obere Zahl heraus? Dann stimmt es.', 'Suma al resultado el número de abajo. ¿Sale el de arriba? Entonces está bien.', 'Add the bottom number to the result. Do you get the top number? Then it is right.'),
      r`$$557+385=942$$`,
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Im Schulgarten wachsen $385$ Radieschen und $247$ Möhren. Die Kinder ernten $158$ davon. Wie viele wachsen noch im Garten?`, r`En el huerto de la escuela crecen $385$ rábanos y $247$ zanahorias. Los niños cosechan $158$. ¿Cuántos quedan en el huerto?`, r`There are $385$ radishes and $247$ carrots in the school garden. The children pick $158$ of them. How many are still in the garden?`)],
    schritte: [
      s(t('Alles zusammen', 'Todo junto', 'All together'), { karo: { plus: [385, 247], ueber: true } }),
      s(t('Ernten heißt minus', 'Cosechar es restar', 'Picking means minus'), { karo: { minus: [632, 158], ueber: true } }),
      s(t('Probe', 'Comprobación', 'Check'), r`$$474+158=632$$`),
    ],
    antwort: t(r`Im Garten wachsen noch $474$ Radieschen und Möhren.`, r`En el huerto quedan $474$ rábanos y zanahorias.`, r`There are still $474$ radishes and carrots in the garden.`),
  },
  fehler: [
    { titel: t('Die kleine 1 vergessen', 'Olvidar el 1 pequeño', 'Forgetting the small 1'), text: [t(r`$457+178$ ist $635$, nicht $525$. Aus $7+8=15$ kommt eine $1$ zu den Zehnern. Schreib sie gleich auf.`, r`$457+178$ es $635$, no $525$. De $7+8=15$ pasa un $1$ a las decenas. Anótalo enseguida.`, r`$457+178$ is $635$, not $525$. From $7+8=15$ a $1$ goes to the tens. Write it down straight away.`)] },
    { titel: t('Einfach umgedreht', 'Darle la vuelta', 'Just turning it round'), text: [t(r`Bei $432-218$ ist die $8$ größer als die $2$. Rechne nicht $8-2$. Ergänze von $8$ bis $12$. Das sind $4$.`, r`En $432-218$ el $8$ es mayor que el $2$. No calcules $8-2$. Completa de $8$ a $12$. Son $4$.`, r`In $432-218$ the $8$ is larger than the $2$. Do not work out $8-2$. Count up from $8$ to $12$. That is $4$.`)] },
    { titel: t('Schief untereinander', 'Mal alineados', 'Not lined up'), text: [t(r`Bei $731+46$ gehört die $6$ unter die $1$. Die $4$ gehört unter die $3$. Schreib von rechts nach links.`, r`En $731+46$ el $6$ va debajo del $1$. El $4$ va debajo del $3$. Escribe de derecha a izquierda.`, r`In $731+46$ the $6$ goes under the $1$. The $4$ goes under the $3$. Write from right to left.`)] },
  ],
  aufgaben: [
    { id: 'untereinander-plus', niveau: 1, punkte: 3, rechner: false,
      titel: t('Dreimal plus', 'Tres sumas', 'Three additions'),
      aufgabe: [t('Schreib die Zahlen im Heft untereinander. Fang rechts an.', 'Escribe los números en tu cuaderno, uno debajo del otro. Empieza por la derecha.', 'Write the numbers under each other in your exercise book. Start on the right.'), { karo: { plus: [532, 164], offen: true } }],
      felder: [
        zahl(r`$532+164=$`, 696, () => plus(532, 164), { fallen: [[368, t('Hier steht ein Plus.', 'Aquí hay un signo más.', 'This is a plus.'), () => 532 - 164]] }),
        zahl(r`$347+238=$`, 585, () => plus(347, 238), { fallen: [[575, t('Der Übertrag bei den Zehnern fehlt.', 'Falta lo que llevas en las decenas.', 'The carried digit in the tens is missing.'), () => ohneUebertrag(347, 238)]] }),
        zahl(r`$186+457=$`, 643, () => plus(186, 457), { fallen: [[533, t('Beide Überträge fehlen.', 'Falta lo que llevas, las dos veces.', 'Both carried digits are missing.'), () => ohneUebertrag(186, 457)], [543, t('Der Übertrag bei den Hundertern fehlt.', 'Falta lo que llevas en las centenas.', 'The carried digit in the hundreds is missing.'), () => 643 - 100], [633, t('Der Übertrag bei den Zehnern fehlt.', 'Falta lo que llevas en las decenas.', 'The carried digit in the tens is missing.'), () => 643 - 10]] }),
      ],
      tipp: t('Ist die Summe in einer Spalte 10 oder mehr? Dann schreib eine kleine 1 in die nächste Spalte.', '¿La suma de una columna es 10 o más? Entonces escribe un 1 pequeño en la columna siguiente.', 'Is the sum in a column 10 or more? Then write a small 1 in the next column.'),
      schritte: [
        s(t('Ohne Übertrag', 'Sin llevar', 'No carrying'), { karo: { plus: [532, 164] } }, r`$$532+164=696$$`),
        s(t('Ein Übertrag', 'Llevas una vez', 'Carry once'), { karo: { plus: [347, 238], ueber: true } }, r`$$347+238=585$$`),
        s(t('Zwei Überträge', 'Llevas dos veces', 'Carry twice'), { karo: { plus: [186, 457], ueber: true } }, r`$$186+457=643$$`),
      ] },
    { id: 'untereinander-minus', niveau: 1, punkte: 3, rechner: false,
      titel: t('Dreimal minus', 'Tres restas', 'Three subtractions'),
      aufgabe: [t('Frag in jeder Spalte: Wie viel fehlt von unten bis oben?', 'Pregunta en cada columna: ¿cuánto falta de abajo hasta arriba?', 'In every column, ask: how much is missing from the bottom to the top?'), { karo: { minus: [678, 245], offen: true } }],
      felder: [
        zahl(r`$678-245=$`, 433, () => minus(678, 245), { fallen: [[923, t('Hier steht ein Minus.', 'Aquí hay un signo menos.', 'This is a minus.'), () => 678 + 245]] }),
        zahl(r`$572-138=$`, 434, () => minus(572, 138), { fallen: [[446, t(r`Du hast bei den Einern $8-2$ gerechnet. Ergänze von $8$ bis $12$.`, r`En las unidades calculaste $8-2$. Completa de $8$ a $12$.`, r`You worked out $8-2$ in the ones. Count up from $8$ to $12$.`), () => vertauscht(572, 138)], [444, t(r`Die kleine $1$ bei den Zehnern fehlt.`, r`Falta el $1$ pequeño en las decenas.`, r`The small $1$ in the tens is missing.`), () => ohneEins(572, 138)]] }),
        zahl(r`$724-386=$`, 338, () => minus(724, 386), { fallen: [[462, t('Du hast in den Spalten umgedreht gerechnet. Ergänze immer von unten nach oben.', 'Diste la vuelta a las cifras. Completa siempre de abajo hacia arriba.', 'You turned the digits round. Always count up from the bottom to the top.'), () => vertauscht(724, 386)], [448, t(r`Zweimal fehlt die kleine $1$.`, r`Falta dos veces el $1$ pequeño.`, r`The small $1$ is missing twice.`), () => ohneEins(724, 386)], [438, t(r`Die kleine $1$ bei den Hundertern fehlt.`, r`Falta el $1$ pequeño en las centenas.`, r`The small $1$ in the hundreds is missing.`), () => 338 + 100]] }),
      ],
      tipp: t(r`Reicht die obere Ziffer nicht? Dann stell dir $10$ mehr vor. Schreib dafür eine kleine $1$ in die nächste Spalte.`, r`¿La cifra de arriba no alcanza? Imagina $10$ más. Por eso escribe un $1$ pequeño en la columna siguiente.`, r`Is the top digit too small? Then imagine $10$ more. Write a small $1$ in the next column for it.`),
      schritte: [
        s(t('Alles reicht', 'Todo alcanza', 'All digits are large enough'), { karo: { minus: [678, 245] } }, r`$$678-245=433$$`),
        s(t('Einmal reicht es nicht', 'Una vez no alcanza', 'Too small once'), t(r`Von $8$ bis $12$ fehlen $4$. Dann $3+1=4$, und bis $7$ fehlen $3$.`, r`De $8$ a $12$ faltan $4$. Luego $3+1=4$, y hasta $7$ faltan $3$.`, r`From $8$ to $12$ it is $4$. Then $3+1=4$, and up to $7$ it is $3$.`), { karo: { minus: [572, 138], ueber: true } }, r`$$572-138=434$$`),
        s(t('Zweimal reicht es nicht', 'Dos veces no alcanza', 'Too small twice'), t(r`Von $6$ bis $14$ fehlen $8$. Dann $8+1=9$, und bis $12$ fehlen $3$. Dann $3+1=4$, und bis $7$ fehlen $3$.`, r`De $6$ a $14$ faltan $8$. Luego $8+1=9$, y hasta $12$ faltan $3$. Luego $3+1=4$, y hasta $7$ faltan $3$.`, r`From $6$ to $14$ it is $8$. Then $8+1=9$, and up to $12$ it is $3$. Then $3+1=4$, and up to $7$ it is $3$.`), { karo: { minus: [724, 386], ueber: true } }, r`$$724-386=338$$`),
      ] },
    { id: 'druckerei', niveau: 2, punkte: 4, rechner: false,
      titel: t('In der Druckerei', 'En la imprenta', 'At the print shop'),
      aufgabe: [t('Eine kleine Druckerei druckt Postkarten mit Walen. So viele sind es:', 'Una pequeña imprenta hace postales con ballenas. Estas son las cantidades:', 'A small print shop is printing postcards with whales on them. This is how many there are:'), { tabelle: [[t('Montag', 'lunes', 'Monday'), '$126$'], [t('Dienstag', 'martes', 'Tuesday'), '$245$'], [t('Mittwoch', 'miércoles', 'Wednesday'), '$187$']] }],
      felder: [
        zahl(t('Wie viele Postkarten sind das zusammen?', '¿Cuántas postales son en total?', 'How many postcards is that altogether?'), 558, () => [126, 245, 187].reduce((a, b) => a + b, 0), { fallen: [[448, t('Beide Überträge fehlen.', 'Falta lo que llevas, las dos veces.', 'Both carried digits are missing.'), () => ohneUebertrag(126, 245, 187)], [371, t('Der Mittwoch fehlt noch.', 'Falta el miércoles.', 'Wednesday is still missing.'), () => 126 + 245]] }),
        zahl(t(r`Am Donnerstag wird ein Stapel nass. $95$ Postkarten sind kaputt. Wie viele gute Postkarten bleiben?`, r`El jueves se moja una pila. $95$ postales se arruinan. ¿Cuántas postales buenas quedan?`, r`On Thursday a pile gets wet. $95$ postcards are ruined. How many good postcards are left?`), 463, () => minus(558, 95), { fallen: [[563, t(r`Die kleine $1$ bei den Hundertern fehlt.`, r`Falta el $1$ pequeño en las centenas.`, r`The small $1$ in the hundreds is missing.`), () => ohneEins(558, 95)], [653, t('Kaputte Postkarten fallen weg. Rechne minus.', 'Las postales arruinadas no cuentan. Resta.', 'The ruined postcards are gone. Use minus.'), () => 558 + 95]] }),
        zahl(t(r`Bestellt sind $500$ gute Postkarten. Wie viele muss die Druckerei noch drucken?`, r`El pedido es de $500$ postales buenas. ¿Cuántas faltan por imprimir?`, r`The order is for $500$ good postcards. How many more does the shop have to print?`), 37, () => minus(500, 463), { fallen: [[47, t(r`Prüfe mit plus: $463+47$ ist zu viel.`, r`Comprueba con una suma: $463+47$ es demasiado.`, r`Check with plus: $463+47$ is too much.`), () => 500 - 453], [137, t(r`Von $463$ bis $500$ sind es keine $100$.`, r`De $463$ a $500$ no hay $100$.`, r`From $463$ to $500$ it is not even $100$.`), () => 600 - 463]] }),
      ],
      tipp: t(r`Schreib alle drei Zahlen untereinander. Bei den Einern ist $6+5+7=18$.`, r`Escribe los tres números uno debajo del otro. En las unidades, $6+5+7=18$.`, r`Write all three numbers under each other. In the ones, $6+5+7=18$.`),
      schritte: [
        s(t('Drei Zahlen', 'Tres números', 'Three numbers'), { karo: { plus: [126, 245, 187], ueber: true } }, r`$$126+245+187=558$$`),
        s(t('Kaputte Postkarten weg', 'Quitar las arruinadas', 'Take the ruined ones away'), { karo: { minus: [558, 95], ueber: true } }, r`$$558-95=463$$`),
        s(t('Bis 500', 'Hasta 500', 'Up to 500'), t(r`Von $463$ bis $470$ fehlen $7$. Bis $500$ fehlen noch $30$.`, r`De $463$ a $470$ faltan $7$. Hasta $500$ faltan $30$ más.`, r`From $463$ to $470$ it is $7$. Up to $500$ it is another $30$.`), r`$$7+30=37$$`),
      ] },
    { id: 'kleckse', niveau: 2, punkte: 4, rechner: false,
      titel: t('Kleckse im Heft', 'Manchas en el cuaderno', 'Ink blots in the exercise book'),
      aufgabe: [t('Unter jedem Klecks steckt eine Ziffer.', 'Debajo de cada mancha hay una cifra.', 'There is a digit under each blot.'), { karo: { plus: [374, 258], luecken: [['A', 0, 1], ['B', 1, 2]] } }, { karo: { minus: [731, 284], luecken: [['C', 1, 1]] } }],
      felder: [
        zahl(t('Ziffer A', 'Cifra A', 'Digit A'), 7, () => alle(0, 9, (a) => alle(1, 9, (b) => 304 + 10 * a + 58 + 100 * b === 632).length)[0], { fallen: [[8, t(r`Denk an den Übertrag: $4+8=12$.`, r`Piensa en lo que llevas: $4+8=12$.`, r`Remember to carry: $4+8=12$.`), () => 13 - 5]] }),
        zahl(t('Ziffer B', 'Cifra B', 'Digit B'), 2, () => alle(1, 9, (b) => alle(0, 9, (a) => 304 + 10 * a + 58 + 100 * b === 632).length)[0], { fallen: [[3, t('Auch bei den Hundertern kommt ein Übertrag dazu.', 'También en las centenas se suma lo que llevas.', 'You carry into the hundreds as well.'), () => 6 - 3]] }),
        zahl(t('Ziffer C', 'Cifra C', 'Digit C'), 8, () => alle(0, 9, (c) => 731 - (204 + 10 * c) === 447)[0], { fallen: [[9, t(r`Rechne die Probe: $447$ plus die untere Zahl. Bei den Einern gibt es einen Übertrag.`, r`Haz la comprobación: $447$ más el número de abajo. En las unidades llevas una.`, r`Do the check: $447$ plus the bottom number. You have to carry from the ones.`), () => 13 - 4], [1, t(r`$4-3$ hilft hier nicht. Unten steht mehr als oben.`, r`$4-3$ no ayuda aquí. Abajo hay más que arriba.`, r`$4-3$ does not help here. The bottom digit is larger than the top one.`), () => 4 - 3]] }),
      ],
      tipp: t('Fang immer bei den Einern an. Bei minus hilft dir die Probe.', 'Empieza siempre por las unidades. En la resta te ayuda la comprobación.', 'Always start with the ones. For minus, the check helps you.'),
      schritte: [
        s(t('Ziffer A', 'Cifra A', 'Digit A'), t(r`Einer: $4+8=12$. Eine kleine $1$ kommt zu den Zehnern. Dort muss $13$ herauskommen:`, r`Unidades: $4+8=12$. Un $1$ pequeño pasa a las decenas. Ahí tiene que salir $13$:`, r`Ones: $4+8=12$. A small $1$ goes to the tens. You need $13$ there:`), r`$$7+5+1=13$$`),
        s(t('Ziffer B', 'Cifra B', 'Digit B'), t('Hunderter mit Übertrag:', 'Centenas con lo que llevas:', 'Hundreds with the carried digit:'), r`$$3+2+1=6$$`),
        s(t('Ziffer C', 'Cifra C', 'Digit C'), t(r`Probe: $7+4=11$, also eine kleine $1$. Bei den Zehnern muss $13$ herauskommen:`, r`Comprobación: $7+4=11$; entonces, un $1$ pequeño. En las decenas tiene que salir $13$:`, r`Check: $7+4=11$, so a small $1$. You need $13$ in the tens:`), r`$$4+8+1=13$$`),
      ] },
    { id: 'wer-hat-recht', niveau: 2, punkte: 4, rechner: false,
      titel: t('Drei Kinder, drei Ergebnisse', 'Tres niños, tres resultados', 'Three children, three results'),
      aufgabe: [t(r`Amira, Bela und Juri rechnen $713-456$. Jedes Kind hat ein anderes Ergebnis.`, r`Amira, Bela y Juri calculan $713-456$. A cada uno le sale otro resultado.`, r`Amira, Bela and Juri work out $713-456$. Each child has a different result.`), { tabelle: [['Amira', '$367$'], ['Bela', '$343$'], ['Juri', '$257$']] }],
      felder: [
        wahl(t('Wer hat recht?', '¿Quién tiene razón?', 'Who is right?'), [r`Amira`, r`Bela`, r`Juri`], 2, () => [367, 343, 257].findIndex((x) => x + 456 === 713), { warum: [t(r`Probe: $367+456$ ist mehr als $800$.`, r`Comprobación: $367+456$ es más de $800$.`, r`Check: $367+456$ is more than $800$.`), t(r`Probe: Bei $343+456$ ist die letzte Ziffer eine $9$, keine $3$.`, r`Comprobación: en $343+456$ la última cifra es $9$, no $3$.`, r`Check: the last digit of $343+456$ is $9$, not $3$.`), null] }),
        wahl(t(r`Ein Kind hat in jeder Spalte die kleinere Ziffer von der größeren abgezogen. Wer war es?`, r`Un niño restó en cada columna la cifra menor de la mayor. ¿Quién fue?`, r`One child took the smaller digit away from the larger one in every column. Who was it?`), [r`Amira`, r`Bela`, r`Juri`], 1, () => [367, 343, 257].indexOf(vertauscht(713, 456)), { warum: [t(r`Bei den Einern wäre das $6-3=3$. Amira hat dort $7$.`, r`En las unidades eso sería $6-3=3$. Amira tiene $7$ ahí.`, r`In the ones that would be $6-3=3$. Amira has $7$ there.`), null, t('Juris Ergebnis stimmt.', 'El resultado de Juri está bien.', 'Juri’s result is right.')] }),
        zahl(t(r`Amira hat zweimal die kleine $1$ vergessen. Um wie viel ist Amiras Ergebnis zu groß?`, r`Amira olvidó dos veces el $1$ pequeño. ¿Cuánto le sobra a su resultado?`, r`Amira forgot the small $1$ twice. By how much is Amira’s result too large?`), 110, () => ohneEins(713, 456) - minus(713, 456), { fallen: [[2, t(r`Eine $1$ steht bei den Zehnern, eine bei den Hundertern.`, r`Un $1$ está en las decenas y el otro en las centenas.`, r`One $1$ is in the tens, the other one is in the hundreds.`), () => 1 + 1], [24, t('Das ist der Unterschied zu Bela. Vergleiche mit dem richtigen Ergebnis.', 'Esa es la diferencia con Bela. Compara con el resultado correcto.', 'That is the difference from Bela. Compare with the correct result.'), () => 367 - 343]] }),
      ],
      tipp: t(r`Mach zu jedem Ergebnis die Probe. Es muss $713$ herauskommen.`, r`Haz la comprobación con cada resultado. Tiene que salir $713$.`, r`Do the check for each result. You must get $713$.`),
      schritte: [
        s(t('Richtig rechnen', 'Calcular bien', 'Work it out correctly'), { karo: { minus: [713, 456], ueber: true } }, t('Juri hat recht.', 'Juri tiene razón.', 'Juri is right.')),
        s(t('Umgedreht gerechnet', 'Cifras al revés', 'Turned round'), t(r`$6-3=3$, $5-1=4$ und $7-4=3$. So kommt Bela auf $343$.`, r`$6-3=3$, $5-1=4$ y $7-4=3$. Así llega Bela a $343$.`, r`$6-3=3$, $5-1=4$ and $7-4=3$. That is how Bela gets $343$.`)),
        s(t('Amiras Ergebnis', 'El resultado de Amira', 'Amira’s result'), r`$$367-257=110$$`, t(r`Es fehlen eine $1$ bei den Zehnern und eine $1$ bei den Hundertern.`, r`Faltan un $1$ en las decenas y un $1$ en las centenas.`, r`A $1$ is missing in the tens and a $1$ in the hundreds.`)),
      ] },
    { id: 'vier-zahlen', niveau: 3, punkte: 5, rechner: false,
      titel: t('Vier Zahlen und ein Trick', 'Cuatro números y un truco', 'Four numbers and a trick'),
      aufgabe: [t('Hier stehen vier Zahlen:', 'Aquí hay cuatro números:', 'Here are four numbers:'), r`$$186\qquad 275\qquad 348\qquad 463$$`, t('Du musst nicht alles ausprobieren. Schau zuerst nur auf die Einer!', 'No tienes que probarlo todo. ¡Mira primero solo las unidades!', 'You do not have to try everything. Look only at the ones first!')],
      felder: [
        zahl(t(r`Zwei der Zahlen ergeben zusammen $534$. Welche ist die größere von beiden?`, r`Dos de los números suman $534$. ¿Cuál es el mayor de los dos?`, r`Two of the numbers add up to $534$. Which is the larger of the two?`), 348, () => VIER.flatMap((a) => VIER.filter((b) => b > a && a + b === 534))[0], { fallen: [[186, t('Das ist die kleinere von beiden.', 'Ese es el menor de los dos.', 'That is the smaller of the two.'), () => 534 - 348]] }),
        zahl(t(r`Zwei der Zahlen haben den Unterschied $188$. Welche ist die kleinere von beiden?`, r`Dos de los números tienen una diferencia de $188$. ¿Cuál es el menor de los dos?`, r`The difference between two of the numbers is $188$. Which is the smaller of the two?`), 275, () => VIER.find((a) => VIER.includes(a + 188)), { fallen: [[463, t('Das ist die größere von beiden.', 'Ese es el mayor de los dos.', 'That is the larger of the two.'), () => 275 + 188]] }),
        zahl(t(r`Drei der Zahlen ergeben zusammen $809$. Welche Zahl bleibt übrig?`, r`Tres de los números suman $809$. ¿Qué número sobra?`, r`Three of the numbers add up to $809$. Which number is left over?`), 463, () => VIER.find((x) => VIER.filter((y) => y !== x).reduce((a, b) => a + b, 0) === 809), { fallen: [[275, t(r`Die anderen drei ergeben zusammen $997$.`, r`Los otros tres suman $997$.`, r`The other three add up to $997$.`), () => VIER.find((x) => 186 + 275 + 348 + 463 - x === 997)], [348, t(r`Die anderen drei ergeben zusammen $924$.`, r`Los otros tres suman $924$.`, r`The other three add up to $924$.`), () => VIER.find((x) => 186 + 275 + 348 + 463 - x === 924)]] }),
      ],
      tipp: t(r`$534$ hört mit $4$ auf. Welche zwei Einer ergeben zusammen eine Zahl mit $4$ am Ende?`, r`$534$ termina en $4$. ¿Qué dos unidades suman un número que termina en $4$?`, r`$534$ ends in $4$. Which two ones digits add up to a number ending in $4$?`),
      schritte: [
        s(t('Die Summe', 'La suma', 'The sum'), t(r`Nur $6+8=14$ hört mit $4$ auf.`, r`Solo $6+8=14$ termina en $4$.`, r`Only $6+8=14$ ends in $4$.`), r`$$186+348=534$$`),
        s(t('Der Unterschied', 'La diferencia', 'The difference'), t(r`Der Unterschied hört mit $8$ auf: Von $5$ bis $13$ sind es $8$.`, r`La diferencia termina en $8$: de $5$ a $13$ hay $8$.`, r`The difference ends in $8$: from $5$ to $13$ it is $8$.`), r`$$463-275=188$$`),
        s(t('Drei Zahlen', 'Tres números', 'Three numbers'), t(r`Die Einer $6+5+8=19$ passen zur $9$ am Ende.`, r`Las unidades $6+5+8=19$ van bien con el $9$ final.`, r`The ones $6+5+8=19$ fit the $9$ at the end.`), r`$$186+275+348=809$$`, t(r`Übrig bleibt $463$.`, r`Sobra $463$.`, r`$463$ is left over.`)),
      ] },
  ],
};
