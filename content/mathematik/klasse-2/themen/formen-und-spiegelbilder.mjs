import { t, r, s, zahl, wahl, kasten, rand, linie, zusammen } from '../../../helfer.mjs';

/** Vieleck mit Rand; gedreht um w Grad um die eigene Mitte */
const form = (ecken, stil) => ({ flaechen: [{ ecken, stil }], strecken: rand(ecken, 'achse') });
const drehen = (ecken, w) => { const n = ecken.length, m = [0, 1].map((k) => ecken.reduce((a, e) => a + e[k], 0) / n), g = (w * Math.PI) / 180; return ecken.map(([x, y]) => [m[0] + (x - m[0]) * Math.cos(g) - (y - m[1]) * Math.sin(g), m[1] + (x - m[0]) * Math.sin(g) + (y - m[1]) * Math.cos(g)]); };
const kreis = (m, q, stil) => ({ sektoren: [{ m, r: q, von: 0, bis: 360, stil }], boegen: [{ m, r: q, von: 0, bis: 360, stil: 'achse' }] });
const name = (p, n) => ({ texte: [{ p, n, lage: 'm' }] });
const ECKEN = { A: 4, B: 3, C: 0, D: 4 };
const vier = zusammen({ gross: true, x: [-0.3, 9.7], y: [-0.4, 2.3] }, form(drehen(kasten(0.1, 0.1, 1.7, 1.7), 28)), name([0.9, 0.9], 'A'), form([[2.6, 0.3], [4.3, 0], [3.7, 1.9]], 'sek'), name([3.55, 0.7], 'B'), kreis([5.7, 0.9], 0.9), name([5.7, 0.9], 'C'), form(drehen(kasten(7.1, 0.4, 9.5, 1.4), -20), 'sek'), name([8.3, 0.9], 'D'));
/** Rakete aus einzelnen Formen */
const RAKETE = { dreiecke: [[[1.2, 5.2], [2.8, 5.2], [2, 6.6]], [[0, 0.8], [0.9, 0.8], [0.9, 2.2]], [[4, 0.8], [3.1, 0.8], [3.1, 2.2]], [[1.4, 0.8], [2.6, 0.8], [2, -0.6]]], vierecke: [kasten(1.2, 3, 2.8, 5.2), kasten(0.9, 0.8, 3.1, 3)], kreise: [[2, 4.1], [1.5, 1.9], [2.5, 1.9]] };
const rakete = zusammen({ x: [-1.6, 5.6], y: [-0.8, 6.8] }, ...RAKETE.vierecke.map((e) => form(e)), ...RAKETE.dreiecke.map((e) => form(e, 'sek')), ...RAKETE.kreise.map((m) => ({ boegen: [{ m, r: 0.36, von: 0, bis: 360, stil: 'achse' }] })));
/** Stäbchen mit kleiner Lücke an den Enden */
const stab = ([a, b], [c, d]) => ({ von: [a + 0.07 * (c - a), b + 0.07 * (d - b)], nach: [c - 0.07 * (c - a), d - 0.07 * (d - b)] });
const legen = (e) => e.map((p, i) => stab(p, e[(i + 1) % e.length]));
const H = Math.sqrt(3) / 2;
const staebe = { x: [-1.4, 4.6], y: [-0.2, 1.2], strecken: [...legen([[0, 0], [1, 0], [0.5, H]]), ...legen(kasten(2.2, 0, 3.2, 1))] };
const zweiDreiecke = { x: [-1.4, 5.4], y: [-0.2, 1.2], strecken: [...legen([[0, 0], [1, 0], [0.5, H]]), stab([1, 0], [1.5, H]), stab([1.5, H], [0.5, H]), ...legen(kasten(2.6, 0, 3.6, 1)), stab([3.6, 0], [4.6, 0]), stab([4.6, 0], [4.6, 1]), stab([4.6, 1], [3.6, 1])] };
/** Großbuchstaben als Linienzüge in einem Feld von 1 × 1.4 */
const ZUG = { T: [[[0, 1.4], [1, 1.4]], [[0.5, 1.4], [0.5, 0]]], I: [[[0.5, 1.4], [0.5, 0]]], M: [[[0, 0], [0, 1.4], [0.5, 0.6], [1, 1.4], [1, 0]]] };
const wort = (w, x0 = 0) => [...w].flatMap((b, i) => ZUG[b].flatMap((z) => z.slice(1).map((q, k) => linie([x0 + i * 1.35 + z[k][0], z[k][1]], [x0 + i * 1.35 + q[0], q[1]], ''))));
const spiegel = (mit) => ({ x: [-0.5, 8.8], y: [-0.4, 1.8], flaechen: [{ ecken: kasten(4.15, -0.3, 8.6, 1.7) }], strecken: [...wort('TIM'), linie([4.15, -0.3], [4.15, 1.7], 'sek'), ...rand(kasten(4.15, -0.3, 8.6, 1.7), 'achse'), ...(mit ? wort('TIM').map(({ von, nach }) => linie([8.3 - von[0], von[1]], [8.3 - nach[0], nach[1]], '')) : [])], texte: mit ? [] : [{ p: [6.3, 0.7], n: '?', lage: 'm' }] });
/** Rückwärts und jeder Buchstabe gespiegelt: gleich bleiben nur Buchstaben mit senkrechter Spiegelachse */
const GLEICH = 'AHIMOTUVWXY';
const imSpiegel = (w) => [...w].reverse().map((b) => (GLEICH.includes(b) ? b : `(${b})`)).join('');
/** Kästchenbild: Spalten 0 bis 3 links von der Linie */
const FELDER = [[3, 0], [3, 1], [3, 2], [2, 2], [2, 3], [1, 3], [1, 0], [0, 1]];
const A = [1, 0];
const gitterbild = (mit) => ({ x: [-0.6, 8.6], y: [-0.15, 4.15], flaechen: [...FELDER.map(([x, y]) => ({ ecken: kasten(x, y, x + 1, y + 1) })), ...(mit ? FELDER.map(([x, y]) => ({ ecken: kasten(7 - x, y, 8 - x, y + 1), stil: 'sek' })) : [])], strecken: [...Array.from({ length: 9 }, (_, i) => linie([i, 0], [i, 4], 'gitter')), ...Array.from({ length: 5 }, (_, i) => linie([0, i], [8, i], 'gitter')), linie([4, -0.1], [4, 4.1], 'sek')], texte: [{ p: [A[0] + 0.5, A[1] + 0.5], n: 'A', lage: 'm' }] });
/** Dreieck mit Linien von der Spitze zur Grundseite */
const faecher = (n) => { const S = [3, 3.4], u = Array.from({ length: n + 1 }, (_, i) => [(6 * i) / n, 0]); return zusammen({ x: [-2, 8], y: [-0.2, 3.6] }, form([[0, 0], [6, 0], S]), { strecken: u.slice(1, -1).map((p) => linie(S, p)) }); };
/** Jedes Dreieck hat zwei der n + 1 Linien durch die Spitze als Seiten */
const dreiecke = (n, teile) => { let k = 0; for (let i = 0; i <= n; i++) for (let j = i + 1; j <= n; j++) if (!teile || j - i === teile) k++; return k; };
/** Halbes Gespenst, rechts von der Faltkante */
const geist = zusammen({ x: [-2.6, 2.8], y: [-0.3, 3.4] }, { flaechen: [{ ecken: [[0, 3.1], [0.6, 2.95], [1, 2.5], [1.1, 1.9], [1.6, 2.2], [1.7, 1.9], [1.2, 1.3], [1.2, 0.4], [1, 0], [0.8, 0.4], [0.6, 0], [0.4, 0.4], [0.2, 0], [0, 0.4]] }], strecken: [...[[0, 3.1], [0.6, 2.95], [1, 2.5], [1.1, 1.9], [1.6, 2.2], [1.7, 1.9], [1.2, 1.3], [1.2, 0.4], [1, 0], [0.8, 0.4], [0.6, 0], [0.4, 0.4], [0.2, 0], [0, 0.4]].map((p, i, e) => (i ? linie(e[i - 1], p) : null)).filter(Boolean), linie([0, -0.2], [0, 3.3], 'sek')], punkte: [{ p: [0.45, 2.2], voll: true }] });

