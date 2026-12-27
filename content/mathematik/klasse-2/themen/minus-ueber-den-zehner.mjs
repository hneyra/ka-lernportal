import { t, r, s, zahl, wahl, strich, zwanzigerfeld, tuerme } from '../../../helfer.mjs';

/** Der unabhängige Rechenweg: in Einern zurückzählen; der Unterschied durch Weiterzählen */
const zurueck = (a, b) => { let n = a; for (let i = 0; i < b; i++) n -= 1; return n; };
const abstand = (a, b) => { let n = 0; while (a + n < b) n++; return n; };

export default {
  id: 'minus-ueber-den-zehner', reihe: 40, bereich: 'plus-minus', farbe: 'rot', vorher: ['plus-ueber-den-zehner'],
  slug: t('minus-ueber-den-zehner', 'restar-pasando-la-decena', 'subtracting-across-a-ten'),
  titel: t('Minus über den Zehner', 'Restar pasando la decena', 'Subtracting across a ten'),
  kurz: t('Eine Pause bei der Zehnerzahl macht Minus leicht.', 'Una pausa en la decena hace fácil la resta.', 'A stop at the ten makes minus easy.'),
  suche: t(
    'minus subtrahieren abziehen Subtraktion mit Zehnerübergang ergänzen Unterschied Zwanzigerfeld Rechenstrich bis 100 Grundschule',
    'menos restar resta con llevada quitar pasar la decena diferencia tablero de veinte recta hasta 100 primaria',
    'minus subtract take away subtraction with regrouping crossing ten difference twenty frame number line to 100 primary school',
  ),
  merke: [
    { titel: t('Mach Pause bei der Zehnerzahl', 'Haz una pausa en la decena', 'Stop at the ten'), text: [
      zwanzigerfeld(14, 0, 6),
      t(r`Du rechnest $14-6$.`, r`Calculas $14-6$.`, r`You work out $14-6$.`),
      t(r`Nimm unten $4$ weg. Dann sind es $10$.`, r`Quita $4$ abajo. Quedan $10$.`, r`Take away the $4$ below. That leaves $10$.`),
      t(r`Nimm noch $2$ weg.`, r`Quita $2$ más.`, r`Take away $2$ more.`),
      r`$$14-4-2=8$$`,
    ] },
    { titel: t('Mit großen Zahlen geht es genauso', 'Con números grandes es igual', 'Bigger numbers work the same way'), text: [
      strich(85, [-5, -3]),
      r`$$85-8=85-5-3=77$$`,
      t('Bei zwei großen Zahlen springst du erst die Zehner.', 'Con dos números grandes, salta primero las decenas.', 'With two bigger numbers, jump the tens first.'),
      strich(62, [-30, -2, -3]),
      r`$$62-35=27$$`,
    ] },
    { titel: t('Liegen die Zahlen nah beieinander?', '¿Los números están cerca?', 'Are the numbers close together?'), text: [
      t('Dann geh vorwärts. Das ist leichter.', 'Entonces ve hacia adelante. Es más fácil.', 'Then go forwards. It is easier.'),
      strich(49, [1, 2]),
      t(r`Von $49$ bis $52$ sind es $3$.`, r`De $49$ a $52$ hay $3$.`, r`From $49$ to $52$ is $3$.`),
      r`$$52-49=3$$`,
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Im Stall sind $43$ Ziegen. $17$ laufen auf die Wiese.`, r`En el establo hay $43$ cabras. $17$ salen al prado.`, r`There are $43$ goats in the barn. $17$ run out to the field.`), t('Wie viele Ziegen bleiben im Stall?', '¿Cuántas cabras quedan en el establo?', 'How many goats stay in the barn?')],
    schritte: [
      s(t('Erst der Zehner', 'Primero la decena', 'The ten first'), r`$$43-10=33$$`),
      s(t('Zurück bis zum Zehner', 'Volver a la decena', 'Back to the ten'), r`$$33-3=30$$`),
      s(t('Der Rest', 'Lo que falta', 'What is left'), t(r`Von der $7$ fehlen noch $4$.`, r`Del $7$ faltan $4$.`, r`There are $4$ of the $7$ left to take.`), r`$$30-4=26$$`),
    ],
    antwort: t(r`Es bleiben $26$ Ziegen im Stall.`, r`Quedan $26$ cabras en el establo.`, r`$26$ goats stay in the barn.`),
  },
  fehler: [
    { titel: t('Die Einer vertauscht', 'Cambiar las unidades de lugar', 'Swapping the ones'), text: [
      t(r`$64-9$ ist $55$, nicht $65$.`, r`$64-9$ es $55$, no $65$.`, r`$64-9$ is $55$, not $65$.`),
      t(r`Rechne nicht $9-4$. Geh von der $64$ zurück.`, r`No calcules $9-4$. Retrocede desde $64$.`, r`Do not work out $9-4$. Go back from $64$.`)] },
    { titel: t('Zu viel weggenommen', 'Quitar demasiado', 'Taking away too much'), text: [
      t(r`$33-6$: Nimm erst $3$ weg, dann noch $3$.`, r`$33-6$: quita primero $3$ y luego otros $3$.`, r`$33-6$: take away $3$, then another $3$.`),
      t(r`Es sind $27$, nicht $24$.`, r`Son $27$, no $24$.`, r`It is $27$, not $24$.`)] },
    { titel: t(r`Beim Trick mit der $9$ verlaufen`, r`Perderse en el truco del $9$`, r`Getting lost in the trick with $9$`), text: [
      t(r`$72-9$: Rechne $72-10=62$. Geh dann $1$ vor: $63$.`, r`$72-9$: calcula $72-10=62$. Después avanza $1$: $63$.`, r`$72-9$: work out $72-10=62$. Then go forward $1$: $63$.`)] },
  ],
  aufgaben: [
    { id: 'punkte-wegnehmen', niveau: 1, punkte: 3, rechner: false,
      titel: t('Punkte wegnehmen', 'Quitar puntos', 'Taking dots away'),
      aufgabe: [zwanzigerfeld(16), t(r`Hier liegen $16$ Punkte. Du nimmst $9$ weg.`, r`Aquí hay $16$ puntos. Quitas $9$.`, r`Here are $16$ dots. You take away $9$.`), t('Fang in der unteren Reihe an.', 'Empieza por la fila de abajo.', 'Start with the bottom row.')],
      felder: [
        zahl(t('Wie viele Punkte liegen in der unteren Reihe?', '¿Cuántos puntos hay en la fila de abajo?', 'How many dots are in the bottom row?'), 6, () => zurueck(16, 10), { fallen: [[10, t('Das ist die obere Reihe.', 'Esa es la fila de arriba.', 'That is the top row.')], [4, t('Zähle die Punkte, nicht die leeren Plätze.', 'Cuenta los puntos, no los lugares vacíos.', 'Count the dots, not the empty places.'), () => 20 - 16]] }),
        zahl(t('Wie viele nimmst du danach noch oben weg?', '¿Cuántos quitas después de la fila de arriba?', 'How many do you then take from the top row?'), 3, () => 9 - 6, { fallen: [[9, t(r`$6$ hast du schon weggenommen.`, r`Ya quitaste $6$.`, r`You have already taken $6$.`)]] }),
        zahl(r`$16-9=$`, 7, () => zurueck(16, 9), { fallen: [[13, t(r`Rechne nicht $9-6$. Geh von der $16$ zurück.`, r`No calcules $9-6$. Retrocede desde $16$.`, r`Do not work out $9-6$. Go back from $16$.`), () => 10 + 9 - 6], [8, t('Zähle noch einmal zurück.', 'Cuenta otra vez hacia atrás.', 'Count back once more.')], [25, t('Hier steht minus. Es wird weniger.', 'Aquí dice menos. Queda menos.', 'This is minus. You get less.'), () => 16 + 9]] }),
      ],
      tipp: t(r`Mach zuerst aus $16$ eine $10$.`, r`Primero convierte el $16$ en $10$.`, r`First turn the $16$ into $10$.`),
      schritte: [
        s(t('Unten wegnehmen', 'Quitar abajo', 'Take from below'), r`$$16-6=10$$`),
        s(t('Was noch fehlt', 'Lo que falta', 'What is left to take'), r`$$9-6=3$$`),
        s(t('Oben wegnehmen', 'Quitar arriba', 'Take from the top'), r`$$10-3=7$$`, zwanzigerfeld(16, 0, 9)),
      ] },
    { id: 'zurueck-springen', niveau: 1, punkte: 3, rechner: false,
      titel: t('Zurück springen', 'Saltar hacia atrás', 'Jumping back'),
      aufgabe: [t('Lies das Bild von rechts nach links.', 'Lee el dibujo de derecha a izquierda.', 'Read the picture from right to left.'), strich(41, [-1, -7], { zahlen: { 1: 'A', 2: 'B' } })],
      felder: [
        zahl(t('Zahl A', 'Número A', 'Number A'), 40, () => zurueck(41, 1), { fallen: [[42, t('Der Sprung geht zurück.', 'El salto va hacia atrás.', 'The jump goes back.'), () => 41 + 1], [31, t(r`Der Sprung ist $1$, nicht $10$.`, r`El salto es $1$, no $10$.`, r`The jump is $1$, not $10$.`), () => 41 - 10]] }),
        zahl(t('Zahl B', 'Número B', 'Number B'), 33, () => zurueck(40, 7), { fallen: [[47, t('Der Sprung geht zurück.', 'El salto va hacia atrás.', 'The jump goes back.'), () => 40 + 7], [34, t('Spring von A aus zurück.', 'Salta hacia atrás desde A.', 'Jump back from A.'), () => 41 - 7]] }),
        wahl(t('Welche Aufgabe zeigt das Bild?', '¿Qué cuenta muestra el dibujo?', 'Which sum does the picture show?'), ['$41-7$', '$41-8$', '$41-17$'], 1, () => [41 - 7, 41 - 8, 41 - 17].indexOf(41 - 1 - 7), { warum: [t(r`Der erste Sprung zählt auch mit.`, r`El primer salto también cuenta.`, r`The first jump counts too.`), null, t(r`Der erste Sprung ist $1$, nicht $10$.`, r`El primer salto es $1$, no $10$.`, r`The first jump is $1$, not $10$.`)] }),
      ],
      tipp: t('Zähle beide Sprünge zusammen.', 'Suma los dos saltos.', 'Add the two jumps.'),
      schritte: [
        s(t('Der erste Sprung', 'El primer salto', 'The first jump'), r`$$41-1=40$$`),
        s(t('Der zweite Sprung', 'El segundo salto', 'The second jump'), r`$$40-7=33$$`),
        s(t('Beide zusammen', 'Los dos juntos', 'Both together'), r`$$1+7=8$$`, r`$$41-8=33$$`),
      ] },
    { id: 'fast-ein-zehner', niveau: 2, punkte: 3, rechner: false,
      titel: t('Fast ein ganzer Zehner', 'Casi una decena', 'Nearly a full ten'),
      aufgabe: [t(r`$9$ ist fast $10$. $19$ ist fast $20$.`, r`$9$ es casi $10$. $19$ es casi $20$.`, r`$9$ is nearly $10$. $19$ is nearly $20$.`), t('Nimm erst zu viel weg. Gib dann eins zurück.', 'Primero quita de más. Después devuelve uno.', 'Take away too much first. Then give one back.')],
      felder: [
        zahl(r`$34-9=$`, 25, () => zurueck(34, 9), { fallen: [[23, t(r`Nach minus $10$ gehst du $1$ vor, nicht zurück.`, r`Después de quitar $10$ avanzas $1$, no retrocedes.`, r`After minus $10$ you go forward $1$, not back.`), () => 34 - 10 - 1], [24, t(r`Das ist minus $10$. Gib noch $1$ zurück.`, r`Eso es menos $10$. Devuelve $1$.`, r`That is minus $10$. Give $1$ back.`), () => 34 - 10], [35, t(r`Rechne nicht $9-4$. Geh von der $34$ zurück.`, r`No calcules $9-4$. Retrocede desde $34$.`, r`Do not work out $9-4$. Go back from $34$.`), () => 30 + 9 - 4]] }),
        zahl(r`$61-19=$`, 42, () => zurueck(61, 19), { fallen: [[40, t(r`Nach minus $20$ gehst du $1$ vor, nicht zurück.`, r`Después de quitar $20$ avanzas $1$, no retrocedes.`, r`After minus $20$ you go forward $1$, not back.`), () => 61 - 20 - 1], [41, t(r`Das ist minus $20$. Gib noch $1$ zurück.`, r`Eso es menos $20$. Devuelve $1$.`, r`That is minus $20$. Give $1$ back.`), () => 61 - 20], [58, t(r`Rechne nicht $9-1$. Geh von der $61$ zurück.`, r`No calcules $9-1$. Retrocede desde $61$.`, r`Do not work out $9-1$. Go back from $61$.`), () => 50 + 9 - 1]] }),
        zahl(r`$90-39=$`, 51, () => zurueck(90, 39), { fallen: [[49, t(r`Nach minus $40$ gehst du $1$ vor, nicht zurück.`, r`Después de quitar $40$ avanzas $1$, no retrocedes.`, r`After minus $40$ you go forward $1$, not back.`), () => 90 - 40 - 1], [50, t(r`Das ist minus $40$. Gib noch $1$ zurück.`, r`Eso es menos $40$. Devuelve $1$.`, r`That is minus $40$. Give $1$ back.`), () => 90 - 40], [61, t(r`Das ist ein Zehner zu viel. Prüfe: $61+39=100$.`, r`Es una decena de más. Comprueba: $61+39=100$.`, r`That is one ten too many. Check: $61+39=100$.`), () => 51 + 10]] }),
      ],
      tipp: t(r`Rechne zuerst $34-10$.`, r`Calcula primero $34-10$.`, r`Work out $34-10$ first.`),
      schritte: [
        s('$34-9$', r`$$34-10=24$$`, r`$$24+1=25$$`),
        s('$61-19$', r`$$61-20=41$$`, r`$$41+1=42$$`),
        s('$90-39$', r`$$90-40=50$$`, r`$$50+1=51$$`),
      ] },
    { id: 'kleiner-unterschied', niveau: 2, punkte: 3, rechner: false,
      titel: t('Kleiner Unterschied', 'Poca diferencia', 'Small difference'),
      aufgabe: [t('Diese Zahlen liegen nah beieinander.', 'Estos números están cerca.', 'These numbers are close together.'), t(r`So geht es bei $64-57$:`, r`Así se hace con $64-57$:`, r`This is how it works with $64-57$:`), strich(57, [3, 4])],
      felder: [
        zahl(r`$64-57=$`, 7, () => abstand(57, 64), { fallen: [[13, t(r`Rechne nicht $7-4$. Geh von $57$ vorwärts.`, r`No calcules $7-4$. Avanza desde $57$.`, r`Do not work out $7-4$. Go forwards from $57$.`), () => 10 + 7 - 4], [17, t('Ein Zehner zu viel. Zähle beide Sprünge zusammen.', 'Una decena de más. Suma los dos saltos.', 'One ten too many. Add the two jumps.'), () => 7 + 10]] }),
        zahl(r`$41-38=$`, 3, () => abstand(38, 41), { fallen: [[17, t(r`Rechne nicht $8-1$. Geh von $38$ vorwärts.`, r`No calcules $8-1$. Avanza desde $38$.`, r`Do not work out $8-1$. Go forwards from $38$.`), () => 10 + 8 - 1], [4, t(r`Zähle die $38$ nicht mit. Fang mit $39$ an.`, r`No cuentes el $38$. Empieza con $39$.`, r`Do not count the $38$. Start with $39$.`), () => 41 - 38 + 1]] }),
        zahl(r`$72-67=$`, 5, () => abstand(67, 72), { fallen: [[15, t(r`Rechne nicht $7-2$. Geh von $67$ vorwärts.`, r`No calcules $7-2$. Avanza desde $67$.`, r`Do not work out $7-2$. Go forwards from $67$.`), () => 10 + 7 - 2], [6, t(r`Zähle die $67$ nicht mit. Fang mit $68$ an.`, r`No cuentes el $67$. Empieza con $68$.`, r`Do not count the $67$. Start with $68$.`), () => 72 - 67 + 1]] }),
      ],
      tipp: t('Fang bei der kleineren Zahl an. Spring bis zur größeren.', 'Empieza en el número menor. Salta hasta el mayor.', 'Start at the smaller number. Jump up to the greater one.'),
      schritte: [
        s(t(r`Von $57$ bis $64$`, r`De $57$ a $64$`, r`From $57$ to $64$`), r`$$3+4=7$$`),
        s(t(r`Von $38$ bis $41$`, r`De $38$ a $41$`, r`From $38$ to $41$`), r`$$2+1=3$$`),
        s(t(r`Von $67$ bis $72$`, r`De $67$ a $72$`, r`From $67$ to $72$`), r`$$3+2=5$$`),
      ] },
    { id: 'hungrige-raupen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Hungrige Raupen', 'Orugas con hambre', 'Hungry caterpillars'),
      aufgabe: [t(r`An einem Zweig hängen $63$ Blätter.`, r`En una rama hay $63$ hojas.`, r`There are $63$ leaves on a branch.`), t('Jeden Tag fressen die Raupen einige Blätter.', 'Cada día las orugas comen algunas hojas.', 'Every day the caterpillars eat some leaves.')],
      felder: [
        zahl(t(r`Am Montag fressen sie $8$ Blätter. Wie viele bleiben?`, r`El lunes comen $8$ hojas. ¿Cuántas quedan?`, r`On Monday they eat $8$ leaves. How many are left?`), 55, () => zurueck(63, 8), { fallen: [[65, t(r`Rechne nicht $8-3$. Geh von der $63$ zurück.`, r`No calcules $8-3$. Retrocede desde $63$.`, r`Do not work out $8-3$. Go back from $63$.`), () => 60 + 8 - 3], [71, t('Es werden weniger Blätter.', 'Quedan menos hojas.', 'There are fewer leaves.'), () => 63 + 8]] }),
        zahl(t(r`Am Dienstagabend sind noch $40$ da. Wie viele haben sie am Dienstag gefressen?`, r`El martes por la noche quedan $40$. ¿Cuántas comieron el martes?`, r`On Tuesday evening $40$ are left. How many did they eat on Tuesday?`), 15, () => abstand(40, 55), { fallen: [[23, t('Der Montag zählt nicht mit.', 'El lunes no cuenta.', 'Monday does not count.'), () => 63 - 40], [40, t('So viele sind übrig. Gefragt sind die gefressenen.', 'Esas quedan. Se pregunta por las que comieron.', 'That many are left. The question is how many they ate.')]] }),
        zahl(t(r`Am Mittwoch fressen sie die Hälfte von den $40$ Blättern. Wie viele bleiben?`, r`El miércoles comen la mitad de las $40$ hojas. ¿Cuántas quedan?`, r`On Wednesday they eat half of the $40$ leaves. How many are left?`), 20, () => Array.from({ length: 41 }, (_, i) => i).find((x) => x + x === 40), { fallen: [[80, t('Das ist das Doppelte.', 'Eso es el doble.', 'That is double.'), () => 40 + 40], [38, t(r`Die Hälfte heißt nicht minus $2$.`, r`La mitad no es menos $2$.`, r`Half does not mean minus $2$.`), () => 40 - 2]] }),
      ],
      tipp: t(r`Geh von $63$ zuerst zurück bis zur $60$.`, r`Desde $63$ vuelve primero hasta $60$.`, r`From $63$ go back to $60$ first.`),
      schritte: [
        s(t('Montag', 'Lunes', 'Monday'), strich(63, [-3, -5]), r`$$63-8=55$$`),
        s(t('Dienstag', 'Martes', 'Tuesday'), r`$$55-40=15$$`),
        s(t('Mittwoch', 'Miércoles', 'Wednesday'), t(r`$20$ und $20$ sind $40$. Die Hälfte ist $20$.`, r`$20$ y $20$ son $40$. La mitad es $20$.`, r`$20$ and $20$ make $40$. Half is $20$.`)),
      ] },
    { id: 'zwei-tuerme', niveau: 3, punkte: 4, rechner: false,
      titel: t('Zwei Türme', 'Dos torres', 'Two towers'),
      aufgabe: [t('Vergleiche zuerst diese kleinen Türme:', 'Compara primero estas torres pequeñas:', 'Compare these small towers first:'), tuerme([7, 3]), t(r`Die großen Türme passen nicht ins Bild. Turm A hat $34$ Klötze. Turm B hat $18$ Klötze.`, r`Las torres grandes no caben en el dibujo. La torre A tiene $34$ bloques. La torre B tiene $18$ bloques.`, r`The big towers do not fit in the picture. Tower A has $34$ blocks. Tower B has $18$ blocks.`)],
      felder: [
        zahl(t('Wie viele Klötze hat Turm A mehr als Turm B?', '¿Cuántos bloques más tiene la torre A que la B?', 'How many more blocks does tower A have than tower B?'), 16, () => abstand(18, 34), { fallen: [[24, t(r`Rechne nicht $8-4$. Geh von der $34$ zurück.`, r`No calcules $8-4$. Retrocede desde $34$.`, r`Do not work out $8-4$. Go back from $34$.`), () => 20 + 8 - 4], [52, t('Das sind alle Klötze zusammen.', 'Esos son todos los bloques juntos.', 'That is all the blocks together.'), () => 34 + 18]] }),
        zahl(t('Lege Klötze von A auf B. Beide Türme sollen gleich hoch sein. Wie viele Klötze legst du um?', 'Pasa bloques de A a B. Las dos torres deben quedar iguales. ¿Cuántos bloques pasas?', 'Move blocks from A to B. Both towers should be the same height. How many blocks do you move?'), 8, () => Array.from({ length: 35 }, (_, i) => i).find((x) => 34 - x === 18 + x), { fallen: [[16, t('Dann ist B der hohe Turm. Probiere weniger.', 'Entonces B queda más alta. Prueba con menos.', 'Then B is the tall one. Try fewer.'), () => 34 - 18]] }),
        zahl(t('Wie viele Klötze hat dann jeder Turm?', '¿Cuántos bloques tiene entonces cada torre?', 'How many blocks does each tower have then?'), 26, () => zurueck(34, 8), { fallen: [[36, t(r`Das ist ein Zehner zu viel. Prüfe: $36+8=44$.`, r`Es una decena de más. Comprueba: $36+8=44$.`, r`That is one ten too many. Check: $36+8=44$.`), () => 26 + 10], [34, t('Turm A gibt Klötze ab.', 'La torre A entrega bloques.', 'Tower A gives blocks away.')], [18, t('Turm B bekommt noch Klötze dazu.', 'La torre B recibe más bloques.', 'Tower B gets more blocks.')]] }),
      ],
      tipp: t(r`Im Bild hat ein Turm $4$ Klötze mehr. Leg $2$ um. Dann sind beide gleich.`, r`En el dibujo, una torre tiene $4$ bloques más. Pasa $2$ y quedan iguales.`, r`In the picture one tower has $4$ more blocks. Move $2$. Then they are the same.`),
      schritte: [
        s(t('Der Unterschied', 'La diferencia', 'The difference'), r`$$34-10=24$$`, r`$$24-4-4=16$$`),
        s(t('Umlegen', 'Pasar bloques', 'Moving blocks'), t(r`Leg die Hälfte von $16$ um. Das sind $8$.`, r`Pasa la mitad de $16$. Son $8$.`, r`Move half of $16$. That is $8$.`)),
        s(t('Prüfen', 'Comprobar', 'Check'), r`$$34-8=26$$`, r`$$18+8=26$$`),
      ] },
  ],
};
