import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const grad = (w) => (w * Math.PI) / 180;
const auf = (w, l) => [l * Math.cos(grad(w)), l * Math.sin(grad(w))];
/** Kreislinie als Vieleck mit sehr vielen Ecken und Kreisfläche aus schmalen Dreiecken, unabhängig von den Formeln */
const N = 200000;
const umfang = (radius) => N * 2 * radius * Math.sin(Math.PI / N);
const flaeche = (radius) => (N * radius * radius * Math.sin((2 * Math.PI) / N)) / 2;
/** Radius zu einer Eigenschaft (Umfang oder Fläche), durch Probieren */
const radiusZu = (m, f, wert) => m.nullstellen((x) => f(x) - wert, 0, 200)[0];

const kreis = (radius, mehr = {}) => ({ m: [0, 0], r: radius, von: 0, bis: 360, ...mehr });
const sin15 = Math.sin(grad(15)), cos15 = Math.cos(grad(15));
/** Zwölf Kreisstücke abwechselnd nach oben und unten gelegt */
const STUECKE = Array.from({ length: 12 }, (_, i) => (i % 2 ? { m: [i * sin15, cos15], von: 255, bis: 285, stil: 'sek' } : { m: [i * sin15, 0], von: 75, bis: 105 })).map((q) => ({ ...q, r: 1 }));
/** Zifferblatt: Striche, vier Zahlen und die Fläche, die der große Zeiger in 20 Minuten überstreicht */
const UHR = { x: [-16.5, 16.5], y: [-15.5, 15.5], sektoren: [{ m: [0, 0], r: 12, von: -30, bis: 90 }], boegen: [kreis(15, { stil: 'grau' })],
  strecken: [...Array.from({ length: 12 }, (_, i) => ({ von: auf(30 * i, 14), nach: auf(30 * i, 15), stil: 'achse' })), { von: [0, 0], nach: [0, 12], mass: 12, einheit: 'cm', seite: -1 }, { von: [0, 0], nach: auf(-30, 12), stil: 'hilf' }],
  punkte: [{ p: [0, 0] }], texte: [[90, '12'], [0, '3'], [270, '6'], [180, '9']].map(([w, n]) => ({ p: auf(w, 12.9), n, lage: 'm' })) };

