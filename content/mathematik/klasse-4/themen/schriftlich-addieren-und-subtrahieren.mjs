import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const alle = (a, b, p) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);
const ziffern = (n) => [...String(n)].reverse().map(Number);
/** Typischer Fehler: spaltenweise addiert, alle Überträge vergessen */
const ohneUebertrag = (...n) => { const z = n.map(ziffern), l = Math.max(...z.map((x) => x.length)); return Number(Array.from({ length: l }, (_, i) => z.reduce((k, x) => k + (x[i] ?? 0), 0) % (i === l - 1 ? 100 : 10)).reverse().join('')); };
/** Typischer Fehler: in jeder Spalte die kleinere von der größeren Ziffer abgezogen */
const vertauscht = (a, b) => { const y = ziffern(b); return Number(ziffern(a).map((x, i) => Math.abs(x - (y[i] ?? 0))).reverse().join('')); };

export default {
  id: 'schriftlich-addieren-und-subtrahieren', reihe: 30, bereich: 'rechnen', farbe: 'gruen', vorher: ['runden-und-ueberschlagen'],
  slug: t('schriftlich-addieren-und-subtrahieren', 'suma-y-resta-por-escrito', 'written-addition-and-subtraction'),
  titel: t('Schriftlich plus und minus', 'Suma y resta por escrito', 'Written addition and subtraction'),
  kurz: t(
    'Große Zahlen untereinander schreiben, Spalte für Spalte rechnen und mit der Probe prüfen.',
    'Escribir números grandes uno debajo del otro, calcular columna por columna y comprobar.',
    'Writing large numbers under each other, working column by column and checking the result.',
  ),
  suche: t(
    'schriftlich addieren subtrahieren untereinander plus minus Übertrag Entbündeln Umkehraufgabe Probe Summe Differenz Unterschied fehlende Ziffern',
    'suma resta por escrito llevar llevada pedir prestado operación inversa comprobar diferencia cifras que faltan',
    'written column addition subtraction carry carrying exchange borrow inverse check sum difference missing digits',
  ),
  merke: [
    { titel: t('Plus: Spalte für Spalte', 'Suma: columna por columna', 'Plus: column by column'), text: [
      t('Schreib Einer unter Einer, Zehner unter Zehner. Fang **rechts** an.', 'Escribe unidades bajo unidades y decenas bajo decenas. Empieza por la **derecha**.', 'Write ones under ones and tens under tens. Start on the **right**.'),
      { karo: { plus: [2768, 1554], ueber: true } },
      t(r`$8+4=12$: Schreib die $2$ hin. Die $1$ kommt klein in die nächste Spalte. Das ist der **Übertrag**. Dort zählst du sie mit: $6+5+1=12$.`, r`$8+4=12$: escribe el $2$. El $1$ va pequeño en la columna siguiente. Es lo que **llevas**. Ahí también lo sumas: $6+5+1=12$.`, r`$8+4=12$: write down the $2$. The $1$ goes in small print into the next column. This is what you **carry**. You add it there: $6+5+1=12$.`),
    ] },
    { titel: t('Minus: tauschen, wenn es nicht reicht', 'Resta: cambiar cuando no alcanza', 'Minus: exchange when there is not enough'), text: [
      { karo: { minus: [7241, 3518] } },
      t(r`Einer: Von $1$ kannst du nicht $8$ wegnehmen. Tausche einen Zehner in $10$ Einer. Dann sind es $11$ Einer, und $11-8=3$. Bei den Zehnern bleiben $3$, also $3-1=2$.`, r`Unidades: a $1$ no le puedes quitar $8$. Cambia una decena por $10$ unidades. Entonces hay $11$ unidades, y $11-8=3$. En las decenas quedan $3$; entonces $3-1=2$.`, r`Ones: you cannot take $8$ away from $1$. Exchange one ten for $10$ ones. Now there are $11$ ones, and $11-8=3$. In the tens there are $3$ left, so $3-1=2$.`),
      t('Vielleicht rechnest du in der Schule anders und ergänzt nach oben. Das ist genauso richtig.', 'Quizás en tu escuela lo hacen de otra forma y completan hacia arriba. También es correcto.', 'Maybe you do it differently at school and count up instead. That is just as correct.'),
    ] },
    { titel: t('Viele Nullen? Ein Trick', '¿Muchos ceros? Un truco', 'Lots of zeros? A trick'), text: [
      t(r`$5000-1736$ hat viele Nullen. Zieh von beiden Zahlen $1$ ab. Der Unterschied bleibt gleich, und du musst nie tauschen:`, r`$5000-1736$ tiene muchos ceros. Resta $1$ a los dos números. La diferencia queda igual, y nunca tienes que cambiar:`, r`$5000-1736$ has lots of zeros. Take $1$ away from both numbers. The difference stays the same, and you never have to exchange:`),
      r`$$4999-1735=3264$$`,
    ] },
    { titel: t('Die Probe', 'La comprobación', 'The check'), text: [
      t(r`Plus und minus sind **Umkehraufgaben**. Zähle zum Ergebnis die untere Zahl dazu. Kommt die obere heraus, stimmt es:`, r`Suma y resta son **operaciones inversas**. Suma al resultado el número de abajo. Si sale el de arriba, está bien:`, r`Plus and minus are **inverse operations**. Add the lower number to the result. If you get the upper one, it is right:`),
      r`$$3723+3518=7241$$`,
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Alma sammelt Knöpfe. Sie hat $3475$ Knöpfe und bekommt $868$ dazu. Dann verschenkt sie $1290$. Wie viele Knöpfe hat sie jetzt?`, r`Alma colecciona botones. Tiene $3475$ botones y recibe $868$ más. Después regala $1290$. ¿Cuántos botones tiene ahora?`, r`Alma collects buttons. She has $3475$ buttons and gets $868$ more. Then she gives away $1290$. How many buttons does she have now?`)],
    schritte: [
      s(t('Dazu heißt plus', 'Recibir es sumar', 'Getting more means plus'), { karo: { plus: [3475, 868], ueber: true } }),
      s(t('Verschenken heißt minus', 'Regalar es restar', 'Giving away means minus'), { karo: { minus: [4343, 1290] } }),
      s(t('Probe', 'Comprobación', 'Check'), r`$$3053+1290=4343$$`),
    ],
    antwort: t(r`Alma hat jetzt $3053$ Knöpfe.`, r`Ahora Alma tiene $3053$ botones.`, r`Alma now has $3053$ buttons.`),
  },
  fehler: [
    { titel: t('Übertrag vergessen', 'Olvidar lo que llevas', 'Forgetting to carry'), text: [t(r`$47+35$ ist $82$, nicht $72$. Aus $7+5=12$ kommt noch ein Zehner dazu.`, r`$47+35$ es $82$, no $72$. De $7+5=12$ se agrega una decena más.`, r`$47+35$ is $82$, not $72$. $7+5=12$ gives you one more ten.`)] },
    { titel: t('Oben und unten vertauscht', 'Confundir arriba y abajo', 'Swapping top and bottom'), text: [t(r`Bei $523-178$ rechnen viele $8-3$, weil das leichter ist. Es geht aber um $3-8$. Du musst tauschen: $13-8=5$.`, r`En $523-178$ muchos calculan $8-3$ porque es más fácil. Pero se trata de $3-8$. Tienes que cambiar: $13-8=5$.`, r`In $523-178$ many children work out $8-3$ because it is easier. But it is about $3-8$. You have to exchange: $13-8=5$.`)] },
    { titel: t('Kurze Zahl links angefangen', 'Empezar el número corto por la izquierda', 'Starting the short number on the left'), text: [t(r`Bei $6240-87$ gehört die $7$ unter die $0$ und die $8$ unter die $4$. Schreib immer von rechts nach links.`, r`En $6240-87$, el $7$ va debajo del $0$ y el $8$ debajo del $4$. Escribe siempre de derecha a izquierda.`, r`In $6240-87$ the $7$ goes under the $0$ and the $8$ under the $4$. Always write from right to left.`)] },
  ],
  aufgaben: [
    { id: 'aufwaermen', niveau: 1, punkte: 3, rechner: false,
      titel: t('Zum Aufwärmen', 'Para calentar', 'Warming up'),
      aufgabe: [t('Schreib die Zahlen ins Heft untereinander und rechne.', 'Escribe los números en tu cuaderno, uno debajo del otro, y calcula.', 'Write the numbers under each other in your exercise book and work them out.'), { karo: { plus: [4276, 2518], offen: true } }],
      felder: [
        zahl(r`$4276+2518=$`, 6794, () => alle(4276, 9999, (x) => x - 2518 === 4276)[0], { fallen: [[6784, t('Der Übertrag bei den Zehnern fehlt.', 'Falta lo que llevas en las decenas.', 'The ten you carry is missing.'), () => ohneUebertrag(4276, 2518)]] }),
        zahl(r`$9687-5243=$`, 4444, () => alle(1, 9999, (x) => x + 5243 === 9687)[0], { fallen: [[14930, t('Hier steht ein Minus.', 'Aquí hay un signo menos.', 'This is a minus.'), () => 9687 + 5243]] }),
        zahl(r`$6052+879=$`, 6931, () => alle(6052, 9999, (x) => x - 879 === 6052)[0], { fallen: [[6821, t('Vergiss die Überträge nicht.', 'No olvides lo que llevas.', 'Do not forget to carry.'), () => ohneUebertrag(6052, 879)], [14842, t('Die kürzere Zahl muss rechts anfangen: Einer unter Einer.', 'El número más corto se alinea a la derecha: unidades bajo unidades.', 'The shorter number has to line up on the right: ones under ones.'), () => 6052 + 8790]] }),
      ],
      tipp: t('Fang rechts bei den Einern an. Ist die Summe 10 oder mehr, nimmst du 1 mit.', 'Empieza a la derecha, en las unidades. Si la suma es 10 o más, llevas 1.', 'Start on the right with the ones. If the sum is 10 or more, carry 1.'),
      schritte: [
        s(t('Ein Übertrag', 'Llevas una vez', 'Carry once'), { karo: { plus: [4276, 2518], ueber: true } }, r`$$4276+2518=6794$$`),
        s(t('Ohne Tauschen', 'Sin cambiar', 'No exchanging'), { karo: { minus: [9687, 5243] } }, r`$$9687-5243=4444$$`),
        s(t('Zwei Überträge', 'Llevas dos veces', 'Carry twice'), { karo: { plus: [6052, 879], ueber: true } }, r`$$6052+879=6931$$`),
      ] },
    { id: 'versteckte-ziffern', niveau: 2, punkte: 4, rechner: false,
      titel: t('Versteckte Ziffern', 'Cifras escondidas', 'Hidden digits'),
      aufgabe: [t('In jedem bunten Kästchen fehlt eine Ziffer.', 'En cada casilla de color falta una cifra.', 'One digit is missing in each coloured box.'),
        { karo: { plus: [3546, 2578], luecken: [['A', 0, 2], ['B', 1, 1]] } }, { karo: { minus: [8415, 3643], luecken: [['C', 0, 2], ['D', 1, 0]] } }],
      felder: [
        zahl(t('Welche Ziffer steht in Kästchen A?', '¿Qué cifra va en la casilla A?', 'Which digit goes in box A?'), 5, () => alle(0, 9, (a) => alle(0, 9, (b) => 3046 + 100 * a + 2508 + 10 * b === 6124).length)[0], { fallen: [[6, t('Aus der Zehnerspalte kommt ein Übertrag dazu.', 'De la columna de las decenas llevas una.', 'You carry one from the tens column.'), () => 11 - 5]] }),
        zahl(t('Welche Ziffer steht in Kästchen B?', '¿Qué cifra va en la casilla B?', 'Which digit goes in box B?'), 7, () => alle(0, 9, (b) => alle(0, 9, (a) => 3046 + 100 * a + 2508 + 10 * b === 6124).length)[0], { fallen: [[8, t(r`$6+8=14$. Davon kommt ein Übertrag dazu.`, r`$6+8=14$. De ahí llevas una.`, r`$6+8=14$. You carry one from there.`), () => 12 - 4]] }),
        zahl(t('Welche Ziffer steht in Kästchen C?', '¿Qué cifra va en la casilla C?', 'Which digit goes in box C?'), 4, () => alle(0, 9, (c) => alle(0, 9, (d) => 8015 + 100 * c - 3640 - d === 4772).length)[0], { fallen: [[3, t('Rechne rückwärts mit plus. Vergiss den Übertrag nicht.', 'Calcula al revés, con una suma. No olvides lo que llevas.', 'Work backwards with plus. Do not forget to carry.'), () => (7 + 6) % 10]] }),
        zahl(t('Welche Ziffer steht in Kästchen D?', '¿Qué cifra va en la casilla D?', 'Which digit goes in box D?'), 3, () => alle(0, 9, (d) => alle(0, 9, (c) => 8015 + 100 * c - 3640 - d === 4772).length)[0], { fallen: [[7, t(r`Es ist eine Minusaufgabe: $5$ minus was ist $2$?`, r`Es una resta: ¿$5$ menos qué da $2$?`, r`It is a minus calculation: $5$ minus what is $2$?`), () => 5 + 2]] }),
      ],
      tipp: t('Fang bei den Einern an. Bei minus hilft die Probe: Ergebnis plus untere Zahl ist die obere Zahl.', 'Empieza por las unidades. En la resta ayuda la comprobación: resultado más número de abajo da el de arriba.', 'Start with the ones. For minus, the check helps: the result plus the lower number is the upper number.'),
      schritte: [
        s(t('Kästchen B', 'Casilla B', 'Box B'), t(r`Einer: $6+8=14$, also $1$ mitnehmen. Zehner: $4+7+1=12$. In B steht $7$.`, r`Unidades: $6+8=14$; llevas $1$. Decenas: $4+7+1=12$. En B va $7$.`, r`Ones: $6+8=14$, so carry $1$. Tens: $4+7+1=12$. Box B is $7$.`)),
        s(t('Kästchen A', 'Casilla A', 'Box A'), t(r`Hunderter: $5+5+1=11$. In A steht $5$.`, r`Centenas: $5+5+1=11$. En A va $5$.`, r`Hundreds: $5+5+1=11$. Box A is $5$.`)),
        s(t('Kästchen D', 'Casilla D', 'Box D'), t(r`Einer: $5-3=2$. In D steht $3$.`, r`Unidades: $5-3=2$. En D va $3$.`, r`Ones: $5-3=2$. Box D is $3$.`)),
        s(t('Kästchen C', 'Casilla C', 'Box C'), t('Rechne die Probe:', 'Haz la comprobación:', 'Do the check:'), r`$$4772+3643=8415$$`, t(r`In C steht $4$.`, r`En C va $4$.`, r`Box C is $4$.`)),
      ] },
    { id: 'viel-zu-lang', niveau: 2, punkte: 4, rechner: false,
      titel: t('Ein viel zu langes Ergebnis', 'Un resultado demasiado largo', 'A result that is far too long'),
      aufgabe: [t('Juna hat das hier in ihr Heft geschrieben:', 'Juna escribió esto en su cuaderno:', 'Juna wrote this in her exercise book:'), { karo: { plus: [4863, 2759], falsch: 6151112 } }],
      felder: [
        wahl(t('Wie ist das lange Ergebnis entstanden?', '¿Cómo salió ese resultado tan largo?', 'How did the long result come about?'), [t('Juna hat minus gerechnet.', 'Juna restó.', 'Juna subtracted.'), t('Juna hat den Übertrag mit ins Ergebnis geschrieben.', 'Juna escribió en el resultado también lo que se lleva.', 'Juna wrote the carried digits into the result.'), t('Juna hat die Zahlen schief untereinander geschrieben.', 'Juna escribió los números mal alineados.', 'Juna did not line the numbers up.')], 1, () => (Number(['4+2', '8+7', '6+5', '3+9'].map((x) => x.split('+').reduce((k, y) => k + Number(y), 0)).join('')) === 6151112 ? 1 : -1), { warum: [t(r`$3+9=12$ ist richtig gerechnet. Schau, was danach im Ergebnis steht.`, r`$3+9=12$ está bien calculado. Mira qué hay después en el resultado.`, r`$3+9=12$ is worked out correctly. Look at what is in the result after that.`), null, t('Die Einer stehen richtig unter den Einern.', 'Las unidades están bien, debajo de las unidades.', 'The ones are correctly under the ones.')] }),
        zahl(t(r`Bei $358+467$ passiert der gleiche Fehler. Welches falsche Ergebnis steht dann da?`, r`En $358+467$ pasa el mismo error. ¿Qué resultado equivocado aparece?`, r`The same mistake happens with $358+467$. What wrong result do you get?`), 71115, () => Number([3 + 4, 5 + 6, 8 + 7].join('')), { fallen: [[825, t('So ist es richtig gerechnet. Gesucht ist das falsche Ergebnis.', 'Así está bien calculado. Se busca el resultado equivocado.', 'That is the correct calculation. You are looking for the wrong result.'), () => 358 + 467], [715, t('Hier fehlen die Überträge. Im falschen Ergebnis stehen sie mit drin.', 'Aquí falta lo que se lleva. En el resultado equivocado también está escrito.', 'The carried digits are missing here. In the wrong result they are written down too.'), () => ohneUebertrag(358, 467)]] }),
        zahl(t(r`Rechne $4863+2759$ richtig.`, r`Calcula bien $4863+2759$.`, r`Work out $4863+2759$ correctly.`), 7622, () => alle(5000, 9999, (x) => x - 2759 === 4863)[0], { fallen: [[6512, t('Jetzt fehlen die Überträge ganz.', 'Ahora falta todo lo que se lleva.', 'Now the carried digits are missing completely.'), () => ohneUebertrag(4863, 2759)]] }),
      ],
      tipp: t(r`In jede Spalte passt nur **eine** Ziffer. Bei $12$ bleibt die $2$, die $1$ wandert weiter.`, r`En cada columna cabe **una** sola cifra. De $12$ queda el $2$; el $1$ pasa a la siguiente.`, r`Only **one** digit fits in each column. For $12$ the $2$ stays, and the $1$ moves on.`),
      schritte: [
        s(t('Der Fehler', 'El error', 'The mistake'), t(r`Im Ergebnis stehen $6$, $15$, $11$ und $12$ einfach nebeneinander.`, r`En el resultado están $6$, $15$, $11$ y $12$ uno junto al otro.`, r`In the result, $6$, $15$, $11$ and $12$ are just side by side.`)),
        s(t('Der gleiche Fehler noch einmal', 'Otra vez el mismo error', 'The same mistake again'), t(r`$3+4=7$, $5+6=11$ und $8+7=15$. Nebeneinander gibt das $71\,115$. Richtig wäre $825$.`, r`$3+4=7$, $5+6=11$ y $8+7=15$. Uno junto al otro dan $71\,115$. Lo correcto sería $825$.`, r`$3+4=7$, $5+6=11$ and $8+7=15$. Side by side that gives $71\,115$. The correct result would be $825$.`)),
        s(t('Richtig', 'Correcto', 'Correct'), { karo: { plus: [4863, 2759], ueber: true } }, r`$$4863+2759=7622$$`),
      ] },
    { id: 'stoerche', niveau: 2, punkte: 4, rechner: false,
      titel: t('Störche auf Reisen', 'Cigüeñas de viaje', 'Storks on a journey'),
      aufgabe: [t('Ein Storch trägt einen kleinen Sender. So weit ist er im Herbst geflogen:', 'Una cigüeña lleva un pequeño transmisor. Esto voló en otoño:', 'A stork is wearing a small transmitter. This is how far it flew in autumn:'),
        { tabelle: [[t('August', 'agosto', 'August'), r`$1890$ km`], [t('September', 'septiembre', 'September'), r`$2140$ km`], [t('Oktober', 'octubre', 'October'), r`$3960$ km`]] }],
      felder: [
        zahl(t('Wie viele Kilometer sind das zusammen?', '¿Cuántos kilómetros son en total?', 'How many kilometres is that altogether?'), 7990, () => [1890, 2140, 3960].reduce((a, b) => a + b, 0), { einheit: 'km', fallen: [[6890, t('Vergiss die Überträge nicht.', 'No olvides lo que llevas.', 'Do not forget to carry.'), () => ohneUebertrag(1890, 2140, 3960)], [4030, t('Der Oktober fehlt noch.', 'Falta octubre.', 'October is still missing.'), () => 1890 + 2140]] }),
        zahl(t(r`Der ganze Weg ist $10\,000$ km lang. Wie weit muss er noch fliegen?`, r`El viaje completo es de $10\,000$ km. ¿Cuánto le falta volar?`, r`The whole journey is $10\,000$ km long. How far does it still have to fly?`), 2010, () => alle(1, 9999, (x) => 7990 + x === 10000)[0], { einheit: 'km', fallen: [[3010, t(r`Prüfe mit plus: $7990+3010$ ist zu viel.`, r`Comprueba con una suma: $7990+3010$ es demasiado.`, r`Check with plus: $7990+3010$ is too much.`), () => 10000 - 6990]] }),
        zahl(t('Wie viel weiter ist er im Oktober geflogen als im August?', '¿Cuánto más voló en octubre que en agosto?', 'How much further did it fly in October than in August?'), 2070, () => alle(1, 9999, (x) => 1890 + x === 3960)[0], { einheit: 'km', fallen: [[5850, t('„Wie viel weiter“ fragt nach dem Unterschied.', '«Cuánto más» pregunta por la diferencia.', '“How much further” asks for the difference.'), () => 3960 + 1890], [2130, t('Bei den Zehnern musst du tauschen.', 'En las decenas tienes que cambiar.', 'You have to exchange in the tens column.'), () => vertauscht(3960, 1890)]] }),
      ],
      tipp: t(r`Schreib alle drei Zahlen untereinander. Bei den Zehnern ist $9+4+6=19$.`, r`Escribe los tres números uno debajo del otro. En las decenas, $9+4+6=19$.`, r`Write all three numbers under each other. In the tens, $9+4+6=19$.`),
      schritte: [
        s(t('Zusammen', 'En total', 'Altogether'), { karo: { plus: [1890, 2140, 3960], ueber: true } }, r`$$1890+2140+3960=7990$$`),
        s(t('Was fehlt noch?', '¿Cuánto falta?', 'What is still missing?'), t(r`Von $7990$ bis $8000$ sind es $10$. Von $8000$ bis $10\,000$ sind es $2000$.`, r`De $7990$ a $8000$ hay $10$. De $8000$ a $10\,000$ hay $2000$.`, r`From $7990$ to $8000$ it is $10$. From $8000$ to $10\,000$ it is $2000$.`), r`$$10+2000=2010$$`),
        s(t('Oktober und August', 'Octubre y agosto', 'October and August'), { karo: { minus: [3960, 1890] } }, r`$$3960-1890=2070$$`),
      ] },
    { id: 'mosaik', niveau: 2, punkte: 4, rechner: false,
      titel: t('Ein Mosaik für den Schulhof', 'Un mosaico para el patio', 'A mosaic for the playground'),
      aufgabe: [t(r`Die Schule legt ein Mosaik aus $20\,000$ bunten Steinen. Bis Freitag liegen $13\,486$ Steine. Am Samstag kommen $2750$ dazu.`, r`La escuela arma un mosaico de $20\,000$ piedritas de colores. Hasta el viernes hay $13\,486$ piedritas puestas. El sábado se agregan $2750$.`, r`The school is making a mosaic from $20\,000$ colourful stones. By Friday $13\,486$ stones are in place. On Saturday $2750$ are added.`)],
      felder: [
        zahl(t('Wie viele Steine fehlen am Freitag noch?', '¿Cuántas piedritas faltan el viernes?', 'How many stones are still missing on Friday?'), 6514, () => alle(1, 20000, (x) => 13486 + x === 20000)[0], { fallen: [[7514, t('Prüfe mit plus. Das wären 1000 zu viel.', 'Comprueba con una suma. Serían 1000 de más.', 'Check with plus. That would be 1000 too many.'), () => 20000 - 12486], [13486, t('So viele liegen schon.', 'Esas ya están puestas.', 'That many are already in place.')]] }),
        zahl(t('Wie viele Steine liegen am Samstagabend?', '¿Cuántas hay puestas el sábado por la noche?', 'How many are in place on Saturday evening?'), 16236, () => alle(13486, 20000, (x) => x - 2750 === 13486)[0], { fallen: [[15136, t('Vergiss die Überträge nicht.', 'No olvides lo que llevas.', 'Do not forget to carry.'), () => ohneUebertrag(13486, 2750)]] }),
        zahl(t('Wie viele Steine fehlen jetzt noch?', '¿Cuántas faltan ahora?', 'How many are still missing now?'), 3764, () => alle(1, 20000, (x) => 16236 + x === 20000)[0], { fallen: [[9264, t('Am Samstag werden es weniger fehlende Steine, nicht mehr.', 'El sábado faltan menos piedritas, no más.', 'On Saturday fewer stones are missing, not more.'), () => 6514 + 2750]] }),
      ],
      tipp: t(r`Nimm den Trick mit den Nullen: Rechne $19\,999-13\,485$.`, r`Usa el truco de los ceros: calcula $19\,999-13\,485$.`, r`Use the trick with the zeros: work out $19\,999-13\,485$.`),
      schritte: [
        s(t('Am Freitag', 'El viernes', 'On Friday'), { karo: { minus: [19999, 13485] } }, r`$$20\,000-13\,486=6514$$`),
        s(t('Am Samstag', 'El sábado', 'On Saturday'), { karo: { plus: [13486, 2750], ueber: true } }, r`$$13\,486+2750=16\,236$$`),
        s(t('Der Rest', 'Lo que falta', 'What is left'), r`$$6514-2750=3764$$`),
      ] },
    { id: 'zusammen-und-unterschied', niveau: 3, punkte: 5, rechner: false,
      titel: t('Zwei Zahlen gesucht', 'Se buscan dos números', 'Looking for two numbers'),
      aufgabe: [t(r`Zwei Zahlen ergeben zusammen $9000$. Die größere ist um $1000$ größer als die kleinere.`, r`Dos números suman $9000$. El mayor tiene $1000$ más que el menor.`, r`Two numbers add up to $9000$. The larger one is $1000$ more than the smaller one.`)],
      felder: [
        zahl(t('Wie heißt die größere Zahl?', '¿Cuál es el número mayor?', 'What is the larger number?'), 5000, () => alle(1, 9000, (x) => x - (9000 - x) === 1000)[0], { fallen: [[5500, t(r`Dann wäre die andere $3500$. Der Unterschied ist zu groß.`, r`Entonces el otro sería $3500$. La diferencia es demasiado grande.`, r`Then the other one would be $3500$. The difference is too big.`), () => 9000 / 2 + 1000], [8000, t(r`Dann wäre die andere $1000$. Der Unterschied ist zu groß.`, r`Entonces el otro sería $1000$. La diferencia es demasiado grande.`, r`Then the other one would be $1000$. The difference is too big.`), () => 9000 - 1000]] }),
        zahl(t('Wie heißt die kleinere Zahl?', '¿Cuál es el número menor?', 'What is the smaller number?'), 4000, () => alle(1, 9000, (x) => 9000 - x - x === 1000)[0], { fallen: [[4500, t('Das ist genau die Hälfte. Die Zahlen sind aber verschieden.', 'Eso es justo la mitad. Pero los números son distintos.', 'That is exactly half. But the numbers are different.'), () => 9000 / 2]] }),
        zahl(t(r`Zwei andere Zahlen ergeben zusammen $6480$. Ihr Unterschied ist $120$. Wie heißt die kleinere?`, r`Otros dos números suman $6480$. Su diferencia es $120$. ¿Cuál es el menor?`, r`Two other numbers add up to $6480$. Their difference is $120$. What is the smaller one?`), 3180, () => alle(1, 6480, (x) => 6480 - x - x === 120)[0], { fallen: [[3300, t('Das ist die größere Zahl.', 'Ese es el número mayor.', 'That is the larger number.'), () => (6480 + 120) / 2], [3120, t(r`Hier ist der Unterschied $240$, weil beide Zahlen sich ändern.`, r`Aquí la diferencia es $240$, porque cambian los dos números.`, r`Here the difference is $240$, because both numbers change.`), () => 6480 / 2 - 120]] }),
      ],
      tipp: t('Nimm zuerst den Unterschied weg. Dann sind beide Teile gleich groß.', 'Quita primero la diferencia. Así las dos partes quedan iguales.', 'First take away the difference. Then both parts are the same size.'),
      schritte: [
        s(t('Unterschied wegnehmen', 'Quitar la diferencia', 'Take away the difference'), r`$$9000-1000=8000$$`),
        s(t('Halbieren', 'Dividir a la mitad', 'Halve it'), r`$$8000\geteilt2=4000$$`, t(r`Die kleinere Zahl ist $4000$, die größere $5000$.`, r`El menor es $4000$ y el mayor $5000$.`, r`The smaller number is $4000$, the larger one $5000$.`)),
        s(t('Das zweite Paar', 'La segunda pareja', 'The second pair'), r`$$6480-120=6360$$`, r`$$6360\geteilt2=3180$$`),
        s(t('Probe', 'Comprobación', 'Check'), r`$$3180+3300=6480$$`),
      ] },
  ],
};
