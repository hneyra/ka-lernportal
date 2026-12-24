import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const ab = (w, l, m = [0, 0]) => [m[0] + l * Math.cos((w * Math.PI) / 180), m[1] + l * Math.sin((w * Math.PI) / 180)];
const st = (von, nach, stil) => ({ von, nach, stil });
const bis = (n, f) => Array.from({ length: n }, (_, i) => f(i));
/** Winkelmesser mit zwei Skalen; der Winkel liegt zwischen dem linken Schenkel und der Richtung w */
const messer = (w) => ({ x: [-1.3, 1.3], y: [-0.12, 1.22], sektoren: [{ m: [0, 0], r: 0.6, von: w, bis: 180 }],
  boegen: [{ m: [0, 0], r: 1, von: 0, bis: 180, stil: 'achse' }, { m: [0, 0], r: 0.68, von: 0, bis: 180, stil: 'gitter' }],
  strecken: [st([-1, 0], [1, 0], 'achse'), ...bis(37, (i) => st(ab(5 * i, i % 2 ? 0.96 : 0.92), ab(5 * i, 1), 'achse')), st([0, 0], [-1.2, 0]), st([0, 0], ab(w, 1.2))],
  punkte: [{ p: [0, 0], voll: true }],
  texte: bis(10, (i) => i).flatMap((i) => [{ p: ab(20 * i, 1.1), n: i % 9 ? String(20 * i) : undefined, lage: 'm' }, { p: ab(20 * i, 0.81), n: i % 9 ? String(180 - 20 * i) : undefined, lage: 'm' }]).filter((q) => q.n) });
/** Vier Winkelarten nebeneinander */
const ARTEN = (() => { const m = [[0, 0], [3.2, 0], [7.2, 0]], w = [50, 90, 125], n = [t('spitz', 'agudo', 'acute'), t('recht', 'recto', 'right'), t('stumpf', 'obtuso', 'obtuse')];
  return { x: [-0.5, 9.5], y: [-0.8, 2.4], strecken: m.flatMap((q, i) => [st(q, ab(0, 1.9, q)), st(q, ab(w[i], 1.9, q))]), winkel: m.map((q, i) => ({ m: q, von: 0, bis: w[i], recht: w[i] === 90 })), texte: m.map((q, i) => ({ p: [q[0] + 0.8, -0.05], n: n[i], lage: 'u' })) }; })();
const RICHTUNG = [t('N', 'N', 'N'), t('NO', 'NE', 'NE'), t('O', 'E', 'E'), t('SO', 'SE', 'SE'), t('S', 'S', 'S'), t('SW', 'SO', 'SW'), t('W', 'O', 'W'), t('NW', 'NO', 'NW')];
const ROSE = { x: [-2, 2], y: [-1.32, 1.32], boegen: [{ m: [0, 0], r: 1, von: 0, bis: 360, stil: 'achse' }],
  strecken: bis(8, (i) => st([0, 0], ab(90 - 45 * i, 1), i % 2 ? 'hilf' : '')), texte: RICHTUNG.map((n, i) => ({ p: ab(90 - 45 * i, 1.16), n, lage: 'm' })) };
/** Tür von oben: Wand und Tür, um w Grad geöffnet */
const TUER = { x: [-3.4, 3.4], y: [-0.5, 2.2], strecken: [st([0, 0], [-3.2, 0], 'achse'), st([0, 0], [3, 0], 'hilf'), st([0, 0], ab(35, 3))], winkel: [{ m: [0, 0], von: 0, bis: 35, mass: 35, r: 60 }],
  punkte: [{ p: [0, 0], voll: true }], texte: [{ p: [-1.8, 0], n: t('Wand', 'pared', 'wall'), lage: 'o' }, { p: ab(35, 2.6), n: t('Tür', 'puerta', 'door'), lage: 'lo' }] };
/** Papierecke mit zwei Faltlinien */
const ECKE = { x: [-1, 5], y: [-0.3, 3.3], flaechen: [{ ecken: [[0, 0], [4, 0], [4, 3], [0, 3]] }], strecken: [st([0, 0], [4, 0], 'achse'), st([0, 0], [0, 3], 'achse'), st([4, 0], [4, 3], 'achse'), st([0, 3], [4, 3], 'achse'), st([0, 0], [3, 3], 'hilf'), st([0, 0], [4, 4 * Math.tan(Math.PI / 8)], 'hilf')], punkte: [{ p: [0, 0], n: 'E', lage: 'lu', voll: true }] };
const ZELT = { x: [-1, 9], y: [-0.7, 4.6], strecken: [{ von: [0, 0], nach: [8, 0], mass: 8, einheit: 'cm' }, st([8, 0], ab(35, 8 * Math.cos((35 * Math.PI) / 180))), st(ab(35, 8 * Math.cos((35 * Math.PI) / 180)), [0, 0])],
  winkel: [{ m: [0, 0], von: 0, bis: 35, mass: 35, r: 36 }, { m: [8, 0], von: 125, bis: 180, mass: 55, r: 30 }], punkte: [{ p: [0, 0], n: 'A', lage: 'l' }, { p: [8, 0], n: 'B', lage: 'r' }, { p: ab(35, 8 * Math.cos((35 * Math.PI) / 180)), n: 'C', lage: 'o' }] };

