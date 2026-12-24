import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

/** Reihe aus n gleichen Feldern, die ersten k sind gefärbt */
const reihe = (n, k) => ({ x: [-0.02 * n, 1.02 * n], y: [-0.02 * n, 0.12 * n],
  flaechen: [{ ecken: [[0, 0], [k, 0], [k, 0.1 * n], [0, 0.1 * n]] }],
  strecken: [{ von: [0, 0], nach: [n, 0], stil: 'achse' }, { von: [0, 0.1 * n], nach: [n, 0.1 * n], stil: 'achse' }, ...Array.from({ length: n + 1 }, (_, i) => ({ von: [i, 0], nach: [i, 0.1 * n], stil: 'achse' }))] });
/** Stück einer Zahlengeraden von a bis b in n gleichen Teilen; punkte [[Zahl, Name, Lage], …], zahlen [Zahl, …] stehen darunter */
const lupe = (a, b, n, punkte, zahlen = [a, b]) => { const p = (b - a) / 296; return { x: [a - 22 * p, b + 22 * p], y: [-28 * p, 26 * p],
  strecken: [{ von: [a - 18 * p, 0], nach: [b + 18 * p, 0], stil: 'achse' }, ...Array.from({ length: n + 1 }, (_, i) => { const x = a + ((b - a) * i) / n, h = (i === 0 || i === n ? 8 : 4) * p; return { von: [x, -h], nach: [x, h], stil: 'achse' }; })],
  punkte: punkte.map(([x, name, lage = 'o']) => ({ p: [x, 0], n: name, lage })), texte: zahlen.map((z) => ({ p: [z, -6 * p], n: String(z), lage: 'u' })) }; };
/** Die ersten `anzahl` Nachkommastellen von z : n, schriftlich geteilt */
const stellen = (z, n, anzahl) => { const w = []; let rest = z % n; for (let i = 0; i < anzahl; i++) { w.push(Math.floor((rest * 10) / n)); rest = (rest * 10) % n; } return w; };
/** Bricht die Division z : n ab? */
const brichtAb = (z, n) => { let rest = z % n; for (let i = 0; i < 60 && rest; i++) rest = (rest * 10) % n; return rest === 0; };

