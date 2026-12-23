import { t, r, s, zahl, menge, wahl } from '../../../helfer.mjs';

export default {
  id: 'exponentialgleichungen', reihe: 25, bereich: 'algebra', farbe: 'rot', vorher: ['logarithmen', 'potenzgleichungen'],
  slug: t('exponential-und-logarithmusgleichungen', 'ecuaciones-exponenciales-y-logaritmicas', 'exponential-and-logarithmic-equations'),
  titel: t('Exponential- und Logarithmus-Gleichungen', 'Ecuaciones exponenciales y logarítmicas', 'Exponential and logarithmic equations'),
  kurz: t(
    'Das x steht oben in der Hochzahl oder innen im Logarithmus. Drei Wege, um es herauszuholen.',
    'La x está arriba en el exponente o dentro del logaritmo. Tres caminos para sacarla de ahí.',
    'The x sits up in the index or inside the logarithm. Three ways to get it out.',
  ),
  suche: t(
    'Exponentialgleichung lösen logarithmieren gleiche Basis Exponentenvergleich Substitution Logarithmusgleichung Definitionsmenge Definitionsbereich Lösungsmenge Probe',
    'resolver ecuación exponencial aplicar logaritmos misma base igualar exponentes sustitución ecuación logarítmica dominio conjunto solución comprobar',
    'solving exponential equations taking logs same base comparing indices substitution logarithmic equation domain solution set check',
  ),
  merke: [
    { titel: t('Weg 1: gleiche Basis', 'Camino 1: la misma base', 'Method 1: same base'), text: [
      t(r`Steht links und rechts eine Potenz mit **derselben Basis**, müssen auch die Hochzahlen gleich sein:`, r`Si a la izquierda y a la derecha hay una potencia con **la misma base**, los exponentes también tienen que ser iguales:`, r`If there is a power with **the same base** on both sides, the indices must be equal too:`),
      r`$$2^{3x}=16=2^4$$`, r`$$3x=4\RA x=\frac43$$`,
    ] },
    { titel: t('Weg 2: logarithmieren', 'Camino 2: aplicar logaritmos', 'Method 2: take logs'), text: [
      t(r`Passt die Basis nicht, stelle die Potenz frei und nimm auf beiden Seiten $\lg$. Das dritte Logarithmengesetz holt $x$ nach unten:`, r`Si las bases no coinciden, aísla la potencia y aplica $\lg$ en los dos lados. La tercera ley de los logaritmos baja la $x$:`, r`If the bases do not match, isolate the power and take $\lg$ of both sides. The third law of logarithms brings $x$ down:`),
      r`$$a^x=b\RA x\mul\lg a=\lg b$$`, r`$$x=\frac{\lg b}{\lg a}$$`,
    ] },
    { titel: t('Weg 3: ersetzen', 'Camino 3: sustituir', 'Method 3: substitute'), text: [
      t(r`Kommen $2^x$ und $4^x$ vor, setze $u=2^x$. Dann ist $4^x=(2^x)^2=u^2$, und du hast eine quadratische Gleichung für $u$. Zum Schluss gehst du zu $x$ zurück. Dabei zählt nur $u>0$, denn eine Potenz mit positiver Basis ist nie negativ und nie null.`, r`Si aparecen $2^x$ y $4^x$, usa $u=2^x$. Entonces $4^x=(2^x)^2=u^2$, y queda una ecuación cuadrática para $u$. Al final vuelves a $x$. Solo cuenta $u>0$, porque una potencia de base positiva nunca es negativa ni cero.`, r`If $2^x$ and $4^x$ both appear, put $u=2^x$. Then $4^x=(2^x)^2=u^2$, and you have a quadratic equation in $u$. At the end you go back to $x$. Only $u>0$ counts, because a power of a positive base is never negative and never zero.`),
    ] },
    { titel: t('Wenn x im Logarithmus steht', 'Si la x está en el logaritmo', 'When x is inside the logarithm'), text: [
      t('**1. Definitionsbereich:** Alles, wovon du einen Logarithmus nimmst, muss positiv sein. **2.** Zu **einem** Logarithmus zusammenfassen. **3.** Als Potenz schreiben und lösen. **4.** Nur Zahlen aus dem Definitionsbereich behalten.', '**1. Dominio:** todo aquello a lo que se le aplica un logaritmo tiene que ser positivo. **2.** Reduce a **un** solo logaritmo. **3.** Escribe como potencia y resuelve. **4.** Quédate solo con los números del dominio.', '**1. Domain:** everything you take a logarithm of must be positive. **2.** Combine into **one** logarithm. **3.** Write it as a power and solve. **4.** Keep only the numbers that lie in the domain.'),
    ] },
  ],
  beispiel: {
    aufgabe: [t('Löse die Gleichung.', 'Resuelve la ecuación.', 'Solve the equation.'), r`$$\lg x+\lg(x-3)=1$$`],
    schritte: [
      s(t('Definitionsbereich', 'Dominio', 'Domain'), t(r`Es muss $x>0$ sein und auch $x-3>0$. Beides zusammen gilt nur für $x>3$.`, r`Tiene que ser $x>0$ y también $x-3>0$. Las dos cosas juntas solo se cumplen para $x>3$.`, r`We need $x>0$ and also $x-3>0$. Both together are only true for $x>3$.`)),
      s(t('Ein Logarithmus', 'Un solo logaritmo', 'One logarithm'), r`$$\lg(x\mul(x-3))=1$$`),
      s(t('Als Potenz schreiben', 'Escribir como potencia', 'Write as a power'), t(r`$\lg$ hat die Basis $10$:`, r`$\lg$ tiene base $10$:`, r`$\lg$ has base $10$:`), r`$$x\mul(x-3)=10^1$$`, r`$$x^2-3x-10=(x-5)(x+2)=0$$`),
      s(t('Mit dem Definitionsbereich vergleichen', 'Comparar con el dominio', 'Compare with the domain'), t(r`$x=5$ liegt im Definitionsbereich, $x=-2$ nicht. Probe: $\lg5+\lg2=\lg10=1$.`, r`$x=5$ está en el dominio; $x=-2$, no. Comprobación: $\lg5+\lg2=\lg10=1$.`, r`$x=5$ lies in the domain, $x=-2$ does not. Check: $\lg5+\lg2=\lg10=1$.`)),
    ],
    antwort: t(r`Die einzige Lösung ist $x=5$.`, r`La única solución es $x=5$.`, r`The only solution is $x=5$.`),
  },
  fehler: [
    { titel: t('Vorfaktor und Basis malnehmen', 'Multiplicar el factor y la base', 'Multiplying the factor and the base'), text: [t(r`$3\mal2^x$ ist nicht $6^x$. Probe mit $x=2$: $3\mal4=12$, aber $6^2=36$. Teile zuerst durch den Vorfaktor.`, r`$3\mal2^x$ no es $6^x$. Prueba con $x=2$: $3\mal4=12$, pero $6^2=36$. Primero divide entre el factor.`, r`$3\mal2^x$ is not $6^x$. Try $x=2$: $3\mal4=12$, but $6^2=36$. Divide by the factor first.`)] },
    { titel: t('Teilen und Abziehen verwechseln', 'Confundir dividir y restar', 'Mixing up dividing and subtracting'), text: [t(r`Aus $2^x=10$ folgt $x=\frac{\lg10}{\lg2}\approx3.32$. Das ist nicht dasselbe wie $\lg10-\lg2\approx0.70$.`, r`De $2^x=10$ resulta $x=\frac{\lg10}{\lg2}\approx3.32$. No es lo mismo que $\lg10-\lg2\approx0.70$.`, r`From $2^x=10$ you get $x=\frac{\lg10}{\lg2}\approx3.32$. That is not the same as $\lg10-\lg2\approx0.70$.`)] },
    { titel: t('Eine falsche Lösung behalten', 'Conservar una solución falsa', 'Keeping a false solution'), text: [t(r`Beim Zusammenfassen von Logarithmen kann der Definitionsbereich größer werden. $\lg(x\mul(x-3))$ gibt es auch für $x=-2$, $\lg x$ aber nicht. Schreib den Definitionsbereich deshalb **vor** dem Rechnen auf.`, r`Al reducir logaritmos, el dominio puede crecer. $\lg(x\mul(x-3))$ también existe para $x=-2$, pero $\lg x$ no. Por eso, anota el dominio **antes** de calcular.`, r`When you combine logarithms, the domain can get bigger. $\lg(x\mul(x-3))$ also exists for $x=-2$, but $\lg x$ does not. So write down the domain **before** you start.`)] },
  ],
  aufgaben: [
    { id: 'gleiche-basis', niveau: 1, punkte: 4, rechner: false,
      titel: t('Auf dieselbe Basis bringen', 'Llevar a la misma base', 'Getting the same base'),
      aufgabe: [t('Löse ohne Taschenrechner. Brüche sind erlaubt.', 'Resuelve sin calculadora. Puedes escribir fracciones.', 'Solve these without a calculator. Fractions are allowed.')],
      felder: [
        zahl(r`$2^{x+1}=32$`, 4, (m) => m.nullstellen((x) => 2 ** (x + 1) - 32)[0], { fallen: [[5, t(r`$32=2^5$ stimmt. Aber oben steht $x+1$, nicht $x$.`, r`$32=2^5$ es correcto. Pero arriba dice $x+1$, no $x$.`, r`$32=2^5$ is correct. But the index is $x+1$, not $x$.`), (m) => m.nullstellen((x) => 2 ** x - 32)[0]]] }),
        zahl(r`$9^x=27$`, 1.5, (m) => m.nullstellen((x) => 9 ** x - 27)[0], { zeige: r`\frac32`, fallen: [[3, t(r`$27$ ist $3^3$, aber die Basis links ist $9$. Schreibe auch $9$ als Potenz von $3$.`, r`$27$ es $3^3$, pero la base de la izquierda es $9$. Escribe también $9$ como potencia de $3$.`, r`$27$ is $3^3$, but the base on the left is $9$. Write $9$ as a power of $3$ too.`), () => 27 / 9]] }),
        zahl(r`$5^{2x}=\frac{1}{25}$`, -1, (m) => m.nullstellen((x) => 5 ** (2 * x) - 1 / 25)[0], { fallen: [[1, t(r`$\frac{1}{25}$ ist $5^{-2}$. Das Minus fehlt.`, r`$\frac{1}{25}$ es $5^{-2}$. Falta el menos.`, r`$\frac{1}{25}$ is $5^{-2}$. The minus is missing.`), () => 2 / 2], [-2, t(r`$-2$ ist die ganze Hochzahl $2x$. Teile noch durch $2$.`, r`$-2$ es todo el exponente $2x$. Falta dividir entre $2$.`, r`$-2$ is the whole index $2x$. You still need to divide by $2$.`), () => -2]] }),
      ],
      tipp: t(r`Schreibe beide Seiten als Potenz von $2$, von $3$ oder von $5$. Vergleiche dann nur noch die Hochzahlen.`, r`Escribe los dos lados como potencias de $2$, de $3$ o de $5$. Después compara solo los exponentes.`, r`Write both sides as powers of $2$, of $3$ or of $5$. Then just compare the indices.`),
      schritte: [
        s(t('Basis 2', 'Base 2', 'Base 2'), r`$$2^{x+1}=2^5$$`, r`$$x+1=5\RA x=4$$`),
        s(t('Basis 3', 'Base 3', 'Base 3'), r`$$3^{2x}=3^3$$`, r`$$2x=3\RA x=\frac32$$`),
        s(t('Basis 5', 'Base 5', 'Base 5'), r`$$5^{2x}=5^{-2}$$`, r`$$2x=-2\RA x=-1$$`),
      ] },
    { id: 'logarithmieren', niveau: 1, punkte: 4, rechner: true,
      titel: t('Das x nach unten holen', 'Bajar la x', 'Bringing x down'),
      aufgabe: [t('Löse die Gleichungen. Runde auf zwei Nachkommastellen.', 'Resuelve las ecuaciones. Redondea a dos decimales.', 'Solve the equations. Round to two decimal places.')],
      felder: [
        zahl(r`$3^x=20$`, 2.73, (m) => m.nullstellen((x) => 3 ** x - 20)[0], { tol: 0.006, fallen: [[6.67, t('Nicht teilen. Du suchst die Hochzahl.', 'No dividas. Buscas el exponente.', 'Do not divide. You are looking for the index.'), () => 20 / 3], [0.82, t(r`Teile die Logarithmen, statt sie abzuziehen.`, r`Divide los logaritmos en vez de restarlos.`, r`Divide the logarithms instead of subtracting them.`), () => Math.log10(20) - Math.log10(3)]] }),
        zahl(r`$4\mal1.5^x=50$`, 6.23, (m) => m.nullstellen((x) => 4 * 1.5 ** x - 50)[0], { tol: 0.006, fallen: [[2.18, t(r`$4\mal1.5^x$ ist nicht $6^x$. Teile zuerst durch $4$.`, r`$4\mal1.5^x$ no es $6^x$. Primero divide entre $4$.`, r`$4\mal1.5^x$ is not $6^x$. Divide by $4$ first.`), (m) => m.nullstellen((x) => 6 ** x - 50)[0]], [9.65, t(r`Du hast die $4$ vergessen.`, r`Olvidaste el $4$.`, r`You forgot the $4$.`), (m) => m.nullstellen((x) => 1.5 ** x - 50)[0]]] }),
        zahl(r`$0.8^x=0.1$`, 10.32, (m) => m.nullstellen((x) => 0.8 ** x - 0.1, -20, 20)[0], { tol: 0.006, fallen: [[-10.32, t('Beide Logarithmen sind negativ. Minus durch Minus ist Plus.', 'Los dos logaritmos son negativos. Menos entre menos da más.', 'Both logarithms are negative. Minus divided by minus is plus.'), (m) => -m.nullstellen((x) => 0.8 ** x - 0.1, -20, 20)[0]]] }),
      ],
      tipp: t(r`Zuerst muss die Potenz allein stehen. Dann ist $x$ der Logarithmus der rechten Seite geteilt durch den Logarithmus der Basis.`, r`Primero la potencia tiene que quedar sola. Entonces $x$ es el logaritmo del lado derecho dividido entre el logaritmo de la base.`, r`First the power must stand alone. Then $x$ is the logarithm of the right side divided by the logarithm of the base.`),
      schritte: [
        s(r`$3^x=20$`, r`$$x=\frac{\lg20}{\lg3}\approx2.73$$`),
        s(r`$4\mal1.5^x=50$`, t(r`Zuerst durch $4$ teilen:`, r`Primero divide entre $4$:`, r`Divide by $4$ first:`), r`$$1.5^x=12.5$$`, r`$$x=\frac{\lg12.5}{\lg1.5}\approx6.23$$`),
        s(r`$0.8^x=0.1$`, r`$$x=\frac{\lg0.1}{\lg0.8}\approx10.32$$`, t(r`Kontrolle: $0.8^{10}\approx0.107$. Das liegt knapp über $0.1$.`, r`Control: $0.8^{10}\approx0.107$. Queda apenas por encima de $0.1$.`, r`Check: $0.8^{10}\approx0.107$. That is just above $0.1$.`)),
      ] },
    { id: 'x-im-logarithmus', niveau: 2, punkte: 4, rechner: false,
      titel: t('Das x steckt im Logarithmus', 'La x está dentro del logaritmo', 'x is inside the logarithm'),
      aufgabe: [t('Löse die Gleichungen. Gib alle Lösungen an.', 'Resuelve las ecuaciones. Da todas las soluciones.', 'Solve the equations. Give all solutions.')],
      felder: [
        zahl(r`$\log_2(x-3)=4$`, 19, (m) => m.nullstellen((x) => Math.log2(x - 3) - 4, 3.001, 100)[0], { fallen: [[11, t(r`$2^4$ ist $16$, nicht $8$.`, r`$2^4$ es $16$, no $8$.`, r`$2^4$ is $16$, not $8$.`), () => 2 * 4 + 3], [13, t(r`Auf beiden Seiten $3$ **addieren**: $x=16+3$.`, r`Hay que **sumar** $3$ en los dos lados: $x=16+3$.`, r`**Add** $3$ to both sides: $x=16+3$.`), () => 16 - 3]] }),
        zahl(r`$\lg x+\lg4=2$`, 25, (m) => m.nullstellen((x) => Math.log10(x) + Math.log10(4) - 2, 0.001, 200)[0], { fallen: [[96, t(r`Aus Plus wird Mal: $\lg(4x)$, nicht $\lg(x+4)$.`, r`Más se vuelve por: $\lg(4x)$, no $\lg(x+4)$.`, r`Plus becomes times: $\lg(4x)$, not $\lg(x+4)$.`), () => 100 - 4]] }),
        menge(r`$\log_3(x^2)=4$`, [-9, 9], (m) => m.nullstellen((x) => Math.log(x * x) / Math.log(3) - 4, -50, 50)),
      ],
      tipp: t(r`Schreibe die Gleichung als Potenz: $\log_a b=c$ heißt $a^c=b$. In der dritten Gleichung darf $x$ auch negativ sein.`, r`Escribe la ecuación como potencia: $\log_a b=c$ significa $a^c=b$. En la tercera ecuación, $x$ también puede ser negativo.`, r`Write the equation as a power: $\log_a b=c$ means $a^c=b$. In the third equation, $x$ may be negative too.`),
      schritte: [
        s(t('Als Potenz', 'Como potencia', 'As a power'), r`$$x-3=2^4=16$$`, r`$$x-3=16\RA x=19$$`),
        s(t('Erst zusammenfassen', 'Primero reducir', 'Combine first'), r`$$\lg(4x)=2$$`, r`$$4x=100\RA x=25$$`),
        s(t('Ein Quadrat im Logarithmus', 'Un cuadrado en el logaritmo', 'A square inside the logarithm'), r`$$x^2=3^4=81$$`, r`$$x_1=-9\qquad x_2=9$$`, t(r`Beide Zahlen sind erlaubt, denn $x^2$ ist in beiden Fällen positiv.`, r`Los dos números valen, porque $x^2$ es positivo en ambos casos.`, r`Both numbers are allowed, because $x^2$ is positive in both cases.`)),
      ] },
    { id: 'ein-oder-zwei-logarithmen', niveau: 2, punkte: 5, rechner: false,
      titel: t('Fast dieselbe Gleichung', 'Casi la misma ecuación', 'Almost the same equation'),
      aufgabe: [t('Die beiden Gleichungen sehen fast gleich aus. Sie haben aber nicht dieselben Lösungen.', 'Las dos ecuaciones se parecen mucho. Pero no tienen las mismas soluciones.', 'The two equations look almost the same. But they do not have the same solutions.'), t('Gleichung A:', 'Ecuación A:', 'Equation A:'), r`$$\log_2((x+2)(x-5))=3$$`, t('Gleichung B:', 'Ecuación B:', 'Equation B:'), r`$$\log_2(x+2)+\log_2(x-5)=3$$`],
      felder: [
        menge(t('Lösungen von A', 'Soluciones de A', 'Solutions of A'), [-3, 6], (m) => m.nullstellen((x) => (x + 2) * (x - 5) - 2 ** 3), { fehlt: [[-3, t(r`Für $x=-3$ sind beide Klammern negativ. Ihr Produkt ist positiv, und davon gibt es den Logarithmus.`, r`Para $x=-3$ los dos paréntesis son negativos. Su producto es positivo, y de ese número sí existe el logaritmo.`, r`For $x=-3$ both brackets are negative. Their product is positive, and that number does have a logarithm.`)]] }),
        zahl(t('Lösung von B', 'Solución de B', 'Solution of B'), 6, (m) => m.nullstellen((x) => Math.log2(x + 2) + Math.log2(x - 5) - 3, 5.0001, 100)[0], { fallen: [[-3, t(r`Setze $-3$ in die einzelnen Logarithmen von B ein. Gibt es sie?`, r`Sustituye $-3$ en cada logaritmo de B. ¿Existen?`, r`Put $-3$ into the separate logarithms in B. Do they exist?`), (m) => m.nullstellen((x) => (x + 2) * (x - 5) - 8)[0]], [5.5, t(r`Aus Plus wird Mal: $(x+2)\mul(x-5)$, nicht $(x+2)+(x-5)$.`, r`Más se vuelve por: $(x+2)\mul(x-5)$, no $(x+2)+(x-5)$.`, r`Plus becomes times: $(x+2)\mul(x-5)$, not $(x+2)+(x-5)$.`), (m) => m.nullstellen((x) => x + 2 + (x - 5) - 8)[0]]] }),
        wahl(t(r`Warum löst $x=-3$ nur eine der beiden Gleichungen?`, r`¿Por qué $x=-3$ resuelve solo una de las dos ecuaciones?`, r`Why does $x=-3$ solve only one of the two equations?`), [t(r`Eine Lösung darf nie negativ sein.`, r`Una solución nunca puede ser negativa.`, r`A solution can never be negative.`), t(r`In B stünde der Logarithmus einer negativen Zahl.`, r`En B aparecería el logaritmo de un número negativo.`, r`B would contain the logarithm of a negative number.`), t(r`$-3$ löst die quadratische Gleichung nicht.`, r`$-3$ no resuelve la ecuación cuadrática.`, r`$-3$ does not solve the quadratic equation.`)], 1, 'begriff', { warum: [t(r`$x$ darf negativ sein. Nur das, wovon du den Logarithmus nimmst, muss positiv sein.`, r`$x$ puede ser negativo. Solo tiene que ser positivo el número del que tomas el logaritmo.`, r`$x$ may be negative. Only the number you take the logarithm of must be positive.`), null, t(r`Doch: $(-3+2)\mul(-3-5)=8$.`, r`Sí la resuelve: $(-3+2)\mul(-3-5)=8$.`, r`It does: $(-3+2)\mul(-3-5)=8$.`)] }),
      ],
      tipp: t(r`Beide Male kommst du auf dieselbe quadratische Gleichung. Setze ihre Lösungen danach in A und in B ein.`, r`En los dos casos llegas a la misma ecuación cuadrática. Después sustituye sus soluciones en A y en B.`, r`Both times you get the same quadratic equation. Then put its solutions into A and into B.`),
      schritte: [
        s(t('Als Potenz schreiben', 'Escribir como potencia', 'Write as a power'), t(r`Mit dem ersten Gesetz wird aus der linken Seite von B die linke Seite von A. Beide Male folgt:`, r`Con la primera ley, el lado izquierdo de B se convierte en el de A. En los dos casos se obtiene:`, r`The first law turns the left side of B into the left side of A. Both times you get:`), r`$$(x+2)(x-5)=2^3$$`, r`$$x^2-3x-10=8$$`),
        s(t('Lösen', 'Resolver', 'Solve'), r`$$\begin{aligned}x^2-3x-18&=(x-6)(x+3)\\&=0\end{aligned}$$`, t(r`Kandidaten sind $x=6$ und $x=-3$.`, r`Los candidatos son $x=6$ y $x=-3$.`, r`The candidates are $x=6$ and $x=-3$.`)),
        s(t('Probe mit 6', 'Comprobación con 6', 'Check with 6'), r`$$\log_2(8\mal1)=3$$`, r`$$\log_2 8+\log_2 1=3+0=3$$`, t(r`Die $6$ löst beide Gleichungen.`, r`El $6$ resuelve las dos ecuaciones.`, r`The $6$ solves both equations.`)),
        s(t('Probe mit −3', 'Comprobación con −3', 'Check with −3'), r`$$\log_2((-1)\mal(-8))=\log_2 8=3$$`, t(r`A stimmt. In B müsstest du $\log_2(-1)$ und $\log_2(-8)$ berechnen. Beides gibt es nicht. Also hat B nur die Lösung $6$.`, r`A se cumple. En B tendrías que calcular $\log_2(-1)$ y $\log_2(-8)$. Ninguno de los dos existe. Entonces B solo tiene la solución $6$.`, r`A is true. In B you would have to work out $\log_2(-1)$ and $\log_2(-8)$. Neither exists. So B only has the solution $6$.`)),
      ] },
    { id: 'briefe-und-pakete', niveau: 3, punkte: 5, rechner: true,
      titel: t('Wann überholen die Pakete die Briefe?', '¿Cuándo superan los paquetes a las cartas?', 'When do parcels overtake letters?'),
      aufgabe: [t(r`Eine kleine Poststelle bearbeitet am Tag $900$ Briefe und $200$ Pakete. Jedes Jahr werden es $\pz{10}$ weniger Briefe und $\pz{25}$ mehr Pakete. $t$ ist die Zeit in Jahren.`, r`Una pequeña oficina de correos procesa al día $900$ cartas y $200$ paquetes. Cada año hay un $\pz{10}$ menos de cartas y un $\pz{25}$ más de paquetes. $t$ es el tiempo en años.`, r`A small post office handles $900$ letters and $200$ parcels a day. Every year there are $\pz{10}$ fewer letters and $\pz{25}$ more parcels. $t$ is the time in years.`)],
      felder: [
        zahl(t('Wachstumsfaktor der Pakete', 'Factor de crecimiento de los paquetes', 'Growth factor for the parcels'), 1.25, () => 1 + 25 / 100, { fallen: [[0.25, t(r`Das ist nur der Zuwachs. Die alten $\pz{100}$ bleiben ja.`, r`Eso es solo el aumento. El $\pz{100}$ anterior se mantiene.`, r`That is only the increase. The original $\pz{100}$ is still there.`), () => 25 / 100]] }),
        zahl(t(r`Nach wie vielen Jahren sind es gleich viele? Runde auf eine Nachkommastelle.`, r`¿Después de cuántos años hay la misma cantidad? Redondea a un decimal.`, r`After how many years are there equally many? Round to one decimal place.`), 4.6, (m) => m.nullstellen((x) => 900 * 0.9 ** x - 200 * 1.25 ** x, 0, 50)[0], { tol: 0.06, fallen: [[5, t('Du hast mit gleich bleibender Zu- und Abnahme gerechnet. Der Prozentsatz bezieht sich aber jedes Jahr auf den neuen Wert.', 'Calculaste con un aumento y una disminución siempre iguales. Pero el porcentaje se aplica cada año al valor nuevo.', 'You used the same increase and decrease every year. But the percentage applies to the new value each year.'), () => (900 - 200) / (0.1 * 900 + 0.25 * 200)]] }),
        zahl(t('Wie viele Briefe am Tag sind es dann? Runde auf Hunderter.', '¿Cuántas cartas al día hay entonces? Redondea a centenas.', 'How many letters a day are there then? Round to the nearest hundred.'), 600, (m) => 900 * 0.9 ** m.nullstellen((x) => 900 * 0.9 ** x - 200 * 1.25 ** x, 0, 50)[0], { tol: 46 }),
      ],
      tipp: t(r`Setze beide Terme gleich. Bringe dann alle Zahlen ohne $t$ auf eine Seite und beide Potenzen auf die andere.`, r`Iguala las dos expresiones. Luego pasa los números sin $t$ a un lado y las dos potencias al otro.`, r`Set the two expressions equal. Then move all numbers without $t$ to one side and both powers to the other.`),
      schritte: [
        s(t('Faktoren', 'Factores', 'Factors'), t(r`Briefe: $1-0.1=0.9$. Pakete: $1+0.25=1.25$.`, r`Cartas: $1-0.1=0.9$. Paquetes: $1+0.25=1.25$.`, r`Letters: $1-0.1=0.9$. Parcels: $1+0.25=1.25$.`)),
        s(t('Gleichsetzen und ordnen', 'Igualar y ordenar', 'Set equal and rearrange'), r`$$900\mal0.9^t=200\mal1.25^t$$`, r`$$\frac{900}{200}=\frac{1.25^t}{0.9^t}$$`),
        s(t('Potenzen zusammenfassen', 'Juntar las potencias', 'Combine the powers'), r`$$4.5=\left(\frac{1.25}{0.9}\right)^t$$`),
        s(t('Logarithmieren', 'Aplicar logaritmos', 'Take logs'), r`$$t=\frac{\lg4.5}{\lg1.25-\lg0.9}\approx4.58$$`, t(r`Unten steht $\lg\frac{1.25}{0.9}$, mit dem zweiten Gesetz als Differenz geschrieben. Gerundet sind es $4.6$ Jahre.`, r`Abajo está $\lg\frac{1.25}{0.9}$, escrito como diferencia con la segunda ley. Redondeado, son $4.6$ años.`, r`The bottom is $\lg\frac{1.25}{0.9}$, written as a difference using the second law. Rounded, that is $4.6$ years.`)),
        s(t('Anzahl', 'Cantidad', 'Number'), r`$$900\mal0.9^{4.58}\approx555$$`, t(r`Es sind dann rund $600$ Briefe und genauso viele Pakete am Tag.`, r`Entonces hay unas $600$ cartas al día y la misma cantidad de paquetes.`, r`There are then about $600$ letters a day and just as many parcels.`)),
      ] },
    { id: 'verstecktes-quadrat', niveau: 3, punkte: 5, rechner: false,
      titel: t('Ein verstecktes Quadrat', 'Un cuadrado escondido', 'A hidden square'),
      aufgabe: [r`$$4^x-9\mal2^x+8=0$$`, t(r`Setze $u=2^x$.`, r`Usa $u=2^x$.`, r`Put $u=2^x$.`)],
      felder: [
        menge(t(r`Lösungen für $u$`, r`Soluciones para $u$`, r`Solutions for $u$`), [1, 8], (m) => m.nullstellen((u) => u * u - 9 * u + 8)),
        menge(t(r`Lösungen für $x$`, r`Soluciones para $x$`, r`Solutions for $x$`), [0, 3], (m) => m.nullstellen((x) => 4 ** x - 9 * 2 ** x + 8, -10, 10)),
        zahl(t(r`Wie viele Lösungen $x$ hat $4^x-2^x-6=0$?`, r`¿Cuántas soluciones $x$ tiene $4^x-2^x-6=0$?`, r`How many solutions $x$ does $4^x-2^x-6=0$ have?`), 1, (m) => m.nullstellen((x) => 4 ** x - 2 ** x - 6, -10, 10).length, { fallen: [[2, t(r`Für $u$ findest du $3$ und $-2$. Kann $2^x=-2$ sein?`, r`Para $u$ obtienes $3$ y $-2$. ¿Puede ser $2^x=-2$?`, r`For $u$ you find $3$ and $-2$. Can $2^x=-2$ be true?`), (m) => m.nullstellen((u) => u * u - u - 6).length]] }),
      ],
      tipp: t(r`$4^x$ ist $(2^2)^x=(2^x)^2$.`, r`$4^x$ es $(2^2)^x=(2^x)^2$.`, r`$4^x$ is $(2^2)^x=(2^x)^2$.`),
      schritte: [
        s(t('Ersetzen', 'Sustituir', 'Substitute'), r`$$u^2-9u+8=(u-1)(u-8)=0$$`, r`$$u_1=1\qquad u_2=8$$`),
        s(t('Zurück zu x', 'Volver a x', 'Back to x'), t(r`$2^x=1$ gilt für $x=0$, und $2^x=8$ gilt für $x=3$.`, r`$2^x=1$ se cumple para $x=0$, y $2^x=8$ se cumple para $x=3$.`, r`$2^x=1$ is true for $x=0$, and $2^x=8$ is true for $x=3$.`)),
        s(t('Die andere Gleichung', 'La otra ecuación', 'The other equation'), r`$$u^2-u-6=(u-3)(u+2)=0$$`, t(r`$u=-2$ fällt weg, denn $2^x$ ist immer positiv. Es bleibt $2^x=3$, also genau $1$ Lösung.`, r`$u=-2$ se descarta, porque $2^x$ siempre es positivo. Queda $2^x=3$, es decir, exactamente $1$ solución.`, r`$u=-2$ drops out because $2^x$ is always positive. That leaves $2^x=3$, so exactly $1$ solution.`)),
      ] },
  ],
};
