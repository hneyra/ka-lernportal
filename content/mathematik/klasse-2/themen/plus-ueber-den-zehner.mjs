import { t, r, s, zahl, strich, zwanzigerfeld, reihe } from '../../../helfer.mjs';

/** Der unabhängige Rechenweg: in Einern weiterzählen */
const zaehle = (a, b) => { let n = a; for (let i = 0; i < b; i++) n += 1; return n; };
/** Alle Paare zweistelliger Zahlen aus vier Ziffernkarten, jede Karte einmal */
const paare = (z) => z.flatMap((a, i) => z.flatMap((b, j) => z.flatMap((c, k) => z.flatMap((d, l) => (new Set([i, j, k, l]).size === 4 ? [[10 * a + b, 10 * c + d]] : [])))));

export default {
  id: 'plus-ueber-den-zehner', reihe: 30, bereich: 'plus-minus', farbe: 'petrol', vorher: ['plus-und-minus-ohne-uebergang'],
  slug: t('plus-ueber-den-zehner', 'sumar-pasando-la-decena', 'adding-across-a-ten'),
  titel: t('Plus über den Zehner', 'Sumar pasando la decena', 'Adding across a ten'),
  kurz: t('Erst den Zehner voll machen, dann weiterrechnen.', 'Primero completar la decena, después seguir.', 'Fill up the ten first, then keep going.'),
  suche: t(
    'plus addieren Addition mit Zehnerübergang Zehnerüberschreitung Zwanzigerfeld verdoppeln fast verdoppeln Rechenstrich bis 100 Grundschule',
    'sumar suma con llevada pasar la decena completar tablero de veinte doble casi doble recta hasta 100 primaria',
    'add addition with regrouping crossing ten bridging twenty frame doubles near doubles number line to 100 primary school',
  ),
  merke: [
    { titel: t('Erst den Zehner voll machen', 'Primero completa la decena', 'Fill up the ten first'), text: [
      zwanzigerfeld(9, 4),
      t(r`Du rechnest $9+4$.`, r`Calculas $9+4$.`, r`You work out $9+4$.`),
      t(r`Bis zur $10$ fehlt $1$. Von der $4$ bleiben noch $3$.`, r`Para llegar a $10$ falta $1$. Del $4$ quedan $3$.`, r`You need $1$ to reach $10$. That leaves $3$ of the $4$.`),
      r`$$9+1+3=13$$`,
    ] },
    { titel: t('Mit großen Zahlen geht es genauso', 'Con números grandes es igual', 'Bigger numbers work the same way'), text: [
      strich(57, [3, 5]),
      t(r`Mach zuerst die $60$ voll.`, r`Primero completa el $60$.`, r`Fill up to $60$ first.`),
      r`$$57+8=57+3+5=65$$`,
    ] },
    { titel: t('Zwei große Zahlen', 'Dos números grandes', 'Two bigger numbers'), text: [
      t('Spring erst die Zehner, dann die Einer.', 'Salta primero las decenas y luego las unidades.', 'Jump the tens first, then the ones.'),
      strich(37, [20, 3, 2]),
      r`$$37+25=62$$`,
    ] },
    { titel: t(r`Der Trick mit der $9$`, r`El truco del $9$`, r`The trick with $9$`), text: [
      t(r`Rechne plus $10$. Geh dann $1$ zurück.`, r`Suma $10$. Después retrocede $1$.`, r`Add $10$. Then go back $1$.`),
      r`$$34+10=44$$`, r`$$34+9=43$$`,
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Lotte bastelt $27$ Laternen. Nele bastelt $16$.`, r`Lotte hace $27$ faroles. Nele hace $16$.`, r`Lotte makes $27$ lanterns. Nele makes $16$.`), t('Wie viele Laternen sind es zusammen?', '¿Cuántos faroles hay en total?', 'How many lanterns are there altogether?')],
    schritte: [
      s(t('Erst der Zehner', 'Primero la decena', 'The ten first'), r`$$27+10=37$$`),
      s(t('Den Zehner voll machen', 'Completar la decena', 'Fill up the ten'), r`$$37+3=40$$`),
      s(t('Der Rest', 'Lo que falta', 'What is left'), t(r`Von der $6$ bleiben $3$.`, r`Del $6$ quedan $3$.`, r`That leaves $3$ of the $6$.`), r`$$40+3=43$$`),
    ],
    antwort: t(r`Es sind $43$ Laternen.`, r`Hay $43$ faroles.`, r`There are $43$ lanterns.`),
  },
  fehler: [
    { titel: t('Den neuen Zehner vergessen', 'Olvidar la decena nueva', 'Forgetting the new ten'), text: [
      t(r`$58+6$ ist $64$, nicht $54$.`, r`$58+6$ es $64$, no $54$.`, r`$58+6$ is $64$, not $54$.`),
      t(r`$8+6=14$. Darin steckt ein neuer Zehner.`, r`$8+6=14$. Ahí hay una decena nueva.`, r`$8+6=14$. There is a new ten in it.`)] },
    { titel: t('Beim Zählen um eins verrutscht', 'Contar uno de menos', 'Counting one too few'), text: [
      t(r`$6+5$ ist $11$, nicht $10$.`, r`$6+5$ es $11$, no $10$.`, r`$6+5$ is $11$, not $10$.`),
      t(r`Zähle die $6$ nicht mit. Fang mit $7$ an.`, r`No cuentes el $6$. Empieza con $7$.`, r`Do not count the $6$. Start with $7$.`)] },
    { titel: t('Zu viel übrig gelassen', 'Dejar demasiado', 'Leaving too much'), text: [
      t(r`$29+7$: Eine $1$ braucht der Zehner. Dann bleiben $6$, nicht $7$.`, r`$29+7$: la decena necesita $1$. Entonces quedan $6$, no $7$.`, r`$29+7$: the ten needs $1$. That leaves $6$, not $7$.`)] },
  ],
  aufgaben: [
    { id: 'das-feld-fuellen', niveau: 1, punkte: 3, rechner: false,
      titel: t('Das Feld füllen', 'Llenar el tablero', 'Fill the frame'),
      aufgabe: [zwanzigerfeld(7), t(r`Hier liegen $7$ Punkte. Es kommen $9$ dazu.`, r`Aquí hay $7$ puntos. Llegan $9$ más.`, r`Here are $7$ dots. $9$ more are added.`)],
      felder: [
        zahl(t('Wie viele passen noch in die obere Reihe?', '¿Cuántos caben todavía en la fila de arriba?', 'How many more fit in the top row?'), 3, () => zwanzigerfeld(7).figur.boegen.length / 2 - 7, { fallen: [[13, t('Zähle nur die leeren Plätze oben.', 'Cuenta solo los lugares vacíos de arriba.', 'Count only the empty places in the top row.'), () => 20 - 7]] }),
        zahl(t('Wie viele kommen dann in die untere Reihe?', '¿Cuántos van entonces en la fila de abajo?', 'How many then go in the bottom row?'), 6, () => 9 - 3, { fallen: [[9, t(r`$3$ liegen schon oben.`, r`$3$ ya están arriba.`, r`$3$ are already in the top row.`)], [10, t(r`Es sind nur $9$ neue Punkte. $3$ davon liegen oben.`, r`Solo hay $9$ puntos nuevos. $3$ están arriba.`, r`There are only $9$ new dots. $3$ are in the top row.`)]] }),
        zahl(r`$7+9=$`, 16, () => zaehle(7, 9), { fallen: [[15, t(r`Zähle die $7$ nicht mit. Fang mit $8$ an.`, r`No cuentes el $7$. Empieza con $8$.`, r`Do not count the $7$. Start with $8$.`), () => 7 + 9 - 1], [19, t(r`Oben liegen $10$, unten nur $6$.`, r`Arriba hay $10$ y abajo solo $6$.`, r`There are $10$ on top and only $6$ below.`), () => 10 + 9]] }),
      ],
      tipp: t(r`Oben ist Platz für $10$ Punkte.`, r`Arriba hay lugar para $10$ puntos.`, r`The top row has room for $10$ dots.`),
      schritte: [
        s(t('Oben voll machen', 'Llenar arriba', 'Fill the top row'), r`$$7+3=10$$`),
        s(t('Der Rest kommt nach unten', 'Lo demás va abajo', 'The rest goes below'), r`$$9-3=6$$`),
        s(t('Alle Punkte', 'Todos los puntos', 'All the dots'), r`$$10+6=16$$`, zwanzigerfeld(7, 9)),
      ] },
    { id: 'pause-beim-zehner', niveau: 1, punkte: 3, rechner: false,
      titel: t('Pause beim Zehner', 'Pausa en la decena', 'Stop at the ten'),
      aufgabe: [t(r`So rechnest du $84+9$ in zwei Sprüngen:`, r`Así calculas $84+9$ en dos saltos:`, r`This is how you do $84+9$ in two jumps:`), strich(84, [6, 3], { zahlen: { 1: 'A', 2: 'C' }, boegen: { 1: '+B' } })],
      felder: [
        zahl(t('Zahl A', 'Número A', 'Number A'), 90, () => zaehle(84, 6), { fallen: [[80, t('Du springst nach vorn, nicht zurück.', 'Saltas hacia adelante, no hacia atrás.', 'You jump forwards, not back.')], [89, t(r`Zähle die $84$ nicht mit. Fang mit $85$ an.`, r`No cuentes el $84$. Empieza con $85$.`, r`Do not count the $84$. Start with $85$.`), () => 84 + 5]] }),
        zahl(t(r`Wie groß ist der Sprung B? Beide Sprünge zusammen sind $9$.`, r`¿De cuánto es el salto B? Los dos saltos juntos son $9$.`, r`How big is jump B? Both jumps together make $9$.`), 3, () => 9 - 6, { fallen: [[9, t(r`Die $6$ bist du schon gesprungen.`, r`Ya saltaste $6$.`, r`You have already jumped $6$.`)], [15, t(r`Beide Sprünge zusammen sind nur $9$.`, r`Los dos saltos juntos son solo $9$.`, r`Both jumps together make only $9$.`), () => 9 + 6]] }),
        zahl(t('Zahl C', 'Número C', 'Number C'), 93, () => zaehle(84, 9), { fallen: [[83, t('Hier fehlt der neue Zehner.', 'Aquí falta la decena nueva.', 'The new ten is missing.'), () => 93 - 10], [99, t(r`Nach der $90$ fehlt nur noch der kleine Sprung.`, r`Después de $90$ falta solo el salto pequeño.`, r`After $90$ only the small jump is left.`), () => 90 + 9]] }),
      ],
      tipp: t('Welche Zehnerzahl kommt nach $84$?', '¿Qué decena completa viene después de $84$?', 'Which full ten comes after $84$?'),
      schritte: [
        s(t('Bis zum Zehner', 'Hasta la decena', 'Up to the ten'), r`$$84+6=90$$`),
        s(t('Was noch fehlt', 'Lo que falta', 'What is left'), r`$$9-6=3$$`),
        s(t('Weiter', 'Seguir', 'Keep going'), r`$$90+3=93$$`),
      ] },
    { id: 'fast-gleich', niveau: 2, punkte: 3, rechner: false,
      titel: t('Fast gleiche Zahlen', 'Números casi iguales', 'Nearly equal numbers'),
      aufgabe: [zwanzigerfeld(6, 6), t(r`$6+6=12$ ist leicht. Und wenn $1$ mehr dazukommt?`, r`$6+6=12$ es fácil. ¿Y si llega $1$ más?`, r`$6+6=12$ is easy. What if $1$ more is added?`)],
      felder: [
        zahl(r`$6+7=$`, 13, () => zaehle(6, 7), { fallen: [[12, t(r`Das ist $6+6$. Hier ist es $1$ mehr.`, r`Eso es $6+6$. Aquí es $1$ más.`, r`That is $6+6$. This is $1$ more.`), () => 6 + 6], [14, t(r`Das ist $7+7$. Hier ist es $1$ weniger.`, r`Eso es $7+7$. Aquí es $1$ menos.`, r`That is $7+7$. This is $1$ less.`), () => 7 + 7]] }),
        zahl(r`$8+9=$`, 17, () => zaehle(8, 9), { fallen: [[16, t(r`Das ist $8+8$. Hier ist es $1$ mehr.`, r`Eso es $8+8$. Aquí es $1$ más.`, r`That is $8+8$. This is $1$ more.`), () => 8 + 8], [18, t(r`Das ist $9+9$. Hier ist es $1$ weniger.`, r`Eso es $9+9$. Aquí es $1$ menos.`, r`That is $9+9$. This is $1$ less.`), () => 9 + 9]] }),
        zahl(r`$15+16=$`, 31, () => zaehle(15, 16), { fallen: [[21, t(r`$5+6=11$. Vergiss den neuen Zehner nicht.`, r`$5+6=11$. No olvides la decena nueva.`, r`$5+6=11$. Do not forget the new ten.`), () => 31 - 10], [30, t(r`Das ist $15+15$. Hier ist es $1$ mehr.`, r`Eso es $15+15$. Aquí es $1$ más.`, r`That is $15+15$. This is $1$ more.`), () => 15 + 15]] }),
      ],
      tipp: t('Nimm zweimal die gleiche Zahl. Rechne dann eins dazu.', 'Toma dos veces el mismo número. Después suma uno.', 'Take the same number twice. Then add one.'),
      schritte: [
        s('$6+7$', r`$$6+6=12$$`, r`$$6+7=13$$`),
        s('$8+9$', r`$$8+8=16$$`, r`$$8+9=17$$`),
        s('$15+16$', r`$$15+15=30$$`, r`$$15+16=31$$`),
      ] },
    { id: 'dein-weg', niveau: 2, punkte: 3, rechner: false,
      titel: t('Zwei große Zahlen', 'Dos números grandes', 'Two bigger numbers'),
      aufgabe: [t('Rechne auf deinem Weg. Dieses Bild kann dir helfen:', 'Calcula a tu manera. Este dibujo te puede ayudar:', 'Work it out your way. This picture can help you:'), strich(39, [20, 1, 3], { zahlen: { 3: '?' } })],
      felder: [
        zahl(r`$39+24=$`, 63, () => zaehle(39, 24), { fallen: [[53, t(r`$9+4=13$. Vergiss den neuen Zehner nicht.`, r`$9+4=13$. No olvides la decena nueva.`, r`$9+4=13$. Do not forget the new ten.`), () => 63 - 10], [59, t(r`Die $4$ Einer fehlen noch.`, r`Faltan las $4$ unidades.`, r`The $4$ ones are still missing.`), () => 39 + 20]] }),
        zahl(r`$18+56=$`, 74, () => zaehle(18, 56), { fallen: [[64, t(r`$8+6=14$. Vergiss den neuen Zehner nicht.`, r`$8+6=14$. No olvides la decena nueva.`, r`$8+6=14$. Do not forget the new ten.`), () => 74 - 10], [68, t(r`Die $6$ Einer fehlen noch.`, r`Faltan las $6$ unidades.`, r`The $6$ ones are still missing.`), () => 18 + 50]] }),
        zahl(r`$67+29=$`, 96, () => zaehle(67, 29), { fallen: [[86, t(r`$7+9=16$. Vergiss den neuen Zehner nicht.`, r`$7+9=16$. No olvides la decena nueva.`, r`$7+9=16$. Do not forget the new ten.`), () => 96 - 10], [97, t(r`Das ist plus $30$. Geh noch $1$ zurück.`, r`Eso es más $30$. Retrocede $1$.`, r`That is plus $30$. Go back $1$.`), () => 67 + 30], [98, t(r`Nach plus $30$ gehst du $1$ zurück, nicht weiter.`, r`Después de sumar $30$ retrocedes $1$, no avanzas.`, r`After adding $30$ you go back $1$, not on.`), () => 67 + 30 + 1]] }),
      ],
      tipp: t(r`Bei $18+56$ darfst du tauschen: $56+18$.`, r`En $18+56$ puedes cambiar el orden: $56+18$.`, r`With $18+56$ you may swap: $56+18$.`),
      schritte: [
        s('$39+24$', r`$$39+20=59$$`, r`$$59+1+3=63$$`),
        s('$18+56$', r`$$56+10=66$$`, r`$$66+4+4=74$$`),
        s('$67+29$', t(r`$29$ ist fast $30$:`, r`$29$ es casi $30$:`, r`$29$ is nearly $30$:`), r`$$67+30=97$$`, r`$$97-1=96$$`),
      ] },
    { id: 'schneebaelle', niveau: 2, punkte: 4, rechner: false,
      titel: t('Schneebälle auf dem Hof', 'Bolas de nieve en el patio', 'Snowballs in the yard'),
      aufgabe: [t(r`Auf dem Hof liegen $28$ große Schneebälle.`, r`En el patio hay $28$ bolas de nieve grandes.`, r`There are $28$ big snowballs in the yard.`), t(r`Timo rollt noch $7$ große.`, r`Timo hace $7$ grandes más.`, r`Timo rolls $7$ more big ones.`)],
      felder: [
        zahl(t('Wie viele große Schneebälle sind es jetzt?', '¿Cuántas bolas grandes hay ahora?', 'How many big snowballs are there now?'), 35, () => zaehle(28, 7), { fallen: [[25, t('Hier fehlt der neue Zehner.', 'Aquí falta la decena nueva.', 'The new ten is missing.'), () => 35 - 10], [34, t(r`Zähle die $28$ nicht mit. Fang mit $29$ an.`, r`No cuentes el $28$. Empieza con $29$.`, r`Do not count the $28$. Start with $29$.`), () => 28 + 6], [21, t('Es kommen welche dazu. Rechne plus.', 'Llegan más. Suma.', 'More are added. Use plus.'), () => 28 - 7]] }),
        zahl(t(r`Daneben liegen $17$ kleine. Wie viele Schneebälle sind es zusammen?`, r`Al lado hay $17$ pequeñas. ¿Cuántas bolas hay en total?`, r`Next to them are $17$ small ones. How many snowballs are there altogether?`), 52, () => zaehle(35, 17), { fallen: [[42, t('Hier fehlt der neue Zehner.', 'Aquí falta la decena nueva.', 'The new ten is missing.'), () => 52 - 10], [45, t('Timos Schneebälle gehören auch dazu.', 'Las bolas de Timo también cuentan.', 'Timo’s snowballs count too.'), () => 28 + 17]] }),
        zahl(t(r`Timo möchte $70$ Schneebälle für eine Burg. Wie viele muss er noch rollen?`, r`Timo quiere $70$ bolas para un castillo. ¿Cuántas tiene que hacer todavía?`, r`Timo wants $70$ snowballs for a castle. How many more must he roll?`), 18, () => { let n = 0; while (52 + n < 70) n++; return n; }, { fallen: [[28, t(r`Ein Zehner zu viel. Prüfe: $52+28=80$.`, r`Una decena de más. Comprueba: $52+28=80$.`, r`One ten too many. Check: $52+28=80$.`), () => 18 + 10], [8, t(r`Damit kommst du erst bis zur $60$.`, r`Con eso llegas solo a $60$.`, r`That only takes you to $60$.`), () => 60 - 52], [35, t('Zähle auch die kleinen mit.', 'Cuenta también las pequeñas.', 'Count the small ones too.'), () => 70 - 35]] }),
      ],
      tipp: t(r`Mach zuerst die $30$ voll.`, r`Primero completa el $30$.`, r`Fill up to $30$ first.`),
      schritte: [
        s(t('Die großen', 'Las grandes', 'The big ones'), strich(28, [2, 5]), r`$$28+7=35$$`),
        s(t('Alle zusammen', 'Todas juntas', 'All together'), r`$$35+10=45$$`, r`$$45+5+2=52$$`),
        s(t('Was noch fehlt', 'Lo que falta', 'What is missing'), r`$$52+8=60$$`, r`$$60+10=70$$`, r`$$8+10=18$$`),
      ] },
    { id: 'ziffern-legen', niveau: 3, punkte: 4, rechner: false,
      titel: t('Zahlen aus Karten', 'Números con tarjetas', 'Numbers from cards'),
      aufgabe: [reihe([1, 2, 6, 9]), t('Lege aus allen vier Karten zwei Zahlen. Jede Zahl hat zwei Ziffern.', 'Forma dos números con las cuatro tarjetas. Cada número tiene dos cifras.', 'Use all four cards to make two numbers. Each number has two digits.'), t(r`Zum Beispiel: $62$ und $19$.`, r`Por ejemplo: $62$ y $19$.`, r`For example: $62$ and $19$.`)],
      felder: [
        zahl(r`$62+19=$`, 81, () => zaehle(62, 19), { fallen: [[71, t('Hier fehlt der neue Zehner.', 'Aquí falta la decena nueva.', 'The new ten is missing.'), () => 81 - 10], [82, t(r`Das ist plus $20$. Geh noch $1$ zurück.`, r`Eso es más $20$. Retrocede $1$.`, r`That is plus $20$. Go back $1$.`), () => 62 + 20]] }),
        zahl(t(r`Eine Zahl heißt $61$. Zusammen sollen es $90$ sein. Wie heißt die andere Zahl?`, r`Un número es $61$. Juntos deben sumar $90$. ¿Cuál es el otro?`, r`One number is $61$. Together they should make $90$. What is the other number?`), 29, () => paare([1, 2, 6, 9]).find(([a, b]) => a === 61 && a + b === 90)[1], { fallen: [[92, t(r`$61$ und $92$ sind mehr als $100$.`, r`$61$ y $92$ son más de $100$.`, r`$61$ and $92$ make more than $100$.`), () => 9 * 10 + 2]] }),
        zahl(t('Lege zwei Zahlen. Zusammen soll es so wenig wie möglich sein. Wie viel ist es zusammen?', 'Forma dos números. Juntos deben sumar lo menos posible. ¿Cuánto suman?', 'Make two numbers. Together they should be as little as possible. How much is that together?'), 45, () => Math.min(...paare([1, 2, 6, 9]).map(([a, b]) => a + b)), { fallen: [[81, t('Es geht noch kleiner. Welche Ziffern sollen vorn stehen?', 'Se puede con menos. ¿Qué cifras van primero?', 'You can get less. Which digits should come first?'), () => 62 + 19], [35, t(r`$6+9=15$. Vergiss den neuen Zehner nicht.`, r`$6+9=15$. No olvides la decena nueva.`, r`$6+9=15$. Do not forget the new ten.`), () => 45 - 10]] }),
      ],
      tipp: t('Für eine kleine Zahl brauchst du vorn eine kleine Ziffer.', 'Para un número pequeño, pon delante una cifra pequeña.', 'For a small number, put a small digit first.'),
      schritte: [
        s(t('Das Beispiel', 'El ejemplo', 'The example'), r`$$62+20=82$$`, r`$$82-1=81$$`),
        s(t(r`Bis zur $90$`, r`Hasta $90$`, r`Up to $90$`), t(r`Übrig sind die Karten $2$ und $9$.`, r`Quedan las tarjetas $2$ y $9$.`, r`Cards $2$ and $9$ are left.`), r`$$61+29=90$$`),
        s(t('So wenig wie möglich', 'Lo menos posible', 'As little as possible'), t(r`Vorn stehen $1$ und $2$. Hinten stehen $6$ und $9$.`, r`Delante van $1$ y $2$. Detrás van $6$ y $9$.`, r`$1$ and $2$ go first. $6$ and $9$ go last.`), r`$$16+29=45$$`),
      ] },
  ],
};
