import { t, r, s, zahl, wahl, menge } from '../../../helfer.mjs';

/** Zaun mit n Feldern: n + 1 Pfosten, in jedem Feld drei waagerechte Bretter */
const zaun = (n) => ({ x: [-0.15, n + 0.15], y: [-0.08, 0.95],
  flaechen: [...Array.from({ length: n }, (_, i) => [0.12, 0.38, 0.64].map((y) => ({ ecken: [[i + 0.05, y], [i + 0.95, y], [i + 0.95, y + 0.12], [i + 0.05, y + 0.12]], stil: 'sek' }))).flat(),
    ...Array.from({ length: n + 1 }, (_, i) => ({ ecken: [[i - 0.05, 0], [i + 0.05, 0], [i + 0.05, 0.9], [i - 0.05, 0.9]] }))],
  strecken: [{ von: [-0.15, 0], nach: [n + 0.15, 0], stil: 'achse' }] });
/** Teile eines Zauns einzeln gezählt */
const teile = (n) => { let k = 1; for (let i = 0; i < n; i++) k += 1 + 3; return k; };
/** Stimmen zwei Terme für viele eingesetzte Zahlen überein? */
const gleichwertig = (f, g) => [-7, -2.5, -1, 0, 0.4, 1, 2, 3, 11].every((x) => Math.abs(f(x) - g(x)) < 1e-9);
/** Vorzahl von x und Zahl am Ende eines Terms der Form ax + b */
const vorzahl = (f) => f(1) - f(0);

