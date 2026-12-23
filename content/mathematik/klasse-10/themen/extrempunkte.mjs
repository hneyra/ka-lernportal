import { t, r, s, zahl, menge, wahl } from '../../../helfer.mjs';

/** Drei Stellen mit waagerechter Tangente: Tiefpunkt bei −2, Sattelpunkt bei 0, Hochpunkt bei 2 */
const drei = (x) => -0.1 * x ** 5 + (2 / 3) * x ** 3;
const ARTEN = [t('Hochpunkt', 'Máximo', 'Maximum'), t('Tiefpunkt', 'Mínimo', 'Minimum'), t('Sattelpunkt', 'Punto de silla', 'Saddle point')];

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
      { plot: { x: [-3.1, 3.1], y: [-3, 3], sx: 48, sy: 42, kurven: [{ f: drei, n: 'f', von: -2.85, bis: 2.85, nx: 1.1, ny: 12 }, { f: () => drei(-2), stil: 'sek', von: -2.75, bis: -1.25 }, { f: () => 0, stil: 'sek', von: -0.75, bis: 0.75 }, { f: () => drei(2), stil: 'sek', von: 1.25, bis: 2.75 }], punkte: [{ x: -2, y: drei(-2), n: t('T', 'm', 'm'), lage: 'u' }, { x: 0, y: 0, n: 'S', lage: 'lo' }, { x: 2, y: drei(2), n: t('H', 'M', 'M'), lage: 'o' }] },
        alt: t('Ein Graph mit drei waagerechten Tangenten: Tiefpunkt T links, Sattelpunkt S in der Mitte, Hochpunkt H rechts. Links und rechts von S steigt der Graph.', 'Una gráfica con tres tangentes horizontales: mínimo m a la izquierda, punto de silla S en el centro y máximo M a la derecha. A los dos lados de S, la gráfica sube.', 'A graph with three horizontal tangents: minimum m on the left, saddle point S in the middle, maximum M on the right. The graph rises on both sides of S.') },
      { tabelle: [
        [t('Punkt', 'Punto', 'Point'), t(r`$f'$ links`, r`$f'$ a la izquierda`, r`$f'$ on the left`), t(r`$f'$ rechts`, r`$f'$ a la derecha`, r`$f'$ on the right`)],
        [t('Hochpunkt H', 'Máximo M', 'Maximum M'), r`$+$`, r`$-$`],
        [t('Tiefpunkt T', 'Mínimo m', 'Minimum m'), r`$-$`, r`$+$`],
        [t('Sattelpunkt S', 'Punto de silla S', 'Saddle point S'), t(r`$+$ oder $-$`, r`$+$ o $-$`, r`$+$ or $-$`), t('dasselbe Zeichen', 'el mismo signo', 'the same sign')],
      ] },
    ] },
    { titel: t('So gehst du vor', 'Cómo se hace', 'What to do'), text: [
      t(r`**1.** Leite $f$ ab. **2.** Löse $f'(x)=0$. Nur an diesen Stellen kann ein Hoch- oder Tiefpunkt liegen. **3.** Setze links und rechts davon je einen **Testwert** in $f'$ ein. Es zählt nur das Vorzeichen. **4.** Berechne die $y$-Koordinate mit $f$.`, r`**1.** Deriva $f$. **2.** Resuelve $f'(x)=0$. Solo ahí puede haber un máximo o un mínimo. **3.** Sustituye en $f'$ un **valor de prueba** a la izquierda y otro a la derecha. Solo importa el signo. **4.** Calcula la coordenada $y$ con $f$.`, r`**1.** Differentiate $f$. **2.** Solve $f'(x)=0$. A maximum or minimum can only be at these places. **3.** Put one **test value** on the left and one on the right into $f'$. Only the sign matters. **4.** Work out the $y$-coordinate using $f$.`),
      t(r`Zwischen Testwert und Stelle darf keine andere Lösung von $f'(x)=0$ liegen.`, r`Entre el valor de prueba y el punto no puede haber otra solución de $f'(x)=0$.`, r`There must be no other solution of $f'(x)=0$ between the test value and the point.`),
    ] },
    { titel: t('Notwendig und hinreichend', 'Necesaria y suficiente', 'Necessary and sufficient'), text: [
      t(r`$f'(x)=0$ ist **notwendig**: Ohne das gibt es im Inneren keinen Hoch- oder Tiefpunkt. Es ist aber noch keine Garantie. $f'(x)=0$ **mit Vorzeichenwechsel** ist **hinreichend**: Dann ist es sicher einer.`, r`$f'(x)=0$ es una condición **necesaria**: sin ella no hay máximo ni mínimo en el interior. Pero todavía no es una garantía. $f'(x)=0$ **con cambio de signo** es **suficiente**: entonces seguro que lo hay.`, r`$f'(x)=0$ is **necessary**: without it there is no maximum or minimum inside the interval. But it is not a guarantee yet. $f'(x)=0$ **with a sign change** is **sufficient**: then there definitely is one.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Bestimme die Hoch- und Tiefpunkte des Graphen von $f(x)=0.25x^3-1.5x^2+4$.`, r`Halla los máximos y mínimos de la gráfica de $f(x)=0.25x^3-1.5x^2+4$.`, r`Find the maximum and minimum points of the graph of $f(x)=0.25x^3-1.5x^2+4$.`)],
    schritte: [
      s(t('Ableiten und null setzen', 'Derivar e igualar a cero', 'Differentiate and set to zero'), r`$$f'(x)=0.75x^2-3x$$`, r`$$0.75x\mul(x-4)=0$$`, t(r`Also ist $x=0$ oder $x=4$.`, r`Entonces $x=0$ o $x=4$.`, r`So $x=0$ or $x=4$.`)),
      s(t('Testwerte einsetzen', 'Sustituir valores de prueba', 'Put in test values'), { tabelle: [
        [r`$x$`, r`$-1$`, r`$2$`, r`$5$`],
        [r`$f'(x)$`, r`$3.75$`, r`$-3$`, r`$3.75$`],
      ] }, t(r`Bei $x=0$ wechselt das Vorzeichen von $+$ nach $-$: Hochpunkt. Bei $x=4$ wechselt es von $-$ nach $+$: Tiefpunkt.`, r`En $x=0$ el signo cambia de $+$ a $-$: máximo. En $x=4$ cambia de $-$ a $+$: mínimo.`, r`At $x=0$ the sign changes from $+$ to $-$: maximum. At $x=4$ it changes from $-$ to $+$: minimum.`)),
      s(t('Höhen berechnen', 'Calcular las alturas', 'Work out the heights'), r`$$f(0)=4\qquad f(4)=-4$$`),
    ],
    bild: { plot: { x: [-2.6, 6.6], y: [-5.5, 5.5], kurven: [{ f: (x) => 0.25 * x ** 3 - 1.5 * x ** 2 + 4, n: 'f', von: -2, bis: 6.3, nx: 5.9 }], punkte: [{ x: 0, y: 4, n: t('H', 'M', 'M'), lage: 'ro' }, { x: 4, y: -4, n: t('T', 'm', 'm'), lage: 'u' }] },
      alt: t('Graph von f mit dem Hochpunkt H bei (0 | 4) und dem Tiefpunkt T bei (4 | −4).', 'Gráfica de f con el máximo M en (0; 4) y el mínimo m en (4; −4).', 'Graph of f with the maximum M at (0, 4) and the minimum m at (4, −4).') },
    antwort: t(r`Der Hochpunkt ist $\pt{H}{0}{4}$, der Tiefpunkt ist $\pt{T}{4}{-4}$.`, r`El máximo es $\pt{M}{0}{4}$ y el mínimo es $\pt{m}{4}{-4}$.`, r`The maximum is $\pt{M}{0}{4}$ and the minimum is $\pt{m}{4}{-4}$.`),
  },
  fehler: [
    { titel: t('Nach der Gleichung aufhören', 'Parar después de la ecuación', 'Stopping after the equation'), text: [t(r`$f'(x)=0$ liefert nur Kandidaten. Ohne Testwerte weißt du nicht, ob es ein Hochpunkt, ein Tiefpunkt oder ein Sattelpunkt ist.`, r`$f'(x)=0$ solo da candidatos. Sin valores de prueba no sabes si es un máximo, un mínimo o un punto de silla.`, r`$f'(x)=0$ only gives candidates. Without test values you do not know whether it is a maximum, a minimum or a saddle point.`)] },
    { titel: t('Testwert zu weit weg', 'Valor de prueba demasiado lejos', 'Test value too far away'), text: [t(r`Im Beispiel wäre $x=5$ kein guter Testwert für die Stelle $0$, denn dazwischen liegt die $4$. Teste zwischen den beiden Stellen, zum Beispiel bei $x=2$.`, r`En el ejemplo, $x=5$ no serviría para probar el punto $0$, porque en medio está el $4$. Prueba entre los dos puntos, por ejemplo en $x=2$.`, r`In the example, $x=5$ would not be a good test value for the point $0$, because $4$ lies in between. Test between the two points, for example at $x=2$.`)] },
    { titel: t('Testwerte in f einsetzen', 'Sustituir los valores de prueba en f', 'Putting test values into f'), text: [t(r`Für das Vorzeichen der Steigung brauchst du $f'$. Erst ganz am Ende, für die Höhe des Punktes, setzt du in $f$ ein.`, r`Para el signo de la pendiente necesitas $f'$. Solo al final, para la altura del punto, sustituyes en $f$.`, r`For the sign of the gradient you need $f'$. Only at the very end, for the height of the point, do you use $f$.`)] },
  ],
  aufgaben: [
    { id: 'zeichen-lesen', niveau: 1, punkte: 4, rechner: false,
      titel: t('Nur die Vorzeichen sind bekannt', 'Solo se conocen los signos', 'Only the signs are known'),
      aufgabe: [t(r`Von einer Funktion $f$ kennst du nur die Vorzeichen der Ableitung. An den Stellen $-3$, $1$ und $4$ ist $f'(x)=0$.`, r`De una función $f$ solo conoces los signos de la derivada. En $-3$, $1$ y $4$ se cumple $f'(x)=0$.`, r`All you know about a function $f$ is the sign of its derivative. At $-3$, $1$ and $4$ we have $f'(x)=0$.`),
        { tabelle: [
          [r`$x$`, r`$-4$`, r`$0$`, r`$2$`, r`$5$`],
          [t('Vorzeichen', 'Signo', 'Sign'), r`$-$`, r`$+$`, r`$+$`, r`$-$`],
        ] }],
      felder: [
        wahl(t(r`Was liegt bei $x=-3$?`, r`¿Qué hay en $x=-3$?`, r`What is at $x=-3$?`), ARTEN, 1, 'begriff', { warum: [t('Der Graph fällt zuerst und steigt danach.', 'La gráfica primero baja y después sube.', 'The graph falls first and rises afterwards.'), null, t('Links und rechts stehen verschiedene Zeichen.', 'A la izquierda y a la derecha hay signos distintos.', 'The signs on the left and right are different.')] }),
        wahl(t(r`Was liegt bei $x=1$?`, r`¿Qué hay en $x=1$?`, r`What is at $x=1$?`), ARTEN, 2, 'begriff', { warum: [t('Danach müsste der Graph fallen. Er steigt aber weiter.', 'Después la gráfica tendría que bajar, pero sigue subiendo.', 'The graph would have to fall afterwards. But it keeps rising.'), t('Davor müsste der Graph fallen. Er steigt aber schon.', 'Antes la gráfica tendría que bajar, pero ya sube.', 'The graph would have to fall before. But it is already rising.'), null] }),
        wahl(t(r`Was liegt bei $x=4$?`, r`¿Qué hay en $x=4$?`, r`What is at $x=4$?`), ARTEN, 0, 'begriff', { warum: [null, t('Der Graph steigt zuerst und fällt danach.', 'La gráfica primero sube y después baja.', 'The graph rises first and falls afterwards.'), t('Links und rechts stehen verschiedene Zeichen.', 'A la izquierda y a la derecha hay signos distintos.', 'The signs on the left and right are different.')] }),
        wahl(t('Welcher Funktionswert ist größer?', '¿Qué valor de la función es mayor?', 'Which function value is greater?'), [r`$f(0)$`, r`$f(3)$`, t('Das kann man nicht wissen', 'No se puede saber', 'You cannot tell')], 1, 'begriff', { warum: [t(r`Zwischen $0$ und $3$ fällt der Graph nirgends.`, r`Entre $0$ y $3$ la gráfica no baja en ningún lugar.`, r`The graph does not fall anywhere between $0$ and $3$.`), null, t(r`Doch: Von $-3$ bis $4$ geht es immer nur nach oben, mit einer kurzen Pause bei $1$.`, r`Sí se puede: de $-3$ a $4$ siempre va hacia arriba, con una breve pausa en $1$.`, r`You can: from $-3$ to $4$ it only ever goes up, with a short pause at $1$.`)] }),
      ],
      tipp: t(r`Zeichne unter jedes $+$ einen Pfeil nach oben und unter jedes $-$ einen Pfeil nach unten. So siehst du den Verlauf.`, r`Dibuja una flecha hacia arriba bajo cada $+$ y una hacia abajo bajo cada $-$. Así ves la forma de la gráfica.`, r`Draw an upward arrow under each $+$ and a downward arrow under each $-$. Then you can see the shape.`),
      schritte: [
        s(r`$x=-3$`, t(r`Von $-$ nach $+$: erst bergab, dann bergauf. Das ist ein Tiefpunkt.`, r`De $-$ a $+$: primero baja, luego sube. Es un mínimo.`, r`From $-$ to $+$: first down, then up. That is a minimum.`)),
        s(r`$x=1$`, t(r`$+$ auf beiden Seiten: Es geht bergauf, wird kurz flach und geht weiter bergauf. Das ist ein Sattelpunkt.`, r`$+$ en los dos lados: sube, se aplana un momento y sigue subiendo. Es un punto de silla.`, r`$+$ on both sides: it goes up, levels out for a moment and goes on up. That is a saddle point.`)),
        s(r`$x=4$`, t(r`Von $+$ nach $-$: Das ist ein Hochpunkt.`, r`De $+$ a $-$: es un máximo.`, r`From $+$ to $-$: that is a maximum.`)),
        s(t('Vergleich', 'Comparación', 'Comparison'), t(r`Von $-3$ bis $4$ steigt der Graph. Also ist $f(3)$ größer als $f(0)$.`, r`De $-3$ a $4$ la gráfica sube. Por lo tanto, $f(3)$ es mayor que $f(0)$.`, r`From $-3$ to $4$ the graph rises. So $f(3)$ is greater than $f(0)$.`)),
      ] },
    { id: 'mit-testwerten', niveau: 2, punkte: 5, rechner: false,
      titel: t('Kandidaten suchen und testen', 'Buscar candidatos y probar', 'Finding and testing candidates'),
      aufgabe: [t(r`Bestimme Hoch- und Tiefpunkt von $f(x)=x^3+3x^2-24x$.`, r`Halla el máximo y el mínimo de $f(x)=x^3+3x^2-24x$.`, r`Find the maximum and minimum points of $f(x)=x^3+3x^2-24x$.`)],
      felder: [
        menge(t(r`Lösungen von $f'(x)=0$`, r`Soluciones de $f'(x)=0$`, r`Solutions of $f'(x)=0$`), [-4, 2], (m) => m.nullstellen(m.d((x) => x ** 3 + 3 * x * x - 24 * x))),
        zahl(t(r`$f'(0)=$`, r`$f'(0)=$`, r`$f'(0)=$`), -24, (m) => m.d((x) => x ** 3 + 3 * x * x - 24 * x)(0), { fallen: [[0, t(r`Das ist $f(0)$. Setze in die Ableitung ein.`, r`Eso es $f(0)$. Sustituye en la derivada.`, r`That is $f(0)$. Use the derivative.`), () => 0]] }),
        zahl(t(r`$y$-Koordinate des Hochpunkts`, r`Coordenada $y$ del máximo`, r`$y$-coordinate of the maximum`), 80, (m) => { const f = (x) => x ** 3 + 3 * x * x - 24 * x, d1 = m.d(f); return f(m.nullstellen(d1).find((x) => m.art(d1, x) === 0)); }, { fallen: [[-28, t(r`Das ist der Tiefpunkt. Bei $x=2$ wechselt $f'$ von $-$ nach $+$.`, r`Ese es el mínimo. En $x=2$, $f'$ cambia de $-$ a $+$.`, r`That is the minimum. At $x=2$, $f'$ changes from $-$ to $+$.`), () => 8 + 12 - 48], [208, t(r`$(-4)^3$ ist $-64$, nicht $64$.`, r`$(-4)^3$ es $-64$, no $64$.`, r`$(-4)^3$ is $-64$, not $64$.`), () => 64 + 48 + 96]] }),
        zahl(t(r`$y$-Koordinate des Tiefpunkts`, r`Coordenada $y$ del mínimo`, r`$y$-coordinate of the minimum`), -28, (m) => { const f = (x) => x ** 3 + 3 * x * x - 24 * x, d1 = m.d(f); return f(m.nullstellen(d1).find((x) => m.art(d1, x) === 1)); }, { fallen: [[80, t(r`Das ist der Hochpunkt.`, r`Ese es el máximo.`, r`That is the maximum.`), () => -64 + 48 + 96]] }),
      ],
      tipp: t(r`Teile $f'(x)=0$ zuerst durch $3$. Mit $x=0$ rechnet sich der Test in der Mitte am leichtesten.`, r`Primero divide $f'(x)=0$ entre $3$. La prueba del centro es más fácil con $x=0$.`, r`Divide $f'(x)=0$ by $3$ first. The test in the middle is easiest with $x=0$.`),
      schritte: [
        s(t('Kandidaten', 'Candidatos', 'Candidates'), r`$$f'(x)=3x^2+6x-24$$`, r`$$x^2+2x-8=(x+4)(x-2)=0$$`, t(r`Kandidaten sind $x=-4$ und $x=2$.`, r`Los candidatos son $x=-4$ y $x=2$.`, r`The candidates are $x=-4$ and $x=2$.`)),
        s(t('Testwerte', 'Valores de prueba', 'Test values'), { tabelle: [
          [r`$x$`, r`$-5$`, r`$0$`, r`$3$`],
          [r`$f'(x)$`, r`$21$`, r`$-24$`, r`$21$`],
        ] }, t(r`Bei $-4$ wechselt $f'$ von $+$ nach $-$, bei $2$ von $-$ nach $+$.`, r`En $-4$, $f'$ cambia de $+$ a $-$; en $2$, de $-$ a $+$.`, r`At $-4$, $f'$ changes from $+$ to $-$, at $2$ from $-$ to $+$.`)),
        s(t('Höhen', 'Alturas', 'Heights'), r`$$f(-4)=-64+48+96=80$$`, r`$$f(2)=8+12-48=-28$$`, t(r`Hochpunkt $\pt{H}{-4}{80}$, Tiefpunkt $\pt{T}{2}{-28}$.`, r`Máximo $\pt{M}{-4}{80}$, mínimo $\pt{m}{2}{-28}$.`, r`Maximum $\pt{M}{-4}{80}$, minimum $\pt{m}{2}{-28}$.`)),
      ] },
    { id: 'schneiden-oder-beruehren', niveau: 2, punkte: 4, rechner: false,
      titel: t('Schneiden oder nur berühren?', '¿Corta o solo toca?', 'Crossing or just touching?'),
      aufgabe: [t(r`Hier siehst du den Graphen der **Ableitung** $f'$, nicht den von $f$.`, r`Aquí ves la gráfica de la **derivada** $f'$, no la de $f$.`, r`This is the graph of the **derivative** $f'$, not of $f$.`),
        { plot: { x: [-3.6, 3.4], y: [-3.6, 4.6], kurven: [{ f: (x) => 0.5 * (x + 2) * (x - 1) ** 2, n: 'f′', von: -2.65, bis: 2.75, nx: 2.35 }] },
          alt: t('Der Graph von f′ kommt von unten, schneidet die x-Achse bei −2, steigt an, fällt wieder und berührt die x-Achse bei 1 von oben. Danach steigt er.', 'La gráfica de f′ viene de abajo, corta el eje x en −2, sube, vuelve a bajar y toca el eje x en 1 desde arriba. Después sube.', 'The graph of f′ comes from below, crosses the x-axis at −2, rises, falls again and touches the x-axis at 1 from above. After that it rises.') }],
      felder: [
        zahl(t(r`An welcher Stelle hat $f$ einen Tiefpunkt?`, r`¿En qué valor de $x$ tiene $f$ un mínimo?`, r`At which value of $x$ does $f$ have a minimum?`), -2, (m) => { const g = (x) => 0.5 * (x + 2) * (x - 1) ** 2; return m.nullstellen(g, -3, 0)[0]; }, { fallen: [[1, t(r`Bei $1$ liegt ein Tiefpunkt von $f'$, aber nicht von $f$. $f'$ wechselt dort das Vorzeichen nicht.`, r`En $1$ hay un mínimo de $f'$, pero no de $f$. Ahí $f'$ no cambia de signo.`, r`At $1$ there is a minimum of $f'$, but not of $f$. $f'$ does not change sign there.`)]] }),
        zahl(t(r`An welcher Stelle hat $f$ einen Sattelpunkt?`, r`¿En qué valor de $x$ tiene $f$ un punto de silla?`, r`At which value of $x$ does $f$ have a saddle point?`), 1, (m) => m.extrem((x) => 0.5 * (x + 2) * (x - 1) ** 2, 0.2, 2)),
        zahl(t(r`Wie viele Hochpunkte hat $f$?`, r`¿Cuántos máximos tiene $f$?`, r`How many maximum points does $f$ have?`), 0, () => { const g = (x) => 0.5 * (x + 2) * (x - 1) ** 2; let n = 0; for (let x = -6.005; x < 6; x += 0.01) if (g(x) > 0 && g(x + 0.01) < 0) n++; return n; }, { fallen: [[1, t(r`Der Hügel gehört zu $f'$. Ein Hochpunkt von $f$ braucht einen Wechsel von $+$ nach $-$.`, r`Esa cima es de $f'$. Un máximo de $f$ necesita un cambio de $+$ a $-$.`, r`The hill belongs to $f'$. A maximum of $f$ needs a change from $+$ to $-$.`)]] }),
      ],
      tipp: t(r`Wo ist $f'$ unter der $x$-Achse, wo darüber? Dort fällt und dort steigt $f$.`, r`¿Dónde está $f'$ debajo del eje $x$ y dónde encima? Ahí baja y ahí sube $f$.`, r`Where is $f'$ below the $x$-axis, where above? That is where $f$ falls and rises.`),
      schritte: [
        s(r`$x=-2$`, t(r`$f'$ **schneidet** die $x$-Achse von unten nach oben. Das Vorzeichen wechselt von $-$ nach $+$. Also liegt bei $x=-2$ ein Tiefpunkt von $f$.`, r`$f'$ **corta** el eje $x$ de abajo hacia arriba. El signo cambia de $-$ a $+$. Entonces $f$ tiene un mínimo en $x=-2$.`, r`$f'$ **crosses** the $x$-axis going upwards. The sign changes from $-$ to $+$. So $f$ has a minimum at $x=-2$.`)),
        s(r`$x=1$`, t(r`$f'$ **berührt** die Achse nur. Links und rechts ist $f'$ positiv. Also liegt bei $x=1$ ein Sattelpunkt.`, r`$f'$ solo **toca** el eje. A la izquierda y a la derecha es positiva. Entonces hay un punto de silla en $x=1$.`, r`$f'$ only **touches** the axis. It is positive on the left and right. So there is a saddle point at $x=1$.`)),
        s(t('Hochpunkte', 'Máximos', 'Maximum points'), t(r`Nirgends wechselt $f'$ von $+$ nach $-$. Es gibt $0$ Hochpunkte.`, r`En ningún lugar $f'$ cambia de $+$ a $-$. Hay $0$ máximos.`, r`Nowhere does $f'$ change from $+$ to $-$. There are $0$ maximum points.`)),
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
    { id: 'bach-nach-dem-regen', niveau: 3, punkte: 5, rechner: false,
      titel: t('Der Bach nach dem Regen', 'El arroyo después de la lluvia', 'The stream after the rain'),
      aufgabe: [t(r`Die Wassertiefe eines Bachs wird nach einem Gewitter gemessen. $t$ ist die Zeit in Stunden, $h(t)$ die Tiefe in Zentimetern:`, r`Después de una tormenta se mide la profundidad de un arroyo. $t$ es el tiempo en horas y $h(t)$ la profundidad en centímetros:`, r`The depth of a stream is measured after a thunderstorm. $t$ is the time in hours, $h(t)$ the depth in centimetres:`), r`$$h(t)=-t^3+9t^2-15t+60$$`, t(r`Die Funktion gilt für $0\le t\le6$.`, r`La función vale para $0\le t\le6$.`, r`The function is valid for $0\le t\le6$.`)],
      felder: [
        zahl(t(r`Das Wasser beginnt zu steigen bei $t=$`, r`El agua empieza a subir en $t=$`, r`The water starts to rise at $t=$`), 1, (m) => { const d1 = m.d((x) => -(x ** 3) + 9 * x * x - 15 * x + 60); return m.nullstellen(d1).find((x) => m.art(d1, x) === 1); }, { fallen: [[0, t(r`Prüfe $h'(0)=-15$. Am Anfang fällt das Wasser noch.`, r`Comprueba $h'(0)=-15$. Al principio, el agua todavía baja.`, r`Check $h'(0)=-15$. At first the water is still falling.`)]] }),
        zahl(t(r`Es hört auf zu steigen bei $t=$`, r`Deja de subir en $t=$`, r`It stops rising at $t=$`), 5, (m) => { const d1 = m.d((x) => -(x ** 3) + 9 * x * x - 15 * x + 60); return m.nullstellen(d1).find((x) => m.art(d1, x) === 0); }, { fallen: [[6, t(r`Bei $t=6$ endet nur die Messung. Das Wasser fällt da schon wieder.`, r`En $t=6$ solo termina la medición. El agua ya está bajando otra vez.`, r`At $t=6$ only the measurement ends. The water is already falling again.`)]] }),
        zahl(t('Um wie viele Zentimeter steigt es dazwischen?', '¿Cuántos centímetros sube en ese tiempo?', 'By how many centimetres does it rise in between?'), 32, () => { const h = (x) => -(x ** 3) + 9 * x * x - 15 * x + 60; return h(5) - h(1); }, { einheit: 'cm', fallen: [[85, t(r`Das ist die größte Tiefe. Gefragt ist der Unterschied zur kleinsten.`, r`Esa es la profundidad máxima. Se pide la diferencia con la mínima.`, r`That is the greatest depth. You need the difference from the smallest.`), () => -125 + 225 - 75 + 60], [25, t(r`Das Wasser steigt nicht ab $60$ cm. Vorher ist es noch auf $53$ cm gefallen.`, r`El agua no empieza a subir desde $60$ cm. Antes bajó hasta $53$ cm.`, r`The water does not start rising from $60$ cm. Before that it fell to $53$ cm.`), () => 85 - 60]] }),
      ],
      tipp: t(r`Das Wasser steigt, solange $h'(t)$ positiv ist. Wo wechselt $h'$ das Vorzeichen?`, r`El agua sube mientras $h'(t)$ es positiva. ¿Dónde cambia de signo $h'$?`, r`The water rises as long as $h'(t)$ is positive. Where does $h'$ change sign?`),
      schritte: [
        s(t('Kandidaten', 'Candidatos', 'Candidates'), r`$$h'(t)=-3t^2+18t-15$$`, r`$$t^2-6t+5=(t-1)(t-5)=0$$`),
        s(t('Testwerte', 'Valores de prueba', 'Test values'), { tabelle: [
          [r`$t$`, r`$0$`, r`$2$`, r`$6$`],
          [r`$h'(t)$`, r`$-15$`, r`$9$`, r`$-15$`],
        ] }, t(r`Das Wasser fällt bis $t=1$, steigt bis $t=5$ und fällt dann wieder.`, r`El agua baja hasta $t=1$, sube hasta $t=5$ y después vuelve a bajar.`, r`The water falls until $t=1$, rises until $t=5$ and then falls again.`)),
        s(t('Unterschied', 'Diferencia', 'Difference'), r`$$h(1)=-1+9-15+60=53$$`, r`$$h(5)=-125+225-75+60$$`, r`$$h(5)=85$$`, t(r`Der Bach steigt um $85-53=32$ cm.`, r`El arroyo sube $85-53=32$ cm.`, r`The stream rises by $85-53=32$ cm.`)),
      ] },
  ],
};
