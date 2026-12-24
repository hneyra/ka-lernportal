import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const summe = (l) => l.reduce((a, b) => a + b, 0);
const mittel = (l) => summe(l) / l.length;
/** Median durch Abstreichen von außen, bis ein oder zwei Werte übrig sind */
const median = (l) => { let q = [...l].sort((a, b) => a - b); while (q.length > 2) q = q.slice(1, -1); return summe(q) / q.length; };
const haeufigster = (l) => [...new Set(l)].sort((a, b) => l.filter((x) => x === b).length - l.filter((x) => x === a).length)[0];
const spannweite = (l) => Math.max(...l) - Math.min(...l);
/** Säulendiagramm mit waagerechten Hilfslinien; linie = gestrichelte Höhe */
const saeulen = (werte, namen, oben, { einheitX = 1, dy = 1, linie, achseX, achseY, zeigen = false } = {}) => {
  const b = 0.64, n = werte.length, h = (v) => v * dy;
  return { x: [-1.1, n * einheitX + 0.5], y: [achseX ? -1.7 : -0.9, h(oben) + (achseY ? 1.1 : 0.6)],
    flaechen: werte.map((v, i) => { const x = 0.2 + i * einheitX; return { ecken: [[x, 0], [x + b, 0], [x + b, h(v)], [x, h(v)]] }; }).filter((f, i) => werte[i] > 0),
    strecken: [...Array.from({ length: oben }, (_, i) => ({ von: [0, h(i + 1)], nach: [n * einheitX, h(i + 1)], stil: 'hilf' })), ...werte.flatMap((v, i) => { const x = 0.2 + i * einheitX; return v ? [{ von: [x, 0], nach: [x, h(v)] }, { von: [x, h(v)], nach: [x + b, h(v)] }, { von: [x + b, h(v)], nach: [x + b, 0] }] : []; }), { von: [0, 0], nach: [n * einheitX, 0], stil: 'achse' }, { von: [0, 0], nach: [0, h(oben)], stil: 'achse' }, ...(linie ? [{ von: [0, h(linie)], nach: [n * einheitX, h(linie)], stil: 'sek' }] : [])],
    texte: [...Array.from({ length: oben + 1 }, (_, i) => ({ p: [0, h(i)], n: String(i), lage: 'l' })), ...namen.map((q, i) => ({ p: [0.2 + i * einheitX + b / 2, 0], n: q, lage: 'u' })), ...(zeigen ? werte.map((v, i) => ({ p: [0.2 + i * einheitX + b / 2, h(v)], n: String(v), lage: 'o' })) : []), ...(achseX ? [{ p: [(n * einheitX) / 2, -0.75], n: achseX, lage: 'u' }] : []), ...(achseY ? [{ p: [-0.9, h(oben) + 0.5], n: achseY, lage: 'r' }] : [])] };
};

const REGEN = [1, 0, 4, 2, 8];
const EIER = [4, 6, 6, 3, 6, 1, 9], EIER2 = [4, 6, 6, 3, 6, 1, 2];
const PIZZA = [2, 6, 5, 4, 3], KINDER = PIZZA.flatMap((n, i) => Array(n).fill(i + 1));
const GELD = [10, 12, 12, 15, 16];

