import { t, r, s, zahl } from '../../../helfer.mjs';

const alle = (a, b, p) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);
const ziffern = (n) => [...String(n)].reverse().map(Number);
/** Malnehmen als wiederholtes Zusammenzählen: der unabhängige Rechenweg */
const oft = (n, x) => Array.from({ length: n }, () => x).reduce((a, b) => a + b, 0);
/** Typischer Fehler: jede Ziffer einzeln malgenommen, alle Überträge vergessen */
const ohneUebertrag = (a, b) => Number(ziffern(a).map((x, i, l) => (i === l.length - 1 ? x * b : (x * b) % 10)).reverse().join(''));
/** Typischer Fehler: die Zehner wie Einer behandelt, die zweite Zeile nicht verschoben */
const nichtVerschoben = (a, b) => a * Math.floor(b / 10) + a * (b % 10);

export default {
  id: 'schriftlich-multiplizieren', reihe: 40, bereich: 'rechnen', farbe: 'ocker', vorher: ['schriftlich-addieren-und-subtrahieren'],
  slug: t('schriftlich-multiplizieren', 'multiplicar-por-escrito', 'written-multiplication'),
  titel: t('Schriftlich malnehmen', 'Multiplicar por escrito', 'Written multiplication'),
  kurz: t(
    'Mit Zehnerzahlen im Kopf malnehmen und große Zahlen schriftlich mit ein- und zweistelligen Zahlen.',
    'Multiplicar de cabeza por decenas y por escrito números grandes por números de una y dos cifras.',
    'Multiplying by tens in your head, and multiplying large numbers by one- and two-digit numbers on paper.',
  ),
  suche: t(
    'schriftlich multiplizieren malnehmen mal Einmaleins Zehnerzahlen Übertrag zweistellig Teilergebnis Produkt',
    'multiplicar multiplicación por escrito tablas decenas llevar dos cifras resultado parcial producto',
    'multiply times written long multiplication times tables tens carry two-digit partial product',
  ),
  merke: [
    { titel: t('Malnehmen mit Nullen', 'Multiplicar con ceros', 'Multiplying with zeros'), text: [
      t('Rechne zuerst ohne die Nullen. Hänge sie am Ende wieder an.', 'Calcula primero sin los ceros. Agrégalos al final.', 'First work it out without the zeros. Put them back at the end.'),
      r`$$6\mal4=24$$`, r`$$60\mal400=24\,000$$`,
      t('Vorne eine Null und hinten zwei Nullen: Das sind zusammen drei.', 'Un cero en el primero y dos en el segundo: en total son tres.', 'One zero in the first and two in the second: that makes three altogether.'),
    ] },
    { titel: t('Mit einer Ziffer malnehmen', 'Multiplicar por una cifra', 'Multiplying by one digit'), text: [
      { karo: { mal: [376, 4] } },
      t(r`Fang hinten an. $4\mal6=24$: Schreib $4$, merke dir $2$. Dann $4\mal7=28$, und $28+2=30$: Schreib $0$, merke dir $3$. Zum Schluss $4\mal3=12$, und $12+3=15$.`, r`Empieza por el final. $4\mal6=24$: escribe $4$ y llevas $2$. Después $4\mal7=28$, y $28+2=30$: escribe $0$ y llevas $3$. Al final $4\mal3=12$, y $12+3=15$.`, r`Start at the back. $4\mal6=24$: write $4$, remember $2$. Then $4\mal7=28$, and $28+2=30$: write $0$, remember $3$. Finally $4\mal3=12$, and $12+3=15$.`),
    ] },
    { titel: t('Mit zwei Ziffern malnehmen', 'Multiplicar por dos cifras', 'Multiplying by two digits'), text: [
      { karo: { mal: [128, 43] } },
      t(r`Zerlege die $43$ in $40$ und $3$. Die erste Zeile gehört zur $4$. Sie steht für $40$, darum endet sie eine Spalte weiter **links**. Die zweite Zeile gehört zur $3$. Dann zählst du zusammen:`, r`Descompón el $43$ en $40$ y $3$. La primera fila es del $4$. Vale $40$, por eso termina una columna más a la **izquierda**. La segunda fila es del $3$. Después sumas:`, r`Split $43$ into $40$ and $3$. The first row belongs to the $4$. It stands for $40$, so it ends one column further **left**. The second row belongs to the $3$. Then you add:`),
      r`$$5120+384=5504$$`,
      t('So schreibt man es oft in Deutschland. In anderen Ländern stehen die Zahlen untereinander. Das Ergebnis ist gleich.', 'Así se escribe a menudo en Alemania. En otros países los números van uno debajo del otro. El resultado es el mismo.', 'This is how it is often written in Germany. In other countries the numbers go under each other. The result is the same.'),
    ] },
    { titel: t('Erst überschlagen', 'Primero estima', 'Estimate first'), text: [
      t(r`$376\mal4$ liegt nahe bei $400\mal4=1600$. Kommt etwas ganz anderes heraus, rechnest du noch einmal.`, r`$376\mal4$ está cerca de $400\mal4=1600$. Si sale algo muy distinto, calcula otra vez.`, r`$376\mal4$ is close to $400\mal4=1600$. If you get something very different, work it out again.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Für ein Fest faltet jedes der $24$ Kinder einer Klasse $135$ Papierkraniche. Wie viele Kraniche werden das?`, r`Para una fiesta, cada uno de los $24$ niños de una clase dobla $135$ grullas de papel. ¿Cuántas grullas son?`, r`For a party, each of the $24$ children in a class folds $135$ paper cranes. How many cranes is that?`)],
    schritte: [
      s(t('Überschlag', 'Estimación', 'Estimate'), r`$$20\mal135=2700$$`, t('Es müssen etwas mehr sein.', 'Deben ser algunas más.', 'It must be a little more.')),
      s(t('Schriftlich rechnen', 'Calcular por escrito', 'Work it out on paper'), { karo: { mal: [135, 24] } }),
      s(t('Die beiden Zeilen', 'Las dos filas', 'The two rows'), r`$$135\mal20=2700$$`, r`$$135\mal4=540$$`, r`$$2700+540=3240$$`),
    ],
    antwort: t(r`Es werden $3240$ Kraniche.`, r`Son $3240$ grullas.`, r`That makes $3240$ cranes.`),
  },
  fehler: [
    { titel: t('Zweite Zeile nicht verschoben', 'No correr la fila', 'Not shifting the row'), text: [t(r`Bei $128\mal43$ steht die $4$ für $40$. Schreibst du beide Zeilen genau untereinander, rechnest du nur $512+384=896$. Das ist viel zu wenig.`, r`En $128\mal43$, el $4$ vale $40$. Si escribes las dos filas justo una debajo de la otra, solo calculas $512+384=896$. Es demasiado poco.`, r`In $128\mal43$ the $4$ stands for $40$. If you write both rows exactly under each other, you only work out $512+384=896$. That is far too little.`)] },
    { titel: t('Die Null in der Mitte', 'El cero del medio', 'The zero in the middle'), text: [t(r`$407\mal6=2442$. Bei $6\mal0=0$ kommt noch die gemerkte $4$ dazu. Also schreibst du $4$, nicht $0$.`, r`$407\mal6=2442$. A $6\mal0=0$ se le suma el $4$ que llevas. Entonces escribes $4$, no $0$.`, r`$407\mal6=2442$. With $6\mal0=0$ you still add the $4$ you remembered. So you write $4$, not $0$.`)] },
    { titel: t('Gemerkte Zahl zu früh addiert', 'Sumar demasiado pronto lo que llevas', 'Adding the carried number too early'), text: [t(r`Erst malnehmen, **dann** die gemerkte Zahl dazuzählen. Bei $38\mal5$ ist es $15+4=19$, also $190$.`, r`Primero multiplica y **después** suma lo que llevas. En $38\mal5$ es $15+4=19$; entonces da $190$.`, r`Multiply first, **then** add the number you remembered. In $38\mal5$ it is $15+4=19$, so $190$.`)] },
  ],
  aufgaben: [
    { id: 'nullen', niveau: 1, punkte: 3, rechner: false,
      titel: t('Wie viele Nullen?', '¿Cuántos ceros?', 'How many zeros?'),
      aufgabe: [t('Rechne im Kopf.', 'Calcula de cabeza.', 'Work it out in your head.')],
      felder: [
        zahl(r`$8\mal70=$`, 560, () => oft(8, 70), { fallen: [[56, t('Hier fehlt eine Null.', 'Falta un cero.', 'A zero is missing.'), () => 8 * 7], [5600, t('Das ist eine Null zu viel.', 'Sobra un cero.', 'That is one zero too many.'), () => 8 * 700]] }),
        zahl(r`$30\mal500=$`, 15000, () => oft(30, 500), { fallen: [[1500, t('Zähle die Nullen noch einmal: vorne eine, hinten zwei.', 'Cuenta otra vez los ceros: uno en el primero y dos en el segundo.', 'Count the zeros again: one in the first, two in the second.'), () => 3 * 500], [150000, t('Das ist eine Null zu viel.', 'Sobra un cero.', 'That is one zero too many.'), () => 300 * 500]] }),
        zahl(r`$50\mal60=$`, 3000, () => oft(50, 60), { fallen: [[300, t(r`$5\mal6=30$ hat schon eine Null. Dazu kommen noch zwei.`, r`$5\mal6=30$ ya tiene un cero. Se agregan dos más.`, r`$5\mal6=30$ already has a zero. Two more go on the end.`), () => 5 * 60]] }),
      ],
      tipp: t('Nimm nur die Ziffern ohne Nullen mal. Zähle dann die Nullen in beiden Zahlen.', 'Multiplica solo las cifras sin ceros. Después cuenta los ceros de los dos números.', 'Multiply only the digits without zeros. Then count the zeros in both numbers.'),
      schritte: [
        s(t('Eine Null', 'Un cero', 'One zero'), r`$$8\mal7=56$$`, r`$$8\mal70=560$$`),
        s(t('Drei Nullen', 'Tres ceros', 'Three zeros'), r`$$3\mal5=15$$`, r`$$30\mal500=15\,000$$`),
        s(t('Achtung, noch eine Null', 'Atención: un cero más', 'Watch out, one more zero'), t(r`$5\mal6=30$ endet selbst auf Null:`, r`$5\mal6=30$ ya termina en cero:`, r`$5\mal6=30$ ends in zero itself:`), r`$$50\mal60=3000$$`),
      ] },
    { id: 'eichhoernchen', niveau: 1, punkte: 3, rechner: false,
      titel: t('Fleißige Eichhörnchen', 'Ardillas trabajadoras', 'Busy squirrels'),
      aufgabe: [t(r`$3$ Eichhörnchen vergraben im Herbst Nüsse. Jedes vergräbt $267$ Nüsse.`, r`$3$ ardillas entierran nueces en otoño. Cada una entierra $267$ nueces.`, r`$3$ squirrels bury nuts in autumn. Each one buries $267$ nuts.`), { karo: { mal: [267, 3], offen: true } }],
      felder: [
        zahl(t('Wie viele Nüsse sind das zusammen?', '¿Cuántas nueces son en total?', 'How many nuts is that altogether?'), 801, () => oft(3, 267), { fallen: [[681, t('Vergiss die gemerkten Zahlen nicht.', 'No olvides lo que llevas.', 'Do not forget the numbers you remembered.'), () => ohneUebertrag(267, 3)], [270, t('Hier musst du malnehmen, nicht dazuzählen.', 'Aquí hay que multiplicar, no sumar.', 'Multiply here, do not add.'), () => 267 + 3]] }),
        zahl(t(r`Im Nachbarwald leben doppelt so viele Eichhörnchen. Auch dort vergräbt jedes $267$ Nüsse. Wie viele sind es dort?`, r`En el bosque vecino vive el doble de ardillas. Allí cada una también entierra $267$ nueces. ¿Cuántas son allí?`, r`Twice as many squirrels live in the wood next door. There, too, each one buries $267$ nuts. How many is it there?`), 1602, () => oft(6, 267), { fallen: [[1335, t(r`Doppelt so viele wie $3$ sind $6$, nicht $5$.`, r`El doble de $3$ es $6$, no $5$.`, r`Twice as many as $3$ is $6$, not $5$.`), () => 5 * 267], [2403, t('Das sind beide Wälder zusammen.', 'Esos son los dos bosques juntos.', 'That is both woods together.'), () => 9 * 267]] }),
      ],
      tipp: t(r`Fang bei den Einern an: $3\mal7=21$. Schreib $1$, merke dir $2$.`, r`Empieza por las unidades: $3\mal7=21$. Escribe $1$ y llevas $2$.`, r`Start with the ones: $3\mal7=21$. Write $1$, remember $2$.`),
      schritte: [
        s(t('Drei Eichhörnchen', 'Tres ardillas', 'Three squirrels'), { karo: { mal: [267, 3] } }, r`$$267\mal3=801$$`),
        s(t('Doppelt so viele', 'El doble', 'Twice as many'), t('Doppelt so viele Eichhörnchen vergraben doppelt so viele Nüsse:', 'El doble de ardillas entierra el doble de nueces:', 'Twice as many squirrels bury twice as many nuts:'), r`$$801\mal2=1602$$`),
      ] },
    { id: 'zwei-zeilen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Zwei Zeilen, ein Ergebnis', 'Dos filas, un resultado', 'Two rows, one result'),
      aufgabe: [t(r`Rechne $215\mal34$ in zwei Teilen.`, r`Calcula $215\mal34$ en dos partes.`, r`Work out $215\mal34$ in two parts.`), { karo: { mal: [215, 34], offen: true } }],
      felder: [
        zahl(r`$215\mal30=$`, 6450, () => oft(30, 215), { fallen: [[645, t(r`Das ist $215\mal3$. Die $3$ steht hier für $30$.`, r`Eso es $215\mal3$. Aquí el $3$ vale $30$.`, r`That is $215\mal3$. Here the $3$ stands for $30$.`), () => 215 * 3]] }),
        zahl(r`$215\mal4=$`, 860, () => oft(4, 215), { fallen: [[840, t('Vergiss die gemerkte Zahl nicht.', 'No olvides lo que llevas.', 'Do not forget the number you remembered.'), () => ohneUebertrag(215, 4)]] }),
        zahl(r`$215\mal34=$`, 7310, () => oft(34, 215), { fallen: [[1505, t('Die erste Zeile muss eine Spalte weiter links enden.', 'La primera fila debe terminar una columna más a la izquierda.', 'The first row has to end one column further left.'), () => nichtVerschoben(215, 34)]] }),
      ],
      tipp: t(r`Zerlege $34$ in $30$ und $4$. Zähle am Ende beide Teile zusammen.`, r`Descompón $34$ en $30$ y $4$. Al final suma las dos partes.`, r`Split $34$ into $30$ and $4$. Add both parts at the end.`),
      schritte: [
        s(t('Mal 30', 'Por 30', 'Times 30'), r`$$215\mal3=645$$`, r`$$215\mal30=6450$$`),
        s(t('Mal 4', 'Por 4', 'Times 4'), r`$$215\mal4=860$$`),
        s(t('Zusammen', 'En total', 'Together'), { karo: { mal: [215, 34] } }, r`$$6450+860=7310$$`),
      ] },
    { id: 'kolibri', niveau: 2, punkte: 4, rechner: false,
      titel: t('Der schnelle Kolibri', 'El colibrí veloz', 'The speedy hummingbird'),
      aufgabe: [t(r`Ein Kolibri schlägt in einer Sekunde $48$-mal mit den Flügeln.`, r`Un colibrí bate las alas $48$ veces en un segundo.`, r`A hummingbird beats its wings $48$ times in one second.`)],
      felder: [
        zahl(t(r`Wie viele Schläge sind das in $15$ Sekunden?`, r`¿Cuántos aleteos son en $15$ segundos?`, r`How many beats is that in $15$ seconds?`), 720, () => oft(15, 48), { fallen: [[288, t(r`Die $1$ steht für $10$. Verschiebe die Zeile.`, r`El $1$ vale $10$. Corre la fila.`, r`The $1$ stands for $10$. Shift the row.`), () => nichtVerschoben(48, 15)], [63, t('Hier musst du malnehmen, nicht dazuzählen.', 'Aquí hay que multiplicar, no sumar.', 'Multiply here, do not add.'), () => 48 + 15]] }),
        zahl(t('Wie viele Schläge sind es in einer Minute?', '¿Cuántos aleteos son en un minuto?', 'How many beats is it in one minute?'), 2880, () => oft(60, 48), { fallen: [[288, t(r`Eine Minute hat $60$ Sekunden, nicht $6$.`, r`Un minuto tiene $60$ segundos, no $6$.`, r`One minute has $60$ seconds, not $6$.`), () => 48 * 6], [4800, t(r`Eine Minute hat $60$ Sekunden, nicht $100$.`, r`Un minuto tiene $60$ segundos, no $100$.`, r`One minute has $60$ seconds, not $100$.`), () => 48 * 100]] }),
        zahl(t(r`Nach wie vielen ganzen Sekunden sind es zum ersten Mal mehr als $1000$ Schläge?`, r`¿Después de cuántos segundos enteros son por primera vez más de $1000$ aleteos?`, r`After how many whole seconds are there more than $1000$ beats for the first time?`), 21, () => alle(1, 99, (n) => oft(n, 48) > 1000)[0], { fallen: [[20, t(r`Nach $20$ Sekunden sind es erst $960$.`, r`Después de $20$ segundos son apenas $960$.`, r`After $20$ seconds there are only $960$.`), () => Math.floor(1000 / 48)]] }),
      ],
      tipp: t(r`Eine Minute hat $60$ Sekunden. Für $1000$ probierst du am besten zuerst $20$ Sekunden.`, r`Un minuto tiene $60$ segundos. Para llegar a $1000$, prueba primero con $20$ segundos.`, r`One minute has $60$ seconds. To get to $1000$, it is best to try $20$ seconds first.`),
      schritte: [
        s(t('15 Sekunden', '15 segundos', '15 seconds'), { karo: { mal: [48, 15] } }, r`$$48\mal15=720$$`),
        s(t('Eine Minute', 'Un minuto', 'One minute'), r`$$48\mal60=2880$$`),
        s(t('Mehr als 1000', 'Más de 1000', 'More than 1000'), r`$$48\mal20=960$$`, r`$$48\mal21=1008$$`, t(r`Also nach $21$ Sekunden.`, r`Entonces, después de $21$ segundos.`, r`So after $21$ seconds.`)),
      ] },
    { id: 'fast-gleich', niveau: 3, punkte: 4, rechner: false,
      titel: t('Fast gleich', 'Casi igual', 'Almost the same'),
      aufgabe: [t(r`Tilda sagt: „$36\mal25$ und $35\mal26$ haben die gleichen Ziffern. Also kommt das Gleiche heraus.“ Prüfe das.`, r`Tilda dice: «$36\mal25$ y $35\mal26$ tienen las mismas cifras. Entonces dan lo mismo». Compruébalo.`, r`Tilda says: “$36\mal25$ and $35\mal26$ have the same digits. So the results are the same.” Check this.`)],
      felder: [
        zahl(r`$36\mal25=$`, 900, () => oft(25, 36), { fallen: [[252, t(r`Die $2$ steht für $20$. Verschiebe die Zeile.`, r`El $2$ vale $20$. Corre la fila.`, r`The $2$ stands for $20$. Shift the row.`), () => nichtVerschoben(36, 25)]] }),
        zahl(r`$35\mal26=$`, 910, () => oft(26, 35), { fallen: [[280, t(r`Die $2$ steht für $20$. Verschiebe die Zeile.`, r`El $2$ vale $20$. Corre la fila.`, r`The $2$ stands for $20$. Shift the row.`), () => nichtVerschoben(35, 26)], [900, t('Rechne nach. Es ist nicht ganz gleich.', 'Calcula otra vez. No es exactamente igual.', 'Check again. It is not quite the same.'), () => 36 * 25]] }),
        zahl(t(r`Rechne geschickt: $99\mal47=$`, r`Calcula con astucia: $99\mal47=$`, r`Work it out the clever way: $99\mal47=$`), 4653, () => oft(99, 47), { fallen: [[4700, t(r`Das ist $100\mal47$. Es ist einmal $47$ zu viel.`, r`Eso es $100\mal47$. Sobra una vez $47$.`, r`That is $100\mal47$. It is one $47$ too many.`), () => 100 * 47]] }),
      ],
      tipp: t(r`$99$ ist fast $100$. Rechne $100\mal47$ und nimm etwas weg.`, r`$99$ es casi $100$. Calcula $100\mal47$ y quita algo.`, r`$99$ is almost $100$. Work out $100\mal47$ and take something away.`),
      schritte: [
        s(t('Erste Rechnung', 'Primera cuenta', 'First calculation'), { karo: { mal: [36, 25] } }, r`$$36\mal25=900$$`),
        s(t('Zweite Rechnung', 'Segunda cuenta', 'Second calculation'), { karo: { mal: [35, 26] } }, r`$$35\mal26=910$$`, t('Tilda hat nicht recht. Der Platz einer Ziffer zählt.', 'Tilda no tiene razón. El lugar de cada cifra cuenta.', 'Tilda is wrong. The place of a digit matters.')),
        s(t('Geschickt rechnen', 'Calcular con astucia', 'The clever way'), r`$$100\mal47=4700$$`, r`$$4700-47=4653$$`),
      ] },
    { id: 'echo-zahlen', niveau: 3, punkte: 4, rechner: false,
      titel: t('Zahlen mit Echo', 'Números con eco', 'Numbers with an echo'),
      aufgabe: [t(r`Bei $143$ gibt es manchmal ein Echo: Die erste Ziffer kommt am Ende wieder. Rechne und suche das Muster.`, r`Con $143$ a veces hay eco: la primera cifra vuelve al final. Calcula y busca el patrón.`, r`With $143$ there is sometimes an echo: the first digit comes back at the end. Work it out and look for the pattern.`)],
      felder: [
        zahl(r`$143\mal7=$`, 1001, () => oft(7, 143), { fallen: [[781, t('Vergiss die gemerkten Zahlen nicht.', 'No olvides lo que llevas.', 'Do not forget the numbers you remembered.'), () => ohneUebertrag(143, 7)]] }),
        zahl(r`$143\mal14=$`, 2002, () => oft(14, 143), { fallen: [[715, t(r`Die $1$ steht für $10$. Verschiebe die Zeile.`, r`El $1$ vale $10$. Corre la fila.`, r`The $1$ stands for $10$. Shift the row.`), () => nichtVerschoben(143, 14)]] }),
        zahl(t(r`Mit welcher Zahl musst du $143$ malnehmen, damit $5005$ herauskommt?`, r`¿Por qué número debes multiplicar $143$ para obtener $5005$?`, r`What number do you have to multiply $143$ by to get $5005$?`), 35, () => alle(1, 99, (n) => oft(n, 143) === 5005)[0], { fallen: [[5, t(r`$143\mal5$ ist nur $715$. Denk an $143\mal7=1001$.`, r`$143\mal5$ es solo $715$. Piensa en $143\mal7=1001$.`, r`$143\mal5$ is only $715$. Think of $143\mal7=1001$.`)], [28, t(r`Damit kommt $4004$ heraus.`, r`Con ese sale $4004$.`, r`That gives you $4004$.`), () => 4004 / 143]] }),
      ],
      tipp: t(r`$5005$ ist $5$-mal $1001$. Und $1001$ kennst du schon.`, r`$5005$ es $5$ veces $1001$. Y $1001$ ya lo conoces.`, r`$5005$ is $5$ times $1001$. And you already know $1001$.`),
      schritte: [
        s(t('Mal 7', 'Por 7', 'Times 7'), { karo: { mal: [143, 7] } }, r`$$143\mal7=1001$$`),
        s(t('Mal 14', 'Por 14', 'Times 14'), t(r`$14$ ist das Doppelte von $7$. Also verdoppelt sich auch das Ergebnis:`, r`$14$ es el doble de $7$. Entonces el resultado también se duplica:`, r`$14$ is double $7$. So the result doubles too:`), r`$$143\mal14=2002$$`),
        s(t('Fünfmal 1001', 'Cinco veces 1001', 'Five times 1001'), t(r`Du brauchst $5$-mal die $7$:`, r`Necesitas $5$ veces el $7$:`, r`You need $5$ times the $7$:`), r`$$5\mal7=35$$`, r`$$143\mal35=5005$$`),
      ] },
  ],
};
