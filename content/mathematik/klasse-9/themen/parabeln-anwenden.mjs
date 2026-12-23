import { t, r, s, zahl, menge, wahl } from '../../../helfer.mjs';

/** Anzahl gemeinsamer Punkte zweier Graphen */
const gemeinsam = (m, f, g) => m.nullstellen((x) => f(x) - g(x)).length;
const ANZAHL = [t('keinen', 'ninguno', 'none'), t('genau einen', 'exactamente uno', 'exactly one'), t('zwei', 'dos', 'two')];
const strahl = (x) => -0.25 * x * x + 2 * x, hang = (x) => 0.5 * x;

export default {
  id: 'parabeln-anwenden', reihe: 40, bereich: 'funktionen', farbe: 'pink', vorher: ['quadratische-funktionen', 'quadratische-gleichungen'],
  slug: t('parabeln-anwenden', 'aplicar-parabolas', 'using-parabolas'),
  titel: t('Parabeln anwenden', 'Aplicar parábolas', 'Using parabolas'),
  kurz: t(
    'Wo treffen sich Parabel und Gerade? Welche Gleichung passt? Und wann ist etwas am größten oder am kleinsten?',
    '¿Dónde se cortan una parábola y una recta? ¿Qué ecuación corresponde? ¿Y cuándo es algo máximo o mínimo?',
    'Where do a parabola and a line meet? Which equation fits? And when is something largest or smallest?',
  ),
  suche: t(
    'Schnittpunkte Parabel und Gerade gleichsetzen Tangente berühren Extremwertaufgabe größter kleinster Wert Parabelgleichung aufstellen Nullstellenform',
    'puntos de intersección parábola y recta igualar tangente problema de máximo mínimo optimización hallar la ecuación de la parábola forma factorizada',
    'intersection parabola and line set equal tangent touch maximum minimum problem optimisation find equation of parabola factorised form',
  ),
  merke: [
    { titel: t('Parabel und Gerade', 'Parábola y recta', 'Parabola and line'), text: [
      t(r`An einem Schnittpunkt haben beide dieselbe Höhe. Setze die Terme **gleich** und bringe alles auf eine Seite. Die Lösungen sind die $x$-Koordinaten. Die Diskriminante sagt dir, ob es zwei, einen oder keinen gemeinsamen Punkt gibt.`, r`En un punto de intersección, ambas tienen la misma altura. **Iguala** las expresiones y pasa todo a un lado. Las soluciones son las coordenadas $x$. El discriminante indica si hay dos puntos comunes, uno o ninguno.`, r`At an intersection both have the same height. Set the expressions **equal** and move everything to one side. The solutions are the $x$-coordinates. The discriminant tells you whether there are two common points, one or none.`),
      { plot: { x: [-4, 5], y: [-3, 7], kurven: [{ f: (x) => 0.5 * x * x }, { f: (x) => x + 2, stil: 'sek', n: 'g', nx: 4, ny: 22 }, { f: (x) => x - 0.5, stil: 'sek', n: 'h', nx: 4, ny: 20 }, { f: (x) => x - 3, stil: 'sek', n: 'k', nx: 4, ny: 20 }] },
        alt: t('Eine Parabel und drei parallele Geraden: g schneidet die Parabel zweimal, h berührt sie, k trifft sie nicht.', 'Una parábola y tres rectas paralelas: g corta la parábola dos veces, h la toca en un punto y k no la toca.', 'A parabola and three parallel lines: g crosses the parabola twice, h touches it, k misses it.') },
    ] },
    { titel: t('Eine Parabelgleichung finden', 'Hallar la ecuación de una parábola', 'Finding the equation of a parabola'), text: [
      t(r`Kennst du den **Scheitelpunkt** $\pt{S}{d}{e}$, nimm $y=a\mul(x-d)^2+e$. Kennst du die **Nullstellen** $x_1$ und $x_2$, nimm $y=a\mul(x-x_1)(x-x_2)$. Mit einem weiteren Punkt findest du $a$. Kennst du nur **drei beliebige Punkte**, setze sie in $y=ax^2+bx+c$ ein und löse die drei Gleichungen.`, r`Si conoces el **vértice** $\pt{S}{d}{e}$, usa $y=a\mul(x-d)^2+e$. Si conoces los **ceros** $x_1$ y $x_2$, usa $y=a\mul(x-x_1)(x-x_2)$. Con otro punto hallas $a$. Si solo conoces **tres puntos cualesquiera**, sustitúyelos en $y=ax^2+bx+c$ y resuelve las tres ecuaciones.`, r`If you know the **vertex** $\pt{S}{d}{e}$, use $y=a\mul(x-d)^2+e$. If you know the **zeros** $x_1$ and $x_2$, use $y=a\mul(x-x_1)(x-x_2)$. One more point gives you $a$. If you only know **any three points**, put them into $y=ax^2+bx+c$ and solve the three equations.`),
    ] },
    { titel: t('Größter und kleinster Wert', 'Valor máximo y mínimo', 'Greatest and smallest value'), text: [
      t(r`**1.** Nenne eine Größe $x$ und drücke alles andere damit aus. **2.** Stelle den Term für die gesuchte Größe auf. Ist er quadratisch, gehört er zu einer Parabel. **3.** Der Scheitelpunkt liefert die Antwort: Bei $a<0$ ist er der höchste, bei $a>0$ der tiefste Punkt. **4.** Prüfe, ob das $x$ erlaubt ist.`, r`**1.** Llama $x$ a una cantidad y expresa todo lo demás con ella. **2.** Escribe la expresión de la cantidad buscada. Si es cuadrática, corresponde a una parábola. **3.** El vértice da la respuesta: si $a<0$, es el punto más alto; si $a>0$, el más bajo. **4.** Comprueba que ese $x$ sea posible.`, r`**1.** Call one quantity $x$ and write everything else in terms of it. **2.** Write down the expression for the quantity you want. If it is quadratic, it belongs to a parabola. **3.** The vertex gives the answer: for $a<0$ it is the highest point, for $a>0$ the lowest. **4.** Check that this $x$ is allowed.`),
      t(r`Der Scheitelpunkt liegt immer in der Mitte zwischen den Nullstellen, wenn es welche gibt. Ohne Nullstellen hilft die quadratische Ergänzung.`, r`Si hay ceros, el vértice está siempre en el centro entre ellos. Si no los hay, completa el cuadrado.`, r`If there are zeros, the vertex is always halfway between them. If there are none, complete the square.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Wo schneidet die Parabel zu $f(x)=x^2+x-5$ die Gerade zu $g(x)=2x+1$?`, r`¿Dónde corta la parábola de $f(x)=x^2+x-5$ a la recta $g(x)=2x+1$?`, r`Where does the parabola $f(x)=x^2+x-5$ meet the line $g(x)=2x+1$?`)],
    schritte: [
      s(t('Gleichsetzen', 'Igualar', 'Set equal'), r`$$x^2+x-5=2x+1$$`),
      s(t('Auf eine Seite', 'Todo a un lado', 'Move to one side'), r`$$x^2-x-6=(x-3)(x+2)=0$$`, t(r`Also ist $x=3$ oder $x=-2$.`, r`Entonces $x=3$ o $x=-2$.`, r`So $x=3$ or $x=-2$.`)),
      s(t(r`$y$ berechnen`, r`Calcular $y$`, r`Find $y$`), t('Mit der Geraden geht es schneller:', 'Con la recta es más rápido:', 'The line is quicker:'), r`$$g(3)=2\mal3+1=7$$`, r`$$g(-2)=2\mal(-2)+1=-3$$`),
    ],
    bild: { plot: { x: [-5, 5], y: [-6, 9], kurven: [{ f: (x) => x * x + x - 5, n: 'f', nx: -3.6, ny: 2 }, { f: (x) => 2 * x + 1, stil: 'sek', n: 'g', nx: 1.2, ny: 22 }], punkte: [{ x: 3, y: 7, n: 'P', lage: 'ru' }, { x: -2, y: -3, n: 'Q', lage: 'lu' }] },
      alt: t('Parabel f und Gerade g schneiden sich in P(3 | 7) und Q(−2 | −3).', 'La parábola f y la recta g se cortan en P(3; 7) y Q(−2; −3).', 'Parabola f and line g meet at P(3, 7) and Q(−2, −3).') },
    antwort: t(r`Die Schnittpunkte sind $\pt{P}{3}{7}$ und $\pt{Q}{-2}{-3}$.`, r`Los puntos de intersección son $\pt{P}{3}{7}$ y $\pt{Q}{-2}{-3}$.`, r`The points of intersection are $\pt{P}{3}{7}$ and $\pt{Q}{-2}{-3}$.`),
  },
  fehler: [
    { titel: t(r`Nach $x$ aufhören`, r`Parar después de hallar $x$`, r`Stopping after $x$`), text: [t(r`Ein Schnittpunkt hat zwei Koordinaten. Setze $x$ noch in eine der beiden Gleichungen ein.`, r`Un punto de intersección tiene dos coordenadas. Sustituye $x$ en una de las dos ecuaciones.`, r`A point of intersection has two coordinates. Put $x$ into one of the two equations.`)] },
    { titel: t('Stelle und Wert verwechselt', 'Confundir el lugar con el valor', 'Mixing up place and value'), text: [t(r`Im Scheitelpunkt $\pt{S}{3}{20}$ ist $20$ der größte Wert. Er wird für $x=3$ erreicht. Lies genau, wonach gefragt ist.`, r`En el vértice $\pt{S}{3}{20}$, $20$ es el valor máximo. Se alcanza para $x=3$. Lee bien qué se pregunta.`, r`At the vertex $\pt{S}{3}{20}$, $20$ is the greatest value. It is reached for $x=3$. Read carefully what is being asked.`)] },
    { titel: t('Unmögliche Werte', 'Valores imposibles', 'Impossible values'), text: [t('Eine Länge ist nie negativ und nie größer als das Stück, von dem du sie abschneidest.', 'Una longitud nunca es negativa ni mayor que la pieza de la que se corta.', 'A length is never negative and never longer than the piece you cut it from.')] },
  ],
  aufgaben: [
    { id: 'schnittpunkte', niveau: 1, punkte: 4, rechner: false,
      titel: t('Wo treffen sie sich?', '¿Dónde se encuentran?', 'Where do they meet?'),
      aufgabe: [t(r`Gegeben sind $f(x)=2x^2-3x-4$ und $g(x)=x+2$.`, r`Sean $f(x)=2x^2-3x-4$ y $g(x)=x+2$.`, r`Let $f(x)=2x^2-3x-4$ and $g(x)=x+2$.`)],
      felder: [
        menge(t(r`$x$-Koordinaten der Schnittpunkte`, r`Coordenadas $x$ de los puntos de intersección`, r`$x$-coordinates of the points of intersection`), [-1, 3], (m) => m.nullstellen((x) => 2 * x * x - 3 * x - 4 - (x + 2))),
        zahl(t(r`$y$-Koordinate des rechten Schnittpunkts`, r`Coordenada $y$ del punto de la derecha`, r`$y$-coordinate of the right-hand point`), 5, (m) => { const x = Math.max(...m.nullstellen((x) => 2 * x * x - 3 * x - 4 - (x + 2))); return 2 * x * x - 3 * x - 4; }, { fallen: [[1, t('Das ist der linke Schnittpunkt.', 'Ese es el punto de la izquierda.', 'That is the left-hand point.'), () => -1 + 2], [0, t(r`Setze in $f$ oder $g$ ein, nicht in die umgestellte Gleichung.`, r`Sustituye en $f$ o en $g$, no en la ecuación transformada.`, r`Put it into $f$ or $g$, not into the rearranged equation.`), () => 2 * 9 - 4 * 3 - 6]] }),
      ],
      tipp: t(r`Setze gleich, bringe alles nach links und teile durch $2$.`, r`Iguala, pasa todo a la izquierda y divide entre $2$.`, r`Set equal, move everything to the left and divide by $2$.`),
      schritte: [
        s(t('Gleichsetzen', 'Igualar', 'Set equal'), r`$$2x^2-3x-4=x+2$$`, r`$$2x^2-4x-6=0$$`),
        s(t('Lösen', 'Resolver', 'Solve'), t(r`Durch $2$:`, r`Entre $2$:`, r`Divided by $2$:`), r`$$\begin{aligned}x^2-2x-3&=0\\(x-3)(x+1)&=0\end{aligned}$$`, t(r`Also ist $x=3$ oder $x=-1$.`, r`Entonces $x=3$ o $x=-1$.`, r`So $x=3$ or $x=-1$.`)),
        s(t('Einsetzen', 'Sustituir', 'Substitute'), r`$$g(3)=3+2=5\qquad g(-1)=1$$`, t(r`Die Schnittpunkte sind $\pt{}{3}{5}$ und $\pt{}{-1}{1}$.`, r`Los puntos son $\pt{}{3}{5}$ y $\pt{}{-1}{1}$.`, r`The points are $\pt{}{3}{5}$ and $\pt{}{-1}{1}$.`)),
      ] },
    { id: 'nullstellen-und-punkt', niveau: 2, punkte: 5, rechner: false,
      titel: t('Zwei Nullstellen und ein Punkt', 'Dos ceros y un punto', 'Two zeros and a point'),
      aufgabe: [t(r`Eine Parabel schneidet die $x$-Achse bei $-1$ und bei $5$. Außerdem geht sie durch $\pt{P}{3}{4}$.`, r`Una parábola corta el eje $x$ en $-1$ y en $5$. Además pasa por $\pt{P}{3}{4}$.`, r`A parabola crosses the $x$-axis at $-1$ and at $5$. It also passes through $\pt{P}{3}{4}$.`)],
      felder: [
        zahl(t(r`Faktor $a$ in $y=a\mul(x+1)(x-5)$`, r`Factor $a$ en $y=a\mul(x+1)(x-5)$`, r`Factor $a$ in $y=a\mul(x+1)(x-5)$`), -0.5, (m) => m.steckbrief([2, 1, 0], [[0, -1, 0], [0, 5, 0], [0, 3, 4]])[0], { fallen: [[0.5, t(r`$3-5$ ist negativ.`, r`$3-5$ es negativo.`, r`$3-5$ is negative.`), () => 4 / 8], [-2, t(r`Teile $4$ durch $-8$, nicht umgekehrt.`, r`Divide $4$ entre $-8$, no al revés.`, r`Divide $4$ by $-8$, not the other way round.`), () => -8 / 4]] }),
        zahl(t(r`$x$-Koordinate des Scheitelpunkts`, r`Coordenada $x$ del vértice`, r`$x$-coordinate of the vertex`), 2, (m) => { const [a, b, c] = m.steckbrief([2, 1, 0], [[0, -1, 0], [0, 5, 0], [0, 3, 4]]); return m.extrem((x) => a * x * x + b * x + c, -9, 9); }, { fallen: [[3, t(r`Rechne $(-1+5)\geteilt2$, nicht $(1+5)\geteilt2$.`, r`Calcula $(-1+5)\geteilt2$, no $(1+5)\geteilt2$.`, r`Work out $(-1+5)\geteilt2$, not $(1+5)\geteilt2$.`), () => (1 + 5) / 2]] }),
        zahl(t(r`$y$-Koordinate des Scheitelpunkts`, r`Coordenada $y$ del vértice`, r`$y$-coordinate of the vertex`), 4.5, (m) => { const [a, b, c] = m.steckbrief([2, 1, 0], [[0, -1, 0], [0, 5, 0], [0, 3, 4]]); return a * 4 + b * 2 + c; }, { fallen: [[-9, t(r`Der Faktor $a$ fehlt noch.`, r`Falta el factor $a$.`, r`The factor $a$ is still missing.`), () => 3 * -3]] }),
      ],
      tipp: t(r`Setze $x=3$ und $y=4$ in die Gleichung ein. Der Scheitelpunkt liegt in der Mitte der Nullstellen.`, r`Sustituye $x=3$ e $y=4$ en la ecuación. El vértice está en el centro entre los ceros.`, r`Put $x=3$ and $y=4$ into the equation. The vertex is halfway between the zeros.`),
      schritte: [
        s(t(r`$P$ einsetzen`, r`Sustituir $P$`, r`Put in $P$`), r`$$a\mul(3+1)(3-5)=4$$`, r`$$-8a=4\RA a=-0.5$$`),
        s(t('Mitte der Nullstellen', 'Centro entre los ceros', 'Halfway between the zeros'), r`$$\frac{-1+5}{2}=2$$`),
        s(t('Höhe', 'Altura', 'Height'), r`$$-0.5\mal(2+1)\mal(2-5)=4.5$$`, t(r`Der Scheitelpunkt ist $\pt{S}{2}{4.5}$.`, r`El vértice es $\pt{S}{2}{4.5}$.`, r`The vertex is $\pt{S}{2}{4.5}$.`)),
      ] },
    { id: 'beruehren', niveau: 2, punkte: 4, rechner: false,
      titel: t('Schneiden, berühren, verfehlen', 'Cortar, tocar o pasar de largo', 'Cross, touch or miss'),
      aufgabe: [t(r`Die Parabel $p$ hat die Gleichung $y=x^2-3x+1$. Wie viele gemeinsame Punkte hat sie mit den Geraden?`, r`La parábola $p$ tiene la ecuación $y=x^2-3x+1$. ¿Cuántos puntos comunes tiene con cada recta?`, r`The parabola $p$ has the equation $y=x^2-3x+1$. How many points does it have in common with each line?`)],
      felder: [
        wahl(r`$y=x-3$`, ANZAHL, 1, (m) => gemeinsam(m, (x) => x * x - 3 * x + 1, (x) => x - 3), { warum: [t(r`Berechne die Diskriminante noch einmal: $16-16$.`, r`Vuelve a calcular el discriminante: $16-16$.`, r`Work out the discriminant again: $16-16$.`), null, t(r`Aus $x^2-4x+4=0$ wird $(x-2)^2=0$. Wie viele Lösungen sind das?`, r`$x^2-4x+4=0$ es $(x-2)^2=0$. ¿Cuántas soluciones hay?`, r`$x^2-4x+4=0$ is $(x-2)^2=0$. How many solutions is that?`)] }),
        wahl(r`$y=2x-6$`, ANZAHL, 0, (m) => gemeinsam(m, (x) => x * x - 3 * x + 1, (x) => 2 * x - 6), { warum: [null, t(r`$D=25-28$ ist nicht $0$.`, r`$D=25-28$ no es $0$.`, r`$D=25-28$ is not $0$.`), t(r`$D=25-28$ ist negativ.`, r`$D=25-28$ es negativo.`, r`$D=25-28$ is negative.`)] }),
        zahl(t(r`Für welches $n$ berührt die Gerade $y=-x+n$ die Parabel?`, r`¿Para qué valor de $n$ toca la recta $y=-x+n$ a la parábola en un solo punto?`, r`For which $n$ does the line $y=-x+n$ touch the parabola?`), 0, (m) => { const d = (x) => x * x - 3 * x + 1 + x; return d(m.extrem(d, -9, 9)); }, { fallen: [[1, t(r`Dann schneidet sie zweimal: $x^2-2x=0$ hat zwei Lösungen.`, r`Entonces la corta dos veces: $x^2-2x=0$ tiene dos soluciones.`, r`Then it crosses twice: $x^2-2x=0$ has two solutions.`)]] }),
      ],
      tipp: t(r`Setze gleich und berechne $D$. Berühren heißt $D=0$.`, r`Iguala y calcula $D$. Tocar en un solo punto significa $D=0$.`, r`Set equal and work out $D$. Touching means $D=0$.`),
      schritte: [
        s(r`$y=x-3$`, r`$$x^2-3x+1=x-3$$`, r`$$x^2-4x+4=(x-2)(x-2)=0$$`, t(r`Nur $x=2$ passt. Die Gerade berührt die Parabel.`, r`Solo sirve $x=2$. La recta toca la parábola en un punto.`, r`Only $x=2$ works. The line touches the parabola.`)),
        s(r`$y=2x-6$`, r`$$x^2-5x+7=0$$`, r`$$D=25-4\mal7=-3$$`, t('Kein gemeinsamer Punkt.', 'Ningún punto común.', 'No common point.')),
        s(r`$y=-x+n$`, r`$$x^2-2x+1-n=0$$`, r`$$D=4-4\mul(1-n)=4n$$`, t(r`$D=0$ gilt genau für $n=0$.`, r`$D=0$ solo se cumple para $n=0$.`, r`$D=0$ is true exactly for $n=0$.`)),
      ] },
    { id: 'kleinstes-produkt', niveau: 2, punkte: 4, rechner: false,
      titel: t('Das kleinste Produkt', 'El producto más pequeño', 'The smallest product'),
      aufgabe: [t(r`Eine Zahl ist um $18$ größer als eine andere. Welches Zahlenpaar hat das kleinste Produkt?`, r`Un número es $18$ unidades mayor que otro. ¿Qué par de números tiene el producto más pequeño?`, r`One number is $18$ greater than another. Which pair of numbers has the smallest product?`)],
      felder: [
        zahl(t('Die kleinere Zahl', 'El número menor', 'The smaller number'), -9, (m) => m.extrem((x) => x * (x + 18), -40, 40), { fallen: [[0, t(r`$0\mal18=0$ geht noch kleiner: Nimm eine negative und eine positive Zahl.`, r`$0\mal18=0$, pero se puede bajar más: toma un número negativo y otro positivo.`, r`$0\mal18=0$ can be beaten: take a negative and a positive number.`)], [9, t('Das ist die größere der beiden Zahlen.', 'Ese es el mayor de los dos números.', 'That is the larger of the two numbers.'), () => -9 + 18]] }),
        zahl(t('Das kleinste Produkt', 'El producto más pequeño', 'The smallest product'), -81, (m) => { const f = (x) => x * (x + 18); return f(m.extrem(f, -40, 40)); }, { fallen: [[81, t('Minus mal plus ergibt minus.', 'Menos por más da menos.', 'Minus times plus gives minus.'), () => 9 * 9]] }),
      ],
      tipp: t(r`Nenne die kleinere Zahl $x$. Dann ist die andere $x+18$. Auch negative Zahlen sind erlaubt.`, r`Llama $x$ al número menor. El otro es $x+18$. También se permiten números negativos.`, r`Call the smaller number $x$. The other one is $x+18$. Negative numbers are allowed too.`),
      schritte: [
        s(t('Term', 'Expresión', 'Expression'), r`$$P(x)=x\mul(x+18)=x^2+18x$$`),
        s(t('Nullstellen', 'Ceros', 'Zeros'), t(r`$P(x)$ ist $0$ bei $x=0$ und $x=-18$. In der Mitte liegt $x=-9$.`, r`$P(x)$ vale $0$ en $x=0$ y en $x=-18$. En el centro está $x=-9$.`, r`$P(x)$ is $0$ at $x=0$ and $x=-18$. Halfway between them is $x=-9$.`)),
        s(t('Kleinster Wert', 'Valor mínimo', 'Smallest value'), r`$$P(-9)=-9\mal9=-81$$`, t(r`Die Parabel ist nach oben offen, also ist das wirklich der kleinste Wert. Die Zahlen sind $-9$ und $9$.`, r`La parábola se abre hacia arriba, así que es realmente el valor mínimo. Los números son $-9$ y $9$.`, r`The parabola opens upwards, so this really is the smallest value. The numbers are $-9$ and $9$.`)),
      ] },
    { id: 'reststueck', niveau: 3, punkte: 6, rechner: true,
      titel: t('Das beste Brett aus dem Reststück', 'La mejor tabla del retazo', 'The best board from the offcut'),
      aufgabe: [t(r`Vom Regalbau ist ein Holzstück übrig: ein rechtwinkliges Dreieck, unten $80$ cm und links $50$ cm lang. Daraus soll ein möglichst großes Rechteck gesägt werden. Eine Ecke liegt im rechten Winkel, die Ecke gegenüber auf der schrägen Kante. Dort gilt $y=50-0.625x$.`, r`De una estantería sobró un trozo de madera: un triángulo rectángulo de $80$ cm abajo y $50$ cm a la izquierda. De él se quiere cortar un rectángulo lo más grande posible. Una esquina está en el ángulo recto y la opuesta, en el borde inclinado. Ahí se cumple $y=50-0.625x$.`, r`A piece of wood is left over from building shelves: a right-angled triangle, $80$ cm long at the bottom and $50$ cm on the left. The largest possible rectangle is to be cut from it. One corner is at the right angle, the opposite corner lies on the sloping edge. There, $y=50-0.625x$.`),
        { figur: { x: [-14, 88], y: [-9, 55], flaechen: [{ ecken: [[0, 0], [24, 0], [24, 35], [0, 35]] }], strecken: [{ von: [0, 0], nach: [80, 0], mass: 80, einheit: 'cm' }, { von: [80, 0], nach: [0, 50] }, { von: [0, 50], nach: [0, 0], mass: 50, einheit: 'cm', seite: 1 }, { von: [24, 0], nach: [24, 35], n: 'y', stil: 'sek' }, { von: [0, 35], nach: [24, 35], n: 'x', seite: 1, stil: 'sek' }], winkel: [{ m: [0, 0], von: 0, bis: 90, recht: true }] },
          alt: t('Rechtwinkliges Dreieck, 80 cm breit und 50 cm hoch. Darin ein Rechteck mit Breite x und Höhe y, dessen rechte obere Ecke auf der schrägen Kante liegt.', 'Triángulo rectángulo de 80 cm de ancho y 50 cm de alto. Dentro, un rectángulo de ancho x y altura y cuya esquina superior derecha está en el borde inclinado.', 'Right-angled triangle, 80 cm wide and 50 cm high. Inside it is a rectangle with width x and height y whose top right corner lies on the sloping edge.') }],
      felder: [
        zahl(t(r`Für welche Breite $x$ ist die Fläche am größten?`, r`¿Para qué ancho $x$ es máxima el área?`, r`For which width $x$ is the area greatest?`), 40, (m) => m.maxStelle((x) => x * (50 - 0.625 * x), 0, 80), { einheit: 'cm', fallen: [[80, t(r`Dann ist die Höhe $0$ und es bleibt kein Rechteck übrig.`, r`Entonces la altura es $0$ y no queda ningún rectángulo.`, r`Then the height is $0$ and there is no rectangle left.`), () => 50 / 0.625]] }),
        zahl(t(r`Höhe $y$ dieses Rechtecks`, r`Altura $y$ de ese rectángulo`, r`Height $y$ of this rectangle`), 25, (m) => 50 - 0.625 * m.maxStelle((x) => x * (50 - 0.625 * x), 0, 80), { einheit: 'cm' }),
        zahl(t('Größter Flächeninhalt', 'Área máxima', 'Greatest area'), 1000, (m) => m.gipfel((x) => x * (50 - 0.625 * x), 0, 80), { tol: 0.001, einheit: 'cm²', fallen: [[2000, t('Das ist der Flächeninhalt des ganzen Dreiecks.', 'Esa es el área de todo el triángulo.', 'That is the area of the whole triangle.'), () => (80 * 50) / 2]] }),
        zahl(t('Wie viel Prozent des Holzes wird dann genutzt?', '¿Qué porcentaje de la madera se aprovecha entonces?', 'What percentage of the wood is used then?'), 50, (m) => (100 * m.gipfel((x) => x * (50 - 0.625 * x), 0, 80)) / 2000, { tol: 0.001, prozent: true, einheit: '%', fallen: [[25, t(r`Vergleiche mit dem Dreieck, nicht mit dem Rechteck aus $80$ cm und $50$ cm.`, r`Compara con el triángulo, no con el rectángulo de $80$ cm por $50$ cm.`, r`Compare with the triangle, not with the rectangle of $80$ cm by $50$ cm.`), () => (100 * 1000) / (80 * 50)]] }),
      ],
      tipp: t(r`Der Flächeninhalt ist $x\mul y$. Ersetze $y$. Suche dann die Nullstellen dieses Terms.`, r`El área es $x\mul y$. Sustituye $y$. Después busca los ceros de esa expresión.`, r`The area is $x\mul y$. Replace $y$. Then look for the zeros of this expression.`),
      schritte: [
        s(t('Term', 'Expresión', 'Expression'), r`$$A(x)=x\mul(50-0.625x)$$`),
        s(t('Nullstellen und Mitte', 'Ceros y centro', 'Zeros and midpoint'), t(r`$A(x)$ ist $0$ für $x=0$ und für $x=80$. Die Mitte ist $x=40$. Die Parabel ist nach unten offen, also liegt dort das Maximum.`, r`$A(x)$ vale $0$ para $x=0$ y para $x=80$. El centro es $x=40$. La parábola se abre hacia abajo, así que ahí está el máximo.`, r`$A(x)$ is $0$ for $x=0$ and for $x=80$. Halfway is $x=40$. The parabola opens downwards, so the maximum is there.`)),
        s(t('Höhe und Fläche', 'Altura y área', 'Height and area'), r`$$y=50-0.625\mal40=25$$`, r`$$A(40)=40\mal25=1000$$`),
        s(t('Anteil', 'Porcentaje', 'Percentage'), t(r`Das Dreieck hat $\frac12\mal80\mal50=2000$ cm². Genutzt wird genau die Hälfte, also $\pz{50}$.`, r`El triángulo tiene $\frac12\mal80\mal50=2000$ cm². Se aprovecha justo la mitad, es decir, el $\pz{50}$.`, r`The triangle has $\frac12\mal80\mal50=2000$ cm². Exactly half is used, that is $\pz{50}$.`)),
      ] },
    { id: 'wasserstrahl', niveau: 3, punkte: 6, rechner: true,
      titel: t('Der Wasserstrahl am Hang', 'El chorro de agua en la ladera', 'The water jet on the slope'),
      aufgabe: [t(r`Am Fuß eines Hangs liegt ein Gartenschlauch. Sein Strahl folgt der Parabel $f(x)=-0.25x^2+2x$. Der Hang steigt gerade an: $g(x)=0.5x$. Alle Angaben sind in Metern.`, r`Al pie de una ladera hay una manguera. Su chorro sigue la parábola $f(x)=-0.25x^2+2x$. La ladera sube en línea recta: $g(x)=0.5x$. Todas las medidas están en metros.`, r`A garden hose lies at the foot of a slope. Its jet follows the parabola $f(x)=-0.25x^2+2x$. The slope rises in a straight line: $g(x)=0.5x$. All measurements are in metres.`),
        { plot: { x: [-1, 9], y: [-1, 5], kurven: [{ f: strahl, von: 0, bis: 6, n: 'f', nx: 3.6, ny: -9 }, { f: hang, von: 0, bis: 9, stil: 'sek', n: 'g', nx: 7.4, ny: 24 }] },
          alt: t('Ein Parabelbogen f beginnt im Ursprung und trifft weiter rechts auf die ansteigende Gerade g.', 'Un arco de parábola f empieza en el origen y más a la derecha choca con la recta ascendente g.', 'A parabolic arch f starts at the origin and meets the rising line g further to the right.') }],
      felder: [
        zahl(t(r`Bei welchem $x$ trifft das Wasser den Hang?`, r`¿En qué $x$ llega el agua a la ladera?`, r`At which $x$ does the water hit the slope?`), 6, (m) => Math.max(...m.nullstellen((x) => strahl(x) - hang(x))), { einheit: 'm', fallen: [[8, t(r`Das gilt für ebenen Boden ($y=0$). Hier steigt der Boden an.`, r`Eso vale para un suelo plano ($y=0$). Aquí el suelo sube.`, r`That is true for level ground ($y=0$). Here the ground rises.`), (m) => Math.max(...m.nullstellen(strahl))], [0, t('Dort startet der Strahl.', 'Ahí empieza el chorro.', 'That is where the jet starts.')]] }),
        zahl(t('Wie hoch über dem Fuß des Hangs liegt dieser Punkt?', '¿A qué altura sobre el pie de la ladera está ese punto?', 'How high above the foot of the slope is this point?'), 3, (m) => hang(Math.max(...m.nullstellen((x) => strahl(x) - hang(x)))), { einheit: 'm' }),
        zahl(t('Wie weit ist der Strahl senkrecht höchstens über dem Hang?', '¿Cuál es la distancia vertical máxima entre el chorro y la ladera?', 'What is the greatest vertical distance between the jet and the slope?'), 2.25, (m) => m.gipfel((x) => strahl(x) - hang(x), 0, 6), { tol: 0.001, einheit: 'm', fallen: [[4, t('Das ist die größte Höhe des Strahls über dem Fuß. Gefragt ist der Abstand zum Hang.', 'Esa es la altura máxima del chorro sobre el pie. Se pide la distancia a la ladera.', 'That is the greatest height of the jet above the foot. You need the distance to the slope.'), (m) => Math.round(m.gipfel(strahl, 0, 8) * 1e6) / 1e6], [2, t(r`Der größte Abstand liegt nicht über dem Scheitelpunkt bei $x=4$. Untersuche die Differenz $f(x)-g(x)$.`, r`La distancia máxima no está en el vértice, en $x=4$. Estudia la diferencia $f(x)-g(x)$.`, r`The greatest distance is not at the vertex, $x=4$. Look at the difference $f(x)-g(x)$.`), () => strahl(4) - hang(4)]] }),
      ],
      tipp: t(r`Der senkrechte Abstand ist $f(x)-g(x)$. Auch das ist eine quadratische Funktion.`, r`La distancia vertical es $f(x)-g(x)$. También es una función cuadrática.`, r`The vertical distance is $f(x)-g(x)$. That is a quadratic function as well.`),
      schritte: [
        s(t('Gleichsetzen', 'Igualar', 'Set equal'), r`$$-0.25x^2+2x=0.5x$$`, t(r`Alles nach links und ausklammern:`, r`Todo a la izquierda y factor común:`, r`Move everything to the left and factor out:`), r`$$\begin{aligned}-0.25x^2+1.5x&=0\\-0.25x\mul(x-6)&=0\end{aligned}$$`, t(r`$x=0$ ist der Start, bei $x=6$ trifft das Wasser den Hang.`, r`$x=0$ es la salida; en $x=6$ el agua llega a la ladera.`, r`$x=0$ is the start; at $x=6$ the water hits the slope.`)),
        s(t('Höhe', 'Altura', 'Height'), r`$$g(6)=0.5\mal6=3$$`),
        s(t('Größter Abstand', 'Distancia máxima', 'Greatest distance'), t(r`Die Differenz $d(x)=-0.25x^2+1.5x$ ist $0$ bei $x=0$ und $x=6$. In der Mitte, bei $x=3$, ist sie am größten:`, r`La diferencia $d(x)=-0.25x^2+1.5x$ vale $0$ en $x=0$ y $x=6$. En el centro, en $x=3$, es máxima:`, r`The difference $d(x)=-0.25x^2+1.5x$ is $0$ at $x=0$ and $x=6$. Halfway, at $x=3$, it is greatest:`), r`$$\begin{aligned}d(3)&=-0.25\mal9+1.5\mal3\\&=2.25\end{aligned}$$`),
      ] },
  ],
};
