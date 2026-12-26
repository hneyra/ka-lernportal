import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const alle = (a, b, p) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);
/** Zahlen stellengerecht untereinander; die letzte Zeile steht unter dem Strich. Zeichen und Ziffern je Spalte: unter('4586', '+1937', '6523') */
const unter = (...zeilen) => { const n = Math.max(...zeilen.map((z) => z.replace(/^[+-]/, '').length)); const z = zeilen.map((q) => { const v = /^[+-]/.test(q) ? q[0] : ''; return [v, ...q.slice(v.length).padStart(n).split('').map((x) => x.trim())].join('&'); }); return `$$\\begin{array}{${'r'.repeat(n + 1)}}${z.slice(0, -1).join('\\\\')}\\\\\\hline ${z.at(-1)}\\end{array}$$`; };

export default {
  id: 'schriftlich-rechnen', reihe: 30, bereich: 'rechnen', farbe: 'gruen', vorher: ['grosse-zahlen', 'klasse-4/schriftlich-addieren-und-subtrahieren', 'klasse-4/schriftlich-multiplizieren', 'klasse-4/schriftlich-dividieren'],
  slug: t('schriftlich-rechnen', 'calculo-escrito', 'written-methods'),
  titel: t('Überschlagen und schriftlich rechnen', 'Estimar y calcular por escrito', 'Estimating and written calculation'),
  kurz: t(
    'Zuerst schätzen, dann untereinander addieren, subtrahieren, malnehmen und teilen, auch mit Rest.',
    'Primero estimar y después sumar, restar, multiplicar y dividir por escrito, también con resto.',
    'Estimate first, then add, subtract, multiply and divide on paper, with remainders too.',
  ),
  suche: t(
    'schriftlich rechnen Überschlag überschlagen addieren subtrahieren multiplizieren dividieren Übertrag Rest Probe Summe Differenz Produkt Quotient',
    'cálculo escrito estimar suma resta multiplicación división llevar resto comprobar cociente producto',
    'written calculation estimate addition subtraction multiplication long division carry remainder check quotient product',
  ),
  merke: [
    { titel: t('Erst überschlagen', 'Primero, estimar', 'Estimate first'), text: [
      t(r`Runde beide Zahlen so, dass du im Kopf rechnen kannst. Aus $412\mal29$ wird $400\mal30=12\,000$. Dein genaues Ergebnis muss in der Nähe liegen. Das Zeichen $\approx$ heißt „ungefähr gleich“.`, r`Redondea los dos números para poder calcular mentalmente. $412\mal29$ se convierte en $400\mal30=12\,000$. Tu resultado exacto debe estar cerca. El signo $\approx$ significa «aproximadamente igual».`, r`Round both numbers so that you can do it in your head. $412\mal29$ becomes $400\mal30=12\,000$. Your exact result must be close to that. The sign $\approx$ means “about the same as”.`),
    ] },
    { titel: t('Plus und minus: Einer unter Einer', 'Suma y resta: unidades bajo unidades', 'Plus and minus: ones under ones'), text: [
      t(r`Schreib die Zahlen rechtsbündig untereinander. Beginne bei den Einern. $6+7=13$: Schreib die $3$ hin und nimm den Zehner in die nächste Spalte mit.`, r`Escribe los números uno debajo de otro, alineados a la derecha. Empieza por las unidades. $6+7=13$: anota el $3$ y lleva la decena a la columna siguiente.`, r`Write the numbers under each other, lined up on the right. Start with the ones. $6+7=13$: write down the $3$ and carry the ten into the next column.`),
      unter('4586', '+1937', '6523'),
      t(r`Ist beim Abziehen die obere Ziffer zu klein? Dann tausche $1$ aus der nächsten Spalte in $10$ um. Prüfe am Ende mit plus: Aus $5203-1478=3725$ wird $3725+1478=5203$.`, r`¿Al restar, la cifra de arriba es demasiado pequeña? Entonces cambia $1$ de la columna siguiente por $10$. Al final comprueba con una suma: si $5203-1478=3725$, entonces $3725+1478=5203$.`, r`When you subtract, is the top digit too small? Then exchange $1$ from the next column for $10$. At the end, check by adding: if $5203-1478=3725$, then $3725+1478=5203$.`),
    ] },
    { titel: t('Malnehmen: Stelle für Stelle', 'Multiplicar: lugar por lugar', 'Multiplying: place by place'), text: [
      t(r`Zerlege den zweiten Faktor in Zehner und Einer. Für $243\mal36$ rechnest du mal $30$ und mal $6$. Dann zählst du beides zusammen.`, r`Separa el segundo factor en decenas y unidades. Para $243\mal36$ calculas por $30$ y por $6$. Después sumas los dos resultados.`, r`Split the second factor into tens and ones. For $243\mal36$ you multiply by $30$ and by $6$. Then add both results.`),
      r`$$\begin{aligned}243\mal30&=7290\\243\mal6&=1458\\7290+1458&=8748\end{aligned}$$`,
    ] },
    { titel: t('Teilen: Ziffer für Ziffer', 'Dividir: cifra por cifra', 'Dividing: digit by digit'), text: [
      t(r`Bei $938\geteilt7$ beginnst du **links**. Teile, schreib den Rest auf und hol die nächste Ziffer dazu.`, r`En $938\geteilt7$ empiezas por la **izquierda**. Divide, anota el resto y baja la cifra siguiente.`, r`For $938\geteilt7$ you start on the **left**. Divide, note the remainder and bring down the next digit.`),
      { tabelle: [[t('Teile', 'Divide', 'Divide'), t('Ergebnis', 'Resultado', 'Result'), t('Rest', 'Resto', 'Left over')], [r`$9\geteilt7$`, '$1$', '$2$'], [r`$23\geteilt7$`, '$3$', '$2$'], [r`$28\geteilt7$`, '$4$', '$0$']] },
      t(r`Die Ergebnisse nebeneinander sind die Antwort: $938\geteilt7=134$.`, r`Los resultados, uno junto al otro, son la respuesta: $938\geteilt7=134$.`, r`The results side by side are the answer: $938\geteilt7=134$.`),
    ] },
    { titel: t('Es bleibt etwas übrig', 'Queda algo', 'Something is left over'), text: [
      t(r`$950\geteilt7$ geht nicht auf. Es ist $135$ und der **Rest** ist $5$. Der Rest ist immer kleiner als die Zahl, durch die du teilst. Die Probe: $7\mal135+5=950$.`, r`$950\geteilt7$ no es exacto. Da $135$ y el **resto** es $5$. El resto siempre es menor que el número entre el que divides. La comprobación: $7\mal135+5=950$.`, r`$950\geteilt7$ does not work out exactly. It is $135$ and the **remainder** is $5$. The remainder is always smaller than the number you divide by. The check: $7\mal135+5=950$.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Eine Gärtnerei pflanzt $26$ Beete mit je $134$ Tulpen. Wie viele Tulpen sind das? Überschlage zuerst.`, r`Un vivero planta $26$ canteros con $134$ tulipanes cada uno. ¿Cuántos tulipanes son? Primero estima.`, r`A garden centre plants $26$ flower beds with $134$ tulips each. How many tulips is that? Estimate first.`)],
    schritte: [
      s(t('Überschlag', 'Estimación', 'Estimate'), t(r`Aus $134$ wird $130$, aus $26$ wird $30$:`, r`$134$ pasa a ser $130$ y $26$ pasa a ser $30$:`, r`$134$ becomes $130$, and $26$ becomes $30$:`), r`$$130\mal30=3900$$`),
      s(t('Mal 20', 'Por 20', 'Times 20'), r`$$134\mal20=2680$$`),
      s(t('Mal 6', 'Por 6', 'Times 6'), r`$$134\mal6=804$$`),
      s(t('Zusammenzählen', 'Sumar', 'Add up'), unter('2680', '+804', '3484')),
    ],
    antwort: t(r`Es sind $3484$ Tulpen. Das passt zum Überschlag.`, r`Son $3484$ tulipanes. Concuerda con la estimación.`, r`There are $3484$ tulips. That fits the estimate.`),
  },
  fehler: [
    { titel: t('Eine Null im Ergebnis vergessen', 'Olvidar un cero en el resultado', 'Forgetting a zero in the result'), text: [t(r`$624\geteilt6$ ist $104$, nicht $14$. In die $2$ passt die $6$ nullmal. Diese $0$ musst du hinschreiben. Die Probe hilft: $14\mal6=84$, das ist viel zu wenig.`, r`$624\geteilt6$ es $104$, no $14$. En el $2$, el $6$ cabe cero veces. Ese $0$ hay que escribirlo. La comprobación ayuda: $14\mal6=84$, mucho menos.`, r`$624\geteilt6$ is $104$, not $14$. $6$ goes into $2$ zero times. You have to write down this $0$. The check helps: $14\mal6=84$, which is far too small.`)] },
    { titel: t('Schief untereinander', 'Mal alineados', 'Not lined up'), text: [t(r`Bei $348+52$ gehört die $5$ unter die $4$, nicht unter die $3$. Sonst rechnest du $348+520$.`, r`En $348+52$, el $5$ va debajo del $4$, no debajo del $3$. Si no, calculas $348+520$.`, r`In $348+52$ the $5$ belongs under the $4$, not under the $3$. Otherwise you work out $348+520$.`)] },
    { titel: t('Der Rest ist zu groß', 'El resto es demasiado grande', 'The remainder is too big'), text: [t(r`Jemand teilt $50\geteilt8$ und schreibt $5$, Rest $10$. In die $10$ passt aber noch eine $8$. Richtig ist $6$, Rest $2$.`, r`Alguien divide $50\geteilt8$ y escribe $5$, resto $10$. Pero en $10$ cabe otro $8$. Lo correcto es $6$, con resto $2$.`, r`Someone divides $50\geteilt8$ and writes $5$, remainder $10$. But another $8$ fits into $10$. The correct answer is $6$, remainder $2$.`)] },
  ],
  aufgaben: [
    { id: 'ueberschlag', niveau: 1, punkte: 4, rechner: false,
      titel: t('Kann das stimmen?', '¿Puede ser cierto?', 'Can that be right?'),
      aufgabe: [t(r`Hier musst du nichts genau ausrechnen. Ein Überschlag genügt.`, r`Aquí no tienes que calcular nada exacto. Basta con estimar.`, r`You do not have to work anything out exactly here. An estimate is enough.`)],
      felder: [
        zahl(t(r`Runde beide Zahlen in $389\mal21$ auf die erste Ziffer. Was ergibt der Überschlag?`, r`En $389\mal21$, redondea los dos números a su primera cifra. ¿Qué da la estimación?`, r`In $389\mal21$, round both numbers to their first digit. What does the estimate give?`), 8000, () => Math.round(389 / 100) * 100 * Math.round(21 / 10) * 10, { fallen: [[800, t(r`$400\mal20$ hat drei Nullen.`, r`$400\mal20$ tiene tres ceros.`, r`$400\mal20$ has three zeros.`), () => 400 * 2], [6000, t(r`$389$ liegt näher an $400$ als an $300$.`, r`$389$ está más cerca de $400$ que de $300$.`, r`$389$ is closer to $400$ than to $300$.`), () => 300 * 20]] }),
        wahl(t(r`Welches Ergebnis für $389\mal21$ kann stimmen?`, r`¿Qué resultado de $389\mal21$ puede ser cierto?`, r`Which result for $389\mal21$ can be right?`), ['$819$', '$8169$', r`$81\,690$`, r`$12\,169$`], 1, () => [819, 8169, 81690, 12169].indexOf(389 * 21), { warum: [t('Viel zu klein. Vergleiche mit deinem Überschlag.', 'Demasiado pequeño. Compáralo con tu estimación.', 'Far too small. Compare it with your estimate.'), null, t('Etwa zehnmal zu groß. Hier ist eine Stelle zu viel.', 'Unas diez veces más de lo debido. Sobra una cifra.', 'About ten times too big. There is one digit too many.'), t(r`Das ist zu weit weg von $8000$.`, r`Está muy lejos de $8000$.`, r`That is too far away from $8000$.`)] }),
        zahl(t(r`Runde bei $5942\geteilt61$ so, dass du im Kopf teilen kannst. Was kommt ungefähr heraus?`, r`En $5942\geteilt61$, redondea para poder dividir mentalmente. ¿Cuánto da más o menos?`, r`In $5942\geteilt61$, round so that you can divide in your head. What do you get, roughly?`), 100, () => Math.round(5942 / 1000) * 1000 / (Math.round(61 / 10) * 10), { fallen: [[10, t(r`$60\mal10$ ist nur $600$.`, r`$60\mal10$ es solo $600$.`, r`$60\mal10$ is only $600$.`)], [1000, t(r`$60\mal1000$ wäre $60\,000$.`, r`$60\mal1000$ sería $60\,000$.`, r`$60\mal1000$ would be $60\,000$.`)]] }),
      ],
      tipp: t(r`$400\mal20$: Rechne $4\mal2$ und hänge alle Nullen an.`, r`$400\mal20$: calcula $4\mal2$ y agrega todos los ceros.`, r`$400\mal20$: work out $4\mal2$ and add all the zeros.`),
      schritte: [
        s(t('Runden', 'Redondear', 'Round'), r`$$400\mal20=8000$$`),
        s(t('Vergleichen', 'Comparar', 'Compare'), t(r`Nur $8169$ liegt nahe bei $8000$.`, r`Solo $8169$ está cerca de $8000$.`, r`Only $8169$ is close to $8000$.`)),
        s(t('Teilen', 'Dividir', 'Divide'), t(r`$5942$ ist fast $6000$, und $61$ ist fast $60$:`, r`$5942$ es casi $6000$ y $61$ es casi $60$:`, r`$5942$ is almost $6000$, and $61$ is almost $60$:`), r`$$6000\geteilt60=100$$`),
      ] },
    { id: 'fleck', niveau: 2, punkte: 4, rechner: false,
      titel: t('Tinte auf dem Heft', 'Tinta en el cuaderno', 'Ink on the exercise book'),
      aufgabe: [t(r`Zwei Rechnungen haben Flecken. Hinter $a$, $b$, $c$ und $d$ versteckt sich je eine Ziffer.`, r`Dos cuentas tienen manchas. Detrás de $a$, $b$, $c$ y $d$ se esconde una cifra.`, r`Two calculations have ink stains. One digit is hidden behind each of $a$, $b$, $c$ and $d$.`),
        unter('3a7', '+b68', '825'), unter('70c', '-24d', '454')],
      felder: [
        zahl(r`$a=$`, 5, () => alle(0, 9, (a) => alle(1, 9, (b) => 307 + 10 * a + 68 + 100 * b === 825).length)[0], { fallen: [[6, t(r`$7+8=15$. Vergiss nicht, den Zehner mitzunehmen.`, r`$7+8=15$. No olvides llevar la decena.`, r`$7+8=15$. Do not forget to carry the ten.`), () => 12 - 6]] }),
        zahl(r`$b=$`, 4, () => alle(1, 9, (b) => alle(0, 9, (a) => 307 + 10 * a + 68 + 100 * b === 825).length)[0], { fallen: [[5, t('Aus der Zehnerspalte kommt noch ein Übertrag dazu.', 'De la columna de las decenas todavía se lleva una.', 'There is still one to carry from the tens column.'), () => 8 - 3]] }),
        zahl(t(r`$d$ ist die größte Ziffer, die es gibt. $c=$`, r`$d$ es la cifra más grande que existe. $c=$`, r`$d$ is the largest digit there is. $c=$`), 3, () => alle(0, 9, (c) => 700 + c - 249 === 454)[0], { fallen: [[5, t(r`Rechne rückwärts: $454+249$.`, r`Calcula al revés: $454+249$.`, r`Work backwards: $454+249$.`), () => 9 - 4]] }),
      ],
      tipp: t('Minus kannst du umdrehen: Das Ergebnis plus die untere Zahl ergibt die obere.', 'La resta se puede dar vuelta: el resultado más el número de abajo da el de arriba.', 'You can turn a subtraction around: the result plus the lower number gives the upper number.'),
      schritte: [
        s(t('Einer', 'Unidades', 'Ones'), t(r`$7+8=15$. Die $5$ steht da, $1$ wird mitgenommen.`, r`$7+8=15$. El $5$ está escrito y se lleva $1$.`, r`$7+8=15$. The $5$ is there, and $1$ is carried.`)),
        s(t('Zehner', 'Decenas', 'Tens'), t(r`$a+6+1$ muss auf $2$ enden. Das klappt mit $5$, denn $5+6+1=12$. Wieder $1$ mitnehmen.`, r`$a+6+1$ debe terminar en $2$. Funciona con $5$, porque $5+6+1=12$. Otra vez se lleva $1$.`, r`$a+6+1$ must end in $2$. That works with $5$, because $5+6+1=12$. Carry $1$ again.`)),
        s(t('Hunderter', 'Centenas', 'Hundreds'), t(r`$3+4+1=8$, also ist $b$ die $4$.`, r`$3+4+1=8$; entonces $b$ es $4$.`, r`$3+4+1=8$, so $b$ is $4$.`)),
        s(t('Rückwärts', 'Al revés', 'Backwards'), t(r`$d$ ist $9$. Also steht oben:`, r`$d$ es $9$. Entonces arriba está:`, r`$d$ is $9$. So the number at the top is:`), r`$$454+249=703$$`, t(r`Darum ist $c$ die $3$.`, r`Por eso $c$ es $3$.`, r`That is why $c$ is $3$.`)),
      ] },
    { id: 'leuchtturm', niveau: 2, punkte: 5, rechner: false,
      titel: t('Die Stufen im Leuchtturm', 'Los escalones del faro', 'The steps in the lighthouse'),
      aufgabe: [t(r`Ein Leuchtturm hat $217$ Stufen. Frau Adan geht jeden Tag $3$-mal hinauf. Es zählen nur die Stufen nach oben.`, r`Un faro tiene $217$ escalones. La señora Adan sube $3$ veces al día. Solo cuentan los escalones de subida.`, r`A lighthouse has $217$ steps. Ms Adan climbs up $3$ times a day. Only the steps going up count.`)],
      felder: [
        zahl(t('Wie viele Stufen steigt sie an einem Tag?', '¿Cuántos escalones sube en un día?', 'How many steps does she climb in one day?'), 651, () => 217 + 217 + 217, { fallen: [[631, t(r`$3\mal7=21$. Der Zehner fehlt noch.`, r`$3\mal7=21$. Falta la decena que llevas.`, r`$3\mal7=21$. The ten you carry is missing.`), () => 3 * 210 + 1]] }),
        zahl(t(r`Wie viele Stufen sind das in $30$ Tagen?`, r`¿Cuántos escalones son en $30$ días?`, r`How many steps is that in $30$ days?`), 19530, () => 217 * 90, { fallen: [[1953, t(r`Das ist erst mal $3$. Mal $30$ ist zehnmal so viel.`, r`Eso es solo por $3$. Por $30$ es diez veces más.`, r`That is only times $3$. Times $30$ is ten times as much.`), () => 651 * 3], [6510, t(r`Das ist erst mal $10$.`, r`Eso es solo por $10$.`, r`That is only times $10$.`), () => 651 * 10]] }),
        zahl(t(r`Am wievielten Tag überschreitet sie zusammen $10\,000$ Stufen?`, r`¿En qué día pasa de $10\,000$ escalones en total?`, r`On which day does her total go above $10\,000$ steps?`), 16, () => alle(1, 100, (n) => n * 651 > 10000)[0], { fallen: [[15, t(r`Nach $15$ Tagen sind es erst $9765$ Stufen.`, r`Después de $15$ días son apenas $9765$ escalones.`, r`After $15$ days it is only $9765$ steps.`), () => Math.floor(10000 / 651)]] }),
      ],
      tipp: t(r`Für die letzte Frage: Rechne mal $15$ und schau, wie viel noch fehlt.`, r`Para la última pregunta: calcula por $15$ y mira cuánto falta.`, r`For the last question: multiply by $15$ and see how much is missing.`),
      schritte: [
        s(t('Ein Tag', 'Un día', 'One day'), r`$$217\mal3=651$$`),
        s(t('Dreißig Tage', 'Treinta días', 'Thirty days'), r`$$651\mal3=1953$$`, r`$$1953\mal10=19\,530$$`),
        s(t('Über zehntausend', 'Más de diez mil', 'Above ten thousand'), r`$$651\mal15=9765$$`, t(r`Es fehlen noch $235$ Stufen. Die schafft sie am $16$. Tag.`, r`Todavía faltan $235$ escalones. Los sube el día $16$.`, r`$235$ steps are still missing. She climbs them on day $16$.`)),
      ] },
    { id: 'nullen-drin', niveau: 2, punkte: 5, rechner: false,
      titel: t('Teilen mit Stolperstellen', 'Divisiones con trampas', 'Divisions with traps'),
      aufgabe: [t('Achte auf Nullen im Ergebnis. Mach immer die Probe.', 'Cuidado con los ceros en el resultado. Comprueba siempre.', 'Watch out for zeros in the result. Always check.')],
      felder: [
        zahl(r`$7236\geteilt6=$`, 1206, () => alle(1, 7236, (x) => 6 * x === 7236)[0], { fallen: [[126, t(r`Beim Teilen der $3$ kommt eine $0$ heraus. Schreib sie auf.`, r`Al dividir el $3$ sale un $0$. Escríbelo.`, r`Dividing the $3$ gives a $0$. Write it down.`)]] }),
        zahl(r`$8512\geteilt8=$`, 1064, () => alle(1, 8512, (x) => 8 * x === 8512)[0], { fallen: [[164, t(r`In die $5$ passt die $8$ nullmal. Schreib die $0$ auf.`, r`En el $5$, el $8$ cabe cero veces. Escribe el $0$.`, r`$8$ goes into $5$ zero times. Write down the $0$.`)]] }),
        zahl(r`$2448\geteilt12=$`, 204, () => alle(1, 2448, (x) => 12 * x === 2448)[0], { fallen: [[24, t(r`In die $4$ passt die $12$ nullmal. Schreib die $0$ auf.`, r`En el $4$, el $12$ cabe cero veces. Escribe el $0$.`, r`$12$ goes into $4$ zero times. Write down the $0$.`)]] }),
        zahl(t(r`Welcher Rest bleibt bei $1000\geteilt7$?`, r`¿Qué resto queda en $1000\geteilt7$?`, r`What is the remainder of $1000\geteilt7$?`), 6, () => { let n = 1000; while (n >= 7) n -= 7; return n; }, { fallen: [[142, t('So oft passt die 7 hinein. Gefragt ist der Rest.', 'Esas son las veces que cabe el 7. Se pregunta el resto.', 'That is how often 7 fits. The question is about the remainder.'), () => Math.floor(1000 / 7)]] }),
      ],
      tipp: t('Jede Ziffer, die du herunterholst, ergibt eine Ziffer im Ergebnis. Manchmal ist es eine 0.', 'Cada cifra que bajas da una cifra del resultado. A veces es un 0.', 'Every digit you bring down gives one digit of the result. Sometimes it is a 0.'),
      schritte: [
        s(t('Durch 6', 'Entre 6', 'By 6'), t(r`$7\geteilt6$ ist $1$, Rest $1$. $12\geteilt6$ ist $2$. $3\geteilt6$ ist $0$, Rest $3$. $36\geteilt6$ ist $6$. Also $1206$.`, r`$7\geteilt6$ da $1$, resto $1$. $12\geteilt6$ da $2$. $3\geteilt6$ da $0$, resto $3$. $36\geteilt6$ da $6$. Entonces, $1206$.`, r`$7\geteilt6$ is $1$, remainder $1$. $12\geteilt6$ is $2$. $3\geteilt6$ is $0$, remainder $3$. $36\geteilt6$ is $6$. So $1206$.`)),
        s(t('Durch 8', 'Entre 8', 'By 8'), t(r`$8\geteilt8$ ist $1$. $5\geteilt8$ ist $0$, Rest $5$. $51\geteilt8$ ist $6$, Rest $3$. $32\geteilt8$ ist $4$. Also $1064$.`, r`$8\geteilt8$ da $1$. $5\geteilt8$ da $0$, resto $5$. $51\geteilt8$ da $6$, resto $3$. $32\geteilt8$ da $4$. Entonces, $1064$.`, r`$8\geteilt8$ is $1$. $5\geteilt8$ is $0$, remainder $5$. $51\geteilt8$ is $6$, remainder $3$. $32\geteilt8$ is $4$. So $1064$.`)),
        s(t('Durch 12', 'Entre 12', 'By 12'), t(r`$24\geteilt12$ ist $2$. $4\geteilt12$ ist $0$, Rest $4$. $48\geteilt12$ ist $4$. Also $204$.`, r`$24\geteilt12$ da $2$. $4\geteilt12$ da $0$, resto $4$. $48\geteilt12$ da $4$. Entonces, $204$.`, r`$24\geteilt12$ is $2$. $4\geteilt12$ is $0$, remainder $4$. $48\geteilt12$ is $4$. So $204$.`)),
        s(t('Mit Rest', 'Con resto', 'With a remainder'), r`$$7\mal142=994$$`, r`$$1000-994=6$$`),
      ] },
    { id: 'broetchen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Brötchen in Tüten', 'Panecillos en bolsas', 'Bread rolls in bags'),
      aufgabe: [t(r`Eine Bäckerei hat $500$ Brötchen gebacken. In jede Tüte kommen $12$ Stück.`, r`Una panadería horneó $500$ panecillos. En cada bolsa van $12$.`, r`A bakery has baked $500$ bread rolls. $12$ go into each bag.`)],
      felder: [
        zahl(t('Wie viele Tüten werden ganz voll?', '¿Cuántas bolsas se llenan por completo?', 'How many bags are completely filled?'), 41, () => { let n = 500, k = 0; while (n >= 12) { n -= 12; k++; } return k; }, { fallen: [[42, t('Die letzte Tüte ist nicht ganz voll.', 'La última bolsa no se llena.', 'The last bag is not completely full.'), () => Math.ceil(500 / 12)]] }),
        zahl(t('Wie viele Brötchen bleiben übrig?', '¿Cuántos panecillos sobran?', 'How many bread rolls are left over?'), 8, () => 500 - 41 * 12, { fallen: [[4, t('So viele fehlen noch für eine volle Tüte.', 'Esos faltan para llenar otra bolsa.', 'That is how many are missing for another full bag.'), () => 42 * 12 - 500]] }),
        zahl(t(r`Wie viele Brötchen muss die Bäckerei noch backen, damit auch die letzte Tüte voll wird?`, r`¿Cuántos panecillos más debe hornear para que también la última bolsa quede llena?`, r`How many more rolls does the bakery have to bake so that the last bag is full too?`), 4, () => alle(1, 12, (x) => (500 + x) % 12 === 0)[0], { fallen: [[8, t('So viele liegen schon in der letzten Tüte.', 'Esos ya están en la última bolsa.', 'That is how many are already in the last bag.'), () => 500 % 12]] }),
      ],
      tipp: t(r`$40$ Tüten sind $480$ Brötchen. Wie geht es weiter?`, r`$40$ bolsas son $480$ panecillos. ¿Cómo sigue?`, r`$40$ bags is $480$ rolls. What comes next?`),
      schritte: [
        s(t('Teilen', 'Dividir', 'Divide'), r`$$41\mal12=492$$`, t(r`Eine Tüte mehr wären $504$, das ist zu viel. $41$ Tüten werden voll.`, r`Con una bolsa más serían $504$: demasiados. Se llenan $41$ bolsas.`, r`One more bag would be $504$, which is too many. $41$ bags are filled.`)),
        s(t('Der Rest', 'El resto', 'The remainder'), r`$$500-492=8$$`),
        s(t('Die letzte Tüte', 'La última bolsa', 'The last bag'), r`$$12-8=4$$`),
      ] },
    { id: 'gesuchte-zahl', niveau: 3, punkte: 5, rechner: false,
      titel: t('Von hinten aufrollen', 'Empezar por el final', 'Starting from the end'),
      aufgabe: [t('Finde jedes Mal die gesuchte Zahl. Plus und minus gehören zusammen, mal und geteilt auch.', 'Encuentra cada vez el número. Sumar y restar van juntos; multiplicar y dividir, también.', 'Find the missing number each time. Plus and minus belong together, and so do times and divide.')],
      felder: [
        zahl(t(r`Zieht man von einer Zahl $578$ ab, bleibt $1644$. Wie heißt sie?`, r`Si a un número le restas $578$, queda $1644$. ¿Cuál es?`, r`Take $578$ away from a number and $1644$ is left. What is the number?`), 2222, () => alle(1, 5000, (x) => x - 578 === 1644)[0], { fallen: [[1066, t(r`Die gesuchte Zahl ist größer als $1644$.`, r`El número que buscas es mayor que $1644$.`, r`The number you want is larger than $1644$.`), () => 1644 - 578]] }),
        zahl(t(r`Eine Zahl mal $17$ ergibt $1394$. Wie heißt sie?`, r`Un número por $17$ da $1394$. ¿Cuál es?`, r`A number times $17$ gives $1394$. What is the number?`), 82, () => alle(1, 1394, (x) => 17 * x === 1394)[0], { fallen: [[1377, t('Du hast abgezogen. Gesucht ist, wie oft 17 hineinpasst.', 'Restaste. Se busca cuántas veces cabe 17.', 'You subtracted. You need how many times 17 fits.'), () => 1394 - 17]] }),
        zahl(t(r`Teilt man eine Zahl durch $15$, kommt $23$ heraus und es bleibt Rest $4$. Wie heißt sie?`, r`Si divides un número entre $15$, da $23$ y queda resto $4$. ¿Cuál es?`, r`Divide a number by $15$ and you get $23$, remainder $4$. What is the number?`), 349, () => alle(1, 999, (x) => Math.floor(x / 15) === 23 && x % 15 === 4)[0], { fallen: [[345, t('Der Rest gehört auch noch dazu.', 'También hay que sumar el resto.', 'The remainder belongs to it as well.'), () => 23 * 15], [405, t(r`Der Rest wird erst nach dem Malnehmen dazugezählt.`, r`El resto se suma después de multiplicar.`, r`The remainder is added after multiplying.`), () => (23 + 4) * 15]] }),
        zahl(t(r`Gesucht ist die größte dreistellige Zahl, die beim Teilen durch $8$ den Rest $1$ lässt.`, r`Se busca el mayor número de tres cifras que, dividido entre $8$, deja resto $1$.`, r`Find the largest three-digit number that leaves remainder $1$ when divided by $8$.`), 993, () => alle(100, 999, (x) => x % 8 === 1).at(-1), { fallen: [[992, t('Diese Zahl geht genau auf. Es soll 1 übrig bleiben.', 'Ese número da exacto. Debe sobrar 1.', 'This number divides exactly. There should be 1 left over.'), () => 124 * 8]] }),
      ],
      tipp: t('Mach aus minus ein Plus und aus mal ein Geteilt.', 'Cambia la resta por una suma y la multiplicación por una división.', 'Turn minus into plus and times into divide.'),
      schritte: [
        s(t('Minus umdrehen', 'Dar vuelta la resta', 'Undo the minus'), r`$$1644+578=2222$$`),
        s(t('Mal umdrehen', 'Dar vuelta la multiplicación', 'Undo the times'), r`$$1394\geteilt17=82$$`),
        s(t('Mit Rest', 'Con resto', 'With a remainder'), r`$$23\mal15+4=349$$`),
        s(t('Die größte Zahl', 'El número más grande', 'The largest number'), t(r`$999\geteilt8$ ist $124$, Rest $7$. $124\mal8=992$ geht genau auf. Eins mehr ist $993$.`, r`$999\geteilt8$ da $124$, resto $7$. $124\mal8=992$ es exacto. Uno más es $993$.`, r`$999\geteilt8$ is $124$, remainder $7$. $124\mal8=992$ divides exactly. One more is $993$.`)),
      ] },
  ],
};
