import { t, r, s, zahl, wahl, zahlengerade } from '../../../helfer.mjs';

const WIEVIELE = [t('keine', 'ninguna', 'none'), t('genau eine', 'exactamente una', 'exactly one'), t('unendlich viele', 'infinitas', 'infinitely many')];
/** 0 keine, 1 genau eine, 2 unendlich viele: aus der Differenz beider Seiten an drei Stellen */
const loesungen = (l, re) => { const d = [0, 1, 2].map((x) => l(x) - re(x)); return d.every((x) => Math.abs(x) < 1e-9) ? 2 : Math.abs(d[1] - d[0]) < 1e-9 ? 0 : 1; };

export default {
  id: 'lineare-gleichungen', reihe: 40, bereich: 'gleichungen', farbe: 'ocker', vorher: ['klasse-7/einfache-gleichungen', 'rationale-zahlen', 'terme-umformen'],
  slug: t('lineare-gleichungen', 'ecuaciones-e-inecuaciones-lineales', 'linear-equations-and-inequalities'),
  titel: t('Lineare Gleichungen und Ungleichungen', 'Ecuaciones e inecuaciones lineales', 'Linear equations and inequalities'),
  kurz: t(
    'Gleichungen mit Klammern und Brüchen lösen, Lösungen zählen und Ungleichungen auf der Zahlengeraden zeigen.',
    'Resolver ecuaciones con paréntesis y fracciones, contar soluciones y mostrar inecuaciones en la recta numérica.',
    'Solving equations with brackets and fractions, counting solutions and showing inequalities on the number line.',
  ),
  suche: t(
    'Gleichung lösen umformen Äquivalenzumformung Waage Klammern Brüche Hauptnenner Probe keine Lösung unendlich viele Lösungen Ungleichung größer kleiner Zahlengerade Textaufgabe',
    'resolver ecuación despejar balanza paréntesis fracciones denominador común comprobación sin solución infinitas soluciones inecuación desigualdad mayor menor recta numérica problema',
    'solve equation rearrange balance brackets fractions common denominator check no solution infinitely many solutions inequality greater less number line word problem',
  ),
  merke: [
    { titel: t('Die Gleichung als Waage', 'La ecuación como balanza', 'An equation is like a balance'), text: [
      t(r`Eine Gleichung bleibt im Gleichgewicht, wenn du auf **beiden** Seiten dasselbe addierst oder abziehst oder beide Seiten mit derselben Zahl multiplizierst oder durch sie teilst (nur nicht mit $0$). Bringe zuerst alles mit $x$ auf eine Seite und alle Zahlen auf die andere:`, r`Una ecuación sigue en equilibrio si en **ambos** lados sumas o restas lo mismo, o multiplicas o divides por el mismo número (menos por $0$). Primero lleva todo lo que tiene $x$ a un lado y los números al otro:`, r`An equation stays balanced if you add or subtract the same on **both** sides, or multiply or divide both sides by the same number (just not by $0$). First bring everything with $x$ to one side and all the numbers to the other:`),
      r`$$\begin{aligned}6x+1&=4x+11&&|\;-4x\\2x+1&=11&&|\;-1\\2x&=10&&|\;\geteilt2\\x&=5\end{aligned}$$`,
      t(r`Mach immer die **Probe** in der ersten Gleichung: $6\mal5+1=31$ und $4\mal5+11=31$. Es passt.`, r`Haz siempre la **comprobación** en la primera ecuación: $6\mal5+1=31$ y $4\mal5+11=31$. Coincide.`, r`Always **check** in the first equation: $6\mal5+1=31$ and $4\mal5+11=31$. It works.`),
    ] },
    { titel: t('Brüche verschwinden lassen', 'Eliminar las fracciones', 'Getting rid of fractions'), text: [
      t(r`Multipliziere beide Seiten mit einer Zahl, die sich durch alle Nenner teilen lässt. Jedes Glied wird multipliziert, und um jeden Zähler gehört eine Klammer. Hier mal $6$:`, r`Multiplica ambos lados por un número divisible entre todos los denominadores. Se multiplica cada término, y cada numerador va entre paréntesis. Aquí, por $6$:`, r`Multiply both sides by a number that all denominators divide into. Every term is multiplied, and each numerator needs a bracket. Here, times $6$:`),
      r`$$7=\frac{x}{3}+\frac{x-1}{2}$$`, r`$$42=2x+3\mul(x-1)$$`, r`$$45=5x\RA x=9$$`,
    ] },
    { titel: t('Keine, eine oder unendlich viele Lösungen', 'Ninguna, una o infinitas soluciones', 'No, one or infinitely many solutions'), text: [
      t(r`Manchmal fällt $x$ beim Umformen ganz weg. Dann entscheidet, was übrig bleibt:`, r`A veces, al transformar, la $x$ desaparece. Entonces decide lo que queda:`, r`Sometimes $x$ disappears completely. Then what is left decides:`),
      { tabelle: [[t('Am Ende steht', 'Al final queda', 'You end up with'), t('Lösungen', 'Soluciones', 'Solutions')], [r`$x=5$`, t('genau eine', 'exactamente una', 'exactly one')], [t(r`links $3$, rechts $8$`, r`a la izquierda $3$, a la derecha $8$`, r`$3$ on the left, $8$ on the right`), t('keine', 'ninguna', 'none')], [t(r`links $3$, rechts $3$`, r`a la izquierda $3$, a la derecha $3$`, r`$3$ on the left, $3$ on the right`), t('unendlich viele', 'infinitas', 'infinitely many')]] },
    ] },
    { titel: t('Ungleichungen', 'Inecuaciones', 'Inequalities'), text: [
      t(r`Ungleichungen löst du genauso, mit einer Ausnahme: Teilst oder multiplizierst du mit einer **negativen** Zahl, dreht sich das Zeichen um.`, r`Las inecuaciones se resuelven igual, con una excepción: si divides o multiplicas por un número **negativo**, el signo se invierte.`, r`You solve inequalities in the same way, with one exception: if you divide or multiply by a **negative** number, the sign turns round.`),
      t(r`Der Grund: Mal $-1$ spiegelt jede Zahl an der $0$. Was vorher weiter links lag, liegt danach weiter rechts. So ist $2<5$, aber $-2>-5$.`, r`La razón: multiplicar por $-1$ refleja cada número en el $0$. Lo que estaba más a la izquierda queda más a la derecha. Por eso $2<5$, pero $-2>-5$.`, r`The reason: multiplying by $-1$ reflects every number in $0$. What was further left is then further right. So $2<5$, but $-2>-5$.`),
      r`$$-2x<6\quad|\;\geteilt(-2)$$`, r`$$x>-3$$`,
      t(r`Die Lösungen zeigst du auf der Zahlengeraden. Der leere Kreis heißt: $-3$ gehört nicht dazu. Bei $\le$ und $\ge$ ist er gefüllt.`, r`Las soluciones se muestran en la recta numérica. El círculo vacío significa que $-3$ no está incluido. Con $\le$ y $\ge$ va relleno.`, r`Show the solutions on the number line. The open circle means that $-3$ is not included. For $\le$ and $\ge$ it is filled in.`),
      { figur: zahlengerade(-6, 4, { strahl: { ab: -3, nach: 1, offen: true } }), alt: t('Zahlengerade von −6 bis 4. Ab dem leeren Kreis bei −3 ist alles rechts davon dick gezeichnet.', 'Recta numérica de −6 a 4. Desde el círculo vacío en −3, todo lo que queda a la derecha está marcado en grueso.', 'Number line from −6 to 4. From the open circle at −3, everything to the right is drawn thick.') },
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Löse die Gleichung $7-2\mul(x-4)=3x$.`, r`Resuelve la ecuación $7-2\mul(x-4)=3x$.`, r`Solve the equation $7-2\mul(x-4)=3x$.`)],
    schritte: [
      s(t('Klammer auflösen', 'Quitar el paréntesis', 'Expand the bracket'), t(r`Vor der Klammer steht $-2$. Beide Vorzeichen ändern sich:`, r`Delante del paréntesis está $-2$. Cambian los dos signos:`, r`There is $-2$ in front of the bracket. Both signs change:`), r`$$7-2x+8=3x$$`, r`$$15-2x=3x$$`),
      s(t(r`$x$ auf eine Seite`, r`La $x$ a un lado`, r`$x$ on one side`), t(r`Addiere auf beiden Seiten $2x$:`, r`Suma $2x$ en ambos lados:`, r`Add $2x$ on both sides:`), r`$$15=5x\RA x=3$$`),
      s(t('Probe', 'Comprobación', 'Check'), r`$$7-2\mal(3-4)=7+2=9$$`, r`$$3\mal3=9$$`),
    ],
    antwort: t(r`Die Lösung ist $x=3$.`, r`La solución es $x=3$.`, r`The solution is $x=3$.`),
  },
  fehler: [
    { titel: t('Nur auf einer Seite gerechnet', 'Operar en un solo lado', 'Working on one side only'), text: [t(r`Aus $x+7=12$ wird $x=5$. Wer nur links $7$ abzieht, bekommt $x=12$, und die Waage kippt.`, r`De $x+7=12$ sale $x=5$. Si solo restas $7$ a la izquierda, obtienes $x=12$ y la balanza se inclina.`, r`$x+7=12$ becomes $x=5$. If you subtract $7$ on the left only, you get $x=12$, and the balance tips.`)] },
    { titel: t('Beim Bruch ein Glied vergessen', 'Olvidar un término al quitar fracciones', 'Missing a term with fractions'), text: [t(r`Multiplizierst du $2+\frac{x}{3}=6$ mit $3$, wird daraus $6+x=18$. Auch die $2$ und die $6$ werden multipliziert.`, r`Si multiplicas $2+\frac{x}{3}=6$ por $3$, queda $6+x=18$. También se multiplican el $2$ y el $6$.`, r`If you multiply $2+\frac{x}{3}=6$ by $3$, you get $6+x=18$. The $2$ and the $6$ are multiplied too.`)] },
    { titel: t('Das Zeichen nicht umgedreht', 'No invertir el signo', 'Not turning the sign round'), text: [t(r`Aus $-x<4$ wird $x>-4$, nicht $x<-4$. Prüfe mit einer Zahl: $x=0$ erfüllt $-0<4$.`, r`De $-x<4$ sale $x>-4$, no $x<-4$. Comprueba con un número: $x=0$ cumple $-0<4$.`, r`$-x<4$ becomes $x>-4$, not $x<-4$. Test with a number: $x=0$ satisfies $-0<4$.`)] },
  ],
  aufgaben: [
    { id: 'dosen', niveau: 1, punkte: 3, rechner: false,
      titel: t('Dosen auf der Waage', 'Latas en la balanza', 'Tins on the scales'),
      aufgabe: [t(r`Eine Balkenwaage ist im Gleichgewicht. Links stehen $4$ gleiche Dosen und ein Gewicht von $150$ g. Rechts stehen eine solche Dose und ein Gewicht von $900$ g. Eine Dose wiegt $x$ Gramm.`, r`Una balanza está en equilibrio. A la izquierda hay $4$ latas iguales y una pesa de $150$ g. A la derecha hay una lata igual y una pesa de $900$ g. Una lata pesa $x$ gramos.`, r`A pair of scales is balanced. On the left are $4$ identical tins and a weight of $150$ g. On the right are one such tin and a weight of $900$ g. One tin weighs $x$ grams.`)],
      felder: [
        wahl(t('Welche Gleichung passt?', '¿Qué ecuación corresponde?', 'Which equation fits?'), [r`$4x+150=900$`, r`$5x+150=900$`, r`$4x+150=x+900$`, r`$4x-150=x-900$`], 2, () => { const x = 250; const g = [[4 * x + 150, 900], [5 * x + 150, 900], [4 * x + 150, x + 900], [4 * x - 150, x - 900]].map(([a, b]) => a === b); return g.indexOf(true); }, { warum: [t('Rechts steht auch eine Dose.', 'A la derecha también hay una lata.', 'There is a tin on the right as well.'), t('Die Dose rechts gehört auf die rechte Seite.', 'La lata de la derecha va en el lado derecho.', 'The tin on the right belongs on the right-hand side.'), null, t('Die Gewichte kommen dazu, sie werden nicht abgezogen.', 'Las pesas se suman, no se restan.', 'The weights are added, not subtracted.')] }),
        zahl(t('Wie schwer ist eine Dose?', '¿Cuánto pesa una lata?', 'How heavy is one tin?'), 250, (m) => m.nullstellen((x) => 4 * x + 150 - (x + 900), 0, 1000)[0], { einheit: 'g', fallen: [[187.5, t('Du hast die Dose rechts vergessen.', 'Olvidaste la lata de la derecha.', 'You forgot the tin on the right.'), () => 750 / 4], [150, t('Die Dose rechts nimmst du weg, du zählst sie nicht links dazu.', 'La lata de la derecha se quita, no se suma a la izquierda.', 'You take the tin on the right away, you do not add it on the left.'), () => 750 / 5]] }),
        zahl(t('Welches Gewicht liegt auf jeder Seite insgesamt?', '¿Qué peso total hay en cada lado?', 'What is the total weight on each side?'), 1150, () => 250 + 900, { einheit: 'g', fallen: [[1000, t(r`Das sind nur die vier Dosen.`, r`Eso son solo las cuatro latas.`, r`That is only the four tins.`), () => 4 * 250]] }),
      ],
      tipp: t('Nimm auf beiden Seiten eine Dose weg. Nimm danach auf beiden Seiten 150 g weg.', 'Quita una lata de cada lado. Después quita 150 g de cada lado.', 'Take one tin off each side. Then take 150 g off each side.'),
      schritte: [
        s(t('Gleichung', 'Ecuación', 'Equation'), r`$$4x+150=x+900$$`),
        s(t('Auf beiden Seiten wegnehmen', 'Quitar en ambos lados', 'Take away on both sides'), r`$$3x+150=900$$`, r`$$3x=750\RA x=250$$`, t(r`Eine Dose wiegt $250$ g.`, r`Una lata pesa $250$ g.`, r`One tin weighs $250$ g.`)),
        s(t('Probe', 'Comprobación', 'Check'), r`$$4\mal250+150=1150$$`, r`$$250+900=1150$$`),
      ] },
    { id: 'umformen', niveau: 1, punkte: 4, rechner: false,
      titel: t('Schritt für Schritt', 'Paso a paso', 'Step by step'),
      aufgabe: [t('Löse die Gleichungen und mach die Probe.', 'Resuelve las ecuaciones y comprueba.', 'Solve the equations and check.')],
      felder: [
        zahl(t(r`$9x-4=5x+20$, also $x=$`, r`$9x-4=5x+20$, entonces $x=$`, r`$9x-4=5x+20$, so $x=$`), 6, (m) => m.nullstellen((x) => 9 * x - 4 - 5 * x - 20)[0], { fallen: [[4, t(r`Bringe $-4$ mit plus $4$ auf die andere Seite.`, r`El $-4$ pasa al otro lado sumando $4$.`, r`To move the $-4$, add $4$ on both sides.`), () => (20 - 4) / 4]] }),
        zahl(t(r`$1-5x=16$, also $x=$`, r`$1-5x=16$, entonces $x=$`, r`$1-5x=16$, so $x=$`), -3, (m) => m.nullstellen((x) => 1 - 5 * x - 16)[0], { fallen: [[3, t(r`Du teilst $15$ durch $-5$.`, r`Divides $15$ entre $-5$.`, r`You divide $15$ by $-5$.`), () => 15 / 5]] }),
        zahl(t(r`$5\mul(x+2)-(x-6)=36$, also $x=$`, r`$5\mul(x+2)-(x-6)=36$, entonces $x=$`, r`$5\mul(x+2)-(x-6)=36$, so $x=$`), 5, (m) => m.nullstellen((x) => 5 * (x + 2) - (x - 6) - 36)[0], { fallen: [[8, t(r`Vor der zweiten Klammer steht ein Minus: Aus $-6$ wird $+6$.`, r`Delante del segundo paréntesis hay un menos: $-6$ pasa a ser $+6$.`, r`There is a minus in front of the second bracket: $-6$ becomes $+6$.`), () => (36 - 10 + 6) / 4], [7, t(r`Die $5$ multipliziert auch die $2$.`, r`El $5$ también multiplica al $2$.`, r`The $5$ multiplies the $2$ as well.`), () => (36 - 2 - 6) / 4]] }),
      ],
      tipp: t('Löse zuerst die Klammern auf und fasse jede Seite zusammen.', 'Quita primero los paréntesis y reduce cada lado.', 'Remove brackets first and simplify each side.'),
      schritte: [
        s(t('Erste Gleichung', 'Primera ecuación', 'First equation'), r`$$4x-4=20$$`, r`$$4x=24\RA x=6$$`),
        s(t('Zweite Gleichung', 'Segunda ecuación', 'Second equation'), r`$$-5x=15\RA x=-3$$`),
        s(t('Dritte Gleichung', 'Tercera ecuación', 'Third equation'), r`$$5x+10-x+6=36$$`, r`$$4x+16=36$$`, r`$$4x=20\RA x=5$$`),
      ] },
    { id: 'mit-bruechen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Weg mit den Nennern', 'Fuera los denominadores', 'Away with the denominators'),
      aufgabe: [t(r`Löse die Gleichung:`, r`Resuelve la ecuación:`, r`Solve the equation:`), r`$$5=\frac{x}{4}+\frac{x+5}{6}$$`],
      felder: [
        zahl(t('Mit welcher kleinsten Zahl multiplizierst du, damit beide Nenner verschwinden?', '¿Por qué número, el menor posible, multiplicas para que desaparezcan los dos denominadores?', 'What is the smallest number you can multiply by so that both denominators disappear?'), 12, () => { let n = 1; while (n % 4 || n % 6) n++; return n; }, { fallen: [[24, t(r`$24$ klappt auch. Es gibt aber eine kleinere Zahl.`, r`$24$ también sirve, pero hay un número menor.`, r`$24$ works too, but there is a smaller number.`), () => 4 * 6], [10, t(r`$4$ passt nicht ohne Rest in $10$.`, r`$10$ no es divisible entre $4$.`, r`$4$ does not divide exactly into $10$.`), () => 4 + 6]] }),
        zahl(r`$x=$`, 10, (m) => m.nullstellen((x) => x / 4 + (x + 5) / 6 - 5)[0], { fallen: [[11, t(r`Setze um $x+5$ eine Klammer: Die $2$ gilt auch für die $5$.`, r`Pon $x+5$ entre paréntesis: el $2$ también multiplica al $5$.`, r`Put a bracket around $x+5$: the $2$ applies to the $5$ as well.`), () => (60 - 5) / 5], [-1, t(r`Auch die $5$ allein auf der anderen Seite wird mit $12$ multipliziert.`, r`El $5$ que está solo al otro lado también se multiplica por $12$.`, r`The $5$ on its own on the other side is multiplied by $12$ too.`), () => (5 - 10) / 5]] }),
      ],
      tipp: t(r`$12\geteilt4=3$ und $12\geteilt6=2$. Schreibe den Zähler $x+5$ in Klammern.`, r`$12\geteilt4=3$ y $12\geteilt6=2$. Escribe el numerador $x+5$ entre paréntesis.`, r`$12\geteilt4=3$ and $12\geteilt6=2$. Write the numerator $x+5$ in a bracket.`),
      schritte: [
        s(t('Hauptnenner', 'Denominador común', 'Common denominator'), t(r`$12$ ist die kleinste Zahl, in die $4$ und $6$ passen. Multipliziere alles damit:`, r`$12$ es el menor número divisible entre $4$ y $6$. Multiplica todo por él:`, r`$12$ is the smallest number that $4$ and $6$ both divide into. Multiply everything by it:`), r`$$60=3x+2\mul(x+5)$$`),
        s(t('Klammer auflösen', 'Quitar el paréntesis', 'Expand'), r`$$60=5x+10$$`),
        s(t('Lösen', 'Resolver', 'Solve'), r`$$50=5x\RA x=10$$`),
        s(t('Probe', 'Comprobación', 'Check'), r`$$\frac{10}{4}+\frac{15}{6}=2.5+2.5=5$$`),
      ] },
    { id: 'selbst-bauen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Die rechte Seite fehlt', 'Falta el lado derecho', 'The right-hand side is missing'),
      aufgabe: [t(r`Links steht immer $3x+6$. Je nachdem, was du rechts hinschreibst, hat die Gleichung keine, eine oder unendlich viele Lösungen.`, r`A la izquierda siempre está $3x+6$. Según lo que escribas a la derecha, la ecuación tiene ninguna, una o infinitas soluciones.`, r`The left-hand side is always $3x+6$. Depending on what you write on the right, the equation has no solution, one solution or infinitely many.`)],
      felder: [
        wahl(t('Welche rechte Seite ergibt unendlich viele Lösungen?', '¿Qué lado derecho da infinitas soluciones?', 'Which right-hand side gives infinitely many solutions?'), [r`$3x+2$`, r`$6x+3$`, r`$3\mul(x+6)$`, r`$3\mul(x+2)$`], 3, () => [(x) => 3 * x + 2, (x) => 6 * x + 3, (x) => 3 * (x + 6), (x) => 3 * (x + 2)].map((f) => loesungen((x) => 3 * x + 6, f)).indexOf(2), { warum: [t(r`$6$ und $2$ sind verschieden: keine Lösung.`, r`$6$ y $2$ son distintos: ninguna solución.`, r`$6$ and $2$ are different: no solution.`), t(r`Hier bleibt $x$ übrig: genau eine Lösung.`, r`Aquí queda una $x$: exactamente una solución.`, r`Here an $x$ is left: exactly one solution.`), t(r`Ausmultipliziert steht da $3x+18$.`, r`Al multiplicar queda $3x+18$.`, r`Expanded, this is $3x+18$.`), null] }),
        wahl(t(r`Rechts steht $x+6$. Wie viele Lösungen gibt es?`, r`A la derecha está $x+6$. ¿Cuántas soluciones hay?`, r`The right-hand side is $x+6$. How many solutions are there?`), WIEVIELE, 1, () => loesungen((x) => 3 * x + 6, (x) => x + 6), { warum: [t(r`$x=0$ ist auch eine Lösung: Beide Seiten sind dann $6$.`, r`$x=0$ también es una solución: los dos lados valen $6$.`, r`$x=0$ is a solution too: both sides are then $6$.`), null, t(r`Probiere $x=1$: links $9$, rechts $7$.`, r`Prueba con $x=1$: a la izquierda $9$, a la derecha $7$.`, r`Try $x=1$: $9$ on the left, $7$ on the right.`)] }),
        zahl(t(r`Rechts soll $x$ plus eine Zahl stehen, und die Lösung soll $x=5$ sein. Welche Zahl ist das?`, r`A la derecha debe estar $x$ más un número, y la solución debe ser $x=5$. ¿Qué número es?`, r`The right-hand side is to be $x$ plus a number, and the solution is to be $x=5$. Which number is it?`), 16, () => 3 * 5 + 6 - 5, { fallen: [[21, t(r`$21$ ist die ganze rechte Seite. Davon ist $5$ schon das $x$.`, r`$21$ es todo el lado derecho. De ahí, $5$ ya es la $x$.`, r`$21$ is the whole right-hand side. Of that, $5$ is already the $x$.`), () => 3 * 5 + 6]] }),
      ],
      tipp: t(r`Nimm auf beiden Seiten so viele $x$ weg wie möglich. Was bleibt übrig?`, r`Quita en ambos lados todas las $x$ que puedas. ¿Qué queda?`, r`Take away as many $x$ as possible on both sides. What is left?`),
      schritte: [
        s(t('Unendlich viele', 'Infinitas', 'Infinitely many'), t('Beide Seiten müssen für jede Zahl gleich sein:', 'Los dos lados deben ser iguales para cualquier número:', 'Both sides must be equal for every number:'), r`$$3\mul(x+2)=3x+6$$`),
        s(t(r`Rechts $x+6$`, r`A la derecha $x+6$`, r`$x+6$ on the right`), t(r`Zieh auf beiden Seiten $x$ und $6$ ab. Es bleibt $2x=0$. Das ist genau eine Lösung, nämlich $x=0$.`, r`Resta $x$ y $6$ en ambos lados. Queda $2x=0$. Es exactamente una solución: $x=0$.`, r`Subtract $x$ and $6$ on both sides. This leaves $2x=0$. That is exactly one solution, namely $x=0$.`)),
        s(t('Rückwärts rechnen', 'Calcular al revés', 'Working backwards'), t(r`Für $x=5$ steht links:`, r`Para $x=5$, a la izquierda queda:`, r`For $x=5$ the left-hand side is:`), r`$$3\mal5+6=21$$`, t(r`Rechts muss $5$ plus die Zahl auch $21$ sein:`, r`A la derecha, $5$ más el número también debe dar $21$:`, r`On the right, $5$ plus the number must be $21$ as well:`), r`$$21-5=16$$`),
      ] },
    { id: 'zahlengerade', niveau: 2, punkte: 4, rechner: false,
      titel: t('Ab welcher Zahl stimmt es?', '¿Desde qué número se cumple?', 'From which number on is it true?'),
      aufgabe: [t(r`Löse die Ungleichung $5x+8>2x-1$.`, r`Resuelve la inecuación $5x+8>2x-1$.`, r`Solve the inequality $5x+8>2x-1$.`)],
      felder: [
        wahl(t('Welche Lösung ist richtig?', '¿Qué solución es correcta?', 'Which solution is correct?'), [r`$x>-3$`, r`$x<-3$`, r`$x>3$`, r`$x>-1$`], 0, (m) => m.index([(x) => x > -3, (x) => x < -3, (x) => x > 3, (x) => x > -1], (x) => 5 * x + 8 > 2 * x - 1), { warum: [null, t(r`Du teilst durch $+3$. Das Zeichen bleibt.`, r`Divides entre $+3$. El signo se mantiene.`, r`You divide by $+3$. The sign stays.`), t(r`$-1-8$ ist $-9$.`, r`$-1-8$ es $-9$.`, r`$-1-8$ is $-9$.`), t(r`Teile zum Schluss durch $3$, nicht durch $9$.`, r`Al final divide entre $3$, no entre $9$.`, r`Divide by $3$ at the end, not by $9$.`)] }),
        zahl(t('Welches ist die kleinste ganze Zahl, die passt?', '¿Cuál es el menor número entero que sirve?', 'What is the smallest integer that works?'), -2, () => { let x = -30; while (!(5 * x + 8 > 2 * x - 1)) x++; return x; }, { fallen: [[-3, t(r`Setze $-3$ ein: Auf beiden Seiten steht $-7$. Das ist gleich, nicht größer.`, r`Sustituye $-3$: en ambos lados queda $-7$. Es igual, no mayor.`, r`Put in $-3$: both sides give $-7$. That is equal, not greater.`)], [-4, t(r`Größer als $-3$ heißt: rechts von $-3$.`, r`Mayor que $-3$ significa a la derecha de $-3$.`, r`Greater than $-3$ means to the right of $-3$.`)]] }),
        wahl(t(r`Wie sieht der Kreis bei $-3$ auf der Zahlengeraden aus?`, r`¿Cómo es el círculo en $-3$ sobre la recta numérica?`, r`What does the circle at $-3$ on the number line look like?`), [t('gefüllt', 'relleno', 'filled in'), t('leer', 'vacío', 'open')], 1, () => (5 * -3 + 8 > 2 * -3 - 1 ? 0 : 1), { warum: [t(r`Gefüllt wäre er bei $\ge$.`, r`Relleno sería con $\ge$.`, r`It would be filled in for $\ge$.`), null] }),
      ],
      tipp: t('Rechne wie bei einer Gleichung und schreibe das Zeichen in jeder Zeile mit.', 'Procede como en una ecuación y escribe el signo en cada renglón.', 'Work as with an equation and copy the sign in every line.'),
      schritte: [
        s(t(r`$x$ auf eine Seite`, r`La $x$ a un lado`, r`$x$ on one side`), r`$$3x+8>-1$$`, r`$$3x>-9$$`),
        s(t(r`Durch $3$ teilen`, r`Dividir entre $3$`, r`Divide by $3$`), r`$$x>-3$$`, t(r`$-3$ selbst gehört nicht dazu, der Kreis ist leer. Die kleinste ganze Zahl ist $-2$.`, r`El propio $-3$ no está incluido; el círculo va vacío. El menor entero es $-2$.`, r`$-3$ itself is not included, so the circle is open. The smallest integer is $-2$.`),
          { figur: zahlengerade(-5, 3, { strahl: { ab: -3, nach: 1, offen: true } }), alt: t('Zahlengerade: leerer Kreis bei −3, alles rechts davon ist dick gezeichnet.', 'Recta numérica: círculo vacío en −3, todo lo que está a la derecha va en grueso.', 'Number line: open circle at −3, everything to the right is drawn thick.') }),
      ] },
    { id: 'umdrehen', niveau: 3, punkte: 4, rechner: false,
      titel: t('Bo prüft seine Lösung', 'Bo comprueba su solución', 'Bo checks his answer'),
      aufgabe: [t(r`Bo löst die Ungleichung $4-3x\ge19$ in zwei Zeilen:`, r`Bo resuelve la inecuación $4-3x\ge19$ en dos renglones:`, r`Bo solves the inequality $4-3x\ge19$ in two lines:`), r`$$-3x\ge15$$`, r`$$x\ge-5$$`, t(r`Zur Kontrolle setzt Bo $x=0$ ein, denn $0$ ist größer als $-5$.`, r`Para comprobar, Bo sustituye $x=0$, porque $0$ es mayor que $-5$.`, r`To check, Bo puts in $x=0$, because $0$ is greater than $-5$.`)],
      felder: [
        zahl(t(r`Welchen Wert hat die linke Seite $4-3x$ für $x=0$?`, r`¿Cuánto vale el lado izquierdo, $4-3x$, para $x=0$?`, r`What is the value of the left-hand side $4-3x$ for $x=0$?`), 4, () => 4 - 3 * 0, { fallen: [[1, t(r`$3\mal0$ ist $0$, nicht $3$.`, r`$3\mal0$ es $0$, no $3$.`, r`$3\mal0$ is $0$, not $3$.`), () => 4 - 3]] }),
        wahl(t(r`$4\ge19$ ist falsch. Welche Lösung ist richtig?`, r`$4\ge19$ es falso. ¿Qué solución es correcta?`, r`$4\ge19$ is false. Which solution is correct?`), [r`$x\ge5$`, r`$x\le5$`, r`$x\le-5$`, r`$x\ge-15$`], 2, (m) => m.index([(x) => x >= 5, (x) => x <= 5, (x) => x <= -5, (x) => x >= -15], (x) => 4 - 3 * x >= 19), { warum: [t(r`Prüfe mit $x=6$: $4-18$ ist negativ.`, r`Prueba con $x=6$: $4-18$ es negativo.`, r`Test $x=6$: $4-18$ is negative.`), t(r`$0$ ist kleiner als $5$, passt aber nicht.`, r`$0$ es menor que $5$, pero no sirve.`, r`$0$ is less than $5$ but does not work.`), null, t(r`Hier fehlt das Teilen durch $-3$. Auch die $0$ würde dazugehören, und die passt nicht.`, r`Aquí falta dividir entre $-3$. Además incluiría el $0$, que no sirve.`, r`The division by $-3$ is missing here. This would also include $0$, which does not work.`)] }),
        wahl(t(r`Wie sieht das auf der Zahlengeraden aus?`, r`¿Cómo se ve en la recta numérica?`, r`What does this look like on the number line?`), [t(r`gefüllter Kreis bei $-5$, Strahl nach links`, r`círculo relleno en $-5$, marcado hacia la izquierda`, r`filled circle at $-5$, going left`), t(r`gefüllter Kreis bei $-5$, Strahl nach rechts`, r`círculo relleno en $-5$, marcado hacia la derecha`, r`filled circle at $-5$, going right`), t(r`leerer Kreis bei $-5$, Strahl nach links`, r`círculo vacío en $-5$, marcado hacia la izquierda`, r`open circle at $-5$, going left`)], 0, () => { const w = (x) => 4 - 3 * x >= 19; return [(x) => x <= -5, (x) => x >= -5, (x) => x < -5].findIndex((f) => [-9, -6, -5, -4, 0, 3].every((x) => f(x) === w(x))); }, { warum: [null, t(r`Rechts von $-5$ liegt die $0$, und die passt nicht.`, r`A la derecha de $-5$ está el $0$, que no sirve.`, r`$0$ lies to the right of $-5$, and it does not work.`), t(r`Für $x=-5$ steht links genau $19$. Bei $\ge$ gehört das dazu.`, r`Para $x=-5$, a la izquierda queda justo $19$. Con $\ge$ está incluido.`, r`For $x=-5$ the left-hand side is exactly $19$. With $\ge$ that is included.`)] }),
      ],
      tipp: t(r`In der zweiten Zeile teilt Bo durch $-3$. Was passiert dabei mit dem Zeichen?`, r`En el segundo renglón, Bo divide entre $-3$. ¿Qué pasa entonces con el signo?`, r`In the second line Bo divides by $-3$. What happens to the sign?`),
      schritte: [
        s(t('Kontrolle', 'Comprobación', 'Check'), t(r`Für $x=0$ ist die linke Seite $4$. Das ist nicht mindestens $19$. Bos Lösung ist also falsch.`, r`Para $x=0$, el lado izquierdo vale $4$. No llega a $19$. La solución de Bo es incorrecta.`, r`For $x=0$ the left-hand side is $4$. That is not at least $19$. So Bo’s answer is wrong.`)),
        s(t(r`Durch $-3$ teilen`, r`Dividir entre $-3$`, r`Divide by $-3$`), t('Dabei dreht sich das Zeichen um:', 'Al hacerlo, el signo se invierte:', 'This turns the sign round:'), r`$$-3x\ge15$$`, r`$$x\le-5$$`,
          { figur: zahlengerade(-9, 1, { strahl: { ab: -5, nach: -1 } }), alt: t('Zahlengerade: gefüllter Kreis bei −5, alles links davon ist dick gezeichnet.', 'Recta numérica: círculo relleno en −5, todo lo que está a la izquierda va en grueso.', 'Number line: filled circle at −5, everything to the left is drawn thick.') }),
        s(t('Noch eine Probe', 'Otra comprobación', 'One more check'), t(r`$x=-6$ liegt links von $-5$:`, r`$x=-6$ está a la izquierda de $-5$:`, r`$x=-6$ lies to the left of $-5$:`), r`$$4-3\mal(-6)=22$$`, t(r`$22$ ist mindestens $19$. Es passt.`, r`$22$ es al menos $19$. Sirve.`, r`$22$ is at least $19$. It works.`)),
      ] },
    { id: 'lastenaufzug', niveau: 3, punkte: 4, rechner: true,
      titel: t('Der Lastenaufzug', 'El montacargas', 'The goods lift'),
      aufgabe: [t(r`Ein Lastenaufzug trägt höchstens $600$ kg. Aylin fährt mit und wiegt $54$ kg. Sie will möglichst viele Kisten mitnehmen. Jede Kiste wiegt $24$ kg.`, r`Un montacargas soporta como máximo $600$ kg. Aylin sube también y pesa $54$ kg. Quiere llevar la mayor cantidad posible de cajas. Cada caja pesa $24$ kg.`, r`A goods lift can carry at most $600$ kg. Aylin rides in it too and weighs $54$ kg. She wants to take as many boxes as possible. Each box weighs $24$ kg.`)],
      felder: [
        wahl(t(r`Welche Ungleichung passt für $x$ Kisten?`, r`¿Qué inecuación corresponde a $x$ cajas?`, r`Which inequality fits for $x$ boxes?`), [r`$24x+54\ge600$`, r`$24x-54\le600$`, r`$24x+54\le600$`, r`$24\mul(x+54)\le600$`], 2, () => { const w = (x) => { let g = 54; for (let i = 0; i < x; i++) g += 24; return !(g > 600); }; const n = Array.from({ length: 40 }, (_, i) => i); return [(x) => 24 * x + 54 >= 600, (x) => 24 * x - 54 <= 600, (x) => 24 * x + 54 <= 600, (x) => 24 * (x + 54) <= 600].findIndex((f) => n.every((x) => f(x) === w(x))); }, { warum: [t('Höchstens heißt: nicht mehr als.', 'Como máximo significa: no más de.', 'At most means: not more than.'), t('Aylin macht den Aufzug schwerer, nicht leichter.', 'Aylin añade peso al montacargas, no lo quita.', 'Aylin makes the lift heavier, not lighter.'), null, t(r`$54$ ist Aylins Gewicht, keine Anzahl von Kisten.`, r`$54$ es el peso de Aylin, no una cantidad de cajas.`, r`$54$ is Aylin’s weight, not a number of boxes.`)] }),
        zahl(t('Wie viele Kisten kann sie höchstens mitnehmen?', '¿Cuántas cajas puede llevar como máximo?', 'How many boxes can she take at most?'), 22, () => { let n = 0; while (54 + 24 * (n + 1) <= 600) n++; return n; }, { fallen: [[25, t('Aylin selbst wiegt auch etwas.', 'Aylin también pesa.', 'Aylin weighs something too.'), () => 600 / 24], [23, t(r`$23$ Kisten und Aylin wiegen mehr als $600$ kg. Hier wird abgerundet.`, r`$23$ cajas y Aylin pesan más de $600$ kg. Aquí se redondea hacia abajo.`, r`$23$ boxes and Aylin weigh more than $600$ kg. You have to round down here.`), () => Math.ceil(546 / 24)]] }),
        zahl(t('Wie viel Kilogramm dürfte dann noch dazukommen?', '¿Cuántos kilogramos más se podrían añadir entonces?', 'How many more kilograms could then be added?'), 18, () => 600 - 54 - 22 * 24, { einheit: 'kg', fallen: [[72, t('Ziehe auch Aylins Gewicht ab.', 'Resta también el peso de Aylin.', 'Subtract Aylin’s weight as well.'), () => 600 - 22 * 24]] }),
      ],
      tipp: t('Alles zusammen darf nicht mehr als 600 kg wiegen. Halbe Kisten gibt es nicht.', 'Todo junto no puede pesar más de 600 kg. No hay medias cajas.', 'Everything together must not weigh more than 600 kg. There are no half boxes.'),
      schritte: [
        s(t('Ungleichung', 'Inecuación', 'Inequality'), r`$$24x+54\le600$$`),
        s(t('Lösen', 'Resolver', 'Solve'), r`$$24x\le546$$`, r`$$x\le22.75$$`, t(r`Es passen höchstens $22$ Kisten hinein.`, r`Caben como máximo $22$ cajas.`, r`At most $22$ boxes fit.`)),
        s(t('Rest', 'Lo que sobra', 'What is left'), r`$$600-54-22\mal24=18$$`),
      ] },
  ],
};