export default {
  id: 'mittelwert-und-median', reihe: 150, bereich: 'daten', farbe: 'pink', vorher: ['mit-bruechen-rechnen'],
  slug: t('mittelwert-und-median', 'media-y-mediana', 'mean-and-median'),
  titel: t('Mittelwert und Median', 'Media y mediana', 'Mean and median'),
  kurz: t(
    'Viele Werte mit einer Zahl beschreiben und wissen, welche Zahl wann passt.',
    'Describir muchos valores con un solo número y saber cuál conviene en cada caso.',
    'Describing many values with one number and knowing which number fits when.',
  ),
  suche: t(
    'Mittelwert Durchschnitt arithmetisches Mittel Median Zentralwert Modalwert Spannweite Minimum Maximum Säulendiagramm Häufigkeit Ausreißer',
    'media promedio media aritmética mediana moda rango mínimo máximo gráfico de barras frecuencia valor atípico',
    'mean average median mode range minimum maximum bar chart frequency outlier',
  ),
  merke: [
    { titel: t('Der Mittelwert: gerecht verteilt', 'La media: repartir por igual', 'The mean: sharing equally'), text: [
      t(r`Der **Mittelwert** sagt, wie viel jeder hätte, wenn alle gleich viel bekämen. Addiere alle Werte und teile durch ihre Anzahl. Bei $2$, $7$ und $3$ ist es:`, r`La **media** dice cuánto tendría cada uno si todos recibieran lo mismo. Suma todos los valores y divide entre la cantidad de valores. Con $2$, $7$ y $3$ es:`, r`The **mean** tells you how much each one would have if everyone got the same. Add all the values and divide by how many there are. For $2$, $7$ and $3$ it is:`),
      r`$$\frac{2+7+3}{3}=\frac{12}{3}=4$$`,
      { figur: saeulen([2, 7, 3], ['A', 'B', 'C'], 7, { einheitX: 1.4, dy: 0.5, linie: 4 }), alt: t('Drei Säulen mit den Höhen 2, 7 und 3. Eine Linie bei 4 zeigt den Mittelwert: Was bei B übersteht, füllt A und C genau auf.', 'Tres barras de alturas 2, 7 y 3. Una línea en 4 muestra la media: lo que sobra en B completa justo A y C.', 'Three bars with heights 2, 7 and 3. A line at 4 shows the mean: what sticks out at B fills up A and C exactly.') },
      t(r`Auch eine $0$ ist ein Wert und zählt mit. Umgekehrt gilt: **Summe = Mittelwert mal Anzahl.**`, r`Un $0$ también es un valor y cuenta. Al revés vale: **suma = media por cantidad de valores.**`, r`A $0$ is a value too, and it counts. The other way round: **total = mean times number of values.**`),
    ] },
    { titel: t('Der Median: die Mitte', 'La mediana: el del medio', 'The median: the middle'), text: [
      t(r`Ordne die Werte zuerst nach der Größe. Der **Median** steht genau in der Mitte. Bei $3$, $5$, $9$ ist er $5$. Gibt es zwei mittlere Werte, nimmst du die Zahl genau dazwischen. Bei $3$, $5$, $9$, $20$ ist es:`, r`Primero ordena los valores por tamaño. La **mediana** está justo en el medio. Con $3$, $5$, $9$ es $5$. Si hay dos valores en el medio, tomas el número que está justo entre ellos. Con $3$, $5$, $9$, $20$ es:`, r`First put the values in order of size. The **median** is exactly in the middle. For $3$, $5$, $9$ it is $5$. If there are two middle values, take the number exactly between them. For $3$, $5$, $9$, $20$ it is:`),
      r`$$\frac{5+9}{2}=7$$`,
      t(r`Der **Modalwert** ist der häufigste Wert. Die **Spannweite** ist der größte Wert minus der kleinste, hier $20-3=17$.`, r`La **moda** es el valor más frecuente. El **rango** es el valor mayor menos el menor; aquí, $20-3=17$.`, r`The **mode** is the most frequent value. The **range** is the largest value minus the smallest, here $20-3=17$.`),
    ] },
    { titel: t('Welche Zahl passt?', '¿Qué número conviene?', 'Which number fits?'), text: [
      t('Ein einzelner sehr großer oder sehr kleiner Wert heißt **Ausreißer**. Er zieht den Mittelwert stark mit. Der Median ändert sich dabei kaum. Darum beschreibt der Median dann besser, was üblich ist.', 'Un solo valor muy grande o muy pequeño se llama **valor atípico**. Arrastra mucho la media. La mediana casi no cambia. Por eso, en ese caso la mediana describe mejor lo habitual.', 'A single very large or very small value is called an **outlier**. It pulls the mean strongly. The median hardly changes. So in that case the median describes better what is usual.'),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`An fünf Tagen fiel so viel Regen, in Millimetern: $1$, $0$, $4$, $2$, $8$. Bestimme Mittelwert und Median. Welcher Wert ist größer, und warum?`, r`En cinco días llovió lo siguiente, en milímetros: $1$, $0$, $4$, $2$, $8$. Halla la media y la mediana. ¿Cuál es mayor y por qué?`, r`On five days this much rain fell, in millimetres: $1$, $0$, $4$, $2$, $8$. Find the mean and the median. Which is larger, and why?`)],
    schritte: [
      s(t('Mittelwert', 'Media', 'Mean'), t(r`Auch der Tag mit $0$ zählt. Es sind $5$ Werte:`, r`El día con $0$ también cuenta. Son $5$ valores:`, r`The day with $0$ counts too. There are $5$ values:`), r`$$\frac{1+0+4+2+8}{5}=\frac{15}{5}=3$$`),
      s(t('Median', 'Mediana', 'Median'), t(r`Geordnet: $0$, $1$, $2$, $4$, $8$. In der Mitte steht $2$.`, r`En orden: $0$, $1$, $2$, $4$, $8$. En el medio está $2$.`, r`In order: $0$, $1$, $2$, $4$, $8$. The middle one is $2$.`)),
      s(t('Vergleichen', 'Comparar', 'Compare'), t(r`Der Regentag mit $8$ mm zieht den Mittelwert nach oben. Dem Median ist egal, wie groß der größte Wert ist.`, r`El día con $8$ mm de lluvia sube la media. A la mediana no le importa qué tan grande es el valor mayor.`, r`The day with $8$ mm of rain pulls the mean up. The median does not care how large the largest value is.`)),
    ],
    antwort: t(r`Der Mittelwert ist $3$ mm, der Median $2$ mm. Der eine Tag mit viel Regen macht den Mittelwert größer.`, r`La media es $3$ mm y la mediana, $2$ mm. El único día con mucha lluvia hace mayor la media.`, r`The mean is $3$ mm, the median $2$ mm. The one day with a lot of rain makes the mean larger.`),
  },
  fehler: [
    { titel: t('Median ohne Ordnen bestimmt', 'Hallar la mediana sin ordenar', 'Finding the median without ordering'), text: [t(r`Bei $9$, $2$, $4$ ist der Median nicht $2$. Geordnet heißt es $2$, $4$, $9$, also ist er $4$.`, r`Con $9$, $2$, $4$, la mediana no es $2$. En orden es $2$, $4$, $9$; entonces es $4$.`, r`For $9$, $2$, $4$ the median is not $2$. In order it is $2$, $4$, $9$, so it is $4$.`)] },
    { titel: t('Die Null weggelassen', 'Dejar fuera el cero', 'Leaving out the zero'), text: [t(r`$0$, $6$ und $6$ haben den Mittelwert $12\geteilt3=4$, nicht $12\geteilt2=6$.`, r`$0$, $6$ y $6$ tienen la media $12\geteilt3=4$, no $12\geteilt2=6$.`, r`$0$, $6$ and $6$ have the mean $12\geteilt3=4$, not $12\geteilt2=6$.`)] },
    { titel: t('Zwei Mittelwerte einfach gemittelt', 'Promediar dos medias sin más', 'Simply averaging two means'), text: [t('Das stimmt nur, wenn beide Gruppen gleich groß sind. Sonst rechnest du erst beide Summen aus.', 'Eso solo es correcto si los dos grupos tienen el mismo tamaño. Si no, primero calculas las dos sumas.', 'That is only right if both groups are the same size. Otherwise work out both totals first.')] },
  ],
  aufgaben: [
    { id: 'huehner', niveau: 1, punkte: 4, rechner: false,
      titel: t('Eier zählen', 'Contar huevos', 'Counting eggs'),
      aufgabe: [t(r`Jonas hat eine Woche lang jeden Morgen die Eier im Hühnerstall gezählt, von Montag bis Sonntag: $4$, $6$, $6$, $3$, $6$, $1$, $9$.`, r`Jonas contó durante una semana, cada mañana, los huevos del gallinero, de lunes a domingo: $4$, $6$, $6$, $3$, $6$, $1$, $9$.`, r`Every morning for a week, from Monday to Sunday, Jonas counted the eggs in the henhouse: $4$, $6$, $6$, $3$, $6$, $1$, $9$.`)],
      felder: [
        zahl(t('Wie groß ist der Median?', '¿Cuál es la mediana?', 'What is the median?'), 6, () => median(EIER), { fallen: [[3, t('Das ist der mittlere Wert in der Liste, wie sie dasteht. Ordne zuerst.', 'Ese es el valor del medio de la lista tal como está. Primero ordena.', 'That is the middle value of the list as it stands. Put it in order first.'), () => EIER[3]]] }),
        zahl(t('An wie vielen Tagen waren es mehr Eier als im Mittel?', '¿Cuántos días hubo más huevos que el promedio?', 'On how many days were there more eggs than the mean?'), 4, () => EIER.filter((x) => x > mittel(EIER)).length, { fallen: [[5, t('So groß ist der Mittelwert. Zähle jetzt die Tage, die darüber liegen.', 'Esa es la media. Ahora cuenta los días que están por encima.', 'That is the mean. Now count the days above it.'), () => mittel(EIER)], [1, t('Du hast mit dem Median verglichen. Rechne zuerst den Mittelwert aus.', 'Comparaste con la mediana. Primero calcula la media.', 'You compared with the median. Work out the mean first.'), () => EIER.filter((x) => x > median(EIER)).length]] }),
        zahl(t(r`Jonas hat sich am Sonntag verzählt: Es waren nur $2$ Eier, nicht $9$. Wie groß ist der Mittelwert jetzt?`, r`Jonas contó mal el domingo: había solo $2$ huevos, no $9$. ¿Cuál es la media ahora?`, r`Jonas miscounted on Sunday: there were only $2$ eggs, not $9$. What is the mean now?`), 4, () => mittel(EIER2), { fallen: [[28, t('Das ist die neue Summe. Teile noch durch die Anzahl der Tage.', 'Esa es la nueva suma. Falta dividir entre la cantidad de días.', 'That is the new total. Now divide by the number of days.'), () => summe(EIER2)]] }),
        wahl(t('Was ist nach dem Verbessern noch genauso groß wie vorher?', 'Después de corregir, ¿qué sigue siendo igual que antes?', 'After the correction, what is still the same as before?'), [t('der Median', 'la mediana', 'the median'), t('der Modalwert', 'la moda', 'the mode'), t('die Spannweite', 'el rango', 'the range')], 1, () => { const g = [median, haeufigster, spannweite].map((f) => f(EIER) === f(EIER2)); return g.filter(Boolean).length === 1 ? g.indexOf(true) : -1; }, { warum: [t('Ordne neu: In der Mitte steht jetzt ein anderer Wert.', 'Ordena de nuevo: ahora hay otro valor en el medio.', 'Put them in order again: there is now a different value in the middle.'), null, t('Der größte Wert hat sich geändert, der kleinste nicht.', 'Cambió el valor mayor, pero no el menor.', 'The largest value has changed, the smallest has not.')] }),
      ],
      tipp: t('Schreib die sieben Zahlen zuerst der Größe nach auf.', 'Primero escribe los siete números por orden de tamaño.', 'First write the seven numbers in order of size.'),
      schritte: [
        s(t('Ordnen', 'Ordenar', 'Put in order'), t(r`$1$, $3$, $4$, $6$, $6$, $6$, $9$. Der vierte von sieben Werten steht in der Mitte: $6$.`, r`$1$, $3$, $4$, $6$, $6$, $6$, $9$. El cuarto de los siete valores está en el medio: $6$.`, r`$1$, $3$, $4$, $6$, $6$, $6$, $9$. The fourth of the seven values is in the middle: $6$.`)),
        s(t('Mit dem Mittelwert vergleichen', 'Comparar con la media', 'Compare with the mean'), r`$$35\geteilt7=5$$`, t(r`Mehr als $5$ Eier waren es dreimal mit $6$ und einmal mit $9$, also an $4$ Tagen.`, r`Hubo más de $5$ huevos tres veces con $6$ y una vez con $9$; son $4$ días.`, r`There were more than $5$ eggs three times with $6$ and once with $9$, so on $4$ days.`)),
        s(t('Verbessern', 'Corregir', 'Correct it'), t(r`Die Summe wird um $9-2=7$ kleiner:`, r`La suma baja en $9-2=7$:`, r`The total goes down by $9-2=7$:`), r`$$(35-7)\geteilt7=28\geteilt7=4$$`),
        s(t('Was gleich bleibt', 'Lo que no cambia', 'What stays the same'), t(r`Geordnet: $1$, $2$, $3$, $4$, $6$, $6$, $6$. Der Median ist jetzt $4$. Die Spannweite war $8$ und ist jetzt $5$. Der häufigste Wert ist immer noch $6$.`, r`En orden: $1$, $2$, $3$, $4$, $6$, $6$, $6$. La mediana ahora es $4$. El rango era $8$ y ahora es $5$. El valor más frecuente sigue siendo $6$.`, r`In order: $1$, $2$, $3$, $4$, $6$, $6$, $6$. The median is now $4$. The range was $8$ and is now $5$. The most frequent value is still $6$.`)),
      ] },
    { id: 'pizza', niveau: 2, punkte: 5, rechner: false,
      titel: t('Pizza beim Schulfest', 'Pizza en la fiesta de la escuela', 'Pizza at the school party'),
      aufgabe: [t('Das Diagramm zeigt, wie viele Kinder wie viele Stücke Pizza gegessen haben.', 'El gráfico muestra cuántos niños comieron cuántas porciones de pizza.', 'The chart shows how many children ate how many slices of pizza.'),
        { figur: saeulen(PIZZA, ['1', '2', '3', '4', '5'], 6, { dy: 0.6, achseX: t('Stücke Pizza', 'porciones de pizza', 'slices of pizza'), achseY: t('Kinder', 'niños', 'children') }), alt: t('Säulendiagramm. 1 Stück: 2 Kinder, 2 Stücke: 6 Kinder, 3 Stücke: 5 Kinder, 4 Stücke: 4 Kinder, 5 Stücke: 3 Kinder.', 'Gráfico de barras. 1 porción: 2 niños; 2 porciones: 6 niños; 3 porciones: 5 niños; 4 porciones: 4 niños; 5 porciones: 3 niños.', 'Bar chart. 1 slice: 2 children, 2 slices: 6 children, 3 slices: 5 children, 4 slices: 4 children, 5 slices: 3 children.') }],
      felder: [
        zahl(t('Wie viele Stücke wurden insgesamt gegessen?', '¿Cuántas porciones se comieron en total?', 'How many slices were eaten in total?'), 60, () => summe(KINDER), { fallen: [[15, t(r`Du hast $1+2+3+4+5$ gerechnet. Jede Zahl kommt aber so oft vor, wie ihre Säule hoch ist.`, r`Calculaste $1+2+3+4+5$. Pero cada número aparece tantas veces como indica la altura de su barra.`, r`You worked out $1+2+3+4+5$. But each number appears as often as its bar is high.`), () => 1 + 2 + 3 + 4 + 5], [20, t('So viele Kinder sind es.', 'Esa es la cantidad de niños.', 'That is the number of children.'), () => KINDER.length]] }),
        zahl(t(r`Eine Pizza hatte $8$ Stücke. Wie viele Pizzen waren mindestens nötig?`, r`Cada pizza tenía $8$ porciones. ¿Cuántas pizzas hicieron falta como mínimo?`, r`Each pizza had $8$ slices. How many pizzas were needed at least?`), 8, () => { let n = 0; while (8 * n < summe(KINDER)) n++; return n; }, { fallen: [[7.5, t('Halbe Pizzen gibt es hier nicht. Runde auf.', 'Aquí no hay medias pizzas. Redondea hacia arriba.', 'There are no half pizzas here. Round up.'), () => 60 / 8], [7, t('Dann fehlen noch vier Stücke.', 'Entonces faltan cuatro porciones.', 'Then four slices are missing.'), () => Math.floor(60 / 8)]] }),
        zahl(t('Wie groß ist der Median der Stücke pro Kind?', '¿Cuál es la mediana de las porciones por niño?', 'What is the median number of slices per child?'), 3, () => median(KINDER), { fallen: [[4, t('Das ist die mittlere Höhe der Säulen. Ordne die Kinder nach ihren Stücken, nicht die Säulen.', 'Esa es la altura del medio de las barras. Ordena a los niños según sus porciones, no las barras.', 'That is the middle height of the bars. Put the children in order of their slices, not the bars.'), () => median(PIZZA)]] }),
        zahl(t(r`$4$ weitere Kinder haben gar keine Pizza gegessen. Wie viele Stücke waren es im Mittel, wenn du sie mitzählst?`, r`Otros $4$ niños no comieron nada de pizza. ¿Cuántas porciones fueron en promedio si los cuentas también?`, r`$4$ more children ate no pizza at all. What is the mean number of slices if you count them too?`), 2.5, () => mittel([...KINDER, 0, 0, 0, 0]), { fallen: [[3, t('Das ist der Mittelwert ohne die Kinder mit null Stücken.', 'Esa es la media sin los niños con cero porciones.', 'That is the mean without the children who had zero slices.'), () => mittel(KINDER)]] }),
      ],
      tipp: t(r`Die Säule über der $2$ ist $6$ hoch: $6$ Kinder haben je $2$ Stücke gegessen. Das sind zusammen $12$ Stücke.`, r`La barra sobre el $2$ tiene altura $6$: $6$ niños comieron $2$ porciones cada uno. Son $12$ porciones en total.`, r`The bar above $2$ has height $6$: $6$ children ate $2$ slices each. That is $12$ slices together.`),
      schritte: [
        s(t('Stücke', 'Porciones', 'Slices'), t(r`Rechne für jede Säule Kinder mal Stücke: $2\mal1=2$, $6\mal2=12$, $5\mal3=15$, $4\mal4=16$, $3\mal5=15$.`, r`Calcula en cada barra niños por porciones: $2\mal1=2$, $6\mal2=12$, $5\mal3=15$, $4\mal4=16$, $3\mal5=15$.`, r`For each bar work out children times slices: $2\mal1=2$, $6\mal2=12$, $5\mal3=15$, $4\mal4=16$, $3\mal5=15$.`), r`$$2+12+15+16+15=60$$`),
        s(t('Pizzen', 'Pizzas', 'Pizzas'), t(r`$7\mal8=56$ Stücke reichen nicht, $8\mal8=64$ schon. Es waren mindestens $8$ Pizzen.`, r`$7\mal8=56$ porciones no alcanzan; $8\mal8=64$ sí. Hicieron falta al menos $8$ pizzas.`, r`$7\mal8=56$ slices are not enough, $8\mal8=64$ are. At least $8$ pizzas were needed.`)),
        s(t('Median', 'Mediana', 'Median'), t(r`Es sind $2+6+5+4+3=20$ Kinder. In der Mitte stehen das zehnte und das elfte. Die ersten $8$ haben höchstens $2$ Stücke gegessen, die nächsten $5$ je $3$. Der Median ist $3$.`, r`Son $2+6+5+4+3=20$ niños. En el medio están el décimo y el undécimo. Los primeros $8$ comieron como máximo $2$ porciones; los siguientes $5$, $3$ cada uno. La mediana es $3$.`, r`There are $2+6+5+4+3=20$ children. The tenth and eleventh are in the middle. The first $8$ ate at most $2$ slices, the next $5$ ate $3$ each. The median is $3$.`)),
        s(t('Mit den Kindern ohne Pizza', 'Con los niños sin pizza', 'With the children who had none'), t(r`Die Summe bleibt $60$, es sind aber $24$ Kinder:`, r`La suma sigue siendo $60$, pero son $24$ niños:`, r`The total is still $60$, but there are $24$ children:`), r`$$60\geteilt24=2.5$$`),
      ] },
    { id: 'zielwert', niveau: 2, punkte: 3, rechner: false,
      titel: t('Was muss am letzten Tag passieren?', '¿Qué hace falta el último día?', 'What has to happen on the last day?'),
      aufgabe: [t(r`Tarik fährt in den Ferien Rad. An den ersten vier Tagen waren es im Mittel $7$ km pro Tag. Nach fünf Tagen möchte er auf einen Mittelwert von $8$ km kommen.`, r`Tarik anda en bicicleta en las vacaciones. En los primeros cuatro días hizo en promedio $7$ km por día. Después de cinco días quiere llegar a una media de $8$ km.`, r`Tarik is cycling in the holidays. On the first four days he rode a mean of $7$ km per day. After five days he wants to reach a mean of $8$ km.`)],
      felder: [
        zahl(t('Wie viele Kilometer ist er in den vier Tagen gefahren?', '¿Cuántos kilómetros hizo en los cuatro días?', 'How many kilometres did he ride in the four days?'), 28, () => summe([7, 7, 7, 7]), { einheit: 'km' }),
        zahl(t('Wie viele Kilometer muss er am fünften Tag fahren?', '¿Cuántos kilómetros tiene que hacer el quinto día?', 'How many kilometres must he ride on the fifth day?'), 12, (m) => m.nullstellen((x) => mittel([7, 7, 7, 7, x]) - 8, 0, 100)[0], { einheit: 'km', fallen: [[9, t(r`Der Mittelwert von $7$ und $9$ ist zwar $8$. Die $7$ steht aber für vier Tage, nicht für einen.`, r`La media de $7$ y $9$ es $8$, sí. Pero el $7$ vale por cuatro días, no por uno.`, r`The mean of $7$ and $9$ is indeed $8$. But the $7$ stands for four days, not one.`), () => 2 * 8 - 7], [8, t(r`Dann bliebe der Mittelwert unter $8$. Die ersten Tage waren ja kürzer.`, r`Entonces la media quedaría por debajo de $8$. Los primeros días fueron más cortos.`, r`Then the mean would stay below $8$. The first days were shorter.`), () => 8]] }),
        zahl(t(r`Es regnet, und er fährt am fünften Tag nur $2$ km. Welchen Mittelwert hat er dann?`, r`Llueve y el quinto día hace solo $2$ km. ¿Qué media tiene entonces?`, r`It rains, and on the fifth day he rides only $2$ km. What is his mean then?`), 6, () => mittel([7, 7, 7, 7, 2]), { einheit: 'km', fallen: [[4.5, t(r`Du hast nur $7$ und $2$ gemittelt. Rechne mit der Summe aller Tage.`, r`Solo promediaste $7$ y $2$. Usa la suma de todos los días.`, r`You only averaged $7$ and $2$. Use the total of all the days.`), () => (7 + 2) / 2]] }),
      ],
      tipp: t('Summe = Mittelwert mal Anzahl. Welche Summe braucht er nach fünf Tagen?', 'Suma = media por cantidad de valores. ¿Qué suma necesita después de cinco días?', 'Total = mean times number of values. What total does he need after five days?'),
      schritte: [
        s(t('Bisher', 'Hasta ahora', 'So far'), r`$$4\mal7=28$$`),
        s(t('Ziel', 'Meta', 'Target'), t(r`Nach fünf Tagen braucht er $5\mal8=40$ km:`, r`Después de cinco días necesita $5\mal8=40$ km:`, r`After five days he needs $5\mal8=40$ km:`), r`$$40-28=12$$`),
        s(t('Mit Regen', 'Con lluvia', 'With rain'), r`$$\frac{28+2}{5}=6$$`),
      ] },
    { id: 'taschengeld', niveau: 2, punkte: 5, rechner: false,
      titel: t('Ein Wert fällt aus der Reihe', 'Un valor fuera de lo común', 'One value stands out'),
      aufgabe: [t(r`Fünf Freundinnen vergleichen ihr Taschengeld im Monat: $10$ €, $12$ €, $12$ €, $15$ € und $16$ €.`, r`Cinco amigas comparan su mesada, es decir, el dinero que reciben cada mes: $10$ €, $12$ €, $12$ €, $15$ € y $16$ €.`, r`Five friends compare their monthly pocket money: $10$ €, $12$ €, $12$ €, $15$ € and $16$ €.`)],
      felder: [
        zahl(t('Mittelwert der fünf Beträge', 'Media de los cinco montos', 'Mean of the five amounts'), 13, () => mittel(GELD), { einheit: '€' }),
        zahl(t(r`Eine sechste Freundin kommt dazu. Sie bekommt $85$ €, kauft davon aber auch ihre Kleidung. Wie groß ist der Mittelwert jetzt?`, r`Se suma una sexta amiga. Recibe $85$ €, pero con eso también compra su ropa. ¿Cuál es la media ahora?`, r`A sixth friend joins them. She gets $85$ € but also buys her clothes with it. What is the mean now?`), 25, () => mittel([...GELD, 85]), { einheit: '€', fallen: [[30, t(r`Es sind jetzt $6$ Beträge, nicht $5$.`, r`Ahora son $6$ montos, no $5$.`, r`There are now $6$ amounts, not $5$.`), () => 150 / 5], [49, t(r`Du hast nur $13$ und $85$ gemittelt. Die $13$ steht für fünf Beträge.`, r`Solo promediaste $13$ y $85$. El $13$ vale por cinco montos.`, r`You only averaged $13$ and $85$. The $13$ stands for five amounts.`), () => (13 + 85) / 2]] }),
        zahl(t('Wie groß ist jetzt der Median?', '¿Cuál es ahora la mediana?', 'What is the median now?'), 13.5, () => median([...GELD, 85]), { einheit: '€', fallen: [[12, t('Bei sechs Werten gibt es zwei in der Mitte.', 'Con seis valores hay dos en el medio.', 'With six values there are two in the middle.'), () => GELD[2]], [15, t('Bei sechs Werten gibt es zwei in der Mitte.', 'Con seis valores hay dos en el medio.', 'With six values there are two in the middle.'), () => GELD[3]]] }),
        wahl(t('Welche Zahl beschreibt besser, was in der Gruppe üblich ist?', '¿Qué número describe mejor lo habitual en el grupo?', 'Which number describes better what is usual in the group?'), [t('der Mittelwert', 'la media', 'the mean'), t('der Median', 'la mediana', 'the median')], 1, 'begriff', { warum: [t(r`$25$ € bekommt keine von ihnen. Fünf haben viel weniger, eine viel mehr.`, r`Ninguna recibe $25$ €. Cinco reciben mucho menos y una, mucho más.`, r`None of them gets $25$ €. Five get much less and one gets much more.`), null] }),
      ],
      tipp: t('Die Beträge sind schon geordnet. Wo steht der neue Betrag?', 'Los montos ya están ordenados. ¿Dónde va el nuevo?', 'The amounts are already in order. Where does the new one go?'),
      schritte: [
        s(t('Fünf Beträge', 'Cinco montos', 'Five amounts'), r`$$10+12+12+15+16=65$$`, r`$$65\geteilt5=13$$`),
        s(t('Sechs Beträge', 'Seis montos', 'Six amounts'), r`$$\frac{65+85}{6}=\frac{150}{6}=25$$`),
        s(t('Median', 'Mediana', 'Median'), t(r`$10$, $12$, $12$, $15$, $16$, $85$: In der Mitte stehen $12$ und $15$.`, r`$10$, $12$, $12$, $15$, $16$, $85$: en el medio están $12$ y $15$.`, r`$10$, $12$, $12$, $15$, $16$, $85$: the two in the middle are $12$ and $15$.`), r`$$\frac{12+15}{2}=13.5$$`),
        s(t('Vergleich', 'Comparación', 'Comparison'), t('Der Ausreißer hat den Mittelwert fast verdoppelt. Der Median hat sich kaum bewegt.', 'El valor atípico casi duplicó la media. La mediana apenas se movió.', 'The outlier has almost doubled the mean. The median has hardly moved.')),
      ] },
    { id: 'zwei-gruppen', niveau: 3, punkte: 4, rechner: false,
      titel: t('Äpfel von Großen und Kleinen', 'Manzanas de grandes y chicos', 'Apples from adults and children'),
      aufgabe: [t(r`Bei der Apfelernte helfen $3$ Erwachsene und $5$ Kinder. Die Erwachsenen haben im Mittel $20$ kg gepflückt, die Kinder im Mittel $12$ kg.`, r`En la cosecha de manzanas ayudan $3$ adultos y $5$ niños. Los adultos recogieron en promedio $20$ kg y los niños, en promedio, $12$ kg.`, r`$3$ adults and $5$ children help with the apple harvest. The adults picked a mean of $20$ kg, the children a mean of $12$ kg.`)],
      felder: [
        zahl(t('Wie viele Kilogramm haben alle zusammen gepflückt?', '¿Cuántos kilogramos recogieron entre todos?', 'How many kilograms did they pick altogether?'), 120, () => summe([20, 20, 20, 12, 12, 12, 12, 12]), { einheit: 'kg', fallen: [[32, t('Das sind nur zwei Mittelwerte. Rechne für jede Gruppe erst die Summe aus.', 'Esas son solo dos medias. Calcula primero la suma de cada grupo.', 'Those are only two means. Work out the total for each group first.'), () => 20 + 12]] }),
        zahl(t('Wie groß ist der Mittelwert für alle acht Personen?', '¿Cuál es la media de las ocho personas?', 'What is the mean for all eight people?'), 15, () => mittel([20, 20, 20, 12, 12, 12, 12, 12]), { einheit: 'kg', fallen: [[16, t('Du hast die beiden Mittelwerte gemittelt. Es sind aber mehr Kinder als Erwachsene.', 'Promediaste las dos medias. Pero hay más niños que adultos.', 'You averaged the two means. But there are more children than adults.'), () => (20 + 12) / 2]] }),
        wahl(t(r`Eine neunte Person kommt dazu und pflückt genau $15$ kg. Was passiert mit dem Mittelwert?`, r`Llega una novena persona y recoge exactamente $15$ kg. ¿Qué pasa con la media?`, r`A ninth person joins and picks exactly $15$ kg. What happens to the mean?`), [t('Er wird größer.', 'Aumenta.', 'It gets larger.'), t('Er bleibt gleich.', 'No cambia.', 'It stays the same.'), t('Er wird kleiner.', 'Disminuye.', 'It gets smaller.')], 1, () => { const u = mittel([20, 20, 20, 12, 12, 12, 12, 12, 15]) - 15; return u > 1e-9 ? 0 : u < -1e-9 ? 2 : 1; }, { warum: [t(r`Rechne nach: $135\geteilt9$.`, r`Compruébalo: $135\geteilt9$.`, r`Check it: $135\geteilt9$.`), null, t(r`Rechne nach: $135\geteilt9$.`, r`Compruébalo: $135\geteilt9$.`, r`Check it: $135\geteilt9$.`)] }),
      ],
      tipp: t(r`Stell dir vor, jeder Erwachsene hätte genau $20$ kg gepflückt und jedes Kind genau $12$ kg.`, r`Imagina que cada adulto recogió exactamente $20$ kg y cada niño, exactamente $12$ kg.`, r`Imagine that every adult picked exactly $20$ kg and every child exactly $12$ kg.`),
      schritte: [
        s(t('Beide Summen', 'Las dos sumas', 'Both totals'), r`$$3\mal20+5\mal12=60+60=120$$`),
        s(t('Mittelwert', 'Media', 'Mean'), r`$$120\geteilt8=15$$`, t(r`Er liegt näher bei $12$ als bei $20$, denn es sind mehr Kinder.`, r`Está más cerca de $12$ que de $20$, porque hay más niños.`, r`It is closer to $12$ than to $20$, because there are more children.`)),
        s(t('Neunte Person', 'Novena persona', 'Ninth person'), r`$$\frac{120+15}{9}=15$$`, t('Ein neuer Wert, der genau dem Mittelwert entspricht, ändert nichts.', 'Un valor nuevo igual a la media no cambia nada.', 'A new value that is equal to the mean changes nothing.')),
      ] },
  ],
};
