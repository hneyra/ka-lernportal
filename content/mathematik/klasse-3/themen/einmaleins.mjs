import { t, r, s, zahl, punktefeld } from '../../../helfer.mjs';

const alle = (a, b, p) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);
/** Der unabhängige Rechenweg: mal als wiederholtes Plus, geteilt als Suche in der Reihe */
const mal = (a, b) => Array(a).fill(b).reduce((x, y) => x + y, 0);
const teile = (a, b) => alle(0, 100, (x) => mal(x, b) === a)[0];

export default {
  id: 'einmaleins', reihe: 50, bereich: 'mal-geteilt', farbe: 'ocker', vorher: ['klasse-2/einmaleins-reihen', 'zahlen-bis-1000'],
  slug: t('einmaleins', 'tablas-de-multiplicar', 'times-tables'),
  titel: t('Einmaleins und Teilen', 'Tablas de multiplicar y dividir', 'Times tables and dividing'),
  kurz: t(
    'Malaufgaben sehen, schwere Aufgaben aus leichten machen und mit der Umkehraufgabe teilen.',
    'Ver multiplicaciones, sacar las difíciles de las fáciles y dividir con la operación inversa.',
    'Seeing multiplications, making hard facts from easy ones and dividing with the inverse.',
  ),
  suche: t(
    'kleines Einmaleins Malaufgaben malnehmen multiplizieren teilen dividieren Umkehraufgabe Tauschaufgabe Nachbaraufgabe Kernaufgabe Quadratzahl Reihe Punktefeld',
    'tablas de multiplicar multiplicación dividir división operación inversa orden cuadrado puntos serie',
    'times tables multiplication facts multiply divide division inverse array dots square numbers swap',
  ),
  merke: [
    { titel: t('Mal heißt: immer gleich viele', 'Por: siempre la misma cantidad', 'Times means: equal rows'), text: [
      { figur: punktefeld(4, 6), alt: t('Punktefeld mit 4 Reihen. In jeder Reihe sind 6 Punkte.', 'Puntos en 4 filas. En cada fila hay 6 puntos.', 'Dots in 4 rows. There are 6 dots in each row.') },
      t(r`$4$ Reihen mit je $6$ Punkten:`, r`$4$ filas con $6$ puntos cada una:`, r`$4$ rows with $6$ dots each:`),
      r`$$4\mal6=6+6+6+6=24$$`,
      t(r`Dreh das Feld: Dann sind es $6$ Reihen mit je $4$ Punkten. Es bleiben $24$ Punkte.`, r`Gira el dibujo: ahora son $6$ filas con $4$ puntos cada una. Siguen siendo $24$ puntos.`, r`Turn the picture: now there are $6$ rows with $4$ dots each. There are still $24$ dots.`),
      r`$$6\mal4=24$$`,
    ] },
    { titel: t('Schwer? Hol dir eine leichte Aufgabe!', '¿Difícil? ¡Busca una fácil!', 'Tricky? Use an easy one!'), text: [
      t(r`Aufgaben mit $10$, $5$ und $2$ sind leicht. Bei $9$ Reihen rechnest du erst $10$ Reihen. Dann nimmst du eine weg:`, r`Las cuentas con $10$, $5$ y $2$ son fáciles. Para $9$ filas, calcula primero $10$. Después quita una:`, r`Facts with $10$, $5$ and $2$ are easy. For $9$ rows, work out $10$ rows first. Then take one away:`),
      r`$$10\mal7=70$$`, r`$$9\mal7=70-7=63$$`,
      t(r`Oder du teilst das Feld auf. $8$ Punkte sind $5$ und $3$:`, r`O divides el dibujo en dos partes. $8$ puntos son $5$ y $3$:`, r`Or you split the picture. $8$ dots are $5$ and $3$:`),
      { figur: punktefeld(6, 8, { trenn: 5 }), alt: t('Punktefeld mit 6 Reihen. In jeder Reihe sind 5 volle und 3 leere Punkte.', 'Puntos en 6 filas. En cada fila hay 5 puntos llenos y 3 vacíos.', 'Dots in 6 rows. In each row there are 5 filled and 3 empty dots.') },
      r`$$6\mal8=6\mal5+6\mal3$$`, r`$$30+18=48$$`,
    ] },
    { titel: t('Teilen ist mal rückwärts', 'Dividir es multiplicar al revés', 'Dividing is times backwards'), text: [
      t(r`Bei $63\geteilt9$ fragst du: Wie oft passt die $9$ in die $63$?`, r`En $63\geteilt9$ te preguntas: ¿cuántas veces cabe el $9$ en $63$?`, r`For $63\geteilt9$ you ask: how many times does $9$ go into $63$?`),
      r`$$7\mal9=63$$`, r`$$63\geteilt9=7$$`,
    ] },
    { titel: t('Mal null', 'Por cero', 'Times zero'), text: [
      t('Kein Teller, keine Kekse. Mal 0 ergibt immer 0:', 'Ningún plato, ninguna galleta. Por 0 siempre da 0:', 'No plates, no biscuits. Times 0 always gives 0:'),
      r`$$0\mal7=0$$`,
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Tarek hat $42$ Pilze gesammelt. Er legt sie in $6$ Körbe. In jedem Korb sollen gleich viele liegen. Wie viele Pilze kommen in einen Korb?`, r`Tarek juntó $42$ hongos. Los pone en $6$ cestas. En todas debe haber la misma cantidad. ¿Cuántos hongos van en una cesta?`, r`Tarek has picked $42$ mushrooms. He puts them into $6$ baskets. Every basket should hold the same number. How many mushrooms go in one basket?`)],
    schritte: [
      s(t('Welche Aufgabe passt?', '¿Qué cuenta sirve?', 'Which calculation fits?'), t(r`Er verteilt gerecht. Also: $42\geteilt6$`, r`Reparte por igual. Entonces: $42\geteilt6$`, r`He shares equally. So: $42\geteilt6$`)),
      s(t('Mal hilft beim Teilen', 'Multiplicar ayuda a dividir', 'Times helps with dividing'), t(r`Wie oft passt die $6$ in die $42$?`, r`¿Cuántas veces cabe el $6$ en $42$?`, r`How many times does $6$ go into $42$?`), r`$$7\mal6=42$$`),
      s(t('Ergebnis', 'Resultado', 'Result'), r`$$42\geteilt6=7$$`),
    ],
    antwort: t(r`In jeden Korb kommen $7$ Pilze.`, r`En cada cesta van $7$ hongos.`, r`There are $7$ mushrooms in each basket.`),
  },
  fehler: [
    { titel: t('Mal mit plus verwechselt', 'Confundir por con más', 'Mixing up times and plus'), text: [t(r`$7\mal3$ ist nicht $10$. Es ist $7$-mal die $3$, also $21$.`, r`$7\mal3$ no es $10$. Es $7$ veces el $3$, es decir, $21$.`, r`$7\mal3$ is not $10$. It is $7$ lots of $3$, so $21$.`)] },
    { titel: t('Mit der falschen Zahl weitergegangen', 'Seguir con el número equivocado', 'Stepping with the wrong number'), text: [t(r`Von $5\mal6=30$ zu $6\mal6$ kommt eine **Sechs** dazu. Es sind $36$, nicht $35$.`, r`De $5\mal6=30$ a $6\mal6$ se suma un **seis**. Son $36$, no $35$.`, r`From $5\mal6=30$ to $6\mal6$ you add one **six**. It is $36$, not $35$.`)] },
    { titel: t('Mal null vergessen', 'Olvidar por cero', 'Forgetting times zero'), text: [t(r`$4\mal0$ ist $0$, nicht $4$. Viermal nichts ist nichts.`, r`$4\mal0$ es $0$, no $4$. Cuatro veces nada es nada.`, r`$4\mal0$ is $0$, not $4$. Four times nothing is nothing.`)] },
  ],
  aufgaben: [
    { id: 'punktefeld', niveau: 1, punkte: 3, rechner: false,
      titel: t('Punkte ohne Zählen', 'Puntos sin contar uno por uno', 'Dots without counting'),
      aufgabe: [t('Schau dir die Reihen an. Du musst nicht jeden Punkt einzeln zählen.', 'Mira las filas. No tienes que contar cada punto.', 'Look at the rows. You do not have to count every dot.'), { figur: punktefeld(3, 8), alt: t('Punktefeld mit 3 Reihen. In jeder Reihe sind 8 Punkte.', 'Puntos en 3 filas. En cada fila hay 8 puntos.', 'Dots in 3 rows. There are 8 dots in each row.') }],
      felder: [
        zahl(t('Wie viele Punkte sind es?', '¿Cuántos puntos hay?', 'How many dots are there?'), 24, () => punktefeld(3, 8).punkte.length, { fallen: [[11, t(r`Das ist $3+8$. Hier brauchst du mal.`, r`Eso es $3+8$. Aquí hay que multiplicar.`, r`That is $3+8$. You need times here.`), () => 3 + 8]] }),
        zahl(t('Unten kommt noch eine gleiche Reihe dazu. Wie viele Punkte sind es dann?', 'Abajo se agrega otra fila igual. ¿Cuántos puntos hay entonces?', 'One more row like these is added at the bottom. How many dots are there then?'), 32, () => mal(4, 8), { fallen: [[27, t(r`Eine Reihe hat $8$ Punkte, nicht $3$.`, r`Una fila tiene $8$ puntos, no $3$.`, r`A row has $8$ dots, not $3$.`), () => 24 + 3], [25, t('Es kommt eine ganze Reihe dazu, nicht nur ein Punkt.', 'Se agrega una fila entera, no solo un punto.', 'A whole row is added, not just one dot.'), () => 24 + 1]] }),
        zahl(t(r`Ein anderes Feld hat $24$ Punkte in $4$ gleichen Reihen. Wie viele Punkte hat jede Reihe?`, r`Otro dibujo tiene $24$ puntos en $4$ filas iguales. ¿Cuántos puntos tiene cada fila?`, r`Another picture has $24$ dots in $4$ equal rows. How many dots are in each row?`), 6, () => teile(24, 4), { fallen: [[20, t(r`Du hast $24-4$ gerechnet. Teile die Punkte auf $4$ Reihen auf.`, r`Calculaste $24-4$. Reparte los puntos en $4$ filas.`, r`You worked out $24-4$. Share the dots between $4$ rows.`), () => 24 - 4], [8, t(r`$4\mal8$ ist mehr als $24$.`, r`$4\mal8$ es más de $24$.`, r`$4\mal8$ is more than $24$.`), () => 24 / 3]] }),
      ],
      tipp: t(r`$3$ Reihen mit je $8$: Rechne $8+8+8$.`, r`$3$ filas de $8$: calcula $8+8+8$.`, r`$3$ rows of $8$: work out $8+8+8$.`),
      schritte: [
        s(t('Das Feld', 'El dibujo', 'The picture'), r`$$3\mal8=8+8+8=24$$`),
        s(t('Eine Reihe mehr', 'Una fila más', 'One more row'), r`$$24+8=32$$`),
        s(t('Vier gleiche Reihen', 'Cuatro filas iguales', 'Four equal rows'), t(r`$4\mal6=24$, also:`, r`$4\mal6=24$; entonces:`, r`$4\mal6=24$, so:`), r`$$24\geteilt4=6$$`),
      ] },
    { id: 'leichte-nachbarn', niveau: 1, punkte: 3, rechner: false,
      titel: t('Leichte Nachbarn', 'Vecinas fáciles', 'Easy neighbours'),
      aufgabe: [t(r`Du weißt: $10\mal6=60$ und $5\mal8=40$. Benutze das!`, r`Ya sabes: $10\mal6=60$ y $5\mal8=40$. ¡Úsalo!`, r`You know: $10\mal6=60$ and $5\mal8=40$. Use it!`)],
      felder: [
        zahl(r`$9\mal6=$`, 54, () => mal(9, 6), { fallen: [[51, t(r`Nimm eine $6$ weg, nicht eine $9$.`, r`Quita un $6$, no un $9$.`, r`Take away one $6$, not a $9$.`), () => 60 - 9], [59, t(r`Es fehlt eine ganze $6$, nicht nur $1$.`, r`Falta un $6$ entero, no solo $1$.`, r`A whole $6$ is missing, not just $1$.`), () => 60 - 1], [66, t(r`$9$-mal die $6$ ist weniger als $10$-mal die $6$.`, r`$9$ veces $6$ es menos que $10$ veces $6$.`, r`$9$ lots of $6$ is less than $10$ lots of $6$.`), () => 60 + 6]] }),
        zahl(r`$6\mal8=$`, 48, () => mal(6, 8), { fallen: [[46, t(r`Es kommt eine $8$ dazu, keine $6$.`, r`Se suma un $8$, no un $6$.`, r`You add one $8$, not a $6$.`), () => 40 + 6], [45, t(r`Es kommt eine $8$ dazu, keine $5$.`, r`Se suma un $8$, no un $5$.`, r`You add one $8$, not a $5$.`), () => 40 + 5], [14, t('Das ist plus. Hier steht mal.', 'Eso es más. Aquí dice por.', 'That is plus. This is times.'), () => 6 + 8]] }),
        zahl(r`$4\mal8=$`, 32, () => mal(4, 8), { fallen: [[36, t(r`Nimm von $40$ eine $8$ weg, keine $4$.`, r`A $40$ quítale un $8$, no un $4$.`, r`Take one $8$ away from $40$, not a $4$.`), () => 40 - 4], [12, t('Das ist plus. Hier steht mal.', 'Eso es más. Aquí dice por.', 'That is plus. This is times.'), () => 4 + 8]] }),
      ],
      tipp: t(r`$9$-mal die $6$ ist um eine $6$ weniger als $10$-mal die $6$.`, r`$9$ veces $6$ es un $6$ menos que $10$ veces $6$.`, r`$9$ lots of $6$ is one $6$ less than $10$ lots of $6$.`),
      schritte: [
        s(t('Einer weniger', 'Uno menos', 'One less'), r`$$9\mal6=60-6=54$$`),
        s(t('Einer mehr', 'Uno más', 'One more'), r`$$6\mal8=40+8=48$$`),
        s(t('Wieder einer weniger', 'Otra vez uno menos', 'One less again'), r`$$4\mal8=40-8=32$$`),
      ] },
    { id: 'kaestchen', niveau: 1, punkte: 3, rechner: false,
      titel: t('Was gehört ins Kästchen?', '¿Qué va en la casilla?', 'What goes in the box?'),
      aufgabe: [t('Denk an die Umkehraufgabe.', 'Piensa en la operación inversa.', 'Think of the inverse.')],
      felder: [
        zahl(r`$\square\mal7=49$`, 7, () => teile(49, 7), { fallen: [[42, t(r`Du hast $49-7$ gerechnet. Wie oft passt die $7$ in die $49$?`, r`Calculaste $49-7$. ¿Cuántas veces cabe el $7$ en $49$?`, r`You worked out $49-7$. How many times does $7$ go into $49$?`), () => 49 - 7], [8, t(r`$8\mal7$ ist schon $56$.`, r`$8\mal7$ ya es $56$.`, r`$8\mal7$ is already $56$.`), () => 56 / 7]] }),
        zahl(r`$27\geteilt\square=3$`, 9, () => alle(1, 27, (x) => mal(3, x) === 27)[0], { fallen: [[24, t(r`Du hast $27-3$ gerechnet. Hier wird geteilt.`, r`Calculaste $27-3$. Aquí se divide.`, r`You worked out $27-3$. This is dividing.`), () => 27 - 3], [81, t(r`Die Zahl muss kleiner sein als $27$.`, r`El número tiene que ser menor que $27$.`, r`The number must be smaller than $27$.`), () => 27 * 3], [8, t(r`$3\mal8$ ist erst $24$.`, r`$3\mal8$ es solo $24$.`, r`$3\mal8$ is only $24$.`), () => 24 / 3]] }),
        zahl(r`$\square\geteilt8=5$`, 40, () => mal(5, 8), { fallen: [[13, t(r`Rechne $5\mal8$, nicht $5+8$.`, r`Calcula $5\mal8$, no $5+8$.`, r`Work out $5\mal8$, not $5+8$.`), () => 5 + 8], [45, t(r`$45$ ist in der Reihe der $9$, nicht der $8$.`, r`$45$ está en la tabla del $9$, no en la del $8$.`, r`$45$ is in the $9$ times table, not the $8$ times table.`), () => 5 * 9]] }),
      ],
      tipp: t(r`Aus $27\geteilt\square=3$ machst du $3\mal\square=27$.`, r`De $27\geteilt\square=3$ pasas a $3\mal\square=27$.`, r`Turn $27\geteilt\square=3$ into $3\mal\square=27$.`),
      schritte: [
        s(t('Erstes Kästchen', 'Primera casilla', 'First box'), r`$$49\geteilt7=7$$`),
        s(t('Zweites Kästchen', 'Segunda casilla', 'Second box'), t(r`$3\mal9=27$, also:`, r`$3\mal9=27$; entonces:`, r`$3\mal9=27$, so:`), r`$$27\geteilt9=3$$`),
        s(t('Drittes Kästchen', 'Tercera casilla', 'Third box'), t(r`$5\mal8=40$, also:`, r`$5\mal8=40$; entonces:`, r`$5\mal8=40$, so:`), r`$$40\geteilt8=5$$`),
      ] },
    { id: 'seepferdchen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Seepferdchen ziehen um', 'Caballitos de mar se mudan', 'Seahorses on the move'),
      aufgabe: [t(r`In einer Station für Meerestiere stehen $8$ kleine Becken. In jedem Becken schwimmen $3$ Seepferdchen.`, r`En un centro de animales marinos hay $8$ tanques pequeños. En cada tanque nadan $3$ caballitos de mar.`, r`A sea life centre has $8$ small tanks. There are $3$ seahorses in each tank.`)],
      felder: [
        zahl(t('Wie viele Seepferdchen sind es insgesamt?', '¿Cuántos caballitos de mar hay en total?', 'How many seahorses are there altogether?'), 24, () => mal(8, 3), { fallen: [[11, t(r`In **jedem** Becken sind $3$. Rechne mal.`, r`En **cada** tanque hay $3$. Multiplica.`, r`There are $3$ in **each** tank. Use times.`), () => 8 + 3]] }),
        zahl(t(r`Alle ziehen in $4$ größere Becken um. In jedem sind gleich viele. Wie viele Seepferdchen sind in einem Becken?`, r`Todos pasan a $4$ tanques más grandes. En cada uno hay la misma cantidad. ¿Cuántos caballitos de mar hay en un tanque?`, r`They all move into $4$ larger tanks. Every tank has the same number. How many seahorses are in one tank?`), 6, () => teile(24, 4), { fallen: [[2, t(r`Teile die Seepferdchen auf, nicht die alten Becken.`, r`Reparte los caballitos de mar, no los tanques viejos.`, r`Share out the seahorses, not the old tanks.`), () => 8 / 4], [20, t('Hier wird verteilt. Rechne geteilt, nicht minus.', 'Aquí se reparte. Divide, no restes.', 'They are being shared out. Divide, do not subtract.'), () => 24 - 4]] }),
        zahl(t(r`Danach bekommt jedes der $4$ Becken noch $2$ Seepferdchen dazu. Wie viele sind es jetzt insgesamt?`, r`Después, cada uno de los $4$ tanques recibe $2$ caballitos de mar más. ¿Cuántos hay ahora en total?`, r`Then each of the $4$ tanks gets $2$ more seahorses. How many are there altogether now?`), 32, () => mal(4, 6 + 2), { fallen: [[26, t(r`**Jedes** Becken bekommt $2$ dazu, nicht nur eines.`, r`**Cada** tanque recibe $2$ más, no solo uno.`, r`**Each** tank gets $2$ more, not just one.`), () => 24 + 2], [8, t('So viele sind jetzt in einem Becken. Gefragt sind alle zusammen.', 'Esos hay ahora en un tanque. Se pregunta por todos.', 'That is how many are in one tank now. The question is about all of them.'), () => 6 + 2]] }),
      ],
      tipp: t(r`Du brauchst erst alle Seepferdchen. Dann verteilst du sie auf $4$ Becken.`, r`Primero necesitas el total de caballitos de mar. Después repártelos en $4$ tanques.`, r`First you need the total number of seahorses. Then share them between $4$ tanks.`),
      schritte: [
        s(t('Alle zusammen', 'Todos juntos', 'All together'), r`$$8\mal3=24$$`),
        s(t('Gerecht verteilen', 'Repartir por igual', 'Share equally'), r`$$24\geteilt4=6$$`),
        s(t('Es kommen neue', 'Llegan nuevos', 'New ones arrive'), t(r`Jetzt sind in jedem Becken $6+2=8$ Seepferdchen.`, r`Ahora hay $6+2=8$ caballitos de mar en cada tanque.`, r`Now there are $6+2=8$ seahorses in each tank.`), r`$$4\mal8=32$$`),
      ] },
    { id: 'quadrate', niveau: 2, punkte: 4, rechner: false,
      titel: t('Quadrate aus Punkten', 'Cuadrados de puntos', 'Squares made of dots'),
      aufgabe: [t('Dieses Quadrat hat gleich viele Reihen wie Punkte in jeder Reihe.', 'Este cuadrado tiene tantas filas como puntos en cada fila.', 'This square has as many rows as dots in each row.'), { figur: punktefeld(6, 6), alt: t('Quadrat aus Punkten: 6 Reihen mit je 6 Punkten.', 'Cuadrado de puntos: 6 filas con 6 puntos cada una.', 'Square made of dots: 6 rows with 6 dots each.') }],
      felder: [
        zahl(t('Wie viele Punkte hat das Quadrat?', '¿Cuántos puntos tiene el cuadrado?', 'How many dots are in the square?'), 36, () => punktefeld(6, 6).punkte.length, { fallen: [[12, t(r`Das ist $6+6$. Es sind $6$ Reihen mit je $6$.`, r`Eso es $6+6$. Son $6$ filas de $6$.`, r`That is $6+6$. There are $6$ rows of $6$.`), () => 6 + 6], [24, t('Du hast nur viermal eine Seite gezählt. Innen sind auch Punkte.', 'Contaste solo cuatro veces un lado. Adentro también hay puntos.', 'You only counted one side four times. There are dots inside as well.'), () => 4 * 6]] }),
        zahl(t(r`Ein anderes Quadrat hat $81$ Punkte. Wie viele Punkte hat eine Reihe?`, r`Otro cuadrado tiene $81$ puntos. ¿Cuántos puntos tiene una fila?`, r`Another square has $81$ dots. How many dots are in one row?`), 9, () => alle(1, 20, (x) => mal(x, x) === 81)[0], { fallen: [[8, t(r`$8\mal8$ ist erst $64$.`, r`$8\mal8$ es solo $64$.`, r`$8\mal8$ is only $64$.`), () => Math.sqrt(64)]] }),
        zahl(t(r`Aus einem Quadrat mit $7$ Reihen soll eines mit $8$ Reihen werden. Wie viele Punkte kommen dazu?`, r`Un cuadrado de $7$ filas debe pasar a tener $8$ filas y seguir siendo cuadrado. ¿Cuántos puntos se agregan?`, r`A square with $7$ rows is to become a square with $8$ rows. How many dots are added?`), 15, () => punktefeld(8, 8).punkte.length - punktefeld(7, 7).punkte.length, { fallen: [[7, t('Eine Reihe allein reicht nicht. Auch rechts kommen Punkte dazu.', 'Una fila sola no alcanza. También se agregan puntos a la derecha.', 'One row is not enough. Dots are added on the right as well.')], [8, t('Unten und rechts kommen Punkte dazu.', 'Se agregan puntos abajo y a la derecha.', 'Dots are added at the bottom and on the right.')], [14, t('Die neue Ecke fehlt noch.', 'Falta la esquina nueva.', 'The new corner is still missing.'), () => 7 + 7], [16, t('Du hast die neue Ecke doppelt gezählt.', 'Contaste dos veces la esquina nueva.', 'You counted the new corner twice.'), () => 8 + 8]] }),
      ],
      tipp: t(r`Suche eine Zahl, die mit sich selbst malgenommen $81$ ergibt.`, r`Busca un número que multiplicado por sí mismo da $81$.`, r`Look for a number that gives $81$ when you multiply it by itself.`),
      schritte: [
        s(t('Sechs mal sechs', 'Seis por seis', 'Six times six'), r`$$6\mal6=36$$`),
        s(t('Rückwärts', 'Al revés', 'Backwards'), r`$$9\mal9=81$$`),
        s(t('Das größere Quadrat', 'El cuadrado más grande', 'The larger square'), r`$$7\mal7=49$$`, r`$$8\mal8=64$$`, r`$$64-49=15$$`),
      ] },
    { id: 'zahlenraetsel', niveau: 3, punkte: 5, rechner: false,
      titel: t('Zahlen gesucht', 'Se buscan números', 'Wanted: numbers'),
      aufgabe: [t('Hier passt immer genau eine Zahl.', 'Aquí siempre sirve un solo número.', 'Exactly one number fits each time.')],
      felder: [
        zahl(t(r`Meine Zahl ist in der Reihe der $6$ und in der Reihe der $8$. Sie liegt zwischen $30$ und $50$. Wie heißt sie?`, r`Mi número está en la tabla del $6$ y en la tabla del $8$. Está entre $30$ y $50$. ¿Cuál es?`, r`My number is in the $6$ times table and in the $8$ times table. It is between $30$ and $50$. What is it?`), 48, () => alle(31, 49, (x) => x % 6 === 0 && x % 8 === 0)[0], { fallen: [[24, t(r`$24$ ist in beiden Reihen, aber kleiner als $30$.`, r`$24$ está en las dos tablas, pero es menor que $30$.`, r`$24$ is in both tables, but it is less than $30$.`)], [42, t(r`$42$ ist nur in der Reihe der $6$.`, r`$42$ está solo en la tabla del $6$.`, r`$42$ is only in the $6$ times table.`), () => 6 * 7], [36, t(r`$36$ ist nur in der Reihe der $6$.`, r`$36$ está solo en la tabla del $6$.`, r`$36$ is only in the $6$ times table.`), () => 6 * 6], [40, t(r`$40$ ist nur in der Reihe der $8$.`, r`$40$ está solo en la tabla del $8$.`, r`$40$ is only in the $8$ times table.`), () => 8 * 5], [32, t(r`$32$ ist nur in der Reihe der $8$.`, r`$32$ está solo en la tabla del $8$.`, r`$32$ is only in the $8$ times table.`), () => 8 * 4]] }),
        zahl(t(r`Zwei Zahlen ergeben malgenommen $36$. Zusammengezählt ergeben sie $13$. Wie heißt die größere?`, r`Dos números multiplicados dan $36$. Sumados dan $13$. ¿Cuál es el mayor?`, r`Two numbers multiply to $36$. They add up to $13$. What is the larger one?`), 9, () => alle(0, 13, (x) => x * (13 - x) === 36 && x > 13 - x)[0], { fallen: [[4, t('Das ist die kleinere Zahl.', 'Ese es el número menor.', 'That is the smaller number.'), () => 13 - 9], [6, t(r`$6\mal6=36$ stimmt, aber $6+6$ ist nur $12$.`, r`$6\mal6=36$ está bien, pero $6+6$ es solo $12$.`, r`$6\mal6=36$ is right, but $6+6$ is only $12$.`), () => Math.sqrt(36)]] }),
        zahl(t(r`Zwei Zahlen ergeben malgenommen $40$. Die eine ist um $3$ größer als die andere. Wie heißt die kleinere?`, r`Dos números multiplicados dan $40$. Uno es $3$ mayor que el otro. ¿Cuál es el menor?`, r`Two numbers multiply to $40$. One is $3$ larger than the other. What is the smaller one?`), 5, () => alle(1, 40, (x) => x * (x + 3) === 40)[0], { fallen: [[8, t('Das ist die größere Zahl.', 'Ese es el número mayor.', 'That is the larger number.'), () => 5 + 3], [4, t(r`$4\mal10=40$ stimmt, aber von $4$ bis $10$ sind es $6$.`, r`$4\mal10=40$ está bien, pero de $4$ a $10$ hay $6$.`, r`$4\mal10=40$ is right, but from $4$ to $10$ it is $6$.`), () => 40 / 10]] }),
      ],
      tipp: t(r`Schreib alle Malaufgaben mit dem Ergebnis $36$ auf. Prüfe dann die zweite Bedingung.`, r`Escribe todas las multiplicaciones que dan $36$. Después revisa la segunda condición.`, r`Write down all the multiplications that give $36$. Then check the second clue.`),
      schritte: [
        s(t('Zwei Reihen', 'Dos tablas', 'Two tables'), t(r`Reihe der $8$ zwischen $30$ und $50$: $32$, $40$, $48$. Nur $48$ passt auch zur $6$:`, r`Tabla del $8$ entre $30$ y $50$: $32$, $40$, $48$. Solo $48$ sirve también para el $6$:`, r`The $8$ times table between $30$ and $50$: $32$, $40$, $48$. Only $48$ also fits $6$:`), r`$$6\mal8=48$$`),
        s(t('Mal und plus', 'Por y más', 'Times and plus'), r`$$9\mal4=36$$`, r`$$9+4=13$$`),
        s(t('Mal und Unterschied', 'Por y diferencia', 'Times and difference'), r`$$5\mal8=40$$`, r`$$8-5=3$$`),
      ] },
  ],
};
