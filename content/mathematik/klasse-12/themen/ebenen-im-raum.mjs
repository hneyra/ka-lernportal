import { t, r, s, zahl, menge, wahl, vektor, ebene, gerade } from '../../../helfer.mjs';

const minus = (a, b) => a.map((x, i) => x - b[i]);
const skalar = (a, b) => a.reduce((n, x, i) => n + x * b[i], 0);
const lang = (a) => Math.hypot(...a);
/** Drei Punkte einer Ebene n·x = d: Schnitt mit Geraden parallel zu einer Achse mit nk ≠ 0 */
const dreiPunkte = (n, d) => { const k = n.findIndex(Boolean); return [[0, 0], [1, 0], [0, 1]].map((q) => { const p = [...q]; p.splice(k, 0, 0); p[k] = (d - skalar(n, p)) / n[k]; return p; }); };
// Aufgabe „gleichung-lesen“
const n1 = [6, -2, 3], normalen = [[2, -6, 4], [6, 2, 3], [-12, 4, -6], [3, -2, 6]];
// Aufgabe „drei-punkte“
const P = [5, 0, 1], Q = [2, 1, 1], R3 = [1, -2, 3];
// Aufgabe „besondere-lage“
const lagen = [[[0, 0, 1], 5], [[3, 0, 2], 6], [[0, 4, -1], 0], [[2, 3, 1], 6]];
const vier = lagen.map(([n, d], i) => `$${ebene(`E_${i + 1}`, n, d)}$`);
/** Lage der Ebene zur Achse i: 'enthält', 'parallel' oder 'schneidet' */
const zurAchse = ([n, d], i) => (n[i] ? 'schneidet' : d ? 'parallel' : 'enthält');
const genau = (pruef) => { const gut = lagen.map(pruef); return gut.filter(Boolean).length === 1 ? gut.indexOf(true) : -1; };
// Aufgabe „abstand-und-seite“
const n4 = [4, -4, 7], T = [-1, -4, 6];
// Aufgabe „sonnensegel“
const A = [0, 0, 4], B = [6, 1, 2], C = [-3, 4, 2], S = [0.5, 1, 2];
// Aufgabe „ball-und-netz“
const netz = [[1, 1, 5], [5, 1, 3], [1, 7, 3]], nNetz = [3, 2, 6], ball = [[3, 2, 2], [1, -2, 1]], netzPunkte = [[3, 7, 2], [2, 2.5, 4], [3, 4, 4]];
const kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
/** r, s und der Rest quer zur Ebene in X = A + r·AB + s·AC + Rest */
const anteile = (X) => { const [u, v, w] = [minus(netz[1], netz[0]), minus(netz[2], netz[0]), minus(X, netz[0])], n = kreuz(u, v); return [skalar(kreuz(w, v), n), skalar(kreuz(u, w), n), skalar(w, n)].map((x) => x / skalar(n, n)); };
const imNetz = (X) => { const [x, y, quer] = anteile(X); return Math.abs(quer) < 1e-9 && x >= 0 && y >= 0 && x + y <= 1; };
// Aufgabe „bohrung“
const nWasser = [2, 10, 11], bohrer = (x) => [3 + 2 * x, 4 + x, -1 - 4 * x];

