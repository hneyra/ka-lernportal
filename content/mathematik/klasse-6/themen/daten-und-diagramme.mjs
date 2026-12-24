import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const summe = (l) => l.reduce((a, b) => a + b, 0);
const spannweite = (l) => Math.max(...l) - Math.min(...l);
/** Achsen mit waagerechten Hilfslinien: n Plätze, Höhe bis `oben` in Schritten von `schritt`, 6 breit und 4 hoch */
const rahmen = (n, oben, schritt, namen, achseY) => {
  const X = (i) => ((i + 0.5) * 6) / n, Y = (v) => (4 * v) / oben, stufen = Array.from({ length: Math.round(oben / schritt) + 1 }, (_, i) => i * schritt);
  return { X, Y, x: [-0.75, 6.35], y: [-0.55, 4.75],
    strecken: [...stufen.slice(1).map((v) => ({ von: [0, Y(v)], nach: [6.1, Y(v)], stil: 'gitter' })), { von: [0, 0], nach: [6.2, 0], stil: 'achse' }, { von: [0, 0], nach: [0, 4.3], stil: 'achse' }],
    texte: [...stufen.map((v) => ({ p: [0.05, Y(v)], n: String(v), lage: 'l' })), ...namen.map((q, i) => ({ p: [X(i), 0], n: q, lage: 'u' })), { p: [-0.6, 4.35], n: achseY, lage: 'r' }] };
};
const saeulen = (werte, namen, oben, schritt, achseY) => {
  const { X, Y, ...q } = rahmen(werte.length, oben, schritt, namen, achseY), b = (0.32 * 6) / werte.length, ecken = (v, i) => [[X(i) - b, 0], [X(i) - b, Y(v)], [X(i) + b, Y(v)], [X(i) + b, 0]];
  return { ...q, flaechen: werte.map((v, i) => ({ ecken: ecken(v, i) })), strecken: [...q.strecken, ...werte.flatMap((v, i) => ecken(v, i).slice(1).map((p, j) => ({ von: ecken(v, i)[j], nach: p })))] };
};
const linie = (werte, namen, oben, schritt, achseY) => {
  const { X, Y, ...q } = rahmen(werte.length, oben, schritt, namen, achseY);
  return { ...q, strecken: [...q.strecken, ...werte.slice(1).map((v, i) => ({ von: [X(i), Y(werte[i])], nach: [X(i + 1), Y(v)] }))], punkte: werte.map((v, i) => ({ p: [X(i), Y(v)], voll: true })) };
};
/** Strichliste: je Zeile [Name, Anzahl]; jeder fünfte Strich liegt quer */
const striche = (zeilen) => ({ x: [-4.6, 7.4], y: [-0.4, zeilen.length * 1.1 + 0.1],
  strecken: zeilen.flatMap(([, n], j) => { const y = (zeilen.length - 1 - j) * 1.1; return Array.from({ length: n }, (_, i) => { const x = Math.floor(i / 5) * 2 + (i % 5) * 0.35; return i % 5 === 4 ? { von: [x - 1.6, y + 0.1], nach: [x - 0.15, y + 0.62] } : { von: [x, y], nach: [x, y + 0.72] }; }); }),
  texte: zeilen.map(([n], j) => ({ p: [-0.4, (zeilen.length - 1 - j) * 1.1 + 0.36], n, lage: 'l' })) });

const KISTE = [8, 5, 12, 3], VOGEL = [12, 7, 9, 4], EIS = [150, 225, 300, 275, 75], PEGEL = [120, 140, 190, 180, 150, 130, 130], SPRUNG = [18, 25, 11, 30, 21];
const TAGE = [t('Mo', 'lu', 'Mo'), t('Di', 'ma', 'Tu'), t('Mi', 'mi', 'We'), t('Do', 'ju', 'Th'), t('Fr', 'vi', 'Fr'), t('Sa', 'sá', 'Sa'), t('So', 'do', 'Su')];
const VOEGEL = [t('Meise', 'carbonero', 'tit'), t('Amsel', 'mirlo', 'blackbird'), t('Spatz', 'gorrión', 'sparrow'), t('Rotkehlchen', 'petirrojo', 'robin')];

