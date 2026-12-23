import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const mittel = (liste, f = (x) => x) => liste.reduce((n, x) => n + f(x), 0) / liste.length;
const paare = Array.from({ length: 36 }, (_, i) => [i % 6, Math.floor(i / 6)]);
const muenzen = Array.from({ length: 8 }, (_, i) => (i & 1) + ((i >> 1) & 1) + ((i >> 2) & 1));

export default {
  id: 'erwartungswert', reihe: 200, bereich: 'stochastik', farbe: 'ocker', vorher: ['laplace', 'baumdiagramm'],
  slug: t('zufallsgroesse-und-erwartungswert', 'variable-aleatoria-y-valor-esperado', 'random-variables-and-expected-value'),
  titel: t('Zufallsgröße und Erwartungswert', 'Variable aleatoria y valor esperado', 'Random variables and expected value'),
  kurz: t(
    'Was kommt auf lange Sicht heraus? Spiele, Preise und Risiken bewerten.',
    '¿Qué resulta a la larga? Valorar juegos, precios y riesgos.',
    'What happens in the long run? Judging games, prices and risks.',
  ),
  suche: t(
    'Wahrscheinlichkeitsverteilung faires Spiel Einsatz Auszahlung Gewinn Verlust Durchschnitt Glücksspiel Lose Tombola Versicherung',
    'distribución de probabilidad juego justo apuesta pago ganancia pérdida media esperanza matemática azar tómbola rifa seguro',
    'probability distribution fair game stake payout profit loss average gambling raffle tombola insurance',
  ),
  merke: [
    { titel: t('Zufallsgröße', 'Variable aleatoria', 'Random variable'), text: [t(r`Eine Zufallsgröße $X$ ordnet jedem Ergebnis eine Zahl zu, zum Beispiel den Gewinn. Ihre **Verteilung** nennt zu jedem Wert die Wahrscheinlichkeit. Zusammen ergeben diese $1$.`, r`Una variable aleatoria $X$ asigna un número a cada resultado, por ejemplo la ganancia. Su **distribución** indica la probabilidad de cada valor. Todas juntas suman $1$.`, r`A random variable $X$ assigns a number to each outcome, for example the profit. Its **distribution** gives the probability of each value. Together they add up to $1$.`)] },
    { titel: t('Erwartungswert', 'Valor esperado', 'Expected value'), text: [t('Jeder Wert mal seine Wahrscheinlichkeit, dann alles addieren:', 'Cada valor por su probabilidad, y después se suma todo:', 'Each value times its probability, then add everything:'), r`$$E(X)=x_1\mal p_1+x_2\mal p_2+\ldots$$`, t(r`Das ist der Durchschnitt, der sich bei sehr vielen Wiederholungen einpendelt. $X$ selbst muss diesen Wert nie annehmen.`, r`Es la media a la que se tiende con muchísimas repeticiones. $X$ no tiene por qué tomar nunca ese valor.`, r`This is the average that settles in over very many repetitions. $X$ itself need never take this value.`)] },
    { titel: t('Faires Spiel', 'Juego justo', 'Fair game'), text: [t(r`Gewinn ist Auszahlung minus Einsatz. Ein Spiel ist fair, wenn für den Gewinn $E(X)=0$ gilt.`, r`La ganancia es el premio que recibes menos lo apostado. Un juego es justo si para la ganancia se cumple $E(X)=0$.`, r`Profit is payout minus stake. A game is fair if the profit has $E(X)=0$.`)] },
  ],
  beispiel: {
    aufgabe: [t(r`Bei einer Tombola gibt es $100$ Lose zu je $2$ €. Fünf Lose bringen $20$ €, fünfzehn Lose $4$ €, der Rest sind Nieten. Du kaufst eines. Ist das Spiel fair?`, r`En una rifa hay $100$ boletos de $2$ € cada uno. Cinco boletos tienen un premio de $20$ €, quince uno de $4$ € y el resto nada. Compras un boleto. ¿Es un juego justo?`, r`A raffle has $100$ tickets at €$2$ each. Five tickets win €$20$, fifteen win €$4$ and the rest win nothing. You buy one ticket. Is the game fair?`)],
    schritte: [
      s(t('Gewinn festlegen', 'Definir la ganancia', 'Define the profit'), t(r`$X$ ist Auszahlung minus Lospreis. Die möglichen Werte sind:`, r`$X$ es el premio menos el precio del boleto. Los valores posibles son:`, r`$X$ is the payout minus the ticket price. The possible values are:`), r`$$20-2=18$$`, r`$$4-2=2$$`, r`$$0-2=-2$$`),
      s(t('Verteilung aufstellen', 'Escribir la distribución', 'Write down the distribution'), { tabelle: [['$x$', '$18$', '$2$', '$-2$'], ['$P(X=x)$', '$0.05$', '$0.15$', '$0.8$']] }),
      s(t('Erwartungswert berechnen', 'Calcular el valor esperado', 'Calculate the expected value'), r`$$\begin{aligned}E(X)&=18\mal0.05+2\mal0.15\\&-2\mal0.8\\&=0.9+0.3-1.6=-0.4\end{aligned}$$`),
      s(t('Deuten', 'Interpretar', 'Interpret'), t(r`$E(X)$ ist nicht $0$. Auf lange Sicht verlierst du im Schnitt $0.40$ € pro Kauf. Fair wäre ein Lospreis von $1.60$ €.`, r`$E(X)$ no es $0$. A la larga pierdes de media $0.40$ € por boleto. Un precio justo serían $1.60$ €.`, r`$E(X)$ is not $0$. In the long run you lose €$0.40$ per ticket on average. A fair ticket price would be €$1.60$.`)),
    ],
    bild: { verteilung: { werte: [[-2, 0.8], [2, 0.15], [18, 0.05]], e: -0.4 }, alt: t('Balkendiagramm der Verteilung: −2 mit 0,8, 2 mit 0,15 und 18 mit 0,05. Der Erwartungswert −0,4 ist markiert.', 'Diagrama de barras de la distribución: −2 con 0,8, 2 con 0,15 y 18 con 0,05. Está marcado el valor esperado −0,4.', 'Bar chart of the distribution: −2 with 0.8, 2 with 0.15 and 18 with 0.05. The expected value −0.4 is marked.') },
    antwort: t(r`Das Spiel ist nicht fair: $E(X)=-0.4$.`, r`El juego no es justo: $E(X)=-0.4$.`, r`The game is not fair: $E(X)=-0.4$.`),
  },
  fehler: [
    { titel: t('Den Einsatz vergessen', 'Olvidar lo apostado', 'Forgetting the stake'), text: [t(r`Wer $4$ € ausgezahlt bekommt und $2$ € bezahlt hat, gewinnt nur $2$ €.`, r`Quien recibe $4$ € después de pagar $2$ € solo gana $2$ €.`, r`If you are paid €$4$ after paying €$2$, you only win €$2$.`)] },
    { titel: t('Einfach den Mittelwert der Werte genommen', 'Hacer la media de los valores', 'Just averaging the values'), text: [t(r`Der Durchschnitt aus $18$, $2$ und $-2$ hilft nicht. Seltene Werte müssen weniger zählen.`, r`La media de $18$, $2$ y $-2$ no sirve. Los valores raros deben contar menos.`, r`The average of $18$, $2$ and $-2$ does not help. Rare values have to count less.`)] },
    { titel: t('Den Erwartungswert als Vorhersage gelesen', 'Leer el valor esperado como un pronóstico', 'Reading the expected value as a prediction'), text: [t('Der Erwartungswert sagt nichts über ein einzelnes Spiel. Er beschreibt den Durchschnitt vieler Spiele.', 'El valor esperado no dice nada de una sola partida. Describe la media de muchas partidas.', 'The expected value says nothing about a single game. It describes the average of many games.')] },
  ],
  aufgaben: [
    { id: 'buecherei', niveau: 1, punkte: 3, rechner: false,
      titel: t('Bücher pro Besuch', 'Libros por visita', 'Books per visit'),
      aufgabe: [t(r`$X$ ist die Anzahl der Bücher, die jemand bei einem Besuch in der Bücherei ausleiht.`, r`$X$ es el número de libros que alguien se lleva en una visita a la biblioteca.`, r`$X$ is the number of books someone borrows on a visit to the library.`),
        { tabelle: [['$x$', '$0$', '$1$', '$2$', '$3$'], ['$P(X=x)$', '$0.2$', '$0.45$', '?', '$0.1$']] }],
      felder: [
        zahl(r`$P(X=2)=$`, 0.25, () => (100 - 20 - 45 - 10) / 100),
        zahl(t(r`Mindestens zwei Bücher: $P(X\ge2)=$`, r`Al menos dos libros: $P(X\ge2)=$`, r`At least two books: $P(X\ge2)=$`), 0.35, () => 1 - (0.2 + 0.45), { fallen: [[0.25, t(r`Auch $3$ Bücher sind mindestens zwei.`, r`$3$ libros también son al menos dos.`, r`$3$ books are also at least two.`)], [0.1, t(r`Das ist „mehr als zwei“.`, r`Eso es «más de dos».`, r`That is “more than two”.`)]] }),
        zahl(r`$E(X)=$`, 1.25, () => mittel([...Array(100)].map((_, i) => (i < 20 ? 0 : i < 65 ? 1 : i < 90 ? 2 : 3))), { fallen: [[1.5, t('Die Werte sind nicht gleich wahrscheinlich. Multipliziere jeden mit seiner Wahrscheinlichkeit.', 'Los valores no son igual de probables. Multiplica cada uno por su probabilidad.', 'The values are not equally likely. Multiply each by its probability.')]] }),
      ],
      tipp: t(r`Alle vier Wahrscheinlichkeiten ergeben zusammen $1$.`, r`Las cuatro probabilidades suman $1$.`, r`All four probabilities add up to $1$.`),
      schritte: [
        s(t('Lücke füllen', 'Completar el hueco', 'Fill the gap'), r`$$\begin{aligned}P(X=2)&=1-0.2-0.45-0.1\\&=0.25\end{aligned}$$`),
        s(t('Mindestens zwei', 'Al menos dos', 'At least two'), r`$$P(X\ge2)=0.25+0.1=0.35$$`),
        s(t('Erwartungswert', 'Valor esperado', 'Expected value'), r`$$\begin{aligned}E(X)&=0\mal0.2+1\mal0.45\\&+2\mal0.25+3\mal0.1\\&=1.25\end{aligned}$$`),
      ] },
    { id: 'punkterad', niveau: 1, punkte: 2, rechner: false,
      titel: t('Punkte am Glücksrad', 'Puntos en la ruleta', 'Points on the wheel'),
      aufgabe: [t(r`Alle acht Felder des Glücksrads sind gleich groß. Du drehst einmal und bekommst $X$ Punkte.`, r`Los ocho sectores de la ruleta son iguales. La giras una vez y obtienes $X$ puntos.`, r`All eight sectors of the wheel are the same size. You spin once and score $X$ points.`),
        { rad: [1, 2, 1, 6, 1, 2, 1, 2].map((n) => ({ n })), alt: t('Glücksrad mit acht gleich großen Feldern: viermal 1, dreimal 2 und einmal 6.', 'Ruleta con ocho sectores iguales: cuatro veces 1, tres veces 2 y una vez 6.', 'Wheel of fortune with eight equal sectors: four show 1, three show 2 and one shows 6.') }],
      felder: [
        zahl(r`$P(X=2)=$`, 0.375, () => [1, 2, 1, 6, 1, 2, 1, 2].filter((x) => x === 2).length / 8, { tol: 0.0006, fallen: [[1 / 3, t('Es gibt drei verschiedene Zahlen, aber acht Felder.', 'Hay tres números distintos, pero ocho sectores.', 'There are three different numbers but eight sectors.')]] }),
        zahl(r`$E(X)=$`, 2, () => mittel([1, 2, 1, 6, 1, 2, 1, 2]), { fallen: [[3, t(r`Das ist der Durchschnitt von $1$, $2$ und $6$. Die $1$ kommt aber viel öfter vor.`, r`Esa es la media de $1$, $2$ y $6$. Pero el $1$ sale mucho más.`, r`That is the average of $1$, $2$ and $6$. But $1$ comes up much more often.`)]] }),
      ],
      tipp: t('Zähle, wie oft jede Zahl auf dem Rad steht.', 'Cuenta cuántas veces aparece cada número en la ruleta.', 'Count how often each number appears on the wheel.'),
      schritte: [
        s(t('Verteilung', 'Distribución', 'Distribution'), { tabelle: [['$x$', '$1$', '$2$', '$6$'], ['$P(X=x)$', r`$\frac48$`, r`$\frac38$`, r`$\frac18$`]] }, r`$$P(X=2)=\frac38=0.375$$`),
        s(t('Erwartungswert', 'Valor esperado', 'Expected value'), r`$$\begin{aligned}E(X)&=1\mal\frac48+2\mal\frac38+6\mal\frac18\\&=\frac{16}8=2\end{aligned}$$`),
      ] },
    { id: 'pasch', niveau: 2, punkte: 4, rechner: false,
      titel: t('Zweimal dieselbe Zahl', 'Dos números iguales', 'Two of the same'),
      aufgabe: [t(r`Du zahlst $2$ € und wirfst zwei faire Würfel. Zeigen beide dieselbe Zahl, bekommst du $15$ € ausgezahlt, sonst nichts. $X$ ist dein Gewinn in Euro.`, r`Pagas $2$ € y lanzas dos dados equilibrados. Si los dos muestran el mismo número, recibes $15$ €; si no, nada. $X$ es tu ganancia en euros.`, r`You pay €$2$ and roll two fair dice. If both show the same number, you are paid €$15$, otherwise nothing. $X$ is your profit in euros.`)],
      felder: [
        zahl(t('Wahrscheinlichkeit für zwei gleiche Zahlen', 'Probabilidad de dos números iguales', 'Probability of two equal numbers'), 1 / 6, () => paare.filter(([a, b]) => a === b).length / 36, { tol: 0.0007, zeige: r`\frac16`, fallen: [[1 / 36, t('So wahrscheinlich ist ein bestimmtes Paar, zum Beispiel zwei Vierer. Es gibt sechs solche Paare.', 'Esa es la probabilidad de una pareja concreta, por ejemplo dos cuatros. Hay seis parejas así.', 'That is the probability of one particular pair, such as two fours. There are six such pairs.')]] }),
        zahl(r`$E(X)=$`, 0.5, () => mittel(paare, ([a, b]) => (a === b ? 15 : 0) - 2), { fallen: [[2.5, t('Das ist die erwartete Auszahlung. Zieh noch den Einsatz ab.', 'Ese es el premio esperado. Falta restar lo apostado.', 'That is the expected payout. You still have to subtract the stake.')], [-0.5, t('Prüfe das Vorzeichen.', 'Revisa el signo.', 'Check the sign.')]] }),
        wahl(t('Wer ist auf lange Sicht im Vorteil?', '¿Quién tiene ventaja a la larga?', 'Who has the advantage in the long run?'), [t('Du', 'Tú', 'You'), t('Wer das Spiel anbietet', 'Quien ofrece el juego', 'Whoever runs the game'), t('Niemand, das Spiel ist fair.', 'Nadie, el juego es justo.', 'Nobody, the game is fair.')], 0, () => { const g = mittel(paare, ([a, b]) => (a === b ? 15 : 0) - 2); return g > 1e-9 ? 0 : g < -1e-9 ? 1 : 2; },
          { warum: [null, t('Dann wäre dein Erwartungswert negativ.', 'Entonces tu valor esperado sería negativo.', 'Then your expected value would be negative.'), t(r`Fair wäre es nur bei $E(X)=0$.`, r`Solo sería justo con $E(X)=0$.`, r`It would only be fair with $E(X)=0$.`)] }),
      ],
      tipp: t(r`$X$ hat nur zwei Werte: $15-2=13$ und $-2$.`, r`$X$ solo toma dos valores: $15-2=13$ y $-2$.`, r`$X$ has only two values: $15-2=13$ and $-2$.`),
      schritte: [
        s(t('Paare zählen', 'Contar parejas', 'Count pairs'), t(r`Von $36$ gleich wahrscheinlichen Paaren zeigen $6$ zweimal dieselbe Zahl:`, r`De $36$ parejas igual de probables, $6$ muestran dos veces el mismo número:`, r`Of $36$ equally likely pairs, $6$ show the same number twice:`), r`$$\frac6{36}=\frac16$$`),
        s(t('Erwartungswert', 'Valor esperado', 'Expected value'), r`$$\begin{aligned}E(X)&=13\mal\frac16-2\mal\frac56\\&=\frac{13-10}6=0.5\end{aligned}$$`),
        s(t('Deuten', 'Interpretar', 'Interpret'), t(r`Du gewinnst im Schnitt $0.50$ € pro Spiel. Der Vorteil liegt bei dir.`, r`Ganas de media $0.50$ € por partida. La ventaja es tuya.`, r`You win €$0.50$ per game on average. The advantage is yours.`)),
      ] },
    { id: 'muenzen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Der faire Einsatz', 'La apuesta justa', 'The fair stake'),
      aufgabe: [t(r`Eine faire Münze wird dreimal geworfen. Bei dreimal Kopf bekommst du $12$ €, bei genau zweimal Kopf $4$ €, sonst nichts.`, r`Se lanza tres veces una moneda equilibrada. Con tres caras recibes $12$ €; con exactamente dos caras, $4$ €; si no, nada.`, r`A fair coin is tossed three times. For three heads you get €$12$, for exactly two heads €$4$, otherwise nothing.`)],
      felder: [
        zahl(t('Wahrscheinlichkeit für genau zweimal Kopf', 'Probabilidad de exactamente dos caras', 'Probability of exactly two heads'), 0.375, () => muenzen.filter((k) => k === 2).length / 8, { tol: 0.0006, fallen: [[0.125, t('Zahl kann beim ersten, zweiten oder dritten Wurf kommen. Das sind drei Pfade.', 'La cruz puede salir en el primer, segundo o tercer lanzamiento. Son tres caminos.', 'Tails can come up on the first, second or third toss. That makes three paths.')], [0.5, t('Dreimal Kopf zählt hier nicht mit.', 'Tres caras no cuentan aquí.', 'Three heads do not count here.')]] }),
        zahl(t('Bei welchem Einsatz ist das Spiel fair?', '¿Con qué apuesta es justo el juego?', 'Which stake makes the game fair?'), 3, () => mittel(muenzen, (k) => (k === 3 ? 12 : k === 2 ? 4 : 0)), { einheit: '€', fallen: [[2, t(r`Genau zweimal Kopf hat die Wahrscheinlichkeit $\frac38$, nicht $\frac18$.`, r`Exactamente dos caras tiene probabilidad $\frac38$, no $\frac18$.`, r`Exactly two heads has probability $\frac38$, not $\frac18$.`)], [1.5, t('Es gibt zwei Möglichkeiten, etwas zu bekommen.', 'Hay dos maneras de recibir algo.', 'There are two ways to get something.')]] }),
        zahl(t(r`Der Einsatz beträgt $3.50$ €. Welchen Verlust erwartest du bei $200$ Spielen insgesamt?`, r`La apuesta es de $3.50$ €. ¿Qué pérdida total esperas en $200$ partidas?`, r`The stake is €$3.50$. What total loss do you expect over $200$ games?`), 100, () => -200 * mittel(muenzen, (k) => (k === 3 ? 12 : k === 2 ? 4 : 0) - 3.5), { einheit: '€', fallen: [[700, t('Das ist der gesamte Einsatz. Ein Teil davon kommt als Auszahlung zurück.', 'Eso es todo lo apostado. Una parte vuelve en forma de premios.', 'That is the total stake. Part of it comes back as payouts.')], [-100, t('Der Betrag stimmt. Einen Verlust gibst du hier ohne Minuszeichen an.', 'La cantidad es correcta. Aquí la pérdida se escribe sin signo menos.', 'The amount is right. Enter the loss without a minus sign here.')]] }),
      ],
      tipp: t('Fair ist der Einsatz, der genau so groß ist wie die erwartete Auszahlung.', 'La apuesta justa es igual al premio esperado.', 'The fair stake is exactly as large as the expected payout.'),
      schritte: [
        s(t('Wahrscheinlichkeiten', 'Probabilidades', 'Probabilities'), t(r`Jeder der $8$ Pfade hat die Wahrscheinlichkeit $\frac18$. Zu genau zweimal Kopf gehören drei Pfade:`, r`Cada uno de los $8$ caminos tiene probabilidad $\frac18$. A exactamente dos caras le corresponden tres caminos:`, r`Each of the $8$ paths has probability $\frac18$. Three paths belong to exactly two heads:`), r`$$3\mal\frac18=0.375$$`),
        s(t('Erwartete Auszahlung', 'Premio esperado', 'Expected payout'), r`$$\begin{aligned}&12\mal\frac18+4\mal\frac38\\&=1.5+1.5=3\end{aligned}$$`, t(r`Bei einem Einsatz von $3$ € ist das Spiel fair.`, r`Con una apuesta de $3$ €, el juego es justo.`, r`With a stake of €$3$ the game is fair.`)),
        s(t('Verlust bei vielen Spielen', 'Pérdida en muchas partidas', 'Loss over many games'), r`$$200\mal(3.5-3)=100$$`),
      ] },
    { id: 'zwei-wege', niveau: 2, punkte: 5, rechner: false,
      titel: t('Sicher oder riskant?', '¿Seguro o arriesgado?', 'Safe or risky?'),
      aufgabe: [t(r`In einer Quizshow kannst du mit $30$ sicheren Punkten aufhören. Oder du nimmst die Risikofrage: Ist deine Antwort richtig, hast du am Ende $100$ Punkte, sonst $-10$. Du schätzt, dass du sie mit der Wahrscheinlichkeit $0.4$ richtig beantwortest. $X$ ist dein Punktestand nach der Risikofrage.`, r`En un concurso puedes retirarte con $30$ puntos seguros. O puedes aceptar la pregunta de riesgo: si aciertas, terminas con $100$ puntos; si no, con $-10$. Calculas que la aciertas con probabilidad $0.4$. $X$ es tu puntaje después de la pregunta de riesgo.`, r`In a quiz show you can stop with $30$ safe points. Or you take the risk question: if your answer is right, you end up with $100$ points, otherwise with $-10$. You think you will get it right with probability $0.4$. $X$ is your score after the risk question.`)],
      felder: [
        zahl(r`$E(X)=$`, 34, () => mittel([100, 100, -10, -10, -10]), { fallen: [[40, t('Auch eine falsche Antwort zählt mit. Sie kostet Punkte.', 'La respuesta equivocada también cuenta. Resta puntos.', 'A wrong answer counts as well. It costs points.'), () => 100 * 0.4], [46, t('Bei einer falschen Antwort ist der Punktestand negativ.', 'Con una respuesta equivocada, el puntaje es negativo.', 'With a wrong answer the score is negative.'), () => 100 * 0.4 + 10 * 0.6], [45, t('Die beiden Ergebnisse sind nicht gleich wahrscheinlich.', 'Los dos resultados no son igual de probables.', 'The two results are not equally likely.'), () => mittel([100, -10])]] }),
        wahl(t(r`Was sagt der Vergleich mit den $30$ Punkten?`, r`¿Qué dice la comparación con los $30$ puntos?`, r`What does the comparison with the $30$ points tell you?`), [t('Mit der Risikofrage hast du am Ende immer mehr Punkte.', 'Con la pregunta de riesgo siempre terminas con más puntos.', 'With the risk question you always end up with more points.'), t('Auf lange Sicht bringt das Risiko etwas mehr. In den meisten einzelnen Shows hättest du aber weniger.', 'A la larga, el riesgo da un poco más. Pero en la mayoría de los concursos terminarías con menos.', 'In the long run the risk pays slightly more. But in most single shows you would have less.'), t('Du hast meistens mehr Punkte, weil der Erwartungswert höher ist.', 'La mayoría de las veces tienes más puntos, porque el valor esperado es mayor.', 'You usually have more points, because the expected value is higher.')], 1, 'begriff',
          { warum: [t('Bei einer falschen Antwort hast du weniger.', 'Con una respuesta equivocada tienes menos.', 'With a wrong answer you have less.'), null, t(r`Mehr als $30$ Punkte hast du nur mit der Wahrscheinlichkeit $0.4$. Der Erwartungswert sagt nichts darüber, was häufiger ist.`, r`Más de $30$ puntos solo los tienes con probabilidad $0.4$. El valor esperado no dice qué ocurre más a menudo.`, r`You only have more than $30$ points with probability $0.4$. The expected value does not say what happens more often.`)] }),
        zahl(t('Bei welcher Wahrscheinlichkeit für eine richtige Antwort wären beide Möglichkeiten im Mittel gleich gut?', '¿Con qué probabilidad de acertar serían igual de buenas las dos opciones, en promedio?', 'For which probability of a right answer would both options be equally good on average?'), 4 / 11, (m) => m.nullstellen((p) => 100 * p - 10 * (1 - p) - 30, 0, 1)[0], { tol: 0.004, zeige: r`\frac4{11}`, fallen: [[0.3, t(r`Die falsche Antwort fehlt noch: Dazu kommt $-10\mul(1-p)$.`, r`Falta la respuesta equivocada: hay que añadir $-10\mul(1-p)$.`, r`The wrong answer is missing: you have to add $-10\mul(1-p)$.`), () => 30 / 100]] }),
      ],
      tipp: t(r`Für die letzte Frage nennst du die Wahrscheinlichkeit $p$. Eine falsche Antwort hat dann die Wahrscheinlichkeit $1-p$.`, r`Para la última pregunta, llama $p$ a la probabilidad. Entonces la respuesta es incorrecta con probabilidad $1-p$.`, r`For the last question, call the probability $p$. A wrong answer then has the probability $1-p$.`),
      schritte: [
        s(t('Erwartungswert', 'Valor esperado', 'Expected value'), r`$$\begin{aligned}E(X)&=100\mal0.4+(-10)\mal0.6\\&=40-6=34\end{aligned}$$`),
        s(t('Vergleichen', 'Comparar', 'Compare'), t(r`$34$ ist mehr als $30$, auf lange Sicht lohnt sich das Risiko also knapp. In einer einzelnen Show hast du aber mit der Wahrscheinlichkeit $0.6$ am Ende nur $-10$ Punkte.`, r`$34$ es más que $30$, así que a la larga el riesgo vale la pena por poco. Pero en un solo concurso, con probabilidad $0.6$ terminas con $-10$ puntos.`, r`$34$ is more than $30$, so in the long run the risk is just worth it. But in a single show you end up with only $-10$ points with probability $0.6$.`)),
        s(t('Gleich gut', 'Igual de buenas', 'Equally good'), r`$$100p-10\mul(1-p)=30$$`, r`$$110p=40\RA p=\frac4{11}\approx0.364$$`),
      ] },
    { id: 'handyschutz', niveau: 3, punkte: 5, rechner: true,
      titel: t('Die Handyversicherung', 'El seguro del celular', 'The phone insurance'),
      aufgabe: [t(r`Eine Handyversicherung kostet $45$ € im Jahr. Mit der Wahrscheinlichkeit $0.04$ zahlt sie wegen Totalschaden $500$ €, mit der Wahrscheinlichkeit $0.1$ wegen eines Displayschadens $150$ €, sonst nichts.`, r`Un seguro de celular cuesta $45$ € al año. Con probabilidad $0.04$ paga $500$ € por daño total, con probabilidad $0.1$ paga $150$ € por la pantalla rota y, si no, nada.`, r`Phone insurance costs €$45$ a year. With probability $0.04$ it pays €$500$ for total loss, with probability $0.1$ it pays €$150$ for a broken screen, otherwise nothing.`)],
      felder: [
        zahl(t('Erwartete Zahlung pro Vertrag', 'Pago esperado por contrato', 'Expected payment per policy'), 35, () => mittel([...Array(100)].map((_, i) => (i < 4 ? 500 : i < 14 ? 150 : 0))), { einheit: '€', fallen: [[650, t('Zahlungen kommen nur selten vor. Multipliziere mit den Wahrscheinlichkeiten.', 'Los pagos ocurren pocas veces. Multiplica por las probabilidades.', 'Payments are rare. Multiply by the probabilities.')]] }),
        zahl(t('Erwarteter Überschuss der Versicherung pro Vertrag', 'Beneficio esperado de la aseguradora por contrato', 'Expected surplus of the insurer per policy'), 10, () => mittel([...Array(100)].map((_, i) => 45 - (i < 4 ? 500 : i < 14 ? 150 : 0))), { einheit: '€', fallen: [[-10, t('Gefragt ist aus Sicht der Versicherung.', 'Se pregunta desde el punto de vista de la aseguradora.', 'The question is asked from the insurer’s point of view.')]] }),
        zahl(t('Bei welcher Wahrscheinlichkeit für Totalschaden bliebe kein Überschuss, wenn alles andere gleich ist?', '¿Con qué probabilidad de daño total no quedaría beneficio si todo lo demás sigue igual?', 'For which probability of total loss would there be no surplus if everything else stays the same?'), 0.06, (m) => m.nullstellen((p) => 45 - 500 * p - 150 * 0.1, 0, 1)[0], { fallen: [[0.09, t('Vergiss die Displayschäden nicht.', 'No olvides las pantallas rotas.', 'Do not forget the broken screens.')], [0.02, t('So viel kommt nur dazu.', 'Eso es solo lo que se añade.', 'That is only the increase.')]] }),
      ],
      tipp: t(r`Nenne die gesuchte Wahrscheinlichkeit $p$. Kein Überschuss heißt: Erwartete Zahlung gleich Preis.`, r`Llama $p$ a la probabilidad buscada. Sin beneficio significa que el pago esperado es igual al precio.`, r`Call the unknown probability $p$. No surplus means that the expected payment equals the price.`),
      schritte: [
        s(t('Erwartete Zahlung', 'Pago esperado', 'Expected payment'), r`$$\begin{aligned}&500\mal0.04+150\mal0.1\\&=20+15=35\end{aligned}$$`),
        s(t('Überschuss', 'Beneficio', 'Surplus'), r`$$45-35=10$$`, t(r`Im Schnitt bleiben der Versicherung $10$ € pro Vertrag. Für dich kann sie trotzdem sinnvoll sein, wenn dich ein großer Schaden hart träfe.`, r`A la aseguradora le quedan de media $10$ € por contrato. Aun así puede convenirte si un daño grande te afectara mucho.`, r`On average the insurer keeps €$10$ per policy. It can still make sense for you if a large loss would hit you hard.`)),
        s(t('Kein Überschuss', 'Sin beneficio', 'No surplus'), r`$$500p+15=45$$`, r`$$500p=30\RA p=0.06$$`),
      ] },
  ],
};
