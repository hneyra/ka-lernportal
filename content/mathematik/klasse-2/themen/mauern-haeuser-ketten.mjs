import { t, r, s, zahl, zahlenhaus } from '../../../helfer.mjs';

/** Der unabhängige Rechenweg: probieren, welche Zahl passt; es darf nur eine geben */
const suche = (p) => { const l = Array.from({ length: 101 }, (_, i) => i).filter(p); if (l.length !== 1) throw new Error(`${l.length} Lösungen`); return l[0]; };
const spitze = (a, b, c) => a + b + (b + c);

export default {
  id: 'mauern-haeuser-ketten', reihe: 50, bereich: 'plus-minus', farbe: 'violett', vorher: ['plus-ueber-den-zehner', 'minus-ueber-den-zehner'],
  slug: t('mauern-haeuser-ketten', 'muros-casas-y-cadenas', 'walls-houses-and-chains'),
  titel: t('Mauern, Häuser, Ketten', 'Muros, casas y cadenas', 'Walls, houses and chains'),
  kurz: t('Fehlende Zahlen finden: vorwärts mit plus, rückwärts mit minus.', 'Buscar números que faltan: adelante con más, atrás con menos.', 'Finding missing numbers: forwards with plus, backwards with minus.'),
  suche: t(
    'Zahlenmauer Rechenmauer Zahlenhaus Rechenhaus Rechenkette Umkehraufgabe Platzhalter Lücke fehlende Zahl zerlegen rückwärts Zahlenrätsel Grundschule',
    'muro de números casa de números cadena operación inversa casilla vacía número que falta descomponer al revés adivinanza primaria',
    'number wall number house number bonds chain inverse missing number box splitting backwards puzzle primary school',
  ),
  merke: [
    { titel: t('Die Mauer', 'El muro', 'The wall'), text: [
      { mauer: [7, 5, 6] },
      t('Zähle zwei Nachbarn zusammen. So viel steht im Stein obendrauf.', 'Suma dos vecinos. Escribe el resultado en la piedra de arriba.', 'Add two neighbours. Write the answer in the stone above them.'),
      r`$$7+5=12$$`,
      t('Fehlt unten ein Stein? Dann rechne minus.', '¿Falta una piedra abajo? Entonces resta.', 'Is a stone missing below? Then use minus.'),
      r`$$12-7=5$$`,
    ] },
    { titel: t('Das Haus', 'La casa', 'The house'), text: [
      zahlenhaus(24, [[20, 4], [13, 11], [16, 8]]),
      t(r`In jedem Stock wohnen zwei Zahlen. Zusammen sind sie immer $24$.`, r`En cada piso viven dos números. Juntos siempre son $24$.`, r`Two numbers live on each floor. Together they always make $24$.`),
      r`$$16+8=24$$`, r`$$24-16=8$$`,
    ] },
    { titel: t('Die Kette und der Weg zurück', 'La cadena y el camino de vuelta', 'The chain and the way back'), text: [
      { kette: [17, '+ 8', '- 5'] },
      t('Kennst du nur das Ende? Dann geh rückwärts.', '¿Solo conoces el final? Entonces ve hacia atrás.', 'Do you only know the end? Then go backwards.'),
      { kette: [20, '+ 5', '- 8'] },
      t('Aus minus wird plus. Aus plus wird minus.', 'El menos se vuelve más. El más se vuelve menos.', 'Minus turns into plus. Plus turns into minus.'),
    ] },
  ],
  beispiel: {
    aufgabe: [t('In einer Dose sind Federn. Du weißt nicht, wie viele.', 'En una lata hay plumas. No sabes cuántas.', 'There are feathers in a tin. You do not know how many.'), t(r`Rana legt $14$ dazu. Jetzt sind es $31$.`, r`Rana pone $14$ más. Ahora hay $31$.`, r`Rana adds $14$. Now there are $31$.`), t('Wie viele Federn waren es am Anfang?', '¿Cuántas plumas había al principio?', 'How many feathers were there at the start?')],
    schritte: [
      s(t('Als Aufgabe', 'Como cuenta', 'As a sum'), r`$$\square+14=31$$`),
      s(t('Geh zurück', 'Ve hacia atrás', 'Go back'), t('Aus plus wird minus:', 'El más se vuelve menos:', 'Plus turns into minus:'), r`$$31-14=17$$`),
      s(t('Prüfen', 'Comprobar', 'Check'), r`$$17+14=31$$`),
    ],
    antwort: t(r`Am Anfang waren es $17$ Federn.`, r`Al principio había $17$ plumas.`, r`There were $17$ feathers at the start.`),
  },
  fehler: [
    { titel: t('Unten auch plus gerechnet', 'Sumar también hacia abajo', 'Using plus going down as well'), text: [
      t(r`Oben steht $12$, unten steht $7$. Daneben kommt $5$, nicht $19$.`, r`Arriba dice $12$ y abajo $7$. Al lado va $5$, no $19$.`, r`$12$ is above, $7$ is below. $5$ goes next to it, not $19$.`),
      t('Nach unten wird es kleiner.', 'Hacia abajo los números son menores.', 'Numbers get smaller going down.')] },
    { titel: t('Das Zeichen nicht umgedreht', 'No cambiar el signo', 'Not turning the sign round'), text: [
      t(r`$\square-6=15$: Rechne $15+6=21$, nicht $15-6$.`, r`$\square-6=15$: calcula $15+6=21$, no $15-6$.`, r`$\square-6=15$: work out $15+6=21$, not $15-6$.`),
      t(r`Prüfe: $21-6=15$.`, r`Comprueba: $21-6=15$.`, r`Check: $21-6=15$.`)] },
  ],
  aufgaben: [
    { id: 'mauer-bauen', niveau: 1, punkte: 3, rechner: false,
      titel: t('Eine Mauer bauen', 'Construir un muro', 'Building a wall'),
      aufgabe: [t('Welche Zahlen stehen auf A, B und C?', '¿Qué números van en A, B y C?', 'Which numbers go on A, B and C?'), { mauer: [8, 7, 9], luecken: [['A', 1, 0], ['B', 1, 1], ['C', 2, 0]] }],
      felder: [
        zahl(t('Stein A', 'Piedra A', 'Stone A'), 15, () => suche((x) => x - 7 === 8), { fallen: [[1, t('Nach oben rechnest du plus.', 'Hacia arriba se suma.', 'Going up you use plus.'), () => 8 - 7], [14, t('Zähle noch einmal nach.', 'Cuenta otra vez.', 'Count again.')]] }),
        zahl(t('Stein B', 'Piedra B', 'Stone B'), 16, () => suche((x) => x - 9 === 7), { fallen: [[2, t('Nach oben rechnest du plus.', 'Hacia arriba se suma.', 'Going up you use plus.'), () => 9 - 7], [17, t(r`B liegt auf der $7$ und der $9$.`, r`B está encima del $7$ y del $9$.`, r`B sits on the $7$ and the $9$.`), () => 8 + 9]] }),
        zahl(t('Stein C', 'Piedra C', 'Stone C'), 31, () => spitze(8, 7, 9), { fallen: [[24, t('Nimm A und B, nicht die untere Reihe.', 'Usa A y B, no la fila de abajo.', 'Use A and B, not the bottom row.'), () => 8 + 7 + 9], [21, t(r`$5+6=11$. Vergiss den neuen Zehner nicht.`, r`$5+6=11$. No olvides la decena nueva.`, r`$5+6=11$. Do not forget the new ten.`), () => 31 - 10]] }),
      ],
      tipp: t(r`Fang unten an: $8$ und $7$ gehören zu A.`, r`Empieza abajo: $8$ y $7$ van con A.`, r`Start at the bottom: $8$ and $7$ belong to A.`),
      schritte: [
        s(t('Stein A', 'Piedra A', 'Stone A'), r`$$8+7=15$$`),
        s(t('Stein B', 'Piedra B', 'Stone B'), r`$$7+9=16$$`),
        s(t('Stein C', 'Piedra C', 'Stone C'), r`$$15+16=31$$`),
      ] },
    { id: 'zahlenhaus', niveau: 1, punkte: 3, rechner: false,
      titel: t('Wer wohnt im Haus?', '¿Quién vive en la casa?', 'Who lives in the house?'),
      aufgabe: [t('In jedem Stock fehlt eine Zahl.', 'En cada piso falta un número.', 'One number is missing on each floor.'), zahlenhaus(34, [[14, 'A'], ['B', 6], [17, 'C']])],
      felder: [
        zahl(t('Zahl A', 'Número A', 'Number A'), 20, () => suche((x) => 14 + x === 34), { fallen: [[48, t(r`Zusammen sollen es $34$ sein. Rechne minus.`, r`Juntos deben ser $34$. Resta.`, r`Together they should make $34$. Use minus.`), () => 34 + 14]] }),
        zahl(t('Zahl B', 'Número B', 'Number B'), 28, () => suche((x) => x + 6 === 34), { fallen: [[40, t(r`Zusammen sollen es $34$ sein. Rechne minus.`, r`Juntos deben ser $34$. Resta.`, r`Together they should make $34$. Use minus.`), () => 34 + 6], [32, t(r`Rechne nicht $6-4$. Geh von der $34$ zurück.`, r`No calcules $6-4$. Retrocede desde $34$.`, r`Do not work out $6-4$. Go back from $34$.`), () => 30 + 6 - 4], [38, t(r`$38+6$ ist mehr als $34$.`, r`$38+6$ es más de $34$.`, r`$38+6$ is more than $34$.`), () => 28 + 10]] }),
        zahl(t('Zahl C', 'Número C', 'Number C'), 17, () => suche((x) => 17 + x === 34), { fallen: [[51, t(r`Zusammen sollen es $34$ sein. Rechne minus.`, r`Juntos deben ser $34$. Resta.`, r`Together they should make $34$. Use minus.`), () => 34 + 17], [27, t(r`$17+27$ ist mehr als $34$.`, r`$17+27$ es más de $34$.`, r`$17+27$ is more than $34$.`), () => 17 + 10], [23, t(r`Rechne nicht $7-4$. Geh von der $34$ zurück.`, r`No calcules $7-4$. Retrocede desde $34$.`, r`Do not work out $7-4$. Go back from $34$.`), () => 20 + 7 - 4]] }),
      ],
      tipp: t(r`Wie viel fehlt von $14$ bis $34$?`, r`¿Cuánto falta de $14$ a $34$?`, r`How much is missing from $14$ to $34$?`),
      schritte: [
        s(t('Zahl A', 'Número A', 'Number A'), r`$$34-14=20$$`),
        s(t('Zahl B', 'Número B', 'Number B'), r`$$34-6=28$$`),
        s(t('Zahl C', 'Número C', 'Number C'), r`$$34-17=17$$`),
      ] },
    { id: 'loch-in-der-mauer', niveau: 2, punkte: 3, rechner: false,
      titel: t('Ein Loch in der Mauer', 'Un hueco en el muro', 'A hole in the wall'),
      aufgabe: [t('Diesmal ist auch unten ein Loch.', 'Esta vez también hay un hueco abajo.', 'This time there is a hole at the bottom too.'), { mauer: [12, 8, 15], luecken: [['A', 0, 1], ['B', 1, 1], ['C', 2, 0]] }],
      felder: [
        zahl(t('Stein A', 'Piedra A', 'Stone A'), 8, () => suche((x) => 12 + x === 20), { fallen: [[32, t('Nach unten rechnest du minus.', 'Hacia abajo se resta.', 'Going down you use minus.'), () => 20 + 12], [12, t(r`$12+12$ ist mehr als $20$.`, r`$12+12$ es más de $20$.`, r`$12+12$ is more than $20$.`)]] }),
        zahl(t('Stein B', 'Piedra B', 'Stone B'), 23, () => suche((x) => x - 15 === 8), { fallen: [[7, t('Nach oben rechnest du plus.', 'Hacia arriba se suma.', 'Going up you use plus.'), () => 15 - 8], [27, t('B liegt auf A und der $15$.', 'B está encima de A y del $15$.', 'B sits on A and the $15$.'), () => 12 + 15], [13, t(r`$8+5=13$. Vergiss den Zehner der $15$ nicht.`, r`$8+5=13$. No olvides la decena del $15$.`, r`$8+5=13$. Do not forget the ten of the $15$.`), () => 8 + 5]] }),
        zahl(t('Stein C', 'Piedra C', 'Stone C'), 43, () => spitze(12, 8, 15), { fallen: [[35, t(r`Nimm die $20$ und B, nicht die untere Reihe.`, r`Usa el $20$ y B, no la fila de abajo.`, r`Use the $20$ and B, not the bottom row.`), () => 12 + 8 + 15]] }),
      ],
      tipp: t(r`Auf der $12$ und A liegt die $20$.`, r`Encima del $12$ y de A está el $20$.`, r`The $20$ sits on the $12$ and A.`),
      schritte: [
        s(t('Stein A', 'Piedra A', 'Stone A'), r`$$20-12=8$$`),
        s(t('Stein B', 'Piedra B', 'Stone B'), r`$$8+15=23$$`),
        s(t('Stein C', 'Piedra C', 'Stone C'), r`$$20+23=43$$`),
      ] },
    { id: 'kette-rueckwaerts', niveau: 2, punkte: 4, rechner: false,
      titel: t('Die Kette rückwärts', 'La cadena al revés', 'The chain backwards'),
      aufgabe: [t('Du kennst nur das Ende der Kette.', 'Solo conoces el final de la cadena.', 'You only know the end of the chain.'), { kette: [39, '+ 7', '- 20'], luecken: { 0: 'A', 2: 'B' } }],
      felder: [
        zahl(t('Zahl B', 'Número B', 'Number B'), 46, () => suche((x) => x - 20 === 26), { fallen: [[6, t('Rückwärts wird aus minus plus.', 'Al revés, el menos se vuelve más.', 'Going back, minus turns into plus.'), () => 26 - 20], [28, t(r`Es sind $20$, nicht $2$.`, r`Son $20$, no $2$.`, r`It is $20$, not $2$.`), () => 26 + 2]] }),
        zahl(t('Zahl A', 'Número A', 'Number A'), 39, () => suche((x) => x + 7 - 20 === 26), { fallen: [[53, t('Rückwärts wird aus plus minus.', 'Al revés, el más se vuelve menos.', 'Going back, plus turns into minus.'), () => 46 + 7], [41, t(r`Rechne nicht $7-6$. Geh von der $46$ zurück.`, r`No calcules $7-6$. Retrocede desde $46$.`, r`Do not work out $7-6$. Go back from $46$.`), () => 40 + 7 - 6]] }),
        zahl(t(r`Jetzt steht bei A die $50$. Welche Zahl steht dann am Ende?`, r`Ahora en A está el $50$. ¿Qué número queda al final?`, r`Now A is $50$. Which number is at the end?`), 37, () => 50 + 7 - 20, { fallen: [[57, t(r`Der zweite Pfeil fehlt noch: minus $20$.`, r`Falta la segunda flecha: menos $20$.`, r`The second arrow is still missing: minus $20$.`), () => 50 + 7], [63, t('Jetzt gehst du vorwärts, mit den Pfeilen.', 'Ahora vas hacia adelante, con las flechas.', 'Now you go forwards, with the arrows.'), () => 50 + 20 - 7]] }),
      ],
      tipp: t(r`Fang hinten an. Rechne $26+20$.`, r`Empieza por el final. Calcula $26+20$.`, r`Start at the end. Work out $26+20$.`),
      schritte: [
        s(t('Zahl B', 'Número B', 'Number B'), r`$$26+20=46$$`),
        s(t('Zahl A', 'Número A', 'Number A'), r`$$46-7=39$$`),
        s(t(r`Start bei $50$`, r`Empezar en $50$`, r`Start at $50$`), r`$$50+7=57$$`, r`$$57-20=37$$`),
      ] },
    { id: 'leeres-kaestchen', niveau: 2, punkte: 3, rechner: false,
      titel: t('Das leere Kästchen', 'La casilla vacía', 'The empty box'),
      aufgabe: [t('Welche Zahl gehört in das Kästchen?', '¿Qué número va en la casilla?', 'Which number goes in the box?'), t('Setze sie ein und prüfe.', 'Ponlo y comprueba.', 'Put it in and check.')],
      felder: [
        zahl(r`$24+\square=51$`, 27, () => suche((x) => 24 + x === 51), { fallen: [[75, t(r`Zusammen sollen es nur $51$ sein.`, r`Juntos deben ser solo $51$.`, r`Together they should make only $51$.`), () => 24 + 51], [37, t(r`$24+37$ ist mehr als $51$.`, r`$24+37$ es más de $51$.`, r`$24+37$ is more than $51$.`), () => 27 + 10], [33, t(r`Rechne nicht $4-1$. Geh von $24$ vorwärts.`, r`No calcules $4-1$. Avanza desde $24$.`, r`Do not work out $4-1$. Go forwards from $24$.`), () => 30 + 4 - 1]] }),
        zahl(r`$\square-12=29$`, 41, () => suche((x) => x - 12 === 29), { fallen: [[17, t('Die erste Zahl ist die größte. Rechne plus.', 'El primer número es el mayor. Suma.', 'The first number is the greatest. Use plus.'), () => 29 - 12], [31, t('Hier fehlt der neue Zehner.', 'Aquí falta la decena nueva.', 'The new ten is missing.'), () => 41 - 10]] }),
        zahl(r`$80-\square=34$`, 46, () => suche((x) => 80 - x === 34), { fallen: [[56, t(r`$80-56$ ist nur $24$.`, r`$80-56$ es solo $24$.`, r`$80-56$ is only $24$.`), () => 80 - 24], [54, t(r`Von $34$ bis $40$ sind es $6$, nicht $4$.`, r`De $34$ a $40$ hay $6$, no $4$.`, r`From $34$ to $40$ is $6$, not $4$.`), () => 50 + 4]] }),
      ],
      tipp: t(r`Wie viel fehlt der $24$ bis zur $51$?`, r`¿Cuánto le falta a $24$ para llegar a $51$?`, r`How much does $24$ need to reach $51$?`),
      schritte: [
        s(t('Erstes Kästchen', 'Primera casilla', 'First box'), r`$$51-24=27$$`),
        s(t('Zweites Kästchen', 'Segunda casilla', 'Second box'), r`$$29+12=41$$`),
        s(t('Drittes Kästchen', 'Tercera casilla', 'Third box'), r`$$80-34=46$$`),
      ] },
    { id: 'gleiche-steine', niveau: 3, punkte: 4, rechner: false,
      titel: t('Gleiche Steine', 'Piedras iguales', 'Equal stones'),
      aufgabe: [t('Gleicher Buchstabe heißt: gleiche Zahl.', 'Misma letra significa mismo número.', 'Same letter means same number.'), { mauer: [9, 9, 9], luecken: [['A', 0, 0], ['A', 0, 1], ['A', 0, 2], ['B', 1, 0], ['B', 1, 1]] }],
      felder: [
        zahl(t('Welche Zahl ist B?', '¿Qué número es B?', 'Which number is B?'), 18, () => suche((x) => x + x === 36), { fallen: [[72, t('Nach unten wird es kleiner.', 'Hacia abajo los números son menores.', 'Numbers get smaller going down.'), () => 36 + 36], [16, t(r`$16+16$ ist erst $32$.`, r`$16+16$ es solo $32$.`, r`$16+16$ is only $32$.`)]] }),
        zahl(t('Welche Zahl ist A?', '¿Qué número es A?', 'Which number is A?'), 9, () => suche((x) => spitze(x, x, x) === 36), { fallen: [[12, t(r`Prüfe: $12+12=24$. B ist aber $18$.`, r`Comprueba: $12+12=24$. Pero B es $18$.`, r`Check: $12+12=24$. But B is $18$.`), () => 36 / 3], [18, t('Das ist B. A liegt noch eine Reihe tiefer.', 'Ese es B. A está una fila más abajo.', 'That is B. A is one row lower.')]] }),
        zahl(t(r`Oben steht jetzt $80$. Unten sind wieder alle Steine gleich. Wie groß ist A nun?`, r`Ahora arriba dice $80$. Abajo todas las piedras son iguales otra vez. ¿Cuánto es A?`, r`Now the top says $80$. All the bottom stones are equal again. How much is A now?`), 20, () => suche((x) => spitze(x, x, x) === 80), { fallen: [[40, t('So groß ist B. Geh noch eine Reihe tiefer.', 'Eso es B. Baja una fila más.', 'That is B. Go one row lower.'), () => 80 / 2]] }),
      ],
      tipp: t(r`Zweimal B ist $36$. Teile $36$ in zwei gleiche Teile.`, r`Dos veces B es $36$. Divide $36$ en dos partes iguales.`, r`Two times B is $36$. Split $36$ into two equal parts.`),
      schritte: [
        s(t('Stein B', 'Piedra B', 'Stone B'), r`$$18+18=36$$`),
        s(t('Stein A', 'Piedra A', 'Stone A'), r`$$9+9=18$$`),
        s(t(r`Oben $80$`, r`Arriba $80$`, r`$80$ at the top`), r`$$40+40=80$$`, r`$$20+20=40$$`, t(r`A ist $20$.`, r`A es $20$.`, r`A is $20$.`)),
      ] },
  ],
};
