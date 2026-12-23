import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

/** Koeffizienten [a, b, c] von ax²+bx+c aus drei Werten */
const koeff = (f) => { const [u, v, w] = [f(-1), f(0), f(1)]; return [(u + w) / 2 - v, (w - u) / 2, v]; };
const ggt = (a, b) => (b ? ggt(b, a % b) : a);
/** Rechteck aus vier Feldern: Breiten [a, b] und Höhen [c, d] im Bild, Beschriftung der Seiten und der Felder */
const modell = ([a, b], [c, d], [oben, links], felder) => ({
  x: [-1.6, a + b + 0.4], y: [-0.4, c + d + 1.2],
  flaechen: [{ ecken: [[0, d], [a, d], [a, c + d], [0, c + d]] }, { ecken: [[a, 0], [a + b, 0], [a + b, d], [a, d]], stil: 'sek' }],
  strecken: [{ von: [0, 0], nach: [a + b, 0] }, { von: [a + b, 0], nach: [a + b, c + d] }, { von: [0, d], nach: [a + b, d] }, { von: [a, 0], nach: [a, c + d] },
    { von: [0, c + d], nach: [a, c + d], n: oben[0], seite: -1 }, { von: [a, c + d], nach: [a + b, c + d], n: oben[1], seite: -1 }, { von: [0, d], nach: [0, c + d], n: links[0], seite: -1 }, { von: [0, 0], nach: [0, d], n: links[1], seite: -1 }],
  texte: [[a / 2, d + c / 2], [a + b / 2, d + c / 2], [a / 2, d / 2], [a + b / 2, d / 2]].map((p, i) => ({ p, n: felder[i], lage: 'm' })),
});

