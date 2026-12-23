import { t, r, s, zahl, wahl, vektor, gerade } from '../../../helfer.mjs';

const minus = (a, b) => a.map((x, i) => x - b[i]);
const an = (g, k) => g[0].map((x, i) => x + k * g[1][i]);
const lang = (a) => Math.hypot(...a);
// Aufgabe „kamerafahrt“
const start = [10, 5, 30], nach4 = [34, 13, 18];
// Aufgabe „greifarm“
const G = [5, 38, 3], Z = [65, 8, 23], richtung = [6, -3, 2];
const tempi = [[24, -12, 8], [14, 0, 14], [12, 6, -4], [6, -3, 2]];
// Aufgabe „drei-drohnen“
const f1 = [[0, 1, 10], [4, 1, -2]], f2 = [[4, 13, 2], [3, -2, 0]], f3 = [[3, 8, 1], [1, -1, 1]];
// Aufgabe „seilbahn“
const seil = [[2, 1, 10], [2, 5, 3]], strasse = [[3, 17, 5], [1, -2, 1]];
// Aufgabe „raumsonden“
const s1 = [[1, 12, 3], [2, 1, 4]], s2 = [[11, 4, 12], [0, 4, -2]];
const abstand = (k) => lang(minus(an(s2, k), an(s1, k)));

