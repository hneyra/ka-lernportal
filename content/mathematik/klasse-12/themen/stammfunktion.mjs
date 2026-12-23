import { t, r, s, zahl, menge, wahl } from '../../../helfer.mjs';

const { exp } = Math;
const parabel = (x) => x * x - 4 * x + 3, graben = (x) => x * x - 5 * x + 4;

export default {
  id: 'stammfunktion', reihe: 70, bereich: 'integrale', farbe: 'gruen', vorher: ['klasse-11/ableitungsregeln', 'e-funktionen'],
  slug: t('stammfunktion-und-flaeche', 'primitivas-y-areas', 'antiderivatives-and-areas'),
  titel: t('Stammfunktion und Fläche', 'Primitivas y áreas', 'Antiderivatives and areas'),
  kurz: t(
    'Ableiten rückwärts, Integrale berechnen und Flächen unter Graphen bestimmen.',
    'Derivar al revés, calcular integrales y hallar áreas bajo una gráfica.',
    'Reverse differentiation, evaluate integrals and find areas under graphs.',
  ),
  suche: t(
    'Integral aufleiten Hauptsatz Integrationskonstante Flächeninhalt Flächenberechnung unter dem Graphen orientiert Grenzen',
    'integral antiderivada integrar teorema fundamental constante de integración área superficie límites',
    'integral integrate fundamental theorem constant of integration area under the curve signed limits',
  ),
  merke: [
    { titel: t('Stammfunktion', 'Primitiva', 'Antiderivative'), text: [
      t(r`$F$ ist eine Stammfunktion von $f$, wenn $F'(x)=f(x)$ gilt. Mit $F$ ist auch $F(x)+C$ eine Stammfunktion.`, r`$F$ es una primitiva (o antiderivada) de $f$ si $F'(x)=f(x)$. Entonces $F(x)+C$ también lo es.`, r`$F$ is an antiderivative of $f$ if $F'(x)=f(x)$. Then $F(x)+C$ is one as well.`),
      { tabelle: [[r`$f(x)$`, r`$x^n$`, r`$e^{kx}$`, r`$\frac1x$`], [r`$F(x)$`, r`$\frac{x^{n+1}}{n+1}$`, r`$\frac{e^{kx}}{k}$`, r`$\ln(x)$`]] },
      t(r`Das gilt für $n\ne-1$ und $k\ne0$, die letzte Spalte für $x>0$.`, r`Vale para $n\ne-1$ y $k\ne0$; la última columna, para $x>0$.`, r`This holds for $n\ne-1$ and $k\ne0$, the last column for $x>0$.`),
    ] },
    { titel: t('Integral berechnen', 'Calcular una integral', 'Evaluating an integral'), text: [
      r`$$\begin{aligned}\int_a^b f(x)\,dx&=\Big[F(x)\Big]_a^b\\&=F(b)-F(a)\end{aligned}$$`,
      t('Obere Grenze minus untere Grenze. Die Konstante C fällt dabei weg.', 'Límite superior menos límite inferior. La constante C desaparece.', 'Upper limit minus lower limit. The constant C cancels.'),
    ] },
    { titel: t('Vom Integral zur Fläche', 'De la integral al área', 'From integral to area'), text: [t(
      'Stücke unter der x-Achse zählen im Integral negativ. Für den Flächeninhalt suchst du zuerst die Nullstellen, rechnest jedes Stück einzeln und addierst die Beträge.',
      'Los trozos por debajo del eje x cuentan como negativos en la integral. Para el área, busca primero los ceros, calcula cada trozo por separado y suma los valores absolutos.',
      'Parts below the x-axis count as negative in the integral. For the area, first find the zeros, work out each part separately and add the absolute values.')] },
  ],
  beispiel: {
    aufgabe: [t(
      r`Gegeben ist $f(x)=x^2-4x+3$. Wie groß ist die gesamte Fläche zwischen dem Graphen und der $x$-Achse im Intervall $\iv{0}{3}$?`,
      r`Sea $f(x)=x^2-4x+3$. ¿Cuánto mide en total el área entre la gráfica y el eje $x$ en el intervalo $\iv{0}{3}$?`,
      r`Let $f(x)=x^2-4x+3$. What is the total area between the graph and the $x$-axis on the interval $\iv{0}{3}$?`)],
    schritte: [
      s(t('Nullstellen suchen', 'Buscar los ceros', 'Find the zeros'), r`$$x^2-4x+3=(x-1)(x-3)=0$$`, t(r`Nullstellen sind $1$ und $3$. Bei $x=1$ musst du die Fläche teilen.`, r`Los ceros son $1$ y $3$. En $x=1$ hay que dividir el área.`, r`The zeros are $1$ and $3$. You have to split the area at $x=1$.`)),
      s(t('Stammfunktion', 'Primitiva', 'Antiderivative'), r`$$F(x)=\frac{x^3}{3}-2x^2+3x$$`),
      s(t('Jedes Stück einzeln', 'Cada trozo por separado', 'Each part separately'),
        r`$$\int_0^1 f(x)\,dx=F(1)-F(0)=\frac43$$`, r`$$\int_1^3 f(x)\,dx=F(3)-F(1)=-\frac43$$`,
        t('Das zweite Stück liegt unter der x-Achse, deshalb das Minus.', 'El segundo trozo está por debajo del eje x; por eso el signo menos.', 'The second part is below the x-axis, hence the minus sign.')),
      s(t('Beträge addieren', 'Sumar los valores absolutos', 'Add the absolute values'), r`$$A=\frac43+\frac43=\frac83$$`, t(r`Das Integral von $0$ bis $3$ wäre dagegen $0$.`, r`En cambio, la integral de $0$ a $3$ sería $0$.`, r`The integral from $0$ to $3$, however, would be $0$.`)),
    ],
    bild: {
      plot: { x: [-1, 5], y: [-2, 4], flaechen: [{ f: parabel, von: 0, bis: 1 }, { f: parabel, von: 1, bis: 3, stil: 'sek' }], kurven: [{ f: parabel, n: 'f', nx: 4.1, ny: 14 }] },
      alt: t('Parabel mit den Nullstellen 1 und 3; gefärbt sind das Stück über der x-Achse von 0 bis 1 und das Stück darunter von 1 bis 3', 'Parábola con ceros en 1 y 3; están coloreados el trozo sobre el eje x de 0 a 1 y el trozo por debajo de 1 a 3', 'Parabola with zeros at 1 and 3; the part above the x-axis from 0 to 1 and the part below it from 1 to 3 are shaded'),
    },
    antwort: t(r`Die Fläche hat den Inhalt $\frac83\approx2.67$ Flächeneinheiten.`, r`El área mide $\frac83\approx2.67$ unidades cuadradas.`, r`The area is $\frac83\approx2.67$ square units.`),
  },
  fehler: [
    { titel: t('Ableiten statt Stammfunktion bilden', 'Derivar en vez de integrar', 'Differentiating instead of integrating'), text: [t(
      r`Mache immer die Probe: Leite $F$ ab. Kommt nicht $f$ heraus, stimmt $F$ nicht.`,
      r`Haz siempre la prueba: deriva $F$. Si no sale $f$, $F$ no es correcta.`,
      r`Always check: differentiate $F$. If you do not get $f$, then $F$ is wrong.`)] },
    { titel: t('Untere Grenze unterschätzt', 'Descuidar el límite inferior', 'Overlooking the lower limit'), text: [t(
      r`$F(0)$ ist nicht immer $0$. Bei $F(x)=e^x$ ist $F(0)=1$.`,
      r`$F(0)$ no siempre es $0$. Con $F(x)=e^x$ es $F(0)=1$.`,
      r`$F(0)$ is not always $0$. For $F(x)=e^x$ you get $F(0)=1$.`)] },
    { titel: t('Über eine Nullstelle hinweg integrieren', 'Integrar pasando por un cero', 'Integrating across a zero'), text: [t(
      'Dann heben sich Stücke über und unter der Achse teilweise auf. Der Flächeninhalt wird zu klein.',
      'Entonces los trozos de arriba y de abajo se compensan en parte. El área sale demasiado pequeña.',
      'Then parts above and below the axis partly cancel out. The area comes out too small.')] },
  ],
  aufgaben: [
    {
      id: 'rueckwaerts-ableiten', niveau: 1, punkte: 3, rechner: false,
      titel: t('Ableiten rückwärts', 'Derivar al revés', 'Differentiating backwards'),
      aufgabe: [t(r`Gegeben ist $f(x)=8x^3-6x+1$.`, r`Sea $f(x)=8x^3-6x+1$.`, r`Let $f(x)=8x^3-6x+1$.`)],
      felder: [
        wahl(t(r`Welcher Term ist eine Stammfunktion von $f$?`, r`¿Qué expresión es una primitiva de $f$?`, r`Which expression is an antiderivative of $f$?`),
          [r`$24x^2-6$`, r`$8x^4-6x^2+x$`, r`$2x^4-3x^2$`, r`$2x^4-3x^2+x$`], 3, (m) => m.ableitungIst((x) => 8 * x ** 3 - 6 * x + 1),
          { warum: [
            t('Das ist die Ableitung.', 'Esa es la derivada.', 'That is the derivative.'),
            t('Teile auch durch den neuen Exponenten.', 'Falta dividir entre el nuevo exponente.', 'You also have to divide by the new exponent.'),
            t(r`Auch die $1$ hat eine Stammfunktion.`, r`El $1$ también tiene una primitiva.`, r`The $1$ has an antiderivative too.`),
            null] }),
        zahl(t(r`Für die Stammfunktion $F$ mit $F(-1)=5$ ist $F(0)=$`, r`Para la primitiva $F$ con $F(-1)=5$ es $F(0)=$`, r`For the antiderivative $F$ with $F(-1)=5$, $F(0)=$`), 7, (m) => 5 + m.integral((x) => 8 * x ** 3 - 6 * x + 1, -1, 0), { fallen: [[3, t(r`Achte auf das Vorzeichen: Aus $-2+C=5$ folgt $C=5+2$.`, r`Fíjate en el signo: de $-2+C=5$ se obtiene $C=5+2$.`, r`Mind the sign: $-2+C=5$ gives $C=5+2$.`), () => 5 - 2]] }),
      ],
      tipp: t(r`Alle Stammfunktionen unterscheiden sich nur um eine Konstante $C$. Bestimme sie aus $F(-1)=5$.`, r`Todas las primitivas se diferencian solo en una constante $C$. Hállala con $F(-1)=5$.`, r`All antiderivatives differ only by a constant $C$. Find it from $F(-1)=5$.`),
      schritte: [
        s(t('Summand für Summand', 'Sumando por sumando', 'Term by term'), t(r`Exponent um eins erhöhen, durch den neuen Exponenten teilen:`, r`Sube el exponente en uno y divide entre el nuevo exponente:`, r`Raise the exponent by one and divide by the new exponent:`), r`$$\frac{8x^4}{4}-\frac{6x^2}{2}+x=2x^4-3x^2+x$$`),
        s(t('Konstante bestimmen', 'Hallar la constante', 'Find the constant'), t(r`Setze $x=-1$ in $2x^4-3x^2+x+C$ ein. Das Ergebnis soll $5$ sein:`, r`Sustituye $x=-1$ en $2x^4-3x^2+x+C$. El resultado debe ser $5$:`, r`Substitute $x=-1$ into $2x^4-3x^2+x+C$. The result should be $5$:`), r`$$2-3-1+C=5$$`, r`$$-2+C=5\RA C=7$$`),
        s(t('Wert an der Stelle null', 'Valor en cero', 'Value at zero'), r`$$F(x)=2x^4-3x^2+x+7$$`, r`$$F(0)=7$$`),
      ],
    },
    {
      id: 'grenzen-einsetzen', niveau: 1, punkte: 4, rechner: false,
      titel: t('Grenzen einsetzen', 'Sustituir los límites', 'Substituting the limits'),
      aufgabe: [t('Berechne die beiden Integrale im Kopf oder auf Papier.', 'Calcula las dos integrales mentalmente o en papel.', 'Evaluate both integrals in your head or on paper.')],
      felder: [
        zahl(r`$\int_{-1}^2(4x^3+9x^2)\,dx=$`, 42, (m) => m.integral((x) => 4 * x ** 3 + 9 * x * x, -1, 2), { fallen: [[38, t(r`Der Wert an der unteren Grenze ist negativ. Minus mal minus!`, r`El valor en el límite inferior es negativo. ¡Menos por menos!`, r`The value at the lower limit is negative. Minus a minus!`), () => (2 ** 4 + 3 * 2 ** 3) + ((-1) ** 4 + 3 * (-1) ** 3)]] }),
        zahl(r`$\int_0^{\ln4}3e^x\,dx=$`, 9, (m) => m.integral((x) => 3 * exp(x), 0, Math.log(4)), { fallen: [[12, t(r`An der unteren Grenze ist $3e^0$ nicht $0$.`, r`En el límite inferior, $3e^0$ no es $0$.`, r`At the lower limit, $3e^0$ is not $0$.`), () => 3 * exp(Math.log(4))]] }),
      ],
      tipp: t(r`Rechne beide Grenzen getrennt aus und setze Klammern. $e^{\ln4}$ kannst du vereinfachen.`, r`Calcula los dos límites por separado y usa paréntesis. $e^{\ln4}$ se puede simplificar.`, r`Work out both limits separately and use brackets. $e^{\ln4}$ can be simplified.`),
      schritte: [
        s(t('Erstes Integral', 'Primera integral', 'First integral'), r`$$\begin{aligned}&\int_{-1}^2(4x^3+9x^2)\,dx\\&=\Big[x^4+3x^3\Big]_{-1}^2\\&=40-(-2)=42\end{aligned}$$`),
        s(t('Zweites Integral', 'Segunda integral', 'Second integral'), r`$$\int_0^{\ln4}3e^x\,dx=\Big[3e^x\Big]_0^{\ln4}$$`, r`$$3e^{\ln4}-3e^0=12-3=9$$`),
      ],
    },
    {
      id: 'unter-der-achse', niveau: 2, punkte: 4, rechner: false,
      titel: t('Unter der Achse', 'Por debajo del eje', 'Below the axis'),
      aufgabe: [t(r`Der Graph von $f(x)=x^2-5x+4$ schließt mit der $x$-Achse eine Fläche ein.`, r`La gráfica de $f(x)=x^2-5x+4$ encierra una región con el eje $x$.`, r`The graph of $f(x)=x^2-5x+4$ and the $x$-axis enclose a region.`)],
      felder: [
        menge(t(r`Nullstellen von $f$`, r`Ceros de $f$`, r`Zeros of $f$`), [1, 4], (m) => m.nullstellen(graben)),
        zahl(t('Inhalt der eingeschlossenen Fläche', 'Área de la región encerrada', 'Area of the enclosed region'), 4.5, (m) => m.flaeche(graben, 1, 4), { fallen: [[-4.5, t('Das ist der Wert des Integrals. Ein Flächeninhalt ist nie negativ.', 'Ese es el valor de la integral. Un área nunca es negativa.', 'That is the value of the integral. An area is never negative.'), (m) => m.integral(graben, 1, 4)]] }),
      ],
      tipp: t('Zwischen den Nullstellen liegt der Graph unter der Achse. Was bedeutet das für das Vorzeichen?', 'Entre los ceros, la gráfica está por debajo del eje. ¿Qué significa eso para el signo?', 'Between the zeros the graph is below the axis. What does this mean for the sign?'),
      schritte: [
        s(t('Nullstellen', 'Ceros', 'Zeros'), r`$$x^2-5x+4=(x-1)(x-4)=0$$`, t(r`Also $x=1$ und $x=4$.`, r`Es decir, $x=1$ y $x=4$.`, r`So $x=1$ and $x=4$.`)),
        s(t('Stammfunktion', 'Primitiva', 'Antiderivative'), r`$$F(x)=\frac{x^3}{3}-2.5x^2+4x$$`),
        s(t('Integral', 'Integral', 'Integral'), r`$$F(4)=-\frac83,\quad F(1)=\frac{11}{6}$$`, r`$$\int_1^4 f(x)\,dx=-\frac83-\frac{11}{6}=-4.5$$`),
        s(t('Flächeninhalt', 'Área', 'Area'), t(r`Die Fläche liegt ganz unter der $x$-Achse. Ihr Inhalt ist der Betrag: $4.5$ Flächeneinheiten.`, r`La región está toda por debajo del eje $x$. Su área es el valor absoluto: $4.5$ unidades cuadradas.`, r`The region is entirely below the $x$-axis. Its area is the absolute value: $4.5$ square units.`),
          { plot: { x: [-1, 6], y: [-3, 5], flaechen: [{ f: graben, von: 1, bis: 4, stil: 'sek' }], kurven: [{ f: graben, n: 'f', nx: 5, ny: 14 }], punkte: [{ x: 1, y: 0 }, { x: 4, y: 0 }] },
            alt: t('Parabel mit den Nullstellen 1 und 4; die Fläche darunter bis zur x-Achse ist gefärbt', 'Parábola con ceros en 1 y 4; la región entre ella y el eje x está coloreada', 'Parabola with zeros at 1 and 4; the region between it and the x-axis is shaded') }),
      ],
    },
    {
      id: 'stammfunktion-mit-ln', niveau: 2, punkte: 4, rechner: true,
      titel: t('Wenn die Potenzregel versagt', 'Cuando falla la regla de la potencia', 'When the power rule fails'),
      aufgabe: [t(r`Gegeben ist $f(x)=\frac{5}{x}$ für $x>0$. $F$ ist die Stammfunktion von $f$ mit $F(e)=7$.`, r`Sea $f(x)=\frac{5}{x}$ para $x>0$. $F$ es la primitiva de $f$ con $F(e)=7$.`, r`Let $f(x)=\frac{5}{x}$ for $x>0$. $F$ is the antiderivative of $f$ with $F(e)=7$.`)],
      felder: [
        wahl(t(r`Welcher Term ist eine Stammfunktion von $f$?`, r`¿Qué expresión es una primitiva de $f$?`, r`Which expression is an antiderivative of $f$?`), [r`$-\frac{5}{x^2}$`, r`$\ln(5x)$`, r`$5\ln(x)$`, r`$\frac{5x}{0.5x^2}$`], 2, (m) => m.ableitungIst((x) => 5 / x, [0.5, 1.2, 3]), { warum: [
          t(r`Das ist die Ableitung von $f$.`, r`Esa es la derivada de $f$.`, r`That is the derivative of $f$.`),
          t(r`Leite ab: $\frac{1}{5x}\mal5=\frac1x$. Der Faktor $5$ fehlt.`, r`Deriva: $\frac{1}{5x}\mal5=\frac1x$. Falta el factor $5$.`, r`Differentiate: $\frac{1}{5x}\mal5=\frac1x$. The factor $5$ is missing.`), null,
          t('Zähler und Nenner darf man nicht einzeln integrieren.', 'No se pueden integrar por separado el numerador y el denominador.', 'You cannot integrate numerator and denominator separately.')] }),
        zahl(r`$F(1)=$`, 2, (m) => 7 - m.integral((x) => 5 / x, 1, Math.E), { fallen: [
          [0, t(r`Du hast die Konstante $C$ vergessen.`, r`Has olvidado la constante $C$.`, r`You forgot the constant $C$.`), () => 5 * Math.log(1)],
          [7, t(r`$\ln(e)$ ist $1$, nicht $0$.`, r`$\ln(e)$ es $1$, no $0$.`, r`$\ln(e)$ is $1$, not $0$.`), () => 7 - 5 * 0]] }),
        zahl(t(r`$F$ hat die Nullstelle $x\approx$ (zwei Nachkommastellen)`, r`$F$ tiene el cero $x\approx$ (dos decimales)`, r`$F$ has the zero $x\approx$ (two decimal places)`), 0.67, (m) => m.nullstellen((x) => 7 - m.integral((u) => 5 / u, x, Math.E), 0.2, 3)[0], { tol: 0.005, fallen: [[1.49, t(r`Achte auf das Vorzeichen: $\ln(x)$ ist hier negativ.`, r`Cuidado con el signo: aquí $\ln(x)$ es negativo.`, r`Watch the sign: $\ln(x)$ is negative here.`), () => exp(0.4)]] }),
      ],
      tipp: t(r`Hier ist $n=-1$. Schau in der Tabelle nach und bestimme dann $C$ mit $F(e)=7$.`, r`Aquí $n=-1$. Mira la tabla y calcula después $C$ con $F(e)=7$.`, r`Here $n=-1$. Look at the table, then find $C$ using $F(e)=7$.`),
      schritte: [
        s(t('Stammfunktionen', 'Primitivas', 'Antiderivatives'), r`$$F(x)=5\ln(x)+C$$`),
        s(t('Konstante bestimmen', 'Hallar la constante', 'Find the constant'), t(r`Mit $\ln(e)=1$:`, r`Con $\ln(e)=1$:`, r`Using $\ln(e)=1$:`), r`$$5\mal1+C=7\RA C=2$$`, r`$$5\ln(1)+2=2$$`),
        s(t('Nullstelle', 'Cero', 'Zero'), r`$$5\ln(x)+2=0$$`, r`$$\ln(x)=-0.4$$`, r`$$x=e^{-0.4}\approx0.67$$`),
      ],
    },
    {
      id: 'probe-durch-ableiten', niveau: 2, punkte: 4, rechner: false,
      titel: t('Die Probe entscheidet', 'La prueba decide', 'The check decides'),
      aufgabe: [t(
        r`Für $f(x)=x\mul e^{0.5x}$ gibt es keine einfache Regel. Finde die Stammfunktion, indem du die Vorschläge ableitest.`,
        r`Para $f(x)=x\mul e^{0.5x}$ no hay una regla sencilla. Encuentra la primitiva derivando las propuestas.`,
        r`There is no simple rule for $f(x)=x\mul e^{0.5x}$. Find the antiderivative by differentiating the suggestions.`)],
      felder: [
        wahl(t(r`Welcher Term ist eine Stammfunktion von $f$?`, r`¿Qué expresión es una primitiva de $f$?`, r`Which expression is an antiderivative of $f$?`),
          [r`$(2x+4)\mul e^{0.5x}$`, r`$(2x-4)\mul e^{0.5x}$`, r`$2x\mul e^{0.5x}$`, r`$x^2\mul e^{0.5x}$`], 1, (m) => m.ableitungIst((x) => x * exp(0.5 * x)),
          { warum: [
            t(r`Die Ableitung ist $(x+4)\mul e^{0.5x}$.`, r`La derivada es $(x+4)\mul e^{0.5x}$.`, r`The derivative is $(x+4)\mul e^{0.5x}$.`),
            null,
            t(r`Die Ableitung ist $(x+2)\mul e^{0.5x}$.`, r`La derivada es $(x+2)\mul e^{0.5x}$.`, r`The derivative is $(x+2)\mul e^{0.5x}$.`),
            t('Du darfst nicht jeden Faktor einzeln integrieren.', 'No se puede integrar cada factor por separado.', 'You cannot integrate each factor separately.')] }),
        zahl(r`$\int_0^2x\mul e^{0.5x}\,dx=$`, 4, (m) => m.integral((x) => x * exp(0.5 * x), 0, 2), { fallen: [[-4, t('Obere Grenze minus untere Grenze, nicht umgekehrt.', 'Límite superior menos límite inferior, no al revés.', 'Upper limit minus lower limit, not the other way round.'), (m) => m.integral((x) => x * exp(0.5 * x), 2, 0)]] }),
      ],
      tipp: t('Du brauchst die Produktregel. Klammere danach die e-Potenz aus.', 'Necesitas la regla del producto. Después saca la potencia de e como factor común.', 'You need the product rule. Then factor out the power of e.'),
      schritte: [
        s(t('Probe', 'Prueba', 'Check'), t(r`Leite $F(x)=(2x-4)\mul e^{0.5x}$ ab:`, r`Deriva $F(x)=(2x-4)\mul e^{0.5x}$:`, r`Differentiate $F(x)=(2x-4)\mul e^{0.5x}$:`), r`$$\begin{aligned}F'(x)&=2e^{0.5x}\\&+(2x-4)\mal0.5e^{0.5x}\\&=(2+x-2)\mul e^{0.5x}\\&=x\mul e^{0.5x}\end{aligned}$$`),
        s(t('Integral', 'Integral', 'Integral'), r`$$F(2)=0\mul e^1=0$$`, r`$$F(0)=-4\mul e^0=-4$$`, r`$$\int_0^2x\mul e^{0.5x}\,dx=0-(-4)=4$$`),
      ],
    },
    {
      id: 'endlose-flaeche', niveau: 3, punkte: 5, rechner: true,
      titel: t('Eine Fläche ohne Ende?', '¿Un área sin fin?', 'An area without end?'),
      aufgabe: [
        t(r`$A(b)$ ist der Inhalt der Fläche zwischen dem Graphen von $f(x)=e^{-x}$ und der $x$-Achse von $0$ bis $b$. Im Bild ist $b=2$.`, r`$A(b)$ es el área entre la gráfica de $f(x)=e^{-x}$ y el eje $x$ desde $0$ hasta $b$. En la figura, $b=2$.`, r`$A(b)$ is the area between the graph of $f(x)=e^{-x}$ and the $x$-axis from $0$ to $b$. In the picture, $b=2$.`),
        { plot: { x: [-1, 5], y: [-0.5, 2], sy: 0.5, breit: true, flaechen: [{ f: (x) => exp(-x), von: 0, bis: 2 }], kurven: [{ f: (x) => exp(-x), n: 'f', nx: 2.6, ny: -8 }] },
          alt: t('Fallender Graph von e hoch minus x; die Fläche darunter von 0 bis 2 ist gefärbt', 'Gráfica decreciente de e elevado a menos x; el área debajo de 0 a 2 está coloreada', 'Falling graph of e to the power of minus x; the area below it from 0 to 2 is shaded') },
      ],
      felder: [
        zahl(t(r`$A(2)\approx$ (drei Nachkommastellen)`, r`$A(2)\approx$ (tres decimales)`, r`$A(2)\approx$ (three decimal places)`), 0.865, (m) => m.integral((x) => exp(-x), 0, 2), { tol: 0.0006, fallen: [[-0.865, t(r`Achte auf das Minuszeichen in der Stammfunktion.`, r`Fíjate en el signo menos de la primitiva.`, r`Mind the minus sign in the antiderivative.`), () => exp(-2) - exp(0)]] }),
        zahl(t(r`$A(b)=0.75$ für $b\approx$ (zwei Nachkommastellen)`, r`$A(b)=0.75$ para $b\approx$ (dos decimales)`, r`$A(b)=0.75$ for $b\approx$ (two decimal places)`), 1.39, (m) => m.nullstellen((b) => m.integral((x) => exp(-x), 0, b) - 0.75, 0, 3)[0], { tol: 0.006 }),
        wahl(t(r`Was passiert mit $A(b)$, wenn $b$ immer größer wird?`, r`¿Qué pasa con $A(b)$ cuando $b$ crece cada vez más?`, r`What happens to $A(b)$ as $b$ gets larger and larger?`), [
          t('Der Inhalt wächst über jede Grenze.', 'El área crece sin límite.', 'The area grows without bound.'),
          t(r`Der Inhalt nähert sich $1$, ohne den Wert zu erreichen.`, r`El área se acerca a $1$ sin llegar a ese valor.`, r`The area approaches $1$ without reaching it.`),
          t(r`Der Inhalt nähert sich $0$.`, r`El área se acerca a $0$.`, r`The area approaches $0$.`),
        ], 1, (m) => [Infinity, 1, 0].indexOf(m.grenzwert((b) => 1 - exp(-b))),
          { warum: [
            t(r`Die Fläche wächst zwar immer weiter, aber es kommt immer weniger dazu. Was wird aus $e^{-b}$?`, r`El área sigue creciendo, pero cada vez se añade menos. ¿Qué pasa con $e^{-b}$?`, r`The area keeps growing, but less and less is added. What happens to $e^{-b}$?`), null,
            t(r`$e^{-b}$ geht gegen $0$, nicht der Flächeninhalt.`, r`Lo que tiende a $0$ es $e^{-b}$, no el área.`, r`It is $e^{-b}$ that tends to $0$, not the area.`)] }),
      ],
      tipp: t(r`Eine Stammfunktion von $e^{-x}$ ist $-e^{-x}$. Stelle damit eine Formel für $A(b)$ auf.`, r`Una primitiva de $e^{-x}$ es $-e^{-x}$. Escribe con ella una fórmula para $A(b)$.`, r`An antiderivative of $e^{-x}$ is $-e^{-x}$. Use it to write a formula for $A(b)$.`),
      schritte: [
        s(t('Formel für A(b)', 'Fórmula para A(b)', 'Formula for A(b)'), r`$$\begin{aligned}A(b)&=\int_0^be^{-x}\,dx=\Big[-e^{-x}\Big]_0^b\\&=-e^{-b}-(-1)=1-e^{-b}\end{aligned}$$`),
        s(t('Einsetzen', 'Sustituir', 'Substitute'), r`$$A(2)=1-e^{-2}\approx0.865$$`),
        s(t('Grenze suchen', 'Buscar el límite superior', 'Find the upper limit'), r`$$1-e^{-b}=0.75$$`, r`$$e^{-b}=0.25\RA b=-\ln0.25$$`, r`$$-\ln0.25\approx1.39$$`),
        s(t('Auf lange Sicht', 'A largo plazo', 'In the long run'), t(r`$e^{-b}$ geht gegen $0$, bleibt aber positiv. Deshalb kommt $1-e^{-b}$ der $1$ beliebig nahe und bleibt immer darunter.`, r`$e^{-b}$ tiende a $0$, pero sigue siendo positivo. Por eso $1-e^{-b}$ se acerca a $1$ tanto como quieras y siempre queda por debajo.`, r`$e^{-b}$ tends to $0$ but stays positive. So $1-e^{-b}$ gets as close to $1$ as you like and always stays below it.`)),
      ],
    },
  ],
};
