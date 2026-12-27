import { t, r, s, zahl, feld, reihe, tafel, kasten, rand, umriss } from '../../../helfer.mjs';

/** Der unabhängige Rechenweg: mal als wiederholtes Plus; fehlende Faktoren durch Probieren */
const mal = (a, b) => Array(a).fill(b).reduce((x, y) => x + y, 0);
const suche = (p) => { const l = Array.from({ length: 101 }, (_, i) => i).filter(p); if (l.length !== 1) throw new Error(`${l.length} Lösungen`); return l[0]; };
/** Eine Windmühle mit 4 Flügeln */
const fluegel = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([a, b]) => [[0, 0], [a * 1.7, b * 1.3], [a * 1.3, b * 1.7]]);
const turm = [[-0.75, -3.4], [0.75, -3.4], [0.45, 0], [-0.45, 0]];
const windmuehle = { x: [-5, 5], y: [-3.6, 1.9], flaechen: [{ ecken: turm }, ...fluegel.map((e) => ({ ecken: e, stil: 'sek' }))], strecken: [...rand(turm, 'achse'), ...fluegel.flatMap((e) => umriss(e)), ...umriss(kasten(-0.2, -3.4, 0.2, -2.6))] };

export default {
  id: 'einmaleins-reihen', reihe: 70, bereich: 'mal-geteilt', farbe: 'indigo', vorher: ['von-plus-zu-mal'],
  slug: t('einmaleins-reihen', 'aprender-las-tablas', 'learning-times-tables'),
  titel: t('Die Einmaleins-Reihen', 'Aprender las tablas', 'Learning the times tables'),
  kurz: t('Leichte Reihen zuerst. Sie helfen dir bei den schweren.', 'Primero las tablas fáciles. Te ayudan con las difíciles.', 'Easy tables first. They help you with the hard ones.'),
  suche: t(
    'kleines Einmaleins Malreihen Zweierreihe Fünferreihe Zehnerreihe Neunerreihe Siebenerreihe Kernaufgaben Nachbaraufgaben verdoppeln Trick Grundschule',
    'tabla del dos tabla del cinco tabla del diez tabla del nueve tabla del siete tablas de multiplicar trucos doblar vecinos primaria',
    'two times table five times table ten times table nine times table seven times table tricks doubling neighbours primary school',
  ),
  merke: [
    { titel: t('Die leichten Reihen', 'Las tablas fáciles', 'The easy tables'), text: [
      reihe([5, 10, 15, 20, 25]),
      t(r`Die Reihe der $5$: Am Ende steht $5$ oder $0$.`, r`La tabla del $5$: al final hay $5$ o $0$.`, r`The $5$ times table: it ends in $5$ or $0$.`),
      t(r`Die Reihe der $10$: Am Ende steht $0$.`, r`La tabla del $10$: al final hay $0$.`, r`The $10$ times table: it ends in $0$.`),
      t(r`Die Reihe der $2$: Das sind die geraden Zahlen.`, r`La tabla del $2$: son los números pares.`, r`The $2$ times table: these are the even numbers.`),
    ] },
    { titel: t('Verdoppeln', 'El doble', 'Doubling'), text: [
      t('Doppelt so viele Reihen, doppelt so viele Punkte:', 'El doble de filas, el doble de puntos:', 'Twice as many rows, twice as many dots:'),
      r`$$3\mal5=15$$`, r`$$6\mal5=30$$`,
    ] },
    { titel: t('Eine Reihe mehr', 'Una fila más', 'One more row'), text: [
      feld(6, 9),
      t(r`$5\mal9=45$ ist leicht.`, r`$5\mal9=45$ es fácil.`, r`$5\mal9=45$ is easy.`),
      t(r`Eine Reihe mehr sind $9$ Punkte mehr:`, r`Una fila más son $9$ puntos más:`, r`One more row is $9$ more dots:`),
      r`$$6\mal9=45+9=54$$`,
    ] },
    { titel: t('Eine Reihe weniger', 'Una fila menos', 'One row less'), text: [
      t(r`$10\mal8=80$ ist leicht. Nimm eine $8$ weg:`, r`$10\mal8=80$ es fácil. Quita un $8$:`, r`$10\mal8=80$ is easy. Take away one $8$:`),
      r`$$9\mal8=80-8=72$$`,
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Hier stehen $7$ Blumen. Jede hat $6$ Blütenblätter.`, r`Hay $7$ flores. Cada una tiene $6$ pétalos.`, r`There are $7$ flowers. Each one has $6$ petals.`), t('Wie viele Blütenblätter sind es zusammen?', '¿Cuántos pétalos hay en total?', 'How many petals are there altogether?')],
    schritte: [
      s(t('Die leichte Aufgabe', 'La cuenta fácil', 'The easy sum'), t(r`Erst $5$ Blumen:`, r`Primero $5$ flores:`, r`First $5$ flowers:`), r`$$5\mal6=30$$`),
      s(t('Der Rest', 'Lo que falta', 'What is left'), t(r`Noch $2$ Blumen:`, r`Otras $2$ flores:`, r`Another $2$ flowers:`), r`$$2\mal6=12$$`),
      s(t('Alle zusammen', 'Todas juntas', 'All together'), r`$$30+12=42$$`, r`$$7\mal6=42$$`),
    ],
    antwort: t(r`Es sind $42$ Blütenblätter.`, r`Hay $42$ pétalos.`, r`There are $42$ petals.`),
  },
  fehler: [
    { titel: t(r`Nur $1$ mehr gerechnet`, r`Sumar solo $1$`, r`Adding only $1$`), text: [
      t(r`$5\mal6=30$. Dann ist $6\mal6$ nicht $31$.`, r`$5\mal6=30$. Entonces $6\mal6$ no es $31$.`, r`$5\mal6=30$. So $6\mal6$ is not $31$.`),
      t(r`Es kommt eine ganze Reihe dazu: $30+6=36$.`, r`Llega una fila entera: $30+6=36$.`, r`A whole row is added: $30+6=36$.`)] },
    { titel: t('Die falsche Zahl weggenommen', 'Quitar el número equivocado', 'Taking away the wrong number'), text: [
      t(r`$9\mal4$: Rechne $40-4$, nicht $40-9$.`, r`$9\mal4$: calcula $40-4$, no $40-9$.`, r`$9\mal4$: work out $40-4$, not $40-9$.`),
      t(r`Eine Reihe hat $4$ Punkte.`, r`Una fila tiene $4$ puntos.`, r`One row has $4$ dots.`)] },
  ],
  aufgaben: [
    { id: 'reihen-lesen', niveau: 1, punkte: 3, rechner: false,
      titel: t('Eine Zahl fehlt', 'Falta un número', 'One number is missing'),
      aufgabe: [t('Jede Reihe geht in gleichen Schritten weiter.', 'Cada fila avanza en pasos iguales.', 'Each row goes up in equal steps.'), reihe([15, 20, 'A', 30]), reihe([12, 15, 'B', 21]), reihe([60, 70, 'C', 90])],
      felder: [
        zahl(t('Zahl A', 'Número A', 'Number A'), 25, () => suche((x) => x - 20 === 30 - x), { fallen: [[21, t(r`Die Schritte sind immer $5$ groß.`, r`Los pasos son siempre de $5$.`, r`The steps are always $5$.`), () => 20 + 1]] }),
        zahl(t('Zahl B', 'Número B', 'Number B'), 18, () => suche((x) => x - 15 === 21 - x), { fallen: [[20, t(r`Von $12$ bis $15$ ist ein Schritt. Wie groß ist er?`, r`De $12$ a $15$ hay un paso. ¿De cuánto es?`, r`From $12$ to $15$ is one step. How big is it?`), () => 15 + 5], [16, t(r`Die Schritte sind immer $3$ groß.`, r`Los pasos son siempre de $3$.`, r`The steps are always $3$.`), () => 15 + 1]] }),
        zahl(t('Zahl C', 'Número C', 'Number C'), 80, () => suche((x) => x - 70 === 90 - x), { fallen: [[71, t(r`Die Schritte sind immer $10$ groß.`, r`Los pasos son siempre de $10$.`, r`The steps are always $10$.`), () => 70 + 1]] }),
      ],
      tipp: t('Schau zuerst, wie groß ein Schritt ist.', 'Mira primero de cuánto es cada paso.', 'First see how big one step is.'),
      schritte: [
        s(t('Zahl A', 'Número A', 'Number A'), t(r`Das ist die Reihe der $5$.`, r`Es la tabla del $5$.`, r`This is the $5$ times table.`), r`$$20+5=25$$`),
        s(t('Zahl B', 'Número B', 'Number B'), t(r`Das ist die Reihe der $3$.`, r`Es la tabla del $3$.`, r`This is the $3$ times table.`), r`$$15+3=18$$`),
        s(t('Zahl C', 'Número C', 'Number C'), t(r`Das ist die Reihe der $10$.`, r`Es la tabla del $10$.`, r`This is the $10$ times table.`), r`$$70+10=80$$`),
      ] },
    { id: 'doppelt-so-viele', niveau: 1, punkte: 3, rechner: false,
      titel: t('Doppelt so viele', 'El doble', 'Twice as many'),
      aufgabe: [feld(2, 9), t(r`Hier sind $2$ Reihen. Es sind $18$ Punkte.`, r`Aquí hay $2$ filas. Son $18$ puntos.`, r`Here are $2$ rows. There are $18$ dots.`), t('Verdopple!', '¡Calcula el doble!', 'Double it!')],
      felder: [
        zahl(t(r`$2\mal9=18$. Wie viel ist $4\mal9$?`, r`$2\mal9=18$. ¿Cuánto es $4\mal9$?`, r`$2\mal9=18$. How much is $4\mal9$?`), 36, () => mal(4, 9), { fallen: [[20, t(r`Es kommen $2$ ganze Reihen dazu, nicht $2$ Punkte.`, r`Llegan $2$ filas enteras, no $2$ puntos.`, r`$2$ whole rows are added, not $2$ dots.`), () => 18 + 2], [27, t(r`Das sind erst $3$ Reihen.`, r`Eso son solo $3$ filas.`, r`That is only $3$ rows.`), () => mal(3, 9)], [26, t('Hier fehlt der neue Zehner.', 'Aquí falta la decena nueva.', 'The new ten is missing.'), () => 36 - 10]] }),
        zahl(t(r`$3\mal7=21$. Wie viel ist $6\mal7$?`, r`$3\mal7=21$. ¿Cuánto es $6\mal7$?`, r`$3\mal7=21$. How much is $6\mal7$?`), 42, () => mal(6, 7), { fallen: [[24, t(r`Es kommen $3$ ganze Reihen dazu, nicht $3$ Punkte.`, r`Llegan $3$ filas enteras, no $3$ puntos.`, r`$3$ whole rows are added, not $3$ dots.`), () => 21 + 3], [28, t(r`Das sind erst $4$ Reihen.`, r`Eso son solo $4$ filas.`, r`That is only $4$ rows.`), () => mal(4, 7)]] }),
        zahl(t(r`$4\mal6=24$. Wie viel ist $8\mal6$?`, r`$4\mal6=24$. ¿Cuánto es $8\mal6$?`, r`$4\mal6=24$. How much is $8\mal6$?`), 48, () => mal(8, 6), { fallen: [[28, t(r`Es kommen $4$ ganze Reihen dazu, nicht $4$ Punkte.`, r`Llegan $4$ filas enteras, no $4$ puntos.`, r`$4$ whole rows are added, not $4$ dots.`), () => 24 + 4], [30, t(r`Das sind erst $5$ Reihen.`, r`Eso son solo $5$ filas.`, r`That is only $5$ rows.`), () => mal(5, 6)]] }),
      ],
      tipp: t(r`Rechne $18+18$.`, r`Calcula $18+18$.`, r`Work out $18+18$.`),
      schritte: [
        s(r`$4\mal9$`, r`$$18+18=36$$`),
        s(r`$6\mal7$`, r`$$21+21=42$$`),
        s(r`$8\mal6$`, r`$$24+24=48$$`),
      ] },
    { id: 'volle-und-leere', niveau: 2, punkte: 3, rechner: false,
      titel: t('Volle und leere Punkte', 'Puntos llenos y vacíos', 'Filled and empty dots'),
      aufgabe: [feld(8, 7, 5), t('Zähle nicht jeden Punkt. Rechne mal!', 'No cuentes cada punto. ¡Multiplica!', 'Do not count every dot. Use times!')],
      felder: [
        zahl(t('Wie viele volle Punkte sind es?', '¿Cuántos puntos llenos hay?', 'How many filled dots are there?'), 40, () => feld(8, 7, 5).figur.punkte.filter((q) => q.voll !== false).length, { fallen: [[35, t(r`Es sind $8$ Reihen, nicht $7$.`, r`Son $8$ filas, no $7$.`, r`There are $8$ rows, not $7$.`), () => mal(7, 5)], [13, t('Das ist plus. Rechne mal.', 'Eso es una suma. Multiplica.', 'That is plus. Use times.'), () => 8 + 5]] }),
        zahl(t('Wie viele leere Punkte sind es?', '¿Cuántos puntos vacíos hay?', 'How many empty dots are there?'), 16, () => mal(8, 2), { fallen: [[10, t('Das ist plus. Rechne mal.', 'Eso es una suma. Multiplica.', 'That is plus. Use times.'), () => 8 + 2], [14, t(r`Es sind $8$ Reihen, nicht $7$.`, r`Son $8$ filas, no $7$.`, r`There are $8$ rows, not $7$.`), () => mal(7, 2)]] }),
        zahl(r`$8\mal7=$`, 56, () => mal(8, 7), { fallen: [[49, t(r`Das sind erst $7$ Reihen.`, r`Eso son solo $7$ filas.`, r`That is only $7$ rows.`), () => mal(7, 7)], [46, t('Hier fehlt ein Zehner. Zähle volle und leere zusammen.', 'Falta una decena. Suma llenos y vacíos.', 'One ten is missing. Add filled and empty dots.'), () => 56 - 10]] }),
      ],
      tipp: t(r`In jeder Reihe sind $5$ volle Punkte.`, r`En cada fila hay $5$ puntos llenos.`, r`There are $5$ filled dots in each row.`),
      schritte: [
        s(t('Die vollen Punkte', 'Los puntos llenos', 'The filled dots'), r`$$8\mal5=40$$`),
        s(t('Die leeren Punkte', 'Los puntos vacíos', 'The empty dots'), r`$$8\mal2=16$$`),
        s(t('Alle Punkte', 'Todos los puntos', 'All the dots'), r`$$40+16=56$$`, r`$$8\mal7=56$$`),
      ] },
    { id: 'windmuehlen', niveau: 2, punkte: 3, rechner: false,
      titel: t('Windmühlen', 'Molinos de viento', 'Windmills'),
      aufgabe: [{ figur: windmuehle, alt: t('Eine Windmühle mit 4 Flügeln.', 'Un molino con 4 aspas.', 'A windmill with 4 sails.') }, t(r`Jede Windmühle hat $4$ Flügel. Am Fluss stehen $9$ Windmühlen.`, r`Cada molino tiene $4$ aspas. Junto al río hay $9$ molinos.`, r`Every windmill has $4$ sails. There are $9$ windmills by the river.`)],
      felder: [
        zahl(t('Wie viele Flügel sind es zusammen?', '¿Cuántas aspas hay en total?', 'How many sails are there altogether?'), 36, () => mal(9, 4), { fallen: [[13, t('Das ist plus. Rechne mal.', 'Eso es una suma. Multiplica.', 'That is plus. Use times.'), () => 9 + 4], [31, t(r`Nimm bei $40$ eine $4$ weg, nicht $9$.`, r`A $40$ quítale $4$, no $9$.`, r`Take $4$ away from $40$, not $9$.`), () => 40 - 9], [40, t(r`Das sind $10$ Windmühlen.`, r`Eso son $10$ molinos.`, r`That is $10$ windmills.`), () => mal(10, 4)]] }),
        zahl(t(r`$3$ Windmühlen stehen still. Die anderen drehen sich. Wie viele Flügel drehen sich?`, r`$3$ molinos están parados. Los demás giran. ¿Cuántas aspas giran?`, r`$3$ windmills stand still. The others turn. How many sails turn?`), 24, () => 36 - mal(3, 4), { fallen: [[12, t('Diese Flügel stehen still.', 'Esas aspas están paradas.', 'Those sails stand still.'), () => mal(3, 4)], [6, t('So viele Windmühlen drehen sich. Gefragt sind die Flügel.', 'Esos son los molinos que giran. Se pregunta por las aspas.', 'That many windmills turn. The question is about the sails.'), () => 9 - 3], [33, t(r`$3$ Windmühlen haben mehr als $3$ Flügel.`, r`$3$ molinos tienen más de $3$ aspas.`, r`$3$ windmills have more than $3$ sails.`), () => 36 - 3]] }),
        zahl(t(r`Bei allen $9$ Windmühlen sind je $2$ Flügel rot. Wie viele rote Flügel sind es?`, r`En cada uno de los $9$ molinos, $2$ aspas son rojas. ¿Cuántas aspas rojas hay?`, r`Each of the $9$ windmills has $2$ red sails. How many red sails are there?`), 18, () => mal(9, 2), { fallen: [[11, t('Das ist plus. Rechne mal.', 'Eso es una suma. Multiplica.', 'That is plus. Use times.'), () => 9 + 2], [34, t(r`Jede Windmühle hat $2$ rote Flügel, nicht nur eine.`, r`Cada molino tiene $2$ aspas rojas, no solo uno.`, r`Every windmill has $2$ red sails, not just one of them.`), () => 36 - 2]] }),
      ],
      tipp: t(r`$10$ Windmühlen haben $40$ Flügel.`, r`$10$ molinos tienen $40$ aspas.`, r`$10$ windmills have $40$ sails.`),
      schritte: [
        s(t('Alle Flügel', 'Todas las aspas', 'All the sails'), r`$$10\mal4=40$$`, r`$$9\mal4=40-4=36$$`),
        s(t('Die anderen drehen sich', 'Los demás giran', 'The others turn'), r`$$9-3=6$$`, r`$$6\mal4=24$$`),
        s(t('Rote Flügel', 'Aspas rojas', 'Red sails'), r`$$9\mal2=18$$`),
      ] },
    { id: 'muster-der-neun', niveau: 2, punkte: 3, rechner: false,
      titel: t(r`Das Muster der $9$`, r`El patrón del $9$`, r`The pattern of $9$`),
      aufgabe: [t(r`Gefärbt sind die Zahlen aus der Reihe der $9$.`, r`Tienen color los números de la tabla del $9$.`, r`The numbers in the $9$ times table are coloured.`), tafel(1, 60, { an: [9, 18, 27, 36, 54], namen: { 45: 'A' } })],
      felder: [
        zahl(t('Welche Zahl steht bei A?', '¿Qué número va en A?', 'Which number goes at A?'), 45, () => mal(5, 9), { fallen: [[46, t('A steht direkt links daneben.', 'A está justo a la izquierda.', 'A is directly to its left.'), () => 45 + 1], [47, t(r`A steht vor der $46$.`, r`A está antes del $46$.`, r`A comes before $46$.`), () => 45 + 2]] }),
        zahl(t(r`Nimm die $36$. Zähle ihre beiden Ziffern zusammen. Was kommt heraus?`, r`Toma el $36$. Suma sus dos cifras. ¿Cuánto da?`, r`Take $36$. Add its two digits. What do you get?`), 9, () => [...'36'].reduce((x, y) => x + Number(y), 0), { fallen: [[3, t('Rechne plus, nicht minus.', 'Suma, no restes.', 'Add, do not subtract.'), () => 6 - 3], [18, t('Zähle zusammen. Rechne nicht mal.', 'Suma. No multipliques.', 'Add. Do not use times.'), () => 3 * 6]] }),
        zahl(t(r`Die Reihe geht weiter. Welche Zahl aus der Reihe liegt zwischen $70$ und $80$?`, r`La tabla sigue. ¿Qué número de la tabla está entre $70$ y $80$?`, r`The table goes on. Which number in it is between $70$ and $80$?`), 72, () => suche((x) => x > 70 && x < 80 && x % 9 === 0), { fallen: [[79, t(r`Hier sind die Ziffern zusammen mehr als $9$.`, r`Aquí las cifras juntas son más de $9$.`, r`Here the digits together are more than $9$.`), () => 70 + 9], [71, t(r`Hier sind die Ziffern zusammen nur $8$.`, r`Aquí las cifras juntas son solo $8$.`, r`Here the digits together are only $8$.`), () => 63 + 8]] }),
      ],
      tipp: t(r`Zähle auch bei $18$ und $27$ die Ziffern zusammen.`, r`Suma también las cifras de $18$ y de $27$.`, r`Add the digits of $18$ and $27$ too.`),
      schritte: [
        s(t('Zahl A', 'Número A', 'Number A'), r`$$36+9=45$$`),
        s(t('Die Ziffern', 'Las cifras', 'The digits'), r`$$3+6=9$$`, t(r`Das klappt bei jeder gefärbten Zahl.`, r`Funciona con cada número de color.`, r`It works for every coloured number.`)),
        s(t(r`Zwischen $70$ und $80$`, r`Entre $70$ y $80$`, r`Between $70$ and $80$`), t(r`Vorn steht $7$. Zur $9$ fehlen $2$.`, r`Delante va $7$. Para $9$ faltan $2$.`, r`$7$ goes first. It needs $2$ more to make $9$.`), r`$$8\mal9=72$$`),
      ] },
    { id: 'beide-seiten', niveau: 3, punkte: 4, rechner: false,
      titel: t('Beide Seiten gleich', 'Los dos lados iguales', 'Both sides the same'),
      aufgabe: [t('Links und rechts kommt das Gleiche heraus. Zum Beispiel:', 'A la izquierda y a la derecha sale lo mismo. Por ejemplo:', 'The left and the right give the same answer. For example:'), r`$$2\mal6=3\mal4$$`, t('Welche Zahl gehört in das Kästchen?', '¿Qué número va en la casilla?', 'Which number goes in the box?')],
      felder: [
        zahl(r`$3\mal8=4\mal\square$`, 6, () => suche((x) => 4 * x === 24), { fallen: [[24, t('Das kommt links heraus. Rechne weiter.', 'Eso sale a la izquierda. Sigue.', 'That is the answer on the left. Keep going.'), () => mal(3, 8)], [7, t(r`$4\mal7$ ist $28$. Das ist zu viel.`, r`$4\mal7$ es $28$. Es demasiado.`, r`$4\mal7$ is $28$. That is too much.`), () => 8 - 1]] }),
        zahl(r`$\square\mal8=4\mal4$`, 2, () => suche((x) => 8 * x === 16), { fallen: [[16, t('Das kommt rechts heraus. Rechne weiter.', 'Eso sale a la derecha. Sigue.', 'That is the answer on the right. Keep going.'), () => mal(4, 4)], [4, t(r`$4\mal8$ ist $32$. Das ist zu viel.`, r`$4\mal8$ es $32$. Es demasiado.`, r`$4\mal8$ is $32$. That is too much.`)]] }),
        zahl(r`$4\mal\square=6\mal6$`, 9, () => suche((x) => 4 * x === 36), { fallen: [[36, t('Das kommt rechts heraus. Rechne weiter.', 'Eso sale a la derecha. Sigue.', 'That is the answer on the right. Keep going.'), () => mal(6, 6)], [8, t(r`$4\mal8$ ist erst $32$.`, r`$4\mal8$ es solo $32$.`, r`$4\mal8$ is only $32$.`), () => 6 + 6 - 4]] }),
      ],
      tipp: t(r`Rechne zuerst die Seite ohne Kästchen: $3\mal8$.`, r`Calcula primero el lado sin casilla: $3\mal8$.`, r`Work out the side without the box first: $3\mal8$.`),
      schritte: [
        s(t('Erstes Kästchen', 'Primera casilla', 'First box'), r`$$3\mal8=24$$`, r`$$4\mal6=24$$`),
        s(t('Zweites Kästchen', 'Segunda casilla', 'Second box'), r`$$4\mal4=16$$`, r`$$2\mal8=16$$`),
        s(t('Drittes Kästchen', 'Tercera casilla', 'Third box'), r`$$6\mal6=36$$`, r`$$4\mal9=36$$`),
      ] },
  ],
};