export default {
  id: 'bewegungen-im-raum', reihe: 104, bereich: 'geometrie', farbe: 'ocker', vorher: ['skalarprodukt', 'klasse-11/geraden-im-raum', 'klasse-11/lagebeziehung'],
  slug: t('bewegungen-im-raum', 'movimientos-en-el-espacio', 'motion-in-space'),
  titel: t('Bewegungen im Raum', 'Movimientos en el espacio', 'Motion in space'),
  kurz: t(
    'Eine Gerade als Flugbahn lesen: Ort, Geschwindigkeit, Kreuzung der Wege und echtes Zusammentreffen.',
    'Leer una recta como trayectoria: posición, velocidad, cruce de caminos y encuentro de verdad.',
    'Reading a line as a flight path: position, speed, crossing paths and really meeting.',
  ),
  suche: t(
    'Flugbahn Geschwindigkeit Zeit Parameter Zusammenstoß treffen kreuzen windschief geradlinig gleichförmig Abstand Höhe über',
    'trayectoria velocidad rapidez tiempo parámetro choque encontrarse cruzarse alabeadas rectilíneo uniforme distancia altura',
    'flight path trajectory velocity speed time parameter collision meet cross skew straight uniform distance height above',
  ),
  merke: [
    { titel: t('Ort zur Zeit t', 'Posición en el instante t', 'Position at time t'), text: [
      r`$$\vc{x}=\vc{p}+t\mul\vc{v}$$`,
      t(r`Bewegt sich etwas geradlinig und immer gleich schnell, dann ist $\vc{p}$ der Ort zur Zeit $t=0$. Der Vektor $\vc{v}$ sagt, wie sich der Ort in **einer** Zeiteinheit ändert.`, r`Si algo se mueve en línea recta y siempre con la misma rapidez, $\vc{p}$ es la posición en $t=0$. El vector $\vc{v}$ dice cuánto cambia la posición en **una** unidad de tiempo.`, r`If something moves in a straight line at constant speed, $\vc{p}$ is its position at $t=0$. The vector $\vc{v}$ tells you how the position changes in **one** unit of time.`),
    ] },
    { titel: t('Wie schnell?', '¿A qué velocidad?', 'How fast?'), text: [
      t(r`Die Geschwindigkeit ist die Länge $|\vc{v}|$. Rechne danach in echte Längen um, wenn eine Einheit nicht ein Meter ist.`, r`La velocidad es la longitud $|\vc{v}|$. Después conviértela a longitudes reales si una unidad no es un metro.`, r`The speed is the length $|\vc{v}|$. Then convert to real lengths if one unit is not one metre.`),
    ] },
    { titel: t('Kreuzen oder treffen', 'Cruzarse o encontrarse', 'Crossing or meeting'), text: [
      t(r`Für die **Wege** brauchst du zwei verschiedene Parameter, zum Beispiel $r$ und $s$. Kommt ein gemeinsamer Punkt heraus, kreuzen sich die Wege. Die Objekte **treffen** sich dort nur, wenn beide zur selben Zeit da sind. Zählen beide Zeiten ab demselben Start, heißt das $r=s$.`, r`Para los **caminos** necesitas dos parámetros distintos, por ejemplo $r$ y $s$. Si sale un punto común, los caminos se cruzan. Los objetos solo se **encuentran** allí si llegan al mismo tiempo. Si los dos tiempos se cuentan desde el mismo inicio, eso significa $r=s$.`, r`For the **paths** you need two different parameters, such as $r$ and $s$. If there is a common point, the paths cross. The objects only **meet** there if they arrive at the same time. If both times are counted from the same start, this means $r=s$.`),
    ] },
    { titel: t('Genau darüber', 'Justo encima', 'Directly above'), text: [
      t(r`Zwei Punkte liegen senkrecht übereinander, wenn $x_1$ und $x_2$ übereinstimmen. Der Unterschied der $x_3$-Werte ist dann der Höhenunterschied.`, r`Dos puntos están uno justo encima del otro si coinciden $x_1$ y $x_2$. La diferencia de los valores $x_3$ es entonces la diferencia de altura.`, r`Two points are vertically above each other if $x_1$ and $x_2$ agree. The difference between the $x_3$ values is then the difference in height.`),
    ] },
  ],
  beispiel: {
    aufgabe: [
      t(r`Zwei Glühwürmchen fliegen geradlinig (Zeit in Sekunden ab demselben Start, Längen in Dezimetern). Treffen sie sich?`, r`Dos luciérnagas vuelan en línea recta (tiempo en segundos desde el mismo inicio, longitudes en decímetros). ¿Se encuentran?`, r`Two fireflies fly in straight lines (time in seconds from the same start, lengths in decimetres). Do they meet?`),
      r`$$${gerade('g', [1, 0, 1], 'r', [1, 2, 1])}$$`, r`$$${gerade('h', [0, 8, 2], 's', [2, -1, 1])}$$`],
    schritte: [
      s(t('Wege gleichsetzen', 'Igualar los caminos', 'Set the paths equal'), r`$$\begin{aligned}\text{I:}\;\;1+r&=2s\\\text{II:}\;\;2r&=8-s\\\text{III:}\;\;1+r&=2+s\end{aligned}$$`),
      s(t('Lösen und prüfen', 'Resolver y comprobar', 'Solve and check'), t(r`Aus I folgt $r=2s-1$. Eingesetzt in II:`, r`De I se obtiene $r=2s-1$. Sustituido en II:`, r`From I we get $r=2s-1$. Substituted into II:`), r`$$4s-2=8-s\RA s=2$$`, t(r`Dazu gehört $r=3$. In III stimmt es auch: $1+3=2+2$.`, r`Le corresponde $r=3$. En III también se cumple: $1+3=2+2$.`, r`This gives $r=3$. It also works in III: $1+3=2+2$.`)),
      s(t('Gemeinsamer Punkt', 'Punto común', 'Common point'), r`$$\ve{1}{0}{1}+3\mul\ve{1}{2}{1}=\ve{4}{6}{4}$$`),
      s(t('Zeiten vergleichen', 'Comparar los tiempos', 'Compare the times'), t(r`Das erste ist nach $3$ Sekunden dort, das zweite schon nach $2$ Sekunden.`, r`La primera llega a los $3$ segundos; la segunda, ya a los $2$.`, r`The first one gets there after $3$ seconds, the second after only $2$.`)),
    ],
    bild: {
      raum: {
        achsen: [5, 9, 5],
        geraden: [{ p: [1, 0, 1], u: [1, 2, 1], von: 0, bis: 4.4, n: 'g', bei: 4.4, lage: 'o' }, { p: [0, 8, 2], u: [2, -1, 1], von: 0, bis: 3.4, n: 'h', bei: 3.2, lage: 'o', stil: 'sek' }],
        punkte: [{ p: [1, 0, 1], n: 'P', lage: 'l', auf: 0 }, { p: [0, 8, 2], n: 'Q', lage: 'o', auf: 1 }, { p: [4, 6, 4], n: 'K', lage: 'o', auf: 0, lot: true }],
      },
      alt: t('Schrägbild der beiden Flugbahnen g ab P und h ab Q. Sie schneiden sich im Punkt K.', 'Dibujo en perspectiva de las dos trayectorias: g desde P y h desde Q. Se cortan en el punto K.', 'Oblique drawing of the two flight paths, g from P and h from Q. They intersect at the point K.'),
    },
    antwort: t(r`Die Wege kreuzen sich in $\pd{K}{4}{6}{4}$, aber die Glühwürmchen treffen sich nicht.`, r`Los caminos se cruzan en $\pd{K}{4}{6}{4}$, pero las luciérnagas no se encuentran.`, r`The paths cross at $\pd{K}{4}{6}{4}$, but the fireflies do not meet.`),
  },
  fehler: [
    { titel: t('Für beide denselben Buchstaben genommen', 'Usar la misma letra para los dos', 'Using the same letter for both'), text: [t(r`Mit demselben $t$ auf beiden Seiten findest du nur ein Zusammentreffen. Dass sich die Wege zu verschiedenen Zeiten kreuzen, übersiehst du dann.`, r`Con la misma $t$ en los dos lados solo encuentras un encuentro. Así se te escapa que los caminos se cruzan en momentos distintos.`, r`With the same $t$ on both sides you only find a meeting. You miss paths that cross at different times.`)] },
    { titel: t('Der ganze Weg als Geschwindigkeit', 'Todo el camino como velocidad', 'Taking the whole distance as the speed'), text: [t(r`Kennst du zwei Orte im Abstand von mehreren Sekunden, dann teile den Verbindungsvektor noch durch die Zeit.`, r`Si conoces dos posiciones separadas por varios segundos, todavía tienes que dividir el vector entre el tiempo.`, r`If you know two positions several seconds apart, you still have to divide the vector by the time.`)] },
    { titel: t('Den Maßstab vergessen', 'Olvidar la escala', 'Forgetting the scale'), text: [t(r`Steht eine Einheit für $10$ Meter, dann bedeutet die Länge $8$ in Wirklichkeit $80$ Meter.`, r`Si una unidad representa $10$ metros, la longitud $8$ significa en realidad $80$ metros.`, r`If one unit stands for $10$ metres, a length of $8$ really means $80$ metres.`)] },
  ],
  aufgaben: [
    { id: 'kamerafahrt', niveau: 1, punkte: 4, rechner: false,
      titel: t('Eine Kamera an Seilen', 'Una cámara colgada de cables', 'A camera on cables'),
      aufgabe: [t(r`In einem Stadion fährt eine Kamera an Seilen, geradlinig und gleichmäßig schnell. Beim Start ist sie in $\pd{A}{10}{5}{30}$, nach $4$ Sekunden in $\pd{B}{34}{13}{18}$ (Einheit: Meter).`, r`En un estadio, una cámara colgada de cables se mueve en línea recta y con velocidad constante. Al empezar está en $\pd{A}{10}{5}{30}$; a los $4$ segundos, en $\pd{B}{34}{13}{18}$ (unidad: metros).`, r`In a stadium a camera on cables moves in a straight line at constant speed. It starts at $\pd{A}{10}{5}{30}$ and after $4$ seconds it is at $\pd{B}{34}{13}{18}$ (unit: metres).`)],
      felder: [
        vektor(t('Um welchen Vektor bewegt sie sich in einer Sekunde?', '¿Según qué vector se mueve en un segundo?', 'By which vector does it move in one second?'), [6, 2, -3], () => minus(nach4, start).map((x) => x / 4), { fallen: [
          [[24, 8, -12], t(r`Das ist der Weg in $4$ Sekunden.`, r`Ese es el camino en $4$ segundos.`, r`That is the movement in $4$ seconds.`), () => minus(nach4, start)]] }),
        zahl(t('Geschwindigkeit in Metern pro Sekunde', 'Velocidad en metros por segundo', 'Speed in metres per second'), 7, () => lang(minus(nach4, start)) / 4, { fallen: [
          [28, t(r`So weit kommt die Kamera in $4$ Sekunden.`, r`Eso avanza la cámara en $4$ segundos.`, r`That is how far the camera gets in $4$ seconds.`), () => lang(minus(nach4, start))],
          [11, t('Du hast die Beträge der Komponenten addiert. Gebraucht wird die Länge des Vektors.', 'Sumaste los valores absolutos de las componentes. Se necesita la longitud del vector.', 'You added the sizes of the components. You need the length of the vector.'), () => minus(nach4, start).reduce((n, x) => n + Math.abs(x), 0) / 4]] }),
        vektor(t(r`Wo ist sie $7$ Sekunden nach dem Start?`, r`¿Dónde está $7$ segundos después de empezar?`, r`Where is it $7$ seconds after the start?`), [52, 19, 9], () => start.map((x, i) => x + (7 / 4) * (nach4[i] - x)), { punkt: true, fallen: [
          [[76, 27, -3], t(r`Du hast $7$ Sekunden ab $B$ gerechnet. Bei $B$ sind aber schon $4$ Sekunden um.`, r`Contaste $7$ segundos desde $B$. Pero en $B$ ya pasaron $4$ segundos.`, r`You counted $7$ seconds from $B$. But at $B$ $4$ seconds have already passed.`), () => nach4.map((x, i) => x + (7 / 4) * (x - start[i]))]] }),
      ],
      tipp: t(r`Teile $\overrightarrow{AB}$ durch die Zahl der Sekunden.`, r`Divide $\overrightarrow{AB}$ entre el número de segundos.`, r`Divide $\overrightarrow{AB}$ by the number of seconds.`),
      schritte: [
        s(t('Weg in einer Sekunde', 'Camino en un segundo', 'Movement in one second'), r`$$\overrightarrow{AB}=\ve{34-10}{13-5}{18-30}=\ve{24}{8}{-12}$$`, r`$$\vc{v}=\frac14\mul\ve{24}{8}{-12}=\ve{6}{2}{-3}$$`),
        s(t('Geschwindigkeit', 'Velocidad', 'Speed'), r`$$|\vc{v}|=\sqrt{6^2+2^2+(-3)^2}=7$$`),
        s(t(r`Ort nach $7$ Sekunden`, r`Posición a los $7$ segundos`, r`Position after $7$ seconds`), r`$$\ve{10}{5}{30}+7\mul\ve{6}{2}{-3}=\ve{52}{19}{9}$$`),
      ] },
    { id: 'greifarm', niveau: 2, punkte: 5, rechner: false,
      titel: t('Ein Greifer fährt zum Ziel', 'Una pinza va hacia su objetivo', 'A gripper moves to its target'),
      aufgabe: [t(r`Der Greifer eines Roboters startet in $\pd{A}{5}{38}{3}$ und fährt geradlinig in Richtung $\ve{6}{-3}{2}$. Er schafft $14$ Zentimeter pro Sekunde, eine Einheit ist ein Zentimeter.`, r`La pinza de un robot sale de $\pd{A}{5}{38}{3}$ y avanza en línea recta en la dirección $\ve{6}{-3}{2}$. Recorre $14$ centímetros por segundo; una unidad es un centímetro.`, r`The gripper of a robot starts at $\pd{A}{5}{38}{3}$ and moves in a straight line in the direction $\ve{6}{-3}{2}$. It covers $14$ centimetres per second, and one unit is one centimetre.`)],
      felder: [
        vektor(t(r`$\vc{v}$ für eine Sekunde`, r`$\vc{v}$ para un segundo`, r`$\vc{v}$ for one second`), [12, -6, 4], (m) => { const k = m.nullstellen((x) => lang(richtung.map((y) => x * y)) - 14, 0.13, 9.7)[0]; return richtung.map((x) => k * x); }, { fallen: [
          [[6, -3, 2], t(r`Dieser Vektor ist nur $7$ Einheiten lang.`, r`Ese vector solo mide $7$ unidades.`, r`This vector is only $7$ units long.`), () => richtung],
          [[84, -42, 28], t(r`Der Richtungsvektor hat schon die Länge $7$. Du brauchst nicht das $14$-Fache.`, r`El vector director ya mide $7$. No necesitas multiplicarlo por $14$.`, r`The direction vector already has length $7$. You do not need $14$ times it.`), () => richtung.map((x) => 14 * x)]] }),
        zahl(t(r`Nach wie vielen Sekunden erreicht er $\pd{Z}{65}{8}{23}$?`, r`¿Después de cuántos segundos llega a $\pd{Z}{65}{8}{23}$?`, r`After how many seconds does it reach $\pd{Z}{65}{8}{23}$?`), 5, () => lang(minus(Z, G)) / 14, { fallen: [
          [10, t(r`Das ist der Parameter zum Richtungsvektor $\ve{6}{-3}{2}$. Pro Sekunde kommt der Greifer doppelt so weit.`, r`Ese es el parámetro con el vector director $\ve{6}{-3}{2}$. En un segundo la pinza avanza el doble.`, r`That is the parameter for the direction vector $\ve{6}{-3}{2}$. The gripper gets twice as far each second.`), () => (Z[0] - G[0]) / richtung[0]],
          [70, t('So lang ist der Weg in Zentimetern. Teile noch durch die Geschwindigkeit.', 'Eso mide el camino en centímetros. Falta dividir entre la velocidad.', 'That is the distance in centimetres. Divide by the speed.'), () => lang(minus(Z, G))]] }),
        wahl(t('Mit welchem Vektor pro Sekunde wäre er genauso schnell, aber in einer anderen Richtung unterwegs?', '¿Con qué vector por segundo iría igual de rápido, pero en otra dirección?', 'With which vector per second would it be just as fast but move in a different direction?'), tempi.map((v) => `$\\ve{${v.join('}{')}}$`), 2, (m) => { const gut = tempi.map((v) => Math.abs(lang(v) - 14) < 1e-9 && m.winkel(v, richtung) > 1); return gut.filter(Boolean).length === 1 ? gut.indexOf(true) : -1; }, { warum: [
          t('Das ist dieselbe Richtung und doppelt so schnell.', 'Es la misma dirección y el doble de rápido.', 'That is the same direction and twice as fast.'),
          t(r`Die Richtung ist anders, aber dieser Vektor ist länger als $14$.`, r`La dirección es otra, pero este vector mide más de $14$.`, r`The direction is different, but this vector is longer than $14$.`),
          null,
          t('Das ist dieselbe Richtung und nur halb so schnell.', 'Es la misma dirección y la mitad de rápido.', 'That is the same direction and only half as fast.'),
        ] }),
      ],
      tipp: t(r`Wie lang ist $\ve{6}{-3}{2}$? Wie oft passt diese Länge in $14$?`, r`¿Cuánto mide $\ve{6}{-3}{2}$? ¿Cuántas veces cabe esa longitud en $14$?`, r`How long is $\ve{6}{-3}{2}$? How many times does this length fit into $14$?`),
      schritte: [
        s(t('Länge anpassen', 'Ajustar la longitud', 'Adjust the length'), r`$$\sqrt{6^2+(-3)^2+2^2}=7$$`, t(r`In einer Sekunde soll der Weg $14$ lang sein, also doppelt so lang:`, r`En un segundo el camino debe medir $14$, es decir, el doble:`, r`In one second the distance should be $14$, which is twice as long:`), r`$$\vc{v}=2\mul\ve{6}{-3}{2}=\ve{12}{-6}{4}$$`),
        s(t('Weg und Zeit', 'Camino y tiempo', 'Distance and time'), r`$$\overrightarrow{AZ}=\ve{60}{-30}{20}=5\mul\ve{12}{-6}{4}$$`, t(r`Der Greifer braucht $5$ Sekunden.`, r`La pinza tarda $5$ segundos.`, r`The gripper takes $5$ seconds.`)),
        s(t('Gleich schnell', 'Igual de rápido', 'Just as fast'), t(r`$\ve{12}{6}{-4}$ hat auch die Länge $14$, ist aber kein Vielfaches von $\ve{12}{-6}{4}$.`, r`$\ve{12}{6}{-4}$ también mide $14$, pero no es múltiplo de $\ve{12}{-6}{4}$.`, r`$\ve{12}{6}{-4}$ also has length $14$ but is not a multiple of $\ve{12}{-6}{4}$.`)),
      ] },
    { id: 'drei-drohnen', niveau: 2, punkte: 7, rechner: true,
      titel: t('Drei Drohnen', 'Tres drones', 'Three drones'),
      aufgabe: [t(r`Drei Drohnen starten gleichzeitig und fliegen geradlinig (Zeit $t$ in Sekunden, Längen in Metern).`, r`Tres drones salen al mismo tiempo y vuelan en línea recta (tiempo $t$ en segundos, longitudes en metros).`, r`Three drones start at the same time and fly in straight lines (time $t$ in seconds, lengths in metres).`),
        r`$$${gerade('d_1', ...[f1[0], 't', f1[1]])}$$`, r`$$${gerade('d_2', ...[f2[0], 't', f2[1]])}$$`, r`$$${gerade('d_3', ...[f3[0], 't', f3[1]])}$$`],
      felder: [
        zahl(t('Nach wie vielen Sekunden stoßen die erste und die zweite Drohne zusammen?', '¿Después de cuántos segundos chocan el primer y el segundo dron?', 'After how many seconds do the first and the second drone collide?'), 4, (m) => { const q = m.naechste(f1, f2); return m.lage(f1, f2) === 2 && q.r === q.s ? q.r : NaN; }),
        vektor(t('In welchem Punkt kreuzen sich die Wege der ersten und der dritten Drohne?', '¿En qué punto se cruzan los caminos del primer y del tercer dron?', 'At which point do the paths of the first and the third drone cross?'), [8, 3, 6], (m) => (m.lage(f1, f3) === 2 ? m.naechste(f1, f3).punkt : null), { punkt: true, fallen: [
          [[5, 6, 3], t(r`Du hast $t=2$ in die Gleichung der dritten Drohne eingesetzt. Dieser Wert gehört zur ersten.`, r`Sustituiste $t=2$ en la ecuación del tercer dron. Ese valor es del primero.`, r`You put $t=2$ into the equation of the third drone. That value belongs to the first.`), (m) => an(f3, m.naechste(f1, f3).r)]] }),
        wahl(t('Wer ist zuerst an diesem Punkt?', '¿Quién llega primero a ese punto?', 'Which one gets to this point first?'), [t(r`Die erste Drohne, $3$ Sekunden früher`, r`El primer dron, $3$ segundos antes`, r`The first drone, $3$ seconds earlier`), t(r`Die dritte Drohne, $3$ Sekunden früher`, r`El tercer dron, $3$ segundos antes`, r`The third drone, $3$ seconds earlier`), t('Beide gleichzeitig', 'Los dos al mismo tiempo', 'Both at the same time')], 0, (m) => { const q = m.naechste(f1, f3); return q.r - q.s === -3 ? 0 : q.r - q.s === 3 ? 1 : 2; }, { warum: [null,
          t(r`Vergleiche die Parameter noch einmal: Welcher gehört zu welcher Drohne?`, r`Compara otra vez los parámetros: ¿cuál corresponde a cada dron?`, r`Compare the parameters again: which one belongs to which drone?`),
          t('Dann müssten beide Parameter gleich sein.', 'Entonces los dos parámetros tendrían que ser iguales.', 'Then both parameters would have to be equal.')] }),
        zahl(t('Unter welchem Winkel kreuzen sich diese beiden Wege (in Grad, eine Nachkommastelle)?', '¿Con qué ángulo se cruzan esos dos caminos (en grados, un decimal)?', 'At what angle do these two paths cross (in degrees, one decimal place)?'), 82.8, (m) => m.winkel(f1[1], f3[1], true), { tol: 0.06, fallen: [
          [97.2, t(r`Bei Geraden ist der kleinere Winkel gemeint, höchstens $90°$.`, r`Entre rectas se toma el ángulo menor, como máximo $90°$.`, r`For lines we mean the smaller angle, at most $90°$.`), (m) => 180 - m.winkel(f1[1], f3[1], true)]] }),
      ],
      tipp: t(r`Beim Zusammenstoß gilt für beide dasselbe $t$. Für die Kreuzung der Wege brauchst du $r$ und $s$.`, r`En el choque, $t$ es el mismo para los dos. Para el cruce de los caminos necesitas $r$ y $s$.`, r`In a collision both have the same $t$. For the crossing of the paths you need $r$ and $s$.`),
      schritte: [
        s(t('Zusammenstoß', 'Choque', 'Collision'), r`$$\begin{alignedat}{4}\text{I:}\;\;&&4t&=4+3t&\;\;\RA&&t&=4\\\text{II:}\;\;&&1+t&=13-2t&\;\;\RA&&t&=4\\\text{III:}\;\;&&10-2t&=2&\;\;\RA&&t&=4\end{alignedat}$$`, t(r`Alle drei Zeilen passen: Nach $4$ Sekunden sind beide in $\pd{}{16}{5}{2}$.`, r`Las tres filas coinciden: a los $4$ segundos los dos están en $\pd{}{16}{5}{2}$.`, r`All three rows agree: after $4$ seconds both are at $\pd{}{16}{5}{2}$.`)),
        s(t('Wege gleichsetzen', 'Igualar los caminos', 'Set the paths equal'), r`$$\begin{aligned}\text{I:}\;\;4r&=3+s\\\text{II:}\;\;1+r&=8-s\\\text{III:}\;\;10-2r&=1+s\end{aligned}$$`, t(r`I und II zusammen: $5r+1=11$, also $r=2$ und $s=5$. In III stimmt es: $10-4=1+5$.`, r`I y II juntas: $5r+1=11$, así que $r=2$ y $s=5$. En III se cumple: $10-4=1+5$.`, r`I plus II: $5r+1=11$, so $r=2$ and $s=5$. It works in III: $10-4=1+5$.`), r`$$\ve{0}{1}{10}+2\mul\ve{4}{1}{-2}=\ve{8}{3}{6}$$`),
        s(t('Zeiten vergleichen', 'Comparar los tiempos', 'Compare the times'), t(r`Die erste Drohne ist nach $2$ Sekunden dort, die dritte erst nach $5$ Sekunden.`, r`El primer dron llega a los $2$ segundos; el tercero, a los $5$.`, r`The first drone is there after $2$ seconds, the third only after $5$ seconds.`)),
        s(t('Winkel der Richtungen', 'Ángulo de las direcciones', 'Angle between the directions'), r`$$\ve{4}{1}{-2}\cdot\ve{1}{-1}{1}=4-1-2=1$$`, r`$$\cos^{-1}\left(\frac{1}{\sqrt{21}\mul\sqrt{3}}\right)\approx82.8°$$`),
      ] },
    { id: 'seilbahn', niveau: 2, punkte: 5, rechner: false,
      titel: t('Die Seilbahn über der Straße', 'El teleférico sobre la carretera', 'The cable car above the road'),
      aufgabe: [t(r`Das Tragseil $g$ einer Seilbahn und eine Bergstraße $h$ werden als Geraden beschrieben. Eine Einheit steht für $10$ Meter, $x_3$ ist die Höhe.`, r`El cable $g$ de un teleférico y una carretera de montaña $h$ se describen con rectas. Una unidad representa $10$ metros; $x_3$ es la altura.`, r`The cable $g$ of a cable car and a mountain road $h$ are described by lines. One unit stands for $10$ metres, and $x_3$ is the height.`),
        r`$$${gerade('g', seil[0], 'r', seil[1])}$$`, r`$$${gerade('h', strasse[0], 's', strasse[1])}$$`,
        { raum: { achsen: [12, 20, 20], schritt: 4, geraden: [{ p: seil[0], u: seil[1], von: 0, bis: 3.3, n: 'g', bei: 3.2, lage: 'o' }, { p: strasse[0], u: strasse[1], von: 0, bis: 6.5, n: 'h', bei: 0.6, lage: 'o', stil: 'sek' }], strecken: [{ von: [6, 11, 8], nach: [6, 11, 16], stil: 'hilf' }], punkte: [{ p: [6, 11, 16], auf: 0 }, { p: [6, 11, 8], auf: 1 }] },
          alt: t('Schrägbild: Das Seil g verläuft über der Straße h. Eine gestrichelte senkrechte Strecke verbindet die beiden übereinanderliegenden Punkte.', 'Dibujo en perspectiva: el cable g pasa por encima de la carretera h. Un segmento vertical discontinuo une los dos puntos que están uno encima del otro.', 'Oblique drawing: the cable g runs above the road h. A dashed vertical segment joins the two points that lie one above the other.') }],
      felder: [
        vektor(t('Welcher Punkt der Straße liegt genau unter dem Seil?', '¿Qué punto de la carretera está justo debajo del cable?', 'Which point of the road is directly below the cable?'), [6, 11, 8], () => { const [a, b, c, d] = [seil[1][0], -strasse[1][0], seil[1][1], -strasse[1][1]], e = strasse[0][0] - seil[0][0], f = strasse[0][1] - seil[0][1]; return an(strasse, (a * f - c * e) / (a * d - b * c)); }, { punkt: true, fallen: [
          [[6, 11, 16], t('Dieser Punkt gehört zum Seil. Gefragt ist die Straße darunter.', 'Ese punto es del cable. Se pregunta por la carretera, más abajo.', 'This point is on the cable. The question is about the road below.'), () => an(seil, 2)]] }),
        zahl(t('Wie viele Meter liegt das Seil dort über der Straße?', '¿A cuántos metros sobre la carretera está allí el cable?', 'How many metres above the road is the cable there?'), 80, (m) => { const [p, q] = [seil, strasse], hoehe = (k) => { const x = an(p, k), z = (x[0] - q[0][0]) / q[1][0]; return [x[1] - an(q, z)[1], x[2] - an(q, z)[2]]; }; const k = m.nullstellen((x) => hoehe(x)[0], -9.3, 9.1)[0]; return 10 * hoehe(k)[1]; }, { fallen: [
          [8, t(r`Denk an den Maßstab: Eine Einheit sind $10$ Meter.`, r`Piensa en la escala: una unidad son $10$ metros.`, r`Remember the scale: one unit is $10$ metres.`), () => an(seil, 2)[2] - an(strasse, 3)[2]]] }),
        wahl(t(r`Wie liegen $g$ und $h$ zueinander?`, r`¿Cuál es la posición relativa de $g$ y $h$?`, r`What is the relative position of $g$ and $h$?`), [t('Sie schneiden sich', 'Se cortan', 'They intersect'), t('Sie sind parallel', 'Son paralelas', 'They are parallel'), t('Sie sind windschief', 'Son alabeadas', 'They are skew')], 2, (m) => [1, 1, 0, 2][m.lage(seil, strasse)], { warum: [
          t(r`An der einzigen Stelle mit gleichem $x_1$ und $x_2$ sind die Höhen verschieden.`, r`En el único lugar con los mismos $x_1$ y $x_2$, las alturas son distintas.`, r`At the only place where $x_1$ and $x_2$ agree, the heights are different.`),
          t('Dafür müssten die Richtungsvektoren Vielfache voneinander sein.', 'Para eso, los vectores directores tendrían que ser múltiplos.', 'For that the direction vectors would have to be multiples of each other.'), null] }),
      ],
      tipp: t(r`Setze nur die ersten beiden Zeilen gleich. Die dritte liefert danach die Höhen.`, r`Iguala solo las dos primeras filas. La tercera da después las alturas.`, r`Set only the first two rows equal. The third row then gives the heights.`),
      schritte: [
        s(t('Übereinander', 'Uno encima del otro', 'One above the other'), r`$$\begin{aligned}\text{I:}\;\;2+2r&=3+s\\\text{II:}\;\;1+5r&=17-2s\end{aligned}$$`, t(r`Aus I folgt $s=2r-1$. Eingesetzt in II:`, r`De I se obtiene $s=2r-1$. Sustituido en II:`, r`From I we get $s=2r-1$. Substituted into II:`), r`$$1+5r=19-4r\RA r=2$$`, t(r`Dazu gehört $s=3$.`, r`Le corresponde $s=3$.`, r`This gives $s=3$.`)),
        s(t('Beide Punkte', 'Los dos puntos', 'Both points'), r`$$\ve{3}{17}{5}+3\mul\ve{1}{-2}{1}=\ve{6}{11}{8}$$`, r`$$\ve{2}{1}{10}+2\mul\ve{2}{5}{3}=\ve{6}{11}{16}$$`),
        s(t('Höhenunterschied', 'Diferencia de altura', 'Difference in height'), r`$$(16-8)\mal10=80$$`, t(r`Das Seil verläuft dort $80$ Meter über der Straße. Einen gemeinsamen Punkt gibt es nicht, und parallel sind die Richtungen auch nicht. Also sind $g$ und $h$ windschief.`, r`Allí el cable pasa $80$ metros por encima de la carretera. No hay punto común y las direcciones tampoco son paralelas. Por tanto, $g$ y $h$ son alabeadas.`, r`There the cable is $80$ metres above the road. There is no common point, and the directions are not parallel either. So $g$ and $h$ are skew.`)),
      ] },
    { id: 'raumsonden', niveau: 3, punkte: 6, rechner: true,
      titel: t('Zwei Raumsonden kommen sich nahe', 'Dos sondas espaciales se acercan', 'Two space probes come close'),
      aufgabe: [t(r`Zwei Raumsonden fliegen geradlinig und gleichmäßig. $t$ ist die Zeit in Stunden, eine Einheit steht für $1000$ Kilometer.`, r`Dos sondas espaciales vuelan en línea recta y con velocidad constante. $t$ es el tiempo en horas; una unidad representa $1000$ kilómetros.`, r`Two space probes fly in straight lines at constant speed. $t$ is the time in hours, and one unit stands for $1000$ kilometres.`),
        r`$$${gerade('s_1', s1[0], 't', s1[1])}$$`, r`$$${gerade('s_2', s2[0], 't', s2[1])}$$`],
      felder: [
        zahl(t(r`Abstand der Sonden zur Zeit $t=0$, in Einheiten (eine Nachkommastelle)`, r`Distancia entre las sondas en $t=0$, en unidades (un decimal)`, r`Distance between the probes at $t=0$, in units (one decimal place)`), 15.7, () => abstand(0), { tol: 0.06, fallen: [
          [27, t('Du hast die Unterschiede nur addiert.', 'Solo sumaste las diferencias.', 'You only added the differences.'), () => minus(s2[0], s1[0]).reduce((n, x) => n + Math.abs(x), 0)]] }),
        zahl(t('Nach wie vielen Stunden ist ihr Abstand am kleinsten?', '¿Después de cuántas horas es mínima la distancia?', 'After how many hours is the distance between them smallest?'), 2, (m) => m.extrem((k) => abstand(k) ** 2, -9.3, 9.1)),
        zahl(t('Wie groß ist der kleinste Abstand, in Einheiten?', '¿Cuánto vale la distancia mínima, en unidades?', 'What is the smallest distance, in units?'), 7, (m) => -m.gipfel((k) => -abstand(k), 0, 10), { fallen: [
          [49, t('Das ist das Quadrat des Abstands.', 'Eso es el cuadrado de la distancia.', 'That is the square of the distance.'), (m) => -m.gipfel((k) => -(abstand(k) ** 2), 0, 10)]] }),
      ],
      tipp: t(r`Stelle den Verbindungsvektor zur Zeit $t$ auf. Sein Quadrat ist eine Parabel in $t$.`, r`Escribe el vector que une las sondas en el instante $t$. Su cuadrado es una parábola en $t$.`, r`Write down the vector joining the probes at time $t$. Its square is a parabola in $t$.`),
      schritte: [
        s(t('Verbindungsvektor zur Zeit t', 'Vector entre las sondas en el instante t', 'Joining vector at time t'), r`$$\begin{aligned}&\ve{11}{4+4t}{12-2t}-\ve{1+2t}{12+t}{3+4t}\\&=\ve{10-2t}{3t-8}{9-6t}\end{aligned}$$`),
        s(t(r`Start: $t=0$`, r`Inicio: $t=0$`, r`Start: $t=0$`), r`$$\begin{aligned}\sqrt{10^2+(-8)^2+9^2}&=\sqrt{245}\\&\approx15.7\end{aligned}$$`),
        s(t('Quadrat des Abstands', 'Cuadrado de la distancia', 'Square of the distance'), r`$$\begin{aligned}q(t)&=(10-2t)^2\\&+(3t-8)^2\\&+(9-6t)^2\end{aligned}$$`, r`$$q(t)=49t^2-196t+245$$`, t('Der Abstand ist genau dann am kleinsten, wenn sein Quadrat am kleinsten ist.', 'La distancia es mínima exactamente cuando su cuadrado es mínimo.', 'The distance is smallest exactly when its square is smallest.')),
        s(t('Kleinster Wert', 'Valor mínimo', 'Smallest value'), r`$$q'(t)=98t-196$$`, r`$$98t-196=0\RA t=2$$`, r`$$\begin{aligned}q(2)&=49\mal4-196\mal2+245\\&=49\end{aligned}$$`, r`$$\sqrt{49}=7$$`, t(r`Die Parabel ist nach oben geöffnet, also ist es ein Minimum. Näher als $7000$ Kilometer kommen sich die Sonden nicht.`, r`La parábola se abre hacia arriba, así que es un mínimo. Las sondas nunca se acercan a menos de $7000$ kilómetros.`, r`The parabola opens upwards, so this is a minimum. The probes never get closer than $7000$ kilometres.`)),
      ] },
  ],
};
