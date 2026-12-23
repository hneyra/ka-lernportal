import { t, r, s, zahl, menge, wahl } from '../../../helfer.mjs';

const nur = (l) => (l.filter(Boolean).length === 1 ? l.indexOf(true) : -1);
/** Verhalten an einer Stelle: ['links', 'rechts'] als Zahl oder ±∞ */
const beide = (m, f, a) => [m.seitlich(f, a, -1), m.seitlich(f, a, 1)];
// Beispiel und Aufgaben
const f0 = (x) => (x * x - 4 * x + 3) / (x * x - x - 6);
const f1 = (x) => (x * x + x - 2) / (x * x - 4 * x + 3);
const f2 = (x) => (x - 5) / (x + 1) ** 2;
const f3 = (x) => (3 * x + 3) / (x - 2);
const f4 = (x) => (2 * x * x + x + 1) / (x * x + 3);
const f5 = (x) => (x * x) / (x + 2);
const D = (x) => (0.05 * x * x + 8 * x + 245) / x;
/** Fällt f auf jedem dieser Stücke durchgehend? Verglichen werden alle Paare benachbarter Stellen, auch über eine Lücke hinweg. */
const faellt = (f, stuecke) => stuecke.every(([a, b]) => { const w = Array.from({ length: 200 }, (_, i) => f(a + ((b - a) * (i + 0.37)) / 200)); return w.slice(1).every((y, i) => y < w[i]); });

