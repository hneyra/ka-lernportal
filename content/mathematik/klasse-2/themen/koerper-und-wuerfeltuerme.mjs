import { t, r, s, zahl, wahl, quader, kugel, zylinder, kegel, pyramide, schild, zusammen, bauwerk, bauplan, gesehen, linie } from '../../../helfer.mjs';

const summe = (p) => p.flat().reduce((a, b) => a + b, 0);
const TREPPE = [[1, 3, 5]], PLAN = [[2, 3], [2, 0]], GEDREHT = [[3, 2], [0, 2]], BEISPIEL = [[2, 0, 3], [0, 1, 0]], GROSS = [[2, 2], [2, 2]];
/** Verschiedene Würfel, von denen man wenigstens eine Fläche sieht */
const sichtbar = (p) => new Set(gesehen(p).map((q) => String(q).split(',').slice(0, 3).join())).size;
const KOERPER = [t('Quader', 'prisma', 'cuboid'), t('Kugel', 'esfera', 'sphere'), t('Zylinder', 'cilindro', 'cylinder')];
const w = t('Würfel', 'cubo', 'cube'), P = t('Pyramide', 'pirámide', 'pyramid');
const sechs = zusammen({ x: [-0.4, 9.4], y: [-0.7, 6] },
  quader(1.5, 1.5, 1.5, [0, 0, 3.6]), quader(2.2, 1.2, 1.1, [3.2, 0, 3.6]), kugel([8, 3.6], 0.95), zylinder([1, 0.4], 0.8, 1.7), kegel([4.4, 0.4], 0.85, 1.9), pyramide([8, 0.2], 1.7, 2),
  schild([1, 3.5], w), schild([4.5, 3.5], KOERPER[0]), schild([8, 3.5], KOERPER[1]), schild([1, 0.1], KOERPER[2]), schild([4.4, 0.1], t('Kegel', 'cono', 'cone')), schild([8, 0.1], P));
const strand = zusammen({ gross: true, x: [-0.4, 8.6], y: [-0.7, 2.5] }, quader(1.5, 1.5, 1.5), zylinder([4, 0.4], 0.8, 1.7), pyramide([7.3, 0.1], 1.7, 2), schild([1, 0], 'A'), schild([4, 0.1], 'B'), schild([7.3, 0], 'C'));
const schachtel = (zwei) => zusammen({ x: [-1.4, 5.6], y: [-0.3, zwei ? 3.2 : 2.1] }, quader(3.6, 1.8, zwei ? 2.2 : 1.1), ...(zwei ? [{ strecken: [linie([0, 1.1], [3.6, 1.1]), linie([3.6, 1.1], [3.6 + 0.35 * 1.8, 1.1 + 0.35 * 1.8])] }] : []));
const vorn = t('vorn', 'delante', 'front');

