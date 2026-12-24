import { t, r, s, zahl, wahl, gitter, streifen, kreise } from '../../../helfer.mjs';

/** Alle Zahlen von a bis b, für die p gilt */
const alle = (a, b, p) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);

export default {
  id: 'brueche-multiplizieren', reihe: 60, bereich: 'brueche', farbe: 'rot', vorher: ['brueche-und-anteile', 'erweitern-und-kuerzen'],
  slug: t('brueche-multiplizieren-dividieren', 'multiplicar-y-dividir-fracciones', 'multiplying-and-dividing-fractions'),
  titel: t('Brüche multiplizieren und dividieren', 'Multiplicar y dividir fracciones', 'Multiplying and dividing fractions'),
  kurz: t(
    'Einen Anteil von einem Anteil berechnen, durch Brüche teilen und wissen, wann das Ergebnis kleiner wird.',
    'Calcular una parte de una parte, dividir entre fracciones y saber cuándo el resultado es menor.',
    'Finding a fraction of a fraction, dividing by fractions and knowing when the result gets smaller.',
  ),
  suche: t(
    'Brüche multiplizieren dividieren malnehmen teilen mal geteilt Anteil vom Anteil Kehrwert Kehrbruch Produkt Quotient',
    'multiplicar dividir fracciones por entre parte de una parte fracción inversa recíproco producto cociente',
    'multiplying dividing fractions times divided by fraction of a fraction reciprocal product quotient',
  ),
  merke: [
    { titel: t('Bruch mal ganze Zahl', 'Fracción por número entero', 'Fraction times whole number'), text: [
      { figur: streifen([7, 6, 6, ['1', '1', '2', '2', '3', '3']]), alt: t('Ein Streifen aus 7 Feldern. 6 davon sind gefärbt und tragen in Zweiergruppen die Zahlen 1, 2 und 3.', 'Una tira de 7 casillas. 6 están pintadas y llevan, de dos en dos, los números 1, 2 y 3.', 'A strip of 7 parts. 6 of them are coloured and labelled 1, 2 and 3 in pairs.') },
      t(r`Dreimal zwei Siebtel sind sechs Siebtel. Nur der Zähler wird malgenommen.`, r`Tres veces dos séptimos son seis séptimos. Solo se multiplica el numerador.`, r`Three times two sevenths is six sevenths. Only the numerator is multiplied.`),
      r`$$3\mal\frac27=\frac{3\mal2}{7}=\frac67$$`,
    ] },
    { titel: t('Ein Anteil vom Anteil', 'Una parte de una parte', 'A fraction of a fraction'), text: [
      t(r`Wie viel sind $\frac25$ **von** $\frac47$? Das Wort „von“ heißt hier mal.`, r`¿Cuánto es $\frac25$ **de** $\frac47$? La palabra «de» significa aquí multiplicar.`, r`How much is $\frac25$ **of** $\frac47$? The word ‘of’ means times here.`),
      { figur: gitter(7, 5, 4, 2), alt: t('Ein Rechteck aus 7 Spalten und 5 Zeilen. 4 Spalten sind gefärbt. Davon haben 2 Zeilen, also 8 Felder, eine zweite Farbe.', 'Un rectángulo de 7 columnas y 5 filas. 4 columnas están pintadas. De ellas, 2 filas, es decir, 8 casillas, tienen otro color.', 'A rectangle with 7 columns and 5 rows. 4 columns are coloured. In 2 of the rows, so in 8 squares, they have a second colour.') },
      t(r`Von $35$ Feldern haben $8$ die zweite Farbe. Rechne Zähler mal Zähler und Nenner mal Nenner:`, r`De $35$ casillas, $8$ tienen el segundo color. Multiplica numerador por numerador y denominador por denominador:`, r`Out of $35$ squares, $8$ have the second colour. Multiply top by top and bottom by bottom:`),
      r`$$\frac25\mal\frac47=\frac{2\mal4}{5\mal7}=\frac{8}{35}$$`,
    ] },
    { titel: t('Vor dem Malnehmen kürzen', 'Simplificar antes de multiplicar', 'Simplify before you multiply'), text: [
      t(r`Schreib alles auf einen Bruchstrich. Dann kürze: hier $5$ mit $10$ und $3$ mit $6$.`, r`Escribe todo en una sola fracción. Después simplifica: aquí, $5$ con $10$ y $3$ con $6$.`, r`Write everything as one fraction. Then simplify: here $5$ with $10$, and $3$ with $6$.`),
      r`$$\frac56\mal\frac{3}{10}=\frac{5\mal3}{6\mal10}=\frac{1\mal1}{2\mal2}=\frac14$$`,
    ] },
    { titel: t('Durch eine ganze Zahl teilen', 'Dividir entre un número entero', 'Dividing by a whole number'), text: [
      t(r`Geht der Zähler auf, teile ihn: $6$ Siebtel auf $3$ Kinder sind je $2$ Siebtel.`, r`Si el numerador se puede repartir, divídelo: $6$ séptimos entre $3$ niños son $2$ séptimos para cada uno.`, r`If the numerator works out, divide it: $6$ sevenths shared by $3$ children is $2$ sevenths each.`),
      r`$$\frac67\geteilt3=\frac27$$`,
      t(r`Sonst nimm den Nenner mal. Die Stücke werden kleiner:`, r`Si no, multiplica el denominador. Las partes se hacen más pequeñas:`, r`If not, multiply the denominator. The pieces get smaller:`),
      r`$$\frac34\geteilt2=\frac{3}{4\mal2}=\frac38$$`,
    ] },
    { titel: t('Durch einen Bruch teilen', 'Dividir entre una fracción', 'Dividing by a fraction'), text: [
      t(r`Frage: Wie oft passt es hinein? In $2$ Ganze passt $\frac13$ sechsmal.`, r`Pregunta: ¿cuántas veces cabe? En $2$ enteros, $\frac13$ cabe seis veces.`, r`Ask: how many times does it fit? $\frac13$ fits into $2$ wholes six times.`),
      { figur: kreise([3, 3], [3, 3]), alt: t('Zwei Kreise aus je 3 gleichen Stücken. Alle 6 Stücke sind gefärbt.', 'Dos círculos de 3 partes iguales cada uno. Las 6 partes están pintadas.', 'Two circles, each split into 3 equal pieces. All 6 pieces are coloured.') },
      t(r`Kürzer geht es so: Dreh den **zweiten** Bruch um und nimm mal. Der umgedrehte Bruch heißt **Kehrwert**.`, r`Más corto: da vuelta a la **segunda** fracción y multiplica. La fracción dada vuelta se llama **inversa**.`, r`Here is a shorter way: turn the **second** fraction upside down and multiply. The upside-down fraction is called the **reciprocal**.`),
      r`$$2\geteilt\frac13=2\mal\frac31=6$$`, r`$$\frac23\geteilt\frac49=\frac23\mal\frac94=\frac{18}{12}=\frac32$$`,
    ] },
    { titel: t('Wird es größer oder kleiner?', '¿Sale más o menos?', 'Does it get larger or smaller?'), text: [
      t(r`Es kommt auf die Zahl an, mit der du rechnest. Das gilt für alle Zahlen, die größer als $0$ sind.`, r`Depende del número con el que calculas. Esto vale para todos los números mayores que $0$.`, r`It depends on the number you use. This is true for all numbers greater than $0$.`),
      { tabelle: [[t('Zahl', 'Número', 'Number'), t('mal', 'por', 'times'), t('geteilt durch', 'dividido entre', 'divided by')], [t(r`kleiner als $1$`, r`menor que $1$`, r`less than $1$`), t('wird kleiner', 'sale menos', 'gets smaller'), t('wird größer', 'sale más', 'gets larger')], [t(r`größer als $1$`, r`mayor que $1$`, r`more than $1$`), t('wird größer', 'sale más', 'gets larger'), t('wird kleiner', 'sale menos', 'gets smaller')]] },
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`In einem Zirkus sind $\frac{7}{10}$ der Plätze besetzt. Auf $\frac37$ der besetzten Plätze sitzen Kinder. Auf welchem Teil **aller** Plätze sitzen Kinder?`, r`En un circo están ocupados $\frac{7}{10}$ de los asientos. En $\frac37$ de los asientos ocupados hay niños. ¿En qué parte de **todos** los asientos hay niños?`, r`In a circus, $\frac{7}{10}$ of the seats are taken. Children sit on $\frac37$ of the taken seats. On what fraction of **all** the seats do children sit?`)],
    schritte: [
      s(t('Aufschreiben', 'Plantear', 'Set it up'), t(r`Gesucht sind $\frac37$ **von** $\frac{7}{10}$. Also malnehmen.`, r`Se buscan $\frac37$ **de** $\frac{7}{10}$. Entonces se multiplica.`, r`You need $\frac37$ **of** $\frac{7}{10}$. So you multiply.`)),
      s(t('Kürzen und rechnen', 'Simplificar y calcular', 'Simplify and work it out'), r`$$\frac37\mal\frac{7}{10}=\frac{3\mal7}{7\mal10}=\frac{3}{10}$$`),
      s(t('Passt das?', '¿Tiene sentido?', 'Does it make sense?'), t(r`Ja: Von $7$ besetzten Zehnteln gehören $3$ den Kindern. Das sind $3$ Zehntel von allen Plätzen.`, r`Sí: de $7$ décimos ocupados, $3$ son de los niños. Son $3$ décimos de todos los asientos.`, r`Yes: out of $7$ taken tenths, $3$ belong to the children. That is $3$ tenths of all the seats.`)),
    ],
    antwort: t(r`Auf $\frac{3}{10}$ aller Plätze sitzen Kinder.`, r`Hay niños en $\frac{3}{10}$ de todos los asientos.`, r`Children sit on $\frac{3}{10}$ of all the seats.`),
  },
  fehler: [
    { titel: t('Ganze Zahl oben und unten malgenommen', 'Multiplicar arriba y abajo por el entero', 'Multiplying top and bottom by the whole number'), text: [t(r`$3\mal\frac27$ ist nicht $\frac{6}{21}$. Das ist wieder $\frac27$, nur erweitert. Nimm nur den Zähler mal: $\frac67$.`, r`$3\mal\frac27$ no es $\frac{6}{21}$. Eso es otra vez $\frac27$, solo que ampliado. Multiplica solo el numerador: $\frac67$.`, r`$3\mal\frac27$ is not $\frac{6}{21}$. That is just $\frac27$ again, only expanded. Multiply only the numerator: $\frac67$.`)] },
    { titel: t('Den falschen Bruch umgedreht', 'Dar vuelta a la fracción equivocada', 'Turning the wrong fraction upside down'), text: [t(r`Umgedreht wird nur der Bruch **nach** dem Geteiltzeichen. Beim Malnehmen wird gar nichts umgedreht.`, r`Solo se da vuelta la fracción que va **después** del signo de dividir. Al multiplicar no se da vuelta nada.`, r`Turn only the fraction **after** the division sign upside down. When you multiply, nothing is turned at all.`)] },
    { titel: t('Gleicher Nenner beim Malnehmen', 'Mismo denominador al multiplicar', 'Same denominator when multiplying'), text: [t(r`Beim Malnehmen brauchst du keinen Hauptnenner. Und $\frac25\mal\frac15$ ist $\frac{2}{25}$, nicht $\frac25$.`, r`Para multiplicar no necesitas un denominador común. Y $\frac25\mal\frac15$ es $\frac{2}{25}$, no $\frac25$.`, r`You do not need a common denominator to multiply. And $\frac25\mal\frac15$ is $\frac{2}{25}$, not $\frac25$.`)] },
  ],
  aufgaben: [
    { id: 'parkrunde', niveau: 1, punkte: 4, rechner: false,
      titel: t('Runden im Park', 'Vueltas en el parque', 'Laps in the park'),
      aufgabe: [t(r`Eine Runde im Park ist $\frac38$ km lang.`, r`Una vuelta al parque mide $\frac38$ km.`, r`One lap of the park is $\frac38$ km long.`)],
      felder: [
        zahl(t('Cem läuft 4 Runden. Wie weit ist das?', 'Cem corre 4 vueltas. ¿Qué distancia es?', 'Cem runs 4 laps. How far is that?'), 1.5, () => 3 / 8 + 3 / 8 + 3 / 8 + 3 / 8, { zeige: r`\frac32`, einheit: 'km', fallen: [[0.375, t(r`Oben und unten mal $4$ ist nur erweitert. Das ist wieder eine Runde.`, r`Arriba y abajo por $4$ es solo ampliar. Eso es otra vez una vuelta.`, r`Times $4$ at the top and bottom only expands the fraction. That is one lap again.`), () => 12 / 32]] }),
        zahl(t(r`Ada will $3$ km laufen. Wie viele Runden sind das?`, r`Ada quiere correr $3$ km. ¿Cuántas vueltas son?`, r`Ada wants to run $3$ km. How many laps is that?`), 8, () => 3 / (3 / 8), { fallen: [[1.125, t(r`Du hast malgenommen. Frage: Wie oft passen $\frac38$ in $3$?`, r`Multiplicaste. Pregunta: ¿cuántas veces caben $\frac38$ en $3$?`, r`You multiplied. Ask: how many times does $\frac38$ fit into $3$?`), () => (3 * 3) / 8]] }),
        zahl(t('Nuri dreht nach einer halben Runde um. Wie weit ist Nuri bis dahin gelaufen?', 'Nuri se regresa justo a la mitad de una vuelta. ¿Qué distancia corrió hasta ahí?', 'Nuri turns round after half a lap. How far has Nuri run up to then?'), 0.1875, () => 0.375 / 2, { zeige: r`\frac{3}{16}`, einheit: 'km', fallen: [[0.75, t('Das sind zwei Runden. Gesucht ist die Hälfte.', 'Eso son dos vueltas. Se busca la mitad.', 'That is two laps. You need half.'), () => (3 / 8) * 2]] }),
      ],
      tipp: t(r`Denk an Achtel: Eine Runde sind $3$ Achtel. $1$ km sind $8$ Achtel.`, r`Piensa en octavos: una vuelta son $3$ octavos. $1$ km son $8$ octavos.`, r`Think in eighths: one lap is $3$ eighths. $1$ km is $8$ eighths.`),
      schritte: [
        s(t('Vier Runden', 'Cuatro vueltas', 'Four laps'), r`$$4\mal\frac38=\frac{12}{8}=\frac32$$`, t(r`Das sind $1\frac12$ km.`, r`Son $1\frac12$ km.`, r`That is $1\frac12$ km.`)),
        s(t('Drei Kilometer', 'Tres kilómetros', 'Three kilometres'), r`$$3\geteilt\frac38=3\mal\frac83=8$$`),
        s(t('Halbe Runde', 'Media vuelta', 'Half a lap'), r`$$\frac38\geteilt2=\frac{3}{16}$$`),
      ] },
    { id: 'plakatflaeche', niveau: 1, punkte: 4, rechner: false,
      titel: t('Ein Plakat auf Kästchenpapier', 'Un cartel en papel cuadriculado', 'A poster on squared paper'),
      aufgabe: [t(r`Das große Rechteck steht für eine Wand, die $1$ m breit und $1$ m hoch ist. Ein Plakat ist $\frac45$ m breit und $\frac12$ m hoch. Es hat die zweite Farbe.`, r`El rectángulo grande representa una pared de $1$ m de ancho y $1$ m de alto. Un cartel mide $\frac45$ m de ancho y $\frac12$ m de alto. Está pintado del segundo color.`, r`The large rectangle stands for a wall that is $1$ m wide and $1$ m high. A poster is $\frac45$ m wide and $\frac12$ m high. It is shown in the second colour.`),
        { figur: gitter(5, 2, 4, 1), alt: t('Ein Rechteck aus 5 Spalten und 2 Zeilen. 4 Spalten sind gefärbt. Davon hat die untere Zeile, also 4 Felder, die zweite Farbe.', 'Un rectángulo de 5 columnas y 2 filas. 4 columnas están pintadas. La fila de abajo, es decir, 4 casillas, tiene el segundo color.', 'A rectangle with 5 columns and 2 rows. 4 columns are coloured. The bottom row, so 4 squares, has the second colour.') }],
      felder: [
        zahl(t('Aus wie vielen gleichen Feldern besteht die ganze Wand?', '¿Cuántas casillas iguales tiene toda la pared?', 'How many equal parts make up the whole wall?'), 10, () => 5 * 2, { fallen: [[7, t('Zähle die Felder: Spalten mal Zeilen.', 'Cuenta las casillas: columnas por filas.', 'Count the parts: columns times rows.'), () => 5 + 2]] }),
        zahl(t('Welchen Teil der Wand bedeckt das Plakat?', '¿Qué parte de la pared cubre el cartel?', 'What fraction of the wall does the poster cover?'), 0.4, () => 4 / 10, { zeige: r`\frac25`, fallen: [[0.8, t(r`Das wäre das Plakat, wenn es bis ganz oben reicht.`, r`Eso sería el cartel si llegara hasta arriba.`, r`That would be the poster if it reached right to the top.`), () => 4 / 5]] }),
        zahl(t(r`Ein anderes Plakat ist $\frac23$ m breit und $\frac35$ m hoch. Welchen Teil der Wand bedeckt es?`, r`Otro cartel mide $\frac23$ m de ancho y $\frac35$ m de alto. ¿Qué parte de la pared cubre?`, r`Another poster is $\frac23$ m wide and $\frac35$ m high. What fraction of the wall does it cover?`), 0.4, () => 6 / 15, { zeige: r`\frac25`, fallen: [[0.625, t('Nenner und Zähler werden malgenommen, nicht addiert.', 'Los numeradores y los denominadores se multiplican, no se suman.', 'You multiply the tops and the bottoms. You do not add them.'), () => (2 + 3) / (3 + 5)]] }),
        wahl(t('Vergleiche die beiden Plakate.', 'Compara los dos carteles.', 'Compare the two posters.'), [t('Das erste ist größer.', 'El primero es más grande.', 'The first is larger.'), t('Das zweite ist größer.', 'El segundo es más grande.', 'The second is larger.'), t('Beide bedecken gleich viel.', 'Los dos cubren lo mismo.', 'Both cover the same amount.')], 2, () => { const a = 4 * 1 * 15, b = 2 * 3 * 10; return a > b ? 0 : a < b ? 1 : 2; }, { warum: [t('Es ist breiter, aber dafür weniger hoch.', 'Es más ancho, pero menos alto.', 'It is wider, but not as high.'), t('Es ist höher, aber dafür schmaler.', 'Es más alto, pero más angosto.', 'It is higher, but narrower.'), null] }),
      ],
      tipp: t('Fläche ist Breite mal Höhe. Das gilt auch bei Brüchen.', 'El área es ancho por alto. Con fracciones también.', 'Area is width times height. This works for fractions too.'),
      schritte: [
        s(t('Felder zählen', 'Contar casillas', 'Count the squares'), r`$$5\mal2=10$$`),
        s(t('Erstes Plakat', 'Primer cartel', 'First poster'), r`$$\frac45\mal\frac12=\frac{4}{10}=\frac25$$`),
        s(t('Zweites Plakat', 'Segundo cartel', 'Second poster'), r`$$\frac23\mal\frac35=\frac{6}{15}=\frac25$$`, t('Beide bedecken gleich viel.', 'Los dos cubren lo mismo.', 'Both cover the same amount.')),
      ] },
    { id: 'erst-kuerzen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Erst kürzen, dann rechnen', 'Primero simplificar, después calcular', 'Simplify first, then work it out'),
      aufgabe: [t('Rechne geschickt: Schreib alles auf einen Bruchstrich und kürze zuerst.', 'Calcula con ventaja: escribe todo en una sola fracción y simplifica primero.', 'Be clever: write everything as one fraction and simplify first.')],
      felder: [
        zahl(r`$\frac{8}{15}\mal\frac{5}{12}=$`, 2 / 9, () => (8 * 5) / (15 * 12), { gekuerzt: true, zeige: r`\frac29`, tol: 0.0001, fallen: [[1.28, t('Beim Malnehmen wird kein Bruch umgedreht.', 'Al multiplicar no se da vuelta ninguna fracción.', 'When you multiply, you do not turn a fraction upside down.'), () => (8 * 12) / (15 * 5)]] }),
        zahl(r`$\frac{7}{10}\mal\frac{5}{14}=$`, 0.25, () => (7 * 5) / (10 * 14), { gekuerzt: true, zeige: r`\frac14`, fallen: [[0.5, t('Zähler mal Zähler, Nenner mal Nenner. Nicht addieren.', 'Numerador por numerador y denominador por denominador. No se suma.', 'Top times top, bottom times bottom. Do not add.'), () => (7 + 5) / (10 + 14)]] }),
        zahl(r`$\frac98\geteilt\frac34=$`, 1.5, () => 1.125 / 0.75, { gekuerzt: true, zeige: r`\frac32`, fallen: [[27 / 32, t('Dreh den zweiten Bruch um, bevor du malnimmst.', 'Da vuelta a la segunda fracción antes de multiplicar.', 'Turn the second fraction upside down before you multiply.'), () => (9 / 8) * (3 / 4)], [2 / 3, t('Du hast den ersten Bruch umgedreht.', 'Diste vuelta a la primera fracción.', 'You turned the first fraction upside down.'), () => (8 / 9) * (3 / 4)]] }),
        zahl(r`$\frac23\geteilt4=$`, 1 / 6, () => 2 / 12, { gekuerzt: true, zeige: r`\frac16`, tol: 0.0001, fallen: [[8 / 3, t(r`Du hast mal $4$ gerechnet. Teilst du durch $4$, muss es kleiner werden.`, r`Multiplicaste por $4$. Si divides entre $4$, tiene que salir menos.`, r`You multiplied by $4$. When you divide by $4$, it must get smaller.`), () => (2 / 3) * 4]] }),
      ],
      tipp: t('Du darfst oben und unten durch dieselbe Zahl teilen, auch über Kreuz.', 'Puedes dividir arriba y abajo entre el mismo número, también en cruz.', 'You can divide the top and the bottom by the same number, even diagonally.'),
      schritte: [
        s(t('Erste Aufgabe', 'Primer cálculo', 'First calculation'), t(r`Kürze $8$ mit $12$ und $5$ mit $15$.`, r`Simplifica $8$ con $12$ y $5$ con $15$.`, r`Simplify $8$ with $12$ and $5$ with $15$.`), r`$$\frac{8\mal5}{15\mal12}=\frac{2\mal1}{3\mal3}=\frac29$$`),
        s(t('Zweite Aufgabe', 'Segundo cálculo', 'Second calculation'), t(r`Kürze $7$ mit $14$ und $5$ mit $10$.`, r`Simplifica $7$ con $14$ y $5$ con $10$.`, r`Simplify $7$ with $14$ and $5$ with $10$.`), r`$$\frac{7\mal5}{10\mal14}=\frac{1\mal1}{2\mal2}=\frac14$$`),
        s(t('Dritte Aufgabe', 'Tercer cálculo', 'Third calculation'), r`$$\frac98\geteilt\frac34=\frac98\mal\frac43$$`, t(r`Kürze $9$ mit $3$ und $4$ mit $8$.`, r`Simplifica $9$ con $3$ y $4$ con $8$.`, r`Simplify $9$ with $3$ and $4$ with $8$.`), r`$$\frac{9\mal4}{8\mal3}=\frac{3\mal1}{2\mal1}=\frac32$$`),
        s(t('Vierte Aufgabe', 'Cuarto cálculo', 'Fourth calculation'), r`$$\frac23\geteilt4=\frac{2}{3\mal4}=\frac{2}{12}=\frac16$$`),
      ] },
    { id: 'sanduhr', niveau: 2, punkte: 4, rechner: false,
      titel: t('Die kleine Sanduhr', 'El pequeño reloj de arena', 'The little hourglass'),
      aufgabe: [t(r`Eine kleine Sanduhr läuft genau $\frac23$ Minute. Ist sie leer, dreht man sie sofort wieder um.`, r`Un pequeño reloj de arena dura justo $\frac23$ de minuto. Cuando se vacía, se le da vuelta enseguida.`, r`A small hourglass runs for exactly $\frac23$ of a minute. When it is empty, it is turned over straight away.`)],
      felder: [
        zahl(t(r`Ein Ei soll $6$ Minuten kochen. Wie oft muss die Sanduhr durchlaufen?`, r`Un huevo debe cocerse $6$ minutos. ¿Cuántas veces tiene que vaciarse el reloj?`, r`An egg needs to boil for $6$ minutes. How many times must the hourglass run through?`), 9, () => alle(1, 50, (n) => 2 * n === 3 * 6)[0], { fallen: [[4, t(r`Du hast malgenommen. Frage: Wie oft passen $\frac23$ in $6$?`, r`Multiplicaste. Pregunta: ¿cuántas veces caben $\frac23$ en $6$?`, r`You multiplied. Ask: how many times does $\frac23$ fit into $6$?`), () => (6 * 2) / 3]] }),
        zahl(t('Die Sanduhr läuft siebenmal durch. Wie viele Sekunden sind das?', 'El reloj se vacía siete veces. ¿Cuántos segundos son?', 'The hourglass runs through seven times. How many seconds is that?'), 280, () => 7 * 40, { einheit: 's', fallen: [[140, t(r`$20$ Sekunden sind erst $\frac13$ Minute.`, r`$20$ segundos son solo $\frac13$ de minuto.`, r`$20$ seconds is only $\frac13$ of a minute.`), () => 7 * 20]] }),
        zahl(t(r`Für ein Spiel läuft die Sanduhr fünfmal durch. Wie viele Minuten dauert es?`, r`Durante un juego, el reloj se vacía cinco veces. ¿Cuántos minutos dura?`, r`During a game, the hourglass runs through five times. How many minutes does it last?`), 10 / 3, () => (5 * 40) / 60, { zeige: r`3\frac13`, tol: 0.001, einheit: 'min', fallen: [[7.5, t('Du hast geteilt. Fünfmal heißt hier mal.', 'Dividiste. Cinco veces significa aquí multiplicar.', 'You divided. Five times means multiply here.'), () => 5 / (2 / 3)]] }),
      ],
      tipp: t(r`Durch $\frac23$ teilen heißt: mal $\frac32$.`, r`Dividir entre $\frac23$ significa multiplicar por $\frac32$.`, r`Dividing by $\frac23$ means multiplying by $\frac32$.`),
      schritte: [
        s(t('Das Ei', 'El huevo', 'The egg'), r`$$6\geteilt\frac23=6\mal\frac32=\frac{18}{2}=9$$`),
        s(t('In Sekunden', 'En segundos', 'In seconds'), r`$$\frac23\mal60=40$$`, r`$$7\mal40=280$$`),
        s(t('Das Spiel', 'El juego', 'The game'), r`$$5\mal\frac23=\frac{10}{3}=3\frac13$$`),
      ] },
    { id: 'zaubertrank', niveau: 2, punkte: 4, rechner: false,
      titel: t('Wachsen und schrumpfen', 'Crecer y encoger', 'Growing and shrinking'),
      aufgabe: [t(r`In einem Computerspiel ändern Tränke die Größe einer Figur. Jeder Trank nimmt die Größe mit einem Bruch mal: Rot mit $\frac54$, Blau mit $\frac23$ und Gelb mit $\frac77$.`, r`En un videojuego, unas pociones cambian la altura de un personaje. Cada poción multiplica la altura por una fracción: la roja por $\frac54$, la azul por $\frac23$ y la amarilla por $\frac77$.`, r`In a computer game, potions change the height of a character. Each potion multiplies the height by a fraction: red by $\frac54$, blue by $\frac23$ and yellow by $\frac77$.`)],
      felder: [
        wahl(t('Bei welchem Trank schrumpft die Figur?', '¿Con qué poción se encoge el personaje?', 'Which potion makes the character shrink?'), [t('Rot', 'la roja', 'red'), t('Blau', 'la azul', 'blue'), t('Gelb', 'la amarilla', 'yellow')], 1, () => [5 / 4, 2 / 3, 7 / 7].findIndex((x) => x < 1), { warum: [t(r`$\frac54$ ist größer als $1$. Die Figur wächst.`, r`$\frac54$ es mayor que $1$. El personaje crece.`, r`$\frac54$ is greater than $1$. The character grows.`), null, t(r`$\frac77$ ist genau $1$. Die Figur bleibt gleich groß.`, r`$\frac77$ es justo $1$. El personaje queda igual.`, r`$\frac77$ is exactly $1$. The character stays the same height.`)] }),
        zahl(t(r`Die Figur ist $12$ cm groß. Sie trinkt erst Rot, dann Blau. Wie groß ist sie danach?`, r`El personaje mide $12$ cm. Primero toma la poción roja y después la azul. ¿Cuánto mide al final?`, r`The character is $12$ cm tall. It drinks red first, then blue. How tall is it after that?`), 10, () => ((12 + 12 / 4) / 3) * 2, { einheit: 'cm', fallen: [[15, t('Das ist die Größe nach dem roten Trank. Blau fehlt noch.', 'Esa es la altura después de la roja. Falta la azul.', 'That is the height after the red potion. Blue is still missing.'), () => 12 + 12 / 4], [8, t('Das wäre nur der blaue Trank.', 'Eso sería solo con la poción azul.', 'That would be the blue potion only.'), () => (12 / 3) * 2]] }),
        zahl(t('Ein grüner Trank soll dasselbe bewirken wie Rot und Blau zusammen. Mit welchem Bruch nimmt er mal?', 'Una poción verde debe hacer lo mismo que la roja y la azul juntas. ¿Por qué fracción multiplica?', 'A green potion should do the same as red and blue together. Which fraction does it multiply by?'), 5 / 6, () => 10 / 12, { zeige: r`\frac56`, tol: 0.001, fallen: [[23 / 12, t('Du hast die Brüche addiert. Hier wird nacheinander malgenommen.', 'Sumaste las fracciones. Aquí se multiplica dos veces seguidas.', 'You added the fractions. Here you multiply one after the other.'), () => 5 / 4 + 2 / 3]] }),
        zahl(t('Welcher Bruch macht den blauen Trank wieder rückgängig?', '¿Qué fracción anula el efecto de la poción azul?', 'Which fraction undoes the blue potion?'), 1.5, () => 12 / 8, { zeige: r`\frac32`, fallen: [[4 / 3, t(r`Probiere mit $12$ cm: Blau macht daraus $8$ cm. Mal $\frac43$ ergibt noch nicht $12$ cm.`, r`Prueba con $12$ cm: la azul los convierte en $8$ cm. Por $\frac43$ todavía no da $12$ cm.`, r`Try it with $12$ cm: blue turns that into $8$ cm. Times $\frac43$ is not yet $12$ cm.`), () => 1 + 1 / 3]] }),
      ],
      tipp: t(r`Vergleiche jeden Bruch zuerst mit $1$.`, r`Compara primero cada fracción con $1$.`, r`Compare each fraction with $1$ first.`),
      schritte: [
        s(t('Schrumpfen', 'Encoger', 'Shrinking'), t(r`Nur $\frac23$ ist kleiner als $1$. Also Blau.`, r`Solo $\frac23$ es menor que $1$. Entonces, la azul.`, r`Only $\frac23$ is less than $1$. So it is blue.`)),
        s(t('Erst Rot, dann Blau', 'Primero roja, después azul', 'First red, then blue'), r`$$12\mal\frac54=\frac{60}{4}=15$$`, r`$$15\mal\frac23=\frac{30}{3}=10$$`),
        s(t('Beides in einem', 'Las dos en una', 'Both in one'), r`$$\frac54\mal\frac23=\frac{10}{12}=\frac56$$`),
        s(t('Rückgängig', 'Volver atrás', 'Undo it'), t(r`Der Kehrwert von $\frac23$ ist $\frac32$:`, r`La inversa de $\frac23$ es $\frac32$:`, r`The reciprocal of $\frac23$ is $\frac32$:`), r`$$\frac23\mal\frac32=\frac66=1$$`),
      ] },
    { id: 'flummi', niveau: 3, punkte: 5, rechner: false,
      titel: t('Der springende Ball', 'La pelota que rebota', 'The bouncing ball'),
      aufgabe: [t(r`Ein Ball springt nach jedem Aufprall auf $\frac23$ der Höhe zurück, die er vorher hatte. Man lässt ihn aus $81$ cm Höhe fallen.`, r`Después de cada bote, una pelota sube a $\frac23$ de la altura que tenía antes. Se la deja caer desde $81$ cm.`, r`After each bounce, a ball rises to $\frac23$ of the height it had before. It is dropped from a height of $81$ cm.`)],
      felder: [
        zahl(t('Wie hoch springt er nach dem zweiten Aufprall?', '¿A qué altura llega después del segundo bote?', 'How high does it rise after the second bounce?'), 36, () => 81 * (4 / 9), { einheit: 'cm', fallen: [[54, t('Das ist die Höhe nach dem ersten Aufprall.', 'Esa es la altura después del primer bote.', 'That is the height after the first bounce.'), () => (81 * 2) / 3], [27, t(r`Du hast zweimal $27$ abgezogen. Beim zweiten Mal zählt $\frac23$ von $54$.`, r`Restaste dos veces $27$. La segunda vez cuentan $\frac23$ de $54$.`, r`You subtracted $27$ twice. The second time it is $\frac23$ of $54$.`), () => 81 - 27 - 27]] }),
        zahl(t(r`Welcher Teil der Anfangshöhe ist das?`, r`¿Qué parte de la altura inicial es?`, r`What fraction of the starting height is that?`), 4 / 9, () => 36 / 81, { zeige: r`\frac49`, tol: 0.001, fallen: [[4 / 3, t(r`$\frac23$ von $\frac23$ heißt mal, nicht plus.`, r`$\frac23$ de $\frac23$ significa por, no más.`, r`$\frac23$ of $\frac23$ means times, not plus.`), () => 2 / 3 + 2 / 3]] }),
        zahl(t(r`Nach welchem Aufprall bleibt er zum ersten Mal unter $20$ cm?`, r`¿Después de qué bote queda por primera vez por debajo de $20$ cm?`, r`After which bounce does it stay below $20$ cm for the first time?`), 4, () => { let h = 81, n = 0; while (h >= 20) { h = (h * 2) / 3; n++; } return n; }, { fallen: [[3, t(r`Nach dem dritten Aufprall sind es noch $24$ cm.`, r`Después del tercer bote todavía son $24$ cm.`, r`After the third bounce it is still $24$ cm.`)]] }),
        zahl(t(r`Ein anderes Mal springt er nach dem ersten Aufprall $40$ cm hoch. Aus welcher Höhe fiel er?`, r`Otra vez sube a $40$ cm después del primer bote. ¿Desde qué altura cayó?`, r`Another time it rises to $40$ cm after the first bounce. From what height did it fall?`), 60, () => 40 / (2 / 3), { einheit: 'cm', fallen: [[80 / 3, t('Er muss von weiter oben gefallen sein. Rechne rückwärts.', 'Tuvo que caer desde más arriba. Calcula hacia atrás.', 'It must have fallen from higher up. Work backwards.'), () => (40 * 2) / 3]] }),
      ],
      tipp: t('Rechne Aufprall für Aufprall. Für die letzte Frage brauchst du geteilt.', 'Calcula bote por bote. Para la última pregunta hay que dividir.', 'Work bounce by bounce. For the last question you need to divide.'),
      schritte: [
        s(t('Zwei Aufpralle', 'Dos botes', 'Two bounces'), r`$$81\mal\frac23=54$$`, r`$$54\mal\frac23=36$$`),
        s(t('Der Anteil', 'La parte', 'The fraction'), r`$$\frac23\mal\frac23=\frac49$$`),
        s(t('Weiter', 'Seguir', 'Keep going'), r`$$36\mal\frac23=24$$`, r`$$24\mal\frac23=16$$`, t(r`Das sind die Höhen nach Aufprall $3$ und Aufprall $4$. Erst dann ist er unter $20$ cm.`, r`Son las alturas después del bote $3$ y del bote $4$. Solo entonces queda por debajo de $20$ cm.`, r`These are the heights after bounce $3$ and bounce $4$. Only then is it below $20$ cm.`)),
        s(t('Rückwärts', 'Hacia atrás', 'Backwards'), r`$$40\geteilt\frac23=40\mal\frac32=60$$`),
      ] },
  ],
};
