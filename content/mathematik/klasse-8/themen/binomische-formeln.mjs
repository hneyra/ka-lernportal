import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

/** Koeffizienten [a, b, c] von ax²+bx+c aus drei Werten */
const koeff = (f) => { const [u, v, w] = [f(-1), f(0), f(1)]; return [(u + w) / 2 - v, (w - u) / 2, v]; };
/** Quadrat mit der Seite a+b, zerlegt in a², zweimal ab und b² */
const quadrat = (a, b, [na, nb], felder) => ({
  x: [-1.2, a + b + 0.3], y: [-0.3, a + b + 1],
  flaechen: [{ ecken: [[0, b], [a, b], [a, a + b], [0, a + b]] }, { ecken: [[a, 0], [a + b, 0], [a + b, b], [a, b]] }, { ecken: [[a, b], [a + b, b], [a + b, a + b], [a, a + b]], stil: 'sek' }, { ecken: [[0, 0], [a, 0], [a, b], [0, b]], stil: 'sek' }],
  strecken: [{ von: [0, 0], nach: [a + b, 0] }, { von: [a + b, 0], nach: [a + b, a + b] }, { von: [0, b], nach: [a + b, b] }, { von: [a, 0], nach: [a, a + b] },
    { von: [0, a + b], nach: [a, a + b], n: na, seite: -1 }, { von: [a, a + b], nach: [a + b, a + b], n: nb, seite: -1 }, { von: [0, b], nach: [0, a + b], n: na, seite: -1 }, { von: [0, 0], nach: [0, b], n: nb, seite: -1 }],
  texte: [[a / 2, b + a / 2], [a + b / 2, b + a / 2], [a / 2, b / 2], [a + b / 2, b / 2]].map((p, i) => ({ p, n: felder[i], lage: 'm' })),
});

