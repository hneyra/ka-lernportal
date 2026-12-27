import { t, r, s, zahl, wahl, reihe, kasten, rand, zusammen } from '../../../helfer.mjs';

/** Reihe aus Formen: D Dreieck, K Kreis, Q Quadrat, ? leeres Feld */
const FORM = { D: ['Dreieck', 'triángulo', 'triangle'], K: ['Kreis', 'círculo', 'circle'], Q: ['Quadrat', 'cuadrado', 'square'], '?': ['Fragezeichen', 'signo de pregunta', 'question mark'] };
const einzeln = (f, x) => (f === 'K' ? { sektoren: [{ m: [x, 0], r: 0.38, von: 0, bis: 360 }], boegen: [{ m: [x, 0], r: 0.38, von: 0, bis: 360, stil: 'achse' }] } : f === '?' ? { texte: [{ p: [x, 0], n: '?', lage: 'm' }] } : ((e) => ({ flaechen: [{ ecken: e, stil: 'sek' }], strecken: rand(e, 'achse') }))(f === 'Q' ? kasten(x - 0.35, -0.35, x + 0.35, 0.35) : [[x - 0.42, -0.36], [x + 0.42, -0.36], [x, 0.4]]));
const formen = (l) => { const n = l.length, b = Math.max(0, (7 - n) / 2); return { figur: zusammen({ gross: true, x: [-0.6 - b, n - 0.4 + b], y: [-0.6, 0.6] }, ...[...l].map((f, i) => einzeln(f, i))), alt: t(...[0, 1, 2].map((k) => `${['Formen', 'Figuras', 'Shapes'][k]}: ${[...l].map((f) => FORM[f][k]).join(', ')}.`)) }; };
const TEIL = 'DKQK', muster = (n) => Array.from({ length: n }, (_, i) => TEIL[i % TEIL.length]).join('');
/** Rechte Winkel aus Punkten: Bild n hat 2n + 1 Punkte */
const winkel = (n) => [...Array.from({ length: n + 1 }, (_, i) => [0, i]), ...Array.from({ length: n }, (_, i) => [i + 1, 0])];
const bilder = { x: [-0.8, 11.6], y: [-1.4, 3.5], ...(() => { let x = 0; const punkte = [], texte = []; for (const n of [1, 2, 3]) { punkte.push(...winkel(n).map(([a, b]) => ({ p: [x + a, b], voll: true }))); texte.push({ p: [x + n / 2, -0.4], n: String(n), lage: 'u' }); x += n + 2.6; } return { punkte, texte }; })() };
/** Folge aus einer Regel, die sich wiederholt */
const folge = (start, regel, n) => { const l = [start]; for (let i = 0; l.length < n; i++) l.push(l.at(-1) + regel[i % regel.length]); return l; };
/** Perlenkette: h klein, d groß. Größe statt Farbe: Das gilt auch im dunklen Modus und für Farbenblinde. */
const KETTE = 'hhd', perlen = (n) => Array.from({ length: n }, (_, i) => KETTE[i % 3]);
const PR = { h: 0.32, d: 0.62 };
const kette = (n) => {
  let x = 0;
  const teile = perlen(n).map((p) => { const r = PR[p], m = [x + 0.14 + r, 0], von = x; x = m[0] + r; return { m, r, von, stil: p === 'd' ? 'sek' : 'haupt' }; });
  return { x: [-0.8, x + 0.8], y: [-0.9, 0.9], flaechen: [], sektoren: teile.map(({ m, r, stil }) => ({ m, r, von: 0, bis: 360, stil })), boegen: teile.map(({ m, r }) => ({ m, r, von: 0, bis: 360, stil: 'achse' })), strecken: [...teile.map(({ m, r, von }, i) => ({ von: [i ? von : -0.4, 0], nach: [m[0] - r, 0], stil: 'achse' })), { von: [x, 0], nach: [x + 0.4, 0], stil: 'achse' }] };
};
/** Position der k-ten großen Perle, durch Abzählen */
const dunkel = (k) => { let n = 0, i = -1; while (n < k) { i++; if (KETTE[i % 3] === 'd') n++; } return i + 1; };

