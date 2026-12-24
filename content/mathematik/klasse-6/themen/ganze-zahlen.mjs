import { t, r, s, zahl, menge, wahl, zahlengerade } from '../../../helfer.mjs';

/** Alle ganzen Zahlen von a bis b, für die p gilt */
const alle = (a, b, p) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);
/** Geht vom Start aus Schritt für Schritt nach rechts (positiv) oder links (negativ) */
const gehe = (ort, ...wege) => { for (const w of wege) for (let i = 0; i < Math.abs(w); i++) ort += Math.sign(w); return ort; };

/** Alle Paare aus zwei verschiedenen Karten, in beiden Reihenfolgen */
const paare = (...z) => z.flatMap((a, i) => z.filter((_, k) => k !== i).map((b) => [a, b]));

export default {
  id: 'ganze-zahlen', reihe: 80, bereich: 'zahlen', farbe: 'pink', vorher: ['klasse-5/zahlen-unter-null'],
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
    aufgabe: [t(r`Auf einem Spielbrett liegen Felder in einer langen Reihe. Der Start ist Feld $0$. Links davon haben die Felder negative Nummern. Zoes Figur steht auf Feld $4$. Sie muss $7$ Felder nach links und danach $2$ nach rechts. Auf welchem Feld steht sie dann?`, r`Un tablero de juego tiene casillas en una fila larga. La salida es la casilla $0$. A su izquierda, las casillas tienen números negativos. La ficha de Zoe está en la casilla $4$. Debe moverse $7$ casillas a la izquierda y después $2$ a la derecha. ¿En qué casilla queda?`, r`A board game has squares in one long row. The start is square $0$. The squares to the left of it have negative numbers. Zoe's piece is on square $4$. It must move $7$ squares to the left and then $2$ to the right. Which square is it on then?`)],
    schritte: [
      s(t('Erst nach links', 'Primero a la izquierda', 'First to the left'), t(r`$4$ Schritte bis zur $0$, dann noch $3$ weiter:`, r`$4$ pasos hasta el $0$ y $3$ más:`, r`$4$ steps to $0$, then $3$ more:`), r`$$4-7=-3$$`, { figur: zahlengerade(-4, 5, { spruenge: [[4, -3]] }), alt: t('Zahlengerade von −4 bis 5. Ein Bogen mit −7 führt von 4 nach links zu −3.', 'Recta numérica de −4 a 5. Un arco con −7 va de 4 hacia la izquierda hasta −3.', 'Number line from −4 to 5. An arc labelled −7 goes from 4 to the left to −3.') }),
      s(t('Dann nach rechts', 'Después a la derecha', 'Then to the right'), r`$$-3+2=-1$$`),
    ],
    antwort: t(r`Die Figur steht auf Feld $-1$, direkt links vom Start.`, r`La ficha queda en la casilla $-1$, justo a la izquierda de la salida.`, r`The piece is on square $-1$, directly to the left of the start.`),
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
        zahl(t(r`Ein anderer Bogen startet bei $-5$ und geht $8$ Schritte nach rechts. Wo endet er?`, r`Otro arco empieza en $-5$ y avanza $8$ pasos a la derecha. ¿Dónde termina?`, r`Another arc starts at $-5$ and goes $8$ steps to the right. Where does it end?`), 3, () => gehe(-5, 8), { fallen: [[-13, t('Nach rechts heißt plus.', 'Hacia la derecha se suma.', 'Going right means plus.'), () => -5 - 8], [13, t(r`Der Start ist $-5$, nicht $5$.`, r`El inicio es $-5$, no $5$.`, r`The start is $-5$, not $5$.`), () => 5 + 8]] }),
        zahl(t(r`Auf einem dritten Bogen steht $-6$. Er endet bei $-4$. Wo startet er?`, r`Un tercer arco lleva el número $-6$. Termina en $-4$. ¿Dónde empieza?`, r`A third arc is labelled $-6$. It ends at $-4$. Where does it start?`), 2, () => alle(-20, 20, (x) => gehe(x, -6) === -4)[0], { fallen: [[-10, t(r`Du bist noch weiter nach links gegangen. Zum Start geht es zurück, also nach rechts.`, r`Seguiste hacia la izquierda. Para volver al inicio hay que ir a la derecha.`, r`You went even further left. To get back to the start, go right.`), () => -4 - 6]] }),
      ],
      tipp: t('Lies zuerst den Start ab, dann das Ziel.', 'Lee primero el inicio y después la llegada.', 'Read off the start first, then the end.'),
      schritte: [
        s(t('Ablesen', 'Leer', 'Read off'), t(r`Der Start ist $2$, das Ziel ist $-5$. Es sind $7$ Schritte nach links.`, r`El inicio es $2$ y la llegada, $-5$. Son $7$ pasos a la izquierda.`, r`It starts at $2$ and ends at $-5$. It is $7$ steps to the left.`), r`$$2-7=-5$$`),
        s(t('Der zweite Bogen', 'El segundo arco', 'The second arc'), t(r`$5$ Schritte bis zur $0$, dann noch $3$:`, r`$5$ pasos hasta el $0$ y $3$ más:`, r`$5$ steps to $0$, then $3$ more:`), r`$$-5+8=3$$`),
        s(t('Der dritte Bogen', 'El tercer arco', 'The third arc'), t(r`Geh vom Ziel aus $6$ Schritte zurück, also nach rechts:`, r`Desde la llegada, retrocede $6$ pasos, es decir, hacia la derecha:`, r`From the end, go back $6$ steps, so to the right:`), r`$$-4+6=2$$`, t('Zur Probe:', 'Comprobación:', 'Check:'), r`$$2-6=-4$$`),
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
    { id: 'zahlenmuster', niveau: 2, punkte: 4, rechner: false,
      titel: t('Zwei Zahlenmuster', 'Dos patrones de números', 'Two number patterns'),
      aufgabe: [t('Muster A geht in gleichen Schritten nach unten. In Muster B wird jedes Mal mit derselben Zahl malgenommen.', 'El patrón A baja siempre lo mismo. En el patrón B se multiplica cada vez por el mismo número.', 'Pattern A goes down in equal steps. In pattern B you multiply by the same number each time.'),
        { tabelle: [[t('Muster', 'Patrón', 'Pattern'), t('Zahlen', 'Números', 'Numbers')], ['A', t(r`$11$, $7$, $3$, $-1$ …`, r`$11$, $7$, $3$, $-1$…`, r`$11$, $7$, $3$, $-1$ …`)], ['B', t(r`$3$, $-6$, $12$, $-24$ …`, r`$3$, $-6$, $12$, $-24$…`, r`$3$, $-6$, $12$, $-24$ …`)]] }],
      felder: [
        zahl(t('Welche Zahl kommt in Muster A als nächste?', '¿Qué número sigue en el patrón A?', 'Which number comes next in pattern A?'), -5, () => gehe(-1, -4), { fallen: [[3, t('Das Muster geht nach unten, nicht zurück nach oben.', 'El patrón baja, no vuelve a subir.', 'The pattern goes down, not back up.'), () => -1 + 4], [-3, t(r`Von $3$ bis $-1$ sind es $4$ Schritte, nicht $2$.`, r`De $3$ a $-1$ hay $4$ pasos, no $2$.`, r`From $3$ to $-1$ it is $4$ steps, not $2$.`), () => -1 - 2]] }),
        zahl(t(r`Wie ändert sich die Zahl in Muster A, wenn du $5$ Schritte weitergehst? Denk an das Vorzeichen.`, r`¿Cuánto cambia el número en el patrón A si avanzas $5$ lugares? Piensa en el signo.`, r`How does the number in pattern A change when you go $5$ places on? Think about the sign.`), -20, () => gehe(0, -4, -4, -4, -4, -4), { fallen: [[20, t('Die Zahlen werden kleiner. Die Änderung ist also negativ.', 'Los números bajan. Entonces el cambio es negativo.', 'The numbers get smaller. So the change is negative.'), () => 5 * 4]] }),
        zahl(t('Welche Zahl kommt in Muster B als nächste?', '¿Qué número sigue en el patrón B?', 'Which number comes next in pattern B?'), 48, () => { const b = [3, -6, 12, -24]; return b[3] * (b[1] / b[0]); }, { fallen: [[-48, t('Minus mal minus ergibt plus.', 'Menos por menos da más.', 'Minus times minus gives plus.'), () => -24 * 2], [-36, t(r`Hier wird nicht $12$ abgezogen. Es wird malgenommen.`, r`Aquí no se resta $12$. Se multiplica.`, r`You do not subtract $12$ here. You multiply.`), () => -24 - 12]] }),
        wahl(t(r`Muster B geht immer so weiter. Wie ist die $9.$ Zahl?`, r`El patrón B sigue siempre igual. ¿Cómo es el número que está en el lugar $9$?`, r`Pattern B goes on in the same way. What is the number in place $9$ like?`), [t('positiv', 'positivo', 'positive'), t('negativ', 'negativo', 'negative'), t('null', 'cero', 'zero')], 0, () => { let x = 3; for (let i = 1; i < 9; i++) x *= -2; return x > 0 ? 0 : x < 0 ? 1 : 2; }, { warum: [null, t('An den geraden Stellen sind die Zahlen negativ, an den ungeraden positiv.', 'En los lugares pares los números son negativos; en los impares, positivos.', 'The numbers in even places are negative, and those in odd places are positive.'), t(r`Beim Malnehmen mit $-2$ kommt hier nie $0$ heraus.`, r`Al multiplicar por $-2$, aquí nunca sale $0$.`, r`When you multiply by $-2$ here, you never get $0$.`)] }),
      ],
      tipp: t('Finde zuerst heraus, was von einer Zahl zur nächsten passiert.', 'Averigua primero qué pasa de un número al siguiente.', 'First find out what happens from one number to the next.'),
      schritte: [
        s(t('Muster A', 'Patrón A', 'Pattern A'), t(r`Jeder Schritt ist $-4$:`, r`Cada paso es $-4$:`, r`Every step is $-4$:`), r`$$-1-4=-5$$`),
        s(t('Fünf Schritte', 'Cinco lugares', 'Five places'), r`$$5\mal(-4)=-20$$`),
        s(t('Muster B', 'Patrón B', 'Pattern B'), t(r`$3\mal(-2)=-6$ und $(-6)\mal(-2)=12$. Es wird immer mit $-2$ malgenommen:`, r`$3\mal(-2)=-6$ y $(-6)\mal(-2)=12$. Siempre se multiplica por $-2$:`, r`$3\mal(-2)=-6$ and $(-6)\mal(-2)=12$. You always multiply by $-2$:`), r`$$(-24)\mal(-2)=48$$`),
        s(t('Das Vorzeichen', 'El signo', 'The sign'), t(r`Das Vorzeichen wechselt jedes Mal. Die Zahlen an Stelle $1$, $3$, $5$, $7$ und $9$ sind positiv.`, r`El signo cambia cada vez. Los números en los lugares $1$, $3$, $5$, $7$ y $9$ son positivos.`, r`The sign changes each time. The numbers in places $1$, $3$, $5$, $7$ and $9$ are positive.`)),
      ] },
    { id: 'zwei-karten', niveau: 2, punkte: 4, rechner: false,
      titel: t('Zwei von vier Karten', 'Dos de cuatro tarjetas', 'Two out of four cards'),
      aufgabe: [t(r`Auf vier Karten stehen $-6$, $-2$, $3$ und $5$. Du nimmst jedes Mal zwei verschiedene Karten und rechnest damit.`, r`Cuatro tarjetas tienen los números $-6$, $-2$, $3$ y $5$. Cada vez tomas dos tarjetas distintas y haces un cálculo.`, r`Four cards show $-6$, $-2$, $3$ and $5$. Each time you take two different cards and calculate with them.`)],
      felder: [
        zahl(t('Was ist das größte Produkt, das du bekommen kannst?', '¿Cuál es el mayor producto posible?', 'What is the largest product you can get?'), 15, () => Math.max(...paare(-6, -2, 3, 5).map(([a, b]) => a * b)), { fallen: [[12, t(r`$(-6)\mal(-2)=12$ ist positiv. Es geht aber noch größer.`, r`$(-6)\mal(-2)=12$ es positivo. Pero hay uno mayor.`, r`$(-6)\mal(-2)=12$ is positive. But there is a larger one.`), () => -6 * -2]] }),
        zahl(t('Was ist das kleinste Produkt?', '¿Cuál es el menor producto?', 'What is the smallest product?'), -30, () => Math.min(...paare(-6, -2, 3, 5).map(([a, b]) => a * b)), { fallen: [[-10, t('Es geht noch weiter links auf der Zahlengeraden.', 'Se puede llegar más a la izquierda en la recta numérica.', 'You can get further left on the number line.'), () => -2 * 5], [-18, t(r`Nimm statt der $3$ die größere Zahl.`, r`En lugar del $3$, toma el número mayor.`, r`Take the larger number instead of $3$.`), () => -6 * 3]] }),
        zahl(t('Zieh eine Karte von einer anderen ab. Was ist das kleinste Ergebnis?', 'Resta una tarjeta de otra. ¿Cuál es el menor resultado?', 'Subtract one card from another. What is the smallest result?'), -11, () => Math.min(...paare(-6, -2, 3, 5).map(([a, b]) => a - b)), { fallen: [[11, t(r`Das ist $5-(-6)$, das größte Ergebnis.`, r`Eso es $5-(-6)$, el mayor resultado.`, r`That is $5-(-6)$, the largest result.`), () => 5 + 6], [-1, t(r`Das ist $-6+5$. Hier wird abgezogen.`, r`Eso es $-6+5$. Aquí se resta.`, r`That is $-6+5$. You need to subtract here.`), () => -6 + 5]] }),
        zahl(t('Teile eine Karte durch eine andere. Nur einmal kommt eine positive ganze Zahl heraus. Welche?', 'Divide una tarjeta entre otra. Solo una vez sale un número entero positivo. ¿Cuál?', 'Divide one card by another. Only once do you get a positive integer. Which one?'), 3, () => paare(-6, -2, 3, 5).map(([a, b]) => a / b).find((x) => x > 0 && Number.isInteger(x)), { fallen: [[-2, t(r`$(-6)\geteilt3$ ist negativ. Nimm zwei Karten mit gleichem Vorzeichen.`, r`$(-6)\geteilt3$ es negativo. Toma dos tarjetas con el mismo signo.`, r`$(-6)\geteilt3$ is negative. Take two cards with the same sign.`), () => -6 / 3]] }),
      ],
      tipp: t('Überlege zuerst, welches Vorzeichen du brauchst. Suche dann die passenden Karten.', 'Piensa primero qué signo necesitas. Después busca las tarjetas.', 'First think about which sign you need. Then look for the cards.'),
      schritte: [
        s(t('Größtes Produkt', 'Mayor producto', 'Largest product'), t('Es muss positiv sein, also gleiche Vorzeichen:', 'Debe ser positivo, así que los signos son iguales:', 'It must be positive, so the signs are the same:'), r`$$(-6)\mal(-2)=12$$`, r`$$3\mal5=15$$`),
        s(t('Kleinstes Produkt', 'Menor producto', 'Smallest product'), t(r`Verschiedene Vorzeichen, und beide Zahlen weit weg von der $0$:`, r`Signos distintos, y los dos números lejos del $0$:`, r`Different signs, and both numbers far away from $0$:`), r`$$(-6)\mal5=-30$$`),
        s(t('Kleinstes Ergebnis bei minus', 'Menor resultado al restar', 'Smallest result when subtracting'), t('Starte ganz links und geh möglichst weit nach links:', 'Empieza en el número de más a la izquierda y avanza lo más posible hacia la izquierda:', 'Start at the number furthest left and go as far left as you can:'), r`$$-6-5=-11$$`),
        s(t('Teilen', 'Dividir', 'Dividing'), t(r`$5\geteilt3$ geht nicht auf. Es bleibt:`, r`$5\geteilt3$ no da un número entero. Queda:`, r`$5\geteilt3$ does not work out exactly. That leaves:`), r`$$(-6)\geteilt(-2)=3$$`),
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
