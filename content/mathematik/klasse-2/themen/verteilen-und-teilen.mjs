import { t, r, s, zahl, wahl, feld, rahmen, reihe, streifen } from '../../../helfer.mjs';

/** Der unabhängige Rechenweg: so oft wegnehmen, bis nichts übrig ist; geht es nicht auf, gibt es keine Antwort */
const oft = (n, je) => { let k = 0; while (n > 0) { n -= je; k++; } if (n !== 0) throw new Error('geht nicht auf'); return k; };
const einzige = (von, bis, ...teiler) => { const l = Array.from({ length: bis - von - 1 }, (_, i) => von + 1 + i).filter((x) => teiler.every((d) => x % d === 0)); if (l.length !== 1) throw new Error(`${l.length} Lösungen`); return l[0]; };

export default {
  id: 'verteilen-und-teilen', reihe: 80, bereich: 'mal-geteilt', farbe: 'pink', vorher: ['einmaleins-reihen'],
  slug: t('verteilen-und-teilen', 'repartir-y-dividir', 'sharing-and-dividing'),
  titel: t('Verteilen und teilen', 'Repartir y dividir', 'Sharing and dividing'),
  kurz: t('Gerecht verteilen, gleiche Gruppen bilden, mit mal prüfen.', 'Repartir por igual, formar grupos iguales y comprobar multiplicando.', 'Share fairly, make equal groups, check with times.'),
  suche: t(
    'geteilt dividieren Division ohne Rest aufteilen gerecht verteilen Umkehraufgabe halbieren Hälfte gleiche Gruppen Grundschule',
    'dividir división exacta sin resto repartir por igual grupos iguales operación inversa mitad primaria',
    'divide division without remainder share equally equal groups inverse halve half primary school',
  ),
  merke: [
    { titel: t('Gerecht verteilen', 'Repartir por igual', 'Sharing fairly'), text: [
      t(r`$20$ Körner für $5$ Vögel. Jeder bekommt gleich viele.`, r`$20$ semillas para $5$ pájaros. Cada uno recibe lo mismo.`, r`$20$ seeds for $5$ birds. Each one gets the same.`),
      rahmen(5, 4),
      t(r`Jeder Vogel bekommt $4$ Körner.`, r`Cada pájaro recibe $4$ semillas.`, r`Each bird gets $4$ seeds.`),
      r`$$20\geteilt5=4$$`,
    ] },
    { titel: t('Gleiche Gruppen bilden', 'Formar grupos iguales', 'Making equal groups'), text: [
      t(r`$12$ Stifte. Immer $2$ kommen in eine Dose.`, r`$12$ lápices. Van $2$ en cada lata.`, r`$12$ pencils. $2$ go in each tin.`),
      rahmen(6, 2),
      t(r`Du brauchst $6$ Dosen.`, r`Necesitas $6$ latas.`, r`You need $6$ tins.`),
      r`$$12\geteilt2=6$$`,
    ] },
    { titel: t('Mal hilft beim Teilen', 'Multiplicar ayuda a dividir', 'Times helps you divide'), text: [
      t(r`Wie viel ist $42\geteilt7$?`, r`¿Cuánto es $42\geteilt7$?`, r`How much is $42\geteilt7$?`),
      t(r`Frag dich: Wie viele Siebener sind $42$?`, r`Pregúntate: ¿cuántas veces siete es $42$?`, r`Ask yourself: how many sevens make $42$?`),
      r`$$6\mal7=42$$`, r`$$42\geteilt7=6$$`,
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`$5$ Kobolde finden $30$ Goldtaler.`, r`$5$ duendes encuentran $30$ monedas de oro.`, r`$5$ goblins find $30$ gold coins.`), t('Sie teilen gerecht. Wie viele bekommt jeder?', 'Reparten por igual. ¿Cuántas recibe cada uno?', 'They share fairly. How many does each one get?')],
    schritte: [
      s(t('Die Aufgabe', 'La cuenta', 'The sum'), r`$$30\geteilt5=\square$$`),
      s(t('Mal hilft', 'Multiplicar ayuda', 'Times helps'), r`$$6\mal5=30$$`),
      s(t('Also', 'Entonces', 'So'), r`$$30\geteilt5=6$$`),
    ],
    antwort: t(r`Jeder Kobold bekommt $6$ Goldtaler.`, r`Cada duende recibe $6$ monedas de oro.`, r`Each goblin gets $6$ gold coins.`),
  },
  fehler: [
    { titel: t('Geteilt ist nicht minus', 'Dividir no es restar', 'Dividing is not minus'), text: [
      t(r`$16\geteilt4$ ist $4$, nicht $12$.`, r`$16\geteilt4$ es $4$, no $12$.`, r`$16\geteilt4$ is $4$, not $12$.`),
      t(r`Prüfe mit mal: $4\mal4=16$.`, r`Comprueba multiplicando: $4\mal4=16$.`, r`Check with times: $4\mal4=16$.`)] },
    { titel: t('Eine Zahl durch sich selbst', 'Un número entre sí mismo', 'A number divided by itself'), text: [
      t(r`$8\geteilt8$ ist $1$, nicht $0$.`, r`$8\geteilt8$ es $1$, no $0$.`, r`$8\geteilt8$ is $1$, not $0$.`),
      t(r`$8$ Nüsse für $8$ Mäuse: Jede Maus bekommt eine.`, r`$8$ nueces para $8$ ratones: cada ratón recibe una.`, r`$8$ nuts for $8$ mice: each mouse gets one.`)] },
    { titel: t('Nicht gerecht geteilt', 'No repartir por igual', 'Not sharing fairly'), text: [
      t(r`$10$ für zwei Kinder: $6$ und $4$ ist nicht gerecht. $5$ und $5$ ist gerecht.`, r`$10$ para dos niños: $6$ y $4$ no es justo. $5$ y $5$ es justo.`, r`$10$ for two children: $6$ and $4$ is not fair. $5$ and $5$ is fair.`)] },
  ],
  aufgaben: [
    { id: 'immer-drei', niveau: 1, punkte: 3, rechner: false,
      titel: t('Immer drei zusammen', 'Siempre de tres en tres', 'Always three together'),
      aufgabe: [t('In jeden Rahmen kommen drei Punkte.', 'En cada marco van tres puntos.', 'Three dots go in each frame.'), rahmen(8, 3)],
      felder: [
        zahl(t('Wie viele Punkte sind es zusammen?', '¿Cuántos puntos hay en total?', 'How many dots are there altogether?'), 24, () => rahmen(8, 3).figur.punkte.length, { fallen: [[11, t('Das ist plus. Zähle alle Punkte.', 'Eso es más. Cuenta todos los puntos.', 'That is plus. Count all the dots.'), () => 8 + 3], [21, t('Ein Rahmen fehlt noch.', 'Falta un marco.', 'One frame is missing.'), () => 24 - 3]] }),
        zahl(t('Wie viele Rahmen sind es?', '¿Cuántos marcos hay?', 'How many frames are there?'), 8, () => oft(24, 3), { fallen: [[3, t('So viele Punkte sind in einem Rahmen.', 'Esos son los puntos de un marco.', 'That is the number of dots in one frame.')]] }),
        wahl(t('Wie rechnest du aus, wie viele Rahmen du brauchst?', '¿Cómo calculas cuántos marcos necesitas?', 'How do you work out how many frames you need?'), ['$24-3$', r`$24\geteilt3$`, '$24+3$'], 1, () => [24 - 3, 24 / 3, 24 + 3].indexOf(oft(24, 3)), { warum: [t('So nimmst du nur einen Rahmen weg.', 'Así quitas solo un marco.', 'That takes away only one frame.'), null, t('So kommt noch ein Rahmen dazu.', 'Así llega un marco más.', 'That adds one more frame.')] }),
      ],
      tipp: t(r`Zähle in Schritten: $3$, $6$, $9$, …`, r`Cuenta de tres en tres: $3$, $6$, $9$, …`, r`Count in steps: $3$, $6$, $9$, …`),
      schritte: [
        s(t('Alle Punkte', 'Todos los puntos', 'All the dots'), r`$$8\mal3=24$$`),
        s(t('Die Rahmen', 'Los marcos', 'The frames'), t(r`Du zählst $8$ Rahmen.`, r`Cuentas $8$ marcos.`, r`You count $8$ frames.`)),
        s(t('Die Aufgabe', 'La cuenta', 'The sum'), t(r`Immer $3$ zusammen: Das ist teilen.`, r`Siempre $3$ juntos: eso es dividir.`, r`Always $3$ together: that is dividing.`), r`$$24\geteilt3=8$$`),
      ] },
    { id: 'mal-hilft', niveau: 1, punkte: 3, rechner: false,
      titel: t('Mal hilft dir', 'Multiplicar te ayuda', 'Times helps you'),
      aufgabe: [feld(5, 7), t(r`$5$ Reihen mit je $7$ Punkten sind $35$ Punkte.`, r`$5$ filas de $7$ puntos son $35$ puntos.`, r`$5$ rows of $7$ dots make $35$ dots.`), r`$$5\mal7=35$$`],
      felder: [
        zahl(r`$35\geteilt7=$`, 5, () => oft(35, 7), { fallen: [[28, t('Das ist minus. Hier steht geteilt.', 'Eso es menos. Aquí dice entre.', 'That is minus. This is divide.'), () => 35 - 7], [7, t(r`$7$ Punkte sind in einer Reihe. Wie viele Reihen sind es?`, r`Hay $7$ puntos en una fila. ¿Cuántas filas son?`, r`There are $7$ dots in one row. How many rows are there?`)]] }),
        zahl(r`$18\geteilt9=$`, 2, () => oft(18, 9), { fallen: [[9, t('Das ist minus. Hier steht geteilt.', 'Eso es menos. Aquí dice entre.', 'That is minus. This is divide.'), () => 18 - 9]] }),
        zahl(r`$48\geteilt8=$`, 6, () => oft(48, 8), { fallen: [[40, t('Das ist minus. Hier steht geteilt.', 'Eso es menos. Aquí dice entre.', 'That is minus. This is divide.'), () => 48 - 8], [5, t(r`$5\mal8$ ist erst $40$.`, r`$5\mal8$ es solo $40$.`, r`$5\mal8$ is only $40$.`), () => oft(40, 8)]] }),
      ],
      tipp: t(r`Bei $18\geteilt9$ fragst du: Wie viele Neuner sind $18$?`, r`En $18\geteilt9$ pregunta: ¿cuántas veces nueve es $18$?`, r`For $18\geteilt9$ ask: how many nines make $18$?`),
      schritte: [
        s(r`$35\geteilt7$`, r`$$5\mal7=35$$`, r`$$35\geteilt7=5$$`),
        s(r`$18\geteilt9$`, r`$$2\mal9=18$$`, r`$$18\geteilt9=2$$`),
        s(r`$48\geteilt8$`, r`$$6\mal8=48$$`, r`$$48\geteilt8=6$$`),
      ] },
    { id: 'im-zirkus', niveau: 2, punkte: 4, rechner: false,
      titel: t('Im Zirkus', 'En el circo', 'At the circus'),
      aufgabe: [t(r`$3$ Clowns jonglieren mit $18$ Bällen.`, r`$3$ payasos hacen malabares con $18$ pelotas.`, r`$3$ clowns juggle with $18$ balls.`), feld(2, 9), t('Jeder Clown hat gleich viele Bälle.', 'Cada payaso tiene las mismas pelotas.', 'Each clown has the same number of balls.')],
      felder: [
        zahl(t('Wie viele Bälle hat jeder Clown?', '¿Cuántas pelotas tiene cada payaso?', 'How many balls does each clown have?'), 6, () => oft(18, 3), { fallen: [[15, t('Das ist minus. Verteile die Bälle gerecht.', 'Eso es menos. Reparte las pelotas por igual.', 'That is minus. Share the balls fairly.'), () => 18 - 3], [9, t(r`So wäre es bei $2$ Clowns.`, r`Así sería con $2$ payasos.`, r`That would be for $2$ clowns.`), () => oft(18, 2)]] }),
        zahl(t(r`Jeder Clown legt $2$ Bälle weg. Wie viele hat dann jeder?`, r`Cada payaso deja $2$ pelotas. ¿Cuántas tiene entonces cada uno?`, r`Each clown puts $2$ balls away. How many does each one have then?`), 4, () => 6 - 2, { fallen: [[3, t('Weglegen heißt minus, nicht teilen.', 'Dejar es restar, no dividir.', 'Putting away means minus, not divide.'), () => 6 / 2], [16, t('Gefragt ist nur ein Clown.', 'Se pregunta por un solo payaso.', 'The question is about just one clown.'), () => 18 - 2]] }),
        zahl(t('Wie viele Bälle fliegen jetzt noch bei allen zusammen?', '¿Cuántas pelotas vuelan ahora entre todos?', 'How many balls are they all juggling with now?'), 12, () => 18 - 3 * 2, { fallen: [[16, t(r`Jeder der $3$ Clowns legt $2$ Bälle weg.`, r`Cada uno de los $3$ payasos deja $2$ pelotas.`, r`Each of the $3$ clowns puts $2$ balls away.`), () => 18 - 2], [7, t(r`Rechne mal: $3$ Clowns, jeder hat $4$ Bälle.`, r`Multiplica: $3$ payasos, cada uno tiene $4$ pelotas.`, r`Use times: $3$ clowns, each one has $4$ balls.`), () => 3 + 4]] }),
      ],
      tipp: t(r`Wie viele Dreier sind $18$?`, r`¿Cuántas veces tres es $18$?`, r`How many threes make $18$?`),
      schritte: [
        s(t('Verteilen', 'Repartir', 'Share'), r`$$18\geteilt3=6$$`, rahmen(3, 6)),
        s(t('Weglegen', 'Dejar pelotas', 'Put away'), r`$$6-2=4$$`),
        s(t('Alle zusammen', 'Todas juntas', 'All together'), r`$$3\mal4=12$$`),
      ] },
    { id: 'drei-zahlen-vier-aufgaben', niveau: 2, punkte: 3, rechner: false,
      titel: t('Drei Zahlen, vier Aufgaben', 'Tres números, cuatro cuentas', 'Three numbers, four sums'),
      aufgabe: [t('Diese drei Zahlen gehören zusammen:', 'Estos tres números van juntos:', 'These three numbers belong together:'), reihe([4, 7, 28]), t('Mit ihnen gibt es zwei Aufgaben mit mal und zwei mit geteilt.', 'Con ellos hay dos cuentas con por y dos con entre.', 'They make two times sums and two divide sums.')],
      felder: [
        wahl(t('Welche Aufgabe gehört nicht dazu?', '¿Qué cuenta no es de este grupo?', 'Which sum does not belong?'), [r`$7\mal4=28$`, r`$28\geteilt4=7$`, '$7+4=11$'], 2, () => [[7, 4, 28], [28, 4, 7], [7, 4, 11]].findIndex((l) => l.some((x) => ![4, 7, 28].includes(x))), { warum: [t('Hier stehen nur die drei Zahlen.', 'Aquí solo están los tres números.', 'This uses just the three numbers.'), t('Hier stehen nur die drei Zahlen.', 'Aquí solo están los tres números.', 'This uses just the three numbers.'), null] }),
        zahl(r`$28\geteilt7=$`, 4, () => oft(28, 7), { fallen: [[21, t('Das ist minus. Hier steht geteilt.', 'Eso es menos. Aquí dice entre.', 'That is minus. This is divide.'), () => 28 - 7], [7, t(r`Prüfe: $7\mal7$ ist mehr als $28$.`, r`Comprueba: $7\mal7$ es más de $28$.`, r`Check: $7\mal7$ is more than $28$.`)]] }),
        zahl(t(r`Auch $6$, $9$ und $54$ gehören zusammen. Wie viel ist $54\geteilt9$?`, r`También $6$, $9$ y $54$ van juntos. ¿Cuánto es $54\geteilt9$?`, r`$6$, $9$ and $54$ belong together too. How much is $54\geteilt9$?`), 6, () => oft(54, 9), { fallen: [[45, t('Das ist minus. Hier steht geteilt.', 'Eso es menos. Aquí dice entre.', 'That is minus. This is divide.'), () => 54 - 9], [9, t(r`Prüfe: $9\mal9$ ist mehr als $54$.`, r`Comprueba: $9\mal9$ es más de $54$.`, r`Check: $9\mal9$ is more than $54$.`)]] }),
      ],
      tipp: t('Beim Teilen steht die größte Zahl vorn.', 'Al dividir, el número mayor va primero.', 'When you divide, the greatest number comes first.'),
      schritte: [
        s(t('Was gehört dazu?', '¿Cuáles van juntas?', 'What belongs?'), r`$$4\mal7=28$$`, r`$$7\mal4=28$$`, r`$$28\geteilt4=7$$`, t(r`Die $11$ gehört nicht dazu.`, r`El $11$ no es de este grupo.`, r`The $11$ does not belong.`)),
        s(t('Die vierte Aufgabe', 'La cuarta cuenta', 'The fourth sum'), r`$$28\geteilt7=4$$`),
        s(t('Die neuen Zahlen', 'Los números nuevos', 'The new numbers'), r`$$6\mal9=54$$`, r`$$54\geteilt9=6$$`),
      ] },
    { id: 'ein-band-falten', niveau: 2, punkte: 4, rechner: false,
      titel: t('Ein Band falten', 'Doblar una cinta', 'Folding a ribbon'),
      aufgabe: [t(r`Ein Band ist $24$ cm lang. Du faltest es genau in der Mitte.`, r`Una cinta mide $24$ cm. La doblas justo por la mitad.`, r`A ribbon is $24$ cm long. You fold it exactly in the middle.`), { figur: streifen([1, 0], [2, 1], [4, 1]), alt: t('Drei gleich lange Bänder. Das erste ist ganz, das zweite hat 2 gleiche Teile, das dritte hat 4 gleiche Teile.', 'Tres cintas iguales. La primera está entera, la segunda tiene 2 partes iguales y la tercera tiene 4 partes iguales.', 'Three equal ribbons. The first is whole, the second has 2 equal parts and the third has 4 equal parts.') }, t('Danach faltest du es wieder in der Mitte.', 'Después la doblas otra vez por la mitad.', 'Then you fold it in the middle again.')],
      felder: [
        zahl(t('Wie viele cm ist es nach dem ersten Falten lang?', '¿Cuántos cm mide después de doblarla una vez?', 'How many cm long is it after the first fold?'), 12, () => oft(24, 2), { einheit: 'cm', fallen: [[22, t(r`Die Hälfte heißt nicht minus $2$.`, r`La mitad no es menos $2$.`, r`Half does not mean minus $2$.`), () => 24 - 2], [48, t('Beim Falten wird es kürzer.', 'Al doblarla queda más corta.', 'Folding makes it shorter.'), () => 24 + 24]] }),
        zahl(t('Wie viele cm ist es nach dem zweiten Falten lang?', '¿Cuántos cm mide después de doblarla dos veces?', 'How many cm long is it after the second fold?'), 6, () => oft(24, 4), { einheit: 'cm', fallen: [[8, t('Es sind jetzt vier Teile, nicht drei.', 'Ahora son cuatro partes, no tres.', 'Now there are four parts, not three.'), () => oft(24, 3)], [12, t('So lang war es nach dem ersten Falten.', 'Eso medía después de doblarla una vez.', 'That was the length after the first fold.')]] }),
        zahl(t(r`Du faltest weiter, bis es $3$ cm lang ist. Wie oft hast du dann gefaltet, von Anfang an gezählt?`, r`Sigues doblando hasta que mide $3$ cm. ¿Cuántas veces la doblaste desde el principio?`, r`You keep folding until it is $3$ cm long. How many folds is that, counted from the start?`), 3, () => { let l = 24, n = 0; while (l > 3) { l /= 2; n++; } return n; }, { fallen: [[8, t('So viele Teile liegen übereinander. Zähle, wie oft du faltest.', 'Esas son las partes. Cuenta las veces que doblas.', 'That is the number of parts. Count how often you fold.'), () => oft(24, 3)], [1, t('Zähle auch die ersten zwei Male mit.', 'Cuenta también las dos primeras veces.', 'Count the first two folds as well.'), () => 3 - 2]] }),
      ],
      tipp: t(r`Teile $24$ in zwei gleiche Teile.`, r`Divide $24$ en dos partes iguales.`, r`Split $24$ into two equal parts.`),
      schritte: [
        s(t('Einmal falten', 'Doblar una vez', 'Fold once'), r`$$24\geteilt2=12$$`),
        s(t('Noch einmal', 'Otra vez', 'Fold again'), r`$$12\geteilt2=6$$`),
        s(t(r`Bis $3$ cm`, r`Hasta $3$ cm`, r`Down to $3$ cm`), r`$$6\geteilt2=3$$`, t(r`Das ist das Falten Nummer $3$.`, r`Es la vez número $3$.`, r`That is fold number $3$.`)),
      ] },
    { id: 'eine-schale-kirschen', niveau: 3, punkte: 4, rechner: false,
      titel: t('Eine Schale Kirschen', 'Un plato de cerezas', 'A bowl of cherries'),
      aufgabe: [t('In einer Schale liegen Kirschen. Du sollst herausfinden, wie viele.', 'En un plato hay cerezas. Averigua cuántas.', 'There are cherries in a bowl. Find out how many.'), t('Gerecht teilen heißt hier: Keine Kirsche bleibt übrig.', 'Repartir por igual significa aquí: no sobra ninguna cereza.', 'Sharing fairly means here: no cherry is left over.')],
      felder: [
        zahl(t(r`$3$ Kinder können gerecht teilen. $4$ Kinder auch. Es sind mehr als $5$ und weniger als $20$ Kirschen. Wie viele sind es?`, r`$3$ niños pueden repartir por igual. $4$ niños también. Hay más de $5$ y menos de $20$ cerezas. ¿Cuántas hay?`, r`$3$ children can share fairly. So can $4$ children. There are more than $5$ and fewer than $20$ cherries. How many are there?`), 12, () => einzige(5, 20, 3, 4), { fallen: [[15, t(r`$3$ Kinder schaffen das. $4$ Kinder nicht.`, r`Con $3$ niños sale. Con $4$ no.`, r`It works for $3$ children, but not for $4$.`), () => 3 * 5], [16, t(r`$4$ Kinder schaffen das. $3$ Kinder nicht.`, r`Con $4$ niños sale. Con $3$ no.`, r`It works for $4$ children, but not for $3$.`), () => 4 * 4], [7, t('Probiere aus, ob beide Gruppen teilen können.', 'Prueba si los dos grupos pueden repartir.', 'Try out whether both groups can share.'), () => 3 + 4]] }),
        zahl(t(r`$2$ Kinder können gerecht teilen. $5$ Kinder auch. Es sind mehr als $11$ und weniger als $29$ Kirschen. Wie viele sind es?`, r`$2$ niños pueden repartir por igual. $5$ niños también. Hay más de $11$ y menos de $29$ cerezas. ¿Cuántas hay?`, r`$2$ children can share fairly. So can $5$ children. There are more than $11$ and fewer than $29$ cherries. How many are there?`), 20, () => einzige(11, 29, 2, 5), { fallen: [[15, t(r`$5$ Kinder schaffen das. $2$ Kinder nicht.`, r`Con $5$ niños sale. Con $2$ no.`, r`It works for $5$ children, but not for $2$.`), () => 3 * 5], [25, t(r`$5$ Kinder schaffen das. $2$ Kinder nicht.`, r`Con $5$ niños sale. Con $2$ no.`, r`It works for $5$ children, but not for $2$.`), () => 5 * 5], [10, t(r`Es sollen mehr als $11$ sein.`, r`Deben ser más de $11$.`, r`It has to be more than $11$.`), () => 2 * 5]] }),
        zahl(t(r`$3$ Kinder können gerecht teilen. $5$ Kinder auch. Es sind mehr als $20$ und weniger als $40$ Kirschen. Wie viele sind es?`, r`$3$ niños pueden repartir por igual. $5$ niños también. Hay más de $20$ y menos de $40$ cerezas. ¿Cuántas hay?`, r`$3$ children can share fairly. So can $5$ children. There are more than $20$ and fewer than $40$ cherries. How many are there?`), 30, () => einzige(20, 40, 3, 5), { fallen: [[25, t(r`$5$ Kinder schaffen das. $3$ Kinder nicht.`, r`Con $5$ niños sale. Con $3$ no.`, r`It works for $5$ children, but not for $3$.`), () => 5 * 5], [35, t(r`$5$ Kinder schaffen das. $3$ Kinder nicht.`, r`Con $5$ niños sale. Con $3$ no.`, r`It works for $5$ children, but not for $3$.`), () => 7 * 5], [15, t(r`Es sollen mehr als $20$ sein.`, r`Deben ser más de $20$.`, r`It has to be more than $20$.`), () => 3 * 5]] }),
      ],
      tipp: t(r`Zähle in Viererschritten. Prüfe jede Zahl mit $3$ Kindern.`, r`Cuenta de cuatro en cuatro. Prueba cada número con $3$ niños.`, r`Count in fours. Test each number with $3$ children.`),
      schritte: [
        s(t(r`$3$ und $4$ Kinder`, r`$3$ y $4$ niños`, r`$3$ and $4$ children`), r`$$12\geteilt3=4$$`, r`$$12\geteilt4=3$$`),
        s(t(r`$2$ und $5$ Kinder`, r`$2$ y $5$ niños`, r`$2$ and $5$ children`), r`$$20\geteilt2=10$$`, r`$$20\geteilt5=4$$`),
        s(t(r`$3$ und $5$ Kinder`, r`$3$ y $5$ niños`, r`$3$ and $5$ children`), r`$$30\geteilt3=10$$`, r`$$30\geteilt5=6$$`),
      ] },
  ],
};
