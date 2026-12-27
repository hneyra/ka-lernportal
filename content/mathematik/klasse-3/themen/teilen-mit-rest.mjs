import { t, r, s, zahl, wahl, gruppen } from '../../../helfer.mjs';

const alle = (a, b, p) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);
/** Der unabhängige Rechenweg: so oft b wegnehmen, bis es nicht mehr geht */
const nimm = (a, b) => { let n = 0, x = a; while (x >= b) { x -= b; n++; } return { mal: n, rest: x }; };
const FARBEN = ['rot', 'blau', 'gelb', 'grün', 'weiß'];
const farbe = [t('rot', 'rojo', 'red'), t('blau', 'azul', 'blue'), t('gelb', 'amarillo', 'yellow'), t('grün', 'verde', 'green'), t('weiß', 'blanco', 'white')];
/** Farbe der Stufe Nummer n, durch Anmalen der Reihe nach */
const stufe = (n) => { const treppe = []; while (treppe.length < n) treppe.push(...FARBEN); return FARBEN.indexOf(treppe[n - 1]); };

export default {
  id: 'teilen-mit-rest', reihe: 70, bereich: 'mal-geteilt', farbe: 'rot', vorher: ['einmaleins'],
  slug: t('teilen-mit-rest', 'dividir-con-resto', 'dividing-with-remainders'),
  titel: t('Teilen mit Rest', 'Dividir con resto', 'Dividing with remainders'),
  kurz: t(
    'Wenn beim Teilen etwas übrig bleibt: den Rest finden, prüfen und verstehen.',
    'Cuando sobra algo al dividir: encontrar el resto, comprobarlo y entenderlo.',
    'When something is left over: finding the remainder, checking it and understanding it.',
  ),
  suche: t(
    'Teilen mit Rest dividieren Rest übrig aufteilen verteilen Gruppen Probe R',
    'dividir con resto división sobra repartir grupos comprobación residuo R',
    'dividing with remainders division left over sharing grouping check R',
  ),
  merke: [
    { titel: t('Was übrig bleibt, heißt Rest', 'Lo que sobra se llama resto', 'What is left over is the remainder'), text: [
      t(r`Teile $14$ Punkte in Gruppen zu je $4$ ein.`, r`Reparte $14$ puntos en grupos de $4$.`, r`Put $14$ dots into groups of $4$.`),
      { figur: gruppen(14, 4), alt: t('14 Punkte: 3 volle Gruppen mit je 4 Punkten, 2 Punkte bleiben übrig.', '14 puntos: 3 grupos completos de 4 puntos y sobran 2 puntos.', '14 dots: 3 full groups of 4 dots, and 2 dots are left over.') },
      t(r`Es gibt $3$ volle Gruppen. $2$ Punkte bleiben übrig. Für den Rest schreibst du ein R:`, r`Hay $3$ grupos completos. Sobran $2$ puntos. Para el resto escribes una R:`, r`There are $3$ full groups. $2$ dots are left over. You write R for the remainder:`),
      r`$$14\geteilt4=3\rest2$$`,
    ] },
    { titel: t('So findest du das Ergebnis', 'Así encuentras el resultado', 'How to find the result'), text: [
      t(r`Bei $38\geteilt7$ suchst du in der Reihe der $7$ die größte Zahl, die noch in die $38$ passt. Das ist $35$.`, r`En $38\geteilt7$ busca en la tabla del $7$ el número más grande que cabe en $38$. Es $35$.`, r`For $38\geteilt7$, look in the $7$ times table for the largest number that still fits into $38$. That is $35$.`),
      r`$$35\geteilt7=5$$`, r`$$38-35=3$$`, r`$$38\geteilt7=5\rest3$$`,
    ] },
    { titel: t('Der Rest ist klein', 'El resto es pequeño', 'The remainder is small'), text: [
      t(r`Teilst du durch $7$, muss der Rest kleiner als $7$ sein. Ist er größer, dann passt noch eine $7$ hinein.`, r`Si divides entre $7$, el resto tiene que ser menor que $7$. Si es mayor, todavía cabe otro $7$.`, r`If you divide by $7$, the remainder must be smaller than $7$. If it is larger, another $7$ still fits.`),
    ] },
    { titel: t('Die Probe', 'La comprobación', 'The check'), text: [
      t('Rechne mal und zähle den Rest dazu:', 'Multiplica y suma el resto:', 'Multiply and add the remainder:'),
      r`$$5\mal7+3=35+3=38$$`,
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`$9$ Eichhörnchen teilen sich $41$ Nüsse. Jedes bekommt gleich viele. Wie viele Nüsse bekommt jedes Eichhörnchen und wie viele bleiben übrig?`, r`$9$ ardillas se reparten $41$ nueces. A todas les toca la misma cantidad. ¿Cuántas nueces recibe cada ardilla y cuántas sobran?`, r`$9$ squirrels share $41$ nuts. Each gets the same number. How many nuts does each squirrel get and how many are left over?`)],
    schritte: [
      s(t('Reihe der 9', 'Tabla del 9', '9 times table'), t(r`$36$ passt noch in die $41$. $45$ ist zu groß.`, r`$36$ cabe en $41$. $45$ es demasiado.`, r`$36$ still fits into $41$. $45$ is too large.`), r`$$36\geteilt9=4$$`),
      s(t('Der Rest', 'El resto', 'The remainder'), r`$$41-36=5$$`, r`$$41\geteilt9=4\rest5$$`),
      s(t('Probe', 'Comprobación', 'Check'), r`$$4\mal9+5=36+5=41$$`),
    ],
    antwort: t(r`Jedes Eichhörnchen bekommt $4$ Nüsse. $5$ Nüsse bleiben übrig.`, r`Cada ardilla recibe $4$ nueces. Sobran $5$ nueces.`, r`Each squirrel gets $4$ nuts. $5$ nuts are left over.`),
  },
  fehler: [
    { titel: t('Der Rest ist zu groß', 'El resto es demasiado grande', 'The remainder is too large'), text: [t(r`$32\geteilt6$ ist nicht $4\rest8$. In die $8$ passt noch eine $6$. Richtig ist $5\rest2$.`, r`$32\geteilt6$ no es $4\rest8$. En $8$ cabe otro $6$. Lo correcto es $5\rest2$.`, r`$32\geteilt6$ is not $4\rest8$. Another $6$ fits into $8$. The correct answer is $5\rest2$.`)] },
    { titel: t('Zu weit gegangen', 'Pasarse', 'Going too far'), text: [t(r`Bei $43\geteilt8$ ist $48$ schon zu groß. Nimm $40$. Es ist $5\rest3$.`, r`En $43\geteilt8$, $48$ ya es demasiado. Toma $40$. Es $5\rest3$.`, r`For $43\geteilt8$, $48$ is already too large. Use $40$. It is $5\rest3$.`)] },
    { titel: t('Ergebnis und Rest vertauscht', 'Intercambiar resultado y resto', 'Swapping the result and the remainder'), text: [t(r`$13\geteilt5=2\rest3$. Vorn steht, wie oft die $5$ hineinpasst. Hinter dem R steht, was übrig bleibt.`, r`$13\geteilt5=2\rest3$. Primero va cuántas veces cabe el $5$. Después de la R va lo que sobra.`, r`$13\geteilt5=2\rest3$. First comes how many times $5$ fits. After the R comes what is left over.`)] },
  ],
  aufgaben: [
    { id: 'volle-gruppen', niveau: 1, punkte: 3, rechner: false,
      titel: t('Volle Gruppen', 'Grupos completos', 'Full groups'),
      aufgabe: [t(r`Hier siehst du $22\geteilt4$. In jeder vollen Gruppe sind $4$ Punkte.`, r`Aquí ves $22\geteilt4$. En cada grupo completo hay $4$ puntos.`, r`This picture shows $22\geteilt4$. There are $4$ dots in each full group.`), { figur: gruppen(22, 4), alt: t('22 Punkte. Immer 4 Punkte sind umrahmt. Die Punkte ohne Rahmen bleiben übrig.', '22 puntos. Hay recuadros con 4 puntos cada uno. Los puntos sin recuadro sobran.', '22 dots. There are frames with 4 dots each. The dots without a frame are left over.') }],
      felder: [
        zahl(t('Wie viele volle Gruppen sind es?', '¿Cuántos grupos completos hay?', 'How many full groups are there?'), 5, () => nimm(22, 4).mal, { fallen: [[6, t('Die letzten Punkte sind keine volle Gruppe.', 'Los últimos puntos no forman un grupo completo.', 'The last dots are not a full group.'), () => Math.ceil(22 / 4)]] }),
        zahl(t('Wie viele Punkte bleiben übrig?', '¿Cuántos puntos sobran?', 'How many dots are left over?'), 2, () => nimm(22, 4).rest, { fallen: [[5, t('So viele volle Gruppen sind es.', 'Esos son los grupos completos.', 'That is the number of full groups.'), () => nimm(22, 4).mal]] }),
        zahl(t('Wie viele Punkte sind in allen vollen Gruppen zusammen?', '¿Cuántos puntos hay en todos los grupos completos juntos?', 'How many dots are in all the full groups together?'), 20, () => gruppen(22, 4).punkte.filter((p) => p.voll).length, { fallen: [[22, t('Das sind alle Punkte. Lass den Rest weg.', 'Esos son todos los puntos. Deja fuera el resto.', 'That is all the dots. Leave out the remainder.'), () => gruppen(22, 4).punkte.length], [4, t('Das ist nur eine Gruppe.', 'Eso es un solo grupo.', 'That is only one group.')]] }),
      ],
      tipp: t('Zähle nur die Gruppen mit Rahmen.', 'Cuenta solo los grupos con recuadro.', 'Count only the groups with a frame.'),
      schritte: [
        s(t('Gruppen und Rest', 'Grupos y resto', 'Groups and remainder'), t(r`Es sind $5$ volle Gruppen. $2$ Punkte haben keinen Rahmen:`, r`Hay $5$ grupos completos. $2$ puntos no tienen recuadro:`, r`There are $5$ full groups. $2$ dots have no frame:`), r`$$22\geteilt4=5\rest2$$`),
        s(t('In den Gruppen', 'En los grupos', 'In the groups'), r`$$5\mal4=20$$`),
        s(t('Probe', 'Comprobación', 'Check'), r`$$20+2=22$$`),
      ] },
    { id: 'ergebnis-und-rest', niveau: 1, punkte: 4, rechner: false,
      titel: t('Ergebnis und Rest', 'Resultado y resto', 'Result and remainder'),
      aufgabe: [t('Schreib vor das R, wie oft es passt. Schreib hinter das R, was übrig bleibt.', 'Antes de la R escribe cuántas veces cabe. Después de la R escribe lo que sobra.', 'Before the R, write how many times it fits. After the R, write what is left over.'), r`$$33\geteilt5=A\rest B$$`, r`$$70\geteilt8=C\rest D$$`],
      felder: [
        zahl(t('Zahl A', 'Número A', 'Number A'), 6, () => nimm(33, 5).mal, { fallen: [[7, t(r`$7\mal5=35$ ist schon zu groß.`, r`$7\mal5=35$ ya es demasiado.`, r`$7\mal5=35$ is already too large.`), () => 35 / 5], [3, t('Das ist der Rest. Er steht hinter dem R.', 'Ese es el resto. Va después de la R.', 'That is the remainder. It goes after the R.'), () => nimm(33, 5).rest]] }),
        zahl(t('Zahl B', 'Número B', 'Number B'), 3, () => nimm(33, 5).rest, { fallen: [[8, t(r`In die $8$ passt noch eine $5$.`, r`En $8$ cabe otro $5$.`, r`Another $5$ fits into $8$.`), () => 33 - 25], [2, t(r`Das fehlt bis $35$. Rechne von $30$ aus.`, r`Eso falta hasta $35$. Cuenta desde $30$.`, r`That is what is missing to $35$. Count from $30$.`), () => 35 - 33]] }),
        zahl(t('Zahl C', 'Número C', 'Number C'), 8, () => nimm(70, 8).mal, { fallen: [[9, t(r`$9\mal8=72$ ist schon zu groß.`, r`$9\mal8=72$ ya es demasiado.`, r`$9\mal8=72$ is already too large.`), () => 72 / 8], [7, t(r`$7\mal8=56$. Da passt noch eine $8$ hinein.`, r`$7\mal8=56$. Todavía cabe otro $8$.`, r`$7\mal8=56$. Another $8$ still fits.`), () => 56 / 8]] }),
        zahl(t('Zahl D', 'Número D', 'Number D'), 6, () => nimm(70, 8).rest, { fallen: [[2, t(r`Das fehlt bis $72$. Rechne von $64$ aus.`, r`Eso falta hasta $72$. Cuenta desde $64$.`, r`That is what is missing to $72$. Count from $64$.`), () => 72 - 70], [14, t(r`In die $14$ passt noch eine $8$.`, r`En $14$ cabe otro $8$.`, r`Another $8$ fits into $14$.`), () => 70 - 56]] }),
      ],
      tipp: t(r`Geh die Reihe der $5$ entlang: $25$, $30$, $35$. Welche Zahl passt noch in die $33$?`, r`Recorre la tabla del $5$: $25$, $30$, $35$. ¿Cuál cabe en $33$?`, r`Go through the $5$ times table: $25$, $30$, $35$. Which one still fits into $33$?`),
      schritte: [
        s(t('Durch 5', 'Entre 5', 'Divided by 5'), r`$$6\mal5=30$$`, r`$$33-30=3$$`, r`$$33\geteilt5=6\rest3$$`),
        s(t('Durch 8', 'Entre 8', 'Divided by 8'), r`$$8\mal8=64$$`, r`$$70-64=6$$`, r`$$70\geteilt8=8\rest6$$`),
      ] },
    { id: 'richtig-geteilt', niveau: 2, punkte: 4, rechner: false,
      titel: t('Stimmt das?', '¿Está bien?', 'Is that right?'),
      aufgabe: [t('Achte auf den Rest und mach die Probe.', 'Fíjate en el resto y haz la comprobación.', 'Look at the remainder and do the check.')],
      felder: [
        wahl(t(r`Wie viel ist $66\geteilt7$?`, r`¿Cuánto es $66\geteilt7$?`, r`What is $66\geteilt7$?`), [r`$8\rest10$`, r`$9\rest3$`, r`$10\rest4$`], 1, () => [[8, 10], [9, 3], [10, 4]].findIndex(([q, u]) => q * 7 + u === 66 && u < 7), { warum: [t(r`Die Probe stimmt, aber der Rest $10$ ist größer als $7$.`, r`La comprobación sale bien, pero el resto $10$ es mayor que $7$.`, r`The check works, but the remainder $10$ is larger than $7$.`), null, t(r`$10\mal7=70$ ist schon mehr als $66$.`, r`$10\mal7=70$ ya es más que $66$.`, r`$10\mal7=70$ is already more than $66$.`)] }),
        zahl(t(r`$\square\geteilt8=5\rest3$. Welche Zahl gehört ins Kästchen?`, r`$\square\geteilt8=5\rest3$. ¿Qué número va en la casilla?`, r`$\square\geteilt8=5\rest3$. Which number goes in the box?`), 43, () => alle(0, 100, (x) => nimm(x, 8).mal === 5 && nimm(x, 8).rest === 3)[0], { fallen: [[40, t('Der Rest fehlt noch.', 'Falta el resto.', 'The remainder is still missing.'), () => 5 * 8], [37, t('Zähle den Rest dazu, nicht weg.', 'Suma el resto, no lo restes.', 'Add the remainder, do not take it away.'), () => 5 * 8 - 3], [120, t(r`Nimm nur $5$ und $8$ mal. Den Rest zählst du dazu.`, r`Multiplica solo $5$ y $8$. El resto se suma.`, r`Multiply only $5$ and $8$. Add the remainder.`), () => 5 * 8 * 3]] }),
        zahl(t(r`$52\geteilt\square=8\rest4$. Welche Zahl gehört ins Kästchen?`, r`$52\geteilt\square=8\rest4$. ¿Qué número va en la casilla?`, r`$52\geteilt\square=8\rest4$. Which number goes in the box?`), 6, () => alle(1, 52, (x) => nimm(52, x).mal === 8 && nimm(52, x).rest === 4)[0], { fallen: [[7, t(r`$8\mal7=56$ ist zu groß.`, r`$8\mal7=56$ es demasiado.`, r`$8\mal7=56$ is too large.`), () => 56 / 8], [48, t(r`Fast! Teile $48$ noch durch $8$.`, r`¡Casi! Divide todavía $48$ entre $8$.`, r`Nearly! You still have to divide $48$ by $8$.`), () => 52 - 4]] }),
      ],
      tipp: t(r`Beim zweiten Kästchen: Nimm zuerst den Rest von $52$ weg.`, r`En la segunda casilla: primero quítale el resto a $52$.`, r`For the second box: first take the remainder away from $52$.`),
      schritte: [
        s(t('Das richtige Ergebnis', 'El resultado correcto', 'The correct result'), r`$$9\mal7+3=66$$`, t(r`Der Rest $3$ ist kleiner als $7$. Es passt.`, r`El resto $3$ es menor que $7$. Está bien.`, r`The remainder $3$ is smaller than $7$. It works.`), r`$$66\geteilt7=9\rest3$$`),
        s(t('Erstes Kästchen', 'Primera casilla', 'First box'), r`$$5\mal8+3=43$$`),
        s(t('Zweites Kästchen', 'Segunda casilla', 'Second box'), r`$$52-4=48$$`, r`$$48\geteilt8=6$$`),
      ] },
    { id: 'stoffmonster', niveau: 2, punkte: 4, rechner: false,
      titel: t('Knöpfe für Stoffmonster', 'Botones para monstruos de tela', 'Buttons for cloth monsters'),
      aufgabe: [t(r`Oma näht Stoffmonster. Jedes Monster bekommt $8$ Knöpfe. In der Dose sind $73$ Knöpfe.`, r`La abuela cose monstruos de tela. Cada monstruo lleva $8$ botones. En la lata hay $73$ botones.`, r`Grandma is sewing cloth monsters. Each monster gets $8$ buttons. There are $73$ buttons in the tin.`)],
      felder: [
        zahl(t('Für wie viele ganze Monster reichen die Knöpfe?', '¿Para cuántos monstruos completos alcanzan los botones?', 'How many complete monsters are there enough buttons for?'), 9, () => nimm(73, 8).mal, { fallen: [[10, t(r`Für $10$ Monster braucht sie $80$ Knöpfe.`, r`Para $10$ monstruos necesita $80$ botones.`, r`For $10$ monsters she needs $80$ buttons.`), () => 80 / 8], [8, t(r`$8\mal8=64$. Es reicht noch für ein Monster mehr.`, r`$8\mal8=64$. Alcanza para un monstruo más.`, r`$8\mal8=64$. There are enough for one more monster.`), () => 64 / 8]] }),
        zahl(t('Wie viele Knöpfe bleiben übrig?', '¿Cuántos botones sobran?', 'How many buttons are left over?'), 1, () => nimm(73, 8).rest, { fallen: [[9, t('In diesen Rest passt noch ein ganzes Monster.', 'En ese resto cabe otro monstruo completo.', 'Another complete monster fits into that remainder.'), () => 73 - 64], [7, t(r`Das fehlt bis $80$. Gefragt ist, was übrig bleibt.`, r`Eso falta hasta $80$. Se pregunta cuánto sobra.`, r`That is what is missing to $80$. The question is what is left over.`), () => 80 - 73]] }),
        zahl(t('Oma will noch ein Monster mehr nähen. Wie viele Knöpfe fehlen ihr dafür?', 'La abuela quiere coser un monstruo más. ¿Cuántos botones le faltan?', 'Grandma wants to sew one more monster. How many more buttons does she need?'), 7, () => 10 * 8 - 73, { fallen: [[8, t('Einen Knopf hat sie noch übrig.', 'Todavía tiene un botón.', 'She still has one button left.')], [1, t('So viele bleiben übrig. Wie viele fehlen bis zu einem ganzen Monster?', 'Eso es lo que sobra. ¿Cuántos faltan para un monstruo completo?', 'That is what is left over. How many are missing for a complete monster?'), () => 73 - 72]] }),
      ],
      tipp: t(r`Welche Zahl aus der Reihe der $8$ passt gerade noch in die $73$?`, r`¿Qué número de la tabla del $8$ cabe justo en $73$?`, r`Which number in the $8$ times table only just fits into $73$?`),
      schritte: [
        s(t('Ganze Monster', 'Monstruos completos', 'Complete monsters'), r`$$9\mal8=72$$`),
        s(t('Rest', 'Resto', 'Remainder'), r`$$73-72=1$$`, r`$$73\geteilt8=9\rest1$$`),
        s(t('Noch ein Monster', 'Un monstruo más', 'One more monster'), t(r`Einen Knopf hat sie schon. Sie braucht $8$:`, r`Ya tiene un botón. Necesita $8$:`, r`She already has one button. She needs $8$:`), r`$$8-1=7$$`),
      ] },
    { id: 'bunte-treppe', niveau: 2, punkte: 4, rechner: false,
      titel: t('Die bunte Treppe', 'La escalera de colores', 'The colourful staircase'),
      aufgabe: [t('Eine lange Treppe im Park ist bunt bemalt. Die unterste Stufe ist rot. Die Farben kommen immer wieder in dieser Reihenfolge:', 'Una escalera larga del parque está pintada de colores. El primer escalón de abajo es rojo. Los colores se repiten siempre en este orden:', 'A long staircase in the park is painted in bright colours. The bottom step is red. The colours repeat again and again in this order:'), t('**rot, blau, gelb, grün, weiß**', '**rojo, azul, amarillo, verde, blanco**', '**red, blue, yellow, green, white**')],
      felder: [
        wahl(t(r`Welche Farbe hat die Stufe Nummer $28$?`, r`¿De qué color es el escalón número $28$?`, r`What colour is step number $28$?`), farbe, 2, () => stufe(28), { warum: [t(r`Rot ist die Nummer $26$.`, r`Rojo es el número $26$.`, r`Red is number $26$.`), t(r`Blau ist die Nummer $27$.`, r`Azul es el número $27$.`, r`Blue is number $27$.`), null, t(r`Grün ist die Nummer $29$.`, r`Verde es el número $29$.`, r`Green is number $29$.`), t(r`Weiß ist die Nummer $30$.`, r`Blanco es el número $30$.`, r`White is number $30$.`)] }),
        wahl(t(r`Welche Farbe hat die Stufe Nummer $40$?`, r`¿De qué color es el escalón número $40$?`, r`What colour is step number $40$?`), farbe, 4, () => stufe(40), { warum: [t(r`Rot ist erst wieder die Nummer $41$.`, r`Rojo es recién el número $41$.`, r`Red comes next, at number $41$.`), t(r`Blau ist die Nummer $37$.`, r`Azul es el número $37$.`, r`Blue is number $37$.`), t(r`Gelb ist die Nummer $38$.`, r`Amarillo es el número $38$.`, r`Yellow is number $38$.`), t(r`Grün ist die Nummer $39$.`, r`Verde es el número $39$.`, r`Green is number $39$.`), null] }),
        zahl(t(r`Ina steigt von unten genau $33$ Stufen hinauf. Wie viele davon sind rot?`, r`Ina sube exactamente $33$ escalones desde abajo. ¿Cuántos de ellos son rojos?`, r`Ina climbs exactly $33$ steps from the bottom. How many of them are red?`), 7, () => alle(1, 33, (n) => stufe(n) === 0).length, { fallen: [[6, t('Nach den vollen Gruppen kommt noch eine rote Stufe.', 'Después de los grupos completos viene otro escalón rojo.', 'After the full groups there is one more red step.'), () => nimm(33, 5).mal]] }),
      ],
      tipp: t(r`Immer $5$ Stufen sind eine Gruppe. Teile durch $5$ und schau auf den Rest.`, r`Cada $5$ escalones forman un grupo. Divide entre $5$ y mira el resto.`, r`Every $5$ steps make a group. Divide by $5$ and look at the remainder.`),
      schritte: [
        s(t(r`Nummer $28$`, r`Número $28$`, r`Number $28$`), r`$$28\geteilt5=5\rest3$$`, t(r`Nach $5$ vollen Gruppen kommt die dritte Farbe: gelb.`, r`Después de $5$ grupos completos viene el tercer color: amarillo.`, r`After $5$ full groups comes the third colour: yellow.`)),
        s(t(r`Nummer $40$`, r`Número $40$`, r`Number $40$`), r`$$40\geteilt5=8$$`, t('Es bleibt kein Rest. Die Gruppe ist gerade voll. Die letzte Farbe ist weiß.', 'No hay resto. El grupo está justo completo. El último color es blanco.', 'There is no remainder. The group is just full. The last colour is white.')),
        s(t('Rote Stufen', 'Escalones rojos', 'Red steps'), r`$$33\geteilt5=6\rest3$$`, t('In jeder vollen Gruppe ist eine rote Stufe. Im Rest ist noch eine:', 'En cada grupo completo hay un escalón rojo. En el resto hay otro:', 'There is one red step in each full group. There is one more in the remainder:'), r`$$6+1=7$$`),
      ] },
    { id: 'rest-raetsel', niveau: 3, punkte: 5, rechner: false,
      titel: t('Rätsel mit Rest', 'Acertijos con resto', 'Riddles with remainders'),
      aufgabe: [t('Welche Zahl ist gemeint?', '¿De qué número se trata?', 'Which number is it?')],
      felder: [
        zahl(t(r`Die Zahl liegt zwischen $20$ und $40$. Teilst du sie durch $5$, bleibt der Rest $1$. Teilst du sie durch $6$, bleibt auch der Rest $1$.`, r`El número está entre $20$ y $40$. Si lo divides entre $5$, el resto es $1$. Si lo divides entre $6$, el resto también es $1$.`, r`The number is between $20$ and $40$. If you divide it by $5$, the remainder is $1$. If you divide it by $6$, the remainder is also $1$.`), 31, () => alle(21, 39, (x) => nimm(x, 5).rest === 1 && nimm(x, 6).rest === 1)[0], { fallen: [[30, t(r`Bei $30$ bleibt kein Rest. Du bist ganz nah dran!`, r`Con $30$ no hay resto. ¡Estás muy cerca!`, r`With $30$ there is no remainder. You are very close!`), () => 5 * 6], [26, t(r`Durch $5$ passt es. Durch $6$ bleibt der Rest $2$.`, r`Entre $5$ sirve. Entre $6$ el resto es $2$.`, r`Dividing by $5$ works. Dividing by $6$ leaves $2$.`), () => 5 * 5 + 1], [25, t(r`Durch $6$ passt es. Durch $5$ bleibt kein Rest.`, r`Entre $6$ sirve. Entre $5$ no hay resto.`, r`Dividing by $6$ works. Dividing by $5$ leaves nothing.`), () => 4 * 6 + 1], [36, t(r`Durch $5$ passt es. Durch $6$ bleibt kein Rest.`, r`Entre $5$ sirve. Entre $6$ no hay resto.`, r`Dividing by $5$ works. Dividing by $6$ leaves nothing.`), () => 7 * 5 + 1], [37, t(r`Durch $6$ passt es. Durch $5$ bleibt der Rest $2$.`, r`Entre $6$ sirve. Entre $5$ el resto es $2$.`, r`Dividing by $6$ works. Dividing by $5$ leaves $2$.`), () => 6 * 6 + 1]] }),
        zahl(t(r`Die Zahl liegt zwischen $20$ und $50$. Durch $9$ geht sie ohne Rest. Durch $8$ bleibt der Rest $3$.`, r`El número está entre $20$ y $50$. Entre $9$ no hay resto. Entre $8$ el resto es $3$.`, r`The number is between $20$ and $50$. Dividing by $9$ leaves no remainder. Dividing by $8$ leaves $3$.`), 27, () => alle(21, 49, (x) => nimm(x, 9).rest === 0 && nimm(x, 8).rest === 3)[0], { fallen: [[35, t(r`Durch $8$ passt es. Aber $35$ ist nicht in der Reihe der $9$.`, r`Entre $8$ sirve. Pero $35$ no está en la tabla del $9$.`, r`Dividing by $8$ works. But $35$ is not in the $9$ times table.`), () => 4 * 8 + 3], [43, t(r`Durch $8$ passt es. Aber $43$ ist nicht in der Reihe der $9$.`, r`Entre $8$ sirve. Pero $43$ no está en la tabla del $9$.`, r`Dividing by $8$ works. But $43$ is not in the $9$ times table.`), () => 5 * 8 + 3], [36, t(r`Durch $9$ passt es. Aber durch $8$ bleibt der Rest $4$.`, r`Entre $9$ sirve. Pero entre $8$ el resto es $4$.`, r`Dividing by $9$ works. But dividing by $8$ leaves $4$.`), () => 4 * 9], [45, t(r`Durch $9$ passt es. Aber durch $8$ bleibt der Rest $5$.`, r`Entre $9$ sirve. Pero entre $8$ el resto es $5$.`, r`Dividing by $9$ works. But dividing by $8$ leaves $5$.`), () => 5 * 9]] }),
        zahl(t(r`Du teilst die Zahl durch $9$. Vor dem R steht $4$. Der Rest ist so groß wie möglich.`, r`Divides el número entre $9$. Antes de la R va $4$. El resto es el más grande posible.`, r`You divide the number by $9$. Before the R there is $4$. The remainder is as large as possible.`), 44, () => Math.max(...alle(0, 100, (x) => nimm(x, 9).mal === 4)), { fallen: [[45, t(r`Bei $45$ passt die $9$ schon $5$-mal hinein.`, r`En $45$ el $9$ ya cabe $5$ veces.`, r`$9$ already goes into $45$ $5$ times.`), () => 5 * 9], [36, t(r`Bei $36$ bleibt kein Rest. Er soll aber groß sein.`, r`Con $36$ no hay resto. Pero tiene que ser grande.`, r`With $36$ there is no remainder. But it should be large.`), () => 4 * 9]] }),
      ],
      tipp: t(r`Erste Zahl: Welche Zahl ist in der Reihe der $5$ und in der Reihe der $6$? Zähle dann $1$ dazu.`, r`Primer número: ¿qué número está en la tabla del $5$ y en la tabla del $6$? Luego suma $1$.`, r`First number: which number is in the $5$ and in the $6$ times table? Then add $1$.`),
      schritte: [
        s(t('Erste Zahl', 'Primer número', 'First number'), t(r`$30$ ist in beiden Reihen.`, r`$30$ está en las dos tablas.`, r`$30$ is in both tables.`), r`$$30+1=31$$`),
        s(t('Zweite Zahl', 'Segundo número', 'Second number'), t(r`In der Reihe der $9$ stehen $27$, $36$ und $45$. Nur eine passt:`, r`En la tabla del $9$ están $27$, $36$ y $45$. Solo uno sirve:`, r`In the $9$ times table there are $27$, $36$ and $45$. Only one works:`), r`$$27\geteilt8=3\rest3$$`),
        s(t('Dritte Zahl', 'Tercer número', 'Third number'), t(r`Der größte Rest bei $9$ ist $8$:`, r`El resto más grande con $9$ es $8$:`, r`The largest remainder with $9$ is $8$:`), r`$$4\mal9+8=36+8=44$$`),
      ] },
  ],
};
