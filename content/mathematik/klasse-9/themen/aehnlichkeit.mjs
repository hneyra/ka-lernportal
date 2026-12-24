import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

/** Flächeninhalt eines Dreiecks aus seinen Seiten (Heron) */
const heron = (a, b, c) => { const u = (a + b + c) / 2; return Math.sqrt(u * (u - a) * (u - b) * (u - c)); };
/** Schnittpunkt der Geraden durch A, B mit der Geraden durch C, D */
const schnitt = ([ax, ay], [bx, by], [cx, cy], [dx, dy]) => { const n = (bx - ax) * (dy - cy) - (by - ay) * (dx - cx), k = ((cx - ax) * (dy - cy) - (cy - ay) * (dx - cx)) / n; return [ax + k * (bx - ax), ay + k * (by - ay)]; };
const weit = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

// X-Figur: Dreieck Z, A', A aus den drei bekannten Seiten 2.5, 2 und 3 (Faktor 1.8); dann die Parallele durch B
const A1 = [2.5, 0], A0 = (() => { const x = (3 ** 2 + 2.5 ** 2 - 2 ** 2) / 5; return [x, Math.sqrt(9 - x * x)]; })();
const B0 = [-1.8 * A0[0], -1.8 * A0[1]], B1 = schnitt([0, 0], [1, 0], B0, [B0[0] + A1[0] - A0[0], B0[1] + A1[1] - A0[1]]);
/** Daumensprung: Blick vom rechten Auge über den Daumen; Entfernung, in der die Blicklinien `quer` Meter auseinanderliegen */
const daumen = (arm, auge, quer) => (quer * arm) / auge;

