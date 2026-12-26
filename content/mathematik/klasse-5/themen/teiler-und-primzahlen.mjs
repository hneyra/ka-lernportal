import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const alle = (a, b, p) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);
const teiler = (n) => alle(1, n, (x) => n % x === 0);
const prim = (n) => teiler(n).length === 2;
const ggt = (a, b) => teiler(a).filter((x) => b % x === 0).at(-1);
const kgv = (a, b) => alle(1, a * b, (x) => x % a === 0 && x % b === 0)[0];
const faktoren = (n) => { const l = []; for (let p = 2; n > 1; p++) while (n % p === 0) { l.push(p); n /= p; } return l; };

export default {
  id: 'teiler-und-primzahlen', reihe: 70, bereich: 'teiler', farbe: 'petrol', vorher: ['schriftlich-rechnen', 'klasse-4/teiler-und-vielfache'],
  slug: t('teiler-und-primzahlen', 'divisores-y-primos', 'factors-and-primes'),
  titel: t('Teiler, Vielfache und Primzahlen', 'Divisores, múltiplos y números primos', 'Factors, multiples and primes'),
  kurz: t(
    'Teiler finden, Regeln für 2, 3, 5, 9 und 10 nutzen, Primzahlen erkennen und Zahlen in Primfaktoren zerlegen.',
    'Hallar divisores, usar las reglas del 2, 3, 5, 9 y 10, reconocer primos y descomponer en factores primos.',
    'Finding factors, using the rules for 2, 3, 5, 9 and 10, spotting primes, and splitting numbers into prime factors.',
  ),
  suche: t(
    'Teiler Vielfache Teilermenge Teilbarkeit Teilbarkeitsregeln Quersumme Primzahl Primfaktoren Primfaktorzerlegung größter gemeinsamer Teiler ggT kleinstes gemeinsames Vielfaches kgV',
    'divisores múltiplos conjunto de divisores divisibilidad reglas suma de cifras número primo factores primos descomposición máximo común divisor MCD mínimo común múltiplo mcm',
    'factors multiples divisibility rules digit sum prime number prime factors factorisation highest common factor HCF lowest common multiple LCM',
  ),
  merke: [
    { titel: t('Teiler und Vielfaches', 'Divisor y múltiplo', 'Factor and multiple'), text: [
      t(r`$3\mal8=24$. Darum ist $3$ ein **Teiler** von $24$, und $24$ ist ein **Vielfaches** von $3$. Teiler sind höchstens so groß wie die Zahl. Vielfache gehen immer weiter: $3$, $6$, $9$, $12$ …`, r`$3\mal8=24$. Por eso $3$ es **divisor** de $24$, y $24$ es **múltiplo** de $3$. Un divisor nunca es mayor que el número. Los múltiplos no se acaban: $3$, $6$, $9$, $12$…`, r`$3\mal8=24$. So $3$ is a **factor** of $24$, and $24$ is a **multiple** of $3$. A factor is never larger than the number. Multiples go on forever: $3$, $6$, $9$, $12$ …`),
    ] },
    { titel: t('Alle Teiler finden', 'Encontrar todos los divisores', 'Finding all the factors'), text: [
      t(r`Such Paare, die malgenommen die Zahl ergeben. Für $20$:`, r`Busca parejas que multiplicadas den el número. Para $20$:`, r`Look for pairs that multiply to make the number. For $20$:`),
      { tabelle: [['$1$', '$2$', '$4$'], ['$20$', '$10$', '$5$']] },
      t(r`$3$ klappt nicht. Bei $5$ wiederholen sich die Paare, dann bist du fertig. Man schreibt $T_{20}=\{1;\,2;\,4;\,5;\,10;\,20\}$.`, r`Con $3$ no funciona. En $5$ las parejas se repiten: terminaste. Se escribe $T_{20}=\{1;\,2;\,4;\,5;\,10;\,20\}$.`, r`$3$ does not work. At $5$ the pairs repeat, so you are finished. We write $T_{20}=\{1;\,2;\,4;\,5;\,10;\,20\}$.`),
    ] },
    { titel: t('Regeln zum Schnellprüfen', 'Reglas para revisar rápido', 'Rules for a quick check'), text: [
      { tabelle: [[t('teilbar durch', 'divisible entre', 'divisible by'), t('wenn …', 'si…', 'if …')],
        ['$2$', t(r`die letzte Ziffer gerade ist`, r`la última cifra es par`, r`the last digit is even`)],
        ['$5$', t(r`sie auf $0$ oder $5$ endet`, r`termina en $0$ o $5$`, r`it ends in $0$ or $5$`)],
        ['$10$', t(r`sie auf $0$ endet`, r`termina en $0$`, r`it ends in $0$`)],
        ['$3$', t(r`die Quersumme durch $3$ teilbar ist`, r`la suma de sus cifras es divisible entre $3$`, r`the digit sum is divisible by $3$`)],
        ['$9$', t(r`die Quersumme durch $9$ teilbar ist`, r`la suma de sus cifras es divisible entre $9$`, r`the digit sum is divisible by $9$`)]] },
      t(r`Die **Quersumme** ist die Summe der Ziffern. Bei $738$ ist sie $7+3+8=18$. Also ist $738$ durch $9$ teilbar.`, r`Para $738$, la **suma de las cifras** es $7+3+8=18$. Entonces $738$ es divisible entre $9$.`, r`The **digit sum** is what you get by adding the digits. For $738$ it is $7+3+8=18$. So $738$ is divisible by $9$.`),
    ] },
    { titel: t('Primzahlen', 'Números primos', 'Prime numbers'), text: [
      t(r`Eine **Primzahl** hat genau zwei Teiler: $1$ und sich selbst. Die ersten sind $2$, $3$, $5$, $7$, $11$, $13$, $17$ und $19$.`, r`Un **número primo** tiene exactamente dos divisores: $1$ y él mismo. Los primeros son $2$, $3$, $5$, $7$, $11$, $13$, $17$ y $19$.`, r`A **prime number** has exactly two factors: $1$ and itself. The first ones are $2$, $3$, $5$, $7$, $11$, $13$, $17$ and $19$.`),
      t(r`Jede andere Zahl ab $4$ kannst du aus Primzahlen zusammenbauen. Teile immer wieder durch eine Primzahl, bis $1$ übrig bleibt:`, r`Todos los demás números desde $4$ se construyen con primos. Divide una y otra vez entre un primo hasta que quede $1$:`, r`Every other number from $4$ on can be built from primes. Keep dividing by a prime until $1$ is left:`),
      { tabelle: [[t('Zahl', 'Número', 'Number'), t('geteilt durch', 'entre', 'divided by')], ['$220$', '$2$'], ['$110$', '$2$'], ['$55$', '$5$'], ['$11$', '$11$'], ['$1$', '']] },
      r`$$220=2\mal2\mal5\mal11$$`, r`$$220=2^2\mal5\mal11$$`,
    ] },
    { titel: t('Gemeinsame Teiler und Vielfache', 'Divisores y múltiplos comunes', 'Common factors and multiples'), text: [
      t(r`$8$ hat die Teiler $1$, $2$, $4$, $8$. $20$ hat die Teiler $1$, $2$, $4$, $5$, $10$, $20$. Der **größte gemeinsame Teiler** ist $4$: $\text{ggT}(8;\,20)=4$.`, r`Los divisores de $8$ son $1$, $2$, $4$, $8$. Los de $20$ son $1$, $2$, $4$, $5$, $10$, $20$. El **máximo común divisor** es $4$: $\text{MCD}(8;\,20)=4$.`, r`The factors of $8$ are $1$, $2$, $4$, $8$. The factors of $20$ are $1$, $2$, $4$, $5$, $10$, $20$. The **highest common factor** is $4$: $\text{HCF}(8;\,20)=4$.`),
      t(r`Vielfache von $8$: $8$, $16$, $24$, $32$, $40$ … Vielfache von $20$: $20$, $40$ … Das **kleinste gemeinsame Vielfache** ist $40$: $\text{kgV}(8;\,20)=40$.`, r`Múltiplos de $8$: $8$, $16$, $24$, $32$, $40$… Múltiplos de $20$: $20$, $40$… El **mínimo común múltiplo** es $40$: $\text{mcm}(8;\,20)=40$.`, r`Multiples of $8$: $8$, $16$, $24$, $32$, $40$ … Multiples of $20$: $20$, $40$ … The **lowest common multiple** is $40$: $\text{LCM}(8;\,20)=40$.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Aus $40$ roten und $56$ blauen Perlen werden Armbänder. Alle sollen gleich aussehen, und keine Perle bleibt übrig. Wie viele Armbänder sind höchstens möglich?`, r`Con $40$ cuentas rojas y $56$ azules se hacen pulseras. Todas deben ser iguales y no debe sobrar ninguna cuenta. ¿Cuántas pulseras se pueden hacer como máximo?`, r`$40$ red and $56$ blue beads are made into bracelets. All the bracelets must look the same, and no bead is left over. What is the greatest possible number of bracelets?`)],
    schritte: [
      s(t('Teiler von 40', 'Divisores de 40', 'Factors of 40'), t(r`$1$, $2$, $4$, $5$, $8$, $10$, $20$, $40$`, r`$1$, $2$, $4$, $5$, $8$, $10$, $20$, $40$`, r`$1$, $2$, $4$, $5$, $8$, $10$, $20$, $40$`)),
      s(t('Teiler von 56', 'Divisores de 56', 'Factors of 56'), t(r`$1$, $2$, $4$, $7$, $8$, $14$, $28$, $56$`, r`$1$, $2$, $4$, $7$, $8$, $14$, $28$, $56$`, r`$1$, $2$, $4$, $7$, $8$, $14$, $28$, $56$`)),
      s(t('Der größte gemeinsame', 'El mayor en común', 'The highest one in both'), t(r`Das ist $8$. In jedes Armband kommen:`, r`Es $8$. En cada pulsera van:`, r`That is $8$. Each bracelet gets:`), r`$$40\geteilt8=5\qquad 56\geteilt8=7$$`),
    ],
    antwort: t(r`Es sind höchstens $8$ Armbänder, jedes mit $5$ roten und $7$ blauen Perlen.`, r`Son $8$ pulseras como máximo, cada una con $5$ cuentas rojas y $7$ azules.`, r`At most $8$ bracelets, each with $5$ red and $7$ blue beads.`),
  },
  fehler: [
    { titel: t('Teiler und Vielfaches vertauscht', 'Confundir divisor y múltiplo', 'Mixing up factor and multiple'), text: [t(r`$5$ ist ein Teiler von $15$. $15$ ist ein Vielfaches von $5$, nicht umgekehrt. Merke dir: Teiler sind klein, Vielfache sind viel.`, r`$5$ es divisor de $15$. $15$ es múltiplo de $5$, no al revés. Recuerda: los divisores son chicos; los múltiplos, grandes.`, r`$5$ is a factor of $15$. $15$ is a multiple of $5$, not the other way round. Remember: factors are few, multiples are many.`)] },
    { titel: t('Die 1 ist keine Primzahl', 'El 1 no es primo', '1 is not a prime'), text: [t(r`Die $1$ hat nur einen Teiler. Eine Primzahl braucht genau zwei. Die kleinste Primzahl ist also $2$. Sie ist auch die einzige gerade.`, r`El $1$ tiene un solo divisor. Un primo necesita exactamente dos. Por eso el menor primo es $2$. También es el único par.`, r`$1$ has only one factor. A prime needs exactly two. So the smallest prime is $2$. It is also the only even one.`)] },
    { titel: t('Sieht aus wie eine Primzahl', 'Parece primo', 'It looks like a prime'), text: [t(r`$57$ sieht aus wie eine Primzahl. Die Quersumme ist aber $12$, also ist die Zahl durch $3$ teilbar: $57=3\mal19$. Auch $91=7\mal13$ täuscht viele.`, r`$57$ parece primo. Pero sus cifras suman $12$; entonces es divisible entre $3$: $57=3\mal19$. También $91=7\mal13$ engaña a muchos.`, r`$57$ looks like a prime. But its digit sum is $12$, so it is divisible by $3$: $57=3\mal19$. $91=7\mal13$ also fools many people.`)] },
  ],
  aufgaben: [
    { id: 'kreistanz', niveau: 1, punkte: 5, rechner: false,
      titel: t('Tanzen im Kreis', 'Bailar en ronda', 'Dancing in circles'),
      aufgabe: [t(r`$36$ Kinder tanzen in Kreisen. Alle Kreise sind gleich groß, und niemand bleibt übrig.`, r`$36$ niños bailan en rondas. Todas las rondas son del mismo tamaño y nadie queda fuera.`, r`$36$ children dance in circles. All the circles are the same size, and nobody is left out.`)],
      felder: [
        zahl(t(r`In jedem Kreis sind $9$ Kinder. Wie viele Kreise gibt es?`, r`En cada ronda hay $9$ niños. ¿Cuántas rondas hay?`, r`There are $9$ children in each circle. How many circles are there?`), 4, () => alle(1, 36, (x) => 9 * x === 36)[0], { fallen: [[27, t('Hier wird geteilt, nicht abgezogen.', 'Aquí se divide, no se resta.', 'You divide here, you do not subtract.'), () => 36 - 9]] }),
        wahl(t('Welche Kreisgröße geht nicht?', '¿Qué tamaño de ronda no es posible?', 'Which circle size does not work?'), ['$4$', '$6$', '$8$', '$12$'], 2, () => [4, 6, 8, 12].findIndex((x) => 36 % x), { warum: [t(r`Das geht auf: $4\mal9=36$.`, r`Sí es posible: $4\mal9=36$.`, r`That works: $4\mal9=36$.`), t(r`Das geht auf: $6\mal6=36$.`, r`Sí es posible: $6\mal6=36$.`, r`That works: $6\mal6=36$.`), null, t(r`Das geht auf: $12\mal3=36$.`, r`Sí es posible: $12\mal3=36$.`, r`That works: $12\mal3=36$.`)] }),
        zahl(t(r`Wie viele Teiler hat $36$?`, r`¿Cuántos divisores tiene $36$?`, r`How many factors does $36$ have?`), 9, () => teiler(36).length, { fallen: [[10, t(r`Bei $6\mal6$ zählt die $6$ nur einmal.`, r`En $6\mal6$, el $6$ cuenta una sola vez.`, r`In $6\mal6$, the $6$ only counts once.`)], [7, t(r`Auch $1$ und $36$ sind Teiler.`, r`$1$ y $36$ también son divisores.`, r`$1$ and $36$ are factors too.`), () => teiler(36).length - 2]] }),
        zahl(t(r`In einem Kreis sollen mindestens $4$ Kinder sein, und es soll mindestens $2$ Kreise geben. Wie viele Möglichkeiten bleiben?`, r`En cada ronda debe haber al menos $4$ niños, y debe haber al menos $2$ rondas. ¿Cuántas posibilidades quedan?`, r`Each circle must have at least $4$ children, and there must be at least $2$ circles. How many possibilities are left?`), 5, () => teiler(36).filter((x) => x >= 4 && 36 / x >= 2).length, { fallen: [[6, t(r`Ein einziger Kreis mit $36$ Kindern zählt nicht.`, r`Una sola ronda de $36$ niños no cuenta.`, r`A single circle with $36$ children does not count.`), () => teiler(36).filter((x) => x >= 4).length]] }),
      ],
      tipp: t(r`Schreib die Teilerpaare von $36$ auf.`, r`Escribe las parejas de divisores de $36$.`, r`Write down the factor pairs of $36$.`),
      schritte: [
        s(t('Neunerkreise', 'Rondas de nueve', 'Circles of nine'), r`$$36\geteilt9=4$$`),
        s(t('Teilerpaare', 'Parejas de divisores', 'Factor pairs'), t(r`$1$ und $36$, $2$ und $18$, $3$ und $12$, $4$ und $9$, $6$ und $6$. Das sind $9$ Teiler. Die $8$ ist nicht dabei.`, r`$1$ y $36$, $2$ y $18$, $3$ y $12$, $4$ y $9$, $6$ y $6$. Son $9$ divisores. El $8$ no aparece.`, r`$1$ and $36$, $2$ and $18$, $3$ and $12$, $4$ and $9$, $6$ and $6$. That is $9$ factors. $8$ is not one of them.`)),
        s(t('Mit Bedingungen', 'Con condiciones', 'With conditions'), t(r`Es passen $4$, $6$, $9$, $12$ und $18$ Kinder pro Kreis. Das sind $5$ Möglichkeiten.`, r`Sirven rondas de $4$, $6$, $9$, $12$ y $18$ niños. Son $5$ posibilidades.`, r`Circles of $4$, $6$, $9$, $12$ and $18$ children work. That is $5$ possibilities.`)),
      ] },
    { id: 'lose', niveau: 1, punkte: 5, rechner: false,
      titel: t('Gewinn oder Niete?', '¿Premio o nada?', 'Prize or no prize?'),
      aufgabe: [t(r`Auf fünf Losen stehen die Nummern $135$, $198$, $260$, $333$ und $405$. Eine Nummer gewinnt einen Ball, wenn sie durch $5$ teilbar ist. Sie gewinnt ein Buch, wenn sie durch $9$ teilbar ist.`, r`Cinco boletos llevan los números $135$, $198$, $260$, $333$ y $405$. Un número gana una pelota si es divisible entre $5$. Gana un libro si es divisible entre $9$.`, r`Five tickets have the numbers $135$, $198$, $260$, $333$ and $405$. A number wins a ball if it is divisible by $5$. It wins a book if it is divisible by $9$.`)],
      felder: [
        zahl(t('Wie viele Lose gewinnen einen Ball?', '¿Cuántos boletos ganan una pelota?', 'How many tickets win a ball?'), 3, () => [135, 198, 260, 333, 405].filter((x) => x % 5 === 0).length, { fallen: [[2, t(r`Auch die $0$ am Ende zählt.`, r`También cuenta el $0$ al final.`, r`A $0$ at the end counts too.`), () => [135, 198, 260, 333, 405].filter((x) => x % 10 === 5).length]] }),
        zahl(t('Wie viele Lose gewinnen ein Buch?', '¿Cuántos boletos ganan un libro?', 'How many tickets win a book?'), 4, () => [135, 198, 260, 333, 405].filter((x) => x % 9 === 0).length, { fallen: [[0, t('Bei der 9 zählt die Quersumme, nicht die letzte Ziffer.', 'Para el 9 cuenta la suma de las cifras, no la última cifra.', 'For 9, the digit sum counts, not the last digit.')]] }),
        zahl(t('Wie viele Lose gewinnen beides?', '¿Cuántos boletos ganan las dos cosas?', 'How many tickets win both?'), 2, () => [135, 198, 260, 333, 405].filter((x) => x % 5 === 0 && x % 9 === 0).length, { fallen: [[7, t('Such die Lose, die in beiden Listen stehen.', 'Busca los boletos que están en las dos listas.', 'Look for the tickets that are in both lists.'), () => 3 + 4]] }),
        zahl(t(r`Welche ist die erste Nummer nach $500$, die beides gewinnt?`, r`¿Cuál es el primer número después de $500$ que gana las dos cosas?`, r`Which is the first number after $500$ that wins both?`), 540, () => alle(501, 999, (x) => x % 45 === 0)[0], { fallen: [[504, t(r`$504$ ist nur durch $9$ teilbar, nicht durch $5$.`, r`$504$ solo es divisible entre $9$, no entre $5$.`, r`$504$ is only divisible by $9$, not by $5$.`), () => alle(501, 999, (x) => x % 9 === 0)[0]]] }),
      ],
      tipp: t('Für den Ball schaust du auf die letzte Ziffer, für das Buch auf die Quersumme.', 'Para la pelota mira la última cifra; para el libro, la suma de las cifras.', 'For the ball, look at the last digit. For the book, look at the digit sum.'),
      schritte: [
        s(t('Bälle', 'Pelotas', 'Balls'), t(r`$135$, $260$ und $405$ enden auf $0$ oder $5$. Das sind $3$ Lose.`, r`$135$, $260$ y $405$ terminan en $0$ o $5$. Son $3$ boletos.`, r`$135$, $260$ and $405$ end in $0$ or $5$. That is $3$ tickets.`)),
        s(t('Bücher', 'Libros', 'Books'), t(r`Die Quersummen sind der Reihe nach $9$, $18$, $8$, $9$ und $9$. Nur $260$ gewinnt kein Buch. Das sind $4$ Lose.`, r`Las cifras suman, en orden, $9$, $18$, $8$, $9$ y $9$. Solo $260$ no gana libro. Son $4$ boletos.`, r`The digit sums are, in order, $9$, $18$, $8$, $9$ and $9$. Only $260$ does not win a book. That is $4$ tickets.`)),
        s(t('Beides', 'Las dos cosas', 'Both'), t(r`In beiden Listen stehen $135$ und $405$, also $2$ Lose.`, r`En las dos listas están $135$ y $405$: $2$ boletos.`, r`$135$ and $405$ are in both lists, so $2$ tickets.`)),
        s(t('Nach 500', 'Después de 500', 'After 500'), t(r`Durch $9$ teilbar sind $504$, $513$, $522$, $531$, $540$. Erst $540$ endet auf $0$ oder $5$.`, r`Divisibles entre $9$ son $504$, $513$, $522$, $531$, $540$. El primero que termina en $0$ o $5$ es $540$.`, r`$504$, $513$, $522$, $531$, $540$ are divisible by $9$. $540$ is the first that ends in $0$ or $5$.`)),
      ] },
    { id: 'prim-oder-nicht', niveau: 2, punkte: 5, rechner: false,
      titel: t('Prim oder nicht prim?', '¿Primo o no?', 'Prime or not?'),
      aufgabe: [t(r`Bei Zahlen bis $100$ genügt es, $2$, $3$, $5$ und $7$ als Teiler zu prüfen.`, r`Para números hasta $100$ basta con probar los divisores $2$, $3$, $5$ y $7$.`, r`For numbers up to $100$ it is enough to test $2$, $3$, $5$ and $7$ as factors.`)],
      felder: [
        zahl(t(r`Zwischen $50$ und $60$ liegen zwei Primzahlen. Wie heißt die kleinere?`, r`Entre $50$ y $60$ hay dos primos. ¿Cuál es el menor?`, r`There are two primes between $50$ and $60$. Which is the smaller one?`), 53, () => alle(50, 60, prim)[0], { fallen: [[51, t(r`Die Quersumme von $51$ ist $6$.`, r`Las cifras de $51$ suman $6$.`, r`The digit sum of $51$ is $6$.`), () => 3 * 17]] }),
        zahl(t('Und die größere?', '¿Y el mayor?', 'And the larger one?'), 59, () => alle(50, 60, prim).at(-1), { fallen: [[57, t(r`Die Quersumme von $57$ ist $12$.`, r`Las cifras de $57$ suman $12$.`, r`The digit sum of $57$ is $12$.`), () => 3 * 19]] }),
        zahl(t(r`Welche ist die erste Primzahl nach $90$?`, r`¿Cuál es el primer primo después de $90$?`, r`Which is the first prime after $90$?`), 97, () => alle(91, 200, prim)[0], { fallen: [[91, t(r`$91=7\mal13$`, r`$91=7\mal13$`, r`$91=7\mal13$`), () => 7 * 13], [93, t(r`$93=3\mal31$`, r`$93=3\mal31$`, r`$93=3\mal31$`), () => 3 * 31]] }),
        wahl(t('Zwei Primzahlen, die beide größer als 2 sind, werden addiert. Wie ist die Summe?', 'Se suman dos primos, los dos mayores que 2. ¿Cómo es la suma?', 'Two primes, both greater than 2, are added. What is the sum like?'), [t('immer gerade', 'siempre par', 'always even'), t('immer ungerade', 'siempre impar', 'always odd'), t('immer eine Primzahl', 'siempre un primo', 'always a prime')], 0, () => { const p = alle(3, 60, prim), l = p.flatMap((a) => p.map((b) => a + b)); return [(x) => x % 2 === 0, (x) => x % 2 === 1, prim].findIndex((f) => l.every(f)); }, { warum: [null, t(r`Probier es aus: $5+7=12$.`, r`Pruébalo: $5+7=12$.`, r`Try it: $5+7=12$.`), t(r`$5+7=12$ ist keine Primzahl.`, r`$5+7=12$ no es primo.`, r`$5+7=12$ is not a prime.`)] }),
      ],
      tipp: t(r`Streiche zuerst die geraden Zahlen und die mit einer $5$ am Ende.`, r`Tacha primero los pares y los que terminan en $5$.`, r`First cross out the even numbers and those ending in $5$.`),
      schritte: [
        s(t('Zwischen 50 und 60', 'Entre 50 y 60', 'Between 50 and 60'), t(r`Nach dem Streichen bleiben $51$, $53$, $57$ und $59$. $51=3\mal17$ und $57=3\mal19$ fallen weg. Es bleiben $53$ und $59$.`, r`Después de tachar quedan $51$, $53$, $57$ y $59$. $51=3\mal17$ y $57=3\mal19$ se van. Quedan $53$ y $59$.`, r`After crossing out, $51$, $53$, $57$ and $59$ are left. $51=3\mal17$ and $57=3\mal19$ go too. That leaves $53$ and $59$.`)),
        s(t('Nach 90', 'Después de 90', 'After 90'), t(r`$91=7\mal13$, $93=3\mal31$, $95=5\mal19$. Die $97$ ist durch $2$, $3$, $5$ und $7$ nicht teilbar.`, r`$91=7\mal13$, $93=3\mal31$, $95=5\mal19$. El $97$ no es divisible entre $2$, $3$, $5$ ni $7$.`, r`$91=7\mal13$, $93=3\mal31$, $95=5\mal19$. $97$ is not divisible by $2$, $3$, $5$ or $7$.`)),
        s(t('Zwei Primzahlen addieren', 'Sumar dos primos', 'Adding two primes'), t('Außer der 2 sind alle Primzahlen ungerade. Ungerade plus ungerade ist gerade.', 'Menos el 2, todos los primos son impares. Impar más impar es par.', 'Apart from 2, all primes are odd. Odd plus odd is even.')),
      ] },
    { id: 'zerlegen', niveau: 2, punkte: 5, rechner: false,
      titel: t('Zahlen zerlegen und bauen', 'Descomponer y armar números', 'Splitting and building numbers'),
      aufgabe: [t(r`Teile immer wieder durch Primzahlen, bis $1$ übrig bleibt.`, r`Divide una y otra vez entre primos hasta que quede $1$.`, r`Keep dividing by primes until $1$ is left.`)],
      felder: [
        wahl(t(r`Welche Zerlegung von $150$ in Primfaktoren stimmt?`, r`¿Cuál es la descomposición de $150$ en factores primos?`, r`Which is the prime factorisation of $150$?`), [r`$10\mal15$`, r`$2\mal3\mal5^2$`, r`$2\mal3\mal5$`, r`$2\mal75$`], 1, () => [[10, 15], [2, 3, 5, 5], [2, 3, 5], [2, 75]].findIndex((l) => l.join() === faktoren(150).join()), { warum: [t(r`$10$ und $15$ sind keine Primzahlen.`, r`$10$ y $15$ no son primos.`, r`$10$ and $15$ are not primes.`), null, t(r`Das ergibt nur $30$.`, r`Eso da solo $30$.`, r`That only makes $30$.`), t(r`$75$ kannst du noch zerlegen.`, r`$75$ todavía se puede descomponer.`, r`You can still split $75$.`)] }),
        zahl(t(r`Welche Zahl ist $2^3\mal7$?`, r`¿Qué número es $2^3\mal7$?`, r`Which number is $2^3\mal7$?`), 56, () => alle(1, 100, (x) => faktoren(x).join() === '2,2,2,7')[0], { fallen: [[42, t(r`$2^3$ ist $8$, nicht $6$.`, r`$2^3$ es $8$, no $6$.`, r`$2^3$ is $8$, not $6$.`), () => 2 * 3 * 7]] }),
        zahl(t(r`Zerlege $162$. Wie oft kommt die $3$ als Primfaktor vor?`, r`Descompón $162$. ¿Cuántas veces aparece el $3$ como factor primo?`, r`Split $162$. How many times does $3$ appear as a prime factor?`), 4, () => faktoren(162).filter((x) => x === 3).length, { fallen: [[2, t(r`$9$ ist keine Primzahl. Zerlege weiter.`, r`$9$ no es primo. Sigue descomponiendo.`, r`$9$ is not a prime. Keep splitting.`)]] }),
      ],
      tipp: t(r`Beginne mit der $2$. Geht sie nicht mehr, nimm die $3$, dann die $5$.`, r`Empieza con el $2$. Cuando ya no se pueda, toma el $3$ y luego el $5$.`, r`Start with $2$. When it no longer works, take $3$, then $5$.`),
      schritte: [
        s('150', r`$$150=2\mal75=2\mal3\mal25$$`, r`$$150=2\mal3\mal5\mal5$$`, r`$$150=2\mal3\mal5^2$$`),
        s(t('Zusammenbauen', 'Armar', 'Build it'), r`$$2^3\mal7=8\mal7=56$$`),
        s('162', r`$$162=2\mal81=2\mal9\mal9$$`, t(r`Jede $9$ ist $3\mal3$. Also $162=2\mal3\mal3\mal3\mal3$. Die $3$ kommt $4$-mal vor.`, r`Cada $9$ es $3\mal3$. Entonces $162=2\mal3\mal3\mal3\mal3$. El $3$ aparece $4$ veces.`, r`Each $9$ is $3\mal3$. So $162=2\mal3\mal3\mal3\mal3$. $3$ appears $4$ times.`)),
      ] },
    { id: 'zahnraeder', niveau: 3, punkte: 5, rechner: false,
      titel: t('Zwei Zahnräder', 'Dos engranajes', 'Two gear wheels'),
      aufgabe: [t(r`Ein kleines Zahnrad hat $12$ Zähne, ein großes $18$. Sie greifen ineinander. Auf beiden ist ein roter Punkt. Am Anfang berühren sich die Punkte.`, r`Un engranaje pequeño tiene $12$ dientes y uno grande, $18$. Encajan uno en el otro. Cada uno tiene un punto rojo. Al principio, los puntos se tocan.`, r`A small gear wheel has $12$ teeth, a large one has $18$. They fit into each other. Each has a red dot. At the start the dots touch.`)],
      felder: [
        zahl(t('Nach wie vielen Zähnen berühren sich die Punkte zum ersten Mal wieder?', '¿Después de cuántos dientes se tocan los puntos por primera vez otra vez?', 'After how many teeth do the dots touch again for the first time?'), 36, () => kgv(12, 18), { fallen: [[6, t(r`Das ist der größte gemeinsame Teiler. Such ein gemeinsames Vielfaches.`, r`Ese es el máximo común divisor. Busca un múltiplo común.`, r`That is the highest common factor. Look for a common multiple.`), () => ggt(12, 18)], [216, t('Das ist ein gemeinsames Vielfaches, aber nicht das erste.', 'Es un múltiplo común, pero no el primero.', 'That is a common multiple, but not the first one.'), () => 12 * 18]] }),
        zahl(t('Wie oft hat sich das kleine Rad bis dahin gedreht?', '¿Cuántas vueltas dio hasta entonces el engranaje pequeño?', 'How many turns has the small wheel made by then?'), 3, () => kgv(12, 18) / 12, { fallen: [[2, t('So oft dreht sich das große Rad.', 'Esas son las vueltas del grande.', 'That is how many turns the large wheel makes.'), () => 36 / 18]] }),
        zahl(t(r`Jetzt kommt statt des großen Rades eines mit $20$ Zähnen. Wie oft dreht sich das kleine Rad, bis sich die Punkte wieder berühren?`, r`Ahora se cambia el engranaje grande por uno de $20$ dientes. ¿Cuántas vueltas da el pequeño hasta que los puntos se tocan de nuevo?`, r`Now the large wheel is replaced by one with $20$ teeth. How many turns does the small wheel make before the dots touch again?`), 5, () => kgv(12, 20) / 12, { fallen: [[60, t('So viele Zähne sind es. Gefragt sind die Drehungen.', 'Esos son los dientes. Se preguntan las vueltas.', 'That is the number of teeth. The question is about turns.'), () => kgv(12, 20)], [3, t('So oft dreht sich das andere Rad.', 'Esas son las vueltas del otro.', 'That is how many turns the other wheel makes.'), () => kgv(12, 20) / 20]] }),
      ],
      tipp: t(r`Schreib Vielfache von $12$ und von $18$ auf.`, r`Escribe múltiplos de $12$ y de $18$.`, r`Write down multiples of $12$ and of $18$.`),
      schritte: [
        s(t('Vielfache', 'Múltiplos', 'Multiples'), t(r`Von $12$: $12$, $24$, $36$ … Von $18$: $18$, $36$ … Das erste gemeinsame ist $36$.`, r`De $12$: $12$, $24$, $36$… De $18$: $18$, $36$… El primero en común es $36$.`, r`Of $12$: $12$, $24$, $36$ … Of $18$: $18$, $36$ … The first one in both is $36$.`)),
        s(t('Drehungen', 'Vueltas', 'Turns'), r`$$36\geteilt12=3$$`),
        s(t('Mit 20 Zähnen', 'Con 20 dientes', 'With 20 teeth'), t(r`Von $20$: $20$, $40$, $60$. Die $60$ ist auch ein Vielfaches von $12$.`, r`De $20$: $20$, $40$, $60$. El $60$ también es múltiplo de $12$.`, r`Of $20$: $20$, $40$, $60$. $60$ is also a multiple of $12$.`), r`$$60\geteilt12=5$$`),
      ] },
    { id: 'behauptungen', niveau: 3, punkte: 5, rechner: false,
      titel: t('Stimmt immer, stimmt nie?', '¿Siempre o nunca?', 'Always or never true?'),
      aufgabe: [t('Ein Beispiel zeigt, dass eine Behauptung falsch ist. Dass sie immer stimmt, musst du begründen.', 'Un solo ejemplo muestra que una afirmación es falsa. Que siempre es cierta, hay que explicarlo.', 'One example is enough to show that a claim is false. If it is always true, you have to explain why.')],
      felder: [
        wahl(t('Welche Behauptung stimmt immer?', '¿Qué afirmación es siempre cierta?', 'Which claim is always true?'), [
          t(r`Was durch $3$ teilbar ist, ist auch durch $9$ teilbar.`, r`Lo que es divisible entre $3$ también lo es entre $9$.`, r`What is divisible by $3$ is also divisible by $9$.`),
          t(r`Was durch $9$ teilbar ist, ist auch durch $3$ teilbar.`, r`Lo que es divisible entre $9$ también lo es entre $3$.`, r`What is divisible by $9$ is also divisible by $3$.`),
          t(r`Was durch $5$ teilbar ist, ist auch durch $10$ teilbar.`, r`Lo que es divisible entre $5$ también lo es entre $10$.`, r`What is divisible by $5$ is also divisible by $10$.`)], 1, () => [[3, 9], [9, 3], [5, 10]].findIndex(([a, b]) => alle(1, 500, (x) => x % a === 0).every((x) => x % b === 0)), { warum: [t(r`Ein Gegenbeispiel ist $12$.`, r`Un contraejemplo es $12$.`, r`$12$ is a counterexample.`), null, t(r`Ein Gegenbeispiel ist $15$.`, r`Un contraejemplo es $15$.`, r`$15$ is a counterexample.`)] }),
        zahl(t(r`Es gibt Zahlen mit genau drei Teilern. Die $4$ ist so eine: $1$, $2$, $4$. Welche liegt zwischen $20$ und $40$?`, r`Hay números con exactamente tres divisores. El $4$ es uno: $1$, $2$, $4$. ¿Cuál hay entre $20$ y $40$?`, r`Some numbers have exactly three factors. $4$ is one of them: $1$, $2$, $4$. Which one lies between $20$ and $40$?`), 25, () => alle(20, 40, (x) => teiler(x).length === 3)[0], { fallen: [[36, t(r`$36$ ist eine Quadratzahl, hat aber viele Teiler.`, r`$36$ es un cuadrado, pero tiene muchos divisores.`, r`$36$ is a square number, but it has many factors.`), () => 6 * 6]] }),
        zahl(t(r`Welche ist die kleinste Zahl, die durch $2$, $3$, $4$, $5$ und $6$ teilbar ist? Die $0$ zählt nicht.`, r`¿Cuál es el menor número divisible entre $2$, $3$, $4$, $5$ y $6$? El $0$ no cuenta.`, r`What is the smallest number that is divisible by $2$, $3$, $4$, $5$ and $6$? $0$ does not count.`), 60, () => alle(1, 720, (x) => [2, 3, 4, 5, 6].every((y) => x % y === 0))[0], { fallen: [[720, t('Das geht, ist aber viel zu groß.', 'Sirve, pero es demasiado grande.', 'That works, but it is far too big.'), () => 2 * 3 * 4 * 5 * 6], [30, t(r`$30$ ist nicht durch $4$ teilbar.`, r`$30$ no es divisible entre $4$.`, r`$30$ is not divisible by $4$.`), () => 5 * 6]] }),
      ],
      tipp: t(r`Für die letzte Frage: Geh die Vielfachen von $5$ und $6$ durch, also $30$, $60$ …`, r`Para la última pregunta: recorre los múltiplos de $5$ y $6$, o sea, $30$, $60$…`, r`For the last question, go through the multiples of $5$ and $6$: $30$, $60$ …`),
      schritte: [
        s(t('Die Behauptung', 'La afirmación', 'The claim'), t(r`$9$ ist $3\mal3$. In jedem Vielfachen von $9$ steckt also auch die $3$.`, r`$9$ es $3\mal3$. En todo múltiplo de $9$ está también el $3$.`, r`$9$ is $3\mal3$. So every multiple of $9$ also contains $3$.`)),
        s(t('Genau drei Teiler', 'Exactamente tres divisores', 'Exactly three factors'), t(r`Das klappt, wenn eine Primzahl mit sich selbst malgenommen wird. $5\mal5=25$ hat nur die Teiler $1$, $5$ und $25$.`, r`Funciona cuando un primo se multiplica por sí mismo. $5\mal5=25$ tiene solo los divisores $1$, $5$ y $25$.`, r`This works when a prime is multiplied by itself. $5\mal5=25$ only has the factors $1$, $5$ and $25$.`)),
        s(t('Durch alles teilbar', 'Divisible entre todos', 'Divisible by all of them'), t(r`Durch $5$ und $6$ teilbar sind $30$, $60$ … Die $30$ ist nicht durch $4$ teilbar, die $60$ schon.`, r`Divisibles entre $5$ y $6$ son $30$, $60$… El $30$ no es divisible entre $4$; el $60$ sí.`, r`$30$, $60$ … are divisible by $5$ and $6$. $30$ is not divisible by $4$, but $60$ is.`)),
      ] },
  ],
};