export default {
  id: 'ebenen-im-raum', reihe: 106, bereich: 'geometrie', farbe: 'gruen', vorher: ['skalarprodukt', 'klasse-11/geraden-im-raum'],
  slug: t('ebenen-im-raum', 'planos-en-el-espacio', 'planes-in-space'),
  titel: t('Ebenen im Raum', 'Planos en el espacio', 'Planes in space'),
  kurz: t(
    'Koordinatenform und Normalenvektor: Ebenen aufstellen, Punkte prüfen, Abstände und Winkel berechnen.',
    'Ecuación general y vector normal: hallar planos, comprobar puntos y calcular distancias y ángulos.',
    'Cartesian equation and normal vector: finding planes, testing points, calculating distances and angles.',
  ),
  suche: t(
    'Koordinatengleichung Normalenvektor Spurpunkte Achsenschnittpunkte Punktprobe Abstand Punkt Ebene Neigungswinkel Schnittwinkel drei Punkte parallel',
    'ecuación cartesiana vector normal cortes con los ejes prueba del punto distancia punto plano ángulo de inclinación tres puntos paralelo',
    'Cartesian equation normal vector intercepts axes point test distance point plane angle of inclination three points parallel',
  ),
  merke: [
    { titel: t('Koordinatenform', 'Ecuación general', 'Cartesian equation'), text: [
      r`$$E\colon\ n_1x_1+n_2x_2+n_3x_3=d$$`,
      t(r`Ein Punkt liegt genau dann in $E$, wenn seine Koordinaten die Gleichung erfüllen. Der Vektor $\vc{n}=\ve{n_1}{n_2}{n_3}$ steht senkrecht auf $E$ und heißt **Normalenvektor**. Er ist nie der Nullvektor.`, r`Un punto está en $E$ exactamente cuando sus coordenadas cumplen la ecuación. El vector $\vc{n}=\ve{n_1}{n_2}{n_3}$ es perpendicular a $E$ y se llama **vector normal**. Nunca es el vector nulo.`, r`A point is in $E$ exactly when its coordinates satisfy the equation. The vector $\vc{n}=\ve{n_1}{n_2}{n_3}$ is perpendicular to $E$ and is called a **normal vector**. It is never the zero vector.`),
    ] },
    { titel: t('Ebene durch drei Punkte', 'Plano por tres puntos', 'Plane through three points'), text: [
      t(r`Die Punkte $A$, $B$ und $C$ dürfen nicht auf einer Geraden liegen. Suche $\vc{n}$ mit $\vc{n}\cdot\overrightarrow{AB}=0$ und $\vc{n}\cdot\overrightarrow{AC}=0$. Eine Komponente, die nicht $0$ sein muss, darfst du frei wählen, nur nicht als $0$. Setze danach $A$ ein, um $d$ zu bekommen.`, r`Los puntos $A$, $B$ y $C$ no pueden estar en una misma recta. Busca $\vc{n}$ con $\vc{n}\cdot\overrightarrow{AB}=0$ y $\vc{n}\cdot\overrightarrow{AC}=0$. Puedes elegir libremente una componente que no tenga que ser $0$, pero no el valor $0$. Después sustituye $A$ para obtener $d$.`, r`The points $A$, $B$ and $C$ must not lie on one line. Look for $\vc{n}$ with $\vc{n}\cdot\overrightarrow{AB}=0$ and $\vc{n}\cdot\overrightarrow{AC}=0$. You may choose any value except $0$ for one component that does not have to be $0$. Then substitute $A$ to get $d$.`),
    ] },
    { titel: t('Abstand eines Punktes', 'Distancia de un punto', 'Distance of a point'), text: [
      t(r`Für $\pd{P}{p_1}{p_2}{p_3}$ gilt:`, r`Para $\pd{P}{p_1}{p_2}{p_3}$:`, r`For $\pd{P}{p_1}{p_2}{p_3}$:`),
      r`$$\frac{|n_1p_1+n_2p_2+n_3p_3-d|}{|\vc{n}|}$$`,
      t('Das Vorzeichen vor dem Betrag verrät, auf welcher Seite der Ebene der Punkt liegt.', 'El signo antes de tomar el valor absoluto indica de qué lado del plano está el punto.', 'The sign before you take the absolute value tells you on which side of the plane the point lies.'),
    ] },
    { titel: t('Winkel', 'Ángulos', 'Angles'), text: [
      t(r`Zwei Ebenen: Nimm den Winkel zwischen ihren Normalenvektoren, mit Betrag im Zähler.`, r`Dos planos: toma el ángulo entre sus vectores normales, con valor absoluto en el numerador.`, r`Two planes: take the angle between their normal vectors, with the absolute value in the numerator.`),
      r`$$\cos\varphi=\frac{|\vc{n}\cdot\vc{m}|}{|\vc{n}|\mul|\vc{m}|}$$`,
      t(r`Gerade und Ebene: Hier steht der Sinus, weil $\vc{n}$ senkrecht auf der Ebene steht.`, r`Recta y plano: aquí va el seno, porque $\vc{n}$ es perpendicular al plano.`, r`Line and plane: here you need the sine, because $\vc{n}$ is perpendicular to the plane.`),
      r`$$\sin\varphi=\frac{|\vc{n}\cdot\vc{u}|}{|\vc{n}|\mul|\vc{u}|}$$`,
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Die Ebene $E$ geht durch $\pd{A}{6}{0}{0}$, $\pd{B}{0}{4}{0}$ und $\pd{C}{0}{0}{2}$. Wie weit ist $\pd{P}{1}{4}{2}$ von $E$ entfernt?`, r`El plano $E$ pasa por $\pd{A}{6}{0}{0}$, $\pd{B}{0}{4}{0}$ y $\pd{C}{0}{0}{2}$. ¿A qué distancia de $E$ está $\pd{P}{1}{4}{2}$?`, r`The plane $E$ passes through $\pd{A}{6}{0}{0}$, $\pd{B}{0}{4}{0}$ and $\pd{C}{0}{0}{2}$. How far is $\pd{P}{1}{4}{2}$ from $E$?`)],
    schritte: [
      s(t('Zwei Vektoren in der Ebene', 'Dos vectores en el plano', 'Two vectors in the plane'), r`$$\overrightarrow{AB}=\ve{-6}{4}{0}\qquad\overrightarrow{AC}=\ve{-6}{0}{2}$$`),
      s(t('Normalenvektor', 'Vector normal', 'Normal vector'), r`$$\begin{aligned}-6n_1+4n_2&=0\\-6n_1+2n_3&=0\end{aligned}$$`, t(r`Wähle $n_1=2$. Dann ist $n_2=3$ und $n_3=6$.`, r`Elige $n_1=2$. Entonces $n_2=3$ y $n_3=6$.`, r`Choose $n_1=2$. Then $n_2=3$ and $n_3=6$.`), r`$$\ve{2}{3}{6}\cdot\ve{-6}{4}{0}=0$$`, r`$$\ve{2}{3}{6}\cdot\ve{-6}{0}{2}=0$$`),
      s(t('Gleichung', 'Ecuación', 'Equation'), t(r`$A$ einsetzen: $d=2\mal6=12$.`, r`Sustituir $A$: $d=2\mal6=12$.`, r`Substitute $A$: $d=2\mal6=12$.`), r`$$${ebene('E', [2, 3, 6], 12)}$$`),
      s(t('Abstand', 'Distancia', 'Distance'), r`$$|\vc{n}|=\sqrt{2^2+3^2+6^2}=7$$`, r`$$|2\mal1+3\mal4+6\mal2-12|=14$$`, r`$$\frac{14}{7}=2$$`),
    ],
    bild: {
      raum: { achsen: [7, 5, 4], flaechen: [{ ecken: [[6, 0, 0], [0, 4, 0], [0, 0, 2]] }], strecken: [{ von: [6, 0, 0], nach: [0, 4, 0] }, { von: [0, 4, 0], nach: [0, 0, 2] }, { von: [0, 0, 2], nach: [6, 0, 0] }],
        punkte: [{ p: [6, 0, 0], n: 'A', lage: 'ru' }, { p: [0, 4, 0], n: 'B', lage: 'ro' }, { p: [0, 0, 2], n: 'C', lage: 'lo' }, { p: [1, 4, 2], n: 'P', lage: 'ro' }] },
      alt: t('Schrägbild: Die Ebene E schneidet die Achsen in A, B und C. Das Dreieck ABC ist gefärbt, der Punkt P liegt darüber.', 'Dibujo en perspectiva: el plano E corta los ejes en A, B y C. El triángulo ABC está coloreado y el punto P queda por encima.', 'Oblique drawing: the plane E meets the axes at A, B and C. Triangle ABC is shaded and the point P lies above it.'),
    },
    antwort: t(r`$P$ ist $2$ Einheiten von $E$ entfernt.`, r`$P$ está a $2$ unidades de $E$.`, r`$P$ is $2$ units away from $E$.`),
  },
  fehler: [
    { titel: t('Nicht durch die Länge geteilt', 'No dividir entre la longitud', 'Not dividing by the length'), text: [t(r`Einsetzen in die Gleichung liefert noch keinen Abstand. Teile durch $|\vc{n}|$, sonst hängt das Ergebnis davon ab, ob du $\vc{n}$ oder $2\vc{n}$ nimmst.`, r`Sustituir en la ecuación todavía no da la distancia. Divide entre $|\vc{n}|$; si no, el resultado depende de si usas $\vc{n}$ o $2\vc{n}$.`, r`Substituting into the equation does not give a distance yet. Divide by $|\vc{n}|$, otherwise the result depends on whether you use $\vc{n}$ or $2\vc{n}$.`)] },
    { titel: t('Eine fehlende Koordinate falsch gedeutet', 'Interpretar mal una coordenada que falta', 'Misreading a missing coordinate'), text: [t(r`In $3x_1+2x_3=6$ kommt $x_2$ nicht vor. Das heißt nicht $x_2=0$, sondern: $x_2$ ist beliebig. Die Ebene ist parallel zur $x_2$-Achse.`, r`En $3x_1+2x_3=6$ no aparece $x_2$. Eso no significa $x_2=0$, sino que $x_2$ puede ser cualquier número. El plano es paralelo al eje $x_2$.`, r`In $3x_1+2x_3=6$ there is no $x_2$. That does not mean $x_2=0$. It means that $x_2$ can be any number. The plane is parallel to the $x_2$-axis.`)] },
    { titel: t('Kosinus statt Sinus', 'Coseno en lugar de seno', 'Cosine instead of sine'), text: [t(r`Bei Gerade und Ebene liefert der Kosinus den Winkel zur Normalen. Der gesuchte Winkel ist dann $90°$ minus diesem Wert.`, r`Con una recta y un plano, el coseno da el ángulo con la normal. El ángulo buscado es $90°$ menos ese valor.`, r`For a line and a plane the cosine gives the angle with the normal. The angle you want is $90°$ minus that value.`)] },
  ],
  aufgaben: [
    { id: 'gleichung-lesen', niveau: 1, punkte: 4, rechner: false,
      titel: t('Aus der Gleichung ablesen', 'Leer la ecuación', 'Reading the equation'),
      aufgabe: [t('Gegeben ist die Ebene', 'Se conoce el plano', 'You are given the plane'), r`$$${ebene('E', n1, 12)}$$`],
      felder: [
        wahl(t('Welcher Vektor steht senkrecht auf der Ebene?', '¿Qué vector es perpendicular al plano?', 'Which vector is perpendicular to the plane?'), normalen.map((v) => `$\\ve{${v.join('}{')}}$`), 2, () => { const [a, b, c] = dreiPunkte(n1, 12), gut = normalen.map((v) => Math.abs(skalar(v, minus(b, a))) < 1e-9 && Math.abs(skalar(v, minus(c, a))) < 1e-9); return gut.filter(Boolean).length === 1 ? gut.indexOf(true) : -1; }, { warum: [
          t('Hier stehen die Achsenabschnitte, nicht die Koeffizienten.', 'Aquí están los cortes con los ejes, no los coeficientes.', 'These are the axis intercepts, not the coefficients.'),
          t(r`Das Minus vor $2x_2$ gehört mit zum Vektor.`, r`El signo menos de $2x_2$ también va en el vector.`, r`The minus sign in front of $2x_2$ belongs to the vector.`),
          null,
          t('Die Zahlen stimmen, aber die Reihenfolge nicht.', 'Los números son correctos, pero el orden no.', 'The numbers are right but the order is not.'),
        ] }),
        zahl(t(r`Der Punkt $\pd{Q}{1}{3}{z}$ liegt in $E$. $z=$`, r`El punto $\pd{Q}{1}{3}{z}$ está en $E$. $z=$`, r`The point $\pd{Q}{1}{3}{z}$ is in $E$. $z=$`), 4, (m) => m.erste((z) => skalar(n1, [1, 3, z]) === 12), { fallen: [
          [0, t(r`Achte auf das Minus: $-2\mal3=-6$.`, r`Cuidado con el signo menos: $-2\mal3=-6$.`, r`Watch the minus sign: $-2\mal3=-6$.`), () => (12 - 6 - 2 * 3) / 3]] }),
        zahl(t(r`Bei welchem $x_2$ schneidet $E$ die $x_2$-Achse?`, r`¿En qué valor de $x_2$ corta $E$ al eje $x_2$?`, r`At which value of $x_2$ does $E$ meet the $x_2$-axis?`), -6, (m) => m.erste((k) => skalar(n1, [0, k, 0]) === 12), { fallen: [
          [6, t('Das Vorzeichen fehlt.', 'Falta el signo.', 'The sign is missing.'), () => 12 / 2],
          [-2, t(r`Das ist der Koeffizient. Setze $x_1=0$ und $x_3=0$ und löse nach $x_2$ auf.`, r`Ese es el coeficiente. Pon $x_1=0$ y $x_3=0$ y despeja $x_2$.`, r`That is the coefficient. Set $x_1=0$ and $x_3=0$ and solve for $x_2$.`), () => n1[1]]] }),
      ],
      tipp: t(r`Auf der $x_2$-Achse sind die beiden anderen Koordinaten null.`, r`En el eje $x_2$, las otras dos coordenadas son cero.`, r`On the $x_2$-axis the other two coordinates are zero.`),
      schritte: [
        s(t('Normalenvektor', 'Vector normal', 'Normal vector'), t('Die Koeffizienten bilden einen Normalenvektor. Jedes Vielfache außer dem Nullvektor geht auch:', 'Los coeficientes forman un vector normal. También sirve cualquier múltiplo que no sea el vector nulo:', 'The coefficients form a normal vector. Any multiple except the zero vector works too:'), r`$$\ve{-12}{4}{-6}=-2\mul\ve{6}{-2}{3}$$`),
        s(t(r`$Q$ einsetzen`, r`Sustituir $Q$`, r`Substitute $Q$`), r`$$6\mal1-2\mal3+3z=12$$`, r`$$3z=12\RA z=4$$`),
        s(t('Schnitt mit der Achse', 'Corte con el eje', 'Meeting the axis'), r`$$-2x_2=12\RA x_2=-6$$`),
      ] },
    { id: 'drei-punkte', niveau: 2, punkte: 6, rechner: false,
      titel: t('Eine Ebene durch drei Punkte', 'Un plano por tres puntos', 'A plane through three points'),
      aufgabe: [t(r`Die Ebene $E$ enthält $\pd{P}{5}{0}{1}$, $\pd{Q}{2}{1}{1}$ und $\pd{R}{1}{-2}{3}$. Ihre Gleichung soll mit $x_1$ beginnen:`, r`El plano $E$ contiene $\pd{P}{5}{0}{1}$, $\pd{Q}{2}{1}{1}$ y $\pd{R}{1}{-2}{3}$. Su ecuación debe empezar con $x_1$:`, r`The plane $E$ contains $\pd{P}{5}{0}{1}$, $\pd{Q}{2}{1}{1}$ and $\pd{R}{1}{-2}{3}$. Its equation should start with $x_1$:`), r`$$E\colon\ x_1+bx_2+cx_3=d$$`],
      felder: [
        zahl(r`$b=$`, 3, (m) => m.ebene(P, Q, R3)[1], { fallen: [
          [-3, t(r`Prüfe das Vorzeichen: $-3+b=0$.`, r`Revisa el signo: $-3+b=0$.`, r`Check the sign: $-3+b=0$.`), () => minus(Q, P)[0]]] }),
        zahl(r`$c=$`, 5, (m) => m.ebene(P, Q, R3)[2], { fallen: [
          [-5, t(r`Beim Auflösen von $-1-3b+2c=0$ wechselt das Vorzeichen.`, r`Al despejar en $-1-3b+2c=0$ cambia el signo.`, r`The sign changes when you solve $-1-3b+2c=0$.`), () => (-1 - 3 * 3) / 2]] }),
        zahl(r`$d=$`, 10, (m) => m.ebene(P, Q, R3)[3]),
        wahl(t(r`Liegt auch $\pd{T}{2}{3}{0}$ in $E$?`, r`¿Está también $\pd{T}{2}{3}{0}$ en $E$?`, r`Is $\pd{T}{2}{3}{0}$ in $E$ as well?`), [t('Ja', 'Sí', 'Yes'), t('Nein', 'No', 'No')], 1, (m) => (m.abstand([2, 3, 0], P, Q, R3) === 0 ? 0 : 1), { warum: [t(r`Setze ein: Links kommt nicht $d$ heraus.`, r`Sustituye: a la izquierda no sale $d$.`, r`Substitute: the left-hand side does not give $d$.`), null] }),
      ],
      tipp: t(r`Der Vektor mit den Komponenten $1$, $b$ und $c$ steht senkrecht auf $\overrightarrow{PQ}$ und auf $\overrightarrow{QR}$.`, r`El vector con componentes $1$, $b$ y $c$ es perpendicular a $\overrightarrow{PQ}$ y a $\overrightarrow{QR}$.`, r`The vector with components $1$, $b$ and $c$ is perpendicular to $\overrightarrow{PQ}$ and to $\overrightarrow{QR}$.`),
      schritte: [
        s(t('Vektoren in der Ebene', 'Vectores en el plano', 'Vectors in the plane'), r`$$\overrightarrow{PQ}=\ve{2-5}{1-0}{1-1}=\ve{-3}{1}{0}$$`, r`$$\overrightarrow{QR}=\ve{1-2}{-2-1}{3-1}=\ve{-1}{-3}{2}$$`),
        s(t('Senkrecht zu beiden', 'Perpendicular a los dos', 'Perpendicular to both'), r`$$-3+b=0\RA b=3$$`, r`$$-1-3\mal3+2c=0\RA c=5$$`),
        s(t(r`$P$ einsetzen`, r`Sustituir $P$`, r`Substitute $P$`), r`$$d=5+3\mal0+5\mal1=10$$`, r`$$${ebene('E', [1, 3, 5], 10)}$$`, t(r`Probe mit $Q$: $2+3+5=10$. Probe mit $R$: $1-6+15=10$.`, r`Comprobación con $Q$: $2+3+5=10$. Con $R$: $1-6+15=10$.`, r`Check with $Q$: $2+3+5=10$. Check with $R$: $1-6+15=10$.`)),
        s(t(r`Punktprobe mit $T$`, r`Prueba del punto $T$`, r`Point test with $T$`), r`$$2+3\mal3+5\mal0=11\ne10$$`, t(r`$T$ liegt nicht in $E$.`, r`$T$ no está en $E$.`, r`$T$ is not in $E$.`)),
      ] },
    { id: 'besondere-lage', niveau: 2, punkte: 3, rechner: false,
      titel: t('Ebenen in besonderer Lage', 'Planos en posición especial', 'Planes in special positions'),
      aufgabe: [t('Vier Ebenen stehen zur Auswahl:', 'Hay cuatro planos para elegir:', 'You can choose from four planes:'), ...vier.map((x) => `$${x}$`)],
      felder: [
        wahl(t(r`Welche Ebene enthält die ganze $x_1$-Achse?`, r`¿Qué plano contiene todo el eje $x_1$?`, r`Which plane contains the whole $x_1$-axis?`), ['$E_1$', '$E_2$', '$E_3$', '$E_4$'], 2, () => genau((e) => zurAchse(e, 0) === 'enthält'), { warum: [
          t(r`$E_1$ ist zur $x_1$-Achse nur parallel, denn der Ursprung liegt nicht darin.`, r`$E_1$ solo es paralelo al eje $x_1$, porque no contiene el origen.`, r`$E_1$ is only parallel to the $x_1$-axis, because it does not contain the origin.`),
          t(r`$E_2$ schneidet die $x_1$-Achse in einem einzigen Punkt.`, r`$E_2$ corta al eje $x_1$ en un solo punto.`, r`$E_2$ meets the $x_1$-axis at a single point.`),
          null,
          t(r`$E_4$ schneidet jede Achse in einem einzigen Punkt.`, r`$E_4$ corta a cada eje en un solo punto.`, r`$E_4$ meets each axis at a single point.`),
        ] }),
        wahl(t(r`Welche Ebene ist zur $x_2$-Achse parallel, aber nicht zur $x_1$-Achse?`, r`¿Qué plano es paralelo al eje $x_2$, pero no al eje $x_1$?`, r`Which plane is parallel to the $x_2$-axis but not to the $x_1$-axis?`), ['$E_1$', '$E_2$', '$E_3$', '$E_4$'], 1, () => genau((e) => zurAchse(e, 1) === 'parallel' && zurAchse(e, 0) === 'schneidet'), { warum: [
          t(r`$E_1$ ist zu beiden Achsen parallel.`, r`$E_1$ es paralelo a los dos ejes.`, r`$E_1$ is parallel to both axes.`),
          null,
          t(r`In $E_3$ kommt $x_2$ vor. Diese Ebene schneidet die $x_2$-Achse im Ursprung.`, r`En $E_3$ aparece $x_2$. Ese plano corta al eje $x_2$ en el origen.`, r`$x_2$ appears in $E_3$. This plane meets the $x_2$-axis at the origin.`),
          t(r`$E_4$ schneidet die $x_2$-Achse bei $2$.`, r`$E_4$ corta al eje $x_2$ en $2$.`, r`$E_4$ meets the $x_2$-axis at $2$.`),
        ] }),
        wahl(t(r`Welche Ebene ist zur $x_1x_2$-Ebene parallel?`, r`¿Qué plano es paralelo al plano $x_1x_2$?`, r`Which plane is parallel to the $x_1x_2$-plane?`), ['$E_1$', '$E_2$', '$E_3$', '$E_4$'], 0, () => genau((e) => zurAchse(e, 0) === 'parallel' && zurAchse(e, 1) === 'parallel'), { warum: [
          null,
          t(r`Der Normalenvektor müsste genau in Richtung der $x_3$-Achse zeigen. Hier hat er auch eine $x_1$-Komponente.`, r`El vector normal tendría que ir justo en la dirección del eje $x_3$. Aquí también tiene componente $x_1$.`, r`The normal vector would have to point exactly along the $x_3$-axis. Here it also has an $x_1$-component.`),
          t(r`Der Normalenvektor müsste genau in Richtung der $x_3$-Achse zeigen. Hier hat er auch eine $x_2$-Komponente.`, r`El vector normal tendría que ir justo en la dirección del eje $x_3$. Aquí también tiene componente $x_2$.`, r`The normal vector would have to point exactly along the $x_3$-axis. Here it also has an $x_2$-component.`),
          t('Diese Ebene schneidet alle drei Achsen, sie liegt also schräg.', 'Ese plano corta los tres ejes, así que está inclinado.', 'This plane meets all three axes, so it is tilted.'),
        ] }),
      ],
      tipp: t(r`Setze einen beliebigen Punkt der Achse ein, für die $x_1$-Achse zum Beispiel $\pd{}{k}{0}{0}$. Für welche $k$ stimmt die Gleichung?`, r`Sustituye un punto cualquiera del eje; para el eje $x_1$, por ejemplo $\pd{}{k}{0}{0}$. ¿Para qué valores de $k$ se cumple la ecuación?`, r`Substitute any point of the axis, for the $x_1$-axis for example $\pd{}{k}{0}{0}$. For which $k$ is the equation true?`),
      schritte: [
        s(t(r`Die $x_1$-Achse einsetzen`, r`Sustituir el eje $x_1$`, r`Substitute the $x_1$-axis`), t(r`In $E_3$ ergibt $\pd{}{k}{0}{0}$ die Aussage $4\mal0-0=0$. Sie stimmt für jedes $k$, also liegt die ganze Achse in $E_3$.`, r`En $E_3$, $\pd{}{k}{0}{0}$ da la igualdad $4\mal0-0=0$. Se cumple para todo $k$; por tanto, todo el eje está en $E_3$.`, r`In $E_3$ the point $\pd{}{k}{0}{0}$ gives $4\mal0-0=0$. This is true for every $k$, so the whole axis lies in $E_3$.`)),
        s(t(r`Die $x_2$-Achse einsetzen`, r`Sustituir el eje $x_2$`, r`Substitute the $x_2$-axis`), t(r`In $E_2$ ergibt $\pd{}{0}{k}{0}$ eine falsche Aussage: Links steht $0$, rechts $6$. Achse und Ebene haben keinen gemeinsamen Punkt. Die $x_1$-Achse schneidet $E_2$ dagegen bei $x_1=2$.`, r`En $E_2$, $\pd{}{0}{k}{0}$ lleva a una igualdad falsa: el lado izquierdo es $0$ y el derecho, $6$. El eje y el plano no tienen puntos comunes. El eje $x_1$, en cambio, corta a $E_2$ en $x_1=2$.`, r`In $E_2$ the point $\pd{}{0}{k}{0}$ gives a false statement: the left-hand side is $0$, the right-hand side is $6$. The axis and the plane have no common point. The $x_1$-axis, however, meets $E_2$ at $x_1=2$.`)),
        s(t(r`Parallel zur $x_1x_2$-Ebene`, r`Paralelo al plano $x_1x_2$`, r`Parallel to the $x_1x_2$-plane`), t(r`$E_1$ besteht aus allen Punkten in der Höhe $5$.`, r`$E_1$ está formado por todos los puntos a la altura $5$.`, r`$E_1$ consists of all points at height $5$.`)),
      ] },
    { id: 'abstand-und-seite', niveau: 2, punkte: 6, rechner: true,
      titel: t('Vor oder hinter der Ebene?', '¿A qué lado del plano?', 'Which side of the plane?'),
      aufgabe: [t(r`Gegeben sind der Punkt $\pd{T}{-1}{-4}{6}$, der Ursprung $O$ und die Ebene`, r`Se conocen el punto $\pd{T}{-1}{-4}{6}$, el origen $O$ y el plano`, r`You are given the point $\pd{T}{-1}{-4}{6}$, the origin $O$ and the plane`), r`$$${ebene('E', n4, 9)}$$`],
      felder: [
        wahl(t(r`Liegen $T$ und $O$ auf derselben Seite von $E$?`, r`¿Están $T$ y $O$ del mismo lado de $E$?`, r`Are $T$ and $O$ on the same side of $E$?`), [t('Ja', 'Sí', 'Yes'), t('Nein', 'No', 'No')], 1, (m) => { const k = m.nullstellen((x) => skalar(n4, T.map((y) => y * x)) - 9, 0.003, 0.997); return k.length ? 1 : 0; }, { warum: [t(r`Setze beide Punkte in $4x_1-4x_2+7x_3-9$ ein und vergleiche die Vorzeichen.`, r`Sustituye los dos puntos en $4x_1-4x_2+7x_3-9$ y compara los signos.`, r`Substitute both points into $4x_1-4x_2+7x_3-9$ and compare the signs.`), null] }),
        zahl(t(r`Abstand von $T$ zu $E$`, r`Distancia de $T$ a $E$`, r`Distance from $T$ to $E$`), 5, (m) => m.abstand(T, ...dreiPunkte(n4, 9)), { fallen: [
          [45, t('Teile noch durch die Länge des Normalenvektors.', 'Falta dividir entre la longitud del vector normal.', 'Divide by the length of the normal vector.'), () => Math.abs(skalar(n4, T) - 9)],
          [6, t(r`Du hast $d=9$ nicht abgezogen. Das ist der Abstand zur parallelen Ebene durch den Ursprung.`, r`No restaste $d=9$. Esa es la distancia al plano paralelo que pasa por el origen.`, r`You did not subtract $d=9$. That is the distance to the parallel plane through the origin.`), () => skalar(n4, T) / lang(n4)]] }),
        zahl(t(r`Unter welchem Winkel schneidet die Gerade $OT$ die Ebene (in Grad, eine Nachkommastelle)?`, r`¿Con qué ángulo corta la recta $OT$ al plano (en grados, un decimal)?`, r`At what angle does the line $OT$ meet the plane (in degrees, one decimal place)?`), 55.5, (m) => 90 - m.winkel(T, n4, true), { tol: 0.06, fallen: [
          [34.5, t('Das ist der Winkel zwischen der Geraden und der Normalen.', 'Ese es el ángulo entre la recta y la normal.', 'That is the angle between the line and the normal.'), (m) => m.winkel(T, n4, true)]] }),
        menge(t(r`Zwei Punkte $\pd{}{k}{0}{0}$ der $x_1$-Achse haben von $E$ den Abstand $3$. Welche Werte hat $k$?`, r`Dos puntos $\pd{}{k}{0}{0}$ del eje $x_1$ están a distancia $3$ de $E$. ¿Qué valores tiene $k$?`, r`Two points $\pd{}{k}{0}{0}$ on the $x_1$-axis are at distance $3$ from $E$. What are the values of $k$?`), [-4.5, 9], (m) => { const e = dreiPunkte(n4, 9); return m.nullstellen((k) => m.abstand([k, 0, 0], ...e) - 3, -40.3, 40.1); }),
      ],
      tipp: t(r`Der Term $4x_1-4x_2+7x_3-9$ hat auf den beiden Seiten der Ebene verschiedene Vorzeichen. Auf jeder Seite gibt es Punkte mit demselben Abstand.`, r`La expresión $4x_1-4x_2+7x_3-9$ tiene signos distintos a cada lado del plano. En los dos lados hay puntos a la misma distancia.`, r`The expression $4x_1-4x_2+7x_3-9$ has different signs on the two sides of the plane. On both sides there are points at the same distance.`),
      schritte: [
        s(t('Beide Punkte einsetzen', 'Sustituir los dos puntos', 'Substitute both points'), r`$$\begin{aligned}&4\mal(-1)-4\mal(-4)+7\mal6-9\\&=-4+16+42-9=45\end{aligned}$$`, r`$$4\mal0-4\mal0+7\mal0-9=-9$$`, t('Die Vorzeichen sind verschieden. Die Punkte liegen auf verschiedenen Seiten.', 'Los signos son distintos. Los puntos están en lados distintos.', 'The signs are different. The points are on different sides.')),
        s(t('Abstand', 'Distancia', 'Distance'), r`$$|\vc{n}|=\sqrt{4^2+(-4)^2+7^2}=9$$`, r`$$\frac{45}{9}=5$$`),
        s(t('Winkel zur Ebene', 'Ángulo con el plano', 'Angle with the plane'), r`$$\ve{4}{-4}{7}\cdot\ve{-1}{-4}{6}=54$$`, r`$$\begin{aligned}|\overrightarrow{OT}|&=\sqrt{(-1)^2+(-4)^2+6^2}\\&=\sqrt{53}\end{aligned}$$`, r`$$\sin^{-1}\left(\frac{54}{9\mul\sqrt{53}}\right)\approx55.5°$$`),
        s(t(r`Punkte im Abstand $3$`, r`Puntos a distancia $3$`, r`Points at distance $3$`), r`$$\frac{|4k-9|}{9}=3$$`, r`$$4k-9=27\RA k=9$$`, r`$$4k-9=-27\RA k=-4.5$$`),
      ] },
    { id: 'sonnensegel', niveau: 3, punkte: 7, rechner: true,
      titel: t('Ein Sonnensegel im Garten', 'Un toldo triangular en el jardín', 'A shade sail in the garden'),
      aufgabe: [t(r`Ein dreieckiges Sonnensegel ist straff zwischen $\pd{A}{0}{0}{4}$, $\pd{B}{6}{1}{2}$ und $\pd{C}{-3}{4}{2}$ gespannt. Der Boden ist die $x_1x_2$-Ebene, eine Einheit ist ein Meter. Unter dem Segel endet ein Strauch in $\pd{S}{0.5}{1}{2}$.`, r`Un toldo triangular está bien tenso entre $\pd{A}{0}{0}{4}$, $\pd{B}{6}{1}{2}$ y $\pd{C}{-3}{4}{2}$. El suelo es el plano $x_1x_2$ y una unidad es un metro. Debajo, un arbusto llega hasta $\pd{S}{0.5}{1}{2}$.`, r`A triangular shade sail is stretched tightly between $\pd{A}{0}{0}{4}$, $\pd{B}{6}{1}{2}$ and $\pd{C}{-3}{4}{2}$. The ground is the $x_1x_2$-plane and one unit is one metre. Below the sail a bush reaches up to $\pd{S}{0.5}{1}{2}$.`),
        { raum: { achsen: [6, 5, 5], flaechen: [{ ecken: [A, B, C] }], strecken: [{ von: A, nach: B }, { von: B, nach: C }, { von: C, nach: A }], punkte: [{ p: A, n: 'A', lage: 'lo' }, { p: B, n: 'B', lage: 'l' }, { p: C, n: 'C', lage: 'ro' }, { p: S, n: 'S', lage: 'r', lot: true }] },
          alt: t('Schrägbild des dreieckigen Segels ABC über dem Boden. Der Punkt S liegt unter dem Segel.', 'Dibujo en perspectiva del toldo triangular ABC sobre el suelo. El punto S está debajo del toldo.', 'Oblique drawing of the triangular sail ABC above the ground. The point S lies below the sail.') }],
      felder: [
        vektor(t(r`Gib den Normalenvektor des Segels an, dessen erste Komponente $2$ ist.`, r`Da el vector normal del toldo cuya primera componente es $2$.`, r`Give the normal vector of the sail whose first component is $2$.`), [2, 6, 9], (m) => m.ebene(A, B, C, 0, 2).slice(0, 3), { fallen: [
          [[2, 6, -9], t(r`Prüfe mit $\overrightarrow{AB}$: Das Skalarprodukt muss $0$ sein.`, r`Comprueba con $\overrightarrow{AB}$: el producto escalar debe ser $0$.`, r`Check with $\overrightarrow{AB}$: the scalar product must be $0$.`), (m) => m.ebene(A, B, C, 0, 2).slice(0, 3).map((x, i) => (i === 2 ? -x : x))]] }),
        zahl(t(r`Wie viele Meter Abstand hat $S$ vom Segel?`, r`¿A cuántos metros del toldo está $S$?`, r`How many metres is $S$ from the sail?`), 1, (m) => m.abstand(S, A, B, C), { fallen: [
          [11, t('Teile noch durch die Länge des Normalenvektors.', 'Falta dividir entre la longitud del vector normal.', 'Divide by the length of the normal vector.'), (m) => { const [a, b, c, d] = m.ebene(A, B, C, 0, 2); return Math.abs(skalar([a, b, c], S) - d); }],
          [1.22, t('So weit ist es senkrecht nach oben. Der Abstand wird aber senkrecht zum Segel gemessen und ist kürzer.', 'Eso mide el camino en vertical hacia arriba. Pero la distancia se mide perpendicular al toldo y es menor.', 'That is how far it is straight up. But the distance is measured perpendicular to the sail and is shorter.'), (m) => { const [a, b, c, d] = m.ebene(A, B, C, 0, 2); return (d - a * S[0] - b * S[1]) / c - S[2]; }]] }),
        zahl(t('Um wie viel Grad ist das Segel gegen den Boden geneigt (eine Nachkommastelle)?', '¿Cuántos grados está inclinado el toldo respecto al suelo (un decimal)?', 'By how many degrees is the sail tilted against the ground (one decimal place)?'), 35.1, (m) => { const n = m.kreuz(minus(B, A), minus(C, A)); return m.winkel(n, [0, 0, 1], true); }, { tol: 0.06, fallen: [
          [54.9, t('Zwischen zwei Normalenvektoren brauchst du den Kosinus, nicht den Sinus.', 'Entre dos vectores normales se usa el coseno, no el seno.', 'Between two normal vectors you need the cosine, not the sine.'), (m) => 90 - m.winkel(m.kreuz(minus(B, A), minus(C, A)), [0, 0, 1], true)],
          [18.2, t(r`Das ist der Winkel der Kante $AB$ mit dem Boden. Die Fläche ist steiler.`, r`Ese es el ángulo del borde $AB$ con el suelo. La superficie está más inclinada.`, r`That is the angle of the edge $AB$ with the ground. The surface is steeper.`), (m) => 90 - m.winkel(minus(B, A), [0, 0, 1], true)]] }),
      ],
      tipp: t(r`Der Boden hat den Normalenvektor $\ve{0}{0}{1}$.`, r`El suelo tiene el vector normal $\ve{0}{0}{1}$.`, r`The ground has the normal vector $\ve{0}{0}{1}$.`),
      schritte: [
        s(t('Normalenvektor', 'Vector normal', 'Normal vector'), r`$$\overrightarrow{AB}=\ve{6}{1}{-2}\qquad\overrightarrow{AC}=\ve{-3}{4}{-2}$$`, t(r`Mit $n_1=2$ entstehen zwei Gleichungen:`, r`Con $n_1=2$ salen dos ecuaciones:`, r`With $n_1=2$ you get two equations:`), r`$$\begin{aligned}12+n_2-2n_3&=0\\-6+4n_2-2n_3&=0\end{aligned}$$`, t(r`Ziehe die erste von der zweiten ab: $-18+3n_2=0$, also $n_2=6$ und $n_3=9$.`, r`Resta la primera de la segunda: $-18+3n_2=0$, así que $n_2=6$ y $n_3=9$.`, r`Subtract the first from the second: $-18+3n_2=0$, so $n_2=6$ and $n_3=9$.`), r`$$\vc{n}=\ve{2}{6}{9}$$`),
        s(t('Ebene des Segels', 'Plano del toldo', 'Plane of the sail'), t(r`$A$ einsetzen: $d=9\mal4=36$.`, r`Sustituir $A$: $d=9\mal4=36$.`, r`Substitute $A$: $d=9\mal4=36$.`), r`$$${ebene('E', [2, 6, 9], 36)}$$`),
        s(t('Abstand', 'Distancia', 'Distance'), r`$$|\vc{n}|=\sqrt{2^2+6^2+9^2}=11$$`, r`$$\begin{aligned}&|2\mal0.5+6\mal1+9\mal2-36|\\&=|{-11}|=11\end{aligned}$$`, r`$$\frac{11}{11}=1$$`, t(r`Der Fußpunkt des Lots von $S$ liegt im Dreieck $ABC$. Deshalb ist das auch der Abstand zum Segel selbst.`, r`El pie de la perpendicular desde $S$ está dentro del triángulo $ABC$. Por eso esa es también la distancia al toldo mismo.`, r`The foot of the perpendicular from $S$ lies inside triangle $ABC$. So this is also the distance to the sail itself.`)),
        s(t('Neigung', 'Inclinación', 'Tilt'), r`$$\cos^{-1}\left(\frac{9}{11\mal1}\right)\approx35.1°$$`),
      ] },
    { id: 'ball-und-netz', niveau: 3, punkte: 6, rechner: false,
      titel: t('Trifft der Ball das Netz?', '¿Llega la pelota a la red?', 'Does the ball hit the net?'),
      aufgabe: [t(r`Ein dreieckiges Netz ist zwischen $\pd{A}{1}{1}{5}$, $\pd{B}{5}{1}{3}$ und $\pd{C}{1}{7}{3}$ gespannt. Es liegt in der Ebene $E$. Ein Punkt $X$ von $E$ gehört genau dann zum Netz, wenn $\overrightarrow{AX}=r\mul\overrightarrow{AB}+s\mul\overrightarrow{AC}$ mit $r\ge0$, $s\ge0$ und $r+s\le1$ gilt.`, r`Una red triangular está tendida entre $\pd{A}{1}{1}{5}$, $\pd{B}{5}{1}{3}$ y $\pd{C}{1}{7}{3}$. Está en el plano $E$. Un punto $X$ de $E$ pertenece a la red exactamente cuando $\overrightarrow{AX}=r\mul\overrightarrow{AB}+s\mul\overrightarrow{AC}$ con $r\ge0$, $s\ge0$ y $r+s\le1$.`, r`A triangular net is stretched between $\pd{A}{1}{1}{5}$, $\pd{B}{5}{1}{3}$ and $\pd{C}{1}{7}{3}$. It lies in the plane $E$. A point $X$ of $E$ belongs to the net exactly when $\overrightarrow{AX}=r\mul\overrightarrow{AB}+s\mul\overrightarrow{AC}$ with $r\ge0$, $s\ge0$ and $r+s\le1$.`), r`$$${ebene('E', nNetz, 35)}$$`, t('Ein Ball fliegt fast geradlinig entlang', 'Una pelota vuela casi en línea recta a lo largo de', 'A ball flies almost in a straight line along'), r`$$${gerade('g', ball[0], 't', ball[1])}$$`],
      felder: [
        wahl(t('Welcher Punkt gehört zum Netz?', '¿Qué punto pertenece a la red?', 'Which point belongs to the net?'), netzPunkte.map((x) => `$\\pd{}{${x.join('}{')}}$`), 1, () => { const l = netzPunkte.map(imNetz); return l.filter(Boolean).length === 1 ? l.indexOf(true) : -1; }, { warum: [
          t(r`Dieser Punkt liegt in $E$, aber es ist $r+s=1.5$. Er liegt jenseits der Kante $BC$.`, r`Este punto está en $E$, pero $r+s=1.5$. Queda más allá del borde $BC$.`, r`This point is in $E$, but $r+s=1.5$. It is beyond the edge $BC$.`),
          null,
          t(r`Setze ihn in die Gleichung ein: Er liegt nicht einmal in $E$.`, r`Sustitúyelo en la ecuación: ni siquiera está en $E$.`, r`Substitute it into the equation: it is not even in $E$.`)] }),
        vektor(t(r`Wo trifft die Flugbahn die Ebene $E$?`, r`¿Dónde corta la trayectoria al plano $E$?`, r`Where does the path meet the plane $E$?`), [5, -2, 4], (m) => { const [p, u] = ball, x = m.nullstellen((k) => skalar(nNetz, p.map((y, i) => y + k * u[i])) - 35, -9.7, 9.9)[0]; return p.map((y, i) => Math.round((y + x * u[i]) * 1e6) / 1e6); }, { punkt: true }),
        wahl(t('Trifft der Ball das Netz?', '¿Llega la pelota a la red?', 'Does the ball hit the net?'), [
          t(r`Ja, denn der Punkt liegt in $E$.`, r`Sí, porque el punto está en $E$.`, r`Yes, because the point is in $E$.`), t(r`Ja, denn $r+s\le1$.`, r`Sí, porque $r+s\le1$.`, r`Yes, because $r+s\le1$.`), t(r`Nein, denn $s$ ist negativ.`, r`No, porque $s$ es negativo.`, r`No, because $s$ is negative.`)],
        2, () => { const [x, y] = anteile([5, -2, 4]); return imNetz([5, -2, 4]) ? (x + y <= 1 ? 1 : 0) : y < 0 && x >= 0 && x + y <= 1 ? 2 : -1; }, { warum: [
          t(r`Die Ebene ist unbegrenzt, das Netz ist nur ein Dreieck darin.`, r`El plano no tiene límites; la red es solo un triángulo dentro de él.`, r`The plane has no edges; the net is only a triangle in it.`),
          t(r`$r+s=0.5$ stimmt zwar, aber auch $r$ und $s$ selbst dürfen nicht negativ sein.`, r`Es cierto que $r+s=0.5$, pero tampoco $r$ ni $s$ pueden ser negativos.`, r`It is true that $r+s=0.5$, but $r$ and $s$ themselves must not be negative either.`),
          null] }),
      ],
      tipp: t(r`Die erste Koordinate liefert $r$ allein, die zweite liefert $s$ allein. Mit der dritten machst du die Probe.`, r`La primera coordenada da solo $r$ y la segunda da solo $s$. Con la tercera compruebas.`, r`The first coordinate gives you $r$ alone, the second gives you $s$ alone. Use the third as a check.`),
      schritte: [
        s(t('Kanten des Netzes', 'Bordes de la red', 'Edges of the net'), r`$$\overrightarrow{AB}=\ve{4}{0}{-2}\qquad\overrightarrow{AC}=\ve{0}{6}{-2}$$`),
        s(t('Punkt im Netz', 'Punto en la red', 'Point in the net'), t(r`Für $\pd{X}{2}{2.5}{4}$:`, r`Para $\pd{X}{2}{2.5}{4}$:`, r`For $\pd{X}{2}{2.5}{4}$:`), r`$$\begin{aligned}&0.25\mul\ve{4}{0}{-2}+0.25\mul\ve{0}{6}{-2}\\&=\ve{1}{1.5}{-1}\end{aligned}$$`, t(r`$r=0.25$ und $s=0.25$ erfüllen alle drei Bedingungen.`, r`$r=0.25$ y $s=0.25$ cumplen las tres condiciones.`, r`$r=0.25$ and $s=0.25$ satisfy all three conditions.`)),
        s(t('Flugbahn einsetzen', 'Sustituir la trayectoria', 'Substitute the path'), r`$$\begin{aligned}&3\mul(3+t)+2\mul(2-2t)\\&+6\mul(2+t)\\&=25+5t\end{aligned}$$`, r`$$25+5t=35\RA t=2$$`, r`$$\ve{3}{2}{2}+2\mul\ve{1}{-2}{1}=\ve{5}{-2}{4}$$`),
        s(t('Im Dreieck?', '¿Dentro del triángulo?', 'Inside the triangle?'), r`$$4r=5-1\RA r=1$$`, r`$$6s=-2-1\RA s=-0.5$$`, t(r`$s$ ist negativ. Der Ball fliegt am Netz vorbei.`, r`$s$ es negativo. La pelota pasa al lado de la red.`, r`$s$ is negative. The ball flies past the net.`)),
      ] },
    { id: 'bohrung', niveau: 3, punkte: 5, rechner: false,
      titel: t('Der Bohrer hält rechtzeitig', 'La perforadora se detiene a tiempo', 'The drill stops in time'),
      aufgabe: [t(r`Ein Bohrkopf dringt geradlinig in den Fels vor. Nach $t$ Stunden ist er im Punkt $\vc{x}$, eine Einheit ist ein Meter. Eine Wasserschicht beginnt an der Ebene $E$. Der Bohrkopf soll anhalten, sobald er nur noch $6$ Meter von ihr entfernt ist.`, r`La cabeza de una perforadora avanza en línea recta por la roca. A las $t$ horas está en el punto $\vc{x}$; una unidad es un metro. Una capa de agua empieza en el plano $E$. La cabeza debe detenerse en cuanto esté a solo $6$ metros de ella.`, r`A drill head moves through rock in a straight line. After $t$ hours it is at the point $\vc{x}$; one unit is one metre. A layer of water begins at the plane $E$. The drill head should stop as soon as it is only $6$ metres away from it.`), r`$$\vc{x}=\ve{3}{4}{-1}+t\mul\ve{2}{1}{-4}$$`, r`$$${ebene('E', nWasser, -145)}$$`],
      felder: [
        zahl(t('Nach wie vielen Stunden würde er ohne Halt das Wasser erreichen?', 'Si no se detuviera, ¿a las cuántas horas llegaría al agua?', 'If it did not stop, after how many hours would it reach the water?'), 6, (m) => m.nullstellen((x) => skalar(nWasser, bohrer(x)) + 145, 0.1, 14.9)[0], { fallen: [
          [12, t(r`Das ist der Abstand am Anfang in Metern. Gesucht ist die Zeit.`, r`Esa es la distancia inicial en metros. Se busca el tiempo.`, r`That is the distance at the start in metres. You want the time.`), (m) => m.abstand(bohrer(0), ...dreiPunkte(nWasser, -145))]] }),
        menge(t(r`Die Gleichung „Abstand gleich $6$“ hat zwei Lösungen. $t=$`, r`La ecuación «distancia igual a $6$» tiene dos soluciones. $t=$`, r`The equation “distance equals $6$” has two solutions. $t=$`), [3, 9], (m) => { const e = dreiPunkte(nWasser, -145); return m.nullstellen((x) => m.abstand(bohrer(x), ...e) - 6, 0.1, 14.9); }),
        vektor(t('Wo hält der Bohrkopf an?', '¿Dónde se detiene la cabeza?', 'Where does the drill head stop?'), [9, 7, -13], (m) => { const e = dreiPunkte(nWasser, -145); return bohrer(Math.round(m.nullstellen((x) => m.abstand(bohrer(x), ...e) - 6, 0.1, 14.9)[0] * 1e6) / 1e6); }, { punkt: true, fallen: [
          [[21, 13, -37], t('Das ist die andere Lösung. Dort hätte er die Grenze zum Wasser schon durchbohrt.', 'Esa es la otra solución. Ahí ya habría atravesado el límite del agua.', 'That is the other solution. There it would already have drilled through the boundary of the water.'), () => bohrer(9)]] }),
      ],
      tipp: t(r`Setze den Punkt mit $t$ in $2x_1+10x_2+11x_3+145$ ein. Der Betrag davon, geteilt durch $|\vc{n}|$, ist der Abstand.`, r`Sustituye el punto con $t$ en $2x_1+10x_2+11x_3+145$. Su valor absoluto, dividido entre $|\vc{n}|$, es la distancia.`, r`Substitute the point with $t$ into $2x_1+10x_2+11x_3+145$. Its absolute value divided by $|\vc{n}|$ is the distance.`),
      schritte: [
        s(t('Einsetzen', 'Sustituir', 'Substitute'), r`$$\begin{aligned}&2\mul(3+2t)+10\mul(4+t)\\&+11\mul(-1-4t)+145\\&=180-30t\end{aligned}$$`, r`$$180-30t=0\RA t=6$$`),
        s(t('Abstand als Term', 'La distancia como expresión', 'Distance as an expression'), r`$$|\vc{n}|=\sqrt{2^2+10^2+11^2}=15$$`, r`$$\frac{|180-30t|}{15}=|12-2t|$$`),
        s(t(r`Abstand $6$`, r`Distancia $6$`, r`Distance $6$`), r`$$12-2t=6\RA t=3$$`, r`$$12-2t=-6\RA t=9$$`),
        s(t('Welche Lösung passt?', '¿Qué solución vale?', 'Which solution fits?'), t(r`Nach $6$ Stunden wäre das Wasser erreicht. $t=9$ liegt danach und kommt nicht infrage. Der Bohrkopf hält nach $3$ Stunden:`, r`A las $6$ horas llegaría al agua. $t=9$ es posterior y queda descartado. La cabeza se detiene a las $3$ horas:`, r`After $6$ hours it would reach the water. $t=9$ is later than that and is ruled out. The drill head stops after $3$ hours:`), r`$$\ve{3}{4}{-1}+3\mul\ve{2}{1}{-4}=\ve{9}{7}{-13}$$`),
      ] },
  ],
};
