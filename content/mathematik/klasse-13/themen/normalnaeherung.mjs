import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const nur = (l) => (l.filter(Boolean).length === 1 ? l.indexOf(true) : -1);
const sigma = (n, p) => Math.sqrt(n * p * (1 - p));
/** Summe der Trefferwahrscheinlichkeiten von a bis b, Versuch für Versuch aufgebaut */
const genau = (m, n, p, a, b) => m.kette(n, p).slice(a, b + 1).reduce((x, y) => x + y, 0);
const INF = Infinity;
const faelle = [[40, 0.1], [100, 0.05], [60, 0.5], [30, 0.5]];

export default {
  id: 'normalnaeherung', reihe: 70, bereich: 'stochastik', farbe: 'ocker', vorher: ['normalverteilung', 'klasse-12/binomialverteilung'],
  slug: t('naeherung-der-binomialverteilung', 'aproximacion-de-la-binomial', 'approximating-the-binomial'),
  titel: t('Binomialverteilung annähern', 'Aproximar la distribución binomial', 'Approximating the binomial distribution'),
  kurz: t(
    'Viele Säulen durch eine Glockenkurve ersetzen: wann das erlaubt ist und warum man die Grenzen um 0.5 verschiebt.',
    'Sustituir muchas barras por una campana: cuándo se puede y por qué los límites se mueven 0.5.',
    'Replacing many bars by a bell curve: when this is allowed and why the limits move by 0.5.',
  ),
  suche: t(
    'Näherung Approximation Moivre Laplace Laplace-Bedingung Faustregel Stetigkeitskorrektur Binomialverteilung großes n Normalverteilung Histogramm',
    'aproximación normal Moivre Laplace condición de Laplace regla práctica corrección de continuidad binomial n grande histograma',
    'normal approximation de Moivre Laplace condition rule of thumb continuity correction binomial large n histogram',
  ),
  merke: [
    { titel: t('Die passende Glocke', 'La campana adecuada', 'The matching bell'), text: [
      t(r`Zähle Treffer bei $n$ Versuchen mit der Trefferwahrscheinlichkeit $p$. Nimm für die Glockenkurve dieselbe Mitte und dieselbe Streuung:`, r`Cuenta los éxitos en $n$ intentos con probabilidad de éxito $p$. Para la campana, toma el mismo centro y la misma dispersión:`, r`Count the successes in $n$ trials with success probability $p$. For the bell curve take the same middle and the same spread:`),
      r`$$\mu=n\mul p$$`, r`$$\sigma=\sqrt{n\mul p\mul(1-p)}$$`,
    ] },
    { titel: t('Die Faustregel', 'La regla práctica', 'The rule of thumb'), text: [t(r`Ist $\sigma>3$, passt die Kurve meistens gut genug. Das ist eine Faustregel, kein Beweis: Je größer $\sigma$ ist, desto kleiner wird der Fehler.`, r`Si $\sigma>3$, la curva suele encajar bastante bien. Es una regla práctica, no una demostración: cuanto mayor es $\sigma$, menor es el error.`, r`If $\sigma>3$, the curve usually fits well enough. This is a rule of thumb, not a proof: the larger $\sigma$ is, the smaller the error becomes.`)] },
    { titel: t('Um 0.5 verschieben', 'Mover 0.5', 'Move by 0.5'), text: [
      t(r`Die Säule zu $k$ ist $1$ breit und reicht von $k-0.5$ bis $k+0.5$. Soll sie mitzählen, muss die Fläche unter der Kurve bis zu ihrem äußeren Rand gehen.`, r`La barra de $k$ mide $1$ de ancho y va de $k-0.5$ a $k+0.5$. Para incluirla, el área bajo la curva debe llegar hasta su borde exterior.`, r`The bar for $k$ is $1$ wide and runs from $k-0.5$ to $k+0.5$. If it is to count, the area under the curve must go as far as its outer edge.`),
      { tabelle: [[t('Gesucht', 'Se busca', 'Wanted'), t('Grenze für die Kurve', 'Límite para la curva', 'Limit for the curve')], [r`$X\le k$`, r`$k+0.5$`], [r`$X<k$`, r`$k-0.5$`], [r`$X\ge k$`, r`$k-0.5$`], [r`$X>k$`, r`$k+0.5$`]] },
      t('Diese Verschiebung heißt Stetigkeitskorrektur.', 'Este ajuste se llama corrección de continuidad.', 'This shift is called the continuity correction.'),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Ein Würfel wird $180$-mal geworfen. Wie wahrscheinlich sind mindestens $36$ Sechsen?`, r`Se lanza un dado $180$ veces. ¿Qué probabilidad hay de obtener al menos $36$ seises?`, r`A die is rolled $180$ times. How likely are at least $36$ sixes?`)],
    schritte: [
      s(t('Mitte und Streuung', 'Centro y dispersión', 'Middle and spread'), r`$$\mu=180\mal\frac16=30$$`, r`$$\sigma=\sqrt{180\mal\frac16\mal\frac56}=5$$`, t(r`$\sigma$ ist größer als $3$. Die Näherung ist erlaubt.`, r`$\sigma$ es mayor que $3$. La aproximación es válida.`, r`$\sigma$ is greater than $3$. The approximation is allowed.`)),
      s(t('Grenze verschieben', 'Mover el límite', 'Shift the limit'), t(r`Die Säule zu $36$ zählt mit. Sie beginnt bei $35.5$.`, r`La barra de $36$ también cuenta. Empieza en $35.5$.`, r`The bar for $36$ counts too. It starts at $35.5$.`), r`$$z=\frac{35.5-30}{5}=1.1$$`),
      s(t('Fläche rechts davon', 'Área a la derecha', 'Area to the right'), r`$$1-\Phi(1.1)\approx1-0.8643=0.1357$$`),
      s(t('Vergleich', 'Comparación', 'Comparison'), t(r`Alle Säulen einzeln addiert ergeben $0.1364$. Ohne Verschiebung käme $1-\Phi(1.2)\approx0.1151$ heraus. Das ist deutlich ungenauer.`, r`Si sumas todas las barras una por una, sale $0.1364$. Sin mover el límite saldría $1-\Phi(1.2)\approx0.1151$, que es bastante menos preciso.`, r`Adding all the bars one by one gives $0.1364$. Without the shift you would get $1-\Phi(1.2)\approx0.1151$, which is much less accurate.`)),
    ],
    bild: {
      binomial: { n: 40, p: 0.5, an: [24, 25, 26, 27, 28, 29, 30, 31, 32], glocke: true },
      alt: t('Histogramm für 40 Versuche mit p = 0,5 und die Glockenkurve darüber. Die Säulen ab 24 sind gefärbt, die Kurve läuft durch die Mitten der Säulen.', 'Histograma para 40 intentos con p = 0,5 y la campana encima. Las barras desde 24 están coloreadas; la curva pasa por el centro de las barras.', 'Histogram for 40 trials with p = 0.5 and the bell curve on top. The bars from 24 upwards are shaded, and the curve runs through the middles of the bars.'),
    },
    antwort: t(r`Mindestens $36$ Sechsen kommen mit etwa $\pz{13.6}$ Wahrscheinlichkeit vor. Das Bild zeigt dieselbe Idee für $40$ Münzwürfe.`, r`La probabilidad de al menos $36$ seises es aproximadamente del $\pz{13.6}$. La figura muestra la misma idea con $40$ lanzamientos de moneda.`, r`At least $36$ sixes happen with a probability of about $\pz{13.6}$. The picture shows the same idea for $40$ coin tosses.`),
  },
  fehler: [
    { titel: t('In die falsche Richtung verschoben', 'Mover el límite hacia el lado equivocado', 'Shifting the wrong way'), text: [t('Überlege immer: Zählt die Säule an der Grenze mit oder nicht? Danach richtet sich, ob du 0.5 addierst oder abziehst.', 'Pregúntate siempre: ¿la barra del límite cuenta o no? De eso depende si sumas o restas 0.5.', 'Always ask: does the bar at the limit count or not? That decides whether you add or subtract 0.5.')] },
    { titel: t('Nur auf n geachtet', 'Fijarse solo en n', 'Looking only at n'), text: [t(r`Ein großes $n$ allein reicht nicht. Bei $n=100$ und $p=0.05$ ist $\sigma\approx2.18$: Das Histogramm ist noch deutlich schief.`, r`Un $n$ grande no basta. Con $n=100$ y $p=0.05$, $\sigma\approx2.18$: el histograma todavía es claramente asimétrico.`, r`A large $n$ alone is not enough. For $n=100$ and $p=0.05$, $\sigma\approx2.18$: the histogram is still clearly skewed.`)] },
    { titel: t('Auch bei Messwerten korrigiert', 'Corregir también en las mediciones', 'Correcting measurements too'), text: [t('Zeiten, Längen und Mengen sind schon stetig. Dort gibt es keine Säulen, also auch keine Verschiebung.', 'Los tiempos, las longitudes y las cantidades ya son continuos. Ahí no hay barras, así que tampoco se mueve nada.', 'Times, lengths and amounts are already continuous. There are no bars, so there is nothing to shift.')] },
  ],
  aufgaben: [
    { id: 'faustregel', niveau: 1, punkte: 4, rechner: false,
      titel: t('Wann passt die Kurve?', '¿Cuándo encaja la curva?', 'When does the curve fit?'),
      aufgabe: [t(r`Gezählt werden Treffer bei $n$ Versuchen. Verwende die Faustregel $\sigma>3$.`, r`Se cuentan los éxitos en $n$ intentos. Usa la regla práctica $\sigma>3$.`, r`Successes in $n$ trials are counted. Use the rule of thumb $\sigma>3$.`)],
      felder: [
        wahl(t('In welchem Fall ist die Näherung erlaubt?', '¿En qué caso es válida la aproximación?', 'In which case is the approximation allowed?'), faelle.map(([n, p]) => `$n=${n}$, $p=${p}$`), 2, () => nur(faelle.map(([n, p]) => sigma(n, p) > 3)), { warum: [
          t(r`Hier ist $\sigma^2=40\mal0.1\mal0.9=3.6$. Nötig sind mehr als $9$.`, r`Aquí $\sigma^2=40\mal0.1\mal0.9=3.6$. Hace falta más de $9$.`, r`Here $\sigma^2=40\mal0.1\mal0.9=3.6$. More than $9$ is needed.`),
          t(r`Hier ist $\sigma^2=100\mal0.05\mal0.95=4.75$. Nötig sind mehr als $9$.`, r`Aquí $\sigma^2=100\mal0.05\mal0.95=4.75$. Hace falta más de $9$.`, r`Here $\sigma^2=100\mal0.05\mal0.95=4.75$. More than $9$ is needed.`),
          null,
          t(r`Knapp daneben: $\sigma^2=30\mal0.5\mal0.5=7.5$. Nötig sind mehr als $9$.`, r`Casi: $\sigma^2=30\mal0.5\mal0.5=7.5$. Hace falta más de $9$.`, r`Close: $\sigma^2=30\mal0.5\mal0.5=7.5$. More than $9$ is needed.`)] }),
        zahl(t(r`Es ist $p=0.1$. Ab welchem $n$ gilt $\sigma>3$?`, r`Sea $p=0.1$. ¿A partir de qué $n$ se cumple $\sigma>3$?`, r`Let $p=0.1$. From which $n$ on is $\sigma>3$?`), 101, () => { let n = 1; while (sigma(n, 0.1) <= 3 + 1e-12) n++; return n; }, { fallen: [
          [100, t(r`Bei $n=100$ ist $\sigma$ genau $3$, aber nicht größer.`, r`Con $n=100$, $\sigma$ es exactamente $3$, pero no mayor.`, r`For $n=100$, $\sigma$ is exactly $3$ but not greater.`), () => 9 / 0.09]] }),
      ],
      tipp: t(r`$\sigma>3$ heißt dasselbe wie $n\mul p\mul(1-p)>9$. So sparst du dir die Wurzel.`, r`$\sigma>3$ significa lo mismo que $n\mul p\mul(1-p)>9$. Así te ahorras la raíz.`, r`$\sigma>3$ means the same as $n\mul p\mul(1-p)>9$. That saves you the square root.`),
      schritte: [
        s(t('Produkte vergleichen', 'Comparar los productos', 'Compare the products'), r`$$60\mal0.5\mal0.5=15$$`, t(r`Nur in diesem Fall kommt mehr als $9$ heraus.`, r`Solo en este caso sale más de $9$.`, r`Only in this case do you get more than $9$.`)),
        s(t(r`Nach $n$ auflösen`, r`Despejar $n$`, r`Solve for $n$`), r`$$n\mal0.1\mal0.9>9$$`, r`$$n>\frac{9}{0.09}=100$$`, t(r`Die kleinste passende Anzahl ist $n=101$.`, r`La menor cantidad que sirve es $n=101$.`, r`The smallest number that works is $n=101$.`)),
      ] },
    { id: 'grenzen-uebersetzen', niveau: 1, punkte: 4, rechner: false,
      titel: t('Welche Säulen zählen mit?', '¿Qué barras cuentan?', 'Which bars count?'),
      aufgabe: [t(r`$X$ zählt, wie viele von $50$ eingeladenen Personen kommen. Gib jeweils die Grenze an, die du für die Glockenkurve brauchst.`, r`$X$ cuenta cuántas de $50$ personas invitadas vienen. Indica en cada caso el límite que necesitas para la campana.`, r`$X$ counts how many of $50$ invited people come. In each case give the limit you need for the bell curve.`)],
      felder: [
        zahl(t(r`„Es kommen höchstens $14$.“ Fläche links von`, r`«Vienen como máximo $14$.» Área a la izquierda de`, r`“At most $14$ come.” Area to the left of`), 14.5, () => { let k = 0; while (k + 1 <= 14) k++; return k + 0.5; }, { fallen: [
          [13.5, t(r`Dann fehlt die Säule zu $14$. „Höchstens“ schließt sie ein.`, r`Entonces falta la barra de $14$. «Como máximo» la incluye.`, r`Then the bar for $14$ is missing. “At most” includes it.`), () => 14 - 0.5],
          [14, t('Hier halbierst du die Säule an der Grenze. Gehe bis zu ihrem äußeren Rand.', 'Aquí partes la barra del límite por la mitad. Llega hasta su borde exterior.', 'This cuts the bar at the limit in half. Go as far as its outer edge.'), () => 14]] }),
        zahl(t(r`„Es kommen mehr als $22$.“ Fläche rechts von`, r`«Vienen más de $22$.» Área a la derecha de`, r`“More than $22$ come.” Area to the right of`), 22.5, () => { let k = 50; while (k - 1 > 22) k--; return k - 0.5; }, { fallen: [
          [21.5, t(r`Dann zählt die Säule zu $22$ mit. „Mehr als“ schließt sie aus.`, r`Entonces cuenta la barra de $22$. «Más de» la excluye.`, r`Then the bar for $22$ counts. “More than” excludes it.`), () => 22 - 0.5]] }),
        zahl(t(r`„Es kommen weniger als $17$.“ Fläche links von`, r`«Vienen menos de $17$.» Área a la izquierda de`, r`“Fewer than $17$ come.” Area to the left of`), 16.5, () => { let k = 0; while (k + 1 < 17) k++; return k + 0.5; }, { fallen: [
          [17.5, t(r`Die Säule zu $17$ gehört nicht dazu.`, r`La barra de $17$ no se incluye.`, r`The bar for $17$ is not included.`), () => 17 + 0.5]] }),
      ],
      tipp: t(r`Schreibe zuerst die größte oder kleinste Anzahl auf, die noch passt. Bei „mehr als $22$“ ist es $23$.`, r`Escribe primero la cantidad mayor o menor que todavía sirve. Con «más de $22$» es $23$.`, r`First write down the largest or smallest number that still fits. For “more than $22$” it is $23$.`),
      schritte: [
        s(t(r`Höchstens $14$`, r`Como máximo $14$`, r`At most $14$`), t(r`Die letzte Säule gehört zu $14$. Ihr rechter Rand ist $14.5$.`, r`La última barra es la de $14$. Su borde derecho es $14.5$.`, r`The last bar belongs to $14$. Its right edge is $14.5$.`)),
        s(t(r`Mehr als $22$`, r`Más de $22$`, r`More than $22$`), t(r`Die erste Säule gehört zu $23$. Ihr linker Rand ist $22.5$.`, r`La primera barra es la de $23$. Su borde izquierdo es $22.5$.`, r`The first bar belongs to $23$. Its left edge is $22.5$.`)),
        s(t(r`Weniger als $17$`, r`Menos de $17$`, r`Fewer than $17$`), t(r`Die letzte Säule gehört zu $16$. Ihr rechter Rand ist $16.5$.`, r`La última barra es la de $16$. Su borde derecho es $16.5$.`, r`The last bar belongs to $16$. Its right edge is $16.5$.`)),
      ] },
    { id: 'linksabbieger', niveau: 2, punkte: 6, rechner: true,
      titel: t('Räder an der Kreuzung', 'Bicicletas en el cruce', 'Bikes at the junction'),
      aufgabe: [t(r`An einer Kreuzung biegt jedes Fahrrad mit der Wahrscheinlichkeit $0.2$ links ab, unabhängig von den anderen. $225$ Räder werden gezählt. $X$ ist die Anzahl der Linksabbieger. Rechne mit der Normalverteilung und der Verschiebung um $0.5$.`, r`En un cruce, cada bicicleta gira a la izquierda con probabilidad $0.2$, sin depender de las demás. Se cuentan $225$ bicicletas. $X$ es la cantidad de las que giran a la izquierda. Usa la distribución normal y mueve los límites $0.5$.`, r`At a junction each bike turns left with probability $0.2$, independently of the others. $225$ bikes are counted. $X$ is the number that turn left. Use the normal distribution and the shift by $0.5$.`)],
      felder: [
        zahl(r`$\sigma=$`, 6, (m) => { const w = m.kette(225, 0.2), e = w.reduce((a, p, k) => a + k * p, 0); return Math.sqrt(w.reduce((a, p, k) => a + (k - e) ** 2 * p, 0)); }, { fallen: [
          [36, t('Das ist die Varianz. Ziehe noch die Wurzel.', 'Esa es la varianza. Falta sacar la raíz.', 'That is the variance. Take the square root.'), () => 225 * 0.2 * 0.8]] }),
        zahl(t(r`$P(X\le38)\approx$ (drei Nachkommastellen)`, r`$P(X\le38)\approx$ (tres decimales)`, r`$P(X\le38)\approx$ (three decimal places)`), 0.139, (m) => m.normal(45, 6, -INF, 38.5), { tol: 0.002, fallen: [
          [0.122, t(r`Du hast ohne Verschiebung gerechnet. Die Säule zu $38$ reicht bis $38.5$.`, r`Calculaste sin mover el límite. La barra de $38$ llega hasta $38.5$.`, r`You did not shift the limit. The bar for $38$ reaches as far as $38.5$.`), (m) => m.normal(45, 6, -INF, 38)]] }),
        zahl(t(r`$P(X=45)\approx$ (drei Nachkommastellen)`, r`$P(X=45)\approx$ (tres decimales)`, r`$P(X=45)\approx$ (three decimal places)`), 0.066, (m) => m.normal(45, 6, 44.5, 45.5), { tol: 0.0025, fallen: [
          [0, t('Über einem einzelnen Wert liegt keine Fläche. Nimm die ganze Breite der Säule.', 'Sobre un solo valor no hay área. Usa todo el ancho de la barra.', 'There is no area above a single value. Use the whole width of the bar.'), (m) => m.normal(45, 6, 45, 45)]] }),
      ],
      tipp: t(r`Die Säule zu $45$ reicht von $44.5$ bis $45.5$.`, r`La barra de $45$ va de $44.5$ a $45.5$.`, r`The bar for $45$ runs from $44.5$ to $45.5$.`),
      schritte: [
        s(t('Mitte und Streuung', 'Centro y dispersión', 'Middle and spread'), r`$$\mu=225\mal0.2=45$$`, r`$$\sigma=\sqrt{225\mal0.2\mal0.8}=6$$`),
        s(t(r`Höchstens $38$`, r`Como máximo $38$`, r`At most $38$`), r`$$z=\frac{38.5-45}{6}\approx-1.08$$`, r`$$\begin{aligned}P(X\le38)&\approx\Phi\left(\frac{-6.5}{6}\right)\\&\approx0.139\end{aligned}$$`),
        s(t(r`Genau $45$`, r`Exactamente $45$`, r`Exactly $45$`), r`$$z=\pm\frac{0.5}{6}\approx\pm0.083$$`, r`$$\Phi\left(\frac{0.5}{6}\right)-\Phi\left(-\frac{0.5}{6}\right)\approx0.066$$`),
      ] },
    { id: 'mit-und-ohne', niveau: 2, punkte: 5, rechner: true,
      titel: t('Lohnt sich die Verschiebung?', '¿Vale la pena mover el límite?', 'Is the shift worth it?'),
      aufgabe: [t(r`Eine Münze wird $100$-mal geworfen. $X$ zählt, wie oft Kopf fällt. Addiert man alle Säulen einzeln, erhält man $P(X\ge60)\approx0.0284$. Nun wird zweimal genähert. Runde auf vier Nachkommastellen.`, r`Se lanza una moneda $100$ veces. $X$ cuenta las caras. Si se suman todas las barras una por una, se obtiene $P(X\ge60)\approx0.0284$. Ahora se aproxima de dos formas. Redondea a cuatro decimales.`, r`A coin is tossed $100$ times. $X$ counts the heads. Adding all the bars one by one gives $P(X\ge60)\approx0.0284$. Now it is approximated in two ways. Round to four decimal places.`)],
      felder: [
        zahl(t(r`Fläche unter der Glockenkurve rechts von $60$`, r`Área bajo la campana a la derecha de $60$`, r`Area under the bell curve to the right of $60$`), 0.0228, (m) => m.normal(50, 5, 60, INF), { tol: 0.0002 }),
        zahl(t(r`Fläche unter der Glockenkurve rechts von $59.5$`, r`Área bajo la campana a la derecha de $59.5$`, r`Area under the bell curve to the right of $59.5$`), 0.0287, (m) => m.normal(50, 5, 59.5, INF), { tol: 0.0002 }),
        wahl(t('Was zeigt der Vergleich?', '¿Qué muestra la comparación?', 'What does the comparison show?'), [
          t(r`Ohne Verschiebung ist der Fehler etwa $20$-mal so groß.`, r`Sin mover el límite, el error es aproximadamente $20$ veces mayor.`, r`Without the shift the error is about $20$ times as large.`), t('Beide Näherungen sind gleich gut.', 'Las dos aproximaciones son igual de buenas.', 'Both approximations are equally good.'), t('Die Verschiebung macht das Ergebnis exakt.', 'Al mover el límite, el resultado es exacto.', 'The shift makes the result exact.')],
        0, (m) => { const x = genau(m, 100, 0.5, 60, 100), q = Math.abs(m.normal(50, 5, 60, INF) - x) / Math.abs(m.normal(50, 5, 59.5, INF) - x); return nur([q > 18 && q < 23, q > 0.8 && q < 1.2, q > 1e6]); }, { warum: [
          null,
          t(r`Vergleiche die Abstände zu $0.0284$: Einmal sind es $0.0056$, einmal nur $0.0003$.`, r`Compara las diferencias con $0.0284$: una es $0.0056$ y la otra, solo $0.0003$.`, r`Compare the differences from $0.0284$: one is $0.0056$, the other only $0.0003$.`),
          t('Eine kleine Abweichung bleibt. Die Kurve ist glatt, das Histogramm hat Stufen.', 'Queda una pequeña diferencia. La curva es suave y el histograma tiene escalones.', 'A small difference remains. The curve is smooth, the histogram has steps.')] }),
      ],
      tipp: t(r`Hier sind $\mu=50$ und $\sigma=5$.`, r`Aquí $\mu=50$ y $\sigma=5$.`, r`Here $\mu=50$ and $\sigma=5$.`),
      schritte: [
        s(t('Ohne Verschiebung', 'Sin mover el límite', 'Without the shift'), r`$$z=\frac{60-50}{5}=2$$`, r`$$1-\Phi(2)\approx0.0228$$`),
        s(t('Mit Verschiebung', 'Moviendo el límite', 'With the shift'), r`$$z=\frac{59.5-50}{5}=1.9$$`, r`$$1-\Phi(1.9)\approx0.0287$$`),
        s(t('Fehler vergleichen', 'Comparar los errores', 'Compare the errors'), t(r`Ohne Verschiebung fehlt die halbe Säule zu $60$. Mit ihr weicht das Ergebnis nur noch um etwa $0.0003$ ab. Mit mehr Stellen gerechnet ist der erste Fehler etwa $20$-mal so groß.`, r`Sin mover el límite falta la mitad de la barra de $60$. Al moverlo, el resultado difiere solo en $0.0003$, aproximadamente. Con más decimales se ve que el primer error es unas $20$ veces mayor.`, r`Without the shift half of the bar for $60$ is missing. With it the result is only about $0.0003$ off. Working with more digits, the first error is about $20$ times as large.`)),
      ] },
    { id: 'bananen', niveau: 3, punkte: 7, rechner: true,
      titel: t('Bananen im Ziel', 'Bananas en la meta', 'Bananas at the finish'),
      aufgabe: [t(r`Bei einem Stadtlauf kommen $600$ Personen ins Ziel. Jede nimmt sich mit der Wahrscheinlichkeit $0.6$ eine Banane, unabhängig von den anderen. $X$ zählt die Bananen. Rechne mit der Näherung.`, r`En una carrera urbana llegan $600$ personas a la meta. Cada una toma una banana con probabilidad $0.6$, sin depender de las demás. $X$ cuenta las bananas. Usa la aproximación.`, r`In a city run $600$ people reach the finish. Each of them takes a banana with probability $0.6$, independently of the others. $X$ counts the bananas. Use the approximation.`)],
      felder: [
        zahl(r`$\sigma=$`, 12, () => sigma(600, 0.6), { fallen: [
          [144, t('Das ist die Varianz. Ziehe noch die Wurzel.', 'Esa es la varianza. Falta sacar la raíz.', 'That is the variance. Take the square root.'), () => 600 * 0.6 * 0.4]] }),
        zahl(t(r`Es liegen $375$ Bananen bereit. Wie wahrscheinlich reichen sie (zwei Nachkommastellen)?`, r`Hay $375$ bananas. ¿Qué probabilidad hay de que alcancen (dos decimales)?`, r`There are $375$ bananas. How likely is it that they are enough (two decimal places)?`), 0.9, (m) => m.normal(360, 12, -INF, 375.5), { tol: 0.006, fallen: [
          [0.1, t('Das ist die Wahrscheinlichkeit, dass sie nicht reichen.', 'Esa es la probabilidad de que no alcancen.', 'That is the probability that they are not enough.'), (m) => m.normal(360, 12, 375.5, INF)]] }),
        zahl(t(r`Wie viele Bananen braucht man mindestens, damit sie mit $\pz{99}$ Wahrscheinlichkeit reichen?`, r`¿Cuántas bananas hacen falta como mínimo para que alcancen con una probabilidad del $\pz{99}$?`, r`How many bananas are needed at least so that they are enough with a probability of $\pz{99}$?`), 388, (m) => { let k = 360; while (m.normal(360, 12, -INF, k + 0.5) < 0.99) k++; return k; }, { fallen: [
          [360, t('Damit reichen sie nur etwa in der Hälfte der Fälle.', 'Con esas alcanzan solo en la mitad de los casos, más o menos.', 'With that many they are enough only in about half of all cases.'), () => 600 * 0.6]] }),
      ],
      tipp: t(r`Suche zuerst die Stelle $x$, links von der $\pz{99}$ der Fläche liegen. Der Rand $k+0.5$ der letzten Säule muss mindestens so weit rechts sein.`, r`Busca primero el valor $x$ que deja el $\pz{99}$ del área a su izquierda. El borde $k+0.5$ de la última barra debe estar por lo menos ahí.`, r`First find the value $x$ with $\pz{99}$ of the area to its left. The edge $k+0.5$ of the last bar must be at least that far to the right.`),
      schritte: [
        s(t('Mitte und Streuung', 'Centro y dispersión', 'Middle and spread'), r`$$\mu=600\mal0.6=360$$`, r`$$\sigma=\sqrt{600\mal0.6\mal0.4}=12$$`),
        s(t(r`$375$ Bananen`, r`$375$ bananas`, r`$375$ bananas`), r`$$z=\frac{375.5-360}{12}\approx1.29$$`, r`$$P(X\le375)\approx\Phi\left(\frac{15.5}{12}\right)\approx0.90$$`),
        s(t('Rückwärts rechnen', 'Calcular al revés', 'Work backwards'), r`$$\Phi^{-1}(0.99)\approx2.326$$`, r`$$x=360+2.326\mal12\approx387.9$$`),
        s(t('Anzahl bestimmen', 'Hallar la cantidad', 'Find the number'), r`$$k+0.5\ge387.9$$`, t(r`Also $k\ge387.4$. Die kleinste ganze Zahl ist $388$.`, r`Es decir, $k\ge387.4$. El menor número entero es $388$.`, r`So $k\ge387.4$. The smallest whole number is $388$.`)),
      ] },
  ],
};
