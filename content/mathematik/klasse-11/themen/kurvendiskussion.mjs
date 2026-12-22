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
    aufgabe: [t(r`Eine Radtour hat das Höhenprofil $h(x)=10x^3-90x^2+240x+200$ für $0\le x\le6$ ($x$ in km, $h(x)$ in m). Wo ist der höchste Punkt, und wo geht es am steilsten bergab?`, r`Una ruta en bicicleta tiene el perfil $h(x)=10x^3-90x^2+240x+200$ para $0\le x\le6$ ($x$ en km, $h(x)$ en m). ¿Dónde está el punto más alto y dónde es más fuerte la bajada?`, r`A bike ride has the elevation profile $h(x)=10x^3-90x^2+240x+200$ for $0\le x\le6$ ($x$ in km, $h(x)$ in m). Where is the highest point, and where is the steepest descent?`)],
    schritte: [
      s(t('Kandidaten im Inneren', 'Candidatos en el interior', 'Candidates inside'), r`$$h'(x)=30x^2-180x+240$$`, t(r`$h'(x)=0$, durch $30$ geteilt:`, r`$h'(x)=0$, dividido entre $30$:`, r`$h'(x)=0$, divided by $30$:`), r`$$x^2-6x+8=0\RA x_{1,2}=3\pm1$$`, t(r`Also $x_1=2$ und $x_2=4$.`, r`Así, $x_1=2$ y $x_2=4$.`, r`So $x_1=2$ and $x_2=4$.`)),
      s(t('Höhen vergleichen, auch am Rand', 'Comparar alturas, también en los bordes', 'Compare heights, also at the ends'), { tabelle: [['$x$', '$0$', '$2$', '$4$', '$6$'], ['$h(x)$', '$200$', '$400$', '$360$', '$560$']] }, t(r`Der größte Wert steht am Rand, bei $x=6$.`, r`El valor mayor está en el borde, en $x=6$.`, r`The greatest value is at the end, at $x=6$.`)),
      s(t('Steilste Stelle bergab', 'Punto de mayor bajada', 'Steepest descent'), r`$$h''(x)=60x-180$$`, r`$$60x-180=0\RA x=3$$`, r`$$h'(3)=270-540+240=-30$$`, t(r`Am Rand geht es bergauf, denn $h'(0)=h'(6)=240$. Am steilsten bergab geht es also bei $x=3$.`, r`En los bordes se sube, pues $h'(0)=h'(6)=240$. La bajada más fuerte está, por tanto, en $x=3$.`, r`At the ends the route goes uphill, since $h'(0)=h'(6)=240$. So the steepest descent is at $x=3$.`)),
    ],
    bild: { plot: { x: [0, 6], y: [0, 600], sy: 100, kurven: [{ f: (x) => 10 * x ** 3 - 90 * x ** 2 + 240 * x + 200, von: 0, bis: 6 }], punkte: [{ x: 2, y: 400 }, { x: 4, y: 360 }, { x: 3, y: 380, n: 'W', lage: 'ro' }, { x: 6, y: 560 }], achsen: ['x', 'h(x)'], breit: true },
      alt: t('Höhenprofil: lokales Maximum 400 m bei 2 km, lokales Minimum 360 m bei 4 km, höchster Punkt 560 m am Ende.', 'Perfil: máximo local de 400 m en el km 2, mínimo local de 360 m en el km 4 y punto más alto de 560 m al final.', 'Height profile: local maximum 400 m at 2 km, local minimum 360 m at 4 km, highest point 560 m at the end.') },
    antwort: t(r`Der höchste Punkt liegt am Ziel in $560$ m Höhe. Am steilsten bergab geht es bei Kilometer $3$ mit $30$ m pro Kilometer.`, r`El punto más alto está en la meta, a $560$ m. La bajada más fuerte está en el kilómetro $3$, con $30$ m por kilómetro.`, r`The highest point is at the finish, $560$ m up. The steepest descent is at kilometre $3$, with $30$ m per kilometre.`),
  },
  fehler: [
    { titel: t('Den Rand vergessen', 'Olvidar los bordes', 'Forgetting the ends'), text: [t(r`$h'(x)=0$ findet nur Extrema im Inneren. Der größte Wert kann am Rand liegen, so wie im Beispiel.`, r`$h'(x)=0$ solo encuentra extremos interiores. El valor mayor puede estar en un borde, como en el ejemplo.`, r`$h'(x)=0$ only finds turning points inside. The greatest value can be at an end, as in the example.`)] },
    { titel: t('Ohne Antwortsatz', 'Sin frase de respuesta', 'No sentence at the end'), text: [t(r`„$x=3$“ ist keine Antwort auf „Wo geht es am steilsten bergab?“. Schreibe Einheit und Bedeutung dazu.`, r`«$x=3$» no responde a «¿dónde es más fuerte la bajada?». Añade la unidad y el significado.`, r`“$x=3$” does not answer “Where is the steepest descent?”. Add the unit and the meaning.`)] },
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
      aufgabe: [t(r`Bestimme den Wendepunkt von $f(x)=x^3-6x^2+5$ und die Steigung dort.`, r`Halla el punto de inflexión de $f(x)=x^3-6x^2+5$ y la pendiente en él.`, r`Find the point of inflection of $f(x)=x^3-6x^2+5$ and the gradient there.`)],
      felder: [
        zahl(t(r`$x$-Koordinate`, r`Coordenada $x$`, r`$x$-coordinate`), 2, (m) => m.nullstellen((x) => 6 * x - 12)[0], { fallen: [[4, t(r`Das ist eine Lösung von $f'(x)=0$. Du brauchst $f''(x)=0$.`, r`Esa es una solución de $f'(x)=0$. Necesitas $f''(x)=0$.`, r`That is a solution of $f'(x)=0$. You need $f''(x)=0$.`)]] }),
        zahl(t(r`$y$-Koordinate`, r`Coordenada $y$`, r`$y$-coordinate`), -11, () => 2 ** 3 - 6 * 2 ** 2 + 5),
        zahl(t('Steigung', 'Pendiente', 'Gradient'), -12, (m) => m.d((x) => x ** 3 - 6 * x * x + 5)(2), { fallen: [[0, t(r`$f''(2)=0$, aber gesucht ist $f'(2)$.`, r`$f''(2)=0$, pero se busca $f'(2)$.`, r`$f''(2)=0$, but you need $f'(2)$.`)]] }),
      ],
      tipp: t(r`$f''(x)=6x-12$`, r`$f''(x)=6x-12$`, r`$f''(x)=6x-12$`),
      schritte: [
        s(t('Zweite Ableitung', 'Segunda derivada', 'Second derivative'), r`$$f'(x)=3x^2-12x$$`, r`$$f''(x)=6x-12$$`),
        s(t('Null setzen und prüfen', 'Igualar a cero y comprobar', 'Set to zero and check'), r`$$6x-12=0\RA x=2$$`, t(r`$f''$ wechselt dort das Vorzeichen, denn $f'''(x)=6\ne0$.`, r`$f''$ cambia ahí de signo, porque $f'''(x)=6\ne0$.`, r`$f''$ changes sign there, because $f'''(x)=6\ne0$.`)),
        s(t('Höhe und Steigung', 'Altura y pendiente', 'Height and gradient'), r`$$f(2)=8-24+5=-11$$`, r`$$f'(2)=12-24=-12$$`),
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
      aufgabe: [t(r`Die Körpertemperatur in °C wird während einer Erkältung durch $f(t)=-0.05t^3+0.3t^2+37.5$ beschrieben ($0\le t\le6$, $t$ in Tagen).`, r`La temperatura corporal en °C durante un resfriado se describe con $f(t)=-0.05t^3+0.3t^2+37.5$ ($0\le t\le6$, $t$ en días).`, r`During a cold, the body temperature in °C is described by $f(t)=-0.05t^3+0.3t^2+37.5$ ($0\le t\le6$, $t$ in days).`)],
      felder: [
        zahl(t('Höchste Temperatur', 'Temperatura máxima', 'Highest temperature'), 39.1, (m) => { const f = (x) => -0.05 * x ** 3 + 0.3 * x * x + 37.5; return f(m.maxStelle(f, 0, 6)); }, { einheit: '°C', fallen: [[4, t('Das ist der Tag. Gesucht ist die Temperatur.', 'Ese es el día. Se busca la temperatura.', 'That is the day. You need the temperature.')]] }),
        zahl(t(r`Zeitpunkt $t$ des schnellsten Anstiegs`, r`Momento $t$ del aumento más rápido`, r`Time $t$ of the fastest rise`), 2, (m) => m.maxStelle(m.d((x) => -0.05 * x ** 3 + 0.3 * x * x + 37.5), 0, 6)),
        zahl(t('Anstieg dort in °C pro Tag', 'Aumento en ese momento, en °C por día', 'Rise at that time in °C per day'), 0.6, (m) => m.d((x) => -0.05 * x ** 3 + 0.3 * x * x + 37.5)(2)),
      ],
      tipp: t(r`$f'(t)=-0.15t^2+0.6t$. Der schnellste Anstieg liegt dort, wo $f'$ am größten ist.`, r`$f'(t)=-0.15t^2+0.6t$. El aumento más rápido está donde $f'$ es máxima.`, r`$f'(t)=-0.15t^2+0.6t$. The fastest rise is where $f'$ is greatest.`),
      schritte: [
        s(t('Extremstelle', 'Extremo', 'Turning point'), r`$$f'(t)=-0.15t^2+0.6t$$`, r`$$-0.15t\mul(t-4)=0$$`, t(r`Im Inneren kommt nur $t=4$ infrage.`, r`En el interior solo cuenta $t=4$.`, r`Inside the interval only $t=4$ is possible.`), r`$$f(4)=-3.2+4.8+37.5=39.1$$`),
        s(t('Randwerte', 'Bordes', 'End values'), t(r`$f(0)=37.5$ und $f(6)=37.5$ sind kleiner. Das Maximum ist $39.1$ °C.`, r`$f(0)=37.5$ y $f(6)=37.5$ son menores. El máximo es $39.1$ °C.`, r`$f(0)=37.5$ and $f(6)=37.5$ are smaller. The maximum is $39.1$ °C.`)),
        s(t('Schnellster Anstieg', 'Aumento más rápido', 'Fastest rise'), r`$$f''(t)=-0.3t+0.6$$`, r`$$-0.3t+0.6=0\RA t=2$$`, r`$$f'(2)=-0.6+1.2=0.6$$`, t(r`Am Rand ist die Steigung kleiner: $f'(0)=0$ und $f'(6)=-1.8$.`, r`En los bordes la pendiente es menor: $f'(0)=0$ y $f'(6)=-1.8$.`, r`At the ends the gradient is smaller: $f'(0)=0$ and $f'(6)=-1.8$.`)),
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