export default {
  id: 'winkel', reihe: 150, bereich: 'geometrie', farbe: 'violett', vorher: [],
  slug: t('winkel', 'angulos', 'angles'),
  titel: t('Winkel', 'Ángulos', 'Angles'),
  kurz: t(
    'Winkelarten erkennen, mit dem Geodreieck messen und zeichnen und mit Drehungen rechnen.',
    'Reconocer tipos de ángulos, medir y dibujar con el transportador y calcular con giros.',
    'Recognising types of angle, measuring and drawing with a protractor, and calculating with turns.',
  ),
  suche: t(
    'Winkel Grad spitz recht stumpf gestreckt überstumpf Vollwinkel Scheitel Schenkel Geodreieck messen zeichnen Drehung Himmelsrichtung Kompass',
    'ángulo grados agudo recto obtuso llano cóncavo completo vértice lado transportador medir dibujar giro puntos cardinales brújula',
    'angle degrees acute right obtuse straight reflex full turn vertex arm protractor measure draw turn compass directions',
  ),
  merke: [
    { titel: t('Was ist ein Winkel?', '¿Qué es un ángulo?', 'What is an angle?'), text: [
      t('Zwei Strahlen beginnen im selben Punkt. Der Punkt heißt **Scheitel**, die Strahlen heißen **Schenkel**. Der Winkel sagt, wie weit man den einen Schenkel drehen muss, bis er auf dem anderen liegt.', 'Dos semirrectas empiezan en el mismo punto. El punto se llama **vértice** y las semirrectas, **lados**. El ángulo dice cuánto hay que girar un lado hasta que quede sobre el otro.', 'Two rays start at the same point. The point is called the **vertex**, the rays are called **arms**. The angle says how far you must turn one arm until it lies on the other.'),
      t(r`Eine ganze Drehung hat $360°$. Eine halbe hat $180°$, eine Vierteldrehung $90°$.`, r`Una vuelta entera tiene $360°$. Media vuelta tiene $180°$; un cuarto de vuelta, $90°$.`, r`A full turn has $360°$. Half a turn has $180°$, a quarter turn $90°$.`),
    ] },
    { titel: t('Die Winkelarten', 'Los tipos de ángulos', 'Types of angle'), text: [
      { figur: ARTEN, alt: t('Drei Winkel: ein spitzer, ein rechter mit eckigem Zeichen und ein stumpfer.', 'Tres ángulos: uno agudo, uno recto con una marca cuadrada y uno obtuso.', 'Three angles: an acute one, a right angle with a square mark and an obtuse one.') },
      { tabelle: [[t('Name', 'Nombre', 'Name'), t('Größe', 'Medida', 'Size')], [t('spitz', 'agudo', 'acute'), t(r`unter $90°$`, r`menos de $90°$`, r`below $90°$`)], [t('recht', 'recto', 'right'), r`$90°$`], [t('stumpf', 'obtuso', 'obtuse'), t(r`zwischen $90°$ und $180°$`, r`entre $90°$ y $180°$`, r`between $90°$ and $180°$`)], [t('gestreckt', 'llano', 'straight'), r`$180°$`], [t('überstumpf', 'cóncavo', 'reflex'), t(r`zwischen $180°$ und $360°$`, r`entre $180°$ y $360°$`, r`between $180°$ and $360°$`)]] },
    ] },
    { titel: t('Messen in drei Schritten', 'Medir en tres pasos', 'Measuring in three steps'), text: [
      t(r`**Schätzen:** Ist der Winkel kleiner oder größer als $90°$?`, r`**Estimar:** ¿el ángulo es menor o mayor que $90°$?`, r`**Estimate:** is the angle smaller or larger than $90°$?`),
      t('**Anlegen:** Der Nullpunkt kommt auf den Scheitel, die lange Kante auf einen Schenkel.', '**Colocar:** el punto cero va en el vértice y el borde largo sobre un lado.', '**Place:** the zero point goes on the vertex, the long edge along one arm.'),
      t(r`**Ablesen:** Nimm die Skala, die an diesem Schenkel mit $0$ beginnt.`, r`**Leer:** usa la escala que empieza con $0$ en ese lado.`, r`**Read:** use the scale that starts with $0$ at this arm.`),
    ] },
    { titel: t('Mit Winkeln rechnen', 'Calcular con ángulos', 'Calculating with angles'), text: [
      t(r`Zwei Winkel nebeneinander auf einer Geraden sind zusammen $180°$. Alle Winkel rund um einen Punkt sind zusammen $360°$.`, r`Dos ángulos juntos sobre una recta suman $180°$. Todos los ángulos alrededor de un punto suman $360°$.`, r`Two angles side by side on a line add up to $180°$. All the angles around a point add up to $360°$.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Zeichne einen Winkel von $110°$ mit dem Scheitel $S$. Welche Winkelart ist es? Wie groß ist der Winkel, der daneben auf der Geraden übrig bleibt?`, r`Dibuja un ángulo de $110°$ con vértice $S$. ¿De qué tipo es? ¿Cuánto mide el ángulo que queda al lado, sobre la recta?`, r`Draw an angle of $110°$ with the vertex $S$. Which type is it? How big is the angle that is left next to it on the line?`),
      { figur: { x: [-3.4, 3.4], y: [-0.4, 2.9], strecken: [st([0, 0], [3, 0]), st([0, 0], [-3, 0], 'hilf'), st([0, 0], ab(110, 2.7))], winkel: [{ m: [0, 0], von: 0, bis: 110, mass: 110, r: 34 }], punkte: [{ p: [0, 0], n: 'S', lage: 'u' }] }, alt: t('Ein Winkel von 110° mit dem Scheitel S. Die Gerade ist nach links gestrichelt verlängert.', 'Un ángulo de 110° con vértice S. La recta sigue punteada hacia la izquierda.', 'An angle of 110° with the vertex S. The line is extended to the left as a dashed line.') }],
    schritte: [
      s(t('Erster Schenkel', 'Primer lado', 'First arm'), t(r`Zeichne einen Strahl von $S$ nach rechts. Leg den Nullpunkt des Geodreiecks auf $S$ und die lange Kante auf den Strahl.`, r`Dibuja una semirrecta desde $S$ hacia la derecha. Pon el cero del transportador en $S$ y el borde largo sobre la semirrecta.`, r`Draw a ray from $S$ to the right. Put the zero point of the protractor on $S$ and the long edge on the ray.`)),
      s(t('Zweiter Schenkel', 'Segundo lado', 'Second arm'), t(r`Markiere $110$ auf der Skala, die rechts mit $0$ beginnt. Verbinde $S$ mit der Marke.`, r`Marca $110$ en la escala que empieza con $0$ a la derecha. Une $S$ con la marca.`, r`Mark $110$ on the scale that starts with $0$ on the right. Join $S$ to the mark.`)),
      s(t('Art und Rest', 'Tipo y resto', 'Type and rest'), t(r`$110°$ liegt zwischen $90°$ und $180°$. Der Winkel ist stumpf.`, r`$110°$ está entre $90°$ y $180°$. El ángulo es obtuso.`, r`$110°$ is between $90°$ and $180°$. The angle is obtuse.`), r`$$180°-110°=70°$$`),
    ],
    antwort: t(r`Der Winkel ist stumpf. Daneben bleiben $70°$ übrig.`, r`El ángulo es obtuso. Al lado quedan $70°$.`, r`The angle is obtuse. $70°$ is left next to it.`),
  },
  fehler: [
    { titel: t('Die falsche Skala', 'La escala equivocada', 'The wrong scale'), text: [t(r`Am Geodreieck stehen immer zwei Zahlen, zum Beispiel $30$ und $150$. Ist der Winkel spitz, gilt die kleinere.`, r`En el transportador siempre hay dos números, por ejemplo $30$ y $150$. Si el ángulo es agudo, vale el menor.`, r`A protractor always shows two numbers, for example $30$ and $150$. If the angle is acute, the smaller one counts.`)] },
    { titel: t('Lange Schenkel, großer Winkel?', '¿Lados largos, ángulo grande?', 'Long arms, big angle?'), text: [t('Die Länge der Schenkel ist egal. Es zählt nur, wie weit sie auseinandergehen.', 'No importa lo largos que sean los lados. Solo cuenta cuánto se abren.', 'The length of the arms does not matter. Only how far they open counts.')] },
    { titel: t('Nullpunkt nicht auf dem Scheitel', 'El cero fuera del vértice', 'Zero point not on the vertex'), text: [t('Der Nullpunkt liegt in der Mitte der langen Kante, nicht am Rand. Er gehört genau auf den Scheitel.', 'El cero está en el medio del borde largo, no en la punta. Debe ir justo sobre el vértice.', 'The zero point is in the middle of the long edge, not at its end. It belongs exactly on the vertex.')] },
  ],
  aufgaben: [
    { id: 'tuer', niveau: 1, punkte: 3, rechner: false,
      titel: t('Die Tür geht auf', 'La puerta se abre', 'The door opens'),
      aufgabe: [t('Du siehst eine Tür von oben. Gestrichelt ist die Tür, wenn sie zu ist.', 'Ves una puerta desde arriba. La línea punteada es la puerta cerrada.', 'You see a door from above. The dashed line is the door when it is shut.'),
        { figur: TUER, alt: t('Eine Tür von oben. Sie ist 35° weit geöffnet. Links setzt sich die Wand gerade fort.', 'Una puerta vista desde arriba. Está abierta 35°. A la izquierda la pared sigue en línea recta.', 'A door from above. It is open by 35°. On the left the wall continues in a straight line.') }],
      felder: [
        wahl(t('Welche Winkelart ist das?', '¿Qué tipo de ángulo es?', 'Which type of angle is it?'), [t('spitz', 'agudo', 'acute'), t('recht', 'recto', 'right'), t('stumpf', 'obtuso', 'obtuse')], 0, () => (35 < 90 ? 0 : 35 === 90 ? 1 : 2), { warum: [null, t(r`Ein rechter Winkel hat genau $90°$.`, r`Un ángulo recto mide exactamente $90°$.`, r`A right angle is exactly $90°$.`), t(r`Ein stumpfer Winkel ist größer als $90°$.`, r`Un ángulo obtuso mide más de $90°$.`, r`An obtuse angle is larger than $90°$.`)] }),
        zahl(t(r`Fatma schiebt die Tür um $70°$ weiter auf. Wie weit ist sie jetzt offen?`, r`Fatma abre la puerta $70°$ más. ¿Cuánto está abierta ahora?`, r`Fatma pushes the door open by another $70°$. How far is it open now?`), 105, () => 35 + 70, { einheit: '°', fallen: [[70, t('Die Tür war vorher schon ein Stück offen.', 'La puerta ya estaba un poco abierta.', 'The door was already open a little.'), () => 70]] }),
        zahl(t('Um wie viel Grad kann sie die Tür noch weiter drehen, bis sie an der Wand liegt?', '¿Cuántos grados más puede girarla hasta que toque la pared?', 'By how many more degrees can she turn it until it lies against the wall?'), 75, () => 180 - 105, { einheit: '°', fallen: [[145, t(r`Das war am Anfang so, vor den $70°$.`, r`Eso era al principio, antes de los $70°$.`, r`That was at the beginning, before the $70°$.`), () => 180 - 35]] }),
      ],
      tipp: t(r`Liegt die Tür an der Wand, hat sie sich um $180°$ gedreht.`, r`Cuando toca la pared, la puerta ha girado $180°$.`, r`When the door lies against the wall, it has turned by $180°$.`),
      schritte: [
        s(t('Die Art', 'El tipo', 'The type'), t(r`$35°$ ist kleiner als $90°$. Der Winkel ist spitz.`, r`$35°$ es menor que $90°$. El ángulo es agudo.`, r`$35°$ is smaller than $90°$. The angle is acute.`)),
        s(t('Weiter öffnen', 'Abrir más', 'Opening further'), r`$$35°+70°=105°$$`),
        s(t('Bis zur Wand', 'Hasta la pared', 'Up to the wall'), r`$$180°-105°=75°$$`),
      ] },
    { id: 'zwei-skalen', niveau: 1, punkte: 3, rechner: false,
      titel: t('Welche Zahl gilt?', '¿Qué número vale?', 'Which number counts?'),
      aufgabe: [t('Kian misst den gefärbten Winkel. Der Winkelmesser hat zwei Skalen. Der eine Schenkel liegt links auf der langen Kante.', 'Kian mide el ángulo pintado. El transportador tiene dos escalas. Un lado está sobre el borde largo, a la izquierda.', 'Kian measures the coloured angle. The protractor has two scales. One arm lies on the long edge, on the left.'),
        { figur: messer(130), alt: t('Ein Winkelmesser mit einer Skala außen und einer innen, die andersherum läuft. Der gefärbte Winkel geht vom linken Rand bis zu einem Strich, der außen bei 130 und innen bei 50 liegt.', 'Un transportador con una escala exterior y otra interior, que va al revés. El ángulo pintado va del borde izquierdo a una marca que está en 130 por fuera y en 50 por dentro.', 'A protractor with an outer scale and an inner scale that runs the other way round. The coloured angle goes from the left edge to a mark that is at 130 on the outside and 50 on the inside.') }],
      felder: [
        zahl(t('Wie groß ist der gefärbte Winkel?', '¿Cuánto mide el ángulo pintado?', 'How big is the coloured angle?'), 50, () => 180 - 130, { einheit: '°', fallen: [[130, t('Der gefärbte Winkel ist spitz. Nimm die andere Skala.', 'El ángulo pintado es agudo. Usa la otra escala.', 'The coloured angle is acute. Use the other scale.'), () => 130]] }),
        zahl(t(r`Wie viel Grad fehlen ihm bis zum rechten Winkel?`, r`¿Cuántos grados le faltan para ser un ángulo recto?`, r`How many degrees short of a right angle is it?`), 40, () => 90 - 50, { einheit: '°', fallen: [[130, t(r`Das fehlt bis $180°$. Ein rechter Winkel hat $90°$.`, r`Eso falta para $180°$. Un ángulo recto tiene $90°$.`, r`That is missing to reach $180°$. A right angle has $90°$.`), () => 180 - 50]] }),
        wahl(t('Welche Art hat der weiße Winkel rechts daneben?', '¿De qué tipo es el ángulo blanco de al lado, a la derecha?', 'What type is the white angle next to it on the right?'), [t('spitz', 'agudo', 'acute'), t('stumpf', 'obtuso', 'obtuse'), t('gestreckt', 'llano', 'straight')], 1, () => (130 < 90 ? 0 : 130 < 180 ? 1 : 2), { warum: [t('Er ist breiter als eine Heftecke.', 'Es más abierto que la esquina de un cuaderno.', 'It is wider than the corner of an exercise book.'), null, t(r`Beide Winkel zusammen sind gestreckt, nicht der weiße allein.`, r`Los dos juntos forman un llano, no el blanco solo.`, r`Both angles together are straight, not the white one alone.`)] }),
      ],
      tipp: t(r`Welche Skala beginnt links mit $0$?`, r`¿Qué escala empieza con $0$ a la izquierda?`, r`Which scale starts with $0$ on the left?`),
      schritte: [
        s(t('Die richtige Skala', 'La escala correcta', 'The right scale'), t(r`Links beginnt die innere Skala mit $0$. Der Strich liegt in der Mitte zwischen $40$ und $60$, also bei $50°$.`, r`A la izquierda empieza con $0$ la escala interior. La marca está en el medio entre $40$ y $60$, o sea, en $50°$.`, r`On the left the inner scale starts with $0$. The mark is halfway between $40$ and $60$, so at $50°$.`)),
        s(t('Bis zum rechten Winkel', 'Hasta el ángulo recto', 'Up to a right angle'), r`$$90°-50°=40°$$`),
        s(t('Der weiße Winkel', 'El ángulo blanco', 'The white angle'), r`$$180°-50°=130°$$`, t(r`$130°$ ist stumpf.`, r`$130°$ es obtuso.`, r`$130°$ is obtuse.`)),
      ] },
    { id: 'himmelsrichtungen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Drehungen auf der Windrose', 'Giros en la rosa de los vientos', 'Turns on the compass rose'),
      aufgabe: [t('Eine Wetterfahne dreht sich im Wind. Die Windrose zeigt acht Richtungen in gleichen Abständen.', 'Una veleta gira con el viento. La rosa de los vientos muestra ocho direcciones a distancias iguales.', 'A weather vane turns in the wind. The compass rose shows eight evenly spaced directions.'),
        { figur: ROSE, alt: t('Eine Windrose mit acht Richtungen. Im Uhrzeigersinn: Nord oben, Nordost, Ost, Südost, Süd, Südwest, West, Nordwest.', 'Una rosa de los vientos con ocho direcciones. En el sentido del reloj: norte arriba, noreste, este, sureste, sur, suroeste, oeste, noroeste.', 'A compass rose with eight directions. Clockwise: north at the top, north-east, east, south-east, south, south-west, west, north-west.') }],
      felder: [
        zahl(t('Wie groß ist der Winkel von einer Richtung zur nächsten?', '¿Cuánto mide el ángulo de una dirección a la siguiente?', 'How big is the angle from one direction to the next?'), 45, () => 360 / 8, { einheit: '°', fallen: [[90, t('Dazwischen liegt noch eine Richtung.', 'Entre medio hay otra dirección.', 'There is another direction in between.'), () => 360 / 4]] }),
        zahl(t('Die Fahne dreht sich im Uhrzeigersinn von Nord nach Südwest. Um wie viel Grad?', 'La veleta gira en el sentido del reloj de norte a suroeste. ¿Cuántos grados?', 'The vane turns clockwise from north to south-west. By how many degrees?'), 225, () => 5 * 45, { einheit: '°', fallen: [[135, t('Das ist der Weg gegen den Uhrzeigersinn.', 'Ese es el giro contra el sentido del reloj.', 'That is the way anticlockwise.'), () => 3 * 45]] }),
        wahl(t(r`Die Fahne zeigt nach Südost. Sie dreht sich um $90°$ gegen den Uhrzeigersinn. Wohin zeigt sie dann?`, r`La veleta apunta al sureste. Gira $90°$ contra el sentido del reloj. ¿Hacia dónde apunta?`, r`The vane points south-east. It turns by $90°$ anticlockwise. Where does it point then?`), [t('Nordost', 'noreste', 'north-east'), t('Südwest', 'suroeste', 'south-west'), t('Ost', 'este', 'east')], 0, () => [1, 5, 2].indexOf(3 - 90 / 45), { warum: [null, t('Das wäre im Uhrzeigersinn.', 'Eso sería en el sentido del reloj.', 'That would be clockwise.'), t(r`Das sind nur $45°$.`, r`Eso son solo $45°$.`, r`That is only $45°$.`)] }),
      ],
      tipp: t(r`Eine ganze Drehung hat $360°$. Teile sie in acht gleiche Stücke.`, r`Una vuelta entera tiene $360°$. Divídela en ocho partes iguales.`, r`A full turn has $360°$. Split it into eight equal parts.`),
      schritte: [
        s(t('Ein Schritt', 'Un paso', 'One step'), r`$$360°\geteilt8=45°$$`),
        s(t('Von Nord nach Südwest', 'De norte a suroeste', 'From north to south-west'), t(r`Das sind im Uhrzeigersinn $5$ Schritte.`, r`Son $5$ pasos en el sentido del reloj.`, r`That is $5$ steps clockwise.`), r`$$5\mal45°=225°$$`),
        s(t('Zurückdrehen', 'Girar al revés', 'Turning back'), t(r`$90°$ sind $2$ Schritte. Von Südost über Ost nach Nordost.`, r`$90°$ son $2$ pasos. Del sureste, pasando por el este, al noreste.`, r`$90°$ is $2$ steps. From south-east past east to north-east.`)),
      ] },
    { id: 'papierecke', niveau: 2, punkte: 4, rechner: false,
      titel: t('Winkel falten', 'Doblar ángulos', 'Folding angles'),
      aufgabe: [t(r`Mit der Ecke $E$ eines Blatts kannst du Winkel ohne Geodreieck herstellen. Falte die Ecke so, dass die beiden Ränder aufeinanderliegen. Falte sie dann noch einmal genauso. Klapp alles wieder auf.`, r`Con la esquina $E$ de una hoja puedes formar ángulos sin transportador. Dobla la esquina de modo que los dos bordes queden uno sobre otro. Dóblala otra vez igual. Luego abre todo.`, r`With the corner $E$ of a sheet of paper you can make angles without a protractor. Fold the corner so that the two edges lie on top of each other. Fold it once more in the same way. Then open it all up.`),
        { figur: ECKE, alt: t('Ein rechteckiges Blatt. Von der Ecke E links unten gehen zwei gestrichelte Faltlinien aus: eine genau in der Mitte des rechten Winkels, eine in der Mitte zwischen ihr und dem unteren Rand.', 'Una hoja rectangular. De la esquina E, abajo a la izquierda, salen dos dobleces punteados: uno justo en la mitad del ángulo recto y otro en la mitad entre ese y el borde inferior.', 'A rectangular sheet. Two dashed fold lines start at the corner E at the bottom left: one exactly in the middle of the right angle, one halfway between it and the bottom edge.') }],
      felder: [
        zahl(t('Welchen Winkel hat die Ecke nach dem ersten Falten?', '¿Cuánto mide la esquina después del primer doblez?', 'What angle does the corner have after the first fold?'), 45, () => 90 / 2, { einheit: '°', fallen: [[90, t('So groß war die Ecke vorher.', 'Eso medía la esquina antes.', 'That was the corner before folding.'), () => 90]] }),
        zahl(t('Und nach dem zweiten Falten?', '¿Y después del segundo doblez?', 'And after the second fold?'), 22.5, () => 90 / 4, { einheit: '°', fallen: [[30, t('Zweimal halbieren gibt vier gleiche Teile, nicht drei.', 'Partir dos veces por la mitad da cuatro partes iguales, no tres.', 'Halving twice gives four equal parts, not three.'), () => 90 / 3]] }),
        zahl(t('Wie groß ist der Winkel zwischen der unteren Faltlinie und dem linken Rand?', '¿Cuánto mide el ángulo entre el doblez de abajo y el borde izquierdo?', 'How big is the angle between the lower fold line and the left edge?'), 67.5, () => 90 - 22.5, { einheit: '°', fallen: [[45, t('Das ist der Winkel bis zur oberen Faltlinie oder von dort zum Rand.', 'Ese es el ángulo hasta el doblez de arriba, o de ahí al borde.', 'That is the angle up to the upper fold line, or from there to the edge.'), () => 90 - 45]] }),
      ],
      tipp: t('Jedes Falten halbiert den Winkel.', 'Cada doblez parte el ángulo por la mitad.', 'Each fold halves the angle.'),
      schritte: [
        s(t('Erstes Falten', 'Primer doblez', 'First fold'), r`$$90°\geteilt2=45°$$`),
        s(t('Zweites Falten', 'Segundo doblez', 'Second fold'), r`$$45°\geteilt2=22.5°$$`),
        s(t('Bis zum linken Rand', 'Hasta el borde izquierdo', 'Up to the left edge'), r`$$90°-22.5°=67.5°$$`),
      ] },
    { id: 'zeltdach', niveau: 2, punkte: 4, rechner: false,
      titel: t('Ein schiefes Zeltdach', 'Un toldo inclinado', 'A lopsided tent'),
      aufgabe: [t(r`Zeichne die Skizze genau in dein Heft: Zuerst $\overline{AB}$ mit $8$ cm. Bei $A$ kommt ein Winkel von $35°$ dazu, bei $B$ einer von $55°$. Die beiden Schenkel treffen sich in $C$. Miss dann nach.`, r`Dibuja el boceto con exactitud en tu cuaderno: primero $\overline{AB}$ de $8$ cm. En $A$ va un ángulo de $35°$ y en $B$ uno de $55°$. Los dos lados se encuentran en $C$. Después mide.`, r`Draw the sketch accurately in your exercise book: first $\overline{AB}$ with $8$ cm. Add an angle of $35°$ at $A$ and one of $55°$ at $B$. The two arms meet at $C$. Then measure.`),
        { figur: ZELT, alt: t('Skizze eines Dreiecks ABC. Die Seite AB unten ist 8 cm lang, der Winkel bei A hat 35°, der bei B 55°.', 'Boceto de un triángulo ABC. El lado AB, abajo, mide 8 cm; el ángulo en A mide 35° y el de B, 55°.', 'Sketch of a triangle ABC. The side AB at the bottom is 8 cm long, the angle at A is 35°, the one at B is 55°.') }],
      felder: [
        zahl(t(r`Wie groß ist der Winkel bei $C$?`, r`¿Cuánto mide el ángulo en $C$?`, r`How big is the angle at $C$?`), 90, () => 180 - 35 - 55, { einheit: '°', tol: 2 }),
        wahl(t('Welche Winkelart ist das?', '¿Qué tipo de ángulo es?', 'Which type of angle is it?'), [t('spitz', 'agudo', 'acute'), t('recht', 'recto', 'right'), t('stumpf', 'obtuso', 'obtuse')], 1, () => { const w = 180 - 35 - 55; return w < 90 ? 0 : w === 90 ? 1 : 2; }, { warum: [t('Leg eine Heftecke an. Sie passt genau.', 'Pon encima la esquina de un cuaderno. Encaja justo.', 'Put the corner of an exercise book against it. It fits exactly.'), null, t('Leg eine Heftecke an. Sie passt genau.', 'Pon encima la esquina de un cuaderno. Encaja justo.', 'Put the corner of an exercise book against it. It fits exactly.')] }),
        zahl(t(r`Wie viele Zentimeter lang ist $\overline{BC}$? Miss auf eine Stelle nach dem Komma.`, r`¿Cuántos centímetros mide $\overline{BC}$? Mide con un decimal.`, r`How many centimetres long is $\overline{BC}$? Measure to one decimal place.`), 4.6, () => 8 * Math.sin((35 * Math.PI) / 180), { einheit: 'cm', tol: 0.2, fallen: [[6.6, t(r`Das ist $\overline{AC}$, die längere Dachseite.`, r`Ese es $\overline{AC}$, el lado más largo del techo.`, r`That is $\overline{AC}$, the longer side of the roof.`), () => 8 * Math.cos((35 * Math.PI) / 180)]] }),
      ],
      tipp: t('Zeichne die Schenkel lang genug, damit sie sich treffen.', 'Dibuja los lados bastante largos para que se crucen.', 'Draw the arms long enough so that they meet.'),
      schritte: [
        s(t('Zeichnen', 'Dibujar', 'Draw'), t(r`Leg den Nullpunkt erst auf $A$ und trag $35°$ ab, dann auf $B$ und trag $55°$ ab.`, r`Pon el cero primero en $A$ y marca $35°$; luego en $B$ y marca $55°$.`, r`Put the zero point on $A$ first and mark $35°$, then on $B$ and mark $55°$.`)),
        s(t(r`Winkel bei $C$`, r`El ángulo en $C$`, r`Angle at $C$`), t(r`Du misst $90°$. Das ist ein rechter Winkel.`, r`Mides $90°$. Es un ángulo recto.`, r`You measure $90°$. That is a right angle.`)),
        s(t('Die kurze Dachseite', 'El lado corto del techo', 'The short side of the roof'), t(r`$\overline{BC}$ ist ungefähr $4.6$ cm lang.`, r`$\overline{BC}$ mide unos $4.6$ cm.`, r`$\overline{BC}$ is about $4.6$ cm long.`)),
      ] },
    { id: 'eiskunstlauf', niveau: 3, punkte: 5, rechner: false,
      titel: t('Drehungen auf dem Eis', 'Giros sobre el hielo', 'Turns on the ice'),
      aufgabe: [t(r`Amira übt Eiskunstlauf. Sie schaut nach Norden und dreht sich nach rechts. Bei jedem Schwung dreht sie sich um $150°$ weiter.`, r`Amira practica patinaje artístico. Mira al norte y gira hacia la derecha. Con cada impulso gira $150°$ más.`, r`Amira is practising figure skating. She faces north and turns to the right. With each push she turns another $150°$.`)],
      felder: [
        zahl(t(r`Um wie viel Grad hat sie sich nach $3$ Schwüngen gedreht?`, r`¿Cuántos grados ha girado después de $3$ impulsos?`, r`By how many degrees has she turned after $3$ pushes?`), 450, () => 3 * 150, { einheit: '°' }),
        wahl(t('In welche Richtung schaut sie dann?', '¿Hacia dónde mira entonces?', 'Which direction is she facing then?'), [t('Süden', 'sur', 'south'), t('Westen', 'oeste', 'west'), t('Osten', 'este', 'east')], 2, () => [180, 270, 90].indexOf(450 % 360), { warum: [t(r`Dafür müsste sie sich noch einmal um $90°$ drehen.`, r`Para eso tendría que girar otros $90°$.`, r`For that she would have to turn another $90°$.`), t('Westen wäre links von Norden. Sie dreht nach rechts.', 'El oeste está a la izquierda del norte. Ella gira a la derecha.', 'West would be to the left of north. She turns right.'), null] }),
        zahl(t('Nach wie vielen Schwüngen schaut sie zum ersten Mal wieder genau nach Norden?', '¿Después de cuántos impulsos vuelve a mirar por primera vez justo al norte?', 'After how many pushes does she face exactly north again for the first time?'), 12, () => { let n = 1; while ((n * 150) % 360) n++; return n; }, { fallen: [[5, t(r`$5$ ganze Drehungen sind es. Gefragt sind die Schwünge.`, r`Son $5$ vueltas enteras. Se preguntan los impulsos.`, r`It is $5$ full turns. The question asks for the pushes.`), () => (12 * 150) / 360]] }),
      ],
      tipp: t(r`Nach $360°$ schaut sie wieder in dieselbe Richtung. Was bleibt übrig?`, r`Después de $360°$ mira otra vez hacia el mismo lado. ¿Cuánto sobra?`, r`After $360°$ she faces the same way again. What is left over?`),
      schritte: [
        s(t('Drei Schwünge', 'Tres impulsos', 'Three pushes'), r`$$3\mal150°=450°$$`),
        s(t('Die Richtung', 'La dirección', 'The direction'), r`$$450°-360°=90°$$`, t(r`Eine Vierteldrehung nach rechts von Norden aus: Sie schaut nach Osten.`, r`Un cuarto de vuelta a la derecha desde el norte: mira al este.`, r`A quarter turn to the right from north: she faces east.`)),
        s(t('Wieder nach Norden', 'Otra vez al norte', 'North again'), t(r`Alle $3$ Schwünge kommt eine Vierteldrehung dazu. Nach $4\mal3=12$ Schwüngen sind es vier Vierteldrehungen, also schaut sie wieder nach Norden. Prüfe auch die Schwünge dazwischen: Keiner endet im Norden.`, r`Cada $3$ impulsos se suma un cuarto de vuelta. Después de $4\mal3=12$ impulsos son cuatro cuartos y mira otra vez al norte. Revisa también los impulsos de en medio: ninguno termina en el norte.`, r`Every $3$ pushes add a quarter turn. After $4\mal3=12$ pushes that is four quarter turns, so she faces north again. Check the pushes in between too: none of them ends facing north.`)),
      ] },
  ],
};
