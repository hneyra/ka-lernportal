import { t, r, s, zahl } from '../../../helfer.mjs';

/** Welche Hochzahl x macht a^x = b? Gesucht durch Halbieren, ohne Logarithmus */
const hochzahl = (m, a, b) => m.nullstellen((x) => a ** x - b, -40, 40)[0];

export default {
  id: 'logarithmen', reihe: 20, bereich: 'algebra', farbe: 'violett', vorher: ['potenzgesetze'],
  slug: t('logarithmen', 'logaritmos', 'logarithms'),
  titel: t('Logarithmen', 'Logaritmos', 'Logarithms'),
  kurz: t(
    'Ein Logarithmus ist eine Hochzahl. Wer das weiß, kann viele davon im Kopf ausrechnen.',
    'Un logaritmo es un exponente. Si lo tienes claro, puedes calcular muchos mentalmente.',
    'A logarithm is an index. Once you know that, you can work out many of them in your head.',
  ),
  suche: t(
    'Logarithmus Basis Zehnerlogarithmus lg log Logarithmengesetze Produkt Quotient Potenz zusammenfassen Basiswechsel ohne Taschenrechner Dezibel Lautstärke',
    'logaritmo base logaritmo decimal log leyes propiedades de los logaritmos producto cociente potencia reducir a un solo logaritmo cambio de base sin calculadora decibelios',
    'logarithm base common logarithm log lg laws of logarithms product quotient power single logarithm change of base without a calculator decibel',
  ),
  merke: [
    { titel: t('Die Frage nach der Hochzahl', 'La pregunta por el exponente', 'Asking for the index'), text: [
      t(r`$\log_2 32$ (lies: „Logarithmus von $32$ zur Basis $2$“) fragt: $2$ hoch wie viel ist $32$? Die Antwort ist $5$, denn $2^5=32$. Allgemein:`, r`$\log_2 32$ (se lee «logaritmo en base $2$ de $32$») pregunta: ¿$2$ elevado a cuánto es $32$? La respuesta es $5$, porque $2^5=32$. En general:`, r`$\log_2 32$ (say “log base $2$ of $32$”) asks: $2$ to the power of what is $32$? The answer is $5$ because $2^5=32$. In general:`),
      t(r`$$\log_a b=x\quad\text{heißt}\quad a^x=b$$`, r`$$\log_a b=x\quad\text{significa}\quad a^x=b$$`, r`$$\log_a b=x\quad\text{means}\quad a^x=b$$`),
      t(r`Die Basis $a$ ist positiv und nicht $1$. Die Zahl $b$ muss auch positiv sein.`, r`La base $a$ es positiva y distinta de $1$. El número $b$ también tiene que ser positivo.`, r`The base $a$ is positive and not $1$. The number $b$ must be positive too.`),
    ] },
    { titel: t('Werte, die du sofort weißt', 'Valores que se saben de inmediato', 'Values you know straight away'), text: [
      { tabelle: [
        [t('Frage', 'Pregunta', 'Question'), t('Antwort', 'Respuesta', 'Answer'), t('denn', 'porque', 'because')],
        [r`$\log_7 1$`, r`$0$`, r`$7^0=1$`],
        [r`$\log_7 7$`, r`$1$`, r`$7^1=7$`],
        [r`$\log_7\frac17$`, r`$-1$`, r`$7^{-1}=\frac17$`],
        [r`$\log_7\sqrt7$`, r`$\frac12$`, r`$7^{\frac12}=\sqrt7$`],
      ] },
    ] },
    { titel: t('Drei Gesetze', 'Tres leyes', 'Three laws'), text: [
      t(r`Logarithmen sind Hochzahlen. Beim Malnehmen von Potenzen werden Hochzahlen addiert, beim Teilen abgezogen. Darum gilt für $u>0$ und $v>0$:`, r`Los logaritmos son exponentes. Al multiplicar potencias se suman los exponentes y al dividir se restan. Por eso, para $u>0$ y $v>0$:`, r`Logarithms are indices. When you multiply powers you add the indices, when you divide you subtract them. So for $u>0$ and $v>0$:`),
      r`$$\begin{aligned}\log_a(u\mul v)&=\log_a u+\log_a v\\[4pt]\log_a\frac uv&=\log_a u-\log_a v\\[4pt]\log_a(u^n)&=n\mul\log_a u\end{aligned}$$`,
    ] },
    { titel: t('Mit dem Taschenrechner', 'Con la calculadora', 'With a calculator'), text: [
      t(r`$\lg$ ist der Logarithmus zur Basis $10$. Auf dem Taschenrechner heißt die Taste meist „log“. Jede andere Basis bekommst du durch Teilen:`, r`$\lg$ sin base escrita es el logaritmo en base $10$. Es la tecla «log» de la calculadora. Cualquier otra base se obtiene dividiendo:`, r`$\lg$ without a base is the logarithm to base $10$. It is the “log” key on your calculator. You get any other base by dividing:`),
      r`$$\log_a b=\frac{\lg b}{\lg a}$$`,
      t(r`Beispiel: $\log_2 10=\frac{\lg10}{\lg2}\approx3.32$. Das passt, denn $2^3=8$ ist etwas zu klein und $2^4=16$ zu groß.`, r`Ejemplo: $\log_2 10=\frac{\lg10}{\lg2}\approx3.32$. Es razonable, porque $2^3=8$ se queda corto y $2^4=16$ se pasa.`, r`Example: $\log_2 10=\frac{\lg10}{\lg2}\approx3.32$. That makes sense, because $2^3=8$ is a bit too small and $2^4=16$ is too big.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t('Berechne ohne Taschenrechner.', 'Calcula sin calculadora.', 'Work this out without a calculator.'), r`$$2\log_6 2+\log_6 27-\log_6 3$$`],
    schritte: [
      s(t('Den Faktor in die Hochzahl holen', 'Pasar el factor al exponente', 'Move the factor into the index'), r`$$2\log_6 2=\log_6(2^2)=\log_6 4$$`),
      s(t('Plus wird Mal, Minus wird Geteilt', 'Más se vuelve por, menos se vuelve entre', 'Plus becomes times, minus becomes divided by'), r`$$\log_6 4+\log_6 27-\log_6 3=\log_6\frac{4\mal27}{3}$$`),
      s(t('Ausrechnen', 'Calcular', 'Work it out'), r`$$\frac{4\mal27}{3}=36$$`, r`$$\log_6 36=2$$`, t(r`Denn $6^2=36$.`, r`Porque $6^2=36$.`, r`Because $6^2=36$.`)),
    ],
    antwort: t(r`Der Wert ist $2$. Kein einzelner der drei Logarithmen ist eine glatte Zahl, zusammen schon.`, r`El valor es $2$. Ninguno de los tres logaritmos es un número exacto por separado, pero juntos sí.`, r`The value is $2$. None of the three logarithms is a whole number on its own, but together they are.`),
  },
  fehler: [
    { titel: t('Den Logarithmus einer Summe zerlegen', 'Separar el logaritmo de una suma', 'Splitting the logarithm of a sum'), text: [t(r`Für $\lg(u+v)$ gibt es kein Gesetz. Probe: $\lg(10+90)=\lg100=2$, aber $\lg10+\lg90\approx2.95$.`, r`Para $\lg(u+v)$ no hay ninguna ley. Prueba: $\lg(10+90)=\lg100=2$, pero $\lg10+\lg90\approx2.95$.`, r`There is no law for $\lg(u+v)$. Try it: $\lg(10+90)=\lg100=2$, but $\lg10+\lg90\approx2.95$.`)] },
    { titel: t('Bruch im Logarithmus und Bruch aus Logarithmen verwechseln', 'Confundir el logaritmo de una fracción con una fracción de logaritmos', 'Mixing up the log of a fraction and a fraction of logs'), text: [t(r`$\log_2\frac{32}{4}$ ist $5-2=3$. Aber $\frac{\log_2 32}{\log_2 4}$ ist $\frac52$. Nur das erste ist eine Differenz.`, r`$\log_2\frac{32}{4}$ es $5-2=3$. Pero $\frac{\log_2 32}{\log_2 4}$ es $\frac52$. Solo el primero es una diferencia.`, r`$\log_2\frac{32}{4}$ is $5-2=3$. But $\frac{\log_2 32}{\log_2 4}$ is $\frac52$. Only the first one is a difference.`)] },
    { titel: t('Negativ innen oder negativ außen?', '¿Negativo por dentro o por fuera?', 'Negative inside or negative outside?'), text: [t(r`$\log_2(-4)$ gibt es nicht, denn $2^x$ ist immer positiv. Das **Ergebnis** darf aber negativ sein: $\log_2\frac14=-2$.`, r`$\log_2(-4)$ no existe, porque $2^x$ siempre es positivo. Pero el **resultado** sí puede ser negativo: $\log_2\frac14=-2$.`, r`$\log_2(-4)$ does not exist, because $2^x$ is always positive. But the **result** may be negative: $\log_2\frac14=-2$.`)] },
  ],
  aufgaben: [
    { id: 'im-kopf', niveau: 1, punkte: 4, rechner: false,
      titel: t('Hoch wie viel?', '¿Elevado a cuánto?', 'To the power of what?'),
      aufgabe: [t('Berechne im Kopf. Brüche sind erlaubt.', 'Calcula mentalmente. Puedes escribir fracciones.', 'Work these out in your head. Fractions are allowed.')],
      felder: [
        zahl(r`$\log_2 64=$`, 6, (m) => hochzahl(m, 2, 64), { fallen: [[32, t(r`Nicht teilen. Frage: $2$ hoch wie viel ist $64$?`, r`No dividas. Pregunta: ¿$2$ elevado a cuánto es $64$?`, r`Do not divide. Ask: $2$ to the power of what is $64$?`), () => 64 / 2]] }),
        zahl(r`$\log_5 125=$`, 3, (m) => hochzahl(m, 5, 125), { fallen: [[25, t(r`Nicht teilen. Frage: $5$ hoch wie viel ist $125$?`, r`No dividas. Pregunta: ¿$5$ elevado a cuánto es $125$?`, r`Do not divide. Ask: $5$ to the power of what is $125$?`), () => 125 / 5]] }),
        zahl(r`$\log_3\frac19=$`, -2, (m) => hochzahl(m, 3, 1 / 9), { fallen: [[2, t(r`$3^2$ ist $9$. Für den Kehrwert brauchst du ein Minus in der Hochzahl.`, r`$3^2$ es $9$. Para el inverso hace falta un menos en el exponente.`, r`$3^2$ is $9$. For the reciprocal you need a minus in the index.`), (m) => hochzahl(m, 3, 9)]] }),
        zahl(r`$\log_{49}7=$`, 0.5, (m) => hochzahl(m, 49, 7), { zeige: r`\frac12`, fallen: [[2, t(r`Umgekehrt: $7^2=49$. Hier ist $49$ die Basis.`, r`Al revés: $7^2=49$. Aquí la base es $49$.`, r`The other way round: $7^2=49$. Here $49$ is the base.`), (m) => hochzahl(m, 7, 49)]] }),
      ],
      tipp: t('Die kleine Zahl unten ist die Basis. Mit welcher Hochzahl wird aus ihr die große Zahl?', 'El número pequeño de abajo es la base. ¿Con qué exponente se convierte en el número grande?', 'The small number at the bottom is the base. Which index turns it into the big number?'),
      schritte: [
        s(r`$\log_2 64$`, r`$$2^6=64\RA\log_2 64=6$$`),
        s(r`$\log_5 125$`, r`$$5^3=125\RA\log_5 125=3$$`),
        s(r`$\log_3\frac19$`, r`$$3^{-2}=\frac19\RA\log_3\frac19=-2$$`),
        s(r`$\log_{49}7$`, r`$$49^{\frac12}=\sqrt{49}=7\RA\log_{49}7=\frac12$$`),
      ] },
    { id: 'was-fehlt', niveau: 1, punkte: 3, rechner: false,
      titel: t('Eine andere Zahl fehlt', 'Falta otro número', 'A different number is missing'),
      aufgabe: [t(r`Bestimme $x$. Schreibe dafür die Gleichung als Potenz. In der zweiten Gleichung ist $x$ die Basis, also $x>0$.`, r`Halla $x$. Para eso, escribe la ecuación como potencia. En la segunda ecuación, $x$ es la base, así que $x>0$.`, r`Find $x$. To do so, write the equation as a power. In the second equation $x$ is the base, so $x>0$.`)],
      felder: [
        zahl(r`$\log_3 x=4$`, 81, () => 3 * 3 * 3 * 3, { fallen: [[12, t(r`$x$ ist $3^4$, nicht $3\mal4$.`, r`$x$ es $3^4$, no $3\mal4$.`, r`$x$ is $3^4$, not $3\mal4$.`), () => 3 * 4], [64, t(r`Die Basis ist $3$: rechne $3^4$, nicht $4^3$.`, r`La base es $3$: calcula $3^4$, no $4^3$.`, r`The base is $3$: work out $3^4$, not $4^3$.`), () => 4 ** 3]] }),
        zahl(r`$\log_x 1000=3$`, 10, (m) => m.nullstellen((x) => x ** 3 - 1000, 0, 100)[0]),
        zahl(r`$\lg x=-2$`, 0.01, () => 1 / 100, { zeige: r`\frac{1}{100}`, fallen: [[100, t('Das Minus fehlt noch: Bilde den Kehrwert.', 'Falta el menos: toma el inverso.', 'The minus is still missing: take the reciprocal.'), () => 10 ** 2], [-100, t(r`$10^{-2}$ ist positiv und klein.`, r`$10^{-2}$ es positivo y pequeño.`, r`$10^{-2}$ is positive and small.`), () => -(10 ** 2)]] }),
      ],
      tipp: t(r`$\log_a b=x$ heißt $a^x=b$. Welche der drei Zahlen ist hier unbekannt?`, r`$\log_a b=x$ significa $a^x=b$. ¿Cuál de los tres números es aquí desconocido?`, r`$\log_a b=x$ means $a^x=b$. Which of the three numbers is unknown here?`),
      schritte: [
        s(t('Der Wert der Potenz fehlt', 'Falta el valor de la potencia', 'The value of the power is missing'), r`$$x=3^4=81$$`),
        s(t('Die Basis fehlt', 'Falta la base', 'The base is missing'), r`$$x^3=1000\RA x=10$$`),
        s(t('Basis 10', 'Base 10', 'Base 10'), t(r`$\lg$ hat die Basis $10$:`, r`$\lg$ tiene base $10$:`, r`$\lg$ has base $10$:`), r`$$x=10^{-2}=\frac{1}{100}=0.01$$`),
      ] },
    { id: 'zu-einem-zusammenfassen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Aus zwei mach eins', 'De dos, uno', 'Two become one'),
      aufgabe: [t('Berechne ohne Taschenrechner. Fasse zuerst zu einem einzigen Logarithmus zusammen.', 'Calcula sin calculadora. Primero reduce a un solo logaritmo.', 'Work these out without a calculator. First write each one as a single logarithm.')],
      felder: [
        zahl(r`$\lg4+\lg25=$`, 2, (m) => hochzahl(m, 10, 4) + hochzahl(m, 10, 25), { fallen: [[1.46, t(r`Aus Plus wird Mal: $\lg(4\mal25)$, nicht $\lg(4+25)$.`, r`Más se vuelve por: $\lg(4\mal25)$, no $\lg(4+25)$.`, r`Plus becomes times: $\lg(4\mal25)$, not $\lg(4+25)$.`), (m) => hochzahl(m, 10, 29)], [100, t(r`Das ist die Zahl im Logarithmus. Gesucht ist $\lg100$.`, r`Ese es el número dentro del logaritmo. Se busca $\lg100$.`, r`That is the number inside the logarithm. You need $\lg100$.`), () => 4 * 25]] }),
        zahl(r`$\log_2 56-\log_2 7=$`, 3, (m) => hochzahl(m, 2, 56) - hochzahl(m, 2, 7), { fallen: [[8, t(r`Es fehlt noch der letzte Schritt: $\log_2 8$.`, r`Falta el último paso: $\log_2 8$.`, r`The last step is missing: $\log_2 8$.`), () => 56 / 7]] }),
        zahl(r`$\log_3 18-\frac12\log_3 4=$`, 2, (m) => hochzahl(m, 3, 18) - hochzahl(m, 3, 4) / 2, { fallen: [[1.37, t(r`$\frac12\log_3 4$ ist $\log_3\sqrt4$. Zieh zuerst die Wurzel, dann teile.`, r`$\frac12\log_3 4$ es $\log_3\sqrt4$. Primero saca la raíz y luego divide.`, r`$\frac12\log_3 4$ is $\log_3\sqrt4$. Take the root first, then divide.`), (m) => hochzahl(m, 3, 18 / 4)]] }),
      ],
      tipp: t('Plus wird zu Mal, Minus wird zu Geteilt. Ein Faktor vor dem Logarithmus wird zur Hochzahl.', 'Más se convierte en por, menos en entre. Un factor delante del logaritmo se convierte en exponente.', 'Plus becomes times, minus becomes divided by. A factor in front of the logarithm becomes an index.'),
      schritte: [
        s(t('Plus wird Mal', 'Más se vuelve por', 'Plus becomes times'), r`$$\lg4+\lg25=\lg(4\mal25)$$`, r`$$\lg100=2$$`),
        s(t('Minus wird Geteilt', 'Menos se vuelve entre', 'Minus becomes divided by'), r`$$\log_2 56-\log_2 7=\log_2\frac{56}{7}$$`, r`$$\log_2 8=3$$`),
        s(t('Der Faktor ein halb ist eine Wurzel', 'El factor un medio es una raíz', 'The factor one half is a square root'), r`$$\frac12\log_3 4=\log_3\sqrt4=\log_3 2$$`, r`$$\log_3 18-\log_3 2=\log_3 9=2$$`),
      ] },
    { id: 'wie-viele-ziffern', niveau: 2, punkte: 4, rechner: false,
      titel: t('Zahlen abschätzen', 'Estimar números', 'Estimating numbers'),
      aufgabe: [t(r`Oft genügt es zu wissen, zwischen welchen ganzen Zahlen ein Logarithmus liegt. Für den letzten Teil gilt $\lg7\approx0.845$.`, r`Muchas veces basta con saber entre qué números enteros está un logaritmo. Para la última parte, $\lg7\approx0.845$.`, r`Often it is enough to know which whole numbers a logarithm lies between. For the last part use $\lg7\approx0.845$.`)],
      felder: [
        zahl(t(r`Größte ganze Zahl unter $\log_2 50$`, r`Mayor número entero menor que $\log_2 50$`, r`Largest whole number below $\log_2 50$`), 5, (m) => Math.floor(hochzahl(m, 2, 50)), { fallen: [[25, t(r`Nicht teilen. Zwischen welchen Potenzen von $2$ liegt $50$?`, r`No dividas. ¿Entre qué potencias de $2$ está $50$?`, r`Do not divide. Which powers of $2$ does $50$ lie between?`), () => 50 / 2], [6, t(r`$2^6=64$ ist schon größer als $50$.`, r`$2^6=64$ ya es mayor que $50$.`, r`$2^6=64$ is already greater than $50$.`), (m) => Math.ceil(hochzahl(m, 2, 50))]] }),
        zahl(t(r`Größte ganze Zahl unter $\lg7300000$`, r`Mayor número entero menor que $\lg7300000$`, r`Largest whole number below $\lg7300000$`), 6, () => String(7300000).length - 1, { fallen: [[7, t(r`$10^7$ hat schon acht Ziffern.`, r`$10^7$ ya tiene ocho cifras.`, r`$10^7$ already has eight digits.`), () => String(7300000).length]] }),
        zahl(t(r`Wie viele Ziffern hat die Zahl $7^{50}$?`, r`¿Cuántas cifras tiene el número $7^{50}$?`, r`How many digits does the number $7^{50}$ have?`), 43, () => String(7n ** 50n).length, { fallen: [[42, t(r`Fast. $10^2=100$ hat drei Ziffern, nicht zwei. Es ist immer eine mehr.`, r`Casi. $10^2=100$ tiene tres cifras, no dos. Siempre hay una más.`, r`Nearly. $10^2=100$ has three digits, not two. There is always one more.`), () => Math.floor(50 * 0.845)], [350, t(r`$7^{50}$ ist nicht $7\mal50$.`, r`$7^{50}$ no es $7\mal50$.`, r`$7^{50}$ is not $7\mal50$.`), () => 7 * 50]] }),
      ],
      tipp: t(r`Eine Zahl zwischen $100$ und $1000$ hat drei Ziffern, ihr $\lg$ liegt zwischen $2$ und $3$.`, r`Un número entre $100$ y $1000$ tiene tres cifras y su $\lg$ está entre $2$ y $3$.`, r`A number between $100$ and $1000$ has three digits, and its $\lg$ lies between $2$ and $3$.`),
      schritte: [
        s(r`$\log_2 50$`, t(r`$2^5=32$ und $2^6=64$. Die Zahl $50$ liegt dazwischen, also liegt $\log_2 50$ zwischen $5$ und $6$.`, r`$2^5=32$ y $2^6=64$. El número $50$ está en medio, así que $\log_2 50$ está entre $5$ y $6$.`, r`$2^5=32$ and $2^6=64$. The number $50$ is in between, so $\log_2 50$ lies between $5$ and $6$.`)),
        s(r`$\lg7300000$`, t(r`Die Zahl liegt zwischen $10^6$ und $10^7$. Der Logarithmus liegt zwischen $6$ und $7$, und die Zahl hat sieben Ziffern.`, r`El número está entre $10^6$ y $10^7$. El logaritmo está entre $6$ y $7$, y el número tiene siete cifras.`, r`The number lies between $10^6$ and $10^7$. The logarithm lies between $6$ and $7$, and the number has seven digits.`)),
        s(r`$7^{50}$`, r`$$\lg(7^{50})=50\mal\lg7\approx42$$`, t(r`Genauer: $50\mal0.845=42.25$. Die Zahl liegt also zwischen $10^{42}$ und $10^{43}$ und hat $43$ Ziffern.`, r`Con más precisión: $50\mal0.845=42.25$. El número está entre $10^{42}$ y $10^{43}$, así que tiene $43$ cifras.`, r`More precisely: $50\mal0.845=42.25$. So the number lies between $10^{42}$ and $10^{43}$ and has $43$ digits.`)),
      ] },
    { id: 'aus-zwei-bausteinen', niveau: 3, punkte: 5, rechner: false,
      titel: t('Zwei Werte genügen', 'Bastan dos valores', 'Two values are enough'),
      aufgabe: [t(r`Du kennst nur diese beiden Werte. Berechne daraus die anderen auf zwei Nachkommastellen.`, r`Solo conoces estos dos valores. Calcula con ellos los demás, con dos decimales.`, r`You only know these two values. Use them to work out the others to two decimal places.`), r`$$\log_5 2\approx0.43\qquad\log_5 3\approx0.68$$`],
      felder: [
        zahl(r`$\log_5 12\approx$`, 1.54, (m) => hochzahl(m, 5, 12), { tol: 0.011, fallen: [[0.58, t(r`$12$ ist $2\mal2\mal3$. Die Logarithmen werden addiert, nicht multipliziert.`, r`$12$ es $2\mal2\mal3$. Los logaritmos se suman, no se multiplican.`, r`$12$ is $2\mal2\mal3$. The logarithms are added, not multiplied.`), () => 2 * 0.43 * 0.68], [1.11, t(r`Das ist $\log_5 6$. In $12$ steckt der Faktor $2$ zweimal.`, r`Eso es $\log_5 6$. En $12$, el factor $2$ aparece dos veces.`, r`That is $\log_5 6$. The factor $2$ appears twice in $12$.`), () => 0.43 + 0.68]] }),
        zahl(r`$\log_5 50\approx$`, 2.43, (m) => hochzahl(m, 5, 50), { tol: 0.011, fallen: [[4.3, t(r`$50=2\mal25$. Aus Mal wird Plus.`, r`$50=2\mal25$. Por se vuelve más.`, r`$50=2\mal25$. Times becomes plus.`), () => 10 * 0.43], [0.86, t(r`$\log_5 25$ ist $2$, also **plus** $2$ und nicht mal $2$.`, r`$\log_5 25$ es $2$: es **más** $2$, no por $2$.`, r`$\log_5 25$ is $2$, so **plus** $2$, not times $2$.`), () => 2 * 0.43]] }),
        zahl(r`$\log_5\frac{\sqrt3}{2}\approx$`, -0.09, (m) => hochzahl(m, 5, Math.sqrt(3) / 2), { tol: 0.011, fallen: [[0.25, t(r`Die Wurzel fehlt: $\log_5\sqrt3$ ist die Hälfte von $\log_5 3$.`, r`Falta la raíz: $\log_5\sqrt3$ es la mitad de $\log_5 3$.`, r`The root is missing: $\log_5\sqrt3$ is half of $\log_5 3$.`), () => 0.68 - 0.43], [0.77, t('Der Nenner wird abgezogen, nicht addiert.', 'El denominador se resta, no se suma.', 'The bottom of the fraction is subtracted, not added.'), () => 0.68 / 2 + 0.43]] }),
      ],
      tipp: t(r`Zerlege die Zahlen in Faktoren $2$, $3$ und $5$. Was ist $\log_5 5$?`, r`Descompón los números en factores $2$, $3$ y $5$. ¿Cuánto es $\log_5 5$?`, r`Split the numbers into factors $2$, $3$ and $5$. What is $\log_5 5$?`),
      schritte: [
        s(t(r`$12=2^2\mal3$`, r`$12=2^2\mal3$`, r`$12=2^2\mal3$`), r`$$\log_5 12=2\log_5 2+\log_5 3$$`, r`$$2\mal0.43+0.68=1.54$$`),
        s(t(r`$50=2\mal5^2$`, r`$50=2\mal5^2$`, r`$50=2\mal5^2$`), r`$$\log_5 50=\log_5 2+2$$`, r`$$0.43+2=2.43$$`),
        s(t('Wurzel und Bruch', 'Raíz y fracción', 'Root and fraction'), r`$$\log_5\frac{\sqrt3}{2}=\frac12\log_5 3-\log_5 2$$`, r`$$0.34-0.43=-0.09$$`, t(r`Das Minus passt: $\frac{\sqrt3}{2}$ ist kleiner als $1$.`, r`El signo menos es razonable: $\frac{\sqrt3}{2}$ es menor que $1$.`, r`The minus makes sense: $\frac{\sqrt3}{2}$ is less than $1$.`)),
      ] },
    { id: 'lautstaerke', niveau: 3, punkte: 5, rechner: true,
      titel: t('Wie laut ist laut?', '¿Qué tan fuerte es fuerte?', 'How loud is loud?'),
      aufgabe: [t(r`Lautstärke misst man in Dezibel (dB). Der leiseste Ton, den Menschen hören, hat $0$ dB. Ist ein Geräusch $x$-mal so stark wie dieser Ton, dann hat es $L$ Dezibel:`, r`El volumen del sonido se mide en decibelios (dB). El sonido más débil que oímos tiene $0$ dB. Si un ruido es $x$ veces más intenso que ese sonido, tiene $L$ decibelios:`, r`Loudness is measured in decibels (dB). The quietest sound people can hear has $0$ dB. If a noise is $x$ times as strong as that sound, it has $L$ decibels:`), r`$$L=10\mal\lg x$$`],
      felder: [
        zahl(t(r`Flüstern: $x=1000$. Wie viel dB?`, r`Un susurro: $x=1000$. ¿Cuántos dB?`, r`Whispering: $x=1000$. How many dB?`), 30, (m) => 10 * hochzahl(m, 10, 1000), { einheit: 'dB', fallen: [[3, t(r`Das ist $\lg1000$. Es fehlt noch der Faktor $10$.`, r`Eso es $\lg1000$. Falta el factor $10$.`, r`That is $\lg1000$. The factor $10$ is still missing.`), (m) => hochzahl(m, 10, 1000)]] }),
        zahl(t(r`Ein Staubsauger hat $70$ dB. Wie viel dB haben zwei davon zusammen? Runde auf ganze Zahlen.`, r`Una aspiradora tiene $70$ dB. ¿Cuántos dB tienen dos juntas? Redondea a un número entero.`, r`A vacuum cleaner has $70$ dB. How many dB do two of them have together? Round to a whole number.`), 73, (m) => 10 * hochzahl(m, 10, 2 * 10 ** 7), { tol: 0.5, einheit: 'dB', fallen: [[140, t(r`Nicht die Dezibel verdoppeln sich, sondern $x$. Rechne $10\mal\lg(2\mal10^7)$.`, r`No se duplican los decibelios, sino $x$. Calcula $10\mal\lg(2\mal10^7)$.`, r`It is $x$ that doubles, not the decibels. Work out $10\mal\lg(2\mal10^7)$.`), () => 2 * 70]] }),
        zahl(t(r`Ein Konzert hat $100$ dB, ein Gespräch $60$ dB. Wievielmal so stark ist der Schall beim Konzert?`, r`Un concierto tiene $100$ dB y una conversación $60$ dB. ¿Cuántas veces más intenso es el sonido del concierto?`, r`A concert has $100$ dB, a conversation $60$ dB. How many times as strong is the sound at the concert?`), 10000, () => 10 ** (100 / 10) / 10 ** (60 / 10), { fallen: [[40, t(r`$40$ ist der Unterschied in Dezibel. Rechne für beide $x$ aus und teile.`, r`$40$ es la diferencia en decibelios. Calcula $x$ para los dos y divide.`, r`$40$ is the difference in decibels. Work out $x$ for both and divide.`), () => 100 - 60]] }),
      ],
      tipp: t(r`Bei $70$ dB ist $\lg x=7$. Wie groß ist $x$ dann?`, r`Con $70$ dB se tiene $\lg x=7$. ¿Cuánto vale entonces $x$?`, r`At $70$ dB, $\lg x=7$. So how big is $x$?`),
      schritte: [
        s(t('Flüstern', 'El susurro', 'Whispering'), r`$$10\mal\lg1000=10\mal3=30$$`),
        s(t('Zwei Staubsauger', 'Dos aspiradoras', 'Two vacuum cleaners'), t(r`Einer hat $x=10^7$, zwei zusammen haben $2\mal10^7$. Mit dem ersten Gesetz:`, r`Una tiene $x=10^7$; dos juntas, $2\mal10^7$. Con la primera ley:`, r`One has $x=10^7$, two together have $2\mal10^7$. Using the first law:`), r`$$\lg(2\mal10^7)=\lg2+7\approx7.301$$`, r`$$10\mal7.301\approx73$$`, t(r`Verdoppeln macht also nur etwa $3$ dB aus.`, r`Duplicar la intensidad solo añade unos $3$ dB.`, r`So doubling only adds about $3$ dB.`)),
        s(t('Konzert und Gespräch', 'Concierto y conversación', 'Concert and conversation'), t(r`Beim Konzert ist $x=10^{10}$, beim Gespräch $x=10^6$:`, r`En el concierto, $x=10^{10}$; en la conversación, $x=10^6$:`, r`At the concert $x=10^{10}$, in the conversation $x=10^6$:`), r`$$\frac{10^{10}}{10^6}=10^4=10000$$`),
      ] },
  ],
};
