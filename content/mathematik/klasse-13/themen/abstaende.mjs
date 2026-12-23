import { t, r, s, zahl, wahl, vektor, ebene, gerade } from '../../../helfer.mjs';

const plus = (a, b, k = 1) => a.map((x, i) => x + k * b[i]);
const skalar = (a, b) => a.reduce((n, x, i) => n + x * b[i], 0);
const nur = (l) => (l.filter(Boolean).length === 1 ? l.indexOf(true) : -1);
/** Drei Punkte einer Ebene n·x = d (n₁ ≠ 0) */
const dreiPunkte = (n, d) => [[0, 0], [1, 0], [0, 1]].map(([y, z]) => [(d - n[1] * y - n[2] * z) / n[0], y, z]);
const ve = (v) => `\\ve{${v.join('}{')}}`;
// Beispiel
const E0 = [2, -1, 5];
// Aufgabe „drei-geraden“
const n1 = [1, -3, 2], [ug, uh, uk] = [[5, 1, -1], [-2, 6, -4], [3, 1, 4]];
// Aufgabe „lot-und-spiegelbild“
const n2 = [1, 4, 8], P2 = [5, 7, 18];
// Aufgabe „stollen“
const g3 = [[-3, 5, 1], [4, -1, 1]], P3 = [6, 11, 7];
// Aufgabe „zwei-parallele-ebenen“
const n4 = [6, 6, 7];
// Aufgabe „senkrechte-ebenen“
const paare = [[32, -22, -2], [32, 22, -2], [4, 5, 9], [2, 3, -1]].map((v, i) => (i < 2 ? v.map((x) => x / 2) : v));
// Aufgabe „kugel-auf-rampe“
const n6 = [3, 4, 12], M6 = [5.5, 5, 8];

