import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const alle = (a, b, p) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);
/** Eine Kette von links nach rechts ausrechnen: [18, '· 5', '- 40'] */
const laufe = (start, ...befehle) => befehle.reduce((x, b) => { const [z, n] = b.split(' '); return z === '+' ? x + +n : z === '-' ? x - +n : z === '·' ? x * +n : x / +n; }, start);

export default {
  id: 'rechenketten-und-raetsel', reihe: 60, bereich: 'knobeln', farbe: 'violett', vorher: ['schriftlich-multiplizieren', 'schriftlich-dividieren'],
  slug: t('rechenketten-und-raetsel', 'cadenas-y-acertijos', 'number-chains-and-puzzles'),
  titel: t('Rechenketten und Zahlenrätsel', 'Cadenas de cálculo y acertijos', 'Number chains and puzzles'),
  kurz: t(
    'Vorwärts und rückwärts rechnen, geheime Zahlen finden und Zahlenmauern füllen.',
    'Calcular hacia delante y hacia atrás, encontrar números secretos y completar muros de números.',
    'Working forwards and backwards, finding secret numbers and filling in number walls.',
  ),
  suche: t(
    'Rechenkette Kettenaufgabe Zahlenrätsel rückwärts rechnen Umkehraufgabe Punkt vor Strich Klammer Zahlenmauer knobeln Rätsel',
    'cadena de cálculo acertijo número secreto calcular al revés operación inversa paréntesis orden de operaciones muro de números',
    'number chain puzzle secret number work backwards inverse operation brackets order of operations number wall riddle',
  ),
  merke: [
    { titel: t('Vorwärts durch die Kette', 'Hacia delante por la cadena', 'Forwards through the chain'), text: [
      t('Rechne einen Pfeil nach dem anderen, immer mit dem letzten Ergebnis weiter.', 'Calcula una flecha tras otra, siempre con el último resultado.', 'Do one arrow after another, always carrying on with the last result.'),
      { kette: [35, '+ 25', '· 4', ': 3'] },
    ] },
    { titel: t('Rückwärts durch die Kette', 'Hacia atrás por la cadena', 'Backwards through the chain'), text: [
      t('Manchmal steht nur das Ergebnis da. Dann läufst du die Pfeile zurück und rechnest jedes Mal das **Gegenteil**:', 'A veces solo está el resultado. Entonces recorres las flechas hacia atrás y cada vez haces lo **contrario**:', 'Sometimes only the result is given. Then you follow the arrows back and do the **opposite** each time:'),
      { tabelle: [[t('vorwärts', 'hacia delante', 'forwards'), t('rückwärts', 'hacia atrás', 'backwards')], [t('plus', 'más', 'plus'), t('minus', 'menos', 'minus')], [t('minus', 'menos', 'minus'), t('plus', 'más', 'plus')], [t('mal', 'por', 'times'), t('geteilt', 'entre', 'divide')], [t('geteilt', 'entre', 'divide'), t('mal', 'por', 'times')]] },
      t(r`Von $80$ zurück: erst mal $3$, dann geteilt durch $4$, dann minus $25$.`, r`Desde $80$ hacia atrás: primero por $3$, luego entre $4$ y después menos $25$.`, r`Back from $80$: first times $3$, then divided by $4$, then minus $25$.`),
      r`$$80\mal3=240$$`, r`$$240\geteilt4=60$$`, r`$$60-25=35$$`,
    ] },
    { titel: t('Punkt vor Strich', 'Primero por y entre', 'Times and divide first'), text: [
      t('Steht alles in **einer** Zeile, gilt: erst mal und geteilt, dann plus und minus. Klammern kommen immer zuerst.', 'Si todo está en **una** línea, vale esta regla: primero por y entre, después más y menos. Los paréntesis van siempre primero.', 'If everything is on **one** line, the rule is: first times and divide, then plus and minus. Brackets always come first.'),
      r`$$5+3\mal4=5+12=17$$`, r`$$(5+3)\mal4=8\mal4=32$$`,
    ] },
    { titel: t('Die Zahlenmauer', 'El muro de números', 'The number wall'), text: [
      t('Zwei Steine nebeneinander ergeben zusammen den Stein darüber.', 'Dos ladrillos vecinos suman el ladrillo de arriba.', 'Two bricks next to each other add up to the brick above them.'),
      { mauer: [30, 45, 20] },
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Jella denkt an eine Zahl. Sie nimmt sie mal $6$ und zählt $18$ dazu. Sie erhält $90$. An welche Zahl denkt sie?`, r`Jella piensa en un número. Lo multiplica por $6$ y suma $18$. Obtiene $90$. ¿En qué número piensa?`, r`Jella thinks of a number. She multiplies it by $6$ and adds $18$. She gets $90$. What number is she thinking of?`)],
    schritte: [
      s(t('Als Kette zeichnen', 'Dibujar la cadena', 'Draw the chain'), { kette: [12, '· 6', '+ 18'], luecken: { 0: 'A', 2: 'B' } }),
      s(t('Zurück zu B', 'Volver a B', 'Back to B'), t(r`Aus $+18$ wird $-18$:`, r`$+18$ se convierte en $-18$:`, r`$+18$ turns into $-18$:`), r`$$90-18=72$$`),
      s(t('Zurück zu A', 'Volver a A', 'Back to A'), t(r`Aus „mal $6$“ wird „geteilt durch $6$“:`, r`«Por $6$» se convierte en «entre $6$»:`, r`“Times $6$” turns into “divided by $6$”:`), r`$$72\geteilt6=12$$`),
      s(t('Probe', 'Comprobación', 'Check'), r`$$12\mal6+18=90$$`),
    ],
    antwort: t(r`Jella denkt an die Zahl $12$.`, r`Jella piensa en el número $12$.`, r`Jella is thinking of the number $12$.`),
  },
  fehler: [
    { titel: t('Falsche Reihenfolge zurück', 'Volver en el orden equivocado', 'Going back in the wrong order'), text: [t('Rückwärts beginnst du mit dem **letzten** Schritt. Das ist wie bei Socken und Schuhen: Zuerst müssen die Schuhe wieder aus.', 'Hacia atrás empiezas por el **último** paso. Es como con los calcetines y los zapatos: primero se quitan los zapatos.', 'Going backwards, you start with the **last** step. It is like socks and shoes: the shoes have to come off first.')] },
    { titel: t('Zurück gleich gerechnet', 'Volver sin cambiar el signo', 'Going back without swapping'), text: [t('Auf dem Rückweg wird aus plus ein minus und aus mal ein geteilt. Mach am Ende die Probe vorwärts.', 'Al volver, más se convierte en menos y por se convierte en entre. Al final comprueba hacia delante.', 'On the way back, plus turns into minus and times turns into divide. At the end, check it forwards.')] },
    { titel: t('Einfach von links gerechnet', 'Calcular solo desde la izquierda', 'Just working from the left'), text: [t(r`$20-4\mal3$ ist nicht $48$. Erst $4\mal3=12$, dann $20-12=8$.`, r`$20-4\mal3$ no es $48$. Primero $4\mal3=12$ y después $20-12=8$.`, r`$20-4\mal3$ is not $48$. First $4\mal3=12$, then $20-12=8$.`)] },
  ],
  aufgaben: [
    { id: 'vorwaerts', niveau: 1, punkte: 3, rechner: false,
      titel: t('Immer den Pfeilen nach', 'Sigue las flechas', 'Follow the arrows'),
      aufgabe: [t('Welche Zahlen gehören in die Kästchen?', '¿Qué números van en las casillas?', 'Which numbers go in the boxes?'), { kette: [18, '· 5', '- 40', ': 10'], luecken: { 2: 'A', 4: 'B', 6: 'C' } }],
      felder: [
        zahl(t('Kästchen A', 'Casilla A', 'Box A'), 90, () => laufe(18, '· 5'), { fallen: [[23, t(r`Am Pfeil steht mal $5$, nicht plus $5$.`, r`En la flecha dice por $5$, no más $5$.`, r`The arrow says times $5$, not plus $5$.`), () => 18 + 5]] }),
        zahl(t('Kästchen B', 'Casilla B', 'Box B'), 50, () => laufe(18, '· 5', '- 40'), { fallen: [[130, t(r`Am Pfeil steht minus $40$.`, r`En la flecha dice menos $40$.`, r`The arrow says minus $40$.`), () => 90 + 40]] }),
        zahl(t('Kästchen C', 'Casilla C', 'Box C'), 5, () => laufe(18, '· 5', '- 40', ': 10'), { fallen: [[40, t(r`Am Pfeil steht geteilt durch $10$, nicht minus $10$.`, r`En la flecha dice entre $10$, no menos $10$.`, r`The arrow says divided by $10$, not minus $10$.`), () => 50 - 10], [500, t(r`Am Pfeil steht geteilt, nicht mal.`, r`En la flecha dice entre, no por.`, r`The arrow says divide, not times.`), () => 50 * 10]] }),
      ],
      tipp: t(r`$18\mal5$ ist die Hälfte von $18\mal10$.`, r`$18\mal5$ es la mitad de $18\mal10$.`, r`$18\mal5$ is half of $18\mal10$.`),
      schritte: [
        s(t('Kästchen A', 'Casilla A', 'Box A'), r`$$18\mal5=90$$`),
        s(t('Kästchen B', 'Casilla B', 'Box B'), r`$$90-40=50$$`),
        s(t('Kästchen C', 'Casilla C', 'Box C'), r`$$50\geteilt10=5$$`),
      ] },
    { id: 'was-zuerst', niveau: 1, punkte: 3, rechner: false,
      titel: t('Was kommt zuerst?', '¿Qué va primero?', 'What comes first?'),
      aufgabe: [t('Achte auf Punkt vor Strich und auf Klammern.', 'Fíjate en el orden de las operaciones y en los paréntesis.', 'Watch out for the order of operations and for brackets.')],
      felder: [
        zahl(r`$60-8\mal5=$`, 20, () => 60 - laufe(8, '· 5'), { fallen: [[260, t(r`Rechne erst $8\mal5$.`, r`Calcula primero $8\mal5$.`, r`Work out $8\mal5$ first.`), () => (60 - 8) * 5]] }),
        zahl(r`$(60-8)\mal5=$`, 260, () => laufe(60, '- 8', '· 5'), { fallen: [[20, t('Hier steht eine Klammer. Sie kommt zuerst.', 'Aquí hay un paréntesis. Va primero.', 'There are brackets here. They come first.'), () => 60 - 8 * 5]] }),
        zahl(r`$48\geteilt6+2=$`, 10, () => laufe(48, ': 6', '+ 2'), { fallen: [[6, t(r`Rechne erst $48\geteilt6$, dann plus $2$.`, r`Calcula primero $48\geteilt6$ y después suma $2$.`, r`Work out $48\geteilt6$ first, then add $2$.`), () => 48 / (6 + 2)]] }),
      ],
      tipp: t('Such zuerst die Klammer. Gibt es keine? Dann such mal oder geteilt.', 'Busca primero el paréntesis. ¿No hay? Entonces busca por o entre.', 'Look for brackets first. Are there none? Then look for times or divide.'),
      schritte: [
        s(t('Ohne Klammer', 'Sin paréntesis', 'Without brackets'), r`$$8\mal5=40$$`, r`$$60-40=20$$`),
        s(t('Mit Klammer', 'Con paréntesis', 'With brackets'), r`$$60-8=52$$`, r`$$52\mal5=260$$`),
        s(t('Geteilt vor plus', 'Entre va antes que más', 'Divide before plus'), r`$$48\geteilt6=8$$`, r`$$8+2=10$$`),
      ] },
    { id: 'zurueck', niveau: 2, punkte: 4, rechner: false,
      titel: t('Zurück zum Anfang', 'De vuelta al principio', 'Back to the start'),
      aufgabe: [t('Hier kennst du nur das Ende der Kette.', 'Aquí solo conoces el final de la cadena.', 'Here you only know the end of the chain.'), { kette: [28, '· 4', '- 12', ': 2'], luecken: { 0: 'A', 2: 'B', 4: 'C' } }],
      felder: [
        zahl(t('Kästchen C', 'Casilla C', 'Box C'), 100, () => alle(1, 500, (x) => x / 2 === 50)[0], { fallen: [[25, t('Rückwärts wird aus geteilt ein mal.', 'Hacia atrás, entre se convierte en por.', 'Going back, divide turns into times.'), () => 50 / 2]] }),
        zahl(t('Kästchen B', 'Casilla B', 'Box B'), 112, () => alle(1, 500, (x) => (x - 12) / 2 === 50)[0], { fallen: [[88, t('Rückwärts wird aus minus ein plus.', 'Hacia atrás, menos se convierte en más.', 'Going back, minus turns into plus.'), () => 100 - 12]] }),
        zahl(t('Kästchen A', 'Casilla A', 'Box A'), 28, () => alle(1, 500, (x) => laufe(x, '· 4', '- 12', ': 2') === 50)[0], { fallen: [[448, t('Rückwärts wird aus mal ein geteilt.', 'Hacia atrás, por se convierte en entre.', 'Going back, times turns into divide.'), () => 112 * 4], [22, t(r`Du musst $12$ dazuzählen, bevor du durch $4$ teilst.`, r`Debes sumar $12$ antes de dividir entre $4$.`, r`You have to add $12$ before you divide by $4$.`), () => (100 - 12) / 4]] }),
      ],
      tipp: t(r`Fang bei $50$ an. Welche Zahl geteilt durch $2$ ist $50$?`, r`Empieza en $50$. ¿Qué número entre $2$ da $50$?`, r`Start at $50$. Which number divided by $2$ is $50$?`),
      schritte: [
        s(t('Kästchen C', 'Casilla C', 'Box C'), r`$$50\mal2=100$$`),
        s(t('Kästchen B', 'Casilla B', 'Box B'), r`$$100+12=112$$`),
        s(t('Kästchen A', 'Casilla A', 'Box A'), r`$$112\geteilt4=28$$`),
      ] },
    { id: 'mauer', niveau: 2, punkte: 4, rechner: false,
      titel: t('Die Mauer mit Lücken', 'El muro con huecos', 'The wall with gaps'),
      aufgabe: [t('Zwei Steine nebeneinander ergeben zusammen den Stein darüber. Welche Zahlen fehlen?', 'Dos ladrillos vecinos suman el ladrillo de arriba. ¿Qué números faltan?', 'Two bricks next to each other add up to the brick above them. Which numbers are missing?'), { mauer: [140, 260, 85], luecken: [['A', 0, 1], ['B', 1, 1], ['C', 2, 0]] }],
      felder: [
        zahl(t('Stein A', 'Ladrillo A', 'Brick A'), 260, () => alle(0, 999, (x) => 140 + x === 400)[0], { fallen: [[540, t(r`$400$ steht oben. Du musst abziehen.`, r`$400$ está arriba. Tienes que restar.`, r`$400$ is on top. You have to subtract.`), () => 400 + 140]] }),
        zahl(t('Stein B', 'Ladrillo B', 'Brick B'), 345, () => alle(0, 999, (x) => x - 85 === 400 - 140)[0], { fallen: [[175, t('B steht über den beiden Steinen. Du musst zusammenzählen.', 'B está encima de los dos ladrillos. Tienes que sumar.', 'B is above the two bricks. You have to add.'), () => 260 - 85]] }),
        zahl(t('Stein C', 'Ladrillo C', 'Brick C'), 745, () => 140 + 2 * 260 + 85, { fallen: [[485, t('In der untersten Reihe zählt der mittlere Stein doppelt.', 'En la fila de abajo, el ladrillo del medio cuenta dos veces.', 'In the bottom row, the middle brick counts twice.'), () => 140 + 260 + 85]] }),
      ],
      tipp: t(r`Stein A und $140$ ergeben zusammen $400$.`, r`El ladrillo A y $140$ suman $400$.`, r`Brick A and $140$ add up to $400$.`),
      schritte: [
        s(t('Stein A', 'Ladrillo A', 'Brick A'), r`$$400-140=260$$`),
        s(t('Stein B', 'Ladrillo B', 'Brick B'), r`$$260+85=345$$`),
        s(t('Stein C', 'Ladrillo C', 'Brick C'), r`$$400+345=745$$`),
      ] },
    { id: 'roboter', niveau: 3, punkte: 4, rechner: false,
      titel: t('Der Rechenroboter', 'El robot calculador', 'The calculating robot'),
      aufgabe: [t(r`Ein Roboter schluckt eine Zahl. Er verdoppelt sie und zieht $7$ ab. Das Ergebnis spuckt er aus.`, r`Un robot se traga un número. Lo duplica y le resta $7$. Luego escupe el resultado.`, r`A robot swallows a number. It doubles it and subtracts $7$. Then it spits out the result.`)],
      felder: [
        zahl(t(r`Du gibst ihm $30$. Was kommt heraus?`, r`El robot recibe $30$. ¿Qué sale?`, r`You give it $30$. What comes out?`), 53, () => laufe(30, '· 2', '- 7'), { fallen: [[46, t('Erst verdoppeln, dann abziehen.', 'Primero duplicar, después restar.', 'Double first, then subtract.'), () => (30 - 7) * 2]] }),
        zahl(t(r`Es kommt $93$ heraus. Welche Zahl hat er geschluckt?`, r`Sale $93$. ¿Qué número se tragó?`, r`$93$ comes out. Which number did it swallow?`), 50, () => alle(1, 500, (x) => 2 * x - 7 === 93)[0], { fallen: [[179, t('Du musst rückwärts rechnen.', 'Tienes que calcular hacia atrás.', 'You have to work backwards.'), () => 93 * 2 - 7], [43, t(r`Rückwärts wird aus minus $7$ ein plus $7$.`, r`Hacia atrás, menos $7$ se convierte en más $7$.`, r`Going back, minus $7$ turns into plus $7$.`), () => (93 - 7) / 2]] }),
        zahl(t('Bei einer Zahl kommt genau die gleiche Zahl wieder heraus. Welche ist das?', 'Con un número sale exactamente el mismo número. ¿Cuál es?', 'With one number, exactly the same number comes out again. Which one is it?'), 7, () => alle(1, 500, (x) => 2 * x - 7 === x)[0], { fallen: [[14, t(r`Aus $14$ wird $21$. Probiere eine kleinere Zahl.`, r`De $14$ sale $21$. Prueba un número más pequeño.`, r`$14$ turns into $21$. Try a smaller number.`)]] }),
      ],
      tipp: t('Beim letzten Rätsel hilft Probieren mit kleinen Zahlen.', 'En el último acertijo ayuda probar con números pequeños.', 'For the last puzzle it helps to try small numbers.'),
      schritte: [
        s(t('Vorwärts', 'Hacia delante', 'Forwards'), { kette: [30, '· 2', '- 7'] }, r`$$60-7=53$$`),
        s(t('Rückwärts', 'Hacia atrás', 'Backwards'), r`$$93+7=100$$`, r`$$100\geteilt2=50$$`),
        s(t('Die besondere Zahl', 'El número especial', 'The special number'), t(r`Das Verdoppeln muss genau $7$ dazugeben. Das klappt nur bei $7$:`, r`Al duplicar se deben agregar justo $7$. Eso solo pasa con $7$:`, r`Doubling has to add exactly $7$. That only works with $7$:`), r`$$7\mal2-7=7$$`),
      ] },
    { id: 'ballonfahrt', niveau: 3, punkte: 4, rechner: false,
      titel: t('Auf und ab mit dem Heißluftballon', 'Sube y baja en globo', 'Up and down in a hot-air balloon'),
      aufgabe: [t(r`Ein Ballon steigt um $180$ m. Dann sinkt er auf die **Hälfte** seiner Höhe. Danach steigt er noch einmal um $90$ m.`, r`Un globo sube $180$ m. Después baja a la **mitad** de su altura. Luego sube otros $90$ m.`, r`A balloon rises by $180$ m. Then it sinks to **half** its height. After that it rises by another $90$ m.`)],
      felder: [
        zahl(t(r`Er startet auf $320$ m Höhe. Wie hoch ist er am Ende?`, r`Empieza a $320$ m de altura. ¿A qué altura termina?`, r`It starts at a height of $320$ m. How high is it at the end?`), 340, () => laufe(320, '+ 180', ': 2', '+ 90'), { einheit: 'm', fallen: [[590, t('Er sinkt auf die Hälfte. Das fehlt noch.', 'Baja a la mitad. Eso falta.', 'It sinks to half. That is still missing.'), () => 320 + 180 + 90], [500, t('Das ist erst der erste Schritt.', 'Ese es solo el primer paso.', 'That is only the first step.'), () => 320 + 180]] }),
        zahl(t(r`An einem anderen Tag macht er die gleichen drei Schritte. Am Ende ist er $400$ m hoch. Auf welcher Höhe ist er gestartet?`, r`Otro día hace los mismos tres pasos. Termina a $400$ m de altura. ¿A qué altura empezó?`, r`On another day it makes the same three moves. At the end it is $400$ m high. At what height did it start?`), 440, () => alle(0, 2000, (x) => laufe(x, '+ 180', ': 2', '+ 90') === 400)[0], { einheit: 'm', fallen: [[380, t('Das ist vorwärts gerechnet. Hier geht es rückwärts.', 'Eso está calculado hacia delante. Aquí vas hacia atrás.', 'That is worked out forwards. Here you go backwards.'), () => laufe(400, '+ 180', ': 2', '+ 90')], [620, t(r`Zum Schluss musst du noch $180$ abziehen.`, r`Al final todavía debes restar $180$.`, r`At the end you still have to subtract $180$.`), () => (400 - 90) * 2]] }),
        wahl(t('Womit fängst du bei der zweiten Frage an?', '¿Con qué empiezas en la segunda pregunta?', 'What do you start with in the second question?'), [r`$400-90$`, r`$400+90$`, r`$400\mal2$`, r`$400-180$`], 0, () => [400 - 90, 400 + 90, 400 * 2, 400 - 180].indexOf((440 + 180) / 2), { warum: [null, t('Rückwärts wird aus steigen sinken.', 'Hacia atrás, subir se convierte en bajar.', 'Going backwards, rising turns into sinking.'), t('Das kommt erst als Zweites.', 'Eso va en segundo lugar.', 'That only comes second.'), t('Das ist der erste Schritt vorwärts. Rückwärts kommt er zuletzt.', 'Ese es el primer paso hacia delante. Hacia atrás va al final.', 'That is the first step forwards. Going backwards, it comes last.')] }),
      ],
      tipp: t('Zeichne die drei Schritte als Kette mit Pfeilen.', 'Dibuja los tres pasos como una cadena con flechas.', 'Draw the three steps as a chain with arrows.'),
      schritte: [
        s(t('Vorwärts', 'Hacia delante', 'Forwards'), { kette: [320, '+ 180', ': 2', '+ 90'] }, r`$$250+90=340$$`),
        s(t('Rückwärts', 'Hacia atrás', 'Backwards'), r`$$400-90=310$$`, r`$$310\mal2=620$$`, r`$$620-180=440$$`),
      ] },
  ],
};
