import { t, r, s, zahl, wahl, zahlengerade, lupe } from '../../../helfer.mjs';

const summe = (...z) => z.reduce((a, b) => a + b, 0);
const alle = (a, b, p) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);

/** Zahlen unter der Achse, mit richtigem Minuszeichen */
const achse = (...z) => z.map((x) => [x, String(x).replace('-', '−')]);

export default {
  id: 'zahlen-unter-null', reihe: 60, bereich: 'rechnen', farbe: 'pink', vorher: ['terme-und-rechenregeln'],
  slug: t('zahlen-unter-null', 'numeros-bajo-cero', 'numbers-below-zero'),
  titel: t('Ganze Zahlen: Rechnen unter null', 'Números enteros: calcular bajo cero', 'Integers: calculating below zero'),
  kurz: t(
    'Negative Zahlen ordnen, Betrag und Gegenzahl finden, addieren, subtrahieren, malnehmen und teilen.',
    'Ordenar números negativos, hallar el valor absoluto y el opuesto, sumar, restar, multiplicar y dividir.',
    'Ordering negative numbers, finding absolute value and opposite, adding, subtracting, multiplying and dividing.',
  ),
  suche: t(
    'ganze Zahlen negative Zahlen Vorzeichen Betrag Gegenzahl Zahlengerade ordnen addieren subtrahieren multiplizieren dividieren minus mal minus Klammer',
    'números enteros números negativos signo valor absoluto opuesto recta numérica ordenar sumar restar multiplicar dividir menos por menos paréntesis',
    'integers negative numbers sign absolute value opposite number line order add subtract multiply divide minus times minus brackets',
  ),
  merke: [
    { titel: t('Links von der Null geht es weiter', 'A la izquierda del cero también hay números', 'It goes on to the left of zero'), text: [
      { figur: lupe(-9, 4, 13, [[-8, 'A'], [-3, 'B'], [3, 'C']], achse(-8, -3, 0, 3)), alt: t('Zahlengerade von −9 bis 4. A steht bei −8, B bei −3 und C bei 3.', 'Recta numérica de −9 a 4. A está en −8, B en −3 y C en 3.', 'Number line from −9 to 4. A is at −8, B at −3 and C at 3.') },
      t(r`Zahlen links von der $0$ sind **negativ**. Wer weiter rechts steht, ist größer: $-8<-3$ und $-3<0$.`, r`Los números a la izquierda del $0$ son **negativos**. El que está más a la derecha es mayor: $-8<-3$ y $-3<0$.`, r`Numbers to the left of $0$ are **negative**. The one further to the right is greater: $-8<-3$ and $-3<0$.`),
      t(r`Der **Betrag** ist der Abstand zur Null: $|{-8}|=8$. $B$ und $C$ sind gleich weit von der Null weg. $-3$ und $3$ heißen darum **Gegenzahlen**.`, r`El **valor absoluto** es la distancia al cero: $|{-8}|=8$. $B$ y $C$ están a la misma distancia del cero. Por eso $-3$ y $3$ son **opuestos**.`, r`The **absolute value** is the distance from zero: $|{-8}|=8$. $B$ and $C$ are equally far from zero. That is why $-3$ and $3$ are called **opposites**.`),
    ] },
    { titel: t('Plus und minus sind Schritte', 'Sumar y restar son pasos', 'Plus and minus are steps'), text: [
      { figur: zahlengerade(-6, 3, { spruenge: [[-5, 2]] }), alt: t('Zahlengerade von −6 bis 3 mit einem Sprung von −5 nach 2, beschriftet mit +7.', 'Recta numérica de −6 a 3 con un salto de −5 a 2, marcado con +7.', 'Number line from −6 to 3 with a jump from −5 to 2, labelled +7.') },
      t(r`Plus heißt nach rechts, minus nach links: $-5+7=2$ und $3-9=-6$.`, r`Sumar es ir a la derecha y restar, a la izquierda: $-5+7=2$ y $3-9=-6$.`, r`Plus means go right, minus means go left: $-5+7=2$ and $3-9=-6$.`),
    ] },
    { titel: t('Zwei Zeichen treffen sich', 'Cuando se juntan dos signos', 'When two signs meet'), text: [
      t(r`Punkte beim Spielen helfen dir. **Du bekommst $3$ Minuspunkte** ($+(-3)$): Du hast $3$ weniger. **Dir werden $3$ Minuspunkte gestrichen** ($-(-3)$): Du hast $3$ mehr.`, r`Piensa en los puntos de un juego. **Te dan $3$ puntos en contra** ($+(-3)$): tienes $3$ menos. **Te quitan $3$ puntos en contra** ($-(-3)$): tienes $3$ más.`, r`Think of points in a game. **You are given $3$ penalty points** ($+(-3)$): you have $3$ fewer. **$3$ penalty points are cancelled** ($-(-3)$): you have $3$ more.`),
      r`$$10+(-3)=10-3=7$$`, r`$$10-(-3)=10+3=13$$`,
    ] },
    { titel: t('Mal und geteilt', 'Multiplicar y dividir', 'Times and divide'), text: [
      t(r`Rechne erst ohne Vorzeichen. Dann zählst du: **Gleiche** Vorzeichen ergeben plus, **verschiedene** ergeben minus.`, r`Primero calcula sin signos. Luego mira: signos **iguales** dan más; signos **distintos** dan menos.`, r`First work it out without signs. Then look: **same** signs give plus, **different** signs give minus.`),
      { tabelle: [[t('Vorzeichen', 'Signos', 'Signs'), t('Beispiel', 'Ejemplo', 'Example')], [t('gleich', 'iguales', 'same'), r`$(-4)\mal(-6)=24$`], [t('gleich', 'iguales', 'same'), r`$(-24)\geteilt(-6)=4$`], [t('verschieden', 'distintos', 'different'), r`$(-4)\mal6=-24$`], [t('verschieden', 'distintos', 'different'), r`$24\geteilt(-6)=-4$`]] },
      t(r`Bei Potenzen kommt es auf die Zahl der Minuszeichen an: $(-2)^3=-8$, aber $(-2)^4=16$.`, r`En las potencias importa cuántos signos menos hay: $(-2)^3=-8$, pero $(-2)^4=16$.`, r`With powers, the number of minus signs matters: $(-2)^3=-8$, but $(-2)^4=16$.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Im Quiz hat Team Blau $20$ Punkte. Es verliert $35$ Punkte und gewinnt dann $10$. Wie steht es? Berechne danach $-6\mal(4-9)$.`, r`En un concurso, el equipo azul tiene $20$ puntos. Pierde $35$ y después gana $10$. ¿Cuántos tiene? Luego calcula $-6\mal(4-9)$.`, r`In a quiz, the blue team has $20$ points. It loses $35$ points and then wins $10$. What is the score? Then work out $-6\mal(4-9)$.`)],
    schritte: [
      s(t('Minus: nach links', 'Restar: a la izquierda', 'Minus: go left'), r`$$20-35=-15$$`),
      s(t('Plus: nach rechts', 'Sumar: a la derecha', 'Plus: go right'), r`$$-15+10=-5$$`),
      s(t('Erst die Klammer', 'Primero el paréntesis', 'Brackets first'), r`$$4-9=-5$$`),
      s(t('Dann mal', 'Después, multiplicar', 'Then times'), t(r`Beide Zahlen sind negativ, also ist das Ergebnis positiv:`, r`Los dos números son negativos; el resultado es positivo:`, r`Both numbers are negative, so the result is positive:`), r`$$-6\mal(-5)=30$$`),
    ],
    antwort: t(r`Team Blau hat $-5$ Punkte. Der Term hat den Wert $30$.`, r`El equipo azul tiene $-5$ puntos. La expresión vale $30$.`, r`The blue team has $-5$ points. The value of the expression is $30$.`),
  },
  fehler: [
    { titel: t('Die größere Ziffer gewinnt', 'Gana la cifra mayor', 'The bigger digit wins'), text: [t(r`$-9$ ist nicht größer als $-2$. $-9$ steht weiter links, also ist es kleiner. Nur der Betrag ist größer.`, r`$-9$ no es mayor que $-2$. $-9$ está más a la izquierda; entonces es menor. Solo su valor absoluto es mayor.`, r`$-9$ is not greater than $-2$. $-9$ is further to the left, so it is smaller. Only its absolute value is greater.`)] },
    { titel: t('Minus und minus ist nicht immer plus', 'Menos y menos no siempre es más', 'Minus and minus is not always plus'), text: [t(r`$-4-6$ ist $-10$, nicht $10$. Du stehst bei $-4$ und gehst noch weiter nach links. Die Regel mit den gleichen Vorzeichen gilt für mal und geteilt.`, r`$-4-6$ es $-10$, no $10$. Estás en $-4$ y sigues hacia la izquierda. La regla de los signos iguales es para multiplicar y dividir.`, r`$-4-6$ is $-10$, not $10$. You are at $-4$ and go even further left. The rule about same signs is for times and divide.`)] },
    { titel: t('Das Minus vergessen', 'Olvidar el signo menos', 'Forgetting the minus sign'), text: [t(r`$-7+2$ ist $-5$ und nicht $-9$. Von $-7$ gehst du zwei Schritte nach **rechts**.`, r`$-7+2$ es $-5$ y no $-9$. Desde $-7$ avanzas dos pasos a la **derecha**.`, r`$-7+2$ is $-5$ and not $-9$. From $-7$ you take two steps to the **right**.`)] },
  ],
  aufgaben: [
    { id: 'countdown', niveau: 1, punkte: 4, rechner: false,
      titel: t('Countdown für die Rakete', 'Cuenta regresiva del cohete', 'Countdown for the rocket'),
      aufgabe: [t(r`Beim Start einer Rakete zählt eine Uhr die Sekunden. Bei $0$ hebt sie ab. Zeiten vor dem Start sind negativ.`, r`En el lanzamiento de un cohete, un reloj cuenta los segundos. En $0$ despega. Los tiempos antes del despegue son negativos.`, r`When a rocket is launched, a clock counts the seconds. It lifts off at $0$. Times before lift-off are negative.`),
        { figur: lupe(-12, 8, 20, [[-12, 'A'], [-3, 'B'], [8, 'C']], achse(-12, -8, -4, 0, 4, 8)), alt: t('Zahlengerade von −12 bis 8. A steht bei −12, B bei −3 und C bei 8.', 'Recta numérica de −12 a 8. A está en −12, B en −3 y C en 8.', 'Number line from −12 to 8. A is at −12, B at −3 and C at 8.') }],
      felder: [
        zahl(t(r`Bei $-12$ (Punkt $A$) geht das Licht aus, bei $-3$ (Punkt $B$) zünden die Motoren. Wie viele Sekunden liegen dazwischen?`, r`En $-12$ (punto $A$) se apaga la luz y en $-3$ (punto $B$) se encienden los motores. ¿Cuántos segundos pasan entre los dos?`, r`At $-12$ (point $A$) the lights go out, and at $-3$ (point $B$) the engines start. How many seconds lie between them?`), 9, () => Math.abs(-3 - -12), { fallen: [[15, t(r`Beide Zeiten sind vor der Null, also auf derselben Seite.`, r`Los dos tiempos están antes del cero, del mismo lado.`, r`Both times are before zero, on the same side.`), () => 12 + 3]] }),
        zahl(t(r`Bei $8$ (Punkt $C$) verschwindet die Rakete in den Wolken. Wie viele Sekunden nach dem Zünden ist das?`, r`En $8$ (punto $C$), el cohete desaparece entre las nubes. ¿Cuántos segundos después del encendido es?`, r`At $8$ (point $C$) the rocket disappears into the clouds. How many seconds after the engines start is that?`), 11, () => Math.abs(8 - -3), { fallen: [[5, t(r`Von $-3$ bis $0$ und dann noch von $0$ bis $8$: Das wird addiert.`, r`De $-3$ a $0$ y luego de $0$ a $8$: eso se suma.`, r`From $-3$ to $0$ and then from $0$ to $8$: you add these.`), () => 8 - 3]] }),
        zahl(t(r`$5$ Sekunden vor dem Zünden ertönt ein Signal. Was zeigt die Uhr?`, r`$5$ segundos antes del encendido suena una señal. ¿Qué marca el reloj?`, r`A signal sounds $5$ seconds before the engines start. What does the clock show?`), -8, () => alle(-12, 8, (x) => -3 - x === 5)[0], { fallen: [[2, t('Davor heißt weiter links.', 'Antes significa más a la izquierda.', 'Before means further to the left.'), () => -3 + 5], [8, t('Vor dem Start sind die Zeiten negativ.', 'Antes del despegue, los tiempos son negativos.', 'Times before lift-off are negative.')]] }),
      ],
      tipp: t('Zähle die Schritte auf der Zahlengeraden.', 'Cuenta los pasos en la recta numérica.', 'Count the steps on the number line.'),
      schritte: [
        s(t('Von A nach B', 'De A a B', 'From A to B'), t(r`Von $-12$ bis $0$ sind es $12$ Schritte, von $-3$ bis $0$ sind es $3$.`, r`De $-12$ a $0$ hay $12$ pasos; de $-3$ a $0$, $3$.`, r`From $-12$ to $0$ is $12$ steps, and from $-3$ to $0$ is $3$.`), r`$$12-3=9$$`),
        s(t('Von B nach C', 'De B a C', 'From B to C'), r`$$3+8=11$$`),
        s(t('Fünf davor', 'Cinco antes', 'Five before'), r`$$-3-5=-8$$`),
      ] },
    { id: 'karten-ordnen', niveau: 1, punkte: 4, rechner: false,
      titel: t('Karten in der richtigen Reihe', 'Tarjetas en orden', 'Cards in the right order'),
      aufgabe: [t(r`Auf fünf Karten steht: $-14$, $\;9$, $\;-41$, $\;0$ und $|{-20}|$.`, r`En cinco tarjetas dice: $-14$, $\;9$, $\;-41$, $\;0$ y $|{-20}|$.`, r`The five cards say: $-14$, $\;9$, $\;-41$, $\;0$ and $|{-20}|$.`)],
      felder: [
        zahl(t('Welche Zahl ist am kleinsten?', '¿Cuál es el número menor?', 'Which number is the smallest?'), -41, () => Math.min(-14, 9, -41, 0, 20), { fallen: [[0, t(r`Links von der $0$ stehen noch Zahlen.`, r`A la izquierda del $0$ todavía hay números.`, r`There are still numbers to the left of $0$.`)], [-14, t(r`$-41$ steht noch weiter links.`, r`$-41$ está todavía más a la izquierda.`, r`$-41$ is even further to the left.`)]] }),
        zahl(t('Welche Zahl ist am größten? Schreib sie ohne Betragsstriche.', '¿Cuál es el mayor? Escríbelo sin las barras.', 'Which number is the largest? Write it without the bars.'), 20, () => Math.max(-14, 9, -41, 0, Math.abs(-20)), { fallen: [[9, t(r`Schau dir $|{-20}|$ noch einmal an. Ein Betrag ist nie negativ.`, r`Mira otra vez $|{-20}|$. Un valor absoluto nunca es negativo.`, r`Look at $|{-20}|$ again. An absolute value is never negative.`)], [-20, t('Der Betrag ist der Abstand zur Null. Er ist nicht negativ.', 'El valor absoluto es la distancia al cero. No es negativo.', 'The absolute value is the distance from zero. It is not negative.')]] }),
        zahl(t(r`Was ist die Gegenzahl von $-14$?`, r`¿Cuál es el opuesto de $-14$?`, r`What is the opposite of $-14$?`), 14, () => 0 - -14),
        zahl(t(r`Wie weit sind $-14$ und $9$ voneinander entfernt?`, r`¿A qué distancia están $-14$ y $9$?`, r`How far apart are $-14$ and $9$?`), 23, () => Math.abs(9 - -14), { fallen: [[5, t(r`Die Null liegt dazwischen. Zähle beide Abstände zusammen.`, r`El cero está en medio. Suma las dos distancias.`, r`Zero lies between them. Add both distances.`), () => 14 - 9]] }),
      ],
      tipp: t(r`$|{-20}|$ ist der Abstand von $-20$ zur Null.`, r`$|{-20}|$ es la distancia de $-20$ al cero.`, r`$|{-20}|$ is the distance from $-20$ to zero.`),
      schritte: [
        s(t('Betrag ausrechnen', 'Calcular el valor absoluto', 'Work out the absolute value'), r`$$|{-20}|=20$$`),
        s(t('Ordnen', 'Ordenar', 'Put in order'), r`$$-41<-14<0<9<20$$`),
        s(t('Gegenzahl', 'Opuesto', 'Opposite'), t(r`Gleich weit von der Null, aber auf der anderen Seite: $14$.`, r`A la misma distancia del cero, pero al otro lado: $14$.`, r`The same distance from zero, but on the other side: $14$.`)),
        s(t('Abstand', 'Distancia', 'Distance'), r`$$14+9=23$$`),
      ] },
    { id: 'plus-und-minus', niveau: 2, punkte: 4, rechner: false,
      titel: t('Nach links oder nach rechts?', '¿Izquierda o derecha?', 'Left or right?'),
      aufgabe: [t('Mach zuerst aus zwei Zeichen eines.', 'Primero convierte dos signos en uno.', 'First turn two signs into one.')],
      felder: [
        zahl(r`$-17+9=$`, -8, () => summe(9, -17), { fallen: [[-26, t('Plus geht nach rechts, zur Null hin.', 'Sumar es ir a la derecha, hacia el cero.', 'Plus goes right, towards zero.'), () => -17 - 9], [8, t(r`$9$ Schritte reichen nicht bis zur Null.`, r`$9$ pasos no alcanzan para llegar al cero.`, r`$9$ steps are not enough to reach zero.`), () => 17 - 9]] }),
        zahl(r`$6-(-11)=$`, 17, () => summe(6, 11), { fallen: [[-5, t('Einen Minuspunkt streichen macht mehr.', 'Quitar un punto en contra da más.', 'Taking away a penalty gives you more.'), () => 6 - 11]] }),
        zahl(r`$-25-15=$`, -40, () => summe(-25, -15), { fallen: [[40, t(r`Du stehst bei $-25$ und gehst noch weiter nach links.`, r`Estás en $-25$ y sigues hacia la izquierda.`, r`You are at $-25$ and go even further left.`), () => 25 + 15], [-10, t('Minus geht nach links, nicht nach rechts.', 'Restar es ir a la izquierda, no a la derecha.', 'Minus goes left, not right.'), () => -25 + 15]] }),
        zahl(r`$-13+(-7)-(-20)=$`, 0, () => summe(-13, -7, 20), { fallen: [[-40, t(r`$-(-20)$ wird zu $+20$.`, r`$-(-20)$ se convierte en $+20$.`, r`$-(-20)$ becomes $+20$.`), () => -13 - 7 - 20], [14, t(r`$+(-7)$ wird zu $-7$.`, r`$+(-7)$ se convierte en $-7$.`, r`$+(-7)$ becomes $-7$.`), () => -13 + 7 + 20]] }),
      ],
      tipp: t(r`$+(-7)$ wird zu $-7$, und $-(-20)$ wird zu $+20$.`, r`$+(-7)$ se vuelve $-7$ y $-(-20)$ se vuelve $+20$.`, r`$+(-7)$ becomes $-7$, and $-(-20)$ becomes $+20$.`),
      schritte: [
        s(t('Nach rechts', 'A la derecha', 'Go right'), r`$$-17+9=-8$$`),
        s(t('Minus wird plus', 'Menos se vuelve más', 'Minus becomes plus'), r`$$6-(-11)=6+11=17$$`),
        s(t('Weiter nach links', 'Más a la izquierda', 'Further left'), r`$$-25-15=-40$$`),
        s(t('Drei Zahlen', 'Tres números', 'Three numbers'), r`$$-13-7+20=-20+20=0$$`),
      ] },
    { id: 'tauziehen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Tauziehen', 'Jalar la cuerda', 'Tug of war'),
      aufgabe: [t(r`Am Anfang ist die Mitte des Seils bei $0$. Zieht das rechte Team, geht sie um so viele Schritte ins Plus. Zieht das linke Team, geht sie ins Minus. Bisher: $+3$, $-5$, $-4$, $+2$.`, r`Al principio, el centro de la cuerda está en $0$. Si jala el equipo derecho, avanza hacia los positivos. Si jala el izquierdo, hacia los negativos. Hasta ahora: $+3$, $-5$, $-4$, $+2$.`, r`At the start, the middle of the rope is at $0$. When the right team pulls, it moves into the plus numbers. When the left team pulls, it moves into the minus numbers. So far: $+3$, $-5$, $-4$, $+2$.`)],
      felder: [
        zahl(t('Wo ist die Mitte des Seils jetzt?', '¿Dónde está ahora el centro de la cuerda?', 'Where is the middle of the rope now?'), -4, () => summe(3, -5, -4, 2), { fallen: [[4, t('Das linke Team hat stärker gezogen.', 'El equipo izquierdo jaló más.', 'The left team pulled harder.'), () => 9 - 5], [14, t('Achte auf die Vorzeichen.', 'Fíjate en los signos.', 'Watch the signs.'), () => 3 + 5 + 4 + 2]] }),
        zahl(t(r`Das linke Team gewinnt bei $-10$. Wie viele Schritte fehlen ihm noch?`, r`El equipo izquierdo gana en $-10$. ¿Cuántos pasos le faltan?`, r`The left team wins at $-10$. How many steps does it still need?`), 6, () => Math.abs(-10 - -4), { fallen: [[14, t(r`Beide Zahlen sind auf derselben Seite der Null.`, r`Los dos números están del mismo lado del cero.`, r`Both numbers are on the same side of zero.`), () => 10 + 4]] }),
        zahl(t(r`Das rechte Team zieht jetzt so stark, dass die Mitte bei $1$ steht. Um wie viele Schritte?`, r`Ahora el equipo derecho jala tanto que el centro queda en $1$. ¿Cuántos pasos fueron?`, r`Now the right team pulls so hard that the middle ends up at $1$. By how many steps?`), 5, () => 1 - -4, { fallen: [[3, t(r`Von $-4$ bis $0$ sind es schon $4$.`, r`De $-4$ a $0$ ya hay $4$.`, r`From $-4$ to $0$ is already $4$.`), () => 4 - 1]] }),
      ],
      tipp: t('Zähle erst alles für das rechte Team zusammen, dann alles für das linke.', 'Suma primero todo lo del equipo derecho y luego todo lo del izquierdo.', 'First add up everything for the right team, then everything for the left team.'),
      schritte: [
        s(t('Beide Teams', 'Los dos equipos', 'Both teams'), t(r`Rechts: $3+2=5$. Links: $5+4=9$.`, r`Derecha: $3+2=5$. Izquierda: $5+4=9$.`, r`Right: $3+2=5$. Left: $5+4=9$.`), r`$$5-9=-4$$`),
        s(t('Bis zum Sieg', 'Hasta ganar', 'Until they win'), t(r`Von $-4$ bis $-10$:`, r`De $-4$ a $-10$:`, r`From $-4$ to $-10$:`), r`$$10-4=6$$`),
        s(t('Zurück über die Null', 'De vuelta, pasando el cero', 'Back across zero'), t(r`$4$ Schritte bis $0$, dann noch $1$:`, r`$4$ pasos hasta $0$ y luego $1$ más:`, r`$4$ steps to $0$, then $1$ more:`), r`$$4+1=5$$`),
      ] },
    { id: 'minuszeichen-zaehlen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Minuszeichen zählen', 'Contar los signos menos', 'Counting minus signs'),
      aufgabe: [t('Rechne erst ohne Vorzeichen. Zähle danach die negativen Faktoren.', 'Primero calcula sin signos. Después cuenta los factores negativos.', 'First work it out without signs. Then count the negative factors.')],
      felder: [
        zahl(r`$(-2)\mal(-3)\mal(-5)=$`, -30, () => [-2, -3, -5].reduce((a, b) => a * b), { fallen: [[30, t('Es sind drei negative Faktoren.', 'Hay tres factores negativos.', 'There are three negative factors.'), () => 2 * 3 * 5], [-10, t('Hier wird malgenommen, nicht addiert.', 'Aquí se multiplica, no se suma.', 'You multiply here, you do not add.'), () => -2 - 3 - 5]] }),
        zahl(r`$(-10)^3=$`, -1000, () => [-10, -10, -10].reduce((a, b) => a * b), { fallen: [[1000, t('Drei Minuszeichen sind eine ungerade Zahl.', 'Tres signos menos: es un número impar.', 'Three minus signs is an odd number.'), () => 10 ** 3], [-30, t(r`Hoch $3$ heißt nicht mal $3$.`, r`Elevar a $3$ no es multiplicar por $3$.`, r`To the power of $3$ does not mean times $3$.`), () => -10 * 3]] }),
        zahl(r`$(-56)\geteilt(-7)=$`, 8, () => alle(-60, 60, (x) => x * -7 === -56)[0], { fallen: [[-8, t('Gleiche Vorzeichen ergeben plus.', 'Signos iguales dan más.', 'Same signs give plus.'), () => -56 / 7]] }),
        wahl(t(r`Zehn Zahlen werden malgenommen. Keine ist $0$, und genau sieben sind negativ. Wie ist das Ergebnis?`, r`Se multiplican diez números. Ninguno es $0$ y exactamente siete son negativos. ¿Cómo es el resultado?`, r`Ten numbers are multiplied. None of them is $0$, and exactly seven are negative. What is the result like?`), [t('positiv', 'positivo', 'positive'), t('negativ', 'negativo', 'negative'), t('Das kann man nicht wissen.', 'No se puede saber.', 'You cannot tell.')], 1, () => [1, -1].indexOf([1, 1, 1, -1, -1, -1, -1, -1, -1, -1].reduce((a, b) => a * b)), { warum: [t('Je zwei Minuszeichen heben sich auf. Eines bleibt übrig.', 'Cada dos signos menos se anulan. Queda uno.', 'Every two minus signs cancel out. One is left.'), null, t('Die Zahl der Minuszeichen reicht dafür aus.', 'Basta con saber cuántos signos menos hay.', 'The number of minus signs is enough to know.')] }),
      ],
      tipp: t('Zwei Minuszeichen heben sich auf. Bleibt eines übrig?', 'Dos signos menos se anulan. ¿Queda alguno?', 'Two minus signs cancel out. Is one left over?'),
      schritte: [
        s(t('Drei Faktoren', 'Tres factores', 'Three factors'), t(r`$2\mal3\mal5=30$. Drei Minuszeichen: Eines bleibt übrig, also $-30$.`, r`$2\mal3\mal5=30$. Tres signos menos: queda uno; entonces es $-30$.`, r`$2\mal3\mal5=30$. Three minus signs: one is left, so $-30$.`)),
        s(t('Eine Potenz', 'Una potencia', 'A power'), t(r`$10^3=1000$. Wieder drei Minuszeichen, also $-1000$.`, r`$10^3=1000$. Otra vez tres signos menos; entonces es $-1000$.`, r`$10^3=1000$. Three minus signs again, so $-1000$.`)),
        s(t('Geteilt', 'División', 'Divide'), t(r`$56\geteilt7=8$. Beide Zahlen sind negativ, also $8$.`, r`$56\geteilt7=8$. Los dos números son negativos; entonces es $8$.`, r`$56\geteilt7=8$. Both numbers are negative, so $8$.`)),
        s(t('Sieben von zehn', 'Siete de diez', 'Seven out of ten'), t(r`Sieben ist ungerade. Das Ergebnis ist negativ.`, r`Siete es impar. El resultado es negativo.`, r`Seven is odd. The result is negative.`)),
      ] },
    { id: 'alles-zusammen', niveau: 3, punkte: 5, rechner: false,
      titel: t('Alles auf einmal', 'Todo junto', 'Everything at once'),
      aufgabe: [t('Denk an die Reihenfolge: Klammer, dann mal und geteilt, dann plus und minus.', 'Recuerda el orden: paréntesis; después multiplicar y dividir; después sumar y restar.', 'Remember the order: brackets, then times and divide, then plus and minus.')],
      felder: [
        zahl(r`$12-4\mal(3-8)=$`, 32, () => 12 + 20, { fallen: [[-8, t(r`$-4\mal(-5)$ ist $+20$.`, r`$-4\mal(-5)$ es $+20$.`, r`$-4\mal(-5)$ is $+20$.`), () => 12 - 20], [-40, t('Mal kommt vor minus.', 'Multiplicar va antes que restar.', 'Multiply before you subtract.'), () => (12 - 4) * (3 - 8)]] }),
        zahl(r`$-18\geteilt(5-11)+(-7)=$`, -4, () => 3 - 7, { fallen: [[-10, t(r`$-18\geteilt(-6)$ ist $+3$.`, r`$-18\geteilt(-6)$ es $+3$.`, r`$-18\geteilt(-6)$ is $+3$.`), () => -3 - 7], [10, t(r`$+(-7)$ macht weniger, nicht mehr.`, r`$+(-7)$ da menos, no más.`, r`$+(-7)$ makes it less, not more.`), () => 3 + 7]] }),
        zahl(r`$-2\mal(-6+9)-(-10)=$`, 4, () => -6 + 10, { fallen: [[-16, t(r`$-(-10)$ wird zu $+10$.`, r`$-(-10)$ se convierte en $+10$.`, r`$-(-10)$ becomes $+10$.`), () => -6 - 10], [40, t(r`$-6+9$ ist $3$.`, r`$-6+9$ es $3$.`, r`$-6+9$ is $3$.`), () => -2 * -15 + 10]] }),
        zahl(t(r`Eine Zahl plus $5$ ergibt $-9$. Welche Zahl ist es?`, r`Un número más $5$ da $-9$. ¿Qué número es?`, r`A number plus $5$ gives $-9$. Which number is it?`), -14, () => alle(-30, 30, (x) => x + 5 === -9)[0], { fallen: [[-4, t(r`Mach die Probe: $-4+5=1$.`, r`Comprueba: $-4+5=1$.`, r`Check it: $-4+5=1$.`), () => -9 + 5], [4, t(r`Mach die Probe: $4+5=9$.`, r`Comprueba: $4+5=9$.`, r`Check it: $4+5=9$.`), () => 9 - 5]] }),
      ],
      tipp: t('Rechne die Klammer aus und schreib den Term neu ab.', 'Calcula el paréntesis y vuelve a escribir la expresión.', 'Work out the brackets and write the expression again.'),
      schritte: [
        s(t('Erster Term', 'Primera expresión', 'First expression'), r`$$12-4\mal(-5)=12+20=32$$`),
        s(t('Zweiter Term', 'Segunda expresión', 'Second expression'), r`$$-18\geteilt(-6)=3$$`, r`$$3+(-7)=-4$$`),
        s(t('Dritter Term', 'Tercera expresión', 'Third expression'), r`$$-2\mal3-(-10)=-6+10=4$$`),
        s(t('Rückwärts', 'Al revés', 'Backwards'), t(r`Geh von $-9$ fünf Schritte nach links:`, r`Desde $-9$, da cinco pasos a la izquierda:`, r`From $-9$, go five steps to the left:`), r`$$-9-5=-14$$`),
      ] },
  ],
};
