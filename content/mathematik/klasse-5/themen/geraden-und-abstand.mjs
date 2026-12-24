import { t, r, s, zahl, wahl, koordinaten } from '../../../helfer.mjs';

const st = (von, nach, stil) => ({ von, nach, stil });
/** Fünf Notenlinien mit einem Taktstrich */
const NOTEN = { x: [0, 10], y: [-0.7, 4.7], strecken: [...[0, 1, 2, 3, 4].map((y) => st([1, y], [9, y])), st([6, 0], [6, 4], 'sek')],
  texte: [...[1, 2, 3, 4, 5].map((n) => ({ p: [0.9, n - 1], n: String(n), lage: 'l' })), { p: [6, 4], n: 'a', lage: 'o' }] };
/** Gartentor aus zwei Pfosten, zwei Latten und einer schrägen Latte */
const TOR = { x: [-1.5, 8.5], y: [-0.8, 5.2], strecken: [st([0, 0], [0, 4.4]), st([7, 0], [7, 4.4]), st([-0.8, 0.9], [7.8, 0.9], 'sek'), st([-0.8, 3.5], [7.8, 3.5], 'sek'), st([0, 0.9], [7, 3.5], 'grau')],
  texte: [{ p: [0, 4.4], n: 'a', lage: 'o' }, { p: [7, 4.4], n: 'b', lage: 'o' }, { p: [-0.8, 0.9], n: 'c', lage: 'l' }, { p: [-0.8, 3.5], n: 'd', lage: 'l' }, { p: [3.4, 2.3], n: 'e', lage: 'lo' }] };
/** Bach g durch (0|0) und (8|6), Rastplatz P(1|7), drei Wege zum Ufer */
const P = [1, 7], UFER = [[0, 0], [4, 3], [8, 6]], weg = ([x, y]) => Math.hypot(x - P[0], y - P[1]);
const BACH = koordinaten(0, 9, 0, 8, { achsen: false, strecken: [st([0, 0], [9, 6.75], 'sek'), ...UFER.map((q) => st(P, q, 'hilf'))],
  punkte: [{ p: P, n: 'P', lage: 'lo', voll: true }], texte: [{ p: [0.15, 2.3], n: '1', lage: 'l' }, { p: [3.1, 4.25], n: '2', lage: 'r' }, { p: [6, 6.35], n: '3', lage: 'o' }, { p: [8.6, 6.4], n: 'g', lage: 'ru' }] });
/** Lagen für das Merken: parallel und senkrecht */
const LAGE = { x: [-0.3, 10.5], y: [-0.4, 3.6], strecken: [st([0, 0.4], [4, 1.9]), st([0, 1.7], [4, 3.2]), st([6, 0.6], [10, 2.1], 'sek'), st([7.0978, 3.1477], [8.1862, 0.245], 'sek')],
  winkel: [{ m: [7.8, 1.275], von: 20.556, bis: 110.556, recht: true }], texte: [{ p: [4, 1.9], n: 'g', lage: 'r' }, { p: [4, 3.2], n: 'h', lage: 'r' }, { p: [10, 2.1], n: 'k', lage: 'r' }, { p: [7.0978, 3.1477], n: 'm', lage: 'l' }] };
/** Größte Zahl der Schnittpunkte: jedes Paar, das nicht parallel ist */
const schnitte = (n, parallel = []) => { let z = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (!parallel.some(([a, b]) => a === i && b === j)) z++; return z; };