export default {
  id: 'terme-umformen', reihe: 20, bereich: 'algebra', farbe: 'gruen', vorher: ['rationale-zahlen'],
  slug: t('terme-umformen', 'expresiones-algebraicas', 'algebraic-expressions'),
  titel: t('Terme umformen', 'Transformar expresiones algebraicas', 'Rewriting algebraic expressions'),
  kurz: t(
    'Zusammenfassen, Klammern multiplizieren, ausklammern und mit Variablen etwas beweisen.',
    'Reducir, multiplicar paréntesis, sacar factor común y demostrar algo con variables.',
    'Collecting like terms, expanding brackets, factorising and proving things with variables.',
  ),
  suche: t(
    'Term Variable zusammenfassen Klammer auflösen Minusklammer ausmultiplizieren Klammer mal Klammer ausklammern Faktor Flächenmodell Beweis',
    'expresión algebraica variable reducir términos semejantes quitar paréntesis multiplicar paréntesis factor común modelo de áreas demostración',
    'algebraic expression variable collect like terms remove brackets expand double brackets factorise common factor area model proof',
  ),
  merke: [
    { titel: t('Zusammenfassen', 'Reducir', 'Collecting like terms'), text: [
      t(r`Nur **gleichartige** Glieder darfst du zusammenfassen: $4x+3x=7x$. Bei $4x+3y$ oder $x^2+x$ geht das nicht. Vier Äpfel und drei Birnen sind auch nicht sieben Äpfel.`, r`Solo puedes juntar términos **semejantes**: $4x+3x=7x$. Con $4x+3y$ o $x^2+x$ no se puede. Cuatro manzanas y tres peras tampoco son siete manzanas.`, r`You may only combine **like** terms: $4x+3x=7x$. With $4x+3y$ or $x^2+x$ it does not work. Four apples and three pears are not seven apples either.`),
      t(r`Steht ein Minus vor der Klammer, wechseln beim Weglassen **alle** Vorzeichen: $8x-(2x-5)=8x-2x+5=6x+5$.`, r`Si hay un menos delante del paréntesis, al quitarlo cambian **todos** los signos: $8x-(2x-5)=8x-2x+5=6x+5$.`, r`If there is a minus in front of the bracket, **all** signs change when you remove it: $8x-(2x-5)=8x-2x+5=6x+5$.`),
    ] },
    { titel: t('Klammer mal Klammer', 'Paréntesis por paréntesis', 'Bracket times bracket'), text: [
      t(r`Jedes Glied der ersten Klammer wird mit jedem Glied der zweiten multipliziert. Das zeigt ein Rechteck mit den Seiten $x+6$ und $y+2$:`, r`Cada término del primer paréntesis se multiplica por cada término del segundo. Lo muestra un rectángulo de lados $x+6$ e $y+2$:`, r`Every term in the first bracket is multiplied by every term in the second. A rectangle with sides $x+6$ and $y+2$ shows this:`),
      { figur: modell([4, 6], [3, 2], [['x', '6'], ['y', '2']], ['xy', '6y', '2x', '12']), alt: t('Rechteck aus vier Feldern. Oben stehen x und 6, links y und 2. Die Felder heißen xy, 6y, 2x und 12.', 'Rectángulo dividido en cuatro partes. Arriba: x y 6; a la izquierda: y y 2. Las partes son xy, 6y, 2x y 12.', 'Rectangle split into four parts. Along the top x and 6, on the left y and 2. The parts are xy, 6y, 2x and 12.') },
      r`$$\begin{aligned}&(x+6)(y+2)\\&=xy+2x+6y+12\end{aligned}$$`,
    ] },
    { titel: t('Ausklammern', 'Sacar factor común', 'Factorising'), text: [
      t(r`Ausklammern ist der Rückweg. Suche den größten Faktor, der in **jedem** Glied steckt, und schreibe ihn vor die Klammer:`, r`Sacar factor común es el camino de vuelta. Busca el factor más grande que está en **todos** los términos y escríbelo delante del paréntesis:`, r`Factorising is the way back. Find the largest factor contained in **every** term and write it in front of the bracket:`),
      r`$$14x^2-21x=7x\mul(2x-3)$$`,
      t(r`Prüfe durch Ausmultiplizieren: $7x\mal2x=14x^2$ und $7x\mal3=21x$.`, r`Comprueba multiplicando: $7x\mal2x=14x^2$ y $7x\mal3=21x$.`, r`Check by expanding: $7x\mal2x=14x^2$ and $7x\mal3=21x$.`),
    ] },
    { titel: t('Mit Variablen begründen', 'Justificar con variables', 'Proving with variables'), text: [
      t(r`Beispiele zeigen nur, dass etwas **manchmal** stimmt. Ein Term mit $n$ zeigt es für **alle** ganzen Zahlen zugleich. Nützlich sind: $2n$ für eine gerade Zahl, $2n+1$ für eine ungerade und $n+1$ für die nächste Zahl nach $n$.`, r`Los ejemplos solo muestran que algo se cumple **a veces**. Una expresión con $n$ lo muestra para **todos** los números enteros a la vez. Son útiles: $2n$ para un número par, $2n+1$ para uno impar y $n+1$ para el número que sigue a $n$.`, r`Examples only show that something is true **sometimes**. An expression with $n$ shows it for **all** whole numbers at once. Useful ones are: $2n$ for an even number, $2n+1$ for an odd one and $n+1$ for the number after $n$.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Vereinfache $(4-x)(3x+2)-(5x-1)$.`, r`Simplifica $(4-x)(3x+2)-(5x-1)$.`, r`Simplify $(4-x)(3x+2)-(5x-1)$.`)],
    schritte: [
      s(t('Klammer mal Klammer', 'Paréntesis por paréntesis', 'Bracket times bracket'), t('Es entstehen vier Produkte:', 'Salen cuatro productos:', 'You get four products:'), r`$$\begin{aligned}&(4-x)(3x+2)\\&=12x+8-3x^2-2x\end{aligned}$$`),
      s(t('Minusklammer auflösen', 'Quitar el paréntesis con menos', 'Remove the bracket after the minus'), t('Beide Vorzeichen wechseln:', 'Cambian los dos signos:', 'Both signs change:'), r`$$12x+8-3x^2-2x-5x+1$$`),
      s(t('Zusammenfassen', 'Reducir', 'Collect like terms'), t(r`Bei $x$: $12-2-5=5$. Bei den Zahlen: $8+1=9$.`, r`Con $x$: $12-2-5=5$. Los números: $8+1=9$.`, r`For $x$: $12-2-5=5$. For the numbers: $8+1=9$.`), r`$$-3x^2+5x+9$$`),
      s(t('Probe mit einer Zahl', 'Comprobar con un número', 'Check with a number'), t(r`Setze $x=2$ in beide Terme ein. Es muss dasselbe herauskommen:`, r`Sustituye $x=2$ en las dos expresiones. Tiene que dar lo mismo:`, r`Put $x=2$ into both expressions. The results must agree:`), r`$$\begin{aligned}&(4-2)\mal(6+2)-(10-1)\\&=16-9=7\end{aligned}$$`, r`$$-3\mal4+5\mal2+9=7$$`),
    ],
    antwort: t(r`Der Term ist gleich $-3x^2+5x+9$.`, r`La expresión es igual a $-3x^2+5x+9$.`, r`The expression equals $-3x^2+5x+9$.`),
  },
  fehler: [
    { titel: t('Nur das erste Vorzeichen geändert', 'Cambiar solo el primer signo', 'Changing only the first sign'), text: [t(r`$8x-(2x-5)$ ist nicht $8x-2x-5$. Das Minus gilt für die ganze Klammer.`, r`$8x-(2x-5)$ no es $8x-2x-5$. El menos vale para todo el paréntesis.`, r`$8x-(2x-5)$ is not $8x-2x-5$. The minus applies to the whole bracket.`)] },
    { titel: t('Zwei der vier Produkte vergessen', 'Olvidar dos de los cuatro productos', 'Forgetting two of the four products'), text: [t(r`$(x+6)(y+2)$ ist nicht $xy+12$. Im Rechteck fehlen dann zwei Felder.`, r`$(x+6)(y+2)$ no es $xy+12$. En el rectángulo faltarían dos partes.`, r`$(x+6)(y+2)$ is not $xy+12$. Two parts of the rectangle would be missing.`)] },
    { titel: t('Beim Ausklammern die 1 verloren', 'Perder el 1 al sacar factor común', 'Losing the 1 when factorising'), text: [t(r`$6x^2+6x=6x\mul(x+1)$. In der Klammer bleibt eine $1$, denn $6x\mal1=6x$.`, r`$6x^2+6x=6x\mul(x+1)$. En el paréntesis queda un $1$, porque $6x\mal1=6x$.`, r`$6x^2+6x=6x\mul(x+1)$. A $1$ stays in the bracket, because $6x\mal1=6x$.`)] },
  ],
  aufgaben: [
    { id: 'aufraeumen', niveau: 1, punkte: 3, rechner: false,
      titel: t('Aufräumen', 'Poner orden', 'Tidying up'),
      aufgabe: [t(r`Vereinfache $2\mul(5x-3y)-(4x-7y)$. Das Ergebnis hat die Form $px+qy$.`, r`Simplifica $2\mul(5x-3y)-(4x-7y)$. El resultado tiene la forma $px+qy$.`, r`Simplify $2\mul(5x-3y)-(4x-7y)$. The result has the form $px+qy$.`)],
      felder: [
        zahl(r`$p=$`, 6, () => 2 * 5 - 4, { fallen: [[1, t(r`Die $2$ gilt auch für $5x$.`, r`El $2$ también multiplica a $5x$.`, r`The $2$ multiplies $5x$ too.`), () => 5 - 4]] }),
        zahl(r`$q=$`, 1, () => 2 * -3 - -7, { fallen: [[-13, t(r`Vor der zweiten Klammer steht ein Minus. Aus $-7y$ wird $+7y$.`, r`Delante del segundo paréntesis hay un menos. $-7y$ pasa a ser $+7y$.`, r`There is a minus in front of the second bracket. $-7y$ becomes $+7y$.`), () => -6 - 7], [4, t(r`Die $2$ gilt auch für $-3y$.`, r`El $2$ también multiplica a $-3y$.`, r`The $2$ multiplies $-3y$ too.`), () => -3 + 7]] }),
        zahl(t(r`Wert für $x=-2$ und $y=5$`, r`Valor para $x=-2$ e $y=5$`, r`Value for $x=-2$ and $y=5$`), -7, () => 2 * (5 * -2 - 3 * 5) - (4 * -2 - 7 * 5), { fallen: [[17, t(r`$6\mal(-2)$ ist negativ.`, r`$6\mal(-2)$ es negativo.`, r`$6\mal(-2)$ is negative.`), () => 12 + 5]] }),
      ],
      tipp: t(r`Löse zuerst beide Klammern auf. Sortiere dann nach $x$ und $y$.`, r`Quita primero los dos paréntesis. Luego ordena por $x$ e $y$.`, r`Remove both brackets first. Then sort by $x$ and $y$.`),
      schritte: [
        s(t('Klammern auflösen', 'Quitar los paréntesis', 'Remove the brackets'), r`$$10x-6y-4x+7y$$`),
        s(t('Zusammenfassen', 'Reducir', 'Collect like terms'), t(r`$10-4=6$ und $-6+7=1$:`, r`$10-4=6$ y $-6+7=1$:`, r`$10-4=6$ and $-6+7=1$:`), r`$$6x+y$$`),
        s(t('Einsetzen', 'Sustituir', 'Substitute'), r`$$6\mal(-2)+5=-7$$`),
      ] },
    { id: 'flaechenmodell', niveau: 1, punkte: 3, rechner: false,
      titel: t('Von den Feldern zum Rechteck', 'De las partes al rectángulo', 'From the parts to the rectangle'),
      aufgabe: [t(r`Drei Felder des Rechtecks sind schon beschriftet. Das Feld oben links ist ein Quadrat mit der Seite $x$.`, r`Tres partes del rectángulo ya tienen su área. La de arriba a la izquierda es un cuadrado de lado $x$.`, r`Three parts of the rectangle are already labelled. The one at the top left is a square with side $x$.`),
        { figur: modell([4, 5.6], [4, 2.4], [['x', '?'], ['x', '?']], ['x · x', '7x', '3x', '?']), alt: t('Rechteck aus vier Feldern. Oben links x mal x, oben rechts 7x, unten links 3x, unten rechts ein Fragezeichen.', 'Rectángulo en cuatro partes. Arriba a la izquierda x por x, arriba a la derecha 7x, abajo a la izquierda 3x, abajo a la derecha un signo de interrogación.', 'Rectangle in four parts. Top left x times x, top right 7x, bottom left 3x, bottom right a question mark.') }],
      felder: [
        zahl(t('Flächeninhalt des Feldes unten rechts', 'Área de la parte de abajo a la derecha', 'Area of the bottom right part'), 21, () => koeff((x) => (x + 7) * (x + 3))[2], { fallen: [[10, t('Hier wird Breite mal Höhe gerechnet, nicht plus.', 'Aquí se multiplica ancho por alto, no se suma.', 'Here you multiply width by height, you do not add.'), () => 7 + 3]] }),
        zahl(t(r`Der ganze Flächeninhalt ist $x^2+kx+21$ mit $k=$`, r`El área total es $x^2+kx+21$ con $k=$`, r`The whole area is $x^2+kx+21$ with $k=$`), 10, () => koeff((x) => (x + 7) * (x + 3))[1], { fallen: [[21, t(r`$7x$ und $3x$ werden addiert.`, r`$7x$ y $3x$ se suman.`, r`$7x$ and $3x$ are added.`), () => 7 * 3]] }),
        zahl(t(r`Wie groß ist die ganze Fläche für $x=9$?`, r`¿Cuánto mide el área total para $x=9$?`, r`How large is the whole area for $x=9$?`), 192, () => 81 + 63 + 27 + 21, { fallen: [[102, t(r`Es fehlen die Felder $7x$ und $3x$.`, r`Faltan las partes $7x$ y $3x$.`, r`The parts $7x$ and $3x$ are missing.`), () => 81 + 21]] }),
      ],
      tipp: t(r`Wie breit ist das Feld mit $7x$, wenn es $x$ hoch ist?`, r`¿Qué ancho tiene la parte de área $7x$ si su altura es $x$?`, r`How wide is the part with area $7x$ if it is $x$ high?`),
      schritte: [
        s(t('Seiten finden', 'Hallar los lados', 'Find the sides'), t(r`Das Feld mit $7x$ ist $x$ hoch, also $7$ breit. Das Feld mit $3x$ ist $x$ breit, also $3$ hoch.`, r`La parte de área $7x$ tiene altura $x$, así que mide $7$ de ancho. La de área $3x$ tiene ancho $x$, así que mide $3$ de alto.`, r`The part with area $7x$ is $x$ high, so it is $7$ wide. The part with area $3x$ is $x$ wide, so it is $3$ high.`)),
        s(t('Fehlendes Feld', 'La parte que falta', 'The missing part'), r`$$7\mal3=21$$`),
        s(t('Alles addieren', 'Sumar todo', 'Add everything'), r`$$(x+7)(x+3)=x^2+10x+21$$`, t(r`Für $x=9$ ist das Rechteck $16$ breit und $12$ hoch:`, r`Para $x=9$, el rectángulo mide $16$ de ancho y $12$ de alto:`, r`For $x=9$ the rectangle is $16$ wide and $12$ high:`), r`$$16\mal12=192$$`),
      ] },
    { id: 'ausmultiplizieren', niveau: 2, punkte: 3, rechner: false,
      titel: t('Zwei Klammern multiplizieren', 'Multiplicar dos paréntesis', 'Expanding two brackets'),
      aufgabe: [t(r`Multipliziere $(5-2x)(x+6)$ aus. Schreibe das Ergebnis als $ax^2+bx+c$.`, r`Multiplica $(5-2x)(x+6)$. Escribe el resultado como $ax^2+bx+c$.`, r`Expand $(5-2x)(x+6)$. Write the result as $ax^2+bx+c$.`)],
      felder: [
        zahl(r`$a=$`, -2, () => koeff((x) => (5 - 2 * x) * (x + 6))[0], { fallen: [[2, t(r`Das Minus vor $2x$ gehört dazu.`, r`El menos delante de $2x$ también cuenta.`, r`The minus in front of $2x$ belongs to it.`)]] }),
        zahl(r`$b=$`, -7, () => koeff((x) => (5 - 2 * x) * (x + 6))[1], { fallen: [[17, t(r`$-2x$ mal $6$ ergibt $-12x$, nicht $+12x$.`, r`$-2x$ por $6$ da $-12x$, no $+12x$.`, r`$-2x$ times $6$ gives $-12x$, not $+12x$.`), () => 5 + 12], [5, t(r`Ein Produkt fehlt noch: $-2x$ mal $6$.`, r`Falta un producto: $-2x$ por $6$.`, r`One product is missing: $-2x$ times $6$.`)]] }),
        zahl(r`$c=$`, 30, () => koeff((x) => (5 - 2 * x) * (x + 6))[2], { fallen: [[11, t(r`$5$ und $6$ werden multipliziert.`, r`$5$ y $6$ se multiplican.`, r`$5$ and $6$ are multiplied.`), () => 5 + 6]] }),
      ],
      tipp: t('Schreibe zuerst alle vier Produkte mit ihrem Vorzeichen auf.', 'Escribe primero los cuatro productos con su signo.', 'First write down all four products with their signs.'),
      schritte: [
        s(t('Vier Produkte', 'Cuatro productos', 'Four products'), r`$$\begin{aligned}&(5-2x)(x+6)\\&=5x+30-2x^2-12x\end{aligned}$$`),
        s(t('Ordnen und zusammenfassen', 'Ordenar y reducir', 'Sort and collect'), t(r`Bei $x$: $5-12=-7$.`, r`Con $x$: $5-12=-7$.`, r`For $x$: $5-12=-7$.`), r`$$-2x^2-7x+30$$`),
      ] },
    { id: 'ausklammern', niveau: 2, punkte: 4, rechner: false,
      titel: t('So viel wie möglich ausklammern', 'Sacar todo lo posible', 'Factorise fully'),
      aufgabe: [t(r`Hier wird ausgeklammert, und zwar so viel wie möglich.`, r`Aquí se saca siempre el mayor factor común posible.`, r`Here everything is factorised as far as possible.`)],
      felder: [
        wahl(t(r`Größter gemeinsamer Faktor von $18x^2y$ und $24xy$`, r`Mayor factor común de $18x^2y$ y $24xy$`, r`Highest common factor of $18x^2y$ and $24xy$`), [r`$6x$`, r`$6xy$`, r`$2xy$`, r`$6x^2y$`], 1, () => [[6, 1, 0], [6, 1, 1], [2, 1, 1], [6, 2, 1]].findIndex((k) => String(k) === String([ggt(18, 24), Math.min(2, 1), Math.min(1, 1)])), { warum: [t(r`Auch $y$ steckt in beiden Gliedern.`, r`$y$ también está en los dos términos.`, r`$y$ is in both terms as well.`), null, t(r`Aus $18$ und $24$ kannst du mehr als $2$ herausziehen.`, r`De $18$ y $24$ puedes sacar más que $2$.`, r`You can take more than $2$ out of $18$ and $24$.`), t(r`In $24xy$ steckt $x$ nur einmal.`, r`En $24xy$ la $x$ aparece una sola vez.`, r`$24xy$ contains $x$ only once.`)] }),
        zahl(t(r`$18x^2y-24xy=6xy\mul(kx-4)$ mit $k=$`, r`$18x^2y-24xy=6xy\mul(kx-4)$ con $k=$`, r`$18x^2y-24xy=6xy\mul(kx-4)$ with $k=$`), 3, (m) => m.nullstellen((k) => 6 * 2 * 3 * (k * 2 - 4) - (18 * 4 * 3 - 24 * 2 * 3))[0], { fallen: [[12, t(r`Beim Ausklammern wird geteilt, nicht abgezogen.`, r`Al sacar factor común se divide, no se resta.`, r`Factorising means dividing, not subtracting.`), () => 18 - 6]] }),
        wahl(t(r`Was ist gleich $-20m-5m^2$?`, r`¿Qué es igual a $-20m-5m^2$?`, r`What is equal to $-20m-5m^2$?`), [r`$-5m\mul(4-m)$`, r`$5m\mul(4-m)$`, r`$-5m\mul(4+m)$`, r`$-5m\mul(4m+1)$`], 2, (m) => m.eine((x) => -20 * x - 5 * x * x, ['m']), { warum: [t(r`$-5m$ mal $-m$ wäre $+5m^2$.`, r`$-5m$ por $-m$ sería $+5m^2$.`, r`$-5m$ times $-m$ would be $+5m^2$.`), t(r`$5m$ mal $4$ ist positiv.`, r`$5m$ por $4$ es positivo.`, r`$5m$ times $4$ is positive.`), null, t(r`Multipliziere aus: Hier steht dann $-20m^2-5m$.`, r`Multiplica: aquí saldría $-20m^2-5m$.`, r`Expand it: this one gives $-20m^2-5m$.`)] }),
      ],
      tipp: t('Schau getrennt auf die Zahlen und auf jede Variable. Prüfe am Ende durch Ausmultiplizieren.', 'Mira por separado los números y cada variable. Al final comprueba multiplicando.', 'Look at the numbers and at each variable separately. Check by expanding at the end.'),
      schritte: [
        s(t('Gemeinsamer Faktor', 'Factor común', 'Common factor'), t(r`Zahlen: $6$. Variablen: $x$ und $y$, je einmal. Also $6xy$.`, r`Números: $6$. Variables: $x$ e $y$, una vez cada una. Es decir, $6xy$.`, r`Numbers: $6$. Variables: $x$ and $y$, once each. So $6xy$.`)),
        s(t('Teilen', 'Dividir', 'Divide'), t(r`$18\geteilt6=3$ und $24\geteilt6=4$:`, r`$18\geteilt6=3$ y $24\geteilt6=4$:`, r`$18\geteilt6=3$ and $24\geteilt6=4$:`), r`$$18x^2y-24xy=6xy\mul(3x-4)$$`),
        s(t('Mit Minus', 'Con el signo menos', 'With a minus'), t(r`Klammert man $-5m$ aus, wechseln in der Klammer die Vorzeichen:`, r`Al sacar $-5m$, los signos del paréntesis cambian:`, r`Taking out $-5m$ changes the signs in the bracket:`), r`$$-20m-5m^2=-5m\mul(4+m)$$`),
      ] },
    { id: 'plakat', niveau: 2, punkte: 4, rechner: false,
      titel: t('Ein Plakat mit weißem Rand', 'Un cartel con margen blanco', 'A poster with a white border'),
      aufgabe: [t(r`Ein Bild ist $x$ cm breit und $y$ cm hoch. Auf dem Plakat bekommt es rundherum einen weißen Rand, der überall $3$ cm breit ist.`, r`Una imagen mide $x$ cm de ancho e $y$ cm de alto. En el cartel lleva alrededor un margen blanco de $3$ cm de ancho en todos los lados.`, r`A picture is $x$ cm wide and $y$ cm high. On the poster it gets a white border all the way round, $3$ cm wide on every side.`),
        { figur: { x: [-0.4, 12.4], y: [-0.4, 9.4], flaechen: [{ ecken: [[1.4, 1.4], [10.6, 1.4], [10.6, 7.6], [1.4, 7.6]] }],
          strecken: [{ von: [0, 0], nach: [12, 0] }, { von: [12, 0], nach: [12, 9] }, { von: [12, 9], nach: [0, 9] }, { von: [0, 9], nach: [0, 0] }, { von: [1.4, 1.4], nach: [10.6, 1.4], n: 'x', seite: -1 }, { von: [10.6, 1.4], nach: [10.6, 7.6] }, { von: [10.6, 7.6], nach: [1.4, 7.6] }, { von: [1.4, 1.4], nach: [1.4, 7.6], n: 'y' }],
          texte: [[11.3, 4.5], [0.7, 4.5], [6, 0.7], [6, 8.3]].map((p) => ({ p, n: '3', lage: 'm' })) },
          alt: t('Rechteckiges Bild mit den Seiten x und y in einem größeren Rechteck. Der Rand ist überall 3 breit.', 'Imagen rectangular de lados x e y dentro de un rectángulo mayor. El margen mide 3 en todos los lados.', 'Rectangular picture with sides x and y inside a larger rectangle. The border is 3 wide on every side.') }],
      felder: [
        wahl(t('Welcher Term beschreibt die Fläche des ganzen Plakats?', '¿Qué expresión describe el área de todo el cartel?', 'Which expression describes the area of the whole poster?'), [r`$(x+3)(y+3)$`, r`$(x+6)(y+6)$`, r`$xy+6$`, r`$xy+36$`], 1, (m) => m.eine((x, y) => (3 + x + 3) * (3 + y + 3), ['x', 'y']), { warum: [t('Der Rand liegt links und rechts, oben und unten.', 'El margen está a la izquierda y a la derecha, arriba y abajo.', 'The border is on the left and right, at the top and bottom.'), null, t('Der Rand ist eine Fläche. Seine Breite allein darfst du nicht dazuzählen.', 'El margen es un área. No puedes sumar solo su ancho.', 'The border is an area. You cannot just add its width.'), t('Das sind nur das Bild und die vier Ecken.', 'Eso son solo la imagen y las cuatro esquinas.', 'That is only the picture and the four corners.')] }),
        zahl(t(r`Die Fläche des Randes ist $6x+6y+c$ mit $c=$`, r`El área del margen es $6x+6y+c$ con $c=$`, r`The area of the border is $6x+6y+c$ with $c=$`), 36, () => 4 * 3 * 3, { fallen: [[9, t('Das ist eine Ecke. Es gibt vier.', 'Esa es una esquina. Hay cuatro.', 'That is one corner. There are four.'), () => 3 * 3]] }),
        zahl(t(r`Fläche des Randes in cm² für $x=40$ und $y=60$`, r`Área del margen en cm² para $x=40$ e $y=60$`, r`Area of the border in cm² for $x=40$ and $y=60$`), 636, () => 46 * 66 - 40 * 60, { fallen: [[309, t('Der Rand liegt auf beiden Seiten.', 'El margen está en ambos lados.', 'The border is on both sides.'), () => 43 * 63 - 2400], [600, t('Die vier Ecken fehlen.', 'Faltan las cuatro esquinas.', 'The four corners are missing.'), () => 240 + 360]] }),
      ],
      tipp: t(r`Ganzes Plakat minus Bild ergibt den Rand.`, r`Todo el cartel menos la imagen da el margen.`, r`The whole poster minus the picture gives the border.`),
      schritte: [
        s(t('Ganzes Plakat', 'Todo el cartel', 'Whole poster'), t(r`Zu jeder Seite kommen zweimal $3$ cm dazu:`, r`A cada lado se le suman dos veces $3$ cm:`, r`Each side gets $3$ cm added twice:`), r`$$\begin{aligned}&(x+6)(y+6)\\&=xy+6x+6y+36\end{aligned}$$`),
        s(t('Bild abziehen', 'Restar la imagen', 'Take away the picture'), t(r`Das Bild hat die Fläche $xy$. Übrig bleibt der Rand:`, r`La imagen tiene área $xy$. Queda el margen:`, r`The picture has area $xy$. What is left is the border:`), r`$$6x+6y+36$$`),
        s(t('Einsetzen', 'Sustituir', 'Substitute'), r`$$6\mal40+6\mal60+36=636$$`, t(r`Der Rand ist $636$ cm² groß.`, r`El margen mide $636$ cm².`, r`The border measures $636$ cm².`)),
      ] },
    { id: 'kalender', niveau: 3, punkte: 5, rechner: false,
      titel: t('Vier Tage im Kalender', 'Cuatro días en el calendario', 'Four days on the calendar'),
      aufgabe: [t(r`In einem Monatskalender steht jede Woche in einer Zeile. Gleiche Wochentage stehen also untereinander. Du umrahmst irgendein Quadrat aus vier Tagen. Oben links steht die Zahl $n$, rechts daneben $n+1$.`, r`En un calendario mensual, cada semana ocupa una fila. Por eso los mismos días de la semana están uno debajo de otro. Marcas un cuadrado cualquiera de cuatro días. Arriba a la izquierda está el número $n$ y a su derecha, $n+1$.`, r`On a monthly calendar, each week takes up one row, so the same weekdays are listed below each other. You draw a frame around any square of four days. The number at the top left is $n$, and next to it is $n+1$.`),
        { tabelle: [['1', '2', '3', '4', '5', '6', '7'], ['8', '9', '**10**', '**11**', '12', '13', '14'], ['15', '16', '**17**', '**18**', '19', '20', '21']] },
        t(r`Dann multiplizierst du über Kreuz: erst oben rechts mal unten links, dann oben links mal unten rechts. Im Bild sind das $11\mal17$ und $10\mal18$.`, r`Luego multiplicas en cruz: primero arriba a la derecha por abajo a la izquierda, después arriba a la izquierda por abajo a la derecha. En la imagen son $11\mal17$ y $10\mal18$.`, r`Then you multiply crosswise: first top right times bottom left, then top left times bottom right. In the picture these are $11\mal17$ and $10\mal18$.`)],
      felder: [
        wahl(t('Welche Zahl steht im Quadrat unten rechts?', '¿Qué número del cuadrado está abajo a la derecha?', 'Which number of the square is at the bottom right?'), [r`$n+2$`, r`$n+7$`, r`$n+8$`, r`$n+14$`], 2, () => { const tage = Array.from({ length: 28 }, (_, i) => i + 1), i = 9; return [2, 7, 8, 14].indexOf(tage[i + 1 + 7] - tage[i]); }, { warum: [t('Eine Zeile tiefer ist eine Woche später.', 'Una fila más abajo es una semana después.', 'One row down is one week later.'), t('Das ist die Zahl unten links.', 'Ese es el número de abajo a la izquierda.', 'That is the number at the bottom left.'), null, t('Das wären zwei Wochen.', 'Eso serían dos semanas.', 'That would be two weeks.')] }),
        zahl(t('Um wie viel ist das erste Produkt größer als das zweite? Die Antwort ist immer gleich.', '¿Cuánto mayor es el primer producto que el segundo? La respuesta es siempre la misma.', 'By how much is the first product larger than the second? The answer is always the same.'), 7, (m) => m.gleich([1, 4, 10, 20].map((n) => (n + 1) * (n + 7) - n * (n + 8))), { fallen: [[-7, t('Das erste Produkt ist das größere.', 'El primer producto es el mayor.', 'The first product is the larger one.'), () => 10 * 18 - 11 * 17]] }),
        zahl(t(r`Auf einem fernen Planeten hat die Woche $10$ Tage. Welcher Unterschied kommt dort heraus?`, r`En un planeta lejano, la semana tiene $10$ días. ¿Qué diferencia sale allí?`, r`On a distant planet, a week has $10$ days. What difference do you get there?`), 10, (m) => m.gleich([1, 4, 12, 20].map((n) => (n + 1) * (n + 10) - n * (n + 11))), { fallen: [[7, t(r`Die Zahl unten links ist jetzt $n+10$.`, r`El número de abajo a la izquierda ahora es $n+10$.`, r`The number at the bottom left is now $n+10$.`)]] }),
      ],
      tipp: t(r`Unten links steht $n+7$. Schreibe beide Produkte mit $n$ auf, multipliziere aus und vergleiche.`, r`Abajo a la izquierda está $n+7$. Escribe los dos productos con $n$, desarrolla y compara.`, r`The number at the bottom left is $n+7$. Write both products with $n$, expand and compare.`),
      schritte: [
        s(t('Zahlen benennen', 'Nombrar los números', 'Name the numbers'), t(r`Unten stehen $n+7$ und $n+8$.`, r`Abajo están $n+7$ y $n+8$.`, r`At the bottom are $n+7$ and $n+8$.`)),
        s(t('Beide Produkte', 'Los dos productos', 'Both products'), r`$$(n+1)(n+7)=n^2+8n+7$$`, r`$$n\mul(n+8)=n^2+8n$$`),
        s(t('Vergleichen', 'Comparar', 'Compare'), t(r`$n^2+8n$ kommt in beiden vor. Der Unterschied ist immer $7$, egal welches $n$ du nimmst. Damit ist es bewiesen.`, r`$n^2+8n$ aparece en los dos. La diferencia siempre es $7$, sin importar qué $n$ tomes. Así queda demostrado.`, r`$n^2+8n$ appears in both. The difference is always $7$, whichever $n$ you take. That proves it.`)),
        s(t(r`Woche mit $10$ Tagen`, r`Semana de $10$ días`, r`A week of $10$ days`), r`$$(n+1)(n+10)=n^2+11n+10$$`, t(r`Das andere Produkt ist $n^2+11n$. Der Unterschied ist $10$.`, r`El otro producto es $n^2+11n$. La diferencia es $10$.`, r`The other product is $n^2+11n$. The difference is $10$.`)),
      ] },
  ],
};
