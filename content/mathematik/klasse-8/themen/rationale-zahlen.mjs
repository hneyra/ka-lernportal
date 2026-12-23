import { t, r, s, zahl, wahl, zahlengerade } from '../../../helfer.mjs';

/** Kleine Auswahl positiver Zahlen; daraus entstehen auch die negativen, um Aussagen über Vorzeichen zu prüfen */
const POS = [0.2, 0.5, 1, 1.5, 3, 7, 12], NEG = POS.map((x) => -x);
/** 0: immer positiv, 1: immer negativ, 2: kommt auf die Zahlen an */
const vorzeichen = (f) => { const w = NEG.flatMap((a) => POS.map((b) => f(a, b))); return w.every((x) => x > 0) ? 0 : w.every((x) => x < 0) ? 1 : 2; };
const ART = [t('immer positiv', 'siempre positivo', 'always positive'), t('immer negativ', 'siempre negativo', 'always negative'), t('kommt auf die Zahlen an', 'depende de los números', 'depends on the numbers')];
/** Punkte bei r richtigen und f falschen Antworten */
const quiz = (gut, schlecht) => { let p = 0; for (let i = 0; i < gut; i++) p += 5; for (let i = 0; i < schlecht; i++) p -= 3; return p; };

export default {
  id: 'rationale-zahlen', reihe: 10, bereich: 'algebra', farbe: 'blau', vorher: [],
  slug: t('rationale-zahlen', 'numeros-racionales', 'rational-numbers'),
  titel: t('Rechnen mit rationalen Zahlen', 'Operaciones con números racionales', 'Working with rational numbers'),
  kurz: t(
    'Plus und minus, mal und geteilt mit negativen Zahlen, Potenzen und geschicktes Rechnen.',
    'Sumar, restar, multiplicar y dividir con números negativos, potencias y cálculo con ingenio.',
    'Adding, subtracting, multiplying and dividing with negative numbers, powers and clever calculation.',
  ),
  suche: t(
    'negative Zahlen Vorzeichen Vorzeichenregeln Zahlengerade Betrag Gegenzahl Potenzen Klammer Brüche Dezimalzahlen Rechengesetze Kommutativgesetz Assoziativgesetz Distributivgesetz Punkt vor Strich',
    'números negativos signo regla de los signos recta numérica valor absoluto opuesto potencias paréntesis fracciones decimales propiedad conmutativa asociativa distributiva jerarquía de operaciones',
    'negative numbers sign rules number line absolute value opposite powers brackets fractions decimals commutative associative distributive law order of operations',
  ),
  merke: [
    { titel: t('Plus und minus', 'Sumar y restar', 'Adding and subtracting'), text: [
      t(r`Stell dir die **Zahlengerade** vor. Plus heißt: nach rechts gehen. Minus heißt: nach links gehen. So rechnest du $-4+6=2$:`, r`Imagina la **recta numérica**. Sumar es ir hacia la derecha. Restar es ir hacia la izquierda. Así se calcula $-4+6=2$:`, r`Picture the **number line**. Adding means moving right. Subtracting means moving left. This is how $-4+6=2$ works:`),
      { figur: zahlengerade(-6, 4, { spruenge: [[-4, 2]] }), alt: t('Zahlengerade von −6 bis 4. Ein Bogen mit der Beschriftung +6 führt von −4 nach rechts zu 2.', 'Recta numérica de −6 a 4. Un arco con la etiqueta +6 va de −4 hacia la derecha hasta 2.', 'Number line from −6 to 4. An arc labelled +6 leads from −4 to the right to 2.') },
      t(r`Ziehst du eine negative Zahl ab, wird aus den beiden Minuszeichen ein Plus: $3-(-5)=3+5=8$. Denk an Schulden: Nimmt dir jemand $5$ € Schulden ab, hast du $5$ € mehr.`, r`Si restas un número negativo, los dos signos menos se convierten en un más: $3-(-5)=3+5=8$. Piensa en deudas: si alguien te quita una deuda de $5$ €, tienes $5$ € más.`, r`If you subtract a negative number, the two minus signs turn into a plus: $3-(-5)=3+5=8$. Think of debts: if someone takes away a debt of $5$ €, you have $5$ € more.`),
    ] },
    { titel: t('Mal und geteilt', 'Multiplicar y dividir', 'Multiplying and dividing'), text: [
      t(r`Zwei **gleiche** Vorzeichen ergeben plus, zwei **verschiedene** ergeben minus:`, r`Dos signos **iguales** dan más; dos signos **distintos** dan menos:`, r`Two **equal** signs give plus, two **different** signs give minus:`),
      r`$$\begin{aligned}(-7)\mal(-3)&=21\\(-7)\mal3&=-21\end{aligned}$$`, r`$$\begin{aligned}(-24)\geteilt(-4)&=6\\24\geteilt(-4)&=-6\end{aligned}$$`,
    ] },
    { titel: t('Potenzen: mit oder ohne Klammer', 'Potencias: con o sin paréntesis', 'Powers: with or without a bracket'), text: [
      t(r`Die Hochzahl gilt nur für das, was direkt davor steht. Mit Klammer wird auch das Minus potenziert:`, r`El exponente solo afecta a lo que tiene justo delante. Con paréntesis, también se eleva el signo menos:`, r`The exponent only applies to what is directly in front of it. With a bracket, the minus is raised as well:`),
      r`$$(-6)^2=(-6)\mal(-6)=36$$`, r`$$-6^2=-(6\mal6)=-36$$`,
      t(r`Steht eine negative Zahl in der Klammer, gilt: gerade Hochzahl → Ergebnis positiv, ungerade Hochzahl → Ergebnis negativ.`, r`Si dentro del paréntesis hay un número negativo: exponente par → resultado positivo; exponente impar → resultado negativo.`, r`If the bracket contains a negative number: even exponent → positive result, odd exponent → negative result.`),
    ] },
    { titel: t('Reihenfolge und Rechengesetze', 'Orden y propiedades', 'Order and laws'), text: [
      t(r`Rechne in dieser Reihenfolge: Klammern, Potenzen, mal und geteilt, plus und minus.`, r`Calcula en este orden: paréntesis, potencias, multiplicaciones y divisiones, sumas y restas.`, r`Work in this order: brackets, powers, multiplying and dividing, adding and subtracting.`),
      t(r`Oft geht es bequemer. Beim Addieren und beim Multiplizieren darfst du die Reihenfolge tauschen (**Kommutativgesetz**) und anders zusammenfassen (**Assoziativgesetz**). Einen gemeinsamen Faktor darfst du ausklammern (**Distributivgesetz**):`, r`Muchas veces hay un camino más cómodo. Al sumar y al multiplicar puedes cambiar el orden (**propiedad conmutativa**) y agrupar de otra forma (**propiedad asociativa**). Un factor común se puede sacar fuera (**propiedad distributiva**):`, r`There is often an easier way. When adding or multiplying, you may change the order (**commutative law**) and group differently (**associative law**). You may take out a common factor (**distributive law**):`),
      r`$$\begin{aligned}&-17\mal6+7\mal6\\&=(-17+7)\mal6=-60\end{aligned}$$`,
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Berechne $(-4)^2\geteilt(-8)+1.5\mal(-6)$.`, r`Calcula $(-4)^2\geteilt(-8)+1.5\mal(-6)$.`, r`Work out $(-4)^2\geteilt(-8)+1.5\mal(-6)$.`)],
    schritte: [
      s(t('Zuerst die Potenz', 'Primero la potencia', 'Power first'), t(r`Das Minus steht in der Klammer und wird mit quadriert:`, r`El menos está dentro del paréntesis y también se eleva:`, r`The minus is inside the bracket, so it is squared too:`), r`$$(-4)^2=16$$`),
      s(t('Dann geteilt und mal', 'Luego dividir y multiplicar', 'Then divide and multiply'), t(r`Beide Male sind die Vorzeichen verschieden, also kommt minus heraus:`, r`Las dos veces los signos son distintos, así que sale menos:`, r`Both times the signs are different, so the results are negative:`), r`$$16\geteilt(-8)=-2$$`, r`$$1.5\mal(-6)=-9$$`),
      s(t('Zum Schluss plus', 'Al final la suma', 'Add last'), r`$$-2+(-9)=-2-9=-11$$`),
    ],
    antwort: t(r`Das Ergebnis ist $-11$.`, r`El resultado es $-11$.`, r`The result is $-11$.`),
  },
  fehler: [
    { titel: t('Klammer bei der Potenz übersehen', 'No fijarse en el paréntesis de la potencia', 'Missing the bracket in a power'), text: [t(r`$-6^2$ ist $-36$, nicht $36$. Ohne Klammer kommt das Minus erst am Schluss dazu.`, r`$-6^2$ es $-36$, no $36$. Sin paréntesis, el menos se pone al final.`, r`$-6^2$ is $-36$, not $36$. Without a bracket the minus comes last.`)] },
    { titel: t('„Minus und minus ergibt plus“ falsch benutzt', 'Usar mal «menos y menos da más»', 'Misusing “two minuses make a plus”'), text: [t(r`Die Regel gilt für mal und geteilt. Bei $-4-3$ gehst du zweimal nach links: Es kommt $-7$ heraus, nicht $7$.`, r`La regla vale para multiplicar y dividir. En $-4-3$ vas dos veces hacia la izquierda: da $-7$, no $7$.`, r`The rule is for multiplying and dividing. In $-4-3$ you move left twice: you get $-7$, not $7$.`)] },
    { titel: t('Von links nach rechts gerechnet', 'Calcular de izquierda a derecha', 'Working from left to right'), text: [t(r`In $2-5\mal(-3)$ kommt zuerst das Produkt: $2+15=17$. Wer mit $2-5$ beginnt, landet bei $9$.`, r`En $2-5\mal(-3)$ va primero el producto: $2+15=17$. Quien empieza con $2-5$ llega a $9$.`, r`In $2-5\mal(-3)$ the product comes first: $2+15=17$. If you start with $2-5$, you end up with $9$.`)] },
  ],
  aufgaben: [
    { id: 'vorzeichen', niveau: 1, punkte: 4, rechner: false,
      titel: t('Vier kurze Rechnungen', 'Cuatro cálculos cortos', 'Four short calculations'),
      aufgabe: [t('Rechne im Kopf.', 'Calcula mentalmente.', 'Work these out in your head.')],
      felder: [
        zahl(r`$-23+15=$`, -8, () => 15 - 23, { fallen: [[-38, t(r`Plus heißt nach rechts, also näher an die $0$.`, r`Sumar es ir hacia la derecha, es decir, acercarse a $0$.`, r`Plus means moving right, so closer to $0$.`), () => -(23 + 15)], [8, t(r`Du startest bei $-23$. Bis zur $0$ reichen $15$ nicht.`, r`Empiezas en $-23$. Con $15$ no alcanzas a llegar a $0$.`, r`You start at $-23$. Adding $15$ is not enough to reach $0$.`), () => 23 - 15]] }),
        zahl(r`$6-(-11)=$`, 17, () => 6 + 11, { fallen: [[-5, t('Minus vor der Klammer und minus darin: Daraus wird plus.', 'Menos delante del paréntesis y menos dentro: se convierte en más.', 'A minus in front of the bracket and a minus inside: that makes a plus.'), () => 6 - 11]] }),
        zahl(r`$(-9)\mal(-6)=$`, 54, () => { let p = 0; for (let i = 0; i < 6; i++) p += 9; return p; }, { fallen: [[-54, t('Gleiche Vorzeichen ergeben plus.', 'Signos iguales dan más.', 'Equal signs give plus.')], [-15, t('Hier wird multipliziert, nicht addiert.', 'Aquí se multiplica, no se suma.', 'This is multiplying, not adding.'), () => -9 - 6]] }),
        zahl(r`$45\geteilt(-5)=$`, -9, (m) => m.nullstellen((x) => x * -5 - 45)[0], { fallen: [[9, t('Verschiedene Vorzeichen ergeben minus.', 'Signos distintos dan menos.', 'Different signs give minus.')]] }),
      ],
      tipp: t('Lege zuerst das Vorzeichen fest. Rechne danach ohne Vorzeichen.', 'Decide primero el signo. Después calcula sin signo.', 'Decide on the sign first. Then calculate without it.'),
      schritte: [
        s(t('Plus und minus', 'Sumar y restar', 'Adding and subtracting'), r`$$-23+15=-8$$`, r`$$6-(-11)=6+11=17$$`),
        s(t('Mal und geteilt', 'Multiplicar y dividir', 'Multiplying and dividing'), r`$$(-9)\mal(-6)=54$$`, r`$$45\geteilt(-5)=-9$$`),
      ] },
    { id: 'potenzen', niveau: 1, punkte: 4, rechner: false,
      titel: t('Immer wieder mal minus drei', 'Una y otra vez por menos tres', 'Times minus three, again and again'),
      aufgabe: [t(r`Mit jedem Schritt wird noch einmal mit $-3$ multipliziert. Die ersten zwei Ergebnisse stehen schon da: $(-3)^1=-3$ und $(-3)^2=9$.`, r`En cada paso se multiplica otra vez por $-3$. Los dos primeros resultados ya están: $(-3)^1=-3$ y $(-3)^2=9$.`, r`Each step multiplies by $-3$ once more. The first two results are given: $(-3)^1=-3$ and $(-3)^2=9$.`)],
      felder: [
        zahl(r`$(-3)^4=$`, 81, () => [1, 2, 3, 4].reduce((p) => p * -3, 1), { fallen: [[-81, t('Vier Faktoren mit Minus: Das sind zwei Paare, jedes ergibt plus.', 'Cuatro factores con menos: son dos parejas y cada una da más.', 'Four factors with a minus: that is two pairs, and each pair gives plus.')], [-12, t(r`Das ist $(-3)\mal4$. Gemeint ist: viermal der Faktor $-3$.`, r`Eso es $(-3)\mal4$. Se trata de usar cuatro veces el factor $-3$.`, r`That is $(-3)\mal4$. What is meant is the factor $-3$ four times.`), () => -3 * 4]] }),
        zahl(r`$(-3)^5=$`, -243, () => [1, 2, 3, 4, 5].reduce((p) => p * -3, 1), { fallen: [[243, t('Eine ungerade Hochzahl lässt ein Minus übrig.', 'Un exponente impar deja un menos sin pareja.', 'An odd exponent leaves one minus over.')]] }),
        wahl(t(r`Welcher Term hat denselben Wert wie $(-3)^4$?`, r`¿Qué expresión vale lo mismo que $(-3)^4$?`, r`Which expression has the same value as $(-3)^4$?`), [r`$-3^4$`, r`$3^4$`, r`$(-3)\mal4$`, r`$-(-3)^4$`], 1, () => [-81, 81, -12, -81].indexOf(-3 * -3 * -3 * -3), { warum: [t('Ohne Klammer bleibt das Minus stehen.', 'Sin paréntesis, el menos se queda.', 'Without a bracket, the minus stays.'), null, t('Das ist ein Produkt aus zwei Zahlen, keine Potenz.', 'Es un producto de dos números, no una potencia.', 'That is a product of two numbers, not a power.'), t('Das Minus vor der Klammer dreht das Vorzeichen am Ende um.', 'El menos delante del paréntesis cambia el signo al final.', 'The minus in front of the bracket flips the sign at the end.')] }),
        wahl(t(r`Welches Vorzeichen hat $(-3)^{50}$?`, r`¿Qué signo tiene $(-3)^{50}$?`, r`Which sign does $(-3)^{50}$ have?`), [t('plus', 'más', 'plus'), t('minus', 'menos', 'minus')], 0, () => (Array.from({ length: 50 }).reduce((p) => -p, 1) > 0 ? 0 : 1), { warum: [null, t(r`$50$ ist gerade. Alle Minuszeichen finden einen Partner.`, r`$50$ es par. Todos los signos menos tienen pareja.`, r`$50$ is even. Every minus sign finds a partner.`)] }),
      ],
      tipp: t('Bilde Paare: Zwei negative Faktoren ergeben zusammen einen positiven.', 'Forma parejas: dos factores negativos juntos dan uno positivo.', 'Make pairs: two negative factors together give a positive one.'),
      schritte: [
        s(t('Paare bilden', 'Formar parejas', 'Make pairs'), r`$$\begin{aligned}(-3)^4&=(-3)^2\mal(-3)^2\\&=9\mal9=81\end{aligned}$$`),
        s(t('Noch ein Faktor', 'Un factor más', 'One more factor'), r`$$(-3)^5=81\mal(-3)=-243$$`),
        s(t('Vergleichen', 'Comparar', 'Compare'), t(r`Auch $3^4=81$. Bei geraden Hochzahlen verschwindet das Minus aus der Klammer. Deshalb ist auch $(-3)^{50}$ positiv.`, r`También $3^4=81$. Con exponente par, el menos del paréntesis desaparece. Por eso $(-3)^{50}$ también es positivo.`, r`$3^4=81$ as well. With an even exponent, the minus in the bracket disappears. So $(-3)^{50}$ is positive too.`)),
      ] },
    { id: 'brueche', niveau: 2, punkte: 6, rechner: false,
      titel: t('Bruch trifft Dezimalzahl', 'Fracción y decimal juntos', 'Fraction meets decimal'),
      aufgabe: [t('Berechne. Entscheide jedes Mal, ob du lieber mit Brüchen oder mit Dezimalzahlen rechnest.', 'Calcula. Decide cada vez si prefieres usar fracciones o decimales.', 'Calculate. Decide each time whether you would rather use fractions or decimals.')],
      felder: [
        zahl(r`$\frac25-1.1=$`, -0.7, () => (4 - 11) / 10, { fallen: [[0.7, t(r`$1.1$ ist größer als $\frac25$. Das Ergebnis liegt links von der $0$.`, r`$1.1$ es mayor que $\frac25$. El resultado queda a la izquierda de $0$.`, r`$1.1$ is greater than $\frac25$. The result lies to the left of $0$.`), () => 1.1 - 0.4], [1.4, t(r`$\frac25$ ist nicht $2.5$, sondern $0.4$.`, r`$\frac25$ no es $2.5$, sino $0.4$.`, r`$\frac25$ is not $2.5$ but $0.4$.`), () => 2.5 - 1.1]] }),
        zahl(r`$-\frac76\mal0.9=$`, -1.05, () => (-7 * 9) / 60, { zeige: r`$-\frac{21}{20}$`, fallen: [[1.05, t('Verschiedene Vorzeichen ergeben minus.', 'Signos distintos dan menos.', 'Different signs give minus.')]] }),
        zahl(r`$-3.5\geteilt\frac74=$`, -2, () => (-35 * 4) / (10 * 7), { fallen: [[2, t('Achte auf das Vorzeichen.', 'Fíjate en el signo.', 'Mind the sign.')], [-6.125, t('Geteilt durch einen Bruch heißt: mal dem Kehrwert.', 'Dividir entre una fracción es multiplicar por su inverso.', 'Dividing by a fraction means multiplying by its reciprocal.'), () => -3.5 * 1.75]] }),
      ],
      tipp: t(r`$\frac25=0.4$ geht gut als Dezimalzahl. $\frac76$ nicht: Schreibe dort lieber $0.9=\frac{9}{10}$.`, r`$\frac25=0.4$ va bien como decimal. $\frac76$ no: ahí conviene escribir $0.9=\frac{9}{10}$.`, r`$\frac25=0.4$ works well as a decimal. $\frac76$ does not: there it is better to write $0.9=\frac{9}{10}$.`),
      schritte: [
        s(t('Mit Dezimalzahlen', 'Con decimales', 'With decimals'), r`$$\frac25-1.1=0.4-1.1=-0.7$$`),
        s(t('Mit Brüchen', 'Con fracciones', 'With fractions'), r`$$-\frac76\mal\frac{9}{10}=-\frac{63}{60}=-\frac{21}{20}$$`, t(r`Als Dezimalzahl ist das $-1.05$.`, r`Como decimal es $-1.05$.`, r`As a decimal this is $-1.05$.`)),
        s(t('Mit dem Kehrwert', 'Con el inverso', 'With the reciprocal'), r`$$-3.5\geteilt\frac74=-\frac72\mal\frac47=-2$$`),
      ] },
    { id: 'geschickt', niveau: 2, punkte: 4, rechner: false,
      titel: t('Der bequeme Weg', 'El camino cómodo', 'The easy way'),
      aufgabe: [t('Suche zuerst einen Trick und rechne dann. Schriftlich multiplizieren musst du hier nie.', 'Busca primero un truco y luego calcula. Aquí nunca hace falta multiplicar por escrito.', 'Look for a trick first, then calculate. You never need long multiplication here.')],
      felder: [
        zahl(r`$99\mal(-7)=$`, -693, () => -7 * 100 + 7, { fallen: [[-707, t(r`$99$ ist einer weniger als $100$, nicht einer mehr.`, r`$99$ es uno menos que $100$, no uno más.`, r`$99$ is one less than $100$, not one more.`), () => 101 * -7], [693, t('Verschiedene Vorzeichen ergeben minus.', 'Signos distintos dan menos.', 'Different signs give minus.')]] }),
        zahl(r`$\frac59\mal(-2.6)\mal18=$`, -26, () => (5 * -26 * 18) / 90, { fallen: [[26, t('Ein einziger Faktor ist negativ.', 'Solo un factor es negativo.', 'Only one factor is negative.')]] }),
        zahl(r`$-6\mal2.3-6\mal7.7=$`, -60, () => -13.8 - 46.2, { fallen: [[32.4, t(r`Ausklammern ergibt $-6\mal(2.3+7.7)$. Beide Produkte werden abgezogen.`, r`Al sacar factor común queda $-6\mal(2.3+7.7)$. Los dos productos se restan.`, r`Factorising gives $-6\mal(2.3+7.7)$. Both products are subtracted.`), () => -6 * (2.3 - 7.7)]] }),
        wahl(t('Welches Gesetz hilft bei der letzten Rechnung?', '¿Qué propiedad ayuda en el último cálculo?', 'Which law helps with the last calculation?'), [t('Kommutativgesetz', 'propiedad conmutativa', 'commutative law'), t('Assoziativgesetz', 'propiedad asociativa', 'associative law'), t('Distributivgesetz', 'propiedad distributiva', 'distributive law')], 2, 'begriff', { warum: [t('Das Kommutativgesetz tauscht nur die Reihenfolge.', 'La propiedad conmutativa solo cambia el orden.', 'The commutative law only swaps the order.'), t('Das Assoziativgesetz setzt nur Klammern anders.', 'La propiedad asociativa solo cambia los paréntesis.', 'The associative law only moves brackets.'), null] }),
      ],
      tipp: t(r`$99=100-1$. Im zweiten Term gehören $\frac59$ und $18$ zusammen. Im dritten kommt die $6$ zweimal vor.`, r`$99=100-1$. En la segunda expresión van juntos $\frac59$ y $18$. En la tercera, el $6$ aparece dos veces.`, r`$99=100-1$. In the second one, $\frac59$ and $18$ belong together. In the third one, the $6$ appears twice.`),
      schritte: [
        s(t('Zerlegen', 'Descomponer', 'Split up'), r`$$\begin{aligned}&(100-1)\mal(-7)\\&=-700+7=-693\end{aligned}$$`),
        s(t('Tauschen', 'Cambiar el orden', 'Swap'), r`$$\begin{aligned}&\frac59\mal18\mal(-2.6)\\&=10\mal(-2.6)=-26\end{aligned}$$`),
        s(t('Ausklammern', 'Sacar factor común', 'Factorise'), r`$$-6\mal(2.3+7.7)=-6\mal10=-60$$`, t('Das ist das Distributivgesetz.', 'Es la propiedad distributiva.', 'This is the distributive law.')),
      ] },
    { id: 'quiz', niveau: 2, punkte: 4, rechner: false,
      titel: t('Quiz mit Minuspunkten', 'Un quiz con puntos negativos', 'A quiz with penalty points'),
      aufgabe: [t(r`In einem Quiz zählt jede richtige Antwort $+5$ Punkte und jede falsche $-3$ Punkte. Wer eine Frage auslässt, bekommt $0$ Punkte. Nora beantwortet von $20$ Fragen $8$ richtig und $7$ falsch.`, r`En un quiz, cada respuesta correcta vale $+5$ puntos y cada incorrecta, $-3$ puntos. Una pregunta sin responder vale $0$ puntos. De $20$ preguntas, Nora responde $8$ bien y $7$ mal.`, r`In a quiz, each correct answer scores $+5$ points and each wrong one $-3$ points. A skipped question scores $0$ points. Out of $20$ questions, Nora gets $8$ right and $7$ wrong.`)],
      felder: [
        zahl(t('Wie viele Punkte hat Nora?', '¿Cuántos puntos tiene Nora?', 'How many points does Nora have?'), 19, () => quiz(8, 7), { fallen: [[61, t('Falsche Antworten kosten Punkte.', 'Las respuestas incorrectas quitan puntos.', 'Wrong answers cost points.'), () => 40 + 21], [4, t(r`Die ausgelassenen $5$ Fragen zählen nicht als falsch.`, r`Las $5$ preguntas sin responder no cuentan como incorrectas.`, r`The $5$ skipped questions do not count as wrong.`), () => quiz(8, 12)]] }),
        zahl(t('Eine falsche Antwort wird nachträglich als richtig gewertet. Um wie viele Punkte steigt Noras Stand?', 'Una respuesta incorrecta se acepta después como correcta. ¿Cuántos puntos sube Nora?', 'One wrong answer is later accepted as correct. By how many points does Nora’s score go up?'), 8, () => quiz(9, 6) - quiz(8, 7), { fallen: [[5, t(r`Auch die $-3$ Punkte fallen weg.`, r`También desaparecen los $-3$ puntos.`, r`The $-3$ points disappear as well.`)], [2, t(r`Rechne $5-(-3)$, nicht $5-3$.`, r`Calcula $5-(-3)$, no $5-3$.`, r`Work out $5-(-3)$, not $5-3$.`), () => 5 - 3]] }),
        zahl(t(r`Tarik steht bei $-15$ Punkten. Wie viele richtige Antworten nacheinander braucht er, um auf $10$ Punkte zu kommen?`, r`Tarik tiene $-15$ puntos. ¿Cuántas respuestas correctas seguidas necesita para llegar a $10$ puntos?`, r`Tarik is at $-15$ points. How many correct answers in a row does he need to reach $10$ points?`), 5, () => { let p = -15, n = 0; while (p < 10) { p += 5; n++; } return n; }, { fallen: [[2, t(r`So weit wäre es von $0$ aus. Tarik startet links davon.`, r`Eso sería desde $0$. Tarik empieza a la izquierda.`, r`That would be from $0$. Tarik starts to the left of it.`), () => 10 / 5], [25, t(r`Das sind die Punkte. Jede Antwort bringt $5$ davon.`, r`Esos son los puntos. Cada respuesta da $5$.`, r`Those are the points. Each answer brings $5$ of them.`), () => 10 + 15]] }),
      ],
      tipp: t('Rechne die Pluspunkte und die Minuspunkte getrennt aus.', 'Calcula por separado los puntos a favor y los puntos en contra.', 'Work out the plus points and the penalty points separately.'),
      schritte: [
        s(t('Punktestand', 'Puntaje', 'Score'), r`$$8\mal5+7\mal(-3)=40-21=19$$`),
        s(t('Eine Antwort ändert sich', 'Cambia una respuesta', 'One answer changes'), t(r`Der Unterschied zwischen $5$ und $-3$ zählt:`, r`Cuenta la diferencia entre $5$ y $-3$:`, r`What counts is the difference between $5$ and $-3$:`), r`$$5-(-3)=8$$`),
        s(t('Aufholen', 'Remontar', 'Catching up'), r`$$10-(-15)=25$$`, r`$$25\geteilt5=5$$`, t(r`Tarik braucht $5$ richtige Antworten.`, r`Tarik necesita $5$ respuestas correctas.`, r`Tarik needs $5$ correct answers.`)),
      ] },
    { id: 'immer-positiv', niveau: 3, punkte: 4, rechner: false,
      titel: t('Welches Vorzeichen kommt heraus?', '¿Qué signo resulta?', 'Which sign comes out?'),
      aufgabe: [t(r`Die Zahl $a$ ist negativ, die Zahl $b$ ist positiv. Mehr weißt du nicht. Was kannst du über das Ergebnis sagen?`, r`El número $a$ es negativo y el número $b$ es positivo. No sabes nada más. ¿Qué puedes decir del resultado?`, r`The number $a$ is negative and the number $b$ is positive. That is all you know. What can you say about the result?`)],
      felder: [
        wahl(r`$b-a$`, ART, 0, () => vorzeichen((a, b) => b - a), { warum: [null, t(r`Eine negative Zahl abziehen heißt: etwas dazutun.`, r`Restar un número negativo es añadir algo.`, r`Subtracting a negative number means adding something.`), t(r`Probiere $a=-2$ und $b=5$. Finde dann ein Beispiel mit anderem Vorzeichen: Es gibt keins.`, r`Prueba con $a=-2$ y $b=5$. Luego busca un ejemplo con otro signo: no existe.`, r`Try $a=-2$ and $b=5$. Then look for an example with the other sign: there is none.`)] }),
        wahl(r`$a+b$`, ART, 2, () => vorzeichen((a, b) => a + b), { warum: [t(r`Probiere $a=-9$ und $b=4$.`, r`Prueba con $a=-9$ y $b=4$.`, r`Try $a=-9$ and $b=4$.`), t(r`Probiere $a=-1$ und $b=4$.`, r`Prueba con $a=-1$ y $b=4$.`, r`Try $a=-1$ and $b=4$.`), null] }),
        wahl(r`$a^3\mul b$`, ART, 1, () => vorzeichen((a, b) => a * a * a * b), { warum: [t(r`$a^3$ hat drei negative Faktoren. Einer bleibt ohne Partner.`, r`$a^3$ tiene tres factores negativos. Uno queda sin pareja.`, r`$a^3$ has three negative factors. One is left without a partner.`), null, t(r`Das Vorzeichen von $a^3$ steht fest, das von $b$ auch.`, r`El signo de $a^3$ está fijo, y el de $b$ también.`, r`The sign of $a^3$ is fixed, and so is that of $b$.`)] }),
        wahl(r`$-a\mul b$`, ART, 0, () => vorzeichen((a, b) => -a * b), { warum: [null, t(r`$-a$ ist die Gegenzahl von $a$. Sie ist hier positiv.`, r`$-a$ es el opuesto de $a$. Aquí es positivo.`, r`$-a$ is the opposite of $a$. Here it is positive.`), t(r`$-a$ ist hier immer positiv, und $b$ auch.`, r`Aquí $-a$ es siempre positivo, y $b$ también.`, r`Here $-a$ is always positive, and so is $b$.`)] }),
      ],
      tipp: t('Setze mehrere Zahlenpaare ein, auch große und kleine. Überlege danach, warum es immer so sein muss.', 'Prueba con varias parejas de números, grandes y pequeños. Después piensa por qué tiene que ser siempre así.', 'Try several pairs of numbers, large and small. Then think about why it must always be so.'),
      schritte: [
        s(t('Differenz', 'Diferencia', 'Difference'), t(r`$b$ liegt rechts von $a$. Also ist $b-a$ immer positiv. Beispiel: $5-(-2)=7$.`, r`$b$ está a la derecha de $a$. Por eso $b-a$ siempre es positivo. Ejemplo: $5-(-2)=7$.`, r`$b$ lies to the right of $a$. So $b-a$ is always positive. Example: $5-(-2)=7$.`)),
        s(t('Summe', 'Suma', 'Sum'), t(r`$-9+4=-5$, aber $-1+4=3$. Es kommt darauf an, welche Zahl weiter von $0$ entfernt ist.`, r`$-9+4=-5$, pero $-1+4=3$. Depende de qué número está más lejos de $0$.`, r`$-9+4=-5$, but $-1+4=3$. It depends on which number is further from $0$.`)),
        s(t('Produkte', 'Productos', 'Products'), t(r`$a^3$ ist negativ, denn die Hochzahl ist ungerade. Mal $b$ bleibt es negativ. $-a$ ist positiv, also ist auch $-a\mul b$ positiv.`, r`$a^3$ es negativo, porque el exponente es impar. Por $b$ sigue siendo negativo. $-a$ es positivo, así que $-a\mul b$ también lo es.`, r`$a^3$ is negative because the exponent is odd. Times $b$ it stays negative. $-a$ is positive, so $-a\mul b$ is positive too.`)),
      ] },
  ],
};
