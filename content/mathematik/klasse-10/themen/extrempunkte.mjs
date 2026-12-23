import { t, r, s, zahl, menge, wahl } from '../../../helfer.mjs';

/** Drei Stellen mit waagerechter Tangente: Sattelpunkt bei −2, Hochpunkt bei 0, Tiefpunkt bei 2 */
const drei = (x) => 0.2 * (x ** 5 / 5 + x ** 4 / 2 - (4 / 3) * x ** 3 - 4 * x * x) + 1;
/** Ableitung mit den Nullstellen −4, −1, 2 und 5, nur bei −1 ohne Vorzeichenwechsel */
const zeichen = (x) => -(x + 4) * (x + 1) ** 2 * (x - 2) * (x - 5);
/** Ableitung, die die x-Achse bei −3 und 2 berührt und bei 0 schneidet */
const steigung = (x) => 0.05 * (x + 3) ** 2 * x * (x - 2) ** 2;
const halle = (x) => -0.2 * x ** 3 + 2.7 * x * x - 4.8 * x + 60;

export default {
  id: 'extrempunkte', reihe: 55, bereich: 'funktionen', farbe: 'blau', vorher: ['klasse-11/aenderungsrate', 'klasse-11/ableitungsregeln'],
  slug: t('hochpunkt-tiefpunkt-sattelpunkt', 'maximo-minimo-punto-de-silla', 'maximum-minimum-saddle-point'),
  titel: t('Hochpunkt, Tiefpunkt, Sattelpunkt', 'Máximo, mínimo y punto de silla', 'Maximum, minimum and saddle point'),
  kurz: t(
    'Eine waagerechte Tangente genügt nicht. Erst der Blick nach links und rechts verrät, was für ein Punkt es ist.',
    'Una tangente horizontal no basta. Solo al mirar a la izquierda y a la derecha se sabe qué tipo de punto es.',
    'A horizontal tangent is not enough. Only a look to the left and right tells you what kind of point it is.',
  ),
  suche: t(
    'Extrempunkte Extremstelle Hochpunkt Tiefpunkt Sattelpunkt waagerechte Tangente Vorzeichenwechsel erste Ableitung notwendige hinreichende Bedingung Vorzeichentabelle Testwerte',
    'extremos puntos críticos máximo mínimo punto de silla tangente horizontal cambio de signo primera derivada condición necesaria suficiente tabla de signos valores de prueba',
    'turning points stationary points maximum minimum saddle point horizontal tangent sign change first derivative necessary sufficient condition sign table test values',
  ),
  merke: [
    { titel: t('Drei Arten von waagerechten Stellen', 'Tres tipos de puntos con tangente horizontal', 'Three kinds of level point'), text: [
      t(r`$f'(x)$ ist die Steigung des Graphen an der Stelle $x$. Ist $f'(x)=0$, dann liegt die Tangente dort waagerecht. Das kann drei Gründe haben:`, r`$f'(x)$ es la pendiente de la gráfica en $x$. Si $f'(x)=0$, la tangente es horizontal en ese punto. Hay tres posibilidades:`, r`$f'(x)$ is the gradient of the graph at $x$. If $f'(x)=0$, the tangent is horizontal there. There are three possibilities:`),
      { plot: { x: [-3.6, 3.4], y: [-2.3, 2.6], sx: 44, sy: 56, kurven: [{ f: drei, n: 'f', von: -3.3, bis: 2.85, nx: 2.75 }, { f: () => drei(-2), stil: 'sek', von: -2.75, bis: -1.25 }, { f: () => drei(0), stil: 'sek', von: -0.75, bis: 0.75 }, { f: () => drei(2), stil: 'sek', von: 1.25, bis: 2.75 }], punkte: [{ x: -2, y: drei(-2), n: 'S', lage: 'lo' }, { x: 0, y: drei(0), n: t('H', 'M', 'M'), lage: 'ro' }, { x: 2, y: drei(2), n: t('T', 'm', 'm'), lage: 'u' }] },
        alt: t('Ein Graph mit drei waagerechten Tangenten: Sattelpunkt S links, Hochpunkt H in der Mitte, Tiefpunkt T rechts. Links und rechts von S steigt der Graph.', 'Una gráfica con tres tangentes horizontales: punto de silla S a la izquierda, máximo M en el centro y mínimo m a la derecha. A los dos lados de S, la gráfica sube.', 'A graph with three horizontal tangents: saddle point S on the left, maximum M in the middle, minimum m on the right. The graph rises on both sides of S.') },
      { tabelle: [
        [t('Punkt', 'Punto', 'Point'), t(r`$f'$ links`, r`$f'$ a la izquierda`, r`$f'$ on the left`), t(r`$f'$ rechts`, r`$f'$ a la derecha`, r`$f'$ on the right`)],
        [t('Hochpunkt H', 'Máximo M', 'Maximum M'), r`$+$`, r`$-$`],
        [t('Tiefpunkt T', 'Mínimo m', 'Minimum m'), r`$-$`, r`$+$`],
        [t('Sattelpunkt S', 'Punto de silla S', 'Saddle point S'), t(r`$+$ oder $-$`, r`$+$ o $-$`, r`$+$ or $-$`), t('dasselbe Zeichen', 'el mismo signo', 'the same sign')],
      ] },
    ] },
    { titel: t('Erst mit der Ableitung, dann mit der Funktion', 'Primero la derivada, después la función', 'First the derivative, then the function'), text: [
      t(r`Die Ableitung $f'$ sagt dir, **wo** etwas liegt und **was** es ist. Die Lösungen von $f'(x)=0$ sind deine Kandidaten. Sie teilen die $x$-Achse in Abschnitte. Aus jedem Abschnitt nimmst du einen bequemen **Testwert** und schaust, ob $f'$ dort positiv oder negativ ist.`, r`La derivada $f'$ te dice **dónde** hay algo y **qué** es. Las soluciones de $f'(x)=0$ son tus candidatos. Dividen el eje $x$ en tramos. De cada tramo tomas un **valor de prueba** cómodo y miras si ahí $f'$ es positiva o negativa.`, r`The derivative $f'$ tells you **where** something is and **what** it is. The solutions of $f'(x)=0$ are your candidates. They split the $x$-axis into sections. From each section you take a convenient **test value** and see whether $f'$ is positive or negative there.`),
      t(r`Die Funktion $f$ sagt dir, **wie hoch** der Punkt liegt: Setze seine $x$-Koordinate in $f$ ein, nicht in $f'$.`, r`La función $f$ te dice **a qué altura** está el punto: sustituye su coordenada $x$ en $f$, no en $f'$.`, r`The function $f$ tells you **how high** the point is: put its $x$-coordinate into $f$, not into $f'$.`),
      t(r`Zwischen Testwert und Stelle darf keine andere Lösung von $f'(x)=0$ liegen.`, r`Entre el valor de prueba y el punto no puede haber otra solución de $f'(x)=0$.`, r`There must be no other solution of $f'(x)=0$ between the test value and the point.`),
    ] },
    { titel: t('Notwendig und hinreichend', 'Necesaria y suficiente', 'Necessary and sufficient'), text: [
      t(r`$f'(x)=0$ ist **notwendig**: Ohne das gibt es im Inneren keinen Hoch- oder Tiefpunkt. Es ist aber noch keine Garantie. $f'(x)=0$ **mit Vorzeichenwechsel** ist **hinreichend**: Dann ist es sicher einer.`, r`$f'(x)=0$ es una condición **necesaria**: sin ella no hay máximo ni mínimo en el interior. Pero todavía no es una garantía. $f'(x)=0$ **con cambio de signo** es **suficiente**: entonces seguro que lo hay.`, r`$f'(x)=0$ is **necessary**: without it there is no maximum or minimum inside the interval. But it is not a guarantee yet. $f'(x)=0$ **with a sign change** is **sufficient**: then there definitely is one.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Bestimme die Hoch- und Tiefpunkte des Graphen von $f(x)=-2x^3+3x^2$.`, r`Halla los máximos y mínimos de la gráfica de $f(x)=-2x^3+3x^2$.`, r`Find the maximum and minimum points of the graph of $f(x)=-2x^3+3x^2$.`)],
    schritte: [
      s(t('Ableiten und null setzen', 'Derivar e igualar a cero', 'Differentiate and set to zero'), r`$$f'(x)=-6x^2+6x$$`, r`$$-6x\mul(x-1)=0$$`, t(r`Also ist $x=0$ oder $x=1$.`, r`Entonces $x=0$ o $x=1$.`, r`So $x=0$ or $x=1$.`)),
      s(t('Testwerte einsetzen', 'Sustituir valores de prueba', 'Put in test values'), { tabelle: [
        [r`$x$`, r`$-1$`, r`$0.5$`, r`$2$`],
        [r`$f'(x)$`, r`$-12$`, r`$1.5$`, r`$-12$`],
      ] }, t(r`Bei $x=0$ wechselt das Vorzeichen von $-$ nach $+$: Tiefpunkt. Bei $x=1$ wechselt es von $+$ nach $-$: Hochpunkt.`, r`En $x=0$ el signo cambia de $-$ a $+$: mínimo. En $x=1$ cambia de $+$ a $-$: máximo.`, r`At $x=0$ the sign changes from $-$ to $+$: minimum. At $x=1$ it changes from $+$ to $-$: maximum.`)),
      s(t('Höhen berechnen', 'Calcular las alturas', 'Work out the heights'), r`$$f(0)=0$$`, r`$$f(1)=-2+3=1$$`),
    ],
    bild: { plot: { x: [-1.4, 2.4], y: [-2.6, 2.8], sx: 80, sy: 44, kurven: [{ f: (x) => -2 * x ** 3 + 3 * x * x, n: 'f', von: -0.75, bis: 1.85, nx: 1.7 }], punkte: [{ x: 0, y: 0, n: t('T', 'm', 'm'), lage: 'lu' }, { x: 1, y: 1, n: t('H', 'M', 'M'), lage: 'o' }] },
      alt: t('Graph von f mit dem Tiefpunkt T bei (0 | 0) und dem Hochpunkt H bei (1 | 1).', 'Gráfica de f con el mínimo m en (0; 0) y el máximo M en (1; 1).', 'Graph of f with the minimum m at (0, 0) and the maximum M at (1, 1).') },
    antwort: t(r`Der Tiefpunkt ist $\pt{T}{0}{0}$, der Hochpunkt ist $\pt{H}{1}{1}$.`, r`El mínimo es $\pt{m}{0}{0}$ y el máximo es $\pt{M}{1}{1}$.`, r`The minimum is $\pt{m}{0}{0}$ and the maximum is $\pt{M}{1}{1}$.`),
  },
  fehler: [
    { titel: t('Nach der Gleichung aufhören', 'Parar después de la ecuación', 'Stopping after the equation'), text: [t(r`$f'(x)=0$ liefert nur Kandidaten. Ohne Testwerte weißt du nicht, ob es ein Hochpunkt, ein Tiefpunkt oder ein Sattelpunkt ist.`, r`$f'(x)=0$ solo da candidatos. Sin valores de prueba no sabes si es un máximo, un mínimo o un punto de silla.`, r`$f'(x)=0$ only gives candidates. Without test values you do not know whether it is a maximum, a minimum or a saddle point.`)] },
    { titel: t('Testwert zu weit weg', 'Valor de prueba demasiado lejos', 'Test value too far away'), text: [t(r`Im Beispiel wäre $x=2$ kein guter Testwert für die Stelle $0$, denn dazwischen liegt die $1$. Teste zwischen den beiden Stellen, zum Beispiel bei $x=0.5$.`, r`En el ejemplo, $x=2$ no serviría para probar el punto $0$, porque en medio está el $1$. Prueba entre los dos puntos, por ejemplo en $x=0.5$.`, r`In the example, $x=2$ would not be a good test value for the point $0$, because $1$ lies in between. Test between the two points, for example at $x=0.5$.`)] },
    { titel: t('Testwerte in f einsetzen', 'Sustituir los valores de prueba en f', 'Putting test values into f'), text: [t(r`Für das Vorzeichen der Steigung brauchst du $f'$. Erst ganz am Ende, für die Höhe des Punktes, setzt du in $f$ ein.`, r`Para el signo de la pendiente necesitas $f'$. Solo al final, para la altura del punto, sustituyes en $f$.`, r`For the sign of the gradient you need $f'$. Only at the very end, for the height of the point, do you use $f$.`)] },
  ],
  aufgaben: [
    { id: 'zeichen-lesen', niveau: 1, punkte: 4, rechner: false,
      titel: t('Nur die Vorzeichen sind bekannt', 'Solo se conocen los signos', 'Only the signs are known'),
      aufgabe: [t(r`Von einer Funktion $f$ kennst du nur die Vorzeichen der Ableitung. **Nur** an den Stellen $-4$, $-1$, $2$ und $5$ ist $f'(x)=0$.`, r`De una función $f$ solo conoces los signos de la derivada. $f'(x)=0$ se cumple **solo** en $-4$, $-1$, $2$ y $5$.`, r`All you know about a function $f$ is the sign of its derivative. **Only** at $-4$, $-1$, $2$ and $5$ do we have $f'(x)=0$.`),
        { tabelle: [
          [r`$x$`, r`$-5$`, r`$-2$`, r`$0$`, r`$3$`, r`$6$`],
          [t('Vorzeichen', 'Signo', 'Sign'), r`$+$`, r`$-$`, r`$-$`, r`$+$`, r`$-$`],
        ] }],
      felder: [
        zahl(t(r`Der Sattelpunkt liegt bei $x=$`, r`El punto de silla está en $x=$`, r`The saddle point is at $x=$`), -1, (m) => [-4, -1, 2, 5].find((x) => m.art(zeichen, x) === 2)),
        zahl(t(r`Wie viele Hochpunkte hat $f$?`, r`¿Cuántos máximos tiene $f$?`, r`How many maximum points does $f$ have?`), 2, (m) => [-4, -1, 2, 5].filter((x) => m.art(zeichen, x) === 0).length, { fallen: [[1, t(r`Suche in der ganzen Tabelle: Der Wechsel von $+$ nach $-$ kommt mehr als einmal vor.`, r`Busca en toda la tabla: el cambio de $+$ a $-$ aparece más de una vez.`, r`Look through the whole table: the change from $+$ to $-$ occurs more than once.`)], [4, t(r`Das sind alle Stellen mit $f'(x)=0$. Es kommt auf den Wechsel von $+$ nach $-$ an.`, r`Esos son todos los puntos con $f'(x)=0$. Lo que cuenta es el cambio de $+$ a $-$.`, r`Those are all the places with $f'(x)=0$. What counts is the change from $+$ to $-$.`)]] }),
        zahl(t(r`Der Tiefpunkt liegt bei $x=$`, r`El mínimo está en $x=$`, r`The minimum is at $x=$`), 2, (m) => [-4, -1, 2, 5].find((x) => m.art(zeichen, x) === 1), { fallen: [[-1, t(r`Dort steht auf beiden Seiten $-$. Der Graph fällt danach weiter.`, r`Ahí hay $-$ en los dos lados. Después la gráfica sigue bajando.`, r`There is a $-$ on both sides. The graph goes on falling afterwards.`)]] }),
        wahl(t(r`Welcher Wert ist größer?`, r`¿Qué valor es mayor?`, r`Which value is greater?`), [r`$f(-4)$`, r`$f(5)$`, t('Das kann man nicht wissen', 'No se puede saber', 'You cannot tell')], 2, 'begriff', { warum: [t(r`Dazwischen fällt der Graph erst und steigt dann. Wie weit, verraten die Vorzeichen nicht.`, r`En medio la gráfica primero baja y después sube. Los signos no dicen cuánto.`, r`In between, the graph first falls and then rises. The signs do not tell you how far.`), t(r`Weiter rechts heißt nicht höher. Wie weit der Graph fällt und steigt, verraten die Vorzeichen nicht.`, r`Más a la derecha no significa más alto. Los signos no dicen cuánto baja y sube la gráfica.`, r`Further right does not mean higher. The signs do not tell you how far the graph falls and rises.`), null] }),
      ],
      tipp: t(r`Zeichne unter jedes $+$ einen Pfeil nach oben und unter jedes $-$ einen Pfeil nach unten. So siehst du den Verlauf.`, r`Dibuja una flecha hacia arriba bajo cada $+$ y una hacia abajo bajo cada $-$. Así ves la forma de la gráfica.`, r`Draw an upward arrow under each $+$ and a downward arrow under each $-$. Then you can see the shape.`),
      schritte: [
        s(t('Verlauf', 'Forma de la gráfica', 'Shape'), t(r`Der Graph steigt bis $-4$, fällt bis $2$, wird dabei nur bei $-1$ kurz flach, steigt bis $5$ und fällt danach.`, r`La gráfica sube hasta $-4$, baja hasta $2$ (solo se aplana un momento en $-1$), sube hasta $5$ y después baja.`, r`The graph rises up to $-4$, falls until $2$, levelling out only briefly at $-1$, rises up to $5$ and falls after that.`)),
        s(t('Punkte', 'Puntos', 'Points'), t(r`Von $+$ nach $-$ wechselt $f'$ bei $-4$ und bei $5$: Das sind $2$ Hochpunkte. Von $-$ nach $+$ wechselt es nur bei $2$: Tiefpunkt. Bei $-1$ gibt es keinen Wechsel: Sattelpunkt.`, r`$f'$ cambia de $+$ a $-$ en $-4$ y en $5$: son $2$ máximos. De $-$ a $+$ solo cambia en $2$: mínimo. En $-1$ no hay cambio: punto de silla.`, r`$f'$ changes from $+$ to $-$ at $-4$ and at $5$: that makes $2$ maximum points. It changes from $-$ to $+$ only at $2$: minimum. At $-1$ there is no change: saddle point.`)),
        s(t('Vergleich', 'Comparación', 'Comparison'), t(r`Von $-4$ bis $2$ geht es bergab, von $2$ bis $5$ bergauf. Das Vorzeichen von $f'$ sagt nicht, wie steil. Deshalb weißt du nicht, welcher Hochpunkt höher liegt.`, r`De $-4$ a $2$ la gráfica baja y de $2$ a $5$ sube. El signo de $f'$ no dice con qué pendiente. Por eso no sabes qué máximo está más alto.`, r`From $-4$ to $2$ it goes down, from $2$ to $5$ it goes up. The sign of $f'$ does not say how steeply. So you do not know which maximum is higher.`)),
      ] },
    { id: 'mit-testwerten', niveau: 2, punkte: 5, rechner: false,
      titel: t('Kandidaten suchen und testen', 'Buscar candidatos y probar', 'Finding and testing candidates'),
      aufgabe: [t(r`Bestimme Hoch- und Tiefpunkt von $f(x)=2x^3+9x^2-60x$.`, r`Halla el máximo y el mínimo de $f(x)=2x^3+9x^2-60x$.`, r`Find the maximum and minimum points of $f(x)=2x^3+9x^2-60x$.`)],
      felder: [
        menge(t(r`Lösungen von $f'(x)=0$`, r`Soluciones de $f'(x)=0$`, r`Solutions of $f'(x)=0$`), [-5, 2], (m) => m.nullstellen(m.d((x) => 2 * x ** 3 + 9 * x * x - 60 * x))),
        zahl(t(r`$f'(0)=$`, r`$f'(0)=$`, r`$f'(0)=$`), -60, (m) => m.d((x) => 2 * x ** 3 + 9 * x * x - 60 * x)(0), { fallen: [[0, t(r`Das ist $f(0)$. Setze in die Ableitung ein.`, r`Eso es $f(0)$. Sustituye en la derivada.`, r`That is $f(0)$. Use the derivative.`), () => 0]] }),
        zahl(t(r`$y$-Koordinate des Hochpunkts`, r`Coordenada $y$ del máximo`, r`$y$-coordinate of the maximum`), 275, (m) => { const f = (x) => 2 * x ** 3 + 9 * x * x - 60 * x, d1 = m.d(f); return f(m.nullstellen(d1).find((x) => m.art(d1, x) === 0)); }, { fallen: [[-68, t(r`Das ist der Tiefpunkt. Bei $x=2$ wechselt $f'$ von $-$ nach $+$.`, r`Ese es el mínimo. En $x=2$, $f'$ cambia de $-$ a $+$.`, r`That is the minimum. At $x=2$, $f'$ changes from $-$ to $+$.`), () => 16 + 36 - 120], [775, t(r`$(-5)^3$ ist $-125$, nicht $125$.`, r`$(-5)^3$ es $-125$, no $125$.`, r`$(-5)^3$ is $-125$, not $125$.`), () => 250 + 225 + 300]] }),
        zahl(t(r`$y$-Koordinate des Tiefpunkts`, r`Coordenada $y$ del mínimo`, r`$y$-coordinate of the minimum`), -68, (m) => { const f = (x) => 2 * x ** 3 + 9 * x * x - 60 * x, d1 = m.d(f); return f(m.nullstellen(d1).find((x) => m.art(d1, x) === 1)); }, { fallen: [[275, t(r`Das ist der Hochpunkt.`, r`Ese es el máximo.`, r`That is the maximum.`), () => -250 + 225 + 300]] }),
      ],
      tipp: t(r`Teile $f'(x)=0$ zuerst durch $6$. Mit $x=0$ rechnet sich der Test in der Mitte am leichtesten.`, r`Primero divide $f'(x)=0$ entre $6$. La prueba del centro es más fácil con $x=0$.`, r`Divide $f'(x)=0$ by $6$ first. The test in the middle is easiest with $x=0$.`),
      schritte: [
        s(t('Kandidaten', 'Candidatos', 'Candidates'), r`$$f'(x)=6x^2+18x-60$$`, r`$$\begin{aligned}x^2+3x-10&=(x+5)(x-2)\\&=0\end{aligned}$$`, t(r`Kandidaten sind $x=-5$ und $x=2$.`, r`Los candidatos son $x=-5$ y $x=2$.`, r`The candidates are $x=-5$ and $x=2$.`)),
        s(t('Testwerte', 'Valores de prueba', 'Test values'), { tabelle: [
          [r`$x$`, r`$-6$`, r`$0$`, r`$3$`],
          [r`$f'(x)$`, r`$48$`, r`$-60$`, r`$48$`],
        ] }, t(r`Bei $-5$ wechselt $f'$ von $+$ nach $-$, bei $2$ von $-$ nach $+$.`, r`En $-5$, $f'$ cambia de $+$ a $-$; en $2$, de $-$ a $+$.`, r`At $-5$, $f'$ changes from $+$ to $-$, at $2$ from $-$ to $+$.`)),
        s(t('Höhen', 'Alturas', 'Heights'), r`$$\begin{aligned}f(-5)&=-250+225+300\\&=275\end{aligned}$$`, r`$$f(2)=16+36-120=-68$$`, t(r`Hochpunkt $\pt{H}{-5}{275}$, Tiefpunkt $\pt{T}{2}{-68}$.`, r`Máximo $\pt{M}{-5}{275}$, mínimo $\pt{m}{2}{-68}$.`, r`Maximum $\pt{M}{-5}{275}$, minimum $\pt{m}{2}{-68}$.`)),
      ] },
    { id: 'schneiden-oder-beruehren', niveau: 2, punkte: 4, rechner: false,
      titel: t('Schneiden oder nur berühren?', '¿Corta o solo toca?', 'Crossing or just touching?'),
      aufgabe: [t(r`Hier siehst du den Graphen der **Ableitung** $f'$, nicht den von $f$.`, r`Aquí ves la gráfica de la **derivada** $f'$, no la de $f$.`, r`This is the graph of the **derivative** $f'$, not of $f$.`),
        { plot: { x: [-4.2, 3.4], y: [-3.6, 4.6], kurven: [{ f: steigung, n: 'f′', von: -3.72, bis: 2.9, nx: 2.65 }] },
          alt: t('Der Graph von f′ kommt von unten, berührt die x-Achse bei −3 von unten, schneidet sie bei 0 und berührt sie bei 2 von oben. Danach steigt er.', 'La gráfica de f′ viene de abajo, toca el eje x en −3 desde abajo, lo corta en 0 y lo toca en 2 desde arriba. Después sube.', 'The graph of f′ comes from below, touches the x-axis at −3 from below, crosses it at 0 and touches it at 2 from above. After that it rises.') }],
      felder: [
        zahl(t(r`An wie vielen Stellen hat der Graph von $f$ eine waagerechte Tangente?`, r`¿En cuántos puntos tiene la gráfica de $f$ una tangente horizontal?`, r`At how many places does the graph of $f$ have a horizontal tangent?`), 3, () => [-4, -3, -2, -1, 0, 1, 2, 3].filter((x) => steigung(x) === 0).length, { fallen: [[1, t(r`Auch wo $f'$ die Achse nur berührt, ist $f'(x)=0$.`, r`También donde $f'$ solo toca el eje se cumple $f'(x)=0$.`, r`Where $f'$ only touches the axis, $f'(x)=0$ holds too.`)], [4, t(r`Das sind die waagerechten Tangenten von $f'$. Gefragt sind die Stellen mit $f'(x)=0$.`, r`Esas son las tangentes horizontales de $f'$. Se piden los puntos con $f'(x)=0$.`, r`Those are the horizontal tangents of $f'$. You need the places with $f'(x)=0$.`), (m) => 2 + [m.extrem(steigung, -2.5, -0.5), m.extrem(steigung, 0.3, 1.5)].length]] }),
        zahl(t(r`Wie viele davon sind Sattelpunkte?`, r`¿Cuántos de ellos son puntos de silla?`, r`How many of them are saddle points?`), 2, (m) => [-3, 0, 2].filter((x) => m.art(steigung, x) === 2).length, { fallen: [[3, t(r`Bei einer der drei Stellen wechselt $f'$ das Vorzeichen.`, r`En uno de los tres puntos, $f'$ cambia de signo.`, r`At one of the three places $f'$ changes sign.`)]] }),
        zahl(t(r`Der Tiefpunkt von $f$ liegt bei $x=$`, r`El mínimo de $f$ está en $x=$`, r`The minimum of $f$ is at $x=$`), 0, (m) => [-3, 0, 2].find((x) => m.art(steigung, x) === 1), { fallen: [[2, t(r`Bei $2$ liegt ein Tiefpunkt von $f'$, aber nicht von $f$. $f'$ wechselt dort das Vorzeichen nicht.`, r`En $2$ hay un mínimo de $f'$, pero no de $f$. Ahí $f'$ no cambia de signo.`, r`At $2$ there is a minimum of $f'$, but not of $f$. $f'$ does not change sign there.`)]] }),
      ],
      tipp: t(r`Wo ist $f'$ unter der $x$-Achse, wo darüber? Dort fällt und dort steigt $f$.`, r`¿Dónde está $f'$ debajo del eje $x$ y dónde encima? Ahí baja y ahí sube $f$.`, r`Where is $f'$ below the $x$-axis, where above? That is where $f$ falls and rises.`),
      schritte: [
        s(t('Kandidaten', 'Candidatos', 'Candidates'), t(r`$f'(x)=0$ gilt überall, wo der Graph von $f'$ die $x$-Achse erreicht: bei $-3$, $0$ und $2$. Das sind $3$ Stellen.`, r`$f'(x)=0$ se cumple donde la gráfica de $f'$ llega al eje $x$: en $-3$, $0$ y $2$. Son $3$ puntos.`, r`$f'(x)=0$ holds wherever the graph of $f'$ reaches the $x$-axis: at $-3$, $0$ and $2$. That makes $3$ places.`)),
        s(t('Berühren', 'Tocar', 'Touching'), t(r`Bei $-3$ ist $f'$ auf beiden Seiten negativ, bei $2$ auf beiden Seiten positiv. Ohne Vorzeichenwechsel sind das $2$ Sattelpunkte.`, r`En $-3$, $f'$ es negativa a los dos lados; en $2$ es positiva a los dos lados. Sin cambio de signo, son $2$ puntos de silla.`, r`At $-3$, $f'$ is negative on both sides, at $2$ it is positive on both sides. Without a sign change these are $2$ saddle points.`)),
        s(t('Schneiden', 'Cortar', 'Crossing'), t(r`Bei $0$ wechselt $f'$ von $-$ nach $+$: $f$ fällt zuerst und steigt danach. Dort liegt der Tiefpunkt.`, r`En $0$, $f'$ cambia de $-$ a $+$: $f$ primero baja y después sube. Ahí está el mínimo.`, r`At $0$, $f'$ changes from $-$ to $+$: $f$ falls first and rises afterwards. That is where the minimum is.`)),
      ] },
    { id: 'alle-drei-arten', niveau: 3, punkte: 6, rechner: false,
      titel: t('Alle drei Arten auf einmal', 'Los tres tipos a la vez', 'All three kinds at once'),
      aufgabe: [t(r`Untersuche $f(x)=3x^5-20x^3$ auf Hoch-, Tief- und Sattelpunkte.`, r`Busca los máximos, los mínimos y los puntos de silla de $f(x)=3x^5-20x^3$.`, r`Look for maximum, minimum and saddle points of $f(x)=3x^5-20x^3$.`)],
      felder: [
        zahl(t(r`Hochpunkt, $x$-Koordinate`, r`Máximo, coordenada $x$`, r`Maximum, $x$-coordinate`), -2, (m) => { const d1 = (x) => 15 * x ** 4 - 60 * x * x; return m.nullstellen(d1).find((x) => m.art(d1, x) === 0); }, { fallen: [[2, t(r`Teste links und rechts von $2$: $f'(1)=-45$ und $f'(3)>0$. Dort liegt der Tiefpunkt.`, r`Prueba a la izquierda y a la derecha de $2$: $f'(1)=-45$ y $f'(3)>0$. Ahí está el mínimo.`, r`Test to the left and right of $2$: $f'(1)=-45$ and $f'(3)>0$. That is where the minimum is.`)]] }),
        zahl(t(r`Hochpunkt, $y$-Koordinate`, r`Máximo, coordenada $y$`, r`Maximum, $y$-coordinate`), 64, () => 3 * (-2) ** 5 - 20 * (-2) ** 3, { fallen: [[-256, t(r`Minus mal Minus: $-20\mal(-8)=+160$.`, r`Menos por menos: $-20\mal(-8)=+160$.`, r`Minus times minus: $-20\mal(-8)=+160$.`), () => -96 - 160]] }),
        zahl(t(r`Tiefpunkt, $y$-Koordinate`, r`Mínimo, coordenada $y$`, r`Minimum, $y$-coordinate`), -64, () => 3 * 2 ** 5 - 20 * 2 ** 3),
        zahl(t(r`Sattelpunkt, $x$-Koordinate`, r`Punto de silla, coordenada $x$`, r`Saddle point, $x$-coordinate`), 0, (m) => { const d1 = (x) => 15 * x ** 4 - 60 * x * x; return [-2, 0, 2].find((x) => Math.abs(d1(x)) < 1e-9 && m.art(d1, x) === 2); }),
      ],
      tipp: t(r`Klammere in $f'(x)$ den Faktor $15x^2$ aus. Es gibt drei Stellen, also brauchst du vier Testwerte.`, r`Saca factor común $15x^2$ en $f'(x)$. Hay tres puntos, así que necesitas cuatro valores de prueba.`, r`Take out the factor $15x^2$ in $f'(x)$. There are three places, so you need four test values.`),
      schritte: [
        s(t('Kandidaten', 'Candidatos', 'Candidates'), r`$$f'(x)=15x^4-60x^2$$`, r`$$f'(x)=15x^2\mul(x^2-4)$$`, t(r`Null wird das für $x=0$, $x=-2$ und $x=2$. Teile nicht durch $x^2$, sonst geht $x=0$ verloren.`, r`Se anula para $x=0$, $x=-2$ y $x=2$. No dividas entre $x^2$: se perdería $x=0$.`, r`This is zero for $x=0$, $x=-2$ and $x=2$. Do not divide by $x^2$, or you lose $x=0$.`)),
        s(t('Testwerte', 'Valores de prueba', 'Test values'), { tabelle: [
          [r`$x$`, r`$-3$`, r`$-1$`, r`$1$`, r`$3$`],
          [r`$f'(x)$`, r`$675$`, r`$-45$`, r`$-45$`, r`$675$`],
        ] }, t(r`Bei $-2$: von $+$ nach $-$, Hochpunkt. Bei $0$: auf beiden Seiten $-$, Sattelpunkt. Bei $2$: von $-$ nach $+$, Tiefpunkt.`, r`En $-2$: de $+$ a $-$, máximo. En $0$: $-$ en los dos lados, punto de silla. En $2$: de $-$ a $+$, mínimo.`, r`At $-2$: from $+$ to $-$, maximum. At $0$: $-$ on both sides, saddle point. At $2$: from $-$ to $+$, minimum.`)),
        s(t('Höhen', 'Alturas', 'Heights'), r`$$f(-2)=-96+160=64$$`, r`$$f(2)=96-160=-64$$`, t(r`Hochpunkt $\pt{H}{-2}{64}$, Tiefpunkt $\pt{T}{2}{-64}$, Sattelpunkt $\pt{S}{0}{0}$.`, r`Máximo $\pt{M}{-2}{64}$, mínimo $\pt{m}{2}{-64}$, punto de silla $\pt{S}{0}{0}$.`, r`Maximum $\pt{M}{-2}{64}$, minimum $\pt{m}{2}{-64}$, saddle point $\pt{S}{0}{0}$.`)),
      ] },
    { id: 'turnier-in-der-halle', niveau: 3, punkte: 5, rechner: true,
      titel: t('Wie laut wird es beim Turnier?', '¿Cuánto ruido hay en el torneo?', 'How loud does the tournament get?'),
      aufgabe: [t(r`Bei einem Turnier wird in der Sporthalle die Lautstärke gemessen. $t$ ist die Zeit in Stunden, $h(t)$ die Lautstärke in Dezibel (dB):`, r`Durante un torneo se mide el nivel de ruido en el gimnasio. $t$ es el tiempo en horas y $h(t)$ el nivel en decibelios (dB):`, r`The noise level in a sports hall is measured during a tournament. $t$ is the time in hours, $h(t)$ the level in decibels (dB):`), r`$$\begin{aligned}h(t)&=-0.2t^3+2.7t^2\\&\qquad-4.8t+60\end{aligned}$$`, t(r`Die Funktion gilt für $0\le t\le9$.`, r`La función vale para $0\le t\le9$.`, r`The function is valid for $0\le t\le9$.`)],
      felder: [
        zahl(t(r`Es beginnt lauter zu werden bei $t=$`, r`El ruido empieza a aumentar en $t=$`, r`The noise starts to increase at $t=$`), 1, (m) => { const d1 = m.d(halle); return m.nullstellen(d1).find((x) => m.art(d1, x) === 1); }, { fallen: [[0, t(r`Prüfe $h'(0)=-4.8$. Am Anfang wird es noch leiser.`, r`Comprueba $h'(0)=-4.8$. Al principio, el ruido todavía disminuye.`, r`Check $h'(0)=-4.8$. At first it is still getting quieter.`)]] }),
        zahl(t(r`Am lautesten ist es bei $t=$`, r`El ruido es máximo en $t=$`, r`It is loudest at $t=$`), 8, (m) => { const d1 = m.d(halle); return m.nullstellen(d1).find((x) => m.art(d1, x) === 0); }, { fallen: [[9, t(r`Bei $t=9$ endet nur die Messung. Da wird es schon wieder leiser.`, r`En $t=9$ solo termina la medición. El ruido ya está disminuyendo otra vez.`, r`At $t=9$ only the measurement ends. It is already getting quieter again.`)]] }),
        zahl(t('Um wie viele Dezibel steigt die Lautstärke dazwischen?', '¿Cuántos decibelios aumenta en ese tiempo?', 'By how many decibels does the level rise in between?'), 34.3, () => halle(8) - halle(1), { einheit: 'dB', fallen: [[92, t(r`Das ist der größte Wert. Gefragt ist der Unterschied zum kleinsten.`, r`Ese es el valor máximo. Se pide la diferencia con el mínimo.`, r`That is the greatest value. You need the difference from the smallest.`), () => halle(8)], [32, t(r`Der Anstieg beginnt nicht bei $60$ dB. Vorher ist die Lautstärke noch auf $57.7$ dB gefallen.`, r`El aumento no empieza en $60$ dB. Antes el nivel bajó hasta $57.7$ dB.`, r`The rise does not start at $60$ dB. Before that the level fell to $57.7$ dB.`), () => halle(8) - 60]] }),
      ],
      tipp: t(r`Es wird lauter, solange $h'(t)$ positiv ist. Wo wechselt $h'$ das Vorzeichen?`, r`El ruido aumenta mientras $h'(t)$ es positiva. ¿Dónde cambia de signo $h'$?`, r`It gets louder as long as $h'(t)$ is positive. Where does $h'$ change sign?`),
      schritte: [
        s(t('Kandidaten', 'Candidatos', 'Candidates'), r`$$h'(t)=-0.6t^2+5.4t-4.8$$`, r`$$t^2-9t+8=(t-1)(t-8)=0$$`),
        s(t('Testwerte', 'Valores de prueba', 'Test values'), { tabelle: [
          [r`$t$`, r`$0$`, r`$2$`, r`$9$`],
          [r`$h'(t)$`, r`$-4.8$`, r`$3.6$`, r`$-4.8$`],
        ] }, t(r`Bis $t=1$ wird es leiser, bis $t=8$ lauter und dann wieder leiser.`, r`El ruido disminuye hasta $t=1$, aumenta hasta $t=8$ y después vuelve a disminuir.`, r`It gets quieter until $t=1$, louder until $t=8$ and then quieter again.`)),
        s(t('Unterschied', 'Diferencia', 'Difference'), r`$$\begin{aligned}h(1)&=-0.2+2.7-4.8+60\\&=57.7\end{aligned}$$`, r`$$\begin{aligned}h(8)&=-102.4+172.8\\&\qquad-38.4+60\\&=92\end{aligned}$$`, t(r`Die Lautstärke steigt um $92-57.7=34.3$ dB.`, r`El nivel aumenta $92-57.7=34.3$ dB.`, r`The level rises by $92-57.7=34.3$ dB.`)),
      ] },
  ],
};
