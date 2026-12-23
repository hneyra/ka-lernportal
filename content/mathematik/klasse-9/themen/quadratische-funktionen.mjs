import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

/** Scheitelpunkt [x, y] einer Parabel, numerisch über die Symmetrie: f(x−h) = f(x+h) */
const scheitel = (f) => { const [u, v, w] = [f(-1), f(0), f(1)], a = (u + w) / 2 - v, x = (u - w) / (4 * a); return [x, f(x)]; };
const f6 = (x) => 0.25 * (x - 6) ** 2 - 5, bild = (x) => 1.5 * (x + 4) ** 2 - 2, f18 = (x) => x * x - 18 * x + 70, f05 = (x) => -0.5 * x * x + 8 * x - 21;

export default {
  id: 'quadratische-funktionen', reihe: 20, bereich: 'funktionen', farbe: 'gruen', vorher: ['klasse-8/lineare-funktionen', 'klasse-8/binomische-formeln'],
  slug: t('quadratische-funktionen', 'funciones-cuadraticas', 'quadratic-functions'),
  titel: t('Quadratische Funktionen und Parabeln', 'Funciones cuadráticas y parábolas', 'Quadratic functions and parabolas'),
  kurz: t(
    'Scheitelpunkt ablesen, Parabeln verschieben und mit der quadratischen Ergänzung umformen.',
    'Leer el vértice, desplazar parábolas y transformar completando el cuadrado.',
    'Read off the vertex, shift parabolas and rewrite them by completing the square.',
  ),
  suche: t(
    'Parabel Normalparabel Scheitelpunkt Scheitelpunktform Normalform quadratische Ergänzung Streckfaktor verschieben spiegeln',
    'parábola vértice forma canónica forma general completar el cuadrado factor de dilatación desplazar reflejar',
    'parabola vertex form completing the square stretch factor shift translate reflect standard form',
  ),
  merke: [
    { titel: t('Der Faktor vor dem Quadrat', 'El factor delante del cuadrado', 'The factor in front of the square'), text: [
      t(r`Der Graph von $y=x^2$ heißt **Normalparabel**. In $y=a\mul x^2$ (mit $a\ne0$) bestimmt $a$ die Form: Bei $a>0$ ist die Parabel nach oben offen, bei $a<0$ nach unten. Liegt $a$ zwischen $-1$ und $1$, ist sie breiter als die Normalparabel, sonst schmaler (bei $1$ und $-1$ gleich breit).`, r`La gráfica de $y=x^2$ es la **parábola básica**. En $y=a\mul x^2$ (con $a\ne0$), $a$ determina la forma: si $a>0$, la parábola se abre hacia arriba; si $a<0$, hacia abajo. Si $a$ está entre $-1$ y $1$, es más ancha que la básica; si no, más estrecha (con $1$ y $-1$, igual de ancha).`, r`The graph of $y=x^2$ is the **standard parabola**. In $y=a\mul x^2$ (with $a\ne0$), $a$ sets the shape: for $a>0$ the parabola opens upwards, for $a<0$ downwards. If $a$ is between $-1$ and $1$, it is wider than the standard parabola, otherwise narrower (equally wide for $1$ and $-1$).`),
      { plot: { x: [-4, 4], y: [-4, 5], kurven: [{ f: (x) => x * x, n: 'a = 1', nx: 1.98, ny: 6 }, { f: (x) => 0.25 * x * x, stil: 'sek', n: 'a = 1/4', nx: 2.2, ny: 22 }, { f: (x) => -x * x, stil: 'hilf', n: 'a = −1', nx: 1.5, ny: 6 }] },
        alt: t('Drei Parabeln mit dem Scheitelpunkt im Ursprung: die Normalparabel, eine breitere nach oben offene und eine nach unten offene.', 'Tres parábolas con el vértice en el origen: la básica, una más ancha abierta hacia arriba y otra abierta hacia abajo.', 'Three parabolas with their vertex at the origin: the standard parabola, a wider one opening upwards and one opening downwards.') },
    ] },
    { titel: t('Scheitelpunktform', 'Forma canónica', 'Vertex form'), text: [
      t(r`Der **Scheitelpunkt** $S$ ist der tiefste oder höchste Punkt. Aus dieser Form liest du ihn direkt ab:`, r`El **vértice** $S$ es el punto más bajo o más alto. En esta forma se lee directamente:`, r`The **vertex** $S$ is the lowest or highest point. You can read it off directly from this form:`),
      r`$$f(x)=a\mul(x-d)^2+e$$`, r`$$\pt{S}{d}{e}$$`,
      t(r`$d$ verschiebt die Parabel nach rechts (bei negativem $d$ nach links), $e$ nach oben (bei negativem $e$ nach unten).`, r`$d$ desplaza la parábola hacia la derecha (si $d$ es negativo, hacia la izquierda) y $e$ hacia arriba (si $e$ es negativo, hacia abajo).`, r`$d$ moves the parabola to the right (to the left if $d$ is negative), $e$ moves it up (down if $e$ is negative).`),
    ] },
    { titel: t('Quadratische Ergänzung', 'Completar el cuadrado', 'Completing the square'), text: [
      t(r`So kommst du von $x^2+px+q$ zur Scheitelpunktform: Halbiere die Zahl vor $x$ und quadriere sie. Addiere das Ergebnis und ziehe es gleich wieder ab.`, r`Así pasas de $x^2+px+q$ a la forma canónica: divide por dos el número que acompaña a $x$ y elévalo al cuadrado. Suma el resultado y réstalo enseguida.`, r`This is how you get from $x^2+px+q$ to vertex form: halve the number in front of $x$ and square it. Add the result and take it away again straight away.`),
      r`$$\begin{aligned}&x^2+10x+18\\&=x^2+10x+25-25+18\\&=(x+5)^2-7\end{aligned}$$`,
    ] },
    { titel: t('Was die anderen Formen verraten', 'Qué muestran las otras formas', 'What the other forms tell you'), text: [
      t(r`In $f(x)=ax^2+bx+c$ ist $c$ der Wert bei $x=0$: Dort schneidet die Parabel die $y$-Achse. In $f(x)=a\mul(x-x_1)(x-x_2)$ siehst du die Nullstellen $x_1$ und $x_2$. Der Scheitelpunkt liegt genau in der Mitte dazwischen.`, r`En $f(x)=ax^2+bx+c$, $c$ es el valor en $x=0$: ahí la parábola corta el eje $y$. En $f(x)=a\mul(x-x_1)(x-x_2)$ se ven los ceros $x_1$ y $x_2$. El vértice está justo en el centro entre ellos.`, r`In $f(x)=ax^2+bx+c$, $c$ is the value at $x=0$: that is where the parabola crosses the $y$-axis. In $f(x)=a\mul(x-x_1)(x-x_2)$ you can see the zeros $x_1$ and $x_2$. The vertex lies exactly halfway between them.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Bestimme den Scheitelpunkt der Parabel zu $f(x)=2x^2-16x+27$.`, r`Halla el vértice de la parábola de $f(x)=2x^2-16x+27$.`, r`Find the vertex of the parabola $f(x)=2x^2-16x+27$.`)],
    schritte: [
      s(t('Faktor ausklammern', 'Sacar factor común', 'Factor out'), t(r`Nur aus den Gliedern mit $x$:`, r`Solo en los términos con $x$:`, r`Only from the terms with $x$:`), r`$$f(x)=2\mul(x^2-8x)+27$$`),
      s(t('Ergänzen', 'Completar', 'Complete the square'), t(r`Die Hälfte von $8$ ist $4$, und $4^2=16$:`, r`La mitad de $8$ es $4$, y $4^2=16$:`, r`Half of $8$ is $4$, and $4^2=16$:`), r`$$f(x)=2\mul(x^2-8x+16-16)+27$$`),
      s(t('Binom bilden', 'Formar el cuadrado', 'Write as a square'), t(r`Die $-16$ kommt mal $2$ aus der Klammer:`, r`El $-16$ sale del paréntesis multiplicado por $2$:`, r`The $-16$ leaves the bracket multiplied by $2$:`), r`$$\begin{aligned}f(x)&=2\mul(x-4)^2-32+27\\&=2\mul(x-4)^2-5\end{aligned}$$`),
    ],
    bild: { plot: { x: [-1, 8], y: [-6, 6], kurven: [{ f: (x) => 2 * x * x - 16 * x + 27, n: 'f', nx: 6.1 }], punkte: [{ x: 4, y: -5, n: 'S', lage: 'ru' }] },
      alt: t('Nach oben offene Parabel mit dem Scheitelpunkt S(4 | −5).', 'Parábola abierta hacia arriba con vértice S(4; −5).', 'Parabola opening upwards with vertex S(4, −5).') },
    antwort: t(r`Der Scheitelpunkt ist $\pt{S}{4}{-5}$.`, r`El vértice es $\pt{S}{4}{-5}$.`, r`The vertex is $\pt{S}{4}{-5}$.`),
  },
  fehler: [
    { titel: t('Vorzeichen in der Klammer', 'El signo dentro del paréntesis', 'The sign in the bracket'), text: [t(r`$(x+5)^2$ gehört zu $x=-5$, nicht zu $5$. Frage dich: Wann ist die Klammer $0$?`, r`$(x+5)^2$ corresponde a $x=-5$, no a $5$. Pregúntate: ¿cuándo vale $0$ el paréntesis?`, r`$(x+5)^2$ belongs to $x=-5$, not to $5$. Ask yourself: when is the bracket $0$?`)] },
    { titel: t('Den Faktor vor der Klammer vergessen', 'Olvidar el factor delante del paréntesis', 'Forgetting the factor in front of the bracket'), text: [t(r`Im Beispiel wird aus der $-16$ in der Klammer draußen $2\mal(-16)=-32$.`, r`En el ejemplo, el $-16$ del paréntesis se convierte fuera en $2\mal(-16)=-32$.`, r`In the example, the $-16$ inside the bracket becomes $2\mal(-16)=-32$ outside.`)] },
    { titel: t('Nur ergänzen, nicht abziehen', 'Sumar sin restar', 'Adding without taking away'), text: [t('Addierst du eine Zahl, musst du sie wieder abziehen. Sonst ist es eine andere Funktion.', 'Si sumas un número, tienes que restarlo después. Si no, la función es otra.', 'If you add a number, you must take it away again. Otherwise it is a different function.')] },
  ],
  aufgaben: [
    { id: 'form-lesen', niveau: 1, punkte: 4, rechner: false,
      titel: t('Alles steht schon da', 'Todo está a la vista', 'It is all there already'),
      aufgabe: [t(r`Gegeben ist $f(x)=0.25\mul(x-6)^2-5$.`, r`Sea $f(x)=0.25\mul(x-6)^2-5$.`, r`Let $f(x)=0.25\mul(x-6)^2-5$.`)],
      felder: [
        zahl(t(r`$x$-Koordinate des Scheitelpunkts`, r`Coordenada $x$ del vértice`, r`$x$-coordinate of the vertex`), 6, () => scheitel(f6)[0], { fallen: [[-6, t(r`Setze $-6$ ein: Die Klammer ist dann nicht $0$.`, r`Sustituye $-6$: el paréntesis no vale $0$.`, r`Put in $-6$: the bracket is not $0$.`)]] }),
        zahl(t(r`$y$-Koordinate des Scheitelpunkts`, r`Coordenada $y$ del vértice`, r`$y$-coordinate of the vertex`), -5, () => scheitel(f6)[1], { fallen: [[5, t(r`Achte auf das Minus vor der $5$.`, r`Fíjate en el menos delante del $5$.`, r`Mind the minus in front of the $5$.`)]] }),
        wahl(t('Wie sieht die Parabel aus?', '¿Cómo es la parábola?', 'What does the parabola look like?'), [t('nach oben offen und schmaler als die Normalparabel', 'abierta hacia arriba y más estrecha que la básica', 'opens upwards and is narrower than the standard parabola'), t('nach oben offen und breiter als die Normalparabel', 'abierta hacia arriba y más ancha que la básica', 'opens upwards and is wider than the standard parabola'), t('nach unten offen und breiter als die Normalparabel', 'abierta hacia abajo y más ancha que la básica', 'opens downwards and is wider than the standard parabola')], 1, () => { const [x, y] = scheitel(f6), a = f6(x + 1) - y; return a < 0 ? 2 : a < 1 ? 1 : 0; },
          { warum: [t(r`Eine Einheit neben dem Scheitelpunkt steigt sie nur um $0.25$.`, r`A una unidad del vértice sube solo $0.25$.`, r`One unit away from the vertex it only rises by $0.25$.`), null, t(r`Die $-5$ verschiebt nur. Über die Öffnung entscheidet der Faktor vor der Klammer.`, r`El $-5$ solo desplaza. La abertura depende del factor delante del paréntesis.`, r`The $-5$ only shifts the graph. The factor in front of the bracket decides which way it opens.`)] }),
        zahl(t(r`Wo schneidet sie die $y$-Achse? $y=$`, r`¿Dónde corta el eje $y$? $y=$`, r`Where does it cross the $y$-axis? $y=$`), 4, () => f6(0), { fallen: [[-5, t(r`Das wäre bei $x=6$. Setze $x=0$ ein.`, r`Eso es en $x=6$. Sustituye $x=0$.`, r`That is at $x=6$. Put in $x=0$.`), () => f6(6)], [-14, t(r`$(-6)^2$ ist positiv.`, r`$(-6)^2$ es positivo.`, r`$(-6)^2$ is positive.`), () => -0.25 * 36 - 5]] }),
      ],
      tipp: t(r`Der Scheitelpunkt liegt dort, wo die Klammer $0$ ist. Auf der $y$-Achse ist $x=0$.`, r`El vértice está donde el paréntesis vale $0$. En el eje $y$ se tiene $x=0$.`, r`The vertex is where the bracket is $0$. On the $y$-axis, $x=0$.`),
      schritte: [
        s(t('Scheitelpunkt', 'Vértice', 'Vertex'), t(r`Die Klammer ist $0$ für $x=6$. Also ist $\pt{S}{6}{-5}$ der Scheitelpunkt.`, r`El paréntesis vale $0$ para $x=6$. El vértice es $\pt{S}{6}{-5}$.`, r`The bracket is $0$ for $x=6$. So $\pt{S}{6}{-5}$ is the vertex.`)),
        s(t('Form', 'Forma', 'Shape'), t(r`$a=0.25$ ist positiv und kleiner als $1$: nach oben offen und breiter.`, r`$a=0.25$ es positivo y menor que $1$: se abre hacia arriba y es más ancha.`, r`$a=0.25$ is positive and less than $1$: it opens upwards and is wider.`)),
        s(t(r`$y$-Achse`, r`Eje $y$`, r`$y$-axis`), r`$$\begin{aligned}f(0)&=0.25\mal(-6)^2-5\\&=9-5=4\end{aligned}$$`),
      ] },
    { id: 'aus-dem-bild', niveau: 2, punkte: 4, rechner: false,
      titel: t('Vom Bild zur Gleichung', 'De la gráfica a la ecuación', 'From the graph to the equation'),
      aufgabe: [t(r`Die Parabel hat den Scheitelpunkt $S$ und geht durch $P$. Ihre Gleichung ist $f(x)=a\mul(x-d)^2+e$. Lies die Punkte ab und bestimme $d$, $e$ und $a$.`, r`La parábola tiene el vértice $S$ y pasa por $P$. Su ecuación es $f(x)=a\mul(x-d)^2+e$. Lee los puntos y halla $d$, $e$ y $a$.`, r`The parabola has vertex $S$ and passes through $P$. Its equation is $f(x)=a\mul(x-d)^2+e$. Read off the points and find $d$, $e$ and $a$.`),
        { plot: { x: [-8, 2], y: [-3, 6], kurven: [{ f: bild }], punkte: [{ x: -4, y: -2, n: 'S', lage: 'lu' }, { x: -2, y: 4, n: 'P', lage: 'ru' }] },
          alt: t('Nach oben offene Parabel mit Scheitelpunkt S(−4 | −2). Sie geht durch P(−2 | 4).', 'Parábola abierta hacia arriba con vértice S(−4; −2). Pasa por P(−2; 4).', 'Parabola opening upwards with vertex S(−4, −2). It passes through P(−2, 4).') }],
      felder: [
        zahl(r`$d=$`, -4, () => scheitel(bild)[0], { fallen: [[4, t(r`$d$ ist die $x$-Koordinate von $S$. In der Klammer steht dann $x-(-4)=x+4$.`, r`$d$ es la coordenada $x$ de $S$. En el paréntesis queda $x-(-4)=x+4$.`, r`$d$ is the $x$-coordinate of $S$. The bracket then reads $x-(-4)=x+4$.`)]] }),
        zahl(r`$e=$`, -2, () => scheitel(bild)[1]),
        zahl(r`$a=$`, 1.5, (m) => m.nullstellen((a) => a * (-2 + 4) ** 2 - 2 - 4, -9, 9)[0], { fallen: [[3, t(r`Du hast durch $2$ geteilt. In der Gleichung steht aber $2^2$.`, r`Dividiste entre $2$. Pero en la ecuación aparece $2^2$.`, r`You divided by $2$. But the equation contains $2^2$.`), () => (4 + 2) / 2], [0.5, t(r`Von $S$ bis $P$ geht es $6$ nach oben, nicht $2$.`, r`De $S$ a $P$ se sube $6$, no $2$.`, r`From $S$ to $P$ you go up $6$, not $2$.`), () => (4 - 2) / 4]] }),
      ],
      tipp: t(r`Setze zuerst $S$ ein. Dann setzt du die Koordinaten von $P$ für $x$ und $f(x)$ ein und löst nach $a$ auf.`, r`Primero usa $S$. Después sustituye las coordenadas de $P$ en $x$ y $f(x)$ y despeja $a$.`, r`Use $S$ first. Then put the coordinates of $P$ in for $x$ and $f(x)$ and solve for $a$.`),
      schritte: [
        s(t('Scheitelpunkt', 'Vértice', 'Vertex'), t(r`$\pt{S}{-4}{-2}$, also $d=-4$ und $e=-2$:`, r`$\pt{S}{-4}{-2}$, así que $d=-4$ y $e=-2$:`, r`$\pt{S}{-4}{-2}$, so $d=-4$ and $e=-2$:`), r`$$y=a\mul(x+4)^2-2$$`),
        s(t(r`$P$ einsetzen`, r`Sustituir $P$`, r`Put in $P$`), t(r`$\pt{P}{-2}{4}$ liegt auf der Parabel:`, r`$\pt{P}{-2}{4}$ está en la parábola:`, r`$\pt{P}{-2}{4}$ lies on the parabola:`), r`$$a\mul(-2+4)^2-2=4$$`, r`$$4a=6\RA a=1.5$$`),
      ] },
    { id: 'ergaenzen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Quadratisch ergänzen', 'Completar el cuadrado', 'Completing the square'),
      aufgabe: [t(r`Bringe $f(x)=x^2-18x+70$ in die Form $f(x)=(x-d)^2+e$.`, r`Lleva $f(x)=x^2-18x+70$ a la forma $f(x)=(x-d)^2+e$.`, r`Write $f(x)=x^2-18x+70$ in the form $f(x)=(x-d)^2+e$.`)],
      felder: [
        zahl(t('Welche Zahl ergänzt du und ziehst sie wieder ab?', '¿Qué número sumas y luego restas?', 'Which number do you add and take away again?'), 81, () => (scheitel(f18)[0]) ** 2, { fallen: [[9, t(r`Das ist die Hälfte. Quadriere sie noch.`, r`Esa es la mitad. Falta elevarla al cuadrado.`, r`That is the half. You still need to square it.`), () => 18 / 2], [324, t(r`Erst halbieren, dann quadrieren.`, r`Primero divide por dos y luego eleva al cuadrado.`, r`Halve first, then square.`), () => 18 ** 2]] }),
        zahl(r`$d=$`, 9, () => scheitel(f18)[0], { fallen: [[-9, t(r`In der Klammer steht $x-9$. Sie ist $0$ für $x=9$.`, r`En el paréntesis queda $x-9$. Vale $0$ para $x=9$.`, r`The bracket reads $x-9$. It is $0$ for $x=9$.`)]] }),
        zahl(r`$e=$`, -11, () => scheitel(f18)[1], { fallen: [[151, t(r`Die ergänzte Zahl musst du wieder abziehen.`, r`El número que sumaste hay que restarlo después.`, r`You have to take the added number away again.`), () => 70 + 81], [70, t('Die Zahl am Ende ändert sich beim Ergänzen.', 'El número del final cambia al completar el cuadrado.', 'The number at the end changes when you complete the square.')]] }),
      ],
      tipp: t(r`Die Hälfte von $18$ ist wichtig.`, r`La mitad de $18$ es importante.`, r`Half of $18$ is important.`),
      schritte: [
        s(t('Halbieren und quadrieren', 'Mitad y cuadrado', 'Halve and square'), r`$$18\geteilt2=9\qquad9^2=81$$`),
        s(t('Ergänzen', 'Completar', 'Complete'), r`$$f(x)=x^2-18x+81-81+70$$`),
        s(t('Zusammenfassen', 'Reunir', 'Simplify'), r`$$f(x)=(x-9)^2-11$$`, t(r`Also ist $d=9$ und $e=-11$.`, r`Así, $d=9$ y $e=-11$.`, r`So $d=9$ and $e=-11$.`)),
      ] },
    { id: 'verschieben', niveau: 2, punkte: 4, rechner: false,
      titel: t('Eine Parabel auf Reisen', 'Una parábola de viaje', 'A parabola on the move'),
      aufgabe: [t(r`Eine verschobene Normalparabel hat die Gleichung $y=(x+5)^2+2$.`, r`Una parábola básica desplazada tiene la ecuación $y=(x+5)^2+2$.`, r`A shifted standard parabola has the equation $y=(x+5)^2+2$.`)],
      felder: [
        wahl(t(r`Wie wurde $y=x^2$ verschoben?`, r`¿Cómo se desplazó $y=x^2$?`, r`How was $y=x^2$ shifted?`), [t(r`$5$ nach rechts und $2$ nach oben`, r`$5$ hacia la derecha y $2$ hacia arriba`, r`$5$ to the right and $2$ up`), t(r`$5$ nach links und $2$ nach oben`, r`$5$ hacia la izquierda y $2$ hacia arriba`, r`$5$ to the left and $2$ up`), t(r`$2$ nach links und $5$ nach oben`, r`$2$ hacia la izquierda y $5$ hacia arriba`, r`$2$ to the left and $5$ up`), t(r`$5$ nach links und $2$ nach unten`, r`$5$ hacia la izquierda y $2$ hacia abajo`, r`$5$ to the left and $2$ down`)], 1, (m) => m.punkt([[5, 2], [-5, 2], [-2, 5], [-5, -2]], scheitel((x) => (x + 5) ** 2 + 2)),
          { warum: [t(r`Die Klammer ist bei $x=-5$ null, nicht bei $x=5$.`, r`El paréntesis se anula en $x=-5$, no en $x=5$.`, r`The bracket is zero at $x=-5$, not at $x=5$.`), null, t('Die Zahl in der Klammer verschiebt nach links oder rechts, die Zahl dahinter nach oben oder unten.', 'El número dentro del paréntesis desplaza a la izquierda o a la derecha; el de fuera, hacia arriba o hacia abajo.', 'The number inside the bracket shifts left or right, the number after it up or down.'), t(r`Hinter der Klammer steht $+2$. Damit wird jeder $y$-Wert größer.`, r`Detrás del paréntesis está $+2$. Así, cada valor $y$ aumenta.`, r`After the bracket there is $+2$. That makes every $y$-value greater.`)] }),
        zahl(t(r`Schreibe die Gleichung als $y=x^2+bx+c$. Dann ist $c=$`, r`Escribe la ecuación como $y=x^2+bx+c$. Entonces $c=$`, r`Write the equation as $y=x^2+bx+c$. Then $c=$`), 27, () => (0 + 5) ** 2 + 2, { fallen: [[2, t(r`Beim Auflösen der Klammer kommt noch $5^2$ dazu.`, r`Al desarrollar el paréntesis se añade $5^2$.`, r`Expanding the bracket adds another $5^2$.`)], [7, t(r`$5$ muss quadriert werden.`, r`El $5$ debe elevarse al cuadrado.`, r`The $5$ must be squared.`), () => 5 + 2]] }),
        zahl(t(r`Jetzt wird die Parabel an der $x$-Achse gespiegelt. $y$-Koordinate des neuen Scheitelpunkts:`, r`Ahora la parábola se refleja respecto al eje $x$. Coordenada $y$ del nuevo vértice:`, r`Now the parabola is reflected in the $x$-axis. $y$-coordinate of the new vertex:`), -2, () => scheitel((x) => -((x + 5) ** 2 + 2))[1], { fallen: [[2, t(r`Auch der Scheitelpunkt wird gespiegelt. Aus oben wird unten.`, r`El vértice también se refleja. Lo de arriba pasa abajo.`, r`The vertex is reflected as well. What was above is now below.`)]] }),
      ],
      tipp: t(r`Der Scheitelpunkt von $y=x^2$ ist der Ursprung. Wo liegt er jetzt?`, r`El vértice de $y=x^2$ es el origen. ¿Dónde está ahora?`, r`The vertex of $y=x^2$ is the origin. Where is it now?`),
      schritte: [
        s(t('Scheitelpunkt ablesen', 'Leer el vértice', 'Read off the vertex'), t(r`Die Klammer ist $0$ für $x=-5$. Der Scheitelpunkt ist also $\pt{S}{-5}{2}$: vom Ursprung $5$ nach links und $2$ nach oben.`, r`El paréntesis vale $0$ para $x=-5$. El vértice es entonces $\pt{S}{-5}{2}$: desde el origen, $5$ hacia la izquierda y $2$ hacia arriba.`, r`The bracket is $0$ for $x=-5$. So the vertex is $\pt{S}{-5}{2}$: from the origin, $5$ to the left and $2$ up.`)),
        s(t('Klammer auflösen', 'Desarrollar', 'Expand'), r`$$\begin{aligned}y&=x^2+10x+25+2\\&=x^2+10x+27\end{aligned}$$`),
        s(t('Spiegeln', 'Reflejar', 'Reflect'), t(r`Beim Spiegeln wechselt $y$ das Vorzeichen:`, r`Al reflejar, $y$ cambia de signo:`, r`Reflecting changes the sign of $y$:`), r`$$y=-(x+5)^2-2$$`, t(r`Der Scheitelpunkt liegt jetzt bei $\pt{S}{-5}{-2}$.`, r`El vértice está ahora en $\pt{S}{-5}{-2}$.`, r`The vertex is now at $\pt{S}{-5}{-2}$.`)),
      ] },
    { id: 'mit-faktor', niveau: 3, punkte: 5, rechner: false,
      titel: t('Erst ausklammern, dann ergänzen', 'Primero factor común, luego completar', 'Factor out first, then complete'),
      aufgabe: [t(r`Untersuche $f(x)=-0.5x^2+8x-21$.`, r`Estudia $f(x)=-0.5x^2+8x-21$.`, r`Investigate $f(x)=-0.5x^2+8x-21$.`)],
      felder: [
        zahl(t(r`Klammere $-0.5$ aus: $-0.5x^2+8x=-0.5\mul(x^2+px)$ mit $p=$`, r`Saca $-0.5$ como factor común: $-0.5x^2+8x=-0.5\mul(x^2+px)$ con $p=$`, r`Factor out $-0.5$: $-0.5x^2+8x=-0.5\mul(x^2+px)$ with $p=$`), -16, () => -2 * scheitel(f05)[0], { fallen: [[-4, t(r`Du hast malgenommen. Beim Ausklammern wird geteilt.`, r`Multiplicaste. Al sacar factor común se divide.`, r`You multiplied. Factoring out means dividing.`), () => 8 * -0.5], [16, t(r`Plus geteilt durch minus ergibt minus.`, r`Más entre menos da menos.`, r`Plus divided by minus gives minus.`), () => 8 / 0.5]] }),
        zahl(t(r`An welcher Stelle hat $f$ den größten Wert? $x=$`, r`¿En qué valor de $x$ toma $f$ su valor máximo? $x=$`, r`Where does $f$ have its greatest value? $x=$`), 8, (m) => m.extrem(f05, -20, 20), { fallen: [[-8, t(r`In der Klammer steht $x-8$.`, r`En el paréntesis queda $x-8$.`, r`The bracket reads $x-8$.`)]] }),
        zahl(t(r`Größter Wert von $f$`, r`Valor máximo de $f$`, r`Greatest value of $f$`), 11, () => scheitel(f05)[1], { fallen: [[43, t(r`Die Zahl aus der Klammer kommt mal $0.5$ nach draußen.`, r`El número del paréntesis sale multiplicado por $0.5$.`, r`The number from the bracket comes out multiplied by $0.5$.`), () => 64 - 21], [-53, t(r`$-0.5\mal(-64)$ ist positiv.`, r`$-0.5\mal(-64)$ es positivo.`, r`$-0.5\mal(-64)$ is positive.`), () => -32 - 21]] }),
      ],
      tipp: t(r`Die $-21$ lässt du beim Ausklammern stehen.`, r`El $-21$ no se toca al sacar factor común.`, r`Leave the $-21$ alone when you factor out.`),
      schritte: [
        s(t('Ausklammern', 'Factor común', 'Factor out'), r`$$f(x)=-0.5\mul(x^2-16x)-21$$`),
        s(t('Ergänzen', 'Completar', 'Complete the square'), r`$$x^2-16x=(x-8)^2-64$$`),
        s(t('Klammer auflösen', 'Quitar el paréntesis', 'Remove the bracket'), r`$$\begin{aligned}&-0.5\mul(x-8)^2+32-21\\&=-0.5\mul(x-8)^2+11\end{aligned}$$`, t(r`Die Parabel ist nach unten offen. Deshalb ist $11$ der größte Wert, und zwar bei $x=8$.`, r`La parábola se abre hacia abajo. Por eso $11$ es el valor máximo, y se alcanza en $x=8$.`, r`The parabola opens downwards. So $11$ is the greatest value, at $x=8$.`)),
      ] },
    { id: 'froschsprung', niveau: 3, punkte: 5, rechner: true,
      titel: t('Der Froschsprung', 'El salto de la rana', "The frog's jump"),
      aufgabe: [t(r`Ein Frosch springt $1.6$ m weit. In der Mitte ist er am höchsten, nämlich $0.4$ m. Seine Bahn ist eine Parabel $h(x)=a\mul(x-d)^2+e$. Er startet bei $x=0$ am Boden.`, r`Una rana da un salto de $1.6$ m de largo. En el centro alcanza su altura máxima, $0.4$ m. Su trayectoria es una parábola $h(x)=a\mul(x-d)^2+e$. Sale del suelo en $x=0$.`, r`A frog jumps a distance of $1.6$ m. Halfway along it is at its highest, at $0.4$ m. Its path is a parabola $h(x)=a\mul(x-d)^2+e$. It starts from the ground at $x=0$.`),
        { figur: { x: [-0.25, 1.85], y: [-0.22, 0.6], strecken: [{ von: [-0.2, 0], nach: [1.8, 0], stil: 'achse' }, ...Array.from({ length: 32 }, (_, i) => { const p = (x) => [x, 0.4 - 0.625 * (x - 0.8) ** 2]; return { von: p(i / 20), nach: p((i + 1) / 20) }; }), { von: [0.8, 0], nach: [0.8, 0.4], mass: 0.4, einheit: 'm', stil: 'hilf' }, { von: [0, -0.06], nach: [1.6, -0.06], mass: 1.6, einheit: 'm', stil: 'achse' }], punkte: [{ p: [0.8, 0.4], n: 'S', lage: 'o' }] },
          alt: t('Flugbahn eines Frosches: ein Parabelbogen, 1,6 m breit und in der Mitte 0,4 m hoch.', 'Trayectoria de una rana: un arco de parábola de 1,6 m de ancho y 0,4 m de alto en el centro.', 'Path of a frog: a parabolic arch, 1.6 m wide and 0.4 m high in the middle.') }],
      felder: [
        zahl(r`$d=$`, 0.8, () => (0 + 1.6) / 2, { fallen: [[1.6, t('Dort landet er. Der Scheitelpunkt liegt in der Mitte.', 'Ahí cae. El vértice está en el centro.', 'That is where it lands. The vertex is in the middle.')]] }),
        zahl(r`$a=$`, -0.625, (m) => m.steckbrief([2, 1, 0], [[0, 0, 0], [0, 1.6, 0], [0, 0.8, 0.4]])[0], { fallen: [[0.625, t('Die Bahn ist nach unten offen.', 'La trayectoria se abre hacia abajo.', 'The path opens downwards.'), () => 0.4 / 0.64], [-0.5, t(r`Die Klammer steht im Quadrat: $0.8^2=0.64$.`, r`El paréntesis está al cuadrado: $0.8^2=0.64$.`, r`The bracket is squared: $0.8^2=0.64$.`), () => -0.4 / 0.8]] }),
        zahl(t(r`Wie hoch ist der Frosch bei $x=0.4$?`, r`¿A qué altura está la rana en $x=0.4$?`, r`How high is the frog at $x=0.4$?`), 0.3, (m) => { const [a, b, c] = m.steckbrief([2, 1, 0], [[0, 0, 0], [0, 1.6, 0], [0, 0.8, 0.4]]); return a * 0.16 + b * 0.4 + c; }, { einheit: 'm', fallen: [[0.2, t('Halber Weg bis zum Scheitelpunkt heißt nicht halbe Höhe. Die Bahn ist keine Gerade.', 'La mitad del camino hasta el vértice no significa la mitad de la altura. La trayectoria no es una recta.', 'Half the way to the vertex does not mean half the height. The path is not a straight line.'), () => 0.4 / 2]] }),
      ],
      tipp: t(r`Der Scheitelpunkt ist $\pt{S}{0.8}{0.4}$. Setze dann den Startpunkt ein, um $a$ zu finden.`, r`El vértice es $\pt{S}{0.8}{0.4}$. Después usa el punto de salida para hallar $a$.`, r`The vertex is $\pt{S}{0.8}{0.4}$. Then use the starting point to find $a$.`),
      schritte: [
        s(t('Scheitelpunkt', 'Vértice', 'Vertex'), t(r`Die Mitte ist $d=1.6\geteilt2=0.8$, und $e=0.4$:`, r`El centro es $d=1.6\geteilt2=0.8$, y $e=0.4$:`, r`The middle is $d=1.6\geteilt2=0.8$, and $e=0.4$:`), r`$$y=a\mul(x-0.8)^2+0.4$$`),
        s(t('Startpunkt einsetzen', 'Usar el punto de salida', 'Use the starting point'), r`$$a\mul(0-0.8)^2+0.4=0$$`, r`$$0.64a=-0.4\RA a=-0.625$$`),
        s(t('Höhe berechnen', 'Calcular la altura', 'Find the height'), r`$$h(x)=-0.625\mul(x-0.8)^2+0.4$$`, r`$$\begin{aligned}h(0.4)&=-0.625\mal0.16+0.4\\&=0.3\end{aligned}$$`, t(r`Der Frosch ist dort $0.3$ m hoch.`, r`Ahí la rana está a $0.3$ m de altura.`, r`There the frog is $0.3$ m high.`)),
      ] },
  ],
};
