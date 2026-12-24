import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const ART = [t('proportional', 'directa', 'direct'), t('antiproportional', 'inversa', 'inverse'), t('keins von beiden', 'ninguna de las dos', 'neither')];
/** 0 proportional (Quotient gleich), 1 antiproportional (Produkt gleich), 2 keins von beiden */
const art = (paare) => { const fest = (f) => paare.every((p) => Math.abs(f(p) - f(paare[0])) < 1e-9); return fest(([x, y]) => y / x) ? 0 : fest(([x, y]) => x * y) ? 1 : 2; };

export default {
  id: 'proportional-antiproportional', reihe: 60, bereich: 'funktionen', farbe: 'petrol', vorher: ['klasse-7/zuordnungen-und-dreisatz'],
  slug: t('proportional-antiproportional', 'proporcionalidad-directa-e-inversa', 'direct-and-inverse-proportion'),
  titel: t('Proportional und antiproportional', 'Proporcionalidad directa e inversa', 'Direct and inverse proportion'),
  kurz: t(
    'Erkennen, welche Zuordnung vorliegt, und mit Dreisatz, Quotient oder Produkt rechnen.',
    'Reconocer el tipo de relación y calcular con la regla de tres, el cociente o el producto.',
    'Recognising the type of relationship and calculating with the unitary method, the quotient or the product.',
  ),
  suche: t(
    'Zuordnung Dreisatz proportional antiproportional umgekehrt quotientengleich produktgleich Tabelle Ursprungsgerade Hyperbel je mehr desto weniger',
    'proporcionalidad directa inversa regla de tres razón constante producto constante tabla recta por el origen cuanto más menos',
    'direct proportion inverse proportion unitary method constant ratio constant product table straight line through the origin the more the less',
  ),
  merke: [
    { titel: t('Proportional', 'Proporcionalidad directa', 'Direct proportion'), text: [
      t(r`Doppelt so viel von dem einen, doppelt so viel von dem anderen. Der **Quotient** $\frac{y}{x}$ ist immer gleich. Beispiel: $1$ Treppenstufe ist $18$ cm hoch, $2$ Stufen sind $36$ cm hoch und $5$ Stufen $90$ cm.`, r`El doble de una cosa, el doble de la otra. El **cociente** $\frac{y}{x}$ es siempre el mismo. Ejemplo: $1$ escalón mide $18$ cm de alto, $2$ escalones miden $36$ cm y $5$ escalones, $90$ cm.`, r`Twice as much of one, twice as much of the other. The **quotient** $\frac{y}{x}$ is always the same. Example: $1$ stair is $18$ cm high, $2$ stairs are $36$ cm high and $5$ stairs $90$ cm.`),
      t(r`Im Koordinatensystem ist das eine **Gerade durch den Ursprung**.`, r`En el sistema de coordenadas es una **recta que pasa por el origen**.`, r`On a coordinate grid this is a **straight line through the origin**.`),
    ] },
    { titel: t('Antiproportional', 'Proporcionalidad inversa', 'Inverse proportion'), text: [
      t(r`Doppelt so viel von dem einen, halb so viel von dem anderen. Das **Produkt** $x\mul y$ ist immer gleich. Beispiel: $60$ Fotos werden auf Seiten verteilt. Bei $4$ Fotos pro Seite brauchst du $15$ Seiten, bei $6$ Fotos nur $10$. Im Bild ist $x$ die Zahl der Fotos pro Seite und $y$ die Zahl der Seiten.`, r`El doble de una cosa, la mitad de la otra. El **producto** $x\mul y$ es siempre el mismo. Ejemplo: $60$ fotos se reparten en páginas. Con $4$ fotos por página necesitas $15$ páginas; con $6$ fotos, solo $10$. En la gráfica, $x$ es el número de fotos por página e $y$, el número de páginas.`, r`Twice as much of one, half as much of the other. The **product** $x\mul y$ is always the same. Example: $60$ photos are spread over pages. With $4$ photos per page you need $15$ pages, with $6$ photos only $10$. On the graph, $x$ is the number of photos per page and $y$ the number of pages.`),
      { plot: { breit: true, x: [0, 16], y: [0, 16], sx: 4, sy: 4, kurven: [{ f: (x) => 60 / x, von: 3.75, bis: 15 }], punkte: [{ x: 4, y: 15, n: t('(4|15)', '(4; 15)', '(4, 15)'), lage: 'ro' }, { x: 6, y: 10, n: t('(6|10)', '(6; 10)', '(6, 10)'), lage: 'ro' }] }, alt: t('Fallende gekrümmte Kurve durch die Punkte (4|15) und (6|10). Sie berührt die Achsen nicht.', 'Curva decreciente que pasa por los puntos (4; 15) y (6; 10). No toca los ejes.', 'Falling curve through the points (4, 15) and (6, 10). It does not touch the axes.') },
    ] },
    { titel: t('Dreisatz', 'Regla de tres', 'Unitary method'), text: [
      t(r`Geh immer über die $1$. **Proportional:** erst teilen, dann mal. **Antiproportional:** erst mal, dann teilen.`, r`Pasa siempre por el $1$. **Directa:** primero divide, luego multiplica. **Inversa:** primero multiplica, luego divide.`, r`Always go via $1$. **Direct:** divide first, then multiply. **Inverse:** multiply first, then divide.`),
    ] },
    { titel: t('Vorsicht: Es gibt noch anderes', 'Cuidado: hay más casos', 'Careful: there are other cases'), text: [
      t(r`„Je mehr, desto mehr“ reicht nicht. Je mehr Seiten ein Buch hat, desto schwerer ist es. Aber mit doppelt so vielen Seiten wiegt es nicht ganz doppelt so viel, denn der Einband kommt nur einmal dazu. Prüfe immer mit Verdoppeln, mit dem Quotienten oder mit dem Produkt.`, r`«Cuanto más, más» no basta. Cuantas más páginas tiene un libro, más pesa. Pero con el doble de páginas no pesa justo el doble, porque la tapa se cuenta una sola vez. Comprueba siempre duplicando, con el cociente o con el producto.`, r`“The more, the more” is not enough. The more pages a book has, the heavier it is. But with twice as many pages it does not weigh quite twice as much, because the cover only counts once. Always test by doubling, or with the quotient or the product.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Eine Rolle Band reicht genau für $12$ Stücke von je $35$ cm. Wie lang wird jedes Stück, wenn aus der Rolle $20$ gleich lange Stücke werden sollen?`, r`De un rollo de cinta salen exactamente $12$ trozos de $35$ cm. ¿Cuánto mide cada trozo si del rollo deben salir $20$ trozos iguales?`, r`A roll of ribbon is just enough for $12$ pieces of $35$ cm each. How long is each piece if the roll is to be cut into $20$ equal pieces?`)],
    schritte: [
      s(t('Welche Zuordnung?', '¿Qué relación es?', 'Which relationship?'), t('Mehr Stücke, jedes kürzer. Doppelt so viele Stücke wären halb so lang: antiproportional.', 'Más trozos, cada uno más corto. Con el doble de trozos, cada uno mediría la mitad: proporcionalidad inversa.', 'More pieces, each one shorter. Twice as many pieces would be half as long: inverse proportion.')),
      s(t('Erst mal', 'Primero multiplicar', 'Multiply first'), t('So lang ist das ganze Band:', 'La cinta entera mide:', 'The whole ribbon is this long:'), r`$$12\mal35=420$$`),
      s(t('Dann teilen', 'Luego dividir', 'Then divide'), r`$$420\geteilt20=21$$`),
    ],
    antwort: t(r`Jedes Stück ist $21$ cm lang.`, r`Cada trozo mide $21$ cm.`, r`Each piece is $21$ cm long.`),
  },
  fehler: [
    { titel: t('Immer proportional gerechnet', 'Usar siempre la directa', 'Always using direct proportion'), text: [t(r`Kommen bei „mehr“ auch mehr heraus? Überlege das vor dem Rechnen. $20$ Bandstücke können nicht länger sein als $12$.`, r`¿Con más sale también más? Piénsalo antes de calcular. $20$ trozos de cinta no pueden ser más largos que $12$.`, r`Does more really give more? Think about it before you calculate. $20$ pieces of ribbon cannot be longer than $12$.`)] },
    { titel: t('Jede Gerade für proportional gehalten', 'Creer que toda recta es proporcional', 'Thinking every line is proportional'), text: [t(r`Kostet eine Lieferung $4$ € plus $2$ € pro Kilo, steigt der Preis gleichmäßig. Proportional ist er nicht: $1$ kg kostet $6$ €, $2$ kg kosten $8$ € und nicht $12$ €.`, r`Si un envío cuesta $4$ € más $2$ € por kilo, el precio sube de forma uniforme. Pero no es proporcional: $1$ kg cuesta $6$ € y $2$ kg cuestan $8$ €, no $12$ €.`, r`If a delivery costs $4$ € plus $2$ € per kilo, the price rises steadily. But it is not proportional: $1$ kg costs $6$ €, and $2$ kg cost $8$ €, not $12$ €.`)] },
  ],
  aufgaben: [
    { id: 'erkennen', niveau: 1, punkte: 3, rechner: false,
      titel: t('Was passiert beim Verdoppeln?', '¿Qué pasa al duplicar?', 'What happens when you double?'),
      aufgabe: [t('Entscheide, welche Zuordnung vorliegt.', 'Decide qué tipo de proporcionalidad hay.', 'Decide which type of proportion it is.')],
      felder: [
        wahl(t('Zahl der Personen, die sich eine Pizza gerecht teilen → Anteil für jede Person', 'Número de personas que se reparten una pizza por igual → parte de cada una', 'Number of people sharing a pizza equally → share for each person'), ART, 1, () => art([1, 2, 4, 5].map((n) => [n, 1 / n])), { warum: [t('Bei doppelt so vielen Personen wird das Stück nicht größer.', 'Con el doble de personas, el trozo no se hace más grande.', 'With twice as many people, the piece does not get bigger.'), null, t('Bei doppelt so vielen Personen ist jedes Stück genau halb so groß.', 'Con el doble de personas, cada trozo es justo la mitad.', 'With twice as many people, each piece is exactly half as big.')] }),
        wahl(t('Zahl der Schnitte quer durch eine Gurke → Zahl der Stücke', 'Número de cortes a lo ancho de un pepino → número de trozos', 'Number of cuts across a cucumber → number of pieces'), ART, 2, () => art([1, 2, 3, 5].map((n) => [n, n + 1])), { warum: [t(r`$2$ Schnitte ergeben $3$ Stücke, $4$ Schnitte aber $5$ und nicht $6$.`, r`Con $2$ cortes salen $3$ trozos, pero con $4$ cortes salen $5$, no $6$.`, r`$2$ cuts give $3$ pieces, but $4$ cuts give $5$, not $6$.`), t('Mehr Schnitte ergeben mehr Stücke, nicht weniger.', 'Con más cortes salen más trozos, no menos.', 'More cuts give more pieces, not fewer.'), null] }),
        wahl(t('Seitenlänge eines Quadrats → Umfang', 'Lado de un cuadrado → perímetro', 'Side of a square → perimeter'), ART, 0, () => art([1, 2, 3, 5].map((a) => [a, a + a + a + a])), { warum: [null, t('Der Umfang wird größer, nicht kleiner.', 'El perímetro crece, no disminuye.', 'The perimeter gets bigger, not smaller.'), t('Der Umfang ist immer viermal die Seite.', 'El perímetro es siempre cuatro veces el lado.', 'The perimeter is always four times the side.')] }),
      ],
      tipp: t('Setze einfache Zahlen ein und verdopple. Wird das Ergebnis doppelt so groß, halb so groß oder etwas anderes?', 'Usa números sencillos y duplica. ¿El resultado es el doble, la mitad u otra cosa?', 'Use simple numbers and double. Does the result double, halve or do something else?'),
      schritte: [
        s(t('Pizza', 'Pizza', 'Pizza'), t(r`$4$ Personen: je $\frac14$. $8$ Personen: je $\frac18$, also die Hälfte. Antiproportional.`, r`$4$ personas: $\frac14$ cada una. $8$ personas: $\frac18$, la mitad. Inversa.`, r`$4$ people: $\frac14$ each. $8$ people: $\frac18$ each, which is half. Inverse.`)),
        s(t('Gurke', 'Pepino', 'Cucumber'), t(r`$2$ Schnitte: $3$ Stücke. $4$ Schnitte: $5$ Stücke. Das ist weder doppelt so viel noch halb so viel, also keins von beiden.`, r`$2$ cortes: $3$ trozos. $4$ cortes: $5$ trozos. No es ni el doble ni la mitad: ninguna de las dos.`, r`$2$ cuts: $3$ pieces. $4$ cuts: $5$ pieces. That is neither twice as many nor half as many, so neither.`)),
        s(t('Umfang', 'Perímetro', 'Perimeter'), t(r`Seite $3$: Umfang $12$. Seite $6$: Umfang $24$. Doppelt so viel, also proportional.`, r`Lado $3$: perímetro $12$. Lado $6$: perímetro $24$. El doble: directa.`, r`Side $3$: perimeter $12$. Side $6$: perimeter $24$. Twice as much, so direct.`)),
      ] },
    { id: 'papierstapel', niveau: 1, punkte: 3, rechner: false,
      titel: t('Wie dick ist ein Stapel Papier?', '¿Qué grosor tiene una pila de papel?', 'How thick is a stack of paper?'),
      aufgabe: [t(r`Ein Stapel aus $500$ Blatt Papier ist $52$ mm hoch. Alle Blätter sind gleich dick.`, r`Una pila de $500$ hojas de papel mide $52$ mm de alto. Todas las hojas tienen el mismo grosor.`, r`A stack of $500$ sheets of paper is $52$ mm high. All sheets are equally thick.`)],
      felder: [
        zahl(t(r`Höhe von $125$ Blatt`, r`Altura de $125$ hojas`, r`Height of $125$ sheets`), 13, () => (52 / 500) * 125, { einheit: 'mm', fallen: [[208, t('Weniger Blätter, also ein niedrigerer Stapel.', 'Menos hojas, así que la pila es más baja.', 'Fewer sheets, so a lower stack.'), () => (52 * 500) / 125]] }),
        zahl(t(r`Höhe von $2000$ Blatt`, r`Altura de $2000$ hojas`, r`Height of $2000$ sheets`), 208, () => (52 / 500) * 2000, { einheit: 'mm', fallen: [[104, t(r`$2000$ ist das Vierfache von $500$, nicht das Doppelte.`, r`$2000$ es cuatro veces $500$, no el doble.`, r`$2000$ is four times $500$, not twice.`), () => 2 * 52]] }),
        zahl(t(r`Anzahl der Blätter in einem Stapel von $78$ mm`, r`Número de hojas en una pila de $78$ mm`, r`Number of sheets in a stack of $78$ mm`), 750, (m) => m.nullstellen((n) => (n * 52) / 500 - 78, 0, 5000)[0], { fallen: [[526, t(r`$26$ mm mehr sind nicht $26$ Blatt mehr.`, r`$26$ mm más no son $26$ hojas más.`, r`$26$ mm more does not mean $26$ sheets more.`), () => 500 + 26]] }),
      ],
      tipp: t(r`Wie oft passt $125$ in $500$? Und wie viele Blätter sind $26$ mm hoch?`, r`¿Cuántas veces cabe $125$ en $500$? ¿Y cuántas hojas miden $26$ mm?`, r`How often does $125$ fit into $500$? And how many sheets are $26$ mm high?`),
      schritte: [
        s(t('Ein Viertel', 'La cuarta parte', 'A quarter'), t(r`$125$ ist ein Viertel von $500$:`, r`$125$ es la cuarta parte de $500$:`, r`$125$ is a quarter of $500$:`), r`$$52\geteilt4=13$$`),
        s(t('Das Vierfache', 'Cuatro veces más', 'Four times'), r`$$52\mal4=208$$`),
        s(t('Rückwärts', 'Al revés', 'Backwards'), t(r`$26$ mm sind $250$ Blatt, und $78=3\mal26$:`, r`$26$ mm son $250$ hojas, y $78=3\mal26$:`, r`$26$ mm are $250$ sheets, and $78=3\mal26$:`), r`$$3\mal250=750$$`),
      ] },
    { id: 'lesen', niveau: 2, punkte: 3, rechner: false,
      titel: t('Ein Buch bis zum Ferienende', 'Un libro antes de que acaben las vacaciones', 'A book before the holidays end'),
      aufgabe: [t(r`Ida liest ein dickes Buch. Mit $24$ Seiten pro Tag braucht sie genau $15$ Tage.`, r`Ida lee un libro grueso. Con $24$ páginas al día necesita exactamente $15$ días.`, r`Ida is reading a thick book. At $24$ pages a day she needs exactly $15$ days.`)],
      felder: [
        zahl(t('Wie viele Seiten hat das Buch?', '¿Cuántas páginas tiene el libro?', 'How many pages does the book have?'), 360, () => { let p = 0; for (let i = 0; i < 15; i++) p += 24; return p; }, { fallen: [[39, t('Jeden Tag kommen 24 Seiten dazu. Du musst multiplizieren.', 'Cada día son 24 páginas más. Hay que multiplicar.', 'Every day adds 24 pages. You need to multiply.'), () => 24 + 15]] }),
        zahl(t(r`Wie viele Tage braucht sie mit $40$ Seiten pro Tag?`, r`¿Cuántos días necesita con $40$ páginas al día?`, r`How many days does she need at $40$ pages a day?`), 9, () => { let n = 0; for (let p = 0; p < 360; p += 40) n++; return n; }, { fallen: [[25, t('Wer mehr am Tag liest, ist früher fertig.', 'Quien lee más al día termina antes.', 'If you read more each day, you finish sooner.'), () => (15 / 24) * 40]] }),
        zahl(t(r`Sie will in $12$ Tagen fertig sein. Wie viele Seiten muss sie täglich lesen?`, r`Quiere terminar en $12$ días. ¿Cuántas páginas debe leer al día?`, r`She wants to finish in $12$ days. How many pages must she read each day?`), 30, () => (24 * 15) / 12, { fallen: [[19.2, t('Weniger Tage, also mehr Seiten pro Tag.', 'Menos días, así que más páginas al día.', 'Fewer days, so more pages each day.'), () => (24 / 15) * 12], [27, t(r`$3$ Tage weniger sind nicht $3$ Seiten mehr.`, r`$3$ días menos no son $3$ páginas más.`, r`$3$ days fewer does not mean $3$ pages more.`), () => 24 + 3]] }),
      ],
      tipp: t('Was bleibt gleich, egal wie schnell Ida liest?', '¿Qué no cambia, por muy rápido que lea Ida?', 'What stays the same, however fast Ida reads?'),
      schritte: [
        s(t('Das Produkt', 'El producto', 'The product'), t('Seiten pro Tag mal Tage ist immer das ganze Buch:', 'Páginas al día por días es siempre el libro entero:', 'Pages a day times days is always the whole book:'), r`$$24\mal15=360$$`),
        s(t('Schneller lesen', 'Leer más rápido', 'Reading faster'), r`$$360\geteilt40=9$$`),
        s(t(r`In $12$ Tagen`, r`En $12$ días`, r`In $12$ days`), r`$$360\geteilt12=30$$`),
      ] },
    { id: 'tabellen', niveau: 2, punkte: 5, rechner: false,
      titel: t('Tabellen prüfen', 'Examinar tablas', 'Testing tables'),
      aufgabe: [t(r`Drei Zuordnungen $A$, $B$ und $C$ mit denselben $x$-Werten:`, r`Tres relaciones $A$, $B$ y $C$ con los mismos valores de $x$:`, r`Three relationships $A$, $B$ and $C$ with the same $x$-values:`),
        { tabelle: [[r`$x$`, '2', '5', '8'], [r`$A$`, '7', '17.5', '28'], [r`$B$`, '10', '4', '2.5'], [r`$C$`, '9', '12', '15']] }],
      felder: [
        wahl(r`$A$`, ART, 0, () => art([[2, 7], [5, 17.5], [8, 28]]), { warum: [null, t(r`$2\mal7=14$, aber $8\mal28=224$.`, r`$2\mal7=14$, pero $8\mal28=224$.`, r`$2\mal7=14$, but $8\mal28=224$.`), t(r`Teile jedes Mal $y$ durch $x$.`, r`Divide cada vez $y$ entre $x$.`, r`Divide $y$ by $x$ each time.`)] }),
        wahl(r`$B$`, ART, 1, () => art([[2, 10], [5, 4], [8, 2.5]]), { warum: [t(r`$y$ wird kleiner, während $x$ wächst.`, r`$y$ disminuye mientras $x$ crece.`, r`$y$ gets smaller while $x$ grows.`), null, t(r`Multipliziere jedes Mal $x$ mit $y$.`, r`Multiplica cada vez $x$ por $y$.`, r`Multiply $x$ by $y$ each time.`)] }),
        wahl(r`$C$`, ART, 2, () => art([[2, 9], [5, 12], [8, 15]]), { warum: [t(r`$9\geteilt2=4.5$, aber $12\geteilt5=2.4$.`, r`$9\geteilt2=4.5$, pero $12\geteilt5=2.4$.`, r`$9\geteilt2=4.5$, but $12\geteilt5=2.4$.`), t(r`$2\mal9=18$, aber $5\mal12=60$.`, r`$2\mal9=18$, pero $5\mal12=60$.`, r`$2\mal9=18$, but $5\mal12=60$.`), null] }),
        zahl(t(r`Welcher Wert gehört bei $A$ zu $x=6$?`, r`¿Qué valor corresponde a $x=6$ en $A$?`, r`Which value belongs to $x=6$ in $A$?`), 21, () => (17.5 / 5) * 6, { fallen: [[18.5, t(r`Der Schritt für $1$ ist $3.5$, nicht $1$.`, r`El paso para $1$ es $3.5$, no $1$.`, r`The step for $1$ is $3.5$, not $1$.`), () => 17.5 + 1]] }),
        zahl(t(r`Welcher Wert gehört bei $B$ zu $x=4$?`, r`¿Qué valor corresponde a $x=4$ en $B$?`, r`Which value belongs to $x=4$ in $B$?`), 5, () => (5 * 4) / 4, { fallen: [[20, t(r`Doppeltes $x$ bedeutet hier halbes $y$.`, r`El doble de $x$ significa aquí la mitad de $y$.`, r`Twice $x$ means half $y$ here.`), () => 2 * 10], [6, t(r`Die Werte fallen nicht gleichmäßig. Benutze das Produkt.`, r`Los valores no bajan de forma uniforme. Usa el producto.`, r`The values do not fall steadily. Use the product.`), () => 10 - 2 * 2]] }),
      ],
      tipp: t(r`Berechne für jede Spalte $y\geteilt x$ und $x\mul y$. Bleibt eins davon gleich?`, r`Calcula en cada columna $y\geteilt x$ y $x\mul y$. ¿Alguno se mantiene igual?`, r`Work out $y\geteilt x$ and $x\mul y$ for each column. Does one of them stay the same?`),
      schritte: [
        s(r`$A$`, t(r`$7\geteilt2=3.5$, $17.5\geteilt5=3.5$ und $28\geteilt8=3.5$: proportional.`, r`$7\geteilt2=3.5$, $17.5\geteilt5=3.5$ y $28\geteilt8=3.5$: directa.`, r`$7\geteilt2=3.5$, $17.5\geteilt5=3.5$ and $28\geteilt8=3.5$: direct.`), r`$$3.5\mal6=21$$`),
        s(r`$B$`, t(r`$2\mal10=20$, $5\mal4=20$ und $8\mal2.5=20$: antiproportional.`, r`$2\mal10=20$, $5\mal4=20$ y $8\mal2.5=20$: inversa.`, r`$2\mal10=20$, $5\mal4=20$ and $8\mal2.5=20$: inverse.`), r`$$20\geteilt4=5$$`),
        s(r`$C$`, t(r`Weder die Quotienten noch die Produkte sind gleich. Hier kommt für jede $1$ bei $x$ immer $1$ dazu, aber der Anfang ist nicht $0$.`, r`Ni los cocientes ni los productos son iguales. Aquí se suma $1$ por cada $1$ de $x$, pero no se empieza en $0$.`, r`Neither the quotients nor the products are equal. Here $1$ is added for every $1$ in $x$, but it does not start at $0$.`)),
      ] },
    { id: 'honig', niveau: 2, punkte: 4, rechner: false,
      titel: t('Honig ist schwerer als Wasser', 'La miel pesa más que el agua', 'Honey is heavier than water'),
      aufgabe: [t(r`Die Gerade zeigt, wie viel Gramm eine bestimmte Menge Honig wiegt. $100$ ml Honig wiegen $140$ g.`, r`La recta muestra cuántos gramos pesa cierta cantidad de miel. $100$ ml de miel pesan $140$ g.`, r`The line shows how many grams a certain amount of honey weighs. $100$ ml of honey weigh $140$ g.`),
        { plot: { breit: true, x: [0, 400], y: [0, 560], sx: 100, sy: 140, achsen: ['ml', 'g'], kurven: [{ f: (x) => 1.4 * x, von: 0, bis: 390 }], punkte: [{ x: 100, y: 140, n: t('(100|140)', '(100; 140)', '(100, 140)'), lage: 'ru' }] }, alt: t('Gerade durch den Ursprung und den Punkt (100|140). Waagerecht Milliliter, senkrecht Gramm.', 'Recta que pasa por el origen y por el punto (100; 140). En horizontal, mililitros; en vertical, gramos.', 'Straight line through the origin and the point (100, 140). Millilitres across, grams up.') }],
      felder: [
        zahl(t(r`Wie viel wiegen $250$ ml Honig?`, r`¿Cuánto pesan $250$ ml de miel?`, r`How much do $250$ ml of honey weigh?`), 350, () => (140 / 100) * 250, { einheit: 'g', fallen: [[290, t(r`$150$ ml mehr sind nicht $150$ g mehr.`, r`$150$ ml más no son $150$ g más.`, r`$150$ ml more does not mean $150$ g more.`), () => 140 + 150]] }),
        zahl(t(r`Wie viel Milliliter sind $420$ g Honig?`, r`¿Cuántos mililitros son $420$ g de miel?`, r`How many millilitres are $420$ g of honey?`), 300, (m) => m.nullstellen((x) => 1.4 * x - 420, 0, 1000)[0], { einheit: 'ml', fallen: [[588, t(r`Hier musst du durch $1.4$ teilen.`, r`Aquí hay que dividir entre $1.4$.`, r`Here you need to divide by $1.4$.`), () => 420 * 1.4]] }),
        wahl(t(r`Welche Gleichung passt? ($x$ in ml, $y$ in g)`, r`¿Qué ecuación corresponde? ($x$ en ml, $y$ en g)`, r`Which equation fits? ($x$ in ml, $y$ in g)`), [r`$y=x+40$`, r`$y=1.4x$`, r`$y=140x$`, r`$y=\frac{140}{x}$`], 1, () => [(x) => x + 40, (x) => 1.4 * x, (x) => 140 * x, (x) => 140 / x].findIndex((f) => [[100, 140], [200, 280]].every(([x, y]) => Math.abs(f(x) - y) < 1e-9)), { warum: [t(r`Das passt nur bei $x=100$. Ohne Honig wären es dann $40$ g.`, r`Solo coincide en $x=100$. Sin miel serían $40$ g.`, r`This only fits at $x=100$. With no honey it would give $40$ g.`), null, t(r`$140$ g wiegen $100$ ml, nicht $1$ ml.`, r`$140$ g es lo que pesan $100$ ml, no $1$ ml.`, r`$140$ g is the weight of $100$ ml, not of $1$ ml.`), t('Das wäre antiproportional.', 'Eso sería proporcionalidad inversa.', 'That would be inverse proportion.')] }),
      ],
      tipp: t(r`Wie viel wiegt $1$ ml?`, r`¿Cuánto pesa $1$ ml?`, r`How much does $1$ ml weigh?`),
      schritte: [
        s(t('Über die 1', 'Pasar por el 1', 'Via 1'), r`$$140\geteilt100=1.4$$`, t(r`$1$ ml wiegt $1.4$ g. Die Gleichung ist $y=1.4x$.`, r`$1$ ml pesa $1.4$ g. La ecuación es $y=1.4x$.`, r`$1$ ml weighs $1.4$ g. The equation is $y=1.4x$.`)),
        s(t('Gewicht', 'Peso', 'Weight'), r`$$1.4\mal250=350$$`),
        s(t('Menge', 'Cantidad', 'Amount'), r`$$420\geteilt1.4=300$$`),
      ] },
    { id: 'zahnraeder', niveau: 3, punkte: 4, rechner: false,
      titel: t('Zahnräder', 'Engranajes', 'Gear wheels'),
      aufgabe: [t(r`Ein großes Zahnrad mit $48$ Zähnen treibt ein kleines mit $18$ Zähnen an. Bewegt sich das eine um einen Zahn weiter, tut es das andere auch.`, r`Un engranaje grande de $48$ dientes mueve uno pequeño de $18$ dientes. Cuando uno avanza un diente, el otro también.`, r`A large gear wheel with $48$ teeth drives a small one with $18$ teeth. When one moves on by one tooth, so does the other.`)],
      felder: [
        zahl(t(r`Das große Rad dreht sich $3$-mal. Wie oft dreht sich das kleine?`, r`El grande da $3$ vueltas. ¿Cuántas da el pequeño?`, r`The large wheel turns $3$ times. How many times does the small one turn?`), 8, () => (3 * 48) / 18, { fallen: [[1.125, t('Das kleine Rad muss sich öfter drehen, nicht seltener.', 'El pequeño tiene que dar más vueltas, no menos.', 'The small wheel has to turn more often, not less.'), () => (3 * 18) / 48]] }),
        zahl(t(r`Das kleine Rad dreht sich $40$-mal. Wie oft dreht sich das große?`, r`El pequeño da $40$ vueltas. ¿Cuántas da el grande?`, r`The small wheel turns $40$ times. How many times does the large one turn?`), 15, () => (40 * 18) / 48, { fallen: [[10, t(r`$30$ Zähne Unterschied sind nicht $30$ Drehungen Unterschied.`, r`$30$ dientes de diferencia no son $30$ vueltas de diferencia.`, r`A difference of $30$ teeth is not a difference of $30$ turns.`), () => 40 - 30]] }),
        zahl(t(r`Ein anderes Rad soll sich $6$-mal drehen, während das große $3$ Drehungen macht. Wie viele Zähne braucht es?`, r`Otro engranaje debe dar $6$ vueltas mientras el grande da $3$. ¿Cuántos dientes necesita?`, r`Another wheel is to turn $6$ times while the large one makes $3$ turns. How many teeth does it need?`), 24, (m) => m.nullstellen((z) => 6 * z - 3 * 48, 1, 200)[0], { fallen: [[96, t('Doppelt so viele Drehungen, also halb so viele Zähne.', 'El doble de vueltas, así que la mitad de dientes.', 'Twice as many turns, so half as many teeth.'), () => 2 * 48]] }),
      ],
      tipp: t('Zähle die Zähne, die an der Berührungsstelle vorbeikommen. Bei beiden Rädern sind es gleich viele.', 'Cuenta los dientes que pasan por el punto de contacto. En los dos engranajes son los mismos.', 'Count the teeth passing the point of contact. It is the same number for both wheels.'),
      schritte: [
        s(t('Zähne zählen', 'Contar dientes', 'Count teeth'), t('Drehungen mal Zähne ist bei beiden Rädern gleich:', 'Vueltas por dientes es igual en los dos:', 'Turns times teeth is the same for both wheels:'), r`$$3\mal48=144$$`, r`$$144\geteilt18=8$$`),
        s(t('Andere Richtung', 'En el otro sentido', 'The other way'), r`$$40\mal18=720$$`, r`$$720\geteilt48=15$$`),
        s(t('Neues Rad', 'Engranaje nuevo', 'New wheel'), r`$$144\geteilt6=24$$`),
      ] },
  ],
};
