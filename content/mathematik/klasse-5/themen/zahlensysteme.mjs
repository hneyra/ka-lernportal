import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

/** Schreibt n im System mit der Basis b, durch Abziehen der größten passenden Potenz */
const schreibe = (n, b) => { let p = 1, w = ''; while (p * b <= n) p *= b; for (; p >= 1; p /= b) { let k = 0; while (n >= p) { n -= p; k++; } w += k; } return Number(w); };
/** Liest Ziffern im System mit der Basis b */
const lese = (ziffern, b) => [...ziffern].reduce((w, x) => w * b + Number(x), 0);
const ROEMISCH = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
const roem = (w) => [...w].reduce((n, x, i) => n + (ROEMISCH[x] < (ROEMISCH[w[i + 1]] ?? 0) ? -1 : 1) * ROEMISCH[x], 0);
/** Schreibt eine Zahl nach den Regeln römisch */
const alsRoem = (n) => [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']].reduce(([w, k], [v, z]) => { while (k >= v) { w += z; k -= v; } return [w, k]; }, ['', n])[0];
/** Lampen in einer Reihe, 1 = an; darunter steht, wie viel jede wert ist */
const lampen = (...an) => ({ x: [-0.7, an.length * 1.3 - 0.6], y: [-1, 0.6],
  sektoren: an.flatMap((x, i) => (x ? [{ m: [i * 1.3, 0], r: 0.45, von: 0, bis: 360 }] : [])),
  boegen: an.map((_, i) => ({ m: [i * 1.3, 0], r: 0.45, von: 0, bis: 360, stil: 'achse' })),
  texte: an.map((_, i) => ({ p: [i * 1.3, -0.5], n: String(2 ** (an.length - 1 - i)), lage: 'u' })) });

export default {
  id: 'zahlensysteme', reihe: 20, bereich: 'zahlen', farbe: 'violett', vorher: ['grosse-zahlen'],
  slug: t('zahlensysteme', 'sistemas-de-numeracion', 'number-systems'),
  titel: t('Zweiersystem und römische Zahlen', 'Sistema binario y números romanos', 'Binary and Roman numerals'),
  kurz: t(
    'Zahlen anders schreiben: nur mit 0 und 1, in Bündeln zu drei oder sechs und mit römischen Buchstaben.',
    'Escribir números de otra manera: solo con 0 y 1, en grupos de tres o de seis y con letras romanas.',
    'Writing numbers in other ways: only with 0 and 1, in bundles of three or six, and with Roman letters.',
  ),
  suche: t(
    'Zahlensystem Stellenwertsystem Zweiersystem Dualsystem Binärsystem Dreiersystem Fünfersystem Sechsersystem Achtersystem Zehnersystem Basis Bündel umwandeln römische Zahlen Zahlzeichen',
    'sistema de numeración sistema binario ternario quinario decimal base grupos convertir números romanos letras romanas',
    'number system place value binary base two base three base five base six base eight base ten bundle convert Roman numerals',
  ),
  merke: [
    { titel: t('Wir bündeln immer zehn', 'Agrupamos siempre de diez en diez', 'We always bundle ten'), text: [
      t(r`Im **Zehnersystem** werden aus $10$ Einern ein Zehner und aus $10$ Zehnern ein Hunderter. Die Stellen sind $1$, $10$, $100$, $1000$ … Jede ist zehnmal so viel wert wie die rechts daneben.`, r`En el **sistema decimal**, $10$ unidades forman una decena y $10$ decenas, una centena. Los lugares valen $1$, $10$, $100$, $1000$… Cada uno vale diez veces lo que vale el de su derecha.`, r`In **base ten**, $10$ ones make a ten, and $10$ tens make a hundred. The places are $1$, $10$, $100$, $1000$ … Each one is worth ten times as much as the one to its right.`),
    ] },
    { titel: t('Das Zweiersystem: immer verdoppeln', 'El sistema binario: siempre el doble', 'Binary: always double'), text: [
      t(r`Im **Zweiersystem** gibt es nur die Ziffern $0$ und $1$. Die Stellen sind $1$, $2$, $4$, $8$, $16$ … Die kleine $2$ unten zeigt das System: $(10110)_2$.`, r`En el **sistema binario** solo existen las cifras $0$ y $1$. Los lugares valen $1$, $2$, $4$, $8$, $16$… El $2$ pequeño de abajo indica el sistema: $(10110)_2$.`, r`**Binary** (base two) only has the digits $0$ and $1$. The places are $1$, $2$, $4$, $8$, $16$ … The small $2$ at the bottom shows the base: $(10110)_2$.`),
      { tabelle: [[t('Stelle', 'Lugar', 'Place'), '$16$', '$8$', '$4$', '$2$', '$1$'], [t('Ziffer', 'Cifra', 'Digit'), '$1$', '$0$', '$1$', '$1$', '$0$']] },
      t(r`Zähle nur die Stellen mit einer $1$ zusammen: $16+4+2=22$.`, r`Suma solo los lugares que tienen un $1$: $16+4+2=22$.`, r`Only add the places that have a $1$: $16+4+2=22$.`),
    ] },
    { titel: t('Und zurück: Was passt noch hinein?', 'Y al revés: ¿qué cabe todavía?', 'And back again: what still fits?'), text: [
      t(r`Schreib $21$ im Zweiersystem. Beginne mit der größten Stelle, die hineinpasst. Das ist $16$. Es bleiben $5$. Die $8$ passt nicht, die $4$ passt. Es bleibt $1$. Also ist $21=16+4+1$. Stellen, die du nicht brauchst, bekommen eine $0$: $(10101)_2$.`, r`Escribe $21$ en binario. Empieza con el lugar más grande que cabe: es $16$. Quedan $5$. El $8$ no cabe, el $4$ sí. Queda $1$. Entonces $21=16+4+1$. Los lugares que no usas llevan un $0$: $(10101)_2$.`, r`Write $21$ in binary. Start with the largest place that fits. That is $16$. $5$ is left. $8$ does not fit, $4$ does. $1$ is left. So $21=16+4+1$. Places you do not need get a $0$: $(10101)_2$.`),
    ] },
    { titel: t('Andere Bündel', 'Otros grupos', 'Other bundles'), text: [
      t(r`Im **Dreiersystem** bündelst du immer drei. Die Stellen sind $1$, $3$, $9$, $27$ …, die Ziffern $0$, $1$ und $2$. Eine Ziffer kann hier auch $2$ sein, dann zählt die Stelle doppelt. Für $(2110)_3$ rechnest du:`, r`En el **sistema ternario** agrupas de tres en tres. Los lugares valen $1$, $3$, $9$, $27$… y las cifras son $0$, $1$ y $2$. Aquí una cifra también puede ser $2$; entonces el lugar cuenta dos veces. Para $(2110)_3$ calculas:`, r`In **base three** you always bundle three. The places are $1$, $3$, $9$, $27$ …, and the digits are $0$, $1$ and $2$. Here a digit can also be $2$, and then the place counts twice. For $(2110)_3$ you work out:`),
      r`$$2\mal27+1\mal9+1\mal3+0\mal1$$`, r`$$54+9+3+0=66$$`,
      t(r`Im Fünfersystem heißen die Stellen $1$, $5$, $25$, $125$ … So geht es mit jeder Zahl.`, r`En el sistema de base cinco, los lugares valen $1$, $5$, $25$, $125$… Así funciona con cualquier número.`, r`In base five the places are $1$, $5$, $25$, $125$ … It works like this with any number.`),
    ] },
    { titel: t('Römische Zahlen', 'Números romanos', 'Roman numerals'), text: [
      { tabelle: [['I', 'V', 'X', 'L', 'C', 'D', 'M'], ['$1$', '$5$', '$10$', '$50$', '$100$', '$500$', '$1000$']] },
      t(r`Normalerweise zählst du alles zusammen: LXII ist $50+10+1+1=62$. Steht aber ein kleineres Zeichen **vor** einem größeren, ziehst du es ab: IX ist $10-1=9$.`, r`Normalmente sumas todo: LXII es $50+10+1+1=62$. Pero si un signo menor está **delante** de uno mayor, lo restas: IX es $10-1=9$.`, r`Normally you add everything up: LXII is $50+10+1+1=62$. But if a smaller symbol stands **in front of** a larger one, you subtract it: IX is $10-1=9$.`),
      t(r`Abgezogen wird nur so: I vor V und X, X vor L und C, C vor D und M. Kein Zeichen steht mehr als dreimal hintereinander.`, r`Solo se resta así: I delante de V y X, X delante de L y C, C delante de D y M. Ningún signo se repite más de tres veces seguidas.`, r`You only subtract like this: I before V and X, X before L and C, C before D and M. No symbol appears more than three times in a row.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Über einer alten Haustür steht MDCCCXCIV. In welchem Jahr wurde das Haus gebaut? Schreib außerdem die Zahl $26$ im Zweiersystem.`, r`Sobre una puerta antigua dice MDCCCXCIV. ¿En qué año se construyó la casa? Escribe además el número $26$ en binario.`, r`Above an old front door you can read MDCCCXCIV. In which year was the house built? Also write the number $26$ in binary.`)],
    schritte: [
      s(t('In Stücke teilen', 'Separar en trozos', 'Split into pieces'), t(r`M ist $1000$. DCCC ist $800$. XC ist $100-10=90$. IV ist $5-1=4$.`, r`M es $1000$. DCCC es $800$. XC es $100-10=90$. IV es $5-1=4$.`, r`M is $1000$. DCCC is $800$. XC is $100-10=90$. IV is $5-1=4$.`)),
      s(t('Zusammenzählen', 'Sumar', 'Add up'), r`$$1000+800+90+4=1894$$`),
      s(t('26 zerlegen', 'Descomponer 26', 'Split 26'), t(r`Die Stellen sind $16$, $8$, $4$, $2$ und $1$.`, r`Los lugares valen $16$, $8$, $4$, $2$ y $1$.`, r`The places are $16$, $8$, $4$, $2$ and $1$.`), r`$$26=16+8+2$$`),
      s(t('Ziffern schreiben', 'Escribir las cifras', 'Write the digits'), t(r`$16$ ja, $8$ ja, $4$ nein, $2$ ja, $1$ nein: $(11010)_2$.`, r`$16$ sí, $8$ sí, $4$ no, $2$ sí, $1$ no: $(11010)_2$.`, r`$16$ yes, $8$ yes, $4$ no, $2$ yes, $1$ no: $(11010)_2$.`)),
    ],
    antwort: t(r`Das Haus ist von $1894$. Im Zweiersystem schreibt man $26$ als $(11010)_2$.`, r`La casa es de $1894$. En binario, $26$ se escribe $(11010)_2$.`, r`The house was built in $1894$. In binary, $26$ is written as $(11010)_2$.`),
  },
  fehler: [
    { titel: t('Wie eine normale Zahl gelesen', 'Leerlo como un número normal', 'Reading it like a normal number'), text: [t(r`$(101)_2$ heißt nicht hundertundeins. Lies „eins null eins“ und rechne: $4+1=5$.`, r`$(101)_2$ no es ciento uno. Lee «uno cero uno» y calcula: $4+1=5$.`, r`$(101)_2$ is not one hundred and one. Read “one zero one” and work out $4+1=5$.`)] },
    { titel: t('Eine Null vergessen', 'Olvidar un cero', 'Forgetting a zero'), text: [t(r`$9=8+1$. Im Zweiersystem ist das $(1001)_2$ und nicht $(11)_2$. Auch leere Stellen musst du schreiben.`, r`$9=8+1$. En binario es $(1001)_2$ y no $(11)_2$. También hay que escribir los lugares vacíos.`, r`$9=8+1$. In binary that is $(1001)_2$ and not $(11)_2$. You have to write the empty places too.`)] },
    { titel: t('Falsch abgezogen', 'Restar donde no se puede', 'Subtracting the wrong way'), text: [t(r`$99$ ist nicht IC. I darf nur vor V und X stehen. Schreib erst $90$, dann $9$: XCIX.`, r`$99$ no es IC. I solo puede ir delante de V y X. Escribe primero $90$ y luego $9$: XCIX.`, r`$99$ is not IC. I may only stand before V and X. First write $90$, then $9$: XCIX.`)] },
  ],
  aufgaben: [
    { id: 'lampen', niveau: 1, punkte: 5, rechner: false,
      titel: t('Zahlen aus Licht', 'Números de luz', 'Numbers made of light'),
      aufgabe: [t('Nuri zeigt Zahlen mit fünf Lampen. Unter jeder Lampe steht, wie viel sie wert ist. Nur Lampen, die an sind (im Bild gefärbt), zählen mit.', 'Nuri muestra números con cinco lámparas. Debajo de cada una dice cuánto vale. Solo cuentan las lámparas encendidas (pintadas en el dibujo).', 'Nuri shows numbers with five lamps. The number under each lamp tells you what it is worth. Only lamps that are on (coloured in the picture) count.'),
        { figur: lampen(1, 1, 0, 1, 1), alt: t('Fünf Lampen mit den Werten 16, 8, 4, 2 und 1. Alle außer der Lampe mit dem Wert 4 sind an.', 'Cinco lámparas que valen 16, 8, 4, 2 y 1. Todas están encendidas, menos la que vale 4.', 'Five lamps worth 16, 8, 4, 2 and 1. All of them are on except the lamp worth 4.') }],
      felder: [
        zahl(t('Welche Zahl zeigt Nuri im Bild?', '¿Qué número muestra Nuri en el dibujo?', 'Which number does Nuri show in the picture?'), 27, () => lese('11011', 2), { fallen: [[4, t('Zähle nicht die Lampen, sondern ihre Werte.', 'No cuentes las lámparas, suma sus valores.', 'Do not count the lamps, add their values.'), () => 4], [31, t('Eine Lampe ist aus.', 'Una lámpara está apagada.', 'One lamp is off.'), () => lese('11111', 2)]] }),
        wahl(t(r`Welche Lampen müssen für die Zahl $9$ an sein?`, r`¿Qué lámparas deben estar encendidas para el número $9$?`, r`Which lamps must be on for the number $9$?`), [t('8 und 1', '8 y 1', '8 and 1'), t('4, 2 und 1', '4, 2 y 1', '4, 2 and 1'), t('8 und 2', '8 y 2', '8 and 2')], 0, () => [9, 7, 10].indexOf(9), { warum: [null, t(r`$4+2+1=7$. Das ist zu wenig. Mach zuerst die größte Lampe an, die in die $9$ passt.`, r`$4+2+1=7$. Es muy poco. Enciende primero la lámpara más grande que cabe en $9$.`, r`$4+2+1=7$. That is not enough. First switch on the biggest lamp that fits into $9$.`), t(r`$8+2=10$. Das ist $1$ zu viel. Nach der $8$ fehlt nur noch wenig.`, r`$8+2=10$. Te pasas por $1$. Después del $8$ falta muy poco.`, r`$8+2=10$. That is $1$ too many. After the $8$ you only need a little more.`)] }),
        zahl(t('Was ist die größte Zahl, die Nuri zeigen kann?', '¿Cuál es el número más grande que puede mostrar Nuri?', 'What is the largest number that Nuri can show?'), 31, () => Math.max(...Array.from({ length: 32 }, (_, i) => lese(i.toString(2), 2))), { fallen: [[16, t('Es dürfen alle Lampen an sein.', 'Pueden estar encendidas todas las lámparas.', 'All the lamps may be on.')]] }),
        zahl(t('Wie viele verschiedene Zahlen kann Nuri zeigen, wenn die Null mitzählt?', '¿Cuántos números distintos puede mostrar Nuri, si también cuenta el cero?', 'How many different numbers can Nuri show, if zero counts too?'), 32, () => new Set(Array.from({ length: 32 }, (_, i) => [16, 8, 4, 2, 1].filter((_, j) => (i >> j) & 1).reduce((a, b) => a + b, 0))).size, { fallen: [[31, t('Denk an die Null: Alle Lampen sind aus.', 'Piensa en el cero: todas las lámparas apagadas.', 'Remember zero: all the lamps are off.'), () => 16 + 8 + 4 + 2 + 1]] }),
      ],
      tipp: t('Zähle die Werte der Lampen zusammen, die an sind.', 'Suma los valores de las lámparas encendidas.', 'Add the values of the lamps that are on.'),
      schritte: [
        s(t('Das Bild', 'El dibujo', 'The picture'), r`$$16+8+2+1=27$$`),
        s(t('Die Neun', 'El nueve', 'The nine'), t(r`$16$ ist zu groß. $8$ passt, es bleibt $1$. Also sind die Lampen $8$ und $1$ an.`, r`$16$ es demasiado. $8$ cabe y queda $1$. Entonces están encendidas las lámparas $8$ y $1$.`, r`$16$ is too big. $8$ fits, and $1$ is left. So lamps $8$ and $1$ are on.`)),
        s(t('Alle an', 'Todas encendidas', 'All on'), r`$$16+8+4+2+1=31$$`),
        s(t('Wie viele Zahlen?', '¿Cuántos números?', 'How many numbers?'), t(r`Nuri kann jede Zahl von $0$ bis $31$ zeigen. Das sind $32$ Zahlen.`, r`Nuri puede mostrar todos los números de $0$ a $31$. Son $32$ números.`, r`Nuri can show every number from $0$ to $31$. That is $32$ numbers.`)),
      ] },
    { id: 'alte-seiten', niveau: 1, punkte: 4, rechner: false,
      titel: t('Seitenzahlen in einem alten Buch', 'Páginas de un libro antiguo', 'Page numbers in an old book'),
      aufgabe: [t('In einem alten Buch stehen die Seitenzahlen in römischen Zeichen. Schreib sie mit unseren Ziffern.', 'En un libro antiguo, las páginas están numeradas con signos romanos. Escríbelas con nuestras cifras.', 'In an old book the page numbers are written in Roman numerals. Write them in our digits.')],
      felder: [
        zahl('XXIX', 29, () => roem('XXIX'), { fallen: [[31, t('I steht vor X. Dann ziehst du es ab.', 'I está delante de X. Entonces se resta.', 'I stands before X. So you subtract it.'), () => 10 + 10 + 1 + 10]] }),
        zahl('XLVI', 46, () => roem('XLVI'), { fallen: [[66, t('X steht vor L. Dann ziehst du es ab.', 'X está delante de L. Entonces se resta.', 'X stands before L. So you subtract it.'), () => 10 + 50 + 5 + 1], [44, t('I steht hinter V. Dann zählst du es dazu.', 'I está detrás de V. Entonces se suma.', 'I stands after V. So you add it.'), () => 50 - 10 + 5 - 1]] }),
        zahl('CDLXXII', 472, () => roem('CDLXXII'), { fallen: [[672, t('C steht vor D. Dann ziehst du es ab.', 'C está delante de D. Entonces se resta.', 'C stands before D. So you subtract it.'), () => 100 + 500 + 50 + 20 + 2]] }),
        zahl('DCLVI', 656, () => roem('DCLVI'), { fallen: [[456, t('C steht hinter D. Dann zählst du es dazu.', 'C está detrás de D. Entonces se suma.', 'C stands after D. So you add it.'), () => 500 - 100 + 50 + 5 + 1]] }),
      ],
      tipp: t('Such zuerst die Stellen, an denen ein kleineres Zeichen vor einem größeren steht.', 'Busca primero dónde hay un signo menor delante de uno mayor.', 'First look for places where a smaller symbol stands before a larger one.'),
      schritte: [
        s('XXIX', t(r`XX ist $20$, IX ist $9$. Zusammen $29$.`, r`XX es $20$ e IX es $9$. En total, $29$.`, r`XX is $20$, IX is $9$. Together $29$.`)),
        s('XLVI', t(r`XL ist $50-10=40$, VI ist $6$. Zusammen $46$.`, r`XL es $50-10=40$ y VI es $6$. En total, $46$.`, r`XL is $50-10=40$, VI is $6$. Together $46$.`)),
        s('CDLXXII', t(r`CD ist $500-100=400$, LXX ist $70$, II ist $2$. Zusammen $472$.`, r`CD es $500-100=400$, LXX es $70$ y II es $2$. En total, $472$.`, r`CD is $500-100=400$, LXX is $70$, II is $2$. Together $472$.`)),
        s('DCLVI', r`$$500+100+50+5+1=656$$`),
      ] },
    { id: 'roemisch-schreiben', niveau: 2, punkte: 4, rechner: false,
      titel: t('Schreiben wie in Rom', 'Escribir como en Roma', 'Writing like the Romans'),
      aufgabe: [t('Denk an die Regeln fürs Abziehen und daran, dass kein Zeichen viermal hintereinander steht.', 'Piensa en las reglas para restar y en que ningún signo se repite cuatro veces seguidas.', 'Remember the rules for subtracting, and that no symbol appears four times in a row.')],
      felder: [
        wahl(t(r`Wie schreibt man $44$?`, r`¿Cómo se escribe $44$?`, r`How do you write $44$?`), ['XXXXIIII', 'XLIV', 'IVIV', 'LXVI'], 1, () => ['XXXXIIII', 'XLIV', 'IVIV', 'LXVI'].indexOf(alsRoem(44)), { warum: [t('Kein Zeichen darf viermal hintereinander stehen.', 'Ningún signo puede repetirse cuatro veces seguidas.', 'No symbol may appear four times in a row.'), null, t(r`Das sind zwei Vieren nebeneinander: $4+4=8$.`, r`Eso son dos cuatros seguidos: $4+4=8$.`, r`That is two fours side by side: $4+4=8$.`), t(r`Das ist $66$: X steht hinter L, I hinter V.`, r`Eso es $66$: X está detrás de L, e I, detrás de V.`, r`That is $66$: X stands after L, and I after V.`)] }),
        wahl(t('Welche Zahl kommt nach XXXIX?', '¿Qué número sigue a XXXIX?', 'Which number comes after XXXIX?'), ['XXXX', 'XXXIXI', 'XL', 'LX'], 2, () => ['XXXX', 'XXXIXI', 'XL', 'LX'].indexOf(alsRoem(roem('XXXIX') + 1)), { warum: [t('Viermal X hintereinander gibt es nicht.', 'Cuatro X seguidas no existen.', 'Four X in a row does not exist.'), t('Nach der Neun beginnt ein neuer Zehner.', 'Después del nueve empieza otra decena.', 'After nine, a new ten begins.'), null, t(r`LX ist $60$, denn X steht hinter L.`, r`LX es $60$, porque X está detrás de L.`, r`LX is $60$, because X stands after L.`)] }),
        wahl('XC − XI', ['LXXIX', 'LXXXI', 'XCI', 'CI'], 0, () => ['LXXIX', 'LXXXI', 'XCI', 'CI'].indexOf(alsRoem(roem('XC') - roem('XI'))), { warum: [null, t(r`Das ist $81$. Rechne noch einmal $90-11$.`, r`Eso es $81$. Calcula otra vez $90-11$.`, r`That is $81$. Work out $90-11$ again.`), t(r`Das ist $91$, also mehr als vorher.`, r`Eso es $91$, más que antes.`, r`That is $91$, more than before.`), t(r`Das ist $101$. Hier wurde addiert statt abgezogen.`, r`Eso es $101$. Aquí se sumó en vez de restar.`, r`That is $101$. This was added instead of subtracted.`)] }),
        wahl(t('Was ist falsch geschrieben?', '¿Cuál está mal escrito?', 'Which one is written incorrectly?'), ['XIV', 'CM', 'IL', 'XCV'], 2, () => ['XIV', 'CM', 'IL', 'XCV'].findIndex((w) => alsRoem(roem(w)) !== w), { warum: [t(r`Das ist richtig: $10+4=14$.`, r`Está bien: $10+4=14$.`, r`That is correct: $10+4=14$.`), t(r`Das ist richtig: $1000-100=900$.`, r`Está bien: $1000-100=900$.`, r`That is correct: $1000-100=900$.`), null, t(r`Das ist richtig: $90+5=95$.`, r`Está bien: $90+5=95$.`, r`That is correct: $90+5=95$.`)] }),
      ],
      tipp: t(r`Zerlege die Zahl erst in Zehner und Einer: $44=40+4$.`, r`Primero separa el número en decenas y unidades: $44=40+4$.`, r`First split the number into tens and ones: $44=40+4$.`),
      schritte: [
        s('44', t(r`$40$ ist XL, $4$ ist IV. Zusammen XLIV.`, r`$40$ es XL y $4$ es IV. Juntos, XLIV.`, r`$40$ is XL, $4$ is IV. Together XLIV.`)),
        s(t('Nach 39', 'Después de 39', 'After 39'), t(r`XXXIX ist $39$. Danach kommt $40$, also XL.`, r`XXXIX es $39$. Después viene $40$, o sea, XL.`, r`XXXIX is $39$. Next comes $40$, which is XL.`)),
        s('XC − XI', r`$$90-11=79$$`, t(r`$79$ schreibt man LXXIX.`, r`$79$ se escribe LXXIX.`, r`$79$ is written LXXIX.`)),
        s(t('Der Fehler', 'El error', 'The mistake'), t(r`I darf nicht vor L stehen. $49$ schreibt man XLIX.`, r`I no puede ir delante de L. $49$ se escribe XLIX.`, r`I may not stand before L. $49$ is written XLIX.`)),
      ] },
    { id: 'verkleidet', niveau: 2, punkte: 5, rechner: false,
      titel: t('Eine Zahl verkleidet sich', 'Un número se disfraza', 'A number in disguise'),
      aufgabe: [t('Dieselbe Zahl sieht in jedem System anders aus. Schreib in das Feld nur die Ziffern, ohne Klammern und ohne die kleine Zahl unten.', 'El mismo número se ve distinto en cada sistema. En la casilla escribe solo las cifras, sin paréntesis y sin el número pequeño de abajo.', 'The same number looks different in every base. In the box, write only the digits, without brackets and without the small number at the bottom.')],
      felder: [
        zahl(t(r`Im Fünfersystem heißt sie $(224)_5$. Welche Zahl ist das in unserem Zehnersystem?`, r`En base cinco se escribe $(224)_5$. ¿Qué número es en nuestro sistema decimal?`, r`In base five it is $(224)_5$. Which number is that in our base ten?`), 64, () => lese('224', 5), { fallen: [[224, t(r`Das sind nur die Ziffern. Die Stellen heißen hier $25$, $5$ und $1$.`, r`Esas son solo las cifras. Aquí los lugares valen $25$, $5$ y $1$.`, r`Those are only the digits. Here the places are $25$, $5$ and $1$.`)], [39, t(r`Vorn steht eine $2$. Die $25$ zählt doppelt.`, r`Delante hay un $2$. El $25$ cuenta dos veces.`, r`The first digit is $2$. $25$ counts twice.`), () => 25 + 2 * 5 + 4]] }),
        zahl(t('Schreib sie im Zweiersystem.', 'Escríbelo en binario.', 'Write it in binary.'), 1000000, () => schreibe(64, 2), { fallen: [[100000, t(r`Das ist erst $32$.`, r`Eso apenas es $32$.`, r`That is only $32$.`), () => schreibe(32, 2)]] }),
        zahl(t('Schreib sie im Achtersystem.', 'Escríbelo en base ocho.', 'Write it in base eight.'), 100, () => schreibe(64, 8), { fallen: [[10, t(r`Das ist erst $8$. Die nächste Stelle ist $8\mal8$.`, r`Eso apenas es $8$. El siguiente lugar vale $8\mal8$.`, r`That is only $8$. The next place is $8\mal8$.`), () => schreibe(8, 8)]] }),
        zahl(t('Eine Zahl kommt direkt davor. Wie sieht sie im Zweiersystem aus?', '¿Cómo se ve en binario el número que va justo antes?', 'What does the number just before it look like in binary?'), 111111, () => schreibe(63, 2), { fallen: [[999999, t('Im Zweiersystem gibt es keine 9.', 'En binario no existe el 9.', 'There is no 9 in binary.'), () => 1000000 - 1]] }),
      ],
      tipp: t(r`Im Fünfersystem sind die Stellen $25$, $5$ und $1$.`, r`En base cinco, los lugares valen $25$, $5$ y $1$.`, r`In base five the places are $25$, $5$ and $1$.`),
      schritte: [
        s(t('Ins Zehnersystem', 'Al sistema decimal', 'To base ten'), r`$$2\mal25+2\mal5+4\mal1$$`, r`$$50+10+4=64$$`),
        s(t('Ins Zweiersystem', 'Al binario', 'To binary'), t(r`Die Stellen sind $1$, $2$, $4$, $8$, $16$, $32$, $64$. Die Zahl füllt genau die siebte Stelle, danach kommen sechs Nullen: $(1000000)_2$.`, r`Los lugares valen $1$, $2$, $4$, $8$, $16$, $32$, $64$. El número llena justo el séptimo lugar; después van seis ceros: $(1000000)_2$.`, r`The places are $1$, $2$, $4$, $8$, $16$, $32$, $64$. The number exactly fills the seventh place, followed by six zeros: $(1000000)_2$.`)),
        s(t('Ins Achtersystem', 'A base ocho', 'To base eight'), t(r`Die Stellen sind $1$, $8$, $64$. Also ist es $(100)_8$.`, r`Los lugares valen $1$, $8$, $64$. Entonces es $(100)_8$.`, r`The places are $1$, $8$, $64$. So it is $(100)_8$.`)),
        s(t('Eins davor', 'Uno antes', 'One before'), t(r`$63=32+16+8+4+2+1$. Sechs Stellen sind voll: $(111111)_2$.`, r`$63=32+16+8+4+2+1$. Seis lugares están llenos: $(111111)_2$.`, r`$63=32+16+8+4+2+1$. Six places are full: $(111111)_2$.`)),
      ] },
    { id: 'eier', niveau: 2, punkte: 5, rechner: false,
      titel: t('Immer sechs Eier', 'Siempre seis huevos', 'Always six eggs'),
      aufgabe: [t(r`Auf einem Hof kommen immer $6$ Eier in eine Schachtel, $6$ Schachteln in eine Kiste und $6$ Kisten auf einen Wagen.`, r`En una granja ponen siempre $6$ huevos en una caja, $6$ cajas en un cajón y $6$ cajones en un carro.`, r`On a farm, they always put $6$ eggs in a box, $6$ boxes in a crate and $6$ crates on a cart.`)],
      felder: [
        zahl(t('Wie viele Eier sind in einer vollen Kiste?', '¿Cuántos huevos hay en un cajón lleno?', 'How many eggs are in a full crate?'), 36, () => 6 * 6, { fallen: [[12, t(r`Es sind $6$ Schachteln mit je $6$ Eiern, nicht $6+6$.`, r`Son $6$ cajas de $6$ huevos cada una, no $6+6$.`, r`It is $6$ boxes with $6$ eggs each, not $6+6$.`), () => 6 + 6]] }),
        zahl(t(r`Heute sind es $1$ Kiste, $3$ Schachteln und $5$ einzelne Eier. Wie viele Eier sind das?`, r`Hoy hay $1$ cajón, $3$ cajas y $5$ huevos sueltos. ¿Cuántos huevos son?`, r`Today there are $1$ crate, $3$ boxes and $5$ single eggs. How many eggs is that?`), 59, () => lese('135', 6), { fallen: [[135, t('So sieht die Zahl im Sechsersystem aus. Rechne aus, wie viele Eier es wirklich sind.', 'Así se ve el número en base seis. Calcula cuántos huevos son de verdad.', 'That is how the number looks in base six. Work out how many eggs there really are.')], [29, t('Eine Kiste hat 6 volle Schachteln, nicht 6 Eier.', 'Un cajón tiene 6 cajas llenas, no 6 huevos.', 'A crate holds 6 full boxes, not 6 eggs.'), () => 6 + 3 * 6 + 5]] }),
        zahl(t(r`Morgen sind es $100$ Eier. Schreib Kisten, Schachteln und einzelne Eier als drei Ziffern nebeneinander.`, r`Mañana habrá $100$ huevos. Escribe los cajones, las cajas y los huevos sueltos como tres cifras seguidas.`, r`Tomorrow there will be $100$ eggs. Write the crates, boxes and single eggs as three digits side by side.`), 244, () => schreibe(100, 6), { fallen: [[164, t(r`$16$ Schachteln und $4$ Eier stimmt. Aber je $6$ Schachteln kommen noch in eine Kiste.`, r`$16$ cajas y $4$ huevos es cierto. Pero cada $6$ cajas van en un cajón.`, r`$16$ boxes and $4$ eggs is right. But every $6$ boxes go into a crate.`), () => Number(`${Math.floor(100 / 6)}${100 % 6}`)]] }),
        zahl(t('Wie viele Eier sind auf einem vollen Wagen?', '¿Cuántos huevos hay en un carro lleno?', 'How many eggs are on a full cart?'), 216, () => 6 * 6 * 6, { fallen: [[18, t('Es wird jedes Mal malgenommen, nicht addiert.', 'Cada vez se multiplica, no se suma.', 'You multiply each time, you do not add.'), () => 6 + 6 + 6]] }),
      ],
      tipp: t(r`Für $100$ Eier: Wie viele volle Kisten passen hinein? Was bleibt übrig?`, r`Para $100$ huevos: ¿cuántos cajones llenos salen? ¿Cuántos sobran?`, r`For $100$ eggs: how many full crates can you fill? What is left over?`),
      schritte: [
        s(t('Eine Kiste', 'Un cajón', 'One crate'), r`$$6\mal6=36$$`),
        s(t('Heute', 'Hoy', 'Today'), r`$$1\mal36+3\mal6+5=59$$`),
        s(t('Hundert Eier packen', 'Empacar cien huevos', 'Packing a hundred eggs'), t(r`$2$ Kisten sind $72$ Eier. Es bleiben $28$.`, r`$2$ cajones son $72$ huevos. Quedan $28$.`, r`$2$ crates is $72$ eggs. $28$ are left.`), t(r`$4$ Schachteln sind $24$ Eier. Es bleiben $4$. Also $(244)_6$.`, r`$4$ cajas son $24$ huevos. Quedan $4$. Entonces, $(244)_6$.`, r`$4$ boxes is $24$ eggs. $4$ are left. So it is $(244)_6$.`)),
        s(t('Ein Wagen', 'Un carro', 'One cart'), r`$$6\mal36=216$$`),
      ] },
    { id: 'geheimnisse', niveau: 3, punkte: 5, rechner: false,
      titel: t('Was Nullen und Einsen verraten', 'Lo que revelan los ceros y los unos', 'What zeros and ones reveal'),
      aufgabe: [t('Im Zweiersystem erkennst du vieles auf einen Blick.', 'En binario se ven muchas cosas de un vistazo.', 'In binary you can see many things at a glance.')],
      felder: [
        wahl(t(r`Du hängst an $(1011)_2$ hinten eine Null an. Was passiert mit der Zahl?`, r`Agregas un cero al final de $(1011)_2$. ¿Qué pasa con el número?`, r`You put a zero at the end of $(1011)_2$. What happens to the number?`), [t('Sie bleibt gleich.', 'Queda igual.', 'It stays the same.'), t('Sie wird doppelt so groß.', 'Se hace el doble.', 'It becomes twice as big.'), t('Sie wird zehnmal so groß.', 'Se hace diez veces mayor.', 'It becomes ten times as big.')], 1, () => [1, 2, 10].indexOf(lese('10110', 2) / lese('1011', 2)), { warum: [t('Alle Einsen rutschen eine Stelle weiter.', 'Todos los unos avanzan un lugar.', 'All the ones move along one place.'), null, t('Das gilt im Zehnersystem.', 'Eso pasa en el sistema decimal.', 'That is true in base ten.')] }),
        wahl(t('Woran erkennst du im Zweiersystem eine ungerade Zahl?', '¿Cómo reconoces en binario un número impar?', 'How do you recognise an odd number in binary?'), [t(r`Vorn steht eine $1$.`, r`Empieza con $1$.`, r`It starts with $1$.`), t(r`Hinten steht eine $1$.`, r`Termina en $1$.`, r`It ends in $1$.`), t(r`Es sind mehr Einsen als Nullen.`, r`Tiene más unos que ceros.`, r`It has more ones than zeros.`)], 1, () => { const l = Array.from({ length: 60 }, (_, i) => (i + 1).toString(2)); return [(w) => w[0] === '1', (w) => w.at(-1) === '1', (w) => [...w].filter((x) => x === '1').length * 2 > w.length].findIndex((p) => l.every((w, i) => p(w) === ((i + 1) % 2 === 1))); }, { warum: [t('Vorn steht immer eine 1, sonst könnte man die Stelle weglassen.', 'Siempre empieza con 1; si no, ese lugar sobraría.', 'It always starts with 1, otherwise you could leave that place out.'), null, t(r`$(110)_2$ ist $6$, also gerade.`, r`$(110)_2$ es $6$, o sea, par.`, r`$(110)_2$ is $6$, which is even.`)] }),
        zahl(t('Was ist die kleinste Zahl mit acht Stellen im Zweiersystem? Antworte im Zehnersystem.', '¿Cuál es el menor número que tiene ocho cifras en binario? Responde en el sistema decimal.', 'What is the smallest number with eight digits in binary? Answer in base ten.'), 128, () => Array.from({ length: 300 }, (_, i) => i).find((x) => x.toString(2).length === 8), { fallen: [[256, t('Das hat schon neun Stellen. Zähle die 1 als erste Stelle mit.', 'Ese ya tiene nueve cifras. El 1 cuenta como primer lugar.', 'That already has nine digits. Count 1 as the first place.'), () => 2 ** 8]] }),
        zahl(t('Und was ist die größte mit acht Stellen?', '¿Y cuál es el mayor con ocho cifras?', 'And what is the largest one with eight digits?'), 255, () => lese('11111111', 2), { fallen: [[256, t('Knapp daneben. Diese Zahl braucht schon neun Stellen.', 'Casi. Ese número ya necesita nueve cifras.', 'Just missed. This number already needs nine digits.'), () => 2 ** 8]] }),
      ],
      tipp: t(r`Schreib acht Stellen auf, von rechts nach links: $1$, $2$, $4$, $8$ …`, r`Escribe ocho lugares, de derecha a izquierda: $1$, $2$, $4$, $8$…`, r`Write down eight places, from right to left: $1$, $2$, $4$, $8$ …`),
      schritte: [
        s(t('Eine Null anhängen', 'Agregar un cero', 'Adding a zero'), t(r`$(1011)_2$ ist $8+2+1=11$. Mit der Null ist es $16+4+2=22$. Das ist das Doppelte.`, r`$(1011)_2$ es $8+2+1=11$. Con el cero es $16+4+2=22$. Es el doble.`, r`$(1011)_2$ is $8+2+1=11$. With the zero it is $16+4+2=22$. That is twice as much.`)),
        s(t('Gerade oder ungerade', 'Par o impar', 'Even or odd'), t(r`Alle Stellen außer der letzten sind gerade: $2$, $4$, $8$ … Nur die Stelle $1$ macht eine Zahl ungerade.`, r`Todos los lugares, menos el último, son pares: $2$, $4$, $8$… Solo el lugar $1$ hace impar al número.`, r`All places except the last are even: $2$, $4$, $8$ … Only the place $1$ makes a number odd.`)),
        s(t('Acht Stellen', 'Ocho lugares', 'Eight places'), t(r`Die Stellen sind $1$, $2$, $4$, $8$, $16$, $32$, $64$ und $128$. Die kleinste Zahl hat nur vorn eine $1$: $128$.`, r`Los lugares valen $1$, $2$, $4$, $8$, $16$, $32$, $64$ y $128$. El menor solo tiene un $1$ delante: $128$.`, r`The places are $1$, $2$, $4$, $8$, $16$, $32$, $64$ and $128$. The smallest number only has a $1$ at the front: $128$.`)),
        s(t('Lauter Einsen', 'Todo unos', 'All ones'), t(r`Die nächste Stelle wäre $256$. Eins weniger geht noch mit acht Stellen:`, r`El siguiente lugar sería $256$. Uno menos todavía cabe en ocho lugares:`, r`The next place would be $256$. One less still fits into eight places:`), r`$$256-1=255$$`),
      ] },
  ],
};