export default {
  id: 'aehnlichkeit', reihe: 80, bereich: 'dreiecke', farbe: 'petrol', vorher: ['klasse-7/kongruente-dreiecke', 'quadratwurzeln'],
  slug: t('aehnlichkeit-und-strahlensatz', 'semejanza-y-teorema-de-tales', 'similarity-and-intercept-theorem'),
  titel: t('Ähnlichkeit und Strahlensätze', 'Semejanza y teorema de Tales', 'Similarity and the intercept theorem'),
  kurz: t(
    'Gleiche Form, andere Größe: Mit einem Faktor rechnest du Längen, Flächen und Rauminhalte um.',
    'Misma forma, otro tamaño: con un factor conviertes longitudes, áreas y volúmenes.',
    'Same shape, different size: one factor converts lengths, areas and volumes.',
  ),
  suche: t(
    'ähnliche Dreiecke Ähnlichkeitsfaktor Strahlensatz V-Figur X-Figur Maßstab Vergrößerung Verkleinerung Flächenfaktor Volumenfaktor zentrische Streckung',
    'triángulos semejantes razón de semejanza teorema de Tales rectas paralelas escala ampliación reducción homotecia razón de áreas volúmenes',
    'similar triangles scale factor intercept theorem parallel lines scale enlargement reduction area factor volume factor',
  ),
  merke: [
    { titel: t('Ähnliche Figuren', 'Figuras semejantes', 'Similar shapes'), text: [
      t(r`Zwei Figuren sind **ähnlich**, wenn eine die maßstäbliche Vergrößerung oder Verkleinerung der anderen ist. Alle Winkel bleiben gleich, alle Längen werden mit demselben **Faktor** $k$ multipliziert.`, r`Dos figuras son **semejantes** si una es la ampliación o la reducción a escala de la otra. Todos los ángulos se conservan y todas las longitudes se multiplican por el mismo **factor** $k$ (razón de semejanza).`, r`Two shapes are **similar** if one is a scaled-up or scaled-down copy of the other. All angles stay the same, and all lengths are multiplied by the same **factor** $k$.`),
      t('Bei Dreiecken reichen schon zwei gleiche Winkel. Dann sind sie sicher ähnlich.', 'En los triángulos basta con dos ángulos iguales para que sean semejantes.', 'For triangles, two equal angles are enough. Then they are certain to be similar.'),
    ] },
    { titel: t('Längen, Flächen, Rauminhalte', 'Longitudes, áreas y volúmenes', 'Lengths, areas, volumes'), text: [
      { tabelle: [
        [t('Größe', 'Magnitud', 'Quantity'), t('Faktor', 'Factor', 'Factor'), r`$k=3$`],
        [t('Länge', 'Longitud', 'Length'), r`$k$`, r`$3$`],
        [t('Fläche', 'Área', 'Area'), r`$k^2$`, r`$9$`],
        [t('Volumen', 'Volumen', 'Volume'), r`$k^3$`, r`$27$`],
      ] },
      t(r`Ein **Maßstab** $1:50$ heißt: In Wirklichkeit ist jede Länge $50$-mal so groß.`, r`Una **escala** $1:50$ significa que, en la realidad, cada longitud es $50$ veces mayor.`, r`A **scale** of $1:50$ means that in real life every length is $50$ times as large.`),
    ] },
    { titel: t('Die Strahlensätze', 'El teorema de Tales', 'The intercept theorem'), text: [
      t(r`Zwei Geraden schneiden sich in $Z$ und werden von zwei **parallelen** Geraden geschnitten. Dann sind die beiden Dreiecke ähnlich. Das gilt, wenn die Parallelen auf derselben Seite von $Z$ liegen (V-Figur), und auch, wenn $Z$ dazwischen liegt (X-Figur).`, r`Dos rectas se cortan en $Z$ y son cortadas por dos rectas **paralelas**. Entonces los dos triángulos son semejantes. Vale si las paralelas están del mismo lado de $Z$ (figura en V) y también si $Z$ queda entre ellas (figura en X). En alemán se llama «Strahlensatz».`, r`Two lines meet at $Z$ and are cut by two **parallel** lines. Then the two triangles are similar. This is true if the parallels are on the same side of $Z$ (V shape) and also if $Z$ is between them (X shape). In German it is called the “Strahlensatz”.`),
      { figur: { x: [-1.4, 11], y: [-2, 7.2], strecken: [{ von: [0, 0], nach: [5, 0], n: 'a' }, { von: [5, 0], nach: [8, 0] }, { von: [0, 0], nach: [2.925, 3.42], n: 'p', seite: -1 }, { von: [2.925, 3.42], nach: [4.68, 5.472] }, { von: [5, 0], nach: [2.925, 3.42], n: 'c', stil: 'sek' }, { von: [8, 0], nach: [4.68, 5.472], n: 'd', stil: 'sek' }, { von: [0, -1.1], nach: [8, -1.1], n: 'b', stil: 'grau' }], punkte: [{ p: [0, 0], n: 'Z', lage: 'l' }] },
        alt: t('V-Figur: Von Z gehen zwei Strahlen aus. Zwei Parallelen c und d schneiden sie. Auf dem unteren Strahl ist a der Abstand bis c und b der Abstand bis d. Auf dem oberen Strahl ist p der Abstand bis c.', 'Figura en V: de Z salen dos semirrectas, cortadas por dos paralelas c y d. En la de abajo, a es la distancia hasta c y b, la distancia hasta d. En la de arriba, p es la distancia hasta c.', 'V shape: two rays start at Z and are cut by two parallels c and d. On the lower ray, a is the distance to c and b the distance to d. On the upper ray, p is the distance to c.') },
      t(r`Mit $a$ und $b$ ab $Z$ gemessen und $q$ als ganzer Länge auf dem oberen Strahl gilt:`, r`Si $a$ y $b$ se miden desde $Z$ y $q$ es la longitud total en la semirrecta de arriba, se cumple:`, r`With $a$ and $b$ measured from $Z$ and $q$ as the whole length on the upper ray:`),
      r`$$\frac{b}{a}=\frac{q}{p}=\frac{d}{c}=k$$`,
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`In der V-Figur oben ist $a=5$ cm, $b=8$ cm, $c=4$ cm und $p=4.5$ cm. Wie lang ist $d$? Wie lang ist die ganze obere Strecke $q$?`, r`En la figura en V de arriba, $a=5$ cm, $b=8$ cm, $c=4$ cm y $p=4.5$ cm. ¿Cuánto mide $d$? ¿Cuánto mide todo el segmento de arriba, $q$?`, r`In the V shape above, $a=5$ cm, $b=8$ cm, $c=4$ cm and $p=4.5$ cm. How long is $d$? How long is the whole upper line $q$?`)],
    schritte: [
      s(t('Faktor', 'Factor', 'Factor'), t(r`$a$ und $b$ liegen auf demselben Strahl und beginnen beide bei $Z$:`, r`$a$ y $b$ están en la misma semirrecta y empiezan en $Z$:`, r`$a$ and $b$ are on the same ray and both start at $Z$:`), r`$$k=\frac85=1.6$$`),
      s(t('Parallele', 'Paralela', 'Parallel'), r`$$d=1.6\mal4=6.4$$`),
      s(t('Oberer Strahl', 'Semirrecta de arriba', 'Upper ray'), r`$$q=1.6\mal4.5=7.2$$`),
    ],
    antwort: t(r`$d=6.4$ cm und $q=7.2$ cm.`, r`$d=6.4$ cm y $q=7.2$ cm.`, r`$d=6.4$ cm and $q=7.2$ cm.`),
  },
  fehler: [
    { titel: t(r`Nicht ab $Z$ gemessen`, r`No medir desde $Z$`, r`Not measuring from $Z$`), text: [t(r`Zur Parallelen $d$ gehört die ganze Strecke von $Z$ aus, nicht nur das Stück zwischen den Parallelen.`, r`A la paralela $d$ le corresponde todo el segmento desde $Z$, no solo el trozo entre las paralelas.`, r`The parallel $d$ goes with the whole length from $Z$, not just with the piece between the parallels.`)] },
    { titel: t(r`Flächen nur mit $k$ umrechnen`, r`Convertir áreas solo con $k$`, r`Converting areas with $k$ only`), text: [t(r`Doppelte Seiten bedeuten vierfache Fläche. Eine Fläche wächst in zwei Richtungen, deshalb $k^2$.`, r`Con lados dobles, el área se multiplica por cuatro. Un área crece en dos direcciones: por eso $k^2$.`, r`Twice the sides means four times the area. An area grows in two directions, so you need $k^2$.`)] },
    { titel: t('Seiten falsch zuordnen', 'Emparejar mal los lados', 'Matching the wrong sides'), text: [t('Vergleiche immer die kürzeste mit der kürzesten und die längste mit der längsten Seite.', 'Compara siempre el lado más corto con el más corto y el más largo con el más largo.', 'Always compare the shortest side with the shortest and the longest with the longest.')] },
  ],
  aufgaben: [
    { id: 'faktor-finden', niveau: 1, punkte: 4, rechner: false,
      titel: t('Den Faktor finden', 'Encontrar el factor', 'Finding the factor'),
      aufgabe: [t(r`Ein Dreieck hat die Seiten $4$ cm, $6$ cm und $9$ cm. Ein ähnliches Dreieck hat als längste Seite $13.5$ cm.`, r`Un triángulo tiene lados de $4$ cm, $6$ cm y $9$ cm. En un triángulo semejante, el lado más largo mide $13.5$ cm.`, r`A triangle has sides of $4$ cm, $6$ cm and $9$ cm. The longest side of a similar triangle is $13.5$ cm.`)],
      felder: [
        zahl(t(r`Faktor $k$ vom kleinen zum großen Dreieck`, r`Factor $k$ del triángulo pequeño al grande`, r`Factor $k$ from the small to the large triangle`), 1.5, () => 13.5 / 9, { fallen: [[4.5, t('Gesucht ist der Faktor, nicht der Unterschied.', 'Se busca el factor, no la diferencia.', 'You need the factor, not the difference.'), () => 13.5 - 9]] }),
        zahl(t('Kürzeste Seite des großen Dreiecks', 'Lado más corto del triángulo grande', 'Shortest side of the large triangle'), 6, () => (4 * 13.5) / 9, { einheit: 'cm', fallen: [[8.5, t('Ähnlich heißt malnehmen, nicht überall gleich viel addieren.', 'En la semejanza se multiplica, no se suma lo mismo a cada lado.', 'Similar means multiplying, not adding the same amount everywhere.'), () => 4 + 4.5]] }),
        zahl(t('Wievielmal so groß ist der Flächeninhalt?', '¿Cuántas veces mayor es el área?', 'How many times as large is the area?'), 2.25, () => heron(6, 9, 13.5) / heron(4, 6, 9), { fallen: [[1.5, t(r`Das ist der Faktor für Längen. Für Flächen brauchst du $k^2$.`, r`Ese es el factor de las longitudes. Para áreas necesitas $k^2$.`, r`That is the factor for lengths. For areas you need $k^2$.`)], [3, t(r`$k^2$ ist $1.5\mal1.5$, nicht $1.5\mal2$.`, r`$k^2$ es $1.5\mal1.5$, no $1.5\mal2$.`, r`$k^2$ is $1.5\mal1.5$, not $1.5\mal2$.`), () => 1.5 * 2]] }),
      ],
      tipp: t(r`Die längsten Seiten gehören zusammen: $9$ cm und $13.5$ cm.`, r`Los lados más largos se corresponden: $9$ cm y $13.5$ cm.`, r`The longest sides belong together: $9$ cm and $13.5$ cm.`),
      schritte: [
        s(t('Faktor', 'Factor', 'Factor'), r`$$k=\frac{13.5}{9}=1.5$$`),
        s(t('Seiten', 'Lados', 'Sides'), r`$$1.5\mal4=6\qquad1.5\mal6=9$$`),
        s(t('Fläche', 'Área', 'Area'), r`$$k^2=1.5^2=2.25$$`),
      ] },
    { id: 'x-figur', niveau: 2, punkte: 4, rechner: false,
      titel: t('Zwei Dreiecke, ein Treffpunkt', 'Dos triángulos y un punto común', 'Two triangles, one meeting point'),
      aufgabe: [t(r`$AB$ und $CD$ kreuzen sich in $Z$, und $AC$ ist parallel zu $BD$. Es ist $AZ=3$ cm, $CZ=2.5$ cm, $AC=2$ cm und $BZ=5.4$ cm.`, r`$AB$ y $CD$ se cruzan en $Z$, y $AC$ es paralelo a $BD$. Además, $AZ=3$ cm, $CZ=2.5$ cm, $AC=2$ cm y $BZ=5.4$ cm.`, r`$AB$ and $CD$ cross at $Z$, and $AC$ is parallel to $BD$. We know $AZ=3$ cm, $CZ=2.5$ cm, $AC=2$ cm and $BZ=5.4$ cm.`),
        { figur: { x: [-6.2, 3.6], y: [-4.5, 2.9], strecken: [{ von: A0, nach: [0, 0] }, { von: [0, 0], nach: B0 }, { von: A1, nach: [0, 0] }, { von: [0, 0], nach: B1 }, { von: A1, nach: A0, stil: 'sek' }, { von: B1, nach: B0, stil: 'sek' }], punkte: [{ p: A0, n: 'A', lage: 'o' }, { p: A1, n: 'C', lage: 'r' }, { p: B0, n: 'B', lage: 'u' }, { p: B1, n: 'D', lage: 'l' }, { p: [0, 0], n: 'Z', lage: 'lo' }] },
          alt: t('X-Figur: Die Geraden AB und CD kreuzen sich in Z. Rechts liegt das kleine Dreieck ACZ, links das große Dreieck BDZ.', 'Figura en X: las rectas AB y CD se cruzan en Z. A la derecha está el triángulo pequeño ACZ; a la izquierda, el grande BDZ.', 'X shape: the lines AB and CD cross at Z. The small triangle ACZ is on the right, the large triangle BDZ on the left.') }],
      felder: [
        zahl(t(r`Länge von $BD$`, r`Longitud de $BD$`, r`Length of $BD$`), 3.6, () => weit(B0, B1), { einheit: 'cm', fallen: [[1.11, t(r`$BD$ gehört zum größeren Dreieck und muss länger als $AC$ sein.`, r`$BD$ pertenece al triángulo grande y debe ser más largo que $AC$.`, r`$BD$ belongs to the larger triangle and must be longer than $AC$.`), () => 2 / 1.8], [4.4, t('Multipliziere mit dem Faktor, statt den Unterschied zu addieren.', 'Multiplica por el factor en lugar de sumar la diferencia.', 'Multiply by the factor instead of adding the difference.'), () => 2 + 2.4]] }),
        zahl(t(r`Länge von $DZ$`, r`Longitud de $DZ$`, r`Length of $DZ$`), 4.5, () => weit([0, 0], B1), { einheit: 'cm' }),
      ],
      tipp: t(r`$AZ$ und $BZ$ liegen auf derselben Geraden. Daraus bekommst du den Faktor.`, r`$AZ$ y $BZ$ están en la misma recta. De ahí sale el factor.`, r`$AZ$ and $BZ$ are on the same line. They give you the factor.`),
      schritte: [
        s(t('Faktor', 'Factor', 'Factor'), r`$$k=\frac{5.4}{3}=1.8$$`),
        s(t('Parallele', 'Paralela', 'Parallel'), t(r`$BD$ ist $1.8\mal2=3.6$ cm lang.`, r`$BD$ mide $1.8\mal2=3.6$ cm.`, r`$BD$ is $1.8\mal2=3.6$ cm long.`)),
        s(t('Andere Gerade', 'La otra recta', 'The other line'), t(r`$C$ und $D$ liegen auf der zweiten Geraden. $DZ$ ist $1.8\mal2.5=4.5$ cm lang.`, r`$C$ y $D$ están en la segunda recta. $DZ$ mide $1.8\mal2.5=4.5$ cm.`, r`$C$ and $D$ are on the second line. $DZ$ is $1.8\mal2.5=4.5$ cm long.`)),
      ] },
    { id: 'puppenhaus', niveau: 2, punkte: 4, rechner: true,
      titel: t('Vom Puppenhaus zum echten Haus', 'De la casa de muñecas a la real', "From the doll's house to the real one"),
      aufgabe: [t(r`Ein Puppenhaus ist im Maßstab $1:20$ gebaut. Alles soll in Wirklichkeit genauso aussehen, nur größer.`, r`Una casa de muñecas está hecha a escala $1:20$. En la realidad todo debe verse igual, solo que más grande.`, r`A doll's house is built to a scale of $1:20$. In real life, everything should look the same, only larger.`)],
      felder: [
        zahl(t(r`Die Tür ist $10.5$ cm hoch. Wie viele Meter sind das in Wirklichkeit?`, r`La puerta mide $10.5$ cm de alto. ¿Cuántos metros son en la realidad?`, r`The door is $10.5$ cm high. How many metres is that in real life?`), 2.1, () => (10.5 * 20) / 100, { einheit: 'm', fallen: [[210, t('Das sind Zentimeter.', 'Eso son centímetros.', 'Those are centimetres.'), () => 10.5 * 20]] }),
        zahl(t(r`Der Küchenboden hat $300$ cm². Wie viele Quadratmeter sind das in Wirklichkeit?`, r`El suelo de la cocina tiene $300$ cm². ¿Cuántos metros cuadrados son en la realidad?`, r`The kitchen floor is $300$ cm². How many square metres is that in real life?`), 12, () => { const a = 15, b = 20; return ((a * 20) / 100) * ((b * 20) / 100); }, { einheit: 'm²', fallen: [[0.6, t(r`Bei Flächen musst du mit $20^2=400$ multiplizieren.`, r`En las áreas hay que multiplicar por $20^2=400$.`, r`For areas you have to multiply by $20^2=400$.`), () => (300 * 20) / 10000]] }),
        zahl(t(r`Ein Zimmer fasst $4$ dm³. Wie viele Kubikmeter sind das in Wirklichkeit?`, r`Un cuarto tiene $4$ dm³. ¿Cuántos metros cúbicos son en la realidad?`, r`One room holds $4$ dm³. How many cubic metres is that in real life?`), 32, () => { const [a, b, c] = [2, 2, 1]; return ((a * 20) / 10) * ((b * 20) / 10) * ((c * 20) / 10); }, { einheit: 'm³', fallen: [[1.6, t(r`Beim Volumen ist der Faktor $20^3$, nicht $20^2$.`, r`En el volumen, el factor es $20^3$, no $20^2$.`, r`For volume the factor is $20^3$, not $20^2$.`), () => (4 * 400) / 1000]] }),
      ],
      tipp: t(r`Länge mal $20$, Fläche mal $20^2$, Volumen mal $20^3$. Rechne danach die Einheiten um.`, r`Longitud por $20$, área por $20^2$, volumen por $20^3$. Después convierte las unidades.`, r`Length times $20$, area times $20^2$, volume times $20^3$. Then convert the units.`),
      schritte: [
        s(t('Tür', 'Puerta', 'Door'), t(r`$10.5\mal20=210$ cm, also $2.1$ m.`, r`$10.5\mal20=210$ cm, es decir, $2.1$ m.`, r`$10.5\mal20=210$ cm, that is $2.1$ m.`)),
        s(t('Küche', 'Cocina', 'Kitchen'), r`$$300\mal20^2=300\mal400=120000$$`, t(r`Das sind cm². Ein Quadratmeter hat $10000$ cm², also sind es $12$ m².`, r`Son cm². Un metro cuadrado tiene $10000$ cm², así que son $12$ m².`, r`These are cm². One square metre has $10000$ cm², so it is $12$ m².`)),
        s(t('Zimmer', 'Cuarto', 'Room'), r`$$4\mal20^3=4\mal8000=32000$$`, t(r`Das sind dm³. Ein Kubikmeter hat $1000$ dm³, also sind es $32$ m³.`, r`Son dm³. Un metro cúbico tiene $1000$ dm³, así que son $32$ m³.`, r`These are dm³. One cubic metre has $1000$ dm³, so it is $32$ m³.`)),
      ] },
    { id: 'lochkamera', niveau: 2, punkte: 4, rechner: false,
      titel: t('Die Lochkamera', 'La cámara estenopeica', 'The pinhole camera'),
      aufgabe: [t(r`Eine Lochkamera ist eine dunkle Schachtel mit einem winzigen Loch. Das Licht einer $12$ cm hohen Kerze fällt durch das Loch auf die Rückwand. Dort steht ihr Bild auf dem Kopf. Die Kerze ist $40$ cm vom Loch entfernt, die Schachtel ist $15$ cm tief.`, r`Una cámara estenopeica es una caja oscura con un agujero diminuto. La luz de una vela de $12$ cm de altura entra por el agujero y llega a la pared del fondo. Allí se ve la imagen al revés. La vela está a $40$ cm del agujero y la caja tiene $15$ cm de profundidad.`, r`A pinhole camera is a dark box with a tiny hole. The light of a candle $12$ cm high goes through the hole to the back wall. There, the image is upside down. The candle is $40$ cm away from the hole, and the box is $15$ cm deep.`),
        { figur: { x: [-58, 24], y: [-13, 11], strecken: [{ von: [-40, 6], nach: [-40, -6], mass: 12, einheit: 'cm', stil: 'sek' }, { von: [-40, 6], nach: [15, -2.25] }, { von: [-40, -6], nach: [15, 2.25] }, { von: [-40, 0], nach: [0, 0], stil: 'hilf' }, { von: [0, 0], nach: [15, 0], stil: 'hilf' }, { von: [15, -2.25], nach: [15, 2.25], n: 'x', stil: 'sek' }, { von: [-40, -9], nach: [0, -9], mass: 40, einheit: 'cm', stil: 'grau' }, { von: [0, -9], nach: [15, -9], mass: 15, einheit: 'cm', stil: 'grau' }, { von: [0, 7.5], nach: [0, 0.4], stil: 'achse' }, { von: [0, -0.4], nach: [0, -7.5], stil: 'achse' }, { von: [0, 7.5], nach: [15, 7.5], stil: 'achse' }, { von: [15, 7.5], nach: [15, -7.5], stil: 'achse' }, { von: [15, -7.5], nach: [0, -7.5], stil: 'achse' }] },
          alt: t('Links die Kerze, 12 cm hoch, rechts die Schachtel. Zwei Lichtstrahlen kreuzen sich im Loch und treffen auf die Rückwand. Dort hat das Bild die Höhe x.', 'A la izquierda, la vela de 12 cm; a la derecha, la caja. Dos rayos de luz se cruzan en el agujero y llegan al fondo. Allí la imagen tiene altura x.', 'The candle, 12 cm high, is on the left and the box on the right. Two rays of light cross in the hole and reach the back wall, where the image has height x.') }],
      felder: [
        zahl(t(r`Wie hoch ist das Bild ($x$)?`, r`¿Qué altura tiene la imagen ($x$)?`, r`How high is the image ($x$)?`), 4.5, () => 2 * Math.abs(schnitt([-40, 6], [0, 0], [15, 0], [15, 1])[1]), { einheit: 'cm', fallen: [[32, t(r`Die Schachtel ist kürzer als der Abstand zur Kerze. Also ist auch das Bild kleiner als die Kerze.`, r`La caja mide menos que la distancia a la vela. Por eso la imagen es más pequeña que la vela.`, r`The box is shorter than the distance to the candle. So the image is smaller than the candle.`), () => (12 * 40) / 15]] }),
        zahl(t(r`In welcher Entfernung vom Loch muss die Kerze stehen, damit ihr Bild $6$ cm hoch ist?`, r`¿A qué distancia del agujero debe estar la vela para que su imagen mida $6$ cm de alto?`, r`How far from the hole must the candle be for its image to be $6$ cm high?`), 30, (m) => m.nullstellen((d) => (12 / d) * 15 - 6, 1, 200)[0], { einheit: 'cm', fallen: [[53.33, t('Für ein größeres Bild muss die Kerze näher heran.', 'Para una imagen más grande, la vela debe acercarse.', 'For a larger image, the candle has to be closer.'), () => (40 * 6) / 4.5]] }),
      ],
      tipp: t('Am Loch kreuzen sich die Lichtstrahlen: Das ist eine X-Figur.', 'Los rayos se cruzan en el agujero: es una figura en X.', 'The rays cross at the hole: this is an X shape.'),
      schritte: [
        s(t('Faktor', 'Factor', 'Factor'), r`$$k=\frac{15}{40}=0.375$$`),
        s(t('Bild', 'Imagen', 'Image'), r`$$x=0.375\mal12=4.5$$`),
        s(t('Größeres Bild', 'Imagen más grande', 'Larger image'), t(r`Das Bild ist halb so hoch wie die Kerze. Dann ist auch die Schachtel halb so tief wie die Entfernung:`, r`La imagen mide la mitad que la vela. Entonces la profundidad de la caja también es la mitad de la distancia:`, r`The image is half as high as the candle. So the depth of the box is also half the distance:`), r`$$2\mal15=30$$`),
      ] },
    { id: 'daumensprung', niveau: 3, punkte: 4, rechner: true,
      titel: t('Entfernungen mit dem Daumen schätzen', 'Estimar distancias con el pulgar', 'Estimating distances with your thumb'),
      aufgabe: [t(r`Strecke den Arm aus und schau mit einem Auge über den Daumen. Wechselst du das Auge, springt der Daumen vor dem Hintergrund zur Seite. Bei Emre ist der Daumen $60$ cm von den Augen entfernt, seine Augen haben $6$ cm Abstand. Vor einem Bauernhof springt der Daumen um $45$ m.`, r`Extiende el brazo y mira con un solo ojo por encima del pulgar. Si cambias de ojo, el pulgar salta hacia un lado respecto del fondo. Emre tiene el pulgar a $60$ cm de los ojos y sus ojos están separados $6$ cm. Delante de una granja, el pulgar salta $45$ m.`, r`Stretch out your arm and look past your thumb with one eye. When you switch eyes, the thumb jumps sideways against the background. Emre's thumb is $60$ cm from his eyes, and his eyes are $6$ cm apart. In front of a farm, the thumb jumps by $45$ m.`)],
      felder: [
        zahl(t('Wie weit ist der Bauernhof vom Daumen entfernt?', '¿A qué distancia del pulgar está la granja?', 'How far is the farm from the thumb?'), 450, () => { const k = 45 / 0.06; return k * 0.6; }, { einheit: 'm', fallen: [[4.5, t(r`Die Entfernung ist $10$-mal so groß wie der Sprung, nicht ein Zehntel davon.`, r`La distancia es $10$ veces el salto, no la décima parte.`, r`The distance is $10$ times the jump, not a tenth of it.`), () => 45 / 10]] }),
        zahl(t(r`Seine kleine Schwester hat auch $6$ cm Augenabstand, aber ihr Daumen ist nur $54$ cm entfernt. Wie weit ist ein Ziel vom Daumen weg, wenn er bei ihr um $45$ m springt?`, r`Su hermana pequeña también tiene los ojos separados $6$ cm, pero su pulgar está a solo $54$ cm. ¿A qué distancia del pulgar está un objeto si a ella le salta $45$ m?`, r`His little sister's eyes are also $6$ cm apart, but her thumb is only $54$ cm away. How far from the thumb is an object if her thumb jumps by $45$ m?`), 405, () => daumen(0.54, 0.06, 45), { einheit: 'm' }),
        wahl(t('Welche Figur steckt dahinter?', '¿Qué figura hay detrás?', 'Which shape is behind this?'), [t(r`X-Figur mit $Z$ am Daumen`, r`Figura en X con $Z$ en el pulgar`, r`X shape with $Z$ at the thumb`), t(r`V-Figur mit $Z$ am Auge`, r`Figura en V con $Z$ en el ojo`, r`V shape with $Z$ at the eye`), t('ein rechtwinkliges Dreieck', 'un triángulo rectángulo', 'a right-angled triangle')], 0, 'begriff',
          { warum: [null, t('Es sind zwei Augen. Wo kreuzen sich die beiden Blicklinien?', 'Son dos ojos. ¿Dónde se cruzan las dos líneas de visión?', 'There are two eyes. Where do the two lines of sight cross?'), t('Ein rechter Winkel wird hier nicht gebraucht.', 'Aquí no hace falta ningún ángulo recto.', 'You do not need a right angle here.')] }),
      ],
      tipp: t('Zeichne von oben: beide Augen, den Daumen und die beiden Blicklinien bis zum Hof.', 'Dibuja la situación desde arriba: los dos ojos, el pulgar y las dos líneas de visión hasta la granja.', 'Draw the view from above: both eyes, the thumb and the two lines of sight to the farm.'),
      schritte: [
        s(t('X-Figur', 'Figura en X', 'X shape'), t(r`Die Blicklinien kreuzen sich am Daumen. Der Augenabstand und der Sprung sind die parallelen Seiten.`, r`Las líneas de visión se cruzan en el pulgar. La separación de los ojos y el salto son los lados paralelos.`, r`The lines of sight cross at the thumb. The distance between the eyes and the jump are the parallel sides.`)),
        s(t('Emre', 'Emre', 'Emre'), t(r`Der Arm ist $60\geteilt6=10$-mal so lang wie der Augenabstand. Also ist auch die Entfernung $10$-mal so groß wie der Sprung:`, r`El brazo mide $60\geteilt6=10$ veces la separación de los ojos. Por eso la distancia también es $10$ veces el salto:`, r`The arm is $60\geteilt6=10$ times as long as the distance between the eyes. So the distance is also $10$ times the jump:`), r`$$10\mal45=450$$`),
        s(t('Schwester', 'Hermana', 'Sister'), r`$$54\geteilt6=9\qquad9\mal45=405$$`),
      ] },
    { id: 'wimpel', niveau: 3, punkte: 4, rechner: true,
      titel: t('Ein Wimpel in zwei Farben', 'Un banderín de dos colores', 'A two-coloured pennant'),
      aufgabe: [t(r`Ein dreieckiger Wimpel ist $40$ cm lang. Ein Schnitt parallel zur kurzen Seite teilt ihn in eine rote Spitze und einen weißen Rest. $x$ ist die Länge der roten Spitze.`, r`Un banderín triangular mide $40$ cm de largo. Un corte paralelo al lado corto lo divide en una punta roja y un resto blanco. $x$ es la longitud de la punta roja.`, r`A triangular pennant is $40$ cm long. A cut parallel to the short side divides it into a red tip and a white remainder. $x$ is the length of the red tip.`),
        { figur: { x: [-4, 46], y: [-15, 12], flaechen: [{ ecken: [[40, 0], [12, 7], [12, -7]], stil: 'sek' }], strecken: [{ von: [0, 10], nach: [0, -10] }, { von: [0, -10], nach: [40, 0] }, { von: [40, 0], nach: [0, 10] }, { von: [12, 7], nach: [12, -7], stil: 'sek' }, { von: [12, 0], nach: [40, 0], n: 'x', stil: 'hilf', seite: -1 }, { von: [0, -12], nach: [40, -12], mass: 40, einheit: 'cm', stil: 'grau' }] },
          alt: t('Dreieckiger Wimpel, 40 cm lang, mit der Spitze rechts. Ein Schnitt parallel zur linken Seite trennt die gefärbte Spitze mit der Länge x ab.', 'Banderín triangular de 40 cm de largo con la punta a la derecha. Un corte paralelo al lado izquierdo separa la punta coloreada, de longitud x.', 'Triangular pennant, 40 cm long, pointing to the right. A cut parallel to the left side separates the coloured tip of length x.') }],
      felder: [
        zahl(t(r`Die rote Spitze ist halb so lang wie der ganze Wimpel. Wie viel Prozent der Fläche sind rot?`, r`La punta roja mide la mitad que todo el banderín. ¿Qué porcentaje del área es rojo?`, r`The red tip is half as long as the whole pennant. What percentage of the area is red?`), 25, () => { const br = 20; return (100 * ((br / 2) * 20)) / (br * 40); }, { prozent: true, einheit: '%', fallen: [[50, t('Die Spitze ist auch nur halb so breit.', 'La punta también mide solo la mitad de ancho.', 'The tip is only half as wide as well.')]] }),
        zahl(t(r`Rot und Weiß sollen gleich große Flächen haben. Wie groß ist $x$ (zwei Nachkommastellen)?`, r`El rojo y el blanco deben tener la misma área. ¿Cuánto mide $x$ (dos decimales)?`, r`Red and white are to have equal areas. How long is $x$ (two decimal places)?`), 28.28, (m) => m.nullstellen((x) => (x * ((20 * x) / 40)) / 2 - (20 * 40) / 4, 1, 40)[0], { tol: 0.006, einheit: 'cm', fallen: [[20, t(r`Dann wäre nur ein Viertel rot. Für die halbe Fläche ist $k^2=0.5$.`, r`Entonces solo un cuarto sería rojo. Para la mitad del área, $k^2=0.5$.`, r`Then only a quarter would be red. For half the area, $k^2=0.5$.`), () => 40 / 2]] }),
      ],
      tipp: t(r`Die Spitze und der ganze Wimpel sind ähnlich. Der Flächenfaktor ist $k^2$.`, r`La punta y el banderín entero son semejantes. El factor del área es $k^2$.`, r`The tip and the whole pennant are similar. The area factor is $k^2$.`),
      schritte: [
        s(t('Halbe Länge', 'La mitad del largo', 'Half the length'), r`$$k^2=0.5^2=0.25$$`, t(r`Rot sind $\pz{25}$ der Fläche.`, r`El $\pz{25}$ del área es rojo.`, r`$\pz{25}$ of the area is red.`)),
        s(t('Halbe Fläche', 'La mitad del área', 'Half the area'), r`$$k^2=0.5\RA k=\sqrt{0.5}$$`, r`$$x=40\mal\sqrt{0.5}\approx28.28$$`),
      ] },
  ],
};