export default {
  id: 'muster-und-reihen', reihe: 170, bereich: 'muster', farbe: 'pink', vorher: ['plus-ueber-den-zehner', 'minus-ueber-den-zehner'],
  slug: t('muster-und-reihen', 'patrones-y-series', 'patterns-and-sequences'),
  titel: t('Muster und Reihen', 'Patrones y series', 'Patterns and sequences'),
  kurz: t('Die Regel finden und weitermachen: mit Formen, Punkten und Zahlen.', 'Encontrar la regla y seguir: con figuras, puntos y números.', 'Find the rule and carry on: with shapes, dots and numbers.'),
  suche: t(
    'Muster Reihe Zahlenfolge Zahlenreihe Regel fortsetzen weiter nächste Zahl Perlen Formen Knobeln Grundschule',
    'patrón serie sucesión secuencia regla continuar siguiente número cuentas figuras acertijo primaria',
    'pattern sequence number row rule continue next number beads shapes puzzle primary school',
  ),
  merke: [
    { titel: t('Ein Teil wiederholt sich', 'Una parte se repite', 'One part repeats'), text: [
      formen('DDQDDQDDQ'),
      t('Suche das Stück, das immer wieder kommt. Hier sind es zwei Dreiecke und ein Quadrat.', 'Busca el trozo que vuelve una y otra vez. Aquí son dos triángulos y un cuadrado.', 'Look for the piece that comes again and again. Here it is two triangles and one square.'),
    ] },
    { titel: t('Zahlen mit einer Regel', 'Números con una regla', 'Numbers with a rule'), text: [
      reihe([8, 11, 14, 17]),
      t(r`Schau von Zahl zu Zahl: Es sind immer $3$ mehr. Die Regel heißt plus $3$.`, r`Mira de número en número: siempre son $3$ más. La regla es más $3$.`, r`Look from number to number: it is always $3$ more. The rule is plus $3$.`),
      r`$$17+3=20$$`,
    ] },
    { titel: t('Zwei Regeln im Wechsel', 'Dos reglas que se turnan', 'Two rules taking turns'), text: [
      reihe([12, 17, 14, 19, 16]),
      t(r`Erst plus $5$, dann minus $3$, dann wieder plus $5$.`, r`Primero más $5$, después menos $3$ y otra vez más $5$.`, r`First plus $5$, then minus $3$, then plus $5$ again.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t('Welche Zahl steht im Feld A?', '¿Qué número va en la casilla A?', 'Which number goes in box A?'), reihe([41, 36, 31, 'A'])],
    schritte: [
      s(t('Die Regel', 'La regla', 'The rule'), r`$$41-36=5$$`, r`$$36-31=5$$`, t(r`Es wird immer $5$ weniger.`, r`Siempre es $5$ menos.`, r`It is always $5$ less.`)),
      s(t('Weiter', 'Seguir', 'Carry on'), r`$$31-5=26$$`),
    ],
    antwort: t(r`Im Feld A steht $26$.`, r`En la casilla A va $26$.`, r`$26$ goes in box A.`),
  },
  fehler: [
    { titel: t('Nur zwei Zahlen angeschaut', 'Mirar solo dos números', 'Looking at only two numbers'), text: [
      t('Prüfe die Regel bei allen Zahlen. Vielleicht wechseln sich zwei Regeln ab.', 'Prueba la regla con todos los números. Quizá se turnan dos reglas.', 'Check the rule with all the numbers. Maybe two rules take turns.')] },
    { titel: t('Das Muster falsch geteilt', 'Cortar mal el patrón', 'Splitting the pattern wrongly'), text: [
      t('Kreise das Stück ein, das sich wiederholt. Beginne ganz links.', 'Encierra el trozo que se repite. Empieza por la izquierda.', 'Circle the piece that repeats. Start at the far left.')] },
    { titel: t('In die falsche Richtung', 'En la dirección equivocada', 'In the wrong direction'), text: [
      t('Werden die Zahlen kleiner? Dann rechne minus.', '¿Los números bajan? Entonces resta.', 'Are the numbers getting smaller? Then subtract.')] },
  ],
  aufgaben: [
    { id: 'formen-weiter', niveau: 1, punkte: 3, rechner: false,
      titel: t('Formen in der Reihe', 'Figuras en fila', 'Shapes in a row'),
      aufgabe: [t('Dieses Muster geht immer so weiter.', 'Este patrón sigue siempre igual.', 'This pattern goes on in the same way.'), formen(`${muster(7)}?`)],
      felder: [
        wahl(t('Welche Form kommt an die Stelle vom Fragezeichen?', '¿Qué figura va en el lugar del signo de pregunta?', 'Which shape goes in place of the question mark?'), [t('Dreieck', 'triángulo', 'triangle'), t('Kreis', 'círculo', 'circle'), t('Quadrat', 'cuadrado', 'square')], 1, () => ['D', 'K', 'Q'].indexOf(muster(8)[7]), { warum: [t('Nach dem Quadrat kommt erst noch ein Kreis.', 'Después del cuadrado viene primero un círculo.', 'After the square there is a circle first.'), null, t('Zwei Quadrate stehen nie nebeneinander.', 'Nunca hay dos cuadrados juntos.', 'There are never two squares side by side.')] }),
        wahl(t('Und welche Form kommt danach?', '¿Y qué figura viene después?', 'And which shape comes after that?'), [t('Dreieck', 'triángulo', 'triangle'), t('Kreis', 'círculo', 'circle'), t('Quadrat', 'cuadrado', 'square')], 0, () => ['D', 'K', 'Q'].indexOf(muster(9)[8]), { warum: [null, t('Zwei Kreise stehen nie nebeneinander.', 'Nunca hay dos círculos juntos.', 'There are never two circles side by side.'), t('Das Quadrat war gerade erst da. Jetzt fängt das Stück neu an.', 'El cuadrado acaba de salir. Ahora el trozo empieza de nuevo.', 'The square was only just there. Now the piece starts again.')] }),
        zahl(t(r`Du malst das Muster, bis es $12$ Formen sind. Wie viele Kreise sind dabei?`, r`Dibujas el patrón hasta tener $12$ figuras. ¿Cuántos círculos hay?`, r`You draw the pattern until there are $12$ shapes. How many circles are there?`), 6, () => [...muster(12)].filter((f) => f === 'K').length, { fallen: [[3, t('In jedem Stück sind zwei Kreise.', 'En cada trozo hay dos círculos.', 'There are two circles in each piece.'), () => 12 / 4], [4, t(r`Das sind erst $8$ Formen. Male bis $12$ weiter.`, r`Eso son solo $8$ figuras. Sigue hasta $12$.`, r`That is only $8$ shapes. Go on to $12$.`), () => [...muster(8)].filter((f) => f === 'K').length]] }),
      ],
      tipp: t('Suche das Stück, das sich wiederholt. Es hat vier Formen.', 'Busca el trozo que se repite. Tiene cuatro figuras.', 'Look for the piece that repeats. It has four shapes.'),
      schritte: [
        s(t('Das Stück', 'El trozo', 'The piece'), formen(TEIL), t('Nach dem Quadrat kommt ein Kreis. Dann beginnt es wieder mit dem Dreieck.', 'Después del cuadrado viene un círculo. Luego empieza otra vez con el triángulo.', 'After the square comes a circle. Then it starts again with the triangle.')),
        s(t('Zwölf Formen', 'Doce figuras', 'Twelve shapes'), t(r`Das sind $3$ Stücke. In jedem sind $2$ Kreise.`, r`Son $3$ trozos. En cada uno hay $2$ círculos.`, r`That is $3$ pieces. There are $2$ circles in each.`), r`$$3\mal2=6$$`),
      ] },
    { id: 'hinauf-und-hinunter', niveau: 1, punkte: 3, rechner: false,
      titel: t('Hinauf und hinunter', 'Hacia arriba y hacia abajo', 'Going up and going down'),
      aufgabe: [t('Jede Reihe hat ihre eigene Regel.', 'Cada serie tiene su propia regla.', 'Each row has its own rule.'), reihe([9, 13, 17, 21, 'A']), reihe([32, 29, 26, 23, 'B'])],
      felder: [
        zahl(t('Welche Zahl steht im Feld A?', '¿Qué número va en la casilla A?', 'Which number goes in box A?'), 25, () => folge(9, [4], 5)[4], { fallen: [[22, t(r`Es wird immer $4$ mehr, nicht $1$.`, r`Siempre son $4$ más, no $1$.`, r`It is always $4$ more, not $1$.`), () => 21 + 1], [17, t('Die Zahlen werden größer.', 'Los números suben.', 'The numbers are getting bigger.'), () => 21 - 4], [24, t(r`Zähle nach: Von $17$ bis $21$ sind es $4$.`, r`Cuenta otra vez: de $17$ a $21$ hay $4$.`, r`Count again: from $17$ to $21$ is $4$.`), () => 21 + 3]] }),
        zahl(t('Welche Zahl steht im Feld B?', '¿Qué número va en la casilla B?', 'Which number goes in box B?'), 20, () => folge(32, [-3], 5)[4], { fallen: [[26, t('Die Zahlen werden kleiner. Rechne minus.', 'Los números bajan. Resta.', 'The numbers are getting smaller. Subtract.'), () => 23 + 3], [19, t(r`Zähle nach: Von $26$ bis $23$ sind es $3$.`, r`Cuenta otra vez: de $26$ a $23$ hay $3$.`, r`Count again: from $26$ to $23$ is $3$.`), () => 23 - 4], [22, t(r`Es wird immer $3$ weniger, nicht $1$.`, r`Siempre son $3$ menos, no $1$.`, r`It is always $3$ less, not $1$.`), () => 23 - 1]] }),
        wahl(t('Die erste Reihe geht weiter. Welche Zahl kommt darin vor?', 'La primera serie sigue. ¿Qué número aparece en ella?', 'The first row goes on. Which number is in it?'), ['$31$', '$33$', '$35$'], 1, () => [31, 33, 35].findIndex((x) => folge(9, [4], 9).includes(x)), { warum: [t(r`Nach $29$ kommt $33$. Die $31$ wird übersprungen.`, r`Después de $29$ viene $33$. El $31$ se salta.`, r`After $29$ comes $33$. $31$ is skipped.`), null, t(r`Rechne weiter: $25$, $29$, $33$, $37$.`, r`Sigue: $25$, $29$, $33$, $37$.`, r`Carry on: $25$, $29$, $33$, $37$.`)] }),
      ],
      tipp: t('Schreib zwischen die Zahlen, wie viel dazukommt oder weggeht.', 'Escribe entre los números cuánto sube o cuánto baja.', 'Between the numbers, write how much is added or taken away.'),
      schritte: [
        s(t('Erste Reihe', 'Primera serie', 'First row'), t(r`Die Regel ist plus $4$.`, r`La regla es más $4$.`, r`The rule is plus $4$.`), r`$$21+4=25$$`),
        s(t('Zweite Reihe', 'Segunda serie', 'Second row'), t(r`Die Regel ist minus $3$.`, r`La regla es menos $3$.`, r`The rule is minus $3$.`), r`$$23-3=20$$`),
        s(t('Noch weiter', 'Un poco más', 'A bit further'), r`$$25+4=29$$`, r`$$29+4=33$$`),
      ] },
    { id: 'punkte-im-winkel', niveau: 2, punkte: 4, rechner: false,
      titel: t('Winkel aus Punkten', 'Escuadras de puntos', 'Corners made of dots'),
      aufgabe: [t('Diese Bilder werden immer größer.', 'Estos dibujos crecen cada vez más.', 'These pictures get bigger and bigger.'), { figur: bilder, alt: t('Drei Bilder aus Punkten in Form einer Ecke. Bild 1 hat 3 Punkte, Bild 2 hat 5 Punkte, Bild 3 hat 7 Punkte.', 'Tres dibujos de puntos en forma de escuadra. El dibujo 1 tiene 3 puntos, el dibujo 2 tiene 5 y el dibujo 3 tiene 7.', 'Three pictures of dots in the shape of a corner. Picture 1 has 3 dots, picture 2 has 5 dots, picture 3 has 7 dots.') }],
      felder: [
        zahl(t('Wie viele Punkte kommen bei jedem neuen Bild dazu?', '¿Cuántos puntos se agregan en cada dibujo nuevo?', 'How many dots are added in each new picture?'), 2, () => winkel(3).length - winkel(2).length, { fallen: [[1, t('Es kommt oben ein Punkt dazu und rechts auch einer.', 'Se agrega un punto arriba y otro a la derecha.', 'One dot is added at the top and one on the right.')], [3, t('So viele Punkte hat das erste Bild.', 'Esos puntos tiene el primer dibujo.', 'That is how many dots the first picture has.'), () => winkel(1).length]] }),
        zahl(t(r`Wie viele Punkte hat Bild $4$?`, r`¿Cuántos puntos tiene el dibujo $4$?`, r`How many dots does picture $4$ have?`), 9, () => winkel(4).length, { fallen: [[8, t(r`Es kommen $2$ Punkte dazu, nicht $1$.`, r`Se agregan $2$ puntos, no $1$.`, r`$2$ dots are added, not $1$.`), () => 7 + 1], [7, t(r`So viele hat Bild $3$.`, r`Esos tiene el dibujo $3$.`, r`That is picture $3$.`), () => winkel(3).length], [11, t(r`Das ist schon Bild $5$.`, r`Eso ya es el dibujo $5$.`, r`That is picture $5$ already.`), () => winkel(5).length]] }),
        zahl(t(r`Ein Bild hat $13$ Punkte. Welche Nummer hat es?`, r`Un dibujo tiene $13$ puntos. ¿Qué número de dibujo es?`, r`One picture has $13$ dots. What is its number?`), 6, () => { let n = 1; while (winkel(n).length < 13) n++; return n; }, { fallen: [[5, t(r`Bild $5$ hat $11$ Punkte.`, r`El dibujo $5$ tiene $11$ puntos.`, r`Picture $5$ has $11$ dots.`), () => (11 - 1) / 2], [7, t(r`Bild $7$ hat $15$ Punkte.`, r`El dibujo $7$ tiene $15$ puntos.`, r`Picture $7$ has $15$ dots.`), () => (15 - 1) / 2]] }),
      ],
      tipp: t('Male das nächste Bild. Wo kommen Punkte dazu?', 'Dibuja el siguiente. ¿Dónde se agregan puntos?', 'Draw the next picture. Where are dots added?'),
      schritte: [
        s(t('Die Regel', 'La regla', 'The rule'), t(r`$3$, $5$, $7$: Es kommen immer $2$ dazu, einer oben und einer rechts.`, r`$3$, $5$, $7$: siempre se agregan $2$, uno arriba y uno a la derecha.`, r`$3$, $5$, $7$: $2$ are always added, one at the top and one on the right.`)),
        s(t(r`Bild $4$`, r`Dibujo $4$`, r`Picture $4$`), r`$$7+2=9$$`),
        s(t(r`$13$ Punkte`, r`$13$ puntos`, r`$13$ dots`), t(r`Bild $5$ hat $11$ Punkte. Bild $6$ hat $13$.`, r`El dibujo $5$ tiene $11$ puntos. El dibujo $6$ tiene $13$.`, r`Picture $5$ has $11$ dots. Picture $6$ has $13$.`)),
      ] },
    { id: 'der-rutschige-hang', niveau: 2, punkte: 4, rechner: false,
      titel: t('Der rutschige Hang', 'La cuesta resbalosa', 'The slippery slope'),
      aufgabe: [t('Ein Esel klettert einen Hang hinauf. Nach jedem Schritt nach oben rutscht er ein Stück zurück. So hoch steht er:', 'Un burro sube por una cuesta. Después de cada paso resbala un poco hacia atrás. Estas son sus alturas:', 'A donkey climbs up a slope. After each step up it slips back a little. This is how high it stands:'), reihe([10, 16, 15, 'A', 20, 'B'])],
      felder: [
        zahl(t('Welche Zahl steht im Feld A?', '¿Qué número va en la casilla A?', 'Which number goes in box A?'), 21, () => folge(10, [6, -1], 6)[3], { fallen: [[14, t('Jetzt geht es wieder nach oben.', 'Ahora toca subir otra vez.', 'Now it goes up again.'), () => 15 - 1], [22, t(r`Rechne von der $15$ aus, nicht von der $16$.`, r`Calcula desde el $15$, no desde el $16$.`, r`Start from $15$, not from $16$.`), () => 16 + 6], [19, t(r`Danach muss er $1$ zurückrutschen und bei $20$ stehen.`, r`Después debe resbalar $1$ y quedar en $20$.`, r`After that it must slip back $1$ and stand at $20$.`), () => 20 - 1]] }),
        zahl(t('Welche Zahl steht im Feld B?', '¿Qué número va en la casilla B?', 'Which number goes in box B?'), 26, () => folge(10, [6, -1], 6)[5], { fallen: [[19, t('Jetzt geht es wieder nach oben.', 'Ahora toca subir otra vez.', 'Now it goes up again.'), () => 20 - 1], [25, t(r`Nach oben sind es immer $6$.`, r`Hacia arriba siempre son $6$.`, r`Going up is always $6$.`), () => 20 + 5]] }),
        zahl(t('Er geht einmal hoch und rutscht einmal zurück. Um wie viel ist er dann höher?', 'Sube una vez y resbala una vez. ¿Cuánto más alto está entonces?', 'It goes up once and slips back once. How much higher is it then?'), 5, () => folge(10, [6, -1], 3)[2] - 10, { fallen: [[6, t(r`Er rutscht danach $1$ zurück.`, r`Después resbala $1$ hacia atrás.`, r`It slips back $1$ after that.`), () => 16 - 10], [7, t('Zurückrutschen heißt minus.', 'Resbalar hacia atrás es restar.', 'Slipping back means minus.'), () => 6 + 1]] }),
      ],
      tipp: t('Hier wechseln sich zwei Regeln ab. Eine geht hoch, eine geht runter.', 'Aquí se turnan dos reglas. Una sube y la otra baja.', 'Two rules take turns here. One goes up, one goes down.'),
      schritte: [
        s(t('Die Regeln', 'Las reglas', 'The rules'), r`$$10+6=16$$`, r`$$16-1=15$$`),
        s(t('Die Felder', 'Las casillas', 'The boxes'), r`$$15+6=21$$`, r`$$20+6=26$$`),
        s(t('Hoch und zurück', 'Subir y resbalar', 'Up and back'), r`$$6-1=5$$`),
      ] },
    { id: 'der-fehlerteufel', niveau: 2, punkte: 4, rechner: false,
      titel: t('Eine Zahl stimmt nicht', 'Un número está mal', 'One number is wrong'),
      aufgabe: [t('Eigentlich wird es immer gleich viel mehr. Aber eine Zahl ist falsch.', 'En realidad siempre sube lo mismo. Pero un número está mal.', 'It should always go up by the same amount. But one number is wrong.'), reihe([5, 11, 17, 24, 29])],
      felder: [
        zahl(t('Welche Zahl ist falsch?', '¿Qué número está mal?', 'Which number is wrong?'), 24, () => [5, 11, 17, 24, 29].find((x, i) => x !== folge(5, [6], 5)[i]), { fallen: [[29, t(r`Die $29$ stimmt: Von $5$ aus kommst du mit viermal plus $6$ dorthin.`, r`El $29$ está bien: desde $5$ llegas con cuatro veces más $6$.`, r`$29$ is right: from $5$ you get there with plus $6$ four times.`), () => 5 + 4 * 6], [17, t(r`Von $11$ bis $17$ sind es $6$, genau wie davor.`, r`De $11$ a $17$ hay $6$, igual que antes.`, r`From $11$ to $17$ is $6$, the same as before.`), () => 11 + 6]] }),
        zahl(t('Welche Zahl gehört dorthin?', '¿Qué número va ahí?', 'Which number belongs there?'), 23, () => (17 + 29) / 2, { fallen: [[22, t(r`Die Regel ist plus $6$, nicht plus $5$.`, r`La regla es más $6$, no más $5$.`, r`The rule is plus $6$, not plus $5$.`), () => 17 + 5], [24, t('Das ist die falsche Zahl.', 'Ese es el número que está mal.', 'That is the wrong number.')], [25, t(r`Zähle nach: Von $17$ aus $6$ weiter.`, r`Cuenta otra vez: $6$ más desde $17$.`, r`Count again: $6$ on from $17$.`), () => 17 + 8]] }),
        zahl(t(r`Welche Zahl kommt nach der $29$?`, r`¿Qué número viene después del $29$?`, r`Which number comes after $29$?`), 35, () => folge(5, [6], 6)[5], { fallen: [[34, t(r`Die Regel ist plus $6$, nicht plus $5$.`, r`La regla es más $6$, no más $5$.`, r`The rule is plus $6$, not plus $5$.`), () => 29 + 5], [36, t(r`Die Regel ist plus $6$, nicht plus $7$.`, r`La regla es más $6$, no más $7$.`, r`The rule is plus $6$, not plus $7$.`), () => 29 + 7], [30, t('Rechne mit der Regel weiter, nicht nur um eins.', 'Sigue con la regla, no solo uno más.', 'Carry on with the rule, not just by one.'), () => 29 + 1]] }),
      ],
      tipp: t('Rechne von jeder Zahl zur nächsten. Wo passt es nicht?', 'Calcula de cada número al siguiente. ¿Dónde no cuadra?', 'Work out the step from each number to the next. Where does it not fit?'),
      schritte: [
        s(t('Die Regel', 'La regla', 'The rule'), r`$$5+6=11$$`, r`$$11+6=17$$`),
        s(t('Der Fehler', 'El error', 'The mistake'), r`$$17+6=23$$`, t(r`Dort steht aber $24$. Mit $23$ passt auch die $29$.`, r`Pero ahí dice $24$. Con $23$ también cuadra el $29$.`, r`But it says $24$ there. With $23$, the $29$ fits too.`)),
        s(t('Weiter', 'Seguir', 'Carry on'), r`$$29+6=35$$`),
      ] },
    { id: 'die-perlenkette', niveau: 3, punkte: 5, rechner: false,
      titel: t('Die Perlenkette', 'El collar', 'The bead necklace'),
      aufgabe: [t('Thea fädelt Perlen auf: immer zwei kleine, dann eine große. So fängt die Kette an:', 'Thea ensarta cuentas: siempre dos pequeñas y después una grande. Así empieza el collar:', 'Thea threads beads: always two small ones, then a big one. This is how the necklace starts:'), { figur: kette(9), alt: t('Eine Kette mit 9 Perlen: immer zwei kleine, dann eine große.', 'Un collar con 9 cuentas: siempre dos pequeñas y después una grande.', 'A necklace with 9 beads: always two small ones, then a big one.') }],
      felder: [
        zahl(t('Die wievielte Perle ist die vierte große?', '¿En qué lugar del collar está la cuarta grande?', 'Counting from the start, what number is the fourth big bead?'), 12, () => dunkel(4), { fallen: [[4, t('Zähle alle Perlen, auch die kleinen.', 'Cuenta todas, también las pequeñas.', 'Count all the beads, the small ones too.')], [9, t('Das ist die dritte große.', 'Esa es la tercera grande.', 'That is the third big one.'), () => dunkel(3)], [8, t('So viele kleine sind es bis dahin. Zähle auch die großen.', 'Esas son las pequeñas hasta ahí. Cuenta también las grandes.', 'That is how many small ones there are by then. Count the big ones too.'), () => 4 * 2]] }),
        zahl(t(r`Die fertige Kette hat $6$ große Perlen und hört mit einer großen auf. Wie viele kleine hat sie?`, r`El collar terminado tiene $6$ cuentas grandes y acaba en una grande. ¿Cuántas pequeñas tiene?`, r`The finished necklace has $6$ big beads and ends with a big one. How many small ones does it have?`), 12, () => perlen(dunkel(6)).filter((p) => p === 'h').length, { fallen: [[6, t('Zu jeder großen gehören zwei kleine.', 'Por cada grande hay dos pequeñas.', 'There are two small ones for each big one.')], [18, t('So viele Perlen sind es insgesamt.', 'Esas son todas las cuentas.', 'That is all the beads.'), () => dunkel(6)], [3, t('Es sind mehr kleine als große.', 'Hay más pequeñas que grandes.', 'There are more small ones than big ones.'), () => 6 / 2]] }),
        wahl(t(r`Thea fädelt weiter auf. Wie ist die Perle Nummer $20$?`, r`Thea sigue. ¿Cómo es la cuenta número $20$?`, r`Thea carries on. What size is bead number $20$?`), [t('klein', 'pequeña', 'small'), t('groß', 'grande', 'big')], 0, () => (perlen(20).at(-1) === 'h' ? 0 : 1), { warum: [null, t(r`Groß sind die Perlen $3$, $6$, $9$, …, $18$, $21$.`, r`Las grandes son las cuentas $3$, $6$, $9$, …, $18$, $21$.`, r`The big ones are beads $3$, $6$, $9$, …, $18$, $21$.`)] }),
      ],
      tipp: t('Ein Stück hat drei Perlen. Zähle in Dreierschritten.', 'Un trozo tiene tres cuentas. Cuenta de tres en tres.', 'One piece has three beads. Count in threes.'),
      schritte: [
        s(t('Die vierte große', 'La cuarta grande', 'The fourth big one'), t('Jede dritte Perle ist groß:', 'Cada tercera cuenta es grande:', 'Every third bead is big:'), r`$$4\mal3=12$$`),
        s(t('Kleine Perlen', 'Cuentas pequeñas', 'Small beads'), r`$$6\mal2=12$$`),
        s(t(r`Perle $20$`, r`Cuenta $20$`, r`Bead $20$`), t(r`$18$ und $21$ sind groß. Dazwischen sind $19$ und $20$ klein.`, r`La $18$ y la $21$ son grandes. En medio, la $19$ y la $20$ son pequeñas.`, r`$18$ and $21$ are big. In between, $19$ and $20$ are small.`)),
      ] },
  ],
};
