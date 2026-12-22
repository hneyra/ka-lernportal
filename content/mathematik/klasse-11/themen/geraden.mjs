import { t, r, s, zahl } from '../../../helfer.mjs';

export default {
  id: 'geraden', reihe: 30, bereich: 'funktionen', farbe: 'blau', vorher: ['gleichungen'],
  slug: t('geraden', 'rectas', 'straight-lines'),
  titel: t('Geraden', 'Rectas', 'Straight lines'),
  kurz: t(
    'Achsenschnittpunkte, Steigungswinkel und Geraden, die senkrecht aufeinander stehen.',
    'Cortes con los ejes, ángulo de inclinación y rectas perpendiculares.',
    'Intercepts, angles of inclination and lines that meet at right angles.',
  ),
  suche: t(
    'lineare Funktion Steigung Nullstelle Achsenabschnitt Neigungswinkel Steigungswinkel orthogonal senkrecht Lot Abstand Schnittpunkt',
    'función lineal pendiente cero ordenada en el origen ángulo de inclinación perpendicular ortogonal distancia punto de corte',
    'linear function gradient zero intercept angle of inclination perpendicular orthogonal distance point of intersection',
  ),
  merke: [
    { titel: t('Gleichung und Achsen', 'Ecuación y ejes', 'Equation and axes'), text: [t(r`In $y=mx+n$ ist $m$ die Steigung. Der Graph schneidet die $y$-Achse in $\pt{}{0}{n}$. Für den Schnittpunkt mit der $x$-Achse löst du $mx+n=0$.`, r`En $y=mx+n$, $m$ es la pendiente. La gráfica corta el eje $y$ en $\pt{}{0}{n}$. Para hallar el corte con el eje $x$, resuelve $mx+n=0$.`, r`In $y=mx+n$, $m$ is the gradient. The graph crosses the $y$-axis at $\pt{}{0}{n}$. To find where it crosses the $x$-axis, solve $mx+n=0$.`)] },
    { titel: t('Steigungswinkel', 'Ángulo de inclinación', 'Angle of inclination'), text: [r`$$\tan\alpha=m\RA\alpha=\tan^{-1}(m)$$`, t(r`Ist $m<0$, zeigt der Taschenrechner einen negativen Winkel: Die Gerade fällt.`, r`Si $m<0$, la calculadora da un ángulo negativo: la recta baja.`, r`If $m<0$, the calculator gives a negative angle: the line falls.`)] },
    { titel: t('Senkrechte Geraden', 'Rectas perpendiculares', 'Perpendicular lines'), text: [t(r`Zwei Geraden mit den Steigungen $m_1$ und $m_2$ stehen genau dann senkrecht aufeinander, wenn gilt:`, r`Dos rectas con pendientes $m_1$ y $m_2$ son perpendiculares exactamente cuando:`, r`Two lines with gradients $m_1$ and $m_2$ are perpendicular exactly when:`), r`$$m_1\mal m_2=-1$$`, t(r`Für $m\ne0$ bildest du also den Kehrwert und änderst das Vorzeichen. Zu einer waagerechten Geraden ($m=0$) steht jede Gerade $x=a$ senkrecht.`, r`Es decir, para $m\ne0$ toma el inverso y cambia el signo. A una recta horizontal ($m=0$) le es perpendicular cualquier recta $x=a$.`, r`So for $m\ne0$ take the reciprocal and change the sign. Every line $x=a$ is perpendicular to a horizontal line ($m=0$).`)] },
  ],
  beispiel: {
    aufgabe: [t(r`Gegeben ist die Gerade $g(x)=0.5x+1$. Die Gerade $h$ steht senkrecht auf $g$ und geht durch $\pt{P}{4}{-2}$. Wo schneiden sich $g$ und $h$?`, r`Sea la recta $g(x)=0.5x+1$. La recta $h$ es perpendicular a $g$ y pasa por $\pt{P}{4}{-2}$. ¿Dónde se cortan $g$ y $h$?`, r`Let $g(x)=0.5x+1$. The line $h$ is perpendicular to $g$ and passes through $\pt{P}{4}{-2}$. Where do $g$ and $h$ intersect?`)],
    schritte: [
      s(t(r`Steigung von $h$`, r`Pendiente de $h$`, r`Gradient of $h$`), t(r`Der Kehrwert von $0.5$ ist $2$. Mit geändertem Vorzeichen ist $m=-2$. Probe:`, r`El inverso de $0.5$ es $2$. Con el signo cambiado, $m=-2$. Comprobación:`, r`The reciprocal of $0.5$ is $2$. With the sign changed, $m=-2$. Check:`), r`$$0.5\mal(-2)=-1$$`),
      s(t('Punkt einsetzen', 'Sustituir el punto', 'Put in the point'), t(r`$\pt{P}{4}{-2}$ in $y=-2x+n$ einsetzen:`, r`Se sustituye $\pt{P}{4}{-2}$ en $y=-2x+n$:`, r`Put $\pt{P}{4}{-2}$ into $y=-2x+n$:`), r`$$-2=-2\mal4+n\RA n=6$$`, r`$$h(x)=-2x+6$$`),
      s(t('Gleichsetzen', 'Igualar', 'Set equal'), r`$$0.5x+1=-2x+6$$`, r`$$2.5x=5\RA x=2$$`),
      s(t('Höhe berechnen', 'Calcular la altura', 'Find the height'), r`$$g(2)=0.5\mal2+1=2$$`, r`$$h(2)=-2\mal2+6=2$$`, t('Beide Geraden liefern denselben Wert. Das ist zugleich die Probe.', 'Las dos rectas dan el mismo valor. Eso sirve también de comprobación.', 'Both lines give the same value, which is also a check.')),
    ],
    bild: { plot: { x: [-3, 6], y: [-3, 5], kurven: [{ f: (x) => 0.5 * x + 1, n: 'g', nx: 4.6 }, { f: (x) => -2 * x + 6, stil: 'sek', n: 'h', nx: 1 }], punkte: [{ x: 2, y: 2, n: 'S', lage: 'ru' }, { x: 4, y: -2, n: 'P', lage: 'ro' }] },
      alt: t('Steigende Gerade g und fallende Gerade h, die sich im Punkt S(2|2) rechtwinklig schneiden; P(4|−2) liegt auf h.', 'Recta creciente g y recta decreciente h, que se cortan en ángulo recto en S(2; 2); P(4; −2) está en h.', 'Rising line g and falling line h meeting at right angles at S(2, 2); P(4, −2) lies on h.') },
    antwort: t(r`Der Schnittpunkt ist $\pt{S}{2}{2}$.`, r`El punto de corte es $\pt{S}{2}{2}$.`, r`The point of intersection is $\pt{S}{2}{2}$.`),
  },
  fehler: [
    { titel: t('Nur das Vorzeichen geändert', 'Cambiar solo el signo', 'Changing only the sign'), text: [t(r`$y=3x$ und $y=-3x$ stehen nicht senkrecht aufeinander, denn $3\mal(-3)=-9$. Zu $3$ gehört $-\frac13$.`, r`$y=3x$ e $y=-3x$ no son perpendiculares, pues $3\mal(-3)=-9$. A $3$ le corresponde $-\frac13$.`, r`$y=3x$ and $y=-3x$ are not perpendicular, because $3\mal(-3)=-9$. The partner of $3$ is $-\frac13$.`)] },
    { titel: t('Achsen verwechselt', 'Confundir los ejes', 'Mixing up the axes'), text: [t(r`Auf der $x$-Achse ist $y=0$, auf der $y$-Achse ist $x=0$.`, r`En el eje $x$ se tiene $y=0$; en el eje $y$ se tiene $x=0$.`, r`On the $x$-axis $y=0$; on the $y$-axis $x=0$.`)] },
    { titel: t('Taschenrechner im Bogenmaß', 'Calculadora en radianes', 'Calculator in radians'), text: [t(r`Kontrolle: $\tan^{-1}(1)$ muss $45°$ ergeben.`, r`Control: $\tan^{-1}(1)$ debe dar $45°$.`, r`Quick check: $\tan^{-1}(1)$ must give $45°$.`)] },
  ],
  aufgaben: [
    { id: 'achsen', niveau: 1, punkte: 2, rechner: false,
      titel: t('Schnittpunkte mit den Achsen', 'Cortes con los ejes', 'Crossing the axes'),
      aufgabe: [t(r`Wo schneidet die Gerade $g(x)=-0.8x+4$ die beiden Koordinatenachsen?`, r`¿Dónde corta la recta $g(x)=-0.8x+4$ los dos ejes?`, r`Where does the line $g(x)=-0.8x+4$ cross the two axes?`)],
      felder: [
        zahl(t(r`Schnitt mit der $x$-Achse bei $x=$`, r`Corte con el eje $x$ en $x=$`, r`Crosses the $x$-axis at $x=$`), 5, (m) => m.nullstellen((x) => -0.8 * x + 4)[0], { fallen: [[-5, t(r`Beim Teilen durch $-0.8$ wird aus $-4$ eine positive Zahl.`, r`Al dividir $-4$ entre $-0.8$ resulta un número positivo.`, r`Dividing $-4$ by $-0.8$ gives a positive number.`)], [3.2, t(r`Teile $4$ durch $0.8$, statt zu multiplizieren.`, r`Divide $4$ entre $0.8$ en lugar de multiplicar.`, r`Divide $4$ by $0.8$ instead of multiplying.`)]] }),
        zahl(t(r`Schnitt mit der $y$-Achse bei $y=$`, r`Corte con el eje $y$ en $y=$`, r`Crosses the $y$-axis at $y=$`), 4, () => -0.8 * 0 + 4, { fallen: [[-0.8, t('Das ist die Steigung.', 'Esa es la pendiente.', 'That is the gradient.')]] }),
      ],
      tipp: t(r`Setze einmal $y=0$ und einmal $x=0$.`, r`Pon una vez $y=0$ y otra vez $x=0$.`, r`Put $y=0$ once and $x=0$ once.`),
      schritte: [
        s(t(r`$x$-Achse`, r`Eje $x$`, r`$x$-axis`), r`$$-0.8x+4=0$$`, r`$$x=\frac{4}{0.8}=5$$`),
        s(t(r`$y$-Achse`, r`Eje $y$`, r`$y$-axis`), r`$$g(0)=4$$`),
      ] },
    { id: 'zwei-punkte', niveau: 1, punkte: 3, rechner: false,
      titel: t('Gerade durch zwei Punkte', 'Recta por dos puntos', 'Line through two points'),
      aufgabe: [t(r`Eine Gerade geht durch $\pt{A}{-2}{7}$ und $\pt{B}{3}{-8}$. Bestimme ihre Gleichung $y=mx+n$.`, r`Una recta pasa por $\pt{A}{-2}{7}$ y $\pt{B}{3}{-8}$. Halla su ecuación $y=mx+n$.`, r`A line passes through $\pt{A}{-2}{7}$ and $\pt{B}{3}{-8}$. Find its equation $y=mx+n$.`)],
      felder: [
        zahl(r`$m=$`, -3, (m) => m.nullstellen((k) => 7 + k * (3 - -2) - -8)[0], { fallen: [[3, t('Von A nach B geht es nach unten.', 'De A a B se baja.', 'From A to B the line goes down.')], [-15, t(r`Teile den Höhenunterschied noch durch $3-(-2)=5$.`, r`Falta dividir la diferencia de altura entre $3-(-2)=5$.`, r`You still need to divide the change in height by $3-(-2)=5$.`)]] }),
        zahl(r`$n=$`, 1, () => { const [x1, y1, x2, y2] = [-2, 7, 3, -8]; return (y1 * x2 - y2 * x1) / (x2 - x1); }, { fallen: [[13, t(r`$-3\mal(-2)=+6$. Das ziehst du von $7$ ab.`, r`$-3\mal(-2)=+6$. Eso se resta de $7$.`, r`$-3\mal(-2)=+6$. Subtract that from $7$.`)]] }),
      ],
      tipp: t(r`Teile den Unterschied der $y$-Werte durch den Unterschied der $x$-Werte.`, r`Divide la diferencia de los valores de $y$ entre la de los valores de $x$.`, r`Divide the difference of the $y$-values by the difference of the $x$-values.`),
      schritte: [
        s(t('Steigung', 'Pendiente', 'Gradient'), r`$$m=\frac{-8-7}{3-(-2)}=\frac{-15}{5}=-3$$`),
        s(t('Einen Punkt einsetzen', 'Sustituir un punto', 'Put in one point'), t(r`Mit $\pt{A}{-2}{7}$:`, r`Con $\pt{A}{-2}{7}$:`, r`With $\pt{A}{-2}{7}$:`), r`$$7=-3\mal(-2)+n\RA n=1$$`),
        s(t('Probe mit B', 'Comprobación con B', 'Check with B'), r`$$-3\mal3+1=-8$$`),
      ] },
    { id: 'standseilbahn', niveau: 2, punkte: 4, rechner: true,
      titel: t('Die Standseilbahn', 'El funicular', 'The funicular railway'),
      aufgabe: [t(r`Eine Standseilbahn fährt geradlinig bergauf. Auf $240$ m waagerechter Strecke gewinnt sie $90$ m Höhe. Eine zweite Bahn steigt unter einem Winkel von $35°$.`, r`Un funicular sube en línea recta. En $240$ m de distancia horizontal gana $90$ m de altura. Otro funicular sube con un ángulo de $35°$.`, r`A funicular railway climbs in a straight line. Over a horizontal distance of $240$ m it gains $90$ m in height. A second one climbs at an angle of $35°$.`)],
      felder: [
        zahl(t('Steigung der ersten Bahn', 'Pendiente del primero', 'Gradient of the first railway'), 0.375, (m) => m.sekante((x) => (90 * x) / 240, 0, 240), { fallen: [[2.6667, t('Zähler und Nenner sind vertauscht. Die Höhe steht oben.', 'Están intercambiados el numerador y el denominador. La altura va arriba.', 'Numerator and denominator are swapped. The height goes on top.')]] }),
        zahl(t('Steigungswinkel der ersten Bahn (eine Nachkommastelle)', 'Ángulo del primero (un decimal)', 'Angle of the first railway (one decimal place)'), 20.6, () => (Math.atan2(90, 240) * 180) / Math.PI, { tol: 0.06, einheit: '°', fallen: [[0.36, t('Dein Taschenrechner steht auf Bogenmaß. Stelle ihn auf Grad um.', 'Tu calculadora está en radianes. Cámbiala a grados.', 'Your calculator is set to radians. Switch it to degrees.')], [22, t('Nimm den Tangens, nicht den Sinus: Bekannt sind Höhe und waagerechte Strecke.', 'Usa la tangente, no el seno: se conocen la altura y la distancia horizontal.', 'Use the tangent, not the sine: you know the height and the horizontal distance.')]] }),
        zahl(t(r`Höhengewinn der zweiten Bahn auf $240$ m waagerechter Strecke (ganze Meter)`, r`Altura que gana el segundo en $240$ m de distancia horizontal (metros enteros)`, r`Height gained by the second railway over $240$ m horizontally (whole metres)`), 168, () => (240 * Math.sin((35 * Math.PI) / 180)) / Math.cos((35 * Math.PI) / 180), { tol: 0.5, einheit: 'm', fallen: [[138, t(r`Der Sinus gehört zur schrägen Strecke. Die $240$ m sind waagerecht.`, r`El seno corresponde al tramo inclinado. Los $240$ m son horizontales.`, r`The sine belongs to the sloping distance. The $240$ m are horizontal.`)]] }),
      ],
      tipp: t(r`Steigung ist Höhe durch waagerechte Strecke, und $\tan\alpha=m$.`, r`La pendiente es altura entre distancia horizontal, y $\tan\alpha=m$.`, r`The gradient is height divided by horizontal distance, and $\tan\alpha=m$.`),
      schritte: [
        s(t('Steigung', 'Pendiente', 'Gradient'), r`$$m=\frac{90}{240}=0.375$$`),
        s(t('Winkel', 'Ángulo', 'Angle'), r`$$\alpha=\tan^{-1}(0.375)\approx20.6°$$`),
        s(t('Zweite Bahn', 'Segundo funicular', 'Second railway'), t(r`Die Höhe ist $240\mal m$ mit $m=\tan35°$:`, r`La altura es $240\mal m$ con $m=\tan35°$:`, r`The height is $240\mal m$ with $m=\tan35°$:`), r`$$240\mal\tan35°\approx168$$`),
      ] },
    { id: 'senkrecht', niveau: 2, punkte: 3, rechner: false,
      titel: t('Senkrecht an einer Stelle', 'Perpendicular en un punto', 'Perpendicular at a point'),
      aufgabe: [t(r`Die Gerade $h$ schneidet $g(x)=\frac25x-1$ an der Stelle $x=5$ im rechten Winkel. Bestimme $h(x)=mx+n$.`, r`La recta $h$ corta a $g(x)=\frac25x-1$ en $x=5$ en ángulo recto. Halla $h(x)=mx+n$.`, r`The line $h$ crosses $g(x)=\frac25x-1$ at $x=5$ at a right angle. Find $h(x)=mx+n$.`)],
      felder: [
        zahl(r`$m=$`, -2.5, (m) => m.nullstellen((k) => 1 + k * 0.4)[0], { fallen: [[2.5, t('Das Vorzeichen muss wechseln.', 'El signo debe cambiar.', 'The sign has to change.')], [-0.4, t('Du brauchst auch den Kehrwert.', 'También necesitas el inverso.', 'You need the reciprocal as well.')]] }),
        zahl(r`$n=$`, 13.5, (m) => m.nullstellen((n) => -2.5 * 5 + n - (0.4 * 5 - 1))[0], { fallen: [[-11.5, t(r`$-2.5\mal5=-12.5$. Auf der anderen Seite wird daraus $+12.5$.`, r`$-2.5\mal5=-12.5$. Al pasar al otro lado queda $+12.5$.`, r`$-2.5\mal5=-12.5$. On the other side this becomes $+12.5$.`)], [12.5, t(r`Der Schnittpunkt liegt nicht auf der $x$-Achse. Berechne zuerst $g(5)$.`, r`El punto de corte no está en el eje $x$. Calcula primero $g(5)$.`, r`The point of intersection is not on the $x$-axis. Calculate $g(5)$ first.`)]] }),
      ],
      tipp: t(r`Berechne zuerst den gemeinsamen Punkt $\pt{}{5}{g(5)}$.`, r`Calcula primero el punto común $\pt{}{5}{g(5)}$.`, r`First find the common point $\pt{}{5}{g(5)}$.`),
      schritte: [
        s(t('Gemeinsamer Punkt', 'Punto común', 'Common point'), r`$$g(5)=\frac25\mal5-1=1$$`),
        s(t('Steigung', 'Pendiente', 'Gradient'), t(r`Kehrwert von $\frac25$ mit anderem Vorzeichen:`, r`Inverso de $\frac25$ con el signo cambiado:`, r`Reciprocal of $\frac25$ with the sign changed:`), r`$$m=-\frac52=-2.5$$`),
        s(t('Einsetzen', 'Sustituir', 'Substitute'), r`$$1=-2.5\mal5+n\RA n=13.5$$`),
      ] },
    { id: 'abstand', niveau: 3, punkte: 5, rechner: false,
      titel: t('Der kürzeste Weg zur Leitung', 'El camino más corto a la tubería', 'The shortest way to the pipe'),
      aufgabe: [t(r`Auf einer Karte (Einheit $1$ km) verläuft eine Wasserleitung auf der Geraden $g(x)=0.75x+2$. Ein Hof liegt bei $\pt{H}{7}{1}$. Er soll auf dem kürzesten Weg angeschlossen werden.`, r`En un mapa (unidad: $1$ km), una tubería de agua sigue la recta $g(x)=0.75x+2$. Una granja está en $\pt{H}{7}{1}$. Se quiere conectar por el camino más corto.`, r`On a map (unit: $1$ km) a water pipe runs along the line $g(x)=0.75x+2$. A farm is at $\pt{H}{7}{1}$. It is to be connected by the shortest route.`)],
      felder: [
        zahl(t(r`$x$-Koordinate des Anschlusspunkts`, r`Coordenada $x$ del punto de conexión`, r`$x$-coordinate of the connection point`), 4, (m) => m.extrem((x) => (x - 7) ** 2 + (0.75 * x + 2 - 1) ** 2, 0, 10), { fallen: [[7, t(r`Das wäre der Weg parallel zur $y$-Achse. Er ist nicht der kürzeste.`, r`Ese sería el camino paralelo al eje $y$. No es el más corto.`, r`That would be the route parallel to the $y$-axis. It is not the shortest.`)]] }),
        zahl(t(r`$y$-Koordinate des Anschlusspunkts`, r`Coordenada $y$ del punto de conexión`, r`$y$-coordinate of the connection point`), 5, (m) => 0.75 * m.extrem((x) => (x - 7) ** 2 + (0.75 * x + 2 - 1) ** 2, 0, 10) + 2),
        zahl(t('Länge des Anschlusses', 'Longitud de la conexión', 'Length of the connection'), 5, () => Math.abs(0.75 * 7 - 1 + 2) / Math.hypot(0.75, 1), { einheit: 'km', fallen: [[25, t('Zieh noch die Wurzel.', 'Falta la raíz cuadrada.', 'You still have to take the square root.')], [7, t('Die Seiten eines Dreiecks darfst du nicht einfach addieren. Nimm den Satz des Pythagoras.', 'No puedes sumar los catetos. Usa el teorema de Pitágoras.', 'You cannot simply add the two sides. Use Pythagoras’ theorem.')]] }),
      ],
      tipp: t(r`Der kürzeste Weg steht senkrecht auf der Leitung. Stelle die Gerade durch $H$ auf.`, r`El camino más corto es perpendicular a la tubería. Plantea la recta que pasa por $H$.`, r`The shortest route is perpendicular to the pipe. Set up the line through $H$.`),
      schritte: [
        s(t('Senkrechte durch H', 'Perpendicular por H', 'Perpendicular through H'), t(r`Aus $0.75=\frac34$ wird die Steigung $-\frac43$:`, r`De $0.75=\frac34$ se obtiene la pendiente $-\frac43$:`, r`From $0.75=\frac34$ we get the gradient $-\frac43$:`), r`$$h(x)=-\frac43\mul(x-7)+1$$`),
        s(t('Gleichsetzen', 'Igualar', 'Set equal'), r`$$0.75x+2=-\frac43\mul(x-7)+1$$`, t(r`Mit $12$ multiplizieren:`, r`Se multiplica por $12$:`, r`Multiply by $12$:`), r`$$9x+24=-16x+124\RA x=4$$`),
        s(t('Höhe', 'Altura', 'Height'), r`$$g(4)=0.75\mal4+2=5$$`),
        s(t('Pythagoras', 'Pitágoras', 'Pythagoras'), t(r`Von $\pt{}{4}{5}$ bis $\pt{H}{7}{1}$ sind es $3$ nach rechts und $4$ nach unten:`, r`De $\pt{}{4}{5}$ a $\pt{H}{7}{1}$ hay $3$ a la derecha y $4$ hacia abajo:`, r`From $\pt{}{4}{5}$ to $\pt{H}{7}{1}$ it is $3$ to the right and $4$ down:`), r`$$\sqrt{3^2+4^2}=\sqrt{25}=5$$`),
      ] },
  ],
};
