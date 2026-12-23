import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

/** Wurzel durch Intervallhalbierung, ohne Math.sqrt */
const wurzel = (a) => { let [u, o] = [0, Math.max(1, a)]; for (let i = 0; i < 100; i++) { const m = (u + o) / 2; if (m * m < a) u = m; else o = m; } return (u + o) / 2; };
/** Zerlegung a = k²·b mit dem größten k */
const teilwurzel = (a) => { let k = 1; for (let i = 1; i * i <= a; i++) if (a % (i * i) === 0) k = i; return [k, a / (k * k)]; };

export default {
  id: 'quadratwurzeln', reihe: 10, bereich: 'algebra', farbe: 'petrol', vorher: [],
  slug: t('quadratwurzeln', 'raices-cuadradas', 'square-roots'),
  titel: t('Rechnen mit Quadratwurzeln', 'Cálculo con raíces cuadradas', 'Working with square roots'),
  kurz: t(
    'Wurzeln zusammenfassen, zerlegen und aus dem Nenner holen, ganz ohne Taschenrechner.',
    'Reunir raíces, descomponerlas y quitarlas del denominador, sin calculadora.',
    'Combine roots, split them and clear them from the denominator, all without a calculator.',
  ),
  suche: t(
    'Quadratwurzel Wurzel ziehen teilweise Wurzelziehen Radikand Wurzelgesetze Nenner rational machen irrationale Zahl DIN-Format',
    'raíz cuadrada extraer factores radicando propiedades de las raíces racionalizar denominador número irracional formato de papel',
    'square root surd simplify surds radicand laws of roots rationalise the denominator irrational number paper size',
  ),
  merke: [
    { titel: t('Was ist eine Quadratwurzel?', '¿Qué es una raíz cuadrada?', 'What is a square root?'), text: [
      t(r`$\sqrt a$ ist die Zahl, die mit sich selbst malgenommen $a$ ergibt und **nicht negativ** ist. Ein Quadrat mit dem Flächeninhalt $A$ hat die Seitenlänge $\sqrt A$.`, r`$\sqrt a$ es el número que multiplicado por sí mismo da $a$ y que **no es negativo**. Un cuadrado de área $A$ tiene lados de longitud $\sqrt A$.`, r`$\sqrt a$ is the number that gives $a$ when multiplied by itself and that is **not negative**. A square with area $A$ has sides of length $\sqrt A$.`),
      { figur: { x: [-2.2, 4.2], y: [-0.5, 2.2], flaechen: [{ ecken: [[0, 0], [2, 0], [2, 2], [0, 2]] }], strecken: [{ von: [0, 0], nach: [2, 0], n: '√A' }, { von: [2, 0], nach: [2, 2], n: '√A' }, { von: [2, 2], nach: [0, 2] }, { von: [0, 2], nach: [0, 0] }], texte: [{ p: [1, 1], n: 'A', lage: 'm' }] },
        alt: t('Quadrat mit dem Flächeninhalt A. Jede Seite ist Wurzel aus A lang.', 'Cuadrado de área A. Cada lado mide raíz de A.', 'Square with area A. Each side has length root A.') },
      r`$$\sqrt{49}=7\qquad\sqrt a\mul\sqrt a=a$$`,
      t(r`Unter der Wurzel steht der **Radikand**. Er darf nicht negativ sein.`, r`El número bajo la raíz se llama **radicando**. No puede ser negativo.`, r`The number under the root is called the **radicand**. It must not be negative.`),
    ] },
    { titel: t('Malnehmen und teilen', 'Multiplicar y dividir', 'Multiplying and dividing'), text: [
      t(r`Beim Malnehmen und Teilen darfst du alles unter **eine** Wurzel schreiben ($a\ge0$, $b\ge0$, im Nenner $b>0$):`, r`Al multiplicar y al dividir puedes escribir todo bajo **una** sola raíz ($a\ge0$, $b\ge0$; en el denominador, $b>0$):`, r`When you multiply or divide, you may write everything under **one** root ($a\ge0$, $b\ge0$, and $b>0$ in the denominator):`),
      r`$$\sqrt a\mul\sqrt b=\sqrt{a\mul b}$$`, r`$$\frac{\sqrt a}{\sqrt b}=\sqrt{\frac ab}$$`,
    ] },
    { titel: t('Teilweise Wurzel ziehen', 'Sacar factores de la raíz', 'Simplifying a root'), text: [
      t(r`Suche im Radikanden die **größte Quadratzahl** als Faktor. Ihre Wurzel kommt nach vorn:`, r`Busca en el radicando el **mayor cuadrado perfecto** como factor. Su raíz sale delante:`, r`Look for the **largest square number** that is a factor of the radicand. Its root moves to the front:`),
      r`$$\sqrt{75}=\sqrt{25\mal3}=5\sqrt3$$`,
    ] },
    { titel: t('Keine Wurzel im Nenner', 'Sin raíz en el denominador', 'No root in the denominator'), text: [
      t(r`Erweitere mit der Wurzel, die unten steht. Dann wird der Nenner eine ganze Zahl:`, r`Multiplica arriba y abajo por la raíz del denominador. Así, el denominador se vuelve un número entero:`, r`Multiply top and bottom by the root in the denominator. The denominator then becomes a whole number:`),
      r`$$\begin{aligned}\frac{10}{\sqrt5}&=\frac{10\mal\sqrt5}{\sqrt5\mal\sqrt5}\\&=\frac{10\sqrt5}{5}=2\sqrt5\end{aligned}$$`,
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Fasse zusammen: $\sqrt{45}+\sqrt{125}-\sqrt{20}$.`, r`Reduce a un solo término: $\sqrt{45}+\sqrt{125}-\sqrt{20}$.`, r`Write as a single term: $\sqrt{45}+\sqrt{125}-\sqrt{20}$.`)],
    schritte: [
      s(t('Quadratzahlen suchen', 'Buscar cuadrados perfectos', 'Look for square numbers'), t('In jedem Radikanden steckt eine Quadratzahl:', 'En cada radicando hay un cuadrado perfecto:', 'There is a square number in each radicand:'), r`$$\sqrt{45}=\sqrt{9\mal5}=3\sqrt5$$`, r`$$\sqrt{125}=\sqrt{25\mal5}=5\sqrt5$$`, r`$$\sqrt{20}=\sqrt{4\mal5}=2\sqrt5$$`),
      s(t('Gleiche Wurzeln zusammenfassen', 'Reunir raíces iguales', 'Collect equal roots'), t(r`Jetzt steht überall $\sqrt5$. Damit rechnest du wie mit einer Variablen:`, r`Ahora aparece $\sqrt5$ en todas partes. Se calcula como con una variable:`, r`Now every term contains $\sqrt5$. You can treat it like a variable:`), r`$$3\sqrt5+5\sqrt5-2\sqrt5=6\sqrt5$$`),
    ],
    antwort: t(r`Das Ergebnis ist $6\sqrt5$.`, r`El resultado es $6\sqrt5$.`, r`The result is $6\sqrt5$.`),
  },
  fehler: [
    { titel: t('Summen auseinanderziehen', 'Separar sumas', 'Splitting sums'), text: [t(r`Für plus und minus gibt es keine solche Regel. $\sqrt{9+16}=\sqrt{25}=5$, aber $\sqrt9+\sqrt{16}=3+4=7$.`, r`Para la suma y la resta no hay una regla así. $\sqrt{9+16}=\sqrt{25}=5$, pero $\sqrt9+\sqrt{16}=3+4=7$.`, r`There is no such rule for plus and minus. $\sqrt{9+16}=\sqrt{25}=5$, but $\sqrt9+\sqrt{16}=3+4=7$.`)] },
    { titel: t('Zwei Werte für eine Wurzel', 'Dos valores para una raíz', 'Two values for one root'), text: [t(r`$\sqrt{25}$ ist nur $5$, nicht $\pm5$. Erst die **Gleichung** $x^2=25$ hat zwei Lösungen: $5$ und $-5$.`, r`$\sqrt{25}$ es solo $5$, no $\pm5$. Es la **ecuación** $x^2=25$ la que tiene dos soluciones: $5$ y $-5$.`, r`$\sqrt{25}$ is just $5$, not $\pm5$. It is the **equation** $x^2=25$ that has two solutions: $5$ and $-5$.`)] },
    { titel: t('Zu früh aufhören', 'Parar demasiado pronto', 'Stopping too early'), text: [t(r`$\sqrt{72}=2\sqrt{18}$ stimmt, ist aber noch nicht fertig: In $18$ steckt noch die $9$. Fertig ist $6\sqrt2$.`, r`$\sqrt{72}=2\sqrt{18}$ es correcto, pero falta un paso: en $18$ todavía está el $9$. El resultado final es $6\sqrt2$.`, r`$\sqrt{72}=2\sqrt{18}$ is correct but not finished: $18$ still contains the factor $9$. The final result is $6\sqrt2$.`)] },
  ],
  aufgaben: [
    { id: 'im-kopf', niveau: 1, punkte: 3, rechner: false,
      titel: t('Wurzeln im Kopf', 'Raíces de memoria', 'Roots in your head'),
      aufgabe: [t('Berechne ohne Taschenrechner. Schreibe Brüche als Dezimalzahl.', 'Calcula sin calculadora. Escribe las fracciones como número decimal.', 'Work these out without a calculator. Write fractions as decimals.')],
      felder: [
        zahl(r`$\sqrt{1.96}=$`, 1.4, () => wurzel(1.96), { fallen: [[0.98, t('Wurzel ziehen heißt nicht halbieren.', 'Sacar la raíz no es dividir entre dos.', 'Taking the square root does not mean halving.'), () => 1.96 / 2], [0.14, t(r`Probe: $0.14^2$ ist viel kleiner als $1.96$.`, r`Comprueba: $0.14^2$ es mucho menor que $1.96$.`, r`Check: $0.14^2$ is much smaller than $1.96$.`), () => 14 / 100]] }),
        zahl(r`$\sqrt{\frac{25}{64}}=$`, 0.625, () => wurzel(25 / 64), { fallen: [[0.390625, t('Du hast nur geteilt. Die Wurzel fehlt noch.', 'Solo dividiste. Falta la raíz.', 'You only divided. The root is still missing.'), () => 25 / 64]] }),
        zahl(r`$(3\sqrt2)^2=$`, 18, () => (3 * wurzel(2)) ** 2, { fallen: [[6, t(r`Auch die $3$ wird quadriert.`, r`El $3$ también se eleva al cuadrado.`, r`The $3$ is squared as well.`), () => 3 * 2], [36, t(r`$(\sqrt2)^2$ ist $2$, nicht $4$.`, r`$(\sqrt2)^2$ es $2$, no $4$.`, r`$(\sqrt2)^2$ is $2$, not $4$.`), () => 9 * 4]] }),
      ],
      tipp: t(r`Denke an $14^2=196$. Bei einem Bruch ziehst du die Wurzel oben und unten.`, r`Piensa en $14^2=196$. En una fracción, saca la raíz arriba y abajo.`, r`Think of $14^2=196$. With a fraction, take the root of the top and of the bottom.`),
      schritte: [
        s(t('Dezimalzahl', 'Número decimal', 'Decimal'), r`$$1.4\mal1.4=1.96\RA\sqrt{1.96}=1.4$$`),
        s(t('Bruch', 'Fracción', 'Fraction'), r`$$\sqrt{\frac{25}{64}}=\frac{\sqrt{25}}{\sqrt{64}}=\frac58=0.625$$`),
        s(t('Quadrat', 'Cuadrado', 'Square'), r`$$\begin{aligned}(3\sqrt2)^2&=3^2\mal(\sqrt2)^2\\&=9\mal2=18\end{aligned}$$`),
      ] },
    { id: 'einschachteln', niveau: 1, punkte: 3, rechner: false,
      titel: t('Zwischen welchen Zahlen?', '¿Entre qué números?', 'Between which numbers?'),
      aufgabe: [t(r`$\sqrt{70}$ und $\sqrt{200}$ sind keine ganzen Zahlen. Finde ohne Wurzeltaste heraus, wo sie ungefähr liegen.`, r`$\sqrt{70}$ y $\sqrt{200}$ no son números enteros. Averigua, sin la tecla de raíz, dónde están aproximadamente.`, r`$\sqrt{70}$ and $\sqrt{200}$ are not whole numbers. Find out roughly where they are, without using the root key.`)],
      felder: [
        zahl(t(r`Größte ganze Zahl, die kleiner als $\sqrt{70}$ ist`, r`Mayor número entero menor que $\sqrt{70}$`, r`Largest whole number smaller than $\sqrt{70}$`), 8, () => { let n = 0; while ((n + 1) ** 2 < 70) n++; return n; }, { fallen: [[35, t(r`Du hast $70$ halbiert. Gesucht ist eine Zahl, deren Quadrat nahe an $70$ liegt.`, r`Dividiste $70$ entre dos. Se busca un número cuyo cuadrado esté cerca de $70$.`, r`You halved $70$. You need a number whose square is close to $70$.`), () => 70 / 2]] }),
        zahl(t(r`Größte ganze Zahl, die kleiner als $\sqrt{200}$ ist`, r`Mayor número entero menor que $\sqrt{200}$`, r`Largest whole number smaller than $\sqrt{200}$`), 14, () => { let n = 0; while ((n + 1) ** 2 < 200) n++; return n; }, { fallen: [[15, t(r`$15^2=225$ ist schon zu groß.`, r`$15^2=225$ ya es demasiado grande.`, r`$15^2=225$ is already too large.`), () => { let n = 0; while (n ** 2 < 200) n++; return n; }]] }),
        zahl(t(r`$\sqrt{70}$, gerundet auf eine Nachkommastelle`, r`$\sqrt{70}$, redondeado a un decimal`, r`$\sqrt{70}$, rounded to one decimal place`), 8.4, () => Math.round(10 * wurzel(70)) / 10, { fallen: [[8.3, t(r`$8.3^2=68.89$ und $8.4^2=70.56$. Welches Quadrat liegt näher an $70$?`, r`$8.3^2=68.89$ y $8.4^2=70.56$. ¿Qué cuadrado está más cerca de $70$?`, r`$8.3^2=68.89$ and $8.4^2=70.56$. Which square is closer to $70$?`), () => Math.floor(10 * wurzel(70)) / 10]] }),
      ],
      tipp: t('Quadriere passende Zahlen und vergleiche mit dem Radikanden.', 'Eleva al cuadrado números adecuados y compara con el radicando.', 'Square suitable numbers and compare them with the radicand.'),
      schritte: [
        s(r`$\sqrt{70}$`, r`$$8^2=64\qquad9^2=81$$`, t(r`$70$ liegt dazwischen, also ist die gesuchte Zahl $8$.`, r`$70$ está entre los dos, así que el número buscado es $8$.`, r`$70$ lies in between, so the number is $8$.`)),
        s(r`$\sqrt{200}$`, r`$$14^2=196\qquad15^2=225$$`, t(r`$200$ liegt dazwischen, also ist die gesuchte Zahl $14$.`, r`$200$ está entre los dos, así que el número buscado es $14$.`, r`$200$ lies in between, so the number is $14$.`)),
        s(t('Eine Stelle genauer', 'Un decimal más', 'One more digit'), r`$$8.3^2=68.89\qquad8.4^2=70.56$$`, t(r`In der Mitte ist $8.35^2=69.7225$. Das ist noch kleiner als $70$. Also liegt $\sqrt{70}$ näher an $8.4$.`, r`En el medio, $8.35^2=69.7225$. Todavía es menor que $70$. Por eso $\sqrt{70}$ está más cerca de $8.4$.`, r`Halfway, $8.35^2=69.7225$. That is still less than $70$. So $\sqrt{70}$ is closer to $8.4$.`)),
      ] },
    { id: 'zerlegen', niveau: 2, punkte: 3, rechner: false,
      titel: t('Teilweise Wurzel ziehen', 'Sacar factores de la raíz', 'Simplifying roots'),
      aufgabe: [t(r`Finde die fehlende Zahl. Unter der Wurzel soll am Ende keine Quadratzahl mehr als Faktor stecken.`, r`Halla el número que falta. Al final, bajo la raíz no debe quedar ningún cuadrado perfecto como factor.`, r`Find the missing number. In the end, the number under the root should not contain a square number as a factor.`)],
      felder: [
        zahl(t(r`$\sqrt{63}=k\mul\sqrt7$ mit $k=$`, r`$\sqrt{63}=k\mul\sqrt7$ con $k=$`, r`$\sqrt{63}=k\mul\sqrt7$ with $k=$`), 3, () => teilwurzel(63)[0], { fallen: [[9, t(r`$9$ steht unter der Wurzel. Vorn steht $\sqrt9$.`, r`El $9$ está bajo la raíz. Delante queda $\sqrt9$.`, r`$9$ is under the root. In front you get $\sqrt9$.`), () => 63 / 7]] }),
        zahl(t(r`$\sqrt{180}=k\mul\sqrt5$ mit $k=$`, r`$\sqrt{180}=k\mul\sqrt5$ con $k=$`, r`$\sqrt{180}=k\mul\sqrt5$ with $k=$`), 6, () => teilwurzel(180)[0], { fallen: [[36, t(r`$36$ ist die Quadratzahl. Vorn steht ihre Wurzel.`, r`$36$ es el cuadrado perfecto. Delante va su raíz.`, r`$36$ is the square number. Its root goes in front.`), () => 180 / 5], [3, t(r`$\sqrt{180}=3\sqrt{20}$, und in $20$ steckt noch die $4$.`, r`$\sqrt{180}=3\sqrt{20}$, y en $20$ todavía está el $4$.`, r`$\sqrt{180}=3\sqrt{20}$, and $20$ still contains the factor $4$.`)]] }),
        zahl(t(r`Rückwärts: $5\sqrt6=\sqrt n$ mit $n=$`, r`Al revés: $5\sqrt6=\sqrt n$ con $n=$`, r`Backwards: $5\sqrt6=\sqrt n$ with $n=$`), 150, (m) => m.nullstellen((n) => Math.sqrt(Math.max(0, n)) - 5 * wurzel(6), 1, 400)[0], { fallen: [[30, t(r`Die $5$ muss quadriert werden, bevor sie unter die Wurzel kommt.`, r`El $5$ debe elevarse al cuadrado antes de entrar en la raíz.`, r`The $5$ must be squared before it goes under the root.`), () => 5 * 6]] }),
      ],
      tipp: t(r`Teile den Radikanden durch die Zahl, die unter der Wurzel übrig bleibt.`, r`Divide el radicando entre el número que queda bajo la raíz.`, r`Divide the radicand by the number that stays under the root.`),
      schritte: [
        s(r`$\sqrt{63}$`, r`$$\sqrt{63}=\sqrt{9\mal7}=3\sqrt7$$`),
        s(r`$\sqrt{180}$`, r`$$\sqrt{180}=\sqrt{36\mal5}=6\sqrt5$$`),
        s(t('Rückwärts', 'Al revés', 'Backwards'), r`$$5\sqrt6=\sqrt{25}\mal\sqrt6=\sqrt{150}$$`),
      ] },
    { id: 'zusammenfassen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Alles unter eine Wurzel', 'Todo bajo una sola raíz', 'Everything under one root'),
      aufgabe: [t('Jedes Ergebnis ist eine ganze Zahl. Berechne geschickt.', 'Cada resultado es un número entero. Calcula con ingenio.', 'Every result is a whole number. Find a clever way.')],
      felder: [
        zahl(r`$\sqrt6\mal\sqrt{54}=$`, 18, () => wurzel(6) * wurzel(54), { fallen: [[324, t(r`Das ist der Radikand. Zieh noch die Wurzel.`, r`Ese es el radicando. Falta sacar la raíz.`, r`That is the radicand. You still need to take the root.`), () => 6 * 54]] }),
        zahl(r`$\frac{\sqrt{112}}{\sqrt7}=$`, 4, () => wurzel(112) / wurzel(7), { fallen: [[16, t(r`Das ist der Radikand. Zieh noch die Wurzel.`, r`Ese es el radicando. Falta sacar la raíz.`, r`That is the radicand. You still need to take the root.`), () => 112 / 7]] }),
        zahl(r`$(\sqrt{20}+\sqrt5)^2=$`, 45, () => (wurzel(20) + wurzel(5)) ** 2, { fallen: [[25, t(r`Beim Quadrieren einer Summe fehlt das mittlere Glied $2\mal\sqrt{20}\mal\sqrt5$.`, r`Al elevar una suma al cuadrado falta el término central $2\mal\sqrt{20}\mal\sqrt5$.`, r`When you square a sum, there is also the middle term $2\mal\sqrt{20}\mal\sqrt5$.`), () => 20 + 5]] }),
      ],
      tipp: t(r`Bei der letzten Aufgabe hilft $\sqrt{20}=2\sqrt5$.`, r`En el último cálculo ayuda $\sqrt{20}=2\sqrt5$.`, r`For the last one, $\sqrt{20}=2\sqrt5$ helps.`),
      schritte: [
        s(t('Produkt', 'Producto', 'Product'), r`$$\sqrt6\mal\sqrt{54}=\sqrt{324}=18$$`),
        s(t('Quotient', 'Cociente', 'Quotient'), r`$$\frac{\sqrt{112}}{\sqrt7}=\sqrt{\frac{112}7}=\sqrt{16}=4$$`),
        s(t('Klammer', 'Paréntesis', 'Bracket'), r`$$\sqrt{20}+\sqrt5=2\sqrt5+\sqrt5=3\sqrt5$$`, r`$$(3\sqrt5)^2=9\mal5=45$$`),
      ] },
    { id: 'nenner', niveau: 2, punkte: 4, rechner: false,
      titel: t('Die Wurzel muss nach oben', 'La raíz debe ir arriba', 'The root has to move up'),
      aufgabe: [t('Schreibe ohne Wurzel im Nenner.', 'Escribe sin raíz en el denominador.', 'Write without a root in the denominator.')],
      felder: [
        zahl(t(r`$\frac{12}{\sqrt6}=k\mul\sqrt6$ mit $k=$`, r`$\frac{12}{\sqrt6}=k\mul\sqrt6$ con $k=$`, r`$\frac{12}{\sqrt6}=k\mul\sqrt6$ with $k=$`), 2, () => 12 / wurzel(6) / wurzel(6), { fallen: [[12, t(r`Beim Erweitern entsteht unten eine $6$. Dadurch musst du noch teilen.`, r`Al multiplicar arriba y abajo aparece un $6$ en el denominador. Falta dividir entre él.`, r`Multiplying top and bottom gives a $6$ in the denominator. You still have to divide by it.`)]] }),
        zahl(t(r`$\frac{15}{2\sqrt5}=k\mul\sqrt5$ mit $k=$`, r`$\frac{15}{2\sqrt5}=k\mul\sqrt5$ con $k=$`, r`$\frac{15}{2\sqrt5}=k\mul\sqrt5$ with $k=$`), 1.5, () => 15 / (2 * wurzel(5)) / wurzel(5), { fallen: [[3, t(r`Die $2$ im Nenner bleibt stehen.`, r`El $2$ del denominador se conserva.`, r`The $2$ in the denominator stays there.`), () => 15 / 5]] }),
        wahl(t(r`Welcher Term ist gleich $\frac{\sqrt2}{\sqrt{10}}$?`, r`¿Qué expresión es igual a $\frac{\sqrt2}{\sqrt{10}}$?`, r`Which expression is equal to $\frac{\sqrt2}{\sqrt{10}}$?`), [r`$\frac15$`, r`$\sqrt5$`, r`$\frac{\sqrt5}{5}$`, r`$\frac{1}{\sqrt{20}}$`], 2, (m) => m.eine(() => wurzel(2) / wurzel(10), []),
          { warum: [t(r`$\frac{2}{10}=\frac15$ steht unter der Wurzel. Die Wurzel fehlt.`, r`$\frac{2}{10}=\frac15$ está bajo la raíz. Falta la raíz.`, r`$\frac{2}{10}=\frac15$ is under the root. The root is missing.`), t('Oben steht die kleinere Zahl. Das Ergebnis muss kleiner als eins sein.', 'Arriba está el número menor. El resultado debe ser menor que uno.', 'The smaller number is on top. The result must be less than one.'), null, t(r`Hier wurde $2$ mit $10$ malgenommen statt geteilt.`, r`Aquí se multiplicó $2$ por $10$ en lugar de dividir.`, r`Here $2$ was multiplied by $10$ instead of divided.`)] }),
      ],
      tipp: t(r`Erweitere mit der Wurzel aus dem Nenner. Denn $\sqrt6\mal\sqrt6=6$.`, r`Multiplica arriba y abajo por la raíz del denominador, porque $\sqrt6\mal\sqrt6=6$.`, r`Multiply top and bottom by the root in the denominator, because $\sqrt6\mal\sqrt6=6$.`),
      schritte: [
        s(t('Erster Bruch', 'Primera fracción', 'First fraction'), r`$$\frac{12}{\sqrt6}=\frac{12\sqrt6}{6}=2\sqrt6$$`),
        s(t('Zweiter Bruch', 'Segunda fracción', 'Second fraction'), r`$$\frac{15}{2\sqrt5}=\frac{15\sqrt5}{2\mal5}=1.5\sqrt5$$`),
        s(t('Dritter Bruch', 'Tercera fracción', 'Third fraction'), r`$$\frac{\sqrt2}{\sqrt{10}}=\sqrt{\frac15}=\frac{1}{\sqrt5}=\frac{\sqrt5}{5}$$`),
      ] },
    { id: 'papierformat', niveau: 3, punkte: 4, rechner: true,
      titel: t('Warum A4 so krumme Maße hat', 'Por qué el papel A4 tiene medidas tan raras', 'Why A4 paper has such odd measurements'),
      aufgabe: [t(r`Bei jedem DIN-A-Blatt ist die lange Seite $\sqrt2$-mal so lang wie die kurze. Halbierst du ein A4-Blatt, entsteht A5 mit genau derselben Form. A4 ist $21$ cm breit.`, r`En toda hoja de la serie A, el lado largo mide $\sqrt2$ veces el corto. Si cortas una hoja A4 por la mitad, obtienes una A5 con exactamente la misma forma. La hoja A4 mide $21$ cm de ancho.`, r`In every sheet of the A series, the long side is $\sqrt2$ times the short side. If you cut an A4 sheet in half, you get A5 with exactly the same shape. A4 is $21$ cm wide.`),
        { figur: { x: [-14, 35], y: [-3, 31.5], flaechen: [{ ecken: [[0, 0], [21, 0], [21, 21 * Math.SQRT2 / 2], [0, 21 * Math.SQRT2 / 2]] }], strecken: [{ von: [0, 0], nach: [21, 0], mass: 21, einheit: 'cm' }, { von: [21, 0], nach: [21, 21 * Math.SQRT2] }, { von: [21, 21 * Math.SQRT2], nach: [0, 21 * Math.SQRT2] }, { von: [0, 21 * Math.SQRT2], nach: [0, 0] }, { von: [0, 21 * Math.SQRT2 / 2], nach: [21, 21 * Math.SQRT2 / 2], stil: 'hilf' }], texte: [{ p: [10.5, 7.4], n: 'A5', lage: 'm' }, { p: [10.5, 22.3], n: 'A5', lage: 'm' }] },
          alt: t('Ein A4-Blatt, 21 cm breit. Eine gestrichelte Linie teilt es in zwei gleich große A5-Blätter.', 'Una hoja A4 de 21 cm de ancho. Una línea discontinua la divide en dos hojas A5 iguales.', 'An A4 sheet, 21 cm wide. A dashed line divides it into two equal A5 sheets.') }],
      felder: [
        zahl(t('Länge von A4 (eine Nachkommastelle)', 'Largo de A4 (un decimal)', 'Length of A4 (one decimal place)'), 29.7, () => 21 * wurzel(2), { tol: 0.06, einheit: 'cm', fallen: [[42, t(r`Der Faktor ist $\sqrt2\approx1.41$, nicht $2$.`, r`El factor es $\sqrt2\approx1.41$, no $2$.`, r`The factor is $\sqrt2\approx1.41$, not $2$.`), () => 21 * 2]] }),
        zahl(t('Breite von A5 (eine Nachkommastelle)', 'Ancho de A5 (un decimal)', 'Width of A5 (one decimal place)'), 14.8, () => 21 / wurzel(2), { tol: 0.06, einheit: 'cm', fallen: [[10.5, t('Halbiert wird die lange Seite, nicht die kurze.', 'Se divide por la mitad el lado largo, no el corto.', 'It is the long side that is halved, not the short one.'), () => 21 / 2]] }),
        zahl(t('Du willst ein A5-Blatt mit dem Kopierer auf A4 vergrößern. Wie viel Prozent stellst du ein (ganze Zahl)?', 'Quieres ampliar una hoja A5 a A4 con la fotocopiadora. ¿Qué porcentaje eliges (número entero)?', 'You want to enlarge an A5 sheet to A4 on a photocopier. What percentage do you set (whole number)?'), 141, () => 100 * wurzel(2), { tol: 0.6, prozent: true, einheit: '%', fallen: [[200, t('Die Fläche wird doppelt so groß. Der Kopierer verlangt aber den Faktor für die Längen.', 'El área se duplica. Pero la fotocopiadora pide el factor de las longitudes.', 'The area doubles. But the photocopier asks for the factor for the lengths.'), () => 100 * 2]] }),
      ],
      tipp: t(r`Die kurze Seite von A5 ist die halbe lange Seite von A4. Die lange Seite von A5 ist die kurze Seite von A4.`, r`El lado corto de A5 es la mitad del lado largo de A4. El lado largo de A5 es el lado corto de A4.`, r`The short side of A5 is half the long side of A4. The long side of A5 is the short side of A4.`),
      schritte: [
        s(t('Länge von A4', 'Largo de A4', 'Length of A4'), r`$$21\mal\sqrt2\approx29.7$$`),
        s(t('Breite von A5', 'Ancho de A5', 'Width of A5'), t('Die Hälfte der langen Seite:', 'La mitad del lado largo:', 'Half of the long side:'), r`$$\frac{21\sqrt2}{2}=\frac{21}{\sqrt2}\approx14.8$$`),
        s(t('Kopierer', 'Fotocopiadora', 'Photocopier'), t(r`Die lange Seite von A5 ist $21$ cm. Sie soll so lang werden wie die lange Seite von A4:`, r`El lado largo de A5 mide $21$ cm. Debe quedar tan largo como el lado largo de A4:`, r`The long side of A5 is $21$ cm. It has to become as long as the long side of A4:`), r`$$\frac{21\sqrt2}{21}=\sqrt2\approx1.41$$`, t(r`Das sind $\pz{141}$. Die Fläche wächst dabei auf das Doppelte, denn $\sqrt2\mal\sqrt2=2$.`, r`Es el $\pz{141}$. El área se duplica, porque $\sqrt2\mal\sqrt2=2$.`, r`That is $\pz{141}$. The area doubles, because $\sqrt2\mal\sqrt2=2$.`)),
      ] },
  ],
};
