import { t, r, s, zahl } from '../../../helfer.mjs';

export default {
  id: 'tangente', reihe: 140, bereich: 'analysis', farbe: 'pink', vorher: ['ableitungsregeln'],
  slug: t('tangente', 'recta-tangente', 'tangent'),
  titel: t('Tangente', 'Recta tangente', 'Tangent'),
  kurz: t(
    'Die Gerade, die sich an den Graphen anschmiegt, und wie du ihre Gleichung findest.',
    'La recta que se ajusta a la gráfica y cómo hallar su ecuación.',
    'The line that hugs the graph, and how to find its equation.',
  ),
  suche: t(
    'Tangentengleichung Steigung Berührpunkt y-Achsenabschnitt Steigungswinkel waagerechte Tangente',
    'ecuación de la tangente pendiente punto de contacto ordenada en el origen ángulo tangente horizontal',
    'equation of the tangent gradient point of contact intercept angle horizontal tangent',
  ),
  merke: [
    { titel: t('Zwei Dinge brauchst du', 'Necesitas dos cosas', 'You need two things'), text: [t(r`Den Berührpunkt $\pt{P}{x_0}{f(x_0)}$ und die Steigung $m=f'(x_0)$.`, r`El punto de contacto $\pt{P}{x_0}{f(x_0)}$ y la pendiente $m=f'(x_0)$.`, r`The point of contact $\pt{P}{x_0}{f(x_0)}$ and the gradient $m=f'(x_0)$.`)] },
    { titel: t('Gleichung', 'Ecuación', 'Equation'), text: [r`$$t(x)=m\mul(x-x_0)+f(x_0)$$`, t(r`Oder: $m$ in $y=mx+n$ einsetzen und $n$ mit dem Punkt $P$ berechnen.`, r`O bien: sustituye $m$ en $y=mx+n$ y calcula $n$ con el punto $P$.`, r`Or: put $m$ into $y=mx+n$ and calculate $n$ using the point $P$.`)] },
    { titel: t('Steigungswinkel', 'Ángulo de inclinación', 'Angle of inclination'), text: [t(r`Für den Winkel $\alpha$ zur $x$-Achse gilt $\tan\alpha=m$.`, r`Para el ángulo $\alpha$ con el eje $x$ se cumple $\tan\alpha=m$.`, r`For the angle $\alpha$ with the $x$-axis we have $\tan\alpha=m$.`)] },
  ],
  beispiel: {
    aufgabe: [t(r`Bestimme die Gleichung der Tangente an den Graphen von $f(x)=0.5x^2-x+1$ an der Stelle $x=3$.`, r`Halla la ecuación de la tangente a la gráfica de $f(x)=0.5x^2-x+1$ en $x=3$.`, r`Find the equation of the tangent to the graph of $f(x)=0.5x^2-x+1$ at $x=3$.`)],
    schritte: [
      s(t('Berührpunkt', 'Punto de contacto', 'Point of contact'), r`$$f(3)=0.5\mal9-3+1=2.5$$`),
      s(t('Steigung', 'Pendiente', 'Gradient'), r`$$f'(x)=x-1$$`, r`$$f'(3)=3-1=2$$`),
      s(t(r`$n$ berechnen`, r`Calcular $n$`, r`Calculate $n$`), t(r`$\pt{P}{3}{2.5}$ in $y=2x+n$ einsetzen:`, r`Se sustituye $\pt{P}{3}{2.5}$ en $y=2x+n$:`, r`Put $\pt{P}{3}{2.5}$ into $y=2x+n$:`), r`$$2.5=2\mal3+n\RA n=-3.5$$`),
    ],
    bild: { plot: { x: [-2, 6], y: [-4, 6], kurven: [{ f: (x) => 0.5 * x * x - x + 1, n: 'f', nx: -1.4 }, { f: (x) => 2 * x - 3.5, stil: 'sek', n: 't', nx: 4.5 }], punkte: [{ x: 3, y: 2.5, n: 'P', lage: 'lo' }] },
      alt: t('Parabel f mit der Tangente t im Punkt P(3|2,5).', 'Parábola f con la tangente t en el punto P(3; 2,5).', 'Parabola f with the tangent t at the point P(3, 2.5).') },
    antwort: t(r`Die Tangente hat die Gleichung $t(x)=2x-3.5$.`, r`La tangente tiene la ecuación $t(x)=2x-3.5$.`, r`The tangent has the equation $t(x)=2x-3.5$.`),
  },
  fehler: [
    { titel: t('Funktionswert als Steigung', 'Usar el valor como pendiente', 'Using the value as the gradient'), text: [t(r`$f(x_0)$ ist die Höhe des Punktes. Die Steigung ist $f'(x_0)$.`, r`$f(x_0)$ es la altura del punto. La pendiente es $f'(x_0)$.`, r`$f(x_0)$ is the height of the point. The gradient is $f'(x_0)$.`)] },
    { titel: t(r`$f'(x)$ statt $f'(x_0)$`, r`$f'(x)$ en lugar de $f'(x_0)$`, r`$f'(x)$ instead of $f'(x_0)$`), text: [t(r`Setze die Stelle ein, bevor du die Gerade aufschreibst. In $t(x)$ darf kein $x^2$ vorkommen.`, r`Sustituye el valor antes de escribir la recta. En $t(x)$ no puede aparecer $x^2$.`, r`Put in the value before you write down the line. There must be no $x^2$ in $t(x)$.`)] },
    { titel: t('Zu früh runden', 'Redondear demasiado pronto', 'Rounding too early'), text: [t(r`Ein gerundetes $m$ verfälscht auch $n$. Rechne mit Brüchen weiter.`, r`Una $m$ redondeada también altera $n$. Sigue con fracciones.`, r`A rounded $m$ also spoils $n$. Keep working with fractions.`)] },
  ],
  aufgaben: [
    { id: 'punkt-steigung', niveau: 1, punkte: 2, rechner: false,
      titel: t('Höhe und Steigung unterscheiden', 'Distinguir altura y pendiente', 'Height or gradient?'),
      aufgabe: [t(r`Gegeben ist $f(x)=x^2+1$. Untersuche die Stelle $x=2$.`, r`Sea $f(x)=x^2+1$. Estudia el punto con $x=2$.`, r`Let $f(x)=x^2+1$. Look at $x=2$.`)],
      felder: [
        zahl(t(r`$y$-Koordinate des Punktes`, r`Coordenada $y$ del punto`, r`$y$-coordinate of the point`), 5, () => 2 ** 2 + 1, { fallen: [[4, t(r`Vergiss die $+1$ nicht.`, r`No olvides el $+1$.`, r`Do not forget the $+1$.`)]] }),
        zahl(t('Steigung der Tangente', 'Pendiente de la tangente', 'Gradient of the tangent'), 4, (m) => m.d((x) => x * x + 1)(2), { fallen: [[5, t(r`Das ist $f(2)$. Du brauchst $f'(2)$.`, r`Eso es $f(2)$. Necesitas $f'(2)$.`, r`That is $f(2)$. You need $f'(2)$.`)]] }),
      ],
      tipp: t(r`Für die Höhe brauchst du $f$, für die Steigung $f'$.`, r`Para la altura necesitas $f$; para la pendiente, $f'$.`, r`For the height you need $f$, for the gradient $f'$.`),
      schritte: [s(t('Höhe', 'Altura', 'Height'), r`$$f(2)=2^2+1=5$$`), s(t('Steigung', 'Pendiente', 'Gradient'), r`$$f'(x)=2x$$`, r`$$f'(2)=2\mal2=4$$`)] },
    { id: 'gleichung', niveau: 1, punkte: 3, rechner: false,
      titel: t('Die Gleichung aufstellen', 'Plantear la ecuación', 'Setting up the equation'),
      aufgabe: [t(r`Die Tangente an den Graphen von $f(x)=-x^2+6x$ im Punkt $\pt{P}{1}{5}$ hat die Form $y=mx+n$.`, r`La tangente a la gráfica de $f(x)=-x^2+6x$ en el punto $\pt{P}{1}{5}$ tiene la forma $y=mx+n$.`, r`The tangent to the graph of $f(x)=-x^2+6x$ at the point $\pt{P}{1}{5}$ has the form $y=mx+n$.`)],
      felder: [
        zahl(r`$m=$`, 4, (m) => m.d((x) => -x * x + 6 * x)(1), { fallen: [[5, t(r`Das ist die $y$-Koordinate von $P$.`, r`Esa es la coordenada $y$ de $P$.`, r`That is the $y$-coordinate of $P$.`)], [8, t(r`Achte auf das Minus vor $x^2$.`, r`Ten en cuenta el menos delante de $x^2$.`, r`Mind the minus in front of $x^2$.`)]] }),
        zahl(r`$n=$`, 1, (m) => m.tangente((x) => -x * x + 6 * x, 1)[1], { fallen: [[5, t(r`$n$ ist der Wert bei $x=0$, nicht bei $x=1$.`, r`$n$ es el valor en $x=0$, no en $x=1$.`, r`$n$ is the value at $x=0$, not at $x=1$.`)]] }),
      ],
      tipp: t(r`$f'(x)=-2x+6$`, r`$f'(x)=-2x+6$`, r`$f'(x)=-2x+6$`),
      schritte: [s(t('Steigung', 'Pendiente', 'Gradient'), r`$$f'(x)=-2x+6$$`, r`$$f'(1)=-2+6=4$$`), s(t('Punkt einsetzen', 'Sustituir el punto', 'Put in the point'), r`$$5=4\mal1+n\RA n=1$$`, t(r`Die Tangente ist $y=4x+1$.`, r`La tangente es $y=4x+1$.`, r`The tangent is $y=4x+1$.`))] },
    { id: 'kubisch', niveau: 2, punkte: 4, rechner: false,
      titel: t('An einer negativen Stelle', 'En un valor negativo', 'At a negative value'),
      aufgabe: [t(r`Bestimme die Tangente $y=mx+n$ an den Graphen von $f(x)=x^3+x^2-6$ an der Stelle $x=-2$.`, r`Halla la tangente $y=mx+n$ a la gráfica de $f(x)=x^3+x^2-6$ en $x=-2$.`, r`Find the tangent $y=mx+n$ to the graph of $f(x)=x^3+x^2-6$ at $x=-2$.`)],
      felder: [
        zahl(r`$m=$`, 8, (m) => m.d((x) => x ** 3 + x * x - 6)(-2), { fallen: [[-16, t(r`$(-2)^2$ ist $+4$.`, r`$(-2)^2$ es $+4$.`, r`$(-2)^2$ is $+4$.`), () => 3 * -4 + 2 * -2], [-10, t(r`Das ist $f(-2)$, also die Höhe.`, r`Eso es $f(-2)$, es decir, la altura.`, r`That is $f(-2)$, the height.`), () => (-2) ** 3 + (-2) ** 2 - 6]] }),
        zahl(r`$n=$`, 6, (m) => m.tangente((x) => x ** 3 + x * x - 6, -2)[1], { fallen: [[-26, t(r`$8\mal(-2)=-16$. Auf der anderen Seite wird daraus $+16$.`, r`$8\mal(-2)=-16$. Al pasar al otro lado queda $+16$.`, r`$8\mal(-2)=-16$. On the other side this becomes $+16$.`), () => -10 + 8 * -2], [-6, t(r`Das ist $f(0)$. Die Tangente schneidet die $y$-Achse an einer anderen Stelle.`, r`Eso es $f(0)$. La tangente corta el eje $y$ en otro punto.`, r`That is $f(0)$. The tangent meets the $y$-axis at a different point.`), () => 0 ** 3 + 0 ** 2 - 6]] }),
      ],
      tipp: t(r`Der Berührpunkt ist $\pt{P}{-2}{-10}$.`, r`El punto de contacto es $\pt{P}{-2}{-10}$.`, r`The point of contact is $\pt{P}{-2}{-10}$.`),
      schritte: [
        s(t('Berührpunkt', 'Punto de contacto', 'Point of contact'), r`$$f(-2)=-8+4-6=-10$$`),
        s(t('Steigung', 'Pendiente', 'Gradient'), r`$$f'(x)=3x^2+2x$$`, r`$$f'(-2)=3\mal4-4=8$$`),
        s(t(r`$n$ berechnen`, r`Calcular $n$`, r`Calculate $n$`), r`$$-10=8\mal(-2)+n\RA n=6$$`),
      ] },
    { id: 'steigung-gegeben', niveau: 2, punkte: 3, rechner: false,
      titel: t('Parallel zu einer Geraden', 'Paralela a una recta', 'Parallel to a line'),
      aufgabe: [t(r`Eine Tangente an den Graphen von $f(x)=2x^2+3x+1$ ist parallel zur Geraden $y=-5x+1$. Wo berührt sie den Graphen?`, r`Una tangente a la gráfica de $f(x)=2x^2+3x+1$ es paralela a la recta $y=-5x+1$. ¿Dónde toca la gráfica?`, r`A tangent to the graph of $f(x)=2x^2+3x+1$ is parallel to the line $y=-5x+1$. Where does it touch the graph?`)],
      felder: [
        zahl(t(r`$x$-Koordinate`, r`Coordenada $x$`, r`$x$-coordinate`), -2, (m) => m.nullstellen((x) => m.d((u) => 2 * u * u + 3 * u + 1)(x) + 5)[0], { fallen: [[0.5, t(r`Die Gerade fällt. Ihre Steigung ist $-5$, nicht $5$.`, r`La recta baja. Su pendiente es $-5$, no $5$.`, r`The line falls. Its gradient is $-5$, not $5$.`), (m) => m.nullstellen((x) => 4 * x + 3 - 5)[0]], [-0.75, t(r`Dort ist die Steigung $0$. Parallel heißt: gleiche Steigung wie die Gerade.`, r`Ahí la pendiente es $0$. Paralela significa: misma pendiente que la recta.`, r`The gradient there is $0$. Parallel means: the same gradient as the line.`), (m) => m.nullstellen((x) => 4 * x + 3)[0]]] }),
        zahl(t(r`$y$-Koordinate`, r`Coordenada $y$`, r`$y$-coordinate`), 3, () => 2 * (-2) ** 2 + 3 * -2 + 1, { fallen: [[-5, t(r`Setze in $f$ ein, nicht in $f'$.`, r`Sustituye en $f$, no en $f'$.`, r`Put the value into $f$, not into $f'$.`), () => 4 * -2 + 3], [11, t(r`Setze in $f$ ein. Der Punkt liegt auf dem Graphen, nicht auf der gegebenen Geraden.`, r`Sustituye en $f$. El punto está en la gráfica, no en la recta dada.`, r`Put the value into $f$. The point is on the graph, not on the given line.`), () => -5 * -2 + 1]] }),
      ],
      tipp: t('Parallele Geraden haben dieselbe Steigung. Setze die Ableitung gleich dieser Zahl.', 'Las rectas paralelas tienen la misma pendiente. Iguala la derivada a ese número.', 'Parallel lines have the same gradient. Set the derivative equal to that number.'),
      schritte: [s(t('Steigung ablesen', 'Leer la pendiente', 'Read off the gradient'), t(r`Die Gerade hat die Steigung $-5$. Die Tangente also auch.`, r`La recta tiene pendiente $-5$. La tangente también.`, r`The line has the gradient $-5$. So does the tangent.`)), s(t('Gleichung für die Stelle', 'Ecuación para el valor', 'Equation for the value'), r`$$f'(x)=4x+3$$`, r`$$4x+3=-5\RA x=-2$$`), s(t('Höhe', 'Altura', 'Height'), r`$$f(-2)=8-6+1=3$$`, t(r`Der Punkt ist $\pt{P}{-2}{3}$.`, r`El punto es $\pt{P}{-2}{3}$.`, r`The point is $\pt{P}{-2}{3}$.`))] },
    { id: 'rampe', niveau: 3, punkte: 5, rechner: true,
      titel: t('Die Skaterampe', 'La rampa de patinaje', 'The skate ramp'),
      aufgabe: [t(r`Eine Rampe folgt für $0\le x\le3$ der Kurve $h(x)=0.15x^2$ (in Metern). Ab $x=3$ geht sie ohne Knick geradeaus weiter.`, r`Una rampa sigue la curva $h(x)=0.15x^2$ (en metros) para $0\le x\le3$. A partir de $x=3$ continúa en línea recta, sin quiebre.`, r`A ramp follows the curve $h(x)=0.15x^2$ (in metres) for $0\le x\le3$. From $x=3$ it continues in a straight line without a kink.`)],
      felder: [
        zahl(t('Steigung des geraden Stücks', 'Pendiente del tramo recto', 'Gradient of the straight part'), 0.9, (m) => m.d((x) => 0.15 * x * x)(3), { fallen: [[1.35, t(r`Das ist die Höhe $h(3)$.`, r`Esa es la altura $h(3)$.`, r`That is the height $h(3)$.`)]] }),
        zahl(t(r`Höhe der Rampe bei $x=4$`, r`Altura de la rampa en $x=4$`, r`Height of the ramp at $x=4$`), 2.25, (m) => { const [a, n] = m.tangente((x) => 0.15 * x * x, 3); return a * 4 + n; }, { einheit: 'm', fallen: [[2.4, t(r`Bei $x=4$ gilt die Kurve nicht mehr. Nimm die Tangente.`, r`En $x=4$ la curva ya no vale. Usa la tangente.`, r`At $x=4$ the curve no longer applies. Use the tangent.`)]] }),
        zahl(t('Steigungswinkel des geraden Stücks (eine Nachkommastelle)', 'Ángulo del tramo recto (un decimal)', 'Angle of the straight part (one decimal place)'), 42, () => Math.atan(0.9) * 180 / Math.PI, { tol: 0.06, einheit: '°', fallen: [[0.7, t('Dein Taschenrechner steht auf Bogenmaß. Stelle ihn auf Grad um.', 'Tu calculadora está en radianes. Cámbiala a grados.', 'Your calculator is set to radians. Switch it to degrees.')]] }),
      ],
      tipp: t(r`„Ohne Knick“ heißt: Das gerade Stück ist die Tangente bei $x=3$.`, r`«Sin quiebre» significa que el tramo recto es la tangente en $x=3$.`, r`“Without a kink” means that the straight part is the tangent at $x=3$.`),
      schritte: [
        s(t('Steigung', 'Pendiente', 'Gradient'), r`$$h'(x)=0.3x$$`, r`$$h'(3)=0.3\mal3=0.9$$`),
        s(t('Gerade weiterführen', 'Prolongar la recta', 'Continue the line'), t(r`Von $h(3)=1.35$ aus geht es $1$ m weiter nach rechts:`, r`Desde $h(3)=1.35$ se avanza $1$ m más a la derecha:`, r`From $h(3)=1.35$ go $1$ m further to the right:`), r`$$1.35+0.9\mal1=2.25$$`),
        s(t('Winkel', 'Ángulo', 'Angle'), t(r`Aus $\tan\alpha=0.9$ folgt $\alpha\approx42.0°$.`, r`De $\tan\alpha=0.9$ se sigue $\alpha\approx42.0°$.`, r`$\tan\alpha=0.9$ gives $\alpha\approx42.0°$.`)),
      ] },
  ],
};
