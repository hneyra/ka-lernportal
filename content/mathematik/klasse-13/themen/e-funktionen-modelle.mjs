import { t, r, s, zahl, menge, wahl } from '../../../helfer.mjs';

const nur = (l) => (l.filter(Boolean).length === 1 ? l.indexOf(true) : -1);
const licht = (x) => 6 * Math.exp((-x * x) / 8);
const fall = (x) => 50 * (1 - Math.exp(-0.2 * x));
const rast = (x) => 300 * Math.exp(-0.02 * (x - 7) ** 2);
const akku = (k) => (x) => 100 * (1 - Math.exp(-k * x));

export default {
  id: 'e-funktionen-modelle', reihe: 20, bereich: 'ableitungen', farbe: 'pink', vorher: ['klasse-12/e-funktionen', 'klasse-12/produkt-kettenregel', 'klasse-11/aenderungsrate', 'klasse-11/kurvendiskussion'],
  slug: t('e-funktionen-als-modell', 'modelos-con-la-funcion-exponencial', 'modelling-with-e'),
  titel: t('e-Funktionen als Modell', 'Modelos con funciones con e', 'Modelling with e'),
  kurz: t(
    'Mittlere und momentane Rate vergleichen, die steilste Stelle finden und Parameter aus Messungen bestimmen.',
    'Comparar tasas medias e instantáneas, hallar el punto más empinado y determinar parámetros con mediciones.',
    'Comparing average and instantaneous rates, finding the steepest point and working out parameters from measurements.',
  ),
  suche: t(
    'Exponentialfunktion Modell mittlere Änderungsrate momentane Änderungsrate stärkste Abnahme stärkster Anstieg Wendepunkt Wendestelle Parameter bestimmen Sättigung beschränktes Wachstum Halbwertszeit',
    'función exponencial modelo tasa media de cambio tasa instantánea máxima disminución aumento punto de inflexión hallar parámetro saturación crecimiento limitado semivida',
    'exponential function model average rate of change instantaneous rate fastest decrease increase point of inflection find parameter saturation limited growth half-life',
  ),
  merke: [
    { titel: t('Zwei Arten von Rate', 'Dos tipos de tasa', 'Two kinds of rate'), text: [
      t(r`Von $a$ bis $b$ im Mittel:`, r`En promedio, de $a$ a $b$:`, r`On average from $a$ to $b$:`), r`$$\frac{f(b)-f(a)}{b-a}$$`,
      t(r`Genau im Moment $t$: $f'(t)$. Beide haben dieselbe Einheit, aber meistens verschiedene Werte.`, r`Justo en el instante $t$: $f'(t)$. Las dos tienen la misma unidad, pero casi siempre valores distintos.`, r`Exactly at time $t$: $f'(t)$. Both have the same unit but usually different values.`),
    ] },
    { titel: t('Die steilste Stelle', 'El punto más empinado', 'The steepest point'), text: [t(r`„Am schnellsten“ fragt nach dem größten oder kleinsten Wert von $f'$, nicht von $f$. Im Inneren des Bereichs ist das ein Wendepunkt: $f''$ ist dort null und wechselt das Vorzeichen. Vergleiche am Ende auch mit den Rändern.`, r`«Lo más rápido» se refiere al valor máximo o mínimo de $f'$, no de $f$. En el interior del intervalo es un punto de inflexión: ahí $f''$ es cero y cambia de signo. Al final compara también con los bordes.`, r`“Fastest” asks for the greatest or least value of $f'$, not of $f$. Inside the interval this is a point of inflection: $f''$ is zero there and changes sign. At the end also compare with the endpoints.`)] },
    { titel: t('Parameter aus einer Messung', 'El parámetro a partir de una medición', 'A parameter from a measurement'), text: [t(r`Setze den Messwert ein. Bringe die e-Potenz allein auf eine Seite und wende dann den Logarithmus an. Rechne mit dem ungerundeten Parameter weiter.`, r`Sustituye el valor medido. Deja la potencia de e sola en un lado y aplica el logaritmo. Sigue calculando con el parámetro sin redondear.`, r`Substitute the measured value. Get the power of e on its own on one side, then take the logarithm. Continue with the unrounded parameter.`)] },
  ],
  beispiel: {
    aufgabe: [t(r`Eine Lampe leuchtet auf eine Wand. $x$ Meter rechts von der Mitte des Lichtflecks beträgt die Helligkeit $h(x)=6e^{-0.125x^2}$ in Tausend Lux. Wo nimmt die Helligkeit nach rechts am schnellsten ab, und wie schnell?`, r`Una lámpara ilumina una pared. A $x$ metros a la derecha del centro de la mancha de luz, la iluminación es $h(x)=6e^{-0.125x^2}$ en miles de lux. ¿Dónde disminuye más rápido hacia la derecha y con qué rapidez?`, r`A lamp shines on a wall. At $x$ metres to the right of the centre of the patch of light, the brightness is $h(x)=6e^{-0.125x^2}$ in thousands of lux. Where does the brightness fall fastest towards the right, and how fast?`)],
    schritte: [
      s(t('Erste Ableitung', 'Primera derivada', 'First derivative'), t(r`Kettenregel mit der inneren Ableitung $-0.25x$:`, r`Regla de la cadena con la derivada interior $-0.25x$:`, r`Chain rule with the inner derivative $-0.25x$:`), r`$$h'(x)=-1.5x\mul e^{-0.125x^2}$$`),
      s(t('Zweite Ableitung', 'Segunda derivada', 'Second derivative'), t('Produktregel und Kettenregel:', 'Regla del producto y de la cadena:', 'Product rule and chain rule:'), r`$$h''(x)=(0.375x^2-1.5)\mul e^{-0.125x^2}$$`),
      s(t('Null setzen', 'Igualar a cero', 'Set to zero'), t(r`Die e-Potenz ist nie null. Es bleibt $0.375x^2=1.5$, also $x^2=4$. Rechts liegt $x=2$. Dort wechselt $h''$ von $-$ nach $+$: $h'$ ist am kleinsten.`, r`La potencia de e nunca es cero. Queda $0.375x^2=1.5$, es decir, $x^2=4$. A la derecha está $x=2$. Ahí $h''$ pasa de $-$ a $+$: $h'$ es mínima.`, r`The power of e is never zero. What remains is $0.375x^2=1.5$, so $x^2=4$. On the right we have $x=2$. There $h''$ changes from $-$ to $+$: $h'$ is least.`)),
      s(t('Änderungsrate', 'Tasa de cambio', 'Rate of change'), r`$$h'(2)=-3e^{-0.5}\approx-1.82$$`),
    ],
    bild: {
      plot: { x: [-7, 7], y: [-1, 7], kurven: [{ f: licht, n: 'h', nx: 1, ny: -8 }, { f: (x) => licht(2) - 3 * Math.exp(-0.5) * (x - 2), stil: 'sek', von: 0.4, bis: 4.2 }], punkte: [{ x: 2, y: licht(2), n: 'W', lage: 'ro' }] },
      alt: t('Helligkeit an der Wand: Glockenkurve mit dem höchsten Punkt bei x = 0 und der Tangente im Wendepunkt W bei x = 2', 'Iluminación en la pared: curva en forma de campana con el punto más alto en x = 0 y la tangente en el punto de inflexión W, en x = 2', 'Brightness on the wall: bell-shaped curve with its highest point at x = 0 and the tangent at the point of inflection W at x = 2'),
    },
    antwort: t(r`Am schnellsten nimmt die Helligkeit $2$ m rechts von der Mitte ab, dort um etwa $1.82$ Tausend Lux pro Meter.`, r`La iluminación disminuye más rápido a $2$ m a la derecha del centro, a razón de unos $1.82$ miles de lux por metro.`, r`The brightness falls fastest $2$ m to the right of the centre, by about $1.82$ thousand lux per metre.`),
  },
  fehler: [
    { titel: t('Höchster Wert statt schnellste Änderung', 'Valor máximo en vez de cambio más rápido', 'Highest value instead of fastest change'), text: [t(r`Am Hochpunkt ist $f'$ null: Dort ändert sich gerade nichts. Die schnellste Änderung liegt woanders.`, r`En el máximo, $f'$ es cero: ahí no cambia nada. El cambio más rápido está en otro lugar.`, r`At the maximum $f'$ is zero: nothing is changing at that moment. The fastest change is somewhere else.`)] },
    { titel: t('Raten gemittelt', 'Promediar las tasas', 'Averaging the rates'), text: [t(r`Die mittlere Rate ist nicht der Mittelwert aus $f'(a)$ und $f'(b)$. Du brauchst die Funktionswerte an beiden Enden.`, r`La tasa media no es el promedio de $f'(a)$ y $f'(b)$. Necesitas los valores de la función en los dos extremos.`, r`The average rate is not the mean of $f'(a)$ and $f'(b)$. You need the function values at both ends.`)] },
    { titel: t('Zu früh gerundet', 'Redondear demasiado pronto', 'Rounding too early'), text: [t(r`Im Exponenten wirkt sich ein Rundungsfehler stark aus. Speichere den Parameter im Rechner und runde erst am Schluss.`, r`En el exponente, un error de redondeo pesa mucho. Guarda el parámetro en la calculadora y redondea solo al final.`, r`In the exponent a rounding error has a large effect. Store the parameter in your calculator and round only at the end.`)] },
  ],
  aufgaben: [
    { id: 'fallschirm', niveau: 2, punkte: 6, rechner: true,
      titel: t('Vor dem Öffnen des Schirms', 'Antes de abrir el paracaídas', 'Before the parachute opens'),
      aufgabe: [t(r`Eine Fallschirmspringerin fällt mit der Geschwindigkeit $v(t)=50\mul(1-e^{-0.2t})$ in Metern pro Sekunde, $t$ in Sekunden nach dem Absprung.`, r`Una paracaidista cae con la velocidad $v(t)=50\mul(1-e^{-0.2t})$ en metros por segundo, con $t$ en segundos desde el salto.`, r`A parachutist falls with speed $v(t)=50\mul(1-e^{-0.2t})$ in metres per second, where $t$ is the time in seconds after the jump.`)],
      felder: [
        zahl(t(r`Um wie viel nimmt $v$ in den ersten $5$ Sekunden im Mittel pro Sekunde zu (zwei Nachkommastellen)?`, r`¿Cuánto aumenta $v$ por segundo, en promedio, en los primeros $5$ segundos (dos decimales)?`, r`By how much does $v$ increase per second on average in the first $5$ seconds (two decimal places)?`), 6.32, (m) => m.sekante(fall, 0, 5), { tol: 0.006, fallen: [
          [31.61, t(r`Das ist die Geschwindigkeit nach $5$ Sekunden. Teile noch durch die Zeit.`, r`Esa es la velocidad a los $5$ segundos. Falta dividir entre el tiempo.`, r`That is the speed after $5$ seconds. Divide by the time.`), () => fall(5)]] }),
        zahl(t(r`Wie groß ist die momentane Zunahme direkt beim Absprung?`, r`¿Cuál es el aumento instantáneo justo al saltar?`, r`What is the instantaneous increase right at the jump?`), 10, (m) => m.d(fall)(0), { tol: 1e-6, fallen: [
          [50, t(r`Die innere Ableitung fehlt. Der Faktor $0.2$ gehört dazu.`, r`Falta la derivada interior, el factor $0.2$.`, r`The inner derivative is missing. The factor $0.2$ belongs there.`), () => 50]] }),
        zahl(t('Nach wie vielen Sekunden ist die momentane Zunahme genauso groß wie die mittlere aus der ersten Frage (eine Nachkommastelle)?', '¿A los cuántos segundos el aumento instantáneo es igual al aumento medio de la primera pregunta (un decimal)?', 'After how many seconds is the instantaneous increase the same as the average one from the first question (one decimal place)?'), 2.3, (m) => m.nullstellen((x) => m.d(fall)(x) - m.sekante(fall, 0, 5), 0.1, 5)[0], { tol: 0.06, fallen: [
          [2.5, t('In der Mitte der Zeit stimmt es nur ungefähr. Löse die Gleichung.', 'A la mitad del tiempo solo se cumple aproximadamente. Resuelve la ecuación.', 'Halfway through the time it is only roughly true. Solve the equation.'), () => 5 / 2]] }),
      ],
      tipp: t(r`Beim Ableiten fällt die Konstante $50$ weg. Es bleibt $v'(t)=10e^{-0.2t}$.`, r`Al derivar desaparece la constante $50$. Queda $v'(t)=10e^{-0.2t}$.`, r`The constant $50$ disappears when you differentiate. What remains is $v'(t)=10e^{-0.2t}$.`),
      schritte: [
        s(t('Mittlere Zunahme', 'Aumento medio', 'Average increase'), r`$$v(5)=50\mul(1-e^{-1})\approx31.61$$`, r`$$\frac{v(5)-v(0)}{5}\approx6.32$$`),
        s(t('Momentane Zunahme', 'Aumento instantáneo', 'Instantaneous increase'), r`$$v'(t)=10e^{-0.2t}$$`, r`$$v'(0)=10$$`),
        s(t('Gleichsetzen', 'Igualar', 'Set them equal'), r`$$10e^{-0.2t}=6.321$$`, r`$$t=\frac{\ln0.6321}{-0.2}\approx2.3$$`, t('Vorher nimmt die Geschwindigkeit schneller zu als im Mittel, danach langsamer.', 'Antes, la velocidad aumenta más rápido que el promedio; después, más despacio.', 'Before that the speed increases faster than average, afterwards more slowly.')),
      ] },
    { id: 'kraniche', niveau: 2, punkte: 6, rechner: true,
      titel: t('Kraniche am See', 'Grullas en el lago', 'Cranes at the lake'),
      aufgabe: [t(r`Im Herbst rasten Kraniche an einem See. $g(t)$ ist ihre Anzahl, $t$ in Tagen nach der ersten Zählung, $0\le t\le14$.`, r`En otoño, las grullas descansan en un lago. $g(t)$ es su cantidad, con $t$ en días desde el primer conteo, $0\le t\le14$.`, r`In autumn, cranes rest at a lake. $g(t)$ is their number, $t$ days after the first count, $0\le t\le14$.`), r`$$g(t)=300e^{-0.02\mul(t-7)^2}$$`, t('Die zweite Ableitung ist schon berechnet:', 'La segunda derivada ya está calculada:', 'The second derivative is already worked out:'), r`$$\begin{aligned}g''(t)&=(0.48t^2-6.72t+11.52)\\&\qquad\mul e^{-0.02\mul(t-7)^2}\end{aligned}$$`],
      felder: [
        menge(t(r`Alle Wendestellen von $g$`, r`Todos los valores de $t$ con punto de inflexión de $g$`, r`All values of $t$ where $g$ has a point of inflection`), [2, 12], (m) => m.nullstellen(m.d(m.d(rast)), 0, 14).map((x) => Math.round(x * 1e4) / 1e4)),
        zahl(t('Wann nimmt die Anzahl am schnellsten ab? Nach … Tagen', '¿Cuándo disminuye más rápido la cantidad? A los … días', 'When does the number fall fastest? After … days'), 12, (m) => { const g = m.d(rast); let k = 0; for (let x = 0; x <= 14.0001; x += 0.01) if (g(x) < g(k)) k = x; return Math.round(k * 100) / 100; }, { fallen: [
          [2, t('Dort nimmt sie am schnellsten zu.', 'En ese momento es cuando aumenta más rápido.', 'That is when it rises fastest.'), (m) => Math.round(m.nullstellen(m.d(m.d(rast)), 0, 7)[0] * 1e4) / 1e4],
          [7, t('Dann sind die meisten Kraniche da. Die Anzahl ändert sich in diesem Moment nicht.', 'En ese momento hay más grullas. La cantidad no está cambiando.', 'That is when most cranes are there. The number is not changing at that moment.'), (m) => m.maxStelle(rast, 0, 14)]] }),
        zahl(t('An beiden Wendestellen sind gleich viele Kraniche da. Wie viel Prozent der größten Anzahl sind das (eine Nachkommastelle)?', 'En los dos puntos de inflexión hay la misma cantidad de grullas. ¿Qué porcentaje de la cantidad máxima es (un decimal)?', 'At both points of inflection there are equally many cranes. What percentage of the greatest number is that (one decimal place)?'), 60.7, (m) => (100 * rast(m.nullstellen(m.d(m.d(rast)), 7, 14)[0])) / rast(m.maxStelle(rast, 0, 14)), { tol: 0.06, fallen: [
          [182, t('So viele Kraniche sind es ungefähr. Vergleiche diese Zahl noch mit der größten Anzahl.', 'Esa es aproximadamente la cantidad de grullas. Falta compararla con la cantidad máxima.', 'That is roughly the number of cranes. Now compare it with the greatest number.'), () => Math.round(rast(12))]] }),
      ],
      tipp: t(r`Teile den Term in der Klammer durch $0.48$. Dann bekommst du eine einfache quadratische Gleichung.`, r`Divide la expresión del paréntesis entre $0.48$. Así obtienes una ecuación cuadrática sencilla.`, r`Divide the expression in the bracket by $0.48$. Then you get a simple quadratic equation.`),
      schritte: [
        s(t(r`Nullstellen von $g''$`, r`Ceros de $g''$`, r`Zeros of $g''$`), r`$$\begin{aligned}&t^2-14t+24\\&=(t-2)\mul(t-12)=0\end{aligned}$$`, t(r`Also $t=2$ und $t=12$. An beiden Stellen wechselt $g''$ das Vorzeichen.`, r`Por tanto, $t=2$ y $t=12$. En los dos valores $g''$ cambia de signo.`, r`So $t=2$ and $t=12$. At both values $g''$ changes sign.`)),
        s(t('Erste Ableitung', 'Primera derivada', 'First derivative'), r`$$g'(t)=-12\mul(t-7)\mul e^{-0.02\mul(t-7)^2}$$`),
        s(t('Stärkste Abnahme', 'Disminución más rápida', 'Fastest decrease'), r`$$g'(12)=-60e^{-0.5}\approx-36.4$$`, t(r`Am Rand geht es langsamer: $g'(14)\approx-31.5$. Nach $12$ Tagen nimmt die Anzahl also am schnellsten ab, um etwa $36$ Kraniche pro Tag.`, r`En el borde va más despacio: $g'(14)\approx-31.5$. A los $12$ días la cantidad disminuye más rápido, a razón de unas $36$ grullas por día.`, r`At the endpoint it is slower: $g'(14)\approx-31.5$. So the number falls fastest after $12$ days, by about $36$ cranes per day.`)),
        s(t('Vergleich mit der größten Anzahl', 'Comparación con la cantidad máxima', 'Comparison with the greatest number'), r`$$g(7)=300$$`, r`$$\frac{g(12)}{g(7)}=e^{-0.5}\approx0.607$$`, t(r`Das sind etwa $\pz{60.7}$. Auf dieser Höhe liegen die Wendepunkte bei jeder Glockenkurve.`, r`Es el $\pz{60.7}$, aproximadamente. En toda campana de Gauss, los puntos de inflexión están a esa altura.`, r`That is about $\pz{60.7}$. In every bell curve the points of inflection lie at this height.`)),
      ] },
    { id: 'akku-laden', niveau: 3, punkte: 6, rechner: true,
      titel: t('Wie schnell lädt der Akku?', '¿Qué tan rápido carga la batería?', 'How fast does the battery charge?'),
      aufgabe: [t(r`Ein leerer Akku wird geladen. Nach $t$ Stunden hat er $f_k(t)=100\mul(1-e^{-kt})$ Prozent erreicht, mit $k>0$. Nach $2$ Stunden zeigt er $\pz{60}$ an.`, r`Se carga una batería vacía. A las $t$ horas llega a $f_k(t)=100\mul(1-e^{-kt})$ por ciento, con $k>0$. A las $2$ horas marca $\pz{60}$.`, r`An empty battery is being charged. After $t$ hours it has reached $f_k(t)=100\mul(1-e^{-kt})$ per cent, with $k>0$. After $2$ hours it shows $\pz{60}$.`)],
      felder: [
        zahl(t(r`$k=$ (drei Nachkommastellen)`, r`$k=$ (tres decimales)`, r`$k=$ (three decimal places)`), 0.458, (m) => m.nullstellen((k) => akku(k)(2) - 60, 0.01, 5)[0], { tol: 0.001, fallen: [
          [0.255, t(r`Du hast $e^{-2k}=0.6$ gelöst. $0.6$ ist aber der geladene Teil. Für die e-Potenz bleibt $0.4$.`, r`Resolviste $e^{-2k}=0.6$. Pero $0.6$ es la parte cargada. Para la potencia de e queda $0.4$.`, r`You solved $e^{-2k}=0.6$. But $0.6$ is the charged part. That leaves $0.4$ for the power of e.`), () => -Math.log(0.6) / 2]] }),
        zahl(t(r`Nach wie vielen Stunden sind $\pz{95}$ erreicht (eine Nachkommastelle)?`, r`¿A las cuántas horas llega al $\pz{95}$ (un decimal)?`, r`After how many hours does it reach $\pz{95}$ (one decimal place)?`), 6.5, (m) => { const k = m.nullstellen((q) => akku(q)(2) - 60, 0.01, 5)[0]; return m.nullstellen((x) => akku(k)(x) - 95, 0.1, 30)[0]; }, { tol: 0.06, fallen: [
          [3.2, t('Der Akku lädt nicht gleichmäßig. Je voller er ist, desto langsamer geht es.', 'La batería no carga de manera uniforme. Cuanto más llena está, más lento va.', 'The battery does not charge at a constant rate. The fuller it is, the slower it gets.'), () => (95 / 60) * 2]] }),
        wahl(t(r`Ein anderes Ladegerät hat ein doppelt so großes $k$. Was ändert sich?`, r`Otro cargador tiene un $k$ el doble de grande. ¿Qué cambia?`, r`A different charger has a value of $k$ twice as large. What changes?`), [
          t('Der Akku wird am Ende doppelt so voll.', 'Al final, la batería queda el doble de llena.', 'In the end the battery is twice as full.'), t('Jeder Ladestand wird in der halben Zeit erreicht.', 'Cada nivel de carga se alcanza en la mitad del tiempo.', 'Every charge level is reached in half the time.'), t('Nach derselben Zeit ist immer doppelt so viel geladen.', 'En el mismo tiempo siempre se carga el doble.', 'After the same time there is always twice as much charge.')],
        1, (m) => { const a = akku(0.4), b = akku(0.8), g = [0.5, 1, 2, 5]; return nur([Math.abs(b(1e3) - 2 * a(1e3)) < 1e-6, g.every((x) => Math.abs(b(x / 2) - a(x)) < 1e-9), g.every((x) => Math.abs(b(x) - 2 * a(x)) < 1e-6)]); }, { warum: [
          t(r`Die Grenze ist für jedes $k>0$ dieselbe: $\pz{100}$.`, r`El límite es el mismo para todo $k>0$: $\pz{100}$.`, r`The limit is the same for every $k>0$: $\pz{100}$.`),
          null,
          t(r`Dann wären nach $2$ Stunden $\pz{120}$ geladen. Das ist unmöglich.`, r`Entonces a las $2$ horas tendría $\pz{120}$. Eso es imposible.`, r`Then it would be at $\pz{120}$ after $2$ hours. That is impossible.`)] }),
      ],
      tipp: t(r`Teile zuerst durch $100$ und bringe dann $e^{-kt}$ allein auf eine Seite.`, r`Divide primero entre $100$ y luego deja $e^{-kt}$ sola en un lado.`, r`First divide by $100$, then get $e^{-kt}$ on its own on one side.`),
      schritte: [
        s(t('Messwert einsetzen', 'Sustituir la medición', 'Substitute the measurement'), r`$$1-e^{-2k}=0.6$$`, r`$$e^{-2k}=0.4$$`, r`$$k=\frac{\ln0.4}{-2}\approx0.458$$`),
        s(t(r`$\pz{95}$ erreichen`, r`Llegar al $\pz{95}$`, r`Reach $\pz{95}$`), r`$$e^{-kt}=0.05$$`, r`$$t=\frac{\ln0.05}{-0.45815}\approx6.5$$`),
        s(t('Parameter verdoppeln', 'Duplicar el parámetro', 'Double the parameter'), t(r`Im Exponenten steht nur das Produkt $kt$. Ist $k$ doppelt so groß, reicht die halbe Zeit für denselben Wert.`, r`En el exponente solo está el producto $kt$. Si $k$ es el doble, basta la mitad del tiempo para el mismo valor.`, r`The exponent only contains the product $kt$. If $k$ is twice as large, half the time is enough for the same value.`)),
      ] },
  ],
};