export default {
  id: 'formen-und-spiegelbilder', reihe: 140, bereich: 'geometrie', farbe: 'violett', vorher: [],
  slug: t('formen-und-spiegelbilder', 'figuras-y-reflejos', 'shapes-and-mirror-images'),
  titel: t('Formen und Spiegelbilder', 'Figuras y reflejos', 'Shapes and mirror images'),
  kurz: t('Dreieck, Viereck und Kreis erkennen, mit Stäbchen legen und spiegeln.', 'Reconocer triángulo, cuadrilátero y círculo, formar con palitos y reflejar.', 'Recognise triangles, four-sided shapes and circles, build with sticks and mirror.'),
  suche: t(
    'Form Figur Dreieck Viereck Quadrat Rechteck Kreis Ecke Seite spiegeln Spiegelbild Spiegelachse falten Symmetrie Geometrie Grundschule',
    'figura triángulo cuadrilátero cuadrado rectángulo círculo esquina vértice lado espejo reflejo eje simetría doblar geometría primaria',
    'shape triangle square rectangle circle corner side mirror image line of symmetry fold geometry primary school',
  ),
  merke: [
    { titel: t('Ecken zählen', 'Contar las esquinas', 'Counting corners'), text: [
      { figur: zusammen({ gross: true, x: [-0.3, 8.5], y: [-0.2, 2] }, form([[0, 0], [2, 0], [1.3, 1.7]]), form([[3, 0.2], [5.2, 0], [4.9, 1.7], [3.3, 1.4]], 'sek'), kreis([7, 0.85], 0.85)), alt: t('Ein Dreieck, ein Viereck und ein Kreis.', 'Un triángulo, un cuadrilátero y un círculo.', 'A triangle, a four-sided shape and a circle.') },
      { tabelle: [[t('Dreieck', 'triángulo', 'triangle'), t(r`$3$ Ecken`, r`$3$ esquinas`, r`$3$ corners`)], [t('Viereck', 'cuadrilátero', 'four-sided shape'), t(r`$4$ Ecken`, r`$4$ esquinas`, r`$4$ corners`)], [t('Kreis', 'círculo', 'circle'), t('keine Ecke', 'ninguna esquina', 'no corners')]] },
    ] },
    { titel: t('Besondere Vierecke', 'Cuadriláteros especiales', 'Special four-sided shapes'), text: [
      { figur: zusammen({ gross: true, x: [-0.6, 7.6], y: [-0.2, 2] }, form(kasten(0, 0, 1.7, 1.7)), form(kasten(3.4, 0.2, 7, 1.6), 'sek')), alt: t('Links ein Quadrat, rechts ein Rechteck.', 'A la izquierda un cuadrado, a la derecha un rectángulo.', 'A square on the left, a rectangle on the right.') },
      t('Im **Rechteck** sind alle Ecken gerade wie bei einem Blatt Papier.', 'En el **rectángulo** todas las esquinas son rectas, como en una hoja de papel.', 'In a **rectangle** all corners are square, like on a sheet of paper.'),
      t('Beim **Quadrat** sind dazu alle Seiten gleich lang.', 'En el **cuadrado**, además, todos los lados miden lo mismo.', 'In a **square** all the sides are the same length too.'),
    ] },
    { titel: t('Spiegelbild', 'El reflejo', 'Mirror image'), text: [
      t('Falte an der **Spiegelachse**. Beide Hälften passen genau aufeinander.', 'Dobla por el **eje de simetría**. Las dos mitades coinciden justo.', 'Fold along the **line of symmetry**. The two halves fit exactly.'),
      { figur: zusammen({ x: [-3, 3], y: [-0.2, 2.6] }, form([[0, 0], [1.6, 1.3], [1.2, 2.2], [0.5, 2.2], [0, 1.7], [-0.5, 2.2], [-1.2, 2.2], [-1.6, 1.3]]), { strecken: [linie([0, -0.15], [0, 2.5], 'sek')] }), alt: t('Ein eckiges Herz mit einer senkrechten Linie in der Mitte.', 'Un corazón de lados rectos con una línea vertical en el medio.', 'A heart with straight sides and an upright line in the middle.') },
      t('Links und rechts sind vertauscht. Der Abstand zur Achse bleibt gleich.', 'Izquierda y derecha se cambian. La distancia al eje es la misma.', 'Left and right swap over. The distance to the line stays the same.'),
    ] },
  ],
  beispiel: {
    aufgabe: [t('Ria faltet ein Blatt. Sie schneidet ein halbes Gespenst aus. Dann klappt sie das Blatt auf.', 'Ria dobla una hoja. Recorta medio fantasma. Después abre la hoja.', 'Ria folds a sheet of paper. She cuts out half a ghost. Then she opens the paper.'), { figur: geist, alt: t('Ein halbes Gespenst an einer Faltkante, mit 1 Auge, 1 Arm und unten 3 Zacken.', 'Medio fantasma junto a un doblez, con 1 ojo, 1 brazo y 3 puntas abajo.', 'Half a ghost at a fold, with 1 eye, 1 arm and 3 points at the bottom.') }, t('Wie viele Zacken hat das ganze Gespenst unten?', '¿Cuántas puntas tiene abajo el fantasma entero?', 'How many points does the whole ghost have at the bottom?')],
    schritte: [
      s(t('Eine Hälfte', 'Una mitad', 'One half'), t(r`Rechts sind $3$ Zacken.`, r`A la derecha hay $3$ puntas.`, r`There are $3$ points on the right.`)),
      s(t('Aufklappen', 'Abrir la hoja', 'Opening it'), t('Links kommen genauso viele dazu.', 'A la izquierda salen otras tantas.', 'The same number appears on the left.'), r`$$3+3=6$$`),
    ],
    antwort: t(r`Das Gespenst hat $6$ Zacken.`, r`El fantasma tiene $6$ puntas.`, r`The ghost has $6$ points.`),
  },
  fehler: [
    { titel: t('Schief gleich andere Form?', '¿Inclinada es otra figura?', 'Tilted means another shape?'), text: [
      { figur: zusammen({ x: [-3, 3], y: [-1.2, 1.2] }, form(drehen(kasten(-0.75, -0.75, 0.75, 0.75), 45))), alt: t('Ein Quadrat, das auf einer Ecke steht.', 'Un cuadrado apoyado en una esquina.', 'A square standing on one corner.') },
      t('Das ist immer noch ein Quadrat. Dreh den Kopf, dann siehst du es.', 'Sigue siendo un cuadrado. Gira la cabeza y lo verás.', 'It is still a square. Turn your head and you will see.')] },
    { titel: t('Verschoben statt gespiegelt', 'Mover en vez de reflejar', 'Sliding, not mirroring'), text: [
      t('Ein Pfeil nach links zeigt im Spiegel daneben nach rechts.', 'Una flecha hacia la izquierda apunta a la derecha en el espejo de al lado.', 'An arrow pointing left points right in the mirror next to it.')] },
    { titel: t('Schräg gefaltet', 'Doblar en diagonal', 'Folding corner to corner'), text: [
      { figur: zusammen({ x: [-1, 4.6], y: [-0.2, 2] }, form(kasten(0, 0, 3.6, 1.8)), { strecken: [linie([0, 0], [3.6, 1.8], 'sek')] }), alt: t('Ein Rechteck mit einer Linie von Ecke zu Ecke.', 'Un rectángulo con una línea de esquina a esquina.', 'A rectangle with a line from corner to corner.') },
      t('Beim Rechteck passt das nicht aufeinander. Probiere es mit einem Blatt Papier.', 'En el rectángulo las mitades no coinciden. Pruébalo con una hoja de papel.', 'In a rectangle the halves do not fit on each other. Try it with a sheet of paper.')] },
  ],
  aufgaben: [
    { id: 'schiefe-formen', niveau: 1, punkte: 3, rechner: false,
      titel: t('Schiefe Formen', 'Figuras inclinadas', 'Tilted shapes'),
      aufgabe: [t('Vier Formen sind umgekippt.', 'Cuatro figuras se cayeron.', 'Four shapes have fallen over.'), { figur: vier, alt: t('Vier Formen: A ist ein schiefes Viereck mit vier gleich langen Seiten, B hat drei Ecken, C ist rund, D ist ein langes schiefes Viereck.', 'Cuatro figuras: A es un cuadrilátero inclinado con cuatro lados iguales, B tiene tres esquinas, C es redonda, D es un cuadrilátero largo e inclinado.', 'Four shapes: A is a tilted four-sided shape with four equal sides, B has three corners, C is round, D is a long tilted four-sided shape.') }],
      felder: [
        wahl(t('Welche Form ist ein Quadrat?', '¿Qué figura es un cuadrado?', 'Which shape is a square?'), ['A', 'B', 'C', 'D'], 0, 'begriff', { warum: [null, t('B hat nur drei Ecken.', 'B tiene solo tres esquinas.', 'B has only three corners.'), t('C hat keine Ecken.', 'C no tiene esquinas.', 'C has no corners.'), t('Bei D sind nicht alle Seiten gleich lang.', 'En D no todos los lados miden lo mismo.', 'In D the sides are not all the same length.')] }),
        wahl(t('Welche Form hat keine Ecke?', '¿Qué figura no tiene esquinas?', 'Which shape has no corners?'), ['A', 'B', 'C', 'D'], 2, () => Object.values(ECKEN).indexOf(0), { warum: [t('A hat vier Ecken.', 'A tiene cuatro esquinas.', 'A has four corners.'), t('B hat drei Ecken.', 'B tiene tres esquinas.', 'B has three corners.'), null, t('D hat vier Ecken.', 'D tiene cuatro esquinas.', 'D has four corners.')] }),
        zahl(t('Wie viele Ecken haben alle vier Formen zusammen?', '¿Cuántas esquinas tienen las cuatro figuras juntas?', 'How many corners do all four shapes have altogether?'), 11, () => Object.values(ECKEN).reduce((a, b) => a + b, 0), { fallen: [[12, t('Der Kreis hat gar keine Ecke.', 'El círculo no tiene ninguna esquina.', 'The circle has no corners at all.'), () => 4 + 3 + 1 + 4], [7, t('Es sind zwei Vierecke. Zähle beide.', 'Hay dos cuadriláteros. Cuenta los dos.', 'There are two four-sided shapes. Count both.'), () => 4 + 3], [4, t('Zähle die Ecken, nicht die Formen.', 'Cuenta las esquinas, no las figuras.', 'Count the corners, not the shapes.'), () => Object.keys(ECKEN).length]] }),
      ],
      tipp: t('Dreh das Bild oder den Kopf. Die Form ändert sich nicht.', 'Gira la imagen o la cabeza. La figura no cambia.', 'Turn the picture or your head. The shape does not change.'),
      schritte: [
        s(t('Das Quadrat', 'El cuadrado', 'The square'), t('Bei A sind alle vier Seiten gleich lang und alle Ecken gerade.', 'En A los cuatro lados miden lo mismo y todas las esquinas son rectas.', 'In A all four sides are the same length and all corners are square.')),
        s(t('Ohne Ecke', 'Sin esquinas', 'No corners'), t('C ist ein Kreis.', 'C es un círculo.', 'C is a circle.')),
        s(t('Alle Ecken', 'Todas las esquinas', 'All the corners'), r`$$4+3+0+4=11$$`),
      ] },
    { id: 'die-rakete', niveau: 1, punkte: 4, rechner: false,
      titel: t('Die Papierrakete', 'El cohete de papel', 'The paper rocket'),
      aufgabe: [t('Bela klebt eine Rakete aus Papierformen.', 'Bela pega un cohete con figuras de papel.', 'Bela glues a rocket together from paper shapes.'), { figur: rakete, alt: t('Eine Rakete: oben eine dreieckige Spitze, darunter zwei Rechtecke mit runden Fenstern, links und rechts je eine dreieckige Flosse, unten eine dreieckige Flamme. Das obere Rechteck hat ein Fenster, das untere zwei.', 'Un cohete: arriba una punta triangular, debajo dos rectángulos con ventanas redondas, a cada lado una aleta triangular y abajo una llama triangular. El rectángulo de arriba tiene una ventana, el de abajo dos.', 'A rocket: a triangular tip on top, two rectangles with round windows below, a triangular fin on each side and a triangular flame at the bottom. The upper rectangle has one window, the lower one two.') }],
      felder: [
        zahl(t('Wie viele Dreiecke hat Bela benutzt?', '¿Cuántos triángulos usó Bela?', 'How many triangles did Bela use?'), 4, () => RAKETE.dreiecke.length, { fallen: [[3, t('Schau auch ganz unten bei der Flamme.', 'Mira también abajo, en la llama.', 'Look right at the bottom too, at the flame.'), () => RAKETE.dreiecke.length - 1], [2, t('Es gibt noch mehr: oben und unten.', 'Hay más: arriba y abajo.', 'There are more: at the top and at the bottom.')]] }),
        zahl(t('Wie viele Kreise sind es?', '¿Cuántos círculos hay?', 'How many circles are there?'), 3, () => RAKETE.kreise.length, { fallen: [[2, t('Oben ist noch ein Fenster.', 'Arriba hay otra ventana.', 'There is another window at the top.'), () => RAKETE.kreise.length - 1], [1, t('Unten sind noch Fenster.', 'Abajo hay más ventanas.', 'There are more windows below.')]] }),
        zahl(t('Wie viele Papierformen sind es insgesamt?', '¿Cuántas figuras de papel son en total?', 'How many paper shapes are there in total?'), 9, () => Object.values(RAKETE).flat().length, { fallen: [[7, t('Die zwei Rechtecke zählen auch.', 'Los dos rectángulos también cuentan.', 'The two rectangles count too.'), () => RAKETE.dreiecke.length + RAKETE.kreise.length], [6, t('Die runden Fenster sind auch aus Papier.', 'Las ventanas redondas también son de papel.', 'The round windows are made of paper too.'), () => RAKETE.dreiecke.length + RAKETE.vierecke.length], [3, t('Zähle jedes Stück, nicht nur die Sorten.', 'Cuenta cada pieza, no solo los tipos.', 'Count every piece, not just the kinds.'), () => Object.keys(RAKETE).length]] }),
      ],
      tipp: t('Geh von oben nach unten. Zähle zuerst nur eine Sorte.', 'Ve de arriba abajo. Cuenta primero un solo tipo.', 'Go from top to bottom. Count just one kind first.'),
      schritte: [
        s(t('Dreiecke', 'Triángulos', 'Triangles'), t(r`Spitze, zwei Flossen, Flamme: $4$ Dreiecke.`, r`Punta, dos aletas, llama: $4$ triángulos.`, r`Tip, two fins, flame: $4$ triangles.`)),
        s(t('Kreise', 'Círculos', 'Circles'), t(r`$3$ runde Fenster.`, r`$3$ ventanas redondas.`, r`$3$ round windows.`)),
        s(t('Alle Formen', 'Todas las figuras', 'All the shapes'), t(r`Dazu kommen $2$ Rechtecke.`, r`Además hay $2$ rectángulos.`, r`There are $2$ rectangles as well.`), r`$$4+3+2=9$$`),
      ] },
    { id: 'staebchen-legen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Mit Stäbchen legen', 'Formar con palitos', 'Building with sticks'),
      aufgabe: [t('Alle Stäbchen sind gleich lang. So liegen ein Dreieck und ein Quadrat:', 'Todos los palitos miden lo mismo. Así se forman un triángulo y un cuadrado:', 'All the sticks are the same length. This is a triangle and a square:'), { figur: staebe, alt: t('Ein Dreieck aus drei Stäbchen und ein Quadrat aus vier Stäbchen.', 'Un triángulo de tres palitos y un cuadrado de cuatro palitos.', 'A triangle made of three sticks and a square made of four sticks.') }],
      felder: [
        zahl(t(r`Du hast $10$ Stäbchen. Du legst Dreiecke, die sich nicht berühren. Wie viele schaffst du höchstens?`, r`Tienes $10$ palitos. Formas triángulos que no se tocan. ¿Cuántos puedes hacer como máximo?`, r`You have $10$ sticks. You make triangles that do not touch. What is the most you can make?`), 3, () => { let x = 10, n = 0; while (x >= 3) { x -= 3; n++; } return n; }, { fallen: [[4, t(r`Für $4$ Dreiecke brauchst du $12$ Stäbchen.`, r`Para $4$ triángulos necesitas $12$ palitos.`, r`For $4$ triangles you need $12$ sticks.`), () => 12 / 3], [2, t('Damit geht noch eins mehr.', 'Alcanza para uno más.', 'You can make one more.')], [30, t('Rechne geteilt, nicht mal.', 'Divide, no multipliques.', 'Divide, do not multiply.'), () => 10 * 3]] }),
        zahl(t('Jetzt teilen sich zwei Dreiecke ein Stäbchen. Wie viele Stäbchen brauchst du für beide?', 'Ahora dos triángulos comparten un palito. ¿Cuántos palitos necesitas para los dos?', 'Now two triangles share one stick. How many sticks do you need for both?'), 5, () => zweiDreiecke.strecken.length - 7, { fallen: [[6, t('Ein Stäbchen gehört zu beiden. Zähle es nur einmal.', 'Un palito es de los dos. Cuéntalo una sola vez.', 'One stick belongs to both. Count it only once.'), () => 3 + 3], [4, t('Nur ein Stäbchen wird gespart.', 'Solo se ahorra un palito.', 'Only one stick is saved.'), () => 3 + 3 - 2]] }),
        zahl(t('Zwei Quadrate teilen sich ein Stäbchen. Wie viele Stäbchen sind das?', 'Dos cuadrados comparten un palito. ¿Cuántos palitos son?', 'Two squares share one stick. How many sticks is that?'), 7, () => zweiDreiecke.strecken.length - 5, { fallen: [[8, t('Ein Stäbchen gehört zu beiden. Zähle es nur einmal.', 'Un palito es de los dos. Cuéntalo una sola vez.', 'One stick belongs to both. Count it only once.'), () => 4 + 4], [6, t('Nur ein Stäbchen wird gespart.', 'Solo se ahorra un palito.', 'Only one stick is saved.'), () => 4 + 4 - 2]] }),
      ],
      tipp: t('Lege es mit Zahnstochern nach.', 'Haz la prueba con palillos.', 'Try it with toothpicks.'),
      schritte: [
        s(t('Einzelne Dreiecke', 'Triángulos sueltos', 'Separate triangles'), r`$$3+3+3=9$$`, t(r`Das sind $3$ Dreiecke. Ein Stäbchen bleibt übrig.`, r`Son $3$ triángulos. Sobra un palito.`, r`That is $3$ triangles. One stick is left over.`)),
        s(t('Ein Stäbchen gemeinsam', 'Un palito compartido', 'One stick shared'), { figur: zweiDreiecke, alt: t('Links zwei Dreiecke mit einer gemeinsamen Seite, rechts zwei Quadrate mit einer gemeinsamen Seite.', 'A la izquierda dos triángulos con un lado común, a la derecha dos cuadrados con un lado común.', 'Two triangles with a shared side on the left, two squares with a shared side on the right.') }, t('Dreiecke:', 'Triángulos:', 'Triangles:'), r`$$3+2=5$$`),
        s(t('Quadrate', 'Cuadrados', 'Squares'), r`$$4+3=7$$`),
      ] },
    { id: 'spiegelschrift', niveau: 2, punkte: 3, rechner: false,
      titel: t('Spiegelschrift', 'Escritura en espejo', 'Mirror writing'),
      aufgabe: [t('Neben dem Wort steht ein Spiegel.', 'Al lado de la palabra hay un espejo.', 'There is a mirror next to the word.'), { figur: spiegel(false), alt: t('Links das Wort TIM in Großbuchstaben, rechts daneben ein Spiegel mit einem Fragezeichen.', 'A la izquierda la palabra TIM en mayúsculas y al lado, a la derecha, un espejo con un signo de pregunta.', 'The word TIM in capital letters on the left, and next to it on the right a mirror with a question mark.') }],
      felder: [
        wahl(t('Was liest du im Spiegel?', '¿Qué lees en el espejo?', 'What do you read in the mirror?'), ['TIM', 'MIT', 'IMT'], 1, () => ['TIM', 'MIT', 'IMT'].indexOf(imSpiegel('TIM')), { warum: [t('Im Spiegel steht der letzte Buchstabe vorn.', 'En el espejo, la última letra va primero.', 'In the mirror the last letter comes first.'), null, t(r`Das I bleibt in der Mitte.`, r`La I se queda en el medio.`, r`The I stays in the middle.`)] }),
        wahl(t('Welcher Buchstabe sieht im Spiegel genauso aus?', '¿Qué letra se ve igual en el espejo?', 'Which letter looks just the same in the mirror?'), ['F', 'L', 'M'], 2, () => ['F', 'L', 'M'].findIndex((b) => imSpiegel(b) === b), { warum: [t('Beim F zeigen die Striche dann nach links.', 'En la F, las rayas apuntan entonces a la izquierda.', 'On the F the lines then point left.'), t('Beim L zeigt der Strich dann nach links.', 'En la L, la raya apunta entonces a la izquierda.', 'On the L the line then points left.'), null] }),
        wahl(t('Welcher Name sieht im Spiegel genauso aus?', '¿Qué nombre se ve igual en el espejo?', 'Which name looks just the same in the mirror?'), ['OTTO', 'TOM', 'MIMI'], 0, () => ['OTTO', 'TOM', 'MIMI'].findIndex((w) => imSpiegel(w) === w), { warum: [null, t('Daraus wird MOT.', 'Se convierte en MOT.', 'It turns into MOT.'), t('Daraus wird IMIM.', 'Se convierte en IMIM.', 'It turns into IMIM.')] }),
      ],
      tipp: t('Schreib das Wort groß auf und halte es vor einen Spiegel.', 'Escribe la palabra en grande y ponla ante un espejo.', 'Write the word in big letters and hold it up to a mirror.'),
      schritte: [
        s(t('Das Wort', 'La palabra', 'The word'), { figur: spiegel(true), alt: t('Links TIM, im Spiegel rechts steht MIT.', 'A la izquierda TIM, en el espejo de la derecha dice MIT.', 'TIM on the left, in the mirror on the right it says MIT.') }, t('Der Buchstabe am Spiegel bleibt am Spiegel.', 'La letra junto al espejo sigue junto al espejo.', 'The letter next to the mirror stays next to the mirror.')),
        s(t('Der Buchstabe', 'La letra', 'The letter'), t('Das M kannst du in der Mitte falten. Beide Hälften sind gleich.', 'La M se puede doblar por el medio. Las dos mitades son iguales.', 'You can fold the M down the middle. Both halves are the same.')),
        s(t('Der Name', 'El nombre', 'The name'), t('OTTO ist vorwärts und rückwärts gleich. O und T sehen im Spiegel gleich aus.', 'OTTO se lee igual hacia atrás. La O y la T se ven igual en el espejo.', 'OTTO is the same backwards. O and T look the same in the mirror.')),
      ] },
    { id: 'kaestchen-spiegeln', niveau: 2, punkte: 4, rechner: false,
      titel: t('Kästchen spiegeln', 'Reflejar cuadritos', 'Mirroring squares'),
      aufgabe: [t('Links ist das Bild fertig. Rechts von der dicken Linie fehlt noch das Spiegelbild.', 'A la izquierda, el dibujo está listo. A la derecha de la línea gruesa falta el reflejo.', 'On the left the picture is finished. The mirror image is still missing on the right of the thick line.'), { figur: gitterbild(false), alt: t('Ein Gitter mit 8 Spalten und 4 Zeilen, in der Mitte eine Spiegelachse. Links sind 8 Kästchen gefärbt. Eines heißt A. Zwischen A und der Achse liegen noch 2 Kästchen.', 'Una cuadrícula de 8 columnas y 4 filas con un eje en el medio. A la izquierda hay 8 cuadritos de color. Uno se llama A. Entre A y el eje hay 2 cuadritos.', 'A grid with 8 columns and 4 rows and a mirror line in the middle. 8 squares are coloured on the left. One is called A. There are 2 squares between A and the line.') }],
      felder: [
        zahl(t('Wie viele Kästchen sind am Ende gefärbt, links und rechts zusammen?', '¿Cuántos cuadritos tienen color al final, a la izquierda y a la derecha juntos?', 'How many squares are coloured in the end, left and right together?'), 16, () => gitterbild(true).flaechen.length, { fallen: [[8, t('Das ist nur eine Hälfte.', 'Eso es solo una mitad.', 'That is only one half.'), () => FELDER.length], [32, t('So viele Kästchen hat das ganze Gitter.', 'Esos son todos los cuadritos de la cuadrícula.', 'That is how many squares the whole grid has.'), () => 8 * 4]] }),
        zahl(t('Wie viele Kästchen liegen zwischen der Linie und dem Spiegelbild von A?', '¿Cuántos cuadritos hay entre la línea y el reflejo de A?', 'How many squares are there between the line and the mirror image of A?'), 2, () => 4 - 1 - A[0], { fallen: [[3, t('Das Kästchen selbst zählt nicht mit.', 'El propio cuadrito no cuenta.', 'The square itself does not count.'), () => 4 - A[0]], [1, t('Der Abstand zur Linie bleibt gleich wie links.', 'La distancia a la línea es la misma que a la izquierda.', 'The distance to the line is the same as on the left.')], [4, t('Zähle nur auf der rechten Seite.', 'Cuenta solo en el lado derecho.', 'Count only on the right side.'), () => 7 - 2 * A[0] - 1]] }),
        zahl(t('Wie viele gefärbte Kästchen berühren am Ende die dicke Linie mit einer ganzen Seite?', '¿Cuántos cuadritos de color tocan al final la línea gruesa con un lado entero?', 'In the end, how many coloured squares touch the thick line with a whole side?'), 6, () => 2 * FELDER.filter(([x]) => x === 3).length, { fallen: [[3, t('Auf der anderen Seite sind noch einmal so viele.', 'Del otro lado hay otros tantos.', 'There are just as many on the other side.'), () => FELDER.filter(([x]) => x === 3).length], [8, t('Ein Feld an der Linie ist leer. Links und rechts.', 'Un cuadrito junto a la línea está vacío. A cada lado.', 'One square next to the line is empty. On each side.'), () => 2 * 4]] }),
      ],
      tipp: t('Geh von der Linie aus gleich viele Kästchen nach links und nach rechts.', 'Desde la línea, avanza los mismos cuadritos a la izquierda y a la derecha.', 'From the line, go the same number of squares left and right.'),
      schritte: [
        s(t('Das Spiegelbild', 'El reflejo', 'The mirror image'), { figur: gitterbild(true), alt: t('Das fertige Bild: links 8 gefärbte Kästchen, rechts gespiegelt noch einmal 8.', 'El dibujo terminado: 8 cuadritos de color a la izquierda y otros 8 reflejados a la derecha.', 'The finished picture: 8 coloured squares on the left and another 8 mirrored on the right.') }, r`$$8+8=16$$`),
        s(t('Kästchen A', 'El cuadrito A', 'Square A'), t(r`Links liegen $2$ Kästchen dazwischen. Rechts sind es auch $2$.`, r`A la izquierda hay $2$ cuadritos en medio. A la derecha también $2$.`, r`On the left there are $2$ squares in between. On the right there are $2$ as well.`)),
        s(t('An der Linie', 'Junto a la línea', 'At the line'), t(r`Links berühren $3$ gefärbte Kästchen die Linie.`, r`A la izquierda, $3$ cuadritos de color tocan la línea.`, r`On the left, $3$ coloured squares touch the line.`), r`$$3+3=6$$`),
      ] },
    { id: 'versteckte-dreiecke', niveau: 3, punkte: 5, rechner: false,
      titel: t('Versteckte Dreiecke', 'Triángulos escondidos', 'Hidden triangles'),
      aufgabe: [t(r`In das große Dreieck sind $2$ Linien von der Spitze nach unten gezeichnet.`, r`En el triángulo grande hay $2$ líneas desde la punta hacia abajo.`, r`$2$ lines are drawn in the big triangle, from the top down.`), { figur: faecher(3), alt: t('Ein großes Dreieck. Zwei Linien von der Spitze zur unteren Seite teilen es in 3 Teile.', 'Un triángulo grande. Dos líneas desde la punta hasta el lado de abajo lo dividen en 3 partes.', 'A big triangle. Two lines from the top to the bottom side split it into 3 parts.') }],
      felder: [
        zahl(t('Wie viele kleine Dreiecke ohne Linie darin siehst du?', '¿Cuántos triángulos pequeños sin línea dentro ves?', 'How many small triangles with no line inside can you see?'), 3, () => dreiecke(3, 1), { fallen: [[2, t(r`Es sind $2$ Linien. Zähle die Teile dazwischen.`, r`Son $2$ líneas. Cuenta las partes.`, r`There are $2$ lines. Count the parts.`), () => 3 - 1]] }),
        zahl(t(r`Manche Dreiecke bestehen aus genau $2$ Teilen. Wie viele sind das?`, r`Algunos triángulos están formados por justo $2$ partes. ¿Cuántos son?`, r`Some triangles are made of exactly $2$ parts. How many are there?`), 2, () => dreiecke(3, 2), { fallen: [[1, t('Das mittlere Teil passt nach links und nach rechts.', 'La parte del medio va con la izquierda y con la derecha.', 'The middle part goes with the left one and with the right one.')], [3, t('Das linke und das rechte Teil liegen nicht nebeneinander.', 'La parte izquierda y la derecha no están juntas.', 'The left part and the right part are not next to each other.')]] }),
        zahl(t('Wie viele Dreiecke sind es insgesamt, auch das ganz große?', '¿Cuántos triángulos hay en total, también el más grande?', 'How many triangles are there in total, with the biggest one too?'), 6, () => dreiecke(3), { fallen: [[5, t('Das ganz große zählt auch.', 'El más grande también cuenta.', 'The biggest one counts too.'), () => dreiecke(3, 1) + dreiecke(3, 2)], [4, t(r`Die Dreiecke aus $2$ Teilen fehlen noch.`, r`Faltan los triángulos de $2$ partes.`, r`The triangles made of $2$ parts are missing.`), () => dreiecke(3, 1) + dreiecke(3, 3)], [3, t('Es sind auch größere Dreiecke versteckt.', 'También hay triángulos más grandes escondidos.', 'There are larger triangles hidden too.'), () => dreiecke(3, 1)]] }),
      ],
      tipp: t(r`Suche zuerst alle aus $1$ Teil, dann aus $2$ Teilen, dann aus $3$ Teilen.`, r`Busca primero los de $1$ parte, luego los de $2$ partes y al final los de $3$ partes.`, r`Look for all with $1$ part first, then with $2$ parts, then with $3$ parts.`),
      schritte: [
        s(t(r`Aus $1$ Teil`, r`De $1$ parte`, r`Made of $1$ part`), t(r`Das sind $3$ Dreiecke.`, r`Son $3$ triángulos.`, r`That is $3$ triangles.`)),
        s(t(r`Aus $2$ Teilen`, r`De $2$ partes`, r`Made of $2$ parts`), t(r`Links mit Mitte und Mitte mit rechts: $2$ Dreiecke.`, r`Izquierda con medio y medio con derecha: $2$ triángulos.`, r`Left with middle and middle with right: $2$ triangles.`)),
        s(t('Alle zusammen', 'Todos juntos', 'All together'), t('Dazu kommt das ganz große.', 'Además está el más grande.', 'Then there is the biggest one.'), r`$$3+2+1=6$$`),
      ] },
  ],
};