export default {
  id: 'geraden-und-abstand', reihe: 140, bereich: 'geometrie', farbe: 'indigo', vorher: [],
  slug: t('geraden-und-abstand', 'rectas-y-distancia', 'lines-and-distance'),
  titel: t('Geraden, Strecken und Abstand', 'Rectas, segmentos y distancia', 'Lines, segments and distance'),
  kurz: t(
    'Gerade, Strecke und Strahl unterscheiden, Parallelen und Senkrechte finden und den Abstand messen.',
    'Distinguir recta, segmento y semirrecta, hallar paralelas y perpendiculares y medir la distancia.',
    'Telling lines, segments and rays apart, finding parallels and perpendiculars, and measuring distance.',
  ),
  suche: t(
    'Gerade Strecke Strahl Halbgerade Punkt parallel Parallele senkrecht Senkrechte Abstand Lot rechter Winkel Geodreieck Schnittpunkt',
    'recta segmento semirrecta punto paralela perpendicular distancia ángulo recto escuadra punto de corte intersección',
    'line segment ray point parallel perpendicular distance right angle set square intersection',
  ),
  merke: [
    { titel: t('Strecke, Strahl, Gerade', 'Segmento, semirrecta, recta', 'Segment, ray, line'), text: [
      { tabelle: [[t('Name', 'Nombre', 'Name'), t('Enden', 'Extremos', 'Ends'), t('Denk an', 'Piensa en', 'Think of')],
        [t('Strecke', 'segmento', 'segment'), t('zwei', 'dos', 'two'), t('einen Stab', 'un palito', 'a stick')],
        [t('Strahl', 'semirrecta', 'ray'), t('eines', 'uno', 'one'), t('einen Laser ins All', 'un láser al espacio', 'a laser into space')],
        [t('Gerade', 'recta', 'line'), t('keines', 'ninguno', 'none'), t('eine Linie ohne Schluss', 'una línea sin fin', 'a line without end')]] },
      t('Nur eine Strecke kannst du messen. Von einer Geraden zeichnest du immer nur ein Stück.', 'Solo un segmento se puede medir. De una recta siempre dibujas solo un pedazo.', 'Only a segment can be measured. You always draw just a piece of a line.'),
    ] },
    { titel: t('Parallel und senkrecht', 'Paralelas y perpendiculares', 'Parallel and perpendicular'), text: [
      { figur: LAGE, alt: t('Links laufen die Geraden g und h nebeneinander her. Rechts kreuzen sich k und m im rechten Winkel.', 'A la izquierda, las rectas g y h avanzan una al lado de la otra. A la derecha, k y m se cruzan en ángulo recto.', 'On the left the lines g and h run side by side. On the right k and m cross at a right angle.') },
      t(r`**Parallel** ($g\parallel h$): Der Abstand ist überall gleich. **Senkrecht** ($k\perp m$): Sie kreuzen sich im rechten Winkel.`, r`**Paralelas** ($g\parallel h$): la distancia es igual en todas partes. **Perpendiculares** ($k\perp m$): se cruzan en ángulo recto.`, r`**Parallel** ($g\parallel h$): the distance is the same everywhere. **Perpendicular** ($k\perp m$): they cross at a right angle.`),
      t('Senkrecht heißt nicht „von oben nach unten“. Auch schräge Linien können senkrecht zueinander sein.', 'Perpendicular no significa «de arriba abajo». También dos líneas inclinadas pueden ser perpendiculares entre sí.', 'Perpendicular does not mean “straight up”. Slanting lines can be perpendicular to each other too.'),
    ] },
    { titel: t('Der Abstand', 'La distancia', 'Distance'), text: [
      t('Der Abstand eines Punktes von einer Geraden ist der **kürzeste** Weg. Er trifft die Gerade immer im rechten Winkel.', 'La distancia de un punto a una recta es el camino **más corto**. Siempre llega a la recta en ángulo recto.', 'The distance from a point to a line is the **shortest** path. It always meets the line at a right angle.'),
      t(r`So geht es: Leg die Mittellinie des Geodreiecks genau auf die Gerade. Schieb es, bis die lange Kante den Punkt berührt. Zeichne und miss.`, r`Se hace así: pon la línea central de la escuadra justo sobre la recta. Deslízala hasta que el borde largo toque el punto. Traza y mide.`, r`How to do it: place the centre line of the set square exactly on the line. Slide it until the long edge touches the point. Draw and measure.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Du siehst einen Hof von oben. Die Gerade $m$ ist eine Mauer, im Punkt $A$ steht ein Pfosten. Zeichne durch $A$ eine Parallele zur Mauer. Wie machst du das im Heft?`, r`Ves un patio desde arriba. La recta $m$ es un muro y en el punto $A$ hay un poste. Traza por $A$ una paralela al muro. ¿Cómo lo haces en el cuaderno?`, r`You see a yard from above. The line $m$ is a wall, and there is a post at the point $A$. Draw a line through $A$ that is parallel to the wall. How do you do it in your exercise book?`),
      { figur: { x: [-0.5, 9.5], y: [-0.4, 4.6], strecken: [st([0, 0.5], [9, 2]), st([0, 3], [9, 4.5], 'hilf')], punkte: [{ p: [3, 3.5], n: 'A', lage: 'o', voll: true }], texte: [{ p: [9, 1.9], n: 'm', lage: 'u' }] }, alt: t('Eine schräge Gerade m und darüber der Punkt A. Durch A geht gestrichelt eine Linie, die überall gleich weit von m entfernt ist.', 'Una recta inclinada m y, arriba, el punto A. Por A pasa una línea punteada que está siempre a la misma distancia de m.', 'A slanting line m with the point A above it. A dashed line goes through A and is the same distance from m everywhere.') }],
    schritte: [
      s(t('Abstand messen', 'Medir la distancia', 'Measure the distance'), t(r`Miss mit dem Geodreieck, wie weit $A$ von $m$ entfernt ist. Der Messweg steht senkrecht auf $m$.`, r`Mide con la escuadra a qué distancia está $A$ de $m$. El camino que mides es perpendicular a $m$.`, r`Use the set square to measure how far $A$ is from $m$. The line you measure along is perpendicular to $m$.`)),
      s(t('Zweiter Punkt', 'Segundo punto', 'Second point'), t(r`Markiere an einer anderen Stelle einen Punkt $B$ mit demselben Abstand, auf derselben Seite von $m$.`, r`Marca en otro lugar un punto $B$ a la misma distancia, del mismo lado de $m$.`, r`Somewhere else, mark a point $B$ with the same distance, on the same side of $m$.`)),
      s(t('Verbinden', 'Unir', 'Join'), t(r`Zeichne die Gerade durch $A$ und $B$. Sie ist parallel zu $m$.`, r`Traza la recta que pasa por $A$ y $B$. Es paralela a $m$.`, r`Draw the line through $A$ and $B$. It is parallel to $m$.`)),
    ],
    antwort: t('Zwei Punkte mit gleichem Abstand auf derselben Seite genügen für eine Parallele.', 'Bastan dos puntos a la misma distancia y del mismo lado para trazar una paralela.', 'Two points at the same distance on the same side are enough for a parallel.'),
  },
  fehler: [
    { titel: t('Schräg gemessen', 'Medir en diagonal', 'Measuring at a slant'), text: [t('Misst du schräg zur Geraden, ist der Weg zu lang. Prüfe immer den rechten Winkel.', 'Si mides en diagonal hacia la recta, el camino sale demasiado largo. Comprueba siempre el ángulo recto.', 'If you measure at a slant to the line, the path is too long. Always check the right angle.')] },
    { titel: t('„Die schneiden sich ja nicht“', '«Pero si no se cruzan»', '“But they do not cross”'), text: [t('Zwei Linien im Bild berühren sich nicht? Das heißt noch nicht, dass sie parallel sind. Verlängere sie in Gedanken: Geraden hören nicht auf.', '¿Dos líneas del dibujo no se tocan? Eso no quiere decir que sean paralelas. Alárgalas con la imaginación: las rectas no terminan.', 'Two lines in the picture do not touch? That does not mean they are parallel. Extend them in your mind: lines never stop.')] },
    { titel: t('Strecke und Gerade verwechselt', 'Confundir segmento y recta', 'Mixing up segment and line'), text: [t('Eine Strecke hat zwei Enden, zum Beispiel A und B. Die Gerade durch A und B geht auf beiden Seiten weiter.', 'Un segmento tiene dos extremos, por ejemplo A y B. La recta que pasa por A y B sigue por los dos lados.', 'A segment has two ends, for example A and B. The line through A and B goes on at both sides.')] },
  ],
  aufgaben: [
    { id: 'notenlinien', niveau: 1, punkte: 3, rechner: false,
      titel: t('Fünf Notenlinien', 'Cinco líneas para notas', 'A stave for music'),
      aufgabe: [t(r`Malik zeichnet Notenlinien. Eine Linie ist von der nächsten immer $2$ mm entfernt. Der Strich $a$ geht durch alle fünf Linien.`, r`Malik dibuja un pentagrama. De una línea a la siguiente hay siempre $2$ mm. La raya $a$ cruza las cinco líneas.`, r`Malik draws a stave for writing music. Each line is always $2$ mm from the next. The bar line $a$ goes through all five lines.`),
        { figur: NOTEN, alt: t('Fünf waagerechte Linien mit gleichem Abstand, von unten nach oben mit 1 bis 5 nummeriert. Ein Strich a geht im rechten Winkel hindurch.', 'Cinco líneas horizontales a igual distancia, numeradas de abajo arriba del 1 al 5. Una raya a las cruza en ángulo recto.', 'Five horizontal lines at equal distances, numbered 1 to 5 from bottom to top. A bar line a crosses them at a right angle.') }],
      felder: [
        wahl(t('Wie liegen die fünf Linien zueinander?', '¿Cómo están las cinco líneas entre sí?', 'How are the five lines related to each other?'), [t('senkrecht', 'perpendiculares', 'perpendicular'), t('parallel', 'paralelas', 'parallel'), t('sie schneiden sich', 'se cruzan', 'they cross')], 1, 'begriff', { warum: [t(r`Senkrecht zu den Linien ist nur der Strich $a$.`, r`Solo la raya $a$ es perpendicular a las líneas.`, r`Only the bar line $a$ is perpendicular to the lines.`), null, t('Der Abstand bleibt überall gleich. Sie treffen sich nie.', 'La distancia es siempre igual. Nunca se encuentran.', 'The distance stays the same everywhere. They never meet.')] }),
        zahl(t(r`Wie viele Millimeter ist Linie $1$ von Linie $5$ entfernt?`, r`¿Cuántos milímetros hay de la línea $1$ a la línea $5$?`, r`How many millimetres is line $1$ from line $5$?`), 8, () => (5 - 1) * 2, { einheit: 'mm', fallen: [[10, t('Es sind fünf Linien, aber nur vier Zwischenräume.', 'Son cinco líneas, pero solo cuatro espacios.', 'There are five lines but only four gaps.'), () => 5 * 2]] }),
        zahl(t(r`Wie viele rechte Winkel entstehen dort, wo $a$ die Linie $3$ kreuzt?`, r`¿Cuántos ángulos rectos hay donde $a$ cruza la línea $3$?`, r`How many right angles are there where $a$ crosses line $3$?`), 4, () => 360 / 90, { fallen: [[1, t('Schau rund um den Kreuzungspunkt, auf alle Seiten.', 'Mira todo alrededor del cruce.', 'Look all the way around the crossing point.'), () => 1], [2, t('Es gibt sie über und unter der Linie.', 'Los hay arriba y abajo de la línea.', 'They are above and below the line.'), () => 180 / 90]] }),
      ],
      tipp: t('Zähl die Zwischenräume, nicht die Linien.', 'Cuenta los espacios, no las líneas.', 'Count the gaps, not the lines.'),
      schritte: [
        s(t('Lage', 'Posición', 'Position'), t('Der Abstand ist überall gleich. Die Linien sind parallel.', 'La distancia es siempre igual. Las líneas son paralelas.', 'The distance is the same everywhere. The lines are parallel.')),
        s(t('Von unten bis oben', 'De abajo arriba', 'From bottom to top'), t(r`Dazwischen liegen $4$ Zwischenräume:`, r`Hay $4$ espacios:`, r`There are $4$ gaps:`), r`$$4\mal2=8$$`),
        s(t('Rechte Winkel', 'Ángulos rectos', 'Right angles'), t(r`Rund um den Kreuzungspunkt sind alle $4$ Winkel gleich groß, nämlich rechte.`, r`Alrededor del cruce, los $4$ ángulos son iguales: todos rectos.`, r`Around the crossing point all $4$ angles are the same: right angles.`)),
      ] },
    { id: 'gartentor', niveau: 1, punkte: 3, rechner: false,
      titel: t('Das Gartentor', 'El portón del jardín', 'The garden gate'),
      aufgabe: [t(r`Ein Tor hat zwei Pfosten $a$ und $b$, zwei Latten $c$ und $d$ und eine schräge Latte $e$. Die Pfosten sind parallel, und $c$ und $d$ sind genau senkrecht dazu.`, r`Un portón tiene dos postes $a$ y $b$, dos tablas $c$ y $d$ y una tabla inclinada $e$. Los postes son paralelos, y $c$ y $d$ son perpendiculares a ellos.`, r`A gate has two posts $a$ and $b$, two boards $c$ and $d$ and one slanting board $e$. The posts are parallel, and $c$ and $d$ are exactly perpendicular to them.`),
        { figur: TOR, alt: t('Ein Tor aus zwei senkrechten Pfosten a und b und zwei waagerechten Latten c und d, die über die Pfosten hinausragen. Die Latte e geht schräg von links unten nach rechts oben.', 'Un portón con dos postes verticales a y b y dos tablas horizontales c y d que sobresalen de los postes. La tabla e va inclinada desde abajo a la izquierda hasta arriba a la derecha.', 'A gate with two upright posts a and b and two horizontal boards c and d that stick out past the posts. Board e slants from bottom left to top right.') }],
      felder: [
        wahl(t(r`Was ist parallel zu $c$?`, r`¿Qué es paralelo a $c$?`, r`What is parallel to $c$?`), [r`$a$`, r`$d$`, r`$e$`], 1, 'begriff', { warum: [t(r`$a$ und $c$ kreuzen sich im rechten Winkel.`, r`$a$ y $c$ se cruzan en ángulo recto.`, r`$a$ and $c$ cross at a right angle.`), null, t(r`$e$ läuft schräg. Der Abstand zu $c$ wird größer.`, r`$e$ va inclinada. Su distancia a $c$ aumenta.`, r`$e$ slants. Its distance from $c$ grows.`)] }),
        zahl(t('An wie vielen Stellen kreuzen sich ein Pfosten und eine Latte im rechten Winkel?', '¿En cuántos lugares se cruzan un poste y una tabla en ángulo recto?', 'At how many places do a post and a board cross at a right angle?'), 4, () => 2 * 2, { fallen: [[2, t('Das ist erst ein Pfosten.', 'Eso es solo un poste.', 'That is only one post.'), () => 2]] }),
        wahl(t(r`Wie liegen $a$ und $e$ zueinander?`, r`¿Cómo están $a$ y $e$ entre sí?`, r`How are $a$ and $e$ related to each other?`), [t('parallel', 'paralelos', 'parallel'), t('senkrecht', 'perpendiculares', 'perpendicular'), t('weder noch', 'ninguna de las dos', 'neither')], 2, 'begriff', { warum: [t('Sie treffen sich unten links.', 'Se encuentran abajo a la izquierda.', 'They meet at the bottom left.'), t('Der Winkel dort ist kleiner als ein rechter.', 'El ángulo que forman allí es menor que uno recto.', 'The angle there is smaller than a right angle.'), null] }),
      ],
      tipp: t(r`Fahr mit dem Finger an jeder Linie entlang.`, r`Sigue cada línea con el dedo.`, r`Run your finger along each line.`),
      schritte: [
        s(t(r`Parallel zu $c$`, r`Paralelo a $c$`, r`Parallel to $c$`), t(r`Nur $d$ hat überall denselben Abstand zu $c$.`, r`Solo $d$ está siempre a la misma distancia de $c$.`, r`Only $d$ has the same distance from $c$ everywhere.`)),
        s(t('Rechte Winkel', 'Ángulos rectos', 'Right angles'), t(r`Jeder der $2$ Pfosten kreuzt jede der $2$ Latten: $2\mal2=4$.`, r`Cada uno de los $2$ postes cruza cada una de las $2$ tablas: $2\mal2=4$.`, r`Each of the $2$ posts crosses each of the $2$ boards: $2\mal2=4$.`)),
        s(t('Die schräge Latte', 'La tabla inclinada', 'The slanting board'), t(r`$e$ trifft $a$ schräg. Das ist weder parallel noch senkrecht.`, r`$e$ llega a $a$ inclinada. No es paralela ni perpendicular.`, r`$e$ meets $a$ at a slant. That is neither parallel nor perpendicular.`)),
      ] },
    { id: 'bach', niveau: 2, punkte: 4, rechner: false,
      titel: t('Der kürzeste Weg zum Bach', 'El camino más corto al arroyo', 'The shortest path to the stream'),
      aufgabe: [t(r`Am Rastplatz $P$ will Emil Wasser holen. Der Bach $g$ fließt gerade vorbei. Drei Wege sind eingezeichnet.`, r`Desde el lugar de descanso $P$, Emil quiere ir por agua. El arroyo $g$ pasa en línea recta. Hay tres caminos dibujados.`, r`From the rest area $P$, Emil wants to fetch water. The stream $g$ runs past in a straight line. Three paths are drawn.`),
        { figur: BACH, alt: t('Karopapier. Der Bach g geht vom unteren linken Eck je 4 Kästchen nach rechts und 3 nach oben. P liegt 1 Kästchen rechts und 7 über diesem Eck. Weg 1 führt zum Eck, Weg 2 zum Punkt 4 rechts und 3 hoch, Weg 3 zum Punkt 8 rechts und 6 hoch.', 'Papel cuadriculado. El arroyo g sale de la esquina de abajo a la izquierda y avanza 4 cuadritos a la derecha por cada 3 hacia arriba. P está 1 cuadrito a la derecha y 7 arriba de esa esquina. El camino 1 va a la esquina; el 2, al punto 4 a la derecha y 3 arriba; el 3, al punto 8 a la derecha y 6 arriba.', 'Squared paper. The stream g goes from the bottom left corner 4 squares right for every 3 squares up. P is 1 square right and 7 up from that corner. Path 1 goes to the corner, path 2 to the point 4 right and 3 up, path 3 to the point 8 right and 6 up.') }],
      felder: [
        wahl(t('Welcher Weg ist der Abstand vom Bach?', '¿Qué camino es la distancia al arroyo?', 'Which path is the distance to the stream?'), [t(r`Weg $1$`, r`el camino $1$`, r`path $1$`), t(r`Weg $2$`, r`el camino $2$`, r`path $2$`), t(r`Weg $3$`, r`el camino $3$`, r`path $3$`)], 1, () => UFER.map(weg).indexOf(Math.min(...UFER.map(weg))), { warum: [t('Der trifft den Bach schräg.', 'Ese llega inclinado al arroyo.', 'That one meets the stream at a slant.'), null, t('Der trifft den Bach schräg.', 'Ese llega inclinado al arroyo.', 'That one meets the stream at a slant.')] }),
        zahl(t(r`Übertrage das Bild ins Heft: $1$ Kästchen im Bild soll $1$ cm breit sein. Wie viele Zentimeter lang ist der kürzeste Weg?`, r`Copia el dibujo en tu cuaderno: $1$ cuadrito del dibujo debe medir $1$ cm. ¿Cuántos centímetros mide el camino más corto?`, r`Copy the picture into your exercise book: $1$ square in the picture should be $1$ cm wide. How many centimetres long is the shortest path?`), 5, () => Math.abs(3 * P[0] - 4 * P[1]) / 5, { tol: 0.2, einheit: 'cm', fallen: [[7.1, t('Das ist ein schräger Weg. Miss den, der im rechten Winkel auf den Bach trifft.', 'Ese es un camino inclinado. Mide el que llega en ángulo recto al arroyo.', 'That is a slanting path. Measure the one that meets the stream at a right angle.'), () => weg(UFER[0])]] }),
        wahl(t(r`Emil geht von $P$ aus parallel zum Bach weiter. Was passiert mit seinem Abstand vom Bach?`, r`Emil sigue caminando desde $P$, paralelo al arroyo. ¿Qué pasa con su distancia al arroyo?`, r`Emil walks on from $P$, parallel to the stream. What happens to his distance from the stream?`), [t('Er wird größer.', 'Aumenta.', 'It gets larger.'), t('Er wird kleiner.', 'Disminuye.', 'It gets smaller.'), t('Er bleibt gleich.', 'Queda igual.', 'It stays the same.')], 2, 'begriff', { warum: [t('Dann ginge er vom Bach weg.', 'Entonces se alejaría del arroyo.', 'Then he would be walking away from the stream.'), t('Dann käme er irgendwann am Bach an.', 'Entonces llegaría en algún momento al arroyo.', 'Then he would reach the stream at some point.'), null] }),
      ],
      tipp: t('Such den Weg, der im rechten Winkel auf den Bach trifft.', 'Busca el camino que llega al arroyo en ángulo recto.', 'Look for the path that meets the stream at a right angle.'),
      schritte: [
        s(t('Der rechte Winkel', 'El ángulo recto', 'The right angle'), t(r`Nur Weg $2$ steht senkrecht auf $g$. Er ist der kürzeste.`, r`Solo el camino $2$ es perpendicular a $g$. Es el más corto.`, r`Only path $2$ is perpendicular to $g$. It is the shortest.`)),
        s(t('Messen', 'Medir', 'Measure'), t(r`Im Heft ist er $5$ cm lang.`, r`En el cuaderno mide $5$ cm.`, r`In the exercise book it is $5$ cm long.`)),
        s(t('Parallel gehen', 'Caminar en paralelo', 'Walking parallel'), t('Parallelen haben überall denselben Abstand. Er bleibt gleich.', 'Las paralelas están siempre a la misma distancia. Queda igual.', 'Parallels have the same distance everywhere. It stays the same.')),
      ] },
    { id: 'pfosten-und-seile', niveau: 2, punkte: 4, rechner: false,
      titel: t('Seile zwischen Pfosten', 'Cuerdas entre postes', 'Ropes between posts'),
      aufgabe: [t(r`Auf einer Wiese stehen $4$ Pfosten. Nie stehen drei in einer Reihe. Jeder Pfosten wird mit jedem anderen durch ein gespanntes Seil verbunden.`, r`En un prado hay $4$ postes. Nunca hay tres en fila. Cada poste se une con todos los demás con una cuerda tensa.`, r`There are $4$ posts in a meadow. No three of them are in a row. Each post is joined to every other post with a tight rope.`)],
      felder: [
        wahl(t('Welche Linie passt zu einem gespannten Seil?', '¿A qué línea se parece una cuerda tensa?', 'Which kind of line is a tight rope like?'), [t('Gerade', 'recta', 'line'), t('Strahl', 'semirrecta', 'ray'), t('Strecke', 'segmento', 'segment')], 2, 'begriff', { warum: [t('Das Seil hört an beiden Pfosten auf.', 'La cuerda termina en los dos postes.', 'The rope stops at both posts.'), t('Das Seil hat zwei Enden, nicht nur eines.', 'La cuerda tiene dos extremos, no solo uno.', 'The rope has two ends, not just one.'), null] }),
        zahl(t('Wie viele Seile braucht man?', '¿Cuántas cuerdas se necesitan?', 'How many ropes are needed?'), 6, () => schnitte(4), { fallen: [[12, t('Jedes Seil wurde zweimal gezählt, einmal von jedem Ende.', 'Contaste cada cuerda dos veces, una desde cada extremo.', 'You counted each rope twice, once from each end.'), () => 4 * 3], [4, t('Das ist nur außen herum. Auch schräg gegenüber wird verbunden.', 'Eso es solo por fuera. También se unen los opuestos.', 'That is only around the outside. Opposite posts are joined too.'), () => 4]] }),
        zahl(t(r`Ein fünfter Pfosten kommt dazu, wieder nicht in einer Reihe mit zwei anderen. Wie viele Seile kommen dazu?`, r`Se agrega un quinto poste, otra vez sin formar fila con otros dos. ¿Cuántas cuerdas se agregan?`, r`A fifth post is added, again not in a row with two others. How many ropes are added?`), 4, () => schnitte(5) - schnitte(4), { fallen: [[10, t('So viele sind es dann insgesamt.', 'Esas son las que habría en total.', 'That is how many there are in total then.'), () => schnitte(5)], [5, t('Ein Pfosten wird nicht mit sich selbst verbunden.', 'Un poste no se une consigo mismo.', 'A post is not joined to itself.'), () => 5]] }),
      ],
      tipp: t(r`Zeichne $4$ Punkte und verbinde sie.`, r`Dibuja $4$ puntos y únelos.`, r`Draw $4$ points and join them.`),
      schritte: [
        s(t('Anfang und Ende', 'Principio y final', 'Start and end'), t('Ein Seil hat zwei Enden. Es ist wie eine Strecke.', 'Una cuerda tiene dos extremos. Es como un segmento.', 'A rope has two ends. It is like a segment.')),
        s(t('Der Reihe nach', 'En orden', 'One by one'), t(r`Vom ersten Pfosten gehen $3$ Seile aus, vom zweiten kommen $2$ neue dazu, vom dritten $1$.`, r`Del primer poste salen $3$ cuerdas; del segundo, $2$ nuevas; del tercero, $1$.`, r`$3$ ropes start at the first post, the second adds $2$ new ones, the third adds $1$.`), r`$$3+2+1=6$$`),
        s(t('Der neue Pfosten', 'El poste nuevo', 'The new post'), t(r`Er wird mit jedem der $4$ alten verbunden. Das sind $4$ neue Seile.`, r`Se une con cada uno de los $4$ anteriores. Son $4$ cuerdas nuevas.`, r`It is joined to each of the $4$ old ones. That is $4$ new ropes.`)),
      ] },
    { id: 'maehroboter', niveau: 2, punkte: 4, rechner: false,
      titel: t('Der Mähroboter an der Hecke', 'El robot cortacésped junto al seto', 'The robot mower by the hedge'),
      aufgabe: [t(r`Eine lange gerade Hecke $g$ teilt eine Wiese. Ein Mähroboter hält immer genau $2$ m Abstand von der Hecke. Er fährt erst auf der einen Seite, dann auf der anderen. Auf der ersten Seite steht $7$ m von der Hecke entfernt eine Lampe.`, r`Un seto largo y recto $g$ divide un prado. Un robot cortacésped se mantiene siempre a $2$ m exactos del seto. Va primero por un lado y luego por el otro. En el primer lado hay una lámpara a $7$ m del seto.`, r`A long straight hedge $g$ divides a meadow. A robot mower always keeps a distance of exactly $2$ m from the hedge. It drives on one side first, then on the other. On the first side there is a lamp $7$ m from the hedge.`)],
      felder: [
        wahl(t('Wie sehen seine beiden Spuren aus?', '¿Cómo son sus dos huellas?', 'What do its two tracks look like?'), [t(r`Es sind zwei Parallelen zu $g$.`, r`Son dos paralelas a $g$.`, r`They are two parallels to $g$.`), t(r`Es sind zwei Senkrechte zu $g$.`, r`Son dos perpendiculares a $g$.`, r`They are two perpendiculars to $g$.`), t('Es ist ein Kreis um die Hecke.', 'Es un círculo alrededor del seto.', 'It is a circle around the hedge.')], 0, 'begriff', { warum: [null, t('Dann würde er in die Hecke fahren.', 'Entonces chocaría con el seto.', 'Then it would drive into the hedge.'), t('Ein Kreis hat überall denselben Abstand von einem Punkt, nicht von einer Geraden.', 'Un círculo está a la misma distancia de un punto, no de una recta.', 'A circle has the same distance from a point, not from a line.')] }),
        zahl(t('Wie weit sind die beiden Spuren voneinander entfernt?', '¿A qué distancia están las dos huellas?', 'How far apart are the two tracks?'), 4, () => 2 - -2, { einheit: 'm', fallen: [[2, t('Das ist nur bis zur Hecke.', 'Eso es solo hasta el seto.', 'That is only as far as the hedge.'), () => 2]] }),
        zahl(t('Wie weit ist die Lampe von der weiter entfernten Spur entfernt?', '¿A qué distancia está la lámpara de la huella más lejana?', 'How far is the lamp from the track that is further away?'), 9, () => 7 - -2, { einheit: 'm', fallen: [[5, t('Das ist die nähere Spur.', 'Esa es la huella más cercana.', 'That is the nearer track.'), () => 7 - 2]] }),
      ],
      tipp: t('Mach eine Skizze: die Hecke in der Mitte, auf jeder Seite eine Spur.', 'Haz un dibujo: el seto en el medio y una huella a cada lado.', 'Make a sketch: the hedge in the middle and a track on each side.'),
      schritte: [
        s(t('Die Spuren', 'Las huellas', 'The tracks'), t('Der Abstand zur Hecke bleibt immer gleich. Die Spuren sind Parallelen.', 'La distancia al seto es siempre la misma. Las huellas son paralelas.', 'The distance from the hedge always stays the same. The tracks are parallels.')),
        s(t('Von Spur zu Spur', 'De huella a huella', 'From track to track'), r`$$2+2=4$$`),
        s(t('Die Lampe', 'La lámpara', 'The lamp'), t(r`$7$ m bis zur Hecke, dann noch $2$ m auf der anderen Seite:`, r`$7$ m hasta el seto y otros $2$ m del otro lado:`, r`$7$ m to the hedge, then another $2$ m on the other side:`), r`$$7+2=9$$`),
      ] },
    { id: 'kreuzungen', niveau: 3, punkte: 5, rechner: false,
      titel: t('Wie viele Schnittpunkte?', '¿Cuántos puntos de corte?', 'How many crossing points?'),
      aufgabe: [t('Zeichne Geraden so, dass möglichst viele Schnittpunkte entstehen. Probiere es zuerst auf Papier. Denk daran: Geraden gehen immer weiter.', 'Dibuja rectas de modo que haya la mayor cantidad posible de puntos de corte. Prueba primero en papel. Recuerda: las rectas siempre siguen.', 'Draw lines so that there are as many crossing points as possible. Try it on paper first. Remember: lines go on forever.')],
      felder: [
        zahl(t(r`Wie viele Schnittpunkte sind mit $3$ Geraden höchstens möglich?`, r`¿Cuántos puntos de corte puede haber como máximo con $3$ rectas?`, r`What is the greatest number of crossing points with $3$ lines?`), 3, () => schnitte(3), { fallen: [[1, t('Das passiert, wenn alle durch denselben Punkt gehen. Es geht mehr.', 'Eso pasa si todas van por el mismo punto. Puede haber más.', 'That happens if they all go through the same point. There can be more.'), () => 1]] }),
        zahl(t(r`Und mit $4$ Geraden?`, r`¿Y con $4$ rectas?`, r`And with $4$ lines?`), 6, () => schnitte(4), { fallen: [[4, t('Die vierte Gerade kann alle drei anderen schneiden.', 'La cuarta recta puede cortar a las otras tres.', 'The fourth line can cross all three of the others.'), () => 3 + 1]] }),
        zahl(t(r`Von $4$ Geraden sind genau zwei parallel. Wie viele Schnittpunkte sind jetzt höchstens möglich?`, r`De $4$ rectas, exactamente dos son paralelas. ¿Cuántos puntos de corte puede haber ahora como máximo?`, r`Exactly two of $4$ lines are parallel. What is the greatest number of crossing points now?`), 5, () => schnitte(4, [[0, 1]]), { fallen: [[6, t('Zwei Parallelen schneiden sich nie.', 'Dos paralelas nunca se cortan.', 'Two parallels never cross.'), () => schnitte(4)]] }),
      ],
      tipp: t('Zeichne eine Gerade nach der anderen. Wie viele neue Schnittpunkte bringt jede?', 'Dibuja una recta tras otra. ¿Cuántos puntos nuevos da cada una?', 'Draw one line after another. How many new crossing points does each one add?'),
      schritte: [
        s(t('Drei Geraden', 'Tres rectas', 'Three lines'), t(r`Die zweite schneidet die erste, das ist $1$ Punkt. Die dritte schneidet beide.`, r`La segunda corta a la primera: $1$ punto. La tercera corta a las dos.`, r`The second crosses the first, that is $1$ point. The third crosses both.`), r`$$1+2=3$$`),
        s(t('Vier Geraden', 'Cuatro rectas', 'Four lines'), t(r`Die vierte schneidet alle $3$ anderen.`, r`La cuarta corta a las otras $3$.`, r`The fourth crosses all $3$ others.`), r`$$3+3=6$$`),
        s(t('Mit zwei Parallelen', 'Con dos paralelas', 'With two parallels'), t('Ein Paar schneidet sich nicht mehr.', 'Una pareja ya no se corta.', 'One pair no longer crosses.'), r`$$6-1=5$$`),
      ] },
  ],
};
