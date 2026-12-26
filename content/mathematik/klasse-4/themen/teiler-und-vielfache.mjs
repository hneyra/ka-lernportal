import { t, r, s, zahl, menge, wahl, gitter, streifen, zahlengerade } from '../../../helfer.mjs';

const alle = (a, b, p) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);
const teiler = (n) => alle(1, n, (x) => n % x === 0);
const quersumme = (n) => [...String(n)].reduce((k, x) => k + Number(x), 0);
/** Typischer Fehler: um eins verzählt oder nur die eine Hälfte der Paare gezählt */
const haelfte = (n) => teiler(n).filter((x) => x * x <= n).length;

export default {
  id: 'teiler-und-vielfache', reihe: 70, bereich: 'knobeln', farbe: 'pink', vorher: ['schriftlich-dividieren'],
  slug: t('teiler-und-vielfache', 'divisores-y-multiplos', 'factors-and-multiples'),
  titel: t('Teiler und Vielfache', 'Divisores y múltiplos', 'Factors and multiples'),
  kurz: t(
    'Malreihen fortsetzen, alle Teiler einer Zahl finden und an den Ziffern sehen, was teilbar ist.',
    'Seguir las tablas, encontrar todos los divisores de un número y ver en las cifras por cuánto se divide.',
    'Continuing times tables, finding all the factors of a number and seeing from the digits what divides it.',
  ),
  suche: t(
    'Teiler Vielfache teilbar Teilbarkeit Malreihe Einmaleins Endziffer gerade ungerade Quersumme gemeinsames Vielfaches ohne Rest',
    'divisor múltiplo divisible divisibilidad tabla de multiplicar última cifra par impar suma de cifras múltiplo común sin resto',
    'factor multiple divisible divisibility times table last digit even odd digit sum common multiple no remainder',
  ),
  merke: [
    { titel: t('Vielfache: die Malreihe', 'Múltiplos: la tabla', 'Multiples: the times table'), text: [
      t(r`Die Zahlen der $4$er-Reihe heißen **Vielfache** von $4$. Auf dem Zahlenstrahl sind es gleich große Sprünge:`, r`Los números de la tabla del $4$ se llaman **múltiplos** de $4$. En la recta son saltos iguales:`, r`The numbers in the $4$ times table are called **multiples** of $4$. On the number line they are equal jumps:`),
      { figur: zahlengerade(0, 20, { schritt: 4, spruenge: [[0, 4], [4, 8], [8, 12], [12, 16], [16, 20]] }), alt: t('Zahlenstrahl von 0 bis 20 mit fünf Sprüngen, jeder um 4 weiter: 4, 8, 12, 16, 20.', 'Recta numérica de 0 a 20 con cinco saltos, cada uno de 4: 4, 8, 12, 16, 20.', 'Number line from 0 to 20 with five jumps of 4 each: 4, 8, 12, 16, 20.') },
      t('Die Reihe hört nie auf. Es gibt unendlich viele Vielfache.', 'La tabla no termina nunca. Hay infinitos múltiplos.', 'The table never stops. There are infinitely many multiples.'),
    ] },
    { titel: t('Teiler: ohne Rest teilen', 'Divisores: dividir sin resto', 'Factors: dividing with no remainder'), text: [
      t(r`$50\geteilt5=10$ geht ohne Rest auf. Also ist $50$ durch $5$ **teilbar**, und $5$ ist ein **Teiler** von $50$. Und $10$ ist auch einer. Teiler kommen als **Paare**:`, r`$50\geteilt5=10$ da justo, sin resto. Entonces $50$ es **divisible** entre $5$, y $5$ es un **divisor** de $50$. Y $10$ también. Los divisores vienen en **parejas**:`, r`$50\geteilt5=10$ works with no remainder. So $50$ **can be divided** by $5$, and $5$ is a **factor** of $50$. And so is $10$. Factors come in **pairs**:`),
      { figur: gitter(10, 5, 10, 5), alt: t('Rechteck aus 50 Kästchen: 5 Reihen mit je 10 Kästchen.', 'Rectángulo de 50 cuadritos: 5 filas de 10 cuadritos.', 'Rectangle made of 50 squares: 5 rows of 10 squares.') },
      r`$$1\mal50=50$$`, r`$$2\mal25=50$$`, r`$$5\mal10=50$$`,
      t(r`Die Teiler von $50$ sind $1$, $2$, $5$, $10$, $25$ und $50$.`, r`Los divisores de $50$ son $1$, $2$, $5$, $10$, $25$ y $50$.`, r`The factors of $50$ are $1$, $2$, $5$, $10$, $25$ and $50$.`),
    ] },
    { titel: t('Schau auf die letzte Ziffer', 'Mira la última cifra', 'Look at the last digit'), text: [
      { tabelle: [[t('teilbar', 'divisible', 'divisible'), t('letzte Ziffer', 'última cifra', 'last digit')], [t(r`durch $2$`, r`entre $2$`, r`by $2$`), t(r`$0$, $2$, $4$, $6$ oder $8$`, r`$0$, $2$, $4$, $6$ u $8$`, r`$0$, $2$, $4$, $6$ or $8$`)], [t(r`durch $5$`, r`entre $5$`, r`by $5$`), t(r`$0$ oder $5$`, r`$0$ o $5$`, r`$0$ or $5$`)], [t(r`durch $10$`, r`entre $10$`, r`by $10$`), r`$0$`]] },
    ] },
    { titel: t('Zähle die Ziffern zusammen', 'Suma las cifras', 'Add up the digits'), text: [
      t(r`Bei der $3$ hilft die letzte Ziffer nicht. Zähle alle Ziffern zusammen. Das ist die **Quersumme**. Ist sie in der $3$er-Reihe? Dann ist auch die Zahl durch $3$ teilbar. Beispiel $582$:`, r`Con el $3$ no ayuda la última cifra. Suma todas las cifras. ¿El resultado está en la tabla del $3$? Entonces el número también es divisible entre $3$. Ejemplo, $582$:`, r`For $3$ the last digit does not help. Add up all the digits. This is the **digit sum**. Is it in the $3$ times table? Then the number can be divided by $3$ too. For example, $582$:`),
      r`$$5+8+2=15$$`,
      t(r`$15$ ist in der $3$er-Reihe. Also ist $582$ durch $3$ teilbar.`, r`$15$ está en la tabla del $3$. Entonces $582$ es divisible entre $3$.`, r`$15$ is in the $3$ times table. So $582$ can be divided by $3$.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Finde alle Teiler von $32$.`, r`Encuentra todos los divisores de $32$.`, r`Find all the factors of $32$.`)],
    schritte: [
      s(t('Der Reihe nach probieren', 'Probar en orden', 'Try them in order'), r`$$1\mal32=32$$`, r`$$2\mal16=32$$`, r`$$4\mal8=32$$`),
      s(t('Was klappt nicht?', '¿Qué no funciona?', 'What does not work?'), t(r`Bei $3$, $5$, $6$ und $7$ bleibt ein Rest.`, r`Con $3$, $5$, $6$ y $7$ queda un resto.`, r`With $3$, $5$, $6$ and $7$ there is a remainder.`)),
      s(t('Wann bist du fertig?', '¿Cuándo terminas?', 'When are you done?'), t(r`Als Nächstes käme die $8$. Die steht schon in einem Paar. Fertig!`, r`Después vendría el $8$. Ya está en una pareja. ¡Listo!`, r`The next one would be $8$. It is already in a pair. Done!`)),
    ],
    antwort: t(r`Die Teiler von $32$ sind $1$, $2$, $4$, $8$, $16$ und $32$.`, r`Los divisores de $32$ son $1$, $2$, $4$, $8$, $16$ y $32$.`, r`The factors of $32$ are $1$, $2$, $4$, $8$, $16$ and $32$.`),
  },
  fehler: [
    { titel: t('1 und die Zahl selbst vergessen', 'Olvidar el 1 y el propio número', 'Forgetting 1 and the number itself'), text: [t(r`Jede Zahl ist durch $1$ und durch sich selbst teilbar. Fang deshalb immer mit dem Paar $1$ und der Zahl an.`, r`Todo número es divisible entre $1$ y entre sí mismo. Por eso empieza siempre con la pareja del $1$ y el número.`, r`Every number can be divided by $1$ and by itself. So always start with the pair $1$ and the number.`)] },
    { titel: t('Letzte Ziffer 3', 'Última cifra 3', 'Last digit 3'), text: [t(r`$23$ endet auf $3$, ist aber nicht durch $3$ teilbar. Und $51$ endet nicht auf $3$, ist aber teilbar: $51\geteilt3=17$. Hier hilft nur die Quersumme.`, r`$23$ termina en $3$, pero no es divisible entre $3$. Y $51$ no termina en $3$, pero sí es divisible: $51\geteilt3=17$. Aquí solo ayuda sumar las cifras.`, r`$23$ ends in $3$, but it cannot be divided by $3$. And $51$ does not end in $3$, but it can: $51\geteilt3=17$. Only the digit sum helps here.`)] },
    { titel: t('Teiler und Vielfache verwechselt', 'Confundir divisores y múltiplos', 'Mixing up factors and multiples'), text: [t(r`Teiler sind höchstens so groß wie die Zahl. Vielfache sind mindestens so groß. $5$ ist ein Teiler von $20$, und $20$ ist ein Vielfaches von $5$.`, r`Los divisores son, como mucho, iguales al número. Los múltiplos son, como mínimo, iguales. $5$ es un divisor de $20$, y $20$ es un múltiplo de $5$.`, r`Factors are at most as big as the number. Multiples are at least as big. $5$ is a factor of $20$, and $20$ is a multiple of $5$.`)] },
  ],
  aufgaben: [
    { id: 'kaenguru', niveau: 1, punkte: 3, rechner: false,
      titel: t('Das Känguru hüpft', 'El canguro salta', 'The kangaroo hops'),
      aufgabe: [t(r`Ein Känguru hüpft auf dem Zahlenstrahl. Es startet bei $0$. Jeder Sprung ist $7$ lang.`, r`Un canguro salta en la recta numérica. Empieza en $0$. Cada salto mide $7$.`, r`A kangaroo hops along the number line. It starts at $0$. Every jump is $7$ long.`),
        { figur: zahlengerade(0, 21, { schritt: 7, spruenge: [[0, 7], [7, 14], [14, 21]] }), alt: t('Zahlenstrahl von 0 bis 21 mit drei Sprüngen, jeder um 7 weiter.', 'Recta numérica de 0 a 21 con tres saltos, cada uno de 7.', 'Number line from 0 to 21 with three jumps of 7 each.') }],
      felder: [
        zahl(t(r`Wo landet es nach $5$ Sprüngen?`, r`¿Dónde cae después de $5$ saltos?`, r`Where does it land after $5$ jumps?`), 35, () => alle(1, 99, (x) => x % 7 === 0)[4], { fallen: [[28, t(r`Das sind erst $4$ Sprünge.`, r`Esos son solo $4$ saltos.`, r`That is only $4$ jumps.`), () => 4 * 7], [12, t('Hier musst du malnehmen, nicht dazuzählen.', 'Aquí hay que multiplicar, no sumar.', 'Multiply here, do not add.'), () => 7 + 5]] }),
        wahl(t(r`Landet es genau auf der $54$?`, r`¿Cae justo en el $54$?`, r`Does it land exactly on $54$?`), [t('ja', 'sí', 'yes'), t('nein', 'no', 'no')], 1, () => (54 % 7 === 0 ? 0 : 1), { warum: [t(r`$7\mal7=49$ und $7\mal8=56$. Es springt darüber.`, r`$7\mal7=49$ y $7\mal8=56$. Pasa por encima.`, r`$7\mal7=49$ and $7\mal8=56$. It jumps over it.`), null] }),
        zahl(t(r`Auf welcher Zahl landet es zuerst, wenn es an der $60$ vorbei ist?`, r`¿En qué número cae primero después de pasar el $60$?`, r`Which number does it land on first after passing $60$?`), 63, () => alle(61, 99, (x) => x % 7 === 0)[0], { fallen: [[56, t(r`Das ist noch vor der $60$.`, r`Eso está antes del $60$.`, r`That is still before $60$.`), () => 8 * 7], [67, t(r`Die Sprünge fangen bei $0$ an, nicht bei $60$.`, r`Los saltos empiezan en $0$, no en $60$.`, r`The jumps start at $0$, not at $60$.`), () => 60 + 7]] }),
      ],
      tipp: t(r`Sag dir die $7$er-Reihe auf.`, r`Repite la tabla del $7$.`, r`Say the $7$ times table.`),
      schritte: [
        s(t('Fünf Sprünge', 'Cinco saltos', 'Five jumps'), r`$$5\mal7=35$$`),
        s(t(r`Die $54$`, r`El $54$`, r`The $54$`), r`$$7\mal7=49$$`, r`$$8\mal7=56$$`, t(r`$54$ liegt dazwischen. Also nein.`, r`$54$ está en medio. Entonces, no.`, r`$54$ is in between. So no.`)),
        s(t(r`Hinter der $60$`, r`Después del $60$`, r`Past $60$`), r`$$9\mal7=63$$`),
      ] },
    { id: 'letzte-ziffer', niveau: 1, punkte: 3, rechner: false,
      titel: t('Ein Blick genügt', 'Basta una mirada', 'One look is enough'),
      aufgabe: [t('Hier sind sechs Zahlen. Du musst nicht rechnen. Schau nur auf die letzte Ziffer.', 'Aquí hay seis números. No tienes que calcular. Mira solo la última cifra.', 'Here are six numbers. You do not have to calculate. Just look at the last digit.'), r`$$84\quad95\quad130$$`, r`$$207\quad412\quad560$$`],
      felder: [
        zahl(t(r`Wie viele davon sind durch $2$ teilbar?`, r`¿Cuántos son divisibles entre $2$?`, r`How many of them can be divided by $2$?`), 4, () => [84, 95, 130, 207, 412, 560].filter((x) => x % 2 === 0).length, { fallen: [[2, t(r`Auch Zahlen mit $0$ am Ende sind durch $2$ teilbar.`, r`Los números que terminan en $0$ también son divisibles entre $2$.`, r`Numbers ending in $0$ can be divided by $2$ too.`), () => [84, 95, 130, 207, 412, 560].filter((x) => x % 2 === 0 && x % 10).length]] }),
        zahl(t(r`Wie viele sind durch $5$ teilbar?`, r`¿Cuántos son divisibles entre $5$?`, r`How many can be divided by $5$?`), 3, () => [84, 95, 130, 207, 412, 560].filter((x) => x % 5 === 0).length, { fallen: [[1, t(r`Auch die $0$ am Ende zählt.`, r`También cuenta el $0$ al final.`, r`A $0$ at the end counts too.`), () => [84, 95, 130, 207, 412, 560].filter((x) => x % 10 === 5).length]] }),
        zahl(t(r`Wie viele sind durch $10$ teilbar?`, r`¿Cuántos son divisibles entre $10$?`, r`How many can be divided by $10$?`), 2, () => [84, 95, 130, 207, 412, 560].filter((x) => x % 10 === 0).length, { fallen: [[3, t(r`Die $0$ muss ganz am Ende stehen, nicht in der Mitte.`, r`El $0$ debe estar al final, no en el medio.`, r`The $0$ has to be at the very end, not in the middle.`), () => [84, 95, 130, 207, 412, 560].filter((x) => String(x).includes('0')).length]] }),
      ],
      tipp: t(r`Durch $2$ teilbar heißt: Die Zahl ist gerade.`, r`Divisible entre $2$ significa que el número es par.`, r`If a number can be divided by $2$, it is even.`),
      schritte: [
        s(t('Durch 2', 'Entre 2', 'By 2'), t(r`Gerade sind $84$, $130$, $412$ und $560$. Das sind $4$.`, r`Son pares $84$, $130$, $412$ y $560$. Son $4$.`, r`The even ones are $84$, $130$, $412$ and $560$. That is $4$.`)),
        s(t('Durch 5', 'Entre 5', 'By 5'), t(r`Auf $5$ oder $0$ enden $95$, $130$ und $560$. Das sind $3$.`, r`Terminan en $5$ o en $0$: $95$, $130$ y $560$. Son $3$.`, r`$95$, $130$ and $560$ end in $5$ or $0$. That is $3$.`)),
        s(t('Durch 10', 'Entre 10', 'By 10'), t(r`Auf $0$ enden nur $130$ und $560$. Das sind $2$.`, r`En $0$ terminan solo $130$ y $560$. Son $2$.`, r`Only $130$ and $560$ end in $0$. That is $2$.`)),
      ] },
    { id: 'film-in-folgen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Ein Film in gleichen Teilen', 'Una película en partes iguales', 'A film in equal parts'),
      aufgabe: [t(r`Lina hat einen Film gedreht. Er dauert $42$ Minuten. Sie zerschneidet ihn in gleich lange Folgen, immer mit ganzen Minuten. Im Bild sind es $6$ Folgen mit je $7$ Minuten.`, r`Lina hizo una película. Dura $42$ minutos. La corta en episodios de igual duración, siempre con minutos enteros. En la imagen hay $6$ episodios de $7$ minutos.`, r`Lina has made a film. It is $42$ minutes long. She cuts it into episodes of equal length, always in whole minutes. The picture shows $6$ episodes of $7$ minutes each.`),
        { figur: streifen([6, 0, 0, ['7', '7', '7', '7', '7', '7']]), alt: t('Ein Streifen in 6 gleichen Teilen. In jedem Teil steht 7.', 'Una tira en 6 partes iguales. En cada parte dice 7.', 'A strip in 6 equal parts. Each part is labelled 7.') }],
      felder: [
        zahl(t(r`Jede Folge soll $3$ Minuten dauern. Wie viele Folgen werden es?`, r`Cada episodio debe durar $3$ minutos. ¿Cuántos episodios salen?`, r`Each episode should last $3$ minutes. How many episodes will there be?`), 14, () => alle(1, 42, (x) => 3 * x === 42)[0], { fallen: [[39, t('Hier musst du teilen, nicht abziehen.', 'Aquí hay que dividir, no restar.', 'Divide here, do not subtract.'), () => 42 - 3], [13, t(r`Prüfe: $3\mal13=39$.`, r`Comprueba: $3\mal13=39$.`, r`Check: $3\mal13=39$.`), () => 39 / 3]] }),
        wahl(t('Welche Länge geht nicht auf?', '¿Qué duración no da justo?', 'Which length does not work out exactly?'), [t(r`$2$ Minuten`, r`$2$ minutos`, r`$2$ minutes`), t(r`$4$ Minuten`, r`$4$ minutos`, r`$4$ minutes`), t(r`$6$ Minuten`, r`$6$ minutos`, r`$6$ minutes`), t(r`$21$ Minuten`, r`$21$ minutos`, r`$21$ minutes`)], 1, () => [2, 4, 6, 21].findIndex((x) => 42 % x !== 0), { warum: [t(r`$21\mal2=42$ geht.`, r`$21\mal2=42$ sí da justo.`, r`$21\mal2=42$ works.`), null, t(r`$7\mal6=42$ geht.`, r`$7\mal6=42$ sí da justo.`, r`$7\mal6=42$ works.`), t(r`$2\mal21=42$ geht.`, r`$2\mal21=42$ sí da justo.`, r`$2\mal21=42$ works.`)] }),
        zahl(t(r`Wie viele Teiler hat die Zahl $42$?`, r`¿Cuántos divisores tiene el número $42$?`, r`How many factors does the number $42$ have?`), 8, () => teiler(42).length, { fallen: [[4, t('Das sind die Paare. Jedes Paar hat zwei Teiler.', 'Esas son las parejas. Cada pareja tiene dos divisores.', 'Those are the pairs. Each pair has two factors.'), () => haelfte(42)], [6, t(r`Zähle auch $1$ und $42$ mit.`, r`Cuenta también el $1$ y el $42$.`, r`Count $1$ and $42$ as well.`), () => teiler(42).length - 2]] }),
      ],
      tipp: t(r`Suche alle Malaufgaben mit dem Ergebnis $42$. Fang mit $1\mal42$ an.`, r`Busca todas las multiplicaciones que dan $42$. Empieza con $1\mal42$.`, r`Find all the multiplications that make $42$. Start with $1\mal42$.`),
      schritte: [
        s(t('Folgen mit 3 Minuten', 'Episodios de 3 minutos', 'Episodes of 3 minutes'), r`$$42\geteilt3=14$$`),
        s(t('Was geht nicht auf?', '¿Qué no da justo?', 'What does not work out?'), t(r`$10\mal4=40$. Es bleiben $2$ Minuten übrig. $4$ Minuten gehen nicht auf.`, r`$10\mal4=40$. Sobran $2$ minutos. Con $4$ minutos no da justo.`, r`$10\mal4=40$. $2$ minutes are left over. $4$ minutes do not work out.`)),
        s(t('Alle Paare', 'Todas las parejas', 'All the pairs'), r`$$1\mal42=42$$`, r`$$2\mal21=42$$`, r`$$3\mal14=42$$`, r`$$6\mal7=42$$`, t(r`Das sind $4$ Paare, also $8$ Teiler.`, r`Son $4$ parejas, es decir, $8$ divisores.`, r`That is $4$ pairs, so $8$ factors.`)),
      ] },
    { id: 'quersumme', niveau: 2, punkte: 4, rechner: false,
      titel: t('Der Trick mit der 3', 'El truco del 3', 'The trick with 3'),
      aufgabe: [t(r`Drei Geschwister finden beim Aufräumen $5826$ Murmeln. Sie wollen gerecht teilen.`, r`Tres hermanos encuentran $5826$ canicas al ordenar. Quieren repartirlas en partes iguales.`, r`Three siblings find $5826$ marbles while tidying up. They want to share them equally.`)],
      felder: [
        zahl(t(r`Zähle die Ziffern von $5826$ zusammen.`, r`Suma las cifras de $5826$.`, r`Add up the digits of $5826$.`), 21, () => quersumme(5826), { fallen: [[3, t(r`Du hast zweimal zusammengezählt. Gesucht ist $5+8+2+6$.`, r`Sumaste dos veces. Se busca $5+8+2+6$.`, r`You added twice. You need $5+8+2+6$.`), () => quersumme(quersumme(5826))]] }),
        zahl(t('Wie heißt die nächstgrößere Zahl, die auch durch 3 teilbar ist?', '¿Cuál es el siguiente número más grande que también es divisible entre 3?', 'What is the next larger number that can also be divided by 3?'), 5829, () => alle(5827, 5900, (x) => x % 3 === 0)[0], { fallen: [[5827, t(r`Die Quersumme ist $22$. Das passt nicht.`, r`Las cifras suman $22$. No funciona.`, r`The digit sum is $22$. That does not work.`), () => 5826 + 1], [5832, t(r`Die passt auch, aber es gibt eine kleinere. Geh nur $3$ weiter.`, r`Ese también sirve, pero hay uno más pequeño. Avanza solo $3$.`, r`That one works too, but there is a smaller one. Go only $3$ further.`), () => 5826 + 2 * 3]] }),
        zahl(t(r`Mit $500$ Murmeln klappt es nicht. Wie viele bleiben übrig, wenn jeder gleich viele bekommt?`, r`Con $500$ canicas no se puede. ¿Cuántas sobran si todos reciben la misma cantidad?`, r`It does not work with $500$ marbles. How many are left over if everyone gets the same number?`), 2, () => 500 - 3 * alle(1, 500, (n) => 3 * n <= 500).at(-1), { fallen: [[5, t(r`Das ist die Quersumme. Der Rest muss kleiner als $3$ sein.`, r`Esa es la suma de las cifras. El resto debe ser menor que $3$.`, r`That is the digit sum. The remainder must be smaller than $3$.`), () => quersumme(500)]] }),
      ],
      tipp: t(r`Nach jeder Zahl der $3$er-Reihe kommt die nächste $3$ später.`, r`Después de cada número de la tabla del $3$, el siguiente está $3$ más adelante.`, r`After each number in the $3$ times table, the next one comes $3$ later.`),
      schritte: [
        s(t('Quersumme', 'Suma de las cifras', 'Digit sum'), r`$$5+8+2+6=21$$`, t(r`$21$ ist in der $3$er-Reihe. Es geht gerecht auf.`, r`$21$ está en la tabla del $3$. Se puede repartir justo.`, r`$21$ is in the $3$ times table. They can share equally.`)),
        s(t('Die nächste Zahl', 'El número siguiente', 'The next number'), r`$$5826+3=5829$$`),
        s(t('500 Murmeln', '500 canicas', '500 marbles'), r`$$166\mal3=498$$`, r`$$500-498=2$$`),
      ] },
    { id: 'zwei-glocken', niveau: 3, punkte: 4, rechner: false,
      titel: t('Zwei Glocken', 'Dos campanas', 'Two bells'),
      aufgabe: [t(r`Eine kleine Glocke läutet alle $6$ Sekunden, eine große alle $9$ Sekunden. Gerade haben beide zusammen geläutet.`, r`Una campana pequeña suena cada $6$ segundos y una grande cada $9$ segundos. Acaban de sonar las dos juntas.`, r`A small bell rings every $6$ seconds, a large one every $9$ seconds. They have just rung together.`)],
      felder: [
        zahl(t('Nach wie vielen Sekunden läuten sie wieder zusammen?', '¿Después de cuántos segundos vuelven a sonar juntas?', 'After how many seconds do they ring together again?'), 18, () => alle(1, 99, (x) => x % 6 === 0 && x % 9 === 0)[0], { fallen: [[54, t('Da läuten sie auch zusammen, aber nicht zum ersten Mal.', 'Ahí también suenan juntas, pero no por primera vez.', 'They do ring together then, but not for the first time.'), () => 6 * 9], [15, t(r`$15$ ist in keiner der beiden Reihen.`, r`$15$ no está en ninguna de las dos tablas.`, r`$15$ is not in either of the two tables.`), () => 6 + 9]] }),
        zahl(t('Wie oft läuten sie in der nächsten Minute zusammen?', '¿Cuántas veces suenan juntas en el próximo minuto?', 'How many times do they ring together in the next minute?'), 3, () => alle(1, 60, (x) => x % 6 === 0 && x % 9 === 0).length, { fallen: [[4, t(r`Das vierte Mal wäre nach $72$ Sekunden. Das ist mehr als eine Minute.`, r`La cuarta vez sería a los $72$ segundos. Es más de un minuto.`, r`The fourth time would be after $72$ seconds. That is more than a minute.`), () => 72 / 18]] }),
      ],
      tipp: t(r`Schreib die $6$er-Reihe und die $9$er-Reihe auf. Welche Zahl steht in beiden?`, r`Escribe la tabla del $6$ y la del $9$. ¿Qué número está en las dos?`, r`Write down the $6$ and the $9$ times table. Which number is in both?`),
      schritte: [
        s(t('Beide Reihen', 'Las dos tablas', 'Both tables'), t(r`Kleine Glocke: $6$, $12$, $18$, $24$ …`, r`Campana pequeña: $6$, $12$, $18$, $24$…`, r`Small bell: $6$, $12$, $18$, $24$ …`), t(r`Große Glocke: $9$, $18$, $27$ …`, r`Campana grande: $9$, $18$, $27$…`, r`Large bell: $9$, $18$, $27$ …`), t(r`Die erste gemeinsame Zahl ist $18$.`, r`El primer número común es $18$.`, r`The first number they share is $18$.`)),
        s(t('Eine Minute', 'Un minuto', 'One minute'), t(r`Zusammen läuten sie nach $18$, $36$ und $54$ Sekunden. Das ist $3$-mal.`, r`Suenan juntas a los $18$, $36$ y $54$ segundos. Son $3$ veces.`, r`They ring together after $18$, $36$ and $54$ seconds. That is $3$ times.`)),
      ] },
    { id: 'geheimzahl', niveau: 3, punkte: 4, rechner: false,
      titel: t('Welche Zahl versteckt sich?', '¿Qué número se esconde?', 'Which number is hiding?'),
      aufgabe: [t(r`Eine Zahl liegt zwischen $50$ und $100$. Sie ist durch $4$ und durch $7$ teilbar.`, r`Un número está entre $50$ y $100$. Es divisible entre $4$ y entre $7$.`, r`A number is between $50$ and $100$. It can be divided by $4$ and by $7$.`)],
      felder: [
        menge(t('Zwei Zahlen passen. Welche?', 'Hay dos números que cumplen. ¿Cuáles?', 'Two numbers fit. Which ones?'), [56, 84], () => alle(51, 99, (x) => x % 4 === 0 && x % 7 === 0), { fehlt: [[56, t(r`Schau dir die ersten Zahlen der $7$er-Reihe nach $50$ genau an.`, r`Mira bien los primeros números de la tabla del $7$ después de $50$.`, r`Look closely at the first numbers in the $7$ times table after $50$.`)], [84, t(r`Beide Zahlen sind größer als $50$. Geh die $7$er-Reihe noch weiter, bis $100$.`, r`Los dos números son mayores que $50$. Sigue la tabla del $7$ hasta $100$.`, r`Both numbers are larger than $50$. Go on in the $7$ times table, up to $100$.`)]] }),
        zahl(t(r`Die Zahl ist auch noch durch $3$ teilbar. Welche ist es?`, r`El número también es divisible entre $3$. ¿Cuál es?`, r`The number can also be divided by $3$. Which one is it?`), 84, () => alle(51, 99, (x) => x % 4 === 0 && x % 7 === 0 && x % 3 === 0)[0], { fallen: [[56, t(r`$5+6=11$ ist nicht in der $3$er-Reihe.`, r`$5+6=11$ no está en la tabla del $3$.`, r`$5+6=11$ is not in the $3$ times table.`)], [63, t(r`$63$ ist nicht durch $4$ teilbar.`, r`$63$ no es divisible entre $4$.`, r`$63$ cannot be divided by $4$.`)]] }),
      ],
      tipp: t(r`Geh die $7$er-Reihe ab $56$ durch: $56$, $63$, $70$ … Welche Zahlen sind auch durch $4$ teilbar?`, r`Recorre la tabla del $7$ desde $56$: $56$, $63$, $70$… ¿Cuáles también son divisibles entre $4$?`, r`Go through the $7$ times table from $56$: $56$, $63$, $70$ … Which ones can also be divided by $4$?`),
      schritte: [
        s(t(r`Die $7$er-Reihe`, r`La tabla del $7$`, r`The $7$ times table`), t(r`Zwischen $50$ und $100$ stehen $56$, $63$, $70$, $77$, $84$, $91$ und $98$.`, r`Entre $50$ y $100$ están $56$, $63$, $70$, $77$, $84$, $91$ y $98$.`, r`Between $50$ and $100$ there are $56$, $63$, $70$, $77$, $84$, $91$ and $98$.`)),
        s(t(r`Durch $4$ teilbar`, r`Entre $4$`, r`Divisible by $4$`), r`$$56\geteilt4=14$$`, r`$$84\geteilt4=21$$`, t(r`Bei den anderen bleibt ein Rest.`, r`Con los demás queda un resto.`, r`The others leave a remainder.`)),
        s(t(r`Durch $3$ teilbar`, r`Entre $3$`, r`Divisible by $3$`), r`$$8+4=12$$`, t(r`$12$ ist in der $3$er-Reihe. Also ist es $84$.`, r`$12$ está en la tabla del $3$. Entonces es $84$.`, r`$12$ is in the $3$ times table. So it is $84$.`)),
      ] },
  ],
};
