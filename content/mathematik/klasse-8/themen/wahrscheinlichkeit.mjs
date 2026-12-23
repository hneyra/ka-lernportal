import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

/** Tage jedes Monats in einem Jahr ohne Schalttag */
const TAGE = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const monate = (f) => TAGE.filter((n, i) => f(n, i + 1)).length / 12;
/** Spiel mit Münze und Würfel: alle zwölf gleich wahrscheinlichen Paare */
const PAARE = ['K', 'Z'].flatMap((a) => [1, 2, 3, 4, 5, 6].map((b) => [a, b]));
const zahlt = ([a, b]) => (a === 'K' ? (b === 6 ? 6 : b % 2 === 0 ? 1.5 : 0) : 0);
/** Ampeln als zehn mal zehn gleich wahrscheinliche Fälle */
const ampeln = (f) => { let n = 0; for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) if (f(i < 4, j < 7)) n++; return n / 100; };
const QUIZ = ['r', 'f', 'f', 'f'], BATTERIEN = [...'vvvvvvll'];

const TIER = t('Tier', 'animal', 'animal'), PFLANZE = t('Pflanze', 'planta', 'plant');
const GUT = t('schreibt', 'escribe', 'writes'), LEER = t('leer', 'seco', 'dry');
const GRUEN = t('grün', 'verde', 'green'), ROT = t('rot', 'rojo', 'red');