export default {
  id: 'terme', reihe: 50, bereich: 'algebra', farbe: 'violett', vorher: ['negative-zahlen-malnehmen', 'klasse-6/terme-und-gleichungen'],
  slug: t('terme', 'expresiones-algebraicas', 'algebraic-expressions'),
  titel: t('Terme mit Variablen', 'Expresiones con variables', 'Expressions with variables'),
  kurz: t(
    'Zahlen einsetzen, Terme zu Texten und Mustern finden, zusammenfassen und Klammern auflösen.',
    'Reemplazar variables, escribir expresiones para textos y patrones, reducir términos y quitar paréntesis.',
    'Substituting numbers, writing expressions for texts and patterns, collecting like terms and expanding brackets.',
  ),
  suche: t(
    'Term Variable Platzhalter einsetzen Wertetabelle Graph Muster zusammenfassen gleichartig Klammer auflösen ausmultiplizieren gleichwertig äquivalent Umfang Volumen Oberfläche',
    'expresión variable valor numérico reemplazar tabla de valores gráfica patrón reducir términos semejantes paréntesis equivalente perímetro volumen superficie',
    'expression variable substitute table of values graph pattern collect like terms expand brackets equivalent perimeter volume surface area',
  ),
  merke: [
    { titel: t('Ein Buchstabe hält den Platz frei', 'Una letra guarda el lugar', 'A letter keeps a place free'), text: [
      t(r`Eine **Variable** wie $x$ steht für eine Zahl, die du noch nicht kennst oder ändern willst. Ein **Term** ist ein Rechenausdruck, zum Beispiel $4x+3$. Vor einem Buchstaben lässt man das Malzeichen weg: $4x$ heißt $4$ mal $x$.`, r`Una **variable** como $x$ representa un número que aún no conoces o que quieres cambiar. Una **expresión** es un cálculo escrito, por ejemplo $4x+3$. Delante de una letra no se escribe el signo de multiplicar: $4x$ significa $4$ por $x$.`, r`A **variable** such as $x$ stands for a number that you do not know yet or want to change. An **expression** is a written calculation, for example $4x+3$. You leave out the times sign in front of a letter: $4x$ means $4$ times $x$.`),
      t(r`**Einsetzen** heißt: Du schreibst für $x$ eine Zahl. Setze negative Zahlen in Klammern. Rechne erst Potenzen, dann mal, dann plus und minus.`, r`**Reemplazar** es escribir un número en lugar de $x$. Pon los números negativos entre paréntesis. Calcula primero las potencias, luego la multiplicación, luego sumas y restas.`, r`**Substituting** means writing a number instead of $x$. Put negative numbers in brackets. Work out powers first, then multiplying, then adding and subtracting.`),
      r`$$x=-2\text{:}\quad 4\mal(-2)+3=-5$$`,
    ] },
    { titel: t('Tabelle und Graph', 'Tabla y gráfica', 'Table and graph'), text: [
      t(r`Setzt du viele Zahlen ein, hilft eine **Wertetabelle**. Hier ist sie für $x^2-2$:`, r`Si reemplazas muchos números, ayuda una **tabla de valores**. Aquí está para $x^2-2$:`, r`If you substitute many numbers, a **table of values** helps. Here it is for $x^2-2$:`),
      { tabelle: [['$x$', '$-2$', '$-1$', '$0$', '$1$', '$2$'], ['$x^2-2$', '$2$', '$-1$', '$-2$', '$-1$', '$2$']] },
      { plot: { x: [-3, 3], y: [-2.1, 4], kurven: [{ f: (x) => x * x - 2 }], punkte: [-2, -1, 0, 1, 2].map((x) => ({ x, y: x * x - 2 })) }, alt: t('Koordinatensystem mit den fünf Punkten aus der Tabelle. Eine gebogene Linie verbindet sie. Der tiefste Punkt liegt bei x = 0 und y = −2.', 'Sistema de coordenadas con los cinco puntos de la tabla. Una línea curva los une. El punto más bajo está en x = 0, y = −2.', 'Coordinate system with the five points from the table. A curved line joins them. The lowest point is at x = 0 and y = −2.') },
      t(r`Jede Spalte ist ein Punkt: erst $x$ nach rechts oder links, dann den Wert nach oben oder unten. Steht $x^2$ im Term, verbindest du die Punkte ohne Lineal.`, r`Cada columna es un punto: primero $x$ a la derecha o a la izquierda, luego el valor hacia arriba o hacia abajo. Si la expresión tiene $x^2$, une los puntos sin regla.`, r`Each column is one point: first $x$ to the right or left, then the value up or down. If there is an $x^2$ in the expression, join the points without a ruler.`),
    ] },
    { titel: t('Aus Worten wird ein Term', 'De palabras a expresión', 'From words to an expression'), text: [
      t('**Summe** heißt plus, **Differenz** heißt minus, **Produkt** heißt mal, **Quotient** heißt geteilt. Wird mit einer ganzen Summe oder Differenz weitergerechnet, braucht sie Klammern.', '**Suma** significa más, **diferencia** significa menos, **producto** significa por y **cociente** significa entre. Si sigues calculando con toda una suma o diferencia, necesita paréntesis.', '**Sum** means plus, **difference** means minus, **product** means times and **quotient** means divided by. If you go on calculating with a whole sum or difference, it needs brackets.'),
      { tabelle: [[t('In Worten', 'Con palabras', 'In words'), t('Term', 'Expresión', 'Expression')], [t('7 mehr als eine Zahl', '7 más que un número', '7 more than a number'), '$x+7$'], [t('das Doppelte, vermindert um 5', 'el doble, menos 5', 'double the number, minus 5'), '$2x-5$'], [t('ein Drittel der Zahl', 'un tercio del número', 'a third of the number'), r`$\frac13x$`], [t('das Quadrat der Zahl', 'el cuadrado del número', 'the square of the number'), '$x^2$'], [t('9 mal die Summe aus der Zahl und 2', '9 por la suma del número y 2', '9 times the sum of the number and 2'), '$9(x+2)$']] },
      t(r`Auch Längen können Buchstaben sein. Ein Rechteck mit den Seiten $a$ und $b$ hat den Umfang $2a+2b$ und die Fläche $ab$. Ein Quader mit den Kanten $a$, $b$ und $c$ hat das Volumen $abc$ und die Oberfläche $2ab+2ac+2bc$. Alle $12$ Kanten zusammen sind $4a+4b+4c$ lang.`, r`También las longitudes pueden ser letras. Un rectángulo de lados $a$ y $b$ tiene perímetro $2a+2b$ y área $ab$. Un prisma rectangular con aristas $a$, $b$ y $c$ tiene volumen $abc$ y superficie $2ab+2ac+2bc$. Sus $12$ aristas juntas miden $4a+4b+4c$.`, r`Lengths can be letters too. A rectangle with sides $a$ and $b$ has perimeter $2a+2b$ and area $ab$. A cuboid with edges $a$, $b$ and $c$ has volume $abc$ and surface area $2ab+2ac+2bc$. All $12$ edges together have length $4a+4b+4c$.`),
    ] },
    { titel: t('Zusammenfassen', 'Reducir términos', 'Collecting like terms'), text: [
      t(r`Nur Gleiches passt zusammen: $x$ zu $x$, $x^2$ zu $x^2$, Zahlen zu Zahlen. Nimm das Vorzeichen immer mit.`, r`Solo se junta lo que es igual: $x$ con $x$, $x^2$ con $x^2$, números con números. Lleva siempre el signo.`, r`Only like things go together: $x$ with $x$, $x^2$ with $x^2$, numbers with numbers. Always take the sign along.`),
      r`$$\begin{aligned}&5x+2x^2-8x+x^2\\&=3x^2-3x\end{aligned}$$`,
      t(r`Beim **Malnehmen** darfst du alles verbinden. Zahlen nimmst du mal, gleiche Buchstaben werden zu einer Potenz:`, r`Al **multiplicar** puedes juntar todo. Los números se multiplican y las letras iguales forman una potencia:`, r`When **multiplying**, you may combine everything. Multiply the numbers, and equal letters become a power:`),
      r`$$2x\mal5x=10x^2$$`, r`$$(3x)^2=3x\mal3x=9x^2$$`,
    ] },
    { titel: t('Klammern', 'Paréntesis', 'Brackets'), text: [
      t(r`Der Faktor vor der Klammer gilt für **jeden** Teil darin. Steht ein Minus davor, ändert sich jedes Vorzeichen in der Klammer.`, r`El factor delante del paréntesis vale para **cada** parte de adentro. Si delante hay un menos, cambian todos los signos del paréntesis.`, r`The factor in front of a bracket applies to **every** part inside. If there is a minus in front, every sign in the bracket changes.`),
      r`$$\begin{aligned}4(2x-7)&=8x-28\\6-(x-5)&=6-x+5\\&=11-x\end{aligned}$$`,
    ] },
    { titel: t('Gleichwertig', 'Equivalentes', 'Equivalent'), text: [
      t(r`Zwei Terme sind **gleichwertig** (äquivalent), wenn sie für **jede** eingesetzte Zahl denselben Wert haben. Durch Umformen kannst du das zeigen. Findest du **eine** Zahl mit verschiedenen Werten, sind sie es nicht.`, r`Dos expresiones son **equivalentes** si valen lo mismo para **cualquier** número que pongas. Lo puedes demostrar transformándolas. Si encuentras **un** número con valores distintos, no lo son.`, r`Two expressions are **equivalent** if they have the same value for **every** number you substitute. You can show this by rewriting them. If you find **one** number that gives different values, they are not equivalent.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Vereinfache $3(2x+4)-(x-1)$. Prüfe dein Ergebnis mit $x=2$.`, r`Simplifica $3(2x+4)-(x-1)$. Comprueba tu resultado con $x=2$.`, r`Simplify $3(2x+4)-(x-1)$. Check your result with $x=2$.`)],
    schritte: [
      s(t('Erste Klammer', 'Primer paréntesis', 'First bracket'), r`$$3(2x+4)=6x+12$$`),
      s(t('Zweite Klammer', 'Segundo paréntesis', 'Second bracket'), t(r`Vor der Klammer steht ein Minus, also drehen sich beide Zeichen um:`, r`Delante hay un menos, así que cambian los dos signos:`, r`There is a minus in front, so both signs change:`), r`$$-(x-1)=-x+1$$`),
      s(t('Zusammenfassen', 'Reducir', 'Collect'), r`$$6x+12-x+1=5x+13$$`),
      s(t('Probe', 'Comprobación', 'Check'), t(r`Mit $x=2$ ergibt der erste Term $3\mal8-1=23$. Der neue Term ergibt $5\mal2+13=23$.`, r`Con $x=2$, la primera expresión da $3\mal8-1=23$. La nueva da $5\mal2+13=23$.`, r`With $x=2$, the first expression gives $3\mal8-1=23$. The new one gives $5\mal2+13=23$.`)),
    ],
    antwort: t(r`Der einfache Term ist $5x+13$.`, r`La expresión simplificada es $5x+13$.`, r`The simplified expression is $5x+13$.`),
  },
  fehler: [
    { titel: t('Verschiedenes zusammengezogen', 'Juntar cosas distintas', 'Merging different things'), text: [t(r`$3x+4$ ist nicht $7x$. Setze $x=0$ ein: Links kommt $4$ heraus, rechts $0$.`, r`$3x+4$ no es $7x$. Pon $x=0$: a la izquierda sale $4$; a la derecha, $0$.`, r`$3x+4$ is not $7x$. Substitute $x=0$: the left gives $4$, the right gives $0$.`)] },
    { titel: t('Den zweiten Teil vergessen', 'Olvidar la segunda parte', 'Forgetting the second part'), text: [t(r`$5(x+3)$ ist nicht $5x+3$, sondern $5x+15$.`, r`$5(x+3)$ no es $5x+3$, sino $5x+15$.`, r`$5(x+3)$ is not $5x+3$ but $5x+15$.`)] },
    { titel: t('Plus und mal verwechselt', 'Confundir sumar y multiplicar', 'Mixing up adding and multiplying'), text: [t(r`$x+x$ ist $2x$. $x\mal x$ ist $x^2$. Für $x=5$ sind das $10$ und $25$.`, r`$x+x$ es $2x$. $x\mal x$ es $x^2$. Para $x=5$ son $10$ y $25$.`, r`$x+x$ is $2x$. $x\mal x$ is $x^2$. For $x=5$ these are $10$ and $25$.`)] },
  ],
  aufgaben: [
    { id: 'kiosk', niveau: 1, punkte: 4, rechner: false,
      titel: t('Am Pausenkiosk', 'En el quiosco del recreo', 'At the snack bar'),
      aufgabe: [t(r`Eine Brezel kostet $b$ Euro, ein Saft kostet $s$ Euro. Ida kauft $3$ Brezeln und $2$ Säfte.`, r`Un pretzel cuesta $b$ euros y un jugo cuesta $s$ euros. Ida compra $3$ pretzels y $2$ jugos.`, r`A pretzel costs $b$ euros and a juice costs $s$ euros. Ida buys $3$ pretzels and $2$ juices.`)],
      felder: [
        wahl(t('Welcher Term gibt den Preis an?', '¿Qué expresión da el precio?', 'Which expression gives the price?'), [r`$5bs$`, r`$2b+3s$`, r`$3b+2s$`, r`$6(b+s)$`], 2, () => [(b, z) => 5 * b * z, (b, z) => 2 * b + 3 * z, (b, z) => 3 * b + 2 * z, (b, z) => 6 * (b + z)].findIndex((f) => [[1.5, 2], [1, 3], [2, 0.5]].every(([b, z]) => Math.abs(f(b, z) - (b + b + b + z + z)) < 1e-9)), { warum: [t('Preise werden addiert, nicht miteinander malgenommen.', 'Los precios se suman, no se multiplican entre sí.', 'Prices are added, not multiplied with each other.'), t('Die Anzahlen sind vertauscht.', 'Las cantidades están intercambiadas.', 'The numbers are swapped.'), null, t('Das wären sechs Brezeln und sechs Säfte.', 'Eso serían seis pretzels y seis jugos.', 'That would be six pretzels and six juices.')] }),
        zahl(t(r`Wie viel zahlt Ida, wenn $b=1.5$ und $s=2$ ist?`, r`¿Cuánto paga Ida si $b=1.5$ y $s=2$?`, r`How much does Ida pay if $b=1.5$ and $s=2$?`), 8.5, () => 1.5 + 1.5 + 1.5 + 2 + 2, { einheit: '€', fallen: [[9, t(r`Du hast $b$ und $s$ vertauscht.`, r`Intercambiaste $b$ y $s$.`, r`You swapped $b$ and $s$.`), () => 3 * 2 + 2 * 1.5]] }),
        zahl(t(r`Sie bezahlt mit einem Schein von $20$ €. Wie viel bekommt sie zurück?`, r`Paga con un billete de $20$ €. ¿Cuánto le devuelven?`, r`She pays with a $20$ € note. How much change does she get?`), 11.5, () => 20 - 4.5 - 4, { einheit: '€', fallen: [[19.5, t('Auch die Säfte musst du abziehen.', 'También hay que restar los jugos.', 'You have to take away the juices too.'), () => 20 - 4.5 + 4]] }),
        wahl(t('Welcher Term gibt das Rückgeld an?', '¿Qué expresión da el cambio que recibe?', 'Which expression gives the change?'), [r`$20-3b+2s$`, r`$20-(3b+2s)$`, r`$3b+2s-20$`], 1, () => [20 - 4.5 + 4, 20 - (4.5 + 4), 4.5 + 4 - 20].indexOf(11.5), { warum: [t('Hier würden die Säfte dazugezählt.', 'Aquí se sumarían los jugos.', 'This would add the juices.'), null, t('Hier käme eine negative Zahl heraus.', 'Aquí saldría un número negativo.', 'This would give a negative number.')] }),
      ],
      tipp: t('Schreibe zuerst: Brezel plus Brezel plus Brezel plus Saft plus Saft.', 'Escribe primero: pretzel más pretzel más pretzel más jugo más jugo.', 'First write: pretzel plus pretzel plus pretzel plus juice plus juice.'),
      schritte: [
        s(t('Term', 'Expresión', 'Expression'), t(r`Drei Brezeln kosten $3b$, zwei Säfte $2s$. Zusammen: $3b+2s$.`, r`Tres pretzels cuestan $3b$ y dos jugos, $2s$. Juntos: $3b+2s$.`, r`Three pretzels cost $3b$, two juices $2s$. Together: $3b+2s$.`)),
        s(t('Einsetzen', 'Reemplazar', 'Substitute'), r`$$3\mal1.5+2\mal2=4.5+4=8.5$$`),
        s(t('Rückgeld', 'Cambio', 'Change'), r`$$20-8.5=11.5$$`, t(r`Der ganze Preis wird abgezogen, also mit Klammer: $20-(3b+2s)$.`, r`Se resta todo el precio, por eso va entre paréntesis: $20-(3b+2s)$.`, r`The whole price is taken away, so you need a bracket: $20-(3b+2s)$.`)),
      ] },
    { id: 'zaun', niveau: 2, punkte: 5, rechner: false,
      titel: t('Ein Zaun wächst', 'Una cerca que crece', 'A growing fence'),
      aufgabe: [t(r`Ein Zaun besteht aus Pfosten und Brettern. In jedem Feld sind $3$ Bretter. Das Bild zeigt einen Zaun mit $3$ Feldern.`, r`Una cerca está hecha de postes y tablas. En cada tramo hay $3$ tablas. El dibujo muestra una cerca de $3$ tramos.`, r`A fence is made of posts and boards. There are $3$ boards in each section. The picture shows a fence with $3$ sections.`),
        { figur: zaun(3), alt: t('Zaun mit 4 senkrechten Pfosten. Zwischen zwei Pfosten liegen jeweils 3 waagerechte Bretter.', 'Cerca con 4 postes verticales. Entre cada dos postes hay 3 tablas horizontales.', 'Fence with 4 upright posts. Between every two posts there are 3 horizontal boards.') }],
      felder: [
        zahl(t(r`Der Zaun wird um ein Feld länger. Wie viele Teile (Pfosten und Bretter) kommen dazu?`, r`La cerca crece un tramo. ¿Cuántas piezas (postes y tablas) se agregan?`, r`The fence gets one section longer. How many pieces (posts and boards) are added?`), 4, () => teile(4) - teile(3), { fallen: [[3, t('Zum neuen Feld gehört auch ein Pfosten.', 'El tramo nuevo lleva también un poste.', 'The new section needs a post as well.')], [5, t('Ein Pfosten steht schon da. Es kommt nur einer dazu.', 'Un poste ya está puesto. Solo se agrega uno.', 'One post is already there. Only one is added.'), () => teile(1)]] }),
        wahl(t(r`Welcher Term gibt die Zahl aller Teile bei $n$ Feldern an?`, r`¿Qué expresión da el número total de piezas para $n$ tramos?`, r`Which expression gives the total number of pieces for $n$ sections?`), [r`$5n$`, r`$3n+1$`, r`$4n$`, r`$4n+1$`], 3, () => [(n) => 5 * n, (n) => 3 * n + 1, (n) => 4 * n, (n) => 4 * n + 1].findIndex((f) => [1, 2, 3, 8].every((n) => f(n) === teile(n))), { warum: [t(r`Für $n=1$ stimmt es. Prüfe es mit $n=3$.`, r`Para $n=1$ es correcto. Pruébalo con $n=3$.`, r`It works for $n=1$. Try it with $n=3$.`), t('Zu jedem neuen Feld gehört auch ein Pfosten.', 'Cada tramo nuevo lleva también un poste.', 'Every new section needs a post as well.'), t('Der erste Pfosten fehlt.', 'Falta el primer poste.', 'The first post is missing.'), null] }),
        zahl(t(r`Ein anderer Zaun dieser Art besteht aus $45$ Teilen. Wie viele davon sind Bretter?`, r`Otra cerca de este tipo tiene $45$ piezas. ¿Cuántas de ellas son tablas?`, r`Another fence of this kind is made of $45$ pieces. How many of them are boards?`), 33, () => { let n = 0; while (teile(n) < 45) n++; return 45 - (n + 1); }, { fallen: [[11, t('So viele Felder hat der Zaun. In jedem Feld sind drei Bretter.', 'Esos son los tramos de la cerca. En cada tramo hay tres tablas.', 'That is the number of sections. There are three boards in each section.'), () => (45 - 1) / 4], [12, t('So viele Pfosten hat der Zaun.', 'Esos son los postes de la cerca.', 'That is the number of posts.'), () => (45 - 1) / 4 + 1]] }),
      ],
      tipp: t('Beginne in Gedanken mit einem einzigen Pfosten. Baue dann Feld für Feld an.', 'Empieza mentalmente con un solo poste. Luego agrega tramo por tramo.', 'Start in your mind with a single post. Then add section by section.'),
      schritte: [
        s(t('Was kommt dazu?', '¿Qué se agrega?', 'What is added?'), t(r`Jedes neue Feld bringt $3$ Bretter und $1$ Pfosten, also $4$ Teile.`, r`Cada tramo nuevo agrega $3$ tablas y $1$ poste, es decir, $4$ piezas.`, r`Each new section adds $3$ boards and $1$ post, so $4$ pieces.`)),
        s(t('Term', 'Expresión', 'Expression'), t(r`Zuerst steht $1$ Pfosten. Dazu kommen $n$-mal $4$ Teile: $4n+1$.`, r`Primero hay $1$ poste. Luego se agregan $n$ veces $4$ piezas: $4n+1$.`, r`First there is $1$ post. Then $4$ pieces are added $n$ times: $4n+1$.`)),
        s(t('Felder', 'Tramos', 'Sections'), t(r`Nimm den ersten Pfosten weg und teile durch $4$:`, r`Quita el primer poste y divide entre $4$:`, r`Take away the first post and divide by $4$:`), r`$$(45-1)\geteilt4=11$$`),
        s(t('Bretter', 'Tablas', 'Boards'), t(r`In jedem der $11$ Felder sind $3$ Bretter:`, r`En cada uno de los $11$ tramos hay $3$ tablas:`, r`There are $3$ boards in each of the $11$ sections:`), r`$$11\mal3=33$$`),
      ] },
    { id: 'wertetabelle', niveau: 2, punkte: 5, rechner: false,
      titel: t('Zehn minus ein Quadrat', 'Diez menos un cuadrado', 'Ten minus a square'),
      aufgabe: [t(r`Es geht um den Term $10-x^2$. Achtung: Erst quadrieren, dann abziehen.`, r`Trabajamos con la expresión $10-x^2$. Cuidado: primero eleva al cuadrado y luego resta.`, r`This is about the expression $10-x^2$. Careful: square first, then subtract.`),
        { tabelle: [['$x$', '$-3$', '$-1$', '$0$', '$2$'], ['$10-x^2$', '?', '$9$', '$10$', '?']] }],
      felder: [
        zahl(t(r`Welcher Wert gehört zu $x=-3$?`, r`¿Qué valor corresponde a $x=-3$?`, r`Which value belongs to $x=-3$?`), 1, () => 10 - 3 * 3, { fallen: [[19, t(r`$(-3)^2$ ist $9$ und wird abgezogen.`, r`$(-3)^2$ es $9$ y se resta.`, r`$(-3)^2$ is $9$, and it is subtracted.`), () => 10 + 9], [16, t(r`$(-3)^2$ ist $(-3)\mal(-3)$, nicht $(-3)\mal2$.`, r`$(-3)^2$ es $(-3)\mal(-3)$, no $(-3)\mal2$.`, r`$(-3)^2$ is $(-3)\mal(-3)$, not $(-3)\mal2$.`), () => 10 + 6]] }),
        zahl(t(r`Welcher Wert gehört zu $x=2$?`, r`¿Qué valor corresponde a $x=2$?`, r`Which value belongs to $x=2$?`), 6, () => 10 - 2 - 2, { fallen: [[64, t(r`Du hast zuerst $10-2$ gerechnet. Die Hochzahl gilt nur für $x$.`, r`Primero calculaste $10-2$. El exponente solo vale para $x$.`, r`You worked out $10-2$ first. The power only belongs to $x$.`), () => (10 - 2) ** 2]] }),
        menge(t(r`Für welche beiden Zahlen hat der Term den Wert $-6$?`, r`¿Para qué dos números la expresión vale $-6$?`, r`For which two numbers does the expression have the value $-6$?`), [-4, 4], (m) => m.nullstellen((x) => 10 - x * x + 6)),
        wahl(t('Welcher Punkt liegt nicht auf dem Graphen?', '¿Qué punto no está en la gráfica?', 'Which point is not on the graph?'), [r`$\pt{P}{1}{9}$`, r`$\pt{Q}{-2}{6}$`, r`$\pt{R}{-1}{11}$`, r`$\pt{S}{3}{1}$`], 2, () => [[1, 9], [-2, 6], [-1, 11], [3, 1]].findIndex(([x, y]) => 10 - x * x !== y), { warum: [t(r`$10-1=9$ stimmt.`, r`$10-1=9$ es correcto.`, r`$10-1=9$ is right.`), t(r`$10-4=6$ stimmt.`, r`$10-4=6$ es correcto.`, r`$10-4=6$ is right.`), null, t(r`$10-9=1$ stimmt.`, r`$10-9=1$ es correcto.`, r`$10-9=1$ is right.`)] }),
      ],
      tipp: t('Ein Quadrat ist nie negativ. Setze negative Zahlen in Klammern.', 'Un cuadrado nunca es negativo. Pon los números negativos entre paréntesis.', 'A square is never negative. Put negative numbers in brackets.'),
      schritte: [
        s(t('Einsetzen', 'Reemplazar', 'Substitute'), r`$$10-(-3)^2=10-9=1$$`, r`$$10-2^2=10-4=6$$`),
        s(t('Rückwärts', 'Hacia atrás', 'Backwards'), t(r`Damit $-6$ herauskommt, musst du $16$ abziehen. $4^2=16$ und $(-4)^2=16$. Also $-4$ und $4$.`, r`Para obtener $-6$ hay que restar $16$. $4^2=16$ y $(-4)^2=16$. Entonces, $-4$ y $4$.`, r`To get $-6$, you have to subtract $16$. $4^2=16$ and $(-4)^2=16$. So $-4$ and $4$.`)),
        s(t('Punkte prüfen', 'Revisar los puntos', 'Check the points'), t(r`Bei $R$ ist $x=-1$. Der Term ergibt $10-1=9$, nicht $11$.`, r`En $R$, $x=-1$. La expresión da $10-1=9$, no $11$.`, r`At $R$, $x=-1$. The expression gives $10-1=9$, not $11$.`)),
      ] },
    { id: 'zauberquadrat', niveau: 2, punkte: 5, rechner: false,
      titel: t('Ein Zauberquadrat mit Buchstaben', 'Un cuadrado mágico con letras', 'A magic square with letters'),
      aufgabe: [t('In jeder Zeile, jeder Spalte und beiden Diagonalen soll dieselbe Summe stehen. Ein Feld fehlt.', 'Cada fila, cada columna y las dos diagonales deben dar la misma suma. Falta una casilla.', 'Every row, every column and both diagonals should have the same sum. One box is missing.'),
        { tabelle: [[t('links', 'izquierda', 'left'), t('Mitte', 'centro', 'middle'), t('rechts', 'derecha', 'right')], ['$x+3$', '$x-4$', '$x+1$'], ['$x-2$', '$x$', '$x+2$'], ['$x-1$', '?', '$x-3$']] }],
      felder: [
        wahl(t('Welche Summe hat die erste Zeile?', '¿Qué suma tiene la primera fila?', 'What is the sum of the first row?'), [r`$3x$`, r`$x^3$`, r`$3x+8$`, r`$x$`], 0, () => [(x) => 3 * x, (x) => x ** 3, (x) => 3 * x + 8, (x) => x].findIndex((f) => gleichwertig(f, (x) => x + 3 + (x - 4) + (x + 1))), { warum: [null, t(r`$x+x+x$ ist $3x$. $x^3$ wäre $x\mal x\mal x$.`, r`$x+x+x$ es $3x$. $x^3$ sería $x\mal x\mal x$.`, r`$x+x+x$ is $3x$. $x^3$ would be $x\mal x\mal x$.`), t(r`Die $4$ wird abgezogen: $3-4+1=0$.`, r`El $4$ se resta: $3-4+1=0$.`, r`The $4$ is subtracted: $3-4+1=0$.`), t(r`In jedem Feld steht ein $x$, also gibt es drei.`, r`En cada casilla hay una $x$, así que son tres.`, r`There is an $x$ in every box, so there are three.`)] }),
        wahl(t('Was gehört in das leere Feld?', '¿Qué va en la casilla vacía?', 'What belongs in the empty box?'), [r`$x-4$`, r`$x+4$`, r`$x$`, r`$x+5$`], 1, () => [-4, 4, 0, 5].findIndex((c) => gleichwertig((x) => x - 1 + (x + c) + (x - 3), (x) => 3 * x)), { warum: [t(r`Dann wäre die Zeile $3x-8$.`, r`Entonces la fila daría $3x-8$.`, r`Then the row would be $3x-8$.`), null, t(r`Dann wäre die Zeile $3x-4$.`, r`Entonces la fila daría $3x-4$.`, r`Then the row would be $3x-4$.`), t(r`Dann wäre die Zeile $3x+1$.`, r`Entonces la fila daría $3x+1$.`, r`Then the row would be $3x+1$.`)] }),
        zahl(t(r`Setze $x=7$ ein. Welche Summe hat jede Zeile?`, r`Pon $x=7$. ¿Qué suma tiene cada fila?`, r`Substitute $x=7$. What is the sum of each row?`), 21, () => 10 + 3 + 8, { fallen: [[343, t(r`Es sind drei gleiche Summanden: $3\mal7$.`, r`Son tres sumandos iguales: $3\mal7$.`, r`There are three equal parts to add: $3\mal7$.`), () => 7 ** 3]] }),
        zahl(t(r`Jede Zeile soll die Summe $-6$ haben. Welche Zahl musst du für $x$ einsetzen?`, r`Cada fila debe sumar $-6$. ¿Qué número hay que poner en lugar de $x$?`, r`Every row should have the sum $-6$. Which number must you use for $x$?`), -2, (m) => m.nullstellen((x) => x + 3 + (x - 4) + (x + 1) + 6)[0], { fallen: [[2, t(r`$3\mal2$ ist $6$, nicht $-6$.`, r`$3\mal2$ es $6$, no $-6$.`, r`$3\mal2$ is $6$, not $-6$.`)], [-18, t(r`Die Summe ist $3x$. Teile durch $3$.`, r`La suma es $3x$. Divide entre $3$.`, r`The sum is $3x$. Divide by $3$.`), () => -6 * 3]] }),
      ],
      tipp: t('Zähle zuerst die x. Rechne dann nur mit den Zahlen.', 'Cuenta primero las x. Después calcula solo con los números.', 'Count the x’s first. Then work with the numbers only.'),
      schritte: [
        s(t('Erste Zeile', 'Primera fila', 'First row'), r`$$\begin{aligned}&x+3+x-4+x+1\\&=3x\end{aligned}$$`),
        s(t('Letzte Zeile', 'Última fila', 'Last row'), t(r`Zu $-1$ und $-3$ fehlt $+4$, damit $0$ herauskommt. Das leere Feld ist $x+4$.`, r`A $-1$ y $-3$ les falta $+4$ para dar $0$. La casilla vacía es $x+4$.`, r`$-1$ and $-3$ need $+4$ to make $0$. The empty box is $x+4$.`)),
        s(t('Einsetzen', 'Reemplazar', 'Substitute'), r`$$3\mal7=21$$`),
        s(t('Rückwärts', 'Hacia atrás', 'Backwards'), r`$$-6\geteilt3=-2$$`),
      ] },
    { id: 'aufraeumen', niveau: 2, punkte: 5, rechner: false,
      titel: t('Kürzer schreiben', 'Escribir más corto', 'Writing it shorter'),
      aufgabe: [t('Vereinfache so weit wie möglich.', 'Simplifica todo lo posible.', 'Simplify as far as you can.')],
      felder: [
        wahl(r`$7a+4b-3a+b=$`, [r`$4a+4b$`, r`$9ab$`, r`$4a+5b$`, r`$10a+5b$`], 2, () => [(a, b) => 4 * a + 4 * b, (a, b) => 9 * a * b, (a, b) => 4 * a + 5 * b, (a, b) => 10 * a + 5 * b].findIndex((f) => [[2, 3], [-1, 5], [0.5, 4]].every(([a, b]) => Math.abs(f(a, b) - (7 * a + 4 * b - 3 * a + b)) < 1e-9)), { warum: [t(r`$b$ allein bedeutet $1b$.`, r`$b$ solo significa $1b$.`, r`$b$ on its own means $1b$.`), t(r`$a$ und $b$ sind verschieden. Sie bleiben getrennt.`, r`$a$ y $b$ son distintos. Se quedan separados.`, r`$a$ and $b$ are different. They stay apart.`), null, t(r`Vor $3a$ steht ein Minus.`, r`Delante de $3a$ hay un menos.`, r`There is a minus in front of $3a$.`)] }),
        zahl(t(r`Vereinfache $5(2x-3)-4x$. Welche Zahl steht am Ende vor dem $x$?`, r`Simplifica $5(2x-3)-4x$. ¿Qué número queda al final delante de la $x$?`, r`Simplify $5(2x-3)-4x$. Which number is in front of the $x$ at the end?`), 6, () => vorzahl((x) => 5 * (2 * x - 3) - 4 * x), { fallen: [[14, t(r`Vor $4x$ steht ein Minus.`, r`Delante de $4x$ hay un menos.`, r`There is a minus in front of $4x$.`), () => 10 + 4], [-2, t(r`Die $5$ gehört auch zu $2x$.`, r`El $5$ también multiplica a $2x$.`, r`The $5$ also multiplies $2x$.`), () => 2 - 4]] }),
        zahl(t(r`Vereinfache $9-(x-2)$. Welche Zahl ohne $x$ steht am Ende da?`, r`Simplifica $9-(x-2)$. ¿Qué número sin $x$ queda al final?`, r`Simplify $9-(x-2)$. Which number without $x$ is left at the end?`), 11, () => 9 - (0 - 2), { fallen: [[7, t(r`Das Minus vor der Klammer dreht auch das Zeichen der $2$ um.`, r`El menos delante del paréntesis también cambia el signo del $2$.`, r`The minus in front of the bracket also changes the sign of the $2$.`), () => 9 - 2]] }),
        wahl(r`$3y\mal y\mal 2y=$`, [r`$6y$`, r`$5y^3$`, r`$6y^3$`, r`$6+y^3$`], 2, () => [(y) => 6 * y, (y) => 5 * y ** 3, (y) => 6 * y ** 3, (y) => 6 + y ** 3].findIndex((f) => gleichwertig(f, (y) => 3 * y * y * 2 * y)), { warum: [t(r`Es sind drei Faktoren $y$.`, r`Hay tres factores $y$.`, r`There are three factors $y$.`), t(r`Die Zahlen werden malgenommen: $3\mal2$.`, r`Los números se multiplican: $3\mal2$.`, r`The numbers are multiplied: $3\mal2$.`), null, t('Hier steht nur mal, kein Plus.', 'Aquí solo hay multiplicaciones, ninguna suma.', 'There is only multiplying here, no plus.')] }),
      ],
      tipp: t('Löse zuerst die Klammern auf. Sortiere dann.', 'Quita primero los paréntesis. Después ordena.', 'Expand the brackets first. Then sort.'),
      schritte: [
        s(t('Sortieren', 'Ordenar', 'Sort'), r`$$7a-3a+4b+b=4a+5b$$`),
        s(t('Klammer auflösen', 'Quitar el paréntesis', 'Expand the bracket'), r`$$10x-15-4x=6x-15$$`),
        s(t('Minus vor der Klammer', 'Menos delante del paréntesis', 'Minus in front of the bracket'), r`$$9-x+2=11-x$$`),
        s(t('Malnehmen', 'Multiplicar', 'Multiply'), t(r`$3\mal2=6$ und $y\mal y\mal y=y^3$. Zusammen: $6y^3$.`, r`$3\mal2=6$ y $y\mal y\mal y=y^3$. Juntos: $6y^3$.`, r`$3\mal2=6$ and $y\mal y\mal y=y^3$. Together: $6y^3$.`)),
      ] },
    { id: 'zufall', niveau: 3, punkte: 5, rechner: false,
      titel: t('Zufall oder immer gleich?', '¿Casualidad o siempre igual?', 'Coincidence or always the same?'),
      aufgabe: [t(r`Mira vergleicht $x^2+2$ und $3x$. Für $x=1$ kommt beide Male $3$ heraus, für $x=2$ beide Male $6$. Mira meint: „Zweimal gleich, also sind die Terme gleichwertig.“`, r`Mira compara $x^2+2$ y $3x$. Para $x=1$ sale $3$ las dos veces; para $x=2$, las dos veces $6$. Dice: «Dos veces igual, entonces las expresiones son equivalentes».`, r`Mira compares $x^2+2$ and $3x$. For $x=1$ both give $3$, and for $x=2$ both give $6$. Mira says, “Equal twice, so the expressions are equivalent.”`)],
      felder: [
        zahl(t(r`Setze $x=5$ ein. Wie groß ist der Unterschied zwischen den beiden Werten?`, r`Pon $x=5$. ¿Qué diferencia hay entre los dos valores?`, r`Substitute $x=5$. What is the difference between the two values?`), 12, () => 5 * 5 + 2 - (5 + 5 + 5), { fallen: [[3, t(r`$5^2$ ist $5\mal5$, nicht $5\mal2$.`, r`$5^2$ es $5\mal5$, no $5\mal2$.`, r`$5^2$ is $5\mal5$, not $5\mal2$.`), () => 15 - (5 * 2 + 2)]] }),
        zahl(t(r`Welchen Wert hat $x^2+2$ für $x=-1$?`, r`¿Cuánto vale $x^2+2$ para $x=-1$?`, r`What is the value of $x^2+2$ for $x=-1$?`), 3, () => -1 * -1 + 2, { fallen: [[1, t(r`$(-1)^2$ ist $(-1)\mal(-1)=1$, also positiv.`, r`$(-1)^2$ es $(-1)\mal(-1)=1$, es decir, positivo.`, r`$(-1)^2$ is $(-1)\mal(-1)=1$, so it is positive.`), () => -1 + 2], [-3, t(r`Das ist der Wert von $3x$.`, r`Ese es el valor de $3x$.`, r`That is the value of $3x$.`), () => 3 * -1]] }),
        wahl(t(r`Welcher Term ist wirklich gleichwertig zu $4x+8$?`, r`¿Qué expresión es de verdad equivalente a $4x+8$?`, r`Which expression really is equivalent to $4x+8$?`), [r`$12x$`, r`$4(x+8)$`, r`$2(x+4)+2x$`, r`$10x-4$`], 2, () => [(x) => 12 * x, (x) => 4 * (x + 8), (x) => 2 * (x + 4) + 2 * x, (x) => 10 * x - 4].findIndex((f) => gleichwertig(f, (x) => 4 * x + 8)), { warum: [t(r`Für $x=1$ passt es, für $x=0$ nicht mehr.`, r`Para $x=1$ coincide, para $x=0$ ya no.`, r`It fits for $x=1$, but not for $x=0$.`), t(r`Das ist $4x+32$.`, r`Eso es $4x+32$.`, r`That is $4x+32$.`), null, t(r`Für $x=2$ passt es, für $x=0$ nicht mehr.`, r`Para $x=2$ coincide, para $x=0$ ya no.`, r`It fits for $x=2$, but not for $x=0$.`)] }),
        wahl(t('Was reicht als Beweis, dass zwei Terme gleichwertig sind?', '¿Qué basta para demostrar que dos expresiones son equivalentes?', 'What is enough to prove that two expressions are equivalent?'), [t('eine Zahl einsetzen und vergleichen', 'poner un número y comparar', 'substitute one number and compare'), t('den einen Term in den anderen umformen', 'transformar una expresión en la otra', 'rewrite one expression as the other'), t('zehn verschiedene Zahlen einsetzen', 'poner diez números distintos', 'substitute ten different numbers')], 1, 'begriff', { warum: [t('Bei Mira passten sogar zwei Zahlen, und es stimmt trotzdem nicht.', 'A Mira le coincidieron incluso dos números y aun así no es cierto.', 'For Mira even two numbers matched, and it is still not true.'), null, t('Zehn Beispiele machen es wahrscheinlich. Ein Grund für alle Zahlen fehlt aber.', 'Diez ejemplos lo hacen probable. Pero falta una razón para todos los números.', 'Ten examples make it likely. But a reason for all numbers is missing.')] }),
      ],
      tipp: t(r`Probiere auch $0$ und eine negative Zahl.`, r`Prueba también con $0$ y con un número negativo.`, r`Try $0$ and a negative number as well.`),
      schritte: [
        s(t('Gegenbeispiel', 'Contraejemplo', 'Counterexample'), r`$$(5^2+2)-3\mal5=27-15=12$$`, t('Die Werte sind verschieden. Die Terme sind also nicht gleichwertig.', 'Los valores son distintos. Entonces las expresiones no son equivalentes.', 'The values are different. So the expressions are not equivalent.')),
        s(t('Noch ein Gegenbeispiel', 'Otro contraejemplo', 'Another counterexample'), r`$$(-1)^2+2=1+2=3$$`, t(r`$3x$ ergibt dagegen $3\mal(-1)=-3$.`, r`En cambio, $3x$ da $3\mal(-1)=-3$.`, r`$3x$, however, gives $3\mal(-1)=-3$.`)),
        s(t('Umformen', 'Transformar', 'Rewrite'), r`$$\begin{aligned}2(x+4)+2x&=2x+8+2x\\&=4x+8\end{aligned}$$`, t('Umformen gilt für jede Zahl. Das ist ein Beweis.', 'Transformar vale para cualquier número. Eso es una demostración.', 'Rewriting works for every number. That is a proof.')),
      ] },
  ],
};