export default {
  id: 'daten-und-diagramme', reihe: 160, bereich: 'daten', farbe: 'pink', vorher: ['brueche-und-anteile', 'klasse-5/umfragen-und-diagramme'],
  slug: t('daten-und-diagramme', 'datos-y-graficos', 'data-and-charts'),
  titel: t('Daten und Diagramme', 'Datos y gráficos', 'Data and charts'),
  kurz: t(
    'Strichlisten, Tabellen und Diagramme lesen, dazu Spannweite und Mittelwert.',
    'Leer listas de rayitas, tablas y gráficos; además, el rango y la media.',
    'Reading tally charts, tables and diagrams, plus the range and the mean.',
  ),
  suche: t(
    'Daten Strichliste Häufigkeit Tabelle Säulendiagramm Balkendiagramm Liniendiagramm Kreisdiagramm Achse ablesen Maximum Minimum Spannweite Mittelwert Durchschnitt',
    'datos conteo rayitas frecuencia tabla gráfico de barras gráfico de líneas gráfico circular eje leer máximo mínimo rango media promedio',
    'data tally frequency table bar chart line graph pie chart axis read maximum minimum range mean average',
  ),
  merke: [
    { titel: t('Strichliste und Tabelle', 'Lista de rayitas y tabla', 'Tally chart and table'), text: [
      { figur: striche([[t('rot', 'rojo', 'red'), 7], [t('blau', 'azul', 'blue'), 4]]), alt: t('Eine Strichliste. Bei Rot ein Fünferbündel und 2 Striche, bei Blau 4 Striche.', 'Una lista de rayitas. En rojo, un grupo de cinco y 2 rayitas; en azul, 4 rayitas.', 'A tally chart. Red has a bundle of five and 2 strokes, blue has 4 strokes.') },
      t(r`Für jede Antwort ein Strich, der fünfte liegt quer. So zählst du schnell in Fünfern: Rot kommt $5+2=7$-mal vor. Diese Zahl heißt **Häufigkeit**.`, r`Una rayita por respuesta; la quinta va atravesada. Así cuentas rápido de cinco en cinco: rojo aparece $5+2=7$ veces. Ese número se llama **frecuencia**.`, r`One stroke for each answer, and the fifth goes across. That way you count quickly in fives: red appears $5+2=7$ times. This number is called the **frequency**.`),
    ] },
    { titel: t('Säulen ablesen', 'Leer barras', 'Reading bars'), text: [
      { figur: saeulen([30, 45], ['A', 'B'], 60, 20, t('Anzahl', 'cantidad', 'number')), alt: t('Säulendiagramm. Die Achse hat Linien bei 20, 40 und 60. Säule A endet in der Mitte zwischen 20 und 40, Säule B ein Stück über 40.', 'Gráfico de barras. El eje tiene líneas en 20, 40 y 60. La barra A termina en el medio entre 20 y 40; la barra B, un poco más arriba de 40.', 'Bar chart. The axis has lines at 20, 40 and 60. Bar A ends halfway between 20 and 40, bar B a little above 40.') },
      t(r`Schau zuerst, was eine Stufe auf der Achse bedeutet. Hier sind es $20$. Säule $A$ endet genau in der Mitte zwischen $20$ und $40$, also bei $30$. Säule $B$ endet ein Viertel einer Stufe über $40$, also bei $45$.`, r`Mira primero cuánto vale un paso en el eje. Aquí son $20$. La barra $A$ termina justo en el medio entre $20$ y $40$, o sea, en $30$. La barra $B$ termina un cuarto de paso por encima de $40$, o sea, en $45$.`, r`First look at what one step on the axis means. Here it is $20$. Bar $A$ ends exactly halfway between $20$ and $40$, so at $30$. Bar $B$ ends a quarter of a step above $40$, so at $45$.`),
    ] },
    { titel: t('Linien zeigen, was sich ändert', 'Las líneas muestran los cambios', 'Lines show change'), text: [
      t('Ein Liniendiagramm passt, wenn du etwas über längere Zeit misst, zum Beispiel jeden Tag. Geht die Linie steil nach oben, wächst der Wert schnell. Ist sie waagerecht, bleibt er gleich.', 'Un gráfico de líneas sirve cuando mides algo durante un tiempo, por ejemplo cada día. Si la línea sube muy inclinada, el valor crece rápido. Si es horizontal, no cambia.', 'A line graph is useful when you measure something over time, for example every day. If the line goes up steeply, the value grows quickly. If it is level, the value stays the same.'),
    ] },
    { titel: t('Kreise zeigen Anteile', 'Los círculos muestran partes', 'Circles show shares'), text: [
      t(r`Im Kreisdiagramm ist der ganze Kreis **alles zusammen**. Die Hälfte des Kreises ist die Hälfte aller Antworten. Ein Viertel erkennst du am rechten Winkel in der Mitte.`, r`En un gráfico circular, el círculo entero es **el total**. La mitad del círculo es la mitad de todas las respuestas. Un cuarto se reconoce por el ángulo recto en el centro.`, r`In a pie chart the whole circle is **everything together**. Half the circle is half of all answers. You can spot a quarter by the right angle in the middle.`),
    ] },
    { titel: t('Spannweite und Mittelwert', 'Rango y media', 'Range and mean'), text: [
      t(r`Die **Spannweite** ist der größte Wert minus der kleinste. Der **Mittelwert** verteilt alles gleichmäßig: Addiere alle Werte und teile durch ihre Anzahl. Für $3$, $8$, $6$ und $7$:`, r`El **rango** es el valor más grande menos el más pequeño. La **media** reparte todo por igual: suma todos los valores y divide entre cuántos son. Con $3$, $8$, $6$ y $7$:`, r`The **range** is the largest value minus the smallest. The **mean** shares everything out equally: add all the values and divide by how many there are. For $3$, $8$, $6$ and $7$:`),
      r`$$8-3=5$$`, r`$$3+8+6+7=24$$`, r`$$24\geteilt4=6$$`,
    ] },
  ],
  beispiel: {
    aufgabe: [t('Das Diagramm zeigt, was in der Fundkiste einer Schule liegt. Wie viele Dinge sind es im Mittel pro Sorte?', 'El gráfico muestra lo que hay en la caja de objetos perdidos de una escuela. ¿Cuántas cosas hay en promedio de cada tipo?', 'The chart shows what is in a school’s lost property box. What is the mean number of items of each kind?'),
      { figur: saeulen(KISTE, [t('Mützen', 'gorros', 'hats'), t('Schals', 'bufandas', 'scarves'), t('Bälle', 'pelotas', 'balls'), t('Brillen', 'lentes', 'glasses')], 12, 2, t('Anzahl', 'cantidad', 'number')), alt: t('Säulendiagramm mit Linien im Abstand 2 bis 12. Mützen 8, Schals 5, Bälle 12, Brillen 3.', 'Gráfico de barras con líneas cada 2 hasta 12. Gorros 8, bufandas 5, pelotas 12, lentes 3.', 'Bar chart with lines in steps of 2 up to 12. Hats 8, scarves 5, balls 12, glasses 3.') }],
    schritte: [
      s(t('Ablesen', 'Leer', 'Reading off'), t(r`Eine Stufe steht für $2$. Mützen $8$, Schals zwischen $4$ und $6$, also $5$. Bälle $12$, Brillen zwischen $2$ und $4$, also $3$.`, r`Un paso vale $2$. Gorros $8$; bufandas, entre $4$ y $6$, o sea, $5$. Pelotas $12$; lentes, entre $2$ y $4$, o sea, $3$.`, r`One step stands for $2$. Hats $8$, scarves between $4$ and $6$, so $5$. Balls $12$, glasses between $2$ and $4$, so $3$.`)),
      s(t('Addieren', 'Sumar', 'Add up'), r`$$8+5+12+3=28$$`),
      s(t('Gleichmäßig verteilen', 'Repartir por igual', 'Share equally'), t('Es sind vier Sorten:', 'Son cuatro tipos:', 'There are four kinds:'), r`$$28\geteilt4=7$$`),
    ],
    antwort: t(r`Im Mittel sind es $7$ Dinge pro Sorte.`, r`En promedio hay $7$ cosas de cada tipo.`, r`The mean is $7$ items of each kind.`),
  },
  fehler: [
    { titel: t('Stufen als Einer gelesen', 'Leer los pasos como unidades', 'Reading steps as ones'), text: [t('Nicht jede Linie auf der Achse zählt eins weiter. Vergleiche zwei beschriftete Linien, bevor du abliest.', 'No cada línea del eje avanza de uno en uno. Compara dos líneas con número antes de leer.', 'Not every line on the axis goes up by one. Compare two labelled lines before you read off a value.')] },
    { titel: t('Null vergessen', 'Olvidar el cero', 'Forgetting zero'), text: [t(r`Bei $4$, $0$ und $5$ teilst du durch $3$, nicht durch $2$. Auch eine Null ist ein Wert: $9\geteilt3=3$.`, r`Con $4$, $0$ y $5$ divides entre $3$, no entre $2$. El cero también es un valor: $9\geteilt3=3$.`, r`For $4$, $0$ and $5$ you divide by $3$, not by $2$. Zero is a value too: $9\geteilt3=3$.`)] },
    { titel: t('Zu viel herausgelesen', 'Leer de más', 'Reading too much into it'), text: [t('Ein Diagramm zeigt nur, was gezählt wurde. Warum es so ist, steht nicht darin.', 'Un gráfico muestra solo lo que se contó. No dice por qué es así.', 'A chart shows only what was counted. It does not tell you why.')] },
  ],
  aufgaben: [
    { id: 'futterhaus', niveau: 1, punkte: 4, rechner: false,
      titel: t('Vögel am Futterhaus', 'Pájaros en el comedero', 'Birds at the feeder'),
      aufgabe: [t('Kaja schreibt eine Stunde lang auf, welche Vögel ans Futterhaus kommen.', 'Durante una hora, Kaja anota qué pájaros llegan al comedero.', 'For one hour, Kaja writes down which birds come to the feeder.'),
        { figur: striche(VOEGEL.map((n, i) => [n, VOGEL[i]])), alt: t('Strichliste. Meise: 2 Fünferbündel und 2 Striche. Amsel: 1 Bündel und 2 Striche. Spatz: 1 Bündel und 4 Striche. Rotkehlchen: 4 Striche.', 'Lista de rayitas. Carbonero: 2 grupos de cinco y 2 rayitas. Mirlo: 1 grupo y 2 rayitas. Gorrión: 1 grupo y 4 rayitas. Petirrojo: 4 rayitas.', 'Tally chart. Tit: 2 bundles of five and 2 strokes. Blackbird: 1 bundle and 2 strokes. Sparrow: 1 bundle and 4 strokes. Robin: 4 strokes.') }],
      felder: [
        zahl(t('Wie oft kam ein Spatz?', '¿Cuántas veces llegó un gorrión?', 'How often did a sparrow come?'), 9, () => 5 + 4, { fallen: [[8, t('Der Strich quer zählt auch mit.', 'La rayita atravesada también cuenta.', 'The stroke going across counts too.'), () => 4 + 4]] }),
        wahl(t('Welcher Vogel kam dreimal so oft wie das Rotkehlchen?', '¿Qué pájaro llegó el triple de veces que el petirrojo?', 'Which bird came three times as often as the robin?'), VOEGEL.slice(0, 3), 0, () => VOGEL.slice(0, 3).indexOf(3 * VOGEL[3]), { warum: [null, t(r`Das sind nur $3$ Besuche mehr, nicht dreimal so viele.`, r`Son solo $3$ visitas más, no el triple.`, r`That is only $3$ more visits, not three times as many.`), t(r`$3\mal4=12$. Der Spatz kam seltener.`, r`$3\mal4=12$. El gorrión llegó menos veces.`, r`$3\mal4=12$. The sparrow came less often.`)] }),
        zahl(t('Wie viele Besuche hat Kaja insgesamt aufgeschrieben?', '¿Cuántas visitas anotó Kaja en total?', 'How many visits did Kaja write down altogether?'), 32, () => summe(VOGEL), { fallen: [[28, t('Das Rotkehlchen fehlt.', 'Falta el petirrojo.', 'The robin is missing.'), () => summe(VOGEL.slice(0, 3))]] }),
      ],
      tipp: t('Ein Bündel mit Querstrich sind fünf.', 'Un grupo con rayita atravesada son cinco.', 'A bundle with a stroke across is five.'),
      schritte: [
        s(t('Striche zählen', 'Contar rayitas', 'Counting strokes'), t(r`Meise $5+5+2=12$, Amsel $5+2=7$, Spatz $5+4=9$, Rotkehlchen $4$.`, r`Carbonero $5+5+2=12$, mirlo $5+2=7$, gorrión $5+4=9$, petirrojo $4$.`, r`Tit $5+5+2=12$, blackbird $5+2=7$, sparrow $5+4=9$, robin $4$.`)),
        s(t('Dreimal so oft', 'El triple', 'Three times as often'), t(r`$3\mal4=12$, das ist die Meise.`, r`$3\mal4=12$: es el carbonero.`, r`$3\mal4=12$, which is the tit.`)),
        s(t('Alle Besuche', 'Todas las visitas', 'All visits'), r`$$12+7+9+4=32$$`),
      ] },
    { id: 'eisbahn', niveau: 1, punkte: 5, rechner: false,
      titel: t('Besucher auf der Eisbahn', 'Visitantes en la pista de hielo', 'Visitors at the ice rink'),
      aufgabe: [t('Das Diagramm zeigt, wie viele Menschen an fünf Tagen auf der Eisbahn waren.', 'El gráfico muestra cuántas personas fueron a la pista de hielo en cinco días.', 'The chart shows how many people went to the ice rink on five days.'),
        { figur: saeulen(EIS, [TAGE[3], TAGE[4], TAGE[5], TAGE[6], TAGE[0]], 350, 50, t('Besucher', 'visitantes', 'visitors')), alt: t('Säulendiagramm mit Linien im Abstand 50. Donnerstag: 150. Freitag: in der Mitte zwischen 200 und 250. Samstag: 300. Sonntag: in der Mitte zwischen 250 und 300. Montag: in der Mitte zwischen 50 und 100.', 'Gráfico de barras con líneas cada 50. Jueves: 150. Viernes: en el medio entre 200 y 250. Sábado: 300. Domingo: en el medio entre 250 y 300. Lunes: en el medio entre 50 y 100.', 'Bar chart with lines in steps of 50. Thursday: 150. Friday: halfway between 200 and 250. Saturday: 300. Sunday: halfway between 250 and 300. Monday: halfway between 50 and 100.') }],
      felder: [
        zahl(t('Wie viele Besucher kamen am Freitag?', '¿Cuántos visitantes hubo el viernes?', 'How many visitors came on Friday?'), 225, () => (200 + 250) / 2, { tol: 5, fallen: [[205, t(r`Eine ganze Stufe sind $50$, eine halbe also $25$.`, r`Un paso entero son $50$; medio paso, $25$.`, r`A whole step is $50$, so half a step is $25$.`), () => 200 + 5]] }),
        zahl(t('Wie viele Besucher mehr als am Donnerstag kamen am Samstag?', '¿Cuántos visitantes más que el jueves hubo el sábado?', 'How many more visitors came on Saturday than on Thursday?'), 150, () => 300 - 150, { tol: 5, fallen: [[3, t('Das sind die Stufen. Jede steht für 50 Besucher.', 'Esos son los pasos. Cada uno vale 50 visitantes.', 'That is the number of steps. Each stands for 50 visitors.'), () => (300 - 150) / 50]] }),
        wahl(t('Welche Frage beantwortet das Diagramm nicht?', '¿Qué pregunta no responde el gráfico?', 'Which question does the chart not answer?'), [t('An welchem Tag kamen die meisten?', '¿Qué día hubo más gente?', 'Which day was the busiest?'), t('Warum kamen am Montag so wenige?', '¿Por qué hubo tan poca gente el lunes?', 'Why did so few people come on Monday?'), t('Kamen am Sonntag mehr als am Freitag?', '¿Hubo más gente el domingo que el viernes?', 'Did more people come on Sunday than on Friday?')], 1, 'begriff', { warum: [t('Das siehst du an der höchsten Säule.', 'Eso se ve en la barra más alta.', 'You can see that from the highest bar.'), null, t('Vergleiche einfach die beiden Säulen.', 'Basta con comparar las dos barras.', 'Just compare the two bars.')] }),
      ],
      tipp: t('Lies an der Achse ab, wie viel eine Stufe ist.', 'Mira en el eje cuánto vale un paso.', 'Check on the axis how much one step is.'),
      schritte: [
        s(t('Freitag', 'Viernes', 'Friday'), t(r`Die Säule endet in der Mitte zwischen $200$ und $250$. Eine halbe Stufe sind $25$, also $200+25=225$.`, r`La barra termina en el medio entre $200$ y $250$. Medio paso son $25$: $200+25=225$.`, r`The bar ends halfway between $200$ and $250$. Half a step is $25$, so $200+25=225$.`)),
        s(t('Samstag und Donnerstag', 'Sábado y jueves', 'Saturday and Thursday'), r`$$300-150=150$$`),
        s(t('Was nicht im Diagramm steht', 'Lo que no dice el gráfico', 'What the chart does not say'), t('Man sieht, dass am Montag wenige kamen. Den Grund sieht man nicht. Vielleicht war Schule, vielleicht war Regen.', 'Se ve que el lunes hubo poca gente. La razón no se ve. Quizá había clases, quizá llovía.', 'You can see that few people came on Monday. You cannot see the reason. Maybe there was school, maybe it rained.')),
      ] },
    { id: 'pegel', niveau: 2, punkte: 5, rechner: false,
      titel: t('Wie hoch steht der Fluss?', '¿Qué altura tiene el río?', 'How high is the river?'),
      aufgabe: [t('Eine Messlatte am Ufer zeigt jeden Mittag, wie hoch das Wasser steht.', 'Una regla en la orilla muestra cada mediodía la altura del agua.', 'A gauge on the bank shows how high the water is every day at noon.'),
        { figur: linie(PEGEL, TAGE, 200, 20, t('Höhe in cm', 'altura en cm', 'height in cm')), alt: t('Liniendiagramm mit Stufen von 20 bis 200. Montag 120, Dienstag 140, Mittwoch 190, Donnerstag 180, Freitag 150, Samstag 130, Sonntag 130.', 'Gráfico de líneas con pasos de 20 hasta 200. Lunes 120, martes 140, miércoles 190, jueves 180, viernes 150, sábado 130, domingo 130.', 'Line graph with steps of 20 up to 200. Monday 120, Tuesday 140, Wednesday 190, Thursday 180, Friday 150, Saturday 130, Sunday 130.') }],
      felder: [
        zahl(t('Wie hoch stand das Wasser am Mittwoch?', '¿Qué altura tenía el agua el miércoles?', 'How high was the water on Wednesday?'), 190, () => (180 + 200) / 2, { einheit: 'cm', tol: 3, fallen: [[181, t(r`Eine Stufe sind $20$ cm, die Mitte also $10$ cm weiter.`, r`Un paso son $20$ cm; la mitad, $10$ cm más.`, r`One step is $20$ cm, so halfway is $10$ cm further.`), () => 180 + 1]] }),
        zahl(t('Um wie viel stieg das Wasser an dem Tag, an dem es am stärksten stieg?', '¿Cuánto subió el agua el día que más subió?', 'By how much did the water rise on the day it rose the most?'), 50, () => Math.max(...PEGEL.slice(1).map((v, i) => v - PEGEL[i])), { einheit: 'cm', tol: 5, fallen: [[70, t('Das ist der Anstieg von Montag bis Mittwoch, also über zwei Tage.', 'Eso es lo que subió de lunes a miércoles, es decir, en dos días.', 'That is the rise from Monday to Wednesday, so over two days.'), () => PEGEL[2] - PEGEL[0]]] }),
        wahl(t('Zwischen welchen Tagen blieb das Wasser gleich hoch?', '¿Entre qué días se mantuvo igual la altura?', 'Between which days did the water stay at the same height?'), [t('Mittwoch und Donnerstag', 'miércoles y jueves', 'Wednesday and Thursday'), t('Freitag und Samstag', 'viernes y sábado', 'Friday and Saturday'), t('Samstag und Sonntag', 'sábado y domingo', 'Saturday and Sunday')], 2, () => [[2, 3], [4, 5], [5, 6]].findIndex(([a, b]) => PEGEL[a] === PEGEL[b]), { warum: [t('Hier fällt die Linie ein wenig.', 'Aquí la línea baja un poco.', 'The line falls a little here.'), t('Hier fällt das Wasser noch.', 'Aquí el agua todavía baja.', 'The water is still falling here.'), null] }),
      ],
      tipp: t('Je steiler die Linie, desto schneller ändert sich die Höhe.', 'Cuanto más inclinada la línea, más rápido cambia la altura.', 'The steeper the line, the faster the height changes.'),
      schritte: [
        s(t('Mittwoch', 'Miércoles', 'Wednesday'), t(r`Der Punkt liegt in der Mitte zwischen $180$ und $200$, also bei $190$.`, r`El punto está en el medio entre $180$ y $200$: en $190$.`, r`The point is halfway between $180$ and $200$, so at $190$.`)),
        s(t('Der stärkste Anstieg', 'La mayor subida', 'The biggest rise'), t(r`Von Montag bis Dienstag sind es $140-120=20$. Am steilsten ist die Linie von Dienstag bis Mittwoch:`, r`De lunes a martes son $140-120=20$. La línea es más inclinada de martes a miércoles:`, r`From Monday to Tuesday it is $140-120=20$. The line is steepest from Tuesday to Wednesday:`), r`$$190-140=50$$`),
        s(t('Gleich hoch', 'La misma altura', 'The same height'), t('Von Samstag bis Sonntag ist die Linie waagerecht.', 'De sábado a domingo, la línea es horizontal.', 'From Saturday to Sunday the line is level.')),
      ] },
    { id: 'seilspringen', niveau: 2, punkte: 5, rechner: false,
      titel: t('Seilspringen ohne Fehler', 'Saltar la cuerda sin fallar', 'Skipping without a mistake'),
      aufgabe: [t('Yara springt Seil und zählt, wie viele Sprünge sie ohne Fehler schafft:', 'Yara salta la cuerda y cuenta cuántos saltos logra sin fallar:', 'Yara is skipping and counts how many jumps she manages without a mistake:'),
        { tabelle: [[t('Versuch', 'Intento', 'Try'), '$1$', '$2$', '$3$', '$4$', '$5$'], [t('Sprünge', 'Saltos', 'Jumps'), ...SPRUNG.map((v) => `$${v}$`)]] }],
      felder: [
        zahl(t('Wie groß ist die Spannweite?', '¿Cuál es el rango?', 'What is the range?'), 19, () => spannweite(SPRUNG), { fallen: [[3, t('Nimm den größten und den kleinsten Wert, nicht den ersten und den letzten.', 'Toma el valor más grande y el más pequeño, no el primero y el último.', 'Take the largest and the smallest value, not the first and the last.'), () => SPRUNG[4] - SPRUNG[0]]] }),
        zahl(t('Wie viele Sprünge schafft sie im Mittel?', '¿Cuántos saltos logra en promedio?', 'What is the mean number of jumps?'), 21, () => summe(SPRUNG) / 5, { fallen: [[11, t('Das ist der Wert, der in der Tabelle in der Mitte steht.', 'Ese es el valor que está en el medio de la tabla.', 'That is the value in the middle of the table.'), () => SPRUNG[2]], [105, t('Teile die Summe noch durch die Zahl der Versuche.', 'Falta dividir la suma entre el número de intentos.', 'You still have to divide the total by the number of tries.'), () => summe(SPRUNG)]] }),
        zahl(t(r`Beim sechsten Versuch schafft sie $33$ Sprünge. Wie groß ist der Mittelwert jetzt?`, r`En el sexto intento logra $33$ saltos. ¿Cuál es la media ahora?`, r`On the sixth try she manages $33$ jumps. What is the mean now?`), 23, () => (summe(SPRUNG) + 33) / 6, { fallen: [[27, t('Der alte Mittelwert steht für fünf Versuche, der neue Wert nur für einen.', 'La media anterior vale por cinco intentos y el valor nuevo, solo por uno.', 'The old mean stands for five tries, the new value for only one.'), () => (21 + 33) / 2], [27.6, t(r`Es sind jetzt $6$ Versuche.`, r`Ahora son $6$ intentos.`, r`There are $6$ tries now.`), () => (summe(SPRUNG) + 33) / 5]] }),
      ],
      tipp: t('Für den neuen Mittelwert brauchst du die neue Summe und die neue Zahl der Versuche.', 'Para la media nueva necesitas la suma nueva y el número nuevo de intentos.', 'For the new mean you need the new total and the new number of tries.'),
      schritte: [
        s(t('Spannweite', 'Rango', 'Range'), r`$$30-11=19$$`),
        s(t('Mittelwert', 'Media', 'Mean'), r`$$18+25+11+30+21=105$$`, r`$$105\geteilt5=21$$`),
        s(t('Mit dem sechsten Versuch', 'Con el sexto intento', 'With the sixth try'), r`$$105+33=138\qquad138\geteilt6=23$$`),
      ] },
    { id: 'mittagessen', niveau: 2, punkte: 5, rechner: false,
      titel: t('Suppe oder Nudeln?', '¿Sopa o pasta?', 'Soup or pasta?'),
      aufgabe: [t('Zwei Klassen haben ihr Mittagessen gewählt. Jedes Kind hat genau ein Essen genommen. Einige Zahlen fehlen.', 'Dos clases eligieron su almuerzo. Cada niño tomó un solo plato. Faltan algunos números.', 'Two classes have chosen their lunch. Each child took exactly one meal. Some numbers are missing.'),
        { tabelle: [[t('Klasse', 'Clase', 'Class'), t('Suppe', 'Sopa', 'Soup'), t('Nudeln', 'Pasta', 'Pasta'), t('gesamt', 'total', 'total')], ['6a', '$9$', '?', '$26$'], ['6b', '?', '$13$', '?'], [t('gesamt', 'total', 'total'), '$20$', '?', '$50$']] }],
      felder: [
        zahl(t('Wie viele Kinder der 6a haben Nudeln genommen?', '¿Cuántos niños de 6a tomaron pasta?', 'How many children in 6a took pasta?'), 17, () => 26 - 9, { fallen: [[35, t('Suppe und Nudeln zusammen sind 26.', 'Sopa y pasta juntas son 26.', 'Soup and pasta together make 26.'), () => 26 + 9]] }),
        zahl(t('Wie viele Kinder sind in der 6b?', '¿Cuántos niños hay en 6b?', 'How many children are in 6b?'), 24, () => 50 - 26, { fallen: [[33, t(r`Die $20$ gehört zu beiden Klassen zusammen.`, r`El $20$ corresponde a las dos clases juntas.`, r`The $20$ is for both classes together.`), () => 20 + 13]] }),
        wahl(t('In welcher Klasse war die Suppe beliebter, gemessen an der Zahl der Kinder?', '¿En qué clase gustó más la sopa, en proporción al número de niños?', 'In which class was soup more popular, compared with the number of children?'), ['6a', '6b', t('in beiden gleich', 'en las dos igual', 'the same in both')], 1, () => { const a = 9 / 26, b = (20 - 9) / (50 - 26); return a > b ? 0 : a < b ? 1 : 2; }, { warum: [t(r`In der 6a sind es $9$ von $26$, also ungefähr ein Drittel.`, r`En 6a son $9$ de $26$, más o menos un tercio.`, r`In 6a it is $9$ out of $26$, roughly one third.`), null, t('Rechne zuerst aus, wie viele in der 6b Suppe genommen haben.', 'Calcula primero cuántos de 6b tomaron sopa.', 'First work out how many in 6b took soup.')] }),
      ],
      tipp: t('In jeder Zeile und in jeder Spalte ergeben die ersten beiden Zahlen zusammen die dritte.', 'En cada fila y en cada columna, los dos primeros números suman el tercero.', 'In every row and every column, the first two numbers add up to the third.'),
      schritte: [
        s(t('Die Zeile 6a', 'La fila de 6a', 'The row for 6a'), r`$$26-9=17$$`),
        s(t('Die Spalte rechts', 'La columna de la derecha', 'The column on the right'), r`$$50-26=24$$`),
        s(t('Suppe vergleichen', 'Comparar la sopa', 'Compare the soup'), t(r`In der 6b sind es $20-9=11$ von $24$, fast die Hälfte. In der 6a sind es $9$ von $26$, das ist viel weniger als die Hälfte.`, r`En 6b son $20-9=11$ de $24$, casi la mitad. En 6a son $9$ de $26$, mucho menos de la mitad.`, r`In 6b it is $20-9=11$ out of $24$, almost half. In 6a it is $9$ out of $26$, much less than half.`)),
      ] },
    { id: 'ausflugsziele', niveau: 3, punkte: 5, rechner: false,
      titel: t('Wohin in den Ferien?', '¿Adónde en vacaciones?', 'Where to in the holidays?'),
      aufgabe: [t(r`$32$ Kinder haben gesagt, wo sie in den Ferien am liebsten wären. Jedes hat einen Ort genannt. Stadt und Zuhause sind gleich große Ausschnitte.`, r`$32$ niños dijeron dónde les gustaría estar en las vacaciones. Cada uno nombró un lugar. Ciudad y casa son sectores iguales.`, r`$32$ children said where they would most like to be in the holidays. Each named one place. City and home are equal sectors.`),
        { figur: (() => { const w = (g, l) => [l * Math.cos((g * Math.PI) / 180), l * Math.sin((g * Math.PI) / 180)]; return { x: [-2.4, 2.4], y: [-1.05, 1.05], sektoren: [{ m: [0, 0], r: 1, von: -90, bis: 90 }, { m: [0, 0], r: 1, von: 180, bis: 270, stil: 'sek' }], boegen: [{ m: [0, 0], r: 1, von: 0, bis: 360, stil: 'achse' }], strecken: [90, 135, 180, 270].map((g) => ({ von: [0, 0], nach: w(g, 1), stil: 'achse' })), texte: [{ p: [0.5, 0], n: t('Meer', 'mar', 'sea'), lage: 'm' }, { p: w(225, 0.62), n: t('Berge', 'montaña', 'hills'), lage: 'm' }, { p: w(157.5, 1.05), n: t('Stadt', 'ciudad', 'city'), lage: 'l' }, { p: w(112.5, 1.05), n: t('Zuhause', 'casa', 'home'), lage: 'l' }] }; })(), alt: t('Kreisdiagramm. Die rechte Hälfte ist Meer, ein Viertel links unten ist Berge. Das letzte Viertel links oben ist halbiert: Stadt und Zuhause.', 'Gráfico circular. La mitad derecha es mar; un cuarto, abajo a la izquierda, es montaña. El último cuarto, arriba a la izquierda, está dividido por la mitad: ciudad y casa.', 'Pie chart. The right half is sea, a quarter at the bottom left is hills. The last quarter at the top left is halved: city and home.') }],
      felder: [
        zahl(t('Wie viele Kinder möchten in die Berge?', '¿Cuántos niños quieren ir a la montaña?', 'How many children would like to go to the hills?'), 8, () => 32 / 4, { fallen: [[16, t('Das ist die Hälfte, also das Meer.', 'Esa es la mitad, o sea, el mar.', 'That is half, so the sea.'), () => 32 / 2]] }),
        zahl(t('Wie groß ist der Winkel beim Ausschnitt Stadt?', '¿Cuánto mide el ángulo del sector ciudad?', 'How big is the angle of the city sector?'), 45, () => 360 / 8, { einheit: '°', fallen: [[90, t('So groß sind Stadt und Zuhause zusammen.', 'Eso miden ciudad y casa juntas.', 'That is city and home together.'), () => 360 / 4]] }),
        zahl(t(r`$4$ Kinder ändern ihre Meinung von Zuhause zu Meer. Welcher Bruchteil aller Kinder möchte jetzt ans Meer?`, r`$4$ niños cambian de casa a mar. ¿Qué fracción de todos los niños quiere ir ahora al mar?`, r`$4$ children change their minds from home to sea. What fraction of all children now want to go to the sea?`), 0.625, () => (16 + 4) / 32, { zeige: r`\frac58`, fallen: [[5 / 9, t('Es bleiben insgesamt 32 Kinder. Niemand kommt dazu.', 'En total siguen siendo 32 niños. No llega nadie nuevo.', 'There are still 32 children in total. Nobody new joins.'), () => (16 + 4) / (32 + 4)]] }),
      ],
      tipp: t('Überlege bei jedem Ausschnitt, welcher Bruchteil des Kreises er ist.', 'Piensa en cada sector qué fracción del círculo es.', 'For each sector, think what fraction of the circle it is.'),
      schritte: [
        s(t('Berge', 'Montaña', 'Hills'), t(r`Ein rechter Winkel ist ein Viertel des Kreises: $32\geteilt4=8$ Kinder.`, r`Un ángulo recto es un cuarto del círculo: $32\geteilt4=8$ niños.`, r`A right angle is a quarter of the circle: $32\geteilt4=8$ children.`)),
        s(t('Stadt', 'Ciudad', 'City'), t(r`Das ist die Hälfte von einem Viertel, also ein Achtel:`, r`Es la mitad de un cuarto, o sea, un octavo:`, r`That is half of a quarter, so an eighth:`), r`$$360°\geteilt8=45°$$`),
        s(t('Nach dem Wechsel', 'Después del cambio', 'After the change'), t(r`Vorher wollten $16$ Kinder ans Meer, jetzt $16+4=20$. Von $32$ sind das $\frac{20}{32}=\frac58$.`, r`Antes querían ir al mar $16$ niños y ahora, $16+4=20$. De $32$ son $\frac{20}{32}=\frac58$.`, r`Before, $16$ children wanted to go to the sea, now $16+4=20$. Out of $32$ that is $\frac{20}{32}=\frac58$.`)),
      ] },
  ],
};
