import { t, r, s, zahl, wahl, vektor, gerade } from '../../../helfer.mjs';

const minus = (a, b) => a.map((x, i) => x - b[i]);
const an = (g, k) => g[0].map((x, i) => x + k * g[1][i]);
const jaNein = [t('Ja', 'Sí', 'Yes'), t('Nein', 'No', 'No')];
const stuetz = t('Stützpunkt und Richtung vertauscht', 'Confundir el punto de paso con la dirección', 'Mixing up starting point and direction');

// Aufgabe „gleichung-finden“
const C = [2, 0, 5], D = [5, -1, 3];
const kandidaten = [[C, D], [C, [7, -1, 8]], [D, [-6, 2, 4]], [[3, -1, -2], C]];
// Aufgabe „zwei-punktproben“
const h = [[6, 2, -1], [-3, 1, 2]];
// Aufgabe „lampenseil“
const A = [2, 1, 8], seil = [12, 8, -4], W = [17, 11, 3];

export default {
  id: 'geraden-im-raum', reihe: 210, bereich: 'geometrie', farbe: 'blau', vorher: ['geraden', 'gleichungen'],
  slug: t('geraden-im-raum', 'rectas-en-el-espacio', 'lines-in-space'),
  titel: t('Geraden im Raum', 'Rectas en el espacio', 'Lines in space'),
  kurz: t(
    'Vektoren, Stützpunkt und Richtung: eine Gerade in Parameterform aufstellen und Punkte prüfen.',
    'Vectores, punto de paso y dirección: escribir una recta en forma paramétrica y comprobar puntos.',
    'Vectors, starting point and direction: writing a line in parametric form and testing points.',
  ),
  suche: t(
    'Vektor Ortsvektor Stützvektor Richtungsvektor Parameterform Parameter Punktprobe Koordinaten dreidimensional analytische Geometrie',
    'vector de posición vector director forma paramétrica parámetro prueba del punto coordenadas tridimensional geometría analítica',
    'position vector direction vector parametric form parameter point test coordinates three-dimensional analytic geometry',
  ),
  merke: [
    { titel: t('Punkte und Vektoren', 'Puntos y vectores', 'Points and vectors'), text: [t(r`Ein Punkt im Raum hat drei Koordinaten. Ein Vektor beschreibt eine Verschiebung. Von $A$ nach $B$ rechnest du „Ziel minus Start“:`, r`Un punto del espacio tiene tres coordenadas. Un vector describe un desplazamiento. De $A$ a $B$ se calcula «final menos inicial»:`, r`A point in space has three coordinates. A vector describes a shift. From $A$ to $B$, calculate “end minus start”:`), r`$$\overrightarrow{AB}=\ve{b_1-a_1}{b_2-a_2}{b_3-a_3}$$`, t('Addiert und vervielfacht wird in jeder Zeile einzeln:', 'La suma y la multiplicación por un número se hacen fila por fila:', 'Adding and multiplying by a number are done row by row:'), r`$$\ve{1}{0}{2}+3\mul\ve{2}{5}{-1}=\ve{7}{15}{-1}$$`] },
    { titel: t('Parameterform', 'Forma paramétrica', 'Parametric form'), text: [r`$$g\colon\ \vc{x}=\vc{a}+r\mul\vc{u}$$`, t(r`Der Stützvektor $\vc{a}$ führt vom Ursprung zu einem Punkt der Geraden, dem Stützpunkt. Der Richtungsvektor $\vc{u}$ ist nicht der Nullvektor und gibt die Richtung an. Jede reelle Zahl $r$ liefert genau einen Punkt von $g$.`, r`El vector de posición $\vc{a}$ lleva del origen a un punto de la recta, el punto de paso. El vector director $\vc{u}$ no es el vector nulo y marca la dirección. Cada número real $r$ da exactamente un punto de $g$.`, r`The position vector $\vc{a}$ leads from the origin to a point of the line, the starting point. The direction vector $\vc{u}$ is not the zero vector and gives the direction. Each real number $r$ gives exactly one point of $g$.`)] },
    { titel: t('Viele Gleichungen, eine Gerade', 'Muchas ecuaciones, una sola recta', 'Many equations, one line'), text: [t(r`Jeder Punkt der Geraden kann Stützpunkt sein. Statt $\vc{u}$ darfst du auch jedes Vielfache $k\mul\vc{u}$ mit $k\ne0$ nehmen.`, r`Cualquier punto de la recta puede ser el punto de paso. En lugar de $\vc{u}$ también sirve cualquier múltiplo $k\mul\vc{u}$ con $k\ne0$.`, r`Any point of the line can be the starting point. Instead of $\vc{u}$ you can also use any multiple $k\mul\vc{u}$ with $k\ne0$.`)] },
    { titel: t('Punktprobe', 'Prueba del punto', 'Point test'), text: [t(r`Setze die Koordinaten des Punktes für $\vc{x}$ ein. Der Punkt liegt genau dann auf $g$, wenn **dasselbe** $r$ in allen drei Zeilen passt. Hat $\vc{u}$ in einer Zeile eine $0$, kommt dort kein $r$ vor. Diese Zeile muss dann von selbst stimmen.`, r`Sustituye $\vc{x}$ por las coordenadas del punto. El punto está en $g$ exactamente cuando **el mismo** $r$ sirve en las tres filas. Si $\vc{u}$ tiene un $0$ en una fila, allí no aparece $r$. Esa fila debe cumplirse por sí sola.`, r`Put the coordinates of the point in place of $\vc{x}$. The point is on $g$ exactly when **the same** $r$ works in all three rows. If $\vc{u}$ has a $0$ in a row, no $r$ appears there. That row must then be true on its own.`)] },
  ],
  beispiel: {
    aufgabe: [t(r`Die Gerade $g$ verläuft durch $\pd{A}{3}{2}{4}$ und $\pd{B}{1}{5}{5}$. Stelle eine Gleichung auf und prüfe, ob $\pd{P}{-3}{11}{7}$ auf $g$ liegt.`, r`La recta $g$ pasa por $\pd{A}{3}{2}{4}$ y $\pd{B}{1}{5}{5}$. Escribe una ecuación y comprueba si $\pd{P}{-3}{11}{7}$ está en $g$.`, r`The line $g$ passes through $\pd{A}{3}{2}{4}$ and $\pd{B}{1}{5}{5}$. Find an equation and test whether $\pd{P}{-3}{11}{7}$ is on $g$.`)],
    schritte: [
      s(t('Richtungsvektor', 'Vector director', 'Direction vector'), r`$$\vc{u}=\overrightarrow{AB}=\ve{1-3}{5-2}{5-4}=\ve{-2}{3}{1}$$`),
      s(t('Gleichung mit Stützpunkt A', 'Ecuación con punto de paso A', 'Equation with starting point A'), r`$$${gerade('g', [3, 2, 4], 'r', [-2, 3, 1])}$$`, t(r`Für $r=0$ erhältst du $A$, für $r=1$ erhältst du $B$.`, r`Con $r=0$ obtienes $A$; con $r=1$, $B$.`, r`With $r=0$ you get $A$, with $r=1$ you get $B$.`)),
      s(t('Punktprobe mit P', 'Prueba del punto P', 'Point test with P'), r`$$\begin{alignedat}{4}\text{I:}\;\;&&3-2r&=-3&\;\;\RA&&r&=3\\\text{II:}\;\;&&2+3r&=11&\;\;\RA&&r&=3\\\text{III:}\;\;&&4+r&=7&\;\;\RA&&r&=3\end{alignedat}$$`, t('Alle drei Zeilen liefern denselben Wert.', 'Las tres filas dan el mismo valor.', 'All three rows give the same value.')),
    ],
    bild: {
      raum: {
        achsen: [4, 6, 5],
        geraden: [{ p: [3, 2, 4], u: [-2, 3, 1], von: -0.5, bis: 1.35, n: 'g', bei: 1.3, lage: 'o', stil: 'grau' }],
        vektoren: [{ von: [0, 0, 0], nach: [3, 2, 4], n: 'a', lage: [15, 6, 'start'], stil: 'sek' }, { von: [3, 2, 4], nach: [1, 5, 5], n: 'u', lage: 'lo' }],
        punkte: [{ p: [3, 2, 4], n: 'A', lage: 'ru', lot: true, auf: 0 }, { p: [1, 5, 5], n: 'B', lage: 'ru', lot: true, auf: 0 }],
      },
      alt: t('Schrägbild mit den Achsen x₁, x₂ und x₃. Der Stützvektor a führt vom Ursprung zum Punkt A, der Richtungsvektor u von A nach B. Die Gerade g geht durch beide Punkte.', 'Dibujo en perspectiva con los ejes x₁, x₂ y x₃. El vector de posición a va del origen al punto A; el vector director u, de A a B. La recta g pasa por los dos puntos.', 'Oblique drawing with the axes x₁, x₂ and x₃. The position vector a leads from the origin to the point A, the direction vector u from A to B. The line g passes through both points.'),
    },
    antwort: t(r`$P$ liegt auf $g$. Man erreicht den Punkt mit $r=3$.`, r`$P$ está en $g$. Se llega al punto con $r=3$.`, r`$P$ is on $g$. You reach it with $r=3$.`),
  },
  fehler: [
    { titel: stuetz, text: [t(r`Der Richtungsvektor ist der Weg **zwischen** zwei Punkten der Geraden. Nimmst du statt $\overrightarrow{AB}$ einfach die Koordinaten von $B$, zeigt die Gerade meist in eine falsche Richtung.`, r`El vector director es el camino **entre** dos puntos de la recta. Si en lugar de $\overrightarrow{AB}$ tomas las coordenadas de $B$, la recta suele apuntar en una dirección equivocada.`, r`The direction vector is the path **between** two points of the line. If you use the coordinates of $B$ instead of $\overrightarrow{AB}$, the line usually points in a wrong direction.`)] },
    { titel: t('Start minus Ziel gerechnet', 'Restar al revés', 'Subtracting the wrong way round'), text: [t(r`$A$ minus $B$ ergibt den Vektor von $B$ nach $A$. Als Richtungsvektor der Geraden ist er erlaubt, als $\overrightarrow{AB}$ ist er falsch: Alle Vorzeichen sind umgekehrt.`, r`$A$ menos $B$ da el vector de $B$ a $A$. Sirve como vector director de la recta, pero no es $\overrightarrow{AB}$: todos los signos están cambiados.`, r`$A$ minus $B$ gives the vector from $B$ to $A$. It is allowed as a direction vector of the line, but it is not $\overrightarrow{AB}$: all the signs are reversed.`)] },
    { titel: t('Nach zwei Zeilen aufgehört', 'Parar después de dos filas', 'Stopping after two rows'), text: [t(r`Passt $r$ in zwei Zeilen, kann die dritte trotzdem falsch sein. Dann liegt der Punkt neben der Geraden. Für „liegt darauf“ brauchst du alle drei Zeilen, für „liegt nicht darauf“ genügt ein Widerspruch.`, r`Aunque $r$ sirva en dos filas, la tercera puede fallar. Entonces el punto está fuera de la recta. Para afirmar que está en ella necesitas las tres filas; para negarlo basta una contradicción.`, r`Even if $r$ works in two rows, the third can fail. Then the point is off the line. To say “it is on the line” you need all three rows; to say “it is not” one contradiction is enough.`)] },
  ],
  aufgaben: [
    { id: 'gleicher-schritt', niveau: 1, punkte: 4, rechner: false,
      titel: t('Zweimal derselbe Schritt', 'Dos veces el mismo paso', 'The same step twice'),
      aufgabe: [t(r`Gegeben sind die Punkte $\pd{A}{5}{-2}{1}$ und $\pd{B}{2}{2}{6}$. Von $B$ aus gehst du noch einmal um $\overrightarrow{AB}$ weiter und kommst zum Punkt $C$.`, r`Se conocen los puntos $\pd{A}{5}{-2}{1}$ y $\pd{B}{2}{2}{6}$. Desde $B$ avanzas otra vez según $\overrightarrow{AB}$ y llegas al punto $C$.`, r`You are given the points $\pd{A}{5}{-2}{1}$ and $\pd{B}{2}{2}{6}$. From $B$ you move on by $\overrightarrow{AB}$ once more and reach the point $C$.`)],
      felder: [
        vektor(r`$\overrightarrow{AB}=$`, [-3, 4, 5], () => minus([2, 2, 6], [5, -2, 1]), { fallen: [[[3, -4, -5], t(r`Das ist der Vektor von $B$ nach $A$. Rechne „Ziel minus Start“.`, r`Ese es el vector de $B$ a $A$. Calcula «final menos inicial».`, r`That is the vector from $B$ to $A$. Calculate “end minus start”.`)], [[7, 0, 7], t('Du hast addiert. Der Weg ist der Unterschied der Koordinaten.', 'Sumaste. El camino es la diferencia de las coordenadas.', 'You added. The path is the difference between the coordinates.')]] }),
        vektor(t(r`Koordinaten von $C$`, r`Coordenadas de $C$`, r`Coordinates of $C$`), [-1, 6, 11], () => an([[5, -2, 1], minus([2, 2, 6], [5, -2, 1])], 2), { punkt: true, fallen: [[[-6, 8, 10], t(r`Das ist nur der doppelte Vektor. Du startest aber in $A$ oder in $B$, nicht im Ursprung.`, r`Eso es solo el doble del vector. Pero sales de $A$ o de $B$, no del origen.`, r`That is only twice the vector. You start at $A$ or $B$, though, not at the origin.`)]] }),
      ],
      tipp: t(r`Rechne in jeder Zeile einzeln. Achte auf $2-(-2)$.`, r`Calcula fila por fila. Cuidado con $2-(-2)$.`, r`Work row by row. Watch out for $2-(-2)$.`),
      schritte: [
        s(t('Vektor berechnen', 'Calcular el vector', 'Calculate the vector'), r`$$\overrightarrow{AB}=\ve{2-5}{2-(-2)}{6-1}=\ve{-3}{4}{5}$$`),
        s(t('Von B aus weitergehen', 'Avanzar desde B', 'Move on from B'), r`$$\ve{2}{2}{6}+\ve{-3}{4}{5}=\ve{-1}{6}{11}$$`, t(r`Also ist $\pd{C}{-1}{6}{11}$.`, r`Por tanto, $\pd{C}{-1}{6}{11}$.`, r`So we get $\pd{C}{-1}{6}{11}$.`)),
      ] },
    { id: 'parameter-und-punkt', niveau: 1, punkte: 3, rechner: false,
      titel: t('Vom Parameter zum Punkt und zurück', 'Del parámetro al punto y de vuelta', 'From parameter to point and back'),
      aufgabe: [t('Gegeben ist die Gerade', 'Se conoce la recta', 'You are given the line'), r`$$${gerade('g', [-1, 4, 0], 'r', [3, -2, 2])}$$`],
      felder: [
        vektor(t(r`Punkt für $r=2$`, r`Punto para $r=2$`, r`Point for $r=2$`), [5, 0, 4], () => an([[-1, 4, 0], [3, -2, 2]], 2), { punkt: true, fallen: [[[4, 4, 4], t('Multipliziere nur den Richtungsvektor und addiere dann den Stützvektor. Das geht in jeder Zeile gleich.', 'Multiplica solo el vector director y luego suma el vector de posición. Se hace igual en cada fila.', 'Multiply only the direction vector, then add the position vector. Do the same in each row.')], [[1, 6, 2], t(r`Der Faktor $2$ gehört zum Richtungsvektor, nicht zum Stützvektor.`, r`El factor $2$ va con el vector director, no con el vector de posición.`, r`The factor $2$ belongs to the direction vector, not to the position vector.`)]] }),
        zahl(t(r`Zu welchem $r$ gehört der Punkt $\pd{Q}{-10}{10}{-6}$?`, r`¿A qué valor de $r$ corresponde el punto $\pd{Q}{-10}{10}{-6}$?`, r`Which $r$ belongs to the point $\pd{Q}{-10}{10}{-6}$?`), -3, (m) => m.erste((k) => an([[-1, 4, 0], [3, -2, 2]], k).every((x, i) => x === [-10, 10, -6][i])), { fallen: [[3, t(r`Prüfe das Vorzeichen: Von $-1$ bis $-10$ geht es abwärts.`, r`Revisa el signo: de $-1$ a $-10$ se baja.`, r`Check the sign: from $-1$ to $-10$ you go down.`)]] }),
      ],
      tipp: t(r`Für $Q$ genügt eine Zeile, um $r$ zu finden. Prüfe den Wert dann in den anderen beiden.`, r`Para $Q$ basta una fila para hallar $r$. Comprueba luego el valor en las otras dos.`, r`For $Q$ one row is enough to find $r$. Then check the value in the other two.`),
      schritte: [
        s(t('Parameter einsetzen', 'Sustituir el parámetro', 'Substitute the parameter'), r`$$\ve{-1}{4}{0}+2\mul\ve{3}{-2}{2}=\ve{5}{0}{4}$$`),
        s(t('Parameter suchen', 'Buscar el parámetro', 'Find the parameter'), r`$$\begin{alignedat}{4}\text{I:}\;\;&&-1+3r&=-10&\;\;\RA&&r&=-3\\\text{II:}\;\;&&4-2r&=10&\;\;\RA&&r&=-3\\\text{III:}\;\;&&2r&=-6&\;\;\RA&&r&=-3\end{alignedat}$$`),
      ] },
    { id: 'gleichung-finden', niveau: 2, punkte: 4, rechner: false,
      titel: t('Welche Gleichung passt?', '¿Qué ecuación corresponde?', 'Which equation fits?'),
      aufgabe: [t(r`Die Gerade $g$ verläuft durch $\pd{C}{2}{0}{5}$ und $\pd{D}{5}{-1}{3}$.`, r`La recta $g$ pasa por $\pd{C}{2}{0}{5}$ y $\pd{D}{5}{-1}{3}$.`, r`The line $g$ passes through $\pd{C}{2}{0}{5}$ and $\pd{D}{5}{-1}{3}$.`)],
      felder: [
        wahl(t(r`Welche Gleichung beschreibt $g$?`, r`¿Qué ecuación describe $g$?`, r`Which equation describes $g$?`), kandidaten.map(([p, u]) => `$${gerade('g', p, 'r', u)}$`), 2, (m) => { const gut = kandidaten.map((g) => m.liegtAuf(g, C) && m.liegtAuf(g, D)); return gut.filter(Boolean).length === 1 ? gut.indexOf(true) : -1; }, { warum: [
          t(r`Hier stehen die Koordinaten von $D$ als Richtung. Gesucht ist der Weg von $C$ nach $D$.`, r`Aquí las coordenadas de $D$ hacen de dirección. Se busca el camino de $C$ a $D$.`, r`Here the coordinates of $D$ are used as the direction. You need the path from $C$ to $D$.`),
          t(r`Als Richtung wurde $C$ plus $D$ gerechnet. Der Weg ist die Differenz.`, r`Como dirección se calculó $C$ más $D$. El camino es la diferencia.`, r`The direction was calculated as $C$ plus $D$. The path is the difference.`),
          null,
          t('Stützvektor und Richtungsvektor sind vertauscht.', 'El vector de posición y el vector director están intercambiados.', 'Position vector and direction vector have been swapped.'),
        ] }),
        zahl(t(r`Auch $\pd{E}{-4}{2}{z}$ liegt auf $g$. $z=$`, r`También $\pd{E}{-4}{2}{z}$ está en $g$. $z=$`, r`$\pd{E}{-4}{2}{z}$ is on $g$ as well. $z=$`), 9, (m) => m.erste((z) => m.liegtAuf([C, minus(D, C)], [-4, 2, z])), { fallen: [[1, t(r`Achte auf die Vorzeichen: $r$ und die dritte Komponente sind negativ.`, r`Cuidado con los signos: $r$ y la tercera componente son negativos.`, r`Watch the signs: $r$ and the third component are negative.`)]] }),
      ],
      tipp: t(r`Eine Gerade hat viele Gleichungen. Prüfe bei jeder, ob $C$ und $D$ darauf liegen.`, r`Una recta tiene muchas ecuaciones. En cada una, comprueba si $C$ y $D$ están en ella.`, r`A line has many equations. For each one, test whether $C$ and $D$ are on it.`),
      schritte: [
        s(t('Richtung bestimmen', 'Hallar la dirección', 'Find the direction'), r`$$\overrightarrow{CD}=\ve{5-2}{-1-0}{3-5}=\ve{3}{-1}{-2}$$`),
        s(t('Vergleichen', 'Comparar', 'Compare'), r`$$\ve{-6}{2}{4}=-2\mul\ve{3}{-1}{-2}$$`, t(r`Der Richtungsvektor der dritten Gleichung ist ein Vielfaches von $\overrightarrow{CD}$, und $D$ ist ihr Stützpunkt. Sie beschreibt also $g$.`, r`El vector director de la tercera ecuación es un múltiplo de $\overrightarrow{CD}$, y $D$ es su punto de paso. Por tanto, describe $g$.`, r`The direction vector of the third equation is a multiple of $\overrightarrow{CD}$, and $D$ is its starting point. So it describes $g$.`)),
        s(t(r`$z$ berechnen`, r`Calcular $z$`, r`Calculate $z$`), t(r`Mit $C$ und $\overrightarrow{CD}$ passt $r=-2$ in den ersten beiden Zeilen:`, r`Con $C$ y $\overrightarrow{CD}$, $r=-2$ sirve en las dos primeras filas:`, r`With $C$ and $\overrightarrow{CD}$, $r=-2$ works in the first two rows:`), r`$$\ve{2}{0}{5}-2\mul\ve{3}{-1}{-2}=\ve{-4}{2}{9}$$`),
      ] },
    { id: 'zwei-punktproben', niveau: 2, punkte: 4, rechner: false,
      titel: t('Darauf oder daneben?', '¿En la recta o fuera?', 'On the line or off it?'),
      aufgabe: [t(r`Prüfe, ob $\pd{P}{-3}{5}{5}$ und $\pd{Q}{9}{1}{-4}$ auf der Geraden $h$ liegen.`, r`Comprueba si $\pd{P}{-3}{5}{5}$ y $\pd{Q}{9}{1}{-4}$ están en la recta $h$.`, r`Test whether $\pd{P}{-3}{5}{5}$ and $\pd{Q}{9}{1}{-4}$ are on the line $h$.`), r`$$${gerade('h', [6, 2, -1], 's', [-3, 1, 2])}$$`],
      felder: [
        wahl(t(r`Liegt $P$ auf $h$?`, r`¿Está $P$ en $h$?`, r`Is $P$ on $h$?`), jaNein, 0, (m) => (m.liegtAuf(h, [-3, 5, 5]) ? 0 : 1), { warum: [null, t('Rechne nach: Alle drei Zeilen liefern denselben Wert.', 'Haz la cuenta: las tres filas dan el mismo valor.', 'Work it out: all three rows give the same value.')] }),
        wahl(t(r`Liegt $Q$ auf $h$?`, r`¿Está $Q$ en $h$?`, r`Is $Q$ on $h$?`), jaNein, 1, (m) => (m.liegtAuf(h, [9, 1, -4]) ? 0 : 1), { warum: [t('Hast du auch die dritte Zeile geprüft?', '¿Revisaste también la tercera fila?', 'Did you check the third row as well?'), null] }),
        zahl(t(r`Welche dritte Koordinate hat der Punkt von $h$ mit $x_1=9$ und $x_2=1$?`, r`¿Qué tercera coordenada tiene el punto de $h$ con $x_1=9$ y $x_2=1$?`, r`What is the third coordinate of the point of $h$ with $x_1=9$ and $x_2=1$?`), -3, (m) => m.erste((z) => m.liegtAuf(h, [9, 1, z])), { fallen: [[1, t(r`Hier ist $s$ negativ.`, r`Aquí $s$ es negativo.`, r`Here $s$ is negative.`)]] }),
      ],
      tipp: t(r`Löse jede Zeile nach $s$ auf und vergleiche die drei Werte.`, r`Despeja $s$ en cada fila y compara los tres valores.`, r`Solve each row for $s$ and compare the three values.`),
      schritte: [
        s(t(r`Punktprobe mit $P$`, r`Prueba del punto $P$`, r`Point test with $P$`), r`$$\begin{alignedat}{4}\text{I:}\;\;&&6-3s&=-3&\;\;\RA&&s&=3\\\text{II:}\;\;&&2+s&=5&\;\;\RA&&s&=3\\\text{III:}\;\;&&-1+2s&=5&\;\;\RA&&s&=3\end{alignedat}$$`, t(r`$P$ liegt auf $h$.`, r`$P$ está en $h$.`, r`$P$ is on $h$.`)),
        s(t(r`Punktprobe mit $Q$`, r`Prueba del punto $Q$`, r`Point test with $Q$`), r`$$\begin{alignedat}{4}\text{I:}\;\;&&6-3s&=9&\;\;\RA&&s&=-1\\\text{II:}\;\;&&2+s&=1&\;\;\RA&&s&=-1\\\text{III:}\;\;&&-1+2s&=-4&\;\;\RA&&s&=-1.5\end{alignedat}$$`, t(r`Die dritte Zeile widerspricht den ersten beiden. $Q$ liegt nicht auf $h$.`, r`La tercera fila contradice a las dos primeras. $Q$ no está en $h$.`, r`The third row contradicts the first two. $Q$ is not on $h$.`)),
        s(t(r`Den Punkt von $h$ berechnen`, r`Calcular el punto de $h$`, r`Calculate the point of $h$`), r`$$\ve{6}{2}{-1}-1\mul\ve{-3}{1}{2}=\ve{9}{1}{-3}$$`),
      ] },
    { id: 'lampenseil', niveau: 3, punkte: 5, rechner: false,
      titel: t('Ein Seil mit Lampe', 'Una cuerda con una lámpara', 'A rope with a lamp'),
      aufgabe: [t(r`Im Hof ist ein Seil straff und geradlinig von $\pd{A}{2}{1}{8}$ nach $\pd{B}{14}{9}{4}$ gespannt. Die Koordinaten sind in Metern angegeben, $x_3$ ist die Höhe über dem Boden. Ist $\vc{a}$ der Ortsvektor von $A$, gehört jeder Punkt des Seils zu einem $r$ mit $0\le r\le1$:`, r`En el patio hay una cuerda tensa y recta de $\pd{A}{2}{1}{8}$ a $\pd{B}{14}{9}{4}$. Las coordenadas están en metros y $x_3$ es la altura sobre el suelo. Si $\vc{a}$ es el vector de posición de $A$, cada punto de la cuerda corresponde a un $r$ con $0\le r\le1$:`, r`In the yard a rope is stretched tight and straight from $\pd{A}{2}{1}{8}$ to $\pd{B}{14}{9}{4}$. The coordinates are in metres and $x_3$ is the height above the ground. If $\vc{a}$ is the position vector of $A$, each point of the rope belongs to an $r$ with $0\le r\le1$:`), r`$$\vc{x}=\vc{a}+r\mul\overrightarrow{AB}$$`],
      felder: [
        vektor(t(r`Eine Lampe hängt nach einem Viertel des Seils, von $A$ aus gemessen. Wo ist sie befestigt?`, r`Una lámpara cuelga a un cuarto de la cuerda, medido desde $A$. ¿Dónde está sujeta?`, r`A lamp hangs a quarter of the way along the rope, measured from $A$. Where is it attached?`), [5, 3, 7], () => A.map((x, i) => (3 * x + [14, 9, 4][i]) / 4), { punkt: true, fallen: [[[11, 7, 5], t(r`Das ist ein Viertel von $B$ aus.`, r`Eso es un cuarto medido desde $B$.`, r`That is a quarter measured from $B$.`)], [[3, 2, -1], t(r`Das ist nur der Weg von $A$ aus. Addiere noch die Koordinaten von $A$.`, r`Ese es solo el camino desde $A$. Suma además las coordenadas de $A$.`, r`That is only the path from $A$. Add the coordinates of $A$ as well.`)]] }),
        zahl(t(r`Für welches $r$ ist das Seil genau $5$ Meter hoch? $r=$`, r`¿Para qué $r$ está la cuerda exactamente a $5$ metros de altura? $r=$`, r`For which $r$ is the rope exactly $5$ metres high? $r=$`), 0.75, (m) => m.nullstellen((k) => 8 + k * (4 - 8) - 5, 0, 1)[0], { fallen: [[0.25, t(r`Von $A$ aus sinkt das Seil um $3$ Meter, nicht um $1$ Meter.`, r`Desde $A$ la cuerda baja $3$ metros, no $1$ metro.`, r`From $A$ the rope drops by $3$ metres, not by $1$ metre.`)]] }),
        wahl(t(r`Wo liegt $\pd{W}{17}{11}{3}$?`, r`¿Dónde está $\pd{W}{17}{11}{3}$?`, r`Where is $\pd{W}{17}{11}{3}$?`), [t('Auf dem Seil', 'En la cuerda', 'On the rope'), t('Auf der Verlängerung des Seils', 'En la prolongación de la cuerda', 'On the extension of the rope'), t('Nicht auf dieser Geraden', 'Fuera de esa recta', 'Not on this line')], 1, (m) => { const k = (W[0] - A[0]) / seil[0]; return !m.liegtAuf([A, seil], W) ? 2 : k >= 0 && k <= 1 ? 0 : 1; }, { warum: [t(r`Vergleiche dein $r$ mit den Grenzen $0$ und $1$.`, r`Compara tu $r$ con los límites $0$ y $1$.`, r`Compare your $r$ with the limits $0$ and $1$.`), null, t('Prüfe die drei Zeilen noch einmal. Sie passen zusammen.', 'Revisa otra vez las tres filas. Coinciden.', 'Check the three rows again. They do agree.')] }),
      ],
      tipp: t(r`Ein Viertel des Wegs bedeutet $r=\frac14$.`, r`Un cuarto del camino significa $r=\frac14$.`, r`A quarter of the way means $r=\frac14$.`),
      schritte: [
        s(t('Richtung des Seils', 'Dirección de la cuerda', 'Direction of the rope'), r`$$\overrightarrow{AB}=\ve{14-2}{9-1}{4-8}=\ve{12}{8}{-4}$$`),
        s(t('Lampe', 'Lámpara', 'Lamp'), r`$$\ve{2}{1}{8}+\frac14\mul\ve{12}{8}{-4}=\ve{5}{3}{7}$$`),
        s(t('Höhe', 'Altura', 'Height'), t('Nur die dritte Zeile ist wichtig:', 'Solo importa la tercera fila:', 'Only the third row matters:'), r`$$8-4r=5\RA r=0.75$$`),
        s(t(r`Punktprobe mit $W$`, r`Prueba del punto $W$`, r`Point test with $W$`), r`$$\begin{alignedat}{4}\text{I:}\;\;&&2+12r&=17&\;\;\RA&&r&=1.25\\\text{II:}\;\;&&1+8r&=11&\;\;\RA&&r&=1.25\\\text{III:}\;\;&&8-4r&=3&\;\;\RA&&r&=1.25\end{alignedat}$$`, t(r`$W$ liegt auf der Geraden, aber wegen $1.25>1$ hinter $B$. Dort ist kein Seil mehr.`, r`$W$ está en la recta, pero, como $1.25>1$, más allá de $B$. Allí ya no hay cuerda.`, r`$W$ is on the line, but because $1.25>1$ it lies beyond $B$. There is no rope there.`)),
      ] },
  ],
};
