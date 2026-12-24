import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const summe = (...z) => z.reduce((a, b) => a + b, 0);
const bis = (n, schritt = 1) => Array.from({ length: n / schritt }, (_, i) => (i + 1) * schritt);
/** Rechteck, durch einen Strich geteilt: Höhe h, Breiten a und b (gezeichnet in Einheiten u, v, w) */
const geteilt = ([v, h], [u, a], [w, b], [p, q]) => ({ x: [-0.7, u + w + 0.4], y: [-0.4, v + 0.7],
  flaechen: [{ ecken: [[0, 0], [u, 0], [u, v], [0, v]] }],
  strecken: [[0, 0, u + w, 0], [u + w, 0, u + w, v], [u + w, v, 0, v], [0, v, 0, 0], [u, 0, u, v]].map(([x1, y1, x2, y2]) => ({ von: [x1, y1], nach: [x2, y2], stil: 'achse' })),
  texte: [{ p: [0, v / 2], n: h, lage: 'l' }, { p: [u / 2, v], n: a, lage: 'o' }, { p: [u + w / 2, v], n: b, lage: 'o' }, { p: [u / 2, v / 2], n: p, lage: 'm' }, { p: [u + w / 2, v / 2], n: q, lage: 'm' }] });

export default {
  id: 'rechenvorteile', reihe: 50, bereich: 'rechnen', farbe: 'ocker', vorher: ['terme-und-rechenregeln'],
  slug: t('rechenvorteile', 'atajos-de-calculo', 'clever-calculating'),
  titel: t('Geschickt rechnen mit Rechengesetzen', 'Calcular con astucia: las propiedades', 'Clever calculating with number laws'),
  kurz: t(
    'Zahlen vertauschen, passend zusammenfassen, ausklammern und ausmultiplizieren: So wird schweres Rechnen leicht.',
    'Cambiar el orden, agrupar bien, sacar factor común y distribuir: así un cálculo difícil se vuelve fácil.',
    'Swapping numbers, grouping them well, factoring out and multiplying out: this makes hard calculations easy.',
  ),
  suche: t(
    'Rechengesetze Kommutativgesetz Vertauschungsgesetz Assoziativgesetz Verbindungsgesetz Distributivgesetz Verteilungsgesetz ausklammern ausmultiplizieren Rechenvorteil geschickt vorteilhaft Kopfrechnen',
    'propiedades conmutativa asociativa distributiva factor común distribuir cálculo mental agrupar rápido',
    'number laws commutative associative distributive factor out multiply out expand mental arithmetic shortcut',
  ),
  merke: [
    { titel: t('Vertauschen erlaubt', 'Se puede cambiar el orden', 'Swapping is allowed'), text: [
      t(r`Bei plus und bei mal darfst du die Zahlen vertauschen: $3+8=8+3$ und $3\mal8=8\mal3$. Das ist das **Kommutativgesetz**. Bei minus und geteilt gilt es nicht.`, r`Al sumar y al multiplicar puedes cambiar el orden: $3+8=8+3$ y $3\mal8=8\mal3$. Es la **propiedad conmutativa**. Al restar y al dividir no vale.`, r`With plus and with times you may swap the numbers: $3+8=8+3$ and $3\mal8=8\mal3$. This is the **commutative law**. It does not work for minus or divide.`),
    ] },
    { titel: t('Zusammenfassen, was gut passt', 'Agrupar lo que combina bien', 'Group what fits well'), text: [
      t(r`Bei lauter Plus darfst du anfangen, wo du willst. Bei lauter Mal auch. Das ist das **Assoziativgesetz**. Such Zahlen, die zusammen etwas Rundes ergeben:`, r`Si todo son sumas, puedes empezar donde quieras. Si todo son multiplicaciones, también. Es la **propiedad asociativa**. Busca números que juntos den algo redondo:`, r`If there is only plus, you may start wherever you like. The same is true if there is only times. This is the **associative law**. Look for numbers that make something round:`),
      r`$$38+57+43=38+100=138$$`,
      t(r`Beim Malnehmen sind diese Paare Gold wert: $2\mal5=10$, $4\mal25=100$ und $8\mal125=1000$.`, r`Al multiplicar, estas parejas valen oro: $2\mal5=10$, $4\mal25=100$ y $8\mal125=1000$.`, r`When you multiply, these pairs are worth gold: $2\mal5=10$, $4\mal25=100$ and $8\mal125=1000$.`),
    ] },
    { titel: t('Verteilen', 'Distribuir', 'Sharing out'), text: [
      { figur: geteilt([2.4, '4'], [4.2, '10'], [1.8, '3'], ['40', '12']), alt: t('Rechteck mit der Höhe 4. Ein Strich teilt es in einen Teil mit der Breite 10 und einen mit der Breite 3. In den Teilen steht 40 und 12.', 'Rectángulo de altura 4. Una línea lo divide en una parte de ancho 10 y otra de ancho 3. En las partes dice 40 y 12.', 'Rectangle with height 4. A line splits it into a part with width 10 and a part with width 3. The parts are labelled 40 and 12.') },
      t(r`Das ganze Rechteck ist so groß wie beide Teile zusammen:`, r`Todo el rectángulo mide lo mismo que las dos partes juntas:`, r`The whole rectangle is as big as both parts together:`),
      r`$$4\mal(10+3)=4\mal10+4\mal3$$`, r`$$40+12=52$$`,
      t('Das ist das **Distributivgesetz**. Jede Zahl in der Klammer wird malgenommen. Es gilt auch mit minus.', 'Es la **propiedad distributiva**. Cada número del paréntesis se multiplica. También vale con la resta.', 'This is the **distributive law**. Every number in the brackets is multiplied. It works with minus too.'),
    ] },
    { titel: t('Ausklammern', 'Sacar factor común', 'Factoring out'), text: [
      t(r`Rückwärts geht es auch. Steht in beiden Produkten derselbe Faktor? Dann schreib ihn nur einmal, vor eine Klammer:`, r`También funciona al revés. ¿Aparece el mismo factor en los dos productos? Entonces escríbelo una sola vez, delante de un paréntesis:`, r`It also works backwards. Is there the same factor in both products? Then write it only once, in front of brackets:`),
      r`$$\begin{aligned}&7\mal38+7\mal12\\&=7\mal(38+12)\\&=7\mal50=350\end{aligned}$$`,
    ] },
    { titel: t('Fast rund? Zu viel nehmen und abziehen', '¿Casi redondo? Toma de más y resta', 'Nearly round? Take too much and subtract'), text: [
      t(r`$98$ ist $100-2$. Also:`, r`$98$ es $100-2$. Entonces:`, r`$98$ is $100-2$. So:`),
      r`$$7\mal98=7\mal100-7\mal2$$`, r`$$700-14=686$$`,
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Berechne geschickt: $17\mal45+17\mal55$ und $50\mal39\mal2$.`, r`Calcula con astucia: $17\mal45+17\mal55$ y $50\mal39\mal2$.`, r`Work out cleverly: $17\mal45+17\mal55$ and $50\mal39\mal2$.`)],
    schritte: [
      s(t('Gleichen Faktor finden', 'Encontrar el factor común', 'Find the same factor'), t(r`Die $17$ kommt zweimal vor. Klammere sie aus:`, r`El $17$ aparece dos veces. Sácalo como factor común:`, r`$17$ appears twice. Factor it out:`), r`$$17\mal45+17\mal55=17\mal(45+55)$$`, r`$$17\mal100=1700$$`),
      s(t('Gutes Paar finden', 'Encontrar una buena pareja', 'Find a good pair'), t(r`$50$ und $2$ passen gut zusammen:`, r`$50$ y $2$ combinan bien:`, r`$50$ and $2$ go well together:`), r`$$50\mal39\mal2=100\mal39=3900$$`),
    ],
    antwort: t(r`Die Ergebnisse sind $1700$ und $3900$.`, r`Los resultados son $1700$ y $3900$.`, r`The results are $1700$ and $3900$.`),
  },
  fehler: [
    { titel: t('Nur die erste Zahl malgenommen', 'Multiplicar solo el primer número', 'Only multiplying the first number'), text: [t(r`$6\mal(20+4)$ ist nicht $120+4$. Auch die $4$ wird mit $6$ malgenommen: $120+24=144$.`, r`$6\mal(20+4)$ no es $120+4$. El $4$ también se multiplica por $6$: $120+24=144$.`, r`$6\mal(20+4)$ is not $120+4$. The $4$ is multiplied by $6$ as well: $120+24=144$.`)] },
    { titel: t('Bei minus zusammengefasst', 'Agrupar en una resta', 'Grouping with minus'), text: [t(r`$50-20-10$ ist $20$. Rechnest du zuerst $20-10$, kommst du auf $40$. Bei minus darfst du nicht einfach hinten anfangen.`, r`$50-20-10$ es $20$. Si calculas primero $20-10$, llegas a $40$. En una resta no puedes empezar por el final.`, r`$50-20-10$ is $20$. If you work out $20-10$ first, you get $40$. With minus you cannot simply start at the back.`)] },
    { titel: t('Verteilt, wo nur mal steht', 'Distribuir donde solo se multiplica', 'Sharing out where there is only times'), text: [t(r`$2\mal(3\mal5)$ ist $2\mal15=30$. Die $2$ wird nur einmal gebraucht. Verteilt wird sie nur bei plus oder minus in der Klammer.`, r`$2\mal(3\mal5)$ es $2\mal15=30$. El $2$ se usa una sola vez. Solo se distribuye si en el paréntesis hay una suma o una resta.`, r`$2\mal(3\mal5)$ is $2\mal15=30$. The $2$ is only used once. You only share it out if there is a plus or minus in the brackets.`)] },
  ],
  aufgaben: [
    { id: 'passende-paare', niveau: 1, punkte: 4, rechner: false,
      titel: t('Wer passt zu wem?', '¿Quién combina con quién?', 'Which ones go together?'),
      aufgabe: [t('Such zuerst Zahlen, die gut zusammenpassen. Dann geht alles im Kopf.', 'Busca primero números que combinen bien. Así todo sale mentalmente.', 'First look for numbers that go well together. Then you can do it all in your head.')],
      felder: [
        zahl(r`$64+89+36=$`, 189, () => summe(64, 89, 36), { fallen: [[179, t(r`$64+36$ ist genau $100$.`, r`$64+36$ es exactamente $100$.`, r`$64+36$ is exactly $100$.`), () => 90 + 89]] }),
        zahl(r`$5\mal43\mal20=$`, 4300, () => 43 * 5 * 20, { fallen: [[430, t(r`$5\mal20$ ist $100$, nicht $10$.`, r`$5\mal20$ es $100$, no $10$.`, r`$5\mal20$ is $100$, not $10$.`), () => 43 * 10]] }),
        zahl(r`$125\mal9\mal8=$`, 9000, () => 125 * 9 * 8, { fallen: [[900, t(r`$125\mal8$ ist $1000$, nicht $100$.`, r`$125\mal8$ es $1000$, no $100$.`, r`$125\mal8$ is $1000$, not $100$.`), () => 100 * 9]] }),
        zahl(r`$273-48+27-52=$`, 200, () => summe(273, -48, 27, -52), { fallen: [[304, t(r`Auch die $52$ wird abgezogen.`, r`El $52$ también se resta.`, r`The $52$ is subtracted too.`), () => 273 - 48 + 27 + 52], [296, t(r`Nur die $27$ kommt dazu. $48$ und $52$ gehen weg.`, r`Solo se suma el $27$. El $48$ y el $52$ se restan.`, r`Only $27$ is added. $48$ and $52$ are taken away.`), () => 300 + 48 - 52]] }),
      ],
      tipp: t(r`Achte auf die letzten Ziffern: $4$ und $6$ ergeben einen vollen Zehner.`, r`Fíjate en las últimas cifras: $4$ y $6$ completan una decena.`, r`Look at the last digits: $4$ and $6$ make a full ten.`),
      schritte: [
        s(t('Plus', 'Suma', 'Plus'), r`$$64+36+89=100+89=189$$`),
        s(t('Mal', 'Multiplicación', 'Times'), r`$$5\mal20\mal43=100\mal43=4300$$`, r`$$125\mal8\mal9=1000\mal9=9000$$`),
        s(t('Plus und minus', 'Suma y resta', 'Plus and minus'), t(r`Dazu kommen $273$ und $27$. Weg gehen $48$ und $52$. Jedes Zeichen wandert mit seiner Zahl mit.`, r`Se suman $273$ y $27$. Se restan $48$ y $52$. Cada signo viaja con su número.`, r`$273$ and $27$ are added. $48$ and $52$ are taken away. Each sign moves with its number.`), r`$$273+27=300$$`, r`$$300-48-52=200$$`),
      ] },
    { id: 'salatbeet', niveau: 1, punkte: 4, rechner: false,
      titel: t('Ein Beet wird geteilt', 'Dividir un huerto', 'Splitting a vegetable patch'),
      aufgabe: [t(r`Auf einem Beet stehen $4$ Reihen mit je $17$ Salatköpfen. Mila teilt das Beet mit einer Schnur, damit sie leichter zählen kann.`, r`En un huerto hay $4$ filas de $17$ lechugas cada una. Mila lo divide con un cordel para contar más fácil.`, r`In a vegetable patch there are $4$ rows with $17$ lettuces each. Mila splits the patch with a piece of string to make counting easier.`),
        { figur: geteilt([2.4, '4'], [4, '10'], [2.8, '7'], ['A', 'B']), alt: t('Rechteck mit der Höhe 4, geteilt in Teil A mit der Breite 10 und Teil B mit der Breite 7.', 'Rectángulo de altura 4, dividido en la parte A, de ancho 10, y la parte B, de ancho 7.', 'Rectangle with height 4, split into part A with width 10 and part B with width 7.') }],
      felder: [
        wahl(t('Welcher Term passt zum Bild?', '¿Qué expresión corresponde al dibujo?', 'Which expression goes with the picture?'), [r`$4\mal10+7$`, r`$4\mal10+4\mal7$`, r`$(4+10)\mal7$`, r`$4+10\mal7$`], 1, () => [47, 68, 98, 74].indexOf(4 * 17), { warum: [t(r`Teil $B$ hat $4$ Reihen, nicht nur eine.`, r`La parte $B$ tiene $4$ filas, no solo una.`, r`Part $B$ has $4$ rows, not just one.`), null, t(r`$4$ ist die Zahl der Reihen. Sie gilt für beide Teile.`, r`$4$ es el número de filas. Vale para las dos partes.`, r`$4$ is the number of rows. It is the same for both parts.`), t('Reihen und Breite gehören mit mal zusammen.', 'Las filas y el ancho se multiplican.', 'Rows and width are multiplied.')] }),
        zahl(t('Wie viele Salatköpfe sind es?', '¿Cuántas lechugas son?', 'How many lettuces are there?'), 68, () => summe(17, 17, 17, 17), { fallen: [[47, t(r`Auch die $7$ wird mit $4$ malgenommen.`, r`El $7$ también se multiplica por $4$.`, r`The $7$ is multiplied by $4$ as well.`), () => 4 * 10 + 7]] }),
        zahl(t(r`Mila pflanzt noch eine fünfte Reihe mit $17$ Stück. Wie viele sind es dann?`, r`Mila planta una quinta fila de $17$. ¿Cuántas son entonces?`, r`Mila plants a fifth row of $17$. How many are there then?`), 85, () => summe(17, 17, 17, 17, 17), { fallen: [[69, t(r`Eine ganze Reihe sind $17$ Stück.`, r`Una fila entera son $17$.`, r`A whole row is $17$.`), () => 68 + 1]] }),
      ],
      tipp: t(r`Rechne beide Teile einzeln aus. Beide haben $4$ Reihen.`, r`Calcula cada parte por separado. Las dos tienen $4$ filas.`, r`Work out each part separately. Both have $4$ rows.`),
      schritte: [
        s(t('Zwei Teile', 'Dos partes', 'Two parts'), r`$$4\mal17=4\mal10+4\mal7$$`),
        s(t('Zusammen', 'En total', 'Together'), r`$$40+28=68$$`),
        s(t('Eine Reihe mehr', 'Una fila más', 'One more row'), r`$$68+17=85$$`),
      ] },
    { id: 'im-kopf', niveau: 2, punkte: 5, rechner: false,
      titel: t('Schneller als der Taschenrechner', 'Más rápido que la calculadora', 'Faster than a calculator'),
      aufgabe: [t('Verteile oder klammere aus. Such jedes Mal den leichteren Weg.', 'Distribuye o saca factor común. Busca siempre el camino más fácil.', 'Share out or factor out. Look for the easier way each time.')],
      felder: [
        zahl(r`$6\mal49=$`, 294, () => summe(49, 49, 49, 49, 49, 49), { fallen: [[299, t(r`Ziehe $6$ Einer ab, nicht nur einen.`, r`Resta $6$ unidades, no solo una.`, r`Subtract $6$ ones, not just one.`), () => 6 * 50 - 1]] }),
        zahl(r`$8\mal103=$`, 824, () => summe(...Array(8).fill(103)), { fallen: [[803, t(r`Auch die $3$ wird mit $8$ malgenommen.`, r`El $3$ también se multiplica por $8$.`, r`The $3$ is multiplied by $8$ as well.`), () => 8 * 100 + 3]] }),
        zahl(r`$19\mal23+81\mal23=$`, 2300, () => 437 + 1863, { fallen: [[4600, t(r`Die $23$ schreibst du nur einmal vor die Klammer.`, r`El $23$ se escribe una sola vez delante del paréntesis.`, r`You write $23$ only once in front of the brackets.`), () => 100 * 46]] }),
        zahl(r`$45\mal12-45\mal2=$`, 450, () => 540 - 90, { fallen: [[630, t('Zwischen den Produkten steht minus.', 'Entre los productos hay un menos.', 'There is a minus between the products.'), () => 45 * 12 + 45 * 2]] }),
      ],
      tipp: t(r`$49=50-1$ und $103=100+3$.`, r`$49=50-1$ y $103=100+3$.`, r`$49=50-1$ and $103=100+3$.`),
      schritte: [
        s(t('Fast 50', 'Casi 50', 'Nearly 50'), r`$$6\mal50-6\mal1=300-6=294$$`),
        s(t('Etwas mehr als 100', 'Un poco más de 100', 'A bit more than 100'), r`$$8\mal100+8\mal3$$`, r`$$800+24=824$$`),
        s(t('Ausklammern', 'Sacar factor común', 'Factor out'), r`$$(19+81)\mal23$$`, r`$$100\mal23=2300$$`, r`$$45\mal(12-2)=45\mal10=450$$`),
      ] },
    { id: 'stimmt-das', niveau: 2, punkte: 5, rechner: false,
      titel: t('Drei Behauptungen', 'Tres afirmaciones', 'Three claims'),
      aufgabe: [t('Drei Kinder rechnen mit Tricks. Nicht jeder Trick ist erlaubt.', 'Tres niños calculan con trucos. No todos los trucos valen.', 'Three children use tricks. Not every trick is allowed.')],
      felder: [
        wahl(t('Wer hat recht?', '¿Quién tiene razón?', 'Who is right?'), [
          t(r`Edda: $15\mal6=10\mal6+5\mal6$`, r`Edda: $15\mal6=10\mal6+5\mal6$`, r`Edda: $15\mal6=10\mal6+5\mal6$`),
          t(r`Timo: „$48-(20-5)$ ist dasselbe wie $48-20-5$.“`, r`Timo: «$48-(20-5)$ es lo mismo que $48-20-5$».`, r`Timo: “$48-(20-5)$ is the same as $48-20-5$.”`),
          t(r`Rosa: „$4\mal(5\mal7)$ ist dasselbe wie $4\mal5\mal4\mal7$.“`, r`Rosa: «$4\mal(5\mal7)$ es lo mismo que $4\mal5\mal4\mal7$».`, r`Rosa: “$4\mal(5\mal7)$ is the same as $4\mal5\mal4\mal7$.”`)], 0, () => [15 * 6 === 60 + 30, 48 - 15 === 23, 4 * 35 === 20 * 28].indexOf(true), { warum: [null, t(r`Rechne beides aus: $33$ und $23$.`, r`Calcula las dos: $33$ y $23$.`, r`Work out both: $33$ and $23$.`), t(r`Hier steht nur mal. Die $4$ darf nicht doppelt vorkommen.`, r`Aquí solo hay multiplicaciones. El $4$ no puede aparecer dos veces.`, r`There is only times here. The $4$ must not appear twice.`)] }),
        zahl(r`$48-(20-5)=$`, 33, () => 48 - 15, { fallen: [[23, t(r`Die Klammer ist $15$. Du hast $5$ zu viel und noch einmal $5$ zu viel abgezogen.`, r`El paréntesis vale $15$. Restaste $5$ de más y otra vez $5$ de más.`, r`The brackets are worth $15$. You subtracted $5$ too much, and then another $5$ too much.`), () => 48 - 20 - 5]] }),
        zahl(r`$4\mal(5\mal7)=$`, 140, () => 4 * 35, { fallen: [[560, t(r`Die $4$ wird nur einmal gebraucht.`, r`El $4$ se usa una sola vez.`, r`The $4$ is only used once.`), () => 4 * 5 * 4 * 7], [48, t('In der Klammer steht mal, nicht plus.', 'En el paréntesis se multiplica, no se suma.', 'There is times in the brackets, not plus.'), () => 4 * (5 + 7)]] }),
      ],
      tipp: t('Rechne beide Seiten aus und vergleiche.', 'Calcula los dos lados y compara.', 'Work out both sides and compare.'),
      schritte: [
        s('Edda', t(r`$15=10+5$. Beide Teile werden mit $6$ malgenommen: $60+30=90$. Das stimmt.`, r`$15=10+5$. Las dos partes se multiplican por $6$: $60+30=90$. Es correcto.`, r`$15=10+5$. Both parts are multiplied by $6$: $60+30=90$. That is right.`)),
        s('Timo', r`$$48-(20-5)=48-15=33$$`, t(r`Ohne Klammer kommt $23$ heraus. Das ist nicht dasselbe.`, r`Sin paréntesis da $23$. No es lo mismo.`, r`Without brackets you get $23$. That is not the same.`)),
        s('Rosa', r`$$4\mal(5\mal7)=4\mal35=140$$`),
      ] },
    { id: 'zeltlager', niveau: 2, punkte: 5, rechner: false,
      titel: t('Kosten im Zeltlager', 'Los costos del campamento', 'What the camp costs'),
      aufgabe: [t(r`Im Zeltlager zahlt jedes Kind $35$ € für Essen und $15$ € für Ausflüge.`, r`En el campamento, cada niño paga $35$ € por la comida y $15$ € por las excursiones.`, r`At camp, each child pays $35$ € for food and $15$ € for trips.`)],
      felder: [
        wahl(t(r`$24$ Kinder fahren mit. Welcher Term gibt an, was sie zusammen zahlen?`, r`Van $24$ niños. ¿Qué expresión indica cuánto pagan entre todos?`, r`$24$ children go. Which expression tells you what they pay altogether?`), [r`$24+35+15$`, r`$24\mal(35+15)$`, r`$24\mal35+15$`, r`$24\mal35\mal15$`], 1, () => [74, 1200, 855, 12600].indexOf(summe(...Array(24).fill(35), ...Array(24).fill(15))), { warum: [t('Kinder und Euro kann man nicht addieren.', 'No se pueden sumar niños y euros.', 'You cannot add children and euros.'), null, t('Auch die Ausflüge zahlt jedes Kind.', 'Las excursiones también las paga cada niño.', 'Every child pays for the trips too.'), t('Essen und Ausflüge werden addiert.', 'La comida y las excursiones se suman.', 'Food and trips are added.')] }),
        zahl(t('Wie viel Geld ist das?', '¿Cuánto dinero es?', 'How much money is that?'), 1200, () => summe(...Array(24).fill(35), ...Array(24).fill(15)), { einheit: '€', fallen: [[855, t('Die Ausflüge zahlt jedes Kind, nicht nur eines.', 'Las excursiones las paga cada niño, no solo uno.', 'Every child pays for the trips, not just one.'), () => 24 * 35 + 15]] }),
        zahl(t(r`Drei Kinder werden krank und fahren nicht mit. Wie viel Geld ist es jetzt?`, r`Tres niños se enferman y no van. ¿Cuánto dinero es ahora?`, r`Three children fall ill and do not go. How much money is it now?`), 1050, () => 21 * 35 + 21 * 15, { einheit: '€', fallen: [[1150, t(r`Es fehlen $3$ Kinder, nicht nur eines.`, r`Faltan $3$ niños, no solo uno.`, r`$3$ children are missing, not just one.`), () => 1200 - 50]] }),
      ],
      tipp: t('Rechne zuerst aus, was ein Kind bezahlt.', 'Calcula primero cuánto paga un niño.', 'First work out what one child pays.'),
      schritte: [
        s(t('Ein Kind', 'Un niño', 'One child'), r`$$35+15=50$$`),
        s(t('Alle Kinder', 'Todos los niños', 'All the children'), r`$$24\mal(35+15)=24\mal50=1200$$`),
        s(t('Drei weniger', 'Tres menos', 'Three fewer'), r`$$3\mal50=150$$`, r`$$1200-150=1050$$`),
      ] },
    { id: 'lange-reihe', niveau: 3, punkte: 5, rechner: false,
      titel: t('Eine lange Reihe', 'Una fila muy larga', 'A long row'),
      aufgabe: [t(r`Alle Zahlen von $1$ bis $20$ sollen addiert werden. Nimm immer eine von vorn und eine von hinten: $1+20$, $2+19$, $3+18$ …`, r`Hay que sumar todos los números de $1$ a $20$. Toma siempre uno del principio y uno del final: $1+20$, $2+19$, $3+18$…`, r`Add all the numbers from $1$ to $20$. Always take one from the front and one from the back: $1+20$, $2+19$, $3+18$ …`)],
      felder: [
        zahl(t('Was ergibt jedes Paar?', '¿Cuánto da cada pareja?', 'What does each pair make?'), 21, () => 3 + 18, { fallen: [[20, t(r`Rechne $1+20$ genau aus.`, r`Calcula exactamente $1+20$.`, r`Work out $1+20$ exactly.`)]] }),
        zahl(t(r`Was ergibt $1+2+3+\ldots+20$?`, r`¿Cuánto da $1+2+3+\ldots+20$?`, r`What does $1+2+3+\ldots+20$ make?`), 210, () => summe(...bis(20)), { fallen: [[420, t(r`Es sind nur $10$ Paare, nicht $20$.`, r`Solo hay $10$ parejas, no $20$.`, r`There are only $10$ pairs, not $20$.`), () => 20 * 21]] }),
        zahl(t(r`Und $1+2+3+\ldots+50$?`, r`¿Y $1+2+3+\ldots+50$?`, r`And $1+2+3+\ldots+50$?`), 1275, () => summe(...bis(50)), { fallen: [[2550, t(r`Es sind nur $25$ Paare.`, r`Solo hay $25$ parejas.`, r`There are only $25$ pairs.`), () => 50 * 51], [1250, t(r`Jedes Paar ergibt $51$, nicht $50$.`, r`Cada pareja da $51$, no $50$.`, r`Each pair makes $51$, not $50$.`), () => 25 * 50]] }),
        zahl(t(r`Und nur die geraden Zahlen: $2+4+6+\ldots+40$?`, r`¿Y solo los pares: $2+4+6+\ldots+40$?`, r`And only the even numbers: $2+4+6+\ldots+40$?`), 420, () => summe(...bis(40, 2)), { fallen: [[210, t(r`Vergleiche mit $1+2+3+\ldots+20$. Hier ist jede Zahl doppelt so groß.`, r`Compara con $1+2+3+\ldots+20$. Aquí cada número es el doble.`, r`Compare with $1+2+3+\ldots+20$. Here every number is twice as big.`), () => summe(...bis(20))], [820, t('Hier fehlen die ungeraden Zahlen.', 'Aquí faltan los impares.', 'The odd numbers are left out here.'), () => summe(...bis(40))]] }),
      ],
      tipp: t(r`$20$ Zahlen ergeben $10$ Paare.`, r`$20$ números forman $10$ parejas.`, r`$20$ numbers make $10$ pairs.`),
      schritte: [
        s(t('Die Paare', 'Las parejas', 'The pairs'), r`$$1+20=21$$`, t(r`Bei jedem Paar kommt dasselbe heraus.`, r`Todas las parejas dan lo mismo.`, r`Every pair gives the same.`)),
        s(t('Bis 20', 'Hasta 20', 'Up to 20'), r`$$10\mal21=210$$`),
        s(t('Bis 50', 'Hasta 50', 'Up to 50'), t(r`$25$ Paare mit je $1+50=51$:`, r`$25$ parejas de $1+50=51$ cada una:`, r`$25$ pairs of $1+50=51$ each:`), r`$$25\mal51=1275$$`),
        s(t('Nur gerade Zahlen', 'Solo pares', 'Only even numbers'), t(r`Jede Zahl ist das Doppelte aus der ersten Reihe. Klammere die $2$ aus:`, r`Cada número es el doble de la primera fila. Saca el $2$ como factor común:`, r`Each number is double the one in the first row. Factor out the $2$:`), r`$$2\mal210=420$$`),
      ] },
  ],
};
