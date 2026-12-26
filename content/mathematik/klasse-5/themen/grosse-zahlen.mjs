import { t, r, s, zahl, wahl, lupe } from '../../../helfer.mjs';

/** Rundet auf ein Vielfaches der Stelle (1000, 10000 …), Mitte nach oben */
const runde = (x, stelle) => Math.floor((x + stelle / 2) / stelle) * stelle;
const alle = (a, b, p) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);
/** Achsenbeschriftung mit schmaler Lücke: 26 000 */
const z = (x) => [x, String(x).replace(/(?<=\d)(?=(\d{3})+$)/g, '\u202f')];

export default {
  id: 'grosse-zahlen', reihe: 10, bereich: 'zahlen', farbe: 'blau', vorher: ['klasse-4/zahlen-bis-eine-million', 'klasse-4/runden-und-ueberschlagen'],
  slug: t('grosse-zahlen', 'numeros-grandes', 'large-numbers'),
  titel: t('Große Zahlen lesen und runden', 'Leer y redondear números grandes', 'Reading and rounding large numbers'),
  kurz: t(
    'Stellenwerte verstehen, große Zahlen schreiben, am Zahlenstrahl finden, runden und mit Zehnerpotenzen abkürzen.',
    'Entender el valor posicional, escribir números grandes, ubicarlos en la recta, redondear y abreviar con potencias de diez.',
    'Understanding place value, writing large numbers, finding them on a number line, rounding, and using powers of ten.',
  ),
  suche: t(
    'große Zahlen Stellenwert Stellenwerttafel Ziffer Tausender Million Milliarde Billion runden aufrunden abrunden Zehnerpotenz Zahlenstrahl Zahlwort vergleichen',
    'números grandes valor posicional cifra millar millón mil millones billón redondear potencia de diez recta numérica escribir con palabras comparar',
    'large numbers place value digit thousand million billion trillion rounding round up round down power of ten number line words compare',
  ),
  merke: [
    { titel: t('Der Platz macht den Wert', 'El lugar decide el valor', 'The place gives the value'), text: [
      t(r`Eine Ziffer ist unterschiedlich viel wert. Es kommt darauf an, wo sie steht. Das ist die Zahl $407\,250$:`, r`Una cifra no vale siempre lo mismo. Depende del lugar en que está. Este es el número $407\,250$:`, r`A digit is not always worth the same. It depends on where it stands. This is the number $407\,250$:`),
      { tabelle: [
        [t('Stelle', 'Lugar', 'Place'), t('Ziffer', 'Cifra', 'Digit'), t('Wert', 'Valor', 'Value')],
        [t('Hunderttausender', 'Centenas de millar', 'Hundred thousands'), '$4$', r`$400\,000$`],
        [t('Zehntausender', 'Decenas de millar', 'Ten thousands'), '$0$', '$0$'],
        [t('Tausender', 'Unidades de millar', 'Thousands'), '$7$', '$7000$'],
        [t('Hunderter', 'Centenas', 'Hundreds'), '$2$', '$200$'],
        [t('Zehner', 'Decenas', 'Tens'), '$5$', '$50$'],
        [t('Einer', 'Unidades', 'Ones'), '$0$', '$0$']] },
      t(r`Die Null hält einen Platz frei. Ohne sie würde aus $407\,250$ die Zahl $47\,250$.`, r`El cero guarda un lugar. Sin él, $407\,250$ se convertiría en $47\,250$.`, r`The zero keeps a place free. Without it, $407\,250$ would turn into $47\,250$.`),
    ] },
    { titel: t('Lies in Dreierblöcken', 'Lee en bloques de tres', 'Read in blocks of three'), text: [
      t(r`Teile die Zahl von **rechts** in Dreierblöcke. Dann lies Block für Block: $5\,018\,300$ heißt fünf Millionen achtzehntausenddreihundert.`, r`Separa el número en bloques de tres, empezando por la **derecha**. Después lee bloque por bloque: $5\,018\,300$ es cinco millones dieciocho mil trescientos.`, r`Split the number into blocks of three, starting from the **right**. Then read block by block: $5\,018\,300$ is five million, eighteen thousand three hundred.`),
    ] },
    { titel: t('Zehnerpotenzen zählen die Nullen', 'Las potencias de diez cuentan los ceros', 'Powers of ten count the zeros'), text: [
      t(r`$10^3$ heißt $10\mal10\mal10=1000$. Die kleine Zahl oben sagt, wie viele Nullen nach der $1$ kommen.`, r`$10^3$ significa $10\mal10\mal10=1000$. El número pequeño de arriba dice cuántos ceros van después del $1$.`, r`$10^3$ means $10\mal10\mal10=1000$. The small number at the top tells you how many zeros come after the $1$.`),
      { tabelle: [[t('Name', 'Nombre', 'Name'), t('kurz', 'forma corta', 'short form')], [t('Tausend', 'mil', 'thousand'), '$10^3$'], [t('Million', 'millón', 'million'), '$10^6$'], [t('Milliarde', 'mil millones', 'billion'), '$10^9$'], [t('Billion', 'billón', 'trillion'), '$10^{12}$']] },
      t(r`So wird aus $30\,000$ kurz $3\mal10^4$.`, r`Así, $30\,000$ se escribe corto como $3\mal10^4$.`, r`So $30\,000$ becomes $3\mal10^4$ for short.`),
    ] },
    { titel: t('Vergleichen', 'Comparar', 'Comparing'), text: [
      t(r`Die Zahl mit mehr Stellen ist größer. Sind es gleich viele Stellen? Dann vergleiche von **links** nach rechts. Die erste verschiedene Ziffer entscheidet: $82\,501>82\,499$.`, r`El número con más cifras es mayor. ¿Tienen la misma cantidad de cifras? Entonces compara de **izquierda** a derecha. Decide la primera cifra distinta: $82\,501>82\,499$.`, r`The number with more digits is greater. The same number of digits? Then compare from **left** to right. The first digit that differs decides: $82\,501>82\,499$.`),
    ] },
    { titel: t('Runden: Wer ist näher?', 'Redondear: ¿cuál está más cerca?', 'Rounding: which is closer?'), text: [
      { figur: lupe(26000, 27000, 10, [[26370, 'P']], [z(26000), z(26500), z(27000)]), alt: t('Zahlenstrahl von 26 000 bis 27 000 mit zehn gleichen Teilen. P steht bei 26 370, links von der Mitte 26 500.', 'Recta numérica de 26 000 a 27 000 con diez partes iguales. P está en 26 370, a la izquierda de la mitad, 26 500.', 'Number line from 26 000 to 27 000 with ten equal parts. P is at 26 370, to the left of the middle, 26 500.') },
      t(r`$P=26\,370$ liegt näher an $26\,000$ als an $27\,000$. Auf Tausender gerundet sind es also $26\,000$.`, r`$P=26\,370$ está más cerca de $26\,000$ que de $27\,000$. Redondeado a los millares es, entonces, $26\,000$.`, r`$P=26\,370$ is closer to $26\,000$ than to $27\,000$. So, rounded to the nearest thousand, it is $26\,000$.`),
      t(r`Du brauchst dafür kein Bild. Schau nur auf die Ziffer **rechts neben** der Rundungsstelle. Bei $0$ bis $4$ rundest du ab, bei $5$ bis $9$ rundest du auf. Alles rechts davon wird $0$.`, r`No necesitas un dibujo. Mira solo la cifra que está **a la derecha** del lugar al que redondeas. Con $0$ a $4$ redondeas hacia abajo; con $5$ a $9$, hacia arriba. Todo lo que sigue se vuelve $0$.`, r`You do not need a picture for this. Just look at the digit **to the right** of the place you are rounding to. For $0$ to $4$ you round down, for $5$ to $9$ you round up. Everything after it becomes $0$.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Eine Bücherei hat $283\,649$ Bücher. Wie lautet die Zahl, wenn du auf Zehntausender rundest? Und wie auf Hunderter?`, r`Una biblioteca tiene $283\,649$ libros. ¿Cuál es el número redondeado a las decenas de millar? ¿Y a las centenas?`, r`A library has $283\,649$ books. What is the number rounded to the nearest ten thousand? And to the nearest hundred?`)],
    schritte: [
      s(t('Zehntausender', 'Decenas de millar', 'Ten thousands'), t(r`An dieser Stelle steht die $8$. Rechts daneben steht eine $3$. Also abrunden:`, r`En ese lugar está el $8$. A su derecha hay un $3$. Entonces, hacia abajo:`, r`The digit in this place is $8$. To its right is a $3$. So round down:`), r`$$283\,649\to280\,000$$`),
      s(t('Hunderter', 'Centenas', 'Hundreds'), t(r`An dieser Stelle steht die $6$. Rechts daneben steht eine $4$. Wieder abrunden:`, r`En ese lugar está el $6$. A su derecha hay un $4$. Otra vez hacia abajo:`, r`The digit in this place is $6$. To its right is a $4$. Round down again:`), r`$$283\,649\to283\,600$$`),
    ],
    antwort: t(r`Auf Zehntausender gerundet sind es $280\,000$ Bücher, auf Hunderter gerundet $283\,600$.`, r`Redondeado a las decenas de millar son $280\,000$ libros; a las centenas, $283\,600$.`, r`Rounded to the nearest ten thousand it is $280\,000$ books, and to the nearest hundred $283\,600$.`),
  },
  fehler: [
    { titel: t('Zweimal gerundet', 'Redondear dos veces', 'Rounding twice'), text: [t(r`Runde $2746$ auf Hunderter. Rundest du erst auf $2750$ und dann weiter, kommst du auf $2800$. Das ist falsch. Schau nur einmal hin: Rechts neben der $7$ steht die $4$, also $2700$.`, r`Redondea $2746$ a las centenas. Si redondeas primero a $2750$ y luego otra vez, llegas a $2800$. Eso está mal. Mira una sola vez: a la derecha del $7$ hay un $4$; entonces es $2700$.`, r`Round $2746$ to the nearest hundred. If you first round to $2750$ and then round again, you get $2800$. That is wrong. Look only once: to the right of the $7$ is a $4$, so it is $2700$.`)] },
    { titel: t('Nullen vergessen', 'Olvidar ceros', 'Forgetting zeros'), text: [t(r`Dreitausendvierzig ist $3040$. Es ist nicht $340$ und auch nicht $300\,040$. Trag die Zahl im Zweifel in eine Stellenwerttafel ein.`, r`Tres mil cuarenta es $3040$. No es $340$ ni $300\,040$. Si dudas, escribe el número en una tabla de valor posicional.`, r`Three thousand and forty is $3040$. It is not $340$, and it is not $300\,040$ either. If you are not sure, write the number in a place value table.`)] },
    { titel: t('Billion ist nicht überall gleich', 'Un «billion» no es un billón', 'A billion is not the same everywhere'), text: [t(r`Auf Englisch heißt $10^9$ „billion“. Auf Deutsch ist das eine Milliarde. Die deutsche Billion hat $12$ Nullen. Achte darauf, wenn du englische Texte liest.`, r`En inglés, $10^9$ se llama «billion». En español son mil millones. El billón tiene $12$ ceros. Ten cuidado cuando leas textos en inglés.`, r`In English, $10^9$ is a billion. In German and Spanish, the word that looks like “billion” means a number with $12$ zeros. Take care when you read texts in those languages.`)] },
  ],
  aufgaben: [
    { id: 'traktor', niveau: 1, punkte: 4, rechner: false,
      titel: t('Der Zähler im Traktor', 'El contador del tractor', 'The counter in the tractor'),
      aufgabe: [t(r`Ein alter Traktor zählt die gefahrenen Kilometer. Gerade zeigt der Zähler $89\,997$ km.`, r`Un tractor viejo cuenta los kilómetros que recorre. Ahora el contador marca $89\,997$ km.`, r`An old tractor counts the kilometres it has driven. Right now the counter shows $89\,997$ km.`)],
      felder: [
        zahl(t(r`Welchen Wert hat die Ziffer $8$ in dieser Zahl?`, r`¿Qué valor tiene la cifra $8$ en este número?`, r`What is the value of the digit $8$ in this number?`), 80000, () => 89997 - 9997, { fallen: [[8, t('Das ist die Ziffer. Gefragt ist, wie viel sie an dieser Stelle wert ist.', 'Esa es la cifra. Se pregunta cuánto vale en ese lugar.', 'That is the digit. The question is what it is worth in this place.')], [8000, t('Zähle die Stellen hinter der 8 noch einmal. Es sind vier.', 'Cuenta otra vez los lugares después del 8. Son cuatro.', 'Count the places after the 8 again. There are four.'), () => 8 * 10 ** 3]] }),
        zahl(t(r`Der Traktor fährt noch $5$ km. Was zeigt der Zähler dann?`, r`El tractor recorre $5$ km más. ¿Qué marca entonces el contador?`, r`The tractor drives another $5$ km. What does the counter show then?`), 90002, () => alle(89997, 90100, () => true)[5], { fallen: [[89992, t('Der Zähler läuft vorwärts, nicht rückwärts.', 'El contador avanza, no retrocede.', 'The counter goes forwards, not backwards.'), () => 89997 - 5]] }),
        zahl(t(r`Wie viele Kilometer fehlen von $89\,997$ bis $100\,000$?`, r`¿Cuántos kilómetros faltan de $89\,997$ a $100\,000$?`, r`How many kilometres are missing from $89\,997$ to $100\,000$?`), 10003, () => 100000 - 89997, { fallen: [[3, t(r`Damit bist du erst bei $90\,000$.`, r`Con eso apenas llegas a $90\,000$.`, r`That only takes you to $90\,000$.`), () => 90000 - 89997]] }),
      ],
      tipp: t(r`Geh in zwei Schritten: erst bis $90\,000$, dann weiter.`, r`Hazlo en dos pasos: primero hasta $90\,000$ y después sigue.`, r`Go in two steps: first to $90\,000$, then on from there.`),
      schritte: [
        s(t('Der Wert der 8', 'El valor del 8', 'The value of the 8'), t(r`Die $8$ steht bei den Zehntausendern. Sie ist $80\,000$ wert.`, r`El $8$ está en las decenas de millar. Vale $80\,000$.`, r`The $8$ is in the ten thousands place. It is worth $80\,000$.`)),
        s(t('Fünf weiter', 'Cinco más', 'Five more'), r`$$89\,997+3=90\,000$$`, r`$$90\,000+2=90\,002$$`),
        s(t('Bis hunderttausend', 'Hasta cien mil', 'Up to one hundred thousand'), t(r`Erst $3$ bis $90\,000$, dann noch $10\,000$:`, r`Primero $3$ hasta $90\,000$ y luego $10\,000$ más:`, r`First $3$ to reach $90\,000$, then another $10\,000$:`), r`$$3+10\,000=10\,003$$`),
      ] },
    { id: 'diktat', niveau: 1, punkte: 4, rechner: false,
      titel: t('Zahlen am Telefon', 'Números por teléfono', 'Numbers on the phone'),
      aufgabe: [t('Am Telefon sagt dir jemand vier Zahlen. Schreib sie mit Ziffern auf.', 'Por teléfono te dictan cuatro números. Escríbelos con cifras.', 'Someone reads you four numbers over the phone. Write them down in digits.')],
      felder: [
        zahl(t('zwölftausendfünf', 'doce mil cinco', 'twelve thousand and five'), 12005, () => 12 * 1000 + 5, { fallen: [[1205, t('Zwischen den Tausendern und den Einern liegen noch zwei Stellen. Dort stehen Nullen.', 'Entre los millares y las unidades hay dos lugares más. Ahí van ceros.', 'There are two more places between the thousands and the ones. Zeros go there.'), () => Number('12' + '05')], [120005, t('Zu viele Nullen. Hinter den Tausendern kommen nur drei Stellen.', 'Hay ceros de más. Después de los millares solo hay tres lugares.', 'Too many zeros. Only three places come after the thousands.')]] }),
        zahl(t('zwei Millionen sechzigtausend', 'dos millones sesenta mil', 'two million, sixty thousand'), 2060000, () => 2 * 10 ** 6 + 60 * 10 ** 3, { fallen: [[2600000, t('Das sind zwei Millionen sechshunderttausend.', 'Eso es dos millones seiscientos mil.', 'That is two million, six hundred thousand.'), () => 2 * 10 ** 6 + 600 * 10 ** 3]] }),
        zahl(t(r`$9$ Zehntausender, $4$ Hunderter und $3$ Einer`, r`$9$ decenas de millar, $4$ centenas y $3$ unidades`, r`$9$ ten thousands, $4$ hundreds and $3$ ones`), 90403, () => 9 * 10000 + 4 * 100 + 3, { fallen: [[943, t('Jede Stelle, die nicht genannt wird, bekommt eine Null.', 'Cada lugar que no se nombra lleva un cero.', 'Every place that is not named gets a zero.')], [9403, t(r`Zehntausender haben $4$ Stellen hinter sich.`, r`Las decenas de millar tienen $4$ lugares detrás.`, r`Ten thousands have $4$ places after them.`), () => 9 * 1000 + 4 * 100 + 3]] }),
        zahl(t(r`$35$ Hunderter`, r`$35$ centenas`, r`$35$ hundreds`), 3500, () => 35 * 100, { fallen: [[350, t('Das sind 35 Zehner.', 'Eso son 35 decenas.', 'That is 35 tens.'), () => 35 * 10]] }),
      ],
      tipp: t('Mal dir eine Stellenwerttafel. Leere Stellen füllst du mit Nullen.', 'Dibuja una tabla de valor posicional. Llena los lugares vacíos con ceros.', 'Draw a place value table. Fill the empty places with zeros.'),
      schritte: [
        s(t('Zwölftausendfünf', 'Doce mil cinco', 'Twelve thousand and five'), r`$$12\,000+5=12\,005$$`),
        s(t('Mit Millionen', 'Con millones', 'With millions'), r`$$2\,000\,000+60\,000=2\,060\,000$$`),
        s(t('Aus Stellen', 'A partir de los lugares', 'From the places'), r`$$90\,000+400+3=90\,403$$`),
        s(t('Viele Hunderter', 'Muchas centenas', 'Many hundreds'), t(r`$10$ Hunderter sind ein Tausender. $30$ Hunderter sind $3000$, dazu kommen $500$:`, r`$10$ centenas son un millar. $30$ centenas son $3000$, más $500$:`, r`$10$ hundreds make a thousand. $30$ hundreds are $3000$, plus $500$:`), r`$$35\mal100=3500$$`),
      ] },
    { id: 'zahlenstrahl', niveau: 2, punkte: 4, rechner: false,
      titel: t('Ein Stück vom Zahlenstrahl', 'Un tramo de la recta numérica', 'Part of a number line'),
      aufgabe: [t(r`Hier siehst du ein Stück vom Zahlenstrahl. Zwei Zahlen fehlen: $A$ und $B$.`, r`Aquí ves un tramo de la recta numérica. Faltan dos números: $A$ y $B$.`, r`Here is part of a number line. Two numbers are missing: $A$ and $B$.`),
        { figur: lupe(200000, 260000, 12, [[215000, 'A'], [250000, 'B']], [z(200000), z(230000), z(260000)]), alt: t('Zahlenstrahl von 200 000 bis 260 000 in zwölf gleichen Teilen, beschriftet bei 200 000, 230 000 und 260 000. A steht am dritten Strich nach 200 000, B zwei Striche vor 260 000.', 'Recta numérica de 200 000 a 260 000 en doce partes iguales, con números en 200 000, 230 000 y 260 000. A está en la tercera marca después de 200 000; B, dos marcas antes de 260 000.', 'Number line from 200 000 to 260 000 in twelve equal parts, labelled at 200 000, 230 000 and 260 000. A is at the third mark after 200 000, B is two marks before 260 000.') }],
      felder: [
        zahl(t('Wie groß ist der Schritt von einem Strich zum nächsten?', '¿Cuánto hay de una marca a la siguiente?', 'How big is the step from one mark to the next?'), 5000, () => (230000 - 200000) / 6, { fallen: [[10000, t(r`Zähle die Schritte bis $230\,000$. Es sind $6$, nicht $3$.`, r`Cuenta los pasos hasta $230\,000$. Son $6$, no $3$.`, r`Count the steps up to $230\,000$. There are $6$, not $3$.`), () => 30000 / 3], [1000, t(r`Nicht jeder Strich steht für $1000$. Teile den Abstand durch die Zahl der Schritte.`, r`No toda marca vale $1000$. Divide la distancia entre el número de pasos.`, r`Not every mark stands for $1000$. Divide the distance by the number of steps.`)]] }),
        zahl(r`$A=$`, 215000, () => 200000 + 3 * ((260000 - 200000) / 12), { fallen: [[230000, t(r`Prüfe zuerst, wie groß ein Schritt ist.`, r`Revisa primero cuánto vale un paso.`, r`First check how big one step is.`), () => 200000 + 3 * 10000], [203000, t(r`Ein Schritt ist mehr als $1000$.`, r`Un paso es más que $1000$.`, r`One step is more than $1000$.`), () => 200000 + 3 * 1000]] }),
        zahl(r`$B=$`, 250000, () => 260000 - 2 * ((260000 - 200000) / 12), { fallen: [[258000, t(r`Ein Schritt ist mehr als $1000$.`, r`Un paso es más que $1000$.`, r`One step is more than $1000$.`), () => 260000 - 2 * 1000], [240000, t(r`Ein Schritt ist nicht $10\,000$ groß.`, r`Un paso no vale $10\,000$.`, r`One step is not $10\,000$.`), () => 260000 - 2 * 10000]] }),
      ],
      tipp: t(r`Von $200\,000$ bis $230\,000$ sind es $30\,000$. Wie viele Schritte sind das im Bild?`, r`De $200\,000$ a $230\,000$ hay $30\,000$. ¿Cuántos pasos son en el dibujo?`, r`From $200\,000$ to $230\,000$ is $30\,000$. How many steps is that in the picture?`),
      schritte: [
        s(t('Ein Schritt', 'Un paso', 'One step'), t(r`$30\,000$ verteilen sich auf $6$ Schritte:`, r`$30\,000$ se reparten en $6$ pasos:`, r`$30\,000$ is shared between $6$ steps:`), r`$$30\,000\geteilt6=5000$$`),
        s(t('Drei Schritte bis A', 'Tres pasos hasta A', 'Three steps to A'), r`$$200\,000+3\mal5000=215\,000$$`),
        s(t('Zwei Schritte zurück bis B', 'Dos pasos atrás hasta B', 'Two steps back to B'), r`$$260\,000-2\mal5000=250\,000$$`),
      ] },
    { id: 'zeitung', niveau: 2, punkte: 5, rechner: false,
      titel: t('Rund ist nicht genau', 'Redondo no es exacto', 'Round is not exact'),
      aufgabe: [t(r`Ein Zoo zählt seine Gäste. Im März waren es $18\,460$, im April $18\,540$. Die Zeitung schreibt nur auf Tausender gerundete Zahlen.`, r`Un zoológico cuenta a sus visitantes. En marzo fueron $18\,460$ y en abril, $18\,540$. El periódico solo publica números redondeados a los millares.`, r`A zoo counts its visitors. In March there were $18\,460$, and in April $18\,540$. The newspaper only prints numbers rounded to the nearest thousand.`)],
      felder: [
        zahl(t('Welche Zahl steht für März in der Zeitung?', '¿Qué número sale en el periódico para marzo?', 'Which number does the newspaper print for March?'), 18000, () => runde(18460, 1000), { fallen: [[18500, t('Das ist auf Hunderter gerundet.', 'Eso está redondeado a las centenas.', 'That is rounded to the nearest hundred.'), () => runde(18460, 100)], [19000, t(r`Schau nur auf die $4$ rechts neben den Tausendern. Runde nicht zweimal.`, r`Mira solo el $4$, a la derecha de los millares. No redondees dos veces.`, r`Only look at the $4$ to the right of the thousands. Do not round twice.`), () => runde(runde(18460, 100), 1000)]] }),
        zahl(t('Und welche für April?', '¿Y para abril?', 'And for April?'), 19000, () => runde(18540, 1000), { fallen: [[18000, t(r`Rechts neben den Tausendern steht die $5$. Dann rundest du auf.`, r`A la derecha de los millares hay un $5$. Entonces se redondea hacia arriba.`, r`To the right of the thousands is a $5$. So you round up.`), () => Math.floor(18540 / 1000) * 1000], [18500, t('Das ist auf Hunderter gerundet.', 'Eso está redondeado a las centenas.', 'That is rounded to the nearest hundred.'), () => runde(18540, 100)]] }),
        zahl(t('Wie viele Gäste mehr kamen im April wirklich?', '¿Cuántos visitantes más hubo de verdad en abril?', 'How many more visitors really came in April?'), 80, () => 18540 - 18460, { fallen: [[1000, t('So sieht es in der Zeitung aus. Rechne mit den genauen Zahlen.', 'Así parece en el periódico. Calcula con los números exactos.', 'That is how it looks in the newspaper. Use the exact numbers.'), () => runde(18540, 1000) - runde(18460, 1000)]] }),
        zahl(t(r`Im Mai und im Juni steht beide Male $24\,000$ in der Zeitung. Um wie viele Gäste können sich die beiden Monate höchstens unterscheiden?`, r`En mayo y en junio, el periódico publica las dos veces $24\,000$. ¿Cuál es la mayor diferencia de visitantes que puede haber entre los dos meses?`, r`For both May and June, the newspaper prints $24\,000$. What is the greatest possible difference between the visitor numbers of these two months?`), 999, () => { const l = alle(23000, 25000, (x) => runde(x, 1000) === 24000); return l.at(-1) - l[0]; }, { fallen: [[1000, t(r`Fast. $24\,500$ würde schon aufgerundet.`, r`Casi. $24\,500$ ya se redondearía hacia arriba.`, r`Nearly. $24\,500$ would already be rounded up.`), () => 24500 - 23500], [0, t('Die gerundeten Zahlen sind gleich. Die genauen müssen es nicht sein.', 'Los números redondeados son iguales. Los exactos no tienen que serlo.', 'The rounded numbers are the same. The exact ones do not have to be.')]] }),
      ],
      tipp: t(r`Für die letzte Frage: Suche die kleinste und die größte Zahl, die gerundet $24\,000$ ergibt.`, r`Para la última pregunta: busca el menor y el mayor número que, redondeados, dan $24\,000$.`, r`For the last question, find the smallest and the largest number that round to $24\,000$.`),
      schritte: [
        s(t('März', 'Marzo', 'March'), t(r`Rechts neben den Tausendern steht die $4$. Abrunden: $18\,000$.`, r`A la derecha de los millares hay un $4$. Hacia abajo: $18\,000$.`, r`To the right of the thousands is a $4$. Round down: $18\,000$.`)),
        s(t('April', 'Abril', 'April'), t(r`Rechts neben den Tausendern steht die $5$. Aufrunden: $19\,000$.`, r`A la derecha de los millares hay un $5$. Hacia arriba: $19\,000$.`, r`To the right of the thousands is a $5$. Round up: $19\,000$.`)),
        s(t('Der echte Unterschied', 'La diferencia real', 'The real difference'), r`$$18\,540-18\,460=80$$`),
        s(t('Mai und Juni', 'Mayo y junio', 'May and June'), t(r`Alle Zahlen von $23\,500$ bis $24\,499$ werden zu $24\,000$:`, r`Todos los números de $23\,500$ a $24\,499$ se redondean a $24\,000$:`, r`All numbers from $23\,500$ to $24\,499$ become $24\,000$:`), r`$$24\,499-23\,500=999$$`),
      ] },
    { id: 'ameisen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Im Ameisenstaat', 'En el hormiguero', 'In the ant colony'),
      aufgabe: [t(r`In einem Ameisenhaufen im Wald leben $4\mal10^5$ Ameisen. In einem zweiten leben $10^6$ Ameisen, in einem dritten $750\,000$.`, r`En un hormiguero del bosque viven $4\mal10^5$ hormigas. En otro viven $10^6$ hormigas y en un tercero, $750\,000$.`, r`$4\mal10^5$ ants live in an anthill in the forest. $10^6$ ants live in a second one, and $750\,000$ in a third.`)],
      felder: [
        zahl(t('Schreib die Zahl für den ersten Haufen ohne Zehnerpotenz.', 'Escribe el número del primer hormiguero sin potencia de diez.', 'Write the number for the first anthill without a power of ten.'), 400000, () => 4 * 10 * 10 * 10 * 10 * 10, { fallen: [[40000, t(r`$10^5$ hat fünf Nullen.`, r`$10^5$ tiene cinco ceros.`, r`$10^5$ has five zeros.`), () => 4 * 10 ** 4], [200, t(r`$10^5$ ist nicht $10\mal5$.`, r`$10^5$ no es $10\mal5$.`, r`$10^5$ is not $10\mal5$.`), () => 4 * 10 * 5]] }),
        zahl(t('Wie viele Ameisen mehr leben im zweiten Haufen als im ersten?', '¿Cuántas hormigas más viven en el segundo que en el primero?', 'How many more ants live in the second anthill than in the first?'), 600000, () => 1000000 - 4 * 100000, { fallen: [[60000, t(r`$10^6$ ist eine Million, mit sechs Nullen.`, r`$10^6$ es un millón, con seis ceros.`, r`$10^6$ is one million, with six zeros.`)]] }),
        zahl(t(r`$750\,000=75\mal10^n$. Welche Zahl ist $n$?`, r`$750\,000=75\mal10^n$. ¿Qué número es $n$?`, r`$750\,000=75\mal10^n$. Which number is $n$?`), 4, () => String(750000 / 75).length - 1, { fallen: [[5, t(r`$75\mal10^5$ wäre zehnmal so viel. Zähle die Nullen hinter der $75$.`, r`$75\mal10^5$ sería diez veces más. Cuenta los ceros después de $75$.`, r`$75\mal10^5$ would be ten times as many. Count the zeros after $75$.`)]] }),
        wahl(t('In welcher Reihenfolge stehen die Haufen, vom kleinsten zum größten?', '¿Cuál es el orden de menor a mayor?', 'What is the order from smallest to largest?'), [t('erster, zweiter, dritter', 'primero, segundo, tercero', 'first, second, third'), t('erster, dritter, zweiter', 'primero, tercero, segundo', 'first, third, second'), t('dritter, erster, zweiter', 'tercero, primero, segundo', 'third, first, second')], 1, () => ['0,1,2', '0,2,1', '2,0,1'].indexOf([4e5, 1e6, 750000].map((x, i) => [x, i]).sort((a, b) => a[0] - b[0]).map((x) => x[1]).join()), { warum: [t(r`Eine Million ist mehr als $750\,000$.`, r`Un millón es más que $750\,000$.`, r`One million is more than $750\,000$.`), null, t(r`$750\,000$ ist mehr als $400\,000$.`, r`$750\,000$ es más que $400\,000$.`, r`$750\,000$ is more than $400\,000$.`)] }),
      ],
      tipp: t(r`$10^5$ ist eine $1$ mit fünf Nullen.`, r`$10^5$ es un $1$ con cinco ceros.`, r`$10^5$ is a $1$ with five zeros.`),
      schritte: [
        s(t('Erster Haufen', 'Primer hormiguero', 'First anthill'), r`$$4\mal10^5=4\mal100\,000=400\,000$$`),
        s(t('Zweiter Haufen', 'Segundo hormiguero', 'Second anthill'), r`$$10^6=1\,000\,000$$`, r`$$1\,000\,000-400\,000=600\,000$$`),
        s(t('Dritter Haufen', 'Tercer hormiguero', 'Third anthill'), t(r`Hinter der $75$ stehen noch $4$ Nullen:`, r`Después de $75$ quedan $4$ ceros:`, r`There are $4$ more zeros after $75$:`), r`$$750\,000=75\mal10^4$$`),
        s(t('Ordnen', 'Ordenar', 'Order them'), r`$$400\,000<750\,000<1\,000\,000$$`),
      ] },
    { id: 'papierstapel', niveau: 3, punkte: 5, rechner: false,
      titel: t('Ein Stapel bis in den Himmel', 'Una pila hasta el cielo', 'A stack up to the sky'),
      aufgabe: [t(r`Ein Päckchen mit $500$ Blatt Papier ist $5$ cm hoch. Stell dir vor, du stapelst immer mehr Päckchen. Zur Erinnerung: $1$ m sind $100$ cm, $1$ km sind $1000$ m.`, r`Un paquete de $500$ hojas de papel mide $5$ cm de alto. Imagina que apilas cada vez más paquetes. Recuerda: $1$ m son $100$ cm y $1$ km son $1000$ m.`, r`A pack of $500$ sheets of paper is $5$ cm high. Imagine stacking more and more packs. Remember: $1$ m is $100$ cm, and $1$ km is $1000$ m.`)],
      felder: [
        zahl(t(r`Wie hoch sind $1000$ Blatt?`, r`¿Cuánto miden de alto $1000$ hojas?`, r`How high are $1000$ sheets?`), 10, () => (1000 / 500) * 5, { einheit: 'cm', fallen: [[2, t('So viele Päckchen sind es. Jedes ist 5 cm hoch.', 'Esos son los paquetes. Cada uno mide 5 cm.', 'That is the number of packs. Each one is 5 cm high.'), () => 1000 / 500]] }),
        zahl(t('Wie hoch ist eine Million Blatt?', '¿Cuánto mide de alto un millón de hojas?', 'How high is one million sheets?'), 100, () => ((1e6 / 500) * 5) / 100, { einheit: 'm', fallen: [[10000, t('Das sind Zentimeter. Rechne in Meter um.', 'Eso son centímetros. Conviértelos en metros.', 'Those are centimetres. Change them to metres.'), () => (1e6 / 500) * 5], [10, t(r`Eine Million ist $1000\mal1000$, nicht $100\mal1000$.`, r`Un millón es $1000\mal1000$, no $100\mal1000$.`, r`One million is $1000\mal1000$, not $100\mal1000$.`), () => (100 * 10) / 100]] }),
        zahl(t(r`Und $10^9$ Blatt?`, r`¿Y $10^9$ hojas?`, r`And $10^9$ sheets?`), 100, () => ((1e9 / 500) * 5) / 100 / 1000, { einheit: 'km', fallen: [[100000, t('Das sind Meter. Rechne in Kilometer um.', 'Eso son metros. Conviértelos en kilómetros.', 'Those are metres. Change them to kilometres.'), () => ((1e9 / 500) * 5) / 100], [1, t(r`$10^9$ ist $1000$-mal so viel wie eine Million, nicht $10$-mal.`, r`$10^9$ es $1000$ veces un millón, no $10$ veces.`, r`$10^9$ is $1000$ times a million, not $10$ times.`), () => (10 * 100) / 1000]] }),
      ],
      tipp: t(r`Geh jedes Mal mal $1000$ weiter: $1000$ Blatt, eine Million, $10^9$.`, r`Avanza cada vez por $1000$: $1000$ hojas, un millón, $10^9$.`, r`Multiply by $1000$ each time: $1000$ sheets, one million, $10^9$.`),
      schritte: [
        s(t('Tausend Blatt', 'Mil hojas', 'A thousand sheets'), t(r`Das sind $2$ Päckchen:`, r`Son $2$ paquetes:`, r`That is $2$ packs:`), r`$$2\mal5=10$$`, t(r`Der Stapel ist $10$ cm hoch.`, r`La pila mide $10$ cm.`, r`The stack is $10$ cm high.`)),
        s(t('Eine Million', 'Un millón', 'One million'), t(r`Eine Million ist $1000$-mal so viel. Der Stapel wird $1000\mal10=10\,000$ cm hoch. Das sind $100$ m, so hoch wie ein sehr großer Kirchturm.`, r`Un millón es $1000$ veces más. La pila mide $1000\mal10=10\,000$ cm. Son $100$ m, como una torre de iglesia muy alta.`, r`One million is $1000$ times as many. The stack is $1000\mal10=10\,000$ cm high. That is $100$ m, as high as a very tall church tower.`)),
        s(t('Noch einmal mal tausend', 'Otra vez por mil', 'Times a thousand again'), t(r`Jetzt sind es $1000\mal100=100\,000$ m, also $100$ km. Dort oben beginnt der Weltraum.`, r`Ahora son $1000\mal100=100\,000$ m, o sea, $100$ km. Allá arriba empieza el espacio.`, r`Now it is $1000\mal100=100\,000$ m, which is $100$ km. Up there, space begins.`)),
      ] },
  ],
};
