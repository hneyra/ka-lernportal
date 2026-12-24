import { t, r, s, zahl, wahl, menge, zahlengerade } from '../../../helfer.mjs';

/** Geht von einer Zahl aus viele kleine Schritte nach rechts (positiv) oder links (negativ) */
const gehe = (start, ...wege) => { let ort = start * 10; for (const w of wege) for (let i = 0; i < Math.round(Math.abs(w) * 10); i++) ort += Math.sign(w); return ort / 10; };
/** Abstand zweier Zahlen, in Zehnteln gezählt */
const abstand = (a, b) => { let n = 0; for (let x = Math.min(a, b) * 10; x < Math.max(a, b) * 10 - 1e-6; x++) n++; return n / 10; };
const STADT = [['Seattle', -8], ['Lima', -5], ['Buenos Aires', -3], [t('Berlin', 'Berlín', 'Berlin'), 1], [t('Tokio', 'Tokio', 'Tokyo'), 9]];

export default {
  id: 'negative-zahlen', reihe: 30, bereich: 'zahlen', farbe: 'blau', vorher: ['klasse-6/ganze-zahlen'],
  slug: t('negative-zahlen', 'numeros-negativos', 'negative-numbers'),
  titel: t('Negative Zahlen: ordnen, plus und minus', 'Números negativos: ordenar, sumar y restar', 'Negative numbers: ordering, adding and subtracting'),
  kurz: t(
    'Zahlen unter null auf der Zahlengeraden finden, vergleichen und auf ihr nach links und rechts rechnen.',
    'Ubicar y comparar números bajo cero en la recta numérica, y sumar y restar moviéndose en ella.',
    'Finding and comparing numbers below zero on the number line, and moving left and right to add and subtract.',
  ),
  suche: t(
    'negative Zahlen Minuszahlen Zahlengerade unter null Temperatur Schulden Betrag Gegenzahl ordnen addieren subtrahieren Vorzeichen Rechenzeichen',
    'números negativos bajo cero recta numérica temperatura deudas valor absoluto opuesto ordenar sumar restar signo',
    'negative numbers below zero number line temperature debt absolute value opposite order add subtract sign',
  ),
  merke: [
    { titel: t('Links von der Null', 'A la izquierda del cero', 'To the left of zero'), text: [
      t(r`Es gibt Zahlen, die kleiner als $0$ sind. Du kennst sie vom Thermometer, von Schulden oder aus der Tiefgarage. Sie heißen **negative Zahlen** und haben ein Minus vorn.`, r`Hay números menores que $0$. Los conoces del termómetro, de las deudas o de los pisos del estacionamiento subterráneo. Se llaman **números negativos** y llevan un menos delante.`, r`There are numbers less than $0$. You know them from thermometers, debts or underground car parks. They are called **negative numbers** and have a minus in front.`),
      { figur: zahlengerade(-5, 5, { punkte: [[-4, 'A'], [-1.5, 'B'], [2, 'C']] }), alt: t('Zahlengerade von −5 bis 5. A liegt bei −4, B in der Mitte zwischen −2 und −1, C bei 2.', 'Recta numérica de −5 a 5. A está en −4, B en el medio entre −2 y −1, y C en 2.', 'Number line from −5 to 5. A is at −4, B is halfway between −2 and −1, and C is at 2.') },
      t(r`Hier ist $A=-4$, $B=-1.5$ und $C=2$. Weiter **links** heißt immer **kleiner**: $-4<-1.5<2$. Auch mit vielen Stellen gilt das: $-3.2<-3.15$.`, r`Aquí $A=-4$, $B=-1.5$ y $C=2$. Más a la **izquierda** siempre significa **menor**: $-4<-1.5<2$. También vale con muchas cifras: $-3.2<-3.15$.`, r`Here $A=-4$, $B=-1.5$ and $C=2$. Further **left** always means **smaller**: $-4<-1.5<2$. This is also true with more digits: $-3.2<-3.15$.`),
    ] },
    { titel: t('Gegenzahl und Betrag', 'Opuesto y valor absoluto', 'Opposite and absolute value'), text: [
      t(r`$-4$ und $4$ sind gleich weit von der $0$ weg, nur auf verschiedenen Seiten. Sie sind **Gegenzahlen**. Der Abstand zur $0$ heißt **Betrag**. Er ist nie negativ:`, r`$-4$ y $4$ están a la misma distancia del $0$, pero en lados distintos. Son **opuestos**. La distancia al $0$ se llama **valor absoluto**. Nunca es negativa:`, r`$-4$ and $4$ are equally far from $0$, just on different sides. They are **opposites**. The distance from $0$ is called the **absolute value**. It is never negative:`),
      r`$$|{-4}|=4\qquad|4|=4$$`,
    ] },
    { titel: t('Plus und minus heißt gehen', 'Sumar y restar es caminar', 'Adding and subtracting means walking'), text: [
      t(r`Starte bei der ersten Zahl. **Plus** eine positive Zahl: geh nach rechts. **Minus** eine positive Zahl: geh nach links. So sieht $-2+5=3$ aus:`, r`Empieza en el primer número. **Más** un número positivo: ve a la derecha. **Menos** un número positivo: ve a la izquierda. Así se ve $-2+5=3$:`, r`Start at the first number. **Plus** a positive number: go right. **Minus** a positive number: go left. This is what $-2+5=3$ looks like:`),
      { figur: zahlengerade(-4, 4, { spruenge: [[-2, 3]] }), alt: t('Zahlengerade von −4 bis 4. Ein Bogen mit +5 führt von −2 nach rechts zu 3.', 'Recta numérica de −4 a 4. Un arco con +5 va de −2 hacia la derecha hasta 3.', 'Number line from −4 to 4. An arc labelled +5 goes from −2 to the right to 3.') },
      t(r`Und nach links: $1-4=-3$. Bist du schon links von der $0$, kommst du noch weiter weg: $-1-4=-5$.`, r`Y hacia la izquierda: $1-4=-3$. Si ya estás a la izquierda del $0$, te alejas más: $-1-4=-5$.`, r`And to the left: $1-4=-3$. If you are already left of $0$, you get even further away: $-1-4=-5$.`),
    ] },
    { titel: t('Zwei Zeichen hintereinander', 'Dos signos seguidos', 'Two signs in a row'), text: [
      t(r`Stell dir ein Spiel mit Pluskarten und Minuskarten vor. Du bekommst eine Karte $-3$ **dazu**: Du hast $3$ Punkte weniger. Jemand nimmt dir eine Karte $-3$ **weg**: Du hast $3$ Punkte mehr.`, r`Imagina un juego con cartas positivas y negativas. Si **recibes** una carta $-3$, tienes $3$ puntos menos. Si te **quitan** una carta $-3$, tienes $3$ puntos más.`, r`Imagine a game with plus cards and minus cards. If you **get** a $-3$ card, you have $3$ points fewer. If someone **takes away** a $-3$ card, you have $3$ points more.`),
      r`$$\begin{aligned}6+(-3)&=6-3=3\\6-(-3)&=6+3=9\end{aligned}$$`,
      t(r`Verschiedene Zeichen hintereinander werden zu minus, gleiche zu plus.`, r`Dos signos distintos seguidos se convierten en menos; dos iguales, en más.`, r`Two different signs in a row turn into minus, two equal signs turn into plus.`),
    ] },
    { titel: t('Der Unterschied', 'La diferencia', 'The difference'), text: [
      t(r`Willst du wissen, wie weit zwei Zahlen auseinander liegen? Rechne größere minus kleinere Zahl. Von $-7$ bis $5$ sind es $5-(-7)=12$.`, r`¿Quieres saber qué distancia hay entre dos números? Calcula el mayor menos el menor. De $-7$ a $5$ hay $5-(-7)=12$.`, r`Do you want to know how far apart two numbers are? Work out the larger minus the smaller. From $-7$ to $5$ it is $5-(-7)=12$.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Karla parkt im Stockwerk $-3$. Der Aufzug fährt $8$ Stockwerke hoch und danach $6$ Stockwerke runter. Wo ist Karla jetzt?`, r`Karla se estaciona en el piso $-3$. El ascensor sube $8$ pisos y después baja $6$. ¿En qué piso está Karla ahora?`, r`Karla parks on level $-3$. The lift goes up $8$ levels and then down $6$ levels. Where is Karla now?`),
      { figur: zahlengerade(-4, 6, { punkte: [[-3, t('Start', 'Inicio', 'Start')]] }), alt: t('Zahlengerade von −4 bis 6. Der Start ist bei −3 markiert.', 'Recta numérica de −4 a 6. El inicio está marcado en −3.', 'Number line from −4 to 6. The start is marked at −3.') }],
    schritte: [
      s(t('Als Rechnung schreiben', 'Escribir el cálculo', 'Write it as a calculation'), t(r`Hoch heißt plus, runter heißt minus: $-3+8-6$.`, r`Subir es más, bajar es menos: $-3+8-6$.`, r`Up means plus, down means minus: $-3+8-6$.`)),
      s(t('Hoch', 'Subir', 'Up'), t(r`$3$ Schritte bis zur $0$, dann noch $5$ weiter:`, r`$3$ pasos hasta el $0$ y luego $5$ más:`, r`$3$ steps to $0$, then $5$ more:`), r`$$-3+8=5$$`),
      s(t('Runter', 'Bajar', 'Down'), t(r`$5$ Schritte bis zur $0$, dann noch $1$ weiter:`, r`$5$ pasos hasta el $0$ y luego $1$ más:`, r`$5$ steps to $0$, then $1$ more:`), r`$$5-6=-1$$`),
    ],
    antwort: t(r`Karla ist jetzt im Stockwerk $-1$.`, r`Karla está ahora en el piso $-1$.`, r`Karla is now on level $-1$.`),
  },
  fehler: [
    { titel: t('Nur auf die Ziffern geschaut', 'Mirar solo las cifras', 'Looking only at the digits'), text: [t(r`$-8$ ist nicht größer als $-3$. Bei $-8$ Grad ist es kälter.`, r`$-8$ no es mayor que $-3$. A $-8$ grados hace más frío.`, r`$-8$ is not greater than $-3$. At $-8$ degrees it is colder.`)] },
    { titel: t('In die falsche Richtung gegangen', 'Ir en la dirección equivocada', 'Walking the wrong way'), text: [t(r`$-5+2$ ist nicht $-7$. Plus führt nach rechts: $-5+2=-3$.`, r`$-5+2$ no es $-7$. Sumar lleva a la derecha: $-5+2=-3$.`, r`$-5+2$ is not $-7$. Plus takes you to the right: $-5+2=-3$.`)] },
    { titel: t('Ein Minus verloren', 'Perder un menos', 'Losing a minus'), text: [t(r`$4-(-6)$ ist nicht $-2$. Zwei Minuszeichen hintereinander werden zu plus: $4+6=10$.`, r`$4-(-6)$ no es $-2$. Dos signos menos seguidos se convierten en más: $4+6=10$.`, r`$4-(-6)$ is not $-2$. Two minus signs in a row turn into plus: $4+6=10$.`)] },
  ],
  aufgaben: [
    { id: 'gefrierfach', niveau: 1, punkte: 4, rechner: false,
      titel: t('Kalt, kälter, am kältesten', 'Frío, más frío, el más frío', 'Cold, colder, coldest'),
      aufgabe: [t(r`Im Kühlschrank sind es $4$ °C, im Gefrierfach $-18$ °C und auf dem Balkon $-5$ °C.`, r`En el refrigerador hay $4$ °C; en el congelador, $-18$ °C, y en el balcón, $-5$ °C.`, r`It is $4$ °C in the fridge, $-18$ °C in the freezer and $-5$ °C on the balcony.`)],
      felder: [
        wahl(t('Welche Reihenfolge geht von kalt nach warm?', '¿Qué orden va de frío a cálido?', 'Which order goes from cold to warm?'), [r`$4,\ -5,\ -18$`, r`$-5,\ -18,\ 4$`, r`$-18,\ -5,\ 4$`], 2, () => [[4, -5, -18], [-5, -18, 4], [-18, -5, 4]].findIndex((w) => w.every((x, i) => !i || x > w[i - 1])), { warum: [t('Das ist genau umgekehrt.', 'Es justo al revés.', 'That is exactly the other way round.'), t(r`$-18$ ist kälter als $-5$.`, r`$-18$ es más frío que $-5$.`, r`$-18$ is colder than $-5$.`), null] }),
        zahl(t('Wie groß ist der Unterschied zwischen Kühlschrank und Gefrierfach?', '¿Cuál es la diferencia entre el refrigerador y el congelador?', 'What is the difference between the fridge and the freezer?'), 22, () => abstand(4, -18), { einheit: '°C', fallen: [[14, t(r`Zwischen beiden liegt die $0$. Zähle erst bis $0$ und dann weiter.`, r`Entre los dos está el $0$. Cuenta primero hasta $0$ y luego sigue.`, r`$0$ lies between them. Count to $0$ first, then keep going.`), () => 18 - 4]] }),
        zahl(t(r`Die Tür vom Gefrierfach bleibt offen. Die Temperatur steigt um $7$ °C. Wie viel Grad sind es dann?`, r`La puerta del congelador queda abierta. La temperatura sube $7$ °C. ¿Cuántos grados hay entonces?`, r`The freezer door is left open. The temperature rises by $7$ °C. What is it then?`), -11, () => gehe(-18, 7), { einheit: '°C', fallen: [[-25, t('Es wird wärmer, also nach rechts.', 'Se calienta, así que vas a la derecha.', 'It gets warmer, so go right.'), () => -18 - 7], [11, t(r`$7$ Schritte reichen nicht bis zur $0$.`, r`$7$ pasos no alcanzan para llegar a $0$.`, r`$7$ steps are not enough to reach $0$.`), () => 18 - 7]] }),
        zahl(t(r`Auf dem Balkon wird es in der Nacht um $4.5$ °C kälter. Wie viel Grad sind es dann?`, r`En el balcón, la temperatura baja $4.5$ °C durante la noche. ¿Cuántos grados hay entonces?`, r`On the balcony it gets $4.5$ °C colder during the night. What is the temperature then?`), -9.5, () => gehe(-5, -4.5), { einheit: '°C', fallen: [[-0.5, t('Das wäre wärmer. Kälter heißt nach links.', 'Eso sería más cálido. Más frío es hacia la izquierda.', 'That would be warmer. Colder means left.'), () => -5 + 4.5]] }),
      ],
      tipp: t('Stell dir ein Thermometer vor. Unten ist es kalt.', 'Imagina un termómetro. Abajo hace frío.', 'Picture a thermometer. It is cold at the bottom.'),
      schritte: [
        s(t('Ordnen', 'Ordenar', 'Order'), r`$$-18<-5<4$$`),
        s(t('Unterschied', 'Diferencia', 'Difference'), t(r`$18$ bis zur $0$ und noch $4$ weiter:`, r`$18$ hasta el $0$ y $4$ más:`, r`$18$ to reach $0$ and $4$ more:`), r`$$4-(-18)=4+18=22$$`),
        s(t('Wärmer', 'Más cálido', 'Warmer'), r`$$-18+7=-11$$`),
        s(t('Kälter', 'Más frío', 'Colder'), r`$$-5-4.5=-9.5$$`),
      ] },
    { id: 'spiegel', niveau: 1, punkte: 5, rechner: false,
      titel: t('Zahlen ablesen und spiegeln', 'Leer números y reflejarlos', 'Reading and mirroring numbers'),
      aufgabe: [t(r`Auf dieser Zahlengeraden ist nur jede zweite Zahl beschriftet. $A$, $B$ und $C$ liegen genau in der Mitte zwischen zwei Strichen.`, r`En esta recta numérica solo aparece un número de cada dos. $A$, $B$ y $C$ están justo en el medio entre dos marcas.`, r`On this number line only every second number is labelled. $A$, $B$ and $C$ are exactly halfway between two marks.`),
        { figur: zahlengerade(-6, 6, { schritt: 2, punkte: [[-5, 'A'], [-1, 'B'], [3, 'C']] }), alt: t('Zahlengerade von −6 bis 6 mit Strichen in Zweierschritten. A liegt zwischen −6 und −4, B zwischen −2 und 0, C zwischen 2 und 4.', 'Recta numérica de −6 a 6 con marcas de dos en dos. A está entre −6 y −4, B entre −2 y 0, y C entre 2 y 4.', 'Number line from −6 to 6 with marks in steps of two. A is between −6 and −4, B between −2 and 0, and C between 2 and 4.') }],
      felder: [
        zahl(t(r`Welche Zahl gehört zu $A$?`, r`¿Qué número corresponde a $A$?`, r`Which number belongs to $A$?`), -5, () => (-6 + -4) / 2, { fallen: [[-7, t(r`$A$ liegt rechts von $-6$, also näher an der $0$.`, r`$A$ está a la derecha de $-6$, es decir, más cerca del $0$.`, r`$A$ is to the right of $-6$, so closer to $0$.`), () => -6 - 1], [5, t('Links von der Null steht ein Minus.', 'A la izquierda del cero va un menos.', 'To the left of zero there is a minus.')]] }),
        zahl(t(r`Wie weit ist es von $A$ bis $C$?`, r`¿Qué distancia hay de $A$ a $C$?`, r`How far is it from $A$ to $C$?`), 8, () => abstand(-5, 3), { fallen: [[2, t(r`Rechne $3-(-5)$, nicht $5-3$.`, r`Calcula $3-(-5)$, no $5-3$.`, r`Work out $3-(-5)$, not $5-3$.`), () => 5 - 3], [4, t('Ein Abschnitt zwischen zwei Strichen zählt zwei.', 'Un tramo entre dos marcas vale dos.', 'One section between two marks counts as two.'), () => 8 / 2]] }),
        zahl(t(r`Welche Zahl liegt genau in der Mitte zwischen $B$ und $C$?`, r`¿Qué número está justo en el medio entre $B$ y $C$?`, r`Which number is exactly halfway between $B$ and $C$?`), 1, () => gehe(-1, abstand(-1, 3) / 2), { fallen: [[2, t(r`Das ist der halbe Abstand. Geh ihn von $B$ aus nach rechts.`, r`Esa es la mitad de la distancia. Avánzala desde $B$ hacia la derecha.`, r`That is half the distance. Walk it to the right from $B$.`), () => (3 + 1) / 2]] }),
        menge(t(r`Welche beiden Zahlen haben den Betrag $4.5$?`, r`¿Qué dos números tienen valor absoluto $4.5$?`, r`Which two numbers have the absolute value $4.5$?`), [-4.5, 4.5], (m) => m.nullstellen((x) => Math.abs(x) - 4.5, -20, 20)),
      ],
      tipp: t('Der Abstand zwischen zwei Strichen ist 2.', 'La distancia entre dos marcas es 2.', 'The distance between two marks is 2.'),
      schritte: [
        s(t('Ablesen', 'Leer', 'Read off'), t(r`$A$ liegt in der Mitte zwischen $-6$ und $-4$, also bei $-5$. $B$ ist $-1$ und $C$ ist $3$.`, r`$A$ está en el medio entre $-6$ y $-4$, es decir, en $-5$. $B$ es $-1$ y $C$ es $3$.`, r`$A$ is halfway between $-6$ and $-4$, so at $-5$. $B$ is $-1$ and $C$ is $3$.`)),
        s(t('Abstand', 'Distancia', 'Distance'), r`$$3-(-5)=3+5=8$$`),
        s(t('Die Mitte', 'El punto medio', 'The middle'), t(r`Von $-1$ bis $3$ sind es $4$ Schritte. Geh die Hälfte:`, r`De $-1$ a $3$ hay $4$ pasos. Avanza la mitad:`, r`From $-1$ to $3$ there are $4$ steps. Go half of them:`), r`$$-1+2=1$$`),
        s(t('Betrag', 'Valor absoluto', 'Absolute value'), t(r`Beide Zahlen sind $4.5$ von der $0$ entfernt: $-4.5$ und $4.5$.`, r`Los dos números están a $4.5$ del $0$: $-4.5$ y $4.5$.`, r`Both numbers are $4.5$ away from $0$: $-4.5$ and $4.5$.`)),
      ] },
    { id: 'zeichen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Erst vereinfachen, dann gehen', 'Primero simplifica, luego camina', 'Simplify first, then walk'),
      aufgabe: [t('Mach aus zwei Zeichen hintereinander zuerst ein Zeichen.', 'Si hay dos signos seguidos, conviértelos primero en uno solo.', 'If there are two signs in a row, turn them into one sign first.')],
      felder: [
        zahl(r`$7-(-5)=$`, 12, () => gehe(7, 5), { fallen: [[2, t('Minus und minus hintereinander wird zu plus.', 'Dos signos menos seguidos se convierten en más.', 'Two minus signs in a row turn into plus.'), () => 7 - 5]] }),
        zahl(r`$-8+(-6)=$`, -14, () => gehe(-8, -6), { fallen: [[-2, t(r`$-6$ dazu heißt: nach links gehen.`, r`Sumar $-6$ es ir hacia la izquierda.`, r`Adding $-6$ means going left.`), () => -8 + 6], [14, t(r`Du startest links von der $0$ und gehst noch weiter nach links.`, r`Empiezas a la izquierda del $0$ y sigues hacia la izquierda.`, r`You start left of $0$ and go even further left.`), () => 8 + 6]] }),
        zahl(r`$-9-(-4)=$`, -5, () => gehe(-9, 4), { fallen: [[-13, t(r`$-(-4)$ wird zu $+4$.`, r`$-(-4)$ se convierte en $+4$.`, r`$-(-4)$ turns into $+4$.`), () => -9 - 4], [5, t(r`$4$ Schritte reichen nicht bis über die $0$.`, r`$4$ pasos no alcanzan para pasar el $0$.`, r`$4$ steps are not enough to pass $0$.`), () => 9 - 4]] }),
        zahl(r`$-2.5-1.8=$`, -4.3, () => gehe(-2.5, -1.8), { fallen: [[-0.7, t('Minus führt nach links, also weiter weg von der Null.', 'Restar lleva a la izquierda, es decir, más lejos del cero.', 'Minus takes you left, so further away from zero.'), () => -2.5 + 1.8], [4.3, t(r`Das Ergebnis liegt links von der $0$.`, r`El resultado está a la izquierda del $0$.`, r`The result is to the left of $0$.`), () => 2.5 + 1.8]] }),
      ],
      tipp: t('Frag dich: Wo starte ich, und in welche Richtung gehe ich?', 'Pregúntate: ¿dónde empiezo y hacia qué lado voy?', 'Ask yourself: where do I start, and which way do I go?'),
      schritte: [
        s(t('Karte weg', 'Quitar una carta', 'Take a card away'), r`$$7-(-5)=7+5=12$$`),
        s(t('Karte dazu', 'Recibir una carta', 'Get a card'), r`$$-8+(-6)=-8-6=-14$$`),
        s(t('Von links nach rechts', 'De izquierda a derecha', 'From left to right'), r`$$-9-(-4)=-9+4=-5$$`),
        s(t('Weiter nach links', 'Más a la izquierda', 'Further left'), r`$$-2.5-1.8=-4.3$$`),
      ] },
    { id: 'zeitzonen', niveau: 2, punkte: 5, rechner: false,
      titel: t('Wie spät ist es in Lima?', '¿Qué hora es en Lima?', 'What time is it in Lima?'),
      aufgabe: [t('Jede Stadt hat im Januar einen Zeitunterschied zur Weltzeit UTC. Plus heißt: Die Uhr geht vor. Minus heißt: Die Uhr geht nach. Alle Uhren zählen von 0 bis 24.', 'En enero, cada ciudad tiene una diferencia con la hora universal UTC. Más significa que el reloj va adelantado. Menos significa que va atrasado. Todos los relojes cuentan de 0 a 24.', 'In January, each city has a time difference from world time, UTC. Plus means the clock is ahead. Minus means it is behind. All clocks count from 0 to 24.'),
        { tabelle: [[t('Stadt', 'Ciudad', 'City'), t('Stunden zu UTC', 'Horas respecto a UTC', 'Hours from UTC')], ...STADT.map(([n, h]) => [n, `$${h > 0 ? '+' : ''}${h}$`])] }],
      felder: [
        zahl(t(r`Wie viele Stunden liegen zwischen Seattle und Tokio?`, r`¿Cuántas horas de diferencia hay entre Seattle y Tokio?`, r`How many hours are there between Seattle and Tokyo?`), 17, () => abstand(-8, 9), { einheit: 'h', fallen: [[1, t(r`Eine Stadt liegt links, eine rechts von der $0$. Zähle über die $0$ hinweg.`, r`Una ciudad está a la izquierda del $0$ y la otra, a la derecha. Cuenta pasando por el $0$.`, r`One city is left of $0$, the other right of it. Count across $0$.`), () => 9 - 8]] }),
        zahl(t(r`In Berlin ist es $15$ Uhr. Wie viel Uhr ist es in Lima?`, r`En Berlín son las $15$ horas. ¿Qué hora es en Lima?`, r`The clocks in Berlin show $15$ hours. What hour is it in Lima?`), 9, () => gehe(15, -1, -5), { fallen: [[21, t('In Lima ist es früher als in Berlin, nicht später.', 'En Lima es más temprano que en Berlín, no más tarde.', 'It is earlier in Lima than in Berlin, not later.'), () => 15 + 6], [11, t(r`Zwischen $-5$ und $1$ liegen $6$ Stunden, nicht $4$.`, r`Entre $-5$ y $1$ hay $6$ horas, no $4$.`, r`There are $6$ hours between $-5$ and $1$, not $4$.`), () => 15 - 4]] }),
        zahl(t(r`In Lima ist es $20$ Uhr. Wie viel Uhr ist es in Buenos Aires?`, r`En Lima son las $20$ horas. ¿Qué hora es en Buenos Aires?`, r`The clocks in Lima show $20$ hours. What hour is it in Buenos Aires?`), 22, () => gehe(20, 5, -3), { fallen: [[18, t(r`$-3$ liegt rechts von $-5$. In Buenos Aires ist es also später.`, r`$-3$ está a la derecha de $-5$. En Buenos Aires es más tarde.`, r`$-3$ is to the right of $-5$. So it is later in Buenos Aires.`), () => 20 - 2]] }),
        zahl(t(r`In Teheran ist es $6.5$ Stunden später als in Buenos Aires. Welche Zahl steht dort in der Tabelle?`, r`En Teherán es $6.5$ horas más tarde que en Buenos Aires. ¿Qué número le corresponde en la tabla?`, r`In Tehran it is $6.5$ hours later than in Buenos Aires. Which number would the table show for it?`), 3.5, () => gehe(-3, 6.5), { fallen: [[-9.5, t('Später heißt plus.', 'Más tarde significa más.', 'Later means plus.'), () => -3 - 6.5], [9.5, t(r`Du startest bei $-3$, nicht bei $3$.`, r`Empiezas en $-3$, no en $3$.`, r`You start at $-3$, not at $3$.`), () => 3 + 6.5]] }),
      ],
      tipp: t('Zeichne eine Zahlengerade und trage die Städte ein.', 'Dibuja una recta numérica y ubica las ciudades.', 'Draw a number line and mark the cities.'),
      schritte: [
        s(t('Der größte Abstand', 'La mayor distancia', 'The largest distance'), r`$$9-(-8)=9+8=17$$`),
        s(t('Von Berlin nach Lima', 'De Berlín a Lima', 'From Berlin to Lima'), t(r`Lima liegt $1-(-5)=6$ Stunden zurück:`, r`Lima va $1-(-5)=6$ horas atrás:`, r`Lima is $1-(-5)=6$ hours behind:`), r`$$15-6=9$$`),
        s(t('Von Lima nach Buenos Aires', 'De Lima a Buenos Aires', 'From Lima to Buenos Aires'), t(r`Der Unterschied ist $-3-(-5)=2$ Stunden:`, r`La diferencia es de $-3-(-5)=2$ horas:`, r`The difference is $-3-(-5)=2$ hours:`), r`$$20+2=22$$`),
        s(t('Teheran', 'Teherán', 'Tehran'), r`$$-3+6.5=3.5$$`),
      ] },
    { id: 'golf', niveau: 2, punkte: 5, rechner: false,
      titel: t('Wer braucht weniger Schläge?', '¿Quién necesita menos golpes?', 'Who needs fewer strokes?'),
      aufgabe: [t(r`Beim Golf zählt man, wie viele Schläge jemand über oder unter der Vorgabe liegt. $-3$ heißt: drei Schläge weniger als vorgegeben. Die **kleinste** Summe gewinnt.`, r`En el golf se cuenta cuántos golpes está alguien por encima o por debajo de lo previsto. $-3$ significa tres golpes menos. Gana la suma **menor**.`, r`In golf you count how many strokes someone is above or below the target. $-3$ means three strokes fewer than the target. The **smallest** total wins.`),
        { tabelle: [[t('Runde', 'Ronda', 'Round'), 'Mara', 'Till'], ['1', r`$-3$`, r`$+1$`], ['2', r`$+2$`, r`$-5$`], ['3', r`$-4$`, r`$-2$`], ['4', '?', r`$+3$`]] }],
      felder: [
        zahl(t(r`Wo steht Mara nach drei Runden?`, r`¿Cuánto lleva Mara después de tres rondas?`, r`What is Mara’s total after three rounds?`), -5, () => gehe(-3, 2, -4), { fallen: [[-9, t(r`Die Runde $+2$ geht nach rechts.`, r`La ronda $+2$ va hacia la derecha.`, r`The $+2$ round goes to the right.`), () => -3 - 2 - 4], [3, t(r`$-4$ geht nach links.`, r`$-4$ va hacia la izquierda.`, r`$-4$ goes to the left.`), () => -3 + 2 + 4]] }),
        wahl(t('Wer führt nach drei Runden?', '¿Quién va ganando después de tres rondas?', 'Who is leading after three rounds?'), ['Mara', 'Till', t('beide gleich', 'los dos igual', 'both the same')], 1, () => { const a = gehe(-3, 2, -4), b = gehe(1, -5, -2); return a < b ? 0 : a > b ? 1 : 2; }, { warum: [t(r`$-5$ ist größer als $-6$. Beim Golf zählt die kleinere Zahl.`, r`$-5$ es mayor que $-6$. En el golf cuenta el número menor.`, r`$-5$ is greater than $-6$. In golf the smaller number counts.`), null, t(r`Rechne Tills Summe noch einmal: $1-5-2$.`, r`Vuelve a calcular la suma de Till: $1-5-2$.`, r`Work out Till’s total again: $1-5-2$.`)] }),
        zahl(t('Was ist Tills Summe nach allen vier Runden?', '¿Cuál es la suma de Till después de las cuatro rondas?', 'What is Till’s total after all four rounds?'), -3, () => gehe(1, -5, -2, 3), { fallen: [[-9, t(r`Die letzte Runde ist $+3$, nicht $-3$.`, r`La última ronda es $+3$, no $-3$.`, r`The last round is $+3$, not $-3$.`), () => 1 - 5 - 2 - 3]] }),
        zahl(t(r`Mara gewinnt am Ende mit genau einem Schlag Vorsprung. Was hat sie in Runde $4$ gespielt?`, r`Mara gana al final por un solo golpe. ¿Qué resultado tuvo en la ronda $4$?`, r`In the end Mara wins by exactly one stroke. What was her score in round $4$?`), 1, (m) => m.nullstellen((x) => -5 + x - (-3 - 1), -20, 20)[0], { fallen: [[3, t(r`Einen Schlag **weniger** heißt $-4$, nicht $-2$.`, r`Un golpe **menos** es $-4$, no $-2$.`, r`One stroke **fewer** means $-4$, not $-2$.`), () => -2 + 5], [-1, t(r`Mara muss von $-5$ nach $-4$ kommen. Das geht nach rechts.`, r`Mara debe pasar de $-5$ a $-4$. Eso es hacia la derecha.`, r`Mara has to get from $-5$ to $-4$. That is to the right.`), () => -5 + 4]] }),
      ],
      tipp: t('Rechne Runde für Runde und schreib jeden Zwischenstand auf.', 'Calcula ronda por ronda y anota cada resultado.', 'Work round by round and write down each total.'),
      schritte: [
        s(t('Mara', 'Mara', 'Mara'), r`$$-3+2-4=-1-4=-5$$`),
        s(t('Till nach drei Runden', 'Till después de tres rondas', 'Till after three rounds'), r`$$1-5-2=-4-2=-6$$`, t(r`$-6<-5$, also führt Till.`, r`$-6<-5$, así que gana Till por ahora.`, r`$-6<-5$, so Till is leading.`)),
        s(t('Till am Ende', 'Till al final', 'Till at the end'), r`$$-6+3=-3$$`),
        s(t('Maras letzte Runde', 'La última ronda de Mara', 'Mara’s last round'), t(r`Einen Schlag besser als $-3$ ist $-4$. Von $-5$ bis $-4$ ist es ein Schritt nach rechts:`, r`Un golpe mejor que $-3$ es $-4$. De $-5$ a $-4$ hay un paso a la derecha:`, r`One stroke better than $-3$ is $-4$. From $-5$ to $-4$ is one step to the right:`), r`$$-5+1=-4$$`),
      ] },
    { id: 'lange-summe', niveau: 3, punkte: 4, rechner: false,
      titel: t('Lange Summen, kurze Wege', 'Sumas largas, caminos cortos', 'Long sums, short cuts'),
      aufgabe: [t('Niemand will hier Zahl für Zahl rechnen. Suche Paare, die sich zu null ergänzen.', 'Nadie quiere sumar aquí número por número. Busca parejas que juntas den cero.', 'Nobody wants to add these one by one. Look for pairs that make zero together.')],
      felder: [
        zahl(t(r`Addiere alle ganzen Zahlen von $-20$ bis $22$.`, r`Suma todos los números enteros de $-20$ a $22$.`, r`Add all the whole numbers from $-20$ to $22$.`), 43, () => { let p = 0; for (let i = -20; i <= 22; i++) p += i; return p; }, { fallen: [[22, t(r`Zu $21$ und zu $22$ gibt es keine Gegenzahl in der Liste.`, r`Ni $21$ ni $22$ tienen su opuesto en la lista.`, r`Neither $21$ nor $22$ has its opposite in the list.`)], [2, t(r`$22-20$ sind nur die beiden Enden. Was ist mit den Zahlen dazwischen?`, r`$22-20$ son solo los dos extremos. ¿Y los números de en medio?`, r`$22-20$ is only the two ends. What about the numbers in between?`), () => 22 - 20]] }),
        zahl(t(r`Du beginnst bei $-15$ und addierst der Reihe nach $-14$, $-13$ und so weiter. Bei welcher Zahl ist die Summe genau $0$?`, r`Empiezas en $-15$ y vas sumando $-14$, $-13$ y así sucesivamente. ¿Con qué número la suma llega justo a $0$?`, r`You start at $-15$ and add $-14$, $-13$ and so on, one after another. At which number is the total exactly $0$?`), 15, () => { let p = -15, i = -15; while (p !== 0) { i++; p += i; } return i; }, { fallen: [[0, t(r`Bei der Zahl $0$ liegt die Summe weit unter null. Jetzt müssen die Gegenzahlen kommen.`, r`Al llegar al $0$, la suma está muy por debajo de cero. Ahora faltan los opuestos.`, r`When you reach $0$, the total is far below zero. Now the opposites have to come.`)]] }),
        zahl(r`$-1+2-3+4-5+6-7+8-9+10=$`, 5, () => Array.from({ length: 10 }, (_, i) => (i % 2 ? i + 1 : -i - 1)).reduce((a, b) => a + b), { fallen: [[1, t('Das ist nur ein Paar. Wie viele Paare gibt es?', 'Eso es una sola pareja. ¿Cuántas parejas hay?', 'That is only one pair. How many pairs are there?'), () => -1 + 2], [10, t('Es sind zehn Zahlen, aber nur halb so viele Paare.', 'Son diez números, pero solo la mitad de parejas.', 'There are ten numbers, but only half as many pairs.')]] }),
      ],
      tipp: t(r`Zu $-20$ gehört $20$. Welche Zahlen bleiben ohne Partner?`, r`Con $-20$ va $20$. ¿Qué números quedan sin pareja?`, r`$-20$ goes with $20$. Which numbers are left without a partner?`),
      schritte: [
        s(t('Paare zu null', 'Parejas que dan cero', 'Pairs that make zero'), t(r`Von $-20$ bis $20$ hebt sich alles auf. Übrig bleiben:`, r`De $-20$ a $20$ todo se anula. Quedan:`, r`From $-20$ to $20$ everything cancels. What is left is:`), r`$$21+22=43$$`),
        s(t('Der Partner von −15', 'La pareja de −15', 'The partner of −15'), t(r`Erst mit $15$ hat jede Zahl ihre Gegenzahl.`, r`Solo con $15$ cada número tiene su opuesto.`, r`Only with $15$ does every number have its opposite.`)),
        s(t('Paare zu eins', 'Parejas que dan uno', 'Pairs that make one'), t(r`$-1+2=1$, $-3+4=1$ und so weiter. Es sind $5$ Paare, also ist die Summe $5$.`, r`$-1+2=1$, $-3+4=1$ y así sucesivamente. Son $5$ parejas, así que la suma es $5$.`, r`$-1+2=1$, $-3+4=1$ and so on. There are $5$ pairs, so the total is $5$.`)),
      ] },
  ],
};
