import { t, r, s, zahl, menge, wahl } from '../../../helfer.mjs';

const f0 = (x) => 2 * x, g0 = (x) => 2 * x * x - 4;
const f1 = (x) => 4 * x - x * x, g1 = (x) => 2 * x * x - 2 * x;
const f2 = (x) => x * x / 3 + 1, g2 = () => 1; // Beispiel mit f ≥ g auf [1;4] und der Fläche 7
const f3 = (x) => 3 * x ** 3 - 15 * x * x + 20 * x, g3 = (x) => 2 * x;
const f4 = (x) => x * x, g4 = (x) => x ** 4 - 3 * x * x;
const minus = (f, g) => (x) => f(x) - g(x);
const segment = (m, a) => m.flaeche((x) => a * x - x * x, 0, a);

export default {
  id: 'flaeche-zwischen-graphen', reihe: 75, bereich: 'integrale', farbe: 'petrol', vorher: ['stammfunktion', 'klasse-11/gleichungen'],
  slug: t('flaeche-zwischen-graphen', 'area-entre-graficas', 'area-between-graphs'),
  titel: t('Fläche zwischen zwei Graphen', 'Área entre dos gráficas', 'Area between two graphs'),
  kurz: t(
    'Schnittstellen finden, oben minus unten rechnen und Teilflächen richtig addieren.',
    'Hallar los cortes, restar «arriba menos abajo» y sumar bien las partes.',
    'Find where the graphs meet, take upper minus lower and add the parts correctly.',
  ),
  suche: t(
    'Flächeninhalt eingeschlossen Integral Differenzfunktion Schnittstellen Schnittpunkte Teilflächen oben unten Symmetrie',
    'área encerrada integral diferencia de funciones puntos de corte intersección simetría región',
    'enclosed area integral difference of functions points of intersection region symmetry curves',
  ),
  merke: [
    { titel: t('Oben minus unten', 'Arriba menos abajo', 'Upper minus lower'), text: [
      t(r`Liegt der Graph von $f$ zwischen $a$ und $b$ nirgends unter dem von $g$, dann ist der Flächeninhalt dazwischen`, r`Si entre $a$ y $b$ la gráfica de $f$ nunca está por debajo de la de $g$, el área entre ambas es`, r`If the graph of $f$ is never below the graph of $g$ between $a$ and $b$, the area between them is`),
      r`$$A=\int_a^b\big(f(x)-g(x)\big)\,dx$$`,
    ] },
    { titel: t('Eingeschlossene Fläche', 'Región encerrada', 'Enclosed region'), text: [t(
      r`Die Grenzen sind Schnittstellen: Löse $f(x)=g(x)$. Prüfe zwischen je zwei Schnittstellen, welcher Graph oben liegt. Wechselt das, rechnest du jedes Stück einzeln und addierst die Beträge.`,
      r`Los límites son los puntos de corte: resuelve $f(x)=g(x)$. Entre cada dos cortes, comprueba qué gráfica está arriba. Si cambia, calcula cada trozo por separado y suma los valores absolutos.`,
      r`The limits are where the graphs meet: solve $f(x)=g(x)$. Between each pair of these values, check which graph is on top. If that changes, work out each part separately and add the absolute values.`)] },
    { titel: t('Die x-Achse spielt keine Rolle', 'El eje x no importa', 'The x-axis does not matter'), text: [t(
      'Es zählt nur der Abstand der beiden Graphen. Ob ein Teil der Fläche unter der x-Achse liegt, ändert an der Rechnung nichts.',
      'Solo cuenta la distancia entre las dos gráficas. Que una parte de la región esté por debajo del eje x no cambia el cálculo.',
      'Only the distance between the two graphs counts. It makes no difference to the calculation if part of the region is below the x-axis.')] },
    { titel: t('Symmetrie spart Arbeit', 'La simetría ahorra trabajo', 'Symmetry saves work'), text: [t(
      r`Sind beide Graphen symmetrisch zur $y$-Achse, genügt die rechte Hälfte. Verdopple am Ende.`,
      r`Si las dos gráficas son simétricas respecto al eje $y$, basta con la mitad derecha. Al final, duplica.`,
      r`If both graphs are symmetrical about the $y$-axis, the right-hand half is enough. Double it at the end.`)] },
  ],
  beispiel: {
    aufgabe: [t(
      r`Die Gerade $f(x)=2x$ und die Parabel $g(x)=2x^2-4$ schließen eine Fläche ein. Wie groß ist sie?`,
      r`La recta $f(x)=2x$ y la parábola $g(x)=2x^2-4$ encierran una región. ¿Cuánto mide su área?`,
      r`The line $f(x)=2x$ and the parabola $g(x)=2x^2-4$ enclose a region. What is its area?`)],
    schritte: [
      s(t('Schnittstellen', 'Puntos de corte', 'Where they meet'), r`$$2x^2-4=2x$$`, r`$$2\mul(x+1)\mul(x-2)=0$$`, t(r`Die Graphen treffen sich bei $x=-1$ und bei $x=2$.`, r`Las gráficas se cortan en $x=-1$ y en $x=2$.`, r`The graphs meet at $x=-1$ and at $x=2$.`)),
      s(t('Wer liegt oben?', '¿Cuál está arriba?', 'Which one is on top?'), t(r`Teste eine Stelle dazwischen: $f(0)=0$ und $g(0)=-4$. Die Gerade liegt oben.`, r`Prueba un valor intermedio: $f(0)=0$ y $g(0)=-4$. La recta está arriba.`, r`Test a value in between: $f(0)=0$ and $g(0)=-4$. The line is on top.`)),
      s(t('Differenz und Stammfunktion', 'Diferencia y primitiva', 'Difference and antiderivative'), r`$$f(x)-g(x)=-2x^2+2x+4$$`, r`$$D(x)=-\frac{2x^3}{3}+x^2+4x$$`),
      s(t('Grenzen einsetzen', 'Sustituir los límites', 'Substitute the limits'), r`$$D(2)=\frac{20}{3},\quad D(-1)=-\frac73$$`, r`$$A=\frac{20}{3}-\left(-\frac73\right)=9$$`),
    ],
    bild: {
      plot: { x: [-3, 4], y: [-5, 6], flaechen: [{ f: f0, g: g0, von: -1, bis: 2 }], kurven: [{ f: f0, n: 'f', nx: 2.6, ny: 14 }, { f: g0, stil: 'sek', n: 'g', nx: -2.1, ny: 4 }], punkte: [{ x: -1, y: -2 }, { x: 2, y: 4 }] },
      alt: t('Gerade f und Parabel g schneiden sich bei −1 und 2; die Fläche dazwischen liegt teils über, teils unter der x-Achse', 'La recta f y la parábola g se cortan en −1 y 2; la región entre ambas está en parte por encima y en parte por debajo del eje x', 'The line f and the parabola g meet at −1 and 2; the region between them is partly above and partly below the x-axis'),
    },
    antwort: t(r`Gerade und Parabel schließen $9$ Flächeneinheiten ein.`, r`La recta y la parábola encierran $9$ unidades cuadradas.`, r`The line and the parabola enclose $9$ square units.`),
  },
  fehler: [
    { titel: t('Über einen Wechsel hinweg integrieren', 'Integrar pasando por un cambio', 'Integrating across a change'), text: [t(
      'Tauschen die Graphen die Plätze, heben sich die Teilflächen im Integral zum Teil auf. Teile an der Schnittstelle.',
      'Si las gráficas intercambian su posición, las partes se compensan en la integral. Divide en el punto de corte.',
      'If the graphs swap places, the parts partly cancel in the integral. Split at the point where they meet.')] },
    { titel: t('Klammern vergessen', 'Olvidar los paréntesis', 'Forgetting the brackets'), text: [t(
      r`Aus $f(x)-(x^2-3x)$ wird $f(x)-x^2+3x$. Das Minus gilt für den ganzen Term.`,
      r`De $f(x)-(x^2-3x)$ sale $f(x)-x^2+3x$. El menos vale para toda la expresión.`,
      r`$f(x)-(x^2-3x)$ becomes $f(x)-x^2+3x$. The minus sign applies to the whole expression.`)] },
    { titel: t('Nullstellen statt Schnittstellen', 'Ceros en lugar de cortes', 'Zeros instead of intersections'), text: [t(
      r`Die Grenzen kommen aus $f(x)=g(x)$, nicht aus $f(x)=0$.`,
      r`Los límites salen de $f(x)=g(x)$, no de $f(x)=0$.`,
      r`The limits come from $f(x)=g(x)$, not from $f(x)=0$.`)] },
  ],
  aufgaben: [
    {
      id: 'brosche', niveau: 1, punkte: 5, rechner: false,
      titel: t('Eine Brosche wie ein Blatt', 'Un broche con forma de hoja', 'A leaf-shaped brooch'),
      aufgabe: [
        t(r`Der Umriss einer Brosche besteht aus zwei Parabelbögen: $f(x)=4x-x^2$ und $g(x)=2x^2-2x$. Eine Einheit ist ein Zentimeter.`, r`El contorno de un broche está formado por dos arcos de parábola: $f(x)=4x-x^2$ y $g(x)=2x^2-2x$. Una unidad es un centímetro.`, r`The outline of a brooch consists of two parabolic arcs: $f(x)=4x-x^2$ and $g(x)=2x^2-2x$. One unit is one centimetre.`),
        { plot: { x: [-1, 3], y: [-1, 5], flaechen: [{ f: f1, g: g1, von: 0, bis: 2 }], kurven: [{ f: f1, von: 0, bis: 2, n: 'f', nx: 0.1, ny: -52 }, { f: g1, von: 0, bis: 2, stil: 'sek', n: 'g', nx: 1.3, ny: 14 }] }, alt: t('Die Bögen f oben und g unten bilden ein Blatt zwischen ihren beiden gemeinsamen Punkten', 'Los arcos f arriba y g abajo forman una hoja entre sus dos puntos comunes', 'The arcs f above and g below form a leaf between their two common points') },
      ],
      felder: [
        menge(t('Schnittstellen der beiden Bögen', 'Valores de x donde se cortan los arcos', 'Values of x where the arcs meet'), [0, 2], (m) => m.nullstellen(minus(f1, g1))),
        zahl(t('Flächeninhalt der Brosche in Quadratzentimetern', 'Área del broche en centímetros cuadrados', 'Area of the brooch in square centimetres'), 4, (m) => m.flaeche(minus(f1, g1), 0, 2), { fallen: [
          [-4, t('Du hast unten minus oben gerechnet.', 'Calculaste abajo menos arriba.', 'You took lower minus upper.'), (m) => m.integral(minus(g1, f1), 0, 2)],
          [5.33, t(r`Das ist nur die Fläche unter $f$. Ziehe $g$ ab.`, r`Esa es solo el área bajo $f$. Resta $g$.`, r`That is only the area below $f$. Subtract $g$.`), (m) => m.integral(f1, 0, 2)]] }),
        zahl(t(r`Die Brosche ist überall $2$ mm dick. Wie viele Kubikzentimeter Silber braucht man?`, r`El broche tiene $2$ mm de grosor en todas partes. ¿Cuántos centímetros cúbicos de plata se necesitan?`, r`The brooch is $2$ mm thick throughout. How many cubic centimetres of silver are needed?`), 0.8, (m) => (m.flaeche(minus(f1, g1), 0, 2) * 100 * 2) / 1000, { fallen: [
          [8, t(r`Rechne die Dicke zuerst in Zentimeter um.`, r`Convierte primero el grosor a centímetros.`, r`Convert the thickness to centimetres first.`), () => 4 * 2]] }),
      ],
      tipp: t(r`Setze beide Terme gleich und bringe alles auf eine Seite. Dann kannst du $3x$ ausklammern.`, r`Iguala las dos expresiones y pasa todo a un lado. Entonces puedes sacar $3x$ como factor común.`, r`Set both expressions equal and bring everything to one side. Then you can factor out $3x$.`),
      schritte: [
        s(t('Schnittstellen', 'Puntos de corte', 'Where they meet'), r`$$4x-x^2=2x^2-2x$$`, r`$$6x-3x^2=3x\mul(2-x)=0$$`, t(r`Also $x=0$ und $x=2$.`, r`Es decir, $x=0$ y $x=2$.`, r`So $x=0$ and $x=2$.`)),
        s(t('Oben minus unten', 'Arriba menos abajo', 'Upper minus lower'), t(r`$f$ liegt oben. Die Differenz ist $6x-3x^2$:`, r`$f$ está arriba. La diferencia es $6x-3x^2$:`, r`$f$ is on top. The difference is $6x-3x^2$:`), r`$$\begin{aligned}&\int_0^2(6x-3x^2)\,dx\\&=\Big[3x^2-x^3\Big]_0^2\\&=12-8=4\end{aligned}$$`),
        s(t('Silber', 'Plata', 'Silver'), t(r`$2$ mm sind $0.2$ cm:`, r`$2$ mm son $0.2$ cm:`, r`$2$ mm is $0.2$ cm:`), r`$$4\mal0.2=0.8$$`),
      ],
    },
    {
      id: 'verschieben', niveau: 1, punkte: 3, rechner: false,
      titel: t('Verschieben und strecken', 'Desplazar y estirar', 'Shifting and stretching'),
      aufgabe: [t(
        r`Auf $\iv{1}{4}$ liegt der Graph von $f$ über dem von $g$. Die Fläche zwischen ihnen hat dort den Inhalt $7$. Jede Frage geht wieder von diesen beiden Graphen aus.`,
        r`En $\iv{1}{4}$ la gráfica de $f$ está por encima de la de $g$. El área entre ellas en ese intervalo es $7$. Cada pregunta parte de nuevo de estas dos gráficas.`,
        r`On $\iv{1}{4}$ the graph of $f$ is above the graph of $g$. The area between them there is $7$. Each question starts again from these two graphs.`)],
      felder: [
        zahl(t(r`Beide Graphen werden um $5$ nach unten verschoben. Neuer Inhalt:`, r`Las dos gráficas se desplazan $5$ hacia abajo. Nueva área:`, r`Both graphs are shifted down by $5$. New area:`), 7, (m) => m.integral(minus((x) => f2(x) - 5, (x) => g2(x) - 5), 1, 4), { fallen: [
          [2, t('Beide Graphen wandern gemeinsam. Ihr Abstand bleibt gleich.', 'Las dos gráficas se mueven juntas. La distancia entre ellas no cambia.', 'Both graphs move together. The distance between them stays the same.'), () => 7 - 5]] }),
        zahl(t(r`Nur $f$ wird um $2$ nach oben verschoben. Neuer Inhalt:`, r`Solo $f$ se desplaza $2$ hacia arriba. Nueva área:`, r`Only $f$ is shifted up by $2$. New area:`), 13, (m) => m.integral(minus((x) => f2(x) + 2, g2), 1, 4), { fallen: [
          [9, t(r`Es kommt ein Streifen der Höhe $2$ dazu. Wie breit ist er?`, r`Se añade una franja de altura $2$. ¿Qué ancho tiene?`, r`A strip of height $2$ is added. How wide is it?`), () => 7 + 2]] }),
        zahl(t(r`Alle Werte von $f$ und von $g$ werden verdoppelt. Neuer Inhalt:`, r`Se duplican todos los valores de $f$ y de $g$. Nueva área:`, r`All values of $f$ and of $g$ are doubled. New area:`), 14, (m) => m.integral(minus((x) => 2 * f2(x), (x) => 2 * g2(x)), 1, 4), { fallen: [
          [28, t('Nur die Höhen verdoppeln sich, nicht die Breite.', 'Solo se duplican las alturas, no el ancho.', 'Only the heights are doubled, not the width.'), () => 7 * 2 * 2],
          [7, t('Auch der Abstand der Graphen verdoppelt sich.', 'También se duplica la distancia entre las gráficas.', 'The distance between the graphs is doubled too.'), () => 7]] }),
      ],
      tipp: t(r`Schreibe jedes Mal auf, was aus $f(x)-g(x)$ wird.`, r`Escribe cada vez en qué se convierte $f(x)-g(x)$.`, r`Each time, write down what $f(x)-g(x)$ turns into.`),
      schritte: [
        s(t('Beide verschieben', 'Desplazar las dos', 'Shift both'), r`$$\begin{aligned}&(f(x)-5)-(g(x)-5)\\&=f(x)-g(x)\end{aligned}$$`, t(r`Der Inhalt bleibt $7$.`, r`El área sigue siendo $7$.`, r`The area is still $7$.`)),
        s(t('Nur f verschieben', 'Desplazar solo f', 'Shift only f'), t(r`Die Differenz wächst überall um $2$. Der neue Streifen ist $3$ breit:`, r`La diferencia crece en $2$ en todas partes. La nueva franja mide $3$ de ancho:`, r`The difference grows by $2$ everywhere. The new strip is $3$ wide:`), r`$$7+3\mal2=13$$`),
        s(t('Beide verdoppeln', 'Duplicar las dos', 'Double both'), t(r`Aus $f(x)-g(x)$ wird $2f(x)-2g(x)$, also das Doppelte:`, r`$f(x)-g(x)$ se convierte en $2f(x)-2g(x)$, es decir, el doble:`, r`$f(x)-g(x)$ becomes $2f(x)-2g(x)$, which is twice as much:`), r`$$2\mal7=14$$`),
      ],
    },
    {
      id: 'zwei-stuecke', niveau: 2, punkte: 6, rechner: true,
      titel: t('Die Graphen tauschen die Plätze', 'Las gráficas cambian de lugar', 'The graphs swap places'),
      aufgabe: [t(
        r`Die Graphen von $f(x)=3x^3-15x^2+20x$ und $g(x)=2x$ schließen zwei Flächenstücke ein.`,
        r`Las gráficas de $f(x)=3x^3-15x^2+20x$ y $g(x)=2x$ encierran dos regiones.`,
        r`The graphs of $f(x)=3x^3-15x^2+20x$ and $g(x)=2x$ enclose two regions.`)],
      felder: [
        menge(t('Alle Schnittstellen', 'Todos los valores de x de corte', 'All values of x where they meet'), [0, 2, 3], (m) => m.nullstellen(minus(f3, g3))),
        zahl(r`$\int_0^3\big(f(x)-g(x)\big)\,dx=$`, 6.75, (m) => m.integral(minus(f3, g3), 0, 3), { fallen: [
          [9.25, t('Das ist der Flächeninhalt. Im Integral zählt das zweite Stück negativ.', 'Esa es el área. En la integral, el segundo trozo cuenta como negativo.', 'That is the area. In the integral the second part counts as negative.'), (m) => m.flaeche(minus(f3, g3), 0, 3)]] }),
        zahl(t('Inhalt beider Flächenstücke zusammen', 'Área de las dos regiones juntas', 'Area of both regions together'), 9.25, (m) => m.flaeche(minus(f3, g3), 0, 3), { fallen: [
          [6.75, t(r`Bei $x=2$ tauschen die Graphen die Plätze. Rechne beide Stücke einzeln.`, r`En $x=2$ las gráficas cambian de lugar. Calcula cada trozo por separado.`, r`The graphs swap places at $x=2$. Work out each part separately.`), (m) => m.integral(minus(f3, g3), 0, 3)],
          [8, t('Das ist nur das erste Stück.', 'Eso es solo el primer trozo.', 'That is only the first part.'), (m) => m.flaeche(minus(f3, g3), 0, 2)]] }),
      ],
      tipp: t(r`In der Differenz kannst du $3x$ ausklammern.`, r`En la diferencia puedes sacar $3x$ como factor común.`, r`You can factor out $3x$ in the difference.`),
      schritte: [
        s(t('Schnittstellen', 'Puntos de corte', 'Where they meet'), r`$$\begin{aligned}&f(x)-g(x)\\&=3x^3-15x^2+18x\\&=3x\mul(x^2-5x+6)\\&=3x\mul(x-2)\mul(x-3)\end{aligned}$$`, t(r`Also $x=0$, $x=2$ und $x=3$.`, r`Es decir, $x=0$, $x=2$ y $x=3$.`, r`So $x=0$, $x=2$ and $x=3$.`)),
        s(t('Stammfunktion der Differenz', 'Primitiva de la diferencia', 'Antiderivative of the difference'), r`$$D(x)=\frac34x^4-5x^3+9x^2$$`, r`$$D(0)=0,\quad D(2)=8$$`, r`$$D(3)=6.75$$`),
        s(t('Integral', 'Integral', 'Integral'), r`$$\int_0^3(3x^3-15x^2+18x)\,dx=6.75$$`),
        s(t('Flächeninhalt', 'Área', 'Area'), r`$$|8-0|+|6.75-8|=9.25$$`, t(r`Von $0$ bis $2$ liegt $f$ oben, von $2$ bis $3$ liegt $g$ oben.`, r`De $0$ a $2$ está arriba $f$; de $2$ a $3$, $g$.`, r`From $0$ to $2$, $f$ is on top; from $2$ to $3$, $g$ is.`),
          { plot: { x: [-1, 4], y: [-1, 9], flaechen: [{ f: f3, g: g3, von: 0, bis: 2 }, { f: g3, g: f3, von: 2, bis: 3, stil: 'sek' }], kurven: [{ f: f3, n: 'f', nx: 1.2, ny: -10 }, { f: g3, stil: 'sek', n: 'g', nx: 3.4, ny: 16 }], punkte: [{ x: 0, y: 0 }, { x: 2, y: 4 }, { x: 3, y: 6 }] },
            alt: t('Der Graph von f liegt zwischen 0 und 2 über der Geraden g und zwischen 2 und 3 knapp darunter', 'La gráfica de f está por encima de la recta g entre 0 y 2, y un poco por debajo entre 2 y 3', 'The graph of f is above the line g between 0 and 2, and slightly below it between 2 and 3') }),
      ],
    },
    {
      id: 'nur-beruehrt', niveau: 2, punkte: 5, rechner: true,
      titel: t('Berühren oder kreuzen?', '¿Se tocan o se cruzan?', 'Touching or crossing?'),
      aufgabe: [t(
        r`Gegeben sind $f(x)=x^2$ und $g(x)=x^4-3x^2$. Beide Graphen sind symmetrisch zur $y$-Achse.`,
        r`Sean $f(x)=x^2$ y $g(x)=x^4-3x^2$. Las dos gráficas son simétricas respecto al eje $y$.`,
        r`Let $f(x)=x^2$ and $g(x)=x^4-3x^2$. Both graphs are symmetrical about the $y$-axis.`)],
      felder: [
        menge(t('Alle gemeinsamen Stellen der Graphen', 'Todos los valores de x comunes a las gráficas', 'All values of x where the graphs meet'), [-2, 0, 2], (m) => m.nullstellen(minus(f4, g4), -4, 5)),
        wahl(t(r`Was passiert bei $x=0$?`, r`¿Qué ocurre en $x=0$?`, r`What happens at $x=0$?`), [
          t(r`Links davon liegt $f$ oben, rechts davon $g$.`, r`A la izquierda está arriba $f$; a la derecha, $g$.`, r`To the left $f$ is on top, to the right $g$ is.`),
          t(r`Die Graphen berühren sich, und $f$ liegt auf beiden Seiten oben.`, r`Las gráficas se tocan y $f$ está arriba a ambos lados.`, r`The graphs touch, and $f$ is on top on both sides.`),
          t(r`Die Graphen berühren sich, und $g$ liegt auf beiden Seiten oben.`, r`Las gráficas se tocan y $g$ está arriba a ambos lados.`, r`The graphs touch, and $g$ is on top on both sides.`),
        ], 1, () => [[1, -1], [1, 1], [-1, -1]].findIndex((v) => [-0.5, 0.5].every((x, i) => Math.sign(f4(x) - g4(x)) === v[i])), { warum: [
          t(r`Vergleiche bei $x=1$: $f(1)=1$, aber $g(1)=-2$. Rechts liegt also nicht $g$ oben.`, r`Compara en $x=1$: $f(1)=1$, pero $g(1)=-2$. A la derecha no está arriba $g$.`, r`Compare at $x=1$: $f(1)=1$, but $g(1)=-2$. So $g$ is not on top on the right.`), null,
          t(r`Vergleiche bei $x=1$: $f(1)=1$, aber $g(1)=-2$.`, r`Compara en $x=1$: $f(1)=1$, pero $g(1)=-2$.`, r`Compare at $x=1$: $f(1)=1$, but $g(1)=-2$.`)] }),
        zahl(t('Inhalt der ganzen eingeschlossenen Fläche (zwei Nachkommastellen)', 'Área de toda la región encerrada (dos decimales)', 'Area of the whole enclosed region (two decimal places)'), 8.53, (m) => m.flaeche(minus(f4, g4), -2, 2), { tol: 0.006, fallen: [
          [4.27, t('Das ist nur die rechte Hälfte.', 'Eso es solo la mitad derecha.', 'That is only the right-hand half.'), (m) => m.flaeche(minus(f4, g4), 0, 2)]] }),
      ],
      tipp: t(r`In $4x^2-x^4$ kannst du $x^2$ ausklammern. Welches Vorzeichen hat $x^2$ links und rechts von null?`, r`En $4x^2-x^4$ puedes sacar $x^2$ como factor común. ¿Qué signo tiene $x^2$ a la izquierda y a la derecha de cero?`, r`In $4x^2-x^4$ you can factor out $x^2$. What sign does $x^2$ have to the left and right of zero?`),
      schritte: [
        s(t('Gemeinsame Stellen', 'Valores comunes', 'Common values'), r`$$\begin{aligned}f(x)-g(x)&=4x^2-x^4\\&=x^2\mul(4-x^2)\end{aligned}$$`, t(r`Null wird das für $x=0$, $x=2$ und $x=-2$.`, r`Se anula para $x=0$, $x=2$ y $x=-2$.`, r`This is zero for $x=0$, $x=2$ and $x=-2$.`)),
        s(t('Lage bei null', 'Posición en cero', 'Position at zero'), t(r`Zwischen $-2$ und $2$ sind beide Faktoren positiv, außer bei $x=0$. Die Differenz wechselt dort ihr Vorzeichen nicht. $f$ liegt auf beiden Seiten oben.`, r`Entre $-2$ y $2$ los dos factores son positivos, salvo en $x=0$. Ahí la diferencia no cambia de signo. $f$ está arriba a ambos lados.`, r`Between $-2$ and $2$ both factors are positive, except at $x=0$. The difference does not change sign there. $f$ is on top on both sides.`)),
        s(t('Rechte Hälfte', 'Mitad derecha', 'Right-hand half'), r`$$\begin{aligned}&\int_0^2(4x^2-x^4)\,dx\\&=\Big[\frac43x^3-\frac15x^5\Big]_0^2\\&=\frac{32}{3}-\frac{32}{5}=\frac{64}{15}\end{aligned}$$`),
        s(t('Verdoppeln', 'Duplicar', 'Double it'), r`$$2\mal\frac{64}{15}=\frac{128}{15}\approx8.53$$`,
          { plot: { x: [-3, 3], y: [-3, 5], flaechen: [{ f: f4, g: g4, von: -2, bis: 2 }], kurven: [{ f: f4, n: 'f', nx: 0.6, ny: -28 }, { f: g4, stil: 'sek', n: 'g', nx: 1.5, ny: 14 }], punkte: [{ x: -2, y: 4 }, { x: 0, y: 0 }, { x: 2, y: 4 }] },
            alt: t('Parabel f über dem w-förmigen Graphen g; sie treffen sich bei −2 und 2 und berühren sich im Ursprung', 'Parábola f por encima de la gráfica g con forma de w; se cortan en −2 y 2 y se tocan en el origen', 'Parabola f above the w-shaped graph g; they meet at −2 and 2 and touch at the origin') }),
      ],
    },
    {
      id: 'schar-von-geraden', niveau: 3, punkte: 6, rechner: false,
      titel: t('Die Gerade dreht sich', 'La recta gira', 'The line turns'),
      aufgabe: [t(
        r`Für jedes $a>0$ schließt die Gerade $y=ax$ mit der Parabel $y=x^2$ eine Fläche ein. Ihr Inhalt $F(a)$ hängt von $a$ ab.`,
        r`Para cada $a>0$, la recta $y=ax$ encierra una región con la parábola $y=x^2$. Su área $F(a)$ depende de $a$.`,
        r`For each $a>0$ the line $y=ax$ and the parabola $y=x^2$ enclose a region. Its area $F(a)$ depends on $a$.`)],
      felder: [
        zahl(r`$F(3)=$`, 4.5, (m) => segment(m, 3), { fallen: [
          [9, t('Das ist die Fläche unter der Parabel. Gesucht ist die zwischen Gerade und Parabel.', 'Esa es el área bajo la parábola. Se busca la que está entre la recta y la parábola.', 'That is the area below the parabola. We want the area between the line and the parabola.'), (m) => m.integral((x) => x * x, 0, 3)]] }),
        zahl(t(r`Für welches $a$ ist der Inhalt $36$?`, r`¿Para qué $a$ el área es $36$?`, r`For which $a$ is the area $36$?`), 6, (m) => m.nullstellen((a) => (a > 0 ? m.integral((x) => a * x - x * x, 0, a) : 0) - 36, 5.03, 7.1)[0], { fallen: [
          [3.3, t(r`Du hast den Faktor $\frac16$ vergessen.`, r`Olvidaste el factor $\frac16$.`, r`You forgot the factor $\frac16$.`), () => Math.cbrt(36)]] }),
        zahl(t(r`Du verdoppelst $a$. Mit welchem Faktor wächst der Inhalt?`, r`Duplicas $a$. ¿Por qué factor se multiplica el área?`, r`You double $a$. By what factor does the area grow?`), 8, (m) => segment(m, 2.6) / segment(m, 1.3), { tol: 1e-6, fallen: [
          [2, t(r`Der Inhalt ist nicht proportional zu $a$. Setze $2a$ in die Formel ein.`, r`El área no es proporcional a $a$. Sustituye $2a$ en la fórmula.`, r`The area is not proportional to $a$. Substitute $2a$ into the formula.`), () => 2],
          [6, t(r`$2^3$ ist nicht $2\mal3$.`, r`$2^3$ no es $2\mal3$.`, r`$2^3$ is not $2\mal3$.`), () => 2 * 3]] }),
      ],
      tipp: t(r`Behandle $a$ wie eine feste Zahl. Die zweite Schnittstelle ist $x=a$.`, r`Trata $a$ como un número fijo. El segundo punto de corte está en $x=a$.`, r`Treat $a$ like a fixed number. The second point where they meet is $x=a$.`),
      schritte: [
        s(t('Schnittstellen', 'Puntos de corte', 'Where they meet'), r`$$ax-x^2=x\mul(a-x)=0$$`, t(r`Also $x=0$ und $x=a$. Dazwischen liegt die Gerade oben.`, r`Es decir, $x=0$ y $x=a$. Entre ellos, la recta está arriba.`, r`So $x=0$ and $x=a$. The line is on top between them.`)),
        s(t('Formel für den Inhalt', 'Fórmula del área', 'Formula for the area'), r`$$\begin{aligned}F(a)&=\int_0^a(ax-x^2)\,dx\\&=\frac{a^3}{2}-\frac{a^3}{3}=\frac{a^3}{6}\end{aligned}$$`),
        s(t('Einsetzen', 'Sustituir', 'Substitute'), r`$$\frac{3^3}{6}=\frac{27}{6}=4.5$$`, r`$$\frac{a^3}{6}=36\RA a^3=216$$`, t(r`Also $a=6$.`, r`Entonces $a=6$.`, r`So $a=6$.`)),
        s(t('Verdoppeln', 'Duplicar', 'Double it'), r`$$\frac{(2a)^3}{6}=8\mul\frac{a^3}{6}$$`, t(r`Der Inhalt wird achtmal so groß.`, r`El área se multiplica por ocho.`, r`The area becomes eight times as large.`),
          { plot: { x: [-1, 4], y: [-1, 10], sy: 2, flaechen: [{ f: (x) => 3 * x, g: (x) => x * x, von: 0, bis: 3 }], kurven: [{ f: (x) => x * x, stil: 'sek' }, { f: (x) => 2 * x, stil: 'hilf', n: 'a = 2', nx: 2.7, ny: 20 }, { f: (x) => 3 * x, n: 'a = 3', nx: 0.5, ny: -70 }], punkte: [{ x: 3, y: 9 }, { x: 2, y: 4 }] },
            alt: t('Parabel mit zwei Geraden durch den Ursprung; die steilere schließt mit der Parabel eine deutlich größere Fläche ein', 'Parábola con dos rectas por el origen; la más inclinada encierra con la parábola una región bastante mayor', 'Parabola with two lines through the origin; the steeper one encloses a much larger region with the parabola') }),
      ],
    },
  ],
};