export default {
  id: 'kreis', reihe: 120, bereich: 'koerper', farbe: 'blau', vorher: ['terme-umformen'],
  slug: t('kreis', 'circulo', 'circles'),
  titel: t('Umfang und Fläche des Kreises', 'Longitud y área del círculo', 'Circumference and area of a circle'),
  kurz: t(
    'Mit der Zahl π rechnen: rundherum, innen drin, Ringe und Teile vom Kreis.',
    'Calcular con el número π: el contorno, el interior, coronas y partes del círculo.',
    'Using the number π: all the way round, the inside, rings and parts of a circle.',
  ),
  suche: t(
    'Kreis Umfang Flächeninhalt Radius Durchmesser Pi Kreiszahl Kreisring Halbkreis Viertelkreis Kreisausschnitt Kreislinie zusammengesetzte Fläche',
    'círculo circunferencia longitud perímetro área radio diámetro pi corona circular anillo semicírculo cuarto de círculo sector figura compuesta',
    'circle circumference area radius diameter pi ring annulus semicircle quarter circle sector compound shape',
  ),
  merke: [
    { titel: t('Einmal rundherum', 'Una vuelta entera', 'Once all the way round'), text: [
      t(r`Der **Radius** $r$ geht von der Mitte zum Rand. Der **Durchmesser** $d$ geht durch die Mitte von Rand zu Rand: $d=2r$. Der **Umfang** $u$ ist die Länge der Kreislinie.`, r`El **radio** $r$ va del centro al borde. El **diámetro** $d$ cruza el centro de borde a borde: $d=2r$. La **longitud** $u$ de la circunferencia es lo que mide el contorno.`, r`The **radius** $r$ goes from the centre to the edge. The **diameter** $d$ goes from edge to edge through the centre: $d=2r$. The **circumference** $u$ is the length of the line around the circle.`),
      t(r`Rollt ein Rad genau einmal, kommt es immer etwas mehr als $3$ Durchmesser weit. Dieser Faktor heißt $\pi\approx3.14$ und ist bei jedem Kreis gleich.`, r`Si una rueda da exactamente una vuelta, avanza siempre un poco más de $3$ diámetros. Ese factor se llama $\pi\approx3.14$ y es igual en todos los círculos.`, r`When a wheel rolls exactly once, it always travels a little more than $3$ diameters. This factor is called $\pi\approx3.14$ and is the same for every circle.`),
      { figur: { x: [-0.75, 3.75], y: [-0.45, 1.15], boegen: [{ m: [0, 0.5], r: 0.5, von: 0, bis: 360 }, { m: [Math.PI, 0.5], r: 0.5, von: 0, bis: 360, stil: 'grau' }], strecken: [{ von: [0, 0], nach: [0, 1], stil: 'hilf', n: 'd' }, { von: [0, 0], nach: [Math.PI, 0], stil: 'sek', n: 'u = π · d' }], punkte: [{ p: [0, 0] }, { p: [Math.PI, 0] }] }, alt: t('Ein Rad mit dem Durchmesser d rollt einmal. Die Strecke auf dem Boden ist etwas länger als drei Durchmesser und heißt u = π · d.', 'Una rueda de diámetro d da una vuelta. El recorrido sobre el suelo es algo mayor que tres diámetros y se llama u = π · d.', 'A wheel with diameter d rolls once. The distance on the ground is a little longer than three diameters and is labelled u = π · d.') },
      r`$$u=\pi\mul d$$`, r`$$u=2\mul\pi\mul r$$`,
    ] },
    { titel: t('Die Fläche', 'El área', 'The area'), text: [
      t(r`Schneide einen Kreis in viele schmale Stücke und lege sie abwechselnd nach oben und nach unten. Es entsteht fast ein Rechteck. Es ist so hoch wie der Radius $r$ und so lang wie der halbe Umfang, also $\pi\mul r$.`, r`Corta un círculo en muchas porciones finas y colócalas alternando hacia arriba y hacia abajo. Se forma casi un rectángulo. Mide de alto el radio $r$ y de largo la mitad del contorno, es decir, $\pi\mul r$.`, r`Cut a circle into many thin slices and lay them alternately up and down. They almost form a rectangle. It is as high as the radius $r$ and as long as half the circumference, which is $\pi\mul r$.`),
      { figur: { x: [-0.55, 3.45], y: [-0.38, 1.12], sektoren: STUECKE, strecken: [{ von: [-0.33, 0], nach: [-0.33, cos15], stil: 'achse', n: 'r', seite: -1 }, { von: [-sin15, -0.1], nach: [11 * sin15, -0.1], stil: 'achse', n: t('halber Umfang', 'medio contorno', 'half the circumference') }] }, alt: t('Zwölf Kreisstücke liegen abwechselnd mit der Spitze nach unten und nach oben nebeneinander. Zusammen sehen sie fast wie ein Rechteck aus, mit der Höhe r und dem halben Umfang als Länge.', 'Doce porciones de círculo, una con la punta hacia abajo y la siguiente hacia arriba. Juntas parecen casi un rectángulo de altura r y de largo la mitad del contorno.', 'Twelve slices of a circle side by side, pointing alternately down and up. Together they look almost like a rectangle with height r and half the circumference as its length.') },
      r`$$A=\pi\mul r\mul r=\pi\mul r^2$$`,
    ] },
    { titel: t('Teile und Ringe', 'Partes y coronas', 'Parts and rings'), text: [
      t(r`Ein Halbkreis hat die halbe Fläche, ein Viertelkreis ein Viertel davon. Bei einem Kreisstück mit dem Winkel $120°$ ist es $\frac{120}{360}=\frac13$. Ein **Ring** ist ein großer Kreis ohne den kleinen in der Mitte: große Fläche minus kleine Fläche.`, r`Un semicírculo tiene la mitad del área y un cuarto de círculo, la cuarta parte. En una porción con un ángulo de $120°$ es $\frac{120}{360}=\frac13$. Una **corona** es un círculo grande sin el pequeño del centro: área grande menos área pequeña.`, r`A semicircle has half the area, a quarter circle has a quarter of it. For a slice with an angle of $120°$ it is $\frac{120}{360}=\frac13$. A **ring** is a large circle without the small one in the middle: large area minus small area.`),
      t(r`Rückwärts: Kennst du $u$, teile durch $\pi$ und du hast den Durchmesser.`, r`Hacia atrás: si conoces $u$, divide entre $\pi$ y tienes el diámetro.`, r`Backwards: if you know $u$, divide by $\pi$ to get the diameter.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Ein runder Brunnen hat den Radius $3$ m. Rundherum führt ein $1$ m breiter Kiesweg. Wie groß ist die Fläche des Weges? Wie lang ist ein Geländer am äußeren Rand?`, r`Una fuente redonda tiene un radio de $3$ m. Alrededor hay un camino de grava de $1$ m de ancho. ¿Qué área tiene el camino? ¿Cuánto mide una baranda en el borde exterior?`, r`A round fountain has a radius of $3$ m. Around it there is a gravel path $1$ m wide. What is the area of the path? How long is a railing along the outer edge?`)],
    schritte: [
      s(t('Äußerer Radius', 'Radio exterior', 'Outer radius'), r`$$3+1=4$$`),
      s(t('Ring', 'Corona', 'Ring'), t('Großer Kreis minus kleiner Kreis:', 'Círculo grande menos círculo pequeño:', 'Large circle minus small circle:'), r`$$A=\pi\mal4^2-\pi\mal3^2=7\pi\approx22.0$$`),
      s(t('Geländer', 'Baranda', 'Railing'), r`$$u=2\mal\pi\mal4\approx25.1$$`),
    ],
    bild: { figur: { x: [-5.4, 5.4], y: [-4.3, 4.3], sektoren: [{ m: [0, 0], r: 4, innen: 3, von: 0, bis: 360 }], boegen: [kreis(4), kreis(3, { stil: 'grau' })], strecken: [{ von: [0, 0], nach: [3, 0], mass: 3, einheit: 'm' }, { von: [3, 0], nach: [4, 0], stil: 'sek' }], punkte: [{ p: [0, 0] }], texte: [{ p: [4, 0], von: [3, 0], mass: 1, einheit: 'm', lage: 'r' }] }, alt: t('Zwei Kreise mit derselben Mitte. Der innere hat den Radius 3 m, der gefärbte Ring darum ist 1 m breit.', 'Dos círculos con el mismo centro. El interior tiene un radio de 3 m; la corona coloreada que lo rodea mide 1 m de ancho.', 'Two circles with the same centre. The inner one has radius 3 m, the shaded ring around it is 1 m wide.') },
    antwort: t(r`Der Weg ist etwa $22.0$ m² groß, das Geländer etwa $25.1$ m lang.`, r`El camino tiene un área de unos $22.0$ m² y la baranda mide unos $25.1$ m.`, r`The path has an area of about $22.0$ m², and the railing is about $25.1$ m long.`),
  },
  fehler: [
    { titel: t('Durchmesser in die Flächenformel gesetzt', 'Usar el diámetro en la fórmula del área', 'Putting the diameter into the area formula'), text: [t(r`In $A=\pi\mul r^2$ steht der Radius. Ist der Durchmesser $10$ cm, rechnest du mit $5$ cm.`, r`En $A=\pi\mul r^2$ va el radio. Si el diámetro es de $10$ cm, calculas con $5$ cm.`, r`$A=\pi\mul r^2$ uses the radius. If the diameter is $10$ cm, use $5$ cm.`)] },
    { titel: t('Umfang und Fläche vertauscht', 'Confundir contorno y área', 'Mixing up circumference and area'), text: [t(r`Umfang ist eine Länge, zum Beispiel in cm. Fläche hat eine Einheit wie cm². Zaun, Rand und Band sind Umfang. Rasen, Stoff und Farbe sind Fläche.`, r`El contorno es una longitud, por ejemplo en cm. El área tiene una unidad como cm². Cerca, borde y cinta son contorno. Césped, tela y pintura son área.`, r`Circumference is a length, for example in cm. Area has a unit like cm². Fence, edge and ribbon are circumference. Lawn, fabric and paint are area.`)] },
    { titel: t('Den geraden Rand vergessen', 'Olvidar el borde recto', 'Forgetting the straight edge'), text: [t(r`Um einen Halbkreis herum gehst du einen halben Kreisbogen **und** einen Durchmesser: $\pi\mul r+2r$.`, r`Para rodear un semicírculo recorres medio arco **y** un diámetro: $\pi\mul r+2r$.`, r`Going round a semicircle you walk half the circular arc **and** one diameter: $\pi\mul r+2r$.`)] },
  ],
  aufgaben: [
    { id: 'raeder', niveau: 1, punkte: 3, rechner: true,
      titel: t('Kleine Räder, große Räder', 'Ruedas pequeñas y grandes', 'Small wheels, big wheels'),
      aufgabe: [t(r`Das Rad eines Tretrollers hat einen Durchmesser von $20$ cm.`, r`La rueda de un patinete tiene un diámetro de $20$ cm.`, r`The wheel of a kick scooter has a diameter of $20$ cm.`)],
      felder: [
        zahl(t('Wie weit kommt der Roller, wenn sich das Rad einmal dreht? Runde auf eine Nachkommastelle.', '¿Cuánto avanza el patinete en una vuelta de la rueda? Redondea a un decimal.', 'How far does the scooter go when the wheel turns once? Round to one decimal place.'), 62.8, () => umfang(10), { tol: 0.06, einheit: 'cm', fallen: [[125.7, t(r`Du hast $2\pi$ mal Durchmesser gerechnet. Entweder $\pi\mul d$ oder $2\pi\mul r$.`, r`Calculaste $2\pi$ por el diámetro. Es $\pi\mul d$ o $2\pi\mul r$.`, r`You worked out $2\pi$ times the diameter. Use either $\pi\mul d$ or $2\pi\mul r$.`), () => 2 * Math.PI * 20], [314.2, t('Das ist die Fläche des Rades.', 'Esa es el área de la rueda.', 'That is the area of the wheel.'), () => flaeche(10)]] }),
        zahl(t(r`Wie viele **ganze** Umdrehungen macht das Rad auf $100$ m?`, r`¿Cuántas vueltas **enteras** da la rueda en $100$ m?`, r`How many **complete** turns does the wheel make in $100$ m?`), 159, () => { let n = 0; while ((n + 1) * umfang(10) <= 10000) n++; return n; }, { fallen: [[1, t(r`$100$ m sind $10000$ cm.`, r`$100$ m son $10000$ cm.`, r`$100$ m is $10000$ cm.`), () => Math.floor(100 / umfang(10))]] }),
        zahl(t(r`Ein Einrad kommt mit einer Umdrehung $160$ cm weit. Welchen Durchmesser hat sein Rad? Runde auf ganze cm.`, r`Un monociclo avanza $160$ cm en una vuelta. ¿Qué diámetro tiene su rueda? Redondea a cm enteros.`, r`A unicycle travels $160$ cm in one turn. What is the diameter of its wheel? Round to the nearest cm.`), 51, (m) => 2 * radiusZu(m, umfang, 160), { tol: 0.5, einheit: 'cm', fallen: [[25.5, t('Das ist der Radius.', 'Ese es el radio.', 'That is the radius.'), (m) => radiusZu(m, umfang, 160)]] }),
      ],
      tipp: t('Eine Umdrehung bringt dich genau einen Umfang weiter.', 'En una vuelta avanzas exactamente la longitud de la circunferencia.', 'One turn takes you exactly one circumference further.'),
      schritte: [
        s(t('Umfang', 'Contorno', 'Circumference'), r`$$u=\pi\mal20\approx62.8$$`),
        s(t('Umdrehungen', 'Vueltas', 'Turns'), t(r`$100$ m sind $10000$ cm:`, r`$100$ m son $10000$ cm:`, r`$100$ m is $10000$ cm:`), r`$$10000\geteilt62.83\approx159.2$$`, t(r`Das sind $159$ ganze Umdrehungen.`, r`Son $159$ vueltas enteras.`, r`That is $159$ complete turns.`)),
        s(t('Einrad', 'Monociclo', 'Unicycle'), r`$$d=160\geteilt\pi\approx51$$`),
      ] },
    { id: 'tischdecke', niveau: 2, punkte: 4, rechner: true,
      titel: t('Eine runde Tischdecke', 'Un mantel redondo', 'A round tablecloth'),
      aufgabe: [t(r`Ein runder Tisch hat einen Durchmesser von $120$ cm. Oskar näht dafür eine runde Decke. Sie soll überall $25$ cm über den Rand hängen.`, r`Una mesa redonda tiene un diámetro de $120$ cm. Oskar cose un mantel redondo que debe colgar $25$ cm por todo el borde.`, r`A round table has a diameter of $120$ cm. Oskar is sewing a round tablecloth for it. It should hang over the edge by $25$ cm all the way round.`)],
      felder: [
        zahl(t('Welchen Durchmesser hat die Decke?', '¿Qué diámetro tiene el mantel?', 'What is the diameter of the tablecloth?'), 170, () => 2 * (120 / 2 + 25), { einheit: 'cm', fallen: [[145, t('Die Decke hängt auf beiden Seiten über.', 'El mantel cuelga por los dos lados.', 'The cloth hangs over on both sides.'), () => 120 + 25]] }),
        zahl(t('Wie lang ist der Saum am Rand der Decke? Runde auf ganze cm.', '¿Cuánto mide el dobladillo del borde del mantel? Redondea a cm enteros.', 'How long is the hem around the edge of the cloth? Round to the nearest cm.'), 534, () => umfang(85), { tol: 0.5, einheit: 'cm', fallen: [[376.99, t('Das ist der Rand des Tisches.', 'Ese es el borde de la mesa.', 'That is the edge of the table.'), () => umfang(60)]] }),
        zahl(t('Wie groß ist die Decke in m²? Runde auf zwei Nachkommastellen.', '¿Qué área tiene el mantel en m²? Redondea a dos decimales.', 'What is the area of the cloth in m²? Round to two decimal places.'), 2.27, () => flaeche(0.85), { tol: 0.006, einheit: 'm²', fallen: [[9.08, t('Du hast den Durchmesser quadriert. In die Formel gehört der Radius.', 'Elevaste el diámetro al cuadrado. En la fórmula va el radio.', 'You squared the diameter. The formula needs the radius.'), () => flaeche(1.7)], [226.98, t(r`$1$ m² hat $10000$ cm², nicht $100$ cm².`, r`$1$ m² tiene $10000$ cm², no $100$ cm².`, r`$1$ m² is $10000$ cm², not $100$ cm².`), () => flaeche(85) / 100]] }),
      ],
      tipp: t('Zeichne den Tisch und die Decke von oben. Für m² rechnest du am besten gleich mit Metern.', 'Dibuja la mesa y el mantel vistos desde arriba. Para los m², lo mejor es calcular directamente en metros.', 'Sketch the table and the cloth from above. For m² it is easiest to work in metres straight away.'),
      schritte: [
        s(t('Durchmesser', 'Diámetro', 'Diameter'), r`$$120+2\mal25=170$$`),
        s(t('Saum', 'Dobladillo', 'Hem'), r`$$u=\pi\mal170\approx534$$`),
        s(t('Fläche', 'Área', 'Area'), t(r`Der Radius ist $85$ cm, also $0.85$ m:`, r`El radio es de $85$ cm, es decir, $0.85$ m:`, r`The radius is $85$ cm, which is $0.85$ m:`), r`$$A=\pi\mal0.85^2\approx2.27$$`),
      ] },
    { id: 'schreibtisch', niveau: 2, punkte: 4, rechner: true,
      titel: t('Schreibtisch mit Rundung', 'Un escritorio con una curva', 'A desk with a curve'),
      aufgabe: [t(r`Eine rechteckige Tischplatte ist $120$ cm lang und $80$ cm breit. An einer Ecke wird ein Viertelkreis mit dem Radius $40$ cm herausgeschnitten. Runde auf ganze Zahlen.`, r`Un tablero rectangular mide $120$ cm de largo y $80$ cm de ancho. En una esquina se recorta un cuarto de círculo con un radio de $40$ cm. Redondea a números enteros.`, r`A rectangular desk top is $120$ cm long and $80$ cm wide. A quarter circle with radius $40$ cm is cut out of one corner. Round to whole numbers.`),
        { figur: { x: [-24, 144], y: [-14, 94], flaechen: [{ ecken: [[0, 0], [120, 0], [120, 40], ...Array.from({ length: 31 }, (_, i) => { const [a, b] = auf(270 - 3 * i, 40); return [120 + a, 80 + b]; }), [80, 80], [0, 80]] }], boegen: [{ m: [120, 80], r: 40, von: 180, bis: 270 }], strecken: [{ von: [0, 0], nach: [120, 0], mass: 120, einheit: 'cm' }, { von: [0, 80], nach: [0, 0], mass: 80, einheit: 'cm', seite: 1 }, { von: [120, 0], nach: [120, 40] }, { von: [80, 80], nach: [0, 80] }, { von: [80, 80], nach: [120, 80], stil: 'hilf', mass: 40, einheit: 'cm', seite: -1 }, { von: [120, 80], nach: [120, 40], stil: 'hilf' }] }, alt: t('Rechteck, 120 cm lang und 80 cm breit. Oben rechts fehlt ein Viertelkreis, seine Mitte ist die Ecke, sein Radius 40 cm.', 'Rectángulo de 120 cm de largo y 80 cm de ancho. Arriba a la derecha falta un cuarto de círculo con centro en la esquina y radio de 40 cm.', 'Rectangle 120 cm long and 80 cm wide. A quarter circle is missing at the top right; its centre is the corner and its radius is 40 cm.') }],
      felder: [
        zahl(t('Wie groß ist die Tischplatte?', '¿Qué área tiene el tablero?', 'What is the area of the desk top?'), 8343, () => 120 * 80 - flaeche(40) / 4, { tol: 0.5, einheit: 'cm²', fallen: [[4573.5, t('Du hast einen ganzen Kreis abgezogen. Es fehlt nur ein Viertel davon.', 'Restaste un círculo entero. Solo falta la cuarta parte.', 'You subtracted a whole circle. Only a quarter of it is missing.'), () => 120 * 80 - flaeche(40)]] }),
        zahl(t('Rundherum kommt eine Kante aus Holz. Wie lang ist sie?', 'Todo el borde lleva un listón de madera. ¿Cuánto mide?', 'A wooden strip goes all the way round. How long is it?'), 383, () => 120 + 40 + 80 + 80 + umfang(40) / 4, { tol: 0.5, einheit: 'cm', fallen: [[400, t('Das ist der Umfang des ganzen Rechtecks. An der Ecke läuft die Kante auf dem Bogen.', 'Ese es el perímetro del rectángulo entero. En la esquina, el listón sigue el arco.', 'That is the perimeter of the whole rectangle. At the corner the strip follows the arc.'), () => 2 * (120 + 80)], [462.83, t('Wo der Viertelkreis fehlt, gibt es die geraden Stücke nicht mehr.', 'Donde falta el cuarto de círculo ya no están los trozos rectos.', 'Where the quarter circle is missing, the straight pieces are gone.'), () => 400 + umfang(40) / 4]] }),
      ],
      tipp: t('Fahre mit dem Finger einmal um die Figur. Welche geraden Stücke bleiben übrig?', 'Recorre la figura con el dedo. ¿Qué trozos rectos quedan?', 'Trace round the shape with your finger. Which straight pieces are left?'),
      schritte: [
        s(t('Fläche', 'Área', 'Area'), t('Rechteck minus Viertelkreis:', 'Rectángulo menos cuarto de círculo:', 'Rectangle minus quarter circle:'), r`$$120\mal80-\frac14\mal\pi\mal40^2\approx8343$$`),
        s(t('Bogen', 'Arco', 'Arc'), t('Ein Viertel vom Umfang:', 'La cuarta parte de la circunferencia:', 'A quarter of the circumference:'), r`$$\frac14\mal2\mal\pi\mal40\approx62.8$$`),
        s(t('Gerade Stücke', 'Trozos rectos', 'Straight pieces'), t(r`Oben bleiben $120-40=80$ cm, rechts $80-40=40$ cm:`, r`Arriba quedan $120-40=80$ cm y a la derecha, $80-40=40$ cm:`, r`At the top $120-40=80$ cm is left, on the right $80-40=40$ cm:`), r`$$120+40+80+80=320$$`, r`$$320+62.8=382.8\approx383$$`),
      ] },
    { id: 'zielscheibe', niveau: 2, punkte: 4, rechner: false,
      titel: t('Die Ringe einer Zielscheibe', 'Los anillos de una diana', 'The rings of a target'),
      aufgabe: [t(r`Eine Zielscheibe besteht aus einem Kreis in der Mitte und zwei Ringen. Der Kreis hat den Radius $10$ cm, und jeder Ring ist $10$ cm breit. Lass $\pi$ stehen: Bei $5\pi$ gibst du $5$ ein.`, r`Una diana está formada por un círculo en el centro y dos anillos. El círculo tiene un radio de $10$ cm y cada anillo mide $10$ cm de ancho. Deja $\pi$ sin calcular: si sale $5\pi$, escribe $5$.`, r`A target is made of a circle in the middle and two rings. The circle has radius $10$ cm, and each ring is $10$ cm wide. Leave $\pi$ as it is: for $5\pi$, enter $5$.`),
        { figur: { x: [-42, 42], y: [-32, 32], sektoren: [{ m: [0, 0], r: 30, innen: 20, von: 0, bis: 360 }, { m: [0, 0], r: 10, von: 0, bis: 360, stil: 'sek' }], boegen: [kreis(30), kreis(20), kreis(10)], strecken: [{ von: [0, 0], nach: [10, 0], stil: 'achse' }], punkte: [{ p: [0, 0] }] }, alt: t('Drei Kreise mit derselben Mitte und gleich breiten Ringen. Gefärbt sind der innere Kreis und der äußere Ring.', 'Tres círculos con el mismo centro y anillos del mismo ancho. Están coloreados el círculo interior y el anillo exterior.', 'Three circles with the same centre and rings of equal width. The inner circle and the outer ring are shaded.') }],
      felder: [
        zahl(t(r`Fläche des Kreises in der Mitte: … $\pi$`, r`Área del círculo del centro: … $\pi$`, r`Area of the circle in the middle: … $\pi$`), 100, () => flaeche(10) / Math.PI, { einheit: 'cm²', tol: 0.001, fallen: [[20, t('Das gehört zum Umfang.', 'Eso corresponde al contorno.', 'That belongs to the circumference.'), () => 2 * 10]] }),
        zahl(t(r`Fläche des äußeren Ringes: … $\pi$`, r`Área del anillo exterior: … $\pi$`, r`Area of the outer ring: … $\pi$`), 500, () => (flaeche(30) - flaeche(20)) / Math.PI, { einheit: 'cm²', tol: 0.001, fallen: [[100, t(r`$30^2-20^2$ ist nicht $(30-20)^2$. Berechne die beiden Kreise einzeln.`, r`$30^2-20^2$ no es $(30-20)^2$. Calcula los dos círculos por separado.`, r`$30^2-20^2$ is not $(30-20)^2$. Work out the two circles separately.`), () => (30 - 20) ** 2], [900, t('Das ist die ganze Scheibe.', 'Esa es la diana entera.', 'That is the whole target.'), () => 30 ** 2]] }),
        zahl(t('Wievielmal so groß wie der Kreis in der Mitte ist der mittlere Ring?', '¿Cuántas veces el área del círculo del centro tiene el anillo del medio?', 'How many times as large as the circle in the middle is the middle ring?'), 3, () => (flaeche(20) - flaeche(10)) / flaeche(10), { tol: 0.001, fallen: [[1, t('Beide sind gleich breit, aber der Ring läuft außen herum und ist viel länger.', 'Los dos tienen el mismo ancho, pero el anillo da la vuelta por fuera y es mucho más largo.', 'Both have the same width, but the ring runs around the outside and is much longer.'), () => (20 - 10) / 10], [4, t('Du hast den Kreis in der Mitte nicht abgezogen.', 'No restaste el círculo del centro.', 'You did not subtract the circle in the middle.'), () => flaeche(20) / flaeche(10)]] }),
      ],
      tipp: t(r`Die drei Kreise haben die Radien $10$, $20$ und $30$ cm.`, r`Los tres círculos tienen radios de $10$, $20$ y $30$ cm.`, r`The three circles have radii of $10$, $20$ and $30$ cm.`),
      schritte: [
        s(t('Mitte', 'Centro', 'Middle'), r`$$\pi\mal10^2=100\pi$$`),
        s(t('Äußerer Ring', 'Anillo exterior', 'Outer ring'), r`$$\pi\mal30^2-\pi\mal20^2=500\pi$$`),
        s(t('Mittlerer Ring', 'Anillo del medio', 'Middle ring'), r`$$\pi\mal20^2-\pi\mal10^2=300\pi$$`, t(r`Das ist $3$-mal so viel wie $100\pi$.`, r`Es $3$ veces $100\pi$.`, r`That is $3$ times $100\pi$.`)),
      ] },
    { id: 'uhrzeiger', niveau: 2, punkte: 5, rechner: true,
      titel: t('Was die Zeiger schaffen', 'El recorrido de las agujas', 'How far the hands travel'),
      aufgabe: [t(r`Der große Zeiger einer Wanduhr ist $12$ cm lang, der kleine $8$ cm. Das Bild zeigt den großen Zeiger und die Fläche, die er in $20$ Minuten überstreicht. Runde auf eine Nachkommastelle.`, r`La aguja grande de un reloj de pared mide $12$ cm y la pequeña, $8$ cm. El dibujo muestra la aguja grande y el área que recorre en $20$ minutos. Redondea a un decimal.`, r`The minute hand of a wall clock is $12$ cm long, the hour hand $8$ cm. The picture shows the minute hand and the area it sweeps in $20$ minutes. Round to one decimal place.`),
        { figur: UHR, alt: t('Zifferblatt. Der große Zeiger zeigt auf 12 und ist 12 cm lang. Gefärbt ist das Kreisstück von der 12 im Uhrzeigersinn bis zur 4.', 'Esfera de un reloj. La aguja grande apunta a las 12 y mide 12 cm. Está coloreado el sector que va de las 12 a las 4 en el sentido de las agujas del reloj.', 'Clock face. The minute hand points to 12 and is 12 cm long. The slice from 12 clockwise to 4 is shaded.') }],
      felder: [
        zahl(t(r`Welchen Winkel überstreicht der große Zeiger in $20$ Minuten?`, r`¿Qué ángulo recorre la aguja grande en $20$ minutos?`, r`Through what angle does the minute hand turn in $20$ minutes?`), 120, () => { let w = 0; for (let i = 0; i < 20; i++) w += 360 / 60; return w; }, { einheit: '°', fallen: [[20, t(r`Eine Minute sind $6°$, nicht $1°$.`, r`Un minuto son $6°$, no $1°$.`, r`One minute is $6°$, not $1°$.`), () => 20]] }),
        zahl(t('Wie lang ist dabei der Weg seiner Spitze?', '¿Cuánto recorre la punta en ese tiempo?', 'How far does its tip travel in that time?'), 25.1, () => umfang(12) / 3, { tol: 0.06, einheit: 'cm', fallen: [[75.4, t('Das ist der Weg in einer ganzen Stunde.', 'Eso es lo que recorre en una hora entera.', 'That is the distance in a whole hour.'), () => umfang(12)]] }),
        zahl(t('Wie groß ist die gefärbte Fläche?', '¿Qué área tiene la zona coloreada?', 'What is the shaded area?'), 150.8, () => flaeche(12) / 3, { tol: 0.06, einheit: 'cm²', fallen: [[452.4, t('Das ist der ganze Kreis. Gefärbt ist nur ein Teil.', 'Ese es el círculo entero. Solo está coloreada una parte.', 'That is the whole circle. Only part of it is shaded.'), () => flaeche(12)]] }),
        zahl(t(r`Wie weit kommt die Spitze des kleinen Zeigers in $3$ Stunden?`, r`¿Cuánto recorre la punta de la aguja pequeña en $3$ horas?`, r`How far does the tip of the hour hand travel in $3$ hours?`), 12.6, () => umfang(8) / 4, { tol: 0.06, einheit: 'cm', fallen: [[150.8, t(r`Der kleine Zeiger braucht $12$ Stunden für einmal herum.`, r`La aguja pequeña tarda $12$ horas en dar una vuelta.`, r`The hour hand takes $12$ hours to go round once.`), () => 3 * umfang(8)]] }),
      ],
      tipp: t(r`Welcher Teil einer ganzen Umdrehung ist es? Für den großen Zeiger sind es $20$ von $60$ Minuten.`, r`¿Qué parte de una vuelta entera es? Para la aguja grande son $20$ de $60$ minutos.`, r`What fraction of a full turn is it? For the minute hand it is $20$ out of $60$ minutes.`),
      schritte: [
        s(t('Anteil und Winkel', 'Parte y ángulo', 'Fraction and angle'), r`$$\frac{20}{60}\mal360°=120°$$`),
        s(t('Weg der Spitze', 'Recorrido de la punta', 'Path of the tip'), r`$$\frac13\mal2\mal\pi\mal12\approx25.1$$`),
        s(t('Fläche', 'Área', 'Area'), r`$$\frac13\mal\pi\mal12^2\approx150.8$$`),
        s(t('Kleiner Zeiger', 'Aguja pequeña', 'Hour hand'), t(r`$3$ von $12$ Stunden sind ein Viertel:`, r`$3$ de $12$ horas es la cuarta parte:`, r`$3$ out of $12$ hours is a quarter:`), r`$$\frac14\mal2\mal\pi\mal8\approx12.6$$`),
      ] },
    { id: 'pizzen', niveau: 3, punkte: 5, rechner: true,
      titel: t('Zwei Pizzen oder eine?', '¿Dos pizzas o una?', 'Two pizzas or one?'),
      aufgabe: [t(r`Eine Pizzeria hat drei Größen: klein mit $30$ cm, mittel mit $40$ cm und groß mit $50$ cm Durchmesser. Alle sind gleich dick. Du kannst für denselben Preis eine große nehmen oder eine kleine und eine mittlere zusammen.`, r`Una pizzería tiene tres tamaños: pequeña, de $30$ cm de diámetro; mediana, de $40$ cm, y grande, de $50$ cm. Todas tienen el mismo grosor. Por el mismo precio puedes elegir una grande o una pequeña y una mediana juntas.`, r`A pizzeria has three sizes: small with a diameter of $30$ cm, medium with $40$ cm and large with $50$ cm. All are equally thick. For the same price you can have one large pizza, or a small one and a medium one together.`)],
      felder: [
        zahl(t('Fläche der großen Pizza, auf ganze cm² gerundet', 'Área de la pizza grande, redondeada a cm² enteros', 'Area of the large pizza, to the nearest cm²'), 1963, () => flaeche(25), { tol: 0.6, einheit: 'cm²', fallen: [[7853.98, t('Du hast mit dem Durchmesser gerechnet.', 'Calculaste con el diámetro.', 'You used the diameter.'), () => flaeche(50)]] }),
        wahl(t('Wobei bekommst du mehr Pizza?', '¿Con qué opción recibes más pizza?', 'Which choice gives you more pizza?'), [t('bei der großen', 'con la grande', 'the large one'), t('bei klein und mittel zusammen', 'con la pequeña y la mediana juntas', 'small and medium together'), t('Es ist genau gleich viel.', 'Es exactamente la misma cantidad.', 'It is exactly the same amount.')], 2, () => { const d = flaeche(15) + flaeche(20) - flaeche(25); return Math.abs(d) < 1e-6 ? 2 : d > 0 ? 1 : 0; }, { warum: [t(r`Vergleiche die Flächen, nicht den Eindruck: $15^2+20^2$ und $25^2$.`, r`Compara las áreas, no la impresión: $15^2+20^2$ y $25^2$.`, r`Compare the areas, not the impression: $15^2+20^2$ and $25^2$.`), t(r`$30+40$ ist mehr als $50$, aber das sind Durchmesser und keine Flächen.`, r`$30+40$ es más que $50$, pero son diámetros, no áreas.`, r`$30+40$ is more than $50$, but those are diameters, not areas.`), null] }),
        zahl(t('Du magst den Rand am liebsten. Wie viele cm Rand hast du bei klein und mittel zusammen mehr als bei der großen? Runde auf ganze cm.', 'Lo que más te gusta es el borde. ¿Cuántos cm más de borde tienes con la pequeña y la mediana juntas que con la grande? Redondea a cm enteros.', 'You like the crust best. How many more cm of crust do you get with small and medium together than with the large one? Round to the nearest cm.'), 63, () => umfang(15) + umfang(20) - umfang(25), { tol: 0.5, einheit: 'cm', fallen: [[20, t('Das ist der Unterschied der Durchmesser. Der Rand ist der Umfang.', 'Esa es la diferencia de los diámetros. El borde es la circunferencia.', 'That is the difference of the diameters. The crust is the circumference.'), () => 30 + 40 - 50]] }),
      ],
      tipp: t(r`Schreibe die Flächen mit $\pi$: $\pi\mal15^2$, $\pi\mal20^2$ und $\pi\mal25^2$. Dann musst du nur die Quadrate vergleichen.`, r`Escribe las áreas con $\pi$: $\pi\mal15^2$, $\pi\mal20^2$ y $\pi\mal25^2$. Así solo tienes que comparar los cuadrados.`, r`Write the areas using $\pi$: $\pi\mal15^2$, $\pi\mal20^2$ and $\pi\mal25^2$. Then you only have to compare the squares.`),
      schritte: [
        s(t('Große Pizza', 'Pizza grande', 'Large pizza'), r`$$\pi\mal25^2=625\pi\approx1963$$`),
        s(t('Klein und mittel', 'Pequeña y mediana', 'Small and medium'), r`$$225\pi+400\pi=625\pi$$`, t('Es ist genau gleich viel.', 'Es exactamente la misma cantidad.', 'It is exactly the same amount.')),
        s(t('Rand', 'Borde', 'Crust'), r`$$30\pi+40\pi-50\pi=20\pi\approx63$$`),
      ] },
  ],
};
