import { t, r, s, zahl, menge } from '../../../helfer.mjs';

export default {
  id: 'kurvendiskussion', reihe: 160, bereich: 'analysis', farbe: 'blau', vorher: ['monotonie'],
  slug: t('kurvendiskussion', 'estudio-de-funciones', 'analysing-functions'),
  titel: t('Kurvendiskussion', 'Estudio de funciones', 'Analysing functions'),
  kurz: t(
    'Alles zusammen: Nullstellen, Extrema, Wendepunkte, Randwerte und was sie bedeuten.',
    'Todo junto: ceros, extremos, puntos de inflexión, bordes y lo que significan.',
    'Everything together: zeros, turning points, inflection, end values and what they mean.',
  ),
  suche: t(
    'Wendepunkt Wendestelle Randwerte globales Maximum Sachzusammenhang Nullstellen Funktionsuntersuchung stärkster Anstieg',
    'punto de inflexión bordes máximo global contexto ceros análisis de función mayor crecimiento',
    'point of inflection end values global maximum context zeros curve sketching steepest',
  ),
  merke: [
    { titel: t('Der Fahrplan', 'El plan', 'The plan'), text: [t(r`**Nullstellen:** $f(x)=0$. **Extrema:** $f'(x)=0$ und prüfen. **Wendepunkte:** $f''(x)=0$ und prüfen.`, r`**Ceros:** $f(x)=0$. **Extremos:** $f'(x)=0$ y comprobar. **Inflexión:** $f''(x)=0$ y comprobar.`, r`**Zeros:** $f(x)=0$. **Turning points:** $f'(x)=0$ and check. **Inflection:** $f''(x)=0$ and check.`)] },
    { titel: t('Wendestelle', 'Punto de inflexión', 'Point of inflection'), text: [t('Dort ist die Steigung lokal am größten oder am kleinsten. Gilt die Funktion nur in einem Intervall, vergleiche auch die Steigung am Rand.', 'Ahí la pendiente tiene un máximo o un mínimo local. Si la función solo vale en un intervalo, compara también la pendiente en los bordes.', 'There the gradient has a local maximum or minimum. If the function is only valid on an interval, compare the gradient at the ends as well.')] },
    { titel: t('Randwerte', 'Valores en los bordes', 'End values'), text: [t('Gilt die Funktion nur in einem Intervall, vergleiche die Extrema immer mit den Werten am Rand.', 'Si la función solo vale en un intervalo, compara siempre los extremos con los valores en los bordes.', 'If the function is only valid on an interval, always compare the turning points with the values at the ends.')] },
  ],
  beispiel: {
    aufgabe: [t(r`Eine Radtour hat das Höhenprofil $h(x)=2x^3-30x^2+96x+250$ für $0\le x\le9$ ($x$ in km, $h(x)$ in m). Wo ist der tiefste Punkt, und wo ist die Strecke am steilsten, egal ob bergauf oder bergab?`, r`Una ruta en bicicleta tiene el perfil $h(x)=2x^3-30x^2+96x+250$ para $0\le x\le9$ ($x$ en km, $h(x)$ en m). ¿Dónde está el punto más bajo y dónde es más empinada la ruta, sea de subida o de bajada?`, r`A bike ride has the elevation profile $h(x)=2x^3-30x^2+96x+250$ for $0\le x\le9$ ($x$ in km, $h(x)$ in m). Where is the lowest point, and where is the route steepest, uphill or downhill?`)],
    schritte: [
      s(t('Kandidaten im Inneren', 'Candidatos en el interior', 'Candidates inside'), r`$$h'(x)=6x^2-60x+96$$`, t(r`$h'(x)=0$, durch $6$ geteilt:`, r`$h'(x)=0$, dividido entre $6$:`, r`$h'(x)=0$, divided by $6$:`), r`$$x^2-10x+16=0\RA x_{1,2}=5\pm3$$`, t(r`Also $x_1=2$ und $x_2=8$.`, r`Así, $x_1=2$ y $x_2=8$.`, r`So $x_1=2$ and $x_2=8$.`)),
      s(t('Höhen vergleichen, auch am Rand', 'Comparar alturas, también en los bordes', 'Compare heights, also at the ends'), { tabelle: [['$x$', '$0$', '$2$', '$8$', '$9$'], ['$h(x)$', '$250$', '$338$', '$122$', '$142$']] }, t(r`Der kleinste Wert steht bei $x=8$.`, r`El valor menor está en $x=8$.`, r`The smallest value is at $x=8$.`)),
      s(t('Kandidaten für die steilste Stelle', 'Candidatos para el punto más empinado', 'Candidates for the steepest point'), r`$$h''(x)=12x-60$$`, r`$$12x-60=0\RA x=5$$`, t('Auch hier zählen die Ränder mit:', 'También aquí cuentan los bordes:', 'The ends count here as well:'), { tabelle: [['$x$', '$0$', '$5$', '$9$'], [r`$h'(x)$`, '$96$', '$-54$', '$42$']] }, t(r`Bei $x=5$ geht es am steilsten bergab. Der Anstieg am Start ist aber noch steiler.`, r`En $x=5$ está la bajada más fuerte. Pero la subida del inicio es aún más empinada.`, r`The steepest descent is at $x=5$. But the climb at the start is even steeper.`)),
    ],
    bild: { plot: { x: [0, 9], y: [0, 400], sy: 50, kurven: [{ f: (x) => 2 * x ** 3 - 30 * x ** 2 + 96 * x + 250, von: 0, bis: 9 }], punkte: [{ x: 0, y: 250 }, { x: 2, y: 338 }, { x: 5, y: 230, n: 'W', lage: 'ro' }, { x: 8, y: 122 }], achsen: ['x', 'h(x)'], breit: true },
      alt: t('Höhenprofil: Start auf 250 m, höchster Punkt 338 m bei 2 km, dann bergab bis zum tiefsten Punkt 122 m bei 8 km, Ziel auf 142 m.', 'Perfil: salida a 250 m, punto más alto de 338 m en el km 2, después bajada hasta el punto más bajo, de 122 m, en el km 8, y meta a 142 m.', 'Height profile: start at 250 m, highest point 338 m at 2 km, then downhill to the lowest point 122 m at 8 km, finish at 142 m.') },
    antwort: t(r`Der tiefste Punkt liegt bei Kilometer $8$ in $122$ m Höhe. Am steilsten ist die Strecke gleich am Start: Dort steigt sie um $96$ m pro Kilometer.`, r`El punto más bajo está en el kilómetro $8$, a $122$ m. La ruta es más empinada justo en la salida: ahí sube $96$ m por kilómetro.`, r`The lowest point is at kilometre $8$, $122$ m up. The route is steepest right at the start: there it climbs $96$ m per kilometre.`),
  },
  fehler: [
    { titel: t('Den Rand vergessen', 'Olvidar los bordes', 'Forgetting the ends'), text: [t(r`$h'(x)=0$ findet nur Extrema im Inneren. Der größte oder kleinste Wert kann am Rand liegen. Für die Steigung gilt dasselbe, so wie im Beispiel.`, r`$h'(x)=0$ solo encuentra extremos interiores. El valor mayor o el menor puede estar en un borde. Con la pendiente pasa lo mismo, como en el ejemplo.`, r`$h'(x)=0$ only finds turning points inside. The greatest or smallest value can be at an end. The same is true for the gradient, as in the example.`)] },
    { titel: t('Ohne Antwortsatz', 'Sin frase de respuesta', 'No sentence at the end'), text: [t(r`„$x=8$“ ist keine Antwort auf „Wo ist der tiefste Punkt?“. Schreibe Einheit und Bedeutung dazu.`, r`«$x=8$» no responde a «¿dónde está el punto más bajo?». Añade la unidad y el significado.`, r`“$x=8$” does not answer “Where is the lowest point?”. Add the unit and the meaning.`)] },
    { titel: t(r`$f$, $f'$ und $f''$ verwechseln`, r`Confundir $f$, $f'$ y $f''$`, r`Mixing up $f$, $f'$ and $f''$`), text: [t(r`Höhe: $f$. Steigung oder Geschwindigkeit: $f'$. Kandidaten für die steilste Stelle: $f''(x)=0$ und die Ränder.`, r`Altura: $f$. Pendiente o velocidad: $f'$. Candidatos para el punto más empinado: $f''(x)=0$ y los bordes.`, r`Height: $f$. Gradient or speed: $f'$. Candidates for the steepest point: $f''(x)=0$ and the ends.`)] },
  ],
  aufgaben: [
    { id: 'nullstellen', niveau: 1, punkte: 3, rechner: false,
      titel: t('Nullstellen und Steigung', 'Ceros y pendiente', 'Zeros and gradient'),
      aufgabe: [t(r`Untersuche $f(x)=x^3+2x^2-8x$.`, r`Estudia $f(x)=x^3+2x^2-8x$.`, r`Investigate $f(x)=x^3+2x^2-8x$.`)],
      felder: [
        menge(t('Nullstellen', 'Ceros', 'Zeros'), [-4, 0, 2], (m) => m.nullstellen((x) => x ** 3 + 2 * x * x - 8 * x), { fehlt: [[0, t(r`Klammere $x$ aus, statt durch $x$ zu teilen.`, r`Saca $x$ como factor común en lugar de dividir entre $x$.`, r`Factor out $x$ instead of dividing by $x$.`)]] }),
        zahl(t('Steigung im Ursprung', 'Pendiente en el origen', 'Gradient at the origin'), -8, (m) => m.d((x) => x ** 3 + 2 * x * x - 8 * x)(0), { fallen: [[0, t(r`$f(0)=0$ ist die Höhe. Setze in $f'$ ein.`, r`$f(0)=0$ es la altura. Sustituye en $f'$.`, r`$f(0)=0$ is the height. Use $f'$.`)]] }),
      ],
      tipp: t(r`$f(x)=x\mul(x^2+2x-8)$`, r`$f(x)=x\mul(x^2+2x-8)$`, r`$f(x)=x\mul(x^2+2x-8)$`),
      schritte: [
        s(t('Ausklammern', 'Sacar factor común', 'Factorise'), t(r`$x=0$ ist die erste Nullstelle. Für die Klammer:`, r`$x=0$ es el primer cero. Para el paréntesis:`, r`$x=0$ is the first zero. For the bracket:`), r`$$x_{1,2}=-1\pm\sqrt{1+8}=-1\pm3$$`, t(r`Also noch $x=2$ und $x=-4$.`, r`Así salen además $x=2$ y $x=-4$.`, r`So also $x=2$ and $x=-4$.`)),
        s(t('Steigung', 'Pendiente', 'Gradient'), r`$$f'(x)=3x^2+4x-8$$`, r`$$f'(0)=-8$$`),
      ] },
    { id: 'wendepunkt', niveau: 2, punkte: 4, rechner: false,
      titel: t('Den Wendepunkt finden', 'Hallar el punto de inflexión', 'Finding the point of inflection'),
      aufgabe: [t(r`Bestimme den Wendepunkt von $f(x)=2x^3+6x^2-x+3$ und die Steigung dort.`, r`Halla el punto de inflexión de $f(x)=2x^3+6x^2-x+3$ y la pendiente en él.`, r`Find the point of inflection of $f(x)=2x^3+6x^2-x+3$ and the gradient there.`)],
      felder: [
        zahl(t(r`$x$-Koordinate`, r`Coordenada $x$`, r`$x$-coordinate`), -1, (m) => m.nullstellen((x) => 12 * x + 12)[0], { fallen: [[1, t(r`Achte auf das Vorzeichen: $12x=-12$.`, r`Ten en cuenta el signo: $12x=-12$.`, r`Mind the sign: $12x=-12$.`), () => 12 / 12]] }),
        zahl(t(r`$y$-Koordinate`, r`Coordenada $y$`, r`$y$-coordinate`), 8, () => 2 * (-1) ** 3 + 6 * (-1) ** 2 + 1 + 3, { fallen: [[12, t(r`$(-1)^3$ ist $-1$, nicht $1$.`, r`$(-1)^3$ es $-1$, no $1$.`, r`$(-1)^3$ is $-1$, not $1$.`), () => 2 + 6 + 1 + 3]] }),
        zahl(t('Steigung', 'Pendiente', 'Gradient'), -7, (m) => m.d((x) => 2 * x ** 3 + 6 * x * x - x + 3)(-1), { fallen: [[0, t(r`$f''(-1)=0$, aber gesucht ist $f'(-1)$.`, r`$f''(-1)=0$, pero se busca $f'(-1)$.`, r`$f''(-1)=0$, but you need $f'(-1)$.`), () => 12 * -1 + 12], [-19, t(r`$(-1)^2$ ist $+1$.`, r`$(-1)^2$ es $+1$.`, r`$(-1)^2$ is $+1$.`), () => 6 * -1 + 12 * -1 - 1]] }),
      ],
      tipp: t(r`Leite zweimal ab und löse $f''(x)=0$. Die Steigung kommt aus $f'$.`, r`Deriva dos veces y resuelve $f''(x)=0$. La pendiente sale de $f'$.`, r`Differentiate twice and solve $f''(x)=0$. The gradient comes from $f'$.`),
      schritte: [
        s(t('Zweite Ableitung', 'Segunda derivada', 'Second derivative'), r`$$f'(x)=6x^2+12x-1$$`, r`$$f''(x)=12x+12$$`),
        s(t('Null setzen und prüfen', 'Igualar a cero y comprobar', 'Set to zero and check'), r`$$12x+12=0\RA x=-1$$`, t(r`$f''$ wechselt dort das Vorzeichen, denn $f'''(x)=12\ne0$.`, r`$f''$ cambia ahí de signo, porque $f'''(x)=12\ne0$.`, r`$f''$ changes sign there, because $f'''(x)=12\ne0$.`)),
        s(t('Höhe und Steigung', 'Altura y pendiente', 'Height and gradient'), r`$$f(-1)=-2+6+1+3=8$$`, r`$$f'(-1)=6-12-1=-7$$`),
      ] },
    { id: 'gewinn', niveau: 2, punkte: 4, rechner: true,
      titel: t('Die Schülerfirma', 'La empresa escolar', 'The student company'),
      aufgabe: [t(r`Eine Schülerfirma verkauft $x$ hundert T-Shirts. Der Gewinn in hundert Euro ist $G(x)=-x^3+12x^2-21x-10$ für $0\le x\le10$.`, r`Una empresa escolar vende $x$ cientos de camisetas. La ganancia, en cientos de euros, es $G(x)=-x^3+12x^2-21x-10$ para $0\le x\le10$.`, r`A student company sells $x$ hundred T-shirts. The profit in hundreds of euros is $G(x)=-x^3+12x^2-21x-10$ for $0\le x\le10$.`)],
      felder: [
        zahl(t(r`Bei welchem $x$ ist der Gewinn am größten?`, r`¿Para qué $x$ es máxima la ganancia?`, r`For which $x$ is the profit greatest?`), 7, (m) => m.maxStelle((x) => -(x ** 3) + 12 * x * x - 21 * x - 10, 0, 10), { fallen: [[1, t(r`Bei $x=1$ liegt ein Tiefpunkt.`, r`En $x=1$ hay un mínimo.`, r`There is a minimum at $x=1$.`)], [4, t('Das ist die Wendestelle: Dort wächst der Gewinn am schnellsten.', 'Ese es el punto de inflexión: ahí la ganancia crece más rápido.', 'That is the point of inflection: the profit grows fastest there.')], [700, t(r`$x$ zählt in Hunderten. Teile durch $100$.`, r`$x$ se cuenta en cientos. Divide entre $100$.`, r`$x$ counts in hundreds. Divide by $100$.`)]] }),
        zahl(t('Größter Gewinn in hundert Euro', 'Ganancia máxima en cientos de euros', 'Greatest profit in hundreds of euros'), 88, (m) => { const G = (x) => -(x ** 3) + 12 * x * x - 21 * x - 10; return G(m.maxStelle(G, 0, 10)); }, { fallen: [[8800, t(r`Das ist der Gewinn in Euro. Gefragt ist er in hundert Euro.`, r`Esa es la ganancia en euros. Se pide en cientos de euros.`, r`That is the profit in euros. It is asked for in hundreds of euros.`)]] }),
      ],
      tipp: t(r`Teile $G'(x)=0$ durch $-3$.`, r`Divide $G'(x)=0$ entre $-3$.`, r`Divide $G'(x)=0$ by $-3$.`),
      schritte: [
        s(t('Kandidaten', 'Candidatos', 'Candidates'), r`$$G'(x)=-3x^2+24x-21$$`, t(r`$G'(x)=0$, durch $-3$ geteilt:`, r`$G'(x)=0$, dividido entre $-3$:`, r`$G'(x)=0$, divided by $-3$:`), r`$$x^2-8x+7=0\RA x_{1,2}=4\pm3$$`),
        s(t('Werte vergleichen', 'Comparar valores', 'Compare values'), { tabelle: [['$x$', '$0$', '$1$', '$7$', '$10$'], ['$G(x)$', '$-10$', '$-20$', '$88$', '$-20$']] }),
        s(t('Antwort', 'Respuesta', 'Answer'), t(r`Bei $700$ T-Shirts ist der Gewinn mit $8800$ € am größten.`, r`Con $700$ camisetas la ganancia es máxima: $8800$ €.`, r`With $700$ T-shirts the profit is greatest: €$8800$.`)),
      ] },
    { id: 'fieber', niveau: 3, punkte: 5, rechner: true,
      titel: t('Die Fieberkurve', 'La curva de la fiebre', 'The fever curve'),
      aufgabe: [t(r`Die Körpertemperatur in °C wird während einer Erkältung durch $f(t)=0.1t^3-1.05t^2+3t+37$ beschrieben ($0\le t\le5$, $t$ in Tagen).`, r`La temperatura corporal en °C durante un resfriado se describe con $f(t)=0.1t^3-1.05t^2+3t+37$ ($0\le t\le5$, $t$ en días).`, r`During a cold, the body temperature in °C is described by $f(t)=0.1t^3-1.05t^2+3t+37$ ($0\le t\le5$, $t$ in days).`)],
      felder: [
        zahl(t('Wie viele Tage lang steigt die Temperatur?', '¿Durante cuántos días sube la temperatura?', 'For how many days does the temperature rise?'), 2, (m) => m.maxStelle((x) => 0.1 * x ** 3 - 1.05 * x * x + 3 * x + 37, 0, 5), { fallen: [[5, t(r`Bei $t=5$ ist $f'(t)$ zwar auch $0$. Vorher sinkt die Temperatur aber.`, r`En $t=5$, $f'(t)$ también es $0$. Pero antes la temperatura baja.`, r`At $t=5$, $f'(t)$ is $0$ as well. But before that the temperature falls.`), (m) => m.nullstellen((x) => 0.3 * x * x - 2.1 * x + 3)[1]]] }),
        zahl(t(r`Temperatur nach $5$ Tagen`, r`Temperatura después de $5$ días`, r`Temperature after $5$ days`), 38.25, () => 0.1 * 5 ** 3 - 1.05 * 5 ** 2 + 3 * 5 + 37, { tol: 0.006, einheit: '°C', fallen: [[39.6, t(r`Das ist der höchste Wert. Setze $t=5$ ein.`, r`Ese es el valor más alto. Sustituye $t=5$.`, r`That is the highest value. Put in $t=5$.`), (m) => m.gipfel((x) => 0.1 * x ** 3 - 1.05 * x * x + 3 * x + 37, 0, 5)]] }),
        zahl(t('Mittlere Änderung vom höchsten Wert bis zum Ende, in °C pro Tag', 'Cambio medio desde el valor más alto hasta el final, en °C por día', 'Average change from the highest value to the end, in °C per day'), -0.45, (m) => { const f = (x) => 0.1 * x ** 3 - 1.05 * x * x + 3 * x + 37; return m.sekante(f, m.maxStelle(f, 0, 5), 5); }, { fallen: [[0.25, t('So rechnest du ab dem ersten Tag. Beginne beim höchsten Wert.', 'Así calculas desde el primer día. Empieza en el valor más alto.', 'That is from the first day on. Start at the highest value.'), () => (38.25 - 37) / 5], [0.45, t('Die Temperatur sinkt. Was bedeutet das für das Vorzeichen?', 'La temperatura baja. ¿Qué signo corresponde?', 'The temperature falls. What does that mean for the sign?'), () => (39.6 - 38.25) / 3], [-0.27, t(r`Vom höchsten Wert bis zum Ende vergehen nur $3$ Tage.`, r`Desde el valor más alto hasta el final pasan solo $3$ días.`, r`Only $3$ days pass from the highest value to the end.`), () => (38.25 - 39.6) / 5]] }),
      ],
      tipp: t(r`Teile $f'(t)=0$ durch $0.3$. Zwischen den Lösungen ist $f'$ negativ.`, r`Divide $f'(t)=0$ entre $0.3$. Entre las soluciones, $f'$ es negativa.`, r`Divide $f'(t)=0$ by $0.3$. Between the solutions, $f'$ is negative.`),
      schritte: [
        s(t('Steigen und Sinken', 'Subida y bajada', 'Rising and falling'), r`$$f'(t)=0.3t^2-2.1t+3$$`, t(r`$f'(t)=0$, durch $0.3$ geteilt:`, r`$f'(t)=0$, dividido entre $0.3$:`, r`$f'(t)=0$, divided by $0.3$:`), r`$$t^2-7t+10=0$$`, r`$$t_{1,2}=3.5\pm1.5$$`, t(r`Bis $t=2$ steigt die Temperatur, denn $f'(0)=3$. Danach sinkt sie bis $t=5$.`, r`La temperatura sube hasta $t=2$, pues $f'(0)=3$. Después baja hasta $t=5$.`, r`The temperature rises until $t=2$, since $f'(0)=3$. After that it falls until $t=5$.`)),
        s(t('Temperaturen', 'Temperaturas', 'Temperatures'), r`$$\begin{aligned}f(2)&=0.8-4.2+6+37\\&=39.6\end{aligned}$$`, r`$$\begin{aligned}f(5)&=12.5-26.25+15+37\\&=38.25\end{aligned}$$`),
        s(t('Mittlere Änderung', 'Cambio medio', 'Average change'), r`$$\frac{38.25-39.6}{5-2}=\frac{-1.35}{3}=-0.45$$`, t(r`Nach dem höchsten Wert sinkt die Temperatur im Mittel um $0.45$ °C pro Tag.`, r`Después del valor más alto, la temperatura baja en promedio $0.45$ °C por día.`, r`After the highest value the temperature falls by $0.45$ °C per day on average.`)),
      ] },
    { id: 'server', niveau: 3, punkte: 4, rechner: true,
      titel: t('Auslastung eines Servers', 'Carga de un servidor', 'Load on a server'),
      aufgabe: [t(r`Die Auslastung eines Servers in Prozent ist $p(t)=2t^3-15t^2+24t+60$ für $0\le t\le6$ ($t$ in Stunden). Bestimme den größten und den kleinsten Wert.`, r`La carga de un servidor, en porcentaje, es $p(t)=2t^3-15t^2+24t+60$ para $0\le t\le6$ ($t$ en horas). Halla el valor mayor y el menor.`, r`The load on a server in percent is $p(t)=2t^3-15t^2+24t+60$ for $0\le t\le6$ ($t$ in hours). Find the greatest and the smallest value.`)],
      felder: [
        zahl(t('Größter Wert', 'Valor mayor', 'Greatest value'), 96, (m) => { const p = (x) => 2 * x ** 3 - 15 * x * x + 24 * x + 60; return p(m.maxStelle(p, 0, 6)); }, { einheit: '%', prozent: true, fallen: [[71, t('Das ist ein lokaler Hochpunkt. Hast du die Randwerte geprüft?', 'Ese es un máximo local. ¿Comprobaste los bordes?', 'That is a local maximum. Did you check the end values?')]] }),
        zahl(t('Kleinster Wert', 'Valor menor', 'Smallest value'), 44, (m) => { const p = (x) => 2 * x ** 3 - 15 * x * x + 24 * x + 60; return p(m.maxStelle((x) => -p(x), 0, 6)); }, { einheit: '%', prozent: true, fallen: [[60, t('Das ist nur der Startwert.', 'Ese es solo el valor inicial.', 'That is only the starting value.')]] }),
      ],
      tipp: t(r`$p'(t)=6t^2-30t+24$. Vergiss $p(0)$ und $p(6)$ nicht.`, r`$p'(t)=6t^2-30t+24$. No olvides $p(0)$ y $p(6)$.`, r`$p'(t)=6t^2-30t+24$. Do not forget $p(0)$ and $p(6)$.`),
      schritte: [
        s(t('Kandidaten', 'Candidatos', 'Candidates'), r`$$p'(t)=6t^2-30t+24$$`, t(r`$p'(t)=0$, durch $6$ geteilt:`, r`$p'(t)=0$, dividido entre $6$:`, r`$p'(t)=0$, divided by $6$:`), r`$$t^2-5t+4=0\RA t_{1,2}=2.5\pm1.5$$`, t(r`Also $t_1=4$ und $t_2=1$.`, r`Así, $t_1=4$ y $t_2=1$.`, r`So $t_1=4$ and $t_2=1$.`)),
        s(t('Alle Werte vergleichen', 'Comparar todos los valores', 'Compare all values'), { tabelle: [['$t$', '$0$', '$1$', '$4$', '$6$'], ['$p(t)$', '$60$', '$71$', '$44$', '$96$']] }),
        s(t('Antwort', 'Respuesta', 'Answer'), t(r`Am höchsten ist die Auslastung am Ende mit $\pz{96}$, am niedrigsten nach $4$ Stunden mit $\pz{44}$.`, r`La carga máxima está al final, con $\pz{96}$, y la mínima después de $4$ horas, con $\pz{44}$.`, r`The load is highest at the end with $\pz{96}$ and lowest after $4$ hours with $\pz{44}$.`)),
      ] },
  ],
};