export default {
  id: 'brueche-und-dezimalzahlen', reihe: 10, bereich: 'zahlen', farbe: 'petrol', vorher: [],
  slug: t('brueche-und-dezimalzahlen', 'fracciones-y-decimales', 'fractions-and-decimals'),
  titel: t('Brüche und Dezimalzahlen', 'Fracciones y números decimales', 'Fractions and decimals'),
  kurz: t(
    'Brüche, Dezimalzahlen und Prozente ineinander umwandeln, Perioden erkennen und Zahlen ordnen.',
    'Pasar de fracción a decimal y a porcentaje, reconocer decimales periódicos y ordenar números.',
    'Converting between fractions, decimals and percentages, spotting recurring decimals and ordering numbers.',
  ),
  suche: t(
    'Bruch Dezimalzahl Dezimalbruch Kommazahl Prozent umwandeln kürzen erweitern Periode periodisch abbrechend ordnen vergleichen Zahlenstrahl Nenner Zähler',
    'fracción decimal porcentaje convertir simplificar amplificar período periódico exacto ordenar comparar recta numérica denominador numerador',
    'fraction decimal percentage convert simplify recurring decimal terminating order compare number line denominator numerator',
  ),
  merke: [
    { titel: t('Vom Bruch zur Dezimalzahl', 'De fracción a decimal', 'From fraction to decimal'), text: [
      t(r`Es gibt zwei Wege. **Weg 1:** Erweitere oder kürze, bis unten $10$, $100$ oder $1000$ steht.`, r`Hay dos caminos. **Camino 1:** amplifica o simplifica hasta tener abajo $10$, $100$ o $1000$.`, r`There are two ways. **Way 1:** scale the fraction up or down until the bottom number is $10$, $100$ or $1000$.`),
      r`$$\frac{9}{20}=\frac{45}{100}=0.45=\pz{45}$$`,
      t(r`Hundertstel heißen auch **Prozent**. Deshalb kannst du $\pz{45}$ hier gleich ablesen.`, r`Las centésimas también se llaman **por ciento**. Por eso aquí lees enseguida $\pz{45}$.`, r`Hundredths are also called **per cent**. That is why you can read off $\pz{45}$ straight away.`),
      { figur: reihe(20, 9), alt: t('Ein Streifen aus 20 gleichen Feldern. Die ersten 9 Felder sind gefärbt.', 'Una tira de 20 casillas iguales. Las primeras 9 están coloreadas.', 'A strip of 20 equal boxes. The first 9 boxes are shaded.') },
      t(r`**Weg 2:** Teile den Zähler durch den Nenner. Das klappt immer: $\frac{7}{16}=7\geteilt16=0.4375$.`, r`**Camino 2:** divide el numerador entre el denominador. Eso funciona siempre: $\frac{7}{16}=7\geteilt16=0.4375$.`, r`**Way 2:** divide the top number by the bottom number. This always works: $\frac{7}{16}=7\geteilt16=0.4375$.`),
    ] },
    { titel: t('Von der Dezimalzahl zum Bruch', 'De decimal a fracción', 'From decimal to fraction'), text: [
      t(r`Zähle die Stellen nach dem Komma. Eine Stelle: Zehntel. Zwei Stellen: Hundertstel. Drei Stellen: Tausendstel. Kürze danach.`, r`Cuenta las cifras después de la coma. Una cifra: décimas. Dos cifras: centésimas. Tres cifras: milésimas. Después simplifica.`, r`Count the digits after the decimal point. One digit: tenths. Two digits: hundredths. Three digits: thousandths. Then simplify.`),
      r`$$0.84=\frac{84}{100}=\frac{21}{25}$$`,
    ] },
    { titel: t('Wenn es nie aufhört: die Periode', 'Si nunca termina: el período', 'When it never stops: recurring decimals'), text: [
      t(r`Manche Divisionen gehen nicht auf. Dann kommen dieselben Ziffern immer wieder. Sie heißen **Periode** und bekommen einen Strich:`, r`Algunas divisiones no terminan. Entonces las mismas cifras se repiten siempre. Forman el **período** y llevan una raya encima:`, r`Some divisions never end. Then the same digits come back again and again. We say they **recur** and draw a line over them:`),
      r`$$\frac16=0.1666\dots=0.1\overline{6}$$`, r`$$\frac{2}{11}=0.1818\dots=0.\overline{18}$$`,
      t(r`Zurück zum Bruch geht es leicht, wenn die Periode direkt nach dem Komma beginnt. Eine Ziffer gehört zu Neunteln, zwei Ziffern gehören zu Neunundneunzigsteln:`, r`Volver a la fracción es fácil si el período empieza justo después de la coma. Una cifra son novenos; dos cifras son noventa y nueveavos:`, r`Going back to a fraction is easy if the recurring part starts right after the decimal point. One digit means ninths, two digits mean ninety-ninths:`),
      r`$$0.\overline{8}=\frac89\qquad 0.\overline{63}=\frac{63}{99}=\frac{7}{11}$$`,
    ] },
    { titel: t('Hört es auf oder nicht?', '¿Termina o no?', 'Does it stop or not?'), text: [
      t(r`**Kürze zuerst** so weit wie möglich. Zerlege dann den Nenner in Primzahlen. Kommen nur $2$ und $5$ vor, hört die Dezimalzahl auf. Kommt eine andere Primzahl vor, wird sie periodisch.`, r`**Primero simplifica** todo lo posible. Luego descompón el denominador en primos. Si solo aparecen $2$ y $5$, el decimal termina. Si aparece otro primo, es periódico.`, r`**Simplify first** as far as you can. Then split the bottom number into prime factors. If there are only $2$s and $5$s, the decimal stops. If there is any other prime, it recurs.`),
      t(r`$\frac{3}{50}$ hört auf, denn $50=2\mal5\mal5$. $\frac{5}{14}$ hört nicht auf, denn in $14$ steckt eine $7$. Bei $\frac{6}{15}$ täuscht die $15$: Gekürzt ist es $\frac25=0.4$.`, r`$\frac{3}{50}$ termina, porque $50=2\mal5\mal5$. $\frac{5}{14}$ no termina, porque $14$ contiene un $7$. En $\frac{6}{15}$, el $15$ engaña: simplificada es $\frac25=0.4$.`, r`$\frac{3}{50}$ stops, because $50=2\mal5\mal5$. $\frac{5}{14}$ does not stop, because there is a $7$ in $14$. In $\frac{6}{15}$ the $15$ is misleading: simplified, it is $\frac25=0.4$.`),
    ] },
    { titel: t('Ordnen', 'Ordenar', 'Putting in order'), text: [
      t(r`Mach aus allen Zahlen Dezimalzahlen mit gleich vielen Stellen. Vergleiche dann Stelle für Stelle von links. Beispiel: $0.3=0.300$ ist größer als $0.297$.`, r`Escribe todos los números como decimales con la misma cantidad de cifras. Luego compara cifra por cifra desde la izquierda. Ejemplo: $0.3=0.300$ es mayor que $0.297$.`, r`Write all numbers as decimals with the same number of digits. Then compare digit by digit from the left. Example: $0.3=0.300$ is greater than $0.297$.`),
      { figur: lupe(0.29, 0.31, 20, [[0.297, '0.297'], [0.3, '0.3', 'u']]), alt: t('Vergrößertes Stück der Zahlengeraden von 0.29 bis 0.31 in 20 gleichen Teilen. 0.297 liegt links von 0.3.', 'Trozo ampliado de la recta numérica de 0.29 a 0.31 en 20 partes iguales. 0.297 está a la izquierda de 0.3.', 'Zoomed-in piece of the number line from 0.29 to 0.31 in 20 equal parts. 0.297 is to the left of 0.3.') },
      t(r`Zwischen zwei verschiedenen Zahlen liegen immer noch weitere. Hänge einfach eine Stelle an: Zwischen $0.29$ und $0.3$ liegt zum Beispiel $0.297$.`, r`Entre dos números distintos siempre hay más números. Basta con añadir una cifra: entre $0.29$ y $0.3$ está, por ejemplo, $0.297$.`, r`Between two different numbers there are always more numbers. Just add one more digit: $0.297$, for example, lies between $0.29$ and $0.3$.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Ada hat bei einem Memory-Spiel $7$ von $12$ Paaren gefunden. Ihr Bruder sagt: „Das ist weniger als $0.58$.“ Stimmt das?`, r`Ada encontró $7$ de $12$ parejas en un juego de memoria. Su hermano dice: «Eso es menos que $0.58$». ¿Es cierto?`, r`Ada found $7$ out of $12$ pairs in a memory game. Her brother says, “That is less than $0.58$.” Is he right?`)],
    schritte: [
      s(t('Bruch aufschreiben', 'Escribir la fracción', 'Write the fraction'), t(r`$7$ von $12$ sind $\frac{7}{12}$. In der $12$ steckt eine $3$. Es wird also periodisch.`, r`$7$ de $12$ son $\frac{7}{12}$. El $12$ contiene un $3$. Entonces será periódico.`, r`$7$ out of $12$ is $\frac{7}{12}$. There is a $3$ in $12$. So the decimal will recur.`)),
      s(t('Teilen', 'Dividir', 'Divide'), r`$$\begin{aligned}70\geteilt12&=5\ \text{R}\ 10\\100\geteilt12&=8\ \text{R}\ 4\\40\geteilt12&=3\ \text{R}\ 4\end{aligned}$$`, t(r`Der Rest $4$ kommt wieder. Ab hier folgt immer eine $3$: $\frac{7}{12}=0.58\overline{3}$.`, r`El resto $4$ se repite. Desde aquí siempre sale $3$: $\frac{7}{12}=0.58\overline{3}$.`, r`The remainder $4$ comes back. From here on you always get $3$: $\frac{7}{12}=0.58\overline{3}$.`)),
      s(t('Vergleichen', 'Comparar', 'Compare'), t(r`Mit drei Stellen: $0.583$ gegen $0.580$. Die dritte Stelle entscheidet.`, r`Con tres cifras: $0.583$ frente a $0.580$. Decide la tercera cifra.`, r`With three digits: $0.583$ against $0.580$. The third digit decides.`)),
    ],
    antwort: t(r`Der Bruder hat nicht recht. $\frac{7}{12}$ ist etwas mehr als $0.58$.`, r`El hermano no tiene razón. $\frac{7}{12}$ es un poco más que $0.58$.`, r`Her brother is wrong. $\frac{7}{12}$ is slightly more than $0.58$.`),
  },
  fehler: [
    { titel: t('Zähler und Nenner abgeschrieben', 'Copiar numerador y denominador', 'Copying the top and bottom numbers'), text: [t(r`$\frac14$ ist nicht $1.4$ und auch nicht $0.14$. Rechne $1\geteilt4=0.25$.`, r`$\frac14$ no es $1.4$ ni tampoco $0.14$. Calcula $1\geteilt4=0.25$.`, r`$\frac14$ is not $1.4$, and it is not $0.14$ either. Work out $1\geteilt4=0.25$.`)] },
    { titel: t('Länger ist nicht größer', 'Más largo no es mayor', 'Longer is not larger'), text: [t(r`$0.137$ hat mehr Ziffern als $0.4$, ist aber kleiner. Schreib $0.400$, dann siehst du es.`, r`$0.137$ tiene más cifras que $0.4$, pero es menor. Escribe $0.400$ y lo verás.`, r`$0.137$ has more digits than $0.4$, but it is smaller. Write $0.400$ and you will see it.`)] },
    { titel: t('Den Strich vergessen', 'Olvidar la raya', 'Leaving out the line'), text: [t(r`$0.3$ und $0.\overline{3}$ sind verschieden: $0.3=\frac{3}{10}$, aber $0.\overline{3}=\frac13$.`, r`$0.3$ y $0.\overline{3}$ son distintos: $0.3=\frac{3}{10}$, pero $0.\overline{3}=\frac13$.`, r`$0.3$ and $0.\overline{3}$ are different: $0.3=\frac{3}{10}$, but $0.\overline{3}=\frac13$.`)] },
  ],
  aufgaben: [
    { id: 'leds', niveau: 1, punkte: 4, rechner: false,
      titel: t('Die Lichtleiste', 'La tira de luces', 'The light strip'),
      aufgabe: [t(r`Eine Lichtleiste hat $25$ gleiche LEDs. Heute leuchten nur die ersten $11$.`, r`Una tira de luces tiene $25$ LED iguales. Hoy solo están encendidos los primeros $11$.`, r`A light strip has $25$ equal LEDs. Today only the first $11$ are on.`),
        { figur: reihe(25, 11), alt: t('Ein Streifen aus 25 gleichen Feldern. Die ersten 11 sind gefärbt.', 'Una tira de 25 casillas iguales. Las primeras 11 están coloreadas.', 'A strip of 25 equal boxes. The first 11 are shaded.') }],
      felder: [
        zahl(t('Welcher Anteil leuchtet? Schreib ihn als Dezimalzahl.', '¿Qué parte está encendida? Escríbela como decimal.', 'What share is on? Write it as a decimal.'), 0.44, () => stellen(11, 25, 2)[0] / 10 + stellen(11, 25, 2)[1] / 100, { fallen: [[0.11, t(r`Es sind $11$ von $25$, nicht $11$ von $100$. Erweitere zuerst.`, r`Son $11$ de $25$, no $11$ de $100$. Primero amplifica.`, r`It is $11$ out of $25$, not $11$ out of $100$. Scale up first.`), () => 11 / 100]] }),
        zahl(t('Wie viel Prozent sind das?', '¿Qué porcentaje es?', 'What percentage is that?'), 44, (m) => m.nullstellen((p) => (25 / 100) * p - 11, 0, 100)[0], { prozent: true, einheit: '%', fallen: [[11, t('So viele LEDs sind es. Gefragt sind Hundertstel.', 'Esa es la cantidad de LED. Se piden centésimas.', 'That is the number of LEDs. The question asks for hundredths.'), () => 11]] }),
        zahl(t('Welcher Anteil ist dunkel? Schreib ihn als Bruch.', '¿Qué parte está apagada? Escríbela como fracción.', 'What share is off? Write it as a fraction.'), 0.56, () => 1 - 11 / 25, { zeige: r`\frac{14}{25}`, fallen: [[0.44, t('Das ist der Anteil, der leuchtet.', 'Esa es la parte encendida.', 'That is the share that is on.'), () => 11 / 25]] }),
        zahl(t(r`Bei einer Leiste mit $50$ LEDs ist ein Anteil von $0.06$ defekt. Wie viele LEDs sind das?`, r`En una tira de $50$ LED falla una parte de $0.06$. ¿Cuántos LED son?`, r`On a strip with $50$ LEDs, a share of $0.06$ is broken. How many LEDs is that?`), 3, (m) => m.nullstellen((x) => x / 50 - 0.06, 0, 50)[0], { fallen: [[30, t(r`$0.06$ sind $6$ Hundertstel, nicht $6$ Zehntel.`, r`$0.06$ son $6$ centésimas, no $6$ décimas.`, r`$0.06$ is $6$ hundredths, not $6$ tenths.`), () => 0.6 * 50], [6, t(r`$6$ von $100$ wären richtig. Hier sind es aber nur $50$ LEDs.`, r`Serían $6$ de $100$. Pero aquí solo hay $50$ LED.`, r`It would be $6$ out of $100$. But here there are only $50$ LEDs.`), () => 0.06 * 100]] }),
      ],
      tipp: t(r`Mach aus $25$ Teilen $100$ Teile. Mit welcher Zahl geht das?`, r`Convierte $25$ partes en $100$ partes. ¿Con qué número se logra?`, r`Turn $25$ parts into $100$ parts. Which number do you need?`),
      schritte: [
        s(t('Auf Hundertstel erweitern', 'Pasar a centésimas', 'Change to hundredths'), r`$$\frac{11}{25}=\frac{44}{100}=0.44=\pz{44}$$`),
        s(t('Der dunkle Teil', 'La parte apagada', 'The dark part'), r`$$\frac{25}{25}-\frac{11}{25}=\frac{14}{25}$$`),
        s(t('Die andere Leiste', 'La otra tira', 'The other strip'), r`$$0.06=\frac{6}{100}=\frac{3}{50}$$`, t(r`Von $50$ LEDs sind also $3$ defekt.`, r`Entonces, de $50$ LED fallan $3$.`, r`So $3$ of the $50$ LEDs are broken.`)),
      ] },
    { id: 'zoll', niveau: 1, punkte: 5, rechner: false,
      titel: t('Ein Lineal in Zoll', 'Una regla en pulgadas', 'A ruler in inches'),
      aufgabe: [t(r`Auf manchen Linealen ist ein Zoll in $8$ gleiche Teile geteilt. Das Bild zeigt das Stück von $2$ bis $3$ Zoll.`, r`En algunas reglas, una pulgada está dividida en $8$ partes iguales. El dibujo muestra el trozo de $2$ a $3$ pulgadas.`, r`On some rulers, one inch is divided into $8$ equal parts. The picture shows the piece from $2$ to $3$ inches.`),
        { figur: lupe(2, 3, 8, [[2.375, 'A'], [2.75, 'B']]), alt: t('Stück eines Lineals von 2 bis 3 in 8 gleichen Teilen. A sitzt auf dem dritten Strich nach der 2, B auf dem sechsten.', 'Trozo de una regla de 2 a 3 dividido en 8 partes iguales. A está en la tercera marca después del 2 y B en la sexta.', 'Piece of a ruler from 2 to 3 in 8 equal parts. A is on the third mark after 2, B on the sixth.') }],
      felder: [
        zahl(t('Wie lang ist ein kleines Teil? Antworte als Dezimalzahl.', '¿Cuánto mide una parte pequeña? Responde con un decimal.', 'How long is one small part? Answer with a decimal.'), 0.125, () => 1 / 8, { einheit: t('Zoll', 'pulgadas', 'inches'), fallen: [[0.1, t(r`Es sind $8$ Teile, nicht $10$.`, r`Son $8$ partes, no $10$.`, r`There are $8$ parts, not $10$.`), () => 1 / 10], [0.18, t(r`$\frac18$ heißt $1\geteilt8$. Zähler und Nenner stehen nicht einfach nach dem Komma.`, r`$\frac18$ significa $1\geteilt8$. El numerador y el denominador no se ponen sin más después de la coma.`, r`$\frac18$ means $1\geteilt8$. You cannot just write both numbers after the decimal point.`)]] }),
        zahl(t(r`Welche Zahl gehört zu $A$?`, r`¿Qué número corresponde a $A$?`, r`Which number belongs to $A$?`), 2.375, () => 2 + 0.125 + 0.125 + 0.125, { fallen: [[2.3, t('Die Teile sind Achtel, keine Zehntel.', 'Las partes son octavos, no décimas.', 'The parts are eighths, not tenths.')], [0.375, t(r`Die zwei ganzen Zoll fehlen noch.`, r`Faltan las dos pulgadas enteras.`, r`The two whole inches are still missing.`), () => 3 / 8]] }),
        zahl(t(r`Welche Zahl gehört zu $B$?`, r`¿Qué número corresponde a $B$?`, r`Which number belongs to $B$?`), 2.75, () => 3 - 0.125 - 0.125, { fallen: [[2.6, t(r`$\frac68$ sind nicht $0.6$. Kürze zuerst.`, r`$\frac68$ no son $0.6$. Simplifica primero.`, r`$\frac68$ is not $0.6$. Simplify first.`)]] }),
        zahl(t(r`Wie viele Achtel sind es von $0$ bis $A$?`, r`¿Cuántos octavos hay de $0$ a $A$?`, r`How many eighths are there from $0$ to $A$?`), 19, (m) => Math.round(m.nullstellen((n) => n / 8 - 2.375, 0, 40)[0]), { fallen: [[3, t(r`Das sind nur die Teile nach der $2$.`, r`Esas son solo las partes después del $2$.`, r`Those are only the parts after $2$.`), () => 3], [5, t(r`Zwei ganze Zoll haben nicht $2$, sondern $16$ Achtel.`, r`Dos pulgadas enteras no son $2$ octavos, sino $16$.`, r`Two whole inches are not $2$ eighths but $16$.`), () => 2 + 3]] }),
      ],
      tipp: t('Zähle die kleinen Teile nach der 2.', 'Cuenta las partes pequeñas después del 2.', 'Count the small parts after 2.'),
      schritte: [
        s(t('Ein Teil', 'Una parte', 'One part'), r`$$\frac18=1\geteilt8=0.125$$`),
        s(t('A ablesen', 'Leer A', 'Read off A'), r`$$2+\frac38=2+0.375=2.375$$`),
        s(t('B ablesen', 'Leer B', 'Read off B'), r`$$2+\frac68=2+\frac34=2.75$$`),
        s(t('In Achteln', 'En octavos', 'In eighths'), r`$$2+\frac38=\frac{16}{8}+\frac38=\frac{19}{8}$$`),
      ] },
    { id: 'stunden', niveau: 2, punkte: 4, rechner: false,
      titel: t('Stunden mit Komma', 'Horas con decimales', 'Hours with a decimal point'),
      aufgabe: [t(r`Eine App zeigt die Länge von Podcasts in Stunden an, zum Beispiel $1.5$ h. Eine Stunde hat $60$ Minuten.`, r`Una aplicación muestra la duración de los pódcast en horas, por ejemplo $1.5$ h. Una hora tiene $60$ minutos.`, r`An app shows the length of podcasts in hours, for example $1.5$ h. One hour has $60$ minutes.`)],
      felder: [
        zahl(t(r`Wie viele Minuten sind $1.4$ h?`, r`¿Cuántos minutos son $1.4$ h?`, r`How many minutes is $1.4$ h?`), 84, () => 60 + (60 / 10) * 4, { einheit: 'min', fallen: [[140, t(r`Eine Stunde hat $60$ Minuten, nicht $100$.`, r`Una hora tiene $60$ minutos, no $100$.`, r`An hour has $60$ minutes, not $100$.`), () => 1.4 * 100], [64, t(r`$0.4$ h sind nicht $4$ Minuten, sondern $4$ Zehntel von $60$ Minuten.`, r`$0.4$ h no son $4$ minutos, sino $4$ décimas de $60$ minutos.`, r`$0.4$ h is not $4$ minutes but $4$ tenths of $60$ minutes.`), () => 60 + 4]] }),
        zahl(t(r`Wie viele Minuten sind $\frac23$ h?`, r`¿Cuántos minutos son $\frac23$ h?`, r`How many minutes is $\frac23$ h?`), 40, () => 60 - 60 / 3, { einheit: 'min', fallen: [[20, t('Das ist nur ein Drittel.', 'Eso es solo un tercio.', 'That is only one third.'), () => 60 / 3], [23, t(r`$\frac23$ h ist ein Bruch von $60$ Minuten.`, r`$\frac23$ h es una fracción de $60$ minutos.`, r`$\frac23$ h is a fraction of $60$ minutes.`)]] }),
        zahl(t(r`Eine Folge dauert $1$ h $12$ min. Was zeigt die App in Stunden an?`, r`Un episodio dura $1$ h $12$ min. ¿Qué muestra la aplicación en horas?`, r`An episode lasts $1$ h $12$ min. What does the app show in hours?`), 1.2, (m) => m.nullstellen((x) => 60 * x - 72, 0, 5)[0], { einheit: 'h', fallen: [[1.12, t(r`$12$ Minuten sind nicht $12$ Hundertstel einer Stunde.`, r`$12$ minutos no son $12$ centésimas de una hora.`, r`$12$ minutes is not $12$ hundredths of an hour.`), () => 1 + 12 / 100]] }),
        zahl(t(r`Die Werbung dauert $0.15$ h. Wie viele Minuten sind das?`, r`La publicidad dura $0.15$ h. ¿Cuántos minutos son?`, r`The adverts last $0.15$ h. How many minutes is that?`), 9, () => (60 / 100) * 15, { einheit: 'min', fallen: [[15, t(r`$0.15$ h sind $15$ Hundertstel von $60$ Minuten.`, r`$0.15$ h son $15$ centésimas de $60$ minutos.`, r`$0.15$ h is $15$ hundredths of $60$ minutes.`), () => 15]] }),
      ],
      tipp: t(r`$0.1$ h ist ein Zehntel von $60$ Minuten.`, r`$0.1$ h es una décima parte de $60$ minutos.`, r`$0.1$ h is one tenth of $60$ minutes.`),
      schritte: [
        s(t('Ein Zehntel', 'Una décima', 'One tenth'), t(r`$0.1$ h sind $6$ min. Also:`, r`$0.1$ h son $6$ min. Entonces:`, r`$0.1$ h is $6$ min. So:`), r`$$60+4\mal6=84$$`),
        s(t('Zwei Drittel', 'Dos tercios', 'Two thirds'), r`$$60\geteilt3\mal2=40$$`),
        s(t('Zurück in Stunden', 'De vuelta a horas', 'Back to hours'), r`$$\frac{12}{60}=\frac15=0.2$$`, t(r`Die App zeigt $1.2$ h.`, r`La aplicación muestra $1.2$ h.`, r`The app shows $1.2$ h.`)),
        s(t('Werbung', 'Publicidad', 'Adverts'), r`$$0.15\mal60=9$$`),
      ] },
    { id: 'downloads', niveau: 2, punkte: 4, rechner: false,
      titel: t('Wer ist zuerst fertig?', '¿Quién termina primero?', 'Who finishes first?'),
      aufgabe: [t('Vier Geräte laden dasselbe Spiel herunter. Die Tabelle zeigt, welcher Anteil schon da ist.', 'Cuatro aparatos descargan el mismo juego. La tabla muestra qué parte ya está lista.', 'Four devices are downloading the same game. The table shows how much has arrived so far.'),
        { tabelle: [[t('Gerät', 'Aparato', 'Device'), t('Anteil', 'Parte', 'Share')], [t('Handy', 'Celular', 'Phone'), r`$0.42$`], ['Laptop', r`$\frac{5}{12}$`], ['Tablet', r`$0.4\overline{2}$`], [t('Konsole', 'Consola', 'Console'), r`$\frac37$`]] }],
      felder: [
        wahl(t('Welches Gerät ist am weitesten?', '¿Qué aparato va más adelantado?', 'Which device is furthest ahead?'), [t('Handy', 'Celular', 'Phone'), 'Laptop', 'Tablet', t('Konsole', 'Consola', 'Console')], 3, () => { const w = [0.42, 5 / 12, 0.42222222222, 3 / 7]; return w.indexOf(Math.max(...w)); }, { warum: [t(r`Rechne $3\geteilt7$ aus und vergleiche.`, r`Calcula $3\geteilt7$ y compara.`, r`Work out $3\geteilt7$ and compare.`), t(r`$5\geteilt12$ beginnt mit $0.41$. Das ist wenig.`, r`$5\geteilt12$ empieza por $0.41$. Es poco.`, r`$5\geteilt12$ starts with $0.41$. That is not much.`), t(r`Knapp daneben. $3\geteilt7$ ist noch etwas größer.`, r`Casi. $3\geteilt7$ es un poco mayor.`, r`Close. $3\geteilt7$ is slightly larger.`), null] }),
        wahl(t('Welches Gerät liegt am weitesten zurück?', '¿Qué aparato va más atrasado?', 'Which device is furthest behind?'), [t('Handy', 'Celular', 'Phone'), 'Laptop', 'Tablet', t('Konsole', 'Consola', 'Console')], 1, () => { const w = [0.42, 5 / 12, 0.42222222222, 3 / 7]; return w.indexOf(Math.min(...w)); }, { warum: [t(r`$0.42$ hat nur zwei Stellen, ist aber nicht am kleinsten.`, r`$0.42$ solo tiene dos cifras, pero no es el menor.`, r`$0.42$ has only two digits, but it is not the smallest.`), null, t(r`$0.4\overline{2}=0.4222\dots$ ist größer als $0.42$.`, r`$0.4\overline{2}=0.4222\dots$ es mayor que $0.42$.`, r`$0.4\overline{2}=0.4222\dots$ is greater than $0.42$.`), t(r`$3\geteilt7$ ist hier der größte Wert.`, r`$3\geteilt7$ es aquí el valor mayor.`, r`$3\geteilt7$ is the largest value here.`)] }),
        wahl(t(r`Welche Zahl liegt zwischen $0.42$ und $0.4\overline{2}$?`, r`¿Qué número está entre $0.42$ y $0.4\overline{2}$?`, r`Which number lies between $0.42$ and $0.4\overline{2}$?`), [r`$0.419$`, r`$0.423$`, r`$0.421$`, r`$0.43$`], 2, () => [0.419, 0.423, 0.421, 0.43].findIndex((x) => x > 0.42 && x < 0.42222222222), { warum: [t(r`$0.419$ ist kleiner als $0.420$.`, r`$0.419$ es menor que $0.420$.`, r`$0.419$ is less than $0.420$.`), t(r`$0.423$ ist größer als $0.4222\dots$`, r`$0.423$ es mayor que $0.4222\dots$`, r`$0.423$ is greater than $0.4222\dots$`), null, t('Schon die zweite Stelle ist zu groß.', 'Ya la segunda cifra es demasiado grande.', 'The second digit is already too big.')] }),
      ],
      tipp: t('Schreibe alle vier Zahlen mit vier Stellen nach dem Komma.', 'Escribe los cuatro números con cuatro cifras después de la coma.', 'Write all four numbers with four digits after the decimal point.'),
      schritte: [
        s(t('Umwandeln', 'Convertir', 'Convert'), r`$$5\geteilt12=0.4166\dots$$`, r`$$3\geteilt7=0.4285\dots$$`),
        s(t('Ordnen', 'Ordenar', 'Put in order'), r`$$\begin{aligned}0.4166\dots&<0.4200\\0.4200&<0.4222\dots\\0.4222\dots&<0.4285\dots\end{aligned}$$`, t('Die Konsole ist vorn, der Laptop ist hinten.', 'La consola va primera; el laptop, último.', 'The console is in front, the laptop is last.')),
        s(t('Dazwischen', 'En medio', 'In between'), r`$$0.4200<0.4210<0.4222\dots$$`),
      ] },
    { id: 'periode', niveau: 2, punkte: 5, rechner: false,
      titel: t('Ziffern ohne Ende', 'Cifras sin fin', 'Digits without end'),
      aufgabe: [t('Hier geht es um Zahlen, die nie aufhören. Der Strich steht über den Ziffern, die sich wiederholen.', 'Aquí hay números que nunca terminan. La raya está sobre las cifras que se repiten.', 'This is about numbers that never end. The line is drawn over the digits that repeat.')],
      felder: [
        wahl(t(r`Welche Zahl ist genau $\frac{8}{15}$?`, r`¿Qué número es exactamente $\frac{8}{15}$?`, r`Which number is exactly $\frac{8}{15}$?`), [r`$0.\overline{53}$`, r`$0.5\overline{3}$`, r`$0.533$`, r`$0.\overline{5}$`], 1, () => { const z = stellen(8, 15, 8).join(''); return ['53535353', '53333333', '53300000', '55555555'].indexOf(z); }, { warum: [t(r`Das wäre $0.535353\dots$ Die $5$ kommt aber nur einmal vor.`, r`Eso sería $0.535353\dots$ Pero el $5$ aparece una sola vez.`, r`That would be $0.535353\dots$ But the $5$ appears only once.`), null, t('Hier hört die Zahl auf. Der Rest wird aber nie null.', 'Aquí el número termina. Pero el resto nunca llega a cero.', 'This number stops. But the remainder never becomes zero.'), t(r`Nach der $5$ folgen nur Dreien.`, r`Después del $5$ solo vienen treses.`, r`After the $5$ there are only threes.`)] }),
        zahl(t(r`Schreibe $0.\overline{5}$ als Bruch.`, r`Escribe $0.\overline{5}$ como fracción.`, r`Write $0.\overline{5}$ as a fraction.`), 5 / 9, () => Array.from({ length: 18 }, (_, i) => 5 / 10 ** (i + 1)).reduce((a, b) => a + b), { zeige: r`\frac59`, tol: 1e-6, fallen: [[0.5, t(r`$\frac{5}{10}$ ist $0.5$ ohne Strich.`, r`$\frac{5}{10}$ es $0.5$ sin raya.`, r`$\frac{5}{10}$ is $0.5$ without the line.`), () => 5 / 10]] }),
        zahl(t(r`Schreibe $0.\overline{24}$ als gekürzten Bruch.`, r`Escribe $0.\overline{24}$ como fracción simplificada.`, r`Write $0.\overline{24}$ as a fraction in its lowest terms.`), 8 / 33, () => Array.from({ length: 9 }, (_, i) => 24 / 100 ** (i + 1)).reduce((a, b) => a + b), { zeige: r`\frac{8}{33}`, tol: 1e-6, fallen: [[0.24, t(r`$\frac{24}{100}$ hört auf. Mit Strich gehören zwei Ziffern zu Neunundneunzigsteln.`, r`$\frac{24}{100}$ termina. Con la raya, dos cifras son noventa y nueveavos.`, r`$\frac{24}{100}$ stops. With the line, two digits mean ninety-ninths.`), () => 24 / 100]] }),
        zahl(t(r`Es ist $\frac37=0.\overline{428571}$. Welche Ziffer steht an der $20$. Stelle nach dem Komma?`, r`Se cumple $\frac37=0.\overline{428571}$. ¿Qué cifra ocupa el lugar $20$ después de la coma?`, r`We have $\frac37=0.\overline{428571}$. Which digit is in place $20$ after the decimal point?`), 2, () => stellen(3, 7, 20)[19], { fallen: [[1, t(r`Eine Runde hat $6$ Ziffern. Nach $18$ Ziffern beginnt eine neue Runde. Zähle von dort weiter.`, r`Una vuelta tiene $6$ cifras. Después de $18$ cifras empieza una vuelta nueva. Sigue contando desde ahí.`, r`One round has $6$ digits. After $18$ digits a new round starts. Keep counting from there.`), () => stellen(3, 7, 18)[17]]] }),
      ],
      tipp: t('Teile schriftlich. Sobald ein Rest zum zweiten Mal kommt, beginnt alles von vorn.', 'Haz la división escrita. Cuando un resto sale por segunda vez, todo vuelve a empezar.', 'Use long division. As soon as a remainder appears for the second time, everything starts again.'),
      schritte: [
        s(t('Teilen', 'Dividir', 'Divide'), r`$$\begin{aligned}80\geteilt15&=5\ \text{R}\ 5\\50\geteilt15&=3\ \text{R}\ 5\end{aligned}$$`, t(r`Der Rest $5$ bleibt. Also: $\frac{8}{15}=0.5\overline{3}$.`, r`El resto $5$ se mantiene. Entonces: $\frac{8}{15}=0.5\overline{3}$.`, r`The remainder $5$ stays. So $\frac{8}{15}=0.5\overline{3}$.`)),
        s(t('Neuntel', 'Novenos', 'Ninths'), r`$$0.\overline{5}=\frac59$$`),
        s(t('Neunundneunzigstel', 'Noventa y nueveavos', 'Ninety-ninths'), r`$$0.\overline{24}=\frac{24}{99}=\frac{8}{33}$$`),
        s(t('Runden zählen', 'Contar vueltas', 'Count the rounds'), t(r`Die Periode hat $6$ Ziffern. $3$ Runden sind $18$ Ziffern. Die $20$. Ziffer ist die zweite in der nächsten Runde: $4$, dann $2$.`, r`El período tiene $6$ cifras. $3$ vueltas son $18$ cifras. La cifra número $20$ es la segunda de la vuelta siguiente: $4$ y luego $2$.`, r`The recurring part has $6$ digits. $3$ rounds make $18$ digits. Digit number $20$ is the second one in the next round: $4$, then $2$.`)),
      ] },
    { id: 'nenner', niveau: 3, punkte: 5, rechner: false,
      titel: t('Der Nenner verrät es', 'El denominador lo revela', 'The denominator tells you'),
      aufgabe: [t('Entscheide ohne lange Rechnung, ob eine Dezimalzahl aufhört oder periodisch wird.', 'Decide sin hacer cálculos largos si un decimal termina o es periódico.', 'Decide without long calculations whether a decimal stops or recurs.')],
      felder: [
        wahl(t('Welcher Bruch hört als Dezimalzahl auf?', '¿Qué fracción termina al escribirla como decimal?', 'Which fraction stops as a decimal?'), [r`$\frac56$`, r`$\frac{7}{18}$`, r`$\frac{4}{21}$`, r`$\frac{13}{80}$`], 3, () => [[5, 6], [7, 18], [4, 21], [13, 80]].findIndex(([z, n]) => brichtAb(z, n)), { warum: [t(r`In $6$ steckt eine $3$.`, r`$6$ contiene un $3$.`, r`There is a $3$ in $6$.`), t(r`In $18$ steckt eine $3$.`, r`$18$ contiene un $3$.`, r`There is a $3$ in $18$.`), t(r`In $21$ stecken eine $3$ und eine $7$.`, r`$21$ contiene un $3$ y un $7$.`, r`There are a $3$ and a $7$ in $21$.`), null] }),
        zahl(t(r`Schreibe $\frac{21}{28}$ als Dezimalzahl.`, r`Escribe $\frac{21}{28}$ como decimal.`, r`Write $\frac{21}{28}$ as a decimal.`), 0.75, () => stellen(21, 28, 6).reduce((a, z, i) => a + z / 10 ** (i + 1), 0), { fallen: [[0.21, t(r`Unten steht $28$, nicht $100$. Kürze zuerst mit $7$.`, r`Abajo está $28$, no $100$. Primero simplifica por $7$.`, r`The bottom number is $28$, not $100$. Divide both numbers by $7$ first.`), () => 21 / 100]] }),
        zahl(t(r`Wie viele der elf Brüche $\frac12,\ \frac13,\ \frac14,\ \dots,\ \frac{1}{12}$ hören als Dezimalzahl auf?`, r`¿Cuántas de las once fracciones $\frac12,\ \frac13,\ \frac14,\ \dots,\ \frac{1}{12}$ terminan al escribirlas como decimal?`, r`How many of the eleven fractions $\frac12,\ \frac13,\ \frac14,\ \dots,\ \frac{1}{12}$ stop as decimals?`), 5, () => { let k = 0; for (let n = 2; n <= 12; n++) if (brichtAb(1, n)) k++; return k; }, { fallen: [[6, t(r`Wer alle geraden Nenner nimmt, hat auch $6$ und $12$ dabei. Dort steckt eine $3$. Und die $5$ fehlt.`, r`Si tomas todos los denominadores pares, incluyes $6$ y $12$, que contienen un $3$. Y falta el $5$.`, r`If you take all even bottom numbers, you include $6$ and $12$, which contain a $3$. And $5$ is missing.`), () => [2, 4, 6, 8, 10, 12].length]] }),
        zahl(t(r`Welche kleinste ganze Zahl größer als $0$ musst du für $n$ einsetzen, damit $\frac{n}{12}$ aufhört?`, r`¿Cuál es el menor número entero mayor que $0$ que puedes poner en lugar de $n$ para que $\frac{n}{12}$ termine?`, r`What is the smallest whole number greater than $0$ that you can use for $n$ so that $\frac{n}{12}$ stops?`), 3, () => { let n = 1; while (!brichtAb(n, 12)) n++; return n; }, { fallen: [[12, t(r`Das klappt auch, aber es geht kleiner. Nur die $3$ muss sich wegkürzen.`, r`También funciona, pero hay uno menor. Solo hay que eliminar el $3$ al simplificar.`, r`That works too, but there is a smaller one. Only the $3$ has to cancel.`)], [2, t(r`$\frac{2}{12}=\frac16$. Die $3$ ist noch da.`, r`$\frac{2}{12}=\frac16$. El $3$ sigue ahí.`, r`$\frac{2}{12}=\frac16$. The $3$ is still there.`)]] }),
      ],
      tipp: t(r`Kürze zuerst. Suche dann im Nenner nach Primzahlen außer $2$ und $5$.`, r`Primero simplifica. Luego busca en el denominador primos distintos de $2$ y $5$.`, r`Simplify first. Then look for primes other than $2$ and $5$ in the bottom number.`),
      schritte: [
        s(t('Nenner zerlegen', 'Descomponer el denominador', 'Split the bottom number'), t(r`$80=2\mal2\mal2\mal2\mal5$. Also hört $\frac{13}{80}=0.1625$ auf.`, r`$80=2\mal2\mal2\mal2\mal5$. Entonces $\frac{13}{80}=0.1625$ termina.`, r`$80=2\mal2\mal2\mal2\mal5$. So $\frac{13}{80}=0.1625$ stops.`)),
        s(t('Erst kürzen', 'Primero simplificar', 'Simplify first'), r`$$\frac{21}{28}=\frac34=0.75$$`),
        s(t('Alle Nenner durchgehen', 'Revisar los denominadores', 'Go through the bottom numbers'), t(r`Nur $2$, $4$, $5$, $8$ und $10$ bestehen aus Zweien und Fünfen. Das sind $5$ Brüche.`, r`Solo $2$, $4$, $5$, $8$ y $10$ están formados por doses y cincos. Son $5$ fracciones.`, r`Only $2$, $4$, $5$, $8$ and $10$ are made of twos and fives. That is $5$ fractions.`)),
        s(t('Die Drei loswerden', 'Eliminar el tres', 'Getting rid of the three'), t(r`$12=2\mal2\mal3$. Mit $n=3$ kürzt sich die $3$ weg:`, r`$12=2\mal2\mal3$. Con $n=3$, el $3$ se elimina:`, r`$12=2\mal2\mal3$. With $n=3$ the $3$ cancels:`), r`$$\frac{3}{12}=\frac14=0.25$$`),
      ] },
  ],
};
