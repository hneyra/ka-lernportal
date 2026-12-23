import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const summe = (l) => l.reduce((a, b) => a + b, 0);

export default {
  id: 'binomialverteilung', reihe: 120, bereich: 'stochastik', farbe: 'petrol', vorher: ['kombinatorik', 'klasse-11/baumdiagramm', 'klasse-11/erwartungswert'],
  slug: t('binomialverteilung', 'distribucion-binomial', 'binomial-distribution'),
  titel: t('Binomialverteilung', 'Distribución binomial', 'Binomial distribution'),
  kurz: t(
    'Wie oft klappt es bei n Versuchen? Genau k-mal, mindestens k-mal, wenigstens einmal.',
    '¿Cuántas veces sale en n intentos? Exactamente k veces, al menos k veces, alguna vez.',
    'How often does it work in n trials? Exactly k times, at least k times, at least once.',
  ),
  suche: t(
    'Bernoulli Kette Bernoulli-Kette Trefferwahrscheinlichkeit mindestens höchstens genau Histogramm Mindestanzahl Dreimal-mindestens-Aufgabe',
    'cadena de Bernoulli éxito probabilidad de éxito al menos como máximo exactamente histograma número mínimo de intentos evento contrario sucesos',
    'Bernoulli trials success probability at least at most exactly histogram minimum number of trials',
  ),
  merke: [
    { titel: t('Bernoulli-Kette', 'Cadena de Bernoulli', 'Bernoulli trials'), text: [t(
      r`Ein Versuch mit nur zwei Ausgängen, Treffer oder Niete, wird $n$-mal wiederholt. Die Trefferwahrscheinlichkeit $p$ ist jedes Mal gleich und die Versuche beeinflussen sich nicht.`,
      r`Un experimento con solo dos resultados, éxito o fracaso, se repite $n$ veces. La probabilidad de éxito $p$ es siempre la misma y los intentos no influyen unos en otros.`,
      r`An experiment with only two outcomes, success or failure, is repeated $n$ times. The success probability $p$ is the same each time and the trials do not affect each other.`)] },
    { titel: t('Genau k Treffer', 'Exactamente k éxitos', 'Exactly k successes'), text: [
      t(r`$X$ ist die Anzahl der Treffer.`, r`$X$ es el número de éxitos.`, r`$X$ is the number of successes.`),
      r`$$\begin{aligned}&P(X=k)\\&=\binom{n}{k}\mul p^k\mul(1-p)^{n-k}\end{aligned}$$`,
      t(r`Der Binomialkoeffizient zählt, an welchen Stellen die Treffer liegen können. Im Mittel sind $E(X)={n\mul p}$ Treffer zu erwarten.`, r`El coeficiente binomial cuenta en qué lugares pueden estar los éxitos. En promedio se esperan $E(X)={n\mul p}$ éxitos.`, r`The binomial coefficient counts the possible positions of the successes. On average you expect $E(X)={n\mul p}$ successes.`),
    ] },
    { titel: t('Mindestens und höchstens', 'Al menos y como máximo', 'At least and at most'), text: [
      t('Addiere die passenden Einzelwerte oder nimm das Gegenteil. Besonders kurz ist „mindestens ein Treffer“:', 'Suma los valores que correspondan o usa el evento contrario. Lo más corto es «al menos un éxito»:', 'Add the matching single values or use the complement. The shortest case is “at least one success”:'),
      r`$$P(X\ge1)=1-(1-p)^n$$`,
    ] },
    { titel: t('Erwartungswert und Standardabweichung', 'Valor esperado y desviación estándar', 'Expected value and standard deviation'), text: [
      r`$$\mu=n\mul p$$`, r`$$\sigma=\sqrt{n\mul p\mul(1-p)}$$`,
      t(r`$\mu$ ist ein anderer Name für $E(X)$. $\sigma$ beschreibt, wie stark die Trefferzahl üblicherweise um $\mu$ schwankt.`, r`$\mu$ es otro nombre de $E(X)$. $\sigma$ describe cuánto suele variar el número de éxitos alrededor de $\mu$.`, r`$\mu$ is another name for $E(X)$. $\sigma$ describes how much the number of successes usually varies around $\mu$.`),
    ] },
    { titel: t('Wie viele Versuche braucht man?', '¿Cuántos intentos hacen falta?', 'How many trials do you need?'), text: [t(
      r`Für $0<p<1$ und $0<q<1$ folgt aus $(1-p)^n\le q$ durch Logarithmieren $n\ge\frac{\ln q}{\ln(1-p)}$. Das Zeichen dreht sich um, weil $\ln(1-p)$ negativ ist. Runde immer auf.`,
      r`Para $0<p<1$ y $0<q<1$, de $(1-p)^n\le q$ se obtiene con logaritmos $n\ge\frac{\ln q}{\ln(1-p)}$. El signo se invierte porque $\ln(1-p)$ es negativo. Redondea siempre hacia arriba.`,
      r`For $0<p<1$ and $0<q<1$, taking logarithms of $(1-p)^n\le q$ gives $n\ge\frac{\ln q}{\ln(1-p)}$. The sign flips because $\ln(1-p)$ is negative. Always round up.`)] },
  ],
  beispiel: {
    aufgabe: [t(
      r`Auf einem Schulweg stehen $6$ Ampeln. Jede zeigt unabhängig von den anderen mit der Wahrscheinlichkeit $0.4$ Rot. Wie wahrscheinlich sind genau zwei rote Ampeln?`,
      r`En el camino a la escuela hay $6$ semáforos. Cada uno está en rojo con probabilidad $0.4$, independientemente de los demás. ¿Qué probabilidad hay de encontrar exactamente dos en rojo?`,
      r`There are $6$ traffic lights on the way to school. Each is red with probability $0.4$, independently of the others. How likely is it that exactly two of them are red?`)],
    schritte: [
      s(t('Bernoulli-Kette erkennen', 'Reconocer la cadena de Bernoulli', 'Recognise Bernoulli trials'), t(r`Zwei Ausgänge (Rot oder nicht), unabhängig, immer dieselbe Wahrscheinlichkeit: $n=6$ und $p=0.4$.`, r`Dos resultados (rojo o no), independientes, siempre la misma probabilidad: $n=6$ y $p=0.4$.`, r`Two outcomes (red or not), independent, always the same probability: $n=6$ and $p=0.4$.`)),
      s(t('Stellen zählen', 'Contar los lugares', 'Count the positions'), t('Welche zwei der sechs Ampeln sind rot?', '¿Qué dos semáforos de los seis están en rojo?', 'Which two of the six lights are red?'), r`$$\binom{6}{2}=\frac{6\mal5}{2}=15$$`),
      s(t('Formel anwenden', 'Aplicar la fórmula', 'Apply the formula'), r`$$P(X=2)=15\mal0.4^2\mal0.6^4\approx0.311$$`),
    ],
    bild: {
      binomial: { n: 6, p: 0.4, an: [2] },
      alt: t('Histogramm der Anzahl roter Ampeln von 0 bis 6. Die höchste Säule steht bei 2 und hat den Wert 0,311.', 'Histograma del número de semáforos en rojo, de 0 a 6. La barra más alta está en 2 y vale 0,311.', 'Histogram of the number of red lights from 0 to 6. The tallest bar is at 2 with the value 0.311.'),
    },
    antwort: t(r`Mit einer Wahrscheinlichkeit von rund $\pz{31}$ sind genau zwei Ampeln rot.`, r`Con una probabilidad de aproximadamente $\pz{31}$, exactamente dos semáforos están en rojo.`, r`The probability of exactly two red lights is about $\pz{31}$.`),
  },
  fehler: [
    { titel: t('Den Binomialkoeffizienten weglassen', 'Omitir el coeficiente binomial', 'Leaving out the binomial coefficient'), text: [t(
      r`$p^k\mul(1-p)^{n-k}$ gehört zu einer einzigen Reihenfolge. Meist gibt es viele.`,
      r`$p^k\mul(1-p)^{n-k}$ corresponde a un solo orden. Casi siempre hay muchos.`,
      r`$p^k\mul(1-p)^{n-k}$ belongs to one single order. There are usually many.`)] },
    { titel: t('Das falsche Gegenteil', 'El contrario equivocado', 'The wrong complement'), text: [t(
      r`Das Gegenteil von „mindestens $3$“ ist „höchstens $2$“, nicht „höchstens $3$“.`,
      r`Lo contrario de «al menos $3$» es «como máximo $2$», no «como máximo $3$».`,
      r`The complement of “at least $3$” is “at most $2$”, not “at most $3$”.`)] },
    { titel: t('Ziehen ohne Zurücklegen', 'Sacar sin reposición', 'Drawing without replacement'), text: [t(
      'Dann ändert sich die Trefferwahrscheinlichkeit von Zug zu Zug. Das ist keine Bernoulli-Kette.',
      'Entonces la probabilidad de éxito cambia de una extracción a otra. Eso no es una cadena de Bernoulli.',
      'Then the success probability changes from draw to draw. These are not Bernoulli trials.')] },
  ],
  aufgaben: [
    {
      id: 'kette-oder-nicht', niveau: 1, punkte: 2, rechner: false,
      titel: t('Kette oder keine Kette?', '¿Cadena de Bernoulli o no?', 'Bernoulli trials or not?'),
      aufgabe: [t('Entscheide zuerst, wo eine Bernoulli-Kette vorliegt.', 'Decide primero dónde hay una cadena de Bernoulli.', 'First decide which situation consists of Bernoulli trials.')],
      felder: [
        wahl(t(r`In welcher Situation ist $X$ die Trefferzahl einer Bernoulli-Kette?`, r`¿En qué situación es $X$ el número de éxitos de una cadena de Bernoulli?`, r`In which situation is $X$ the number of successes in Bernoulli trials?`), [
          t(r`Aus $10$ Stiften, davon $4$ roten, nimmst du $3$ auf einmal. $X$ zählt die roten.`, r`De $10$ lápices, $4$ de ellos rojos, sacas $3$ a la vez. $X$ cuenta los rojos.`, r`From $10$ pens, $4$ of them red, you take $3$ at once. $X$ counts the red ones.`),
          t(r`Du wirfst einen Würfel, bis eine Sechs kommt. $X$ zählt die Würfe.`, r`Lanzas un dado hasta que sale un seis. $X$ cuenta los lanzamientos.`, r`You roll a die until a six comes up. $X$ counts the rolls.`),
          t(r`Du wirfst einen Würfel $30$-mal. $X$ zählt die Sechsen.`, r`Lanzas un dado $30$ veces. $X$ cuenta los seises.`, r`You roll a die $30$ times. $X$ counts the sixes.`),
          t(r`Du wirfst einen Würfel $30$-mal. $X$ ist die Augensumme.`, r`Lanzas un dado $30$ veces. $X$ es la suma de los puntos.`, r`You roll a die $30$ times. $X$ is the total score.`),
        ], 2, 'begriff', { warum: [
          t('Ohne Zurücklegen ändert sich die Wahrscheinlichkeit.', 'Sin reposición, la probabilidad cambia.', 'Without replacement the probability changes.'),
          t('Die Anzahl der Versuche steht nicht fest.', 'El número de intentos no está fijado.', 'The number of trials is not fixed.'),
          null,
          t('Hier werden nicht Treffer gezählt, sondern Augen addiert.', 'Aquí no se cuentan éxitos, sino que se suman puntos.', 'Here you add up scores instead of counting successes.')] }),
        zahl(t(r`Ein idealer Würfel wird $30$-mal geworfen. Zu erwartende Anzahl der Sechsen`, r`Se lanza un dado ideal $30$ veces. Número esperado de seises`, r`A fair die is rolled $30$ times. Expected number of sixes`), 5, (m) => summe(m.kette(30, 1 / 6).map((p, k) => p * k))),
      ],
      tipp: t('Prüfe drei Dinge: feste Anzahl, zwei Ausgänge, immer gleiche Wahrscheinlichkeit.', 'Revisa tres cosas: número fijo, dos resultados, probabilidad siempre igual.', 'Check three things: fixed number, two outcomes, always the same probability.'),
      schritte: [
        s(t('Bedingungen prüfen', 'Revisar las condiciones', 'Check the conditions'), t(r`Nur beim Zählen der Sechsen steht die Anzahl fest, es gibt genau zwei Ausgänge (Sechs oder keine) und die Wahrscheinlichkeit ist immer $\frac16$.`, r`Solo al contar los seises el número está fijado, hay exactamente dos resultados (seis o no) y la probabilidad es siempre $\frac16$.`, r`Only when counting the sixes is the number fixed, with exactly two outcomes (six or not) and the probability always $\frac16$.`)),
        s(t('Erwartungswert', 'Valor esperado', 'Expected value'), r`$$E(X)=30\mal\frac16=5$$`),
      ],
    },
    {
      id: 'bogenschiessen', niveau: 1, punkte: 4, rechner: true,
      titel: t('Vier Pfeile', 'Cuatro flechas', 'Four arrows'),
      aufgabe: [t(
        r`Beim Bogenschießen trifft Noor die Scheibe bei jedem Schuss mit der Wahrscheinlichkeit $0.7$, unabhängig von den anderen Schüssen. Noor schießt $4$ Pfeile. Runde auf drei Nachkommastellen.`,
        r`Noor practica tiro con arco. Con cada flecha acierta en el blanco con probabilidad $0.7$, independientemente de las demás. Noor lanza $4$ flechas. Redondea a tres decimales.`,
        r`In archery, Noor hits the target with probability $0.7$ on each shot, independently of the other shots. Noor shoots $4$ arrows. Round to three decimal places.`)],
      felder: [
        zahl(t('Alle vier treffen', 'Aciertan las cuatro', 'All four hit'), 0.24, (m) => m.kette(4, 0.7)[4], { tol: 0.0006 }),
        zahl(t('Genau drei treffen', 'Aciertan exactamente tres', 'Exactly three hit'), 0.412, (m) => m.kette(4, 0.7)[3], { tol: 0.0006, fallen: [[0.103, t('Der Fehlschuss kann an vier verschiedenen Stellen liegen.', 'El fallo puede estar en cuatro lugares distintos.', 'The miss can be in four different places.'), () => 0.7 ** 3 * 0.3]] }),
        zahl(t('Mindestens drei treffen', 'Aciertan al menos tres', 'At least three hit'), 0.652, (m) => m.kette(4, 0.7)[3] + m.kette(4, 0.7)[4], { tol: 0.0011, fallen: [[0.412, t('Auch vier Treffer sind mindestens drei.', 'Cuatro aciertos también son al menos tres.', 'Four hits are also at least three.'), (m) => m.kette(4, 0.7)[3]]] }),
      ],
      tipp: t('Überlege bei „genau drei“, welcher der vier Pfeile danebengehen kann.', 'En «exactamente tres», piensa cuál de las cuatro flechas puede fallar.', 'For “exactly three”, think about which of the four arrows can miss.'),
      schritte: [
        s(t('Vier Treffer', 'Cuatro aciertos', 'Four hits'), r`$$P(X=4)=0.7^4=0.2401$$`, t(r`Gerundet sind das $0.240$.`, r`Redondeado es $0.240$.`, r`Rounded, this is $0.240$.`)),
        s(t('Drei Treffer', 'Tres aciertos', 'Three hits'), r`$$\begin{aligned}P(X=3)&=\binom{4}{3}\mal0.7^3\mal0.3\\&=0.4116\approx0.412\end{aligned}$$`),
        s(t('Mindestens drei', 'Al menos tres', 'At least three'), r`$$\begin{aligned}P(X\ge3)&=0.4116+0.2401\\&\approx0.652\end{aligned}$$`),
      ],
    },
    {
      id: 'histogramm-lesen', niveau: 2, punkte: 4, rechner: true,
      titel: t('Das Histogramm verrät es', 'El histograma lo revela', 'The histogram tells you'),
      aufgabe: [
        t(r`Das Bild zeigt die Trefferzahl $X$ bei $n=5$ Versuchen einer Bernoulli-Kette. Die Werte sind gerundet.`, r`La figura muestra el número de éxitos $X$ en $n=5$ intentos de una cadena de Bernoulli. Los valores están redondeados.`, r`The picture shows the number of successes $X$ in $n=5$ Bernoulli trials. The values are rounded.`),
        { binomial: { n: 5, p: 0.3 }, alt: t('Histogramm mit den Werten 0,168 bei 0; 0,360 bei 1; 0,309 bei 2; 0,132 bei 3; 0,028 bei 4 und 0,002 bei 5.', 'Histograma con los valores 0,168 en 0; 0,360 en 1; 0,309 en 2; 0,132 en 3; 0,028 en 4 y 0,002 en 5.', 'Histogram with the values 0.168 at 0; 0.360 at 1; 0.309 at 2; 0.132 at 3; 0.028 at 4 and 0.002 at 5.') },
      ],
      felder: [
        zahl(r`$P(1\le X\le3)\approx$`, 0.801, (m) => summe(m.kette(5, 0.3).slice(1, 4)), { tol: 0.0015, fallen: [[0.309, t(r`Das ist nur $P(X=2)$. Auch $1$ und $3$ gehören dazu.`, r`Eso es solo $P(X=2)$. El $1$ y el $3$ también cuentan.`, r`That is only $P(X=2)$. $1$ and $3$ count as well.`), (m) => m.kette(5, 0.3)[2]]] }),
        wahl(t(r`Welche Trefferwahrscheinlichkeit gehört zum Bild?`, r`¿Qué probabilidad de éxito corresponde a la figura?`, r`Which success probability matches the picture?`), [r`$p=0.2$`, r`$p=0.3$`, r`$p=0.5$`, r`$p=0.7$`], 1, (m) => [0.2, 0.3, 0.5, 0.7].findIndex((p) => Math.abs(m.kette(5, p)[0] - 0.168) < 0.001),
          { warum: [
            t(r`Dann wäre die Säule bei $0$ viel höher: $0.8^5\approx0.328$.`, r`Entonces la barra en $0$ sería mucho más alta: $0.8^5\approx0.328$.`, r`Then the bar at $0$ would be much taller: $0.8^5\approx0.328$.`),
            null,
            t('Dann wäre das Bild symmetrisch.', 'Entonces la figura sería simétrica.', 'Then the picture would be symmetrical.'),
            t('Dann lägen die hohen Säulen rechts.', 'Entonces las barras altas estarían a la derecha.', 'Then the tall bars would be on the right.')] }),
      ],
      tipp: t(r`Für $p$ reicht eine einzige Säule: Bei $0$ Treffern gilt $P(X=0)=(1-p)^5$.`, r`Para $p$ basta una sola barra: con $0$ éxitos vale $P(X=0)=(1-p)^5$.`, r`One single bar is enough for $p$: with $0$ successes, $P(X=0)=(1-p)^5$.`),
      schritte: [
        s(t('Säulen addieren', 'Sumar las barras', 'Add the bars'), r`$$0.360+0.309+0.132=0.801$$`),
        s(t('Von der Säule zu p', 'De la barra a p', 'From the bar to p'), r`$$(1-p)^5=0.168$$`, r`$$\begin{aligned}1-p&=0.168^{0.2}\approx0.7\\p&\approx0.3\end{aligned}$$`, t(r`Das ist die fünfte Wurzel, geschrieben als Potenz mit dem Exponenten $0.2$.`, r`Es la raíz quinta, escrita como potencia con exponente $0.2$.`, r`This is the fifth root, written as a power with exponent $0.2$.`)),
      ],
    },
    {
      id: 'ueberbuchter-kurs', niveau: 2, punkte: 5, rechner: true,
      titel: t('Der überbuchte Kletterkurs', 'El curso de escalada sobrevendido', 'The overbooked climbing course'),
      aufgabe: [t(
        r`Ein Kletterkurs hat $8$ Plätze. Weil nicht alle erscheinen, werden $10$ Anmeldungen angenommen. Jede angemeldete Person kommt unabhängig von den anderen mit der Wahrscheinlichkeit $0.9$. Runde auf drei Nachkommastellen.`,
        r`Un curso de escalada tiene $8$ plazas. Como no todos se presentan, se aceptan $10$ inscripciones. Cada persona inscrita acude con probabilidad $0.9$, independientemente de las demás. Redondea a tres decimales.`,
        r`A climbing course has $8$ places. Because not everyone turns up, $10$ bookings are accepted. Each person who booked comes with probability $0.9$, independently of the others. Round to three decimal places.`)],
      felder: [
        zahl(t('Wahrscheinlichkeit, dass alle, die kommen, einen Platz haben', 'Probabilidad de que todos los que acuden tengan plaza', 'Probability that everyone who comes has a place'), 0.264, (m) => summe(m.kette(10, 0.9).slice(0, 9)), { tol: 0.0011, fallen: [
          [0.736, t('Das ist die Wahrscheinlichkeit, dass es zu eng wird.', 'Esa es la probabilidad de que falten plazas.', 'That is the probability that there are not enough places.'), (m) => m.kette(10, 0.9)[9] + m.kette(10, 0.9)[10]],
          [0.194, t(r`Das ist nur $P(X=8)$. Auch weniger Personen passen in den Kurs.`, r`Eso es solo $P(X=8)$. Con menos personas también alcanza.`, r`That is only $P(X=8)$. Fewer people fit in as well.`), (m) => m.kette(10, 0.9)[8]]] }),
        zahl(t('Zu erwartende Anzahl der Personen, die kommen', 'Número esperado de personas que acuden', 'Expected number of people who come'), 9, (m) => summe(m.kette(10, 0.9).map((p, k) => p * k))),
      ],
      tipp: t(r`Das Gegenteil ist schneller: Wann reichen die Plätze nicht?`, r`El evento contrario es más rápido: ¿cuándo no alcanzan las plazas?`, r`The complement is quicker: when are there not enough places?`),
      schritte: [
        s(t('Gegenereignis', 'Evento contrario', 'Complement'), t(r`$X$ zählt, wie viele kommen. Zu eng wird es nur bei $9$ oder $10$ Personen.`, r`$X$ cuenta cuántas personas acuden. Solo faltan plazas con $9$ o $10$ personas.`, r`$X$ counts how many people come. There are too few places only with $9$ or $10$ people.`), r`$$\begin{aligned}P(X=9)&=10\mal0.9^9\mal0.1\\&\approx0.387\end{aligned}$$`, r`$$P(X=10)=0.9^{10}\approx0.349$$`),
        s(t('Von 1 abziehen', 'Restar de 1', 'Subtract from 1'), r`$$\begin{aligned}P(X\le8)&\approx1-0.387-0.349\\&=0.264\end{aligned}$$`),
        s(t('Erwartungswert', 'Valor esperado', 'Expected value'), r`$$E(X)=10\mal0.9=9$$`, t('Im Mittel kommt also eine Person zu viel. Das Risiko ist groß.', 'En promedio acude, pues, una persona de más. El riesgo es grande.', 'So on average one person too many turns up. The risk is high.')),
      ],
    },
    { id: 'term-deuten', niveau: 2, punkte: 5, rechner: true,
      titel: t('Was berechnet dieser Term?', '¿Qué calcula esta expresión?', 'What does this expression calculate?'),
      aufgabe: [t(r`In einem Café bestellt jeder Gast mit der Wahrscheinlichkeit $0.4$ Hafermilch, unabhängig von den anderen. $X$ ist die Anzahl der Hafermilch-Bestellungen bei $10$ Gästen.`, r`En una cafetería, cada cliente pide leche de avena con probabilidad $0.4$, sin depender de los demás. $X$ es la cantidad de pedidos con leche de avena entre $10$ clientes.`, r`In a cafe each customer orders oat milk with probability $0.4$, independently of the others. $X$ is the number of oat milk orders among $10$ customers.`)],
      felder: [
        wahl(t(r`Wozu gehört der Term $1-0.6^{10}-0.4^{10}$?`, r`¿A qué corresponde la expresión $1-0.6^{10}-0.4^{10}$?`, r`What does the expression $1-0.6^{10}-0.4^{10}$ belong to?`), [
          t('Mindestens ein Gast bestellt Hafermilch.', 'Al menos un cliente pide leche de avena.', 'At least one customer orders oat milk.'), t('Alle Gäste bestellen Hafermilch oder keiner.', 'Todos los clientes piden leche de avena o ninguno la pide.', 'All customers order oat milk or none of them does.'), t('Mindestens ein Gast bestellt Hafermilch, aber nicht alle.', 'Al menos un cliente pide leche de avena, pero no todos.', 'At least one customer orders oat milk, but not all of them.')],
        2, (m) => { const w = m.kette(10, 0.4), p = 1 - 0.6 ** 10 - 0.4 ** 10, l = [1 - w[0], w[0] + w[10], w.slice(1, 10).reduce((a, b) => a + b, 0)].map((q) => Math.abs(q - p) < 1e-12); return l.filter(Boolean).length === 1 ? l.indexOf(true) : -1; }, { warum: [
          t(r`Das wäre nur $1-0.6^{10}$. Hier wird auch noch $0.4^{10}$ abgezogen.`, r`Eso sería solo $1-0.6^{10}$. Aquí se resta también $0.4^{10}$.`, r`That would only be $1-0.6^{10}$. Here $0.4^{10}$ is subtracted as well.`),
          t(r`Das wäre $0.6^{10}+0.4^{10}$. Der Term gehört zum Gegenereignis.`, r`Eso sería $0.6^{10}+0.4^{10}$. La expresión corresponde al evento contrario.`, r`That would be $0.6^{10}+0.4^{10}$. The expression belongs to the complementary event.`),
          null] }),
        zahl(t(r`Wie groß ist diese Wahrscheinlichkeit (vier Nachkommastellen)?`, r`¿Cuánto vale esa probabilidad (cuatro decimales)?`, r`How large is this probability (four decimal places)?`), 0.9938, (m) => m.kette(10, 0.4).slice(1, 10).reduce((a, b) => a + b, 0), { tol: 0.00006, fallen: [
          [0.994, t(r`So groß ist $1-0.6^{10}$. Ziehe auch $0.4^{10}$ ab und runde auf vier Nachkommastellen.`, r`Ese es el valor de $1-0.6^{10}$. Resta también $0.4^{10}$ y redondea a cuatro decimales.`, r`That is the value of $1-0.6^{10}$. Subtract $0.4^{10}$ as well and round to four decimal places.`), (m) => 1 - m.kette(10, 0.4)[0]]] }),
        zahl(t(r`Wie wahrscheinlich weicht $X$ um mehr als $2$ vom Erwartungswert ab (drei Nachkommastellen)?`, r`¿Qué probabilidad hay de que $X$ se aleje más de $2$ del valor esperado (tres decimales)?`, r`How likely is it that $X$ differs from its expected value by more than $2$ (three decimal places)?`), 0.101, (m) => m.kette(10, 0.4).reduce((n, p, k) => n + (Math.abs(k - 4) > 2 ? p : 0), 0), { tol: 0.0011, fallen: [
          [0.334, t(r`„Mehr als $2$“ schließt die Werte $2$ und $6$ aus.`, r`«Más de $2$» excluye los valores $2$ y $6$.`, r`“More than $2$” excludes the values $2$ and $6$.`), (m) => m.kette(10, 0.4).reduce((n, p, k) => n + (Math.abs(k - 4) >= 2 ? p : 0), 0)]] }),
      ],
      tipp: t(r`Überlege zuerst einzeln, was $0.6^{10}$ und $0.4^{10}$ bedeuten.`, r`Piensa primero por separado qué significan $0.6^{10}$ y $0.4^{10}$.`, r`First think about what $0.6^{10}$ and $0.4^{10}$ mean separately.`),
      schritte: [
        s(t('Summanden zuordnen', 'Reconocer los sumandos', 'Match the terms'), r`$$P(X=0)=0.6^{10}$$`, r`$$P(X=10)=0.4^{10}$$`, t(r`Abgezogen werden also „keiner“ und „alle“. Übrig bleiben $1$ bis $9$ Bestellungen.`, r`Se restan, pues, «ninguno» y «todos». Quedan de $1$ a $9$ pedidos.`, r`So “none” and “all” are subtracted. What remains is $1$ to $9$ orders.`)),
        s(t('Wert', 'Valor', 'Value'), r`$$1-0.6^{10}-0.4^{10}\approx0.9938$$`),
        s(t('Weit weg vom Erwartungswert', 'Lejos del valor esperado', 'Far from the expected value'), r`$$\mu=10\mal0.4=4$$`, t(r`Um mehr als $2$ weichen $0$, $1$, $7$, $8$, $9$ und $10$ ab:`, r`Se alejan más de $2$ los valores $0$, $1$, $7$, $8$, $9$ y $10$:`, r`The values $0$, $1$, $7$, $8$, $9$ and $10$ differ by more than $2$:`), r`$$P(X\le1)+P(X\ge7)\approx0.101$$`),
      ] },
    {
      id: 'streuung', niveau: 2, punkte: 4, rechner: false,
      titel: t('Wie stark schwankt es?', '¿Cuánto varía?', 'How much does it vary?'),
      aufgabe: [t(
        r`Jede Person, die einen Podcast hört, überspringt die Werbung mit der Wahrscheinlichkeit $0.4$, unabhängig von den anderen. $X$ ist die Anzahl der Personen unter $150$, die sie überspringen.`,
        r`Cada persona que escucha un podcast se salta la publicidad con probabilidad $0.4$, independientemente de las demás. $X$ es el número de personas que se la saltan entre $150$.`,
        r`Each person listening to a podcast skips the adverts with probability $0.4$, independently of the others. $X$ is the number of people among $150$ who skip them.`)],
      felder: [
        zahl(t(r`Erwartungswert $\mu$`, r`Valor esperado $\mu$`, r`Expected value $\mu$`), 60, (m) => m.kette(150, 0.4).reduce((x, p, k) => x + k * p, 0), { tol: 1e-6, fallen: [
          [90, t('So viele Personen überspringen die Werbung voraussichtlich nicht.', 'Esas son las personas que se espera que no se salten la publicidad.', 'That is the expected number of people who do not skip the adverts.'), () => 150 * 0.6]] }),
        zahl(t(r`Standardabweichung $\sigma$`, r`Desviación estándar $\sigma$`, r`Standard deviation $\sigma$`), 6, (m) => Math.sqrt(m.kette(150, 0.4).reduce((x, p, k) => x + (k - 60) ** 2 * p, 0)), { tol: 1e-6, fallen: [
          [36, t('Das ist die Varianz. Ziehe noch die Wurzel.', 'Esa es la varianza. Falta sacar la raíz.', 'That is the variance. You still have to take the square root.'), () => 150 * 0.4 * 0.6]] }),
        zahl(t(r`Bei wie vielen Personen wäre $\sigma$ doppelt so groß?`, r`¿Con cuántas personas sería $\sigma$ el doble?`, r`With how many people would $\sigma$ be twice as large?`), 600, (m) => { const w = m.kette(1, 0.4), e = w[1], eine = w[0] * e ** 2 + w[1] * (1 - e) ** 2; return Math.round((2 * 6) ** 2 / eine); }, { fallen: [
          [300, t(r`Mit doppelt so vielen Personen verdoppelt sich $\mu$. $\sigma$ wächst nur mit der Wurzel aus $n$.`, r`Con el doble de personas se duplica $\mu$. $\sigma$ solo crece con la raíz de $n$.`, r`Twice as many people doubles $\mu$. $\sigma$ only grows with the square root of $n$.`), () => 2 * 150]] }),
      ],
      tipp: t(r`Unter der Wurzel steht $n$. Womit musst du $n$ multiplizieren, damit die Wurzel doppelt so groß wird?`, r`Dentro de la raíz está $n$. ¿Por cuánto hay que multiplicar $n$ para que la raíz sea el doble?`, r`$n$ is under the square root. What do you have to multiply $n$ by so that the root becomes twice as large?`),
      schritte: [
        s(t('Erwartungswert', 'Valor esperado', 'Expected value'), r`$$\mu=150\mal0.4=60$$`),
        s(t('Standardabweichung', 'Desviación estándar', 'Standard deviation'), r`$$\begin{aligned}\sigma&=\sqrt{150\mal0.4\mal0.6}\\&=\sqrt{36}=6\end{aligned}$$`, t(r`Werte zwischen $54$ und $66$ sind also nichts Ungewöhnliches.`, r`Así que los valores entre $54$ y $66$ no son nada raro.`, r`So values between $54$ and $66$ are nothing unusual.`)),
        s(t('Doppelte Standardabweichung', 'El doble de desviación estándar', 'Twice the standard deviation'), t(r`Die Wurzel verdoppelt sich, wenn $n$ viermal so groß wird: $4\mal150=600$. Probe:`, r`La raíz se duplica cuando $n$ se multiplica por cuatro: $4\mal150=600$. Comprobación:`, r`The root doubles when $n$ becomes four times as large: $4\mal150=600$. Check:`), r`$$\sqrt{600\mal0.4\mal0.6}=\sqrt{144}=12$$`),
      ],
    },
    {
      id: 'eisvogel', niveau: 3, punkte: 6, rechner: true,
      titel: t('Warten auf den Eisvogel', 'Esperando al martín pescador', 'Waiting for the kingfisher'),
      aufgabe: [t(
        r`An einem Bach zeigt sich an jedem Morgen mit der Wahrscheinlichkeit $0.25$ ein Eisvogel. Die Morgen gelten als unabhängig. Du möchtest ihn mit mindestens $\pz{90}$ Wahrscheinlichkeit wenigstens einmal sehen.`,
        r`En un arroyo aparece cada mañana un martín pescador con probabilidad $0.25$. Se supone que las mañanas son independientes. Quieres verlo al menos una vez con una probabilidad de al menos $\pz{90}$.`,
        r`At a stream a kingfisher appears each morning with probability $0.25$. The mornings are assumed to be independent. You want to see it at least once with a probability of at least $\pz{90}$.`)],
      felder: [
        zahl(t('Wie viele Morgen musst du mindestens einplanen?', '¿Cuántas mañanas tienes que reservar como mínimo?', 'What is the minimum number of mornings you have to plan for?'), 9, (m) => m.erste((n) => n > 0 && Number.isInteger(n) && 1 - m.kette(n, 0.25)[0] >= 0.9), { fallen: [
          [8, t(r`$0.75^8$ ist noch etwas größer als $0.1$. Runde auf.`, r`$0.75^8$ todavía es un poco mayor que $0.1$. Redondea hacia arriba.`, r`$0.75^8$ is still slightly greater than $0.1$. Round up.`), () => Math.round(Math.log(0.1) / Math.log(0.75))],
          [2, t(r`Es geht um die Wahrscheinlichkeit, ihn an keinem Morgen zu sehen. Rechne mit $0.75$.`, r`Se trata de la probabilidad de no verlo ninguna mañana. Calcula con $0.75$.`, r`It is about the probability of not seeing it on any morning. Use $0.75$.`), () => Math.ceil(Math.log(0.1) / Math.log(0.25))]] }),
        zahl(t(r`Du hast nur $6$ Morgen Zeit. Wie groß müsste die Wahrscheinlichkeit pro Morgen mindestens sein (zwei Nachkommastellen)?`, r`Solo tienes $6$ mañanas. ¿Cuánto tendría que valer como mínimo la probabilidad por mañana (dos decimales)?`, r`You only have $6$ mornings. What is the smallest probability per morning that would be enough (two decimal places)?`), 0.32, (m) => m.nullstellen((p) => 1 - m.kette(6, p)[0] - 0.9, 0.01, 0.99)[0], { tol: 0.002 }),
      ],
      tipp: t('Was ist das Gegenteil von „wenigstens einmal“? Stelle damit eine Ungleichung auf.', '¿Qué es lo contrario de «al menos una vez»? Plantea con eso una desigualdad.', 'What is the complement of “at least once”? Use it to set up an inequality.'),
      schritte: [
        s(t('Ungleichung aufstellen', 'Plantear la desigualdad', 'Set up the inequality'), t(r`An keinem von $n$ Morgen ein Eisvogel: $0.75^n$. Das darf höchstens $0.1$ sein.`, r`No aparece en ninguna de las $n$ mañanas: $0.75^n$. Eso puede ser como máximo $0.1$.`, r`No kingfisher on any of $n$ mornings: $0.75^n$. This may be at most $0.1$.`), r`$$1-0.75^n\ge0.9$$`, r`$$0.75^n\le0.1$$`),
        s(t('Logarithmieren', 'Aplicar logaritmos', 'Take logarithms'), t(r`$\ln0.75$ ist negativ, deshalb dreht sich das Zeichen um:`, r`$\ln0.75$ es negativo; por eso se invierte el signo:`, r`$\ln0.75$ is negative, so the sign flips:`), r`$$n\ge\frac{\ln0.1}{\ln0.75}\approx8.004$$`),
        s(t('Aufrunden', 'Redondear hacia arriba', 'Round up'), t(r`$8$ Morgen reichen ganz knapp nicht, denn $0.75^8\approx0.10011$. Du brauchst mindestens $9$ Morgen.`, r`$8$ mañanas no alcanzan por muy poco, porque $0.75^8\approx0.10011$. Necesitas al menos $9$ mañanas.`, r`$8$ mornings are just not enough, because $0.75^8\approx0.10011$. You need at least $9$ mornings.`)),
        s(t('Nach p auflösen', 'Despejar p', 'Solve for p'), r`$$(1-p)^6\le0.1$$`, r`$$1-p\le0.1^{\frac16}\approx0.681$$`, t(r`Also muss $p$ mindestens etwa $0.319$ sein, aufgerundet $0.32$.`, r`Entonces $p$ debe ser al menos $0.319$ aproximadamente; redondeado hacia arriba, $0.32$.`, r`So $p$ has to be at least about $0.319$, which rounds up to $0.32$.`)),
      ],
    },
  ],
};
