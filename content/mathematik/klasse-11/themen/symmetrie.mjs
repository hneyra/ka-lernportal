import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const keine = t('keine von beiden', 'ninguna de las dos', 'neither');
const achseY = t(r`zur $y$-Achse`, r`respecto del eje $y$`, r`about the $y$-axis`);
const ursprung = t('zum Ursprung', 'respecto del origen', 'about the origin');
const art = (f) => (Math.abs(f(-1.3) - f(1.3)) < 1e-9 ? 0 : Math.abs(f(-1.3) + f(1.3)) < 1e-9 ? 1 : 2);

export default {
  id: 'symmetrie', reihe: 70, bereich: 'funktionen', farbe: 'ocker', vorher: ['graphen'],
  slug: t('symmetrie', 'simetria', 'symmetry'),
  titel: t('Symmetrie nachweisen', 'Demostrar simetrías', 'Proving symmetry'),
  kurz: t(
    'Spiegelbildlich oder um einen Punkt gedreht: wie du es am Term zeigst.',
    'Reflejada en un eje o girada alrededor de un punto: cómo mostrarlo con la expresión.',
    'Mirrored in a line or turned about a point: how to show it from the expression.',
  ),
  suche: t(
    'Achsensymmetrie Punktsymmetrie gerade ungerade Funktion Symmetrieachse Symmetriezentrum Gegenbeispiel',
    'simetría axial simetría central función par impar eje de simetría centro de simetría contraejemplo',
    'line symmetry point symmetry even odd function axis of symmetry centre of symmetry counterexample',
  ),
  merke: [
    { titel: t(r`$y$-Achse und Ursprung`, r`Eje $y$ y origen`, r`$y$-axis and origin`), text: [t(r`Symmetrisch zur $y$-Achse: $f(-x)=f(x)$. Symmetrisch zum Ursprung: $f(-x)=-f(x)$. Die Gleichung muss jeweils für alle $x$ gelten.`, r`Simétrica respecto del eje $y$: $f(-x)=f(x)$. Simétrica respecto del origen: $f(-x)=-f(x)$. En cada caso, la igualdad debe cumplirse para todo $x$.`, r`Symmetric about the $y$-axis: $f(-x)=f(x)$. Symmetric about the origin: $f(-x)=-f(x)$. In each case the equation must hold for all $x$.`), t('Bei ganzrationalen Funktionen genügt ein Blick auf die Exponenten: nur gerade oder nur ungerade. Eine Zahl ohne x zählt als gerade.', 'En las funciones polinómicas basta mirar los exponentes: solo pares o solo impares. Un número sin x cuenta como par.', 'For polynomials, just look at the exponents: only even or only odd. A number without x counts as even.')] },
    { titel: t(r`Achse $x=a$`, r`Eje $x=a$`, r`Axis $x=a$`), text: [t(r`Gehe von $a$ aus gleich weit nach rechts und nach links. Für alle $h$ muss gelten:`, r`Desde $a$, avanza lo mismo a la derecha y a la izquierda. Para todo $h$ debe cumplirse:`, r`From $a$, go the same distance to the right and to the left. For all $h$ we need:`), r`$$f(a+h)=f(a-h)$$`] },
    { titel: t(r`Punkt $\pt{P}{a}{b}$`, r`Punto $\pt{P}{a}{b}$`, r`Point $\pt{P}{a}{b}$`), text: [t(r`$b$ muss für alle $h$ genau in der Mitte der beiden Werte liegen:`, r`Para todo $h$, $b$ debe estar justo en el medio de los dos valores:`, r`For all $h$, $b$ must be exactly halfway between the two values:`), r`$$f(a+h)+f(a-h)=2b$$`] },
  ],
  beispiel: {
    aufgabe: [t(r`Zeige: Der Graph von $f(x)=x^3+6x^2+8x+1$ ist punktsymmetrisch zu $\pt{P}{-2}{1}$.`, r`Demuestra que la gráfica de $f(x)=x^3+6x^2+8x+1$ es simétrica respecto del punto $\pt{P}{-2}{1}$.`, r`Show that the graph of $f(x)=x^3+6x^2+8x+1$ is symmetric about the point $\pt{P}{-2}{1}$.`)],
    schritte: [
      s(t(r`$h$ nach rechts`, r`$h$ a la derecha`, r`$h$ to the right`), t(r`Setze $-2+h$ ein und multipliziere jeden Teil aus:`, r`Sustituye $-2+h$ y desarrolla cada parte:`, r`Put in $-2+h$ and expand each part:`), r`$$(-2+h)^3=-8+12h-6h^2+h^3$$`, r`$$6\mul(-2+h)^2=24-24h+6h^2$$`, r`$$8\mul(-2+h)=-16+8h$$`, t(r`Addiere alles und dazu die $1$. Die Glieder mit $h^2$ heben sich auf:`, r`Suma todo, y también el $1$. Los términos con $h^2$ se cancelan:`, r`Add everything, including the $1$. The terms with $h^2$ cancel out:`), r`$$f(-2+h)=h^3-4h+1$$`),
      s(t(r`$h$ nach links`, r`$h$ a la izquierda`, r`$h$ to the left`), t(r`Ersetze $h$ durch $-h$:`, r`Cambia $h$ por $-h$:`, r`Replace $h$ by $-h$:`), r`$$f(-2-h)=-h^3+4h+1$$`),
      s(t('Addieren', 'Sumar', 'Add'), r`$$f(-2+h)+f(-2-h)=2$$`, t(r`Das ist $2\mal1$, also $2b$ mit $b=1$. Es gilt für jedes $h$.`, r`Eso es $2\mal1$, es decir, $2b$ con $b=1$. Se cumple para cualquier $h$.`, r`That is $2\mal1$, so $2b$ with $b=1$. It holds for every $h$.`)),
    ],
    bild: { plot: { x: [-6, 2], y: [-4, 6], kurven: [{ f: (x) => x ** 3 + 6 * x * x + 8 * x + 1, n: 'f', nx: 0.35 }], punkte: [{ x: -2, y: 1, n: 'P', lage: 'ro' }, { x: -3.5, y: (-1.5) ** 3 + 6 + 1 }, { x: -0.5, y: 1.5 ** 3 - 6 + 1 }] },
      alt: t('Graph dritten Grades. Zwei Punkte links und rechts von P(−2|1) liegen gleich weit von P entfernt auf entgegengesetzten Seiten.', 'Gráfica de tercer grado. Dos puntos a la izquierda y a la derecha de P(−2; 1) están a la misma distancia de P, en lados opuestos.', 'Cubic graph. Two points to the left and right of P(−2, 1) are the same distance from P on opposite sides.') },
    antwort: t(r`Für alle $h$ liegt $1$ in der Mitte von $f(-2+h)$ und $f(-2-h)$. Der Graph ist symmetrisch zu $P$.`, r`Para todo $h$, $1$ está en el medio de $f(-2+h)$ y $f(-2-h)$. La gráfica es simétrica respecto de $P$.`, r`For all $h$, $1$ is halfway between $f(-2+h)$ and $f(-2-h)$. The graph is symmetric about $P$.`),
  },
  fehler: [
    { titel: t('Mit einem Beispiel „bewiesen“', '«Demostrar» con un ejemplo', '“Proving” with one example'), text: [t(r`Dass $f(1)=f(-1)$ gilt, reicht nicht. Rechne mit $x$ oder $h$ statt mit einer Zahl. Zum Widerlegen genügt dagegen ein Gegenbeispiel.`, r`No basta con que $f(1)=f(-1)$. Calcula con $x$ o $h$ en lugar de un número. En cambio, para refutar basta un contraejemplo.`, r`It is not enough that $f(1)=f(-1)$. Work with $x$ or $h$ instead of a number. To disprove it, however, one counterexample is enough.`)] },
    { titel: t('Die Konstante übersehen', 'Pasar por alto la constante', 'Overlooking the constant'), text: [t(r`$x^3+1$ ist nicht symmetrisch zum Ursprung. Die $1$ verschiebt den Graphen nach oben.`, r`$x^3+1$ no es simétrica respecto del origen. El $1$ desplaza la gráfica hacia arriba.`, r`$x^3+1$ is not symmetric about the origin. The $1$ shifts the graph up.`)] },
    { titel: t('Minus und Potenz', 'El menos y la potencia', 'Minus and powers'), text: [t(r`$(-x)^2=x^2$, aber $(-x)^3=-x^3$. Setze immer Klammern.`, r`$(-x)^2=x^2$, pero $(-x)^3=-x^3$. Usa siempre paréntesis.`, r`$(-x)^2=x^2$, but $(-x)^3=-x^3$. Always use brackets.`)] },
  ],
  aufgaben: [
    { id: 'exponenten', niveau: 1, punkte: 2, rechner: false,
      titel: t('Auf die Exponenten schauen', 'Mirar los exponentes', 'Looking at the exponents'),
      aufgabe: [t(r`Welche Symmetrie haben die Graphen von $f(x)=3x^4-x^2+7$ und $g(x)=x^3-5x+2$?`, r`¿Qué simetría tienen las gráficas de $f(x)=3x^4-x^2+7$ y $g(x)=x^3-5x+2$?`, r`What symmetry do the graphs of $f(x)=3x^4-x^2+7$ and $g(x)=x^3-5x+2$ have?`)],
      felder: [
        wahl(t(r`Graph von $f$`, r`Gráfica de $f$`, r`Graph of $f$`), [achseY, ursprung, keine], 0, () => art((x) => 3 * x ** 4 - x * x + 7), { warum: [null, t('Dafür müssten alle Exponenten ungerade sein.', 'Para eso todos los exponentes tendrían que ser impares.', 'For that, all the exponents would have to be odd.'), t(r`$7$ ist $7x^0$, und $0$ ist gerade.`, r`$7$ es $7x^0$, y $0$ es par.`, r`$7$ is $7x^0$, and $0$ is even.`)] }),
        wahl(t(r`Graph von $g$`, r`Gráfica de $g$`, r`Graph of $g$`), [achseY, ursprung, keine], 2, () => art((x) => x ** 3 - 5 * x + 2), { warum: [t(r`$3$ und $1$ sind ungerade Exponenten.`, r`$3$ y $1$ son exponentes impares.`, r`$3$ and $1$ are odd exponents.`), t(r`Die $2$ stört: Ihr Exponent ist $0$, also gerade.`, r`El $2$ lo impide: su exponente es $0$, es decir, par.`, r`The $2$ gets in the way: its exponent is $0$, which is even.`), null] }),
      ],
      tipp: t(r`Schreibe die Zahl am Ende als Potenz mit $x^0$.`, r`Escribe el número del final como potencia con $x^0$.`, r`Write the number at the end as a power with $x^0$.`),
      schritte: [
        s(t(r`Funktion $f$`, r`Función $f$`, r`Function $f$`), t(r`Exponenten $4$, $2$ und $0$: alle gerade. Der Graph ist symmetrisch zur $y$-Achse.`, r`Exponentes $4$, $2$ y $0$: todos pares. La gráfica es simétrica respecto del eje $y$.`, r`Exponents $4$, $2$ and $0$: all even. The graph is symmetric about the $y$-axis.`)),
        s(t(r`Funktion $g$`, r`Función $g$`, r`Function $g$`), t(r`Exponenten $3$, $1$ und $0$: gemischt. Der Graph hat keine der beiden Symmetrien.`, r`Exponentes $3$, $1$ y $0$: mezclados. La gráfica no tiene ninguna de las dos simetrías.`, r`Exponents $3$, $1$ and $0$: mixed. The graph has neither of the two symmetries.`)),
      ] },
    { id: 'gegenbeispiel', niveau: 1, punkte: 3, rechner: false,
      titel: t('Ein Gegenbeispiel genügt', 'Basta un contraejemplo', 'One counterexample is enough'),
      aufgabe: [t(r`Zara behauptet: „Der Graph von $f(x)=x^3-2x^2$ ist symmetrisch zum Ursprung, weil $x^3$ vorn steht.“ Prüfe das mit $x=1$.`, r`Zara afirma: «La gráfica de $f(x)=x^3-2x^2$ es simétrica respecto del origen porque empieza con $x^3$». Compruébalo con $x=1$.`, r`Zara claims: “The graph of $f(x)=x^3-2x^2$ is symmetric about the origin because $x^3$ comes first.” Check this with $x=1$.`)],
      felder: [
        zahl(r`$f(-1)=$`, -3, () => (-1) ** 3 - 2 * (-1) ** 2, { fallen: [[1, t(r`$(-1)^2$ ist $+1$, also $-2\mal1$.`, r`$(-1)^2$ es $+1$; por tanto, $-2\mal1$.`, r`$(-1)^2$ is $+1$, so you get $-2\mal1$.`)]] }),
        zahl(r`$-f(1)=$`, 1, () => -(1 ** 3 - 2 * 1 ** 2), { fallen: [[-1, t(r`Das ist $f(1)$. Ändere noch das Vorzeichen.`, r`Eso es $f(1)$. Falta cambiar el signo.`, r`That is $f(1)$. You still have to change the sign.`)]] }),
        wahl(t('Was folgt daraus?', '¿Qué se deduce?', 'What follows?'), [t('Zara hat recht.', 'Zara tiene razón.', 'Zara is right.'), t('Zara hat nicht recht.', 'Zara no tiene razón.', 'Zara is wrong.'), t('Man muss noch weitere Werte prüfen.', 'Hay que comprobar más valores.', 'You have to check more values.')], 1, () => (Math.abs((-1) ** 3 - 2 + (1 - 2)) < 1e-9 ? 0 : 1),
          { warum: [t('Die beiden Werte müssten gleich sein.', 'Los dos valores tendrían que ser iguales.', 'The two values would have to be equal.'), null, t('Zum Widerlegen reicht eine einzige Stelle.', 'Para refutar basta un solo valor.', 'To disprove it, a single value is enough.')] }),
      ],
      tipp: t(r`Für Symmetrie zum Ursprung müssten $f(-1)$ und $-f(1)$ gleich sein.`, r`Para la simetría respecto del origen $f(-1)$ y $-f(1)$ tendrían que ser iguales.`, r`For symmetry about the origin, $f(-1)$ and $-f(1)$ would have to be equal.`),
      schritte: [
        s(t('Beide Werte', 'Los dos valores', 'Both values'), r`$$f(-1)=(-1)^3-2\mal(-1)^2=-3$$`, r`$$-f(1)=-(1-2)=1$$`),
        s(t('Vergleichen', 'Comparar', 'Compare'), t(r`$-3\ne1$. Die Behauptung ist widerlegt. Schuld ist der gerade Exponent in $-2x^2$.`, r`$-3\ne1$. La afirmación queda refutada. La causa es el exponente par en $-2x^2$.`, r`$-3\ne1$. The claim is disproved. The even exponent in $-2x^2$ is to blame.`)),
      ] },
    { id: 'achse', niveau: 2, punkte: 3, rechner: false,
      titel: t('Die Achse einer Parabel', 'El eje de una parábola', 'The axis of a parabola'),
      aufgabe: [t(r`Der Graph von $f(x)=x^2-10x+4$ ist symmetrisch zur Geraden $x=a$. Setzt du $a+h$ ein, bleibt $h^2+c$ übrig.`, r`La gráfica de $f(x)=x^2-10x+4$ es simétrica respecto de la recta $x=a$. Al sustituir $a+h$ queda $h^2+c$.`, r`The graph of $f(x)=x^2-10x+4$ is symmetric about the line $x=a$. If you put in $a+h$, you are left with $h^2+c$.`)],
      felder: [
        zahl(r`$a=$`, 5, (m) => m.nullstellen((a) => { const f = (x) => x * x - 10 * x + 4; return f(a + 1) - f(a - 1); })[0], { fallen: [[-5, t(r`Die Klammer $(x-5)$ ist bei $x=+5$ null.`, r`El paréntesis $(x-5)$ vale cero en $x=+5$.`, r`The bracket $(x-5)$ is zero at $x=+5$.`)], [10, t('Halbiere den Wert.', 'Divide el valor entre dos.', 'Halve the value.')]] }),
        zahl(r`$c=$`, -21, () => { const f = (x) => x * x - 10 * x + 4; return f(5 + 2) - 2 ** 2; }, { fallen: [[-25, t(r`Vergiss die $+4$ nicht.`, r`No olvides el $+4$.`, r`Do not forget the $+4$.`)], [29, t(r`$-10\mal5=-50$, nicht $0$.`, r`$-10\mal5=-50$, no $0$.`, r`$-10\mal5=-50$, not $0$.`)]] }),
      ],
      tipp: t(r`Die Glieder mit einfachem $h$ müssen wegfallen: $2ah-10h=0$.`, r`Los términos con $h$ sola deben desaparecer: $2ah-10h=0$.`, r`The terms with a single $h$ must disappear: $2ah-10h=0$.`),
      schritte: [
        s(t(r`$a+h$ einsetzen`, r`Sustituir $a+h$`, r`Put in $a+h$`), t(r`Aus $(a+h)^2$ entsteht $2ah$, aus $-10\mul(a+h)$ entsteht $-10h$. Beides hebt sich für $a=5$ auf.`, r`De $(a+h)^2$ sale $2ah$ y de $-10\mul(a+h)$ sale $-10h$. Se cancelan para $a=5$.`, r`$(a+h)^2$ gives $2ah$, and $-10\mul(a+h)$ gives $-10h$. They cancel for $a=5$.`)),
        s(t(r`Mit $a=5$ rechnen`, r`Calcular con $a=5$`, r`Calculate with $a=5$`), r`$$\begin{aligned}f(5+h)&=25+10h+h^2-50-10h+4\\&=h^2-21\end{aligned}$$`),
        s(t('Schluss', 'Conclusión', 'Conclusion'), t(r`Für $-h$ kommt wegen $(-h)^2=h^2$ derselbe Wert heraus. Also gilt $f(5+h)=f(5-h)$.`, r`Para $-h$ resulta el mismo valor, porque $(-h)^2=h^2$. Por tanto, $f(5+h)=f(5-h)$.`, r`For $-h$ you get the same value, because $(-h)^2=h^2$. So $f(5+h)=f(5-h)$.`)),
      ] },
    { id: 'wert-erschliessen', niveau: 2, punkte: 2, rechner: false,
      titel: t('Einen Wert erschließen', 'Deducir un valor', 'Working out a value'),
      aufgabe: [t(r`Der Graph einer Funktion $f$ ist punktsymmetrisch zu $\pt{P}{3}{4}$. Außerdem ist $f(5)=10$. Den Funktionsterm kennst du nicht.`, r`La gráfica de una función $f$ es simétrica respecto del punto $\pt{P}{3}{4}$. Además, $f(5)=10$. No conoces la expresión de la función.`, r`The graph of a function $f$ is symmetric about the point $\pt{P}{3}{4}$. Also, $f(5)=10$. You do not know the expression.`)],
      felder: [
        zahl(r`$f(1)=$`, -2, () => { const f = (x) => 3 * (x - 3) + 4; return f(1); }, { fallen: [[10, t(r`Das wäre Achsensymmetrie zu $x=3$.`, r`Eso sería simetría respecto del eje $x=3$.`, r`That would be symmetry about the line $x=3$.`)], [-10, t(r`Das wäre richtig, wenn $P$ auf der Höhe $0$ läge.`, r`Sería correcto si $P$ estuviera a la altura $0$.`, r`That would be right if $P$ were at height $0$.`)]] }),
      ],
      tipp: t(r`$1$ und $5$ liegen gleich weit von $3$ entfernt.`, r`$1$ y $5$ están a la misma distancia de $3$.`, r`$1$ and $5$ are the same distance from $3$.`),
      schritte: [
        s(t('Bedingung aufschreiben', 'Escribir la condición', 'Write down the condition'), t(r`Mit $a=3$, $h=2$ und $b=4$:`, r`Con $a=3$, $h=2$ y $b=4$:`, r`With $a=3$, $h=2$ and $b=4$:`), r`$$f(5)+f(1)=2\mal4$$`),
        s(t('Auflösen', 'Despejar', 'Solve'), r`$$f(1)=8-10=-2$$`),
      ] },
    { id: 'punkt', niveau: 3, punkte: 5, rechner: false,
      titel: t('Symmetrie zu einem Punkt zeigen', 'Demostrar la simetría respecto de un punto', 'Showing symmetry about a point'),
      aufgabe: [t(r`Der Graph von $f(x)=x^3-9x^2+20x-8$ ist punktsymmetrisch zu einem Punkt $\pt{P}{3}{b}$. Bestimme $b$ und weise die Symmetrie nach.`, r`La gráfica de $f(x)=x^3-9x^2+20x-8$ es simétrica respecto de un punto $\pt{P}{3}{b}$. Halla $b$ y demuestra la simetría.`, r`The graph of $f(x)=x^3-9x^2+20x-8$ is symmetric about a point $\pt{P}{3}{b}$. Find $b$ and prove the symmetry.`)],
      felder: [
        zahl(r`$b=$`, -2, () => { const f = (x) => x ** 3 - 9 * x * x + 20 * x - 8; return (f(3 + 1.7) + f(3 - 1.7)) / 2; }),
        wahl(r`$f(3+h)=$`, [r`$h^3-9h^2+20h-2$`, r`$h^3-7h-2$`, r`$h^3+7h-2$`, r`$h^3-7h-8$`], 1, (m) => m.eine((h) => { const x = 3 + h; return x ** 3 - 9 * x * x + 20 * x - 8; }, ['h']),
          { warum: [t(r`Ersetze jedes $x$ durch $3+h$ und multipliziere aus.`, r`Cambia cada $x$ por $3+h$ y desarrolla.`, r`Replace every $x$ by $3+h$ and expand.`), null, t(r`$27h-54h+20h$ ist negativ.`, r`$27h-54h+20h$ es negativo.`, r`$27h-54h+20h$ is negative.`), t(r`Für $h=0$ muss $f(3)$ herauskommen.`, r`Para $h=0$ debe salir $f(3)$.`, r`For $h=0$ you must get $f(3)$.`)] }),
        zahl(r`$f(3+h)+f(3-h)=$`, -4, () => { const f = (x) => x ** 3 - 9 * x * x + 20 * x - 8; return f(3 + 0.6) + f(3 - 0.6); }, { fallen: [[0, t(r`Die $-2$ kommt in beiden Termen vor.`, r`El $-2$ aparece en las dos expresiones.`, r`The $-2$ appears in both expressions.`)]] }),
      ],
      tipp: t(r`$P$ liegt selbst auf dem Graphen. Also ist $b=f(3)$.`, r`$P$ está en la gráfica. Por tanto, $b=f(3)$.`, r`$P$ itself lies on the graph. So $b=f(3)$.`),
      schritte: [
        s(t(r`$b$ berechnen`, r`Calcular $b$`, r`Calculate $b$`), r`$$f(3)=27-81+60-8=-2$$`),
        s(t(r`$3+h$ einsetzen`, r`Sustituir $3+h$`, r`Put in $3+h$`), t(r`Multipliziere jeden Teil aus:`, r`Desarrolla cada parte:`, r`Expand each part:`), r`$$(3+h)^3=27+27h+9h^2+h^3$$`, r`$$-9\mul(3+h)^2=-81-54h-9h^2$$`, r`$$20\mul(3+h)=60+20h$$`, t(r`Vor $h^2$ steht $9-9=0$, vor $h$ steht $27-54+20=-7$. Also:`, r`Delante de $h^2$ queda $9-9=0$ y delante de $h$ queda $27-54+20=-7$. Por tanto:`, r`In front of $h^2$ we get $9-9=0$, in front of $h$ we get $27-54+20=-7$. So:`), r`$$f(3+h)=h^3-7h-2$$`),
        s(t(r`$3-h$ einsetzen`, r`Sustituir $3-h$`, r`Put in $3-h$`), r`$$f(3-h)=-h^3+7h-2$$`),
        s(t('Addieren', 'Sumar', 'Add'), r`$$f(3+h)+f(3-h)=-4$$`, t(r`Das ist $2\mal(-2)$, also $2b$ für jedes $h$. Damit ist die Symmetrie gezeigt.`, r`Eso es $2\mal(-2)$, es decir, $2b$ para cualquier $h$. Queda demostrada la simetría.`, r`That is $2\mal(-2)$, so $2b$ for every $h$. This proves the symmetry.`)),
      ] },
  ],
};
