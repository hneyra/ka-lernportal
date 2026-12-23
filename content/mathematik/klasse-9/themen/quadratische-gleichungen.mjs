import { t, r, s, zahl, menge, wahl } from '../../../helfer.mjs';

/** Anzahl der Partien, durch Aufzählen aller Paare */
const partien = (n) => { let z = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) z++; return z; };
const ANZAHL = [t('keine', 'ninguna', 'none'), t('genau eine', 'exactamente una', 'exactly one'), t('zwei', 'dos', 'two')];

export default {
  id: 'quadratische-gleichungen', reihe: 30, bereich: 'algebra', farbe: 'ocker', vorher: ['quadratwurzeln', 'quadratische-funktionen', 'klasse-8/lineare-gleichungen'],
  slug: t('quadratische-gleichungen', 'ecuaciones-cuadraticas', 'quadratic-equations'),
  titel: t('Quadratische Gleichungen', 'Ecuaciones cuadráticas', 'Quadratic equations'),
  kurz: t(
    'Wurzel ziehen, ausklammern, zerlegen oder die Lösungsformel: Welcher Weg ist der kürzeste?',
    'Sacar la raíz, factorizar o usar la fórmula general: ¿qué camino es el más corto?',
    'Take a root, factorise or use the formula: which way is the shortest?',
  ),
  suche: t(
    'quadratische Gleichung lösen abc-Formel Mitternachtsformel pq-Formel Diskriminante Nullprodukt Satz von Vieta quadratische Ungleichung Nullstellen',
    'resolver ecuación de segundo grado fórmula general fórmula pq discriminante producto cero Vieta inecuación cuadrática raíces ceros',
    'solve quadratic equation quadratic formula pq formula discriminant zero product factorise Vieta quadratic inequality roots zeros',
  ),
  merke: [
    { titel: t('Drei Abkürzungen ohne Formel', 'Tres atajos sin fórmula', 'Three short cuts without a formula'), text: [
      t(r`**Wurzel ziehen:** Es gibt nur $x^2$ und eine Zahl. Löse nach $x^2$ auf und ziehe die Wurzel. Denke an beide Vorzeichen.`, r`**Sacar la raíz:** solo hay $x^2$ y un número. Despeja $x^2$ y saca la raíz. Recuerda los dos signos.`, r`**Take the root:** there is only $x^2$ and a number. Solve for $x^2$ and take the root. Remember both signs.`),
      r`$$x^2=81$$`, t(r`Also ist $x=9$ oder $x=-9$.`, r`Entonces $x=9$ o $x=-9$.`, r`So $x=9$ or $x=-9$.`),
      t(r`**Ausklammern:** Jeder Summand enthält $x$. Ein Produkt ist genau dann $0$, wenn ein Faktor $0$ ist.`, r`**Sacar factor común:** todos los términos contienen $x$. Un producto vale $0$ exactamente cuando uno de sus factores vale $0$.`, r`**Factor out:** every term contains $x$. A product is $0$ exactly when one of its factors is $0$.`),
      r`$$x^2-7x=x\mul(x-7)=0$$`, t(r`Also ist $x=0$ oder $x=7$.`, r`Entonces $x=0$ o $x=7$.`, r`So $x=0$ or $x=7$.`),
      t(r`**Zerlegen:** Suche bei $x^2+px+q=0$ zwei Zahlen mit der Summe $-p$ und dem Produkt $q$. Das sind die Lösungen (Satz von Vieta).`, r`**Factorizar:** en $x^2+px+q=0$ busca dos números cuya suma sea $-p$ y cuyo producto sea $q$. Son las soluciones (relaciones de Vieta).`, r`**Factorise:** for $x^2+px+q=0$, look for two numbers with sum $-p$ and product $q$. They are the solutions (Vieta's formulas).`),
    ] },
    { titel: t('Die Lösungsformel', 'La fórmula general', 'The quadratic formula'), text: [
      t(r`Sie hilft immer. Für $ax^2+bx+c=0$ mit $a\ne0$ gilt die **abc-Formel** (auch „Mitternachtsformel“):`, r`Sirve siempre. Para $ax^2+bx+c=0$ con $a\ne0$ vale la **fórmula general**:`, r`It always works. For $ax^2+bx+c=0$ with $a\ne0$, this is the **quadratic formula**:`),
      r`$$x_{1,2}=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$$`,
      t(r`Manche Schulen benutzen die **pq-Formel**. Dafür muss vor $x^2$ eine $1$ stehen. Teile also zuerst durch $a$. Für $x^2+px+q=0$ gilt:`, r`En Alemania muchas escuelas usan la **fórmula pq**. Para ella, delante de $x^2$ debe haber un $1$. Por eso se divide primero entre $a$. Para $x^2+px+q=0$:`, r`Many German schools use the **pq formula** instead. It needs a $1$ in front of $x^2$, so you first divide by $a$. For $x^2+px+q=0$:`),
      r`$$x_{1,2}=-\frac p2\pm\sqrt{\left(\frac p2\right)^2-q}$$`,
      t('Beide Formeln liefern dieselben Lösungen. Nimm die aus deinem Unterricht.', 'Las dos fórmulas dan las mismas soluciones. Usa la que ves en clase.', 'Both formulas give the same solutions. Use the one you learn in class.'),
    ] },
    { titel: t('Wie viele Lösungen?', '¿Cuántas soluciones?', 'How many solutions?'), text: [
      t(r`Das verrät die **Diskriminante** $D=b^2-4ac$, die Zahl unter der Wurzel. Im Bild siehst du, wie oft die Parabel die $x$-Achse trifft.`, r`Lo dice el **discriminante** $D=b^2-4ac$, el número bajo la raíz. En la figura se ve cuántas veces toca la parábola el eje $x$.`, r`The **discriminant** $D=b^2-4ac$, the number under the root, tells you. The picture shows how often the parabola meets the $x$-axis.`),
      { plot: { x: [-1, 11], y: [-3, 6], sx: 20, sy: 20, kurven: [{ f: (x) => (x - 1.2) ** 2 - 2, von: -1, bis: 4, n: 'D > 0', nx: 0.4, ny: 38 }, { f: (x) => 1.2 * (x - 5) ** 2, stil: 'sek', von: 2.5, bis: 7.5, n: 'D = 0', nx: 4.1, ny: 48 }, { f: (x) => (x - 8.8) ** 2 + 1.5, von: 6.8, bis: 10.8, stil: 'hilf', n: 'D < 0', nx: 7.9, ny: 56 }] },
        alt: t('Drei Parabeln: Eine schneidet die x-Achse zweimal, eine berührt sie, eine liegt ganz darüber.', 'Tres parábolas: una corta el eje x dos veces, otra lo toca y otra queda completamente por encima.', 'Three parabolas: one crosses the x-axis twice, one touches it and one lies completely above it.') },
      { tabelle: [
        [t('Lösungen', 'Soluciones', 'Solutions'), t('Diskriminante', 'Discriminante', 'Discriminant')],
        [t('zwei', 'dos', 'two'), r`$D>0$`],
        [t('eine', 'una', 'one'), r`$D=0$`],
        [t('keine', 'ninguna', 'none'), r`$D<0$`],
      ] },
    ] },
    { titel: t('Quadratische Ungleichungen', 'Inecuaciones cuadráticas', 'Quadratic inequalities'), text: [
      t(r`Löse zuerst die Gleichung und denke dann an die Parabel. Eine nach oben offene Parabel liegt **zwischen** den Nullstellen unter der $x$-Achse und **außerhalb** darüber. So ist $x^2-25<0$ für $-5<x<5$.`, r`Resuelve primero la ecuación y piensa después en la parábola. Si se abre hacia arriba, **entre** los ceros está por debajo del eje $x$ y **fuera** de ellos, por encima. Por ejemplo, $x^2-25<0$ para $-5<x<5$.`, r`Solve the equation first, then think of the parabola. If it opens upwards, it is below the $x$-axis **between** the zeros and above it **outside** them. For example, $x^2-25<0$ for $-5<x<5$.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Löse $2x^2+7x-15=0$.`, r`Resuelve $2x^2+7x-15=0$.`, r`Solve $2x^2+7x-15=0$.`)],
    schritte: [
      s(t('Zahlen ablesen', 'Leer los números', 'Read off the numbers'), r`$$a=2\qquad b=7\qquad c=-15$$`),
      s(t('Diskriminante', 'Discriminante', 'Discriminant'), r`$$D=7^2-4\mal2\mal(-15)$$`, r`$$D=49+120=169$$`),
      s(t('Einsetzen', 'Sustituir', 'Substitute'), r`$$x_{1,2}=\frac{-7\pm\sqrt{169}}{2\mal2}=\frac{-7\pm13}{4}$$`, r`$$x_1=\frac{6}{4}=1.5\qquad x_2=\frac{-20}{4}=-5$$`),
      s(t('Dasselbe mit der pq-Formel', 'Lo mismo con la fórmula pq', 'The same with the pq formula'), t(r`Durch $2$ geteilt: $x^2+3.5x-7.5=0$. Also:`, r`Dividiendo entre $2$: $x^2+3.5x-7.5=0$. Entonces:`, r`Divided by $2$: $x^2+3.5x-7.5=0$. So:`), r`$$\begin{aligned}x_{1,2}&=-1.75\pm\sqrt{1.75^2+7.5}\\&=-1.75\pm3.25\end{aligned}$$`),
    ],
    antwort: t(r`Die Lösungen sind $1.5$ und $-5$. Probe: $2\mal(-5)^2+7\mal(-5)-15=0$.`, r`Las soluciones son $1.5$ y $-5$. Comprobación: $2\mal(-5)^2+7\mal(-5)-15=0$.`, r`The solutions are $1.5$ and $-5$. Check: $2\mal(-5)^2+7\mal(-5)-15=0$.`),
  },
  fehler: [
    { titel: t(r`Durch $x$ teilen`, r`Dividir entre $x$`, r`Dividing by $x$`), text: [t(r`Bei $x^2=7x$ geht dabei die Lösung $x=0$ verloren. Bringe alles auf eine Seite und klammere aus.`, r`En $x^2=7x$ se pierde así la solución $x=0$. Pasa todo a un lado y saca factor común.`, r`With $x^2=7x$ you lose the solution $x=0$. Move everything to one side and factor out.`)] },
    { titel: t('Rechts steht keine Null', 'A la derecha no hay un cero', 'The right side is not zero'), text: [t(r`Aus $x\mul(x-3)=10$ folgt **nicht** $x=10$ oder $x-3=10$. Multipliziere aus und bringe die $10$ nach links.`, r`De $x\mul(x-3)=10$ **no** se deduce $x=10$ ni $x-3=10$. Desarrolla y pasa el $10$ a la izquierda.`, r`From $x\mul(x-3)=10$ it does **not** follow that $x=10$ or $x-3=10$. Expand and move the $10$ to the left.`)] },
    { titel: t(r`Vorzeichen von $b$ und $c$`, r`Los signos de $b$ y $c$`, r`The signs of $b$ and $c$`), text: [t(r`Ist $b=-8$, dann ist $-b=8$. Ist $c$ negativ, wird aus $-4ac$ etwas Positives, falls $a>0$ ist.`, r`Si $b=-8$, entonces $-b=8$. Si $c$ es negativo, $-4ac$ resulta positivo cuando $a>0$.`, r`If $b=-8$, then $-b=8$. If $c$ is negative, $-4ac$ turns out positive when $a>0$.`)] },
  ],
  aufgaben: [
    { id: 'ohne-formel', niveau: 1, punkte: 6, rechner: false,
      titel: t('Ohne Formel geht es schneller', 'Sin fórmula es más rápido', 'Faster without a formula'),
      aufgabe: [t('Löse jede Gleichung auf dem kürzesten Weg.', 'Resuelve cada ecuación por el camino más corto.', 'Solve each equation in the shortest way.')],
      felder: [
        menge(r`$25x^2-36=0$`, [-1.2, 1.2], (m) => m.nullstellen((x) => 25 * x * x - 36)),
        menge(r`$3x^2+21x=0$`, [-7, 0], (m) => m.nullstellen((x) => 3 * x * x + 21 * x)),
        menge(r`$(x-5)^2=36$`, [-1, 11], (m) => m.nullstellen((x) => (x - 5) ** 2 - 36)),
      ],
      tipp: t(r`In der dritten Gleichung nicht ausmultiplizieren: Zieh gleich die Wurzel.`, r`En la tercera ecuación no desarrolles el paréntesis: saca directamente la raíz.`, r`Do not expand the third equation: take the root straight away.`),
      schritte: [
        s(r`$25x^2-36=0$`, r`$$x^2=\frac{36}{25}=1.44$$`, t(r`Also ist $x=1.2$ oder $x=-1.2$.`, r`Entonces $x=1.2$ o $x=-1.2$.`, r`So $x=1.2$ or $x=-1.2$.`)),
        s(r`$3x^2+21x=0$`, r`$$3x\mul(x+7)=0$$`, t(r`Also ist $x=0$ oder $x=-7$.`, r`Entonces $x=0$ o $x=-7$.`, r`So $x=0$ or $x=-7$.`)),
        s(r`$(x-5)^2=36$`, t(r`Die Klammer ist $6$ oder $-6$:`, r`El paréntesis vale $6$ o $-6$:`, r`The bracket is $6$ or $-6$:`), r`$$x-5=6\RA x=11$$`, r`$$x-5=-6\RA x=-1$$`),
      ] },
    { id: 'zwei-zahlen', niveau: 1, punkte: 4, rechner: false,
      titel: t('Summe und Produkt', 'Suma y producto', 'Sum and product'),
      aufgabe: [t(r`Löse die erste Gleichung durch Zerlegen. In der zweiten Gleichung $x^2-3x+c=0$ ist die Zahl $c$ verloren gegangen. Bekannt ist nur eine Lösung: $x=7$.`, r`Resuelve la primera ecuación factorizando. En la segunda, $x^2-3x+c=0$, se perdió el número $c$. Solo se conoce una solución: $x=7$.`, r`Solve the first equation by factorising. In the second one, $x^2-3x+c=0$, the number $c$ has been lost. Only one solution is known: $x=7$.`)],
      felder: [
        menge(r`$x^2-11x+24=0$`, [3, 8], (m) => m.nullstellen((x) => x * x - 11 * x + 24)),
        zahl(t('Zweite Gleichung: die andere Lösung', 'Segunda ecuación: la otra solución', 'Second equation: the other solution'), -4, (m) => m.nullstellen((x) => x * x - 3 * x - (49 - 21)).find((x) => x < 7), { fallen: [[-10, t(r`Die Summe der Lösungen ist $3$, nicht $-3$. Vor $x$ steht die Summe mit umgekehrtem Vorzeichen.`, r`La suma de las soluciones es $3$, no $-3$. Delante de $x$ está la suma con el signo contrario.`, r`The sum of the solutions is $3$, not $-3$. The number in front of $x$ is the sum with the opposite sign.`), () => -3 - 7]] }),
        zahl(r`$c=$`, -28, () => 3 * 7 - 7 * 7, { fallen: [[28, t(r`Setze $x=7$ ein: $49-21+c$ muss $0$ sein.`, r`Sustituye $x=7$: $49-21+c$ debe ser $0$.`, r`Put in $x=7$: $49-21+c$ must be $0$.`), () => 7 * 7 - 3 * 7]] }),
      ],
      tipp: t(r`Für die erste Gleichung: zwei Zahlen mit Produkt $24$ und Summe $11$.`, r`Para la primera ecuación: dos números con producto $24$ y suma $11$.`, r`For the first equation: two numbers with product $24$ and sum $11$.`),
      schritte: [
        s(t('Zerlegen', 'Factorizar', 'Factorise'), t(r`$3\mal8=24$ und $3+8=11$, also:`, r`$3\mal8=24$ y $3+8=11$, así que:`, r`$3\mal8=24$ and $3+8=11$, so:`), r`$$\begin{aligned}x^2-11x+24&=0\\(x-3)(x-8)&=0\end{aligned}$$`),
        s(t('Andere Lösung', 'La otra solución', 'The other solution'), t(r`Die Summe der Lösungen ist $3$:`, r`La suma de las soluciones es $3$:`, r`The sum of the solutions is $3$:`), r`$$7+x=3\RA x=-4$$`),
        s(t('Fehlende Zahl', 'El número perdido', 'The missing number'), t(r`$c$ ist das Produkt der Lösungen:`, r`$c$ es el producto de las soluciones:`, r`$c$ is the product of the solutions:`), r`$$c=7\mal(-4)=-28$$`),
      ] },
    { id: 'mit-formel', niveau: 2, punkte: 4, rechner: false,
      titel: t('Jetzt mit Formel', 'Ahora con fórmula', 'Now with the formula'),
      aufgabe: [t(r`Löse $5x^2=8x+4$.`, r`Resuelve $5x^2=8x+4$.`, r`Solve $5x^2=8x+4$.`)],
      felder: [
        zahl(t(r`Diskriminante $D=b^2-4ac$, wenn vor $x^2$ die $5$ steht`, r`Discriminante $D=b^2-4ac$, con el $5$ delante de $x^2$`, r`Discriminant $D=b^2-4ac$, with $5$ in front of $x^2$`), 144, (m) => { const [u, v] = m.nullstellen((x) => 5 * x * x - 8 * x - 4); return Math.round((5 * (v - u)) ** 2); }, { fallen: [[-16, t(r`Bringe zuerst alles auf eine Seite. Dann ist $c=-4$.`, r`Pasa primero todo a un lado. Entonces $c=-4$.`, r`First move everything to one side. Then $c=-4$.`), () => 64 - 4 * 5 * 4], [-144, t(r`$(-8)^2$ ist positiv.`, r`$(-8)^2$ es positivo.`, r`$(-8)^2$ is positive.`), () => -64 - 80]] }),
        menge(t('Lösungen', 'Soluciones', 'Solutions'), [-0.4, 2], (m) => m.nullstellen((x) => 5 * x * x - 8 * x - 4)),
      ],
      tipp: t(r`Zuerst muss rechts eine $0$ stehen.`, r`Primero debe haber un $0$ a la derecha.`, r`First there must be a $0$ on the right.`),
      schritte: [
        s(t('Ordnen', 'Ordenar', 'Rearrange'), r`$$5x^2-8x-4=0$$`, t(r`Also ist $a=5$, $b=-8$ und $c=-4$.`, r`Así, $a=5$, $b=-8$ y $c=-4$.`, r`So $a=5$, $b=-8$ and $c=-4$.`)),
        s(t('Diskriminante', 'Discriminante', 'Discriminant'), r`$$D=(-8)^2-4\mal5\mal(-4)$$`, r`$$D=64+80=144$$`),
        s(t('Lösungen', 'Soluciones', 'Solutions'), r`$$x_{1,2}=\frac{8\pm\sqrt{144}}{2\mal5}=\frac{8\pm12}{10}$$`, r`$$x_1=2\qquad x_2=-0.4$$`),
        s(t('Mit der pq-Formel', 'Con la fórmula pq', 'With the pq formula'), t(r`Durch $5$ geteilt: $x^2-1.6x-0.8=0$.`, r`Dividiendo entre $5$: $x^2-1.6x-0.8=0$.`, r`Divided by $5$: $x^2-1.6x-0.8=0$.`), r`$$\begin{aligned}x_{1,2}&=0.8\pm\sqrt{0.64+0.8}\\&=0.8\pm1.2\end{aligned}$$`),
      ] },
    { id: 'wie-viele', niveau: 2, punkte: 3, rechner: false,
      titel: t('Nur zählen, nicht lösen', 'Contar sin resolver', 'Just count, do not solve'),
      aufgabe: [t('Wie viele Lösungen hat die Gleichung?', '¿Cuántas soluciones tiene la ecuación?', 'How many solutions does the equation have?')],
      felder: [
        wahl(r`$2x^2+3x+4=0$`, ANZAHL, 0, (m) => m.nullstellen((x) => 2 * x * x + 3 * x + 4).length, { warum: [null, t(r`Das wäre nur bei $D=0$ so.`, r`Eso solo pasa si $D=0$.`, r`That only happens if $D=0$.`), t(r`$D=9-32$ ist negativ.`, r`$D=9-32$ es negativo.`, r`$D=9-32$ is negative.`)] }),
        wahl(r`$4x^2-20x+25=0$`, ANZAHL, 1, (m) => m.nullstellen((x) => 4 * x * x - 20 * x + 25).length, { warum: [t(r`Berechne $D$ genau: $20^2-4\mal4\mal25$.`, r`Calcula $D$ con cuidado: $20^2-4\mal4\mal25$.`, r`Work out $D$ carefully: $20^2-4\mal4\mal25$.`), null, t(r`Links steht $(2x-5)^2$. Wann ist das $0$?`, r`A la izquierda está $(2x-5)^2$. ¿Cuándo vale $0$?`, r`The left side is $(2x-5)^2$. When is that $0$?`)] }),
        wahl(r`$x^2+x-1=0$`, ANZAHL, 2, (m) => m.nullstellen((x) => x * x + x - 1).length, { warum: [t(r`$c$ ist negativ. Dadurch wird $D$ größer, nicht kleiner.`, r`$c$ es negativo. Por eso $D$ aumenta, no disminuye.`, r`$c$ is negative. That makes $D$ larger, not smaller.`), t(r`$D=5$ ist nicht $0$. Krumme Lösungen zählen auch.`, r`$D=5$ no es $0$. Las soluciones con raíz también cuentan.`, r`$D=5$ is not $0$. Solutions with a root count as well.`), null] }),
      ],
      tipp: t(r`Du brauchst nur das Vorzeichen von $D=b^2-4ac$.`, r`Solo necesitas el signo de $D=b^2-4ac$.`, r`You only need the sign of $D=b^2-4ac$.`),
      schritte: [
        s(t('Erste Gleichung', 'Primera ecuación', 'First equation'), r`$$\begin{aligned}D&=3^2-4\mal2\mal4\\&=9-32=-23\end{aligned}$$`, t(r`$D<0$: keine Lösung.`, r`$D<0$: ninguna solución.`, r`$D<0$: no solution.`)),
        s(t('Zweite Gleichung', 'Segunda ecuación', 'Second equation'), r`$$\begin{aligned}D&=(-20)^2-4\mal4\mal25\\&=400-400=0\end{aligned}$$`, t(r`$D=0$: genau eine Lösung, nämlich $x=2.5$.`, r`$D=0$: exactamente una solución, $x=2.5$.`, r`$D=0$: exactly one solution, namely $x=2.5$.`)),
        s(t('Dritte Gleichung', 'Tercera ecuación', 'Third equation'), r`$$\begin{aligned}D&=1^2-4\mal1\mal(-1)\\&=1+4=5\end{aligned}$$`, t(r`$D>0$: zwei Lösungen.`, r`$D>0$: dos soluciones.`, r`$D>0$: two solutions.`)),
      ] },
    { id: 'ungleichung', niveau: 3, punkte: 5, rechner: false,
      titel: t('Kleiner als null', 'Menor que cero', 'Less than zero'),
      aufgabe: [t(r`Untersuche die Ungleichung $x^2+5x-14<0$.`, r`Estudia la inecuación $x^2+5x-14<0$.`, r`Investigate the inequality $x^2+5x-14<0$.`),
        { plot: { x: [-10, 5], y: [-22, 10], sx: 5, sy: 5, hoehe: 230, kurven: [{ f: (x) => x * x + 5 * x - 14 }] },
          alt: t('Nach oben offene Parabel, die die x-Achse an zwei Stellen schneidet, einmal links und einmal rechts vom Ursprung.', 'Parábola abierta hacia arriba que corta el eje x en dos puntos, uno a la izquierda y otro a la derecha del origen.', 'Parabola opening upwards that crosses the x-axis twice, once to the left and once to the right of the origin.') }],
      felder: [
        menge(t(r`Lösungen der Gleichung $x^2+5x-14=0$`, r`Soluciones de la ecuación $x^2+5x-14=0$`, r`Solutions of the equation $x^2+5x-14=0$`), [-7, 2], (m) => m.nullstellen((x) => x * x + 5 * x - 14)),
        wahl(t('Für welche Zahlen stimmt die Ungleichung?', '¿Para qué números se cumple la inecuación?', 'For which numbers is the inequality true?'), [t(r`$x<-7$ oder $x>2$`, r`$x<-7$ o $x>2$`, r`$x<-7$ or $x>2$`), r`$-7<x<2$`, r`$-2<x<7$`, r`$x<2$`], 1, (m) => m.index([(x) => x < -7 || x > 2, (x) => x > -7 && x < 2, (x) => x > -2 && x < 7, (x) => x < 2], (x) => x * x + 5 * x - 14 < 0),
          { warum: [t(r`Dort liegt die Parabel über der $x$-Achse. Prüfe mit $x=0$.`, r`Ahí la parábola está por encima del eje $x$. Prueba con $x=0$.`, r`The parabola is above the $x$-axis there. Test $x=0$.`), null, t('Die Vorzeichen der Nullstellen sind vertauscht.', 'Los signos de los ceros están cambiados.', 'The signs of the zeros are the wrong way round.'), t(r`Prüfe mit $x=-10$.`, r`Prueba con $x=-10$.`, r`Test $x=-10$.`)] }),
        zahl(t('Wie viele ganze Zahlen erfüllen sie?', '¿Cuántos números enteros la cumplen?', 'How many whole numbers (integers) satisfy it?'), 8, () => { let z = 0; for (let x = -50; x <= 50; x++) if (x * x + 5 * x - 14 < 0) z++; return z; }, { fallen: [[10, t(r`An den Nullstellen selbst kommt $0$ heraus. $0<0$ ist falsch.`, r`En los ceros el resultado es $0$, y $0<0$ es falso.`, r`At the zeros themselves the result is $0$, and $0<0$ is false.`), () => { let z = 0; for (let x = -50; x <= 50; x++) if (x * x + 5 * x - 14 <= 0) z++; return z; }], [9, t(r`Zähle einzeln: von $-6$ bis $1$. Vergiss dabei die $0$ nicht und zähle die Ränder nicht mit.`, r`Cuenta uno por uno: de $-6$ a $1$. No olvides el $0$ y no cuentes los extremos.`, r`Count one by one: from $-6$ to $1$. Do not forget $0$ and do not count the ends.`), () => 2 + 7]] }),
      ],
      tipp: t(r`Zerlege in zwei Faktoren. Schau dann im Bild, wo die Parabel unter der $x$-Achse liegt.`, r`Factoriza. Después mira en la gráfica dónde está la parábola por debajo del eje $x$.`, r`Factorise. Then look at the graph to see where the parabola is below the $x$-axis.`),
      schritte: [
        s(t('Nullstellen', 'Ceros', 'Zeros'), t(r`$7\mal(-2)=-14$ und $7-2=5$:`, r`$7\mal(-2)=-14$ y $7-2=5$:`, r`$7\mal(-2)=-14$ and $7-2=5$:`), r`$$\begin{aligned}x^2+5x-14&=0\\(x+7)(x-2)&=0\end{aligned}$$`, t(r`Also ist $x=-7$ oder $x=2$.`, r`Entonces $x=-7$ o $x=2$.`, r`So $x=-7$ or $x=2$.`)),
        s(t('Parabel ansehen', 'Mirar la parábola', 'Look at the parabola'), t(r`Sie ist nach oben offen. Unter der $x$-Achse liegt sie zwischen den Nullstellen: $-7<x<2$.`, r`Se abre hacia arriba. Está por debajo del eje $x$ entre los ceros: $-7<x<2$.`, r`It opens upwards. It is below the $x$-axis between the zeros: $-7<x<2$.`)),
        s(t('Zählen', 'Contar', 'Count'), t(r`Die ganzen Zahlen von $-6$ bis $1$ sind $6+1+1=8$ Zahlen.`, r`Los enteros de $-6$ a $1$ son $6+1+1=8$ números.`, r`The integers from $-6$ to $1$ are $6+1+1=8$ numbers.`)),
      ] },
    { id: 'schachturnier', niveau: 3, punkte: 5, rechner: true,
      titel: t('Jeder gegen jeden', 'Todos contra todos', 'Everyone against everyone'),
      aufgabe: [t(r`In einem Schachturnier spielt jede Person genau einmal gegen jede andere. Bei $n$ Personen sind das $\frac{n\mul(n-1)}{2}$ Partien.`, r`En un torneo de ajedrez, cada persona juega exactamente una vez contra cada una de las demás. Con $n$ personas son $\frac{n\mul(n-1)}{2}$ partidas.`, r`In a chess tournament, each person plays every other person exactly once. With $n$ people, that makes $\frac{n\mul(n-1)}{2}$ games.`)],
      felder: [
        zahl(t(r`Wie viele Partien gibt es bei $6$ Personen?`, r`¿Cuántas partidas hay con $6$ personas?`, r`How many games are there with $6$ people?`), 15, () => partien(6), { fallen: [[30, t('So zählst du jede Partie doppelt: A gegen B und B gegen A.', 'Así cuentas cada partida dos veces: A contra B y B contra A.', 'This counts every game twice: A against B and B against A.'), () => 6 * 5]] }),
        zahl(t(r`Ein Turnier hatte $66$ Partien. Wie viele Personen waren dabei?`, r`Un torneo tuvo $66$ partidas. ¿Cuántas personas participaron?`, r`One tournament had $66$ games. How many people took part?`), 12, () => { let n = 2; while (partien(n) < 66) n++; return n; }, { fallen: [[11, t('So viele Partien spielt jede Person. Es ist eine Person mehr.', 'Esa es la cantidad de partidas que juega cada persona. Hay una persona más.', 'That is how many games each person plays. There is one more person.')], [-11, t('Diese Lösung der Gleichung passt nicht zur Frage.', 'Esa solución de la ecuación no sirve para la pregunta.', 'This solution of the equation does not fit the question.')]] }),
        zahl(t('Kurz vor Beginn kommt noch eine Person dazu. Wie viele Partien mehr werden es?', 'Justo antes de empezar llega una persona más. ¿Cuántas partidas más habrá?', 'Just before the start, one more person joins. How many extra games does that make?'), 12, () => partien(13) - partien(12), { fallen: [[1, t('Die neue Person spielt gegen alle anderen.', 'La persona nueva juega contra todas las demás.', 'The new person plays against all the others.')]] }),
      ],
      tipp: t(r`Setze den Term gleich $66$ und multipliziere mit $2$.`, r`Iguala la expresión a $66$ y multiplica por $2$.`, r`Set the expression equal to $66$ and multiply by $2$.`),
      schritte: [
        s(t(r`$6$ Personen`, r`$6$ personas`, r`$6$ people`), r`$$\frac{6\mal5}{2}=15$$`),
        s(t('Gleichung', 'Ecuación', 'Equation'), r`$$\frac{n\mul(n-1)}{2}=66$$`, r`$$n^2-n-132=0$$`),
        s(t('Lösen', 'Resolver', 'Solve'), r`$$n_{1,2}=\frac{1\pm\sqrt{1+528}}{2}=\frac{1\pm23}{2}$$`, t(r`Das ergibt $12$ und $-11$. Es waren $12$ Personen.`, r`Resulta $12$ y $-11$. Participaron $12$ personas.`, r`This gives $12$ and $-11$. There were $12$ people.`)),
        s(t('Eine Person mehr', 'Una persona más', 'One more person'), t(r`Sie spielt gegen alle $12$ anderen. Das sind $12$ Partien mehr.`, r`Juega contra las otras $12$. Son $12$ partidas más.`, r`They play against the $12$ others. That makes $12$ extra games.`)),
      ] },
  ],
};
