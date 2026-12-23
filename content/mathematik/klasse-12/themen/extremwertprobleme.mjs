import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const { PI, sqrt } = Math;
const blech = (x) => PI * x * x + (250 * PI) / x; // Becher mit 125π cm³, Radius x
const laterne = (x) => 2 * x * x * ((72 - 12 * x) / 4); // Breite x, Länge 2x, zwölf Kanten aus 72 cm Draht
const kasse = (x) => (20 + x) * (90 - 3 * x);
const papier = (x) => (x + 4) * (96 / x + 6);
const rahmen = (x) => (x / 4) ** 2 + 2 * ((68 - x) / 6) ** 2;
const quadrat = (p) => (x) => (x - p) ** 2 + x; // Quadrat des Abstands von (p|0) zu (x|√x)
const K = [[0, 0, 0], [4, 0, 0], [4, 8, 0], [0, 8, 0]], D = K.map(([a, b]) => [a, b, 6]);

export default {
  id: 'extremwertprobleme', reihe: 50, bereich: 'ableitungen', farbe: 'ocker', vorher: ['klasse-11/ableitungsregeln', 'klasse-11/monotonie', 'klasse-11/kurvendiskussion'],
  slug: t('extremwertprobleme', 'problemas-de-optimizacion', 'optimisation-problems'),
  titel: t('Extremwertprobleme', 'Problemas de optimización', 'Optimisation problems'),
  kurz: t(
    'So groß, so günstig oder so nah wie möglich: aus einer Bedingung eine Funktion machen und ihren besten Wert finden.',
    'Lo más grande, lo más barato o lo más cercano posible: convertir una condición en una función y hallar su mejor valor.',
    'As large, as cheap or as close as possible: turn a condition into a function and find its best value.',
  ),
  suche: t(
    'Optimierung Optimierungsaufgabe Extremwertaufgabe Hauptbedingung Nebenbedingung Zielfunktion Definitionsbereich Randextremum größter kleinster Wert Maximum Minimum',
    'optimización optimizar función objetivo restricción condición dominio extremos en el borde valor máximo mínimo',
    'optimisation optimization objective function constraint domain endpoint maximum minimum greatest least value',
  ),
  merke: [
    { titel: t('Von der Frage zur Funktion', 'De la pregunta a la función', 'From the question to a function'), text: [
      t('**Schritt eins:** Was soll möglichst groß oder klein werden? Schreibe eine Formel dafür auf.', '**Paso uno:** ¿Qué debe ser lo más grande o lo más pequeño posible? Escribe una fórmula para eso.', '**Step one:** What should be as large or as small as possible? Write down a formula for it.'),
      t('**Schritt zwei:** Welche Bedingung verbindet die Größen? Löse sie nach einer Größe auf.', '**Paso dos:** ¿Qué condición relaciona las cantidades? Despeja una de ellas.', '**Step two:** Which condition links the quantities? Solve it for one of them.'),
      t('**Schritt drei:** Setze ein. Jetzt hängt die Zielfunktion nur noch von einer Variablen ab.', '**Paso tres:** Sustituye. Ahora la función objetivo depende de una sola variable.', '**Step three:** Substitute. The objective function now depends on just one variable.'),
    ] },
    { titel: t('Von der Funktion zur Antwort', 'De la función a la respuesta', 'From the function to the answer'), text: [
      t('**Schritt vier:** Welche Werte sind in der Situation überhaupt möglich? Das ist der Definitionsbereich.', '**Paso cuatro:** ¿Qué valores son posibles en la situación? Ese es el dominio.', '**Step four:** Which values are possible in this situation at all? That is the domain.'),
      t('**Schritt fünf:** Setze die Ableitung null. Lösungen außerhalb des Definitionsbereichs fallen weg.', '**Paso cinco:** Iguala la derivada a cero. Las soluciones fuera del dominio se descartan.', '**Step five:** Set the derivative equal to zero. Discard solutions outside the domain.'),
      t('**Schritt sechs:** Vergleiche mit den Rändern und beantworte die Frage, mit Einheit.', '**Paso seis:** Compara con los bordes y responde la pregunta, con unidad.', '**Step six:** Compare with the ends of the domain and answer the question, with units.'),
    ] },
    { titel: t('Der beste Wert kann am Rand liegen', 'El mejor valor puede estar en el borde', 'The best value may be at an end'), text: [t(
      r`Am Rand muss $f'(x)=0$ nicht gelten. Steigt $f$ im ganzen erlaubten Bereich $\iv{a}{b}$, ist $f(b)$ der größte Wert, auch wenn die Ableitung dort nicht null ist.`,
      r`En el borde no tiene que cumplirse $f'(x)=0$. Si $f$ crece en todo el intervalo permitido $\iv{a}{b}$, el valor mayor es $f(b)$, aunque ahí la derivada no sea cero.`,
      r`At an end, $f'(x)=0$ does not have to hold. If $f$ increases on the whole permitted interval $\iv{a}{b}$, the greatest value is $f(b)$, even if the derivative is not zero there.`)] },
    { titel: t('Nur eine Nullstelle der Ableitung', 'Un solo cero de la derivada', 'Only one zero of the derivative'), text: [t(
      r`Der Definitionsbereich ist ein Intervall, und $f'$ hat dort nur eine Nullstelle. Wechselt $f'$ an ihr von $-$ nach $+$, dann ist das der kleinste Wert überhaupt. Bei $+$ nach $-$ ist es der größte.`,
      r`El dominio es un intervalo y $f'$ tiene en él un solo cero. Si ahí $f'$ cambia de $-$ a $+$, ese es el valor más pequeño de todos. Si cambia de $+$ a $-$, es el más grande.`,
      r`The domain is an interval and $f'$ has only one zero on it. If $f'$ changes from $-$ to $+$ there, that is the least value of all. If it changes from $+$ to $-$, it is the greatest.`)] },
  ],
  beispiel: {
    aufgabe: [t(
      r`Ein Becher aus Blech hat die Form eines Zylinders und oben keinen Deckel. Er soll $125\pi$ Kubikzentimeter fassen, das sind etwa $393$. Bei welchen Maßen braucht man am wenigsten Blech?`,
      r`Un vaso de lata tiene forma de cilindro y no lleva tapa. Debe tener una capacidad de $125\pi$ centímetros cúbicos, unos $393$. ¿Con qué medidas se necesita menos lata?`,
      r`A tin cup has the shape of a cylinder with no lid. It has to hold $125\pi$ cubic centimetres, which is about $393$. Which dimensions need the least tin?`)],
    schritte: [
      s(t('Was soll klein werden?', '¿Qué debe ser pequeño?', 'What should be small?'), t('Das Blech besteht aus Boden und Mantel:', 'La lata forma el fondo y la pared:', 'The tin makes up the base and the side:'), r`$$A=\pi r^2+2\pi r\mul h$$`),
      s(t('Bedingung', 'Condición', 'Condition'), t('Das Volumen ist fest:', 'El volumen es fijo:', 'The volume is fixed:'), r`$$\pi r^2\mul h=125\pi$$`, r`$$h=\frac{125}{r^2}$$`),
      s(t('Einsetzen', 'Sustituir', 'Substitute'), r`$$A(r)=\pi r^2+\frac{250\pi}{r}$$`),
      s(t('Mögliche Werte', 'Valores posibles', 'Possible values'), t(r`Der Radius muss positiv sein. Eine obere Grenze gibt es nicht: $r>0$.`, r`El radio debe ser positivo. No hay un límite superior: $r>0$.`, r`The radius has to be positive. There is no upper limit: $r>0$.`)),
      s(t('Ableitung null setzen', 'Igualar la derivada a cero', 'Set the derivative equal to zero'), t(r`Aus $\frac1r$ wird beim Ableiten $-\frac1{r^2}$:`, r`La derivada de $\frac1r$ es $-\frac1{r^2}$:`, r`The derivative of $\frac1r$ is $-\frac1{r^2}$:`), r`$$A'(r)=2\pi r-\frac{250\pi}{r^2}$$`, r`$$2\pi r=\frac{250\pi}{r^2}\RA r^3=125$$`, t(r`Also ist $r=5$.`, r`Entonces $r=5$.`, r`So $r=5$.`)),
      s(t('Vergleichen und antworten', 'Comparar y responder', 'Compare and answer'), t(r`Für $r<5$ ist $A'(r)$ negativ, für $r>5$ positiv. $A$ fällt also bis $r=5$ und steigt danach. Bei $r=5$ liegt der kleinste Wert überhaupt.`, r`Para $r<5$, $A'(r)$ es negativa; para $r>5$, positiva. Así que $A$ baja hasta $r=5$ y luego sube. En $r=5$ está el valor más pequeño de todos.`, r`For $r<5$, $A'(r)$ is negative, for $r>5$ it is positive. So $A$ falls until $r=5$ and then rises. The least value of all is at $r=5$.`),
        r`$$\frac{125}{5^2}=5$$`, r`$$A(5)=25\pi+50\pi=75\pi\approx236$$`),
    ],
    bild: {
      plot: { x: [0, 12], y: [0, 600], sx: 2, sy: 100, breit: true, achsen: ['r', 'A'], kurven: [{ f: blech, von: 1.2, bis: 12, n: 'A', nx: 9.4, ny: 18 }], punkte: [{ x: 5, y: blech(5), n: 'T', lage: 'u' }] },
      alt: t('Graph von A: Er fällt steil bis zum Tiefpunkt T bei r = 5 und steigt danach langsam an', 'Gráfica de A: baja con fuerza hasta el mínimo T en r = 5 y después sube despacio', 'Graph of A: it falls steeply to the minimum T at r = 5 and then rises slowly'),
    },
    antwort: t(r`Radius und Höhe sind beide $5$ cm. Man braucht etwa $236$ Quadratzentimeter Blech.`, r`El radio y la altura miden ambos $5$ cm. Se necesitan unos $236$ centímetros cuadrados de lata.`, r`The radius and the height are both $5$ cm. About $236$ square centimetres of tin are needed.`),
  },
  fehler: [
    { titel: t('Zu früh ableiten', 'Derivar demasiado pronto', 'Differentiating too early'), text: [t(
      'Solange zwei Variablen in der Formel stehen, bringt die Ableitung nichts. Erst die Bedingung einsetzen.',
      'Mientras la fórmula tenga dos variables, derivar no sirve. Primero sustituye la condición.',
      'As long as the formula contains two variables, differentiating does not help. Substitute the condition first.')] },
    { titel: t('Die Ränder vergessen', 'Olvidar los bordes', 'Forgetting the ends'), text: [t(
      r`$f'(x)=0$ findet nur Kandidaten im Inneren. Ohne den Vergleich mit den Rändern weißt du nicht, ob es der beste Wert ist.`,
      r`$f'(x)=0$ solo encuentra candidatos en el interior. Sin comparar con los bordes no sabes si es el mejor valor.`,
      r`$f'(x)=0$ only finds candidates in the interior. Without comparing the ends you do not know whether it is the best value.`)] },
    { titel: t('Nur x angeben', 'Dar solo x', 'Only giving x'), text: [t(
      'Lies die Frage noch einmal. Oft sind alle Maße, ein Preis oder der beste Wert selbst gesucht.',
      'Vuelve a leer la pregunta. Muchas veces se piden todas las medidas, un precio o el propio valor óptimo.',
      'Read the question again. Often you need all the dimensions, a price or the best value itself.')] },
  ],
  aufgaben: [
    {
      id: 'laterne', niveau: 1, punkte: 5, rechner: false,
      titel: t('Eine Laterne aus Draht', 'Un farol de alambre', 'A wire lantern'),
      aufgabe: [t(
        r`Aus $72$ cm Draht entstehen die zwölf Kanten einer quaderförmigen Laterne. Der Boden ist doppelt so lang wie breit. $x$ ist seine Breite in Zentimetern.`,
        r`Con $72$ cm de alambre se forman las doce aristas de un farol con forma de prisma rectangular. La base es el doble de larga que de ancha. $x$ es su ancho en centímetros.`,
        r`$72$ cm of wire is used for the twelve edges of a lantern in the shape of a cuboid. The base is twice as long as it is wide. $x$ is its width in centimetres.`)],
      felder: [
        zahl(t(r`Wie hoch wird die Laterne für $x=3$?`, r`¿Qué altura tiene el farol si $x=3$?`, r`How tall is the lantern if $x=3$?`), 9, () => (72 - 4 * 3 - 4 * 6) / 4, { fallen: [
          [63, t('Jede Länge kommt bei den Kanten viermal vor.', 'Cada medida aparece cuatro veces entre las aristas.', 'Each length occurs four times among the edges.'), () => 72 - 3 - 6]] }),
        zahl(t(r`Für welches $x$ ist das Volumen am größten?`, r`¿Para qué $x$ es máximo el volumen?`, r`For which $x$ is the volume greatest?`), 4, (m) => m.maxStelle(laterne, 0, 6), { fallen: [
          [0, t(r`Die Ableitung ist dort zwar null, aber bei $x=0$ gibt es keine Laterne.`, r`Ahí la derivada es cero, pero con $x=0$ no hay farol.`, r`The derivative is zero there, but with $x=0$ there is no lantern.`), (m) => m.nullstellen((x) => 72 * x - 18 * x * x, -1, 1)[0]]] }),
        zahl(t('Größtes Volumen in Kubikzentimetern', 'Volumen máximo en centímetros cúbicos', 'Greatest volume in cubic centimetres'), 192, (m) => m.gipfel(laterne, 0, 6), { tol: 1e-6, fallen: [
          [96, t(r`Der Boden ist $2x$ lang, nicht $x$.`, r`La base mide $2x$ de largo, no $x$.`, r`The base is $2x$ long, not $x$.`), () => 4 * 4 * 6]] }),
      ],
      tipp: t(r`Vier Kanten sind $x$ lang, vier $2x$ und vier so lang wie die Höhe.`, r`Cuatro aristas miden $x$, cuatro miden $2x$ y cuatro miden lo mismo que la altura.`, r`Four edges have length $x$, four have length $2x$ and four are as long as the height.`),
      schritte: [
        s(t('Bedingung', 'Condición', 'Condition'), r`$$4x+4\mul2x+4h=72$$`, r`$$h=18-3x$$`, t(r`Für $x=3$ ist $h=9$. Damit $h$ positiv bleibt, muss $0<x<6$ sein.`, r`Para $x=3$ es $h=9$. Para que $h$ sea positiva, debe ser $0<x<6$.`, r`For $x=3$, $h=9$. For $h$ to be positive we need $0<x<6$.`)),
        s(t('Volumen', 'Volumen', 'Volume'), r`$$\begin{aligned}V(x)&=x\mul2x\mul(18-3x)\\&=36x^2-6x^3\end{aligned}$$`),
        s(t('Kandidaten', 'Candidatos', 'Candidates'), r`$$V'(x)=72x-18x^2$$`, r`$$18x\mul(4-x)=0$$`, t(r`$x=0$ liegt nicht im Bereich. Es bleibt $x=4$.`, r`$x=0$ no está en el dominio. Queda $x=4$.`, r`$x=0$ is not in the domain. That leaves $x=4$.`)),
        s(t('Vergleichen', 'Comparar', 'Compare'), r`$$V(4)=576-384=192$$`, t(r`Nahe bei $x=0$ und nahe bei $x=6$ geht das Volumen gegen $0$. Also ist $192$ der größte Wert. Die Laterne ist $4$ cm breit, $8$ cm lang und $6$ cm hoch.`, r`Cerca de $x=0$ y cerca de $x=6$ el volumen tiende a $0$. Por eso $192$ es el valor máximo. El farol mide $4$ cm de ancho, $8$ cm de largo y $6$ cm de alto.`, r`Near $x=0$ and near $x=6$ the volume tends to $0$. So $192$ is the greatest value. The lantern is $4$ cm wide, $8$ cm long and $6$ cm tall.`),
          { raum: { achsen: [6, 10, 8], schritt: 2, flaechen: [{ ecken: K }], strecken: [0, 1, 2, 3].flatMap((i) => [{ von: K[i], nach: K[(i + 1) % 4] }, { von: D[i], nach: D[(i + 1) % 4] }, { von: K[i], nach: D[i] }]) },
            alt: t('Schrägbild der Laterne: ein Quader mit 4 cm Breite, 8 cm Länge und 6 cm Höhe', 'Dibujo en perspectiva del farol: un prisma rectangular de 4 cm de ancho, 8 cm de largo y 6 cm de alto', 'Oblique drawing of the lantern: a cuboid 4 cm wide, 8 cm long and 6 cm tall') }),
      ],
    },
    {
      id: 'theaterkasse', niveau: 2, punkte: 5, rechner: true,
      titel: t('Der beste Eintrittspreis', 'El mejor precio de entrada', 'The best ticket price'),
      aufgabe: [t(
        r`Eine Theatergruppe hat nachgefragt: Bei $20$ Euro Eintritt kämen $90$ Personen. Mit jedem Euro mehr kämen $3$ Personen weniger. Billiger als $20$ Euro soll es nicht werden. Gesucht ist der Preis mit den größten Einnahmen.`,
        r`Un grupo de teatro hizo una encuesta: con una entrada de $20$ euros irían $90$ personas. Por cada euro más irían $3$ personas menos. El precio no debe bajar de $20$ euros. Se busca el precio con los mayores ingresos.`,
        r`A theatre group has done a survey: at $20$ euros a ticket, $90$ people would come. For each extra euro, $3$ fewer people would come. The price is not to be lower than $20$ euros. We want the price that brings in the most money.`)],
      felder: [
        zahl(t('Bester Preis in Euro, wenn der Platz für alle reicht', 'Mejor precio en euros si hay lugar para todos', 'Best price in euros if there is room for everyone'), 25, (m) => 20 + m.maxStelle(kasse, 0, 30), { fallen: [
          [5, t(r`Das ist die Erhöhung. Gefragt ist der ganze Preis.`, r`Ese es el aumento. Se pide el precio completo.`, r`That is the increase. You are asked for the full price.`), (m) => m.maxStelle(kasse, 0, 30)]] }),
        zahl(t(r`Im Saal gibt es nur $66$ Plätze. Welcher Preis ist jetzt am besten?`, r`En la sala solo hay $66$ asientos. ¿Qué precio es ahora el mejor?`, r`The hall has only $66$ seats. Which price is best now?`), 28, (m) => 20 + m.maxStelle((x) => (20 + x) * Math.min(66, 90 - 3 * x), 0, 30), { tol: 0.002, fallen: [
          [25, t(r`Bei diesem Preis wollen $75$ Personen kommen. So viele passen nicht hinein.`, r`Con ese precio querrían ir $75$ personas. No caben tantas.`, r`At this price $75$ people want to come. That many will not fit in.`), (m) => 20 + m.maxStelle(kasse, 0, 30)]] }),
        zahl(t(r`Wie viel Euro nimmt die Gruppe dann ein?`, r`¿Cuántos euros ingresa entonces el grupo?`, r`How many euros does the group take in then?`), 1848, () => Math.max(...Array.from({ length: 31 }, (_, x) => (20 + x) * Math.min(66, 90 - 3 * x))), { fallen: [
          [1875, t(r`Das wären die Einnahmen ohne die Grenze von $66$ Plätzen.`, r`Esos serían los ingresos sin el límite de $66$ asientos.`, r`That would be the income without the limit of $66$ seats.`), () => kasse(5)]] }),
      ],
      tipp: t(r`Nimm für $x$ die Erhöhung in Euro. Einnahmen sind Preis mal Anzahl der Personen.`, r`Toma como $x$ el aumento en euros. Los ingresos son precio por número de personas.`, r`Let $x$ be the increase in euros. The income is the price times the number of people.`),
      schritte: [
        s(t('Zielfunktion', 'Función objetivo', 'Objective function'), t(r`Bei einer Erhöhung um $x$ Euro kommen $90-3x$ Personen, $0\le x\le30$:`, r`Con un aumento de $x$ euros van $90-3x$ personas, $0\le x\le30$:`, r`If the price goes up by $x$ euros, $90-3x$ people come, $0\le x\le30$:`), r`$$\begin{aligned}E(x)&=(20+x)\mul(90-3x)\\&=1800+30x-3x^2\end{aligned}$$`),
        s(t('Ohne Platzgrenze', 'Sin límite de asientos', 'Without the seat limit'), r`$$E'(x)=30-6x$$`, r`$$30-6x=0\RA x=5$$`, t(r`Bis $x=5$ steigt $E$, danach fällt es. Der beste Preis ist $25$ Euro.`, r`Hasta $x=5$, $E$ sube; después baja. El mejor precio es $25$ euros.`, r`$E$ rises until $x=5$ and falls after that. The best price is $25$ euros.`)),
        s(t('Mit Platzgrenze', 'Con límite de asientos', 'With the seat limit'), t(r`Alle passen hinein, wenn $90-3x\le66$ gilt, also $x\ge8$. Dort fällt $E$. Der größte Wert liegt am Rand, bei $x=8$. Das ist ein Preis von $28$ Euro.`, r`Caben todos si $90-3x\le66$, es decir, $x\ge8$. Ahí $E$ baja. El valor máximo está en el borde, en $x=8$. Eso da un precio de $28$ euros.`, r`Everyone fits in if $90-3x\le66$, that is $x\ge8$. There $E$ falls. The greatest value is at the end, at $x=8$. This gives a price of $28$ euros.`), r`$$28\mal66=1848$$`,
          t(r`Ein niedrigerer Preis bringt weniger: Der Saal wäre auch dann nur mit $66$ Personen gefüllt.`, r`Un precio más bajo da menos: la sala se llenaría igualmente con solo $66$ personas.`, r`A lower price brings in less: the hall would still be filled with only $66$ people.`),
          { plot: { x: [0, 30], y: [0, 2200], sx: 5, sy: 400, breit: true, achsen: ['x', 'E'], linien: [8], kurven: [{ f: kasse, von: 0, bis: 8, stil: 'hilf' }, { f: kasse, von: 8, bis: 30, n: 'E', nx: 21, ny: -8 }], punkte: [{ x: 8, y: 1848, n: 'R', lage: 'ro' }] },
            alt: t('Parabel E; erlaubt ist nur der Teil ab x = 8, der größte Wert liegt am linken Rand R', 'Parábola E; solo vale la parte desde x = 8 y el valor máximo está en el borde izquierdo R', 'Parabola E; only the part from x = 8 is allowed, and the greatest value is at the left end R') }),
      ],
    },
    {
      id: 'weg-und-quelle', niveau: 2, punkte: 5, rechner: false,
      titel: t('Am nächsten zur Quelle', 'Lo más cerca del manantial', 'Closest to the spring'),
      aufgabe: [
        t(r`Ein Wanderweg verläuft entlang der Kurve $y=\sqrt{x}$ mit $x\ge0$ (Einheit: Kilometer). Er beginnt im Ursprung. In $\pt{P}{2.5}{0}$ liegt eine Quelle.`, r`Un sendero sigue la curva $y=\sqrt{x}$ con $x\ge0$ (unidad: kilómetros). Empieza en el origen. En $\pt{P}{2.5}{0}$ hay un manantial.`, r`A footpath follows the curve $y=\sqrt{x}$ with $x\ge0$ (unit: kilometres). It starts at the origin. There is a spring at $\pt{P}{2.5}{0}$.`),
        { plot: { x: [-1, 5], y: [-1, 3], kurven: [{ f: sqrt, von: 0, bis: 5 }], punkte: [{ x: 2.5, y: 0, n: 'P', lage: 'o' }] }, alt: t('Der Weg als Wurzelkurve ab dem Ursprung und die Quelle P auf der x-Achse bei 2,5', 'El sendero como curva de raíz desde el origen y el manantial P en el eje x en 2,5', 'The path as a square root curve from the origin and the spring P on the x-axis at 2.5') },
      ],
      felder: [
        zahl(t(r`Bei welchem $x$ ist der Weg der Quelle am nächsten?`, r`¿En qué $x$ está el sendero más cerca del manantial?`, r`At which $x$ is the path closest to the spring?`), 2, (m) => m.maxStelle((x) => -quadrat(2.5)(x), 0, 10), { fallen: [
          [2.5, t(r`Genau über der Quelle ist der Weg $\sqrt{2.5}\approx1.58$ km entfernt. Es geht noch näher.`, r`Justo encima del manantial, el sendero está a $\sqrt{2.5}\approx1.58$ km. Hay un punto más cercano.`, r`Directly above the spring the path is $\sqrt{2.5}\approx1.58$ km away. There is a closer point.`), () => 2.5]] }),
        zahl(t('Kleinste Entfernung in Kilometern', 'Distancia mínima en kilómetros', 'Shortest distance in kilometres'), 1.5, () => Math.min(...Array.from({ length: 10001 }, (_, i) => Math.hypot(i / 1000 - 2.5, sqrt(i / 1000)))), { fallen: [
          [2.25, t('Das ist das Quadrat der Entfernung. Ziehe noch die Wurzel.', 'Ese es el cuadrado de la distancia. Falta sacar la raíz.', 'That is the square of the distance. You still have to take the square root.'), () => quadrat(2.5)(2)]] }),
        zahl(t(r`Eine zweite Quelle liegt in $\pt{Q}{0.3}{0}$. Welches $x$ gehört zum nächsten Punkt des Weges?`, r`Otro manantial está en $\pt{Q}{0.3}{0}$. ¿Qué $x$ corresponde al punto más cercano del sendero?`, r`A second spring is at $\pt{Q}{0.3}{0}$. Which $x$ belongs to the closest point of the path?`), 0, (m) => m.maxStelle((x) => -quadrat(0.3)(x), 0, 10), { fallen: [
          [-0.2, t(r`Dort gibt es keinen Weg, denn es muss $x\ge0$ sein. Schau auf den Rand.`, r`Ahí no hay sendero, porque debe ser $x\ge0$. Fíjate en el borde.`, r`There is no path there, because $x\ge0$. Look at the end.`), (m) => m.nullstellen((x) => 2 * (x - 0.3) + 1, -5, 5)[0]]] }),
      ],
      tipp: t('Die Entfernung ist am kleinsten, wenn ihr Quadrat am kleinsten ist. So sparst du dir die Wurzel.', 'La distancia es mínima cuando lo es su cuadrado. Así te ahorras la raíz.', 'The distance is least when its square is least. This saves you the square root.'),
      schritte: [
        s(t('Quadrat der Entfernung', 'Cuadrado de la distancia', 'Square of the distance'), t(r`Ein Punkt des Weges ist $\pt{}{x}{\sqrt{x}}$. Nach Pythagoras:`, r`Un punto del sendero es $\pt{}{x}{\sqrt{x}}$. Por Pitágoras:`, r`A point on the path is $\pt{}{x}{\sqrt{x}}$. By Pythagoras:`), r`$$\begin{aligned}q(x)&=(x-2.5)^2+x\\&=x^2-4x+6.25\end{aligned}$$`),
        s(t('Kleinster Wert', 'Valor mínimo', 'Least value'), r`$$q'(x)=2x-4$$`, r`$$2x-4=0\RA x=2$$`, r`$$q(2)=4-8+6.25=2.25$$`, r`$$\sqrt{2.25}=1.5$$`, t(r`$q$ ist eine nach oben geöffnete Parabel. Bei $x=2$ liegt also der kleinste Wert.`, r`$q$ es una parábola abierta hacia arriba. Por eso en $x=2$ está el valor mínimo.`, r`$q$ is a parabola that opens upwards. So the least value is at $x=2$.`)),
        s(t('Die zweite Quelle', 'El segundo manantial', 'The second spring'), r`$$\begin{aligned}w(x)&=(x-0.3)^2+x\\&=x^2+0.4x+0.09\end{aligned}$$`, r`$$w'(x)=2x+0.4$$`, t(r`Die Nullstelle $-0.2$ liegt außerhalb. Für $x\ge0$ ist $w'(x)$ positiv, also wächst $w$. Am nächsten ist der Anfang des Weges, $x=0$.`, r`El cero $-0.2$ queda fuera. Para $x\ge0$, $w'(x)$ es positiva, así que $w$ crece. Lo más cercano es el inicio del sendero, $x=0$.`, r`The zero $-0.2$ is outside the domain. For $x\ge0$, $w'(x)$ is positive, so $w$ increases. The closest point is the start of the path, $x=0$.`)),
      ],
    },
    {
      id: 'einladung', niveau: 3, punkte: 6, rechner: false,
      titel: t('Eine Karte mit Rand', 'Una tarjeta con márgenes', 'A card with margins'),
      aufgabe: [t(
        r`Auf einer Einladungskarte soll der rechteckige Text $96$ Quadratzentimeter einnehmen. Links und rechts bleibt je $2$ cm Rand, oben und unten je $3$ cm. Die ganze Karte soll möglichst wenig Papier brauchen.`,
        r`En una tarjeta de invitación, el texto rectangular debe ocupar $96$ centímetros cuadrados. A la izquierda y a la derecha queda un margen de $2$ cm; arriba y abajo, de $3$ cm. Toda la tarjeta debe gastar el menor papel posible.`,
        r`On an invitation card the rectangular text is to take up $96$ square centimetres. There is a margin of $2$ cm on the left and on the right, and of $3$ cm at the top and at the bottom. The whole card should use as little paper as possible.`)],
      felder: [
        zahl(t('Breite der Karte in Zentimetern', 'Ancho de la tarjeta en centímetros', 'Width of the card in centimetres'), 12, (m) => 4 + m.maxStelle((x) => -papier(x), 1, 60), { tol: 1e-5, fallen: [
          [8, t('So breit ist der Text. Rechne die Ränder dazu.', 'Ese es el ancho del texto. Suma los márgenes.', 'That is the width of the text. Add the margins.'), (m) => m.maxStelle((x) => -papier(x), 1, 60)],
          [10, t('Der Rand kommt zweimal vor, links und rechts.', 'El margen aparece dos veces, a la izquierda y a la derecha.', 'The margin occurs twice, on the left and on the right.'), (m) => 2 + m.maxStelle((x) => -papier(x), 1, 60)]] }),
        zahl(t('Höhe der Karte in Zentimetern', 'Alto de la tarjeta en centímetros', 'Height of the card in centimetres'), 18, (m) => 6 + 96 / m.maxStelle((x) => -papier(x), 1, 60), { tol: 1e-5, fallen: [
          [12, t('So hoch ist der Text. Rechne die Ränder dazu.', 'Ese es el alto del texto. Suma los márgenes.', 'That is the height of the text. Add the margins.'), (m) => 96 / m.maxStelle((x) => -papier(x), 1, 60)]] }),
        zahl(t('Papier für eine Karte in Quadratzentimetern', 'Papel para una tarjeta en centímetros cuadrados', 'Paper for one card in square centimetres'), 216, (m) => -m.gipfel((x) => -papier(x), 1, 60), { tol: 1e-6 }),
      ],
      tipp: t(r`Nenne die Breite des **Textes** $x$. Seine Höhe ist dann $\frac{96}{x}$.`, r`Llama $x$ al ancho del **texto**. Entonces su alto es $\frac{96}{x}$.`, r`Call the width of the **text** $x$. Its height is then $\frac{96}{x}$.`),
      schritte: [
        s(t('Zielfunktion', 'Función objetivo', 'Objective function'), t(r`Die Karte ist $x+4$ breit und $\frac{96}{x}+6$ hoch, mit $x>0$:`, r`La tarjeta mide $x+4$ de ancho y $\frac{96}{x}+6$ de alto, con $x>0$:`, r`The card is $x+4$ wide and $\frac{96}{x}+6$ tall, with $x>0$:`), r`$$\begin{aligned}A(x)&=(x+4)\mul\left(\frac{96}{x}+6\right)\\&=6x+\frac{384}{x}+120\end{aligned}$$`),
        s(t('Ableitung null setzen', 'Igualar la derivada a cero', 'Set the derivative equal to zero'), r`$$A'(x)=6-\frac{384}{x^2}$$`, r`$$6=\frac{384}{x^2}\RA x^2=64$$`, t(r`$x=-8$ ist keine Breite. Es bleibt $x=8$.`, r`$x=-8$ no es un ancho. Queda $x=8$.`, r`$x=-8$ is not a width. That leaves $x=8$.`)),
        s(t('Wirklich am kleinsten?', '¿Es de verdad el mínimo?', 'Really the least?'), t(r`Für $0<x<8$ ist $A'(x)$ negativ, danach positiv. $A$ fällt bis $x=8$ und steigt dann. Kleiner wird es nirgends.`, r`Para $0<x<8$, $A'(x)$ es negativa; después, positiva. $A$ baja hasta $x=8$ y luego sube. No hay ningún valor menor.`, r`For $0<x<8$, $A'(x)$ is negative, after that positive. $A$ falls until $x=8$ and then rises. It is never smaller.`)),
        s(t('Maße der Karte', 'Medidas de la tarjeta', 'Dimensions of the card'), r`$$8+4=12$$`, r`$$\frac{96}{8}+6=18$$`, r`$$12\mal18=216$$`,
          { plot: { x: [-1, 14], y: [-1, 20], sx: 2, sy: 2, flaechen: [{ f: () => 15, g: () => 3, von: 2, bis: 10 }], kurven: [{ f: () => 18, von: 0, bis: 12 }, { f: () => 0, von: 0, bis: 12 }, { f: (x) => 9000 * x, von: 0, bis: 0.002 }, { f: (x) => 9000 * (x - 12), von: 12, bis: 12.002 }] },
            alt: t('Die Karte ist 12 cm breit und 18 cm hoch, der gefärbte Text darin 8 cm breit und 12 cm hoch', 'La tarjeta mide 12 cm de ancho y 18 cm de alto; el texto coloreado, 8 cm de ancho y 12 cm de alto', 'The card is 12 cm wide and 18 cm tall, the shaded text in it is 8 cm wide and 12 cm tall') }),
      ],
    },
    {
      id: 'lichtband', niveau: 3, punkte: 6, rechner: true,
      titel: t('Ein Lichtband, zwei Rahmen', 'Una tira de luces, dos marcos', 'One light strip, two frames'),
      aufgabe: [t(
        r`Ein $68$ cm langes Lichtband wird in zwei Stücke geschnitten. Aus $x$ cm entsteht der Rand eines Quadrats, aus dem Rest der Rand eines Rechtecks, das doppelt so lang wie breit ist. Du darfst auch das ganze Band für nur eine der beiden Figuren nehmen.`,
        r`Una tira de luces de $68$ cm se corta en dos trozos. Con $x$ cm se forma el borde de un cuadrado y con el resto, el borde de un rectángulo que es el doble de largo que de ancho. También puedes usar toda la tira para una sola de las dos figuras.`,
        r`A light strip $68$ cm long is cut into two pieces. $x$ cm is used for the outline of a square, the rest for the outline of a rectangle that is twice as long as it is wide. You may also use the whole strip for just one of the two shapes.`)],
      felder: [
        zahl(t(r`Für welches $x$ ist der gesamte Flächeninhalt am kleinsten?`, r`¿Para qué $x$ es mínima el área total?`, r`For which $x$ is the total area least?`), 32, (m) => m.maxStelle((x) => -rahmen(x), 0, 68), { tol: 1e-6, fallen: [
          [36, t('So lang ist das andere Stück, das für das Rechteck.', 'Eso mide el otro trozo, el del rectángulo.', 'That is the length of the other piece, the one for the rectangle.'), (m) => 68 - m.maxStelle((x) => -rahmen(x), 0, 68)]] }),
        zahl(t('Kleinster gesamter Flächeninhalt in Quadratzentimetern', 'Área total mínima en centímetros cuadrados', 'Least total area in square centimetres'), 136, (m) => -m.gipfel((x) => -rahmen(x), 0, 68), { tol: 1e-6, fallen: [
          [64, t('Das ist nur das Quadrat.', 'Eso es solo el cuadrado.', 'That is only the square.'), () => (32 / 4) ** 2],
          [72, t('Das ist nur das Rechteck.', 'Eso es solo el rectángulo.', 'That is only the rectangle.'), () => 6 * 12]] }),
        wahl(t('Wann ist der gesamte Flächeninhalt am größten?', '¿Cuándo es máxima el área total?', 'When is the total area greatest?'), [
          t('Das ganze Band wird zum Quadrat.', 'Toda la tira se usa para el cuadrado.', 'The whole strip is used for the square.'),
          t('Das ganze Band wird zum Rechteck.', 'Toda la tira se usa para el rectángulo.', 'The whole strip is used for the rectangle.'),
          t('Beide Stücke sind gleich lang.', 'Los dos trozos miden lo mismo.', 'Both pieces have the same length.'),
        ], 0, (m) => [68, 0, 34].indexOf(m.maxStelle(rahmen, 0, 68)), { warum: [null,
          t(r`Damit erreichst du etwa $257$ Quadratzentimeter. Prüfe auch den anderen Rand.`, r`Así llegas a unos $257$ centímetros cuadrados. Comprueba también el otro borde.`, r`This gives you about $257$ square centimetres. Check the other end as well.`),
          t(r`Das ergibt nur etwa $136.5$ Quadratzentimeter, fast den kleinsten Wert.`, r`Eso da solo unos $136.5$ centímetros cuadrados, casi el valor mínimo.`, r`This gives only about $136.5$ square centimetres, almost the least value.`)] }),
      ],
      tipp: t(r`Das Quadrat hat die Seite $\frac{x}{4}$. Der Umfang des Rechtecks ist sechsmal seine Breite.`, r`El lado del cuadrado es $\frac{x}{4}$. El perímetro del rectángulo es seis veces su ancho.`, r`The side of the square is $\frac{x}{4}$. The perimeter of the rectangle is six times its width.`),
      schritte: [
        s(t('Zielfunktion', 'Función objetivo', 'Objective function'), t(r`Das Rechteck ist $b=\frac{68-x}{6}$ breit und $2b$ lang, sein Inhalt also $2b^2$. Für $0\le x\le68$ gilt:`, r`El rectángulo mide $b=\frac{68-x}{6}$ de ancho y $2b$ de largo; su área es $2b^2$. Para $0\le x\le68$:`, r`The rectangle is $b=\frac{68-x}{6}$ wide and $2b$ long, so its area is $2b^2$. For $0\le x\le68$:`), r`$$A(x)=\frac{x^2}{16}+\frac{(68-x)^2}{18}$$`),
        s(t('Ableitung null setzen', 'Igualar la derivada a cero', 'Set the derivative equal to zero'), r`$$A'(x)=\frac{x}{8}-\frac{68-x}{9}$$`, r`$$9x=8\mul(68-x)\RA x=32$$`),
        s(t('Kleinster Wert', 'Valor mínimo', 'Least value'), r`$$A(32)=64+72=136$$`, t(r`$A$ ist eine nach oben geöffnete Parabel. Bei $x=32$ liegt also wirklich das Minimum.`, r`$A$ es una parábola abierta hacia arriba. Por eso en $x=32$ está de verdad el mínimo.`, r`$A$ is a parabola that opens upwards. So there really is a minimum at $x=32$.`)),
        s(t('Größter Wert', 'Valor máximo', 'Greatest value'), t('Er kann nur an einem Rand liegen:', 'Solo puede estar en un borde:', 'It can only be at one of the ends:'), r`$$A(0)=\frac{68^2}{18}\approx257$$`, r`$$A(68)=\frac{68^2}{16}=289$$`, t('Am größten ist die Fläche, wenn das ganze Band zum Quadrat wird.', 'El área es máxima cuando toda la tira se usa para el cuadrado.', 'The area is greatest when the whole strip is used for the square.'),
          { plot: { x: [0, 70], y: [0, 320], sx: 10, sy: 40, breit: true, achsen: ['x', 'A'], kurven: [{ f: rahmen, von: 0, bis: 68, n: 'A', nx: 52, ny: 20 }], punkte: [{ x: 32, y: 136, n: 'T', lage: 'u' }, { x: 0, y: rahmen(0) }, { x: 68, y: 289 }] },
            alt: t('Parabel A mit dem Tiefpunkt T bei x = 32; der rechte Randpunkt liegt höher als der linke', 'Parábola A con el mínimo T en x = 32; el extremo derecho queda más alto que el izquierdo', 'Parabola A with the minimum T at x = 32; the right-hand end is higher than the left-hand end') }),
      ],
    },
  ],
};
