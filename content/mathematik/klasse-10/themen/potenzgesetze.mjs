import { t, r, s, zahl } from '../../../helfer.mjs';

/** Steigung im doppelt logarithmischen Bild: Exponent n von c·x^n, ohne Potenzgesetze */
const exponent = (f) => Math.log(f(6) / f(2)) / Math.log(3);

export default {
  id: 'potenzgesetze', reihe: 10, bereich: 'algebra', farbe: 'blau', vorher: [],
  slug: t('potenzen-und-wurzeln', 'potencias-y-raices', 'powers-and-roots'),
  titel: t('Potenzen und Wurzeln', 'Potencias y raíces', 'Powers and roots'),
  kurz: t(
    'Fünf Regeln für Hochzahlen. Mit ihnen werden auch Brüche und Wurzeln zu Potenzen.',
    'Cinco reglas para los exponentes. Con ellas, también las fracciones y las raíces se vuelven potencias.',
    'Five rules for indices. With them, fractions and roots become powers too.',
  ),
  suche: t(
    'Potenzgesetze Hochzahl Exponent Basis negativer Exponent Bruch als Exponent rationale Exponenten n-te Wurzel dritte Wurzel Zehnerpotenz wissenschaftliche Schreibweise vereinfachen',
    'leyes de los exponentes potencia base exponente negativo exponente fraccionario raíz enésima raíz cúbica potencia de diez notación científica simplificar',
    'laws of indices exponent base negative index fractional index nth root cube root power of ten standard form scientific notation simplify',
  ),
  merke: [
    { titel: t('Gleiche Basis', 'La misma base', 'Same base'), text: [
      t(r`$a^3\mal a^4$ sind drei Faktoren $a$ und noch einmal vier. Zusammen sind es sieben. Also **zählst du die Hochzahlen zusammen**. Beim Teilen ziehst du sie ab, bei einer Potenz von einer Potenz nimmst du sie mal:`, r`$a^3\mal a^4$ son tres factores $a$ y luego otros cuatro. En total son siete. Por eso **se suman los exponentes**. Al dividir se restan, y en la potencia de una potencia se multiplican:`, r`$a^3\mal a^4$ is three factors of $a$ and then four more. That makes seven. So you **add the indices**. When dividing you subtract them, and for a power of a power you multiply them:`),
      r`$$\begin{aligned}a^m\mal a^n&=a^{m+n}\\\frac{a^m}{a^n}&=a^{m-n}\\(a^m)^n&=a^{m\mul n}\end{aligned}$$`,
    ] },
    { titel: t('Gleiche Hochzahl', 'El mismo exponente', 'Same index'), text: [
      t('Eine Hochzahl außerhalb der Klammer gilt für jeden Faktor und auch für Zähler und Nenner:', 'Un exponente fuera del paréntesis vale para cada factor, y también para el numerador y el denominador:', 'An index outside the bracket applies to every factor, and to top and bottom of a fraction:'),
      r`$$(a\mul b)^n=a^n\mul b^n$$`, r`$$\left(\frac ab\right)^n=\frac{a^n}{b^n}$$`,
    ] },
    { titel: t('Null und negative Hochzahlen', 'Exponente cero y negativo', 'Zero and negative indices'), text: [
      t(r`Für $a\ne0$ gilt:`, r`Para $a\ne0$ se cumple:`, r`For $a\ne0$:`),
      r`$$a^0=1\qquad a^{-n}=\frac{1}{a^n}$$`,
      t(r`Das Minus in der Hochzahl bedeutet also „Kehrwert“ und nicht „negative Zahl“.`, r`El menos en el exponente significa «inverso», no «número negativo».`, r`So the minus in the index means “reciprocal”, not “negative number”.`),
    ] },
    { titel: t('Wurzeln sind Potenzen', 'Las raíces son potencias', 'Roots are powers'), text: [
      t(r`$\sqrt[3]{8}=2$, denn $2^3=8$. Für $a>0$ kannst du jede Wurzel als Potenz mit einem Bruch schreiben. Unten im Bruch steht, die wievielte Wurzel es ist:`, r`$\sqrt[3]{8}=2$, porque $2^3=8$. Para $a>0$ puedes escribir cualquier raíz como potencia con una fracción. El denominador indica qué raíz es:`, r`$\sqrt[3]{8}=2$ because $2^3=8$. For $a>0$ you can write any root as a power with a fraction. The bottom of the fraction tells you which root it is:`),
      r`$$\sqrt[n]{a}=a^{\frac1n}\qquad\sqrt[n]{a^m}=a^{\frac mn}$$`,
    ] },
    { titel: t('Zehnerpotenzen', 'Potencias de diez', 'Powers of ten'), text: [
      t(r`Große und kleine Zahlen schreibst du kurz als „Zahl von $1$ bis unter $10$“ mal Zehnerpotenz:`, r`Los números muy grandes o muy pequeños se escriben como «número desde $1$ hasta menos de $10$» por una potencia de diez:`, r`Very large and very small numbers are written as “a number from $1$ up to but not including $10$” times a power of ten:`),
      r`$$\begin{aligned}53000&=5.3\mal10^4\\0.0061&=6.1\mal10^{-3}\end{aligned}$$`,
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Schreibe den Term als eine einzige Potenz von $x$. Dabei ist $x>0$.`, r`Escribe la expresión como una sola potencia de $x$. Aquí $x>0$.`, r`Write the expression as a single power of $x$. Here $x>0$.`), r`$$\frac{x^2\mal\sqrt[5]{x}}{\sqrt[5]{x^4}}$$`],
    schritte: [
      s(t('Wurzeln als Potenzen schreiben', 'Escribir las raíces como potencias', 'Write the roots as powers'), r`$$\sqrt[5]{x}=x^{\frac15}\qquad\sqrt[5]{x^4}=x^{\frac45}$$`),
      s(t('Hochzahlen zusammenfassen', 'Reunir los exponentes', 'Combine the indices'), t('Beim Malnehmen addierst du, beim Teilen ziehst du ab:', 'Al multiplicar se suma, al dividir se resta:', 'Add when multiplying, subtract when dividing:'), r`$$2+\frac15-\frac45=\frac75$$`),
      s(t('Ergebnis', 'Resultado', 'Result'), r`$$\frac{x^2\mal\sqrt[5]{x}}{\sqrt[5]{x^4}}=x^{\frac75}$$`),
      s(t(r`Probe mit $x=32$`, r`Comprobación con $x=32$`, r`Check with $x=32$`), r`$$\frac{32^2\mal\sqrt[5]{32}}{\sqrt[5]{32^4}}=\frac{1024\mal2}{16}=128$$`, r`$$32^{\frac75}=\left(\sqrt[5]{32}\right)^7=2^7=128$$`),
    ],
    antwort: t(r`Der Term ist $x^{\frac75}$.`, r`La expresión es $x^{\frac75}$.`, r`The expression is $x^{\frac75}$.`),
  },
  fehler: [
    { titel: t('Die Basis verändern', 'Cambiar la base', 'Changing the base'), text: [t(r`$3^2\mal3^5$ ist $3^7$ und nicht $9^7$. Nur die Hochzahlen werden addiert, die Basis bleibt.`, r`$3^2\mal3^5$ es $3^7$, no $9^7$. Solo se suman los exponentes; la base se queda igual.`, r`$3^2\mal3^5$ is $3^7$, not $9^7$. Only the indices are added; the base stays the same.`)] },
    { titel: t('Ein Minus vor das Ergebnis setzen', 'Poner un menos delante del resultado', 'Putting a minus in front of the result'), text: [t(r`$2^{-3}$ ist nicht $-8$, sondern $\frac{1}{2^3}=\frac18$.`, r`$2^{-3}$ no es $-8$, sino $\frac{1}{2^3}=\frac18$.`, r`$2^{-3}$ is not $-8$ but $\frac{1}{2^3}=\frac18$.`)] },
    { titel: t('Summen zusammenziehen', 'Juntar sumas', 'Merging sums'), text: [t(r`Für $a^2+a^3$ gibt es keine Regel. Die Gesetze gelten nur für Mal und Geteilt. Setze $a=2$ ein: $4+8=12$, aber $2^5=32$.`, r`Para $a^2+a^3$ no hay ninguna regla. Las leyes solo valen para multiplicar y dividir. Prueba con $a=2$: $4+8=12$, pero $2^5=32$.`, r`There is no rule for $a^2+a^3$. The laws only work for multiplying and dividing. Try $a=2$: $4+8=12$, but $2^5=32$.`)] },
    { titel: t('Die Zahl in der Klammer vergessen', 'Olvidar el número del paréntesis', 'Forgetting the number in the bracket'), text: [t(r`$(2x)^3$ ist $8x^3$, nicht $2x^3$. Die Hochzahl gilt auch für die $2$.`, r`$(2x)^3$ es $8x^3$, no $2x^3$. El exponente también vale para el $2$.`, r`$(2x)^3$ is $8x^3$, not $2x^3$. The index applies to the $2$ as well.`)] },
  ],
  aufgaben: [
    { id: 'hochzahl-finden', niveau: 1, punkte: 3, rechner: false,
      titel: t('Welche Hochzahl fehlt?', '¿Qué exponente falta?', 'Which index is missing?'),
      aufgabe: [t(r`Schreibe als eine Potenz und gib die Hochzahl $n$ an. Keine Variable ist $0$.`, r`Escribe como una sola potencia y da el exponente $n$. Ninguna variable es $0$.`, r`Write as a single power and give the index $n$. No variable is $0$.`)],
      felder: [
        zahl(t(r`$a^6\mal a^3=a^n$ mit $n=$`, r`$a^6\mal a^3=a^n$ con $n=$`, r`$a^6\mal a^3=a^n$ with $n=$`), 9, () => exponent((a) => a ** 6 * a ** 3), { fallen: [[18, t('Beim Malnehmen werden die Hochzahlen addiert, nicht multipliziert.', 'Al multiplicar potencias, los exponentes se suman, no se multiplican.', 'When multiplying powers, add the indices, do not multiply them.'), () => 6 * 3]] }),
        zahl(t(r`$b^{12}\geteilt b^4=b^n$ mit $n=$`, r`$b^{12}\geteilt b^4=b^n$ con $n=$`, r`$b^{12}\geteilt b^4=b^n$ with $n=$`), 8, () => exponent((b) => b ** 12 / b ** 4), { fallen: [[3, t('Beim Teilen werden die Hochzahlen abgezogen, nicht geteilt.', 'Al dividir potencias, los exponentes se restan, no se dividen.', 'When dividing powers, subtract the indices, do not divide them.'), () => 12 / 4]] }),
        zahl(t(r`$(c^5)^2=c^n$ mit $n=$`, r`$(c^5)^2=c^n$ con $n=$`, r`$(c^5)^2=c^n$ with $n=$`), 10, () => exponent((c) => (c ** 5) ** 2), { fallen: [[7, t(r`$(c^5)^2$ heißt $c^5\mal c^5$. Zähle die Faktoren.`, r`$(c^5)^2$ significa $c^5\mal c^5$. Cuenta los factores.`, r`$(c^5)^2$ means $c^5\mal c^5$. Count the factors.`), () => 5 + 2], [25, t(r`Die Hochzahl $5$ wird mit $2$ malgenommen, nicht quadriert.`, r`El exponente $5$ se multiplica por $2$, no se eleva al cuadrado.`, r`The index $5$ is multiplied by $2$, not squared.`), () => 5 ** 2]] }),
      ],
      tipp: t('Schreibe die Potenzen in Gedanken als Reihe von Faktoren. Wie viele sind es am Ende?', 'Imagina las potencias como una fila de factores. ¿Cuántos quedan al final?', 'Think of the powers as a row of factors. How many are there in the end?'),
      schritte: [
        s(t('Malnehmen', 'Multiplicar', 'Multiplying'), r`$$a^6\mal a^3=a^{6+3}=a^9$$`),
        s(t('Teilen', 'Dividir', 'Dividing'), r`$$b^{12}\geteilt b^4=b^{12-4}=b^8$$`),
        s(t('Potenz einer Potenz', 'Potencia de una potencia', 'Power of a power'), r`$$(c^5)^2=c^{5\mal2}=c^{10}$$`),
      ] },
    { id: 'minus-in-der-hochzahl', niveau: 1, punkte: 3, rechner: false,
      titel: t('Null und Minus in der Hochzahl', 'Cero y menos en el exponente', 'Zero and minus in the index'),
      aufgabe: [t('Berechne. Du darfst Brüche oder Dezimalzahlen eingeben.', 'Calcula. Puedes escribir fracciones o decimales.', 'Work out the value. You may enter fractions or decimals.')],
      felder: [
        zahl(r`$4^{-2}=$`, 0.0625, () => 1 / (4 * 4), { zeige: r`\frac{1}{16}`, fallen: [[-16, t('Das Minus gehört zur Hochzahl. Es bedeutet Kehrwert, das Ergebnis bleibt positiv.', 'El menos pertenece al exponente. Significa inverso; el resultado sigue siendo positivo.', 'The minus belongs to the index. It means reciprocal; the result stays positive.'), () => -(4 ** 2)], [-8, t(r`$4^{-2}$ ist nicht $4\mal(-2)$.`, r`$4^{-2}$ no es $4\mal(-2)$.`, r`$4^{-2}$ is not $4\mal(-2)$.`), () => 4 * -2]] }),
        zahl(r`$\left(\frac25\right)^{-2}=$`, 6.25, () => (5 / 2) * (5 / 2), { zeige: r`\frac{25}{4}`, fallen: [[0.16, t('Du hast das Minus übersehen. Drehe den Bruch zuerst um.', 'Se te pasó el menos. Primero invierte la fracción.', 'You missed the minus. Turn the fraction upside down first.'), () => (2 / 5) ** 2]] }),
        zahl(r`$9^0\mal10^{-1}=$`, 0.1, () => 1 / 10, { fallen: [[0, t(r`$9^0$ ist $1$, nicht $0$.`, r`$9^0$ es $1$, no $0$.`, r`$9^0$ is $1$, not $0$.`), () => 0 / 10], [0.9, t(r`$9^0$ ist $1$, nicht $9$.`, r`$9^0$ es $1$, no $9$.`, r`$9^0$ is $1$, not $9$.`), () => 9 / 10]] }),
      ],
      tipp: t('Ein Minus in der Hochzahl heißt: Bilde den Kehrwert und rechne dann mit der positiven Hochzahl.', 'Un menos en el exponente significa: toma el inverso y calcula con el exponente positivo.', 'A minus in the index means: take the reciprocal, then use the positive index.'),
      schritte: [
        s(r`$4^{-2}$`, r`$$4^{-2}=\frac{1}{4^2}=\frac{1}{16}$$`),
        s(t('Der Bruch wird umgedreht', 'La fracción se invierte', 'Turn the fraction upside down'), r`$$\left(\frac25\right)^{-2}=\left(\frac52\right)^2=\frac{25}{4}$$`),
        s(t('Hoch null ergibt eins', 'Elevado a cero da uno', 'To the power zero gives one'), r`$$9^0\mal10^{-1}=1\mal\frac{1}{10}=0.1$$`),
      ] },
    { id: 'wurzeln-ohne-rechner', niveau: 2, punkte: 4, rechner: false,
      titel: t('Brüche als Hochzahl', 'Fracciones como exponente', 'Fractions as indices'),
      aufgabe: [t('Berechne ohne Taschenrechner.', 'Calcula sin calculadora.', 'Work these out without a calculator.')],
      felder: [
        zahl(r`$\sqrt[3]{64}=$`, 4, (m) => m.nullstellen((x) => x ** 3 - 64)[0], { fallen: [[8, t(r`$8$ ist die Quadratwurzel. Gesucht ist eine Zahl, die **dreimal** als Faktor steht.`, r`$8$ es la raíz cuadrada. Se busca un número que aparezca **tres veces** como factor.`, r`$8$ is the square root. You need a number that appears **three times** as a factor.`), () => Math.sqrt(64)]] }),
        zahl(r`$32^{\frac35}=$`, 8, (m) => m.nullstellen((x) => x ** 5 - 32)[0] ** 3, { fallen: [[19.2, t(r`$32^{\frac35}$ ist nicht $32\mal\frac35$. Ziehe die fünfte Wurzel und rechne dann hoch drei.`, r`$32^{\frac35}$ no es $32\mal\frac35$. Saca la raíz quinta y elévala al cubo.`, r`$32^{\frac35}$ is not $32\mal\frac35$. Take the fifth root and cube it.`), () => (32 * 3) / 5], [2, t(r`Das ist die fünfte Wurzel. Es fehlt noch „hoch $3$“.`, r`Esa es la raíz quinta. Falta elevarla a la $3$.`, r`That is the fifth root. You still need to raise it to the power $3$.`), (m) => m.nullstellen((x) => x ** 5 - 32)[0]]] }),
        zahl(r`$81^{-\frac34}=$`, 1 / 27, (m) => 1 / m.nullstellen((x) => x ** 4 - 81).at(-1) ** 3, { tol: 0.0004, zeige: r`\frac{1}{27}`, fallen: [[27, t('Das Minus in der Hochzahl fehlt noch: Bilde den Kehrwert.', 'Falta el menos del exponente: toma el inverso.', 'The minus in the index is still missing: take the reciprocal.'), () => 3 ** 3], [-27, t('Ein Minus in der Hochzahl macht das Ergebnis nicht negativ.', 'Un menos en el exponente no hace negativo el resultado.', 'A minus in the index does not make the result negative.'), () => -(3 ** 3)]] }),
      ],
      tipp: t(r`Bei $a^{\frac mn}$ ziehst du zuerst die $n$-te Wurzel. Danach nimmst du das Ergebnis hoch $m$.`, r`En $a^{\frac mn}$ saca primero la raíz de índice $n$. Después eleva el resultado a $m$.`, r`For $a^{\frac mn}$, take the $n$th root first. Then raise the result to the power $m$.`),
      schritte: [
        s(t('Dritte Wurzel', 'Raíz cúbica', 'Cube root'), r`$$4^3=64\RA\sqrt[3]{64}=4$$`),
        s(t('Fünfte Wurzel, dann hoch drei', 'Raíz quinta y luego al cubo', 'Fifth root, then cube'), r`$$32^{\frac35}=\left(\sqrt[5]{32}\right)^3=2^3=8$$`),
        s(t('Vierte Wurzel, hoch drei, Kehrwert', 'Raíz cuarta, al cubo, inverso', 'Fourth root, cube, reciprocal'), r`$$81^{-\frac34}=\frac{1}{\left(\sqrt[4]{81}\right)^3}=\frac{1}{3^3}=\frac{1}{27}$$`),
      ] },
    { id: 'gross-und-klein', niveau: 2, punkte: 4, rechner: false,
      titel: t('Sehr groß und sehr klein', 'Muy grande y muy pequeño', 'Very large and very small'),
      aufgabe: [t(r`Eine Speicherkarte hat noch $6.4\mal10^{10}$ Byte frei. Ein Foto braucht $4\mal10^6$ Byte. Licht legt in einer Sekunde etwa $3\mal10^8$ Meter zurück.`, r`Una tarjeta de memoria tiene $6.4\mal10^{10}$ bytes libres. Una foto ocupa $4\mal10^6$ bytes. La luz recorre unos $3\mal10^8$ metros en un segundo.`, r`A memory card has $6.4\mal10^{10}$ bytes free. A photo takes up $4\mal10^6$ bytes. Light travels about $3\mal10^8$ metres in one second.`)],
      felder: [
        zahl(t(r`$0.00042=4.2\mal10^n$ mit $n=$`, r`$0.00042=4.2\mal10^n$ con $n=$`, r`$0.00042=4.2\mal10^n$ with $n=$`), -4, () => Math.round(Math.log10(0.00042 / 4.2)), { fallen: [[4, t('Die Zahl ist kleiner als 1. Die Hochzahl ist also negativ.', 'El número es menor que 1. El exponente es negativo.', 'The number is less than 1. So the index is negative.')], [-5, t(r`Zähle, um wie viele Stellen das Komma bis hinter die $4$ wandert.`, r`Cuenta cuántos lugares se mueve la coma hasta quedar detrás del $4$.`, r`Count how many places the decimal point moves until it is behind the $4$.`)]] }),
        zahl(t('Wie viele Fotos passen auf die Karte?', '¿Cuántas fotos caben en la tarjeta?', 'How many photos fit on the card?'), 16000, () => 64000000000 / 4000000, { fallen: [[1600, t(r`$6.4\geteilt4=1.6$ und $10^{10}\geteilt10^6=10^4$. Eine Null fehlt.`, r`$6.4\geteilt4=1.6$ y $10^{10}\geteilt10^6=10^4$. Falta un cero.`, r`$6.4\geteilt4=1.6$ and $10^{10}\geteilt10^6=10^4$. One zero is missing.`), () => 1.6 * 10 ** 3]] }),
        zahl(t(r`Wie weit kommt Licht in $10^{-9}$ Sekunden (in Metern)?`, r`¿Qué distancia recorre la luz en $10^{-9}$ segundos (en metros)?`, r`How far does light travel in $10^{-9}$ seconds (in metres)?`), 0.3, () => 300000000 / 1000000000, { einheit: 'm', fallen: [[0.03, t(r`$10^8\mal10^{-9}=10^{-1}$, nicht $10^{-2}$.`, r`$10^8\mal10^{-9}=10^{-1}$, no $10^{-2}$.`, r`$10^8\mal10^{-9}=10^{-1}$, not $10^{-2}$.`), () => 3 * 10 ** -2]] }),
      ],
      tipp: t('Rechne die vorderen Zahlen und die Zehnerpotenzen getrennt aus.', 'Calcula por separado los números de delante y las potencias de diez.', 'Work out the front numbers and the powers of ten separately.'),
      schritte: [
        s(t('Komma verschieben', 'Mover la coma', 'Move the decimal point'), t(r`Das Komma wandert vier Stellen nach rechts. Zum Ausgleich steht $10^{-4}$ dahinter:`, r`La coma se mueve cuatro lugares a la derecha. Para compensar se escribe $10^{-4}$:`, r`The decimal point moves four places to the right. To balance this, write $10^{-4}$:`), r`$$0.00042=4.2\mal10^{-4}$$`),
        s(t('Fotos', 'Fotos', 'Photos'), r`$$\frac{6.4\mal10^{10}}{4\mal10^6}=1.6\mal10^4=16000$$`),
        s(t('Licht', 'Luz', 'Light'), r`$$3\mal10^8\mal10^{-9}=3\mal10^{-1}=0.3$$`, t(r`Das sind $30$ Zentimeter, etwa die Länge eines Lineals.`, r`Son $30$ centímetros, más o menos el largo de una regla.`, r`That is $30$ centimetres, about the length of a ruler.`)),
      ] },
    { id: 'wurzeln-zusammenfassen', niveau: 2, punkte: 5, rechner: false,
      titel: t('Aus vielen Wurzeln wird eine Potenz', 'De varias raíces, una potencia', 'Many roots, one power'),
      aufgabe: [t(r`Schreibe als eine Potenz von $x$ und gib die Hochzahl $n$ an. Dabei ist $x>0$.`, r`Escribe como una sola potencia de $x$ y da el exponente $n$. Aquí $x>0$.`, r`Write as a single power of $x$ and give the index $n$. Here $x>0$.`)],
      felder: [
        zahl(t(r`$\sqrt x\mal\sqrt[4]{x}=x^n$ mit $n=$`, r`$\sqrt x\mal\sqrt[4]{x}=x^n$ con $n=$`, r`$\sqrt x\mal\sqrt[4]{x}=x^n$ with $n=$`), 0.75, () => exponent((x) => Math.sqrt(x) * Math.sqrt(Math.sqrt(x))), { zeige: r`\frac34`, fallen: [[0.125, t(r`Addiere $\frac12$ und $\frac14$, statt sie malzunehmen.`, r`Suma $\frac12$ y $\frac14$ en lugar de multiplicarlos.`, r`Add $\frac12$ and $\frac14$ instead of multiplying them.`), () => 1 / 2 / 4], [6, t(r`Die Wurzel steht als Bruch in der Hochzahl: $\sqrt[4]{x}=x^{\frac14}$.`, r`La raíz es una fracción en el exponente: $\sqrt[4]{x}=x^{\frac14}$.`, r`The root is a fraction in the index: $\sqrt[4]{x}=x^{\frac14}$.`), () => 2 + 4]] }),
        zahl(t(r`$\left(\sqrt[3]{x}\right)^6=x^n$ mit $n=$`, r`$\left(\sqrt[3]{x}\right)^6=x^n$ con $n=$`, r`$\left(\sqrt[3]{x}\right)^6=x^n$ with $n=$`), 2, () => exponent((x) => Math.cbrt(x) ** 6), { fallen: [[18, t(r`$\sqrt[3]{x}$ ist $x^{\frac13}$, nicht $x^3$.`, r`$\sqrt[3]{x}$ es $x^{\frac13}$, no $x^3$.`, r`$\sqrt[3]{x}$ is $x^{\frac13}$, not $x^3$.`), () => 3 * 6]] }),
        zahl(t(r`$\frac{\sqrt[3]{x^2}}{x}=x^n$ mit $n=$`, r`$\frac{\sqrt[3]{x^2}}{x}=x^n$ con $n=$`, r`$\frac{\sqrt[3]{x^2}}{x}=x^n$ with $n=$`), -1 / 3, () => exponent((x) => Math.cbrt(x * x) / x), { tol: 0.004, zeige: r`-\frac13`, fallen: [[1 / 3, t(r`Achte auf die Reihenfolge: oben minus unten, also $\frac23-1$.`, r`Fíjate en el orden: arriba menos abajo, es decir, $\frac23-1$.`, r`Mind the order: top minus bottom, so $\frac23-1$.`), () => 1 - 2 / 3], [0.5, t(r`$\sqrt[3]{x^2}$ ist $x^{\frac23}$. Der Wurzelgrad steht unten.`, r`$\sqrt[3]{x^2}$ es $x^{\frac23}$. El índice de la raíz va abajo.`, r`$\sqrt[3]{x^2}$ is $x^{\frac23}$. The number of the root goes at the bottom.`), () => 3 / 2 - 1]] }),
      ],
      tipp: t(r`Schreibe zuerst jede Wurzel als Potenz. Ein einzelnes $x$ ist $x^1$.`, r`Primero escribe cada raíz como potencia. Una $x$ sola es $x^1$.`, r`First write every root as a power. A single $x$ is $x^1$.`),
      schritte: [
        s(t('Hochzahlen addieren', 'Sumar los exponentes', 'Add the indices'), r`$$x^{\frac12}\mal x^{\frac14}=x^{\frac12+\frac14}=x^{\frac34}$$`),
        s(t('Hochzahlen malnehmen', 'Multiplicar los exponentes', 'Multiply the indices'), r`$$\left(x^{\frac13}\right)^6=x^{\frac13\mal6}=x^2$$`),
        s(t('Hochzahlen abziehen', 'Restar los exponentes', 'Subtract the indices'), r`$$\frac{x^{\frac23}}{x^1}=x^{\frac23-1}=x^{-\frac13}$$`),
      ] },
    { id: 'zwei-variablen', niveau: 3, punkte: 5, rechner: false,
      titel: t('Ein Bruch mit zwei Variablen', 'Una fracción con dos variables', 'A fraction with two variables'),
      aufgabe: [t(r`Vereinfache so weit wie möglich. Es gilt $a\ne0$ und $b\ne0$. Das Ergebnis hat die Form $k\mul a^m\mul b^n$.`, r`Simplifica todo lo posible. Se cumple $a\ne0$ y $b\ne0$. El resultado tiene la forma $k\mul a^m\mul b^n$.`, r`Simplify as far as possible. Here $a\ne0$ and $b\ne0$. The result has the form $k\mul a^m\mul b^n$.`), r`$$\frac{(5a^3b)^2}{50a^4b^6}$$`],
      felder: [
        zahl(r`$k=$`, 0.5, () => 5 ** 2 / 50, { zeige: r`\frac12`, fallen: [[0.1, t(r`Die Hochzahl $2$ gilt auch für die $5$ in der Klammer.`, r`El exponente $2$ también vale para el $5$ del paréntesis.`, r`The index $2$ applies to the $5$ in the bracket too.`), () => 5 / 50], [2, t('Oben steht die kleinere Zahl.', 'El número menor está arriba.', 'The smaller number is on top.'), () => 50 / 25]] }),
        zahl(r`$m=$`, 2, () => exponent((a) => (5 * a ** 3 * 7) ** 2 / (50 * a ** 4 * 7 ** 6)), { fallen: [[1, t(r`$(a^3)^2$ ist $a^6$, nicht $a^5$.`, r`$(a^3)^2$ es $a^6$, no $a^5$.`, r`$(a^3)^2$ is $a^6$, not $a^5$.`), () => 3 + 2 - 4]] }),
        zahl(r`$n=$`, -4, () => exponent((b) => (5 * 7 ** 3 * b) ** 2 / (50 * 7 ** 4 * b ** 6)), { fallen: [[4, t(r`Rechne oben minus unten: $2-6$.`, r`Calcula arriba menos abajo: $2-6$.`, r`Work out top minus bottom: $2-6$.`), () => 6 - 2], [-5, t(r`Auch das $b$ in der Klammer wird quadriert.`, r`La $b$ del paréntesis también se eleva al cuadrado.`, r`The $b$ in the bracket is squared as well.`), () => 1 - 6]] }),
      ],
      tipp: t('Löse zuerst die Klammer auf. Vergleiche dann Zahlen, $a$ und $b$ getrennt.', 'Primero desarrolla el paréntesis. Luego compara por separado los números, $a$ y $b$.', 'Expand the bracket first. Then deal with the numbers, $a$ and $b$ separately.'),
      schritte: [
        s(t('Klammer auflösen', 'Desarrollar el paréntesis', 'Expand the bracket'), r`$$(5a^3b)^2=25a^6b^2$$`),
        s(t('Getrennt kürzen', 'Simplificar por separado', 'Cancel separately'), r`$$\frac{25a^6b^2}{50a^4b^6}=\frac12\mul a^{6-4}\mul b^{2-6}$$`),
        s(t('Ergebnis', 'Resultado', 'Result'), r`$$\frac12\mul a^{2}\mul b^{-4}=\frac{a^2}{2b^4}$$`),
      ] },
  ],
};