export default {
  id: 'binomische-formeln', reihe: 30, bereich: 'algebra', farbe: 'violett', vorher: ['terme-umformen'],
  slug: t('binomische-formeln', 'productos-notables', 'squares-of-brackets'),
  titel: t('Binomische Formeln', 'Productos notables', 'Squares of brackets and difference of two squares'),
  kurz: t(
    'Drei Abkürzungen beim Multiplizieren. Rückwärts helfen sie beim Faktorisieren und beim Kopfrechnen.',
    'Tres atajos para multiplicar. Al revés, sirven para factorizar y para calcular mentalmente.',
    'Three shortcuts for expanding. Used backwards, they help with factorising and mental arithmetic.',
  ),
  suche: t(
    'binomische Formel erste zweite dritte Summe Differenz Quadrat ausmultiplizieren faktorisieren Kopfrechnen Quadratzahlen',
    'productos notables binomio al cuadrado cuadrado de una suma cuadrado de una diferencia suma por diferencia diferencia de cuadrados factorizar cálculo mental trinomio cuadrado perfecto',
    'binomial formula perfect square square of a sum square of a difference sum times difference of two squares factorise mental arithmetic',
  ),
  merke: [
    { titel: t('Die drei Formeln', 'Las tres fórmulas', 'The three formulas'), text: [
      r`$$(a+b)^2=a^2+2ab+b^2$$`, r`$$(a-b)^2=a^2-2ab+b^2$$`, r`$$(a+b)(a-b)=a^2-b^2$$`,
      t(r`Für $a$ und $b$ darfst du jede Zahl und jeden Term einsetzen, zum Beispiel $a=3x$ und $b=4$.`, r`En lugar de $a$ y $b$ puedes poner cualquier número o expresión, por ejemplo $a=3x$ y $b=4$.`, r`You can put any number or expression in place of $a$ and $b$, for example $a=3x$ and $b=4$.`),
    ] },
    { titel: t('Warum die Mitte dazugehört', 'Por qué hace falta el término del medio', 'Why the middle term belongs there'), text: [
      t(r`Ein Quadrat mit der Seite $a+b$ besteht aus vier Feldern. Neben $a^2$ und $b^2$ gibt es zwei gleiche Rechtecke $ab$. Zusammen sind das $2ab$.`, r`Un cuadrado de lado $a+b$ tiene cuatro partes. Además de $a^2$ y $b^2$ hay dos rectángulos iguales de área $ab$. Juntos son $2ab$.`, r`A square with side $a+b$ has four parts. Besides $a^2$ and $b^2$ there are two equal rectangles $ab$. Together they make $2ab$.`),
      { figur: quadrat(5, 3, ['a', 'b'], ['a²', 'ab', 'ab', 'b²']), alt: t('Quadrat mit der Seite a plus b, zerlegt in ein großes Quadrat a², ein kleines Quadrat b² und zwei Rechtecke ab.', 'Cuadrado de lado a más b, dividido en un cuadrado grande a², un cuadrado pequeño b² y dos rectángulos ab.', 'Square with side a plus b, split into a large square a², a small square b² and two rectangles ab.') },
    ] },
    { titel: t('Rückwärts: faktorisieren', 'Al revés: factorizar', 'Backwards: factorising'), text: [
      t(r`Suche zwei Quadrate, zum Beispiel in $x^2-14x+49$: Das sind $x^2$ und $7^2$. Prüfe dann die Mitte: $2\mal7=14$. Sie passt, also:`, r`Busca dos cuadrados, por ejemplo en $x^2-14x+49$: son $x^2$ y $7^2$. Luego comprueba el término del medio: $2\mal7=14$. Coincide, así que:`, r`Look for two squares, for example in $x^2-14x+49$: they are $x^2$ and $7^2$. Then check the middle: $2\mal7=14$. It fits, so:`),
      r`$$x^2-14x+49=(x-7)^2$$`,
      t(r`Fehlt die Mitte und steht ein Minus zwischen den Quadraten, passt die dritte Formel: $x^2-81=(x+9)(x-9)$.`, r`Si no hay término del medio y entre los cuadrados hay un menos, sirve la tercera fórmula: $x^2-81=(x+9)(x-9)$.`, r`If there is no middle term and a minus between the squares, use the third formula: $x^2-81=(x+9)(x-9)$.`),
    ] },
    { titel: t('Kopfrechnen', 'Cálculo mental', 'Mental arithmetic'), text: [
      t('Zerlege in bequeme Zahlen:', 'Descompón en números cómodos:', 'Split into easy numbers:'),
      r`$$\begin{aligned}31^2&=(30+1)^2\\&=900+60+1=961\end{aligned}$$`,
      r`$$\begin{aligned}22\mal18&=(20+2)(20-2)\\&=400-4=396\end{aligned}$$`,
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Schreibe $(2a+9)^2$ ohne Klammer. Prüfe dein Ergebnis mit $a=1$.`, r`Escribe $(2a+9)^2$ sin paréntesis. Comprueba el resultado con $a=1$.`, r`Write $(2a+9)^2$ without a bracket. Check your result with $a=1$.`)],
    schritte: [
      s(t('Formel wählen', 'Elegir la fórmula', 'Choose the formula'), t(r`Eine Summe im Quadrat: Das ist die erste Formel. Vorn steht $2a$, hinten $9$.`, r`Es una suma al cuadrado: la primera fórmula. Delante está $2a$ y detrás, $9$.`, r`A sum squared: that is the first formula. The first part is $2a$, the second is $9$.`)),
      s(t('Drei Teile berechnen', 'Calcular las tres partes', 'Work out the three parts'), r`$$(2a)^2=4a^2$$`, r`$$2\mal2a\mal9=36a$$`, r`$$9^2=81$$`),
      s(t('Zusammensetzen', 'Juntar', 'Put together'), r`$$(2a+9)^2=4a^2+36a+81$$`),
      s(t('Probe', 'Comprobación', 'Check'), t(r`Für $a=1$:`, r`Para $a=1$:`, r`For $a=1$:`), r`$$(2+9)^2=11^2=121$$`, r`$$4+36+81=121$$`),
    ],
    antwort: t(r`Das Ergebnis ist $4a^2+36a+81$.`, r`El resultado es $4a^2+36a+81$.`, r`The result is $4a^2+36a+81$.`),
  },
  fehler: [
    { titel: t('Die Mitte vergessen', 'Olvidar el término del medio', 'Forgetting the middle term'), text: [t(r`$(x+4)^2$ ist nicht $x^2+16$. Probe mit $x=1$: $5^2=25$, aber $1+16=17$.`, r`$(x+4)^2$ no es $x^2+16$. Prueba con $x=1$: $5^2=25$, pero $1+16=17$.`, r`$(x+4)^2$ is not $x^2+16$. Test with $x=1$: $5^2=25$, but $1+16=17$.`)] },
    { titel: t('Nur die Variable quadriert', 'Elevar solo la variable', 'Squaring only the variable'), text: [t(r`$(3x)^2=9x^2$, nicht $3x^2$. Auch die $3$ wird quadriert.`, r`$(3x)^2=9x^2$, no $3x^2$. También se eleva el $3$.`, r`$(3x)^2=9x^2$, not $3x^2$. The $3$ is squared too.`)] },
    { titel: t('Falsches Vorzeichen am Ende', 'Signo equivocado al final', 'Wrong sign at the end'), text: [t(r`Bei $(x-4)^2$ steht am Ende $+16$, denn $(-4)\mal(-4)=16$. Nur die Mitte ist negativ.`, r`En $(x-4)^2$ el último término es $+16$, porque $(-4)\mal(-4)=16$. Solo el del medio es negativo.`, r`In $(x-4)^2$ the last term is $+16$, because $(-4)\mal(-4)=16$. Only the middle term is negative.`)] },
  ],
  aufgaben: [
    { id: 'anwenden', niveau: 1, punkte: 4, rechner: false,
      titel: t('Welche Formel passt?', '¿Qué fórmula sirve?', 'Which formula fits?'),
      aufgabe: [t(r`Schreibe ohne Klammern und ergänze die fehlenden Zahlen.`, r`Escribe sin paréntesis y completa los números que faltan.`, r`Write without brackets and fill in the missing numbers.`)],
      felder: [
        zahl(t(r`$(x+11)^2=x^2+px+121$ mit $p=$`, r`$(x+11)^2=x^2+px+121$ con $p=$`, r`$(x+11)^2=x^2+px+121$ with $p=$`), 22, () => koeff((x) => (x + 11) * (x + 11))[1], { fallen: [[11, t('Das gemischte Glied kommt zweimal vor.', 'El término mixto aparece dos veces.', 'The mixed term appears twice.')], [121, t(r`Das ist $11^2$. In die Mitte gehört $2\mal11$.`, r`Eso es $11^2$. En el medio va $2\mal11$.`, r`That is $11^2$. The middle needs $2\mal11$.`), () => 11 ** 2]] }),
        zahl(t(r`$(6y-1)(6y+1)=qy^2-1$ mit $q=$`, r`$(6y-1)(6y+1)=qy^2-1$ con $q=$`, r`$(6y-1)(6y+1)=qy^2-1$ with $q=$`), 36, () => koeff((y) => (6 * y - 1) * (6 * y + 1))[0], { fallen: [[6, t(r`Auch die $6$ wird quadriert.`, r`También se eleva el $6$.`, r`The $6$ is squared too.`)], [12, t(r`$6^2$ heißt $6\mal6$, nicht $2\mal6$.`, r`$6^2$ es $6\mal6$, no $2\mal6$.`, r`$6^2$ means $6\mal6$, not $2\mal6$.`), () => 2 * 6]] }),
        wahl(t(r`Was ist gleich $(5-2z)^2$?`, r`¿Qué es igual a $(5-2z)^2$?`, r`What is equal to $(5-2z)^2$?`), [r`$25-4z^2$`, r`$25-20z-4z^2$`, r`$25-10z+4z^2$`, r`$25-20z+4z^2$`], 3, (m) => m.eine((z) => (5 - 2 * z) * (5 - 2 * z), ['z']), { warum: [t(r`Das wäre $(5-2z)(5+2z)$.`, r`Eso sería $(5-2z)(5+2z)$.`, r`That would be $(5-2z)(5+2z)$.`), t(r`$(-2z)\mul(-2z)$ ist positiv.`, r`$(-2z)\mul(-2z)$ es positivo.`, r`$(-2z)\mul(-2z)$ is positive.`), t(r`In der Mitte steht $2\mal5\mal2z$.`, r`En el medio va $2\mal5\mal2z$.`, r`The middle is $2\mal5\mal2z$.`), null] }),
      ],
      tipp: t(r`Schreibe dir zuerst auf, was $a$ ist und was $b$ ist.`, r`Anota primero qué es $a$ y qué es $b$.`, r`First write down what $a$ is and what $b$ is.`),
      schritte: [
        s(t('Erste Formel', 'Primera fórmula', 'First formula'), t(r`Die Mitte ist $2\mal11=22$:`, r`El término del medio es $2\mal11=22$:`, r`The middle is $2\mal11=22$:`), r`$$(x+11)^2=x^2+22x+121$$`),
        s(t('Dritte Formel', 'Tercera fórmula', 'Third formula'), r`$$(6y-1)(6y+1)=36y^2-1$$`),
        s(t('Zweite Formel', 'Segunda fórmula', 'Second formula'), r`$$(5-2z)^2=25-20z+4z^2$$`),
      ] },
    { id: 'terrasse', niveau: 1, punkte: 4, rechner: false,
      titel: t('Die Terrasse wird größer', 'La terraza crece', 'The patio gets bigger'),
      aufgabe: [t(r`Eine quadratische Terrasse ist $10$ m lang und $10$ m breit. Sie wird an zwei benachbarten Seiten um je $3$ m erweitert und ist danach wieder ein Quadrat.`, r`Una terraza cuadrada mide $10$ m de largo y $10$ m de ancho. Se amplía $3$ m en dos lados contiguos y vuelve a ser un cuadrado.`, r`A square patio is $10$ m long and $10$ m wide. It is extended by $3$ m on two adjacent sides and is then a square again.`),
        { figur: quadrat(10, 3, ['10', '3'], ['', '', '', '']), alt: t('Großes Quadrat, zerlegt in ein Quadrat mit der Seite 10, ein kleines Quadrat mit der Seite 3 und zwei gleiche Rechtecke.', 'Cuadrado grande dividido en un cuadrado de lado 10, un cuadrado pequeño de lado 3 y dos rectángulos iguales.', 'Large square split into a square with side 10, a small square with side 3 and two equal rectangles.') },
        t(r`Cem rechnet: „Die neue Fläche ist $10^2+3^2$.“`, r`Cem calcula: «El área nueva es $10^2+3^2$».`, r`Cem works out: “The new area is $10^2+3^2$.”`)],
      felder: [
        zahl(t('Welche Fläche rechnet Cem aus?', '¿Qué área calcula Cem?', 'What area does Cem get?'), 109, () => 10 * 10 + 3 * 3, { einheit: 'm²', fallen: [[106, t(r`$3^2$ ist $9$, nicht $6$.`, r`$3^2$ es $9$, no $6$.`, r`$3^2$ is $9$, not $6$.`), () => 100 + 6]] }),
        zahl(t('Wie groß ist die Terrasse wirklich?', '¿Cuánto mide en realidad la terraza?', 'How large is the patio really?'), 169, () => (10 + 3) * (10 + 3), { einheit: 'm²', fallen: [[139, t('Es gibt zwei Rechtecke, nicht eins.', 'Hay dos rectángulos, no uno.', 'There are two rectangles, not one.'), () => 100 + 30 + 9]] }),
        zahl(t('Wie viel hat Cem vergessen?', '¿Cuánto olvidó Cem?', 'How much did Cem forget?'), 60, () => 169 - 109, { einheit: 'm²', fallen: [[30, t('Das ist nur eins der beiden Rechtecke.', 'Eso es solo uno de los dos rectángulos.', 'That is only one of the two rectangles.'), () => 10 * 3]] }),
        wahl(t(r`Welcher Teil der Formel fehlt bei Cem?`, r`¿Qué parte de la fórmula le falta a Cem?`, r`Which part of the formula is Cem missing?`), [r`$a^2$`, r`$ab$`, r`$2ab$`, r`$b^2$`], 2, () => [100, 30, 60, 9].indexOf(13 * 13 - 109), { warum: [t(r`$10^2$ hat er gerechnet.`, r`$10^2$ sí lo calculó.`, r`He did include $10^2$.`), t('Es sind zwei gleiche Rechtecke.', 'Son dos rectángulos iguales.', 'There are two equal rectangles.'), null, t(r`$3^2$ hat er gerechnet.`, r`$3^2$ sí lo calculó.`, r`He did include $3^2$.`)] }),
      ],
      tipp: t('Zähle im Bild die Felder. Welche zwei kommen bei Cem nicht vor?', 'Cuenta las partes del dibujo. ¿Cuáles dos no usa Cem?', 'Count the parts in the picture. Which two does Cem leave out?'),
      schritte: [
        s(t('Cems Rechnung', 'El cálculo de Cem', 'Cem’s calculation'), r`$$10^2+3^2=100+9=109$$`),
        s(t('Die richtige Fläche', 'El área correcta', 'The correct area'), t(r`Die neue Seite ist $13$ m lang:`, r`El nuevo lado mide $13$ m:`, r`The new side is $13$ m long:`), r`$$\begin{aligned}(10+3)^2&=100+2\mal30+9\\&=169\end{aligned}$$`),
        s(t('Unterschied', 'Diferencia', 'Difference'), r`$$169-109=60$$`, t(r`Das sind die beiden Rechtecke, also $2ab$.`, r`Son los dos rectángulos, es decir, $2ab$.`, r`These are the two rectangles, that is $2ab$.`)),
      ] },
    { id: 'kopfrechnen', niveau: 2, punkte: 3, rechner: false,
      titel: t('Schneller als der Taschenrechner', 'Más rápido que la calculadora', 'Faster than a calculator'),
      aufgabe: [t('Rechne im Kopf. Zerlege dazu in eine Zahl, die leicht zu quadrieren ist, und einen kleinen Rest.', 'Calcula mentalmente. Descompón en un número fácil de elevar al cuadrado y un resto pequeño.', 'Work these out in your head. Split into a number that is easy to square and a small remainder.')],
      felder: [
        zahl(r`$43^2=$`, 1849, () => { let p = 0; for (let i = 0; i < 43; i++) p += 43; return p; }, { fallen: [[1609, t(r`Es fehlt $2\mal40\mal3$.`, r`Falta $2\mal40\mal3$.`, r`$2\mal40\mal3$ is missing.`), () => 1600 + 9], [1729, t(r`$40\mal3$ kommt zweimal vor.`, r`$40\mal3$ aparece dos veces.`, r`$40\mal3$ appears twice.`), () => 1600 + 120 + 9]] }),
        zahl(r`$59\mal61=$`, 3599, () => 59 * 60 + 59, { fallen: [[3601, t(r`Beide Zahlen liegen $1$ neben $60$. Es ist die dritte Formel, also minus.`, r`Los dos números están a $1$ de $60$. Es la tercera fórmula, así que se resta.`, r`Both numbers are $1$ away from $60$. It is the third formula, so subtract.`), () => 3600 + 1]] }),
        zahl(r`$1.9^2=$`, 3.61, () => (19 * 19) / 100, { fallen: [[4.41, t(r`Das ist $2.1^2$. Die Mitte ist hier negativ.`, r`Eso es $2.1^2$. Aquí el término del medio es negativo.`, r`That is $2.1^2$. Here the middle term is negative.`), () => 4 + 0.4 + 0.01], [3.59, t(r`Am Ende steht $+0.1^2$.`, r`Al final va $+0.1^2$.`, r`The last term is $+0.1^2$.`), () => 4 - 0.4 - 0.01]] }),
      ],
      tipp: t(r`$43=40+3$, $1.9=2-0.1$. Und welche Zahl liegt genau zwischen $59$ und $61$?`, r`$43=40+3$, $1.9=2-0.1$. ¿Y qué número está justo entre $59$ y $61$?`, r`$43=40+3$, $1.9=2-0.1$. And which number is exactly between $59$ and $61$?`),
      schritte: [
        s(t('Erste Formel', 'Primera fórmula', 'First formula'), r`$$\begin{aligned}43^2&=(40+3)^2\\&=1600+240+9\\&=1849\end{aligned}$$`),
        s(t('Dritte Formel', 'Tercera fórmula', 'Third formula'), r`$$\begin{aligned}59\mal61&=(60-1)(60+1)\\&=3600-1\\&=3599\end{aligned}$$`),
        s(t('Zweite Formel', 'Segunda fórmula', 'Second formula'), r`$$\begin{aligned}1.9^2&=(2-0.1)^2\\&=4-0.4+0.01\\&=3.61\end{aligned}$$`),
      ] },
    { id: 'quadrat-erkennen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Ist das ein vollständiges Quadrat?', '¿Es un cuadrado perfecto?', 'Is it a perfect square?'),
      aufgabe: [t(r`Manche Terme lassen sich als $(x+b)^2$ oder $(x-b)^2$ schreiben, andere nicht.`, r`Algunas expresiones se pueden escribir como $(x+b)^2$ o $(x-b)^2$; otras no.`, r`Some expressions can be written as $(x+b)^2$ or $(x-b)^2$, others cannot.`)],
      felder: [
        wahl(t('Bei welchem Term klappt es?', '¿Con cuál se puede?', 'For which one does it work?'), [r`$x^2+6x+12$`, r`$x^2-4x-4$`, r`$x^2+8x+16$`, r`$x^2+9$`], 2, () => { const l = [[6, 12], [-4, -4], [8, 16], [0, 9]].map(([p, q]) => q > 0 && Math.abs(Math.sqrt(q) - Math.abs(p) / 2) < 1e-9); return l.lastIndexOf(true) === l.indexOf(true) ? l.indexOf(true) : -1; }, { warum: [t(r`Die Hälfte von $6$ ist $3$. Dann müsste am Ende $9$ stehen.`, r`La mitad de $6$ es $3$. Al final tendría que haber un $9$.`, r`Half of $6$ is $3$. Then the last number would have to be $9$.`), t('Am Ende muss ein Quadrat stehen. Es ist nie negativ.', 'Al final debe haber un cuadrado. Nunca es negativo.', 'The last term must be a square. It is never negative.'), null, t('Hier fehlt die Mitte.', 'Aquí falta el término del medio.', 'The middle term is missing here.')] }),
        zahl(t(r`$x^2-18x+81$ ist ein Quadrat. Für welche Zahl $x$ kommt $0$ heraus?`, r`$x^2-18x+81$ es un cuadrado. ¿Para qué número $x$ da $0$?`, r`$x^2-18x+81$ is a square. For which number $x$ is it $0$?`), 9, () => Array.from({ length: 401 }, (_, i) => (i - 200) / 10).find((x) => Math.abs(x * x - 18 * x + 81) < 1e-6), { fallen: [[-9, t(r`$-9-9$ ist nicht $0$.`, r`$-9-9$ no es $0$.`, r`$-9-9$ is not $0$.`)], [81, t(r`Schreibe den Term zuerst als $(x-9)^2$.`, r`Escribe primero la expresión como $(x-9)^2$.`, r`Write the expression as $(x-9)^2$ first.`)]] }),
        zahl(t(r`$x^2+kx+144$ soll ein Quadrat $(x+b)^2$ mit positivem $b$ sein. Dann ist $k=$`, r`$x^2+kx+144$ debe ser un cuadrado $(x+b)^2$ con $b$ positivo. Entonces $k=$`, r`$x^2+kx+144$ is to be a square $(x+b)^2$ with positive $b$. Then $k=$`), 24, () => koeff((x) => (x + Math.sqrt(144)) ** 2)[1], { fallen: [[12, t(r`Das ist $b$. In der Mitte steht $2b$.`, r`Eso es $b$. En el medio va $2b$.`, r`That is $b$. The middle needs $2b$.`), () => Math.sqrt(144)], [72, t(r`Suche die Zahl, deren Quadrat $144$ ist. Halbieren hilft hier nicht.`, r`Busca el número cuyo cuadrado es $144$. Aquí no se divide por dos.`, r`Find the number whose square is $144$. Halving does not help here.`), () => 144 / 2]] }),
      ],
      tipp: t(r`In $x^2+2bx+b^2$ hängen die Mitte und das Ende zusammen: Halbiere die Zahl vor $x$ und quadriere sie.`, r`En $x^2+2bx+b^2$, el término del medio y el último están relacionados: divide por dos el número que acompaña a $x$ y elévalo al cuadrado.`, r`In $x^2+2bx+b^2$ the middle and the end are linked: halve the number in front of $x$ and square it.`),
      schritte: [
        s(t('Mitte und Ende vergleichen', 'Comparar medio y final', 'Compare middle and end'), t(r`Bei $x^2+8x+16$ passt es: $8\geteilt2=4$ und $4^2=16$.`, r`Con $x^2+8x+16$ coincide: $8\geteilt2=4$ y $4^2=16$.`, r`For $x^2+8x+16$ it fits: $8\geteilt2=4$ and $4^2=16$.`), r`$$(x+4)^2=x^2+8x+16$$`),
        s(t('Wann ist das Quadrat null?', '¿Cuándo vale cero el cuadrado?', 'When is the square zero?'), r`$$x^2-18x+81=(x-9)^2$$`, t(r`Ein Quadrat ist nur dann $0$, wenn in der Klammer $0$ steht. Also ist $x=9$.`, r`Un cuadrado solo es $0$ cuando el paréntesis vale $0$. Por lo tanto, $x=9$.`, r`A square is only $0$ if the bracket is $0$. So $x=9$.`)),
        s(t('Die Mitte finden', 'Hallar el medio', 'Find the middle'), t(r`$12^2=144$, also ist $b=12$:`, r`$12^2=144$, así que $b=12$:`, r`$12^2=144$, so $b=12$:`), r`$$k=2\mal12=24$$`),
      ] },
    { id: 'faktorisieren', niveau: 3, punkte: 4, rechner: false,
      titel: t('Zurück in die Klammern', 'De vuelta a los paréntesis', 'Back into brackets'),
      aufgabe: [t('Verwandle die Summen in Produkte. Klammere zuerst aus, wenn es geht.', 'Convierte las sumas en productos. Si se puede, saca primero factor común.', 'Turn the sums into products. Take out a common factor first if you can.')],
      felder: [
        wahl(r`$49m^2-28m+4=$`, [r`$(7m+2)^2$`, r`$(7m-2)^2$`, r`$(7m-2)(7m+2)$`, r`$(49m-2)^2$`], 1, (m) => m.eine((x) => 49 * x * x - 28 * x + 4, ['m']), { warum: [t('Die Mitte ist negativ.', 'El término del medio es negativo.', 'The middle term is negative.'), null, t('Dann gäbe es keine Mitte.', 'Entonces no habría término del medio.', 'Then there would be no middle term.'), t(r`Gesucht ist die Zahl, deren Quadrat $49$ ist.`, r`Se busca el número cuyo cuadrado es $49$.`, r`You need the number whose square is $49$.`)] }),
        wahl(r`$7x^2-7=$`, [r`$(7x+7)(x-7)$`, r`$7\mul(x-1)^2$`, r`$7\mul(x+1)(x-1)$`, r`$(7x-1)(7x+1)$`], 2, (m) => m.eine((x) => 7 * x * x - 7), { warum: [t('Klammere zuerst den gemeinsamen Faktor aus.', 'Saca primero el factor común.', 'Take out the common factor first.'), t(r`$(x-1)^2$ hat eine Mitte, hier gibt es keine.`, r`$(x-1)^2$ tiene término del medio; aquí no hay.`, r`$(x-1)^2$ has a middle term, but there is none here.`), null, t(r`Das ergibt $49x^2-1$.`, r`Eso da $49x^2-1$.`, r`That gives $49x^2-1$.`)] }),
        zahl(t(r`Nutze das Produkt: Wie groß ist $7x^2-7$ für $x=11$?`, r`Usa el producto: ¿cuánto vale $7x^2-7$ para $x=11$?`, r`Use the product: what is $7x^2-7$ for $x=11$?`), 840, () => 7 * 121 - 7, { fallen: [[700, t(r`Die zweite Klammer ist $11+1=12$, nicht $10$.`, r`El segundo paréntesis es $11+1=12$, no $10$.`, r`The second bracket is $11+1=12$, not $10$.`), () => 7 * 10 * 10]] }),
      ],
      tipp: t(r`In $7x^2-7$ steckt überall der Faktor $7$. Was bleibt in der Klammer?`, r`En $7x^2-7$ está el factor $7$ en todos los términos. ¿Qué queda en el paréntesis?`, r`Every term of $7x^2-7$ contains the factor $7$. What is left in the bracket?`),
      schritte: [
        s(t('Zwei Quadrate suchen', 'Buscar dos cuadrados', 'Look for two squares'), t(r`$49m^2=(7m)^2$ und $4=2^2$. Mitte: $2\mal7\mal2=28$, mit Minus.`, r`$49m^2=(7m)^2$ y $4=2^2$. El del medio: $2\mal7\mal2=28$, con menos.`, r`$49m^2=(7m)^2$ and $4=2^2$. Middle: $2\mal7\mal2=28$, with a minus.`), r`$$49m^2-28m+4=(7m-2)^2$$`),
        s(t('Erst ausklammern', 'Primero factor común', 'Common factor first'), r`$$7x^2-7=7\mul(x^2-1)$$`, r`$$x^2-1=(x+1)(x-1)$$`),
        s(t('Einsetzen', 'Sustituir', 'Substitute'), r`$$\begin{aligned}&7\mal(11+1)\mal(11-1)\\&=7\mal12\mal10=840\end{aligned}$$`),
      ] },
    { id: 'fuenfer', niveau: 3, punkte: 5, rechner: false,
      titel: t('Der Trick mit der Fünf', 'El truco del cinco', 'The trick with the five'),
      aufgabe: [t(r`Eine Zahl, die auf $5$ endet, quadrierst du so: Nimm die Zahl vor der $5$ und multipliziere sie mit der nächstgrößeren. Hänge $25$ an. Beispiel $35^2$: $3\mal4=12$, also $1225$.`, r`Un número que termina en $5$ se eleva al cuadrado así: toma el número que está antes del $5$ y multiplícalo por el siguiente. Añade $25$ al final. Ejemplo $35^2$: $3\mal4=12$, es decir, $1225$.`, r`This is how to square a number ending in $5$: take the number in front of the $5$ and multiply it by the next one up. Write $25$ after it. Example $35^2$: $3\mal4=12$, so $1225$.`)],
      felder: [
        zahl(r`$85^2=$`, 7225, () => { let p = 0; for (let i = 0; i < 85; i++) p += 85; return p; }, { fallen: [[6425, t(r`Multipliziere $8$ mit $9$, nicht mit sich selbst.`, r`Multiplica $8$ por $9$, no por sí mismo.`, r`Multiply $8$ by $9$, not by itself.`), () => 100 * 8 * 8 + 25]] }),
        zahl(r`$115^2=$`, 13225, () => { let p = 0; for (let i = 0; i < 115; i++) p += 115; return p; }, { fallen: [[12125, t(r`Vor der $5$ steht $11$. Rechne $11\mal12$.`, r`Antes del $5$ está el $11$. Calcula $11\mal12$.`, r`In front of the $5$ is $11$. Work out $11\mal12$.`), () => 100 * 11 * 11 + 25]] }),
        zahl(t(r`Warum klappt das immer? Eine solche Zahl ist $10n+5$. Ergänze: $(10n+5)^2=100n^2+cn+25$ mit $c=$`, r`¿Por qué funciona siempre? Un número así es $10n+5$. Completa: $(10n+5)^2=100n^2+cn+25$ con $c=$`, r`Why does it always work? Such a number is $10n+5$. Complete: $(10n+5)^2=100n^2+cn+25$ with $c=$`), 100, () => koeff((n) => (10 * n + 5) ** 2)[1], { fallen: [[50, t('Das gemischte Glied kommt zweimal vor.', 'El término mixto aparece dos veces.', 'The mixed term appears twice.'), () => 10 * 5]] }),
        wahl(t('Welcher Term zeigt den Trick?', '¿Qué expresión muestra el truco?', 'Which expression shows the trick?'), [r`$100\mul(n^2+1)+25$`, r`$100n\mul(n+1)+25$`, r`$(100n+1)\mul n+25$`], 1, (m) => m.eine((n) => (10 * n + 5) ** 2, ['n']), { warum: [t(r`Beim Ausklammern muss aus $100n$ in der Klammer $n$ werden.`, r`Al sacar factor común, $100n$ debe dejar $n$ en el paréntesis.`, r`When factorising, $100n$ must leave $n$ in the bracket.`), null, t(r`Hier fehlt fast alles vom mittleren Glied.`, r`Aquí falta casi todo el término del medio.`, r`Nearly all of the middle term is missing here.`)] }),
      ],
      tipp: t(r`Benutze die erste Formel mit $a=10n$ und $b=5$. Klammere danach $100n$ aus.`, r`Usa la primera fórmula con $a=10n$ y $b=5$. Después saca $100n$ como factor común.`, r`Use the first formula with $a=10n$ and $b=5$. Then take out the factor $100n$.`),
      schritte: [
        s(t('Trick anwenden', 'Aplicar el truco', 'Use the trick'), t(r`$8\mal9=72$, also $85^2=7225$.`, r`$8\mal9=72$, así que $85^2=7225$.`, r`$8\mal9=72$, so $85^2=7225$.`), t(r`$11\mal12=132$, also $115^2=13225$.`, r`$11\mal12=132$, así que $115^2=13225$.`, r`$11\mal12=132$, so $115^2=13225$.`)),
        s(t('Mit der Formel', 'Con la fórmula', 'With the formula'), r`$$(10n+5)^2=100n^2+100n+25$$`),
        s(t('Ausklammern', 'Sacar factor común', 'Factorise'), r`$$\begin{aligned}&100n^2+100n+25\\&=100n\mul(n+1)+25\end{aligned}$$`, t(r`Das Produkt $n\mul(n+1)$ steht also vor der $25$. Darum klappt der Trick immer.`, r`El producto $n\mul(n+1)$ queda entonces delante del $25$. Por eso el truco funciona siempre.`, r`So the product $n\mul(n+1)$ stands in front of the $25$. That is why the trick always works.`)),
      ] },
  ],
};
