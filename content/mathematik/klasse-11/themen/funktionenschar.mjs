import { t, r, s, zahl, menge, wahl } from '../../../helfer.mjs';

export default {
  id: 'funktionenschar', reihe: 50, bereich: 'funktionen', farbe: 'violett', vorher: ['wurzel-quadratisch'],
  slug: t('funktionenscharen', 'familias-de-funciones', 'families-of-functions'),
  titel: t('Funktionenscharen', 'Familias de funciones', 'Families of functions'),
  kurz: t(
    'Eine Gleichung, viele Graphen: wie ein Parameter Nullstellen und Scheitelpunkt steuert.',
    'Una ecuación, muchas gráficas: cómo un parámetro controla los ceros y el vértice.',
    'One equation, many graphs: how a parameter controls the zeros and the vertex.',
  ),
  suche: t(
    'Parameter Schar Kurvenschar Diskriminante Anzahl der Nullstellen Scheitelpunkt in Abhängigkeit quadratische Ergänzung',
    'parámetro haz de curvas discriminante número de ceros vértice en función del parámetro completar el cuadrado',
    'parameter family of curves discriminant number of zeros vertex in terms of completing the square',
  ),
  merke: [
    { titel: t('Parameter und Variable', 'Parámetro y variable', 'Parameter and variable'), text: [t(r`In $f_k(x)$ ist $x$ die Variable. Der Parameter $k$ ist für jeden einzelnen Graphen eine feste Zahl. Rechne mit ihm wie mit einer Zahl.`, r`En $f_k(x)$, $x$ es la variable. El parámetro $k$ es un número fijo para cada gráfica. Opera con él como con un número.`, r`In $f_k(x)$, $x$ is the variable. The parameter $k$ is a fixed number for each individual graph. Treat it like a number.`)] },
    { titel: t('Anzahl der Nullstellen', 'Número de ceros', 'Number of zeros'), text: [t(r`Für $ax^2+bx+c=0$ mit $a\ne0$ entscheidet die Diskriminante:`, r`En $ax^2+bx+c=0$ con $a\ne0$ decide el discriminante:`, r`For $ax^2+bx+c=0$ with $a\ne0$ the discriminant decides:`), r`$$D=b^2-4ac$$`, t(r`$D>0$: zwei Nullstellen. $D=0$: genau eine. $D<0$: keine.`, r`$D>0$: dos ceros. $D=0$: exactamente uno. $D<0$: ninguno.`, r`$D>0$: two zeros. $D=0$: exactly one. $D<0$: none.`)] },
    { titel: t('Scheitelpunkt mit Parameter', 'Vértice con parámetro', 'Vertex with a parameter'), text: [t(r`Ergänze quadratisch wie sonst auch. Die Koordinaten des Scheitelpunkts enthalten dann $k$.`, r`Completa el cuadrado como siempre. Las coordenadas del vértice contienen entonces $k$.`, r`Complete the square as usual. The coordinates of the vertex then contain $k$.`)] },
  ],
  beispiel: {
    aufgabe: [t(r`Gegeben ist die Schar $f_k(x)=x^2-2kx+k+12$. Wo liegt der Scheitelpunkt? Für welche $k$ berührt der Graph die $x$-Achse?`, r`Considera la familia $f_k(x)=x^2-2kx+k+12$. ¿Dónde está el vértice? ¿Para qué valores de $k$ toca la gráfica el eje $x$?`, r`Consider the family $f_k(x)=x^2-2kx+k+12$. Where is the vertex? For which $k$ does the graph touch the $x$-axis?`)],
    schritte: [
      s(t('Quadratisch ergänzen', 'Completar el cuadrado', 'Complete the square'), r`$$\begin{aligned}f_k(x)&=x^2-2kx+k+12\\&=(x-k)^2-k^2+k+12\end{aligned}$$`),
      s(t('Scheitelpunkt ablesen', 'Leer el vértice', 'Read off the vertex'), r`$$\pt{S}{k}{-k^2+k+12}$$`),
      s(t('Höhe gleich null setzen', 'Igualar la altura a cero', 'Set the height to zero'), t(r`Der Graph berührt die $x$-Achse, wenn der Scheitelpunkt auf ihr liegt:`, r`La gráfica toca el eje $x$ cuando el vértice está sobre él:`, r`The graph touches the $x$-axis when the vertex lies on it:`), r`$$-k^2+k+12=0$$`, t(r`Mit $-1$ multipliziert:`, r`Multiplicado por $-1$:`, r`Multiplied by $-1$:`), r`$$k^2-k-12=0$$`, t(r`Die pq-Formel liefert $k=-3$ und $k=4$.`, r`La fórmula pq da $k=-3$ y $k=4$.`, r`The pq formula gives $k=-3$ and $k=4$.`)),
      s(t('Kontrolle mit der Diskriminante', 'Comprobación con el discriminante', 'Check with the discriminant'), t(r`Für $k=4$ ist $f_4(x)=x^2-8x+16$ und`, r`Para $k=4$ se tiene $f_4(x)=x^2-8x+16$ y`, r`For $k=4$ we have $f_4(x)=x^2-8x+16$ and`), r`$$D=(-8)^2-4\mal16=0$$`, t('Es gibt also genau eine Nullstelle.', 'Por tanto, hay exactamente un cero.', 'So there is exactly one zero.')),
    ],
    bild: { plot: { x: [-7, 8], y: [-2, 18], sy: 2, kurven: [{ f: (x) => (x + 3) ** 2, stil: 'grau', n: 'k = −3', nx: -6 }, { f: (x) => (x - 1) ** 2 + 12, stil: 'sek', n: 'k = 1', nx: 2.6 }, { f: (x) => (x - 4) ** 2, n: 'k = 4', nx: 2.3 }], punkte: [{ x: -3, y: 0 }, { x: 1, y: 12 }, { x: 4, y: 0 }] },
      alt: t('Drei Parabeln der Schar: für k = −3 und k = 4 berühren sie die x-Achse, für k = 1 liegt der Scheitelpunkt weit darüber, auf der Höhe 12.', 'Tres parábolas de la familia: para k = −3 y k = 4 tocan el eje x; para k = 1 el vértice queda muy por encima, a la altura 12.', 'Three parabolas of the family: for k = −3 and k = 4 they touch the x-axis, for k = 1 the vertex is far above it, at height 12.') },
    antwort: t(r`Der Scheitelpunkt ist $\pt{S}{k}{-k^2+k+12}$. Der Graph berührt die $x$-Achse für $k=-3$ und $k=4$.`, r`El vértice es $\pt{S}{k}{-k^2+k+12}$. La gráfica toca el eje $x$ para $k=-3$ y $k=4$.`, r`The vertex is $\pt{S}{k}{-k^2+k+12}$. The graph touches the $x$-axis for $k=-3$ and $k=4$.`),
  },
  fehler: [
    { titel: t(r`$x$ und $k$ verwechselt`, r`Confundir $x$ y $k$`, r`Mixing up $x$ and $k$`), text: [t(r`Lies genau, wonach gefragt ist: nach einer Stelle $x$ oder nach einem Wert für $k$.`, r`Lee bien qué se pide: un valor de $x$ o un valor de $k$.`, r`Read carefully what is asked for: a value of $x$ or a value of $k$.`)] },
    { titel: t('Klammer vergessen', 'Olvidar el paréntesis', 'Forgetting the bracket'), text: [t(r`Für $b=-2k$ ist $b^2=(-2k)^2=4k^2$, nicht $-2k^2$.`, r`Para $b=-2k$ se tiene $b^2=(-2k)^2=4k^2$, no $-2k^2$.`, r`For $b=-2k$ we have $b^2=(-2k)^2=4k^2$, not $-2k^2$.`)] },
    { titel: t('Eine Lösung verloren', 'Perder una solución', 'Losing a solution'), text: [t(r`$k^2=25$ hat zwei Lösungen: $k=5$ und $k=-5$.`, r`$k^2=25$ tiene dos soluciones: $k=5$ y $k=-5$.`, r`$k^2=25$ has two solutions: $k=5$ and $k=-5$.`)] },
  ],
  aufgaben: [
    { id: 'punkt', niveau: 1, punkte: 3, rechner: false,
      titel: t('Den passenden Graphen finden', 'Encontrar la gráfica adecuada', 'Finding the right graph'),
      aufgabe: [t(r`Welcher Graph der Schar $f_k(x)=kx^2-3x+1$ geht durch den Punkt $\pt{P}{2}{7}$?`, r`¿Qué gráfica de la familia $f_k(x)=kx^2-3x+1$ pasa por el punto $\pt{P}{2}{7}$?`, r`Which graph of the family $f_k(x)=kx^2-3x+1$ passes through the point $\pt{P}{2}{7}$?`)],
      felder: [
        zahl(r`$k=$`, 3, (m) => m.nullstellen((k) => k * 4 - 6 + 1 - 7)[0], { fallen: [[6, t(r`$x^2$ ist hier $2^2=4$, nicht $2$.`, r`Aquí $x^2$ es $2^2=4$, no $2$.`, r`Here $x^2$ is $2^2=4$, not $2$.`)], [0, t(r`$-3\mal2$ ist $-6$. Achte auf das Vorzeichen.`, r`$-3\mal2$ es $-6$. Ten en cuenta el signo.`, r`$-3\mal2$ is $-6$. Mind the sign.`)]] }),
        zahl(t(r`Wert dieser Funktion bei $x=-2$`, r`Valor de esa función en $x=-2$`, r`Value of this function at $x=-2$`), 19, () => { const k = (7 + 5) / 2 ** 2; return k * (-2) ** 2 - 3 * -2 + 1; }, { fallen: [[7, t(r`$-3\mal(-2)$ ist $+6$.`, r`$-3\mal(-2)$ es $+6$.`, r`$-3\mal(-2)$ is $+6$.`)]] }),
      ],
      tipp: t(r`Setze $x=2$ ein. Das Ergebnis muss $7$ sein.`, r`Sustituye $x=2$. El resultado debe ser $7$.`, r`Put in $x=2$. The result has to be $7$.`),
      schritte: [
        s(t('Punkt einsetzen', 'Sustituir el punto', 'Put in the point'), r`$$k\mal2^2-3\mal2+1=7$$`, r`$$4k-5=7\RA k=3$$`),
        s(t('Zweiten Wert berechnen', 'Calcular el segundo valor', 'Calculate the second value'), r`$$3\mal(-2)^2-3\mal(-2)+1=19$$`),
      ] },
    { id: 'anzahl', niveau: 2, punkte: 3, rechner: false,
      titel: t('Wie viele Nullstellen?', '¿Cuántos ceros?', 'How many zeros?'),
      aufgabe: [t(r`Untersuche die Schar $f_k(x)=x^2+6x+k$.`, r`Estudia la familia $f_k(x)=x^2+6x+k$.`, r`Investigate the family $f_k(x)=x^2+6x+k$.`)],
      felder: [
        zahl(t(r`Genau eine Nullstelle für $k=$`, r`Exactamente un cero para $k=$`, r`Exactly one zero for $k=$`), 9, (m) => { const e = m.extrem((x) => x * x + 6 * x, -10, 10); return -(e * e + 6 * e); }, { fallen: [[36, t(r`Teile noch durch $4$: $D=36-4k$.`, r`Falta dividir entre $4$: $D=36-4k$.`, r`You still have to divide by $4$: $D=36-4k$.`)], [-9, t(r`Aus $36-4k=0$ folgt ein positives $k$.`, r`De $36-4k=0$ resulta un $k$ positivo.`, r`$36-4k=0$ gives a positive $k$.`)]] }),
        wahl(t('Keine Nullstelle für', 'Ningún cero para', 'No zeros for'), [r`$k<9$`, r`$k>9$`, r`$k<-9$`, r`$k>-9$`], 1, (m) => m.index([(k) => k < 9, (k) => k > 9, (k) => k < -9, (k) => k > -9], (k) => { for (let x = -30; x <= 30; x += 0.25) if (x * x + 6 * x + k <= 0) return false; return true; }),
          { warum: [t(r`Teste $k=0$: Dann ist $x=0$ eine Nullstelle.`, r`Prueba $k=0$: entonces $x=0$ es un cero.`, r`Try $k=0$: then $x=0$ is a zero.`), null, t('Dann liegt der Scheitelpunkt noch tiefer. Es gibt zwei Nullstellen.', 'Entonces el vértice está aún más abajo. Hay dos ceros.', 'Then the vertex is even lower. There are two zeros.'), t(r`Teste $k=0$: Dann ist $x=0$ eine Nullstelle.`, r`Prueba $k=0$: entonces $x=0$ es un cero.`, r`Try $k=0$: then $x=0$ is a zero.`)] }),
      ],
      tipp: t(r`$k$ verschiebt die Parabel nach oben oder unten.`, r`$k$ desplaza la parábola hacia arriba o hacia abajo.`, r`$k$ shifts the parabola up or down.`),
      schritte: [
        s(t('Diskriminante', 'Discriminante', 'Discriminant'), r`$$D=6^2-4k=36-4k$$`),
        s(t('Genau eine', 'Exactamente uno', 'Exactly one'), r`$$36-4k=0\RA k=9$$`),
        s(t('Keine', 'Ninguno', 'None'), t(r`$36-4k<0$ gilt für $k>9$. Die Parabel liegt dann ganz über der $x$-Achse.`, r`$36-4k<0$ se cumple para $k>9$. La parábola queda entonces por completo encima del eje $x$.`, r`$36-4k<0$ holds for $k>9$. The parabola then lies entirely above the $x$-axis.`)),
      ] },
    { id: 'scheitel', niveau: 2, punkte: 4, rechner: false,
      titel: t('Der Scheitelpunkt wandert', 'El vértice se mueve', 'The moving vertex'),
      aufgabe: [t(r`Alle Parabeln $f_k(x)=kx^2-6x+2$ mit $k\ne0$ gehen durch $\pt{}{0}{2}$. Ihr Scheitelpunkt $S$ hängt aber von $k$ ab.`, r`Todas las parábolas $f_k(x)=kx^2-6x+2$ con $k\ne0$ pasan por $\pt{}{0}{2}$. Pero su vértice $S$ depende de $k$.`, r`All the parabolas $f_k(x)=kx^2-6x+2$ with $k\ne0$ pass through $\pt{}{0}{2}$. But their vertex $S$ depends on $k$.`)],
      felder: [
        wahl(t('Scheitelpunkt', 'Vértice', 'Vertex'), [r`$\pt{S}{\frac6k}{2}$`, r`$\pt{S}{\frac3k}{2-\frac9k}$`, r`$\pt{S}{-\frac3k}{2-\frac9k}$`, r`$\pt{S}{\frac3k}{2-\frac9{k^2}}$`], 1, (m) => { const k = 1.5, f = (x) => k * x * x - 6 * x + 2, x = m.extrem(f, -20, 20); return m.punkt([[6 / k, 2], [3 / k, 2 - 9 / k], [-3 / k, 2 - 9 / k], [3 / k, 2 - 9 / k ** 2]], [x, f(x)]); },
          { warum: [t(r`Dieser Punkt liegt genauso hoch wie $\pt{}{0}{2}$. Der Scheitelpunkt liegt in der Mitte zwischen beiden.`, r`Ese punto está a la misma altura que $\pt{}{0}{2}$. El vértice está en el centro entre los dos.`, r`This point is at the same height as $\pt{}{0}{2}$. The vertex is halfway between the two.`), null, t(r`In $\left(x-\frac3k\right)^2$ wird die Klammer bei $x=\frac3k$ null.`, r`En $\left(x-\frac3k\right)^2$ el paréntesis vale cero en $x=\frac3k$.`, r`In $\left(x-\frac3k\right)^2$ the bracket is zero at $x=\frac3k$.`), t(r`Vor der Klammer steht noch der Faktor $k$: $k\mal\frac9{k^2}=\frac9k$.`, r`Delante del paréntesis está el factor $k$: $k\mal\frac9{k^2}=\frac9k$.`, r`There is still the factor $k$ in front of the bracket: $k\mal\frac9{k^2}=\frac9k$.`)] }),
        zahl(t(r`Für welches $k$ liegt $S$ auf der $x$-Achse?`, r`¿Para qué $k$ está $S$ sobre el eje $x$?`, r`For which $k$ does $S$ lie on the $x$-axis?`), 4.5, (m) => m.nullstellen((k) => { const x = 3 / k; return k * x * x - 6 * x + 2; }, 0.5, 40)[0], { fallen: [[2 / 9, t(r`Aus $\frac9k=2$ folgt $9=2k$. Teile also $9$ durch $2$.`, r`De $\frac9k=2$ se sigue $9=2k$. Divide, pues, $9$ entre $2$.`, r`$\frac9k=2$ gives $9=2k$. So divide $9$ by $2$.`), () => 2 / 9], [-4.5, t(r`$2-\frac9k=0$ heißt $\frac9k=2$. Dann ist $k$ positiv.`, r`$2-\frac9k=0$ significa $\frac9k=2$. Entonces $k$ es positivo.`, r`$2-\frac9k=0$ means $\frac9k=2$. Then $k$ is positive.`), () => 9 / -2]] }),
      ],
      tipp: t(r`Klammere $k$ aus $kx^2-6x$ aus und ergänze dann quadratisch.`, r`Saca $k$ como factor común en $kx^2-6x$ y después completa el cuadrado.`, r`Factor $k$ out of $kx^2-6x$ and then complete the square.`),
      schritte: [
        s(t('Quadratisch ergänzen', 'Completar el cuadrado', 'Complete the square'), r`$$\begin{aligned}f_k(x)&=k\mul\left(x^2-\frac6k\,x\right)+2\\&=k\mul\left(x-\frac3k\right)^2-\frac9k+2\end{aligned}$$`),
        s(t('Ablesen', 'Leer el vértice', 'Read off'), r`$$\pt{S}{\frac3k}{2-\frac9k}$$`),
        s(t('Höhe null', 'Altura cero', 'Height zero'), r`$$2-\frac9k=0\RA k=\frac92=4.5$$`),
      ] },
    { id: 'wasserstrahl', niveau: 2, punkte: 4, rechner: false,
      titel: t('Der Wasserstrahl', 'El chorro de agua', 'The jet of water'),
      aufgabe: [t(r`Eine Düse am Boden spritzt Wasser schräg nach oben. Der Strahl folgt der Kurve $h_k(x)=-kx^2+2x$ (in Metern). Je höher der Druck, desto kleiner ist $k>0$.`, r`Una boquilla en el suelo lanza agua en diagonal hacia arriba. El chorro sigue la curva $h_k(x)=-kx^2+2x$ (en metros). Cuanto mayor es la presión, menor es $k>0$.`, r`A nozzle on the ground sprays water up at an angle. The jet follows the curve $h_k(x)=-kx^2+2x$ (in metres). The higher the pressure, the smaller $k>0$ is.`)],
      felder: [
        zahl(t(r`Wie weit reicht der Strahl für $k=0.5$?`, r`¿Hasta dónde llega el chorro para $k=0.5$?`, r`How far does the jet reach for $k=0.5$?`), 4, (m) => m.nullstellen((x) => -0.5 * x * x + 2 * x, 0.5, 20)[0], { einheit: 'm', fallen: [[2, t('Dort ist der höchste Punkt. Gefragt ist, wo der Strahl wieder am Boden ankommt.', 'Ahí está el punto más alto. Se pregunta dónde vuelve el chorro al suelo.', 'That is where the highest point is. The question is where the jet comes back to the ground.')]] }),
        zahl(t(r`Für welches $k$ wird der Strahl genau $1.25$ m hoch?`, r`¿Para qué $k$ alcanza el chorro exactamente $1.25$ m de altura?`, r`For which $k$ does the jet reach a height of exactly $1.25$ m?`), 0.8, (m) => m.nullstellen((k) => m.gipfel((x) => -k * x * x + 2 * x, 0, 2 / k) - 1.25, 0.1, 2)[0], { fallen: [[1.25, t(r`Die größte Höhe ist $\frac1k$. Löse noch nach $k$ auf.`, r`La altura máxima es $\frac1k$. Falta despejar $k$.`, r`The greatest height is $\frac1k$. You still have to solve for $k$.`)]] }),
      ],
      tipp: t('Der höchste Punkt liegt in der Mitte zwischen Düse und Auftreffpunkt.', 'El punto más alto está a medio camino entre la boquilla y el punto donde cae el agua.', 'The highest point is halfway between the nozzle and the landing point.'),
      schritte: [
        s(t('Auftreffpunkt', 'Punto de caída', 'Landing point'), r`$$-kx^2+2x=x\mul(2-kx)$$`, t(r`Der Strahl landet bei $x=\frac2k$. Für $k=0.5$:`, r`El chorro cae en $x=\frac2k$. Para $k=0.5$:`, r`The jet lands at $x=\frac2k$. For $k=0.5$:`), r`$$\frac{2}{0.5}=4$$`),
        s(t('Größte Höhe', 'Altura máxima', 'Greatest height'), t(r`In der Mitte, bei $x=\frac1k$:`, r`En el centro, en $x=\frac1k$:`, r`Halfway, at $x=\frac1k$:`), r`$$-k\mal\left(\frac1k\right)^2+\frac2k=\frac1k$$`),
        s(t(r`Nach $k$ auflösen`, r`Despejar $k$`, r`Solve for $k$`), r`$$\frac1k=1.25\RA k=0.8$$`),
      ] },
    { id: 'beruehren', niveau: 3, punkte: 5, rechner: false,
      titel: t('Gerade berührt Parabel', 'Recta que toca una parábola', 'Line touching a parabola'),
      aufgabe: [t(r`Die Geraden $y=kx-9$ gehen alle durch $\pt{}{0}{-9}$. Welche von ihnen berühren die Parabel $y=x^2$, haben also genau einen Punkt mit ihr gemeinsam?`, r`Todas las rectas $y=kx-9$ pasan por $\pt{}{0}{-9}$. ¿Cuáles tocan la parábola $y=x^2$, es decir, tienen exactamente un punto en común con ella?`, r`The lines $y=kx-9$ all pass through $\pt{}{0}{-9}$. Which of them touch the parabola $y=x^2$, that is, have exactly one point in common with it?`)],
      felder: [
        menge(r`$k=$`, [-6, 6], (m) => m.nullstellen((k) => m.gipfel((x) => k * x - 9 - x * x, -60, 60)), { fehlt: [[-6, t('Auch eine fallende Gerade berührt die Parabel.', 'También una recta decreciente toca la parábola.', 'A falling line touches the parabola as well.')]] }),
        zahl(t(r`$y$-Koordinate des Berührpunkts für $k>0$`, r`Coordenada $y$ del punto de contacto para $k>0$`, r`$y$-coordinate of the point of contact for $k>0$`), 9, (m) => m.extrem((x) => x * x - 6 * x, -20, 20) ** 2, { fallen: [[3, t(r`Das ist die $x$-Koordinate.`, r`Esa es la coordenada $x$.`, r`That is the $x$-coordinate.`)]] }),
      ],
      tipp: t(r`Setze gleich und bringe alles auf eine Seite. Genau ein gemeinsamer Punkt heißt $D=0$.`, r`Iguala y pasa todo a un lado. Exactamente un punto común significa $D=0$.`, r`Set the two equal and bring everything to one side. Exactly one common point means $D=0$.`),
      schritte: [
        s(t('Gleichsetzen', 'Igualar', 'Set equal'), r`$$x^2=kx-9\RA x^2-kx+9=0$$`),
        s(t('Diskriminante', 'Discriminante', 'Discriminant'), r`$$D=(-k)^2-4\mal9=k^2-36$$`, t(r`$D=0$ gilt für $k=6$ und $k=-6$.`, r`$D=0$ se cumple para $k=6$ y $k=-6$.`, r`$D=0$ holds for $k=6$ and $k=-6$.`)),
        s(t('Berührpunkt', 'Punto de contacto', 'Point of contact'), t(r`Für $k=6$ wird die Gleichung zu $(x-3)^2=0$, also $x=3$ und`, r`Para $k=6$, la ecuación queda $(x-3)^2=0$, es decir, $x=3$, y`, r`For $k=6$ the equation becomes $(x-3)^2=0$, so $x=3$ and`), r`$$y=3^2=9$$`),
      ] },
  ],
};
