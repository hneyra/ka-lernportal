import { t, r, s, zahl, menge, wahl, zahlengerade } from '../../../helfer.mjs';

/** Alle ganzen Zahlen von a bis b, für die p gilt */
const alle = (a, b, p) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);
/** Geht vom Start aus Schritt für Schritt nach rechts (positiv) oder links (negativ) */
const gehe = (ort, ...wege) => { for (const w of wege) for (let i = 0; i < Math.abs(w); i++) ort += Math.sign(w); return ort; };

export default {
  id: 'ganze-zahlen', reihe: 80, bereich: 'zahlen', farbe: 'pink', vorher: [],
  slug: t('ganze-zahlen', 'numeros-enteros', 'integers'),
  titel: t('Ganze Zahlen: auch unter null', 'Números enteros: también bajo cero', 'Integers: below zero too'),
  kurz: t(
    'Negative Zahlen auf der Zahlengeraden finden und mit ihnen in allen vier Rechenarten rechnen.',
    'Ubicar números negativos en la recta numérica y hacer con ellos las cuatro operaciones.',
    'Finding negative numbers on the number line and using all four operations with them.',
  ),
  suche: t(
    'ganze Zahlen negative Zahlen Minuszahlen Zahlengerade unter null addieren subtrahieren multiplizieren dividieren Vorzeichen Vorzeichenregel minus mal minus',
    'números enteros negativos bajo cero recta numérica sumar restar multiplicar dividir signo regla de los signos menos por menos',
    'integers negative numbers below zero number line add subtract multiply divide sign rule minus times minus',
  ),
  merke: [
    { titel: t('Links von der Null geht es weiter', 'A la izquierda del cero también hay números', 'The numbers go on to the left of zero'), text: [
      { figur: zahlengerade(-5, 5, { punkte: [[-4, 'A'], [-1, 'B']] }), alt: t('Zahlengerade von −5 bis 5. A liegt bei −4, B bei −1.', 'Recta numérica de −5 a 5. A está en −4 y B en −1.', 'Number line from −5 to 5. A is at −4 and B is at −1.') },
      t(r`Links von der $0$ stehen die **negativen** Zahlen: $-1$, $-2$, $-3$ … Zusammen mit $0$, $1$, $2$, $3$ … heißen sie **ganze Zahlen**.`, r`A la izquierda del $0$ están los números **negativos**: $-1$, $-2$, $-3$… Junto con $0$, $1$, $2$, $3$… se llaman **números enteros**.`, r`To the left of $0$ are the **negative** numbers: $-1$, $-2$, $-3$ … Together with $0$, $1$, $2$, $3$ … they are called **integers**.`),
    ] },
    { titel: t('Weiter links ist kleiner', 'Más a la izquierda es menor', 'Further left is smaller'), text: [
      t(r`$A=-4$ liegt links von $B=-1$. Also ist $-4$ kleiner als $-1$.`, r`$A=-4$ está a la izquierda de $B=-1$. Entonces $-4$ es menor que $-1$.`, r`$A=-4$ is to the left of $B=-1$. So $-4$ is less than $-1$.`),
      r`$$-4<-1<0<3$$`,
    ] },
    { titel: t('Plus nach rechts, minus nach links', 'Más hacia la derecha, menos hacia la izquierda', 'Plus goes right, minus goes left'), text: [
      { figur: zahlengerade(-5, 5, { spruenge: [[3, -2]] }), alt: t('Zahlengerade von −5 bis 5. Ein Bogen mit −5 führt von 3 nach links zu −2.', 'Recta numérica de −5 a 5. Un arco con −5 va de 3 hacia la izquierda hasta −2.', 'Number line from −5 to 5. An arc labelled −5 goes from 3 to the left to −2.') },
      t(r`Starte bei $3$ und geh $5$ Schritte nach links. Du kommst bei $-2$ an: $3-5=-2$.`, r`Empieza en $3$ y avanza $5$ pasos a la izquierda. Llegas a $-2$: $3-5=-2$.`, r`Start at $3$ and go $5$ steps to the left. You arrive at $-2$: $3-5=-2$.`),
    ] },
    { titel: t('Eine negative Zahl abziehen', 'Restar un número negativo', 'Subtracting a negative number'), text: [
      t('Schau dir das Muster an. Du ziehst jedes Mal 1 weniger ab. Das Ergebnis wird jedes Mal um 1 größer.', 'Mira el patrón. Cada vez restas 1 menos. El resultado aumenta cada vez en 1.', 'Look at the pattern. Each time you subtract 1 less. Each time the answer goes up by 1.'),
      r`$$\begin{aligned}5-2&=3\\5-1&=4\\5-0&=5\\5-(-1)&=6\\5-(-2)&=7\end{aligned}$$`,
      t(r`Eine negative Zahl abziehen ist also dasselbe wie **plus**: $5-(-2)=5+2$. Und eine negative Zahl dazuzählen ist dasselbe wie **minus**: $5+(-2)=5-2$.`, r`Entonces, restar un número negativo es lo mismo que **sumar**: $5-(-2)=5+2$. Y sumar un número negativo es lo mismo que **restar**: $5+(-2)=5-2$.`, r`So subtracting a negative number is the same as **plus**: $5-(-2)=5+2$. And adding a negative number is the same as **minus**: $5+(-2)=5-2$.`),
    ] },
    { titel: t('Malnehmen: gleich oft gehen', 'Multiplicar: repetir pasos', 'Multiplying: repeat the steps'), text: [
      t(r`$3\mal(-4)$ heißt: dreimal $4$ Schritte nach links. Das ergibt $-12$.`, r`$3\mal(-4)$ significa tres veces $4$ pasos a la izquierda. Da $-12$.`, r`$3\mal(-4)$ means three times $4$ steps to the left. That gives $-12$.`),
      t(r`Und minus mal minus? Auch hier hilft ein Muster. Das Ergebnis wird jedes Mal um $4$ größer:`, r`¿Y menos por menos? Otra vez ayuda un patrón. El resultado aumenta cada vez en $4$:`, r`And minus times minus? A pattern helps here too. The answer goes up by $4$ each time:`),
      r`$$\begin{aligned}2\mal(-4)&=-8\\1\mal(-4)&=-4\\0\mal(-4)&=0\\(-1)\mal(-4)&=4\end{aligned}$$`,
    ] },
    { titel: t('Vorzeichen bei mal und geteilt', 'Los signos al multiplicar y dividir', 'Signs when multiplying and dividing'), text: [
      t(r`**Gleiche** Vorzeichen: Das Ergebnis ist positiv. **Verschiedene** Vorzeichen: Das Ergebnis ist negativ. Bei geteilt gilt dasselbe.`, r`Signos **iguales**: el resultado es positivo. Signos **distintos**: el resultado es negativo. Al dividir vale lo mismo.`, r`**Same** signs: the answer is positive. **Different** signs: the answer is negative. Division works the same way.`),
      r`$$(-6)\mal(-3)=18$$`, r`$$(-18)\geteilt3=-6$$`,
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Zoe hat bei einem Quiz $4$ Punkte. Sie verliert $7$ Punkte und gewinnt danach $2$. Wie viele Punkte hat sie jetzt?`, r`Zoe tiene $4$ puntos en un concurso. Pierde $7$ puntos y después gana $2$. ¿Cuántos puntos tiene ahora?`, r`Zoe has $4$ points in a quiz. She loses $7$ points and then wins $2$. How many points does she have now?`)],
    schritte: [
      s(t('Verlieren: nach links', 'Perder: hacia la izquierda', 'Losing: go left'), t(r`$4$ Schritte bis zur $0$, dann noch $3$ weiter:`, r`$4$ pasos hasta el $0$ y $3$ más:`, r`$4$ steps to $0$, then $3$ more:`), r`$$4-7=-3$$`, { figur: zahlengerade(-4, 5, { spruenge: [[4, -3]] }), alt: t('Zahlengerade von −4 bis 5. Ein Bogen mit −7 führt von 4 nach links zu −3.', 'Recta numérica de −4 a 5. Un arco con −7 va de 4 hacia la izquierda hasta −3.', 'Number line from −4 to 5. An arc labelled −7 goes from 4 to the left to −3.') }),
      s(t('Gewinnen: nach rechts', 'Ganar: hacia la derecha', 'Winning: go right'), r`$$-3+2=-1$$`),
    ],
    antwort: t(r`Zoe hat jetzt $-1$ Punkt. Ihr fehlt ein Punkt bis zur Null.`, r`Zoe tiene ahora $-1$ punto; le falta uno para llegar a cero.`, r`Zoe now has $-1$ point, so she is one point short of zero.`),
  },
  fehler: [
    { titel: t('Größere Ziffer, größere Zahl?', '¿Cifra mayor, número mayor?', 'Larger digit, larger number?'), text: [t(r`$-6$ ist kleiner als $-2$, denn $-6$ liegt weiter links.`, r`$-6$ es menor que $-2$, porque $-6$ está más a la izquierda.`, r`$-6$ is less than $-2$, because $-6$ is further to the left.`)] },
    { titel: t('Das Minus am Anfang vergessen', 'Olvidar el menos del principio', 'Forgetting the minus at the start'), text: [t(r`Bei $-3+2$ startest du bei $-3$ und gehst $2$ nach rechts: $-1$. Es kommt nicht $-5$ heraus.`, r`En $-3+2$ empiezas en $-3$ y avanzas $2$ a la derecha: $-1$. No da $-5$.`, r`In $-3+2$ you start at $-3$ and go $2$ to the right: $-1$. The answer is not $-5$.`)] },
    { titel: t('„Minus und minus gibt plus“', '«Menos y menos da más»', '‘Two minuses make a plus’'), text: [t(r`Das gilt beim Malnehmen und bei zwei Zeichen **direkt** hintereinander wie in $5-(-2)$. Bei $-3-4$ gehst du zweimal nach links: $-7$.`, r`Eso vale al multiplicar y con dos signos **seguidos**, como en $5-(-2)$. En $-3-4$ vas dos veces a la izquierda: $-7$.`, r`That is true for multiplying and for two signs **right** next to each other, as in $5-(-2)$. In $-3-4$ you go left twice: $-7$.`)] },
  ],
  aufgaben: [
    { id: 'tordifferenz', niveau: 1, punkte: 4, rechner: false,
      titel: t('Die Tordifferenz', 'La diferencia de goles', 'The goal difference'),
      aufgabe: [t('Die Tordifferenz ist: geschossene Tore minus kassierte Tore.', 'La diferencia de goles es: goles a favor menos goles en contra.', 'The goal difference is: goals scored minus goals let in.'),
        { tabelle: [[t('Team', 'Equipo', 'Team'), t('geschossen', 'a favor', 'scored'), t('kassiert', 'en contra', 'let in')], [t('Rot', 'Rojo', 'Red'), r`$9$`, r`$16$`], [t('Blau', 'Azul', 'Blue'), r`$12$`, r`$8$`], [t('Grün', 'Verde', 'Green'), r`$10$`, r`$12$`]] }],
      felder: [
        zahl(t('Welche Tordifferenz hat Team Rot?', '¿Qué diferencia de goles tiene el equipo rojo?', 'What is the goal difference of the red team?'), -7, () => gehe(9, -16), { fallen: [[7, t('Team Rot hat mehr Tore kassiert als geschossen. Das Ergebnis liegt unter null.', 'El equipo rojo recibió más goles de los que hizo. El resultado está bajo cero.', 'The red team let in more goals than it scored. The answer is below zero.'), () => 16 - 9]] }),
        wahl(t('In welcher Reihenfolge stehen die Teams, von der besten zur schlechtesten Tordifferenz?', '¿En qué orden van los equipos, de la mejor a la peor diferencia?', 'What is the order of the teams, from the best to the worst goal difference?'), [t('Blau, Grün, Rot', 'Azul, verde, rojo', 'Blue, green, red'), t('Rot, Blau, Grün', 'Rojo, azul, verde', 'Red, blue, green'), t('Blau, Rot, Grün', 'Azul, rojo, verde', 'Blue, red, green')], 0, () => { const d = { R: 9 - 16, B: 12 - 8, G: 10 - 12 }, o = Object.keys(d).sort((a, b) => d[b] - d[a]).join(''); return ['BGR', 'RBG', 'BRG'].indexOf(o); }, { warum: [null, t(r`$-7$ ist die kleinste der drei Zahlen, nicht die größte.`, r`$-7$ es el menor de los tres números, no el mayor.`, r`$-7$ is the smallest of the three numbers, not the largest.`), t(r`$-2$ liegt weiter rechts als $-7$. Das ist besser.`, r`$-2$ está más a la derecha que $-7$. Es mejor.`, r`$-2$ is further to the right than $-7$. That is better.`)] }),
        zahl(t(r`Team Rot gewinnt sein nächstes Spiel $5:0$. Welche Tordifferenz hat es dann?`, r`El equipo rojo gana su siguiente partido $5:0$. ¿Qué diferencia tiene entonces?`, r`The red team wins its next match $5:0$. What is its goal difference then?`), -2, () => gehe(-7, 5), { fallen: [[-12, t('Geschossene Tore verbessern die Tordifferenz. Geh nach rechts.', 'Los goles a favor mejoran la diferencia. Ve a la derecha.', 'Goals scored improve the goal difference. Go right.'), () => -7 - 5], [2, t(r`Von $-7$ aus reichen $5$ Schritte nicht bis zur $0$.`, r`Desde $-7$, $5$ pasos no alcanzan para llegar al $0$.`, r`From $-7$, $5$ steps are not enough to reach $0$.`), () => 7 - 5]] }),
      ],
      tipp: t('Zeichne eine Zahlengerade und trage die drei Ergebnisse ein.', 'Dibuja una recta numérica y marca los tres resultados.', 'Draw a number line and mark the three answers.'),
      schritte: [
        s(t('Alle ausrechnen', 'Calcular todas', 'Work them all out'), r`$$9-16=-7$$`, r`$$12-8=4$$`, r`$$10-12=-2$$`),
        s(t('Ordnen', 'Ordenar', 'Order them'), r`$$4>-2>-7$$`, { figur: zahlengerade(-8, 6, { schritt: 2, punkte: [[-7, t('Rot', 'Rojo', 'Red')], [-2, t('Grün', 'Verde', 'Green')], [4, t('Blau', 'Azul', 'Blue')]] }), alt: t('Zahlengerade von −8 bis 6. Rot liegt bei −7, Grün bei −2, Blau bei 4.', 'Recta numérica de −8 a 6. Rojo está en −7, verde en −2 y azul en 4.', 'Number line from −8 to 6. Red is at −7, green at −2 and blue at 4.') }),
        s(t('Nach dem Sieg', 'Después de ganar', 'After the win'), r`$$-7+5=-2$$`),
      ] },
    { id: 'sprung-ablesen', niveau: 1, punkte: 4, rechner: false,
      titel: t('Welche Rechnung zeigt der Bogen?', '¿Qué cálculo muestra el arco?', 'Which calculation does the arc show?'),
      aufgabe: [t('Der Bogen führt von rechts nach links.', 'El arco va de derecha a izquierda.', 'The arc goes from right to left.'),
        { figur: zahlengerade(-6, 4, { spruenge: [[2, -5]] }), alt: t('Zahlengerade von −6 bis 4. Ein Bogen mit −7 führt von 2 nach links zu −5.', 'Recta numérica de −6 a 4. Un arco con −7 va de 2 hacia la izquierda hasta −5.', 'Number line from −6 to 4. An arc labelled −7 goes from 2 to the left to −5.') }],
      felder: [
        wahl(t('Welche Rechnung passt?', '¿Qué cálculo corresponde?', 'Which calculation fits?'), [r`$2-5=-3$`, r`$-5-7=-12$`, r`$2-7=-5$`, r`$7-2=5$`], 2, () => [[2, -5], [-5, -7], [2, -7], [7, -2]].findIndex(([a, w]) => a === 2 && gehe(a, w) === -5), { warum: [t(r`$-5$ ist das Ziel. Zähle, wie viele Schritte es sind.`, r`$-5$ es la llegada. Cuenta cuántos pasos son.`, r`$-5$ is where it ends. Count how many steps there are.`), t(r`Der Bogen startet bei $2$, nicht bei $-5$.`, r`El arco empieza en $2$, no en $-5$.`, r`The arc starts at $2$, not at $-5$.`), null, t(r`Der Bogen startet bei $2$ und endet unter null.`, r`El arco empieza en $2$ y termina bajo cero.`, r`The arc starts at $2$ and ends below zero.`)] }),
        zahl(t(r`Wie weit ist es von $-4$ bis $6$?`, r`¿Cuánto hay de $-4$ a $6$?`, r`How far is it from $-4$ to $6$?`), 10, () => alle(-3, 6, () => true).length, { fallen: [[2, t(r`Zwischen den beiden liegt die $0$. Zähle erst bis $0$, dann weiter.`, r`Entre los dos está el $0$. Cuenta primero hasta $0$ y luego sigue.`, r`$0$ is between them. Count to $0$ first, then go on.`), () => 6 - 4], [11, t('Zähle die Schritte, nicht die Striche.', 'Cuenta los pasos, no las marcas.', 'Count the steps, not the marks.'), () => alle(-4, 6, () => true).length]] }),
        zahl(t(r`Welche Zahl liegt genau in der Mitte zwischen $-4$ und $6$?`, r`¿Qué número está justo en medio de $-4$ y $6$?`, r`Which number is exactly halfway between $-4$ and $6$?`), 1, () => alle(-4, 6, (x) => x + 4 === 6 - x)[0], { fallen: [[0, t(r`Bis $-4$ sind es $4$ Schritte, bis $6$ sind es $6$.`, r`Hasta $-4$ hay $4$ pasos; hasta $6$ hay $6$.`, r`It is $4$ steps to $-4$, but $6$ steps to $6$.`)], [5, t(r`Das ist der halbe Weg. Geh ihn von $-4$ aus.`, r`Esa es la mitad de la distancia. Avánzala desde $-4$.`, r`That is half the distance. Go that far from $-4$.`), () => 10 / 2]] }),
      ],
      tipp: t('Lies zuerst den Start ab, dann das Ziel.', 'Lee primero el inicio y después la llegada.', 'Read off the start first, then the end.'),
      schritte: [
        s(t('Ablesen', 'Leer', 'Read off'), t(r`Der Start ist $2$, das Ziel ist $-5$. Es sind $7$ Schritte nach links.`, r`El inicio es $2$ y la llegada, $-5$. Son $7$ pasos a la izquierda.`, r`It starts at $2$ and ends at $-5$. It is $7$ steps to the left.`), r`$$2-7=-5$$`),
        s(t('Abstand', 'Distancia', 'Distance'), t(r`$4$ Schritte bis zur $0$ und $6$ weiter:`, r`$4$ pasos hasta el $0$ y $6$ más:`, r`$4$ steps to $0$ and $6$ more:`), r`$$4+6=10$$`),
        s(t('Mitte', 'Punto medio', 'Halfway'), t(r`Die Hälfte von $10$ ist $5$:`, r`La mitad de $10$ es $5$:`, r`Half of $10$ is $5$:`), r`$$-4+5=1$$`),
      ] },
    { id: 'vier-und-neun', niveau: 2, punkte: 4, rechner: false,
      titel: t('Immer 4 und 9', 'Siempre 4 y 9', 'Always 4 and 9'),
      aufgabe: [t('Viermal dieselben Ziffern, aber andere Zeichen. Überlege jedes Mal: Wo startest du? In welche Richtung gehst du?', 'Cuatro veces las mismas cifras, pero con otros signos. Piensa cada vez: ¿dónde empiezas? ¿Hacia dónde vas?', 'The same digits four times, but different signs. Think each time: where do you start? Which way do you go?')],
      felder: [
        zahl(r`$4-9=$`, -5, () => gehe(4, -9), { fallen: [[5, t(r`Das ist $9-4$. Hier startest du bei $4$.`, r`Eso es $9-4$. Aquí empiezas en $4$.`, r`That is $9-4$. Here you start at $4$.`), () => 9 - 4]] }),
        zahl(r`$-4-9=$`, -13, () => gehe(-4, -9), { fallen: [[13, t(r`Du startest links von der $0$ und gehst weiter nach links.`, r`Empiezas a la izquierda del $0$ y sigues a la izquierda.`, r`You start to the left of $0$ and go further left.`), () => 4 + 9], [-5, t(r`Der Start ist $-4$, nicht $4$.`, r`Empiezas en $-4$, no en $4$.`, r`You start at $-4$, not at $4$.`), () => 4 - 9]] }),
        zahl(r`$-4+9=$`, 5, () => gehe(-4, 9), { fallen: [[-13, t('Plus geht nach rechts.', 'Sumar es ir a la derecha.', 'Plus goes right.'), () => -4 - 9], [-5, t(r`$9$ Schritte nach rechts führen über die $0$ hinaus.`, r`$9$ pasos a la derecha pasan más allá del $0$.`, r`$9$ steps to the right take you past $0$.`), () => 4 - 9]] }),
        zahl(r`$4-(-9)=$`, 13, () => gehe(4, 9), { fallen: [[-5, t('Zwei Minuszeichen direkt hintereinander werden zu plus.', 'Dos signos menos seguidos se convierten en más.', 'Two minus signs right next to each other become plus.'), () => 4 - 9]] }),
      ],
      tipp: t('Hilft dir eine Zahlengerade? Zeichne sie kurz auf.', '¿Te ayuda una recta numérica? Haz un dibujo rápido.', 'Would a number line help? Make a quick sketch.'),
      schritte: [
        s(t('Start bei 4, nach links', 'Desde 4, a la izquierda', 'From 4, go left'), r`$$4-9=-5$$`),
        s(t('Start bei −4, nach links', 'Desde −4, a la izquierda', 'From −4, go left'), r`$$-4-9=-13$$`),
        s(t('Start bei −4, nach rechts', 'Desde −4, a la derecha', 'From −4, go right'), r`$$-4+9=5$$`),
        s(t('Erst die Zeichen zusammenfassen', 'Primero juntar los signos', 'Combine the signs first'), r`$$4-(-9)=4+9=13$$`),
      ] },
    { id: 'kuehlwagen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Der Kühlwagen', 'El camión refrigerado', 'The refrigerated lorry'),
      aufgabe: [t(r`In einem Kühlwagen sinkt die Temperatur jede Stunde um $3$ °C. Jetzt sind es $6$ °C.`, r`En un camión refrigerado, la temperatura baja $3$ °C cada hora. Ahora hay $6$ °C.`, r`In a refrigerated lorry, the temperature drops by $3$ °C every hour. Now it is $6$ °C.`)],
      felder: [
        wahl(t(r`Welche Rechnung zeigt, wie sich die Temperatur in $4$ Stunden ändert?`, r`¿Qué cálculo muestra cuánto cambia la temperatura en $4$ horas?`, r`Which calculation shows how the temperature changes in $4$ hours?`), [r`$4-3=1$`, r`$4\mal(-3)=-12$`, r`$(-4)\mal(-3)=12$`], 1, () => [4 - 3, 4 * -3, -4 * -3].indexOf(gehe(0, -3, -3, -3, -3)), { warum: [t(r`Es geht $4$-mal um $3$ nach unten, nicht nur einmal.`, r`Baja $4$ veces $3$ grados, no una sola vez.`, r`It drops by $3$ degrees $4$ times, not just once.`), null, t('Es wird kälter. Die Änderung ist also negativ.', 'Hace más frío. Entonces el cambio es negativo.', 'It gets colder. So the change is negative.')] }),
        zahl(t(r`Wie kalt ist es nach $4$ Stunden?`, r`¿Qué temperatura hay después de $4$ horas?`, r`How cold is it after $4$ hours?`), -6, () => gehe(6, -3, -3, -3, -3), { einheit: '°C', fallen: [[-12, t(r`Das ist nur die Änderung. Du startest bei $6$ °C.`, r`Eso es solo el cambio. Empiezas en $6$ °C.`, r`That is only the change. You start at $6$ °C.`), () => 4 * -3], [18, t('Die Temperatur sinkt.', 'La temperatura baja.', 'The temperature drops.'), () => 6 + 12]] }),
        zahl(t(r`Nach wie vielen Stunden sind es $-15$ °C?`, r`¿Después de cuántas horas hay $-15$ °C?`, r`After how many hours is it $-15$ °C?`), 7, () => alle(0, 20, (h) => 6 - 3 * h === -15)[0], { einheit: 'h', fallen: [[5, t(r`Von $6$ bis $-15$ sind es mehr als $15$ Grad.`, r`De $6$ a $-15$ hay más de $15$ grados.`, r`From $6$ to $-15$ it is more than $15$ degrees.`), () => 15 / 3], [3, t(r`Von $6$ bis $-15$ sind es $21$ Grad, nicht $9$.`, r`De $6$ a $-15$ hay $21$ grados, no $9$.`, r`From $6$ to $-15$ it is $21$ degrees, not $9$.`), () => (15 - 6) / 3]] }),
        zahl(t(r`Wie warm war es vor $2$ Stunden, wenn es da schon genauso schnell kälter wurde?`, r`Si antes bajaba igual de rápido, ¿qué temperatura había hace $2$ horas?`, r`If it was already cooling at the same speed, how warm was it $2$ hours ago?`), 12, () => gehe(6, 3, 3), { einheit: '°C', fallen: [[0, t('Früher war es wärmer.', 'Antes hacía más calor.', 'It was warmer before.'), () => 6 - 6]] }),
      ],
      tipp: t(r`Schreib eine Tabelle: nach $1$ Stunde, nach $2$ Stunden …`, r`Haz una tabla: después de $1$ hora, después de $2$ horas…`, r`Make a table: after $1$ hour, after $2$ hours …`),
      schritte: [
        s(t('Änderung', 'Cambio', 'Change'), r`$$4\mal(-3)=-12$$`),
        s(t('Nach 4 Stunden', 'Después de 4 horas', 'After 4 hours'), r`$$6-12=-6$$`),
        s(t('Bis −15 °C', 'Hasta −15 °C', 'Down to −15 °C'), t(r`Von $6$ bis $0$ sind es $6$ Grad, bis $-15$ noch $15$:`, r`De $6$ a $0$ hay $6$ grados, y hasta $-15$ otros $15$:`, r`From $6$ to $0$ it is $6$ degrees, and another $15$ to $-15$:`), r`$$6+15=21$$`, r`$$21\geteilt3=7$$`),
        s(t('Vor 2 Stunden', 'Hace 2 horas', '2 hours ago'), t(r`Rückwärts geht es $2$-mal um $3$ Grad nach oben:`, r`Hacia atrás sube $2$ veces $3$ grados:`, r`Going back, it rises by $3$ degrees $2$ times:`), r`$$6+2\mal3=12$$`),
      ] },
    { id: 'malfeld', niveau: 2, punkte: 4, rechner: false,
      titel: t('Wer steht am Rand?', '¿Quién va en el borde?', 'What is on the edge?'),
      aufgabe: [t(r`In jedem Feld steht das Produkt aus der Zahl oben und der Zahl links. $A$ und $B$ sind verdeckt.`, r`En cada casilla está el producto del número de arriba y el de la izquierda. $A$ y $B$ están tapados.`, r`Each box contains the product of the number at the top and the number on the left. $A$ and $B$ are hidden.`),
        { tabelle: [[r`$\mal$`, r`$5$`, r`$B$`], [r`$-3$`, '?', r`$24$`], [r`$A$`, r`$35$`, '']] }],
      felder: [
        zahl(t(r`Welche Zahl gehört in das Feld mit dem Fragezeichen?`, r`¿Qué número va en la casilla con el signo de interrogación?`, r`Which number goes in the box with the question mark?`), -15, () => gehe(0, -3, -3, -3, -3, -3), { fallen: [[15, t('Die Vorzeichen sind verschieden. Das Produkt ist negativ.', 'Los signos son distintos. El producto es negativo.', 'The signs are different. The product is negative.'), () => 3 * 5], [2, t('Hier wird malgenommen, nicht addiert.', 'Aquí se multiplica, no se suma.', 'You multiply here, you do not add.'), () => 5 - 3]] }),
        zahl(r`$B=$`, -8, () => alle(-50, 50, (x) => -3 * x === 24)[0], { fallen: [[8, t(r`$-3\mal8$ ist $-24$. Das Produkt soll positiv sein.`, r`$-3\mal8$ es $-24$. El producto debe ser positivo.`, r`$-3\mal8$ is $-24$. The product should be positive.`), () => 24 / 3]] }),
        zahl(r`$A=$`, 7, () => alle(-50, 50, (x) => 5 * x === 35)[0], { fallen: [[-7, t(r`$5\mal(-7)$ ist negativ.`, r`$5\mal(-7)$ es negativo.`, r`$5\mal(-7)$ is negative.`), () => -35 / 5]] }),
        zahl(t(r`Welche Zahl gehört in das leere Feld?`, r`¿Qué número va en la casilla vacía?`, r`Which number goes in the empty box?`), -56, () => gehe(0, -8, -8, -8, -8, -8, -8, -8), { fallen: [[56, t(r`$A$ ist positiv und $B$ negativ.`, r`$A$ es positivo y $B$, negativo.`, r`$A$ is positive and $B$ is negative.`), () => 7 * 8]] }),
      ],
      tipp: t('Entscheide zuerst über das Vorzeichen. Rechne dann ohne Vorzeichen.', 'Decide primero el signo. Después calcula sin signos.', 'Decide on the sign first. Then calculate without the signs.'),
      schritte: [
        s(t('Fragezeichen', 'Signo de interrogación', 'Question mark'), r`$$(-3)\mal5=-15$$`),
        s('B', t(r`$24$ ist positiv, also ist auch $B$ negativ:`, r`$24$ es positivo, así que $B$ también es negativo:`, r`$24$ is positive, so $B$ is negative too:`), r`$$24\geteilt(-3)=-8$$`),
        s('A', r`$$35\geteilt5=7$$`),
        s(t('Leeres Feld', 'Casilla vacía', 'Empty box'), r`$$7\mal(-8)=-56$$`),
      ] },
    { id: 'zwei-zahlen-gesucht', niveau: 3, punkte: 5, rechner: false,
      titel: t('Zwei ganze Zahlen gesucht', 'Se buscan dos enteros', 'Find two integers'),
      aufgabe: [t('Denk an die Vorzeichen, bevor du rechnest.', 'Piensa en los signos antes de calcular.', 'Think about the signs before you calculate.')],
      felder: [
        menge(t(r`Das Produkt ist $-15$, die Summe ist $-2$.`, r`El producto es $-15$ y la suma, $-2$.`, r`The product is $-15$ and the sum is $-2$.`), [-5, 3], () => alle(-60, 60, (x) => x * (-2 - x) === -15)),
        menge(t(r`Das Produkt ist $20$, die Summe ist $-9$.`, r`El producto es $20$ y la suma, $-9$.`, r`The product is $20$ and the sum is $-9$.`), [-5, -4], () => alle(-60, 60, (x) => x * (-9 - x) === 20)),
        wahl(t(r`Du nimmst $7$ negative Zahlen miteinander mal. Was gilt für das Ergebnis?`, r`Multiplicas $7$ números negativos entre sí. ¿Cómo es el resultado?`, r`You multiply $7$ negative numbers together. What is true about the answer?`), [t('Es ist positiv.', 'Es positivo.', 'It is positive.'), t('Es ist negativ.', 'Es negativo.', 'It is negative.'), t('Das kann man nicht wissen.', 'No se puede saber.', 'You cannot tell.')], 1, () => { const p = [1, 2, 3].map((k) => Array.from({ length: 7 }, (_, i) => -(k + i)).reduce((a, b) => a * b, 1)); return p.every((x) => x > 0) ? 0 : p.every((x) => x < 0) ? 1 : 2; }, { warum: [t(r`Je zwei negative Zahlen ergeben zusammen eine positive. Bei $7$ bleibt eine übrig.`, r`Cada dos números negativos dan uno positivo. Con $7$ sobra uno.`, r`Every two negative numbers give a positive one. With $7$, one is left over.`), null, t('Für das Vorzeichen musst du die Zahlen gar nicht kennen.', 'Para saber el signo no hace falta conocer los números.', 'You do not need to know the numbers to find the sign.')] }),
      ],
      tipp: t('Schreib zuerst alle Paare auf, die zum Produkt passen.', 'Escribe primero todas las parejas que dan ese producto.', 'First write down all pairs that give the product.'),
      schritte: [
        s(t('Negatives Produkt', 'Producto negativo', 'Negative product'), t(r`Die Vorzeichen sind verschieden. Probiere $1$ und $-15$, dann $3$ und $-5$:`, r`Los signos son distintos. Prueba $1$ y $-15$, después $3$ y $-5$:`, r`The signs are different. Try $1$ and $-15$, then $3$ and $-5$:`), r`$$3\mal(-5)=-15$$`, r`$$3+(-5)=-2$$`),
        s(t('Positives Produkt, negative Summe', 'Producto positivo, suma negativa', 'Positive product, negative sum'), t(r`Beide Zahlen sind negativ. Es passen $-4$ und $-5$:`, r`Los dos números son negativos. Sirven $-4$ y $-5$:`, r`Both numbers are negative. $-4$ and $-5$ work:`), r`$$(-4)\mal(-5)=20$$`, r`$$-4+(-5)=-9$$`),
        s(t('Sieben Faktoren', 'Siete factores', 'Seven factors'), t(r`Bilde Paare. $6$ der Zahlen ergeben drei positive Produkte. Eine negative Zahl bleibt übrig. Das Ergebnis ist negativ.`, r`Forma parejas. Con $6$ de los números salen tres productos positivos. Queda un número negativo. El resultado es negativo.`, r`Make pairs. $6$ of the numbers give three positive products. One negative number is left. The answer is negative.`)),
      ] },
  ],
};