export default {
  id: 'wahrscheinlichkeit', reihe: 160, bereich: 'daten', farbe: 'pink', vorher: ['prozentrechnung'],
  slug: t('wahrscheinlichkeit', 'probabilidad', 'probability'),
  titel: t('Wahrscheinlichkeit', 'Probabilidad', 'Probability'),
  kurz: t(
    'Chancen berechnen: zählen, am Baum malnehmen, über das Gegenteil gehen und Spiele prüfen.',
    'Calcular probabilidades: contar, multiplicar en el árbol, usar el caso contrario y examinar juegos.',
    'Working out chances: counting, multiplying along a tree, using the opposite and checking games.',
  ),
  suche: t(
    'Wahrscheinlichkeit Zufall Laplace Ereignis Gegenereignis Baumdiagramm Pfadregel Summenregel relative Häufigkeit faires Spiel Einsatz Gewinn Würfel Münze ohne Zurücklegen',
    'probabilidad azar Laplace evento suceso contrario diagrama de árbol regla del producto regla de la suma frecuencia relativa juego justo apuesta premio dado moneda sin reposición',
    'probability chance Laplace event complement tree diagram multiply along paths relative frequency fair game stake prize dice coin without replacement',
  ),
  merke: [
    { titel: t('Zählen', 'Contar', 'Counting'), text: [
      t(r`Eine Wahrscheinlichkeit ist eine Zahl von $0$ (unmöglich) bis $1$ (sicher). Du kannst sie als Bruch, Dezimalzahl oder in Prozent schreiben.`, r`Una probabilidad es un número de $0$ (imposible) a $1$ (seguro). Puedes escribirla como fracción, decimal o porcentaje.`, r`A probability is a number from $0$ (impossible) to $1$ (certain). You can write it as a fraction, a decimal or a percentage.`),
      { figur: { x: [-1.4, 11.4], y: [-1.1, 1.2], strecken: [{ von: [0, 0], nach: [10, 0] }, ...[0, 5, 10].map((x) => ({ von: [x, -0.15], nach: [x, 0.15] }))], punkte: [{ p: [10 / 6, 0] }], texte: [{ p: [0, -0.15], n: '0', lage: 'u' }, { p: [5, -0.15], n: '1/2', lage: 'u' }, { p: [10, -0.15], n: '1', lage: 'u' }, { p: [0, 0.2], n: t('unmöglich', 'imposible', 'impossible'), lage: 'o' }, { p: [10, 0.2], n: t('sicher', 'seguro', 'certain'), lage: 'o' }, { p: [5, 0.2], n: t('Kopf', 'cara', 'heads'), lage: 'o' }, { p: [10 / 6, -0.15], n: t('eine 6', 'un 6', 'a 6'), lage: 'u' }] }, alt: t('Skala von 0 (unmöglich) bis 1 (sicher). Bei 1/2 steht Kopf beim Münzwurf, weit links ein Punkt für eine 6 beim Würfeln.', 'Escala de 0 (imposible) a 1 (seguro). En 1/2 está sacar cara con una moneda; bien a la izquierda, un punto para sacar un 6 con un dado.', 'Scale from 0 (impossible) to 1 (certain). At 1/2 is heads when tossing a coin, far to the left a dot for rolling a 6.') },
      t(r`Sind alle Ergebnisse **gleich wahrscheinlich**, zählst du:`, r`Si todos los resultados son **igual de probables**, cuentas:`, r`If all outcomes are **equally likely**, you count:`),
      t(r`$$P=\frac{\text{passende Ergebnisse}}{\text{alle Ergebnisse}}$$`, r`$$P=\frac{\text{resultados que sirven}}{\text{todos los resultados}}$$`, r`$$P=\frac{\text{matching outcomes}}{\text{all outcomes}}$$`),
      t(r`Manchmal ist das **Gegenteil** leichter: $P(\text{Gegenteil})=1-P$.`, r`A veces lo **contrario** es más fácil: $P(\text{contrario})=1-P$.`, r`Sometimes the **opposite** is easier: $P(\text{opposite})=1-P$.`),
    ] },
    { titel: t('Der Baum', 'El árbol', 'The tree'), text: [
      t(r`Von $5$ Filzstiften sind $2$ leer. Du nimmst zwei nacheinander, ohne hinzusehen. Beim zweiten Mal liegen nur noch $4$ da.`, r`De $5$ marcadores, $2$ están secos. Tomas dos, uno tras otro, sin mirar. La segunda vez solo quedan $4$.`, r`Out of $5$ felt-tip pens $2$ are dry. You take two, one after the other, without looking. The second time only $4$ are left.`),
      { baum: [
        { n: GUT, p: '3/5', dann: [{ n: GUT, p: '2/4', an: true }, { n: LEER, p: '2/4' }] },
        { n: LEER, p: '2/5', dann: [{ n: GUT, p: '3/4' }, { n: LEER, p: '1/4' }] },
      ], alt: t('Baumdiagramm mit zwei Stufen. Erster Stift: schreibt 3/5, leer 2/5. Hervorgehoben ist der Pfad, auf dem beide Stifte schreiben.', 'Diagrama de árbol de dos etapas. Primer marcador: escribe 3/5, seco 2/5. Se destaca el camino en el que los dos marcadores escriben.', 'Tree diagram with two stages. First pen: writes 3/5, dry 2/5. The path on which both pens write is highlighted.') },
      t(r`**Am Pfad entlang malnehmen:** Beide schreiben mit $\frac35\mal\frac24=\frac{6}{20}=\frac{3}{10}$.`, r`**A lo largo del camino se multiplica:** los dos escriben con $\frac35\mal\frac24=\frac{6}{20}=\frac{3}{10}$.`, r`**Multiply along a path:** both write with $\frac35\mal\frac24=\frac{6}{20}=\frac{3}{10}$.`),
      t(r`**Mehrere passende Pfade addieren:** Genau einer schreibt mit $\frac35\mal\frac24+\frac25\mal\frac34=\frac{12}{20}=\frac35$.`, r`**Si sirven varios caminos, se suman:** exactamente uno escribe con $\frac35\mal\frac24+\frac25\mal\frac34=\frac{12}{20}=\frac35$.`, r`**Add several matching paths:** exactly one writes with $\frac35\mal\frac24+\frac25\mal\frac34=\frac{12}{20}=\frac35$.`),
    ] },
    { titel: t('Viele Versuche und Spiele', 'Muchos intentos y juegos', 'Many trials and games'), text: [
      t(r`Kannst du nicht zählen, probierst du es sehr oft aus. Der Anteil der Treffer (die **relative Häufigkeit**) ist dann ein guter Schätzwert für die Wahrscheinlichkeit.`, r`Si no puedes contar, haces la prueba muchísimas veces. La parte de aciertos (la **frecuencia relativa**) es entonces una buena estimación de la probabilidad.`, r`If you cannot count, you try it out very many times. The share of successes (the **relative frequency**) is then a good estimate of the probability.`),
      t(r`Bei einem Spiel rechnest du jede Auszahlung mal ihre Wahrscheinlichkeit und addierst alles. So viel wird **im Mittel** pro Spiel ausgezahlt. Ist das genau der Einsatz, ist das Spiel **fair**.`, r`En un juego multiplicas cada premio por su probabilidad y sumas todo. Eso es lo que se paga **en promedio** por partida. Si es exactamente lo que cuesta jugar, el juego es **justo**.`, r`In a game you multiply each payout by its probability and add everything up. This is what is paid out **on average** per game. If it is exactly the stake, the game is **fair**.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Auf $7$ Quizkarten stehen Fragen: $4$ zu Tieren und $3$ zu Pflanzen. Emre zieht zwei Karten nacheinander und legt die erste nicht zurück. Wie wahrscheinlich ist je eine Frage zu Tieren und zu Pflanzen?`, r`Hay $7$ tarjetas con preguntas: $4$ de animales y $3$ de plantas. Emre saca dos tarjetas, una tras otra, y no devuelve la primera. ¿Qué probabilidad hay de que salga una pregunta de animales y otra de plantas?`, r`There are $7$ quiz cards with questions: $4$ about animals and $3$ about plants. Emre draws two cards one after the other and does not put the first one back. How likely is one question about animals and one about plants?`)],
    schritte: [
      s(t('Baum zeichnen', 'Dibujar el árbol', 'Draw the tree'), t(r`Beim zweiten Zug sind nur noch $6$ Karten da.`, r`En la segunda extracción solo quedan $6$ tarjetas.`, r`For the second draw only $6$ cards are left.`)),
      s(t('Zwei passende Pfade', 'Dos caminos que sirven', 'Two matching paths'), r`$$\frac47\mal\frac36=\frac{12}{42}$$`, r`$$\frac37\mal\frac46=\frac{12}{42}$$`),
      s(t('Addieren', 'Sumar', 'Add'), r`$$\frac{12}{42}+\frac{12}{42}=\frac{24}{42}=\frac47$$`),
    ],
    bild: { baum: [
      { n: TIER, p: '4/7', dann: [{ n: TIER, p: '3/6' }, { n: PFLANZE, p: '3/6', an: true }] },
      { n: PFLANZE, p: '3/7', dann: [{ n: TIER, p: '4/6', an: true }, { n: PFLANZE, p: '2/6' }] },
    ], alt: t('Baumdiagramm mit zwei Stufen. Hervorgehoben sind die Pfade Tier–Pflanze und Pflanze–Tier.', 'Diagrama de árbol de dos etapas. Se destacan los caminos animal–planta y planta–animal.', 'Tree diagram with two stages. The paths animal–plant and plant–animal are highlighted.') },
    antwort: t(r`Die Wahrscheinlichkeit ist $\frac47$, also etwa $\pz{57}$.`, r`La probabilidad es $\frac47$, más o menos el $\pz{57}$.`, r`The probability is $\frac47$, which is about $\pz{57}$.`),
  },
  fehler: [
    { titel: t('Am Pfad addiert', 'Sumar a lo largo del camino', 'Adding along the path'), text: [t(r`Zweimal hintereinander Kopf hat nicht die Wahrscheinlichkeit $\frac12+\frac12=1$, sondern $\frac12\mal\frac12=\frac14$.`, r`Sacar cara dos veces seguidas no tiene probabilidad $\frac12+\frac12=1$, sino $\frac12\mal\frac12=\frac14$.`, r`Heads twice in a row does not have probability $\frac12+\frac12=1$, but $\frac12\mal\frac12=\frac14$.`)] },
    { titel: t('Beim zweiten Zug nichts geändert', 'No cambiar nada en la segunda extracción', 'Changing nothing for the second draw'), text: [t('Legst du nichts zurück, wird der Nenner um eins kleiner. Auch der Zähler ändert sich, wenn von derselben Sorte schon eins fehlt.', 'Si no devuelves nada, el denominador baja en uno. También cambia el numerador si ya falta uno del mismo tipo.', 'If you put nothing back, the denominator goes down by one. The numerator changes too if one of the same kind is already gone.')] },
    { titel: t('Der Zufall hat kein Gedächtnis', 'El azar no tiene memoria', 'Chance has no memory'), text: [t(r`Nach fünfmal Kopf ist Zahl nicht „dran“. Beim nächsten Wurf ist die Wahrscheinlichkeit wieder $\frac12$.`, r`Después de cinco caras no le «toca» a la cruz. En el siguiente lanzamiento la probabilidad es otra vez $\frac12$.`, r`After five heads it is not tails’ “turn”. On the next toss the probability is $\frac12$ again.`)] },
  ],
  aufgaben: [
    { id: 'monate', niveau: 1, punkte: 3, rechner: false,
      titel: t('Zwölf Monate im Hut', 'Doce meses en un sombrero', 'Twelve months in a hat'),
      aufgabe: [t(r`In einem Hut liegen $12$ Zettel, auf jedem steht ein anderer Monat. Du ziehst einen Zettel. Gib Brüche oder Dezimalzahlen ein.`, r`En un sombrero hay $12$ papelitos, cada uno con un mes distinto. Sacas uno. Escribe fracciones o decimales.`, r`There are $12$ slips of paper in a hat, each with a different month. You draw one. Enter fractions or decimals.`)],
      felder: [
        zahl(t(r`Der Monat hat $31$ Tage.`, r`El mes tiene $31$ días.`, r`The month has $31$ days.`), 7 / 12, () => monate((n) => n === 31), { tol: 0.004, zeige: r`\frac7{12}`, fallen: [[0.5, t(r`Die langen Monate wechseln sich nicht immer ab: Juli und August haben beide $31$ Tage.`, r`Los meses largos no siempre se alternan: julio y agosto tienen los dos $31$ días.`, r`Long months do not always alternate: July and August both have $31$ days.`), () => 6 / 12]] }),
        zahl(t('Der Monat hat weniger Tage.', 'El mes tiene menos días.', 'The month has fewer days.'), 5 / 12, () => monate((n) => n < 31), { tol: 0.004, zeige: r`\frac5{12}` }),
        zahl(t(r`Der Monat hat $31$ Tage **oder** liegt in der ersten Hälfte des Jahres (oder beides).`, r`El mes tiene $31$ días **o** está en la primera mitad del año (o las dos cosas).`, r`The month has $31$ days **or** is in the first half of the year (or both).`), 5 / 6, () => monate((n, i) => n === 31 || i <= 6), { tol: 0.004, zeige: r`\frac56`, fallen: [[13 / 12, t(r`Mehr als $1$ geht nicht. Einige Monate hast du doppelt gezählt.`, r`Más de $1$ no puede ser. Contaste algunos meses dos veces.`, r`More than $1$ is impossible. You counted some months twice.`), () => monate((n) => n === 31) + monate((n, i) => i <= 6)], [0.25, t('Das ist „und“. Bei „oder“ reicht eine der beiden Eigenschaften.', 'Eso es «y». Con «o» basta una de las dos propiedades.', 'That is “and”. For “or”, one of the two properties is enough.'), () => monate((n, i) => n === 31 && i <= 6)]] }),
      ],
      tipp: t('Schreibe die Monate der Reihe nach auf und streiche an, was passt.', 'Escribe los meses en orden y marca los que sirven.', 'Write down the months in order and tick the ones that match.'),
      schritte: [
        s(t('Lange Monate', 'Meses largos', 'Long months'), t('Januar, März, Mai, Juli, August, Oktober, Dezember:', 'Enero, marzo, mayo, julio, agosto, octubre, diciembre:', 'January, March, May, July, August, October, December:'), r`$$P=\frac{7}{12}$$`),
        s(t('Das Gegenteil', 'Lo contrario', 'The opposite'), r`$$1-\frac{7}{12}=\frac{5}{12}$$`),
        s(t('Oder', 'O', 'Or'), t(r`Zu den $7$ langen Monaten kommen Februar, April und Juni dazu:`, r`A los $7$ meses largos se suman febrero, abril y junio:`, r`Add February, April and June to the $7$ long months:`), r`$$P=\frac{10}{12}=\frac{5}{6}$$`),
      ] },
    { id: 'toast', niveau: 1, punkte: 3, rechner: true,
      titel: t('Fällt der Toast auf die Butterseite?', '¿Cae la tostada del lado de la mantequilla?', 'Does toast land butter side down?'),
      aufgabe: [t(r`Für ein Schulprojekt lässt eine Gruppe $250$ Scheiben Toast vom Tisch rutschen. $155$ landen auf der Butterseite.`, r`Para un proyecto escolar, un grupo deja caer de la mesa $250$ tostadas. $155$ caen del lado de la mantequilla.`, r`For a school project a group lets $250$ slices of toast slide off a table. $155$ land butter side down.`)],
      felder: [
        zahl(t('Schätze die Wahrscheinlichkeit für „Butterseite unten“. Gib eine Dezimalzahl ein.', 'Estima la probabilidad de «mantequilla abajo». Escribe un decimal.', 'Estimate the probability of “butter side down”. Enter a decimal.'), 0.62, () => 1 - (250 - 155) / 250, { fallen: [[0.5, t('Zwei Möglichkeiten heißt nicht, dass beide gleich wahrscheinlich sind.', 'Que haya dos posibilidades no significa que sean igual de probables.', 'Two possibilities does not mean that both are equally likely.'), () => 1 / 2]] }),
        zahl(t(r`Für ein Plakat wollen sie ungefähr $310$ Scheiben mit der Butterseite unten fotografieren. Wie viele müssen sie dafür etwa fallen lassen?`, r`Para un póster quieren fotografiar más o menos $310$ tostadas con la mantequilla abajo. ¿Cuántas tienen que dejar caer aproximadamente?`, r`For a poster they want to photograph about $310$ slices lying butter side down. Roughly how many do they have to drop?`), 500, (m) => m.nullstellen((x) => (x * 155) / 250 - 310, 0, 5000)[0], { fallen: [[192.2, t(r`Es müssen mehr als $310$ Scheiben fallen, denn nicht jede landet auf der Butterseite.`, r`Tienen que caer más de $310$, porque no todas caen del lado de la mantequilla.`, r`More than $310$ slices have to fall, because not every one lands butter side down.`), () => 310 * 0.62]] }),
        wahl(t('Fünfmal nacheinander ist die Butterseite unten. Was gilt für die nächste Scheibe?', 'Cinco veces seguidas cae del lado de la mantequilla. ¿Qué pasa con la siguiente?', 'Five times in a row the butter side is down. What is true for the next slice?'), [t('Butterseite oben ist jetzt wahrscheinlicher als vorher.', 'Ahora es más probable que antes que caiga del otro lado.', 'Butter side up is now more likely than before.'), t('Butterseite unten ist jetzt sicher.', 'Ahora es seguro que cae del lado de la mantequilla.', 'Butter side down is now certain.'), t('Die Wahrscheinlichkeit ist dieselbe wie vorher.', 'La probabilidad es la misma que antes.', 'The probability is the same as before.')], 2, 'begriff', { warum: [t('Der Toast weiß nicht, wie die anderen gefallen sind.', 'La tostada no sabe cómo cayeron las otras.', 'The toast does not know how the others landed.'), t('Auch eine lange Serie macht nichts sicher.', 'Una serie larga tampoco hace que algo sea seguro.', 'Even a long run does not make anything certain.'), null] }),
      ],
      tipp: t('Teile die Treffer durch die Zahl der Versuche. Prüfe bei der zweiten Frage: Muss die Zahl größer oder kleiner als die Zahl der Butterseiten sein?', 'Divide los aciertos entre el número de intentos. En la segunda pregunta, piensa: ¿el número debe ser mayor o menor que el de las que caen con la mantequilla abajo?', 'Divide the number of successes by the number of trials. For the second question, check: must the number be larger or smaller than the number landing butter side down?'),
      schritte: [
        s(t('Relative Häufigkeit', 'Frecuencia relativa', 'Relative frequency'), r`$$155\geteilt250=0.62$$`),
        s(t('Mehr Scheiben', 'Más tostadas', 'More slices'), t(r`$\pz{62}$ sollen $310$ Scheiben sein. Teile durch den Anteil:`, r`El $\pz{62}$ deben ser $310$ tostadas. Divide entre esa parte:`, r`$\pz{62}$ should be $310$ slices. Divide by the share:`), r`$$310\geteilt0.62=500$$`),
        s(t('Nächste Scheibe', 'La siguiente', 'The next slice'), t(r`Jede Scheibe fällt unabhängig von den anderen. Es bleibt bei etwa $0.62$.`, r`Cada tostada cae sin depender de las otras. Sigue siendo más o menos $0.62$.`, r`Each slice falls independently of the others. It stays at about $0.62$.`)),
      ] },
    { id: 'ampeln', niveau: 2, punkte: 4, rechner: false,
      titel: t('Zwei Ampeln', 'Dos semáforos', 'Two sets of traffic lights'),
      aufgabe: [t(r`Auf dem Weg zum Training kommt Nora an zwei Ampeln. Die erste ist mit der Wahrscheinlichkeit $0.4$ grün, die zweite mit $0.7$. Die Ampeln beeinflussen sich nicht. Sonst ist eine Ampel rot.`, r`Camino al entrenamiento, Nora pasa por dos semáforos. El primero está en verde con probabilidad $0.4$ y el segundo, con $0.7$. No dependen uno del otro. Si no están en verde, están en rojo.`, r`On the way to training Nora comes to two sets of traffic lights. The first is green with probability $0.4$, the second with $0.7$. They do not affect each other. If a light is not green, it is red.`)],
      felder: [
        zahl(t('Beide sind grün.', 'Los dos están en verde.', 'Both are green.'), 0.28, () => ampeln((a, b) => a && b), { fallen: [[1.1, t(r`Am Pfad wird multipliziert. Mehr als $1$ geht nicht.`, r`A lo largo del camino se multiplica. Más de $1$ no puede ser.`, r`You multiply along a path. More than $1$ is impossible.`), () => 0.4 + 0.7]] }),
        zahl(t('Mindestens eine ist rot.', 'Al menos uno está en rojo.', 'At least one is red.'), 0.72, () => ampeln((a, b) => !a || !b), { fallen: [[0.18, t('Das ist „beide rot“.', 'Eso es «los dos en rojo».', 'That is “both red”.'), () => ampeln((a, b) => !a && !b)]] }),
        zahl(t('Genau eine ist rot.', 'Exactamente uno está en rojo.', 'Exactly one is red.'), 0.54, () => ampeln((a, b) => a !== b), { fallen: [[0.12, t('Das ist nur grün und dann rot. Es fehlt rot und dann grün.', 'Eso es solo verde y luego rojo. Falta rojo y luego verde.', 'That is only green then red. Red then green is missing.'), () => ampeln((a, b) => a && !b)], [0.42, t('Das ist nur rot und dann grün. Es fehlt grün und dann rot.', 'Eso es solo rojo y luego verde. Falta verde y luego rojo.', 'That is only red then green. Green then red is missing.'), () => ampeln((a, b) => !a && b)]] }),
      ],
      tipp: t(r`Zeichne einen Baum mit zwei Stufen. An jeder Verzweigung ist die Summe $1$.`, r`Dibuja un árbol de dos etapas. En cada ramificación la suma es $1$.`, r`Draw a tree with two stages. At every fork the sum is $1$.`),
      schritte: [
        s(t('Baum', 'Árbol', 'Tree'), t(r`Rot ist die erste Ampel mit $0.6$, die zweite mit $0.3$.`, r`El primer semáforo está en rojo con $0.6$ y el segundo, con $0.3$.`, r`The first light is red with $0.6$, the second with $0.3$.`), { baum: [
          { n: GRUEN, p: '0.4', dann: [{ n: GRUEN, p: '0.7' }, { n: ROT, p: '0.3', an: true }] },
          { n: ROT, p: '0.6', dann: [{ n: GRUEN, p: '0.7', an: true }, { n: ROT, p: '0.3' }] },
        ], alt: t('Baumdiagramm mit zwei Stufen. Hervorgehoben sind die Pfade grün–rot und rot–grün.', 'Diagrama de árbol de dos etapas. Se destacan los caminos verde–rojo y rojo–verde.', 'Tree diagram with two stages. The paths green–red and red–green are highlighted.') }),
        s(t('Beide grün', 'Los dos en verde', 'Both green'), r`$$0.4\mal0.7=0.28$$`),
        s(t('Mindestens eine rot', 'Al menos uno en rojo', 'At least one red'), t('Das ist das Gegenteil von „beide grün“:', 'Es lo contrario de «los dos en verde»:', 'That is the opposite of “both green”:'), r`$$1-0.28=0.72$$`),
        s(t('Genau eine rot', 'Exactamente uno en rojo', 'Exactly one red'), r`$$0.4\mal0.3+0.6\mal0.7=0.54$$`),
      ] },
    { id: 'batterien', niveau: 2, punkte: 4, rechner: false,
      titel: t('Leere Batterien', 'Pilas gastadas', 'Flat batteries'),
      aufgabe: [t(r`In einer Kiste liegen $8$ gleich aussehende Batterien. $2$ davon sind leer. Eine Taschenlampe braucht zwei Batterien und leuchtet nur, wenn beide voll sind. Du nimmst zufällig eine nach der anderen heraus. Gib Brüche oder Dezimalzahlen ein.`, r`En una caja hay $8$ pilas que se ven iguales. $2$ están gastadas. Una linterna necesita dos pilas y solo alumbra si las dos están cargadas. Sacas al azar una tras otra. Escribe fracciones o decimales.`, r`There are $8$ batteries in a box that all look the same. $2$ of them are flat. A torch needs two batteries and only lights up if both are charged. You take them out at random, one after the other. Enter fractions or decimals.`)],
      felder: [
        zahl(t('Die erste war leer. Wie wahrscheinlich ist auch die zweite leer?', 'La primera estaba gastada. ¿Qué probabilidad hay de que la segunda también lo esté?', 'The first one was flat. How likely is it that the second one is flat too?'), 1 / 7, (m) => m.zaehle(BATTERIEN, 2, false, (z) => z.every((x) => x === 'l')) / m.zaehle(BATTERIEN, 2, false, (z) => z[0] === 'l'), { tol: 0.002, zeige: r`\frac17`, fallen: [[0.25, t('Die erste Batterie liegt nicht mehr in der Kiste.', 'La primera pila ya no está en la caja.', 'The first battery is no longer in the box.'), () => 2 / 8], [1 / 28, t('Das ist die Wahrscheinlichkeit für den ganzen Pfad. Hier weißt du schon, dass die erste leer war.', 'Esa es la probabilidad de todo el camino. Aquí ya sabes que la primera estaba gastada.', 'That is the probability of the whole path. Here you already know that the first one was flat.'), (m) => m.zaehle(BATTERIEN, 2, false, (z) => z.every((x) => x === 'l'))]] }),
        zahl(t('Wie wahrscheinlich leuchtet die Lampe gleich?', '¿Qué probabilidad hay de que la linterna alumbre enseguida?', 'How likely is it that the torch lights up straight away?'), 15 / 28, (m) => m.zaehle(BATTERIEN, 2, false, (z) => z.every((x) => x === 'v')), { tol: 0.003, zeige: r`\frac{15}{28}`, fallen: [[9 / 16, t('So wäre es, wenn du die erste zurücklegst.', 'Así sería si devolvieras la primera.', 'That would be right if you put the first one back.'), () => (6 / 8) ** 2]] }),
        zahl(t('Wie wahrscheinlich ist genau eine der beiden leer?', '¿Qué probabilidad hay de que exactamente una de las dos esté gastada?', 'How likely is it that exactly one of the two is flat?'), 3 / 7, (m) => m.zaehle(BATTERIEN, 2, false, (z) => z.filter((x) => x === 'l').length === 1), { tol: 0.003, zeige: r`\frac37`, fallen: [[3 / 14, t('Die leere kann als erste oder als zweite kommen. Das sind zwei Pfade.', 'La gastada puede salir primero o después. Son dos caminos.', 'The flat one can come first or second. That makes two paths.'), () => (6 / 8) * (2 / 7)]] }),
      ],
      tipp: t(r`Beim zweiten Mal liegen nur noch $7$ Batterien in der Kiste. Überlege, wie viele davon leer sind.`, r`La segunda vez solo quedan $7$ pilas en la caja. Piensa cuántas de ellas están gastadas.`, r`The second time there are only $7$ batteries left in the box. Think about how many of them are flat.`),
      schritte: [
        s(t('Nach einer leeren', 'Después de una gastada', 'After a flat one'), t(r`Es bleiben $7$ Batterien, davon ist noch $1$ leer:`, r`Quedan $7$ pilas y solo $1$ está gastada:`, r`$7$ batteries are left, and $1$ of them is flat:`), r`$$P=\frac{1}{7}$$`),
        s(t('Lampe leuchtet', 'La linterna alumbra', 'Torch lights up'), r`$$\frac68\mal\frac57=\frac{30}{56}=\frac{15}{28}$$`),
        s(t('Genau eine leer', 'Exactamente una gastada', 'Exactly one flat'), t('Erst voll, dann leer, oder umgekehrt:', 'Primero cargada y luego gastada, o al revés:', 'First charged, then flat, or the other way round:'), r`$$\frac68\mal\frac27+\frac28\mal\frac67=\frac{24}{56}=\frac{3}{7}$$`),
      ] },
    { id: 'quiz-raten', niveau: 2, punkte: 4, rechner: false,
      titel: t('Nur geraten', 'Todo al azar', 'Just guessing'),
      aufgabe: [t(r`Ein Online-Quiz hat $3$ Fragen. Bei jeder gibt es $4$ Antworten, nur eine ist richtig. Ben hat keine Ahnung und tippt zufällig. Gib Brüche oder Dezimalzahlen ein.`, r`Un quiz en línea tiene $3$ preguntas. Cada una tiene $4$ respuestas y solo una es correcta. Ben no sabe nada y elige al azar. Escribe fracciones o decimales.`, r`An online quiz has $3$ questions. Each has $4$ answers, and only one is correct. Ben has no idea and picks at random. Enter fractions or decimals.`)],
      felder: [
        zahl(t('Alle drei sind richtig.', 'Las tres son correctas.', 'All three are correct.'), 1 / 64, (m) => m.zaehle(QUIZ, 3, true, (z) => z.every((x) => x === 'r')), { tol: 0.0006, zeige: r`\frac1{64}`, fallen: [[1 / 12, t('Du hast die Nenner addiert. Am Pfad wird multipliziert.', 'Sumaste los denominadores. A lo largo del camino se multiplica.', 'You added the denominators. You multiply along a path.'), () => 1 / (4 + 4 + 4)]] }),
        zahl(t('Keine ist richtig.', 'Ninguna es correcta.', 'None is correct.'), 27 / 64, (m) => m.zaehle(QUIZ, 3, true, (z) => z.every((x) => x === 'f')), { tol: 0.002, zeige: r`\frac{27}{64}`, fallen: [[63 / 64, t('Das ist „nicht alle richtig“.', 'Eso es «no todas correctas».', 'That is “not all correct”.'), () => 1 - 1 / 64]] }),
        zahl(t('Mindestens eine ist richtig.', 'Al menos una es correcta.', 'At least one is correct.'), 37 / 64, (m) => m.zaehle(QUIZ, 3, true, (z) => z.includes('r')), { tol: 0.002, zeige: r`\frac{37}{64}`, fallen: [[0.75, t(r`$3\mal\frac14$ stimmt nicht. Bei $5$ Fragen käme sonst mehr als $1$ heraus.`, r`$3\mal\frac14$ no es correcto. Con $5$ preguntas saldría más de $1$.`, r`$3\mal\frac14$ is not right. With $5$ questions it would give more than $1$.`), () => 3 / 4]] }),
      ],
      tipp: t(r`Eine Antwort ist mit $\frac14$ richtig und mit $\frac34$ falsch. Zu „mindestens eine“ passt das Gegenteil „keine“.`, r`Una respuesta es correcta con $\frac14$ e incorrecta con $\frac34$. Lo contrario de «al menos una» es «ninguna».`, r`An answer is correct with $\frac14$ and wrong with $\frac34$. The opposite of “at least one” is “none”.`),
      schritte: [
        s(t('Alle richtig', 'Todas correctas', 'All correct'), r`$$\frac14\mal\frac14\mal\frac14=\frac{1}{64}$$`),
        s(t('Keine richtig', 'Ninguna correcta', 'None correct'), r`$$\frac34\mal\frac34\mal\frac34=\frac{27}{64}$$`),
        s(t('Mindestens eine', 'Al menos una', 'At least one'), r`$$1-\frac{27}{64}=\frac{37}{64}$$`),
      ] },
    { id: 'spiel', niveau: 3, punkte: 5, rechner: true,
      titel: t('Ein Spiel für das Schulfest', 'Un juego para la fiesta de la escuela', 'A game for the school fair'),
      aufgabe: [t(r`Eine Klasse plant ein Spiel: Man wirft eine Münze und einen Würfel. Bei Kopf und $6$ gibt es $6$ €. Bei Kopf und $2$ oder $4$ gibt es $1.50$ €. Sonst gibt es nichts. Die Klasse rechnet mit $240$ Spielen.`, r`Una clase prepara un juego: se lanzan una moneda y un dado. Con cara y $6$ se ganan $6$ €. Con cara y $2$ o $4$ se ganan $1.50$ €. En los demás casos no se gana nada. La clase cuenta con $240$ partidas.`, r`A class is planning a game: you toss a coin and roll a die. Heads and a $6$ wins $6$ €. Heads and a $2$ or $4$ wins $1.50$ €. Otherwise you win nothing. The class expects $240$ games.`)],
      felder: [
        zahl(t(r`Wie oft müssen sie ungefähr $6$ € auszahlen?`, r`¿Cuántas veces tendrán que pagar más o menos $6$ €?`, r`About how many times will they have to pay out $6$ €?`), 20, () => (240 * PAARE.filter((q) => zahlt(q) === 6).length) / PAARE.length, { fallen: [[40, t('Du hast nur an den Würfel gedacht. Die Münze muss auch Kopf zeigen.', 'Solo pensaste en el dado. La moneda también debe mostrar cara.', 'You only thought of the die. The coin must also show heads.'), () => 240 / 6], [30, t(r`Es gibt $2\mal6$ Paare, nicht $2+6$.`, r`Hay $2\mal6$ pares, no $2+6$.`, r`There are $2\mal6$ pairs, not $2+6$.`), () => 240 / (2 + 6)]] }),
        zahl(t('Wie viel Euro zahlen sie dann insgesamt ungefähr aus?', '¿Cuántos euros pagarán entonces en total más o menos?', 'About how many euros will they pay out altogether?'), 180, () => (240 / PAARE.length) * PAARE.reduce((z, q) => z + zahlt(q), 0), { einheit: '€', fallen: [[150, t(r`Für $1.50$ € gibt es zwei passende Paare: Kopf mit $2$ und Kopf mit $4$.`, r`Para $1.50$ € hay dos pares: cara con $2$ y cara con $4$.`, r`There are two matching pairs for $1.50$ €: heads with $2$ and heads with $4$.`), () => 20 * 6 + 20 * 1.5], [120, t(r`Die Auszahlungen von $1.50$ € fehlen noch.`, r`Faltan los pagos de $1.50$ €.`, r`The payouts of $1.50$ € are still missing.`), () => 20 * 6]] }),
        zahl(t('Welcher Preis pro Spiel wäre fair?', '¿Qué precio por partida sería justo?', 'What price per game would be fair?'), 0.75, (m) => m.nullstellen((x) => PAARE.reduce((z, q) => z + zahlt(q) - x, 0), 0, 6)[0], { einheit: '€', fallen: [[2.5, t(r`Du hast die drei Beträge gemittelt. Sie kommen aber nicht gleich oft vor.`, r`Hiciste la media de los tres importes. Pero no salen con la misma frecuencia.`, r`You averaged the three amounts. But they do not occur equally often.`), () => (6 + 1.5 + 0) / 3]] }),
      ],
      tipp: t(r`Schreibe alle $12$ Paare aus Münze und Würfel auf. Wie oft kommt jedes Paar bei $240$ Spielen ungefähr vor?`, r`Escribe los $12$ pares de moneda y dado. ¿Cuántas veces sale más o menos cada par en $240$ partidas?`, r`Write down all $12$ pairs of coin and die. About how often does each pair come up in $240$ games?`),
      schritte: [
        s(t('Kopf und 6', 'Cara y 6', 'Heads and 6'), r`$$\frac12\mal\frac16=\frac{1}{12}$$`, r`$$\frac{1}{12}\mal240=20$$`),
        s(t('Kopf und 2 oder 4', 'Cara y 2 o 4', 'Heads and 2 or 4'), r`$$\frac12\mal\frac26=\frac{1}{6}$$`, r`$$\frac{1}{6}\mal240=40$$`),
        s(t('Alles zusammen', 'Todo junto', 'Altogether'), r`$$20\mal6+40\mal1.5=180$$`),
        s(t('Fairer Preis', 'Precio justo', 'Fair price'), t('Einnahmen und Auszahlungen sollen gleich sein:', 'Lo que se cobra y lo que se paga debe ser igual:', 'What comes in and what is paid out should be equal:'), r`$$180\geteilt240=0.75$$`, t(r`Im Mittel zahlt die Klasse $0.75$ € pro Spiel aus. Verlangt sie mehr, bleibt etwas für die Klassenkasse.`, r`En promedio, la clase paga $0.75$ € por partida. Si cobra más, queda algo para la clase.`, r`On average the class pays out $0.75$ € per game. If it charges more, something is left for the class.`)),
      ] },
  ],
};
