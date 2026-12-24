import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

/** Streifen aus n gleichen Feldern: k Felder in der ersten Farbe, bis g Felder in der zweiten */
const streifen = (n, k, g = k) => ({ x: [-0.02 * n, 1.02 * n], y: [-0.02 * n, 0.12 * n],
  flaechen: [{ ecken: [[0, 0], [k, 0], [k, 0.1 * n], [0, 0.1 * n]] }, ...(g > k ? [{ ecken: [[k, 0], [g, 0], [g, 0.1 * n], [k, 0.1 * n]], stil: 'sek' }] : [])],
  strecken: [{ von: [0, 0], nach: [n, 0], stil: 'achse' }, { von: [0, 0.1 * n], nach: [n, 0.1 * n], stil: 'achse' }, ...Array.from({ length: n + 1 }, (_, i) => ({ von: [i, 0], nach: [i, 0.1 * n], stil: 'achse' }))] });
/** Rechnet mit ganzen Vierundzwanzigsteln oder anderen gemeinsamen Teilen: teil(24, 3, 4) sind 3 von 4 Teilen von 24 */
const teil = (ganzes, z, n) => (ganzes / n) * z;

export default {
  id: 'mit-bruechen-rechnen', reihe: 20, bereich: 'zahlen', farbe: 'ocker', vorher: ['klasse-6/brueche-addieren', 'klasse-6/brueche-multiplizieren', 'brueche-und-dezimalzahlen'],
  slug: t('mit-bruechen-rechnen', 'operaciones-con-fracciones', 'calculating-with-fractions'),
  titel: t('Rechnen mit Brüchen und Dezimalzahlen', 'Operaciones con fracciones y decimales', 'Calculating with fractions and decimals'),
  kurz: t(
    'Die vier Rechenarten, Anteile von Anteilen, Klammern, Rechenvorteile und Rückwärtsrechnen.',
    'Las cuatro operaciones, partes de partes, paréntesis, atajos de cálculo y cálculo hacia atrás.',
    'The four operations, fractions of fractions, brackets, clever shortcuts and working backwards.',
  ),
  suche: t(
    'Brüche addieren subtrahieren multiplizieren dividieren Hauptnenner Kehrwert Kehrbruch Anteil vom Anteil gemischte Zahl kürzen Komma verschieben Klammer Punkt vor Strich Rechenvorteil Distributivgesetz',
    'sumar restar multiplicar dividir fracciones denominador común inverso fracción de una cantidad número mixto simplificar mover la coma paréntesis jerarquía de operaciones propiedad distributiva',
    'add subtract multiply divide fractions common denominator reciprocal fraction of an amount mixed number cancel decimal point brackets order of operations distributive law',
  ),
  merke: [
    { titel: t('Plus und minus: gleiche Stücke', 'Sumar y restar: partes iguales', 'Adding and subtracting: equal pieces'), text: [
      t(r`Zusammenzählen kannst du nur gleich große Stücke. Bring beide Brüche auf denselben Nenner. Danach rechnest du nur mit den Zählern.`, r`Solo puedes juntar partes del mismo tamaño. Lleva las dos fracciones al mismo denominador. Después calculas solo con los numeradores.`, r`You can only put together pieces of the same size. Give both fractions the same bottom number. Then work with the top numbers only.`),
      r`$$\frac25+\frac14=\frac{8}{20}+\frac{5}{20}=\frac{13}{20}$$`,
    ] },
    { titel: t('Mal: ein Teil von einem Teil', 'Multiplicar: una parte de una parte', 'Multiplying: a part of a part'), text: [
      t(r`„$\frac34$ **von** $\frac47$“ heißt $\frac34\mal\frac47$. Rechne Zähler mal Zähler und Nenner mal Nenner. Kürze am besten vorher.`, r`«$\frac34$ **de** $\frac47$» significa $\frac34\mal\frac47$. Multiplica numerador por numerador y denominador por denominador. Es mejor simplificar antes.`, r`“$\frac34$ **of** $\frac47$” means $\frac34\mal\frac47$. Multiply the top numbers and multiply the bottom numbers. It is best to cancel first.`),
      { figur: streifen(14, 6, 8), alt: t('Streifen aus 14 Feldern. 8 Felder sind gefärbt, das sind vier Siebtel. Die ersten 6 davon haben eine andere Farbe als die übrigen 2.', 'Tira de 14 casillas. Hay 8 coloreadas, es decir, cuatro séptimos. Las primeras 6 tienen otro color que las 2 restantes.', 'Strip of 14 boxes. 8 boxes are shaded, which is four sevenths. The first 6 of them have a different colour from the other 2.') },
      t(r`$8$ von $14$ Feldern sind $\frac47$. Drei Viertel davon sind $6$ Felder, also $6$ von $14$:`, r`$8$ de $14$ casillas son $\frac47$. Tres cuartos de ellas son $6$ casillas, es decir, $6$ de $14$:`, r`$8$ of the $14$ boxes are $\frac47$. Three quarters of them is $6$ boxes, so $6$ out of $14$:`),
      r`$$\frac34\mal\frac47=\frac{6}{14}=\frac37$$`,
    ] },
    { titel: t('Geteilt: Wie oft passt es hinein?', 'Dividir: ¿cuántas veces cabe?', 'Dividing: how many times does it fit?'), text: [
      t(r`$\frac34\geteilt\frac18$ fragt: Wie viele Achtel stecken in $\frac34$? Es sind $6$. So rechnest du es: **mal dem Kehrwert**. Beim Kehrwert tauschen Zähler und Nenner den Platz.`, r`$\frac34\geteilt\frac18$ pregunta: ¿cuántos octavos hay en $\frac34$? Son $6$. Así se calcula: **multiplica por el inverso**. En el inverso, numerador y denominador cambian de lugar.`, r`$\frac34\geteilt\frac18$ asks: how many eighths are there in $\frac34$? There are $6$. To work it out, **multiply by the reciprocal**. In the reciprocal, the top and bottom numbers swap places.`),
      { figur: streifen(8, 6), alt: t('Streifen aus 8 gleichen Feldern. 6 Felder sind gefärbt, das sind drei Viertel.', 'Tira de 8 casillas iguales. Hay 6 coloreadas, es decir, tres cuartos.', 'Strip of 8 equal boxes. 6 boxes are shaded, which is three quarters.') },
      r`$$\frac34\geteilt\frac18=\frac34\mal\frac81=6$$`,
      t(r`Gemischte Zahlen schreibst du vor dem Malnehmen oder Teilen als Bruch: $2\frac14$ ist $2+\frac14=\frac94$.`, r`Antes de multiplicar o dividir, escribe los números mixtos como fracción: $2\frac14$ es $2+\frac14=\frac94$.`, r`Before you multiply or divide, write mixed numbers as fractions: $2\frac14$ is $2+\frac14=\frac94$.`),
    ] },
    { titel: t('Mit dem Komma', 'Con la coma decimal', 'With the decimal point'), text: [
      t(r`**Plus, minus:** Schreib Komma unter Komma. **Mal:** Rechne ohne Komma. Zähle dann alle Nachkommastellen zusammen: $0.7\mal0.06$ hat $1+2=3$ Stellen, also $0.042$.`, r`**Sumar, restar:** escribe coma debajo de coma. **Multiplicar:** calcula sin coma. Luego cuenta todas las cifras decimales juntas: $0.7\mal0.06$ tiene $1+2=3$ cifras, así que da $0.042$.`, r`**Adding, subtracting:** line up the decimal points. **Multiplying:** work without the points. Then count all the decimal places together: $0.7\mal0.06$ has $1+2=3$ places, so it is $0.042$.`),
      t(r`**Geteilt:** Mach die hintere Zahl ganz. Dafür wandert das Komma in jeder Zahl gleich viele Stellen nach rechts: $2.4\geteilt0.08=240\geteilt8=30$.`, r`**Dividir:** convierte el segundo número en entero. Para eso, la coma avanza en cada número los mismos lugares a la derecha: $2.4\geteilt0.08=240\geteilt8=30$.`, r`**Dividing:** make the second number whole. To do this, the point moves the same number of places to the right in each number: $2.4\geteilt0.08=240\geteilt8=30$.`),
    ] },
    { titel: t('Größer oder kleiner?', '¿Mayor o menor?', 'Bigger or smaller?'), text: [
      t(r`Nimm eine positive Zahl. Rechnest du mal eine Zahl zwischen $0$ und $1$, wird sie **kleiner**. Teilst du durch eine Zahl zwischen $0$ und $1$, wird sie **größer**. Bei Zahlen über $1$ ist es umgekehrt.`, r`Toma un número positivo. Si multiplicas por un número entre $0$ y $1$, se hace **menor**. Si divides entre un número entre $0$ y $1$, se hace **mayor**. Con números mayores que $1$ es al revés.`, r`Take a positive number. If you multiply it by a number between $0$ and $1$, it gets **smaller**. If you divide it by a number between $0$ and $1$, it gets **bigger**. With numbers above $1$ it is the other way round.`),
    ] },
    { titel: t('Reihenfolge, Vorteile und rückwärts', 'Orden, atajos y hacia atrás', 'Order, shortcuts and backwards'), text: [
      t(r`Klammern haben Vorrang. Danach kommen mal und geteilt an die Reihe, plus und minus warten bis zum Schluss. Kommen Brüche und Dezimalzahlen zusammen vor, schreib alles in **einer** Art.`, r`Los paréntesis tienen prioridad. Después toca multiplicar y dividir; sumar y restar esperan hasta el final. Si hay fracciones y decimales juntos, escríbelo todo de **una** sola forma.`, r`Brackets have priority. Multiplying and dividing come next, and adding and subtracting wait until the end. If fractions and decimals are mixed, write everything in **one** form.`),
      t(r`Kommt derselbe Faktor zweimal vor, nimm ihn nur einmal:`, r`Si el mismo factor aparece dos veces, úsalo una sola vez:`, r`If the same factor appears twice, use it only once:`),
      r`$$\frac{7}{12}\mal5+\frac{7}{12}\mal7=\frac{7}{12}\mal12=7$$`,
      t(r`Ist der Anfang gesucht, geh rückwärts und benutze die Gegenrechnung. $\frac35$ einer Zahl sind $12$? Dann ist die Zahl $12\geteilt\frac35=20$.`, r`Si buscas el inicio, ve hacia atrás y usa la operación contraria. ¿$\frac35$ de un número son $12$? Entonces el número es $12\geteilt\frac35=20$.`, r`If you are looking for the start, go backwards and use the opposite operation. $\frac35$ of a number is $12$? Then the number is $12\geteilt\frac35=20$.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Berechne $1\frac23\mal0.6+\frac14\geteilt2$.`, r`Calcula $1\frac23\mal0.6+\frac14\geteilt2$.`, r`Work out $1\frac23\mal0.6+\frac14\geteilt2$.`)],
    schritte: [
      s(t('Alles als Bruch', 'Todo como fracción', 'Everything as a fraction'), r`$$1+\frac23=\frac53\qquad 0.6=\frac35$$`),
      s(t('Zuerst mal', 'Primero multiplicar', 'Multiply first'), t(r`Die $5$ und die $3$ kürzen sich weg:`, r`El $5$ y el $3$ se eliminan:`, r`The $5$ and the $3$ cancel:`), r`$$\frac53\mal\frac35=1$$`),
      s(t('Dann geteilt', 'Luego dividir', 'Then divide'), r`$$\frac14\geteilt2=\frac14\mal\frac12=\frac18$$`),
      s(t('Zuletzt plus', 'Al final sumar', 'Add last'), r`$$1+\frac18=1.125$$`),
    ],
    antwort: t(r`Das Ergebnis ist $1\frac18$ oder $1.125$.`, r`El resultado es $1\frac18$ o $1.125$.`, r`The result is $1\frac18$ or $1.125$.`),
  },
  fehler: [
    { titel: t('Nenner addiert', 'Sumar los denominadores', 'Adding the bottom numbers'), text: [t(r`$\frac12+\frac14$ ist nicht $\frac26$. Das wäre ja weniger als $\frac12$. Richtig ist $\frac24+\frac14=\frac34$.`, r`$\frac12+\frac14$ no es $\frac26$. Eso sería menos que $\frac12$. Lo correcto es $\frac24+\frac14=\frac34$.`, r`$\frac12+\frac14$ is not $\frac26$. That would be less than $\frac12$. The correct answer is $\frac24+\frac14=\frac34$.`)] },
    { titel: t('Den falschen Bruch umgedreht', 'Invertir la fracción equivocada', 'Flipping the wrong fraction'), text: [t(r`Beim Teilen drehst du nur den **zweiten** Bruch um: $\frac29\geteilt\frac13=\frac29\mal\frac31=\frac23$.`, r`Al dividir, inviertes solo la **segunda** fracción: $\frac29\geteilt\frac13=\frac29\mal\frac31=\frac23$.`, r`When dividing, flip only the **second** fraction: $\frac29\geteilt\frac13=\frac29\mal\frac31=\frac23$.`)] },
    { titel: t('Stellen falsch gezählt', 'Contar mal las cifras', 'Counting the places wrongly'), text: [t(r`$0.2\mal0.4$ ist nicht $0.8$, sondern $0.08$. Zehntel mal Zehntel sind Hundertstel.`, r`$0.2\mal0.4$ no es $0.8$, sino $0.08$. Décimas por décimas dan centésimas.`, r`$0.2\mal0.4$ is not $0.8$ but $0.08$. Tenths times tenths are hundredths.`)] },
  ],
  aufgaben: [
    { id: 'farbe', niveau: 1, punkte: 5, rechner: false,
      titel: t('Hellblau mischen', 'Mezclar celeste', 'Mixing light blue'),
      aufgabe: [t(r`Romy mischt $\frac34$ Liter weiße Farbe mit $\frac16$ Liter blauer Farbe.`, r`Romy mezcla $\frac34$ de litro de pintura blanca con $\frac16$ de litro de pintura azul.`, r`Romy mixes $\frac34$ litre of white paint with $\frac16$ litre of blue paint.`)],
      felder: [
        zahl(t('Wie viel Farbe ist es zusammen?', '¿Cuánta pintura hay en total?', 'How much paint is there altogether?'), 11 / 12, () => (teil(24, 3, 4) + teil(24, 1, 6)) / 24, { einheit: t('Liter', 'litros', 'litres'), zeige: r`\frac{11}{12}`, tol: 0.001, fallen: [[0.4, t(r`Du hast Zähler und Nenner einzeln addiert. Zusammen muss es mehr als $\frac34$ sein.`, r`Sumaste por separado los numeradores y los denominadores. En total debe ser más que $\frac34$.`, r`You added the top numbers and the bottom numbers separately. The total must be more than $\frac34$.`), () => (3 + 1) / (4 + 6)]] }),
        zahl(t('Wie viel mehr Weiß als Blau ist es?', '¿Cuánto más blanco que azul hay?', 'How much more white than blue is there?'), 7 / 12, () => (teil(24, 3, 4) - teil(24, 1, 6)) / 24, { einheit: t('Liter', 'litros', 'litres'), zeige: r`\frac{7}{12}`, tol: 0.001, fallen: [[11 / 12, t('Das ist die Summe. Gefragt ist der Unterschied.', 'Esa es la suma. Se pide la diferencia.', 'That is the sum. The question asks for the difference.'), () => 3 / 4 + 1 / 6]] }),
        zahl(t(r`Romy füllt alles in Gläser mit je $\frac16$ Liter. Wie viele Gläser werden ganz voll?`, r`Romy reparte todo en frascos de $\frac16$ de litro. ¿Cuántos frascos quedan llenos del todo?`, r`Romy pours everything into jars that hold $\frac16$ litre each. How many jars are completely full?`), 5, () => { let rest = 22, n = 0; while (rest >= 4) { rest -= 4; n++; } return n; }, { fallen: [[6, t('Das letzte Glas wird nur halb voll.', 'El último frasco queda a la mitad.', 'The last jar is only half full.'), () => Math.ceil(11 / 12 / (1 / 6) - 1e-9)], [5.5, t(r`Die Rechnung stimmt. Gefragt sind aber nur die vollen Gläser.`, r`El cálculo es correcto. Pero se piden solo los frascos llenos.`, r`The calculation is right. But the question asks only for full jars.`), () => (11 / 12) * 6]] }),
      ],
      tipp: t(r`Ein gemeinsamer Nenner für $4$ und $6$ ist $12$.`, r`Un denominador común para $4$ y $6$ es $12$.`, r`A common bottom number for $4$ and $6$ is $12$.`),
      schritte: [
        s(t('Gleicher Nenner', 'Mismo denominador', 'Same bottom number'), r`$$\frac34=\frac{9}{12}\qquad\frac16=\frac{2}{12}$$`),
        s(t('Summe', 'Suma', 'Sum'), r`$$\frac{9}{12}+\frac{2}{12}=\frac{11}{12}$$`),
        s(t('Unterschied', 'Diferencia', 'Difference'), r`$$\frac{9}{12}-\frac{2}{12}=\frac{7}{12}$$`),
        s(t('Gläser', 'Frascos', 'Jars'), r`$$\frac{11}{12}\geteilt\frac16=\frac{11}{12}\mal\frac61=\frac{11}{2}$$`, t(r`$\frac{11}{2}$ sind $5\frac12$. Also werden $5$ Gläser voll und eines halb.`, r`$\frac{11}{2}$ son $5\frac12$. Entonces se llenan $5$ frascos y uno queda a la mitad.`, r`$\frac{11}{2}$ is $5\frac12$. So $5$ jars are full and one is half full.`)),
      ] },
    { id: 'stoff', niveau: 1, punkte: 5, rechner: false,
      titel: t('Stoff für das Theater', 'Tela para el teatro', 'Fabric for the play'),
      aufgabe: [t('Die Theatergruppe näht Kostüme. Rechne ohne Taschenrechner und überschlage zuerst.', 'El grupo de teatro cose disfraces. Calcula sin calculadora y haz primero una estimación.', 'The drama club is sewing costumes. Work without a calculator and make an estimate first.')],
      felder: [
        zahl(t(r`Von einer $3$ m langen Bahn werden $0.85$ m abgeschnitten. Wie lang ist der Rest?`, r`De una tela de $3$ m de largo se cortan $0.85$ m. ¿Cuánto mide el resto?`, r`$0.85$ m is cut off a $3$ m length of fabric. How long is the rest?`), 2.15, () => (300 - 85) / 100, { einheit: 'm', fallen: [[2.25, t(r`Von $0.85$ bis $1$ fehlen nur $0.15$.`, r`De $0.85$ a $1$ solo faltan $0.15$.`, r`From $0.85$ to $1$ only $0.15$ is missing.`), () => 3 - 0.75]] }),
        zahl(t(r`Ein Tuch ist $1.2$ m lang und $0.4$ m breit. Wie groß ist seine Fläche?`, r`Un paño mide $1.2$ m de largo y $0.4$ m de ancho. ¿Cuál es su área?`, r`A cloth is $1.2$ m long and $0.4$ m wide. What is its area?`), 0.48, () => (120 * 40) / 10000, { einheit: 'm²', fallen: [[4.8, t('Zusammen gibt es zwei Nachkommastellen, nicht eine.', 'En total hay dos cifras decimales, no una.', 'There are two decimal places altogether, not one.'), () => 12 * 0.4], [1.6, t('Du hast addiert. Für die Fläche brauchst du mal.', 'Sumaste. Para el área hay que multiplicar.', 'You added. For the area you need to multiply.'), () => 1.2 + 0.4]] }),
        zahl(t(r`Ein Band ist $4.2$ m lang. Wie viele Stücke von $0.06$ m kann man daraus schneiden?`, r`Una cinta mide $4.2$ m. ¿Cuántos trozos de $0.06$ m se pueden cortar?`, r`A ribbon is $4.2$ m long. How many pieces of $0.06$ m can be cut from it?`), 70, () => 420 / 6, { fallen: [[7, t(r`Verschiebe das Komma bei **beiden** Zahlen um zwei Stellen: $420\geteilt6$.`, r`Mueve la coma dos lugares en los **dos** números: $420\geteilt6$.`, r`Move the point two places in **both** numbers: $420\geteilt6$.`), () => 42 / 6]] }),
      ],
      tipp: t('Rechne in Zentimetern, wenn dir das Komma Mühe macht.', 'Calcula en centímetros si la coma te da problemas.', 'Work in centimetres if the decimal point gives you trouble.'),
      schritte: [
        s(t('Minus', 'Restar', 'Subtract'), r`$$3.00-0.85=2.15$$`),
        s(t('Mal', 'Multiplicar', 'Multiply'), t(r`$12\mal4=48$. Zwei Nachkommastellen:`, r`$12\mal4=48$. Dos cifras decimales:`, r`$12\mal4=48$. Two decimal places:`), r`$$1.2\mal0.4=0.48$$`),
        s(t('Geteilt', 'Dividir', 'Divide'), r`$$4.2\geteilt0.06=420\geteilt6=70$$`),
      ] },
    { id: 'playlist', niveau: 2, punkte: 5, rechner: false,
      titel: t('Musik für die Feier', 'Música para la fiesta', 'Music for the party'),
      aufgabe: [t(r`Auf einer Playlist sind $90$ Lieder. $\frac23$ davon sind Tanzmusik. Von der Tanzmusik ist $\frac14$ auf Spanisch. Von den **übrigen** Liedern, die keine Tanzmusik sind, sind $\frac35$ langsam.`, r`Una lista de reproducción tiene $90$ canciones. $\frac23$ son para bailar. De las canciones para bailar, $\frac14$ está en español. De las **otras** canciones, las que no son para bailar, $\frac35$ son lentas.`, r`A playlist has $90$ songs. $\frac23$ of them are dance music. $\frac14$ of the dance music is in Spanish. Of the **other** songs, which are not dance music, $\frac35$ are slow.`)],
      felder: [
        zahl(t('Wie viele Lieder sind keine Tanzmusik?', '¿Cuántas canciones no son para bailar?', 'How many songs are not dance music?'), 30, () => 90 - teil(90, 2, 3), { fallen: [[60, t('So viele Lieder sind Tanzmusik.', 'Esas son las canciones para bailar.', 'That is how many songs are dance music.'), () => (90 / 3) * 2]] }),
        zahl(t('Wie viele Tanzlieder sind nicht auf Spanisch?', '¿Cuántas canciones para bailar no están en español?', 'How many dance songs are not in Spanish?'), 45, () => teil(teil(90, 2, 3), 3, 4), { fallen: [[15, t('So viele Tanzlieder sind auf Spanisch.', 'Esas son las que están en español.', 'That is how many dance songs are in Spanish.'), () => 60 / 4], [67.5, t(r`Das sind $\frac34$ von allen Liedern. Gemeint sind $\frac34$ von der Tanzmusik.`, r`Eso es $\frac34$ de todas las canciones. Se trata de $\frac34$ de las canciones para bailar.`, r`That is $\frac34$ of all the songs. What is meant is $\frac34$ of the dance music.`), () => (90 * 3) / 4]] }),
        zahl(t('Welcher Anteil aller Lieder ist langsam und keine Tanzmusik?', '¿Qué fracción de todas las canciones es lenta y no es para bailar?', 'What fraction of all the songs is slow and not dance music?'), 0.2, () => teil(90 - teil(90, 2, 3), 3, 5) / 90, { zeige: r`\frac15`, fallen: [[0.4, t(r`Du hast $\frac35$ von der Tanzmusik genommen. Der Rest ist nur $\frac13$.`, r`Tomaste $\frac35$ de las canciones para bailar. El resto es solo $\frac13$.`, r`You took $\frac35$ of the dance music. The rest is only $\frac13$.`), () => (2 / 3) * (3 / 5)], [0.6, t(r`$\frac35$ gilt nur für die übrigen Lieder.`, r`$\frac35$ vale solo para las otras canciones.`, r`$\frac35$ is only for the other songs.`), () => 3 / 5]] }),
        wahl(t('Wovon gibt es mehr?', '¿De cuáles hay más?', 'Which are there more of?'), [t('Tanzlieder auf Spanisch', 'canciones para bailar en español', 'dance songs in Spanish'), t('langsame Lieder, die keine Tanzmusik sind', 'canciones lentas que no son para bailar', 'slow songs that are not dance music'), t('gleich viele', 'hay igual cantidad', 'the same number of each')], 1, () => { const a = teil(60, 1, 4), b = teil(30, 3, 5); return a > b ? 0 : b > a ? 1 : 2; }, { warum: [t(r`Es sind $15$. Rechne auch $\frac35$ von $30$ aus.`, r`Son $15$. Calcula también $\frac35$ de $30$.`, r`There are $15$. Work out $\frac35$ of $30$ as well.`), null, t(r`Vergleiche $\frac14$ von $60$ mit $\frac35$ von $30$.`, r`Compara $\frac14$ de $60$ con $\frac35$ de $30$.`, r`Compare $\frac14$ of $60$ with $\frac35$ of $30$.`)] }),
      ],
      tipp: t(r`Zeichne einen Streifen und teile ihn in Drittel.`, r`Dibuja una tira y divídela en tercios.`, r`Draw a strip and split it into thirds.`),
      schritte: [
        s(t('In zwei Gruppen teilen', 'Separar en dos grupos', 'Split into two groups'), t(r`Tanzmusik: $\frac23\mal90=60$. Keine Tanzmusik: $90-60=30$.`, r`Para bailar: $\frac23\mal90=60$. No son para bailar: $90-60=30$.`, r`Dance music: $\frac23\mal90=60$. Not dance music: $90-60=30$.`)),
        s(t('Nicht auf Spanisch', 'No están en español', 'Not in Spanish'), t(r`Ein Viertel der Tanzmusik ist auf Spanisch, also sind es drei Viertel nicht:`, r`Un cuarto de las canciones para bailar está en español; entonces, tres cuartos no:`, r`One quarter of the dance music is in Spanish, so three quarters is not:`), r`$$\frac34\mal60=45$$`),
        s(t('Anteil vom Anteil', 'Parte de una parte', 'Part of a part'), t(r`Keine Tanzmusik: $1-\frac23=\frac13$. Davon $\frac35$:`, r`No son para bailar: $1-\frac23=\frac13$. De eso, $\frac35$:`, r`Not dance music: $1-\frac23=\frac13$. And $\frac35$ of that:`), r`$$\frac35\mal\frac13=\frac{3}{15}=\frac15$$`),
        s(t('Vergleichen', 'Comparar', 'Compare'), t(r`Tanzlieder auf Spanisch: $\frac14\mal60=15$. Langsame Lieder, die keine Tanzmusik sind: $\frac35\mal30=18$. Das sind mehr.`, r`Para bailar y en español: $\frac14\mal60=15$. Lentas que no son para bailar: $\frac35\mal30=18$. Son más.`, r`Dance songs in Spanish: $\frac14\mal60=15$. Slow songs that are not dance music: $\frac35\mal30=18$. That is more.`)),
      ] },
    { id: 'klammern', niveau: 2, punkte: 5, rechner: false,
      titel: t('Gleiche Zahlen, andere Klammern', 'Mismos números, otros paréntesis', 'Same numbers, different brackets'),
      aufgabe: [t('Achte auf die Reihenfolge. Bei den letzten zwei hilft ein Trick.', 'Fíjate en el orden. En los dos últimos ayuda un truco.', 'Watch the order. A trick helps with the last two.')],
      felder: [
        zahl(r`$\frac56\geteilt\frac12-\frac13=$`, 4 / 3, () => (10 - 2) / 6, { zeige: r`\frac43`, tol: 0.004, fallen: [[5, t('Geteilt kommt vor minus.', 'La división va antes que la resta.', 'Dividing comes before subtracting.'), () => 5 / 6 / (1 / 2 - 1 / 3)], [1 / 12, t(r`Teilen durch $\frac12$ heißt mal $2$, nicht mal $\frac12$.`, r`Dividir entre $\frac12$ es multiplicar por $2$, no por $\frac12$.`, r`Dividing by $\frac12$ means multiplying by $2$, not by $\frac12$.`), () => (5 / 6) * (1 / 2) - 1 / 3]] }),
        zahl(r`$\frac56\geteilt\left(\frac12-\frac13\right)=$`, 5, () => 5 / (3 - 2), { fallen: [[4 / 3, t('Diesmal kommt zuerst die Klammer.', 'Esta vez va primero el paréntesis.', 'This time the bracket comes first.'), () => 5 / 6 / (1 / 2) - 1 / 3], [5 / 36, t(r`Teilen durch $\frac16$ heißt mal $6$, nicht mal $\frac16$.`, r`Dividir entre $\frac16$ es multiplicar por $6$, no por $\frac16$.`, r`Dividing by $\frac16$ means multiplying by $6$, not by $\frac16$.`), () => (5 / 6) * (1 / 6)]] }),
        zahl(r`$\frac{4}{15}\mal17-\frac{4}{15}\mal2=$`, 4, () => (4 * 17 - 4 * 2) / 15, { fallen: [[0, t(r`$\frac{4}{15}$ hebt sich nicht auf. Es kommt einmal vor die Klammer.`, r`$\frac{4}{15}$ no se anula. Se escribe una vez delante del paréntesis.`, r`$\frac{4}{15}$ does not cancel out. It goes in front of the bracket once.`), () => (4 / 15 - 4 / 15) * 15]] }),
        zahl(r`$6\mal\left(4+\frac{11}{12}\right)=$`, 29.5, () => (6 * 59) / 12, { zeige: '29.5', fallen: [[24 + 11 / 12, t(r`Du hast nur die $4$ mit $6$ malgenommen. Der Bruch braucht das auch.`, r`Solo multiplicaste el $4$ por $6$. La fracción también lo necesita.`, r`You only multiplied the $4$ by $6$. The fraction needs it too.`), () => 6 * 4 + 11 / 12]] }),
      ],
      tipp: t(r`$4+\frac{11}{12}$ ist fast $5$. Wie viel fehlt?`, r`$4+\frac{11}{12}$ es casi $5$. ¿Cuánto falta?`, r`$4+\frac{11}{12}$ is almost $5$. How much is missing?`),
      schritte: [
        s(t('Ohne Klammer', 'Sin paréntesis', 'Without a bracket'), r`$$\frac56\geteilt\frac12=\frac56\mal\frac21=\frac{10}{6}=\frac53$$`, r`$$\frac53-\frac13=\frac43$$`),
        s(t('Mit Klammer', 'Con paréntesis', 'With a bracket'), r`$$\frac12-\frac13=\frac36-\frac26=\frac16$$`, r`$$\frac56\geteilt\frac16=\frac56\mal\frac61=5$$`),
        s(t('Gemeinsamer Faktor', 'Factor común', 'Common factor'), r`$$\frac{4}{15}\mal(17-2)=\frac{4}{15}\mal15=4$$`),
        s(t('Fast fünf', 'Casi cinco', 'Almost five'), r`$$\begin{aligned}6\mal\left(5-\frac{1}{12}\right)&=30-\frac{6}{12}\\&=29.5\end{aligned}$$`),
      ] },
    { id: 'maschine', niveau: 2, punkte: 4, rechner: false,
      titel: t('Die Zahlenmaschine', 'La máquina de números', 'The number machine'),
      aufgabe: [t(r`Du gibst eine Zahl ein. Die Maschine rechnet mit $\frac25$ und gibt das Ergebnis aus. Mit einem Schalter stellst du „mal“ oder „geteilt“ ein.`, r`Introduces un número. La máquina opera con $\frac25$ y muestra el resultado. Con un botón eliges «por» o «entre».`, r`You enter a number. The machine calculates with $\frac25$ and shows the result. A switch lets you choose “times” or “divided by”.`)],
      felder: [
        zahl(t(r`Schalter auf „geteilt“, Eingabe $8$. Was kommt heraus?`, r`Botón en «entre» y número $8$. ¿Qué sale?`, r`Switch on “divided by”, input $8$. What comes out?`), 20, (m) => m.nullstellen((x) => x * 0.4 - 8, 0, 40)[0], { fallen: [[3.2, t('Das ist das Ergebnis für „mal“.', 'Ese es el resultado de «por».', 'That is the result for “times”.'), () => 8 * 0.4]] }),
        zahl(t(r`Schalter auf „mal“. Heraus kommt $3.2$. Was war die Eingabe?`, r`Botón en «por». Sale $3.2$. ¿Qué número se introdujo?`, r`Switch on “times”. The output is $3.2$. What was the input?`), 8, (m) => m.nullstellen((x) => x * 0.4 - 3.2, 0, 40)[0], { fallen: [[1.28, t('Du musst rückwärts rechnen, also teilen.', 'Hay que calcular hacia atrás, es decir, dividir.', 'You have to work backwards, so divide.'), () => 3.2 * 0.4]] }),
        wahl(t(r`Die Eingabe ist positiv. Welcher Schalter macht die Zahl größer?`, r`El número introducido es positivo. ¿Qué botón lo hace mayor?`, r`The input is positive. Which switch makes the number bigger?`), [t('„mal“', '«por»', '“times”'), t('„geteilt“', '«entre»', '“divided by”'), t('beide', 'los dos', 'both')], 1, () => { const x = [0.2, 1, 8, 50], mal = x.every((a) => a * 0.4 > a), durch = x.every((a) => a / 0.4 > a); return mal && durch ? 2 : durch ? 1 : 0; }, { warum: [t(r`$\frac25$ von einer Zahl ist weniger als die ganze Zahl.`, r`$\frac25$ de un número es menos que el número entero.`, r`$\frac25$ of a number is less than the whole number.`), null, t(r`Probiere es mit $8$ aus.`, r`Pruébalo con $8$.`, r`Try it with $8$.`)] }),
        wahl(t(r`Welche Rechnung macht dasselbe wie „geteilt durch $\frac25$“?`, r`¿Qué operación hace lo mismo que «entre $\frac25$»?`, r`Which calculation does the same as “divided by $\frac25$”?`), [t('mal 5, dann geteilt durch 2', 'por 5 y luego entre 2', 'times 5, then divided by 2'), t('mal 2, dann geteilt durch 5', 'por 2 y luego entre 5', 'times 2, then divided by 5'), t('minus drei Fünftel der Zahl', 'menos tres quintos del número', 'minus three fifths of the number')], 0, () => [(x) => (x * 5) / 2, (x) => (x * 2) / 5, (x) => x - (3 * x) / 5].findIndex((f) => [1, 6, 10].every((x) => Math.abs(f(x) - x / 0.4) < 1e-9)), { warum: [null, t(r`Das ist mal $\frac25$.`, r`Eso es por $\frac25$.`, r`That is times $\frac25$.`), t(r`Dann bleiben $\frac25$ übrig. Das ist mal $\frac25$.`, r`Entonces quedan $\frac25$. Eso es por $\frac25$.`, r`Then $\frac25$ is left. That is times $\frac25$.`)] }),
      ],
      tipp: t('Der Kehrwert von zwei Fünfteln ist fünf Halbe.', 'El inverso de dos quintos es cinco medios.', 'The reciprocal of two fifths is five halves.'),
      schritte: [
        s(t('Geteilt', 'Dividir', 'Divide'), r`$$8\geteilt\frac25=8\mal\frac52=20$$`),
        s(t('Rückwärts', 'Hacia atrás', 'Backwards'), r`$$3.2\geteilt\frac25=3.2\mal\frac52=8$$`),
        s(t('Vergleichen', 'Comparar', 'Compare'), t(r`Aus $8$ wird mit „mal“ $3.2$ und mit „geteilt“ $20$. Teilen durch eine Zahl zwischen $0$ und $1$ macht größer. Es ist dasselbe wie mal $\frac52$, also mal $5$ und geteilt durch $2$.`, r`Con «por», $8$ pasa a $3.2$; con «entre», a $20$. Dividir entre un número que está entre $0$ y $1$ da un resultado mayor. Es lo mismo que por $\frac52$, es decir, por $5$ y entre $2$.`, r`With “times”, $8$ becomes $3.2$; with “divided by”, it becomes $20$. Dividing by a number between $0$ and $1$ makes it bigger. It is the same as times $\frac52$, so times $5$ and divided by $2$.`)),
      ] },
    { id: 'wanderung', niveau: 3, punkte: 5, rechner: false,
      titel: t('Wie weit ist es noch?', '¿Cuánto falta?', 'How much further is it?'),
      aufgabe: [t(r`Eine Gruppe wandert zu einem Wasserfall. Nach $7.5$ km hat sie $\frac59$ des Weges geschafft. Danach geht sie $4.5$ km in jeder Stunde.`, r`Un grupo camina hacia una cascada. Después de $7.5$ km ya recorrió $\frac59$ del camino. Luego avanza $4.5$ km cada hora.`, r`A group is hiking to a waterfall. After $7.5$ km they have done $\frac59$ of the way. After that they walk $4.5$ km every hour.`)],
      felder: [
        zahl(t('Wie lang ist der ganze Weg?', '¿Cuánto mide todo el camino?', 'How long is the whole way?'), 13.5, (m) => m.nullstellen((x) => (x / 9) * 5 - 7.5, 0, 40)[0], { einheit: 'km', fallen: [[(7.5 * 5) / 9, t(r`Das ist $\frac59$ von $7.5$ km. Aber $7.5$ km sind schon der Teil.`, r`Eso es $\frac59$ de $7.5$ km. Pero $7.5$ km ya son la parte.`, r`That is $\frac59$ of $7.5$ km. But $7.5$ km is already the part.`), () => (7.5 / 9) * 5]] }),
        zahl(t('Wie viele Kilometer fehlen noch?', '¿Cuántos kilómetros faltan?', 'How many kilometres are left?'), 6, () => (7.5 / 5) * 4, { einheit: 'km', fallen: [[10 / 3, t(r`Du hast $\frac49$ von $7.5$ km gerechnet. Nimm $\frac49$ vom ganzen Weg.`, r`Calculaste $\frac49$ de $7.5$ km. Toma $\frac49$ de todo el camino.`, r`You worked out $\frac49$ of $7.5$ km. Take $\frac49$ of the whole way.`), () => (7.5 * 4) / 9]] }),
        zahl(t('Wie viele Minuten braucht die Gruppe dafür?', '¿Cuántos minutos necesita el grupo para eso?', 'How many minutes will that take the group?'), 80, () => 6 / (4.5 / 60), { einheit: 'min', fallen: [[45, t(r`Du hast $4.5\geteilt6$ gerechnet. Frag: Wie oft passen $4.5$ km in $6$ km?`, r`Calculaste $4.5\geteilt6$. Pregúntate: ¿cuántas veces caben $4.5$ km en $6$ km?`, r`You worked out $4.5\geteilt6$. Ask: how many times does $4.5$ km fit into $6$ km?`), () => (4.5 / 6) * 60]] }),
      ],
      tipp: t(r`Fünf Neuntel sind $7.5$ km. Wie lang ist dann ein Neuntel?`, r`Cinco novenos son $7.5$ km. ¿Cuánto es entonces un noveno?`, r`Five ninths is $7.5$ km. So how long is one ninth?`),
      schritte: [
        s(t('Ein Neuntel', 'Un noveno', 'One ninth'), r`$$7.5\geteilt5=1.5$$`),
        s(t('Der ganze Weg', 'Todo el camino', 'The whole way'), r`$$1.5\mal9=13.5$$`, t(r`Oder kurz: $7.5\geteilt\frac59=13.5$.`, r`O más corto: $7.5\geteilt\frac59=13.5$.`, r`Or in short: $7.5\geteilt\frac59=13.5$.`)),
        s(t('Der Rest', 'El resto', 'The rest'), r`$$13.5-7.5=6$$`),
        s(t('Die Zeit', 'El tiempo', 'The time'), r`$$6\geteilt4.5=\frac{60}{45}=\frac43$$`, t(r`$\frac43$ Stunden sind $\frac43\mal60=80$ Minuten.`, r`$\frac43$ de hora son $\frac43\mal60=80$ minutos.`, r`$\frac43$ hours is $\frac43\mal60=80$ minutes.`)),
      ] },
  ],
};
