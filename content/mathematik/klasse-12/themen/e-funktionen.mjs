import { t, r, s, zahl, menge, wahl } from '../../../helfer.mjs';

const { exp } = Math;

export default {
  id: 'e-funktionen', reihe: 20, bereich: 'ableitungen', farbe: 'pink', vorher: ['produkt-kettenregel', 'klasse-11/exponentiell', 'klasse-11/monotonie'],
  slug: t('e-funktionen', 'funciones-con-e', 'functions-with-e'),
  titel: t('e-Funktionen untersuchen', 'Estudiar funciones con e', 'Studying functions with e'),
  kurz: t(
    'Nullstellen, Steigung und Extrempunkte, wenn die Variable im Exponenten steht.',
    'Ceros, pendiente y extremos cuando la variable está en el exponente.',
    'Zeros, gradient and extrema when the variable is in the exponent.',
  ),
  suche: t(
    'natürliche Exponentialfunktion Eulersche Zahl Logarithmus Exponentialgleichung Extremstelle Vorzeichenwechsel Abkühlung Grenzwert',
    'función exponencial natural número de Euler logaritmo ecuación exponencial extremo cambio de signo enfriamiento límite',
    'natural exponential function Euler number logarithm exponential equation extremum sign change cooling limit',
  ),
  merke: [
    { titel: t('Ableiten', 'Derivar', 'Differentiating'), text: [
      t(r`Mit $e\approx2.718$ gilt: $e^x$ ist seine eigene Ableitung. Mit einem Faktor im Exponenten kommt die innere Ableitung dazu:`, r`Con $e\approx2.718$ vale: $e^x$ es su propia derivada. Con un factor en el exponente se añade la derivada interior:`, r`With $e\approx2.718$, $e^x$ is its own derivative. A factor in the exponent adds the inner derivative:`),
      r`$$f(x)=e^{kx}\RA f'(x)=k\mul e^{kx}$$`,
    ] },
    { titel: t('Immer positiv', 'Siempre positiva', 'Always positive'), text: [t(
      r`Eine Potenz von $e$ wird nie $0$ und nie negativ. In $(x-2)\mul e^x=0$ muss also $x-2=0$ sein. Für $a>0$ hat $e^x=a$ die Lösung $x=\ln a$.`,
      r`Una potencia de $e$ nunca es $0$ ni negativa. En $(x-2)\mul e^x=0$ tiene que ser $x-2=0$. Para $a>0$, la ecuación $e^x=a$ tiene la solución $x=\ln a$.`,
      r`A power of $e$ is never $0$ and never negative. So $(x-2)\mul e^x=0$ requires $x-2=0$. For $a>0$, the equation $e^x=a$ has the solution $x=\ln a$.`)] },
    { titel: t('Extrempunkt am Vorzeichen erkennen', 'Reconocer un extremo por el signo', 'Using the sign to find an extremum'), text: [t(
      r`Klammere in $f'(x)$ die e-Potenz aus. Das Vorzeichen hängt dann nur vom anderen Faktor ab. Wechselt es von $-$ nach $+$, liegt ein Tiefpunkt vor, von $+$ nach $-$ ein Hochpunkt. Die zweite Ableitung brauchst du nicht.`,
      r`Saca la potencia de $e$ como factor común en $f'(x)$. El signo depende entonces solo del otro factor. Si cambia de $-$ a $+$, hay un mínimo; de $+$ a $-$, un máximo. No necesitas la segunda derivada.`,
      r`Factor out the power of $e$ in $f'(x)$. The sign then depends only on the other factor. A change from $-$ to $+$ gives a minimum, from $+$ to $-$ a maximum. You do not need the second derivative.`)] },
    { titel: t('Weit rechts und weit links', 'Muy a la derecha y muy a la izquierda', 'Far right and far left'), text: [t(
      r`Für $x\to\infty$ geht $e^{-x}$ gegen $0$, und zwar so schnell, dass auch $x^n\mul e^{-x}$ gegen $0$ geht. Für $x\to-\infty$ gehen $e^x$ und $x^n\mul e^x$ gegen $0$.`,
      r`Cuando $x\to\infty$, $e^{-x}$ tiende a $0$, y tan rápido que también $x^n\mul e^{-x}$ tiende a $0$. Cuando $x\to-\infty$, $e^x$ y $x^n\mul e^x$ tienden a $0$.`,
      r`As $x\to\infty$, $e^{-x}$ tends to $0$, so fast that $x^n\mul e^{-x}$ tends to $0$ as well. As $x\to-\infty$, $e^x$ and $x^n\mul e^x$ tend to $0$.`)] },
  ],
  beispiel: {
    aufgabe: [t(
      r`Gegeben ist $f(x)=(x-1)\mul e^{0.5x}$. Hat der Graph einen Hochpunkt oder einen Tiefpunkt? Berechne ihn und begründe mit dem Vorzeichen von $f'(x)$.`,
      r`Sea $f(x)=(x-1)\mul e^{0.5x}$. ¿Tiene la gráfica un máximo o un mínimo? Calcúlalo y justifica con el signo de $f'(x)$.`,
      r`Let $f(x)=(x-1)\mul e^{0.5x}$. Does the graph have a maximum or a minimum? Find it and justify your answer with the sign of $f'(x)$.`)],
    schritte: [
      s(t('Ableiten', 'Derivar', 'Differentiate'), t('Produktregel, beim zweiten Faktor Kettenregel:', 'Regla del producto y, en el segundo factor, regla de la cadena:', 'Product rule, with the chain rule for the second factor:'),
        r`$$f'(x)=e^{0.5x}+(x-1)\mal0.5e^{0.5x}$$`, r`$$f'(x)=(0.5x+0.5)\mul e^{0.5x}$$`),
      s(t('Nullstelle der Ableitung', 'Cero de la derivada', 'Zero of the derivative'), t(r`Es ist $e^{0.5x}>0$, also zählt nur die Klammer:`, r`Como $e^{0.5x}>0$, solo cuenta el paréntesis:`, r`Since $e^{0.5x}>0$, only the bracket matters:`), r`$$0.5x+0.5=0\RA x=-1$$`),
      s(t('Vorzeichen prüfen', 'Revisar el signo', 'Check the sign'),
        { tabelle: [['', r`$x<-1$`, r`$x>-1$`], [r`$f'(x)$`, r`$-$`, r`$+$`]] },
        t('Der Graph fällt erst und steigt dann: Tiefpunkt.', 'La gráfica primero baja y luego sube: es un mínimo.', 'The graph falls first and then rises: a minimum.')),
      s(t('Höhe berechnen', 'Calcular la altura', 'Find the height'), r`$$f(-1)=-2e^{-0.5}\approx-1.21$$`),
    ],
    bild: {
      plot: { x: [-7, 3], y: [-2, 4], kurven: [{ f: (x) => (x - 1) * exp(0.5 * x), n: 'f', nx: 1.6, ny: -4 }], punkte: [{ x: -1, y: -2 * exp(-0.5), n: 'T', lage: 'u' }] },
      alt: t('Der Graph nähert sich links von unten der x-Achse, hat bei x = −1 einen Tiefpunkt, schneidet die x-Achse bei x = 1 und steigt dann steil', 'La gráfica se acerca por la izquierda al eje x desde abajo, tiene un mínimo en x = −1, corta el eje x en x = 1 y luego sube con fuerza', 'On the left the graph approaches the x-axis from below; it has a minimum at x = −1, crosses the x-axis at x = 1 and then rises steeply'),
    },
    antwort: t(r`Der Graph hat den Tiefpunkt $\pt{T}{-1}{-2e^{-0.5}}$, das ist rund $\pt{T}{-1}{-1.21}$.`, r`La gráfica tiene el mínimo $\pt{T}{-1}{-2e^{-0.5}}$, aproximadamente $\pt{T}{-1}{-1.21}$.`, r`The graph has the minimum $\pt{T}{-1}{-2e^{-0.5}}$, roughly $\pt{T}{-1}{-1.21}$.`),
  },
  fehler: [
    { titel: t('Den Exponenten verringern', 'Bajar el exponente', 'Lowering the exponent'), text: [t(
      r`Die Potenzregel gilt für $x^n$, nicht für $e^x$. Die Ableitung von $e^{3x}$ ist $3e^{3x}$ und nicht $3x\mul e^{3x-1}$.`,
      r`La regla de la potencia vale para $x^n$, no para $e^x$. La derivada de $e^{3x}$ es $3e^{3x}$ y no $3x\mul e^{3x-1}$.`,
      r`The power rule is for $x^n$, not for $e^x$. The derivative of $e^{3x}$ is $3e^{3x}$, not $3x\mul e^{3x-1}$.`)] },
    { titel: t('Eine Nullstelle zu viel', 'Un cero de más', 'One zero too many'), text: [t(
      r`$e^{x}=0$ hat keine Lösung. Schreibe diesen Satz hin, statt $\ln0$ zu rechnen.`,
      r`$e^{x}=0$ no tiene solución. Escribe esa frase en lugar de calcular $\ln0$.`,
      r`$e^{x}=0$ has no solution. Write this down instead of trying $\ln0$.`)] },
    { titel: t('Nur f′(x) = 0 angeben', 'Dar solo f′(x) = 0', 'Only stating f′(x) = 0'), text: [t(
      'Eine Nullstelle der Ableitung ist erst ein Kandidat. Erst der Vorzeichenwechsel zeigt, dass es ein Extrempunkt ist.',
      'Un cero de la derivada es solo un candidato. El cambio de signo es lo que demuestra que hay un extremo.',
      'A zero of the derivative is only a candidate. The sign change shows that it is an extremum.')] },
  ],
  aufgaben: [
    {
      id: 'gleichungen-mit-e', niveau: 1, punkte: 3, rechner: true,
      titel: t('Zwei Gleichungen', 'Dos ecuaciones', 'Two equations'),
      aufgabe: [t('Löse die Gleichungen. Runde auf zwei Nachkommastellen, wenn nötig.', 'Resuelve las ecuaciones. Redondea a dos decimales si hace falta.', 'Solve the equations. Round to two decimal places if necessary.')],
      felder: [
        zahl(t(r`$(x+4)\mul e^{3x}=0$ für $x=$`, r`$(x+4)\mul e^{3x}=0$ para $x=$`, r`$(x+4)\mul e^{3x}=0$ for $x=$`), -4, (m) => m.nullstellen((x) => (x + 4) * exp(3 * x), -6, 6)[0]),
        zahl(t(r`$2e^{x-1}=10$ für $x\approx$`, r`$2e^{x-1}=10$ para $x\approx$`, r`$2e^{x-1}=10$ for $x\approx$`), 2.61, (m) => m.nullstellen((x) => 2 * exp(x - 1) - 10, -6, 6)[0], { tol: 0.005, fallen: [[1.61, t(r`Das ist $x-1$. Löse noch nach $x$ auf.`, r`Eso es $x-1$. Falta despejar $x$.`, r`That is $x-1$. You still have to solve for $x$.`), () => Math.log(5)]] }),
      ],
      tipp: t('Ein Produkt ist null, wenn ein Faktor null ist. Bei der anderen Gleichung muss die e-Potenz erst allein stehen.', 'Un producto es cero si uno de sus factores es cero. En la otra ecuación, primero hay que dejar sola la potencia de e.', 'A product is zero if one of its factors is zero. In the other equation the power of e has to stand alone first.'),
      schritte: [
        s(t('Produkt', 'Producto', 'Product'), t(r`$e^{3x}$ ist nie $0$. Es bleibt:`, r`$e^{3x}$ nunca es $0$. Queda:`, r`$e^{3x}$ is never $0$. This leaves:`), r`$$x+4=0\RA x=-4$$`),
        s(t('e-Potenz allein stellen', 'Dejar sola la potencia de e', 'Isolate the power of e'), r`$$2e^{x-1}=10$$`, r`$$e^{x-1}=5$$`),
        s(t('Logarithmieren', 'Aplicar logaritmos', 'Take logarithms'), r`$$x-1=\ln5$$`, r`$$x=1+\ln5\approx2.61$$`),
      ],
    },
    {
      id: 'tangente-am-start', niveau: 1, punkte: 3, rechner: false,
      titel: t('Die Tangente am Start', 'La tangente al inicio', 'The tangent at the start'),
      aufgabe: [t(r`Gegeben ist $f(x)=6e^{-0.5x}$.`, r`Sea $f(x)=6e^{-0.5x}$.`, r`Let $f(x)=6e^{-0.5x}$.`)],
      felder: [
        wahl(t(r`Welcher Term ist $f'(x)$?`, r`¿Qué expresión es $f'(x)$?`, r`Which expression is $f'(x)$?`),
          [r`$6e^{-0.5x}$`, r`$-3e^{-0.5x}$`, r`$-3x\mul e^{-0.5x-1}$`, r`$5.5e^{-0.5x}$`], 1, (m) => m.eine(m.d((x) => 6 * exp(-0.5 * x))),
          { warum: [
            t(r`Es fehlt die innere Ableitung $-0.5$.`, r`Falta la derivada interior $-0.5$.`, r`The inner derivative $-0.5$ is missing.`),
            null,
            t('Das ist die Potenzregel. Sie gilt hier nicht.', 'Esa es la regla de la potencia. Aquí no vale.', 'That is the power rule. It does not apply here.'),
            t('Die innere Ableitung wird multipliziert, nicht addiert.', 'La derivada interior se multiplica, no se suma.', 'The inner derivative is multiplied, not added.')] }),
        zahl(t(r`Die Tangente im Punkt $\pt{P}{0}{6}$ schneidet die $x$-Achse bei $x=$`, r`La tangente en el punto $\pt{P}{0}{6}$ corta el eje $x$ en $x=$`, r`The tangent at the point $\pt{P}{0}{6}$ crosses the $x$-axis at $x=$`), 2, (m) => { const [k, b] = m.tangente((x) => 6 * exp(-0.5 * x), 0); return -b / k; }),
      ],
      tipp: t(r`Die Steigung der Tangente ist $f'(0)$. Der $y$-Achsenabschnitt ist gegeben.`, r`La pendiente de la tangente es $f'(0)$. El corte con el eje $y$ está dado.`, r`The gradient of the tangent is $f'(0)$. The $y$-intercept is given.`),
      schritte: [
        s(t('Ableiten', 'Derivar', 'Differentiate'), r`$$\begin{aligned}f'(x)&=6\mal(-0.5)\mul e^{-0.5x}\\&=-3e^{-0.5x}\end{aligned}$$`),
        s(t('Tangente aufstellen', 'Escribir la tangente', 'Set up the tangent'), r`$$f'(0)=-3\mal1=-3$$`, r`$$t(x)=-3x+6$$`),
        s(t('Schnitt mit der x-Achse', 'Corte con el eje x', 'Where it meets the x-axis'), r`$$-3x+6=0\RA x=2$$`,
          { plot: { x: [-1, 6], y: [-1, 8], kurven: [{ f: (x) => 6 * exp(-0.5 * x), n: 'f', nx: 3, ny: -6 }, { f: (x) => 6 - 3 * x, stil: 'sek', n: 't', nx: 1.9, ny: -8 }], punkte: [{ x: 0, y: 6, n: 'P' }, { x: 2, y: 0 }] },
            alt: t('Fallender Graph, der sich der x-Achse nähert, mit der Tangente in P, die die x-Achse bei x = 2 schneidet', 'Gráfica decreciente que se acerca al eje x, con la tangente en P, que corta el eje x en x = 2', 'Falling graph approaching the x-axis, with the tangent at P crossing the x-axis at x = 2') }),
      ],
    },
    {
      id: 'ersetzen', niveau: 2, punkte: 4, rechner: true,
      titel: t('Ersetzen und lösen', 'Sustituir y resolver', 'Substitute and solve'),
      aufgabe: [t(r`Löse die Gleichung $e^{2x}-e^x-12=0$. Setze dazu $u=e^x$.`, r`Resuelve la ecuación $e^{2x}-e^x-12=0$. Usa para ello $u=e^x$.`, r`Solve the equation $e^{2x}-e^x-12=0$. To do so, let $u=e^x$.`)],
      felder: [
        menge(t(r`Welche Werte für $u$ liefert die quadratische Gleichung?`, r`¿Qué valores de $u$ da la ecuación de segundo grado?`, r`Which values of $u$ does the quadratic equation give?`), [-3, 4], (m) => m.nullstellen((u) => u * u - u - 12, -9.3, 9.1)),
        zahl(t(r`Wie viele Lösungen hat die Gleichung in $x$?`, r`¿Cuántas soluciones tiene la ecuación en $x$?`, r`How many solutions does the equation in $x$ have?`), 1, (m) => m.nullstellen((x) => exp(2 * x) - exp(x) - 12, -9.3, 5.1).length, { fallen: [[2, t(r`Kann $e^x$ jeden dieser Werte annehmen?`, r`¿Puede $e^x$ tomar cada uno de esos valores?`, r`Can $e^x$ take each of these values?`), (m) => m.nullstellen((u) => u * u - u - 12, -9.3, 9.1).length]] }),
        zahl(t(r`Größte Lösung, auf zwei Nachkommastellen gerundet: $x\approx$`, r`Mayor solución, redondeada a dos decimales: $x\approx$`, r`Greatest solution, rounded to two decimal places: $x\approx$`), 1.39, (m) => m.nullstellen((x) => exp(2 * x) - exp(x) - 12, -9.3, 5.1).at(-1), { tol: 0.005, fallen: [[4, t(r`Das ist $u$. Gesucht ist $x$ mit $e^x=u$.`, r`Eso es $u$. Se busca $x$ con $e^x=u$.`, r`That is $u$. You need $x$ with $e^x=u$.`), (m) => m.nullstellen((u) => u * u - u - 12, 0.1, 9.1)[0]]] }),
      ],
      tipp: t(r`Es ist $e^{2x}=(e^x)^2$. So entsteht eine quadratische Gleichung.`, r`Se cumple $e^{2x}=(e^x)^2$. Así aparece una ecuación de segundo grado.`, r`We have $e^{2x}=(e^x)^2$. This gives a quadratic equation.`),
      schritte: [
        s(t('Ersetzen', 'Sustituir', 'Substitute'), r`$$u^2-u-12=(u-4)(u+3)=0$$`, t(r`Das ergibt $u=4$ oder $u=-3$.`, r`Eso da $u=4$ o $u=-3$.`, r`This gives $u=4$ or $u=-3$.`)),
        s(t('Zurück zu x', 'Volver a x', 'Back to x'), t(r`$e^x=-3$ ist unmöglich, denn $e^x$ ist immer positiv. Es bleibt $1$ Lösung:`, r`$e^x=-3$ es imposible, porque $e^x$ siempre es positiva. Queda $1$ solución:`, r`$e^x=-3$ is impossible because $e^x$ is always positive. This leaves $1$ solution:`), r`$$e^x=4\RA x=\ln4\approx1.39$$`),
      ],
    },
    {
      id: 'immer-ueber-der-achse', niveau: 2, punkte: 5, rechner: true,
      titel: t('Bleibt der Graph über der Achse?', '¿La gráfica queda sobre el eje?', 'Does the graph stay above the axis?'),
      aufgabe: [t(r`Gegeben ist $f(x)=e^x-2x$. Runde auf zwei Nachkommastellen.`, r`Sea $f(x)=e^x-2x$. Redondea a dos decimales.`, r`Let $f(x)=e^x-2x$. Round to two decimal places.`)],
      felder: [
        zahl(t(r`Der tiefste Punkt liegt bei $x\approx$`, r`El punto más bajo está en $x\approx$`, r`The lowest point is at $x\approx$`), 0.69, (m) => m.extrem((x) => exp(x) - 2 * x, -3, 3), { tol: 0.005 }),
        zahl(t(r`Der kleinste Funktionswert ist ungefähr`, r`El menor valor de la función es aproximadamente`, r`The smallest value of the function is about`), 0.61, (m) => -m.gipfel((x) => 2 * x - exp(x), -3, 3), { tol: 0.006 }),
        wahl(t(r`Wie viele Nullstellen hat $f$?`, r`¿Cuántos ceros tiene $f$?`, r`How many zeros does $f$ have?`), [t('keine', 'ninguno', 'none'), t('genau eine', 'exactamente uno', 'exactly one'), t('genau zwei', 'exactamente dos', 'exactly two')], 0, (m) => m.nullstellen((x) => exp(x) - 2 * x, -20, 20).length,
          { warum: [null,
            t(r`Dann müsste der tiefste Punkt genau auf der $x$-Achse liegen.`, r`Entonces el punto más bajo tendría que estar justo en el eje $x$.`, r`Then the lowest point would have to lie exactly on the $x$-axis.`),
            t(r`Dafür müsste der kleinste Funktionswert negativ sein.`, r`Para eso el menor valor de la función tendría que ser negativo.`, r`For that, the smallest value of the function would have to be negative.`)] }),
      ],
      tipp: t(r`Setze $f'(x)=0$. Vergleiche danach den kleinsten Wert mit $0$.`, r`Plantea $f'(x)=0$. Después compara el menor valor con $0$.`, r`Set $f'(x)=0$. Then compare the smallest value with $0$.`),
      schritte: [
        s(t('Ableitung null setzen', 'Igualar la derivada a cero', 'Set the derivative to zero'), r`$$f'(x)=e^x-2$$`, r`$$e^x=2\RA x=\ln2$$`, r`$$\ln2\approx0.69$$`),
        s(t('Art bestimmen', 'Determinar el tipo', 'Find the type'), t(r`Links davon ist $e^x<2$ und $f'(x)$ negativ, rechts davon positiv. Es ist der tiefste Punkt des ganzen Graphen.`, r`A la izquierda, $e^x<2$ y $f'(x)$ es negativa; a la derecha, positiva. Es el punto más bajo de toda la gráfica.`, r`To the left, $e^x<2$ and $f'(x)$ is negative; to the right it is positive. It is the lowest point of the whole graph.`)),
        s(t('Kleinster Wert', 'Menor valor', 'Smallest value'), r`$$f(\ln2)=2-2\ln2\approx0.61$$`),
        s(t('Folgerung', 'Conclusión', 'Conclusion'), t(r`Der kleinste Wert ist größer als $0$. Also hat $f$ keine Nullstelle.`, r`El menor valor es mayor que $0$. Por tanto, $f$ no tiene ceros.`, r`The smallest value is greater than $0$. So $f$ has no zeros.`)),
      ],
    },
    {
      id: 'tee-kuehlt-ab', niveau: 2, punkte: 5, rechner: true,
      titel: t('Der Tee kühlt ab', 'El té se enfría', 'The tea cools down'),
      aufgabe: [t(
        r`Eine Tasse Tee steht in der Küche. Ihre Temperatur in °C nach $t$ Minuten beschreibt das Modell $T(t)=21+64e^{-0.05t}$.`,
        r`Una taza de té está en la cocina. Su temperatura en °C después de $t$ minutos se describe con el modelo $T(t)=21+64e^{-0.05t}$.`,
        r`A cup of tea is standing in the kitchen. Its temperature in °C after $t$ minutes is described by the model $T(t)=21+64e^{-0.05t}$.`)],
      felder: [
        zahl(t(r`Welcher Temperatur nähert sich der Tee auf lange Sicht (in °C)?`, r`¿A qué temperatura se acerca el té a largo plazo (en °C)?`, r`What temperature does the tea approach in the long run (in °C)?`), 21, (m) => m.grenzwert((x) => 21 + 64 * exp(-0.05 * x)), { fallen: [[85, t(r`Das ist die Temperatur zu Beginn.`, r`Esa es la temperatura al inicio.`, r`That is the temperature at the start.`), () => 21 + 64 * exp(0)]] }),
        zahl(t(r`Momentane Änderungsrate zu Beginn (in °C pro Minute)`, r`Tasa de cambio instantánea al inicio (en °C por minuto)`, r`Instantaneous rate of change at the start (in °C per minute)`), -3.2, (m) => m.d((x) => 21 + 64 * exp(-0.05 * x))(0), { fallen: [[3.2, t('Der Tee wird kälter. Welches Vorzeichen passt?', 'El té se enfría. ¿Qué signo corresponde?', 'The tea is getting colder. Which sign fits?'), () => 64 * 0.05]] }),
        zahl(t(r`Nach wie vielen Minuten hat er $45$ °C (eine Nachkommastelle)?`, r`¿Después de cuántos minutos está a $45$ °C (un decimal)?`, r`After how many minutes is it at $45$ °C (one decimal place)?`), 19.6, (m) => m.nullstellen((x) => 21 + 64 * exp(-0.05 * x) - 45, 0, 60)[0], { tol: 0.05 }),
      ],
      tipp: t(r`Der Summand mit der e-Potenz wird immer kleiner. Ziehe für die letzte Frage zuerst $21$ ab.`, r`El sumando con la potencia de $e$ se hace cada vez más pequeño. Para la última pregunta, resta primero $21$.`, r`The term with the power of $e$ gets smaller and smaller. For the last question, subtract $21$ first.`),
      schritte: [
        s(t('Lange warten', 'Esperar mucho', 'Wait a long time'), t(r`Für $t\to\infty$ geht $e^{-0.05t}$ gegen $0$. Übrig bleibt $21$, die Temperatur der Küche.`, r`Cuando $t\to\infty$, $e^{-0.05t}$ tiende a $0$. Queda $21$, la temperatura de la cocina.`, r`As $t\to\infty$, $e^{-0.05t}$ tends to $0$. What remains is $21$, the temperature of the kitchen.`)),
        s(t('Ableiten', 'Derivar', 'Differentiate'), r`$$\begin{aligned}T'(t)&=64\mal(-0.05)\mul e^{-0.05t}\\&=-3.2e^{-0.05t}\end{aligned}$$`, r`$$T'(0)=-3.2$$`, t(r`Zu Beginn sinkt die Temperatur um etwa $3.2$ °C pro Minute.`, r`Al inicio, la temperatura baja unos $3.2$ °C por minuto.`, r`At the start the temperature falls by about $3.2$ °C per minute.`)),
        s(t('Gleichung lösen', 'Resolver la ecuación', 'Solve the equation'), r`$$21+64e^{-0.05t}=45$$`, r`$$e^{-0.05t}=\frac{24}{64}=0.375$$`, r`$$t=\frac{\ln0.375}{-0.05}\approx19.6$$`),
      ],
    },
    { id: 'zwei-wendepunkte', niveau: 3, punkte: 7, rechner: false,
      titel: t('Zwei Wendepunkte', 'Dos puntos de inflexión', 'Two points of inflection'),
      aufgabe: [t(r`Gegeben ist $f(x)=(x^2-4x+5)\mul e^x$. Zur Kontrolle: $f'(x)=(x-1)^2\mul e^x$.`, r`Sea $f(x)=(x^2-4x+5)\mul e^x$. Para comprobar: $f'(x)=(x-1)^2\mul e^x$.`, r`Let $f(x)=(x^2-4x+5)\mul e^x$. To check your work: $f'(x)=(x-1)^2\mul e^x$.`)],
      felder: [
        wahl(t(r`Welcher Term ist $f''(x)$?`, r`¿Qué expresión es $f''(x)$?`, r`Which formula is $f''(x)$?`), [r`$2\mul(x-1)\mul e^x$`, r`$(x^2-1)\mul e^x$`, r`$(x-1)^2\mul e^x$`, r`$(x^2-4x+3)\mul e^x$`], 1, (m) => m.eine(m.d((x) => (x - 1) ** 2 * Math.exp(x))), { warum: [
          t('Hier fehlt der zweite Summand der Produktregel.', 'Falta el segundo sumando de la regla del producto.', 'The second term of the product rule is missing.'),
          null,
          t(r`Nur die e-Potenz bleibt beim Ableiten gleich, die Klammer nicht.`, r`Al derivar, solo la potencia de e queda igual; el paréntesis no.`, r`Only the power of e stays the same when you differentiate, not the bracket.`),
          t(r`Das Vorzeichen stimmt nicht: $2\mul(x-1)$ wird addiert, nicht abgezogen.`, r`El signo no es correcto: $2\mul(x-1)$ se suma, no se resta.`, r`The sign is wrong: $2\mul(x-1)$ is added, not subtracted.`)] }),
        menge(t('Wendestellen', 'Valores de x con punto de inflexión', 'Values of x at the points of inflection'), [-1, 1], (m) => m.nullstellen(m.d((x) => (x - 1) ** 2 * Math.exp(x)), -12, 5)),
        wahl(t(r`Was ist bei $x=1$ besonders?`, r`¿Qué tiene de especial $x=1$?`, r`What is special about $x=1$?`), [t('Dort ist ein Tiefpunkt.', 'Ahí hay un mínimo.', 'There is a minimum there.'), t('Dort ist die Wendetangente waagerecht.', 'Ahí la tangente de inflexión es horizontal.', 'The tangent at this point of inflection is horizontal.'), t('Dort schneidet der Graph die x-Achse.', 'Ahí la gráfica corta el eje x.', 'The graph crosses the x-axis there.')], 1, (m) => { const g = (x) => (x * x - 4 * x + 5) * Math.exp(x), a = m.art((x) => (x - 1) ** 2 * Math.exp(x), 1); return a === 1 ? 0 : a === 2 && g(1) > 0 ? 1 : 2; }, { warum: [
          t(r`$f'(x)=(x-1)^2\mul e^x$ ist nie negativ. Ohne Vorzeichenwechsel gibt es keinen Extrempunkt.`, r`$f'(x)=(x-1)^2\mul e^x$ nunca es negativa. Sin cambio de signo no hay extremo.`, r`$f'(x)=(x-1)^2\mul e^x$ is never negative. Without a sign change there is no turning point.`),
          null,
          t(r`Es ist $f(1)=2e$, also nicht null.`, r`$f(1)=2e$, así que no es cero.`, r`$f(1)=2e$, so it is not zero.`)] }),
      ],
      tipp: t(r`Leite $(x-1)^2\mul e^x$ mit der Produktregel ab und klammere $e^x$ aus.`, r`Deriva $(x-1)^2\mul e^x$ con la regla del producto y saca $e^x$ como factor común.`, r`Differentiate $(x-1)^2\mul e^x$ with the product rule and factor out $e^x$.`),
      schritte: [
        s(t('Zweite Ableitung', 'Segunda derivada', 'Second derivative'), r`$$\begin{aligned}&\big(2\mul(x-1)+(x-1)^2\big)\mul e^x\\&=(x^2-1)\mul e^x\end{aligned}$$`),
        s(t('Nullstellen mit Vorzeichenwechsel', 'Ceros con cambio de signo', 'Zeros with a sign change'), t(r`Es zählt nur $x^2-1=0$, also $x=-1$ und $x=1$.`, r`Solo cuenta $x^2-1=0$, es decir, $x=-1$ y $x=1$.`, r`Only $x^2-1=0$ matters, so $x=-1$ and $x=1$.`), { tabelle: [['', '$x<-1$', '$-1<x<1$'], [r`$f''(x)$`, '$+$', '$-$']] }, { tabelle: [['', '$-1<x<1$', '$x>1$'], [r`$f''(x)$`, '$-$', '$+$']] }),
        s(t(r`Die Stelle $x=1$`, r`El valor $x=1$`, r`The value $x=1$`), r`$$f'(1)=0$$`, t('Die Steigung ist dort null, wechselt aber das Vorzeichen nicht. Der Wendepunkt ist ein Sattelpunkt.', 'La pendiente es cero ahí, pero no cambia de signo. El punto de inflexión es un punto de silla.', 'The gradient is zero there but does not change sign. This point of inflection is a stationary point, also called a saddle point.')),
      ] },
    {
      id: 'parameter-gesucht', niveau: 3, punkte: 5, rechner: true,
      titel: t('Der passende Parameter', 'El parámetro adecuado', 'The right parameter'),
      aufgabe: [t(
        r`Für jede Zahl $k$ ist $f_k(x)=(x-k)\mul e^x$. Eine dieser Funktionen hat ihren Extrempunkt bei $x=2$.`,
        r`Para cada número $k$ sea $f_k(x)=(x-k)\mul e^x$. Una de estas funciones tiene su extremo en $x=2$.`,
        r`For every number $k$ let $f_k(x)=(x-k)\mul e^x$. One of these functions has its turning point at $x=2$.`)],
      felder: [
        zahl(r`$k=$`, 3, (m) => m.nullstellen((k) => m.d((x) => (x - k) * exp(x))(2), -9, 9)[0], { fallen: [[2, t(r`Dann liegt bei $x=2$ die Nullstelle von $f_k$, nicht der Extrempunkt.`, r`Entonces en $x=2$ está el cero de $f_k$, no el extremo.`, r`Then $x=2$ is the zero of $f_k$, not the turning point.`), (m) => m.erste((k) => (2 - k) * exp(2) === 0)]] }),
        wahl(t('Welche Begründung passt zur Art des Extrempunkts?', '¿Qué argumento justifica el tipo de extremo?', 'Which argument shows the type of turning point?'), [
          t(r`$f_k'$ wechselt bei $x=2$ von $+$ nach $-$: Hochpunkt.`, r`$f_k'$ cambia en $x=2$ de $+$ a $-$: máximo.`, r`$f_k'$ changes from $+$ to $-$ at $x=2$: maximum.`),
          t(r`$f_k'$ wechselt bei $x=2$ von $-$ nach $+$: Tiefpunkt.`, r`$f_k'$ cambia en $x=2$ de $-$ a $+$: mínimo.`, r`$f_k'$ changes from $-$ to $+$ at $x=2$: minimum.`),
          t(r`$f_k'$ wechselt das Vorzeichen bei $x=2$ nicht: Sattelpunkt.`, r`$f_k'$ no cambia de signo en $x=2$: punto de silla.`, r`$f_k'$ does not change sign at $x=2$: saddle point.`),
        ], 1, (m) => m.art(m.d((x) => (x - 3) * exp(x)), 2),
          { warum: [
            t(r`Setze eine Zahl links von $2$ in $f_k'$ ein. Welches Vorzeichen kommt heraus?`, r`Sustituye en $f_k'$ un número a la izquierda de $2$. ¿Qué signo sale?`, r`Put a number to the left of $2$ into $f_k'$. Which sign do you get?`), null,
            t(r`$f_k'$ ist eine e-Potenz mal ein linearer Faktor. Ein linearer Faktor wechselt an seiner Nullstelle immer das Vorzeichen.`, r`$f_k'$ es una potencia de e por un factor lineal. Un factor lineal siempre cambia de signo en su cero.`, r`$f_k'$ is a power of e times a linear factor. A linear factor always changes sign at its zero.`)] }),
        zahl(t(r`$y$-Koordinate des Extrempunkts (zwei Nachkommastellen)`, r`Coordenada $y$ del extremo (dos decimales)`, r`$y$-coordinate of the turning point (two decimal places)`), -7.39, (m) => -m.gipfel((x) => -(x - 3) * exp(x), 0, 3), { tol: 0.006 }),
      ],
      tipp: t(r`Leite mit $k$ als fester Zahl ab und klammere $e^x$ aus.`, r`Deriva tratando $k$ como un número fijo y saca $e^x$ como factor común.`, r`Differentiate with $k$ as a fixed number and factor out $e^x$.`),
      schritte: [
        s(t('Allgemein ableiten', 'Derivar en general', 'Differentiate in general'), r`$$\begin{aligned}f_k'(x)&=e^x+(x-k)\mul e^x\\&=(x-k+1)\mul e^x\end{aligned}$$`),
        s(t('Extremstelle', 'Lugar del extremo', 'Position of the turning point'), t(r`Die Klammer ist $0$ für $x=k-1$. Das soll $2$ sein:`, r`El paréntesis es $0$ para $x=k-1$. Eso debe ser $2$:`, r`The bracket is $0$ for $x=k-1$. This should be $2$:`), r`$$k-1=2\RA k=3$$`),
        s(t('Vorzeichen', 'Signo', 'Sign'), t(r`Für $k=3$ ist die Klammer $x-2$: links von $2$ negativ, rechts positiv. Es ist ein Tiefpunkt.`, r`Para $k=3$, el paréntesis es $x-2$: a la izquierda de $2$ es negativo y a la derecha, positivo. Es un mínimo.`, r`For $k=3$ the bracket is $x-2$: negative to the left of $2$, positive to the right. It is a minimum.`)),
        s(t('Höhe', 'Altura', 'Height'), r`$$\begin{aligned}f_3(2)&=(2-3)\mul e^2\\&=-e^2\approx-7.39\end{aligned}$$`),
      ],
    },
  ],
};
