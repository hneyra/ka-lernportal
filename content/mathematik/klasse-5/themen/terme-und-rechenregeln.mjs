import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const alle = (a, b, p) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);
/** Rechenbaum: Kästen { a: [x, y, Text], … } und Linien ['ap', …]; der Text darf ein Zeichen je Sprache sein */
const baum = (k, linien) => ({ x: [-0.8, 7.8], y: [-0.55, Math.max(...Object.values(k).map((q) => q[1])) + 0.55],
  strecken: [...linien.map(([o, u]) => ({ von: [k[o][0], k[o][1] - 0.42], nach: [k[u][0], k[u][1] + 0.42], stil: 'achse' })),
    ...Object.values(k).flatMap(([x, y]) => [[-0.6, -0.42, 0.6, -0.42], [0.6, -0.42, 0.6, 0.42], [0.6, 0.42, -0.6, 0.42], [-0.6, 0.42, -0.6, -0.42]].map(([a, b, c, d]) => ({ von: [x + a, y + b], nach: [x + c, y + d], stil: 'achse' })))],
  texte: Object.values(k).map(([x, y, n]) => ({ p: [x, y], n, lage: 'm' })) });
const MAL = t('·', '·', '×'), GETEILT = t(':', ':', '÷');

export default {
  id: 'terme-und-rechenregeln', reihe: 40, bereich: 'rechnen', farbe: 'indigo', vorher: ['schriftlich-rechnen'],
  slug: t('terme-und-rechenregeln', 'expresiones-y-orden', 'expressions-and-order'),
  titel: t('Terme: Was kommt zuerst?', 'Expresiones: ¿qué va primero?', 'Expressions: what comes first?'),
  kurz: t(
    'Klammern, Potenzen, Punkt vor Strich: Terme richtig ausrechnen, benennen und aus Texten aufstellen.',
    'Paréntesis, potencias, multiplicar antes que sumar: calcular expresiones, nombrarlas y escribirlas a partir de textos.',
    'Brackets, powers, multiply before you add: working out expressions, naming them and writing them from words.',
  ),
  suche: t(
    'Term Punkt vor Strich Klammer Reihenfolge Vorrang Rechenbaum Summe Differenz Produkt Quotient Summand Faktor Minuend Subtrahend Dividend Divisor Potenz Quadratzahl',
    'expresión jerarquía orden de las operaciones paréntesis árbol de cálculo suma diferencia producto cociente sumando factor minuendo sustraendo dividendo divisor potencia cuadrado',
    'expression order of operations brackets BIDMAS calculation tree sum difference product quotient factor dividend divisor power square number',
  ),
  merke: [
    { titel: t('Namen für die vier Rechenarten', 'Nombres de las cuatro operaciones', 'Names for the four operations'), text: [
      t('Ein **Term** ist ein Rechenausdruck. Jede Rechenart hat eigene Wörter:', 'Una **expresión** es un cálculo escrito. Cada operación tiene sus palabras:', 'An **expression** is a written calculation. Each operation has its own words:'),
      { tabelle: [[t('Term', 'Expresión', 'Example'), t('heißt', 'se llama', 'is called'), t('Teile', 'Partes', 'Parts')],
        ['$9+4$', t('Summe', 'suma', 'sum'), t('Summanden', 'sumandos', 'addends')],
        ['$9-4$', t('Differenz', 'diferencia', 'difference'), t('Minuend, Subtrahend', 'minuendo, sustraendo', 'minuend, subtrahend')],
        [r`$9\mal4$`, t('Produkt', 'producto', 'product'), t('Faktoren', 'factores', 'factors')],
        [r`$36\geteilt4$`, t('Quotient', 'cociente', 'quotient'), t('Dividend, Divisor', 'dividendo, divisor', 'dividend, divisor')]] },
    ] },
    { titel: t('Warum mal vor plus?', '¿Por qué multiplicar antes que sumar?', 'Why times before plus?'), text: [
      t(r`Du hast $2$ € in der Tasche und bekommst $3$-mal $4$ € dazu. Dann hast du $2+3\mal4=2+12=14$ €. Die drei Vierer gehören zusammen. Deshalb gilt: **Punkt vor Strich.**`, r`Tienes $2$ € en el bolsillo y te dan $3$ veces $4$ €. Entonces tienes $2+3\mal4=2+12=14$ €. Los tres cuatros van juntos. Por eso, **primero se multiplica y se divide; después se suma y se resta.**`, r`You have $2$ € in your pocket and get $4$ € more, $3$ times. Then you have $2+3\mal4=2+12=14$ €. The three fours belong together. That is why you **multiply and divide before you add and subtract.**`),
    ] },
    { titel: t('Die Reihenfolge', 'El orden', 'The order'), text: [
      { tabelle: [[t('Zuerst', 'Primero', 'First'), t('Klammern, die innerste zuerst', 'Paréntesis, empezando por el de más adentro', 'Brackets, innermost first')], [t('Dann', 'Después', 'Then'), t('Potenzen', 'Potencias', 'Powers')], [t('Dann', 'Después', 'Then'), t('Mal und geteilt', 'Multiplicar y dividir', 'Times and divide')], [t('Zuletzt', 'Al final', 'Last'), t('Plus und minus', 'Sumar y restar', 'Plus and minus')]] },
      t(r`Stehen nur plus und minus da, gehst du von links nach rechts. Bei mal und geteilt ist es genauso: $24\geteilt4\mal2=6\mal2=12$.`, r`Si solo hay sumas y restas, avanzas de izquierda a derecha. Con multiplicar y dividir pasa lo mismo: $24\geteilt4\mal2=6\mal2=12$.`, r`If there is only plus and minus, go from left to right. It is the same with times and divide: $24\geteilt4\mal2=6\mal2=12$.`),
    ] },
    { titel: t('Der Rechenbaum', 'El árbol de cálculo', 'The calculation tree'), text: [
      { figur: baum({ a: [1, 2.8, '9'], b: [4, 2.8, '5'], p: [2.5, 1.4, '+'], c: [6, 1.4, '3'], q: [4.25, 0, MAL] }, ['ap', 'bp', 'pq', 'cq']), alt: t('Rechenbaum: 9 und 5 führen zu plus. Dieses Ergebnis und 3 führen zu mal, ganz unten.', 'Árbol de cálculo: 9 y 5 llevan a más. Ese resultado y 3 llevan a por, abajo del todo.', 'Calculation tree: 9 and 5 lead to plus. This result and 3 lead to times, at the very bottom.') },
      t(r`Lies von oben nach unten: erst $9+5$, dann das Ergebnis mal $3$. Der Term heißt $(9+5)\mal3=14\mal3=42$. Was ganz **unten** steht, wird zuletzt gerechnet. Es gibt dem Term seinen Namen: Das hier ist ein **Produkt**.`, r`Lee de arriba hacia abajo: primero $9+5$ y luego el resultado por $3$. La expresión es $(9+5)\mal3=14\mal3=42$. Lo que está **abajo** del todo se calcula al final y le da el nombre: esto es un **producto**.`, r`Read from top to bottom: first $9+5$, then the result times $3$. The expression is $(9+5)\mal3=14\mal3=42$. What is at the very **bottom** is done last. It gives the expression its name: this is a **product**.`),
    ] },
    { titel: t('Potenzen: kurz für viele gleiche Faktoren', 'Potencias: forma corta de factores iguales', 'Powers: short for many equal factors'), text: [
      t(r`$5^3$ heißt $5\mal5\mal5=125$. Die kleine Zahl sagt, wie oft die $5$ als Faktor dasteht. Eine Zahl hoch $2$ nennt man **Quadratzahl**: $1$, $4$, $9$, $16$, $25$, $36$ …`, r`$5^3$ significa $5\mal5\mal5=125$. El número pequeño dice cuántas veces aparece el $5$ como factor. Un número elevado a $2$ se llama **cuadrado**: $1$, $4$, $9$, $16$, $25$, $36$…`, r`$5^3$ means $5\mal5\mal5=125$. The small number says how many times $5$ appears as a factor. A number to the power of $2$ is a **square number**: $1$, $4$, $9$, $16$, $25$, $36$ …`),
    ] },
    { titel: t('Vom Text zum Term', 'Del texto a la expresión', 'From words to expression'), text: [
      t(r`„Multipliziere die Summe aus $8$ und $5$ mit $6$.“ Das Wort vorn, **multipliziere**, kommt zuletzt dran. Was als Summe oder Differenz zusammengehört, kommt in eine Klammer: $(8+5)\mal6=78$.`, r`«Multiplica la suma de $8$ y $5$ por $6$». La palabra del principio, **multiplica**, se hace al final. Lo que va junto como suma o diferencia se pone entre paréntesis: $(8+5)\mal6=78$.`, r`“Multiply the sum of $8$ and $5$ by $6$.” The first word, **multiply**, is done last. A sum or difference that belongs together goes in brackets: $(8+5)\mal6=78$.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Berechne $50-\left[4\mal(11-8)+2^3\right]\mal2$.`, r`Calcula $50-\left[4\mal(11-8)+2^3\right]\mal2$.`, r`Work out $50-\left[4\mal(11-8)+2^3\right]\mal2$.`)],
    schritte: [
      s(t('Innere Klammer', 'Paréntesis de adentro', 'Inner bracket'), t(r`$11-8=3$. Es bleibt:`, r`$11-8=3$. Queda:`, r`$11-8=3$. This leaves:`), r`$$50-\left[4\mal3+2^3\right]\mal2$$`),
      s(t('Eckige Klammer', 'Corchete', 'Square bracket'), t(r`Erst die Potenz und das Mal, dann plus:`, r`Primero la potencia y la multiplicación, después la suma:`, r`First the power and the times, then plus:`), r`$$4\mal3+2^3=12+8=20$$`),
      s(t('Punkt vor Strich', 'Primero multiplicar', 'Times before minus'), r`$$50-20\mal2=50-40=10$$`),
    ],
    antwort: t(r`Der Term hat den Wert $10$. Er ist eine Differenz, denn zuletzt wird abgezogen.`, r`La expresión vale $10$. Es una diferencia, porque al final se resta.`, r`The value of the expression is $10$. It is a difference, because the last step is to subtract.`),
  },
  fehler: [
    { titel: t('Einfach von links gerechnet', 'Calcular sin más de izquierda a derecha', 'Just going from left to right'), text: [t(r`$7+3\mal5$ ist $22$, nicht $50$. Unterstreiche zuerst alles mit mal und geteilt.`, r`$7+3\mal5$ es $22$, no $50$. Primero subraya todas las multiplicaciones y divisiones.`, r`$7+3\mal5$ is $22$, not $50$. First underline everything with times and divide.`)] },
    { titel: t('Plus vor minus', 'Sumar antes que restar', 'Plus before minus'), text: [t(r`$20-8+5$ ist $17$, nicht $7$. Plus und minus sind gleich wichtig. Hier gilt: von links nach rechts.`, r`$20-8+5$ es $17$, no $7$. Sumar y restar tienen la misma importancia. Aquí se avanza de izquierda a derecha.`, r`$20-8+5$ is $17$, not $7$. Plus and minus are equally important. Here you go from left to right.`)] },
    { titel: t('Hoch ist nicht mal', 'Elevar no es multiplicar', 'A power is not times'), text: [t(r`$2^3$ ist $2\mal2\mal2=8$, nicht $2\mal3=6$.`, r`$2^3$ es $2\mal2\mal2=8$, no $2\mal3=6$.`, r`$2^3$ is $2\mal2\mal2=8$, not $2\mal3=6$.`)] },
  ],
  aufgaben: [
    { id: 'rechenbaum', niveau: 1, punkte: 4, rechner: false,
      titel: t('Ein Baum aus Zahlen', 'Un árbol de números', 'A tree of numbers'),
      aufgabe: [t('Lies den Rechenbaum von oben nach unten.', 'Lee el árbol de cálculo de arriba hacia abajo.', 'Read the calculation tree from top to bottom.'),
        { figur: baum({ a: [3, 2.8, '4'], b: [6, 2.8, '2'], p: [4.5, 1.4, '+'], c: [1, 1.4, '36'], q: [2.75, 0, GETEILT] }, ['ap', 'bp', 'pq', 'cq']), alt: t('Rechenbaum: 4 und 2 führen zu plus. Links davon steht 36. 36 und das Ergebnis führen zu geteilt, ganz unten.', 'Árbol de cálculo: 4 y 2 llevan a más. A la izquierda está 36. 36 y ese resultado llevan a entre, abajo del todo.', 'Calculation tree: 4 and 2 lead to plus. To the left is 36. 36 and this result lead to divide, at the very bottom.') }],
      felder: [
        wahl(t('Welcher Term gehört dazu?', '¿Qué expresión corresponde?', 'Which expression goes with it?'), [r`$36\geteilt4+2$`, r`$36\geteilt(4+2)$`, r`$(4+2)\geteilt36$`, r`$(36+4)\geteilt2$`], 1, () => [11, 6, 6 / 36, 20].indexOf(36 / (4 + 2)), { warum: [t('Ohne Klammer wird zuerst geteilt.', 'Sin paréntesis se divide primero.', 'Without brackets you divide first.'), null, t(r`Die $36$ steht links, sie wird geteilt.`, r`El $36$ está a la izquierda: es el que se divide.`, r`$36$ is on the left, so it is the one being divided.`), t(r`Zusammengezählt werden $4$ und $2$.`, r`Los que se suman son $4$ y $2$.`, r`$4$ and $2$ are the ones being added.`)] }),
        zahl(t('Welchen Wert hat der Term?', '¿Cuánto vale la expresión?', 'What is its value?'), 6, () => alle(1, 36, (x) => x * (4 + 2) === 36)[0], { fallen: [[11, t(r`Das ist $36\geteilt4+2$. Im Baum kommt zuerst plus.`, r`Eso es $36\geteilt4+2$. En el árbol, primero va la suma.`, r`That is $36\geteilt4+2$. In the tree, plus comes first.`), () => 36 / 4 + 2]] }),
        wahl(t('Wie heißt der Term?', '¿Cómo se llama la expresión?', 'What is the expression called?'), [t('Summe', 'suma', 'sum'), t('Differenz', 'diferencia', 'difference'), t('Produkt', 'producto', 'product'), t('Quotient', 'cociente', 'quotient')], 3, 'begriff', { warum: [t('Plus kommt vor, aber nicht zuletzt.', 'Hay una suma, pero no es lo último.', 'There is a plus, but it is not last.'), t('Hier wird nichts abgezogen.', 'Aquí no se resta nada.', 'Nothing is subtracted here.'), t('Hier wird nichts malgenommen.', 'Aquí no se multiplica nada.', 'Nothing is multiplied here.'), null] }),
      ],
      tipp: t('Ganz unten steht, was zuletzt gerechnet wird.', 'Abajo del todo está lo que se calcula al final.', 'At the very bottom is what you do last.'),
      schritte: [
        s(t('Oben anfangen', 'Empezar arriba', 'Start at the top'), r`$$4+2=6$$`),
        s(t('Dann nach unten', 'Luego hacia abajo', 'Then go down'), r`$$36\geteilt6=6$$`, t(r`Als ein Term geschrieben: $36\geteilt(4+2)$. Die Klammer sorgt dafür, dass plus zuerst drankommt.`, r`En una sola expresión: $36\geteilt(4+2)$. El paréntesis hace que la suma vaya primero.`, r`As one expression: $36\geteilt(4+2)$. The brackets make sure that plus comes first.`)),
        s(t('Der Name', 'El nombre', 'The name'), t('Zuletzt wird geteilt. Also ist es ein Quotient.', 'Al final se divide. Entonces es un cociente.', 'The last step is to divide. So it is a quotient.')),
      ] },
    { id: 'flohmarkt', niveau: 1, punkte: 4, rechner: false,
      titel: t('Auf dem Flohmarkt', 'En el mercado de pulgas', 'At the flea market'),
      aufgabe: [t(r`Kaja verkauft $6$ Comics für je $3$ € und $2$ Spiele für je $7$ €. Für ihren Tisch muss sie $8$ € bezahlen.`, r`Kaja vende $6$ cómics a $3$ € cada uno y $2$ juegos a $7$ € cada uno. Por su mesa tiene que pagar $8$ €.`, r`Kaja sells $6$ comics for $3$ € each and $2$ games for $7$ € each. She has to pay $8$ € for her table.`)],
      felder: [
        wahl(t('Welcher Term gibt an, wie viel Geld ihr bleibt?', '¿Qué expresión indica cuánto dinero le queda?', 'Which expression tells you how much money she has left?'), [r`$6\mal3+2\mal7-8$`, r`$(6+3)\mal(2+7)-8$`, r`$6\mal3+2\mal7+8$`, r`$6\mal3-2\mal7-8$`], 0, () => [24, 73, 40, -4].indexOf([3, 3, 3, 3, 3, 3, 7, 7, -8].reduce((a, b) => a + b)), { warum: [null, t('Zahl und Preis gehören mit mal zusammen.', 'La cantidad y el precio se multiplican.', 'The number and the price are multiplied.'), t('Den Tisch muss sie bezahlen, das Geld geht weg.', 'La mesa la paga ella; ese dinero se va.', 'She has to pay for the table, so that money goes.'), t('Auch für die Spiele bekommt sie Geld.', 'Por los juegos también recibe dinero.', 'She gets money for the games too.')] }),
        zahl(t('Wie viel Geld bleibt ihr?', '¿Cuánto le queda?', 'How much money does she have left?'), 24, () => [3, 3, 3, 3, 3, 3, 7, 7, -8].reduce((a, b) => a + b), { einheit: '€', fallen: [[32, t('Zieh noch den Preis für den Tisch ab.', 'Resta todavía lo que cuesta la mesa.', 'Subtract the price of the table as well.'), () => 6 * 3 + 2 * 7], [132, t('Du hast von links nach rechts gerechnet. Punkt vor Strich!', 'Calculaste de izquierda a derecha. ¡Primero se multiplica!', 'You went from left to right. Multiply first!'), () => (6 * 3 + 2) * 7 - 8]] }),
        zahl(t(r`Kurz vor Schluss verkauft sie noch $5$ Comics zum halben Preis. Wie viel Geld hat sie am Ende?`, r`Casi al final vende otros $5$ cómics a mitad de precio. ¿Cuánto dinero tiene al final?`, r`Just before the end she sells another $5$ comics at half price. How much money does she have in the end?`), 31.5, () => 24 + (5 * 3) / 2, { einheit: '€', fallen: [[39, t('Zum halben Preis, nicht zum vollen.', 'A mitad de precio, no al precio completo.', 'At half price, not full price.'), () => 24 + 5 * 3]] }),
      ],
      tipp: t('Rechne erst aus, was sie für alle Comics bekommt und was für alle Spiele.', 'Calcula primero lo que recibe por todos los cómics y por todos los juegos.', 'First work out what she gets for all the comics and for all the games.'),
      schritte: [
        s(t('Term aufstellen', 'Escribir la expresión', 'Write the expression'), t(r`Comics: $6\mal3$. Spiele: $2\mal7$. Der Tisch kostet $8$.`, r`Cómics: $6\mal3$. Juegos: $2\mal7$. La mesa cuesta $8$.`, r`Comics: $6\mal3$. Games: $2\mal7$. The table costs $8$.`)),
        s(t('Ausrechnen', 'Calcular', 'Work it out'), r`$$6\mal3+2\mal7-8$$`, r`$$18+14-8=24$$`),
        s(t('Noch fünf Comics', 'Otros cinco cómics', 'Five more comics'), t(r`Ein Comic kostet jetzt $1.50$ €.`, r`Un cómic cuesta ahora $1.50$ €.`, r`One comic now costs $1.50$ €.`), r`$$24+5\mal1.5=24+7.5=31.5$$`),
      ] },
    { id: 'klammern-wandern', niveau: 2, punkte: 4, rechner: false,
      titel: t('Wandernde Klammern', 'Paréntesis que se mueven', 'Brackets on the move'),
      aufgabe: [t('Viermal dieselben Zahlen und Zeichen. Nur die Klammern sind anders.', 'Cuatro veces los mismos números y signos. Solo cambian los paréntesis.', 'The same numbers and signs four times. Only the brackets are different.')],
      felder: [
        zahl(r`$30-12\geteilt3+3=$`, 29, () => 30 - 4 + 3, { fallen: [[9, t('Teilen kommt vor minus.', 'Dividir va antes que restar.', 'Divide before you subtract.'), () => (30 - 12) / 3 + 3], [23, t(r`Von links nach rechts: erst $30-4$, dann plus $3$.`, r`De izquierda a derecha: primero $30-4$, luego más $3$.`, r`From left to right: first $30-4$, then plus $3$.`), () => 30 - (4 + 3)]] }),
        zahl(r`$(30-12)\geteilt3+3=$`, 9, () => [30, -12].reduce((a, b) => a + b) / 3 + 3, { fallen: [[3, t(r`Um $3+3$ steht keine Klammer.`, r`$3+3$ no está entre paréntesis.`, r`There are no brackets around $3+3$.`), () => 18 / 6]] }),
        zahl(r`$30-12\geteilt(3+3)=$`, 28, () => 30 - 12 / 6, { fallen: [[3, t(r`Um $30-12$ steht keine Klammer.`, r`$30-12$ no está entre paréntesis.`, r`There are no brackets around $30-12$.`), () => 18 / 6]] }),
        zahl(r`$(30-12)\geteilt(3+3)=$`, 3, () => 18 / 6, { fallen: [[9, t(r`Rechne beide Klammern aus, bevor du teilst.`, r`Calcula los dos paréntesis antes de dividir.`, r`Work out both brackets before you divide.`), () => 18 / 3 + 3]] }),
      ],
      tipp: t('Unterstreiche jedes Mal, was zuerst drankommt.', 'Subraya cada vez lo que va primero.', 'Each time, underline what comes first.'),
      schritte: [
        s(t('Ohne Klammern', 'Sin paréntesis', 'Without brackets'), r`$$12\geteilt3=4$$`, r`$$30-4+3=29$$`),
        s(t('Klammer vorn', 'Paréntesis al principio', 'Brackets at the front'), r`$$(30-12)\geteilt3+3=6+3=9$$`),
        s(t('Klammer hinten', 'Paréntesis al final', 'Brackets at the back'), r`$$30-12\geteilt(3+3)=30-2=28$$`),
        s(t('Zwei Klammern', 'Dos paréntesis', 'Two pairs of brackets'), r`$$(30-12)\geteilt(3+3)=18\geteilt6=3$$`),
      ] },
    { id: 'in-worten', niveau: 2, punkte: 5, rechner: false,
      titel: t('Terme in Worten', 'Expresiones con palabras', 'Expressions in words'),
      aufgabe: [t('Schreib zuerst den Term auf. Rechne ihn dann aus.', 'Primero escribe la expresión. Después calcúlala.', 'First write down the expression. Then work it out.')],
      felder: [
        zahl(t(r`Subtrahiere $15$ vom Produkt aus $9$ und $7$.`, r`Resta $15$ al producto de $9$ y $7$.`, r`Subtract $15$ from the product of $9$ and $7$.`), 48, () => Array(9).fill(7).reduce((a, b) => a + b) - 15, { fallen: [[1, t('Produkt heißt mal, nicht plus.', 'Producto es multiplicar, no sumar.', 'Product means times, not plus.'), () => 9 + 7 - 15]] }),
        zahl(t(r`Dividiere die Summe aus $26$ und $14$ durch $8$.`, r`Divide la suma de $26$ y $14$ entre $8$.`, r`Divide the sum of $26$ and $14$ by $8$.`), 5, () => alle(1, 40, (x) => 8 * x === 26 + 14)[0], { fallen: [[27.75, t('Erst die ganze Summe, dann teilen. Du brauchst eine Klammer.', 'Primero toda la suma, después dividir. Necesitas un paréntesis.', 'First the whole sum, then divide. You need brackets.'), () => 26 + 14 / 8]] }),
        zahl(t(r`Verdopple die Differenz aus $31$ und $12$.`, r`Duplica la diferencia entre $31$ y $12$.`, r`Double the difference between $31$ and $12$.`), 38, () => 31 - 12 + (31 - 12), { fallen: [[50, t('Verdopple die ganze Differenz, nicht nur die erste Zahl.', 'Duplica toda la diferencia, no solo el primer número.', 'Double the whole difference, not just the first number.'), () => 2 * 31 - 12], [7, t('Du hast nur die zweite Zahl verdoppelt.', 'Duplicaste solo el segundo número.', 'You only doubled the second number.'), () => 31 - 2 * 12]] }),
        wahl(t(r`Addiere zum Quadrat von $4$ den Quotienten aus $45$ und $9$. Welcher Term passt?`, r`Suma al cuadrado de $4$ el cociente de $45$ y $9$. ¿Qué expresión corresponde?`, r`Add the quotient of $45$ and $9$ to the square of $4$. Which expression fits?`), [r`$4\mal2+45\geteilt9$`, r`$4^2+45\geteilt9$`, r`$(4^2+45)\geteilt9$`, r`$4^2+45\mal9$`], 1, () => [13, 21, 61 / 9, 421].indexOf(4 * 4 + 45 / 9), { warum: [t(r`Das Quadrat von $4$ ist $4\mal4$, nicht $4\mal2$.`, r`El cuadrado de $4$ es $4\mal4$, no $4\mal2$.`, r`The square of $4$ is $4\mal4$, not $4\mal2$.`), null, t(r`Hier würde auch das Quadrat geteilt.`, r`Así también se dividiría el cuadrado.`, r`This would divide the square as well.`), t('Quotient heißt geteilt.', 'Cociente es dividir.', 'Quotient means divide.')] }),
      ],
      tipp: t('Das erste Wort sagt dir, was du zuletzt rechnest.', 'La primera palabra dice qué se calcula al final.', 'The first word tells you what to do last.'),
      schritte: [
        s(t('Produkt minus 15', 'Producto menos 15', 'Product minus 15'), r`$$9\mal7-15=63-15=48$$`),
        s(t('Summe geteilt durch 8', 'Suma entre 8', 'Sum divided by 8'), r`$$(26+14)\geteilt8=40\geteilt8=5$$`),
        s(t('Doppelte Differenz', 'Doble de la diferencia', 'Double the difference'), r`$$2\mal(31-12)=2\mal19=38$$`),
        s(t('Quadrat plus Quotient', 'Cuadrado más cociente', 'Square plus quotient'), r`$$4^2+45\geteilt9=16+5=21$$`),
      ] },
    { id: 'papier-falten', niveau: 2, punkte: 5, rechner: false,
      titel: t('Papier falten', 'Doblar papel', 'Folding paper'),
      aufgabe: [t('Malik faltet ein Blatt Papier immer wieder in der Mitte. Jedes Mal verdoppelt sich die Zahl der Lagen.', 'Malik dobla una hoja de papel por la mitad una y otra vez. Cada vez se duplica el número de capas.', 'Malik keeps folding a sheet of paper in half. Each time, the number of layers doubles.')],
      felder: [
        zahl(t(r`Wie viele Lagen sind es nach $5$-mal Falten?`, r`¿Cuántas capas hay después de doblar $5$ veces?`, r`How many layers are there after folding $5$ times?`), 32, () => { let n = 1; for (let i = 0; i < 5; i++) n += n; return n; }, { fallen: [[10, t(r`$2^5$ ist nicht $2\mal5$. Verdopple Schritt für Schritt.`, r`$2^5$ no es $2\mal5$. Duplica paso a paso.`, r`$2^5$ is not $2\mal5$. Double step by step.`), () => 2 * 5], [16, t(r`So viele sind es nach $4$-mal Falten.`, r`Esas son después de doblar $4$ veces.`, r`That is after folding $4$ times.`), () => 2 ** 4]] }),
        zahl(t(r`Wie oft muss er falten, bis es mehr als $100$ Lagen sind?`, r`¿Cuántas veces debe doblar para tener más de $100$ capas?`, r`How many times does he have to fold to get more than $100$ layers?`), 7, () => alle(1, 20, (n) => 2 ** n > 100)[0], { fallen: [[6, t(r`Nach $6$-mal Falten sind es erst $64$.`, r`Después de doblar $6$ veces son apenas $64$.`, r`After folding $6$ times it is only $64$.`)], [50, t('Es wird jedes Mal verdoppelt, nicht 2 dazugezählt.', 'Cada vez se duplica, no se suman 2.', 'It doubles each time. You do not just add 2.'), () => 100 / 2]] }),
        wahl(t('Welche Zahl ist am größten?', '¿Cuál es el mayor?', 'Which one is the largest?'), ['$2^5$', '$5^2$', '$3^3$', r`$3\mal10$`], 0, () => { const l = [2 * 2 * 2 * 2 * 2, 5 * 5, 3 * 3 * 3, 30]; return l.indexOf(Math.max(...l)); }, { warum: [null, t(r`Das ist nur $5\mal5=25$. Rechne auch die anderen aus.`, r`Eso es solo $5\mal5=25$. Calcula también las otras.`, r`That is only $5\mal5=25$. Work out the others too.`), t(r`Das ist $3\mal3\mal3=27$. Eine Zahl ist noch größer.`, r`Eso es $3\mal3\mal3=27$. Hay un número todavía mayor.`, r`That is $3\mal3\mal3=27$. One number is even bigger.`), t(r`$30$ ist nah dran, aber $2^5$ ist mehr.`, r`$30$ está cerca, pero $2^5$ es más.`, r`$30$ is close, but $2^5$ is more.`)] }),
        zahl(t(r`Welche Quadratzahl liegt zwischen $150$ und $180$?`, r`¿Qué cuadrado hay entre $150$ y $180$?`, r`Which square number lies between $150$ and $180$?`), 169, () => alle(151, 179, (x) => Number.isInteger(Math.sqrt(x)))[0], { fallen: [[13, t(r`$13$ ist die Zahl, die du mit sich selbst malnimmst.`, r`$13$ es el número que multiplicas por sí mismo.`, r`$13$ is the number you multiply by itself.`), () => Math.sqrt(169)]] }),
      ],
      tipp: t(r`Schreib eine Reihe: $1$, $2$, $4$, $8$ …`, r`Escribe la serie: $1$, $2$, $4$, $8$…`, r`Write down a row: $1$, $2$, $4$, $8$ …`),
      schritte: [
        s(t('Fünfmal verdoppeln', 'Duplicar cinco veces', 'Double five times'), r`$$2^5=2\mal2\mal2\mal2\mal2=32$$`),
        s(t('Weiter verdoppeln', 'Seguir duplicando', 'Keep doubling'), r`$$2^6=64$$`, r`$$2^7=128$$`, t(r`Nach $7$-mal Falten sind es mehr als $100$. Mit echtem Papier schafft man das kaum.`, r`Después de doblar $7$ veces son más de $100$. Con papel de verdad casi no se puede.`, r`After folding $7$ times there are more than $100$. With real paper that is almost impossible.`)),
        s(t('Vergleichen', 'Comparar', 'Compare'), t(r`$32$ ist mehr als $25$, $27$ und $30$.`, r`$32$ es más que $25$, $27$ y $30$.`, r`$32$ is more than $25$, $27$ and $30$.`)),
        s(t('Quadratzahl suchen', 'Buscar el cuadrado', 'Find the square number'), t(r`$12\mal12=144$ ist zu klein, $14\mal14=196$ zu groß.`, r`$12\mal12=144$ es muy poco y $14\mal14=196$, demasiado.`, r`$12\mal12=144$ is too small, $14\mal14=196$ is too big.`), r`$$13\mal13=169$$`),
      ] },
    { id: 'vier-vieren', niveau: 3, punkte: 5, rechner: false,
      titel: t('Vier Vieren', 'Cuatro cuatros', 'Four fours'),
      aufgabe: [t(r`Ein altes Rätsel: Mit genau vier Vieren sollst du möglichst viele Zahlen bauen. Zum Beispiel ist $44-44=0$.`, r`Un acertijo antiguo: con exactamente cuatro cuatros hay que formar todos los números que se pueda. Por ejemplo, $44-44=0$.`, r`An old puzzle: use exactly four fours to make as many numbers as you can. For example, $44-44=0$.`)],
      felder: [
        zahl(r`$4\mal4-4\geteilt4=$`, 15, () => 16 - 1, { fallen: [[3, t('Du hast von links nach rechts gerechnet. Teile zuerst.', 'Calculaste de izquierda a derecha. Divide primero.', 'You went from left to right. Divide first.'), () => (4 * 4 - 4) / 4]] }),
        zahl(r`$(4+4)\geteilt4\mal4=$`, 8, () => 2 * 4, { fallen: [[0.5, t('Mal und geteilt: von links nach rechts.', 'Multiplicar y dividir: de izquierda a derecha.', 'Times and divide: from left to right.'), () => 8 / 16]] }),
        wahl(t(r`Welcher Term ergibt $5$?`, r`¿Qué expresión da $5$?`, r`Which expression gives $5$?`), [r`$4\geteilt4+4\geteilt4$`, r`$(4+4+4)\geteilt4$`, r`$(4\mal4+4)\geteilt4$`, r`$4+4\geteilt4+4$`], 2, () => [2, 3, (16 + 4) / 4, 9].indexOf(5), { warum: [t(r`Das ist $1+1=2$.`, r`Eso es $1+1=2$.`, r`That is $1+1=2$.`), t(r`Das ist $12\geteilt4=3$.`, r`Eso es $12\geteilt4=3$.`, r`That is $12\geteilt4=3$.`), null, t(r`Das ist $4+1+4=9$.`, r`Eso es $4+1+4=9$.`, r`That is $4+1+4=9$.`)] }),
        zahl(t(r`Der Term $4+4\mal(4-4)$ hat einen überraschenden Wert. Welchen?`, r`La expresión $4+4\mal(4-4)$ tiene un valor que sorprende. ¿Cuál es?`, r`The expression $4+4\mal(4-4)$ has a surprising value. What is it?`), 4, () => 4 + 4 * 0, { fallen: [[0, t('Nur die zweite 4 wird mal 0 genommen. Mal kommt vor plus.', 'Solo el segundo 4 se multiplica por 0. Multiplicar va antes que sumar.', 'Only the second 4 is multiplied by 0. Times comes before plus.'), () => (4 + 4) * 0]] }),
      ],
      tipp: t('Klammer, dann mal und geteilt, dann plus und minus.', 'Paréntesis; después multiplicar y dividir; después sumar y restar.', 'Brackets, then times and divide, then plus and minus.'),
      schritte: [
        s(t('Fünfzehn', 'Quince', 'Fifteen'), r`$$4\mal4-4\geteilt4=16-1=15$$`),
        s(t('Acht', 'Ocho', 'Eight'), r`$$(4+4)\geteilt4\mal4=2\mal4=8$$`),
        s(t('Fünf', 'Cinco', 'Five'), r`$$(4\mal4+4)\geteilt4=20\geteilt4=5$$`),
        s(t('Mal null', 'Por cero', 'Times zero'), r`$$4+4\mal(4-4)=4+4\mal0=4$$`),
      ] },
  ],
};
