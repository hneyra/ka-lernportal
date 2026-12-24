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
const EIER = [4, 6, 6, 3, 6, 1, 9];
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
      t(r`Der **Modalwert** ist der häufigste Wert. Die **Spannweite** ist der größte Wert minus der kleinste.`, r`La **moda** es el valor más frecuente. El **rango** es el valor mayor menos el menor.`, r`The **mode** is the most frequent value. The **range** is the largest value minus the smallest.`),
    ] },
    { titel: t('Welche Zahl passt?', '¿Qué número conviene?', 'Which number fits?'), text: [
      t('Ein einzelner sehr großer oder sehr kleiner Wert heißt **Ausreißer**. Er zieht den Mittelwert stark mit. Der Median ändert sich dabei kaum. Darum beschreibt der Median dann besser, was üblich ist.', 'Un solo valor muy grande o muy pequeño se llama **valor atípico**. Arrastra mucho la media. La mediana casi no cambia. Por eso, en ese caso la mediana describe mejor lo habitual.', 'A single very large or very small value is called an **outlier**. It pulls the mean strongly. The median hardly changes. So in that case the median describes better what is usual.'),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`An fünf Tagen fiel so viel Regen, in Millimetern: $1$, $0$, $4$, $2$, $8$. Bestimme Mittelwert, Median und Spannweite.`, r`En cinco días llovió lo siguiente, en milímetros: $1$, $0$, $4$, $2$, $8$. Halla la media, la mediana y el rango.`, r`On five days this much rain fell, in millimetres: $1$, $0$, $4$, $2$, $8$. Find the mean, the median and the range.`)],
    schritte: [
      s(t('Mittelwert', 'Media', 'Mean'), t(r`Auch der Tag mit $0$ zählt. Es sind $5$ Werte:`, r`El día con $0$ también cuenta. Son $5$ valores:`, r`The day with $0$ counts too. There are $5$ values:`), r`$$\frac{1+0+4+2+8}{5}=\frac{15}{5}=3$$`),
      s(t('Median', 'Mediana', 'Median'), t(r`Geordnet: $0$, $1$, $2$, $4$, $8$. In der Mitte steht $2$.`, r`En orden: $0$, $1$, $2$, $4$, $8$. En el medio está $2$.`, r`In order: $0$, $1$, $2$, $4$, $8$. The middle one is $2$.`)),
      s(t('Spannweite', 'Rango', 'Range'), r`$$8-0=8$$`),
    ],
    antwort: t(r`Der Mittelwert ist $3$ mm, der Median $2$ mm, die Spannweite $8$ mm.`, r`La media es $3$ mm; la mediana, $2$ mm; el rango, $8$ mm.`, r`The mean is $3$ mm, the median $2$ mm, the range $8$ mm.`),
  },
  fehler: [
    { titel: t('Median ohne Ordnen bestimmt', 'Hallar la mediana sin ordenar', 'Finding the median without ordering'), text: [t(r`Bei $9$, $2$, $4$ ist der Median nicht $2$. Geordnet heißt es $2$, $4$, $9$, also ist er $4$.`, r`Con $9$, $2$, $4$, la mediana no es $2$. En orden es $2$, $4$, $9$; entonces es $4$.`, r`For $9$, $2$, $4$ the median is not $2$. In order it is $2$, $4$, $9$, so it is $4$.`)] },
    { titel: t('Die Null weggelassen', 'Dejar fuera el cero', 'Leaving out the zero'), text: [t(r`$0$, $6$ und $6$ haben den Mittelwert $12\geteilt3=4$, nicht $12\geteilt2=6$.`, r`$0$, $6$ y $6$ tienen la media $12\geteilt3=4$, no $12\geteilt2=6$.`, r`$0$, $6$ and $6$ have the mean $12\geteilt3=4$, not $12\geteilt2=6$.`)] },
    { titel: t('Zwei Mittelwerte einfach gemittelt', 'Promediar dos medias sin más', 'Simply averaging two means'), text: [t('Das stimmt nur, wenn beide Gruppen gleich groß sind. Sonst rechnest du erst beide Summen aus.', 'Eso solo es correcto si los dos grupos son iguales de grandes. Si no, primero calculas las dos sumas.', 'That is only right if both groups are the same size. Otherwise work out both totals first.')] },
  ],
  aufgaben: [
    { id: 'huehner', niveau: 1, punkte: 4, rechner: false,
      titel: t('Eier zählen', 'Contar huevos', 'Counting eggs'),
      aufgabe: [t(r`Jonas hat eine Woche lang jeden Morgen die Eier im Hühnerstall gezählt: $4$, $6$, $6$, $3$, $6$, $1$, $9$.`, r`Jonas contó durante una semana, cada mañana, los huevos del gallinero: $4$, $6$, $6$, $3$, $6$, $1$, $9$.`, r`Every morning for a week Jonas counted the eggs in the henhouse: $4$, $6$, $6$, $3$, $6$, $1$, $9$.`)],
      felder: [
        zahl(t('Mittelwert', 'Media', 'Mean'), 5, () => mittel(EIER), { fallen: [[35, t('Das ist die Summe. Teile noch durch die Anzahl der Tage.', 'Esa es la suma. Falta dividir entre la cantidad de días.', 'That is the total. Now divide by the number of days.'), () => summe(EIER)]] }),
        zahl(t('Median', 'Mediana', 'Median'), 6, () => median(EIER), { fallen: [[3, t('Das ist der mittlere Wert in der Liste, wie sie dasteht. Ordne zuerst.', 'Ese es el valor del medio de la lista tal como está. Primero ordena.', 'That is the middle value of the list as it stands. Put it in order first.'), () => EIER[3]]] }),
        zahl(t('Modalwert', 'Moda', 'Mode'), 6, () => haeufigster(EIER), { fallen: [[3, t(r`So oft kommt der Wert vor. Gefragt ist der Wert selbst.`, r`Esa es la cantidad de veces que aparece. Se pregunta el valor.`, r`That is how often the value appears. The question asks for the value itself.`), () => EIER.filter((x) => x === 6).length]] }),
        zahl(t('Spannweite', 'Rango', 'Range'), 8, () => spannweite(EIER), { fallen: [[5, t('Ordne zuerst: Nimm den größten und den kleinsten Wert, nicht den letzten und den ersten.', 'Primero ordena: usa el valor mayor y el menor, no el último y el primero.', 'Order first: take the largest and the smallest value, not the last and the first.'), () => EIER[6] - EIER[0]]] }),
      ],
      tipp: t('Schreib die sieben Zahlen zuerst der Größe nach auf.', 'Primero escribe los siete números por orden de tamaño.', 'First write the seven numbers in order of size.'),
      schritte: [
        s(t('Ordnen', 'Ordenar', 'Put in order'), t(r`$1$, $3$, $4$, $6$, $6$, $6$, $9$`, r`$1$, $3$, $4$, $6$, $6$, $6$, $9$`, r`$1$, $3$, $4$, $6$, $6$, $6$, $9$`)),
        s(t('Mittelwert', 'Media', 'Mean'), t(r`Die Summe ist $35$. Es sind $7$ Tage:`, r`La suma es $35$. Son $7$ días:`, r`The total is $35$. There are $7$ days:`), r`$$35\geteilt7=5$$`),
        s(t('Median und Modalwert', 'Mediana y moda', 'Median and mode'), t(r`Der vierte von sieben Werten steht in der Mitte: $6$. Der häufigste Wert ist auch $6$.`, r`El cuarto de los siete valores está en el medio: $6$. También el más frecuente es $6$.`, r`The fourth of the seven values is in the middle: $6$. The most frequent value is also $6$.`)),
        s(t('Spannweite', 'Rango', 'Range'), r`$$9-1=8$$`),
      ] },
    { id: 'pizza', niveau: 2, punkte: 5, rechner: false,
      titel: t('Pizza beim Schulfest', 'Pizza en la fiesta de la escuela', 'Pizza at the school party'),
      aufgabe: [t('Das Diagramm zeigt, wie viele Kinder wie viele Stücke Pizza gegessen haben.', 'El gráfico muestra cuántos niños comieron cuántas porciones de pizza.', 'The chart shows how many children ate how many slices of pizza.'),
        { figur: saeulen(PIZZA, ['1', '2', '3', '4', '5'], 6, { dy: 0.6, achseX: t('Stücke Pizza', 'porciones de pizza', 'slices of pizza'), achseY: t('Kinder', 'niños', 'children') }), alt: t('Säulendiagramm. 1 Stück: 2 Kinder, 2 Stücke: 6 Kinder, 3 Stücke: 5 Kinder, 4 Stücke: 4 Kinder, 5 Stücke: 3 Kinder.', 'Gráfico de barras. 1 porción: 2 niños; 2 porciones: 6 niños; 3 porciones: 5 niños; 4 porciones: 4 niños; 5 porciones: 3 niños.', 'Bar chart. 1 slice: 2 children, 2 slices: 6 children, 3 slices: 5 children, 4 slices: 4 children, 5 slices: 3 children.') }],
      felder: [
        zahl(t('Wie viele Kinder haben Pizza gegessen?', '¿Cuántos niños comieron pizza?', 'How many children ate pizza?'), 20, () => KINDER.length, { fallen: [[5, t('Das ist die Anzahl der Säulen. Addiere ihre Höhen.', 'Esa es la cantidad de barras. Suma sus alturas.', 'That is the number of bars. Add their heights.'), () => PIZZA.length]] }),
        zahl(t('Wie viele Stücke wurden insgesamt gegessen?', '¿Cuántas porciones se comieron en total?', 'How many slices were eaten in total?'), 60, () => summe(KINDER), { fallen: [[15, t(r`Du hast $1+2+3+4+5$ gerechnet. Jede Zahl kommt aber so oft vor, wie ihre Säule hoch ist.`, r`Calculaste $1+2+3+4+5$. Pero cada número aparece tantas veces como indica la altura de su barra.`, r`You worked out $1+2+3+4+5$. But each number appears as often as its bar is high.`), () => 1 + 2 + 3 + 4 + 5]] }),
        zahl(t('Wie viele Stücke sind das im Mittel pro Kind?', '¿Cuántas porciones son en promedio por niño?', 'How many slices is that per child on average?'), 3, () => mittel(KINDER), { fallen: [[12, t('Teile durch die Anzahl der Kinder, nicht durch die Anzahl der Säulen.', 'Divide entre la cantidad de niños, no entre la cantidad de barras.', 'Divide by the number of children, not by the number of bars.'), () => 60 / 5]] }),
        zahl(t(r`Wie viel Prozent der Kinder haben mehr als $3$ Stücke gegessen?`, r`¿Qué porcentaje de los niños comió más de $3$ porciones?`, r`What percentage of the children ate more than $3$ slices?`), 35, () => (100 * KINDER.filter((x) => x > 3).length) / KINDER.length, { prozent: true, fallen: [[60, t(r`Mehr als $3$ heißt: $3$ gehört nicht dazu.`, r`Más de $3$ significa que $3$ no se incluye.`, r`More than $3$ means that $3$ is not included.`), () => (100 * KINDER.filter((x) => x >= 3).length) / KINDER.length]] }),
      ],
      tipp: t(r`Die Säule über der $2$ ist $6$ hoch: $6$ Kinder haben je $2$ Stücke gegessen. Das sind zusammen $12$ Stücke.`, r`La barra sobre el $2$ tiene altura $6$: $6$ niños comieron $2$ porciones cada uno. Son $12$ porciones en total.`, r`The bar above $2$ has height $6$: $6$ children ate $2$ slices each. That is $12$ slices together.`),
      schritte: [
        s(t('Kinder', 'Niños', 'Children'), r`$$2+6+5+4+3=20$$`),
        s(t('Stücke', 'Porciones', 'Slices'), r`$$\begin{aligned}&2\mal1+6\mal2+5\mal3+4\mal4+3\mal5\\&=2+12+15+16+15=60\end{aligned}$$`),
        s(t('Mittelwert', 'Media', 'Mean'), r`$$60\geteilt20=3$$`),
        s(t('Mehr als drei', 'Más de tres', 'More than three'), t(r`Das sind $4+3=7$ von $20$ Kindern:`, r`Son $4+3=7$ de $20$ niños:`, r`That is $4+3=7$ of $20$ children:`), r`$$\frac{7}{20}=\frac{35}{100}=\pz{35}$$`),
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
        s(t('Fünf Beträge', 'Cinco montos', 'Five amounts'), r`$$\frac{10+12+12+15+16}{5}=\frac{65}{5}=13$$`),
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