export default {
  id: 'gebrochenrationale-funktionen', reihe: 10, bereich: 'ableitungen', farbe: 'violett', vorher: ['klasse-11/unendlich', 'klasse-11/gleichungen', 'klasse-11/ableitungsregeln', 'klasse-11/monotonie'],
  slug: t('gebrochenrationale-funktionen', 'funciones-racionales', 'rational-functions'),
  titel: t('Gebrochenrationale Funktionen', 'Funciones racionales', 'Rational functions'),
  kurz: t(
    'Definitionslücken, Polstellen, Asymptoten und die Quotientenregel: So untersuchst du Brüche aus zwei Polynomen.',
    'Valores excluidos, polos, asíntotas y la regla del cociente: así se estudian las fracciones de dos polinomios.',
    'Excluded values, poles, asymptotes and the quotient rule: how to investigate a fraction made of two polynomials.',
  ),
  suche: t(
    'Definitionsmenge Definitionslücke hebbar Loch Pol Polstelle Vorzeichenwechsel senkrechte waagerechte schiefe Asymptote Quotientenregel Bruch Nenner Zähler Monotonie Stückkosten',
    'dominio valor excluido discontinuidad evitable hueco polo cambio de signo asíntota vertical horizontal oblicua regla del cociente fracción denominador numerador monotonía costo medio',
    'domain excluded value removable discontinuity hole pole sign change vertical horizontal oblique asymptote quotient rule fraction denominator numerator increasing decreasing average cost',
  ),
  merke: [
    { titel: t('Definitionslücken', 'Valores excluidos', 'Excluded values'), text: [t('Durch null darf man nicht teilen. Suche deshalb zuerst alle Nullstellen des Nenners. Sie gehören nicht zur Definitionsmenge, auch wenn sich später etwas kürzen lässt.', 'No se puede dividir entre cero. Por eso, busca primero todos los ceros del denominador. No pertenecen al dominio, aunque después se pueda simplificar algo.', 'You cannot divide by zero. So first find all the zeros of the denominator. They do not belong to the domain, even if something cancels later.')] },
    { titel: t('Pol oder Loch?', '¿Polo o hueco?', 'Pole or hole?'), text: [
      t('Zerlege Zähler und Nenner in Faktoren und kürze. Was wird aus dem Nenner an der Lücke?', 'Factoriza el numerador y el denominador y simplifica. ¿Qué pasa con el denominador en el valor excluido?', 'Factorise numerator and denominator, then cancel. What happens to the denominator at the excluded value?'),
      t('**Nicht mehr null:** Der Graph hat dort nur ein Loch. Die Lücke heißt hebbar.', '**Ya no es cero:** la gráfica solo tiene un hueco ahí. La discontinuidad se llama evitable.', '**No longer zero:** the graph only has a hole there. The discontinuity is called removable.'),
      t('**Immer noch null:** Dort ist ein Pol mit einer senkrechten Asymptote. Steht der Faktor mit ungerader Hochzahl im gekürzten Nenner, wechselt das Vorzeichen. Bei gerader Hochzahl wechselt es nicht.', '**Sigue siendo cero:** ahí hay un polo con una asíntota vertical. Si el factor tiene exponente impar en el denominador simplificado, el signo cambia. Si el exponente es par, no cambia.', '**Still zero:** there is a pole with a vertical asymptote. If the factor has an odd power in the simplified denominator, the sign changes. If the power is even, it does not.'),
    ] },
    { titel: t('Asymptoten für große x', 'Asíntotas para x grande', 'Asymptotes for large x'), text: [
      t(r`Zählergrad kleiner als Nennergrad: $y=0$.`, r`Grado del numerador menor que el del denominador: $y=0$.`, r`Degree of numerator less than degree of denominator: $y=0$.`),
      t('Grade gleich: Teile die beiden vordersten Koeffizienten.', 'Grados iguales: divide los dos coeficientes principales.', 'Degrees equal: divide the two leading coefficients.'),
      t('Zählergrad um eins größer: Es gibt eine schiefe Asymptote.', 'Grado del numerador mayor en uno: hay una asíntota oblicua.', 'Degree of numerator greater by one: there is an oblique asymptote.'),
    ] },
    { titel: t('Quotientenregel', 'Regla del cociente', 'Quotient rule'), text: [
      t(r`Für $f=\frac uv$ mit $v(x)\ne0$ gilt:`, r`Para $f=\frac uv$ con $v(x)\ne0$:`, r`For $f=\frac uv$ with $v(x)\ne0$:`),
      r`$$f'=\frac{u'\mul v-u\mul v'}{v^2}$$`,
      t(r`Der Nenner $v^2$ ist positiv. Über das Vorzeichen von $f'$ entscheidet also allein der Zähler.`, r`El denominador $v^2$ es positivo. Por tanto, el signo de $f'$ depende solo del numerador.`, r`The denominator $v^2$ is positive. So the sign of $f'$ depends only on the numerator.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t('Untersuche die Lücken, die Asymptoten und die Monotonie von', 'Estudia los valores excluidos, las asíntotas y la monotonía de', 'Investigate the excluded values, the asymptotes and where the function increases or decreases:'), r`$$f(x)=\frac{x^2-4x+3}{x^2-x-6}$$`],
    schritte: [
      s(t('In Faktoren zerlegen', 'Factorizar', 'Factorise'), r`$$f(x)=\frac{(x-3)\mul(x-1)}{(x-3)\mul(x+2)}$$`, t(r`Der Nenner ist null für $x=3$ und $x=-2$. Beide Zahlen gehören nicht zur Definitionsmenge.`, r`El denominador es cero para $x=3$ y $x=-2$. Los dos números quedan fuera del dominio.`, r`The denominator is zero for $x=3$ and $x=-2$. Neither number belongs to the domain.`)),
      s(t('Kürzen und unterscheiden', 'Simplificar y distinguir', 'Cancel and tell them apart'), t(r`Für $x\ne3$ ist`, r`Para $x\ne3$:`, r`For $x\ne3$:`), r`$$f(x)=\frac{x-1}{x+2}$$`,
        t(r`Bei $x=3$ ist der neue Nenner nicht null: Loch in der Höhe $\frac25=0.4$. Bei $x=-2$ ist er weiter null: Pol.`, r`En $x=3$ el nuevo denominador no es cero: hueco a la altura $\frac25=0.4$. En $x=-2$ sigue siendo cero: polo.`, r`At $x=3$ the new denominator is not zero: a hole at height $\frac25=0.4$. At $x=-2$ it is still zero: a pole.`)),
      s(t('Verhalten am Pol', 'Comportamiento en el polo', 'Behaviour at the pole'), t(r`$-2^-$ heißt: von links an $-2$ heran, $-2^+$ heißt: von rechts.`, r`$-2^-$ significa acercarse a $-2$ por la izquierda; $-2^+$, por la derecha.`, r`$-2^-$ means approaching $-2$ from the left, $-2^+$ means from the right.`), r`$$\lim_{x\to-2^-}f(x)=\infty$$`, r`$$\lim_{x\to-2^+}f(x)=-\infty$$`),
      s(t('Asymptoten', 'Asíntotas', 'Asymptotes'), t(r`Senkrecht: $x=-2$. Waagerecht: Die Grade sind gleich, die vordersten Koeffizienten sind beide $1$, also $y=1$.`, r`Vertical: $x=-2$. Horizontal: los grados son iguales y los dos coeficientes principales son $1$, así que $y=1$.`, r`Vertical: $x=-2$. Horizontal: the degrees are equal and both leading coefficients are $1$, so $y=1$.`)),
      s(t('Monotonie', 'Monotonía', 'Increasing or decreasing'), r`$$\begin{aligned}f'(x)&=\frac{1\mul(x+2)-(x-1)\mal1}{(x+2)^2}\\&=\frac{3}{(x+2)^2}\end{aligned}$$`, t(r`$f'(x)$ ist überall positiv. Links und rechts vom Pol steigt der Graph, aber jeweils nur auf seinem Stück.`, r`$f'(x)$ es positiva en todo el dominio. La gráfica sube a la izquierda y a la derecha del polo, pero cada tramo por separado.`, r`$f'(x)$ is positive everywhere in the domain. The graph rises to the left and to the right of the pole, but each piece on its own.`)),
    ],
    bild: {
      plot: { x: [-7, 5], y: [-4, 6], linien: [-2], kurven: [{ f: (x) => (x - 1) / (x + 2), von: -7, bis: -2.02, n: 'f', nx: -4.3, ny: -22 }, { f: (x) => (x - 1) / (x + 2), von: -1.98, bis: 5 }, { f: () => 1, stil: 'hilf' }], punkte: [{ x: 3, y: 0.4 }] },
      alt: t('Graph von f mit zwei Ästen, gestrichelter senkrechter Asymptote bei −2, gestrichelter waagerechter Asymptote y = 1 und einem Loch bei x = 3', 'Gráfica de f con dos ramas, asíntota vertical discontinua en −2, asíntota horizontal discontinua y = 1 y un hueco en x = 3', 'Graph of f with two branches, a dashed vertical asymptote at −2, a dashed horizontal asymptote y = 1 and a hole at x = 3'),
    },
    antwort: t(r`Loch bei $x=3$, Pol mit Vorzeichenwechsel bei $x=-2$, Asymptoten $x=-2$ und $y=1$. $f$ steigt auf beiden Stücken.`, r`Hueco en $x=3$, polo con cambio de signo en $x=-2$, asíntotas $x=-2$ e $y=1$. $f$ crece en los dos tramos.`, r`Hole at $x=3$, pole with a sign change at $x=-2$, asymptotes $x=-2$ and $y=1$. $f$ increases on both pieces.`),
  },
  fehler: [
    { titel: t('Lücke weggekürzt', 'El hueco desaparece al simplificar', 'Cancelling the hole away'), text: [t('Nach dem Kürzen sieht man die Lücke nicht mehr. Sie ist trotzdem da. Bestimme die Definitionsmenge immer am ursprünglichen Bruch.', 'Después de simplificar ya no se ve el valor excluido, pero sigue ahí. Halla siempre el dominio con la fracción original.', 'After cancelling you no longer see the excluded value, but it is still there. Always find the domain from the original fraction.')] },
    { titel: t('„Asymptoten werden nie berührt“', '«Una asíntota nunca se toca»', '“A graph never touches an asymptote”'), text: [t('Das gilt nur für senkrechte Asymptoten. Eine waagerechte oder schiefe Asymptote beschreibt nur das Verhalten weit außen. In der Mitte darf der Graph sie schneiden.', 'Eso solo vale para las asíntotas verticales. Una asíntota horizontal u oblicua solo describe lo que pasa muy lejos. En la zona central, la gráfica puede cortarla.', 'That is only true for vertical asymptotes. A horizontal or oblique asymptote only describes what happens far out. In the middle the graph may cross it.')] },
    { titel: t('Über den Pol hinweg geschlossen', 'Sacar conclusiones a través del polo', 'Drawing conclusions across a pole'), text: [t(r`Aus $f'(x)>0$ links und rechts eines Pols folgt nicht, dass $f$ insgesamt steigt. Gib für jedes Intervall einzeln an, was dort gilt.`, r`Que $f'(x)>0$ a la izquierda y a la derecha de un polo no significa que $f$ crezca en conjunto. Indica qué pasa en cada intervalo por separado.`, r`$f'(x)>0$ to the left and to the right of a pole does not mean that $f$ increases overall. Say for each interval separately what is true there.`)] },
  ],
  aufgaben: [
    { id: 'pol-oder-loch', niveau: 1, punkte: 4, rechner: false,
      titel: t('Pol oder Loch?', '¿Polo o hueco?', 'Pole or hole?'),
      aufgabe: [t('Zwei Zahlen darf man hier nicht einsetzen.', 'Aquí hay dos números que no se pueden sustituir.', 'There are two numbers you cannot substitute here.'), r`$$f(x)=\frac{x^2+x-2}{x^2-4x+3}$$`],
      felder: [
        menge(t('Definitionslücken', 'Valores excluidos', 'Excluded values'), [1, 3], (m) => m.nullstellen((x) => x * x - 4 * x + 3)),
        wahl(t(r`Was passiert bei $x=1$?`, r`¿Qué pasa en $x=1$?`, r`What happens at $x=1$?`), [t('Der Graph hat dort einen Pol.', 'La gráfica tiene ahí un polo.', 'The graph has a pole there.'), t('Der Graph hat dort ein Loch.', 'La gráfica tiene ahí un hueco.', 'The graph has a hole there.'), t('Der Graph schneidet dort die x-Achse.', 'La gráfica corta ahí el eje x.', 'The graph crosses the x-axis there.')], 1, (m) => { const [l, q] = beide(m, f1, 1); return !Number.isFinite(l) ? 0 : l === q && l !== 0 ? 1 : 2; }, { warum: [
          t(r`Der Faktor $(x-1)$ steht auch im Zähler und kürzt sich ganz weg.`, r`El factor $(x-1)$ también está en el numerador y se cancela por completo.`, r`The factor $(x-1)$ is also in the numerator and cancels completely.`),
          null,
          t(r`Der Zähler ist dort null, der Nenner aber auch. $f(1)$ gibt es nicht.`, r`El numerador es cero ahí, pero el denominador también. $f(1)$ no existe.`, r`The numerator is zero there, but so is the denominator. $f(1)$ does not exist.`)] }),
        zahl(t('In welcher Höhe liegt das Loch?', '¿A qué altura está el hueco?', 'At what height is the hole?'), -1.5, (m) => m.seitlich(f1, 1, 1), { fallen: [
          [1.5, t(r`Achte auf das Vorzeichen im Nenner: $1-3=-2$.`, r`Cuidado con el signo del denominador: $1-3=-2$.`, r`Watch the sign in the denominator: $1-3=-2$.`), () => 3 / 2]] }),
      ],
      tipp: t(r`Der Zähler ist $(x-1)\mul(x+2)$.`, r`El numerador es $(x-1)\mul(x+2)$.`, r`The numerator is $(x-1)\mul(x+2)$.`),
      schritte: [
        s(t('Nenner null setzen', 'Igualar el denominador a cero', 'Set the denominator to zero'), r`$$\begin{aligned}&x^2-4x+3\\&=(x-1)\mul(x-3)=0\end{aligned}$$`, t(r`Lücken bei $x=1$ und $x=3$.`, r`Valores excluidos: $x=1$ y $x=3$.`, r`Excluded values: $x=1$ and $x=3$.`)),
        s(t('Kürzen', 'Simplificar', 'Cancel'), t(r`Für $x\ne1$:`, r`Para $x\ne1$:`, r`For $x\ne1$:`), r`$$\begin{aligned}f(x)&=\frac{(x-1)\mul(x+2)}{(x-1)\mul(x-3)}\\&=\frac{x+2}{x-3}\end{aligned}$$`),
        s(t(r`Die Stelle $x=1$`, r`El valor $x=1$`, r`The value $x=1$`), r`$$\frac{1+2}{1-3}=-1.5$$`, t('Der gekürzte Bruch hat hier einen Wert. Es bleibt nur ein Loch.', 'La fracción simplificada tiene un valor aquí. Solo queda un hueco.', 'The simplified fraction has a value here. Only a hole remains.')),
      ] },
    { id: 'vorzeichen-am-pol', niveau: 2, punkte: 5, rechner: false,
      titel: t('Ganz nah am Pol', 'Muy cerca del polo', 'Very close to the pole'),
      aufgabe: [t(r`Untersuche den Graphen in der Nähe von $x=-1$.`, r`Estudia la gráfica cerca de $x=-1$.`, r`Investigate the graph near $x=-1$.`), r`$$f(x)=\frac{x-5}{(x+1)^2}$$`],
      felder: [
        wahl(t(r`Was tut der Graph, wenn $x$ sich $-1$ nähert?`, r`¿Qué hace la gráfica cuando $x$ se acerca a $-1$?`, r`What does the graph do as $x$ approaches $-1$?`), [
          t('Er geht auf beiden Seiten nach oben.', 'Sube en los dos lados.', 'It goes up on both sides.'), t('Er geht auf beiden Seiten nach unten.', 'Baja en los dos lados.', 'It goes down on both sides.'),
          t('Er geht links nach unten und rechts nach oben.', 'Baja a la izquierda y sube a la derecha.', 'It goes down on the left and up on the right.'), t('Er geht links nach oben und rechts nach unten.', 'Sube a la izquierda y baja a la derecha.', 'It goes up on the left and down on the right.')],
        1, (m) => { const [l, q] = beide(m, f2, -1); return nur([l > 9 && q > 9, l < -9 && q < -9, l < -9 && q > 9, l > 9 && q < -9]); }, { warum: [
          t(r`Der Nenner ist zwar positiv, der Zähler ist bei $-1$ aber negativ.`, r`El denominador es positivo, pero el numerador es negativo en $-1$.`, r`The denominator is positive, but the numerator is negative at $-1$.`),
          null,
          t('Ein Quadrat ist auf beiden Seiten positiv. Das Vorzeichen kann nicht wechseln.', 'Un cuadrado es positivo a los dos lados. El signo no puede cambiar.', 'A square is positive on both sides. The sign cannot change.'),
          t('Ein Quadrat ist auf beiden Seiten positiv. Das Vorzeichen kann nicht wechseln.', 'Un cuadrado es positivo a los dos lados. El signo no puede cambiar.', 'A square is positive on both sides. The sign cannot change.')] }),
        zahl(t(r`Trotzdem wechselt $f(x)$ an einer Stelle das Vorzeichen. $x=$`, r`Aun así, $f(x)$ cambia de signo en un valor. $x=$`, r`Even so, $f(x)$ changes sign at one value. $x=$`), 5, (m) => m.nullstellen(f2, -0.9, 40)[0], { fallen: [
          [-1, t('Dort ist der Pol. Gesucht ist die Nullstelle des Zählers.', 'Ahí está el polo. Se busca el cero del numerador.', 'That is the pole. You need the zero of the numerator.'), () => -1]] }),
        menge(t(r`Im Nenner steht jetzt $(x+1)^n$. Für welche der Zahlen $1$, $2$, $3$ und $4$ wechselt das Vorzeichen am Pol?`, r`Ahora el denominador es $(x+1)^n$. ¿Con cuáles de los números $1$, $2$, $3$ y $4$ cambia el signo en el polo?`, r`Now the denominator is $(x+1)^n$. For which of the numbers $1$, $2$, $3$ and $4$ does the sign change at the pole?`), [1, 3], (m) => [1, 2, 3, 4].filter((n) => { const [l, q] = beide(m, (x) => (x - 5) / (x + 1) ** n, -1); return l * q < 0; })),
      ],
      tipp: t(r`Setze eine Zahl knapp links und eine knapp rechts von $-1$ ein und achte nur auf die Vorzeichen.`, r`Sustituye un número un poco menor y otro un poco mayor que $-1$ y fíjate solo en los signos.`, r`Substitute a number just to the left and one just to the right of $-1$ and look only at the signs.`),
      schritte: [
        s(t('Zähler und Nenner am Pol', 'Numerador y denominador en el polo', 'Numerator and denominator at the pole'), t(r`Der Zähler liegt nahe bei $-1-5=-6$, ist also negativ. Der Nenner ist winzig und auf beiden Seiten positiv.`, r`El numerador está cerca de $-1-5=-6$, es decir, es negativo. El denominador es diminuto y positivo a los dos lados.`, r`The numerator is close to $-1-5=-6$, so it is negative. The denominator is tiny and positive on both sides.`), r`$$\lim_{x\to-1^-}f(x)=-\infty$$`, r`$$\lim_{x\to-1^+}f(x)=-\infty$$`),
        s(t('Vorzeichenwechsel', 'Cambio de signo', 'Sign change'), r`$$x-5=0\RA x=5$$`, t(r`Links von $5$ ist $f(x)$ negativ, rechts davon positiv.`, r`A la izquierda de $5$, $f(x)$ es negativa; a la derecha, positiva.`, r`To the left of $5$, $f(x)$ is negative, to the right it is positive.`)),
        s(t('Andere Hochzahlen', 'Otros exponentes', 'Other powers'), t(r`$(x+1)^n$ wechselt das Vorzeichen bei $-1$ nur für ungerades $n$, hier also für $1$ und $3$.`, r`$(x+1)^n$ cambia de signo en $-1$ solo si $n$ es impar; aquí, para $1$ y $3$.`, r`$(x+1)^n$ changes sign at $-1$ only for odd $n$, so here for $1$ and $3$.`)),
      ] },
    { id: 'graph-lesen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Vom Graphen zum Term', 'De la gráfica a la expresión', 'From graph to formula'),
      aufgabe: [t(r`Das Bild zeigt den Graphen einer Funktion $f$ mit seinen beiden Asymptoten.`, r`La figura muestra la gráfica de una función $f$ con sus dos asíntotas.`, r`The picture shows the graph of a function $f$ with its two asymptotes.`),
        { plot: { x: [-6, 10], y: [-6, 12], sx: 2, sy: 2, linien: [2], kurven: [{ f: f3, von: -6, bis: 1.98 }, { f: f3, von: 2.02, bis: 10, n: 'f', nx: 4, ny: -14 }, { f: () => 3, stil: 'hilf' }], punkte: [{ x: -1, y: 0 }] }, alt: t('Graph mit zwei Ästen, senkrechter Asymptote x = 2, waagerechter Asymptote y = 3 und Nullstelle −1', 'Gráfica con dos ramas, asíntota vertical x = 2, asíntota horizontal y = 3 y cero en −1', 'Graph with two branches, vertical asymptote x = 2, horizontal asymptote y = 3 and zero at −1') }],
      felder: [
        wahl(t(r`Welcher Term gehört zu $f$?`, r`¿Qué expresión corresponde a $f$?`, r`Which formula belongs to $f$?`), [r`$\frac{3x-3}{x+2}$`, r`$\frac{x+1}{x-2}$`, r`$\frac{3x+3}{(x-2)^2}$`, r`$\frac{3x+3}{x-2}$`], 3, (m) => m.eine(f3), { warum: [
          t(r`Hier sind die Vorzeichen vertauscht: Der Pol läge bei $-2$, die Nullstelle bei $1$.`, r`Aquí los signos están al revés: el polo estaría en $-2$ y el cero en $1$.`, r`The signs are the wrong way round: the pole would be at $-2$ and the zero at $1$.`),
          t(r`Pol und Nullstelle passen, aber die waagerechte Asymptote wäre $y=1$.`, r`El polo y el cero encajan, pero la asíntota horizontal sería $y=1$.`, r`Pole and zero fit, but the horizontal asymptote would be $y=1$.`),
          t(r`Dann ginge der Graph links und rechts vom Pol nach oben, und die waagerechte Asymptote wäre $y=0$.`, r`Entonces la gráfica subiría a los dos lados del polo y la asíntota horizontal sería $y=0$.`, r`Then the graph would go up on both sides of the pole, and the horizontal asymptote would be $y=0$.`),
          null] }),
        zahl(t(r`Wo schneidet der Graph die $y$-Achse? $y=$`, r`¿Dónde corta la gráfica al eje $y$? $y=$`, r`Where does the graph cross the $y$-axis? $y=$`), -1.5, () => f3(0), { fallen: [
          [1.5, t(r`Der Nenner ist für $x=0$ negativ.`, r`Para $x=0$ el denominador es negativo.`, r`For $x=0$ the denominator is negative.`), () => 3 / 2]] }),
        zahl(t(r`Für welches $x$ ist $f(x)=6$?`, r`¿Para qué $x$ es $f(x)=6$?`, r`For which $x$ is $f(x)=6$?`), 5, (m) => m.nullstellen((x) => f3(x) - 6, 2.1, 40)[0]),
      ],
      tipp: t('Der Pol steckt im Nenner, die Nullstelle im Zähler und die waagerechte Asymptote in den vordersten Koeffizienten.', 'El polo está en el denominador, el cero en el numerador y la asíntota horizontal en los coeficientes principales.', 'The pole is in the denominator, the zero in the numerator and the horizontal asymptote in the leading coefficients.'),
      schritte: [
        s(t('Drei Merkmale ablesen', 'Leer tres datos', 'Read off three features'), t(r`Pol mit Vorzeichenwechsel bei $2$: Nenner $x-2$. Nullstelle $-1$: Faktor $x+1$ im Zähler. Asymptote $y=3$: Faktor $3$.`, r`Polo con cambio de signo en $2$: denominador $x-2$. Cero en $-1$: factor $x+1$ en el numerador. Asíntota $y=3$: factor $3$.`, r`Pole with a sign change at $2$: denominator $x-2$. Zero at $-1$: factor $x+1$ in the numerator. Asymptote $y=3$: factor $3$.`), r`$$f(x)=\frac{3\mul(x+1)}{x-2}=\frac{3x+3}{x-2}$$`),
        s(t(r`$y$-Achse`, r`Eje $y$`, r`$y$-axis`), r`$$f(0)=\frac{3}{-2}=-1.5$$`),
        s(t('Gleichung lösen', 'Resolver la ecuación', 'Solve the equation'), r`$$3x+3=6\mul(x-2)$$`, r`$$15=3x\RA x=5$$`),
      ] },
    { id: 'asymptote-treffen', niveau: 2, punkte: 5, rechner: false,
      titel: t('Darf man die Asymptote treffen?', '¿Se puede tocar la asíntota?', 'Can a graph meet its asymptote?'),
      aufgabe: [t('Der Nenner dieser Funktion ist nie null.', 'El denominador de esta función nunca es cero.', 'The denominator of this function is never zero.'), r`$$f(x)=\frac{2x^2+x+1}{x^2+3}$$`],
      felder: [
        zahl(t(r`Waagerechte Asymptote: $y=$`, r`Asíntota horizontal: $y=$`, r`Horizontal asymptote: $y=$`), 2, (m) => m.grenzwert(f4)),
        zahl(t(r`Bei welchem $x$ schneidet der Graph diese Asymptote?`, r`¿En qué valor de $x$ corta la gráfica a esa asíntota?`, r`At which $x$ does the graph cross this asymptote?`), 5, (m) => m.nullstellen((x) => f4(x) - 2)[0], { fallen: [
          [2, t(r`Das klappt nur, wenn du $2\mul(x^2+3)$ ausmultiplizierst: Es ergibt $2x^2+6$, nicht $2x^2+3$.`, r`Hay que desarrollar bien $2\mul(x^2+3)$: da $2x^2+6$, no $2x^2+3$.`, r`Expand $2\mul(x^2+3)$ carefully: it gives $2x^2+6$, not $2x^2+3$.`), () => 3 - 1]] }),
        wahl(t('Wo liegt der Graph über der Asymptote?', '¿Dónde está la gráfica por encima de la asíntota?', 'Where is the graph above the asymptote?'), [t(r`für $x<5$`, r`para $x<5$`, r`for $x<5$`), t(r`für $x>5$`, r`para $x>5$`, r`for $x>5$`), t(r`für alle $x\ne5$`, r`para todo $x\ne5$`, r`for all $x\ne5$`)], 1, (m) => m.index([(x) => x < 5, (x) => x > 5, (x) => x !== 5], (x) => f4(x) > 2), { warum: [
          t(r`Prüfe mit $x=0$: $f(0)=\frac13$ ist kleiner als $2$.`, r`Comprueba con $x=0$: $f(0)=\frac13$ es menor que $2$.`, r`Check with $x=0$: $f(0)=\frac13$ is less than $2$.`),
          null,
          t(r`Dann würde der Graph die Asymptote bei $5$ nur berühren. $x-5$ wechselt dort aber das Vorzeichen.`, r`Entonces la gráfica solo tocaría la asíntota en $5$. Pero $x-5$ cambia de signo ahí.`, r`Then the graph would only touch the asymptote at $5$. But $x-5$ changes sign there.`)] }),
      ],
      tipp: t(r`Berechne die Differenz $f(x)-2$ und fasse sie zu einem Bruch zusammen.`, r`Calcula la diferencia $f(x)-2$ y escríbela como una sola fracción.`, r`Work out the difference $f(x)-2$ and write it as a single fraction.`),
      schritte: [
        s(t('Waagerechte Asymptote', 'Asíntota horizontal', 'Horizontal asymptote'), t('Zähler und Nenner haben denselben Grad:', 'El numerador y el denominador tienen el mismo grado:', 'Numerator and denominator have the same degree:'), r`$$\lim_{x\to\infty}f(x)=2$$`),
        s(t('Abstand zur Asymptote', 'Diferencia con la asíntota', 'Difference from the asymptote'), r`$$\begin{aligned}&f(x)-2\\&=\frac{2x^2+x+1-2\mul(x^2+3)}{x^2+3}\\&=\frac{x-5}{x^2+3}\end{aligned}$$`),
        s(t('Ablesen', 'Leer el resultado', 'Read off the result'), t(r`Der Nenner ist positiv. Die Differenz ist null für $x=5$ und positiv für $x>5$.`, r`El denominador es positivo. La diferencia es cero para $x=5$ y positiva para $x>5$.`, r`The denominator is positive. The difference is zero for $x=5$ and positive for $x>5$.`)),
      ] },
    { id: 'hochpunkt-unter-tiefpunkt', niveau: 3, punkte: 7, rechner: false,
      titel: t('Ein Hochpunkt unter dem Tiefpunkt', 'Un máximo por debajo del mínimo', 'A maximum below the minimum'),
      aufgabe: [t('Diese Funktion hat zwei Extrempunkte und dazwischen einen Pol.', 'Esta función tiene dos extremos y, entre ellos, un polo.', 'This function has two turning points with a pole between them.'), r`$$f(x)=\frac{x^2}{x+2}$$`],
      felder: [
        wahl(t(r`Welcher Term ist $f'(x)$?`, r`¿Qué expresión es $f'(x)$?`, r`Which formula is $f'(x)$?`), [r`$2x$`, r`$\frac{x^2+4x}{(x+2)^2}$`, r`$\frac{3x^2+4x}{(x+2)^2}$`, r`$\frac{-x^2-4x}{(x+2)^2}$`], 1, (m) => m.eine(m.d(f5)), { warum: [
          t('Zähler und Nenner einzeln abzuleiten reicht nicht. Du brauchst die Quotientenregel.', 'No basta con derivar el numerador y el denominador por separado. Necesitas la regla del cociente.', 'Differentiating numerator and denominator separately is not enough. You need the quotient rule.'),
          null,
          t('Im Zähler steht ein Minus zwischen den beiden Produkten, kein Plus.', 'En el numerador va un menos entre los dos productos, no un más.', 'There is a minus between the two products in the numerator, not a plus.'),
          t(r`Die Reihenfolge ist vertauscht: Zuerst kommt $u'\mul v$.`, r`El orden está al revés: primero va $u'\mul v$.`, r`The order is the wrong way round: $u'\mul v$ comes first.`)] }),
        menge(t(r`Stellen mit $f'(x)=0$`, r`Valores de $x$ con $f'(x)=0$`, r`Values of $x$ with $f'(x)=0$`), [-4, 0], (m) => [...m.nullstellen(m.d(f5), -39.7, -2.05), ...m.nullstellen(m.d(f5), -1.95, 40.1)]),
        zahl(t('Höhe des Hochpunkts', 'Altura del máximo', 'Height of the maximum'), -8, (m) => f5(m.nullstellen(m.d(f5), -39.7, -2.05).find((x) => m.art(m.d(f5), x) === 0)), { fallen: [
          [0, t('Das ist die Höhe des Tiefpunkts.', 'Esa es la altura del mínimo.', 'That is the height of the minimum.'), () => f5(0)],
          [8, t(r`Der Nenner ist an der Stelle $-4$ negativ.`, r`El denominador es negativo en $-4$.`, r`The denominator is negative at $-4$.`), () => 16 / 2]] }),
        wahl(t(r`Wo fällt $f$?`, r`¿Dónde decrece $f$?`, r`Where is $f$ decreasing?`), [
          t(r`für $x<-4$ und für $x>0$`, r`para $x<-4$ y para $x>0$`, r`for $x<-4$ and for $x>0$`), t(r`im ganzen Bereich von $-4$ bis $0$ durchgehend`, r`en todo el tramo de $-4$ a $0$, sin interrupción`, r`all the way from $-4$ to $0$ without a break`), t(r`auf $-4<x<-2$ und auf $-2<x<0$, jeweils für sich`, r`en $-4<x<-2$ y en $-2<x<0$, cada uno por separado`, r`on $-4<x<-2$ and on $-2<x<0$, each on its own`)],
        2, () => nur([[[-30, -4], [0, 30]], [[-4, 0]], [[-4, -2], [-2, 0]]].map((x) => faellt(f5, x))), { warum: [
          t(r`Dort ist $x^2+4x$ positiv, $f$ steigt also.`, r`Ahí $x^2+4x$ es positivo, así que $f$ crece.`, r`There $x^2+4x$ is positive, so $f$ is increasing.`),
          t(r`Bei $-2$ springt der Graph von ganz unten nach ganz oben. Zum Beispiel ist $f(-3)=-9$ kleiner als $f(-1)=1$.`, r`En $-2$ la gráfica salta de muy abajo a muy arriba. Por ejemplo, $f(-3)=-9$ es menor que $f(-1)=1$.`, r`At $-2$ the graph jumps from far down to far up. For example, $f(-3)=-9$ is less than $f(-1)=1$.`),
          null] }),
      ],
      tipp: t(r`Nimm $u(x)=x^2$ und $v(x)=x+2$. Klammere im Zähler von $f'$ das $x$ aus.`, r`Toma $u(x)=x^2$ y $v(x)=x+2$. Saca $x$ como factor común en el numerador de $f'$.`, r`Take $u(x)=x^2$ and $v(x)=x+2$. Factor out $x$ in the numerator of $f'$.`),
      schritte: [
        s(t('Quotientenregel', 'Regla del cociente', 'Quotient rule'), r`$$\begin{aligned}f'(x)&=\frac{2x\mul(x+2)-x^2\mal1}{(x+2)^2}\\&=\frac{x^2+4x}{(x+2)^2}\end{aligned}$$`),
        s(t('Nullstellen des Zählers', 'Ceros del numerador', 'Zeros of the numerator'), r`$$x^2+4x=x\mul(x+4)=0$$`, t(r`Also $x=-4$ und $x=0$.`, r`Por tanto, $x=-4$ y $x=0$.`, r`So $x=-4$ and $x=0$.`)),
        s(t('Vorzeichen auf jedem Stück', 'Signo en cada tramo', 'Sign on each piece'), { tabelle: [['', '$x<-4$', '$-4<x<-2$'], [r`$f'(x)$`, '$+$', '$-$']] }, { tabelle: [['', '$-2<x<0$', '$x>0$'], [r`$f'(x)$`, '$-$', '$+$']] }, t(r`Hochpunkt bei $-4$, Tiefpunkt bei $0$. $f$ fällt auf den beiden mittleren Stücken, der Pol trennt sie.`, r`Máximo en $-4$, mínimo en $0$. $f$ decrece en los dos tramos centrales; el polo los separa.`, r`Maximum at $-4$, minimum at $0$. $f$ decreases on the two middle pieces, and the pole separates them.`)),
        s(t('Höhen', 'Alturas', 'Heights'), r`$$f(-4)=\frac{16}{-2}=-8$$`, r`$$f(0)=0$$`, t('Der Hochpunkt liegt tiefer als der Tiefpunkt. Beide sind eben nur lokal.', 'El máximo está más abajo que el mínimo. Los dos son solo locales.', 'The maximum is lower than the minimum. Both are only local.'),
          { plot: { x: [-10, 6], y: [-18, 8], sx: 2, sy: 4, linien: [-2], kurven: [{ f: f5, von: -10, bis: -2.05 }, { f: f5, von: -1.95, bis: 6, n: 'f', nx: 4.2, ny: 22 }], punkte: [{ x: -4, y: -8, n: 'H', lage: 'o' }, { x: 0, y: 0, n: 'T', lage: 'ru' }] }, alt: t('Graph von f: links ein Ast mit dem Hochpunkt H(−4|−8), rechts vom Pol ein Ast mit dem Tiefpunkt T(0|0)', 'Gráfica de f: a la izquierda, una rama con el máximo H(−4; −8); a la derecha del polo, una rama con el mínimo T(0; 0)', 'Graph of f: on the left a branch with the maximum H(−4, −8), to the right of the pole a branch with the minimum T(0, 0)') }),
      ] },
    { id: 'guenstigste-menge', niveau: 3, punkte: 7, rechner: true,
      titel: t('Taschen aus alten Segeln', 'Bolsos hechos con velas viejas', 'Bags made from old sails'),
      aufgabe: [t(r`Eine Werkstatt näht Taschen aus alten Segeln. $x$ Taschen im Monat kosten sie insgesamt $K(x)$ Euro. $D(x)$ sind die Kosten pro Tasche.`, r`Un taller hace bolsos con velas viejas. Hacer $x$ bolsos al mes cuesta en total $K(x)$ euros. $D(x)$ es el costo por bolso.`, r`A workshop makes bags from old sails. Making $x$ bags a month costs $K(x)$ euros in total. $D(x)$ is the cost per bag.`), r`$$K(x)=0.05x^2+8x+245$$`, r`$$D(x)=\frac{K(x)}{x}$$`],
      felder: [
        zahl(t(r`Kosten pro Tasche bei $50$ Taschen (in Euro)`, r`Costo por bolso con $50$ bolsos (en euros)`, r`Cost per bag for $50$ bags (in euros)`), 15.4, () => D(50), { fallen: [
          [770, t('Das sind die Gesamtkosten. Teile noch durch die Anzahl.', 'Ese es el costo total. Falta dividir entre la cantidad.', 'That is the total cost. Divide by the number of bags.'), () => 50 * D(50)]] }),
        zahl(t('Bei welcher Anzahl ist eine Tasche am billigsten?', '¿Con qué cantidad sale más barato cada bolso?', 'For what number is each bag cheapest?'), 70, (m) => m.extrem(D, 1, 1000)),
        zahl(t('Was kostet eine Tasche dann (in Euro)?', '¿Cuánto cuesta entonces cada bolso (en euros)?', 'What does each bag cost then (in euros)?'), 15, (m) => D(m.extrem(D, 1, 1000))),
        wahl(t(r`Welcher Geraden nähert sich der Graph von $D$ für große $x$?`, r`¿A qué recta se acerca la gráfica de $D$ para $x$ grande?`, r`Which line does the graph of $D$ approach for large $x$?`), ['$y=8$', '$y=0.05x$', '$y=0.05x+8$'], 2, () => nur([() => 8, (x) => 0.05 * x, (x) => 0.05 * x + 8].map((g) => Math.abs(D(1e6) - g(1e6)) < 0.01)), { warum: [
          t(r`Der Term $0.05x$ wird immer größer. Er fällt nicht weg.`, r`El término $0.05x$ crece sin parar. No desaparece.`, r`The term $0.05x$ keeps growing. It does not disappear.`),
          t(r`Diese Gerade liegt für jedes $x$ um $8$ zu tief.`, r`Esa recta queda $8$ unidades por debajo para cada $x$.`, r`This line is $8$ too low for every $x$.`),
          null] }),
      ],
      tipp: t(r`Teile jeden Summanden von $K(x)$ einzeln durch $x$. Die Ableitung von $\frac1x$ ist $-\frac{1}{x^2}$.`, r`Divide cada sumando de $K(x)$ entre $x$. La derivada de $\frac1x$ es $-\frac{1}{x^2}$.`, r`Divide each term of $K(x)$ by $x$. The derivative of $\frac1x$ is $-\frac{1}{x^2}$.`),
      schritte: [
        s(t('Einzeln teilen', 'Dividir cada término', 'Divide term by term'), r`$$D(x)=0.05x+8+\frac{245}{x}$$`, r`$$D(50)=2.5+8+4.9=15.4$$`),
        s(t('Ableitung null setzen', 'Igualar la derivada a cero', 'Set the derivative to zero'), r`$$D'(x)=0.05-\frac{245}{x^2}$$`, r`$$\frac{245}{x^2}=0.05\RA x=70$$`, t(r`Nur $x>0$ ist sinnvoll. Links von $70$ ist $D'(x)$ negativ, rechts positiv: Hier sind die Kosten pro Tasche am kleinsten.`, r`Solo tiene sentido $x>0$. A la izquierda de $70$, $D'(x)$ es negativa; a la derecha, positiva: ahí el costo por bolso es mínimo.`, r`Only $x>0$ makes sense. To the left of $70$, $D'(x)$ is negative, to the right it is positive: here the cost per bag is lowest.`)),
        s(t('Kleinste Kosten', 'Costo mínimo', 'Lowest cost'), r`$$D(70)=3.5+8+3.5=15$$`),
        s(t('Schiefe Asymptote', 'Asíntota oblicua', 'Oblique asymptote'), t(r`$\frac{245}{x}$ geht gegen null. Übrig bleibt $y=0.05x+8$.`, r`$\frac{245}{x}$ tiende a cero. Queda $y=0.05x+8$.`, r`$\frac{245}{x}$ tends to zero. What remains is $y=0.05x+8$.`)),
      ] },
  ],
};
