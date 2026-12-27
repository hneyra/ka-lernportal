import { t, r, s, zahl, wahl, feld, rahmen, reihe, streifen } from '../../../helfer.mjs';

/** Der unabhängige Rechenweg: so oft wegnehmen, bis nichts übrig ist; geht es nicht auf, gibt es keine Antwort */
const oft = (n, je) => { let k = 0; while (n > 0) { n -= je; k++; } if (n !== 0) throw new Error('geht nicht auf'); return k; };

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
      t(r`Frag dich: Wie viele Siebener sind $42$?`, r`Pregúntate: ¿cuántas veces cabe el siete en $42$?`, r`Ask yourself: how many sevens make $42$?`),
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
        zahl(t('Wie viele Punkte sind es zusammen?', '¿Cuántos puntos hay en total?', 'How many dots are there altogether?'), 24, () => rahmen(8, 3).figur.punkte.length, { fallen: [[11, t('Das ist plus. Zähle alle Punkte.', 'Eso es una suma. Cuenta todos los puntos.', 'That is plus. Count all the dots.'), () => 8 + 3], [21, t('Ein Rahmen fehlt noch.', 'Falta un marco.', 'One frame is missing.'), () => 24 - 3]] }),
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
        zahl(r`$35\geteilt7=$`, 5, () => oft(35, 7), { fallen: [[28, t('Das ist minus. Hier steht geteilt.', 'Eso es una resta. Aquí se divide.', 'That is minus. This is divide.'), () => 35 - 7], [7, t(r`$7$ Punkte sind in einer Reihe. Wie viele Reihen sind es?`, r`Hay $7$ puntos en una fila. ¿Cuántas filas son?`, r`There are $7$ dots in one row. How many rows are there?`)]] }),
        zahl(r`$18\geteilt9=$`, 2, () => oft(18, 9), { fallen: [[9, t('Das ist minus. Hier steht geteilt.', 'Eso es una resta. Aquí se divide.', 'That is minus. This is divide.'), () => 18 - 9]] }),
        zahl(r`$48\geteilt8=$`, 6, () => oft(48, 8), { fallen: [[40, t('Das ist minus. Hier steht geteilt.', 'Eso es una resta. Aquí se divide.', 'That is minus. This is divide.'), () => 48 - 8], [5, t(r`$5\mal8$ ist erst $40$.`, r`$5\mal8$ es solo $40$.`, r`$5\mal8$ is only $40$.`), () => oft(40, 8)]] }),
      ],
      tipp: t(r`Bei $18\geteilt9$ fragst du: Wie viele Neuner sind $18$?`, r`En $18\geteilt9$ pregunta: ¿cuántas veces cabe el nueve en $18$?`, r`For $18\geteilt9$ ask: how many nines make $18$?`),
      schritte: [
        s(r`$35\geteilt7$`, r`$$5\mal7=35$$`, r`$$35\geteilt7=5$$`),
        s(r`$18\geteilt9$`, r`$$2\mal9=18$$`, r`$$18\geteilt9=2$$`),
        s(r`$48\geteilt8$`, r`$$6\mal8=48$$`, r`$$48\geteilt8=6$$`),
      ] },
    { id: 'im-zirkus', niveau: 2, punkte: 4, rechner: false,
      titel: t('Im Zirkus', 'En el circo', 'At the circus'),
      aufgabe: [t(r`$3$ Clowns jonglieren mit $18$ Bällen.`, r`$3$ payasos hacen malabares con $18$ pelotas.`, r`$3$ clowns juggle with $18$ balls.`), feld(2, 9), t('Jeder Clown hat gleich viele Bälle.', 'Cada payaso tiene las mismas pelotas.', 'Each clown has the same number of balls.')],
      felder: [
        zahl(t('Wie viele Bälle hat jeder Clown?', '¿Cuántas pelotas tiene cada payaso?', 'How many balls does each clown have?'), 6, () => oft(18, 3), { fallen: [[15, t('Das ist minus. Verteile die Bälle gerecht.', 'Eso es una resta. Reparte las pelotas por igual.', 'That is minus. Share the balls fairly.'), () => 18 - 3], [9, t(r`So wäre es bei $2$ Clowns.`, r`Así sería con $2$ payasos.`, r`That would be for $2$ clowns.`), () => oft(18, 2)]] }),
        zahl(t(r`Jeder Clown legt $2$ Bälle weg. Wie viele hat dann jeder?`, r`Cada payaso guarda $2$ pelotas. ¿Cuántas tiene entonces cada uno?`, r`Each clown puts $2$ balls away. How many does each one have then?`), 4, () => 6 - 2, { fallen: [[3, t('Weglegen heißt minus, nicht teilen.', 'Guardar es restar, no dividir.', 'Putting away means minus, not divide.'), () => 6 / 2], [16, t('Gefragt ist nur ein Clown.', 'Se pregunta por un solo payaso.', 'The question is about just one clown.'), () => 18 - 2]] }),
        zahl(t('Wie viele Bälle fliegen jetzt noch bei allen zusammen?', '¿Cuántas pelotas vuelan ahora entre todos?', 'How many balls are they all juggling with now?'), 12, () => 18 - 3 * 2, { fallen: [[16, t(r`Jeder der $3$ Clowns legt $2$ Bälle weg.`, r`Cada uno de los $3$ payasos guarda $2$ pelotas.`, r`Each of the $3$ clowns puts $2$ balls away.`), () => 18 - 2], [7, t(r`Rechne mal: $3$ Clowns, jeder hat $4$ Bälle.`, r`Multiplica: $3$ payasos, cada uno tiene $4$ pelotas.`, r`Use times: $3$ clowns, each one has $4$ balls.`), () => 3 + 4]] }),
      ],
      tipp: t(r`Wie viele Dreier sind $18$?`, r`¿Cuántas veces cabe el tres en $18$?`, r`How many threes make $18$?`),
      schritte: [
        s(t('Verteilen', 'Repartir', 'Share'), r`$$18\geteilt3=6$$`, rahmen(3, 6)),
        s(t('Weglegen', 'Guardar pelotas', 'Put away'), r`$$6-2=4$$`),
        s(t('Alle zusammen', 'Todas juntas', 'All together'), r`$$3\mal4=12$$`),
      ] },
    { id: 'drei-zahlen-vier-aufgaben', niveau: 2, punkte: 3, rechner: false,
      titel: t('Drei Zahlen, vier Aufgaben', 'Tres números, cuatro cuentas', 'Three numbers, four sums'),
      aufgabe: [t('Diese drei Zahlen gehören zusammen:', 'Estos tres números van juntos:', 'These three numbers belong together:'), reihe([4, 7, 28]), t('Mit ihnen gibt es zwei Aufgaben mit mal und zwei mit geteilt.', 'Con ellos hay dos multiplicaciones y dos divisiones.', 'They make two times sums and two divide sums.')],
      felder: [
        wahl(t('Welche Aufgabe gehört nicht dazu?', '¿Qué cuenta no es de este grupo?', 'Which sum does not belong?'), [r`$7\mal4=28$`, r`$28\geteilt4=7$`, '$7+4=11$'], 2, () => [[7, 4, 28], [28, 4, 7], [7, 4, 11]].findIndex((l) => l.some((x) => ![4, 7, 28].includes(x))), { warum: [t('Hier stehen nur die drei Zahlen.', 'Aquí solo están los tres números.', 'This uses just the three numbers.'), t('Hier stehen nur die drei Zahlen.', 'Aquí solo están los tres números.', 'This uses just the three numbers.'), null] }),
        zahl(r`$28\geteilt7=$`, 4, () => oft(28, 7), { fallen: [[21, t('Das ist minus. Hier steht geteilt.', 'Eso es una resta. Aquí se divide.', 'That is minus. This is divide.'), () => 28 - 7], [7, t(r`Prüfe: $7\mal7$ ist mehr als $28$.`, r`Comprueba: $7\mal7$ es más de $28$.`, r`Check: $7\mal7$ is more than $28$.`)]] }),
        zahl(t(r`Auch $6$, $9$ und $54$ gehören zusammen. Wie viel ist $54\geteilt9$?`, r`También $6$, $9$ y $54$ van juntos. ¿Cuánto es $54\geteilt9$?`, r`$6$, $9$ and $54$ belong together too. How much is $54\geteilt9$?`), 6, () => oft(54, 9), { fallen: [[45, t('Das ist minus. Hier steht geteilt.', 'Eso es una resta. Aquí se divide.', 'That is minus. This is divide.'), () => 54 - 9], [9, t(r`Prüfe: $9\mal9$ ist mehr als $54$.`, r`Comprueba: $9\mal9$ es más de $54$.`, r`Check: $9\mal9$ is more than $54$.`)]] }),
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
    { id: 'kaese-fuer-maeuse', niveau: 3, punkte: 4, rechner: false,
      titel: t('Käse für Mäuse', 'Queso para ratones', 'Cheese for mice'),
      aufgabe: [t('Zwei Mäuse teilen gerecht. Jede Reihe gehört einer Maus.', 'Dos ratones reparten por igual. Cada fila es de un ratón.', 'Two mice share fairly. Each row belongs to one mouse.'), feld(2, 10), t('Jeder Punkt ist ein Stück Käse.', 'Cada punto es un trozo de queso.', 'Each dot is a piece of cheese.')],
      felder: [
        zahl(t(r`Da kommen $2$ Mäuse dazu. Nun teilen $4$ Mäuse den ganzen Käse neu. Wie viele Stücke bekommt jede?`, r`Llegan $2$ ratones más. Ahora $4$ ratones reparten otra vez todo el queso. ¿Cuántos trozos recibe cada uno?`, r`Along come $2$ more mice. Now $4$ mice share all the cheese again. How many pieces does each one get?`), 5, () => oft(feld(2, 10).figur.punkte.length, 4), { fallen: [[10, t(r`So viele hatte jede bei $2$ Mäusen.`, r`Eso recibía cada uno con $2$ ratones.`, r`That was for $2$ mice.`), () => oft(20, 2)], [20, t('Das ist der ganze Käse. Teile ihn.', 'Eso es todo el queso. Repártelo.', 'That is all the cheese. Share it.'), () => 2 * 10], [8, t('Rechne nicht minus. Teile den ganzen Käse.', 'No restes. Reparte todo el queso.', 'Do not subtract. Share all the cheese.'), () => 10 - 2]] }),
        zahl(t(r`Beim nächsten Mal bekommt jede Maus nur $2$ Stücke von den $20$. Wie viele Mäuse sind es dann?`, r`La próxima vez, cada ratón recibe solo $2$ de los $20$ trozos. ¿Cuántos ratones son?`, r`Next time each mouse gets only $2$ of the $20$ pieces. How many mice are there then?`), 10, () => oft(20, 2), { fallen: [[18, t(r`Rechne nicht minus. Wie viele Zweier sind $20$?`, r`No restes. ¿Cuántas veces cabe el dos en $20$?`, r`Do not subtract. How many twos make $20$?`), () => 20 - 2], [40, t(r`Es gibt nur $20$ Stücke.`, r`Solo hay $20$ trozos.`, r`There are only $20$ pieces.`), () => 20 * 2]] }),
        wahl(t('Es kommen mehr Mäuse. Der Käse bleibt gleich. Was passiert?', 'Llegan más ratones. El queso es el mismo. ¿Qué pasa?', 'More mice come. The cheese stays the same. What happens?'), [t('Jede bekommt mehr.', 'Cada uno recibe más.', 'Each one gets more.'), t('Jede bekommt gleich viel wie vorher.', 'Cada uno recibe lo mismo que antes.', 'Each one gets the same as before.'), t('Jede bekommt weniger.', 'Cada uno recibe menos.', 'Each one gets less.')], 2, () => [20 / 4 > 20 / 2, 20 / 4 === 20 / 2, 20 / 4 < 20 / 2].indexOf(true), { warum: [t(r`Vergleiche $2$ Mäuse mit $4$ Mäusen.`, r`Compara $2$ ratones con $4$ ratones.`, r`Compare $2$ mice with $4$ mice.`), t('Neue Mäuse wollen auch Käse.', 'Los ratones nuevos también quieren queso.', 'The new mice want cheese too.'), null] }),
      ],
      tipp: t('Zähle zuerst alle Stücke zusammen.', 'Suma primero todos los trozos.', 'Add up all the pieces first.'),
      schritte: [
        s(t('Der ganze Käse', 'Todo el queso', 'All the cheese'), r`$$2\mal10=20$$`),
        s(t('Vier Mäuse', 'Cuatro ratones', 'Four mice'), r`$$20\geteilt4=5$$`),
        s(t(r`Jede bekommt $2$`, r`Cada uno recibe $2$`, r`Each one gets $2$`), r`$$20\geteilt2=10$$`, t(r`Das sind $10$ Mäuse. Je mehr Mäuse, desto weniger Käse für jede.`, r`Son $10$ ratones. Con más ratones hay menos queso para cada uno.`, r`That is $10$ mice. The more mice, the less cheese for each.`)),
      ] },
  ],
};
