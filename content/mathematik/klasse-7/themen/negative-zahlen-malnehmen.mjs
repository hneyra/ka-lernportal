import { t, r, s, zahl, wahl, zahlengerade } from '../../../helfer.mjs';

/** a · n durch wiederholtes Addieren; ein negatives n heißt: so oft abziehen */
const oft = (a, n) => { let p = 0; for (let i = 0; i < Math.abs(n); i++) p += Math.sign(n) * a; return Math.round(p * 1e6) / 1e6; };

export default {
  id: 'negative-zahlen-malnehmen', reihe: 40, bereich: 'zahlen', farbe: 'indigo', vorher: ['negative-zahlen', 'mit-bruechen-rechnen'],
  slug: t('negative-zahlen-malnehmen', 'multiplicar-numeros-negativos', 'multiplying-negative-numbers'),
  titel: t('Negative Zahlen: mal, geteilt und Reihenfolge', 'Números negativos: multiplicar, dividir y orden', 'Negative numbers: multiplying, dividing and order'),
  kurz: t(
    'Warum minus mal minus plus ergibt, wie man teilt und in welcher Reihenfolge man rechnet.',
    'Por qué menos por menos da más, cómo se divide y en qué orden se calcula.',
    'Why minus times minus makes plus, how to divide, and which order to work in.',
  ),
  suche: t(
    'negative Zahlen multiplizieren dividieren Vorzeichenregel minus mal minus Klammer zuerst Punkt vor Strich Brüche Rechengesetze ausklammern Rechenkette Gegenbeispiel',
    'multiplicar dividir números negativos regla de los signos menos por menos paréntesis jerarquía de operaciones fracciones propiedades factor común contraejemplo',
    'multiply divide negative numbers sign rules minus times minus brackets order of operations fractions laws common factor counterexample',
  ),
  merke: [
    { titel: t('Mehrmals dasselbe Minus', 'Varias veces el mismo menos', 'The same minus several times'), text: [
      t(r`$3\mal(-4)$ heißt: dreimal $-4$ hintereinander. Du gehst dreimal um $4$ nach links und landest bei $-12$.`, r`$3\mal(-4)$ significa tres veces $-4$ seguidas. Vas tres veces $4$ hacia la izquierda y llegas a $-12$.`, r`$3\mal(-4)$ means $-4$ three times in a row. You go $4$ to the left three times and land at $-12$.`),
      { figur: zahlengerade(-12, 0, { schritt: 2, spruenge: [[0, -4], [-4, -8], [-8, -12]] }), alt: t('Zahlengerade von −12 bis 0. Drei Bögen mit −4 führen von 0 über −4 und −8 zu −12.', 'Recta numérica de −12 a 0. Tres arcos con −4 van de 0 a −4, a −8 y a −12.', 'Number line from −12 to 0. Three arcs labelled −4 lead from 0 to −4, −8 and −12.') },
    ] },
    { titel: t('Warum minus mal minus plus ergibt', 'Por qué menos por menos da más', 'Why minus times minus makes plus'), text: [
      t(r`Schau dir die Reihe an. Der zweite Faktor wird immer um $1$ kleiner. Das Ergebnis wird immer um $4$ **größer**:`, r`Mira esta serie. El segundo factor baja siempre $1$. El resultado sube siempre $4$:`, r`Look at this list. The second factor always goes down by $1$. The result always goes **up** by $4$:`),
      r`$$\begin{aligned}(-4)\mal2&=-8\\(-4)\mal1&=-4\\(-4)\mal0&=0\\(-4)\mal(-1)&=4\\(-4)\mal(-2)&=8\end{aligned}$$`,
      t(r`Daraus folgt die Regel für mal und auch für geteilt: **Gleiche** Vorzeichen ergeben plus, **verschiedene** ergeben minus.`, r`De ahí sale la regla para multiplicar y también para dividir: signos **iguales** dan más, signos **distintos** dan menos.`, r`This gives the rule for multiplying and also for dividing: **equal** signs make plus, **different** signs make minus.`),
      r`$$\begin{aligned}(-20)\geteilt4&=-5\\(-20)\geteilt(-4)&=5\end{aligned}$$`,
      t(r`Durch $0$ darfst du nie teilen. $0$ geteilt durch eine andere Zahl ist $0$.`, r`Nunca se puede dividir entre $0$. $0$ entre cualquier otro número es $0$.`, r`You may never divide by $0$. $0$ divided by any other number is $0$.`),
    ] },
    { titel: t('Die Reihenfolge', 'El orden', 'The order'), text: [
      t(r`Es bleibt alles wie bisher: Klammern, dann mal und geteilt, dann plus und minus. Steht nur mal und geteilt da, rechne von links nach rechts.`, r`Todo sigue como antes: paréntesis, luego multiplicar y dividir, luego sumar y restar. Si solo hay multiplicaciones y divisiones, calcula de izquierda a derecha.`, r`Everything stays the same: brackets, then multiplying and dividing, then adding and subtracting. If there is only multiplying and dividing, work from left to right.`),
      r`$$\begin{aligned}10+2\mal(-7)&=10-14\\&=-4\end{aligned}$$`,
    ] },
    { titel: t('Brüche und Dezimalzahlen', 'Fracciones y decimales', 'Fractions and decimals'), text: [
      t(r`Leg zuerst das Vorzeichen fest. Rechne danach wie mit positiven Zahlen.`, r`Decide primero el signo. Después calcula como con números positivos.`, r`Decide on the sign first. Then work as with positive numbers.`),
      r`$$-\frac59\mal\frac{3}{10}=-\frac16$$`, r`$$\left(-\frac37\right)\geteilt\left(-\frac67\right)=\frac37\mal\frac76=\frac12$$`,
      t(r`Bei plus und minus brauchst du wieder den gleichen Nenner:`, r`Para sumar y restar necesitas otra vez el mismo denominador:`, r`For adding and subtracting you need the same bottom number again:`),
      r`$$-\frac23+\frac12=-\frac46+\frac36=-\frac16$$`,
    ] },
    { titel: t('Bequem rechnen', 'Calcular con comodidad', 'Making it easy'), text: [
      t(r`Bei lauter Plus oder lauter Mal darfst du tauschen. Das Vorzeichen wandert mit der Zahl mit.`, r`Si todo es suma o todo es multiplicación, puedes cambiar el orden. El signo se mueve con el número.`, r`If it is all adding or all multiplying, you may change the order. The sign moves with the number.`),
      r`$$\begin{aligned}(-50)\mal9\mal2&=(-100)\mal9\\&=-900\end{aligned}$$`,
      t(r`Ein Faktor, der zweimal vorkommt, darf vor die Klammer:`, r`Un factor que aparece dos veces puede ir delante del paréntesis:`, r`A factor that appears twice can go in front of a bracket:`),
      r`$$\begin{aligned}8\mal(-13)+8\mal3&=8\mal(-10)\\&=-80\end{aligned}$$`,
    ] },
    { titel: t('Stimmt das immer?', '¿Es siempre cierto?', 'Is that always true?'), text: [
      t(r`Jemand behauptet: „Beim Malnehmen wird das Ergebnis immer größer.“ **Ein** Gegenbeispiel genügt, und der Satz ist falsch: $5\mal(-2)=-10$. Ist ein Satz richtig, musst du ihn mit einer Regel begründen. Beispiele allein reichen dann nicht.`, r`Alguien afirma: «Al multiplicar, el resultado siempre es mayor». Basta **un** contraejemplo para ver que la frase es falsa: $5\mal(-2)=-10$. Si una frase es cierta, hay que justificarla con una regla. Los ejemplos solos no alcanzan.`, r`Someone claims, “When you multiply, the result always gets bigger.” **One** counterexample is enough to show it is false: $5\mal(-2)=-10$. If a statement is true, you have to give a reason with a rule. Examples alone are not enough.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Berechne $(-2)\mal(4-9)-18\geteilt(-3)$.`, r`Calcula $(-2)\mal(4-9)-18\geteilt(-3)$.`, r`Work out $(-2)\mal(4-9)-18\geteilt(-3)$.`)],
    schritte: [
      s(t('Klammer', 'Paréntesis', 'Bracket'), r`$$4-9=-5$$`),
      s(t('Mal', 'Multiplicar', 'Multiply'), t('Gleiche Vorzeichen, also plus:', 'Signos iguales, entonces más:', 'Equal signs, so plus:'), r`$$(-2)\mal(-5)=10$$`),
      s(t('Geteilt', 'Dividir', 'Divide'), t('Verschiedene Vorzeichen, also minus:', 'Signos distintos, entonces menos:', 'Different signs, so minus:'), r`$$18\geteilt(-3)=-6$$`),
      s(t('Zuletzt minus', 'Al final la resta', 'Subtract last'), r`$$10-(-6)=10+6=16$$`),
    ],
    antwort: t(r`Das Ergebnis ist $16$.`, r`El resultado es $16$.`, r`The result is $16$.`),
  },
  fehler: [
    { titel: t('Die Malregel bei plus benutzt', 'Usar la regla de multiplicar al sumar', 'Using the times rule for adding'), text: [t(r`$(-3)+(-6)$ ist $-9$, nicht $9$. „Gleiche Vorzeichen ergeben plus“ gilt nur für mal und geteilt.`, r`$(-3)+(-6)$ es $-9$, no $9$. «Signos iguales dan más» solo vale para multiplicar y dividir.`, r`$(-3)+(-6)$ is $-9$, not $9$. “Equal signs make plus” is only for multiplying and dividing.`)] },
    { titel: t('Einfach von links gerechnet', 'Calcular sin más desde la izquierda', 'Just working from the left'), text: [t(r`Bei $8-12\geteilt(-4)$ kommt zuerst geteilt: $8+3=11$. Wer mit $8-12$ beginnt, bekommt $1$.`, r`En $8-12\geteilt(-4)$ va primero la división: $8+3=11$. Quien empieza con $8-12$ obtiene $1$.`, r`In $8-12\geteilt(-4)$ you divide first: $8+3=11$. If you start with $8-12$, you get $1$.`)] },
    { titel: t('Drei Minuszeichen, falsches Ergebnis', 'Tres signos menos, resultado equivocado', 'Three minus signs, wrong result'), text: [t(r`$(-2)\mal(-3)\mal(-5)$ ist $-30$. Zwei Minuszeichen ergeben plus, das dritte bleibt übrig.`, r`$(-2)\mal(-3)\mal(-5)$ es $-30$. Dos signos menos dan más, y el tercero queda.`, r`$(-2)\mal(-3)\mal(-5)$ is $-30$. Two minus signs make plus, and the third one is left over.`)] },
  ],
  aufgaben: [
    { id: 'zeichen-zuerst', niveau: 1, punkte: 4, rechner: false,
      titel: t('Das Zeichen zuerst', 'Primero el signo', 'Sign first'),
      aufgabe: [t('Sag dir zuerst: Wird es plus oder minus? Rechne dann.', 'Primero decide: ¿sale más o menos? Luego calcula.', 'First ask yourself: will it be plus or minus? Then calculate.')],
      felder: [
        zahl(r`$8\mal(-4)=$`, -32, () => oft(-4, 8), { fallen: [[32, t('Die Vorzeichen sind verschieden.', 'Los signos son distintos.', 'The signs are different.')], [4, t('Das ist plus. Hier steht mal.', 'Eso es una suma. Aquí hay que multiplicar.', 'That is adding. Here you multiply.'), () => 8 - 4]] }),
        zahl(r`$(-5)\mal(-12)=$`, 60, () => oft(-5, -12), { fallen: [[-60, t('Beide Vorzeichen sind gleich.', 'Los dos signos son iguales.', 'Both signs are the same.')], [-17, t('Das ist plus. Hier steht mal.', 'Eso es una suma. Aquí hay que multiplicar.', 'That is adding. Here you multiply.'), () => -5 - 12]] }),
        zahl(r`$(-42)\geteilt7=$`, -6, (m) => m.nullstellen((x) => 7 * x + 42)[0], { fallen: [[6, t(r`Probe: $6\mal7$ ist $42$, nicht $-42$.`, r`Comprueba: $6\mal7$ es $42$, no $-42$.`, r`Check: $6\mal7$ is $42$, not $-42$.`)]] }),
        zahl(r`$(-27)\geteilt(-3)=$`, 9, (m) => m.nullstellen((x) => -3 * x + 27)[0], { fallen: [[-9, t(r`Probe: $(-9)\mal(-3)$ ist $27$, nicht $-27$.`, r`Comprueba: $(-9)\mal(-3)$ es $27$, no $-27$.`, r`Check: $(-9)\mal(-3)$ is $27$, not $-27$.`)]] }),
      ],
      tipp: t('Gleiche Vorzeichen: plus. Verschiedene Vorzeichen: minus.', 'Signos iguales: más. Signos distintos: menos.', 'Equal signs: plus. Different signs: minus.'),
      schritte: [
        s(t('Mal', 'Multiplicar', 'Multiply'), r`$$8\mal(-4)=-32$$`, r`$$(-5)\mal(-12)=60$$`),
        s(t('Geteilt', 'Dividir', 'Divide'), r`$$(-42)\geteilt7=-6$$`, r`$$(-27)\geteilt(-3)=9$$`),
      ] },
    { id: 'pegel', niveau: 1, punkte: 4, rechner: false,
      titel: t('Der See sinkt', 'El lago baja', 'The lake is falling'),
      aufgabe: [t(r`Im Sommer ändert sich der Wasserstand eines Sees jeden Tag um $-2.5$ cm. Heute ist Tag $0$.`, r`En verano, el nivel del agua de un lago cambia $-2.5$ cm cada día. Hoy es el día $0$.`, r`In summer the water level of a lake changes by $-2.5$ cm every day. Today is day $0$.`)],
      felder: [
        zahl(t(r`Wie hat sich der Wasserstand nach $8$ Tagen verändert? Achte auf das Vorzeichen.`, r`¿Cuánto cambió el nivel después de $8$ días? Fíjate en el signo.`, r`How has the level changed after $8$ days? Watch the sign.`), -20, () => oft(-2.5, 8), { einheit: 'cm', fallen: [[20, t('Das wäre ein Anstieg.', 'Eso sería una subida.', 'That would be a rise.')]] }),
        zahl(t(r`Nach wie vielen Tagen beträgt die Änderung $-35$ cm?`, r`¿Después de cuántos días el cambio es de $-35$ cm?`, r`After how many days is the change $-35$ cm?`), 14, () => { let h = 0, n = 0; while (h > -35) { h -= 2.5; n++; } return n; }, { fallen: [[-14, t(r`Minus geteilt durch minus ergibt plus. In $14$ Tagen, nicht vor $14$ Tagen.`, r`Menos entre menos da más. Dentro de $14$ días, no hace $14$ días.`, r`Minus divided by minus makes plus. In $14$ days, not $14$ days ago.`)]] }),
        zahl(t(r`Vor drei Tagen war Tag $-3$. Um wie viele Zentimeter stand das Wasser damals anders als heute? Achte auf das Vorzeichen.`, r`Hace tres días era el día $-3$. ¿En cuántos centímetros era distinto el nivel comparado con hoy? Fíjate en el signo.`, r`Three days ago was day $-3$. By how many centimetres was the level different from today? Watch the sign.`), 7.5, () => oft(-2.5, -3), { einheit: 'cm', fallen: [[-7.5, t('Das Wasser sinkt. Also stand es früher höher.', 'El agua baja. Entonces antes estaba más alta.', 'The water is falling. So it was higher before.'), () => -2.5 * 3]] }),
      ],
      tipp: t(r`Änderung pro Tag mal Anzahl der Tage. Früher heißt: negative Tage.`, r`Cambio por día por número de días. Antes significa días negativos.`, r`Change per day times number of days. Earlier means negative days.`),
      schritte: [
        s(t('Acht Tage', 'Ocho días', 'Eight days'), r`$$8\mal(-2.5)=-20$$`),
        s(t('Rückwärts rechnen', 'Calcular hacia atrás', 'Work backwards'), r`$$(-35)\geteilt(-2.5)=14$$`),
        s(t('In die Vergangenheit', 'Hacia el pasado', 'Into the past'), r`$$(-3)\mal(-2.5)=7.5$$`, t(r`Vor drei Tagen stand das Wasser $7.5$ cm höher.`, r`Hace tres días, el agua estaba $7.5$ cm más alta.`, r`Three days ago the water was $7.5$ cm higher.`)),
      ] },
    { id: 'tafel', niveau: 2, punkte: 5, rechner: false,
      titel: t('Eine Maltafel mit Lücken', 'Una tabla de multiplicar con huecos', 'A times table with gaps'),
      aufgabe: [t(r`In jedem Feld steht das Produkt aus der Zahl links und der Zahl oben. Drei Zahlen fehlen: $a$, $b$ und $c$.`, r`En cada casilla está el producto del número de la izquierda y el de arriba. Faltan tres números: $a$, $b$ y $c$.`, r`Each box holds the product of the number on the left and the number at the top. Three numbers are missing: $a$, $b$ and $c$.`),
        { tabelle: [[t('mal', 'por', 'times'), '4', 'b'], [r`$-5$`, r`$-20$`, r`$30$`], [r`$a$`, r`$-12$`, r`$c$`]] }],
      felder: [
        zahl(r`$a=$`, -3, (m) => m.nullstellen((x) => 4 * x + 12)[0], { fallen: [[3, t(r`$3\mal4$ ist $12$. Es soll $-12$ sein.`, r`$3\mal4$ es $12$. Debe ser $-12$.`, r`$3\mal4$ is $12$. It should be $-12$.`)], [-16, t(r`Hier wird malgenommen. Suche $4a=-12$.`, r`Aquí se multiplica. Busca $4a=-12$.`, r`This is multiplying. Find $4a=-12$.`), () => -12 - 4]] }),
        zahl(r`$b=$`, -6, (m) => m.nullstellen((x) => -5 * x - 30)[0], { fallen: [[6, t(r`$-5\mal6$ ist $-30$. Es soll $30$ sein.`, r`$-5\mal6$ es $-30$. Debe ser $30$.`, r`$-5\mal6$ is $-30$. It should be $30$.`)]] }),
        zahl(r`$c=$`, 18, () => oft(-3, -6), { fallen: [[-18, t(r`$a$ und $b$ sind beide negativ.`, r`$a$ y $b$ son negativos los dos.`, r`$a$ and $b$ are both negative.`)]] }),
        wahl(t(r`Du nimmst alle vier Ergebnisse der Tafel mal: $(-20)\mal30\mal(-12)\mul c$. Welches Vorzeichen kommt heraus?`, r`Multiplicas los cuatro resultados de la tabla: $(-20)\mal30\mal(-12)\mul c$. ¿Qué signo sale?`, r`You multiply all four results in the table: $(-20)\mal30\mal(-12)\mul c$. Which sign comes out?`), [t('plus', 'más', 'plus'), t('minus', 'menos', 'minus')], 0, () => ([-20, 30, -12, 18].filter((x) => x < 0).length % 2 ? 1 : 0), { warum: [null, t('Zähle die negativen Faktoren. Je zwei ergeben plus.', 'Cuenta los factores negativos. Cada dos dan más.', 'Count the negative factors. Every two make plus.')] }),
      ],
      tipp: t('Beginne mit der Zeile oder Spalte, in der nur eine Zahl fehlt.', 'Empieza por la fila o columna donde falta un solo número.', 'Start with the row or column where only one number is missing.'),
      schritte: [
        s(t('Links unten', 'Abajo a la izquierda', 'Bottom left'), r`$$a=(-12)\geteilt4=-3$$`),
        s(t('Oben rechts', 'Arriba a la derecha', 'Top right'), r`$$b=30\geteilt(-5)=-6$$`),
        s(t('Das letzte Feld', 'La última casilla', 'The last box'), r`$$c=(-3)\mal(-6)=18$$`),
        s(t('Vorzeichen zählen', 'Contar signos', 'Count the signs'), t(r`Nur $-20$ und $-12$ sind negativ. Zwei Minuszeichen ergeben plus.`, r`Solo $-20$ y $-12$ son negativos. Dos signos menos dan más.`, r`Only $-20$ and $-12$ are negative. Two minus signs make plus.`)),
      ] },
    { id: 'reihenfolge', niveau: 2, punkte: 4, rechner: false,
      titel: t('Was kommt zuerst?', '¿Qué va primero?', 'What comes first?'),
      aufgabe: [t('Fast dieselben Zahlen, aber jedes Mal ein anderes Ergebnis.', 'Casi los mismos números, pero cada vez un resultado distinto.', 'Almost the same numbers, but a different result each time.')],
      felder: [
        zahl(r`$-4+6\mal(-2)=$`, -16, () => -4 + oft(-2, 6), { fallen: [[-4, t('Mal kommt vor plus.', 'La multiplicación va antes que la suma.', 'Multiplying comes before adding.'), () => (-4 + 6) * -2], [8, t(r`$6\mal(-2)$ ist negativ.`, r`$6\mal(-2)$ es negativo.`, r`$6\mal(-2)$ is negative.`), () => -4 + 12]] }),
        zahl(r`$(-4+6)\mal(-2)=$`, -4, () => oft(2, -2), { fallen: [[-16, t('Hier kommt die Klammer zuerst.', 'Aquí va primero el paréntesis.', 'Here the bracket comes first.'), () => -4 + 6 * -2], [20, t(r`$-4+6$ ist $2$, nicht $-10$.`, r`$-4+6$ es $2$, no $-10$.`, r`$-4+6$ is $2$, not $-10$.`), () => -10 * -2]] }),
        zahl(r`$-4\mal(6-(-2))=$`, -32, () => oft(-4, 8), { fallen: [[-16, t(r`$6-(-2)$ ist $6+2$.`, r`$6-(-2)$ es $6+2$.`, r`$6-(-2)$ is $6+2$.`), () => -4 * (6 - 2)], [-22, t('Die Klammer kommt zuerst.', 'Primero va el paréntesis.', 'The bracket comes first.'), () => -4 * 6 + 2]] }),
        zahl(r`$-36\geteilt(-4)\mal(-2)=$`, -18, () => oft(9, -2), { fallen: [[-4.5, t('Mal und geteilt: Rechne von links nach rechts.', 'Multiplicar y dividir: calcula de izquierda a derecha.', 'Multiplying and dividing: work from left to right.'), () => -36 / (-4 * -2)], [18, t('Drei Minuszeichen: Eines bleibt übrig.', 'Tres signos menos: queda uno.', 'Three minus signs: one is left over.')]] }),
      ],
      tipp: t('Unterstreiche, was du zuerst rechnest.', 'Subraya lo que calculas primero.', 'Underline what you work out first.'),
      schritte: [
        s(t('Mal vor plus', 'Multiplicar antes de sumar', 'Multiply before adding'), r`$$-4+(-12)=-16$$`),
        s(t('Klammer zuerst', 'Primero el paréntesis', 'Bracket first'), r`$$2\mal(-2)=-4$$`),
        s(t('Noch eine Klammer', 'Otro paréntesis', 'Another bracket'), r`$$-4\mal(6+2)=-4\mal8=-32$$`),
        s(t('Von links nach rechts', 'De izquierda a derecha', 'From left to right'), r`$$-36\geteilt(-4)=9$$`, r`$$9\mal(-2)=-18$$`),
      ] },
    { id: 'bequem', niveau: 2, punkte: 4, rechner: false,
      titel: t('Ohne Papier', 'Sin papel', 'Without paper'),
      aufgabe: [t('Mit einem guten Blick kannst du alles im Kopf rechnen.', 'Si miras bien, puedes calcular todo mentalmente.', 'If you look closely, you can do all of these in your head.')],
      felder: [
        zahl(r`$18\mal(-1.9)=$`, -34.2, () => oft(-1.9, 18), { fallen: [[-37.8, t(r`$-1.9$ ist $-2+0.1$. Es kommt also etwas dazu.`, r`$-1.9$ es $-2+0.1$. Entonces se suma un poco.`, r`$-1.9$ is $-2+0.1$. So a little is added.`), () => -36 - 1.8], [-35.9, t(r`Das $0.1$ wird auch mit $18$ malgenommen.`, r`El $0.1$ también se multiplica por $18$.`, r`The $0.1$ is also multiplied by $18$.`), () => -36 + 0.1]] }),
        zahl(r`$3.6-9.1-0.6+7.1=$`, 1, () => (36 - 91 - 6 + 71) / 10, { fallen: [[5, t(r`$-9.1+7.1$ ist $-2$, nicht $2$.`, r`$-9.1+7.1$ es $-2$, no $2$.`, r`$-9.1+7.1$ is $-2$, not $2$.`), () => 3 + 2]] }),
        zahl(r`$9\mal(-14)+14\mal29=$`, 280, () => oft(-14, 9) + oft(14, 29), { fallen: [[532, t(r`Das erste Produkt ist negativ: $9\mal(-14)=-9\mal14$.`, r`El primer producto es negativo: $9\mal(-14)=-9\mal14$.`, r`The first product is negative: $9\mal(-14)=-9\mal14$.`), () => 14 * (9 + 29)], [-280, t(r`Das zweite Produkt ist positiv und größer.`, r`El segundo producto es positivo y mayor.`, r`The second product is positive and larger.`), () => 14 * (9 - 29)]] }),
        zahl(r`$-387\mal(2.5-5\geteilt2)=$`, 0, () => oft(-387, 0), { fallen: [[-387, t(r`Die Klammer ergibt $0$, nicht $1$.`, r`El paréntesis da $0$, no $1$.`, r`The bracket gives $0$, not $1$.`)], [483.75, t(r`In der Klammer kommt geteilt vor minus.`, r`Dentro del paréntesis, la división va antes que la resta.`, r`Inside the bracket, dividing comes before subtracting.`), () => (-387 * (2.5 - 5)) / 2]] }),
      ],
      tipp: t(r`Schau erst alles an: Welche Zahlen passen gut zusammen? Was ergibt die Klammer?`, r`Primero mira todo: ¿qué números combinan bien? ¿Cuánto da el paréntesis?`, r`Look at everything first: which numbers go well together? What does the bracket give?`),
      schritte: [
        s(t('Fast minus zwei', 'Casi menos dos', 'Almost minus two'), r`$$18\mal(-2)+18\mal0.1$$`, r`$$=-36+1.8=-34.2$$`),
        s(t('Passende Paare', 'Parejas que combinan', 'Matching pairs'), t(r`Die Stellen nach dem Komma helfen: $3.6-0.6=3$ und $-9.1+7.1=-2$.`, r`Ayudan las cifras después de la coma: $3.6-0.6=3$ y $-9.1+7.1=-2$.`, r`The digits after the decimal point help: $3.6-0.6=3$ and $-9.1+7.1=-2$.`), r`$$3-2=1$$`),
        s(t('Gemeinsamer Faktor', 'Factor común', 'Common factor'), t(r`$9\mal(-14)$ ist dasselbe wie $14\mal(-9)$:`, r`$9\mal(-14)$ es lo mismo que $14\mal(-9)$:`, r`$9\mal(-14)$ is the same as $14\mal(-9)$:`), r`$$\begin{aligned}14\mal(-9)+14\mal29&=14\mal20\\&=280\end{aligned}$$`),
        s(t('Erst die Klammer ansehen', 'Mirar primero el paréntesis', 'Look at the bracket first'), r`$$2.5-5\geteilt2=2.5-2.5=0$$`, t(r`Mal $0$ ergibt immer $0$.`, r`Multiplicar por $0$ da siempre $0$.`, r`Times $0$ always gives $0$.`)),
      ] },
    { id: 'rechenkette', niveau: 3, punkte: 5, rechner: false,
      titel: t('Die Rechenkette', 'La cadena de cálculos', 'The calculation chain'),
      aufgabe: [t(r`Start ist $\frac12$. Rechne erst mal $-\frac43$, dann plus $\frac16$, dann geteilt durch $-\frac34$. Antworte immer mit einem gekürzten Bruch.`, r`Se empieza con $\frac12$. Primero por $-\frac43$, luego más $\frac16$, luego entre $-\frac34$. Responde siempre con una fracción simplificada.`, r`Start with $\frac12$. First times $-\frac43$, then plus $\frac16$, then divided by $-\frac34$. Always answer with a fraction in its lowest terms.`)],
      felder: [
        zahl(t('Zwischenstand nach dem ersten Schritt', 'Resultado después del primer paso', 'Result after the first step'), -2 / 3, () => -(1 * 4) / (2 * 3), { gekuerzt: true, zeige: r`-\frac23`, tol: 0.001, fallen: [[2 / 3, t('Nur ein Faktor ist negativ.', 'Solo un factor es negativo.', 'Only one factor is negative.')], [-3 / 8, t('Beim Malnehmen wird nichts umgedreht.', 'Al multiplicar no se invierte nada.', 'When multiplying, you do not flip anything.'), () => (1 / 2) * (-3 / 4)]] }),
        zahl(t('Zwischenstand nach dem zweiten Schritt', 'Resultado después del segundo paso', 'Result after the second step'), -0.5, () => (-4 + 1) / 6, { gekuerzt: true, zeige: r`-\frac12`, fallen: [[-5 / 6, t(r`Plus $\frac16$ führt nach rechts, also näher zur $0$.`, r`Más $\frac16$ lleva a la derecha, es decir, más cerca del $0$.`, r`Plus $\frac16$ takes you right, so closer to $0$.`), () => -2 / 3 - 1 / 6]] }),
        zahl(t('Ergebnis am Ende', 'Resultado final', 'Final result'), 2 / 3, (m) => m.nullstellen((x) => x * -0.75 + 0.5, -10, 10)[0], { gekuerzt: true, zeige: r`\frac23`, tol: 0.001, fallen: [[-2 / 3, t('Minus geteilt durch minus ergibt plus.', 'Menos entre menos da más.', 'Minus divided by minus makes plus.')], [3 / 8, t(r`Du hast mal $-\frac34$ gerechnet. Beim Teilen brauchst du den Kehrwert.`, r`Multiplicaste por $-\frac34$. Al dividir necesitas el inverso.`, r`You multiplied by $-\frac34$. When dividing, you need the reciprocal.`), () => -0.5 * -0.75]] }),
        zahl(t(r`Mit welcher Zahl musst du das Ergebnis malnehmen, damit $-1$ herauskommt?`, r`¿Por qué número hay que multiplicar el resultado para que salga $-1$?`, r`By which number must you multiply the result to get $-1$?`), -1.5, (m) => m.nullstellen((x) => (2 / 3) * x + 1, -10, 10)[0], { gekuerzt: true, zeige: r`-\frac32`, fallen: [[1.5, t(r`Damit kommt $1$ heraus.`, r`Así sale $1$.`, r`That gives $1$.`), () => 1 / (2 / 3)], [-2 / 3, t(r`Damit kommt $-\frac49$ heraus.`, r`Así sale $-\frac49$.`, r`That gives $-\frac49$.`)]] }),
      ],
      tipp: t(r`Beim Teilen durch $-\frac34$ rechnest du mal $-\frac43$.`, r`Dividir entre $-\frac34$ es multiplicar por $-\frac43$.`, r`Dividing by $-\frac34$ means multiplying by $-\frac43$.`),
      schritte: [
        s(t('Mal', 'Multiplicar', 'Multiply'), r`$$\frac12\mal\left(-\frac43\right)=-\frac46=-\frac23$$`),
        s(t('Plus', 'Sumar', 'Add'), r`$$-\frac46+\frac16=-\frac36=-\frac12$$`),
        s(t('Geteilt', 'Dividir', 'Divide'), r`$$-\frac12\mal\left(-\frac43\right)=\frac46=\frac23$$`),
        s(t('Zu minus eins', 'Hasta menos uno', 'To minus one'), r`$$-1\geteilt\frac23=-1\mal\frac32=-\frac32$$`),
      ] },
  ],
};
