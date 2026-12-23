import { t, r, s, zahl } from '../../../helfer.mjs';

const grad = (w) => (w * Math.PI) / 180;
const auf = (w, l) => [l * Math.cos(grad(w)), l * Math.sin(grad(w))];
/** Bogenlänge als Streckenzug mit vielen Ecken, unabhängig von der Formel */
const bogen = (l, w, n = 20000) => n * 2 * l * Math.sin(grad(w) / n / 2);
/** Ausschnittsfläche aus vielen schmalen Dreiecken */
const ausschnitt = (l, w, n = 20000) => (n * l * l * Math.sin(grad(w) / n)) / 2;

export default {
  id: 'kreisausschnitt', reihe: 90, bereich: 'koerper', farbe: 'ocker', vorher: ['bogenmass', 'klasse-8/kreis'],
  slug: t('kreisbogen-und-kreisausschnitt', 'arco-y-sector-circular', 'arcs-and-sectors'),
  titel: t('Kreisbogen und Kreisausschnitt', 'Arco y sector circular', 'Arcs and sectors'),
  kurz: t(
    'Wie lang ist der Rand eines Tortenstücks, und wie groß ist seine Fläche?',
    '¿Cuánto mide el borde de una porción de torta y qué área tiene?',
    'How long is the edge of a slice of cake, and how big is its area?',
  ),
  suche: t(
    'Kreisbogen Kreisausschnitt Kreissektor Bogenlänge Mittelpunktswinkel Kreisring Umfang Flächeninhalt Kreisabschnitt Segment',
    'arco circular sector circular longitud de arco ángulo central corona circular perímetro área segmento circular',
    'arc sector arc length central angle ring annulus perimeter area segment circle',
  ),
  merke: [
    { titel: t('Ein Teil vom Kreis', 'Una parte del círculo', 'Part of a circle'), text: [
      t(r`Ein Kreisausschnitt mit dem Winkel $\alpha$ ist der Anteil $\frac{\alpha}{360°}$ des ganzen Kreises. Das gilt für den Bogen $b$ und für die Fläche $A$.`, r`Un sector circular con el ángulo $\alpha$ es la parte $\frac{\alpha}{360°}$ del círculo completo. Eso vale para el arco $b$ y para el área $A$.`, r`A sector with angle $\alpha$ is the fraction $\frac{\alpha}{360°}$ of the whole circle. This is true for the arc $b$ and for the area $A$.`),
      { figur: { x: [-1.35, 1.35], y: [-1.12, 1.12], sektoren: [{ m: [0, 0], r: 1, von: 0, bis: 65 }], boegen: [{ m: [0, 0], r: 1, von: 65, bis: 360, stil: 'grau' }, { m: [0, 0], r: 1, von: 0, bis: 65, n: 'b' }], strecken: [{ von: [0, 0], nach: [1, 0], n: 'r' }, { von: [0, 0], nach: auf(65, 1) }], winkel: [{ m: [0, 0], von: 0, bis: 65, n: 'α', r: 24 }], texte: [{ p: [0.55, 0.4], n: 'A', lage: 'm' }] },
        alt: t('Kreis, in dem ein Ausschnitt gefärbt ist: Winkel α in der Mitte, Radius r, Bogen b am Rand, Fläche A.', 'Círculo con un sector coloreado: ángulo α en el centro, radio r, arco b en el borde y área A.', 'Circle with a shaded sector: angle α at the centre, radius r, arc b at the edge, area A.') },
      r`$$b=\frac{\alpha}{360°}\mal2\pi r$$`, r`$$A=\frac{\alpha}{360°}\mal\pi r^2$$`,
    ] },
    { titel: t('Mit dem Bogenmaß geht es kürzer', 'Con radianes es más corto', 'Shorter with radians'), text: [
      t(r`Ist $x$ der Winkel im Bogenmaß, gilt:`, r`Si $x$ es el ángulo en radianes, se cumple:`, r`If $x$ is the angle in radians, then:`),
      r`$$b=x\mul r\qquad A=\frac12\mul b\mul r$$`,
      t('Die zweite Formel sieht aus wie beim Dreieck: Bogen mal Radius, geteilt durch zwei.', 'La segunda fórmula se parece a la del triángulo: arco por radio, dividido entre dos.', 'The second formula looks like the one for a triangle: arc times radius, divided by two.'),
    ] },
    { titel: t('Umfang und Ringstück', 'Perímetro y trozo de anillo', 'Perimeter and part of a ring'), text: [
      t(r`Zum Umfang eines Ausschnitts gehören auch die beiden Radien: $U=b+2r$. Ein Stück von einem Ring ist ein großer Ausschnitt minus ein kleiner mit demselben Winkel.`, r`Al perímetro de un sector pertenecen también los dos radios: $U=b+2r$. Un trozo de anillo es un sector grande menos uno pequeño con el mismo ángulo.`, r`The perimeter of a sector includes the two radii as well: $U=b+2r$. Part of a ring is a large sector minus a small one with the same angle.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Eine Pizza hat den Radius $14$ cm. Ein Stück hat einen Winkel von $45°$. Wie lang ist sein Rand außen, wie groß ist die Fläche, und wie lang ist der ganze Umfang des Stücks?`, r`Una pizza tiene un radio de $14$ cm. Una porción tiene un ángulo de $45°$. ¿Cuánto mide su borde exterior, qué área tiene y cuánto mide todo su perímetro?`, r`A pizza has a radius of $14$ cm. One slice has an angle of $45°$. How long is its outer crust, how large is its area, and how long is the whole perimeter of the slice?`)],
    schritte: [
      s(t('Anteil', 'Parte', 'Fraction'), r`$$\frac{45}{360}=\frac18$$`),
      s(t('Bogen', 'Arco', 'Arc'), r`$$b=\frac18\mal2\pi\mal14\approx11.0$$`),
      s(t('Fläche', 'Área', 'Area'), r`$$A=\frac18\mal\pi\mal14^2\approx77.0$$`),
      s(t('Umfang', 'Perímetro', 'Perimeter'), t(r`Bogen plus zwei Radien:`, r`Arco más dos radios:`, r`Arc plus two radii:`), r`$$U\approx11.0+2\mal14=39.0$$`),
    ],
    antwort: t(r`Der Rand außen ist etwa $11.0$ cm lang, die Fläche etwa $77.0$ cm² groß und der Umfang etwa $39.0$ cm lang.`, r`El borde exterior mide unos $11.0$ cm, el área es de unos $77.0$ cm² y el perímetro mide unos $39.0$ cm.`, r`The outer crust is about $11.0$ cm long, the area is about $77.0$ cm² and the perimeter is about $39.0$ cm.`),
  },
  fehler: [
    { titel: t('Durchmesser statt Radius', 'Diámetro en vez de radio', 'Diameter instead of radius'), text: [t(r`Mit dem Durchmesser in der Formel für $A$ wird die Fläche viermal so groß. Halbiere ihn zuerst.`, r`Si en la fórmula de $A$ usas el diámetro, el área sale cuatro veces mayor. Primero divídelo por la mitad.`, r`If you use the diameter in the formula for $A$, the area comes out four times as large. Halve it first.`)] },
    { titel: t(r`$b=x\mul r$ mit Grad`, r`$b=x\mul r$ con grados`, r`$b=x\mul r$ with degrees`), text: [t(r`Die kurze Formel gilt nur im Bogenmaß. Bei $r=10$ und $90°$ ist $b\approx15.7$ und nicht $900$.`, r`La fórmula corta solo vale en radianes. Con $r=10$ y $90°$, es $b\approx15.7$ y no $900$.`, r`The short formula only works in radians. For $r=10$ and $90°$, $b\approx15.7$, not $900$.`)] },
    { titel: t('Ring: Radien abziehen und dann quadrieren', 'Anillo: restar los radios y elevar después', 'Ring: subtracting the radii, then squaring'), text: [t(r`Für den Ring zwischen $r=3$ und $r=5$ brauchst du $5^2-3^2=16$ und nicht $(5-3)^2=4$.`, r`Para el anillo entre $r=3$ y $r=5$ necesitas $5^2-3^2=16$ y no $(5-3)^2=4$.`, r`For the ring between $r=3$ and $r=5$ you need $5^2-3^2=16$, not $(5-3)^2=4$.`)] },
  ],
  aufgaben: [
    { id: 'bogen-und-flaeche', niveau: 1, punkte: 3, rechner: true,
      titel: t('Bogen und Fläche', 'Arco y área', 'Arc and area'),
      aufgabe: [t(r`Ein Kreisausschnitt hat den Radius $9$ cm und den Winkel $80°$. Runde auf eine Nachkommastelle.`, r`Un sector circular tiene un radio de $9$ cm y un ángulo de $80°$. Redondea a un decimal.`, r`A sector has radius $9$ cm and angle $80°$. Round to one decimal place.`)],
      felder: [
        zahl(t(r`Bogen $b$`, r`Arco $b$`, r`Arc $b$`), 12.6, () => bogen(9, 80), { tol: 0.06, einheit: 'cm', fallen: [[56.5, t('Das ist die ganze Kreislinie. Nimm nur den Anteil des Winkels.', 'Esa es toda la circunferencia. Toma solo la parte del ángulo.', 'That is the whole circumference. Take only the fraction given by the angle.'), () => 2 * Math.PI * 9], [6.3, t(r`Der Umfang des Kreises ist $2\pi r$, nicht $\pi r$.`, r`La circunferencia mide $2\pi r$, no $\pi r$.`, r`The circumference is $2\pi r$, not $\pi r$.`), () => bogen(9, 80) / 2]] }),
        zahl(t(r`Fläche $A$`, r`Área $A$`, r`Area $A$`), 56.5, () => ausschnitt(9, 80), { tol: 0.06, einheit: 'cm²', fallen: [[254.5, t('Das ist der ganze Kreis.', 'Ese es el círculo completo.', 'That is the whole circle.'), () => Math.PI * 81]] }),
      ],
      tipp: t(r`Der Anteil am ganzen Kreis ist $\frac{80}{360}$.`, r`La parte del círculo completo es $\frac{80}{360}$.`, r`The fraction of the whole circle is $\frac{80}{360}$.`),
      schritte: [
        s(t('Anteil', 'Parte', 'Fraction'), r`$$\frac{80}{360}=\frac29$$`),
        s(t('Bogen', 'Arco', 'Arc'), r`$$b=\frac29\mal2\pi\mal9=4\pi\approx12.6$$`),
        s(t('Fläche', 'Área', 'Area'), r`$$A=\frac29\mal\pi\mal9^2=18\pi\approx56.5$$`, t(r`Probe mit der kurzen Formel: $\frac12\mal4\pi\mal9=18\pi$.`, r`Comprobación con la fórmula corta: $\frac12\mal4\pi\mal9=18\pi$.`, r`Check with the short formula: $\frac12\mal4\pi\mal9=18\pi$.`)),
      ] },
    { id: 'faecher', niveau: 2, punkte: 4, rechner: true,
      titel: t('Der Fächer', 'El abanico', 'The hand fan'),
      aufgabe: [t(r`Ein aufgeklappter Fächer hat die Form eines Kreisausschnitts. Der Radius ist $15$ cm, der Bogen oben ist $21$ cm lang.`, r`Un abanico abierto tiene la forma de un sector circular. El radio es de $15$ cm y el arco de arriba mide $21$ cm.`, r`An open hand fan has the shape of a sector. The radius is $15$ cm, and the arc at the top is $21$ cm long.`)],
      felder: [
        zahl(t('Fläche des Fächers', 'Área del abanico', 'Area of the fan'), 157.5, (m) => ausschnitt(15, m.nullstellen((w) => bogen(15, w) - 21, 1, 350)[0]), { tol: 0.06, einheit: 'cm²', fallen: [[315, t('Bogen mal Radius ist doppelt so viel. Teile noch durch zwei.', 'Arco por radio es el doble. Falta dividir entre dos.', 'Arc times radius is twice as much. You still need to divide by two.'), () => 21 * 15]] }),
        zahl(t('Länge des Bandes, das einmal um den ganzen Rand geht', 'Longitud de la cinta que da la vuelta a todo el borde', 'Length of the ribbon that goes once round the whole edge'), 51, () => 21 + 15 + 15, { einheit: 'cm', fallen: [[36, t('Zum Rand gehören zwei Radien, links und rechts.', 'Al borde pertenecen dos radios, a la izquierda y a la derecha.', 'The edge includes two radii, on the left and on the right.'), () => 21 + 15]] }),
        zahl(t('Winkel des Fächers in Grad (eine Nachkommastelle)', 'Ángulo del abanico en grados (un decimal)', 'Angle of the fan in degrees (one decimal place)'), 80.2, (m) => m.nullstellen((w) => bogen(15, w) - 21, 1, 350)[0], { tol: 0.06, einheit: '°', fallen: [[1.4, t('Das ist der Winkel im Bogenmaß. Rechne ihn in Grad um.', 'Ese es el ángulo en radianes. Conviértelo a grados.', 'That is the angle in radians. Convert it to degrees.'), () => 21 / 15]] }),
      ],
      tipp: t(r`Für die Fläche brauchst du den Winkel nicht. Für den Winkel stellst du $b=x\mul r$ nach $x$ um.`, r`Para el área no necesitas el ángulo. Para el ángulo, despeja $x$ en $b=x\mul r$.`, r`You do not need the angle for the area. For the angle, rearrange $b=x\mul r$ to find $x$.`),
      schritte: [
        s(t('Fläche', 'Área', 'Area'), r`$$A=\frac12\mal21\mal15=157.5$$`),
        s(t('Rand', 'Borde', 'Edge'), t('Bogen plus zwei Radien:', 'Arco más dos radios:', 'Arc plus two radii:'), r`$$21+2\mal15=51$$`),
        s(t('Winkel', 'Ángulo', 'Angle'), r`$$21=x\mal15\RA x=\frac{21}{15}=1.4$$`, r`$$1.4\mal\frac{180}{\pi}\approx80.2$$`),
      ] },
    { id: 'rasensprenger', niveau: 2, punkte: 4, rechner: true,
      titel: t('Der Rasensprenger', 'El aspersor', 'The lawn sprinkler'),
      aufgabe: [t(r`Ein Rasensprenger spritzt $6$ Meter weit und schwenkt dabei um $210°$. Runde auf eine Nachkommastelle.`, r`Un aspersor lanza el agua a $6$ metros y gira $210°$. Redondea a un decimal.`, r`A lawn sprinkler sprays water $6$ metres far and swings through $210°$. Round to one decimal place.`)],
      felder: [
        zahl(t('Bewässerte Fläche', 'Superficie regada', 'Watered area'), 66, () => ausschnitt(6, 210), { tol: 0.06, einheit: 'm²', fallen: [[21.99, t(r`Das ist die Länge des Bogens. Für die Fläche brauchst du $r^2$.`, r`Esa es la longitud del arco. Para el área necesitas $r^2$.`, r`That is the length of the arc. For the area you need $r^2$.`), () => bogen(6, 210)]] }),
        zahl(t(r`Er soll $100$ Quadratmeter schaffen, ohne den Winkel zu ändern. Wie weit muss er spritzen?`, r`Debe regar $100$ metros cuadrados sin cambiar el ángulo. ¿A qué distancia debe llegar el agua?`, r`It should cover $100$ square metres without changing the angle. How far must it spray?`), 7.4, (m) => m.nullstellen((x) => ausschnitt(x, 210) - 100, 1, 30)[0], { tol: 0.06, einheit: 'm', fallen: [[9.1, t(r`Die Fläche wächst nicht im gleichen Verhältnis wie der Radius, sondern mit $r^2$.`, r`El área no crece en la misma proporción que el radio, sino con $r^2$.`, r`The area does not grow in proportion to the radius but with $r^2$.`), () => (6 * 100) / ausschnitt(6, 210)], [54.6, t(r`Das ist $r^2$. Ziehe noch die Wurzel.`, r`Eso es $r^2$. Falta sacar la raíz.`, r`That is $r^2$. You still need to take the square root.`), () => (100 * 360) / 210 / Math.PI]] }),
      ],
      tipp: t(r`Für die zweite Frage: Setze $A=100$ ein und löse nach $r^2$ auf.`, r`Para la segunda pregunta: sustituye $A=100$ y despeja $r^2$.`, r`For the second question: substitute $A=100$ and solve for $r^2$.`),
      schritte: [
        s(t('Fläche', 'Área', 'Area'), r`$$A=\frac{210}{360}\mal\pi\mal6^2=21\pi\approx66.0$$`),
        s(t('Radius gesucht', 'Se busca el radio', 'Finding the radius'), r`$$\frac{210}{360}\mal\pi\mul r^2=100$$`, r`$$r^2=\frac{100\mal360}{210\mal\pi}\approx54.57$$`, r`$$r=\sqrt{54.57}\approx7.4$$`),
      ] },
    { id: 'aequator', niveau: 2, punkte: 4, rechner: true,
      titel: t('Unterwegs auf dem Äquator', 'De viaje por el ecuador', 'Travelling along the equator'),
      aufgabe: [t(r`Die Erde ist fast eine Kugel mit dem Radius $6371$ km. Der Äquator ist dann ein Kreis mit diesem Radius.`, r`La Tierra es casi una esfera con un radio de $6371$ km. El ecuador es entonces una circunferencia con ese radio.`, r`The Earth is almost a sphere with radius $6371$ km. The equator is then a circle with this radius.`)],
      felder: [
        zahl(t(r`In einer Stunde dreht sich die Erde um $15°$. Welche Strecke legt ein Ort am Äquator dabei zurück (auf ganze Kilometer gerundet)?`, r`En una hora, la Tierra gira $15°$. ¿Qué distancia recorre en ese tiempo un lugar del ecuador (redondeada a kilómetros enteros)?`, r`In one hour the Earth turns through $15°$. How far does a place on the equator travel in that time (to the nearest kilometre)?`), 1668, () => bogen(6371, 15), { tol: 0.6, einheit: 'km', fallen: [[833.96, t(r`Der ganze Kreis ist $2\pi r$ lang, nicht $\pi r$.`, r`La circunferencia completa mide $2\pi r$, no $\pi r$.`, r`The whole circle has length $2\pi r$, not $\pi r$.`), () => bogen(6371, 15) / 2]] }),
        zahl(t(r`Zwei Orte am Äquator sind $1000$ km voneinander entfernt. Welcher Winkel am Erdmittelpunkt gehört dazu (eine Nachkommastelle)?`, r`Dos lugares del ecuador están a $1000$ km uno del otro. ¿Qué ángulo les corresponde en el centro de la Tierra (un decimal)?`, r`Two places on the equator are $1000$ km apart. What is the angle between them at the centre of the Earth (one decimal place)?`), 9, (m) => m.nullstellen((w) => bogen(6371, w) - 1000, 0.1, 90)[0], { tol: 0.06, einheit: '°', fallen: [[0.157, t('Das ist der Winkel im Bogenmaß. Rechne ihn in Grad um.', 'Ese es el ángulo en radianes. Conviértelo a grados.', 'That is the angle in radians. Convert it to degrees.'), () => 1000 / 6371]] }),
      ],
      tipp: t(r`Beide Fragen gehören zu $b=\frac{\alpha}{360°}\mal2\pi r$. Einmal fehlt $b$, einmal $\alpha$.`, r`Las dos preguntas usan $b=\frac{\alpha}{360°}\mal2\pi r$. En una falta $b$ y en la otra, $\alpha$.`, r`Both questions use $b=\frac{\alpha}{360°}\mal2\pi r$. In one $b$ is missing, in the other $\alpha$.`),
      schritte: [
        s(t('Strecke in einer Stunde', 'Distancia en una hora', 'Distance in one hour'), r`$$b=\frac{15}{360}\mal2\pi\mal6371\approx1668$$`),
        s(t(r`Winkel zu $1000$ km`, r`Ángulo para $1000$ km`, r`Angle for $1000$ km`), r`$$x=\frac{1000}{6371}\approx0.157$$`, r`$$\frac{1000}{6371}\mal\frac{180}{\pi}\approx9.0$$`),
      ] },
    { id: 'fahrradkurve', niveau: 3, punkte: 5, rechner: true,
      titel: t('Die Kurve im Fahrradweg', 'La curva de la ciclovía', 'The bend in the cycle path'),
      aufgabe: [t(r`Ein $3$ Meter breiter Fahrradweg macht eine Kurve um $70°$. Der Innenrand ist ein Bogen mit dem Radius $20$ Meter. Runde auf eine Nachkommastelle.`, r`Una ciclovía de $3$ metros de ancho hace una curva de $70°$. El borde interior es un arco con radio de $20$ metros. Redondea a un decimal.`, r`A cycle path $3$ metres wide goes round a bend of $70°$. The inner edge is an arc with radius $20$ metres. Round to one decimal place.`),
        { figur: { x: [-2, 25], y: [-3, 23.5], sektoren: [{ m: [0, 0], r: 23, innen: 20, von: 0, bis: 70 }], boegen: [{ m: [0, 0], r: 23, von: 0, bis: 70 }, { m: [0, 0], r: 20, von: 0, bis: 70 }], strecken: [{ von: [0, 0], nach: [20, 0], mass: 20, einheit: 'm', stil: 'hilf' }, { von: [20, 0], nach: [23, 0], mass: 3, einheit: 'm' }, { von: [0, 0], nach: auf(70, 20), stil: 'hilf' }, { von: auf(70, 20), nach: auf(70, 23) }], winkel: [{ m: [0, 0], von: 0, bis: 70, mass: 70, r: 34 }] },
          alt: t('Ringstück zwischen zwei Bögen mit demselben Mittelpunkt: innerer Radius 20 m, Breite 3 m, Winkel 70°.', 'Trozo de anillo entre dos arcos con el mismo centro: radio interior 20 m, ancho 3 m, ángulo 70°.', 'Part of a ring between two arcs with the same centre: inner radius 20 m, width 3 m, angle 70°.') }],
      felder: [
        zahl(t('Asphaltfläche der Kurve', 'Superficie asfaltada de la curva', 'Tarmac area of the bend'), 78.8, () => ausschnitt(23, 70) - ausschnitt(20, 70), { tol: 0.06, einheit: 'm²', fallen: [[5.5, t(r`Du hast $(23-20)^2$ gerechnet. Quadriere zuerst, dann ziehe ab.`, r`Calculaste $(23-20)^2$. Primero eleva al cuadrado y luego resta.`, r`You worked out $(23-20)^2$. Square first, then subtract.`), () => ausschnitt(3, 70)], [323.1, t('Das ist der ganze große Ausschnitt. Ziehe den kleinen ab.', 'Ese es todo el sector grande. Resta el pequeño.', 'That is the whole large sector. Subtract the small one.'), () => ausschnitt(23, 70)]] }),
        zahl(t('Länge beider Bordsteine zusammen (innen und außen)', 'Longitud total de los dos bordillos (interior y exterior)', 'Total length of both kerbs (inner and outer)'), 52.5, () => bogen(20, 70) + bogen(23, 70), { tol: 0.06, einheit: 'm' }),
        zahl(t('Um wie viel ist der Weg außen länger als innen?', '¿Cuánto más largo es el borde exterior que el interior?', 'How much longer is the outer edge than the inner one?'), 3.7, () => bogen(23, 70) - bogen(20, 70), { tol: 0.06, einheit: 'm' }),
      ],
      tipp: t(r`Der äußere Radius ist $23$ Meter.`, r`El radio exterior es de $23$ metros.`, r`The outer radius is $23$ metres.`),
      schritte: [
        s(t('Fläche', 'Área', 'Area'), r`$$A=\frac{70}{360}\mal\pi\mal(23^2-20^2)$$`, r`$$A=\frac{70}{360}\mal\pi\mal129\approx78.8$$`),
        s(t('Bordsteine', 'Bordillos', 'Kerbs'), r`$$\frac{70}{360}\mal2\pi\mal20\approx24.43$$`, r`$$\frac{70}{360}\mal2\pi\mal23\approx28.10$$`, r`$$24.43+28.10\approx52.5$$`),
        s(t('Unterschied', 'Diferencia', 'Difference'), r`$$28.10-24.43\approx3.7$$`),
      ] },
    { id: 'kreisabschnitt', niveau: 3, punkte: 4, rechner: true,
      titel: t('Hinter dem Vorhang', 'Detrás del telón', 'Behind the curtain'),
      aufgabe: [t(r`Quer über eine runde Bühne mit dem Radius $10$ m hängt ein gerader Vorhang. Von der Mitte aus sieht man ihn unter einem Winkel von $90°$. Gesucht ist die gefärbte Fläche hinter dem Vorhang.`, r`Un telón recto cruza un escenario redondo con radio de $10$ m. Desde el centro, el telón se ve con un ángulo de $90°$. Se busca el área coloreada detrás del telón.`, r`A straight curtain hangs across a round stage with radius $10$ m. Seen from the centre, the curtain covers an angle of $90°$. Find the shaded area behind the curtain.`),
        { figur: { x: [-12.5, 12.5], y: [-10.8, 10.8], flaechen: [{ ecken: Array.from({ length: 46 }, (_, i) => auf(45 + 2 * i, 10)) }], boegen: [{ m: [0, 0], r: 10, von: 0, bis: 360 }], strecken: [{ von: auf(135, 10), nach: auf(45, 10) }, { von: [0, 0], nach: auf(45, 10), mass: 10, einheit: 'm', stil: 'hilf' }, { von: [0, 0], nach: auf(135, 10), stil: 'hilf' }], winkel: [{ m: [0, 0], von: 45, bis: 135, mass: 90, r: 24 }] },
          alt: t('Kreis mit Radius 10 m. Zwei Radien bilden in der Mitte einen Winkel von 90°. Zwischen der geraden Linie und dem Kreisbogen ist die Fläche gefärbt.', 'Círculo con radio 10 m. Dos radios forman en el centro un ángulo de 90°. Está coloreada el área entre la línea recta y el arco.', 'Circle with radius 10 m. Two radii form an angle of 90° at the centre. The area between the straight line and the arc is shaded.') }],
      felder: [
        zahl(t('Fläche des Kreisausschnitts (eine Nachkommastelle)', 'Área del sector circular (un decimal)', 'Area of the sector (one decimal place)'), 78.5, () => ausschnitt(10, 90), { tol: 0.06, einheit: 'm²' }),
        zahl(t('Gefärbte Fläche (eine Nachkommastelle)', 'Área coloreada (un decimal)', 'Shaded area (one decimal place)'), 28.5, () => { let a = 0; const c = 10 * Math.cos(grad(45)), n = 20000, h = (10 - c) / n; for (let i = 0; i < n; i++) a += 2 * Math.sqrt(100 - (c + (i + 0.5) * h) ** 2) * h; return a; }, { tol: 0.06, einheit: 'm²', fallen: [[50, t('Das ist das Dreieck. Gesucht ist der Rest des Ausschnitts.', 'Ese es el triángulo. Se busca el resto del sector.', 'That is the triangle. You need the rest of the sector.'), () => (10 * 10) / 2]] }),
      ],
      tipp: t('Kreisausschnitt minus Dreieck.', 'Sector circular menos triángulo.', 'Sector minus triangle.'),
      schritte: [
        s(t('Ausschnitt', 'Sector', 'Sector'), r`$$\frac{90}{360}\mal\pi\mal10^2=25\pi\approx78.5$$`),
        s(t('Dreieck', 'Triángulo', 'Triangle'), t('Die beiden Radien stehen senkrecht aufeinander:', 'Los dos radios son perpendiculares:', 'The two radii are perpendicular:'), r`$$\frac12\mal10\mal10=50$$`),
        s(t('Abziehen', 'Restar', 'Subtract'), r`$$25\pi-50\approx28.5$$`),
      ] },
  ],
};
