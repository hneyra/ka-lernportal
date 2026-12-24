import { t, r, s, zahl, menge, wahl, faktorbaum, gitter, streifen } from '../../../helfer.mjs';

/** Alle Zahlen von a bis b, für die p gilt */
const alle = (a, b, p) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);
const prim = (n) => alle(1, n, (k) => n % k === 0).length === 2;
/** Größter gemeinsamer Teiler und kleinstes gemeinsames Vielfaches, durch Probieren */
const ggt = (...z) => alle(1, Math.min(...z), (k) => z.every((x) => x % k === 0)).at(-1);
const kgv = (...z) => { let n = Math.max(...z); while (!z.every((x) => n % x === 0)) n++; return n; };
/** Primfaktoren von n, der Größe nach */
const faktoren = (n) => { const w = []; for (let p = 2; n > 1; p++) while (n % p === 0) { w.push(p); n /= p; } return w; };

export default {
  id: 'primzahlen-ggt-kgv', reihe: 20, bereich: 'teiler', farbe: 'violett', vorher: ['teilbarkeit'],
  slug: t('primzahlen-ggt-kgv', 'numeros-primos-mcd-mcm', 'primes-hcf-lcm'),
  titel: t('Primzahlen, ggT und kgV', 'Números primos, MCD y mcm', 'Prime numbers, HCF and LCM'),
  kurz: t(
    'Zahlen in Primfaktoren zerlegen, den größten gemeinsamen Teiler und das kleinste gemeinsame Vielfache finden.',
    'Descomponer números en factores primos y hallar el máximo común divisor y el mínimo común múltiplo.',
    'Splitting numbers into prime factors and finding the highest common factor and the lowest common multiple.',
  ),
  suche: t(
    'Primzahl Primfaktor Primfaktorzerlegung Faktorbaum ggT größter gemeinsamer Teiler kgV kleinstes gemeinsames Vielfaches teilerfremd',
    'número primo factores primos descomposición árbol de factores MCD máximo común divisor mcm mínimo común múltiplo primos entre sí',
    'prime number prime factor factorisation factor tree HCF GCD highest common factor LCM lowest common multiple coprime',
  ),
  merke: [
    { titel: t('Primzahlen', 'Números primos', 'Prime numbers'), text: [
      t(r`Eine **Primzahl** hat genau zwei Teiler: $1$ und sich selbst. Die ersten sind $2$, $3$, $5$, $7$, $11$, $13$, $17$ und $19$. Die $1$ ist **keine** Primzahl, denn sie hat nur einen Teiler.`, r`Un **número primo** tiene exactamente dos divisores: $1$ y él mismo. Los primeros son $2$, $3$, $5$, $7$, $11$, $13$, $17$ y $19$. El $1$ **no** es primo, porque tiene un solo divisor.`, r`A **prime number** has exactly two factors: $1$ and itself. The first ones are $2$, $3$, $5$, $7$, $11$, $13$, $17$ and $19$. $1$ is **not** a prime number, because it has only one factor.`),
    ] },
    { titel: t('In Primfaktoren zerlegen', 'Descomponer en factores primos', 'Splitting into prime factors'), text: [
      t(r`Teile die Zahl in zwei Faktoren auf und diese wieder, bis unten nur Primzahlen stehen. So entsteht ein **Faktorbaum**.`, r`Separa el número en dos factores, y estos otra vez, hasta que abajo solo queden primos. Así se forma un **árbol de factores**.`, r`Split the number into two factors, then split those again, until only primes are left at the ends. This makes a **factor tree**.`),
      { figur: faktorbaum({ a: [4.5, 2.4, 60], b: [2.5, 1.2, 6], c: [6.5, 1.2, 10], d: [1.6, 0, 2], e: [3.4, 0, 3], f: [5.6, 0, 2], g: [7.4, 0, 5] }, ['ab', 'ac', 'bd', 'be', 'cf', 'cg']), alt: t('Faktorbaum: 60 teilt sich in 6 und 10. 6 teilt sich in 2 und 3, 10 teilt sich in 2 und 5.', 'Árbol de factores: 60 se separa en 6 y 10. 6 se separa en 2 y 3, y 10 en 2 y 5.', 'Factor tree: 60 splits into 6 and 10. 6 splits into 2 and 3, and 10 splits into 2 and 5.') },
      r`$$60=2\mal2\mal3\mal5=2^2\mal3\mal5$$`,
      t(r`Du darfst auch mit $4\mal15$ beginnen. Am Ende kommen immer dieselben Primzahlen heraus.`, r`También puedes empezar con $4\mal15$. Al final siempre salen los mismos primos.`, r`You can also start with $4\mal15$. You always end up with the same primes.`),
    ] },
    { titel: t('Der größte gemeinsame Teiler: ggT', 'El máximo común divisor: MCD', 'The highest common factor: HCF'), text: [
      t(r`Schreib die Teiler beider Zahlen auf. Der größte, der in beiden Listen steht, ist der **ggT**. Bei $12$ und $18$ ist es $6$.`, r`Escribe los divisores de los dos números. El mayor que está en las dos listas es el **MCD**. Para $12$ y $18$ es $6$.`, r`Write down the factors of both numbers. The highest one that is in both lists is the **HCF**. For $12$ and $18$ it is $6$.`),
      { tabelle: [[t('Zahl', 'Número', 'Number'), t('Teiler', 'Divisores', 'Factors')], [r`$12$`, r`$1$, $2$, $3$, $4$, **$6$**, $12$`], [r`$18$`, r`$1$, $2$, $3$, **$6$**, $9$, $18$`]] },
    ] },
    { titel: t('Das kleinste gemeinsame Vielfache: kgV', 'El mínimo común múltiplo: mcm', 'The lowest common multiple: LCM'), text: [
      t(r`Geh die Vielfachen durch. Das erste, das in beiden Reihen vorkommt, ist das **kgV**. Bei $4$ und $6$ ist es $12$: Drei Vierer sind so lang wie zwei Sechser.`, r`Recorre los múltiplos. El primero que aparece en las dos filas es el **mcm**. Para $4$ y $6$ es $12$: tres cuatros miden lo mismo que dos seises.`, r`Go through the multiples. The first one that appears in both rows is the **LCM**. For $4$ and $6$ it is $12$: three fours are as long as two sixes.`),
      { figur: streifen([3, 3, 3, ['4', '4', '4']], [2, 0, 2, ['6', '6']]), alt: t('Zwei gleich lange Streifen. Der obere besteht aus drei Stücken der Länge 4, der untere aus zwei Stücken der Länge 6.', 'Dos tiras igual de largas. La de arriba tiene tres trozos de largo 4; la de abajo, dos trozos de largo 6.', 'Two strips of the same length. The top one has three pieces of length 4, the bottom one has two pieces of length 6.') },
    ] },
    { titel: t('Mit Primfaktoren geht es schneller', 'Con factores primos es más rápido', 'Prime factors make it faster'), text: [
      t(r`Nimm $24$ und $36$:`, r`Toma $24$ y $36$:`, r`Take $24$ and $36$:`), r`$$24=2\mal2\mal2\mal3$$`, r`$$36=2\mal2\mal3\mal3$$`,
      t(r`**ggT:** Nimm nur, was **beide** haben: $2\mal2\mal3=12$.`, r`**MCD:** toma solo lo que tienen **los dos**: $2\mal2\mal3=12$.`, r`**HCF:** take only what **both** have: $2\mal2\mal3=12$.`),
      t(r`**kgV:** Nimm jede Primzahl so oft, wie sie in einer der Zahlen **am häufigsten** vorkommt: dreimal die $2$ und zweimal die $3$.`, r`**mcm:** toma cada primo tantas veces como aparece en el número que **más** lo tiene: tres veces el $2$ y dos veces el $3$.`, r`**LCM:** take each prime as often as it appears in the number that has it **most**: three times $2$ and two times $3$.`),
      r`$$2\mal2\mal2\mal3\mal3=72$$`,
    ] },
    { titel: t('ggT oder kgV?', '¿MCD o mcm?', 'HCF or LCM?'), text: [
      t('Willst du etwas in möglichst große gleiche Teile zerlegen? Dann brauchst du den **ggT**. Wiederholt sich etwas und du fragst, wann beides wieder zusammentrifft? Dann brauchst du das **kgV**.', '¿Quieres repartir algo en partes iguales lo más grandes posible? Entonces necesitas el **MCD**. ¿Algo se repite y preguntas cuándo vuelven a coincidir las dos cosas? Entonces necesitas el **mcm**.', 'Do you want to split something into equal parts that are as large as possible? Then you need the **HCF**. Does something repeat, and you ask when both happen together again? Then you need the **LCM**.'),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Am Hafen blinkt ein rotes Licht alle $8$ Sekunden und ein grünes alle $12$ Sekunden. Gerade haben beide zugleich geblinkt. Wann blinken sie das nächste Mal zugleich?`, r`En el puerto, una luz roja parpadea cada $8$ segundos y una verde, cada $12$. Ahora mismo parpadearon a la vez. ¿Cuándo vuelven a coincidir?`, r`In the harbour a red light flashes every $8$ seconds and a green one every $12$ seconds. They have just flashed together. When will they flash together again?`)],
    schritte: [
      s(t('Was ist gesucht?', '¿Qué se busca?', 'What are you looking for?'), t('Etwas wiederholt sich, und beides soll wieder zusammentreffen. Also das kgV.', 'Algo se repite y las dos cosas deben volver a coincidir. Entonces, el mcm.', 'Something repeats, and both should happen together again. So you need the LCM.')),
      s(t('Vielfache aufschreiben', 'Escribir los múltiplos', 'List the multiples'), t(r`Rot: $8$, $16$, **$24$**, $32$ … Grün: $12$, **$24$**, $36$ …`, r`Roja: $8$, $16$, **$24$**, $32$… Verde: $12$, **$24$**, $36$…`, r`Red: $8$, $16$, **$24$**, $32$ … Green: $12$, **$24$**, $36$ …`)),
      s(t('Zur Probe', 'Comprobación', 'Check'), r`$$24\geteilt8=3$$`, r`$$24\geteilt12=2$$`),
    ],
    antwort: t(r`Nach $24$ Sekunden blinken beide wieder zugleich.`, r`Vuelven a coincidir después de $24$ segundos.`, r`They flash together again after $24$ seconds.`),
  },
  fehler: [
    { titel: t('Ungerade ist nicht prim', 'Impar no es primo', 'Odd does not mean prime'), text: [t(r`$9$, $15$ und $21$ sind ungerade, aber keine Primzahlen. Und die $2$ ist gerade und trotzdem prim.`, r`$9$, $15$ y $21$ son impares, pero no son primos. Y el $2$ es par y aun así es primo.`, r`$9$, $15$ and $21$ are odd, but they are not prime. And $2$ is even, but it is still prime.`)] },
    { titel: t('Für das kgV einfach malgenommen', 'Multiplicar sin más para el mcm', 'Just multiplying for the LCM'), text: [t(r`$4\mal6=24$ ist ein gemeinsames Vielfaches, aber nicht das kleinste. Das kgV von $4$ und $6$ ist $12$.`, r`$4\mal6=24$ es un múltiplo común, pero no el menor. El mcm de $4$ y $6$ es $12$.`, r`$4\mal6=24$ is a common multiple, but not the lowest. The LCM of $4$ and $6$ is $12$.`)] },
    { titel: t('ggT und kgV verwechselt', 'Confundir MCD y mcm', 'Mixing up HCF and LCM'), text: [t('Der ggT ist nie größer als die kleinere Zahl. Das kgV ist nie kleiner als die größere Zahl. So merkst du schnell, ob dein Ergebnis passen kann.', 'El MCD nunca es mayor que el número más pequeño. El mcm nunca es menor que el número más grande. Así ves rápido si tu resultado puede ser correcto.', 'The HCF is never greater than the smaller number. The LCM is never less than the larger number. This shows you quickly whether your result can be right.')] },
  ],
  aufgaben: [
    { id: 'primzahlen-suchen', niveau: 1, punkte: 4, rechner: false,
      titel: t('Primzahlen zwischen 20 und 40', 'Primos entre 20 y 40', 'Primes between 20 and 40'),
      aufgabe: [t(r`Schreib die Zahlen von $20$ bis $40$ auf. Streiche alles, was durch $2$, $3$ oder $5$ teilbar ist. Übrig bleiben hier die Primzahlen.`, r`Escribe los números del $20$ al $40$. Tacha todo lo que es divisible entre $2$, $3$ o $5$. Aquí, los que quedan son los primos.`, r`Write down the numbers from $20$ to $40$. Cross out everything that is divisible by $2$, $3$ or $5$. Here, the ones that are left are the primes.`)],
      felder: [
        zahl(t('Wie viele Primzahlen bleiben übrig?', '¿Cuántos primos quedan?', 'How many primes are left?'), 4, () => alle(20, 40, prim).length, { fallen: [[10, t('So viele ungerade Zahlen sind es. Streiche noch alles, was durch 3 oder 5 teilbar ist.', 'Esos son todos los impares. Tacha también los divisibles entre 3 o 5.', 'That is how many odd numbers there are. Now cross out everything divisible by 3 or 5.'), () => alle(20, 40, (x) => x % 2).length]] }),
        menge(t(r`Zwei der Primzahlen haben den Abstand $2$. Welche sind es?`, r`Dos de los primos están a distancia $2$. ¿Cuáles son?`, r`Two of the primes are $2$ apart. Which ones are they?`), [29, 31], () => alle(20, 40, (x) => prim(x) && (prim(x - 2) && x - 2 >= 20 || prim(x + 2) && x + 2 <= 40))),
        zahl(t(r`Welches ist die kleinste Primzahl nach $40$?`, r`¿Cuál es el primer primo después de $40$?`, r`Which is the first prime after $40$?`), 41, () => alle(41, 99, prim)[0], { fallen: [[43, t(r`$43$ ist prim, aber es kommt vorher schon eine.`, r`$43$ es primo, pero hay uno antes.`, r`$43$ is prime, but there is one before it.`), () => alle(41, 99, prim)[1]]] }),
        wahl(t(r`Warum ist $1$ keine Primzahl?`, r`¿Por qué el $1$ no es primo?`, r`Why is $1$ not a prime number?`), [t('Sie ist ungerade.', 'Porque es impar.', 'Because it is odd.'), t('Sie hat nur einen Teiler.', 'Porque tiene un solo divisor.', 'Because it has only one factor.'), t('Sie ist zu klein.', 'Porque es demasiado pequeño.', 'Because it is too small.')], 1, 'begriff', { warum: [t('Fast alle Primzahlen sind ungerade. Daran liegt es nicht.', 'Casi todos los primos son impares. No es por eso.', 'Almost all primes are odd. That is not the reason.'), null, t('Auf die Größe kommt es nicht an. Zähle die Teiler.', 'El tamaño no importa. Cuenta los divisores.', 'Size does not matter. Count the factors.')] }),
      ],
      tipp: t(r`Bei $3$ hilft die Quersumme, bei $2$ und $5$ die letzte Ziffer.`, r`Para $3$ usa la suma de las cifras; para $2$ y $5$, la última cifra.`, r`Use the digit sum for $3$, and the last digit for $2$ and $5$.`),
      schritte: [
        s(t('Gerade Zahlen streichen', 'Tachar los pares', 'Cross out the even numbers'), t(r`Es bleiben $21$, $23$, $25$, $27$, $29$, $31$, $33$, $35$, $37$, $39$.`, r`Quedan $21$, $23$, $25$, $27$, $29$, $31$, $33$, $35$, $37$, $39$.`, r`$21$, $23$, $25$, $27$, $29$, $31$, $33$, $35$, $37$, $39$ are left.`)),
        s(t('Durch 3 und 5', 'Entre 3 y 5', 'By 3 and 5'), t(r`Durch $3$ teilbar: $21$, $27$, $33$, $39$. Durch $5$ teilbar: $25$, $35$. Es bleiben $4$ Primzahlen: $23$, $29$, $31$ und $37$.`, r`Divisibles entre $3$: $21$, $27$, $33$, $39$. Divisibles entre $5$: $25$, $35$. Quedan $4$ primos: $23$, $29$, $31$ y $37$.`, r`Divisible by $3$: $21$, $27$, $33$, $39$. Divisible by $5$: $25$, $35$. $4$ primes are left: $23$, $29$, $31$ and $37$.`)),
        s(t('Abstand 2', 'Distancia 2', '2 apart'), r`$$31-29=2$$`),
        s(t('Nach 40', 'Después de 40', 'After 40'), t(r`$41$ ist nicht durch $2$, $3$ oder $5$ teilbar. Auch $7$ passt nicht, denn $5\mal7=35$ und $6\mal7=42$. Also ist $41$ prim.`, r`$41$ no es divisible entre $2$, $3$ ni $5$. El $7$ tampoco sirve, porque $5\mal7=35$ y $6\mal7=42$. Entonces $41$ es primo.`, r`$41$ is not divisible by $2$, $3$ or $5$. $7$ does not work either, because $5\mal7=35$ and $6\mal7=42$. So $41$ is prime.`)),
      ] },
    { id: 'faktorbaeume', niveau: 1, punkte: 4, rechner: false,
      titel: t('Lücken im Faktorbaum', 'Huecos en el árbol de factores', 'Gaps in the factor tree'),
      aufgabe: [t(r`In diesem Faktorbaum fehlen zwei Zahlen: $A$ und $B$.`, r`En este árbol de factores faltan dos números: $A$ y $B$.`, r`Two numbers are missing from this factor tree: $A$ and $B$.`),
        { figur: faktorbaum({ a: [4.5, 2.4, 90], b: [2.5, 1.2, 6], c: [6.5, 1.2, 'A'], d: [1.6, 0, 2], e: [3.4, 0, 3], f: [5.6, 0, 'B'], g: [7.4, 0, 5] }, ['ab', 'ac', 'bd', 'be', 'cf', 'cg']), alt: t('Faktorbaum: 90 teilt sich in 6 und A. 6 teilt sich in 2 und 3, A teilt sich in B und 5.', 'Árbol de factores: 90 se separa en 6 y A. 6 se separa en 2 y 3, y A en B y 5.', 'Factor tree: 90 splits into 6 and A. 6 splits into 2 and 3, and A splits into B and 5.') }],
      felder: [
        zahl(r`$A=$`, 15, () => alle(1, 90, (x) => 6 * x === 90)[0], { fallen: [[84, t(r`Im Faktorbaum wird malgenommen, nicht addiert: $6\mal A=90$.`, r`En el árbol se multiplica, no se suma: $6\mal A=90$.`, r`In a factor tree you multiply, you do not add: $6\mal A=90$.`), () => 90 - 6]] }),
        zahl(r`$B=$`, 3, () => alle(1, 90, (x) => 6 * x * 5 === 90)[0], { fallen: [[10, t(r`$B$ mal $5$ ergibt $A$. Hier wird nicht addiert.`, r`$B$ por $5$ da $A$. Aquí no se suma.`, r`$B$ times $5$ gives $A$. You do not add here.`), () => 15 - 5]] }),
        zahl(t(r`Zerlege $48$ in Primfaktoren. Wie oft kommt die $2$ vor?`, r`Descompón $48$ en factores primos. ¿Cuántas veces aparece el $2$?`, r`Split $48$ into prime factors. How many times does $2$ appear?`), 4, () => faktoren(48).filter((x) => x === 2).length, { fallen: [[1, t(r`$24$ ist noch keine Primzahl. Teile weiter durch $2$.`, r`$24$ todavía no es primo. Sigue dividiendo entre $2$.`, r`$24$ is not prime yet. Keep dividing by $2$.`)], [3, t(r`Prüfe noch einmal: $3\mal2\mal2\mal2=24$. Da fehlt eine $2$.`, r`Revisa: $3\mal2\mal2\mal2=24$. Falta un $2$.`, r`Check again: $3\mal2\mal2\mal2=24$. One $2$ is missing.`)]] }),
        zahl(t(r`In einem anderen Baum stehen ganz unten $2$, $5$ und $11$. Welche Zahl steht oben?`, r`En otro árbol, abajo del todo están $2$, $5$ y $11$. ¿Qué número está arriba?`, r`In another tree, the numbers at the ends are $2$, $5$ and $11$. Which number is at the top?`), 110, () => alle(1, 200, (x) => faktoren(x).join() === '2,5,11')[0], { fallen: [[18, t('Du hast addiert. Oben steht das Produkt.', 'Sumaste. Arriba va el producto.', 'You added. The product goes at the top.'), () => 2 + 5 + 11]] }),
      ],
      tipp: t('Zwei Zahlen unten ergeben malgenommen immer die Zahl darüber.', 'Los dos números de abajo, multiplicados, dan siempre el de arriba.', 'Two numbers below, multiplied together, always give the number above.'),
      schritte: [
        s('A', r`$$90\geteilt6=15$$`),
        s('B', r`$$15\geteilt5=3$$`),
        s(t('48 zerlegen', 'Descomponer 48', 'Split 48'), r`$$\begin{aligned}48&=2\mal24\\24&=2\mal12\\12&=2\mal6\\6&=2\mal3\end{aligned}$$`, t(r`Also ist $48=2\mal2\mal2\mal2\mal3$. Die $2$ kommt $4$-mal vor.`, r`Entonces $48=2\mal2\mal2\mal2\mal3$. El $2$ aparece $4$ veces.`, r`So $48=2\mal2\mal2\mal2\mal3$. $2$ appears $4$ times.`)),
        s(t('Von unten nach oben', 'De abajo hacia arriba', 'From the bottom up'), r`$$2\mal5\mal11=110$$`),
      ] },
    { id: 'baumhaus', niveau: 2, punkte: 4, rechner: false,
      titel: t('Der Boden im Baumhaus', 'El piso de la casa del árbol', 'The floor of the tree house'),
      aufgabe: [t(r`Der Boden im Baumhaus ist $96$ cm lang und $72$ cm breit. Er soll mit gleichen quadratischen Matten ausgelegt werden. Es wird nichts abgeschnitten, und es bleibt keine Lücke.`, r`El piso de la casa del árbol mide $96$ cm de largo y $72$ cm de ancho. Se va a cubrir con tapetes cuadrados iguales, sin cortar ninguno y sin dejar huecos.`, r`The floor of the tree house is $96$ cm long and $72$ cm wide. It will be covered with equal square mats. Nothing is cut and there are no gaps.`)],
      felder: [
        wahl(t('Welche Matte passt genau?', '¿Qué tapete cabe justo?', 'Which mat fits exactly?'), ['9 cm', '16 cm', '12 cm', '18 cm'], 2, () => [9, 16, 12, 18].findIndex((x) => 96 % x === 0 && 72 % x === 0), { warum: [t(r`In die Breite passt sie. Prüfe aber auch $96\geteilt9$.`, r`A lo ancho cabe. Pero revisa también $96\geteilt9$.`, r`It fits the width. But check $96\geteilt9$ too.`), t(r`In die Länge passt sie. Prüfe aber auch $72\geteilt16$.`, r`A lo largo cabe. Pero revisa también $72\geteilt16$.`, r`It fits the length. But check $72\geteilt16$ too.`), null, t(r`In die Breite passt sie. Prüfe aber auch $96\geteilt18$.`, r`A lo ancho cabe. Pero revisa también $96\geteilt18$.`, r`It fits the width. But check $96\geteilt18$ too.`)] }),
        zahl(t(r`Wie viele Matten mit $12$ cm Seitenlänge braucht man?`, r`¿Cuántos tapetes de $12$ cm de lado se necesitan?`, r`How many mats with $12$ cm sides are needed?`), 48, () => (96 * 72) / (12 * 12), { fallen: [[14, t('Du hast addiert. Es sind Reihen mal Matten pro Reihe.', 'Sumaste. Son filas por tapetes en cada fila.', 'You added. It is rows times mats per row.'), () => 96 / 12 + 72 / 12]] }),
        zahl(t('Welche Seitenlänge haben die größten Matten, die genau passen?', '¿Cuánto mide el lado de los tapetes más grandes que caben justo?', 'What is the side length of the largest mats that fit exactly?'), 24, () => ggt(96, 72), { einheit: 'cm', fallen: [[288, t('Das ist das kgV. Eine Matte kann nicht größer sein als der Boden.', 'Ese es el mcm. Un tapete no puede ser más grande que el piso.', 'That is the LCM. A mat cannot be larger than the floor.'), () => kgv(96, 72)], [8, t(r`$8$ ist ein gemeinsamer Teiler. Es gibt noch größere.`, r`$8$ es un divisor común. Los hay mayores.`, r`$8$ is a common factor. There are larger ones.`)]] }),
        zahl(t('Wie viele von diesen größten Matten braucht man?', '¿Cuántos de esos tapetes más grandes se necesitan?', 'How many of these largest mats are needed?'), 12, () => (96 * 72) / ggt(96, 72) ** 2, { fallen: [[7, t(r`$4+3$ ist falsch. Es sind $3$ Reihen mit je $4$ Matten.`, r`$4+3$ no es correcto. Son $3$ filas de $4$ tapetes.`, r`$4+3$ is wrong. There are $3$ rows of $4$ mats.`), () => 96 / 24 + 72 / 24]] }),
      ],
      tipp: t('Die Seitenlänge muss Teiler von beiden Zahlen sein.', 'El lado debe ser divisor de los dos números.', 'The side length must be a factor of both numbers.'),
      schritte: [
        s(t('Beide Richtungen prüfen', 'Revisar las dos direcciones', 'Check both directions'), t(r`$96\geteilt12=8$ und $72\geteilt12=6$. Die Matte mit $12$ cm passt.`, r`$96\geteilt12=8$ y $72\geteilt12=6$. El tapete de $12$ cm sirve.`, r`$96\geteilt12=8$ and $72\geteilt12=6$. The $12$ cm mat fits.`)),
        s(t('Matten zählen', 'Contar tapetes', 'Count the mats'), r`$$8\mal6=48$$`),
        s(t('Die größte Matte', 'El tapete más grande', 'The largest mat'), r`$$96=2\mal2\mal2\mal2\mal2\mal3$$`, r`$$72=2\mal2\mal2\mal3\mal3$$`, t(r`Beide haben dreimal die $2$ und einmal die $3$: $2\mal2\mal2\mal3=24$.`, r`Los dos tienen tres veces el $2$ y una vez el $3$: $2\mal2\mal2\mal3=24$.`, r`Both have three $2$s and one $3$: $2\mal2\mal2\mal3=24$.`)),
        s(t('Wieder zählen', 'Contar otra vez', 'Count again'), r`$$96\geteilt24=4\qquad72\geteilt24=3$$`, r`$$4\mal3=12$$`, { figur: gitter(4, 3, 4), alt: t('Rechteck aus 3 Reihen mit je 4 quadratischen Matten.', 'Rectángulo de 3 filas con 4 tapetes cuadrados cada una.', 'Rectangle of 3 rows with 4 square mats each.') }),
      ] },
    { id: 'tanzschritte', niveau: 2, punkte: 4, rechner: false,
      titel: t('Zwei Tänze zu einem Lied', 'Dos bailes para una canción', 'Two dances to one song'),
      aufgabe: [t(r`Zoe und Cem tanzen zum selben Lied. Zoes Schrittfolge dauert $12$ Schläge, die von Cem $20$ Schläge. Beide beginnen beim ersten Schlag und wiederholen ihre Schrittfolge ohne Pause.`, r`Zoe y Cem bailan la misma canción. La serie de pasos de Zoe dura $12$ tiempos y la de Cem, $20$. Los dos empiezan con el primer tiempo y repiten su serie sin pausa.`, r`Zoe and Cem dance to the same song. Zoe's routine lasts $12$ beats, and Cem's lasts $20$ beats. Both start on the first beat and repeat their routine without a break.`)],
      felder: [
        zahl(t('Nach wie vielen Schlägen fangen beide wieder gleichzeitig von vorn an?', '¿Después de cuántos tiempos vuelven a empezar los dos a la vez?', 'After how many beats do they both start again at the same time?'), 60, () => kgv(20, 12), { fallen: [[240, t(r`$20\mal12$ passt auch, aber es klappt schon früher.`, r`$20\mal12$ también sirve, pero coinciden antes.`, r`$20\mal12$ works too, but it happens earlier.`), () => 20 * 12], [4, t(r`Das ist der ggT. Nach $4$ Schlägen ist noch keine Schrittfolge fertig.`, r`Ese es el MCD. Después de $4$ tiempos todavía no termina ninguna serie.`, r`That is the HCF. After $4$ beats, neither routine is finished.`), () => ggt(20, 12)]] }),
        zahl(t('Wie oft hat Zoe ihre Schrittfolge bis dahin getanzt?', '¿Cuántas veces bailó Zoe su serie hasta entonces?', 'How many times has Zoe danced her routine by then?'), 5, () => kgv(20, 12) / 12, { fallen: [[3, t('So oft hat Cem seine getanzt.', 'Esas son las veces que Cem bailó la suya.', 'That is how many times Cem has danced his.'), () => 60 / 20]] }),
        wahl(t('Zoe lernt eine neue Schrittfolge. Nun sollen beide jedes Mal gemeinsam neu beginnen, wenn Cem fertig ist. Wie lang darf ihre Schrittfolge sein?', 'Zoe aprende otra serie. Ahora los dos deben empezar juntos cada vez que Cem termina. ¿Cuánto puede durar la serie de ella?', 'Zoe learns a new routine. Now both should start again together every time Cem finishes. How long can her routine be?'), [t(r`$8$ Schläge`, r`$8$ tiempos`, r`$8$ beats`), t(r`$10$ Schläge`, r`$10$ tiempos`, r`$10$ beats`), t(r`$16$ Schläge`, r`$16$ tiempos`, r`$16$ beats`)], 1, () => [8, 10, 16].findIndex((x) => kgv(20, x) === 20), { warum: [t(r`$20$ ist kein Vielfaches von $8$.`, r`$20$ no es múltiplo de $8$.`, r`$20$ is not a multiple of $8$.`), null, t(r`Wenn Cem fertig ist, steckt Zoe mitten in ihrer zweiten Runde.`, r`Cuando Cem termina, Zoe va a mitad de su segunda vuelta.`, r`When Cem finishes, Zoe is in the middle of her second round.`)] }),
        zahl(t(r`Zurück zu den alten Schrittfolgen mit $12$ und $20$ Schlägen. Das Lied hat $200$ Schläge. Wie oft fangen beide gleichzeitig an, wenn du den Beginn mitzählst?`, r`Volvemos a las series de $12$ y $20$ tiempos. La canción tiene $200$ tiempos. ¿Cuántas veces empiezan los dos a la vez, si cuentas también el comienzo?`, r`Back to the old routines with $12$ and $20$ beats. The song has $200$ beats. How many times do they both start at the same time, if you count the beginning too?`), 4, () => alle(0, 199, (x) => x % 12 === 0 && x % 20 === 0).length, { fallen: [[3, t('Auch der Beginn des Liedes zählt.', 'El comienzo de la canción también cuenta.', 'The beginning of the song counts too.'), () => alle(1, 199, (x) => x % 12 === 0 && x % 20 === 0).length]] }),
      ],
      tipp: t('Schreib auf, nach wie vielen Schlägen Zoe neu beginnt. Mach dasselbe für Cem.', 'Anota después de cuántos tiempos vuelve a empezar Zoe. Haz lo mismo con Cem.', 'Write down after how many beats Zoe starts again. Do the same for Cem.'),
      schritte: [
        s(t('Vielfache', 'Múltiplos', 'Multiples'), t(r`Cem: $20$, $40$, **$60$**. Zoe: $12$, $24$, $36$, $48$, **$60$**.`, r`Cem: $20$, $40$, **$60$**. Zoe: $12$, $24$, $36$, $48$, **$60$**.`, r`Cem: $20$, $40$, **$60$**. Zoe: $12$, $24$, $36$, $48$, **$60$**.`)),
        s(t('Zoes Runden', 'Las vueltas de Zoe', "Zoe's rounds"), r`$$60\geteilt12=5$$`),
        s(t('Die neue Schrittfolge', 'La serie nueva', 'The new routine'), t(r`$20$ muss ein Vielfaches von Zoes Zahl sein. Das geht mit $10$, denn $2\mal10=20$.`, r`$20$ debe ser múltiplo del número de Zoe. Funciona con $10$, porque $2\mal10=20$.`, r`$20$ must be a multiple of Zoe's number. This works with $10$, because $2\mal10=20$.`)),
        s(t('Im ganzen Lied', 'En toda la canción', 'In the whole song'), t(r`Beide beginnen zusammen nach $0$, $60$, $120$ und $180$ Schlägen. Das ist $4$-mal.`, r`Empiezan juntos después de $0$, $60$, $120$ y $180$ tiempos. Son $4$ veces.`, r`They start together after $0$, $60$, $120$ and $180$ beats. That is $4$ times.`)),
      ] },
    { id: 'bausteine', niveau: 2, punkte: 5, rechner: false,
      titel: t('Zahlen aus Bausteinen', 'Números hechos de bloques', 'Numbers made of blocks'),
      aufgabe: [t(r`Zwei Zahlen sind schon in Primfaktoren zerlegt: $A=2\mal2\mal3\mal5$ und $B=2\mal3\mal7$.`, r`Dos números ya están descompuestos en factores primos: $A=2\mal2\mal3\mal5$ y $B=2\mal3\mal7$.`, r`Two numbers are already split into prime factors: $A=2\mal2\mal3\mal5$ and $B=2\mal3\mal7$.`)],
      felder: [
        zahl(t(r`Welche Zahl ist $B$?`, r`¿Qué número es $B$?`, r`Which number is $B$?`), 42, () => alle(1, 100, (x) => faktoren(x).join() === '2,3,7')[0], { fallen: [[12, t('Du hast addiert. Zwischen den Primfaktoren steht mal.', 'Sumaste. Entre los factores primos hay un por.', 'You added. The prime factors are multiplied.'), () => 2 + 3 + 7]] }),
        zahl(t(r`Wie groß ist der ggT von $A$ und $B$?`, r`¿Cuál es el MCD de $A$ y $B$?`, r`What is the HCF of $A$ and $B$?`), 6, () => ggt(60, 42), { fallen: [[3, t(r`Beide haben auch eine $2$ gemeinsam.`, r`Los dos también tienen un $2$ en común.`, r`They also have a $2$ in common.`)], [12, t(r`$B$ hat nur **eine** $2$.`, r`$B$ tiene **un solo** $2$.`, r`$B$ has only **one** $2$.`), () => 2 * 2 * 3]] }),
        zahl(t(r`Wie groß ist das kgV von $A$ und $B$?`, r`¿Cuál es el mcm de $A$ y $B$?`, r`What is the LCM of $A$ and $B$?`), 420, () => kgv(60, 42), { fallen: [[2520, t(r`Das ist $A\mal B$. Die gemeinsamen Bausteine brauchst du nur einmal.`, r`Eso es $A\mal B$. Los bloques comunes solo se necesitan una vez.`, r`That is $A\mal B$. You need the common blocks only once.`), () => 60 * 42], [210, t(r`Die $2$ kommt in $A$ zweimal vor.`, r`El $2$ aparece dos veces en $A$.`, r`$2$ appears twice in $A$.`), () => 2 * 3 * 5 * 7]] }),
        wahl(t(r`Welche Zahl hat mit $A$ nur den Teiler $1$ gemeinsam?`, r`¿Qué número tiene en común con $A$ solo el divisor $1$?`, r`Which number has only the factor $1$ in common with $A$?`), [r`$2\mal11$`, r`$5\mal5$`, r`$3\mal7$`, r`$7\mal7$`], 3, () => [22, 25, 21, 49].findIndex((x) => ggt(60, x) === 1), { warum: [t(r`Die $2$ steckt in beiden.`, r`El $2$ está en los dos.`, r`$2$ is in both.`), t(r`Die $5$ steckt in beiden.`, r`El $5$ está en los dos.`, r`$5$ is in both.`), t(r`Die $3$ steckt in beiden.`, r`El $3$ está en los dos.`, r`$3$ is in both.`), null] }),
      ],
      tipp: t('Schreib beide Zerlegungen untereinander und kreise die gleichen Primzahlen paarweise ein.', 'Escribe las dos descomposiciones una debajo de otra y encierra en parejas los primos iguales.', 'Write both factorisations one below the other and circle equal primes in pairs.'),
      schritte: [
        s(t('B ausrechnen', 'Calcular B', 'Work out B'), r`$$2\mal3\mal7=42$$`),
        s(t('Was haben beide?', '¿Qué tienen los dos?', 'What do both have?'), t(r`Beide haben eine $2$ und eine $3$:`, r`Los dos tienen un $2$ y un $3$:`, r`Both have one $2$ and one $3$:`), r`$$2\mal3=6$$`),
        s(t('Das kgV', 'El mcm', 'The LCM'), t(r`Zweimal die $2$, je einmal $3$, $5$ und $7$:`, r`Dos veces el $2$, y una vez $3$, $5$ y $7$:`, r`Two $2$s, and one each of $3$, $5$ and $7$:`), r`$$2\mal2\mal3\mal5\mal7=420$$`),
        s(t('Nichts gemeinsam', 'Nada en común', 'Nothing in common'), t(r`In $A$ stecken $2$, $3$ und $5$. Nur $7\mal7$ hat keine davon. Zwei solche Zahlen heißen **teilerfremd**.`, r`En $A$ están $2$, $3$ y $5$. Solo $7\mal7$ no tiene ninguno. Dos números así se llaman **primos entre sí**.`, r`$A$ contains $2$, $3$ and $5$. Only $7\mal7$ has none of them. Two numbers like this are called **coprime**.`)),
      ] },
    { id: 'zwei-primzahlen', niveau: 3, punkte: 5, rechner: false,
      titel: t('Immer zwei Primzahlen', 'Siempre dos primos', 'Always two primes'),
      aufgabe: [t('Gesucht sind jedes Mal zwei Primzahlen.', 'Cada vez se buscan dos números primos.', 'Each time you are looking for two prime numbers.')],
      felder: [
        menge(t(r`Ihr Produkt ist $119$.`, r`Su producto es $119$.`, r`Their product is $119$.`), [7, 17], () => faktoren(119)),
        menge(t(r`Ihre Summe ist $25$.`, r`Su suma es $25$.`, r`Their sum is $25$.`), [2, 23], () => alle(1, 25, (x) => prim(x) && prim(25 - x))),
        menge(t(r`Ihre Summe ist $12$.`, r`Su suma es $12$.`, r`Their sum is $12$.`), [5, 7], () => alle(1, 12, (x) => prim(x) && prim(12 - x))),
        wahl(t('Zwei verschiedene Primzahlen: Wie groß ist ihr ggT?', 'Dos primos distintos: ¿cuál es su MCD?', 'Two different primes: what is their HCF?'), [t(r`immer $1$`, r`siempre $1$`, r`always $1$`), t('die kleinere der beiden', 'el menor de los dos', 'the smaller of the two'), t('ihr Produkt', 'su producto', 'their product')], 0, () => { const p = alle(2, 50, prim), g = p.flatMap((a) => p.filter((b) => b > a).map((b) => [ggt(a, b), a, a * b])); return [1, 2, 3].findIndex((k) => g.every((x) => (k === 1 ? x[0] === 1 : x[0] === x[k - 1]))); }, { warum: [null, t(r`Die kleinere müsste dann Teiler der größeren sein.`, r`Entonces el menor debería ser divisor del mayor.`, r`Then the smaller one would have to be a factor of the larger one.`), t('Ihr Produkt ist das kgV.', 'Su producto es el mcm.', 'Their product is the LCM.')] }),
      ],
      tipp: t('Gerade plus ungerade ist ungerade. Es gibt nur eine gerade Primzahl.', 'Par más impar da impar. Solo hay un primo par.', 'Even plus odd is odd. There is only one even prime.'),
      schritte: [
        s(t('Das Produkt', 'El producto', 'The product'), t(r`Probiere die Primzahlen durch. $2$, $3$ und $5$ passen nicht, aber die $7$:`, r`Prueba los primos en orden. $2$, $3$ y $5$ no sirven, pero $7$ sí:`, r`Try the primes in order. $2$, $3$ and $5$ do not work, but $7$ does:`), r`$$119\geteilt7=17$$`),
        s(t('Eine ungerade Summe', 'Una suma impar', 'An odd sum'), t(r`$25$ ist ungerade. Also ist eine der beiden Zahlen gerade. Die einzige gerade Primzahl ist $2$:`, r`$25$ es impar. Entonces uno de los dos es par. El único primo par es $2$:`, r`$25$ is odd. So one of the two is even. The only even prime is $2$:`), r`$$25-2=23$$`),
        s(t('Eine gerade Summe', 'Una suma par', 'An even sum'), t(r`$12-2=10$ und $12-3=9$ sind nicht prim. Mit $5$ klappt es:`, r`$12-2=10$ y $12-3=9$ no son primos. Con $5$ sí funciona:`, r`$12-2=10$ and $12-3=9$ are not prime. It works with $5$:`), r`$$5+7=12$$`),
        s(t('Der ggT', 'El MCD', 'The HCF'), t(r`Eine Primzahl hat nur die Teiler $1$ und sich selbst. Zwei verschiedene haben nur die $1$ gemeinsam.`, r`Un primo solo tiene como divisores el $1$ y él mismo. Dos primos distintos solo tienen en común el $1$.`, r`A prime has only the factors $1$ and itself. Two different primes have only $1$ in common.`)),
      ] },
  ],
};
