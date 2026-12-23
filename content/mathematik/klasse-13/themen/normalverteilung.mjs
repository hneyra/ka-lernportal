import { t, r, s, zahl, wahl, phi } from '../../../helfer.mjs';

/** Dichte zu μ und σ, für die Bilder */
const glocke = (mu, sigma) => (x) => Math.exp(-(((x - mu) / sigma) ** 2) / 2) / (sigma * Math.sqrt(2 * Math.PI));
const nur = (l) => (l.filter(Boolean).length === 1 ? l.indexOf(true) : -1);
const stellen = [0.5, 1, 1.5, 2, 2.5, 3];
const INF = Infinity;

export default {
  id: 'normalverteilung', reihe: 60, bereich: 'stochastik', farbe: 'petrol', vorher: ['klasse-11/erwartungswert', 'klasse-12/stammfunktion', 'klasse-12/binomialverteilung'],
  slug: t('normalverteilung', 'distribucion-normal', 'normal-distribution'),
  titel: t('Normalverteilung', 'Distribución normal', 'Normal distribution'),
  kurz: t(
    'Die Glockenkurve lesen, z-Werte bilden, Wahrscheinlichkeiten und Grenzen berechnen.',
    'Leer la campana de Gauss, hallar valores z y calcular probabilidades y límites.',
    'Reading the bell curve, finding z-values, calculating probabilities and limits.',
  ),
  suche: t(
    'Gauß Glockenkurve Gaußkurve Dichte Dichtefunktion Erwartungswert Standardabweichung Sigma-Regeln z-Wert standardisieren Phi Standardnormalverteilung stetig Tabelle Quantil',
    'Gauss campana densidad función de densidad media valor esperado desviación estándar típica reglas sigma valor z tipificar estandarizar Phi normal estándar continua tabla percentil cuantil',
    'Gaussian bell curve density probability density function mean standard deviation empirical rule z-score standardise Phi standard normal continuous table percentile quantile',
  ),
  merke: [
    { titel: t('Die Glockenkurve', 'La campana', 'The bell curve'), text: [
      t(r`$\mu$ sagt, wo die Mitte ist: Dort liegt der höchste Punkt. $\sigma$ sagt, wie breit die Glocke ist: Bei $\mu-\sigma$ und $\mu+\sigma$ liegen die Wendepunkte.`, r`$\mu$ indica dónde está el centro: ahí está el punto más alto. $\sigma$ indica qué tan ancha es la campana: en $\mu-\sigma$ y $\mu+\sigma$ están los puntos de inflexión.`, r`$\mu$ tells you where the middle is: that is where the highest point lies. $\sigma$ tells you how wide the bell is: the points of inflection are at $\mu-\sigma$ and $\mu+\sigma$.`),
      t('Eine Wahrscheinlichkeit ist ein Stück Fläche unter der Kurve. Eine breitere Glocke ist deshalb auch flacher, denn die ganze Fläche muss immer 1 bleiben.', 'Una probabilidad es un trozo del área bajo la curva. Por eso una campana más ancha también es más baja: el área total siempre tiene que ser 1.', 'A probability is a piece of the area under the curve. So a wider bell is also flatter, because the whole area must always stay 1.'),
    ] },
    { titel: t('Der z-Wert', 'El valor z', 'The z-value'), text: [
      r`$$z=\frac{x-\mu}{\sigma}$$`,
      t(r`So misst du den Abstand zur Mitte in Schritten der Länge $\sigma$. Ein negatives $z$ heißt: $x$ liegt links von der Mitte.`, r`Así mides la distancia al centro en pasos de longitud $\sigma$. Un $z$ negativo significa que $x$ está a la izquierda del centro.`, r`This measures the distance from the middle in steps of length $\sigma$. A negative $z$ means that $x$ is to the left of the middle.`),
    ] },
    { titel: t('Fläche links von z', 'Área a la izquierda de z', 'Area to the left of z'), text: [
      r`$$\Phi(0)=0.5$$`,
      ...[0, 3].map((i) => ({ tabelle: [['$z$', ...stellen.slice(i, i + 3).map((z) => `$${z}$`)], [r`$\Phi(z)$`, ...stellen.slice(i, i + 3).map((z) => `$${phi(z)}$`)]] })),
      t('Rechts davon:', 'A la derecha:', 'To the right:'), r`$$P(X>x)=1-\Phi(z)$$`,
      t('Zwischen zwei Grenzen:', 'Entre dos límites:', 'Between two limits:'), r`$$P(a<X<b)=\Phi(z_b)-\Phi(z_a)$$`,
      t('Links der Mitte hilft die Symmetrie:', 'A la izquierda del centro ayuda la simetría:', 'To the left of the middle, symmetry helps:'), r`$$\Phi(-z)=1-\Phi(z)$$`,
    ] },
    { titel: t('Sigma-Regeln', 'Reglas sigma', 'Sigma rules'), text: [
      t(r`Im Abstand von höchstens $1\sigma$, $2\sigma$ und $3\sigma$ von der Mitte liegen etwa $\pz{68.3}$, $\pz{95.4}$ und $\pz{99.7}$ der Werte.`, r`A una distancia de hasta $1\sigma$, $2\sigma$ y $3\sigma$ del centro está aproximadamente el $\pz{68.3}$, el $\pz{95.4}$ y el $\pz{99.7}$ de los valores.`, r`About $\pz{68.3}$, $\pz{95.4}$ and $\pz{99.7}$ of the values lie within $1\sigma$, $2\sigma$ and $3\sigma$ of the middle.`),
      t(r`Über einem einzelnen Wert steht keine Fläche. Deshalb ist es hier egal, ob du $<$ oder $\le$ schreibst.`, r`Sobre un solo valor no hay área. Por eso aquí da igual escribir $<$ o $\le$.`, r`There is no area above a single value. So here it makes no difference whether you write $<$ or $\le$.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Ein Automat füllt Kaffeebecher. Die Menge $X$ in Millilitern ist normalverteilt mit $\mu=200$ und $\sigma=4$. Wie wahrscheinlich sind weniger als $195$ ml? Und wie wahrscheinlich sind $196$ bis $206$ ml?`, r`Una máquina llena vasos de café. La cantidad $X$ en mililitros sigue una distribución normal con $\mu=200$ y $\sigma=4$. ¿Qué probabilidad hay de que salgan menos de $195$ ml? ¿Y entre $196$ y $206$ ml?`, r`A machine fills coffee cups. The amount $X$ in millilitres is normally distributed with $\mu=200$ and $\sigma=4$. How likely is it to get less than $195$ ml? And between $196$ and $206$ ml?`)],
    schritte: [
      s(t('Erste Grenze umrechnen', 'Convertir el primer límite', 'Convert the first limit'), r`$$z=\frac{195-200}{4}=-1.25$$`),
      s(t('Fläche links', 'Área a la izquierda', 'Area to the left'), r`$$\begin{aligned}P(X<195)&=\Phi(-1.25)\\&=1-\Phi(1.25)\\&\approx0.1056\end{aligned}$$`),
      s(t('Zwei Grenzen umrechnen', 'Convertir los dos límites', 'Convert both limits'), r`$$\frac{196-200}{4}=-1$$`, r`$$\frac{206-200}{4}=1.5$$`),
      s(t('Flächen abziehen', 'Restar áreas', 'Subtract the areas'), r`$$\begin{aligned}&\Phi(1.5)-\Phi(-1)\\&\approx0.9332-0.1587\\&=0.7745\end{aligned}$$`),
    ],
    bild: {
      plot: { x: [186, 214], y: [0, 0.11], sx: 4, sy: 0.02, breit: true, achsen: ['x', ''], flaechen: [{ f: glocke(200, 4), von: 186, bis: 195, stil: 'sek' }, { f: glocke(200, 4), von: 196, bis: 206 }], kurven: [{ f: glocke(200, 4) }] },
      alt: t('Glockenkurve mit höchstem Punkt bei 200. Links von 195 und zwischen 196 und 206 ist die Fläche gefärbt.', 'Campana con el punto más alto en 200. El área está coloreada a la izquierda de 195 y entre 196 y 206.', 'Bell curve with its highest point at 200. The area is shaded to the left of 195 and between 196 and 206.'),
    },
    antwort: t(r`Weniger als $195$ ml kommen in etwa $\pz{10.6}$ der Fälle vor, $196$ bis $206$ ml in etwa $\pz{77.5}$.`, r`Salen menos de $195$ ml en un $\pz{10.6}$ de los casos, aproximadamente, y entre $196$ y $206$ ml en un $\pz{77.5}$.`, r`Less than $195$ ml happens in about $\pz{10.6}$ of cases, and $196$ to $206$ ml in about $\pz{77.5}$.`),
  },
  fehler: [
    { titel: t('Höhe statt Fläche', 'Altura en vez de área', 'Height instead of area'), text: [t('Die Höhe der Kurve an einer Stelle ist keine Wahrscheinlichkeit. Bei sehr kleinem σ kann sie sogar größer als 1 sein.', 'La altura de la curva en un punto no es una probabilidad. Si σ es muy pequeña, puede ser incluso mayor que 1.', 'The height of the curve at one place is not a probability. If σ is very small it can even be greater than 1.')] },
    { titel: t('Falsche Seite', 'El lado equivocado', 'The wrong side'), text: [t(r`$\Phi(z)$ ist immer die Fläche **links**. Ist „mehr als“ gefragt, musst du sie von $1$ abziehen. Eine Skizze zeigt sofort, ob das Ergebnis passt.`, r`$\Phi(z)$ es siempre el área a la **izquierda**. Si se pregunta por «más de», hay que restarla de $1$. Un dibujo muestra enseguida si el resultado tiene sentido.`, r`$\Phi(z)$ is always the area to the **left**. If the question says “more than”, you must subtract it from $1$. A sketch shows at once whether the result makes sense.`)] },
    { titel: t('Varianz statt Standardabweichung', 'Varianza en vez de desviación estándar', 'Variance instead of standard deviation'), text: [t(r`In der Formel für $z$ steht $\sigma$, nicht $\sigma^2$. Ist die Varianz gegeben, ziehe zuerst die Wurzel.`, r`En la fórmula de $z$ va $\sigma$, no $\sigma^2$. Si te dan la varianza, saca primero la raíz.`, r`The formula for $z$ uses $\sigma$, not $\sigma^2$. If you are given the variance, take the square root first.`)] },
  ],
  aufgaben: [
    { id: 'zwei-glocken', niveau: 1, punkte: 4, rechner: false,
      titel: t('Zwei Glocken in einem Bild', 'Dos campanas en una figura', 'Two bells in one picture'),
      aufgabe: [t(r`Das Bild zeigt die Glockenkurven $A$ und $B$. Alle Kennzahlen sind ganz.`, r`La figura muestra las campanas $A$ y $B$. Todos los parámetros son números enteros.`, r`The picture shows the bell curves $A$ and $B$. All parameters are whole numbers.`),
        { plot: { x: [0, 14], y: [0, 0.45], sx: 1, sy: 0.1, breit: true, achsen: ['x', ''], kurven: [{ f: glocke(4, 1), n: 'A', nx: 4.8, ny: -4 }, { f: glocke(8, 2), stil: 'sek', n: 'B', nx: 9, ny: -6 }], punkte: [{ x: 3, y: glocke(4, 1)(3) }, { x: 5, y: glocke(4, 1)(5) }] }, alt: t('Kurve A: schmal, Gipfel bei 4, Wendepunkte bei 3 und 5 markiert. Kurve B: breiter und flacher, Gipfel bei 8.', 'Curva A: estrecha, pico en 4, puntos de inflexión marcados en 3 y 5. Curva B: más ancha y baja, pico en 8.', 'Curve A: narrow, peak at 4, points of inflection marked at 3 and 5. Curve B: wider and flatter, peak at 8.') }],
      felder: [
        zahl(t(r`$\mu$ von Kurve $B$`, r`$\mu$ de la curva $B$`, r`$\mu$ of curve $B$`), 8, (m) => m.maxStelle(glocke(8, 2), 0, 14), { tol: 0.001 }),
        zahl(t(r`$\sigma$ von Kurve $A$. Die beiden Punkte sind Wendepunkte.`, r`$\sigma$ de la curva $A$. Los dos puntos son puntos de inflexión.`, r`$\sigma$ of curve $A$. The two dots are points of inflection.`), 1, (m) => { const [a, b] = m.nullstellen(m.d(m.d(glocke(4, 1))), 2, 6); return Math.round(((b - a) / 2) * 1e4) / 1e4; }, { fallen: [
          [2, t(r`Das ist der Abstand der Wendepunkte voneinander. $\sigma$ ist der Abstand zur Mitte.`, r`Esa es la distancia entre los puntos de inflexión. $\sigma$ es la distancia al centro.`, r`That is the distance between the points of inflection. $\sigma$ is the distance to the middle.`), () => 5 - 3]] }),
        wahl(t(r`Bei welcher Zufallsgröße ist ein Abstand von mehr als $2$ zu $\mu$ wahrscheinlicher?`, r`¿En qué variable es más probable alejarse más de $2$ de $\mu$?`, r`For which random variable is a distance of more than $2$ from $\mu$ more likely?`), [t(r`bei $A$`, r`en $A$`, r`for $A$`), t(r`bei $B$`, r`en $B$`, r`for $B$`), t('bei beiden gleich', 'es igual en las dos', 'the same for both')], 1, (m) => { const w = [[4, 1], [8, 2]].map(([a, b]) => 1 - m.normal(a, b, a - 2, a + 2)); return w[0] > w[1] ? 0 : w[1] > w[0] ? 1 : 2; }, { warum: [
          t(r`$A$ ist schmal: Fast die ganze Fläche liegt nah bei der Mitte.`, r`$A$ es estrecha: casi toda el área está cerca del centro.`, r`$A$ is narrow: almost all of its area is close to the middle.`),
          null,
          t(r`Der Abstand $2$ sind bei $A$ zwei Schritte $\sigma$, bei $B$ nur einer.`, r`La distancia $2$ son dos pasos $\sigma$ en $A$, pero solo uno en $B$.`, r`A distance of $2$ is two steps of $\sigma$ for $A$ but only one for $B$.`)] }),
      ],
      tipp: t('Suche den höchsten Punkt und miss von dort bis zum Wendepunkt.', 'Busca el punto más alto y mide desde ahí hasta el punto de inflexión.', 'Find the highest point and measure from there to the point of inflection.'),
      schritte: [
        s(t('Mitte ablesen', 'Leer el centro', 'Read off the middle'), t(r`Der Gipfel von $B$ liegt bei $8$, also ist $\mu=8$.`, r`El pico de $B$ está en $8$, así que $\mu=8$.`, r`The peak of $B$ is at $8$, so $\mu=8$.`)),
        s(t('Breite ablesen', 'Leer el ancho', 'Read off the width'), t(r`Bei $A$ liegt der Gipfel bei $4$ und ein Wendepunkt bei $5$:`, r`En $A$ el pico está en $4$ y un punto de inflexión en $5$:`, r`For $A$ the peak is at $4$ and a point of inflection at $5$:`), r`$$\sigma=5-4=1$$`),
        s(t('Vergleichen', 'Comparar', 'Compare'), t(r`$B$ ist breiter. Mehr Fläche liegt weit von der Mitte entfernt. Bei $B$ ist $\sigma=2$, also liegen etwa $\pz{31.7}$ der Werte weiter als $2$ von $\mu$ weg. Bei $A$ sind es nur etwa $\pz{4.6}$.`, r`$B$ es más ancha. Hay más área lejos del centro. En $B$, $\sigma=2$, así que un $\pz{31.7}$ de los valores, aproximadamente, está a más de $2$ de $\mu$. En $A$ es solo un $\pz{4.6}$.`, r`$B$ is wider. More of its area is far from the middle. For $B$, $\sigma=2$, so about $\pz{31.7}$ of the values are more than $2$ away from $\mu$. For $A$ it is only about $\pz{4.6}$.`)),
      ] },
    { id: 'kerzen', niveau: 1, punkte: 4, rechner: false,
      titel: t('Wie lange brennt eine Kerze?', '¿Cuánto dura una vela?', 'How long does a candle burn?'),
      aufgabe: [t(r`Die Brenndauer einer Kerzensorte ist normalverteilt mit $\mu=30$ Stunden und $\sigma=2$ Stunden. Nutze die Sigma-Regeln, ohne Rechner.`, r`La duración de un tipo de vela sigue una distribución normal con $\mu=30$ horas y $\sigma=2$ horas. Usa las reglas sigma, sin calculadora.`, r`The burning time of a type of candle is normally distributed with $\mu=30$ hours and $\sigma=2$ hours. Use the sigma rules, without a calculator.`)],
      felder: [
        zahl(t(r`Wie viel Prozent brennen zwischen $26$ und $34$ Stunden?`, r`¿Qué porcentaje dura entre $26$ y $34$ horas?`, r`What percentage burn for between $26$ and $34$ hours?`), 95.4, (m) => 100 * m.normal(30, 2, 26, 34), { tol: 0.5, fallen: [
          [68.3, t(r`$26$ und $34$ liegen zwei Schritte $\sigma$ von der Mitte entfernt, nicht einen.`, r`$26$ y $34$ están a dos pasos $\sigma$ del centro, no a uno.`, r`$26$ and $34$ are two steps of $\sigma$ from the middle, not one.`), (m) => 100 * m.normal(30, 2, 28, 32)]] }),
        zahl(t(r`Wie viel Prozent brennen kürzer als $28$ Stunden (eine Nachkommastelle)?`, r`¿Qué porcentaje dura menos de $28$ horas (un decimal)?`, r`What percentage burn for less than $28$ hours (one decimal place)?`), 15.9, (m) => 100 * m.normal(30, 2, -INF, 28), { tol: 0.2, fallen: [
          [31.7, t('Das ist die Fläche auf beiden Seiten zusammen.', 'Esa es el área de los dos lados juntos.', 'That is the area on both sides together.'), (m) => 100 * (1 - m.normal(30, 2, 28, 32))]] }),
        zahl(t(r`Etwa $\pz{99.7}$ der Kerzen brennen zwischen $a$ und $36$ Stunden. $a=$`, r`Aproximadamente el $\pz{99.7}$ de las velas dura entre $a$ y $36$ horas. $a=$`, r`About $\pz{99.7}$ of the candles burn for between $a$ and $36$ hours. $a=$`), 24, (m) => Math.round(m.nullstellen((a) => m.normal(30, 2, a, 36) - 0.9973, 20, 27)[0] * 100) / 100, { tol: 0.02 }),
      ],
      tipp: t(r`Zähle, wie viele Schritte der Länge $2$ die Grenze von $30$ entfernt ist. Die Glocke ist symmetrisch.`, r`Cuenta a cuántos pasos de longitud $2$ está el límite de $30$. La campana es simétrica.`, r`Count how many steps of length $2$ the limit is away from $30$. The bell is symmetrical.`),
      schritte: [
        s(t('Zwei Schritte', 'Dos pasos', 'Two steps'), r`$$30-2\mal2=26$$`, r`$$30+2\mal2=34$$`, t(r`Das sind etwa $\pz{95.4}$.`, r`Es el $\pz{95.4}$, aproximadamente.`, r`That is about $\pz{95.4}$.`)),
        s(t('Nur eine Seite', 'Un solo lado', 'Only one side'), t(r`Zwischen $28$ und $32$ liegen $\pz{68.3}$. Außerhalb bleiben $\pz{31.7}$, auf jeder Seite die Hälfte:`, r`Entre $28$ y $32$ está el $\pz{68.3}$. Fuera queda el $\pz{31.7}$, la mitad a cada lado:`, r`Between $28$ and $32$ there are $\pz{68.3}$. Outside there are $\pz{31.7}$, half on each side:`), r`$$\frac{31.7}{2}\approx15.9$$`),
        s(t('Drei Schritte', 'Tres pasos', 'Three steps'), r`$$30+3\mal2=36$$`, r`$$a=30-3\mal2=24$$`),
      ] },
    { id: 'sprung-und-lauf', niveau: 2, punkte: 4, rechner: false,
      titel: t('Springen oder laufen?', '¿Salto o carrera?', 'Jumping or running?'),
      aufgabe: [t(r`Beim Sportfest springt Mika $4.6$ m weit und läuft $75$ m in $11.1$ s. In Mikas Altersgruppe sind beide Ergebnisse normalverteilt. Weitsprung: $\mu=4.2$ m, $\sigma=0.25$ m. Lauf: $\mu=12$ s, $\sigma=0.5$ s.`, r`En una competencia escolar, Mika salta $4.6$ m y corre $75$ m en $11.1$ s. En su grupo de edad, los dos resultados siguen una distribución normal. Salto: $\mu=4.2$ m, $\sigma=0.25$ m. Carrera: $\mu=12$ s, $\sigma=0.5$ s.`, r`At a school sports day Mika jumps $4.6$ m and runs $75$ m in $11.1$ s. In Mika's age group both results are normally distributed. Long jump: $\mu=4.2$ m, $\sigma=0.25$ m. Run: $\mu=12$ s, $\sigma=0.5$ s.`)],
      felder: [
        zahl(t(r`$z$-Wert des Sprungs`, r`Valor $z$ del salto`, r`$z$-value of the jump`), 1.6, (m) => Math.round(m.quantil(m.normal(4.2, 0.25, -INF, 4.6)) * 1e6) / 1e6, { fallen: [
          [0.4, t(r`Das ist der Abstand in Metern. Teile noch durch $\sigma$.`, r`Esa es la distancia en metros. Falta dividir entre $\sigma$.`, r`That is the distance in metres. Divide by $\sigma$.`), () => 4.6 - 4.2]] }),
        zahl(t(r`$z$-Wert des Laufs`, r`Valor $z$ de la carrera`, r`$z$-value of the run`), -1.8, (m) => Math.round(m.quantil(m.normal(12, 0.5, -INF, 11.1)) * 1e6) / 1e6, { fallen: [
          [1.8, t(r`Rechne $x-\mu$, nicht $\mu-x$. Das Vorzeichen zeigt, auf welcher Seite der Wert liegt.`, r`Calcula $x-\mu$, no $\mu-x$. El signo indica de qué lado está el valor.`, r`Work out $x-\mu$, not $\mu-x$. The sign shows on which side the value lies.`), () => (12 - 11.1) / 0.5]] }),
        wahl(t('Welche Leistung ist im Vergleich zur Gruppe besser?', '¿Qué marca es mejor en comparación con el grupo?', 'Which performance is better compared with the group?'), [t('der Sprung', 'el salto', 'the jump'), t('der Lauf', 'la carrera', 'the run'), t('beide gleich', 'son iguales', 'both the same')], 1, (m) => { const a = m.normal(4.2, 0.25, 4.6, INF), b = m.normal(12, 0.5, -INF, 11.1); return a < b ? 0 : b < a ? 1 : 2; }, { warum: [
          t(r`Beim Laufen ist eine kleine Zeit gut. $z=-1.8$ heißt: weit auf der schnellen Seite.`, r`En una carrera, un tiempo pequeño es bueno. $z=-1.8$ significa muy del lado rápido.`, r`In a race a small time is good. $z=-1.8$ means far on the fast side.`),
          null,
          t(r`Vergleiche die Abstände zur Mitte: $1.6$ und $1.8$.`, r`Compara las distancias al centro: $1.6$ y $1.8$.`, r`Compare the distances from the middle: $1.6$ and $1.8$.`)] }),
      ],
      tipp: t('Beim Sprung sind große Werte gut, beim Lauf kleine.', 'En el salto son buenos los valores grandes; en la carrera, los pequeños.', 'For the jump large values are good, for the run small ones.'),
      schritte: [
        s(t('Sprung', 'Salto', 'Jump'), r`$$z=\frac{4.6-4.2}{0.25}=1.6$$`),
        s(t('Lauf', 'Carrera', 'Run'), r`$$z=\frac{11.1-12}{0.5}=-1.8$$`),
        s(t('Deuten', 'Interpretar', 'Interpret'), t(r`Weiter springen etwa $\pz{5.5}$ der Gruppe, schneller laufen nur etwa $\pz{3.6}$. Der Lauf ist die bessere Leistung.`, r`Salta más lejos un $\pz{5.5}$ del grupo, aproximadamente; corre más rápido solo un $\pz{3.6}$. La carrera es la mejor marca.`, r`About $\pz{5.5}$ of the group jump further, but only about $\pz{3.6}$ run faster. The run is the better performance.`), r`$$1-\Phi(1.6)\approx0.0548$$`, r`$$\Phi(-1.8)\approx0.0359$$`),
      ] },
    { id: 'puenktlich-ankommen', niveau: 2, punkte: 6, rechner: true,
      titel: t('Wann muss ich losfahren?', '¿A qué hora salgo?', 'When do I have to leave?'),
      aufgabe: [t(r`Mit dem Rad brauchst du zur Schule im Mittel $\mu=24$ Minuten. Die Zeit ist normalverteilt mit $\sigma=3$ Minuten. Der Unterricht beginnt um $8$ Uhr.`, r`En bicicleta tardas en llegar a la escuela $\mu=24$ minutos en promedio. El tiempo sigue una distribución normal con $\sigma=3$ minutos. Las clases empiezan a las $8$.`, r`By bike it takes you $\mu=24$ minutes on average to get to school. The time is normally distributed with $\sigma=3$ minutes. Lessons start at $8$ o'clock.`)],
      felder: [
        zahl(t(r`Du planst $26$ Minuten ein. Wie wahrscheinlich kommst du zu spät (drei Nachkommastellen)?`, r`Calculas $26$ minutos para el viaje. ¿Qué probabilidad hay de llegar tarde (tres decimales)?`, r`You allow $26$ minutes. How likely are you to be late (three decimal places)?`), 0.252, (m) => m.normal(24, 3, 26, INF), { tol: 0.003, fallen: [
          [0.748, t('Das ist die Wahrscheinlichkeit, pünktlich zu sein.', 'Esa es la probabilidad de llegar a tiempo.', 'That is the probability of being on time.'), (m) => m.normal(24, 3, -INF, 26)]] }),
        zahl(t(r`Du willst in $\pz{95}$ der Fälle pünktlich sein. Zu welchem $z$ gehört das (zwei Nachkommastellen)?`, r`Quieres llegar a tiempo en el $\pz{95}$ de los casos. ¿Qué $z$ corresponde (dos decimales)?`, r`You want to be on time in $\pz{95}$ of cases. Which $z$ does this belong to (two decimal places)?`), 1.64, (m) => m.quantil(0.95), { tol: 0.011 }),
        zahl(t('Wie viele Minuten musst du dafür einplanen (eine Nachkommastelle)?', '¿Cuántos minutos debes calcular entonces (un decimal)?', 'How many minutes must you allow for that (one decimal place)?'), 28.9, (m) => m.nullstellen((x) => m.normal(24, 3, -INF, x) - 0.95, 20.1, 35)[0], { tol: 0.11, fallen: [
          [19.1, t('So viele Minuten reichen nur in 5 von 100 Fällen. Du musst mehr als die mittlere Zeit einplanen.', 'Con esos minutos llegas a tiempo solo en 5 de cada 100 casos. Debes calcular más que el tiempo medio.', 'That many minutes are enough in only 5 out of 100 cases. You must allow more than the average time.'), (m) => 24 - 3 * m.quantil(0.95)]] }),
      ],
      tipp: t(r`Beim zweiten Teil läuft die Rechnung rückwärts: Zur Fläche $0.95$ suchst du zuerst $z$ und dann $x$.`, r`En la segunda parte el cálculo va al revés: con el área $0.95$ buscas primero $z$ y luego $x$.`, r`In the second part the calculation runs backwards: from the area $0.95$ you first find $z$ and then $x$.`),
      schritte: [
        s(t('Zu spät', 'Llegar tarde', 'Being late'), r`$$z=\frac{26-24}{3}\approx0.67$$`, r`$$\begin{aligned}P(X>26)&=1-\Phi\left(\frac23\right)\\&\approx0.252\end{aligned}$$`),
        s(t(r`Von der Fläche zu $z$`, r`Del área a $z$`, r`From the area to $z$`), r`$$\Phi^{-1}(0.95)\approx1.64$$`, t('Auf dem Rechner heißt die Taste zum Beispiel InvN. In einer Tabelle suchst du 0.95 im Inneren.', 'En la calculadora, la función se llama por ejemplo InvN. En una tabla, busca 0.95 en el interior.', 'On a calculator the function is called InvN, for example. In a table you look for 0.95 inside the table.')),
        s(t(r`Von $z$ zu den Minuten`, r`De $z$ a los minutos`, r`From $z$ to minutes`), r`$$x=\mu+z\mul\sigma$$`, r`$$24+1.645\mal3\approx28.9$$`, t(r`Mit $29$ Minuten bist du auf der sicheren Seite.`, r`Con $29$ minutos vas sobre seguro.`, r`With $29$ minutes you are on the safe side.`)),
      ] },
    { id: 'saftflaschen', niveau: 3, punkte: 7, rechner: true,
      titel: t('Zu wenig Saft in der Flasche', 'Muy poco jugo en la botella', 'Too little juice in the bottle'),
      aufgabe: [t(r`Auf den Flaschen steht $500$ ml. Die Füllmenge ist normalverteilt. Höchstens $\pz{2}$ der Flaschen dürfen weniger enthalten.`, r`En las botellas dice $500$ ml. El contenido sigue una distribución normal. Como máximo el $\pz{2}$ de las botellas puede tener menos.`, r`The bottles say $500$ ml. The amount in a bottle is normally distributed. At most $\pz{2}$ of the bottles may contain less.`)],
      felder: [
        zahl(t(r`Welches $z$ gehört zur Grenze von $\pz{2}$ (zwei Nachkommastellen)?`, r`¿Qué $z$ corresponde al límite del $\pz{2}$ (dos decimales)?`, r`Which $z$ belongs to the limit of $\pz{2}$ (two decimal places)?`), -2.05, (m) => m.quantil(0.02), { tol: 0.011, fallen: [
          [2.05, t(r`Links liegen nur $\pz{2}$ der Fläche. Die Grenze liegt also links von der Mitte.`, r`A la izquierda hay solo un $\pz{2}$ del área. El límite está entonces a la izquierda del centro.`, r`Only $\pz{2}$ of the area is on the left. So the limit is to the left of the middle.`), (m) => m.quantil(0.98)]] }),
        zahl(t(r`Die Maschine füllt im Mittel $506$ ml ein. Wie groß darf $\sigma$ höchstens sein (zwei Nachkommastellen)?`, r`La máquina llena $506$ ml en promedio. ¿Cuánto puede valer $\sigma$ como máximo (dos decimales)?`, r`On average the machine fills in $506$ ml. How large may $\sigma$ be at most (two decimal places)?`), 2.92, (m) => m.nullstellen((x) => m.normal(506, x, -INF, 500) - 0.02, 1.03, 9)[0], { tol: 0.015 }),
        zahl(t(r`Eine ältere Maschine hat $\sigma=4$ ml. Auf welchen Mittelwert muss man sie mindestens einstellen (eine Nachkommastelle)?`, r`Una máquina más vieja tiene $\sigma=4$ ml. ¿A qué media hay que ajustarla como mínimo (un decimal)?`, r`An older machine has $\sigma=4$ ml. To what mean must it be set at least (one decimal place)?`), 508.2, (m) => m.nullstellen((mu) => m.normal(mu, 4, -INF, 500) - 0.02, 500.3, 520)[0], { tol: 0.11, fallen: [
          [491.8, t(r`Dann enthielten fast alle Flaschen zu wenig. $\mu$ muss über $500$ liegen.`, r`Entonces casi todas las botellas tendrían muy poco. $\mu$ debe ser mayor que $500$.`, r`Then almost all bottles would contain too little. $\mu$ must be greater than $500$.`), (m) => 500 + 4 * m.quantil(0.02)]] }),
      ],
      tipp: t(r`Setze $x=500$ und das bekannte $z$ in $z=\frac{x-\mu}{\sigma}$ ein und löse nach der unbekannten Größe auf.`, r`Sustituye $x=500$ y el valor $z$ conocido en $z=\frac{x-\mu}{\sigma}$ y despeja la incógnita.`, r`Substitute $x=500$ and the known $z$ into $z=\frac{x-\mu}{\sigma}$ and solve for the unknown.`),
      schritte: [
        s(t('Grenze als z-Wert', 'El límite como valor z', 'The limit as a z-value'), r`$$\Phi^{-1}(0.02)\approx-2.05$$`),
        s(t('Größtes erlaubtes σ', 'Mayor σ permitida', 'Largest σ allowed'), t(r`Mit dem genaueren Wert $-2.054$:`, r`Con el valor más preciso $-2.054$:`, r`With the more accurate value $-2.054$:`), r`$$\frac{500-506}{\sigma}=-2.054$$`, r`$$\sigma=\frac{6}{2.054}\approx2.92$$`, t(r`Ein kleineres $\sigma$ ist noch besser, denn dann liegen die Werte enger zusammen.`, r`Una $\sigma$ menor es todavía mejor, porque los valores quedan más juntos.`, r`A smaller $\sigma$ is even better, because then the values are closer together.`)),
        s(t('Mittelwert verschieben', 'Mover la media', 'Shift the mean'), r`$$\frac{500-\mu}{4}=-2.054$$`, r`$$\mu=500+4\mal2.054\approx508.2$$`, t(r`Mit mehr Stellen sind es $508.215$. Wer die $\pz{2}$ sicher einhalten will, rundet auf und stellt $508.3$ ml ein.`, r`Con más decimales son $508.215$. Para no pasar con seguridad del $\pz{2}$, se redondea hacia arriba y se ajusta a $508.3$ ml.`, r`With more digits it is $508.215$. To be sure of staying within the $\pz{2}$, round up and set it to $508.3$ ml.`)),
      ] },
  ],
};