export default {
  id: 'abstaende', reihe: 40, bereich: 'geometrie', farbe: 'blau', vorher: ['klasse-12/ebenen-im-raum', 'klasse-12/skalarprodukt', 'klasse-11/geraden-im-raum'],
  slug: t('abstaende-und-lotfusspunkte', 'distancias-y-perpendiculares', 'distances-and-perpendiculars'),
  titel: t('Abstände und Lotfußpunkte', 'Distancias y perpendiculares', 'Distances and perpendiculars'),
  kurz: t(
    'Der kürzeste Weg ist senkrecht: Fußpunkte auf Geraden und Ebenen, Spiegelbilder, parallele und senkrechte Ebenen.',
    'El camino más corto es perpendicular: pies de perpendiculares en rectas y planos, simétricos, planos paralelos y perpendiculares.',
    'The shortest way is perpendicular: feet of perpendiculars on lines and planes, reflections, parallel and perpendicular planes.',
  ),
  suche: t(
    'Lot Lotfußpunkt Lotgerade Abstand Punkt Gerade Punkt Ebene parallele Ebenen senkrecht orthogonal Spiegelpunkt spiegeln Winkel Gerade Ebene Kugel Hesse Normalenform',
    'pie de la perpendicular recta perpendicular distancia punto recta punto plano planos paralelos ortogonal punto simétrico reflejar ángulo recta plano esfera forma normal de Hesse',
    'foot of the perpendicular perpendicular line distance point line point plane parallel planes orthogonal reflected point reflection angle line plane sphere Hesse normal form',
  ),
  merke: [
    { titel: t('Lot auf eine Ebene', 'Perpendicular a un plano', 'Perpendicular to a plane'), text: [
      t(r`Starte in $P$ und gehe in Richtung des Normalenvektors $\vc{n}$. Wo diese Gerade die Ebene trifft, liegt der **Lotfußpunkt** $F$. Er ist der Punkt der Ebene, der $P$ am nächsten ist.`, r`Empieza en $P$ y avanza en la dirección del vector normal $\vc{n}$. Donde esa recta corta al plano está el **pie de la perpendicular** $F$. Es el punto del plano más cercano a $P$.`, r`Start at $P$ and go in the direction of the normal vector $\vc{n}$. Where this line meets the plane is the **foot of the perpendicular** $F$. It is the point of the plane closest to $P$.`),
      t(r`Gehst du von $F$ noch einmal genauso weit, kommst du zum Spiegelbild von $P$.`, r`Si desde $F$ avanzas otra vez lo mismo, llegas al simétrico de $P$.`, r`If you go the same way again from $F$, you reach the reflection of $P$.`),
    ] },
    { titel: t('Lot auf eine Gerade', 'Perpendicular a una recta', 'Perpendicular to a line'), text: [
      t(r`Schreibe einen beliebigen Punkt $F$ der Geraden mit dem Parameter $s$. Der kürzeste Weg von $P$ steht senkrecht auf der Richtung $\vc{u}$:`, r`Escribe un punto cualquiera $F$ de la recta con el parámetro $s$. El camino más corto desde $P$ es perpendicular a la dirección $\vc{u}$:`, r`Write a general point $F$ of the line with the parameter $s$. The shortest way from $P$ is perpendicular to the direction $\vc{u}$:`),
      r`$$\overrightarrow{PF}\cdot\vc{u}=0$$`,
      t(r`Daraus folgt $s$, dann $F$ und zuletzt die Länge von $\overrightarrow{PF}$.`, r`De ahí sale $s$, luego $F$ y al final la longitud de $\overrightarrow{PF}$.`, r`This gives you $s$, then $F$ and finally the length of $\overrightarrow{PF}$.`),
    ] },
    { titel: t('Parallele Ebenen', 'Planos paralelos', 'Parallel planes'), text: [
      t(r`Zwei Ebenen sind parallel, wenn ihre Normalenvektoren Vielfache voneinander sind. Bringe beide Gleichungen auf denselben Normalenvektor $\vc{n}$. Dann ist ihr Abstand`, r`Dos planos son paralelos si sus vectores normales son múltiplos entre sí. Escribe las dos ecuaciones con el mismo vector normal $\vc{n}$. Entonces su distancia es`, r`Two planes are parallel if their normal vectors are multiples of each other. Write both equations with the same normal vector $\vc{n}$. Then their distance is`),
      r`$$\frac{|d_1-d_2|}{|\vc{n}|}$$`,
    ] },
    { titel: t('Senkrecht oder parallel?', '¿Perpendicular o paralelo?', 'Perpendicular or parallel?'), text: [
      t(r`Zwei Ebenen stehen genau dann senkrecht aufeinander, wenn das Skalarprodukt ihrer Normalenvektoren $0$ ist.`, r`Dos planos son perpendiculares exactamente cuando el producto escalar de sus vectores normales es $0$.`, r`Two planes are perpendicular exactly when the scalar product of their normal vectors is $0$.`),
      t(r`Bei Gerade und Ebene ist es umgekehrt: Ist $\vc{u}\cdot\vc{n}=0$, verläuft die Gerade parallel zur Ebene oder liegt in ihr. Ist $\vc{u}$ ein Vielfaches von $\vc{n}$, steht sie senkrecht auf der Ebene.`, r`Con una recta y un plano es al revés: si $\vc{u}\cdot\vc{n}=0$, la recta es paralela al plano o está contenida en él. Si $\vc{u}$ es múltiplo de $\vc{n}$, es perpendicular al plano.`, r`For a line and a plane it is the other way round: if $\vc{u}\cdot\vc{n}=0$, the line is parallel to the plane or lies in it. If $\vc{u}$ is a multiple of $\vc{n}$, it is perpendicular to the plane.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Welcher Punkt der Ebene $E$ liegt am nächsten bei $\pd{P}{6}{-1}{9}$? Wie groß ist der Abstand?`, r`¿Qué punto del plano $E$ está más cerca de $\pd{P}{6}{-1}{9}$? ¿Cuál es la distancia?`, r`Which point of the plane $E$ is closest to $\pd{P}{6}{-1}{9}$? What is the distance?`), r`$$${ebene('E', E0, -2)}$$`],
    schritte: [
      s(t('Lotgerade aufstellen', 'Escribir la recta perpendicular', 'Write down the perpendicular line'), t(r`Start in $P$, Richtung $\vc{n}$:`, r`Empieza en $P$, con dirección $\vc{n}$:`, r`Start at $P$, direction $\vc{n}$:`), r`$$\vc{x}=\ve{6}{-1}{9}+s\mul\ve{2}{-1}{5}$$`),
      s(t('In die Ebene einsetzen', 'Sustituir en el plano', 'Substitute into the plane'), r`$$\begin{aligned}&2\mul(6+2s)-(-1-s)\\&+5\mul(9+5s)\\&=58+30s\end{aligned}$$`, r`$$58+30s=-2\RA s=-2$$`),
      s(t('Lotfußpunkt', 'Pie de la perpendicular', 'Foot of the perpendicular'), r`$$\ve{6}{-1}{9}-2\mul\ve{2}{-1}{5}=\ve{2}{1}{-1}$$`, t(r`Probe: $2\mal2-1+5\mal(-1)=-2$.`, r`Comprobación: $2\mal2-1+5\mal(-1)=-2$.`, r`Check: $2\mal2-1+5\mal(-1)=-2$.`)),
      s(t('Abstand', 'Distancia', 'Distance'), t(r`Du bist $2$-mal die Länge von $\vc{n}$ gegangen:`, r`Avanzaste $2$ veces la longitud de $\vc{n}$:`, r`You went $2$ times the length of $\vc{n}$:`), r`$$2\mul\sqrt{30}\approx10.95$$`),
    ],
    antwort: t(r`Der Lotfußpunkt ist $\pd{F}{2}{1}{-1}$. $P$ ist etwa $10.95$ Einheiten von $E$ entfernt.`, r`El pie de la perpendicular es $\pd{F}{2}{1}{-1}$. $P$ está a unas $10.95$ unidades de $E$.`, r`The foot of the perpendicular is $\pd{F}{2}{1}{-1}$. $P$ is about $10.95$ units away from $E$.`),
  },
  fehler: [
    { titel: t('Abstand zu irgendeinem Punkt', 'Distancia a un punto cualquiera', 'Distance to just any point'), text: [t('Der Abstand zum Stützpunkt der Geraden ist fast immer zu groß. Gesucht ist der nächste Punkt, und dorthin führt nur der senkrechte Weg.', 'La distancia al punto inicial de la recta casi siempre es demasiado grande. Se busca el punto más cercano, y a él solo lleva el camino perpendicular.', 'The distance to the starting point of the line is almost always too large. You want the closest point, and only the perpendicular way leads there.')] },
    { titel: t('Verschiedene Normalenvektoren verglichen', 'Comparar con normales distintas', 'Comparing different normal vectors'), text: [t(r`Die rechten Seiten darfst du erst abziehen, wenn links beide Male derselbe Normalenvektor steht. Teile vorher eine Gleichung passend.`, r`Solo puedes restar los lados derechos si a la izquierda está el mismo vector normal en las dos ecuaciones. Divide antes una de ellas.`, r`You may only subtract the right-hand sides when the same normal vector is on the left both times. Divide one of the equations first.`)] },
    { titel: t('Gerade und Ebene verwechselt', 'Confundir recta y plano', 'Mixing up line and plane'), text: [t(r`$\vc{u}\cdot\vc{n}=0$ bedeutet bei einer Geraden **nicht** senkrecht zur Ebene. Der Normalenvektor steht ja selbst senkrecht auf ihr.`, r`Para una recta, $\vc{u}\cdot\vc{n}=0$ **no** significa perpendicular al plano. El propio vector normal es el que es perpendicular a él.`, r`For a line, $\vc{u}\cdot\vc{n}=0$ does **not** mean perpendicular to the plane. It is the normal vector itself that is perpendicular to it.`)] },
  ],
  aufgaben: [
    { id: 'drei-geraden', niveau: 1, punkte: 5, rechner: true,
      titel: t('Drei Geraden und eine Ebene', 'Tres rectas y un plano', 'Three lines and a plane'),
      aufgabe: [t('Gegeben sind eine Ebene und drei Geraden durch den Ursprung.', 'Se conocen un plano y tres rectas que pasan por el origen.', 'You are given a plane and three lines through the origin.'), r`$$${ebene('E', n1, 5)}$$`, r`$$g\colon\ \vc{x}=r\mul${ve(ug)}$$`, r`$$h\colon\ \vc{x}=r\mul${ve(uh)}$$`, r`$$k\colon\ \vc{x}=r\mul${ve(uk)}$$`],
      felder: [
        wahl(t(r`Welche Gerade trifft $E$ nie?`, r`¿Qué recta nunca corta a $E$?`, r`Which line never meets $E$?`), ['$g$', '$h$', '$k$'], 0, () => nur([ug, uh, uk].map((u) => skalar(u, n1) === 0)), { warum: [
          null,
          t(r`Diese Richtung ist ein Vielfaches des Normalenvektors. Die Gerade trifft $E$ senkrecht.`, r`Esta dirección es múltiplo del vector normal. La recta corta a $E$ en ángulo recto.`, r`This direction is a multiple of the normal vector. The line meets $E$ at a right angle.`),
          t(r`Das Skalarprodukt mit dem Normalenvektor ist $8$, nicht $0$.`, r`El producto escalar con el vector normal es $8$, no $0$.`, r`The scalar product with the normal vector is $8$, not $0$.`)] }),
        wahl(t(r`Welche Gerade steht senkrecht auf $E$?`, r`¿Qué recta es perpendicular a $E$?`, r`Which line is perpendicular to $E$?`), ['$g$', '$h$', '$k$'], 1, (m) => nur([ug, uh, uk].map((u) => Math.hypot(...m.kreuz(u, n1)) < 1e-9)), { warum: [
          t('Skalarprodukt null heißt: senkrecht zum Normalenvektor, also parallel zur Ebene.', 'Producto escalar cero significa perpendicular al vector normal, es decir, paralela al plano.', 'Scalar product zero means perpendicular to the normal vector, so parallel to the plane.'),
          null,
          t(r`$${ve(uk)}$ ist kein Vielfaches des Normalenvektors.`, r`$${ve(uk)}$ no es múltiplo del vector normal.`, r`$${ve(uk)}$ is not a multiple of the normal vector.`)] }),
        zahl(t('Unter welchem Winkel schneidet die dritte Gerade die Ebene (in Grad, eine Nachkommastelle)?', '¿Con qué ángulo corta al plano la recta que queda (en grados, un decimal)?', 'At what angle does the remaining line meet the plane (in degrees, one decimal place)?'), 24.8, (m) => 90 - m.winkel(uk, n1, true), { tol: 0.06, fallen: [
          [65.2, t('Das ist der Winkel zum Normalenvektor. Für die Ebene brauchst du den Sinus.', 'Ese es el ángulo con el vector normal. Para el plano necesitas el seno.', 'That is the angle with the normal vector. For the plane you need the sine.'), (m) => m.winkel(uk, n1, true)]] }),
      ],
      tipp: t('Berechne für jede Richtung das Skalarprodukt mit dem Normalenvektor.', 'Calcula el producto escalar de cada dirección con el vector normal.', 'Work out the scalar product of each direction with the normal vector.'),
      schritte: [
        s(t('Parallel', 'Paralela', 'Parallel'), r`$$${ve(ug)}\cdot${ve(n1)}=0$$`, t(r`$g$ geht durch den Ursprung, und der liegt nicht in $E$, denn $0\ne5$. Also gibt es keinen gemeinsamen Punkt.`, r`$g$ pasa por el origen, que no está en $E$, porque $0\ne5$. Por tanto, no hay puntos comunes.`, r`$g$ passes through the origin, which is not in $E$ because $0\ne5$. So there is no common point.`)),
        s(t('Senkrecht', 'Perpendicular', 'Perpendicular'), r`$$${ve(uh)}=-2\mul${ve(n1)}$$`),
        s(t('Winkel', 'Ángulo', 'Angle'), r`$$${ve(uk)}\cdot${ve(n1)}=8$$`, r`$$\sin^{-1}\left(\frac{8}{\sqrt{26}\mul\sqrt{14}}\right)\approx24.8°$$`),
      ] },
    { id: 'lot-und-spiegelbild', niveau: 1, punkte: 5, rechner: false,
      titel: t('Fußpunkt und Spiegelbild', 'Pie y punto simétrico', 'Foot and reflection'),
      aufgabe: [t(r`Vom Punkt $\pd{P}{5}{7}{18}$ aus wird das Lot auf die Ebene $E$ gefällt.`, r`Desde el punto $\pd{P}{5}{7}{18}$ se traza la perpendicular al plano $E$.`, r`From the point $\pd{P}{5}{7}{18}$ the perpendicular is dropped to the plane $E$.`), r`$$${ebene('E', n2, 15)}$$`],
      felder: [
        vektor(t('Lotfußpunkt', 'Pie de la perpendicular', 'Foot of the perpendicular'), [3, -1, 2], (m) => m.fusspunkt(P2, ...dreiPunkte(n2, 15)), { punkt: true, fallen: [
          [[7, 15, 34], t('Du bist in die falsche Richtung gegangen. Prüfe das Vorzeichen des Parameters.', 'Avanzaste en el sentido contrario. Revisa el signo del parámetro.', 'You went the wrong way. Check the sign of the parameter.'), () => plus(P2, n2, 2)]] }),
        zahl(t(r`Abstand von $P$ zu $E$`, r`Distancia de $P$ a $E$`, r`Distance from $P$ to $E$`), 18, (m) => m.abstand(P2, ...dreiPunkte(n2, 15)), { fallen: [
          [9, t(r`Das ist die Länge von $\vc{n}$. Du bist zweimal so weit gegangen.`, r`Esa es la longitud de $\vc{n}$. Avanzaste el doble.`, r`That is the length of $\vc{n}$. You went twice as far.`), () => Math.hypot(...n2)]] }),
        vektor(t(r`Spiegelbild von $P$ an $E$`, r`Simétrico de $P$ respecto de $E$`, r`Reflection of $P$ in $E$`), [1, -9, -14], (m) => { const f = m.fusspunkt(P2, ...dreiPunkte(n2, 15)); return plus(f, plus(f, P2, -1)); }, { punkt: true }),
      ],
      tipp: t(r`Setze $\pd{}{5+s}{7+4s}{18+8s}$ in die Gleichung ein.`, r`Sustituye $\pd{}{5+s}{7+4s}{18+8s}$ en la ecuación.`, r`Substitute $\pd{}{5+s}{7+4s}{18+8s}$ into the equation.`),
      schritte: [
        s(t('Lotgerade einsetzen', 'Sustituir la recta perpendicular', 'Substitute the perpendicular line'), r`$$\begin{aligned}&(5+s)+4\mul(7+4s)\\&+8\mul(18+8s)\\&=177+81s\end{aligned}$$`, r`$$177+81s=15\RA s=-2$$`),
        s(t('Lotfußpunkt', 'Pie de la perpendicular', 'Foot of the perpendicular'), r`$$${ve(P2)}-2\mul${ve(n2)}=\ve{3}{-1}{2}$$`),
        s(t('Abstand', 'Distancia', 'Distance'), r`$$|\vc{n}|=\sqrt{1^2+4^2+8^2}=9$$`, r`$$2\mal9=18$$`),
        s(t('Noch einmal genauso weit', 'Otra vez la misma distancia', 'The same way again'), r`$$\ve{3}{-1}{2}-2\mul${ve(n2)}=\ve{1}{-9}{-14}$$`),
      ] },
    { id: 'stollen', niveau: 2, punkte: 6, rechner: false,
      titel: t('Der kürzeste Stollen', 'El túnel más corto', 'The shortest passage'),
      aufgabe: [t(r`Ein alter Tunnel verläuft gerade entlang $g$. Vom Punkt $\pd{P}{6}{11}{7}$ einer Höhle aus soll ein möglichst kurzer Stollen zum Tunnel gegraben werden. Eine Einheit steht für $10$ Meter.`, r`Un túnel antiguo sigue la recta $g$. Desde el punto $\pd{P}{6}{11}{7}$ de una cueva se quiere excavar un pasaje lo más corto posible hasta el túnel. Una unidad representa $10$ metros.`, r`An old tunnel runs straight along $g$. From the point $\pd{P}{6}{11}{7}$ in a cave the shortest possible passage to the tunnel is to be dug. One unit stands for $10$ metres.`), r`$$${gerade('g', g3[0], 's', g3[1])}$$`],
      felder: [
        vektor(t('Wo trifft der Stollen den Tunnel?', '¿Dónde llega el pasaje al túnel?', 'Where does the passage meet the tunnel?'), [5, 3, 3], (m) => { const f = (k) => Math.hypot(...plus(plus(g3[0], g3[1], k), P3, -1)); const k = m.extrem(f, -10.3, 10.1); return plus(g3[0], g3[1], k).map((x) => Math.round(x * 1e6) / 1e6); }, { punkt: true }),
        zahl(t('Wie lang wird der Stollen (in Metern)?', '¿Qué longitud tendrá el pasaje (en metros)?', 'How long will the passage be (in metres)?'), 90, (m) => 10 * m.abstandGerade(g3, P3), { fallen: [
          [9, t(r`Eine Einheit sind $10$ Meter.`, r`Una unidad son $10$ metros.`, r`One unit is $10$ metres.`), (m) => m.abstandGerade(g3, P3)],
          [123.7, t('Das ist der Weg zum Stützpunkt der Geraden. Er ist nicht der kürzeste.', 'Ese es el camino hasta el punto inicial de la recta. No es el más corto.', 'That is the way to the starting point of the line. It is not the shortest.'), () => 10 * Math.hypot(...plus(g3[0], P3, -1))]] }),
      ],
      tipp: t(r`Ein Tunnelpunkt hat die Koordinaten $\pd{F}{-3+4s}{5-s}{1+s}$. Der Vektor von $P$ zu ihm soll senkrecht zur Richtung des Tunnels sein.`, r`Un punto del túnel tiene las coordenadas $\pd{F}{-3+4s}{5-s}{1+s}$. El vector desde $P$ hasta él debe ser perpendicular a la dirección del túnel.`, r`A point of the tunnel has the coordinates $\pd{F}{-3+4s}{5-s}{1+s}$. The vector from $P$ to it must be perpendicular to the direction of the tunnel.`),
      schritte: [
        s(t(r`Vektor von $P$ zum Tunnel`, r`Vector de $P$ al túnel`, r`Vector from $P$ to the tunnel`), r`$$\overrightarrow{PF}=\ve{-9+4s}{-6-s}{-6+s}$$`),
        s(t('Senkrecht zur Richtung', 'Perpendicular a la dirección', 'Perpendicular to the direction'), r`$$\begin{aligned}&4\mul(-9+4s)-(-6-s)\\&+(-6+s)\\&=-36+18s\end{aligned}$$`, r`$$-36+18s=0\RA s=2$$`),
        s(t('Treffpunkt', 'Punto de encuentro', 'Meeting point'), r`$$${ve(g3[0])}+2\mul${ve(g3[1])}=\ve{5}{3}{3}$$`),
        s(t('Länge', 'Longitud', 'Length'), r`$$\overrightarrow{PF}=\ve{5-6}{3-11}{3-7}=\ve{-1}{-8}{-4}$$`, r`$$\sqrt{1^2+8^2+4^2}=9$$`, t(r`$9$ Einheiten sind $90$ Meter.`, r`$9$ unidades son $90$ metros.`, r`$9$ units are $90$ metres.`)),
      ] },
    { id: 'zwei-parallele-ebenen', niveau: 2, punkte: 5, rechner: false,
      titel: t('Zwischen zwei Ebenen', 'Entre dos planos', 'Between two planes'),
      aufgabe: [t('Diese beiden Ebenen haben keinen gemeinsamen Punkt:', 'Estos dos planos no tienen puntos comunes:', 'These two planes have no common point:'), r`$$${ebene('E', n4, -8)}$$`, r`$$${ebene('F', n4.map((x) => 2 * x), 72)}$$`],
      felder: [
        zahl(t('Abstand der Ebenen', 'Distancia entre los planos', 'Distance between the planes'), 4, (m) => m.abstand(dreiPunkte(n4, 36)[0], ...dreiPunkte(n4, -8)), { fallen: [
          [7.27, t('Teile zuerst die zweite Gleichung durch 2. Sonst passen die rechten Seiten nicht zusammen.', 'Divide primero la segunda ecuación entre 2. Si no, los lados derechos no se pueden comparar.', 'First divide the second equation by 2. Otherwise the right-hand sides do not match.'), () => (72 + 8) / 11],
          [44, t(r`Teile noch durch die Länge des Normalenvektors.`, r`Falta dividir entre la longitud del vector normal.`, r`Divide by the length of the normal vector.`), () => 36 + 8]] }),
        zahl(t(r`Die Ebene $6x_1+6x_2+7x_3=d$ liegt genau in der Mitte. $d=$`, r`El plano $6x_1+6x_2+7x_3=d$ está justo en el medio. $d=$`, r`The plane $6x_1+6x_2+7x_3=d$ is exactly in the middle. $d=$`), 14, (m) => m.nullstellen((d) => m.abstand([d / 6, 0, 0], ...dreiPunkte(n4, -8)) - m.abstand([d / 6, 0, 0], ...dreiPunkte(n4, 36)), -7.9, 35.9)[0], { fallen: [
          [32, t(r`Verwende für $F$ die geteilte Gleichung mit $36$.`, r`Para $F$ usa la ecuación dividida, con $36$.`, r`For $F$ use the divided equation with $36$.`), () => (72 - 8) / 2],
          [22, t(r`Du hast das Minus bei $-8$ übersehen.`, r`Se te pasó el signo menos de $-8$.`, r`You missed the minus sign of $-8$.`), () => (36 + 8) / 2]] }),
        wahl(t(r`Auf welcher Seite liegt der Ursprung?`, r`¿Dónde está el origen?`, r`Where is the origin?`), [t(r`zwischen $E$ und $F$`, r`entre $E$ y $F$`, r`between $E$ and $F$`), t(r`außerhalb, näher bei $E$`, r`afuera, más cerca de $E$`, r`outside, closer to $E$`), t(r`außerhalb, näher bei $F$`, r`afuera, más cerca de $F$`, r`outside, closer to $F$`)], 0, (m) => { const O = [0, 0, 0], a = m.abstand(O, ...dreiPunkte(n4, -8)), b = m.abstand(O, ...dreiPunkte(n4, 36)); return Math.abs(a + b - 4) < 1e-9 ? 0 : a < b ? 1 : 2; }, { warum: [
          null,
          t(r`Der Ursprung gehört zu $d=0$. Das liegt zwischen $-8$ und $36$.`, r`Al origen le corresponde $d=0$, que está entre $-8$ y $36$.`, r`The origin belongs to $d=0$. That is between $-8$ and $36$.`),
          t(r`Der Ursprung gehört zu $d=0$. Das liegt zwischen $-8$ und $36$.`, r`Al origen le corresponde $d=0$, que está entre $-8$ y $36$.`, r`The origin belongs to $d=0$. That is between $-8$ and $36$.`)] }),
      ],
      tipp: t(r`Teile die Gleichung von $F$ durch $2$. Dann steht links dasselbe wie bei $E$.`, r`Divide la ecuación de $F$ entre $2$. Así, a la izquierda queda lo mismo que en $E$.`, r`Divide the equation of $F$ by $2$. Then the left-hand side is the same as for $E$.`),
      schritte: [
        s(t('Gleicher Normalenvektor', 'El mismo vector normal', 'Same normal vector'), r`$$${ebene('F', n4, 36)}$$`, r`$$|\vc{n}|=\sqrt{6^2+6^2+7^2}=11$$`),
        s(t('Abstand', 'Distancia', 'Distance'), r`$$\frac{|36-(-8)|}{11}=\frac{44}{11}=4$$`),
        s(t('Mitte', 'El medio', 'The middle'), r`$$d=\frac{-8+36}{2}=14$$`),
        s(t('Ursprung einsetzen', 'Sustituir el origen', 'Substitute the origin'), t(r`Links kommt $0$ heraus, und $-8<0<36$. Der Ursprung liegt zwischen den Ebenen.`, r`A la izquierda sale $0$, y $-8<0<36$. El origen está entre los planos.`, r`The left-hand side gives $0$, and $-8<0<36$. The origin lies between the planes.`)),
      ] },
    { id: 'senkrechte-ebenen', niveau: 2, punkte: 5, rechner: false,
      titel: t('Rechte Winkel zwischen Ebenen', 'Ángulos rectos entre planos', 'Right angles between planes'),
      aufgabe: [t(r`Die Zahl $a$ ist so gewählt, dass die beiden Ebenen senkrecht aufeinander stehen.`, r`El número $a$ se elige de modo que los dos planos sean perpendiculares.`, r`The number $a$ is chosen so that the two planes are perpendicular.`), r`$$E\colon\ ax_1+3x_2-x_3=4$$`, r`$$F\colon\ 2x_1+ax_2+10x_3=1$$`],
      felder: [
        zahl(r`$a=$`, 2, (m) => m.erste((a) => Math.abs(m.winkel([a, 3, -1], [2, a, 10]) - 90) < 1e-9), { fallen: [
          [-2, t(r`Achte auf das Minus vor $x_3$: Es ergibt $-10$, nicht $10$.`, r`Cuidado con el signo menos de $x_3$: da $-10$, no $10$.`, r`Watch the minus in front of $x_3$: it gives $-10$, not $10$.`), () => -10 / 5]] }),
        wahl(t(r`Welcher Vektor ist Normalenvektor einer Ebene, die auf $E$ **und** auf $F$ senkrecht steht?`, r`¿Qué vector es normal a un plano perpendicular a $E$ **y** a $F$?`, r`Which vector is a normal vector of a plane that is perpendicular to both $E$ **and** $F$?`), paare.map((v) => `$${ve(v)}$`), 0, (m) => nur(paare.map((v) => Math.hypot(...m.kreuz(m.kreuz([2, 3, -1], [2, 2, 10]), v)) < 1e-9)), { warum: [
          null,
          t(r`Das zweite Vorzeichen stimmt nicht. Prüfe mit dem Skalarprodukt.`, r`El segundo signo no es correcto. Comprueba con el producto escalar.`, r`The second sign is wrong. Check with the scalar product.`),
          t(r`Das ist die Summe der beiden Normalenvektoren. Sie steht auf keinem von beiden senkrecht.`, r`Esa es la suma de los dos vectores normales. No es perpendicular a ninguno de los dos.`, r`That is the sum of the two normal vectors. It is not perpendicular to either of them.`),
          t(r`Das ist der Normalenvektor von $E$ selbst. Diese Ebene wäre parallel zu $E$.`, r`Ese es el propio vector normal de $E$. Ese plano sería paralelo a $E$.`, r`That is the normal vector of $E$ itself. This plane would be parallel to $E$.`)] }),
      ],
      tipp: t('Zwei Ebenen sind senkrecht, wenn ihre Normalenvektoren senkrecht sind.', 'Dos planos son perpendiculares si lo son sus vectores normales.', 'Two planes are perpendicular if their normal vectors are perpendicular.'),
      schritte: [
        s(t('Skalarprodukt null setzen', 'Igualar el producto escalar a cero', 'Set the scalar product to zero'), r`$$2a+3a-10=0\RA a=2$$`),
        s(t('Senkrecht zu beiden', 'Perpendicular a los dos', 'Perpendicular to both'), t(r`Der gesuchte Vektor muss auf beiden Normalenvektoren senkrecht stehen:`, r`El vector buscado debe ser perpendicular a los dos vectores normales:`, r`The vector must be perpendicular to both normal vectors:`), r`$$\ve{16}{-11}{-1}\cdot\ve{2}{3}{-1}=0$$`, r`$$\ve{16}{-11}{-1}\cdot\ve{2}{2}{10}=0$$`),
      ] },
    { id: 'kugel-auf-rampe', niveau: 3, punkte: 7, rechner: true,
      titel: t('Eine Kugel auf der Rampe', 'Una bola en la rampa', 'A ball on a ramp'),
      aufgabe: [t(r`Eine Kugel wird auf einer schrägen Rampe festgehalten. Die Rampe liegt in der Ebene $E$, der Mittelpunkt der Kugel ist $\pd{M}{5.5}{5}{8}$. Eine Einheit ist ein Zentimeter, der Tisch ist die $x_1x_2$-Ebene.`, r`Se sujeta una bola sobre una rampa inclinada. La rampa está en el plano $E$ y el centro de la bola es $\pd{M}{5.5}{5}{8}$. Una unidad es un centímetro y la mesa es el plano $x_1x_2$.`, r`A ball is held in place on a sloping ramp. The ramp lies in the plane $E$ and the centre of the ball is $\pd{M}{5.5}{5}{8}$. One unit is one centimetre and the table is the $x_1x_2$-plane.`), r`$$${ebene('E', n6, 48)}$$`],
      felder: [
        zahl(t('Radius der Kugel in Zentimetern', 'Radio de la bola en centímetros', 'Radius of the ball in centimetres'), 6.5, (m) => m.abstand(M6, ...dreiPunkte(n6, 48)), { fallen: [
          [84.5, t('Teile noch durch die Länge des Normalenvektors.', 'Falta dividir entre la longitud del vector normal.', 'Divide by the length of the normal vector.'), () => skalar(n6, M6) - 48]] }),
        vektor(t('Wo berührt die Kugel die Rampe?', '¿Dónde toca la bola a la rampa?', 'Where does the ball touch the ramp?'), [4, 3, 2], (m) => m.fusspunkt(M6, ...dreiPunkte(n6, 48)), { punkt: true, fallen: [
          [[5.5, 5, 1.5], t('Das ist der tiefste Punkt der Kugel. Auf einer schrägen Rampe berührt sie an einer anderen Stelle.', 'Ese es el punto más bajo de la bola. En una rampa inclinada, el contacto está en otro lugar.', 'That is the lowest point of the ball. On a sloping ramp it touches somewhere else.'), () => plus(M6, [0, 0, -6.5])]] }),
        zahl(t('Um wie viel Grad ist die Rampe gegen den Tisch geneigt (eine Nachkommastelle)?', '¿Cuántos grados está inclinada la rampa respecto de la mesa (un decimal)?', 'At what angle in degrees is the ramp tilted against the table (one decimal place)?'), 22.6, (m) => m.winkel(n6, [0, 0, 1], true), { tol: 0.06, fallen: [
          [67.4, t('Bei zwei Ebenen nimmst du den Kosinus der Normalenvektoren.', 'Con dos planos se usa el coseno de los vectores normales.', 'For two planes you use the cosine of the normal vectors.'), (m) => 90 - m.winkel(n6, [0, 0, 1], true)]] }),
        zahl(t('Wie hoch über dem Tisch liegt der höchste Punkt der Kugel (in Zentimetern)?', '¿A qué altura sobre la mesa está el punto más alto de la bola (en centímetros)?', 'How high above the table is the highest point of the ball (in centimetres)?'), 14.5, (m) => M6[2] + m.abstand(M6, ...dreiPunkte(n6, 48))),
      ],
      tipp: t(r`Der Radius zum Berührpunkt steht senkrecht auf der Rampe.`, r`El radio que va al punto de contacto es perpendicular a la rampa.`, r`The radius to the point of contact is perpendicular to the ramp.`),
      schritte: [
        s(t('Radius', 'Radio', 'Radius'), r`$$|\vc{n}|=\sqrt{3^2+4^2+12^2}=13$$`, r`$$\begin{aligned}&\frac{|3\mal5.5+4\mal5+12\mal8-48|}{13}\\&=\frac{84.5}{13}=6.5\end{aligned}$$`),
        s(t('Berührpunkt', 'Punto de contacto', 'Point of contact'), t(r`Der Radius ist die halbe Länge von $\vc{n}$. Von $M$ aus geht es gegen die Richtung von $\vc{n}$ zur Rampe:`, r`El radio es la mitad de la longitud de $\vc{n}$. Desde $M$ se llega a la rampa en sentido contrario a $\vc{n}$:`, r`The radius is half the length of $\vc{n}$. From $M$ you reach the ramp by going against the direction of $\vc{n}$:`), r`$$${ve(M6)}-0.5\mul${ve(n6)}=\ve{4}{3}{2}$$`, t(r`Probe: $3\mal4+4\mal3+12\mal2=48$.`, r`Comprobación: $3\mal4+4\mal3+12\mal2=48$.`, r`Check: $3\mal4+4\mal3+12\mal2=48$.`)),
        s(t('Neigung', 'Inclinación', 'Slope'), r`$$\cos^{-1}\left(\frac{12}{13}\right)\approx22.6°$$`),
        s(t('Höchster Punkt', 'Punto más alto', 'Highest point'), t('Er liegt einen Radius senkrecht über der Mitte:', 'Está a un radio, justo encima del centro:', 'It is one radius straight above the centre:'), r`$$8+6.5=14.5$$`),
      ] },
  ],
};
