import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const paare = Array.from({ length: 36 }, (_, i) => [1 + (i % 6), 1 + Math.floor(i / 6)]);
const anteil = (liste, p) => liste.filter(p).length / liste.length;

export default {
  id: 'laplace', reihe: 165, bereich: 'stochastik', farbe: 'gruen', vorher: ['klasse-8/wahrscheinlichkeit'],
  slug: t('laplace-und-gegenereignis', 'regla-de-laplace', 'equally-likely-outcomes'),
  titel: t('Laplace-Regel und Gegenereignis', 'Regla de Laplace y evento contrario', 'Equally likely outcomes and complements'),
  kurz: t(
    'Günstige durch mögliche Ergebnisse, und wann der Umweg über das Gegenteil hilft.',
    'Casos favorables entre casos posibles, y cuándo ayuda dar el rodeo por lo contrario.',
    'Favourable over possible outcomes, and when the detour via the opposite helps.',
  ),
  suche: t(
    'Wahrscheinlichkeit Laplace-Experiment günstige mögliche Ergebnisse Ereignis Ergebnismenge Vereinigung oder mindestens höchstens Würfel Augensumme',
    'probabilidad casos favorables posibles evento sucesos espacio muestral unión al menos como máximo dado suma',
    'probability favourable possible outcomes event sample space union at least at most dice sum',
  ),
  merke: [
    { titel: t('Laplace-Regel', 'Regla de Laplace', 'Counting rule'), text: [t('Sind alle Ergebnisse **gleich wahrscheinlich**, dann gilt:', 'Si todos los resultados son **igual de probables**, se cumple:', 'If all outcomes are **equally likely**, count them:'), t(r`$$P(A)=\frac{\text{Anzahl günstiger Ergebnisse}}{\text{Anzahl aller Ergebnisse}}$$`, r`$$P(A)=\frac{\text{número de casos favorables}}{\text{número de casos posibles}}$$`, r`$$P(A)=\frac{\text{favourable outcomes}}{\text{all outcomes}}$$`)] },
    { titel: t('Gegenereignis', 'Evento contrario', 'Complement'), text: [t(r`$\ueber{A}$ tritt genau dann ein, wenn $A$ nicht eintritt:`, r`$\ueber{A}$ ocurre exactamente cuando no ocurre $A$:`, r`$\ueber{A}$ happens exactly when $A$ does not:`), r`$$P(\ueber{A})=1-P(A)$$`] },
    { titel: t('„Oder“', '«O»', '“Or”'), text: [t(r`$A\cup B$ heißt: mindestens eines von beiden. Was zu beiden gehört, zählt nur einmal:`, r`$A\cup B$ significa: al menos uno de los dos. Lo que pertenece a los dos se cuenta una sola vez:`, r`$A\cup B$ means: at least one of the two. Whatever belongs to both counts only once:`), r`$$\begin{aligned}P(A\cup B)&=P(A)+P(B)\\&-P(A\cap B)\end{aligned}$$`] },
  ],
  beispiel: {
    aufgabe: [t(r`Ein Glücksrad hat $12$ gleich große Felder mit den Zahlen von $1$ bis $12$. Du drehst einmal. $A$: „Die Zahl ist durch $3$ teilbar.“ $B$: „Die Zahl ist größer als $7$.“ Wie wahrscheinlich tritt keines von beiden ein?`, r`Una ruleta tiene $12$ sectores iguales con los números del $1$ al $12$. La giras una vez. $A$: «El número es divisible entre $3$». $B$: «El número es mayor que $7$». ¿Cuál es la probabilidad de que no ocurra ninguno de los dos?`, r`A wheel of fortune has $12$ equal sectors numbered $1$ to $12$. You spin it once. $A$: “The number is divisible by $3$.” $B$: “The number is greater than $7$.” How likely is it that neither happens?`)],
    schritte: [
      s(t('Günstige Ergebnisse zählen', 'Contar los casos favorables', 'Count the favourable outcomes'), t(r`Zu $A$ gehören $3$, $6$, $9$ und $12$. Zu $B$ gehören $8$, $9$, $10$, $11$ und $12$.`, r`A $A$ pertenecen $3$, $6$, $9$ y $12$. A $B$ pertenecen $8$, $9$, $10$, $11$ y $12$.`, r`$A$ contains $3$, $6$, $9$ and $12$. $B$ contains $8$, $9$, $10$, $11$ and $12$.`), r`$$P(A)=\frac4{12}\qquad P(B)=\frac5{12}$$`),
      s(t('Beides zugleich', 'Los dos a la vez', 'Both at once'), t(r`$9$ und $12$ gehören zu beiden Ereignissen:`, r`$9$ y $12$ pertenecen a los dos eventos:`, r`$9$ and $12$ belong to both events:`), r`$$P(A\cap B)=\frac2{12}$$`),
      s(t('Mindestens eines', 'Al menos uno', 'At least one'), r`$$P(A\cup B)=\frac4{12}+\frac5{12}-\frac2{12}=\frac7{12}$$`),
      s(t('Gegenereignis', 'Evento contrario', 'Complement'), t('„Keines von beiden“ ist das Gegenteil von „mindestens eines“:', '«Ninguno de los dos» es lo contrario de «al menos uno»:', '“Neither” is the opposite of “at least one”:'), r`$$1-\frac7{12}=\frac5{12}$$`),
    ],
    bild: { rad: Array.from({ length: 12 }, (_, i) => ({ n: i + 1, an: (i + 1) % 3 === 0 || i + 1 > 7 })), alt: t('Glücksrad mit zwölf gleich großen Feldern. Hervorgehoben sind 3, 6, 8, 9, 10, 11 und 12.', 'Ruleta con doce sectores iguales. Se destacan 3, 6, 8, 9, 10, 11 y 12.', 'Wheel of fortune with twelve equal sectors. The numbers 3, 6, 8, 9, 10, 11 and 12 are highlighted.') },
    antwort: t(r`Mit der Wahrscheinlichkeit $\frac5{12}$ tritt keines der beiden Ereignisse ein.`, r`Con probabilidad $\frac5{12}$ no ocurre ninguno de los dos eventos.`, r`With probability $\frac5{12}$ neither of the two events happens.`),
  },
  fehler: [
    { titel: t('Nicht gleich wahrscheinlich', 'No son igual de probables', 'Not equally likely'), text: [t(r`Bei zwei Würfeln gibt es $11$ mögliche Augensummen, aber $7$ kommt viel öfter vor als $2$. Zähle deshalb die Paare, nicht die Summen.`, r`Con dos dados hay $11$ sumas posibles, pero $7$ sale mucho más que $2$. Por eso hay que contar las parejas, no las sumas.`, r`With two dice there are $11$ possible sums, but $7$ comes up far more often than $2$. So count the pairs, not the sums.`)] },
    { titel: t('Das falsche Gegenteil', 'El contrario equivocado', 'The wrong opposite'), text: [t('Das Gegenteil von „alle“ ist nicht „keiner“, sondern „mindestens einer nicht“.', 'Lo contrario de «todos» no es «ninguno», sino «al menos uno no».', 'The opposite of “all” is not “none” but “at least one is not”.')] },
    { titel: t('Doppelt gezählt', 'Contar dos veces', 'Counting twice'), text: [t(r`Addiere $P(A)$ und $P(B)$ nur dann ohne Abzug, wenn $A$ und $B$ nie zusammen eintreten.`, r`Suma $P(A)$ y $P(B)$ sin restar nada solo si $A$ y $B$ nunca ocurren a la vez.`, r`Only add $P(A)$ and $P(B)$ without subtracting if $A$ and $B$ never happen together.`)] },
  ],
  aufgaben: [
    { id: 'zwanzigflaechner', niveau: 1, punkte: 2, rechner: false,
      titel: t('Ein Würfel mit 20 Flächen', 'Un dado de 20 caras', 'A 20-sided die'),
      aufgabe: [t(r`Ein fairer Würfel hat $20$ Flächen mit den Zahlen von $1$ bis $20$. Du würfelst einmal.`, r`Un dado equilibrado tiene $20$ caras con los números del $1$ al $20$. Lo lanzas una vez.`, r`A fair die has $20$ faces numbered $1$ to $20$. You roll it once.`)],
      felder: [
        zahl(t(r`Die Zahl ist durch $6$ teilbar`, r`El número es divisible entre $6$`, r`The number is divisible by $6$`), 0.15, () => anteil([...Array(20)].map((_, i) => i + 1), (n) => n % 6 === 0), { fallen: [[1 / 6, t(r`Das passt nur zu einem Würfel mit $6$ Flächen. Zähle hier die Vielfachen von $6$.`, r`Eso solo vale para un dado de $6$ caras. Cuenta aquí los múltiplos de $6$.`, r`That only fits a die with $6$ faces. Count the multiples of $6$ here.`)]] }),
        zahl(t('Die Zahl ist eine Primzahl', 'El número es primo', 'The number is prime'), 0.4, () => anteil([...Array(20)].map((_, i) => i + 1), (n) => [...Array(n)].filter((_, k) => n % (k + 1) === 0).length === 2), { fallen: [[0.45, t(r`$1$ ist keine Primzahl.`, r`$1$ no es un número primo.`, r`$1$ is not a prime number.`)], [0.35, t(r`Auch $2$ ist eine Primzahl.`, r`$2$ también es primo.`, r`$2$ is a prime number as well.`)]] }),
      ],
      tipp: t('Schreib die günstigen Zahlen auf und zähle sie.', 'Escribe los números favorables y cuéntalos.', 'Write down the favourable numbers and count them.'),
      schritte: [
        s(t(r`Vielfache von $6$`, r`Múltiplos de $6$`, r`Multiples of $6$`), t(r`$6$, $12$ und $18$ sind günstig:`, r`Son favorables $6$, $12$ y $18$:`, r`$6$, $12$ and $18$ are favourable:`), r`$$\frac3{20}=0.15$$`),
        s(t('Primzahlen', 'Números primos', 'Prime numbers'), t(r`$2$, $3$, $5$, $7$, $11$, $13$, $17$ und $19$ sind $8$ Zahlen:`, r`$2$, $3$, $5$, $7$, $11$, $13$, $17$ y $19$ son $8$ números:`, r`$2$, $3$, $5$, $7$, $11$, $13$, $17$ and $19$ are $8$ numbers:`), r`$$\frac8{20}=0.4$$`),
      ] },
    { id: 'gegenteil', niveau: 1, punkte: 2, rechner: false,
      titel: t('Was ist das Gegenteil?', '¿Qué es lo contrario?', 'What is the opposite?'),
      aufgabe: [t(r`Auf einer Bahnstrecke fahren täglich fünf Züge. Mit der Wahrscheinlichkeit $0.94$ sind höchstens zwei davon verspätet.`, r`Por una línea de tren pasan cinco trenes al día. Con probabilidad $0.94$, como máximo dos llegan con retraso.`, r`Five trains a day run on a railway line. With probability $0.94$, at most two of them are late.`)],
      felder: [
        wahl(t('Das Gegenereignis lautet', 'El evento contrario es', 'The complement is'), [t('Mindestens zwei Züge sind verspätet.', 'Al menos dos trenes llegan con retraso.', 'At least two trains are late.'), t('Kein Zug ist verspätet.', 'Ningún tren llega con retraso.', 'No train is late.'), t('Mindestens drei Züge sind verspätet.', 'Al menos tres trenes llegan con retraso.', 'At least three trains are late.'), t('Alle fünf Züge sind verspätet.', 'Los cinco trenes llegan con retraso.', 'All five trains are late.')], 2,
          () => [(n) => n >= 2, (n) => n === 0, (n) => n >= 3, (n) => n === 5].findIndex((p) => [0, 1, 2, 3, 4, 5].every((n) => p(n) === !(n <= 2))),
          { warum: [t('Genau zwei verspätete Züge wären dann in beiden Ereignissen enthalten.', 'El caso de exactamente dos trenes con retraso pertenecería entonces a los dos eventos.', 'Exactly two late trains would then belong to both events.'), t('Das gehört zu „höchstens zwei“ dazu.', 'Eso ya está incluido en «como máximo dos».', 'That is already part of “at most two”.'), null, t('Drei oder vier verspätete Züge fehlen dann.', 'Faltarían tres o cuatro trenes con retraso.', 'Three or four late trains would then be missing.')] }),
        zahl(t('Seine Wahrscheinlichkeit', 'Su probabilidad', 'Its probability'), 0.06, () => (100 - 94) / 100, { fallen: [[0.6, t(r`$1-0.94$ hat zwei Nachkommastellen.`, r`$1-0.94$ tiene dos decimales.`, r`$1-0.94$ has two decimal places.`)]] }),
      ],
      tipp: t('Schreib alle möglichen Anzahlen auf und streiche die, die „höchstens zwei“ erfüllen.', 'Escribe todas las cantidades posibles y tacha las que cumplen «como máximo dos».', 'Write down all possible numbers and cross out those that satisfy “at most two”.'),
      schritte: [
        s(t('Anzahlen ordnen', 'Ordenar las cantidades', 'Sort the numbers'), t(r`„Höchstens zwei“ heißt $0$, $1$ oder $2$. Übrig bleiben $3$, $4$ und $5$, also „mindestens drei“.`, r`«Como máximo dos» significa $0$, $1$ o $2$. Quedan $3$, $4$ y $5$, es decir, «al menos tres».`, r`“At most two” means $0$, $1$ or $2$. That leaves $3$, $4$ and $5$, so “at least three”.`)),
        s(t('Wahrscheinlichkeit', 'Probabilidad', 'Probability'), r`$$1-0.94=0.06$$`),
      ] },
    { id: 'buchstaben', niveau: 2, punkte: 3, rechner: false,
      titel: t('Buchstaben ziehen', 'Sacar letras', 'Drawing letters'),
      aufgabe: [t(r`Das Wort TENNESSEE wird in $9$ gleich große Karten zerschnitten, auf jeder steht ein Buchstabe. Du ziehst eine Karte, ohne hinzusehen, und liest den Buchstaben ab.`, r`La palabra TENNESSEE se corta en $9$ tarjetas iguales, cada una con una letra. Sacas una tarjeta sin mirar y lees la letra.`, r`The word TENNESSEE is cut into $9$ cards of equal size, each with one letter. You draw a card without looking and read the letter.`)],
      felder: [
        wahl(t(r`Welches Ereignis hat die Wahrscheinlichkeit $\frac13$?`, r`¿Qué evento tiene probabilidad $\frac13$?`, r`Which event has probability $\frac13$?`), [t('Der Buchstabe ist ein E.', 'La letra es una E.', 'The letter is an E.'), t('Der Buchstabe ist ein N oder ein S.', 'La letra es una N o una S.', 'The letter is an N or an S.'), t('Der Buchstabe ist ein T oder ein N.', 'La letra es una T o una N.', 'The letter is a T or an N.'), t('Der Buchstabe ist kein E.', 'La letra no es una E.', 'The letter is not an E.')], 2,
          () => ['E', 'NS', 'TN', 'TNS'].findIndex((x) => Math.abs(anteil([...'TENNESSEE'], (b) => x.includes(b)) - 1 / 3) < 1e-9),
          { warum: [t(r`Das E steht auf $4$ von $9$ Karten.`, r`La E está en $4$ de las $9$ tarjetas.`, r`E is on $4$ of the $9$ cards.`), t(r`N und S stehen zusammen auf $4$ Karten. Gesucht sind $3$.`, r`La N y la S están juntas en $4$ tarjetas. Se buscan $3$.`, r`N and S are on $4$ cards in total. You need $3$.`), null, t(r`Das trifft auf $5$ Karten zu.`, r`Eso se cumple en $5$ tarjetas.`, r`That is true for $5$ cards.`)] }),
        zahl(t('Wie viele Elemente hat die Ergebnismenge?', '¿Cuántos elementos tiene el espacio muestral?', 'How many elements does the sample space have?'), 4, () => new Set('TENNESSEE').size, { fallen: [[9, t('Das ist die Anzahl der Karten. In der Ergebnismenge steht jeder Buchstabe nur einmal.', 'Ese es el número de tarjetas. En el espacio muestral cada letra aparece una sola vez.', 'That is the number of cards. In the sample space each letter appears only once.')]] }),
        zahl(t(r`Jemand sagt: „Alle Ergebnisse sind gleich wahrscheinlich.“ Das stimmt hier nicht. Welche Wahrscheinlichkeit hat E?`, r`Alguien dice: «Todos los resultados son igual de probables». Aquí eso no es cierto. ¿Qué probabilidad tiene la E?`, r`Someone says: “All outcomes are equally likely.” That is not true here. What is the probability of E?`), 4 / 9, () => anteil([...'TENNESSEE'], (b) => b === 'E'), { tol: 0.0006, zeige: r`\frac49`, fallen: [[0.25, t('Die vier Ergebnisse sind nicht gleich wahrscheinlich. Zähle Karten.', 'Los cuatro resultados no son igual de probables. Cuenta tarjetas.', 'The four outcomes are not equally likely. Count cards.')]] }),
      ],
      tipp: t('Schreib zu jedem Buchstaben auf, wie oft er im Wort vorkommt.', 'Anota cuántas veces aparece cada letra en la palabra.', 'Write down how often each letter occurs in the word.'),
      schritte: [
        s(t('Karten zählen', 'Contar tarjetas', 'Count the cards'), { tabelle: [[t('Buchstabe', 'Letra', 'Letter'), 'T', 'E', 'N', 'S'], [t('Karten', 'Tarjetas', 'Cards'), '$1$', '$4$', '$2$', '$2$']] }),
        s(t('Ereignis finden', 'Encontrar el evento', 'Find the event'), t(r`$\frac13$ von $9$ Karten sind $3$ Karten. Das passt zu „T oder N“:`, r`$\frac13$ de $9$ tarjetas son $3$ tarjetas. Eso corresponde a «T o N»:`, r`$\frac13$ of $9$ cards is $3$ cards. That fits “T or N”:`), r`$$\frac{1+2}9=\frac13$$`),
        s(t('Ergebnismenge', 'Espacio muestral', 'Sample space'), t(r`Mögliche Ergebnisse sind T, E, N und S. Die Ergebnismenge hat also $4$ Elemente.`, r`Los resultados posibles son T, E, N y S. El espacio muestral tiene, pues, $4$ elementos.`, r`The possible outcomes are T, E, N and S. So the sample space has $4$ elements.`)),
        s(t('Wahrscheinlichkeit für E', 'Probabilidad de la E', 'Probability of E'), t('Gleich wahrscheinlich sind die Karten, nicht die Buchstaben:', 'Las que son igual de probables son las tarjetas, no las letras:', 'It is the cards that are equally likely, not the letters:'), r`$$\frac49\approx0.444$$`),
      ] },
    { id: 'zwei-wuerfel', niveau: 2, punkte: 3, rechner: false,
      titel: t('Zwei Würfel', 'Dos dados', 'Two dice'),
      aufgabe: [t(r`Du wirfst zwei faire Würfel, einen roten und einen blauen. Gib Brüche oder Dezimalzahlen ein.`, r`Lanzas dos dados equilibrados, uno rojo y otro azul. Escribe fracciones o decimales.`, r`You roll two fair dice, one red and one blue. Enter fractions or decimals.`)],
      felder: [
        zahl(t(r`Die Augensumme ist $5$`, r`La suma es $5$`, r`The sum is $5$`), 1 / 9, () => anteil(paare, ([a, b]) => a + b === 5), { tol: 0.0007, zeige: r`\frac19`, fallen: [[1 / 11, t('Die Augensummen sind nicht alle gleich wahrscheinlich. Zähle Paare.', 'Las sumas no son todas igual de probables. Cuenta parejas.', 'The sums are not all equally likely. Count pairs.')], [1 / 18, t(r`$1$ und $4$ ist etwas anderes als $4$ und $1$: Die Würfel sind verschieden.`, r`$1$ y $4$ no es lo mismo que $4$ y $1$: los dados son distintos.`, r`$1$ and $4$ is not the same as $4$ and $1$: the dice are different.`)]] }),
        zahl(t(r`Mindestens eine $6$`, r`Al menos un $6$`, r`At least one $6$`), 11 / 36, () => anteil(paare, ([a, b]) => a === 6 || b === 6), { tol: 0.0007, zeige: r`\frac{11}{36}`, fallen: [[1 / 3, t(r`Das Paar aus zwei Sechsen hast du doppelt gezählt.`, r`Contaste dos veces la pareja de dos seises.`, r`You counted the pair of two sixes twice.`)], [5 / 18, t('Das ist „genau eine“. Zwei Sechsen zählen auch.', 'Eso es «exactamente uno». Dos seises también cuentan.', 'That is “exactly one”. Two sixes count as well.')]] }),
      ],
      tipp: t(r`Es gibt $6\mal6=36$ gleich wahrscheinliche Paare. Beim zweiten Teil hilft das Gegenereignis.`, r`Hay $6\mal6=36$ parejas igual de probables. En la segunda parte ayuda el evento contrario.`, r`There are $6\mal6=36$ equally likely pairs. For the second part, use the complement.`),
      schritte: [
        s(t(r`Augensumme $5$`, r`Suma $5$`, r`Sum of $5$`), t(r`Günstig sind $1+4$, $2+3$, $3+2$ und $4+1$:`, r`Son favorables $1+4$, $2+3$, $3+2$ y $4+1$:`, r`$1+4$, $2+3$, $3+2$ and $4+1$ are favourable:`), r`$$\frac4{36}=\frac19$$`),
        s(t('Mindestens eine Sechs', 'Al menos un seis', 'At least one six'), t(r`Keine Sechs haben $5\mal5=25$ Paare:`, r`Sin ningún seis hay $5\mal5=25$ parejas:`, r`$5\mal5=25$ pairs have no six:`), r`$$1-\frac{25}{36}=\frac{11}{36}$$`),
      ] },
    { id: 'fotos', niveau: 2, punkte: 3, rechner: false,
      titel: t('Fotos im Zufallsmodus', 'Fotos en modo aleatorio', 'Photos on shuffle'),
      aufgabe: [t(r`Ein digitaler Bilderrahmen zeigt zufällig eines von $50$ Fotos. Auf $20$ Fotos sind Tiere zu sehen, auf $15$ Schnee, auf $4$ beides.`, r`Un marco digital muestra al azar una de $50$ fotos. En $20$ fotos se ven animales, en $15$ se ve nieve y en $4$ se ven las dos cosas.`, r`A digital picture frame shows one of $50$ photos at random. $20$ photos show animals, $15$ show snow and $4$ show both.`)],
      felder: [
        zahl(t('Tiere oder Schnee (oder beides)', 'Animales o nieve (o las dos cosas)', 'Animals or snow (or both)'), 0.62, () => anteil([...Array(50)].map((_, i) => i), (i) => i < 20 || (i >= 16 && i < 31)), { fallen: [[0.7, t(r`Die $4$ Fotos mit beidem hast du doppelt gezählt.`, r`Contaste dos veces las $4$ fotos con las dos cosas.`, r`You counted the $4$ photos with both twice.`)], [0.54, t('Fotos mit beidem gehören auch dazu.', 'Las fotos con las dos cosas también cuentan.', 'Photos with both belong as well.')]] }),
        zahl(t('Weder Tiere noch Schnee', 'Ni animales ni nieve', 'Neither animals nor snow'), 0.38, () => anteil([...Array(50)].map((_, i) => i), (i) => !(i < 20 || (i >= 16 && i < 31))), { fallen: [[0.3, t('Hier wirkt die doppelte Zählung noch nach.', 'Aquí se arrastra la cuenta doble.', 'The double counting carries over here.')], [0.92, t('Das ist „nicht beides zusammen“.', 'Eso es «no las dos cosas a la vez».', 'That is “not both together”.')]] }),
      ],
      tipp: t('Wie viele Fotos zeigen mindestens eines von beidem?', '¿Cuántas fotos muestran al menos una de las dos cosas?', 'How many photos show at least one of the two?'),
      schritte: [
        s(t('Mindestens eines', 'Al menos una cosa', 'At least one'), r`$$20+15-4=31$$`, r`$$\frac{31}{50}=0.62$$`),
        s(t('Gegenereignis', 'Evento contrario', 'Complement'), r`$$1-0.62=0.38$$`),
      ] },
    { id: 'spielsteine', niveau: 3, punkte: 4, rechner: false,
      titel: t('Wie viele Steine sind im Beutel?', '¿Cuántas fichas hay en la bolsa?', 'How many counters are in the bag?'),
      aufgabe: [t(r`In einem Beutel sind $9$ gelbe und einige violette Spielsteine. Du ziehst blind einen Stein. Er ist mit der Wahrscheinlichkeit $0.36$ gelb.`, r`En una bolsa hay $9$ fichas amarillas y algunas moradas. Sacas una sin mirar. Es amarilla con probabilidad $0.36$.`, r`A bag contains $9$ yellow counters and some purple ones. You take one without looking. It is yellow with probability $0.36$.`)],
      felder: [
        zahl(t('Anzahl der violetten Steine', 'Número de fichas moradas', 'Number of purple counters'), 16, () => [...Array(100).keys()].find((n) => Math.abs(9 / (9 + n) - 0.36) < 1e-9), { fallen: [[25, t('Das sind alle Steine zusammen.', 'Esas son todas las fichas juntas.', 'That is all the counters together.')]] }),
        zahl(t(r`Wie viele gelbe Steine musst du vor dem Ziehen dazulegen, damit die Wahrscheinlichkeit auf $0.5$ steigt?`, r`¿Cuántas fichas amarillas hay que añadir antes de sacar una para que la probabilidad suba a $0.5$?`, r`How many yellow counters do you have to add before drawing so that the probability rises to $0.5$?`), 7, () => [...Array(100).keys()].find((n) => Math.abs((9 + n) / (25 + n) - 0.5) < 1e-9), { fallen: [[3.5, t('Mit jedem neuen Stein wächst auch die Gesamtzahl.', 'Con cada ficha nueva crece también el total.', 'With every new counter the total grows as well.')], [16, t(r`So viele gelbe Steine müssen es am Ende sein. $9$ sind schon da.`, r`Tantas fichas amarillas debe haber al final. Ya hay $9$.`, r`That is how many yellow counters there must be in the end. $9$ are already there.`)]] }),
      ],
      tipp: t(r`Nenne die Gesamtzahl $x$ und löse $\frac9x=0.36$.`, r`Llama $x$ al total y resuelve $\frac9x=0.36$.`, r`Call the total $x$ and solve $\frac9x=0.36$.`),
      schritte: [
        s(t('Gesamtzahl', 'Total', 'Total'), r`$$\frac9x=0.36\RA x=\frac9{0.36}=25$$`, t('Violett sind also:', 'Moradas son, por tanto:', 'So the number of purple ones is:'), r`$$25-9=16$$`),
        s(t('Gelbe Steine ergänzen', 'Añadir fichas amarillas', 'Add yellow counters'), t(r`Bei der Wahrscheinlichkeit $0.5$ gibt es gleich viele gelbe wie violette Steine, also $16$:`, r`Con probabilidad $0.5$ hay tantas fichas amarillas como moradas, es decir, $16$:`, r`With probability $0.5$ there are as many yellow as purple counters, so $16$:`), r`$$16-9=7$$`),
      ] },
  ],
};