export default {
  id: 'koerper-und-wuerfeltuerme', reihe: 150, bereich: 'geometrie', farbe: 'indigo', vorher: ['formen-und-spiegelbilder'],
  slug: t('koerper-und-wuerfeltuerme', 'cuerpos-y-torres-de-cubos', 'solids-and-cube-towers'),
  titel: t('Körper und Würfeltürme', 'Cuerpos y torres de cubos', 'Solids and cube towers'),
  kurz: t('Würfel, Kugel und Co. erkennen, Würfel zählen und nach Plan bauen.', 'Reconocer cubo, esfera y otros cuerpos, contar cubos y construir con un plano.', 'Recognise cubes, spheres and other solids, count cubes and build from a plan.'),
  suche: t(
    'Körper Würfel Quader Kugel Zylinder Kegel Pyramide Ecke Fläche Kante Würfelgebäude Bauplan Turm Geometrie Grundschule',
    'cuerpo cubo prisma esfera cilindro cono pirámide vértice cara arista construcción plano torre geometría primaria',
    'solid cube cuboid sphere cylinder cone pyramid corner face edge building plan tower geometry primary school',
  ),
  merke: [
    { titel: t('So heißen die Körper', 'Así se llaman los cuerpos', 'The names of the solids'), text: [
      { figur: sechs, alt: t('Sechs Körper mit Namen: Würfel, Quader, Kugel, Zylinder, Kegel und Pyramide.', 'Seis cuerpos con su nombre: cubo, prisma, esfera, cilindro, cono y pirámide.', 'Six solids with their names: cube, cuboid, sphere, cylinder, cone and pyramid.') },
      t('Einen Körper kannst du in die Hand nehmen. Eine Form liegt flach auf dem Papier.', 'Un cuerpo lo puedes tomar en la mano. Una figura está plana en el papel.', 'You can hold a solid in your hand. A shape lies flat on the paper.'),
    ] },
    { titel: t('Flächen und Ecken', 'Caras y vértices', 'Faces and corners'), text: [
      t(r`Eine **Fläche** ist glatt. Eine **Ecke** ist spitz. Quader und Würfel haben $6$ Flächen und $8$ Ecken.`, r`Una **cara** es lisa. Un **vértice** es una punta. El prisma y el cubo tienen $6$ caras y $8$ vértices.`, r`A **face** is flat. A **corner** is pointed. Cuboids and cubes have $6$ faces and $8$ corners.`),
      t('Die Kugel hat keine Ecke.', 'La esfera no tiene vértices.', 'A sphere has no corners.'),
    ] },
    { titel: t('Würfel zählen', 'Contar cubos', 'Counting cubes'), text: [
      { figur: bauwerk([[4, 1]]), alt: t('Zwei Türme nebeneinander: 4 Würfel hoch und 1 Würfel hoch.', 'Dos torres una al lado de la otra: de 4 cubos y de 1 cubo.', 'Two towers side by side: 4 cubes high and 1 cube high.') },
      t('Zähle Turm für Turm. Rechne dann plus.', 'Cuenta torre por torre. Después suma.', 'Count tower by tower. Then add.'), r`$$4+1=5$$`,
    ] },
    { titel: t('Der Bauplan', 'El plano', 'The plan'), text: [
      { figur: bauplan([[4, 1]], vorn), alt: t('Ein Bauplan mit zwei Feldern. Links steht 4, rechts steht 1.', 'Un plano con dos casillas. A la izquierda dice 4 y a la derecha 1.', 'A plan with two squares. It says 4 on the left and 1 on the right.') },
      t('So sieht das Bauwerk von oben aus. Jede Zahl sagt: So viele Würfel stehen hier übereinander.', 'Así se ve la construcción desde arriba. Cada número dice cuántos cubos hay uno sobre otro.', 'This is the building from above. Each number says how many cubes are stacked there.'),
    ] },
  ],
  beispiel: {
    aufgabe: [t('Jara baut nach diesem Plan. Wie viele Würfel braucht sie?', 'Jara construye con este plano. ¿Cuántos cubos necesita?', 'Jara builds from this plan. How many cubes does she need?'), { figur: bauplan(BEISPIEL, vorn), alt: t('Bauplan mit zwei Reihen. Hinten: 2, leer, 3. Vorn: leer, 1, leer.', 'Plano con dos filas. Atrás: 2, vacío, 3. Delante: vacío, 1, vacío.', 'Plan with two rows. Back: 2, empty, 3. Front: empty, 1, empty.') }],
    schritte: [
      s(t('Die Türme', 'Las torres', 'The towers'), { figur: bauwerk(BEISPIEL), alt: t('Drei Türme: hinten links 2 hoch, hinten rechts 3 hoch, vorn in der Mitte 1 Würfel.', 'Tres torres: atrás a la izquierda de 2, atrás a la derecha de 3 y delante en el medio 1 cubo.', 'Three towers: back left 2 high, back right 3 high, front middle 1 cube.') }),
      s(t('Zusammenzählen', 'Sumar', 'Add'), r`$$2+3+1=6$$`),
    ],
    antwort: t(r`Jara braucht $6$ Würfel.`, r`Jara necesita $6$ cubos.`, r`Jara needs $6$ cubes.`),
  },
  fehler: [
    { titel: t('Versteckte Würfel vergessen', 'Olvidar los cubos escondidos', 'Forgetting hidden cubes'), text: [
      t('Liegt ein Würfel weit oben? Dann sind darunter noch mehr. Zähle auch die verdeckten.', '¿Hay un cubo muy arriba? Entonces debajo hay más. Cuenta también los tapados.', 'Is there a cube high up? Then there are more below it. Count the covered ones too.')] },
    { titel: t('Quadrat oder Würfel?', '¿Cuadrado o cubo?', 'Square or cube?'), text: [
      t('Das Quadrat ist flach. Der Würfel ist ein Körper. Jede Seite vom Würfel ist ein Quadrat.', 'El cuadrado es plano. El cubo es un cuerpo. Cada cara del cubo es un cuadrado.', 'A square is flat. A cube is a solid. Each side of a cube is a square.')] },
    { titel: t('Den Plan umgedreht', 'Girar el plano', 'Turning the plan round'), text: [
      t('Schau, wo „vorn“ steht. Dreh den Plan so, dass „vorn“ bei dir ist.', 'Mira dónde dice «delante». Gira el plano para que quede hacia ti.', 'Look for the word “front”. Turn the plan so that it is next to you.')] },
  ],
  aufgaben: [
    { id: 'dinge-und-koerper', niveau: 1, punkte: 3, rechner: false,
      titel: t('Welcher Körper ist das?', '¿Qué cuerpo es?', 'Which solid is it?'),
      aufgabe: [t('Denk dir die Dinge ganz glatt.', 'Imagina las cosas muy lisas.', 'Imagine the things are perfectly smooth.')],
      felder: [
        wahl(t('Eine Streichholzschachtel ist fast wie …', 'Una caja de fósforos es casi…', 'A matchbox is almost a …'), [t('ein Quader', 'un prisma', 'cuboid'), t('eine Kugel', 'una esfera', 'sphere'), t('ein Zylinder', 'un cilindro', 'cylinder')], 0, 'begriff', { warum: [null, t('Die Schachtel hat Ecken. Sie ist nicht rund.', 'La caja tiene vértices. No es redonda.', 'The box has corners. It is not round.'), t('Bei der Schachtel ist keine Fläche ein Kreis.', 'En la caja ninguna cara es un círculo.', 'No face of the box is a circle.')] }),
        wahl(t('Eine Erbse ist fast wie …', 'Un guisante es casi…', 'A pea is almost a …'), [t('ein Zylinder', 'un cilindro', 'cylinder'), t('ein Quader', 'un prisma', 'cuboid'), t('eine Kugel', 'una esfera', 'sphere')], 2, 'begriff', { warum: [t('Die Erbse hat keine flache Stelle.', 'El guisante no tiene partes planas.', 'A pea has no flat parts.'), t('Die Erbse hat keine Ecken.', 'El guisante no tiene vértices.', 'A pea has no corners.'), null] }),
        wahl(t('Ein neues Stück Kreide hat an beiden Enden einen Kreis. Es ist fast wie …', 'Una tiza nueva tiene un círculo en cada punta. Es casi…', 'A new stick of chalk has a circle at each end. It is almost a …'), [t('eine Kugel', 'una esfera', 'sphere'), t('ein Zylinder', 'un cilindro', 'cylinder'), t('ein Kegel', 'un cono', 'cone')], 1, 'begriff', { warum: [t('Eine Kugel hat keine flache Stelle.', 'Una esfera no tiene partes planas.', 'A sphere has no flat parts.'), null, t('Der Kegel hat nur einen Kreis und eine Spitze.', 'El cono tiene un solo círculo y una punta.', 'A cone has only one circle and a point.')] }),
      ],
      tipp: t('Hat das Ding Ecken? Hat es flache Stellen?', '¿Tiene vértices? ¿Tiene partes planas?', 'Does it have corners? Does it have flat parts?'),
      schritte: [
        s(t('Streichholzschachtel', 'Caja de fósforos', 'Matchbox'), t(r`$8$ Ecken und $6$ flache Flächen: ein Quader.`, r`$8$ vértices y $6$ caras planas: un prisma.`, r`$8$ corners and $6$ flat faces: a cuboid.`)),
        s(t('Erbse', 'Guisante', 'Pea'), t('Überall rund: eine Kugel.', 'Redondo por todas partes: una esfera.', 'Round all over: a sphere.')),
        s(t('Kreide', 'Tiza', 'Chalk'), t('An jedem Ende ein Kreis: ein Zylinder.', 'Un círculo en cada punta: un cilindro.', 'A circle at each end: a cylinder.')),
      ] },
    { id: 'abdruck-im-sand', niveau: 1, punkte: 3, rechner: false,
      titel: t('Abdruck im Sand', 'Huellas en la arena', 'Prints in the sand'),
      aufgabe: [t('Drei Körper stehen im Sand. Drückst du sie fest, bleibt eine Form zurück.', 'Tres cuerpos están en la arena. Si los aprietas, queda una figura.', 'Three solids are standing in the sand. If you press them down, they leave a shape.'), { figur: strand, alt: t('Drei Körper: A ist ein Würfel, B ein stehender Zylinder, C eine Pyramide mit quadratischem Boden.', 'Tres cuerpos: A es un cubo, B un cilindro de pie y C una pirámide con base cuadrada.', 'Three solids: A is a cube, B a standing cylinder, C a pyramid with a square bottom.') }],
      felder: [
        wahl(t('Welcher Körper drückt hier einen Kreis in den Sand?', '¿Qué cuerpo deja aquí un círculo en la arena?', 'Which solid leaves a circle in the sand here?'), ['A', 'B', 'C'], 1, 'begriff', { warum: [t('Der Würfel drückt ein Quadrat in den Sand.', 'El cubo deja un cuadrado.', 'The cube leaves a square.'), null, t('Die Pyramide steht auf einem Quadrat.', 'La pirámide está apoyada en un cuadrado.', 'The pyramid is standing on a square.')] }),
        wahl(t('Du legst die Pyramide auf eine schräge Seite. Welche Form siehst du jetzt im Sand?', 'Acuestas la pirámide sobre un lado inclinado. ¿Qué figura ves ahora en la arena?', 'You lay the pyramid on one of its slanting sides. Which shape do you see in the sand now?'), [t('ein Quadrat', 'un cuadrado', 'a square'), t('einen Kreis', 'un círculo', 'a circle'), t('ein Dreieck', 'un triángulo', 'a triangle')], 2, 'begriff', { warum: [t('Das Quadrat ist nur ganz unten am Boden.', 'El cuadrado está solo en la base.', 'The square is only at the bottom.'), t('An der Pyramide ist nichts rund.', 'La pirámide no tiene nada redondo.', 'Nothing on the pyramid is round.'), null] }),
        zahl(t('Du drückst jede Fläche vom Würfel einmal in den Sand. Wie viele Quadrate entstehen?', 'Aprietas cada cara del cubo una vez en la arena. ¿Cuántos cuadrados quedan?', 'You press each face of the cube into the sand once. How many squares do you get?'), 6, () => 2 * 3, { fallen: [[3, t('So viele siehst du im Bild. Hinten und unten sind noch mehr.', 'Esas son las que ves. Atrás y abajo hay más.', 'That is how many you see. There are more behind and below.')], [4, t('Oben und unten zählen auch.', 'Arriba y abajo también cuentan.', 'The top and the bottom count too.'), () => 6 - 2], [8, t('Der Würfel hat acht Ecken. Gefragt sind die Flächen.', 'El cubo tiene ocho vértices. Se preguntan las caras.', 'The cube has eight corners. The question is about faces.')]] }),
      ],
      tipp: t('Nimm einen Bauklotz und drücke ihn in Knete.', 'Toma un bloque y apriétalo en plastilina.', 'Take a toy block and press it into modelling clay.'),
      schritte: [
        s(t('Der Kreis', 'El círculo', 'The circle'), t('Der Zylinder B steht auf einem Kreis.', 'El cilindro B está apoyado en un círculo.', 'Cylinder B is standing on a circle.')),
        s(t('Die Pyramide', 'La pirámide', 'The pyramid'), t('Ihre schrägen Seiten sind Dreiecke.', 'Sus lados inclinados son triángulos.', 'Its slanting sides are triangles.')),
        s(t('Der Würfel', 'El cubo', 'The cube'), t(r`Vorn, hinten, links, rechts, oben, unten: $6$ Quadrate.`, r`Delante, atrás, izquierda, derecha, arriba, abajo: $6$ cuadrados.`, r`Front, back, left, right, top, bottom: $6$ squares.`)),
      ] },
    { id: 'schachtel-bekleben', niveau: 2, punkte: 3, rechner: false,
      titel: t('Eine Schachtel bekleben', 'Decorar una caja', 'Decorating a box'),
      aufgabe: [t('Diese Schachtel ist ein Quader. Sie geht auch hinten und unten weiter.', 'Esta caja es un prisma. También sigue por detrás y por abajo.', 'This box is a cuboid. It goes on at the back and underneath too.'), { figur: schachtel(false), alt: t('Eine flache Schachtel, schräg von vorn gesehen.', 'Una caja plana vista en diagonal desde delante.', 'A flat box seen from the front at an angle.') }],
      felder: [
        zahl(t('Jede Fläche bekommt eine andere Farbe. Wie viele Farben sind das?', 'Cada cara recibe otro color. ¿Cuántos colores son?', 'Each face gets a different colour. How many colours is that?'), 6, () => 3 * 2, { fallen: [[3, t('So viele Flächen siehst du. Hinten sind noch mehr.', 'Esas son las caras que ves. Atrás hay más.', 'That is how many faces you see. There are more behind.')], [5, t('Der Boden zählt auch.', 'La base también cuenta.', 'The bottom counts too.'), () => 6 - 1], [4, t('Oben und unten zählen auch.', 'Arriba y abajo también cuentan.', 'The top and the bottom count too.'), () => 6 - 2]] }),
        zahl(t('Auf jede Ecke kommt ein Punkt. Wie viele Punkte sind das?', 'En cada vértice va un punto. ¿Cuántos puntos son?', 'Each corner gets a dot. How many dots is that?'), 8, () => 4 + 4, { fallen: [[7, t('Hinten unten ist noch eine Ecke versteckt.', 'Atrás, abajo, hay un vértice escondido.', 'There is one more corner hidden at the back.'), () => 8 - 1], [4, t('Das sind nur die Ecken oben. Unten sind auch welche.', 'Esos son solo los de arriba. Abajo también hay.', 'Those are only the corners at the top. There are some at the bottom too.')], [6, t('So viele Flächen sind es. Gefragt sind die Ecken.', 'Esas son las caras. Se preguntan los vértices.', 'That is the number of faces. The question is about corners.')]] }),
        zahl(t('Du klebst genau auf diese Schachtel noch eine gleiche. Jetzt ist es ein großer Quader. Wie viele Ecken hat er?', 'Pegas otra caja igual justo encima. Ahora es un prisma grande. ¿Cuántos vértices tiene?', 'You glue an equal box exactly on top. Now it is one big cuboid. How many corners does it have?'), 8, () => 2 * 2 * 2, { fallen: [[16, t('Wo sie zusammenkleben, ist keine Ecke mehr.', 'Donde se pegan ya no hay vértices.', 'There are no corners any more where they are glued.'), () => 8 + 8], [12, t('In der Mitte ist die Seite glatt. Dort ist keine Ecke.', 'En el medio el lado es liso. Ahí no hay vértices.', 'The side is flat in the middle. There is no corner there.'), () => 8 + 4]] }),
      ],
      tipp: t('Nimm eine echte Schachtel in die Hand und zähle.', 'Toma una caja de verdad y cuenta.', 'Take a real box in your hand and count.'),
      schritte: [
        s(t('Flächen', 'Caras', 'Faces'), t('Oben und unten, vorn und hinten, links und rechts:', 'Arriba y abajo, delante y atrás, izquierda y derecha:', 'Top and bottom, front and back, left and right:'), r`$$2+2+2=6$$`),
        s(t('Ecken', 'Vértices', 'Corners'), t('Oben vier und unten vier:', 'Cuatro arriba y cuatro abajo:', 'Four at the top and four at the bottom:'), r`$$4+4=8$$`),
        s(t('Zwei Schachteln', 'Dos cajas', 'Two boxes'), { figur: schachtel(true), alt: t('Zwei gleiche Schachteln genau übereinander.', 'Dos cajas iguales, una justo sobre la otra.', 'Two equal boxes, one exactly on top of the other.') }, t(r`Es ist wieder ein Quader. Er hat wieder $8$ Ecken.`, r`Es otra vez un prisma. Tiene otra vez $8$ vértices.`, r`It is a cuboid again. It has $8$ corners again.`)),
      ] },
    { id: 'steile-treppe', niveau: 2, punkte: 4, rechner: false,
      titel: t('Eine steile Treppe', 'Una escalera empinada', 'Steep stairs'),
      aufgabe: [t('Malte baut eine steile Treppe aus Würfeln.', 'Malte construye una escalera empinada de cubos.', 'Malte builds steep stairs out of cubes.'), { figur: bauwerk(TREPPE), alt: t('Drei Türme nebeneinander: 1, 3 und 5 Würfel hoch.', 'Tres torres una al lado de la otra: de 1, 3 y 5 cubos.', 'Three towers side by side: 1, 3 and 5 cubes high.') }],
      felder: [
        zahl(t('Wie viele Würfel sind es?', '¿Cuántos cubos son?', 'How many cubes are there?'), 9, () => summe(TREPPE), { fallen: [[3, t('So viele Türme sind es. Zähle die Würfel.', 'Esas son las torres. Cuenta los cubos.', 'That is the number of towers. Count the cubes.'), () => TREPPE[0].length], [8, t('Der einzelne Würfel zählt auch.', 'El cubo suelto también cuenta.', 'The single cube counts too.'), () => 3 + 5]] }),
        zahl(t('Die Treppe geht genauso weiter. Wie hoch wird der nächste Turm?', 'La escalera sigue igual. ¿Qué altura tiene la torre siguiente?', 'The stairs go on in the same way. How high is the next tower?'), 7, () => 2 * TREPPE[0][2] - TREPPE[0][1], { fallen: [[6, t(r`Es werden immer $2$ mehr, nicht $1$.`, r`Siempre son $2$ más, no $1$.`, r`It is always $2$ more, not $1$.`), () => 5 + 1], [8, t(r`Es werden immer $2$ mehr, nicht $3$.`, r`Siempre son $2$ más, no $3$.`, r`It is always $2$ more, not $3$.`), () => 5 + 3]] }),
        zahl(t('Wie viele Würfel sind es dann mit dem neuen Turm?', '¿Cuántos cubos son entonces con la torre nueva?', 'How many cubes are there then with the new tower?'), 16, () => summe([...TREPPE[0], 7]), { fallen: [[7, t('Das ist nur der neue Turm.', 'Eso es solo la torre nueva.', 'That is only the new tower.')], [12, t('Der neue Turm ist höher als der alte.', 'La torre nueva es más alta que la anterior.', 'The new tower is higher than the last one.'), () => 7 + 5], [15, t(r`Prüfe: $9+7$. Zuerst $1$ bis zum Zehner, dann noch $6$.`, r`Comprueba: $9+7$. Primero $1$ hasta la decena y luego $6$ más.`, r`Check: $9+7$. First $1$ up to the ten, then $6$ more.`)]] }),
      ],
      tipp: t('Schau, wie viele Würfel bei jeder Stufe dazukommen.', 'Mira cuántos cubos más tiene cada escalón.', 'See how many more cubes each step has.'),
      schritte: [
        s(t('Alle Würfel', 'Todos los cubos', 'All the cubes'), r`$$1+3+5=9$$`),
        s(t('Der nächste Turm', 'La torre siguiente', 'The next tower'), r`$$5+2=7$$`),
        s(t('Zusammen', 'En total', 'Altogether'), r`$$9+7=16$$`),
      ] },
    { id: 'plan-und-bauwerk', niveau: 2, punkte: 4, rechner: false,
      titel: t('Welches passt zum Plan?', '¿Cuál es la del plano?', 'Which one fits the plan?'),
      aufgabe: [t('Hier ist ein Bauplan:', 'Este es un plano:', 'Here is a plan:'), { figur: bauplan(PLAN, vorn), alt: t('Bauplan mit vier Feldern. Hinten: 2 und 3. Vorn: 2 und leer.', 'Plano con cuatro casillas. Atrás: 2 y 3. Delante: 2 y vacío.', 'Plan with four squares. Back: 2 and 3. Front: 2 and empty.') }, t('Das ist Bauwerk A:', 'Esta es la construcción A:', 'This is building A:'), { figur: bauwerk(GEDREHT), alt: t('Bauwerk A. Hinten links 3 hoch, hinten rechts 2 hoch, vorn rechts 2 hoch.', 'Construcción A. Atrás a la izquierda 3 de alto, atrás a la derecha 2, delante a la derecha 2.', 'Building A. Back left 3 high, back right 2 high, front right 2 high.') }, t('Und das ist Bauwerk B:', 'Y esta es la construcción B:', 'And this is building B:'), { figur: bauwerk(PLAN), alt: t('Bauwerk B. Hinten links 2 hoch, hinten rechts 3 hoch, vorn links 2 hoch.', 'Construcción B. Atrás a la izquierda 2 de alto, atrás a la derecha 3, delante a la izquierda 2.', 'Building B. Back left 2 high, back right 3 high, front left 2 high.') }],
      felder: [
        wahl(t('Welches Bauwerk passt genau zum Plan?', '¿Qué construcción es justo la del plano?', 'Which building fits the plan exactly?'), ['A', 'B'], 1, () => [GEDREHT, PLAN].findIndex((p) => String(p) === '2,3,2,0'), { warum: [t('Bei A ist der höchste Turm links. Im Plan ist er rechts.', 'En A la torre más alta está a la izquierda. En el plano está a la derecha.', 'In A the highest tower is on the left. In the plan it is on the right.'), null] }),
        zahl(t('Wie viele Würfel brauchst du für den Plan?', '¿Cuántos cubos necesitas para el plano?', 'How many cubes do you need for the plan?'), 7, () => summe(PLAN), { fallen: [[3, t('So viele Türme sind es. Zähle alle Würfel.', 'Esas son las torres. Cuenta todos los cubos.', 'That is the number of towers. Count all the cubes.'), () => PLAN.flat().filter(Boolean).length], [5, t(r`Die $2$ steht zweimal im Plan.`, r`El $2$ está dos veces en el plano.`, r`The $2$ is in the plan twice.`), () => 2 + 3]] }),
        zahl(t('Alle drei Türme sollen so hoch werden wie der höchste. Wie viele Würfel brauchst du noch?', 'Las tres torres deben ser tan altas como la más alta. ¿Cuántos cubos faltan?', 'All three towers should be as high as the highest one. How many more cubes do you need?'), 2, () => PLAN.flat().filter(Boolean).reduce((a, h) => a + 3 - h, 0), { fallen: [[1, t(r`Zwei Türme sind zu niedrig. Jeder braucht $1$ Würfel.`, r`Hay dos torres bajas. Cada una necesita $1$ cubo.`, r`Two towers are too low. Each one needs $1$ cube.`)], [9, t('So viele sind es dann insgesamt.', 'Esos son entonces en total.', 'That is how many there are in total then.'), () => 3 * 3], [5, t('Das leere Feld bleibt leer.', 'La casilla vacía sigue vacía.', 'The empty square stays empty.'), () => 4 * 3 - 7]] }),
      ],
      tipp: t(r`Suche zuerst den Turm mit $3$ Würfeln.`, r`Busca primero la torre de $3$ cubos.`, r`Look for the tower with $3$ cubes first.`),
      schritte: [
        s(t('Vergleichen', 'Comparar', 'Compare'), t('Im Plan steht der höchste Turm hinten rechts. Das ist bei B so.', 'En el plano, la torre más alta está atrás a la derecha. Así es en B.', 'In the plan the highest tower is at the back right. That is how it is in B.')),
        s(t('Alle Würfel', 'Todos los cubos', 'All the cubes'), r`$$2+3+2=7$$`),
        s(t('Gleich hoch', 'De igual altura', 'The same height'), t('Zwei Türme brauchen je einen Würfel:', 'Dos torres necesitan un cubo cada una:', 'Two towers need one cube each:'), r`$$1+1=2$$`),
      ] },
    { id: 'der-grosse-wuerfel', niveau: 3, punkte: 4, rechner: false,
      titel: t('Der große Würfel', 'El cubo grande', 'The big cube'),
      aufgabe: [t('Aus kleinen Würfeln wird ein großer Würfel. Innen ist kein Loch.', 'Con cubos pequeños se hace un cubo grande. Dentro no hay huecos.', 'Small cubes make one big cube. There is no hole inside.'), { figur: bauwerk(GROSS), alt: t('Ein großer Würfel: 2 kleine Würfel breit, 2 tief und 2 hoch.', 'Un cubo grande: 2 cubos pequeños de ancho, 2 de fondo y 2 de alto.', 'A big cube: 2 small cubes wide, 2 deep and 2 high.') }],
      felder: [
        zahl(t('Wie viele kleine Würfel liegen in der unteren Schicht?', '¿Cuántos cubos pequeños hay en la capa de abajo?', 'How many small cubes are in the bottom layer?'), 4, () => GROSS.flat().length, { fallen: [[3, t('Hinten in der unteren Schicht ist einer versteckt.', 'Atrás, en la capa de abajo, hay uno escondido.', 'One is hidden at the back of the bottom layer.'), () => 4 - 1], [2, t('Die Schicht ist auch zwei Würfel tief.', 'La capa también tiene dos cubos de fondo.', 'The layer is two cubes deep as well.')]] }),
        zahl(t('Wie viele kleine Würfel sind es insgesamt?', '¿Cuántos cubos pequeños son en total?', 'How many small cubes are there in total?'), 8, () => summe(GROSS), { fallen: [[7, t('So viele siehst du. Einer ist versteckt.', 'Esos son los que ves. Hay uno escondido.', 'That is how many you see. One is hidden.'), () => sichtbar(GROSS)], [12, t('Du hast Quadrate gezählt, nicht Würfel.', 'Contaste cuadrados, no cubos.', 'You counted squares, not cubes.'), () => gesehen(GROSS).length], [6, t(r`Zähle in Schichten: unten $4$, oben $4$.`, r`Cuenta por capas: $4$ abajo y $4$ arriba.`, r`Count in layers: $4$ below, $4$ above.`)]] }),
        zahl(t('Wie viele kleine Würfel kannst du im Bild gar nicht sehen?', '¿Cuántos cubos pequeños no se ven en el dibujo?', 'How many small cubes can you not see at all in the picture?'), 1, () => summe(GROSS) - sichtbar(GROSS), { fallen: [[4, t('Von den hinteren Würfeln siehst du manche oben oder an der Seite.', 'De los cubos de atrás, algunos se ven arriba o al lado.', 'You can see some of the back cubes from the top or the side.')], [0, t('Schau unten hinten links.', 'Mira abajo, atrás, a la izquierda.', 'Look at the bottom, at the back left.')]] }),
        zahl(t(r`Der nächste große Würfel ist $3$ kleine Würfel breit, $3$ tief und $3$ hoch. Wie viele liegen dort in der unteren Schicht?`, r`El siguiente cubo grande tiene $3$ cubos pequeños de ancho, $3$ de fondo y $3$ de alto. ¿Cuántos hay en su capa de abajo?`, r`The next big cube is $3$ small cubes wide, $3$ deep and $3$ high. How many are in its bottom layer?`), 9, () => Array(3).fill(3).reduce((a, b) => a + b, 0), { fallen: [[6, t(r`Es sind $3$ Reihen mit je $3$ Würfeln.`, r`Son $3$ filas de $3$ cubos.`, r`There are $3$ rows of $3$ cubes.`), () => 3 + 3], [27, t('So viele hat der ganze Würfel. Gefragt ist nur eine Schicht.', 'Esos tiene el cubo entero. Se pregunta solo una capa.', 'That is the whole cube. The question is about one layer.'), () => 3 * 3 * 3], [5, t('Zähle auch die Würfel hinten.', 'Cuenta también los cubos de atrás.', 'Count the cubes at the back too.')]] }),
      ],
      tipp: t('Baue ihn nach. Nimm dann Schicht für Schicht weg.', 'Constrúyelo. Después quita capa por capa.', 'Build it. Then take it apart layer by layer.'),
      schritte: [
        s(t('Eine Schicht', 'Una capa', 'One layer'), r`$$2+2=4$$`),
        s(t('Zwei Schichten', 'Dos capas', 'Two layers'), r`$$4+4=8$$`),
        s(t('Versteckt', 'Escondido', 'Hidden'), t(r`Unten hinten links steckt $1$ Würfel.`, r`Abajo, atrás, a la izquierda, hay $1$ cubo.`, r`There is $1$ cube at the bottom, at the back left.`)),
        s(t('Der nächste Würfel', 'El cubo siguiente', 'The next cube'), r`$$3+3+3=9$$`),
      ] },
  ],
};
