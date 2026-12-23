import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

/** Löst ax+by=c, dx+ey=f durch Probieren auf einem feinen Gitter; liefert [x, y] */
const probieren = (g1, g2, bis = 50, schritt = 0.25) => { for (let x = -bis; x <= bis; x += schritt) for (let y = -bis; y <= bis; y += schritt) if (Math.abs(g1(x, y)) < 1e-9 && Math.abs(g2(x, y)) < 1e-9) return [x, y]; return [NaN, NaN]; };
const WIEVIELE = [t('keine', 'ninguna', 'none'), t('genau eine', 'exactamente una', 'exactly one'), t('unendlich viele', 'infinitas', 'infinitely many')];
/** Lösungsanzahl von ax+by=c, dx+ey=f */
const anzahl = ([a, b, c], [d, e, f]) => (a * e !== b * d ? 1 : a * f === c * d && b * f === c * e ? 2 : 0);
/** Kistenturm: Höhen von unten nach oben, Fläche 'sek' für rote Kisten */
const turm = (x, kisten) => { let y = 0; return kisten.map(([h, stil]) => { const e = [[x, y], [x + 3, y], [x + 3, y + h], [x, y + h]]; y += h; return { ecken: e, stil }; }); };
const rand = (fl) => fl.flatMap(({ ecken: e }) => e.map((p, i) => ({ von: p, nach: e[(i + 1) % 4] })));
const TUERME = [...turm(0, [[1.4], [1.4], [1.4], [1.3, 'sek'], [1.3, 'sek']]), ...turm(6, [[1.4], [1.3, 'sek'], [1.3, 'sek'], [1.3, 'sek'], [1.3, 'sek']])];
const namen = TUERME.map(({ ecken: e, stil }) => ({ p: [e[0][0] + 1.5, (e[0][1] + e[2][1]) / 2], n: stil ? 'y' : 'x', lage: 'm' }));

export default {
  id: 'lineare-gleichungssysteme', reihe: 90, bereich: 'gleichungen', farbe: 'rot', vorher: ['lineare-gleichungen', 'geraden-vergleichen'],
  slug: t('lineare-gleichungssysteme', 'sistemas-de-ecuaciones', 'simultaneous-equations'),
  titel: t('Lineare Gleichungssysteme', 'Sistemas de ecuaciones lineales', 'Simultaneous linear equations'),
  kurz: t(
    'Zwei Unbekannte, zwei Gleichungen: gleichsetzen, einsetzen oder addieren.',
    'Dos incógnitas, dos ecuaciones: igualar, sustituir o sumar.',
    'Two unknowns, two equations: setting equal, substituting or adding.',
  ),
  suche: t(
    'Gleichungssystem zwei Gleichungen zwei Unbekannte Gleichsetzungsverfahren Einsetzungsverfahren Additionsverfahren Textaufgabe Zahlenpaar Lösungsmenge',
    'sistema de ecuaciones dos incógnitas igualación sustitución reducción método problema par de números conjunto solución',
    'simultaneous equations two unknowns equating substitution elimination method word problem pair of numbers solution set',
  ),
  merke: [
    { titel: t('Was gesucht ist', 'Qué se busca', 'What you are looking for'), text: [
      t(r`Gesucht ist ein **Zahlenpaar** $\pt{}{x}{y}$, das **beide** Gleichungen erfüllt. Im Bild ist es der Schnittpunkt von zwei Geraden, hier $\pt{}{4}{2}$: $4+2=6$ und $4-2=2$.`, r`Se busca un **par de números** $\pt{}{x}{y}$ que cumpla **las dos** ecuaciones. En el dibujo es el punto de corte de dos rectas, aquí $\pt{}{4}{2}$: $4+2=6$ y $4-2=2$.`, r`You are looking for a **pair of numbers** $\pt{}{x}{y}$ that satisfies **both** equations. On a graph it is the intersection point of two lines, here $\pt{}{4}{2}$: $4+2=6$ and $4-2=2$.`),
      { plot: { x: [-1, 7], y: [-1, 7], kurven: [{ f: (x) => 6 - x, n: 'x + y = 6', nx: 0.9, ny: -2 }, { f: (x) => x - 2, stil: 'sek', n: 'x − y = 2', nx: 4.6, ny: 18 }], punkte: [{ x: 4, y: 2, n: 'S', lage: 'o' }] }, alt: t('Die Geraden zu x + y = 6 und x − y = 2 schneiden sich im Punkt (4|2).', 'Las rectas de x + y = 6 y x − y = 2 se cortan en el punto (4; 2).', 'The lines for x + y = 6 and x − y = 2 cross at the point (4, 2).') },
    ] },
    { titel: t('Drei Wege', 'Tres caminos', 'Three methods'), text: [
      t(r`**Gleichsetzen:** Beide Gleichungen beginnen mit $y=\dots$ Dann setzt du die rechten Seiten gleich.`, r`**Igualación:** las dos ecuaciones empiezan con $y=\dots$ Entonces igualas los lados derechos.`, r`**Setting equal:** both equations start with $y=\dots$ Then you set the right-hand sides equal.`),
      t(r`**Einsetzen:** Eine Gleichung beginnt mit $y=\dots$ Setze den Term **mit Klammer** in die andere ein.`, r`**Sustitución:** una ecuación empieza con $y=\dots$ Sustituye la expresión, **entre paréntesis**, en la otra.`, r`**Substituting:** one equation starts with $y=\dots$ Put the expression, **in a bracket**, into the other one.`),
      t(r`**Addieren:** Multipliziere so, dass vor $x$ oder $y$ Gegenzahlen stehen. Beim Addieren fällt diese Variable weg.`, r`**Reducción:** multiplica para que delante de $x$ o de $y$ queden números opuestos. Al sumar, esa variable desaparece.`, r`**Adding (elimination):** multiply so that the numbers in front of $x$ or $y$ are opposites. When you add, that variable disappears.`),
    ] },
    { titel: t('Kein Paar oder unendlich viele', 'Ningún par o infinitos', 'No pair or infinitely many'), text: [
      t(r`Fallen beide Variablen weg, schau auf den Rest. Steht links und rechts dieselbe Zahl, gibt es **unendlich viele** Lösungen: Es ist zweimal dieselbe Gerade. Stehen dort verschiedene Zahlen, gibt es **keine**: Die Geraden sind parallel.`, r`Si desaparecen las dos variables, mira lo que queda. Si a ambos lados está el mismo número, hay **infinitas** soluciones: es dos veces la misma recta. Si son números distintos, no hay **ninguna**: las rectas son paralelas.`, r`If both variables disappear, look at what is left. If the same number is on both sides, there are **infinitely many** solutions: it is the same line twice. If the numbers are different, there are **none**: the lines are parallel.`),
    ] },
    { titel: t('Textaufgaben', 'Problemas de texto', 'Word problems'), text: [
      t(r`Schreibe zuerst auf, wofür $x$ und $y$ stehen, mit Einheit. Suche dann zwei Aussagen im Text: Jede wird eine Gleichung. Mach die Probe **am Text**.`, r`Anota primero qué significan $x$ e $y$, con su unidad. Luego busca dos afirmaciones en el texto: cada una da una ecuación. Comprueba **con el texto**.`, r`First write down what $x$ and $y$ stand for, with units. Then find two statements in the text: each becomes an equation. Check your answer **against the text**.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`In einem Café kosten $3$ Croissants und $2$ Kakaos zusammen $10.50$ €. Ein Croissant und $2$ Kakaos kosten $6.50$ €. Was kostet jedes einzeln?`, r`En una cafetería, $3$ cruasanes y $2$ chocolates cuestan juntos $10.50$ €. Un cruasán y $2$ chocolates cuestan $6.50$ €. ¿Cuánto cuesta cada cosa?`, r`At a snack bar, $3$ croissants and $2$ hot chocolates cost $10.50$ € altogether. One croissant and $2$ hot chocolates cost $6.50$ €. What does each cost?`)],
    schritte: [
      s(t('Variablen und Gleichungen', 'Variables y ecuaciones', 'Variables and equations'), t(r`$x$: Preis eines Croissants, $y$: Preis eines Kakaos, beides in Euro.`, r`$x$: precio de un cruasán; $y$: precio de un chocolate, los dos en euros.`, r`$x$: price of a croissant, $y$: price of a hot chocolate, both in euros.`), r`$$\begin{aligned}\text{I}\quad&3x+2y=10.5\\\text{II}\quad&x+2y=6.5\end{aligned}$$`),
      s(t(r`$y$ verschwinden lassen`, r`Eliminar $y$`, r`Eliminate $y$`), t(r`In beiden steht $2y$. Ziehe II von I ab:`, r`En las dos está $2y$. Resta II de I:`, r`Both contain $2y$. Subtract II from I:`), r`$$2x=4\RA x=2$$`),
      s(t('Einsetzen', 'Sustituir', 'Substitute'), t(r`Setze $x=2$ in II ein:`, r`Sustituye $x=2$ en II:`, r`Put $x=2$ into II:`), r`$$2+2y=6.5$$`, r`$$2y=4.5\RA y=2.25$$`),
      s(t('Probe am Text', 'Comprobar con el texto', 'Check against the text'), r`$$3\mal2+2\mal2.25=10.5$$`, r`$$2+2\mal2.25=6.5$$`),
    ],
    antwort: t(r`Ein Croissant kostet $2$ €, ein Kakao $2.25$ €.`, r`Un cruasán cuesta $2$ € y un chocolate, $2.25$ €.`, r`A croissant costs $2$ € and a hot chocolate $2.25$ €.`),
  },
  fehler: [
    { titel: t('Klammer beim Einsetzen vergessen', 'Olvidar el paréntesis al sustituir', 'Forgetting the bracket when substituting'), text: [t(r`Setzt du $y=x-4$ in $5x-2y=11$ ein, heißt es $5x-2\mul(x-4)=11$. Daraus wird $5x-2x+8$, nicht $5x-2x-4$.`, r`Si sustituyes $y=x-4$ en $5x-2y=11$, queda $5x-2\mul(x-4)=11$. Eso da $5x-2x+8$, no $5x-2x-4$.`, r`If you put $y=x-4$ into $5x-2y=11$, you get $5x-2\mul(x-4)=11$. This becomes $5x-2x+8$, not $5x-2x-4$.`)] },
    { titel: t('Nur eine Seite multipliziert', 'Multiplicar un solo lado', 'Multiplying only one side'), text: [t(r`Wird $x+3y=7$ mit $2$ multipliziert, steht da $2x+6y=14$. Auch die $7$ gehört dazu.`, r`Si $x+3y=7$ se multiplica por $2$, queda $2x+6y=14$. El $7$ también cuenta.`, r`If you multiply $x+3y=7$ by $2$, you get $2x+6y=14$. The $7$ is included too.`)] },
    { titel: t('Nach der ersten Zahl aufgehört', 'Parar después del primer número', 'Stopping after the first number'), text: [t(r`Die Lösung ist ein Paar. Hast du $x$, setze es ein und berechne $y$.`, r`La solución es un par. Si ya tienes $x$, sustituye y calcula $y$.`, r`The solution is a pair. Once you have $x$, put it in and work out $y$.`)] },
  ],
  aufgaben: [
    { id: 'probe', niveau: 1, punkte: 2, rechner: false,
      titel: t('Welches Paar passt?', '¿Qué par sirve?', 'Which pair fits?'),
      aufgabe: [t(r`Setze ein, ohne zu lösen.`, r`Sustituye, sin resolver.`, r`Substitute, without solving.`), r`$$\begin{aligned}\text{I}\quad&2x-y=9\\\text{II}\quad&x+3y=1\end{aligned}$$`],
      felder: [
        wahl(t('Welches Paar löst beide Gleichungen?', '¿Qué par cumple las dos ecuaciones?', 'Which pair solves both equations?'), [r`$\pt{}{5}{1}$`, r`$\pt{}{4}{-1}$`, r`$\pt{}{-2}{1}$`, r`$\pt{}{-1}{4}$`], 1, () => [[5, 1], [4, -1], [-2, 1], [-1, 4]].findIndex(([x, y]) => 2 * x - y === 9 && x + 3 * y === 1), { warum: [t('Das passt nur in I.', 'Solo sirve en I.', 'That only fits I.'), null, t('Das passt nur in II.', 'Solo sirve en II.', 'That only fits II.'), t(r`Die Reihenfolge ist wichtig: Zuerst steht $x$.`, r`El orden importa: primero va $x$.`, r`The order matters: $x$ comes first.`)] }),
        zahl(t(r`Das Paar $\pt{}{5}{1}$ passt in I. Was ergibt $x+3y$ damit?`, r`El par $\pt{}{5}{1}$ cumple I. ¿Cuánto da $x+3y$ con él?`, r`The pair $\pt{}{5}{1}$ fits I. What does $x+3y$ give with it?`), 8, () => 5 + 3, { fallen: [[16, t(r`$1$ gehört zu $y$, $5$ zu $x$.`, r`$1$ es $y$ y $5$ es $x$.`, r`$1$ is $y$ and $5$ is $x$.`), () => 1 + 15]] }),
      ],
      tipp: t('Prüfe jedes Paar zuerst in I. Was dort nicht passt, kannst du streichen.', 'Prueba cada par primero en I. Lo que no sirve ahí se puede tachar.', 'Test each pair in I first. Cross out any that do not fit.'),
      schritte: [
        s(t('In I einsetzen', 'Sustituir en I', 'Put into I'), t(r`$\pt{}{5}{1}$: $10-1=9$ passt. $\pt{}{4}{-1}$: $8+1=9$ passt. Die anderen passen nicht.`, r`$\pt{}{5}{1}$: $10-1=9$ sirve. $\pt{}{4}{-1}$: $8+1=9$ sirve. Los otros no.`, r`$\pt{}{5}{1}$: $10-1=9$ fits. $\pt{}{4}{-1}$: $8+1=9$ fits. The others do not.`)),
        s(t('In II einsetzen', 'Sustituir en II', 'Put into II'), t(r`$\pt{}{5}{1}$: $5+3=8$, das passt nicht. $\pt{}{4}{-1}$: $4-3=1$ passt.`, r`$\pt{}{5}{1}$: $5+3=8$ no sirve. $\pt{}{4}{-1}$: $4-3=1$ sirve.`, r`$\pt{}{5}{1}$: $5+3=8$ does not fit. $\pt{}{4}{-1}$: $4-3=1$ fits.`)),
      ] },
    { id: 'einsetzen', niveau: 1, punkte: 3, rechner: false,
      titel: t('Einsetzen', 'Sustitución', 'Substituting'),
      aufgabe: [t('Löse das Gleichungssystem.', 'Resuelve el sistema.', 'Solve the simultaneous equations.'), r`$$\begin{aligned}\text{I}\quad&y=3x-11\\\text{II}\quad&2x+y=14\end{aligned}$$`],
      felder: [
        zahl(r`$x=$`, 5, () => probieren((x, y) => 3 * x - 11 - y, (x, y) => 2 * x + y - 14)[0], { fallen: [[0.6, t(r`$-11$ kommt mit plus auf die andere Seite.`, r`El $-11$ pasa al otro lado sumando.`, r`Add $11$ on both sides, do not subtract it.`), () => (14 - 11) / 5]] }),
        zahl(r`$y=$`, 4, () => probieren((x, y) => 3 * x - 11 - y, (x, y) => 2 * x + y - 14)[1], { fallen: [[26, t(r`$11$ wird abgezogen.`, r`El $11$ se resta.`, r`The $11$ is subtracted.`), () => 15 + 11]] }),
      ],
      tipp: t(r`In II darfst du $y$ durch $3x-11$ ersetzen.`, r`En II puedes cambiar $y$ por $3x-11$.`, r`In II you may replace $y$ by $3x-11$.`),
      schritte: [
        s(t('I in II einsetzen', 'Sustituir I en II', 'Put I into II'), r`$$14=2x+3x-11$$`, r`$$25=5x\RA x=5$$`),
        s(t(r`$y$ berechnen`, r`Calcular $y$`, r`Work out $y$`), r`$$3\mal5-11=4$$`, t(r`Die Lösung ist $\pt{}{5}{4}$.`, r`La solución es $\pt{}{5}{4}$.`, r`The solution is $\pt{}{5}{4}$.`)),
        s(t('Probe in II', 'Comprobar en II', 'Check in II'), r`$$2\mal5+4=14$$`),
      ] },
    { id: 'addieren', niveau: 2, punkte: 4, rechner: false,
      titel: t('Eine Variable verschwindet', 'Una variable desaparece', 'One variable disappears'),
      aufgabe: [t(r`Löse das System durch Addieren.`, r`Resuelve el sistema por reducción.`, r`Solve the equations by adding.`), r`$$\begin{aligned}\text{I}\quad&3x+4y=1\\\text{II}\quad&5x-2y=19\end{aligned}$$`],
      felder: [
        zahl(t(r`Mit welcher Zahl multiplizierst du II, damit $y$ beim Addieren wegfällt?`, r`¿Por qué número multiplicas II para que $y$ desaparezca al sumar?`, r`By which number do you multiply II so that $y$ disappears when you add?`), 2, (m) => m.nullstellen((k) => 4 - 2 * k)[0], { fallen: [[-2, t(r`Dann stünde zweimal $4y$ da. Beim Addieren blieben $8y$.`, r`Entonces habría dos veces $4y$. Al sumar quedarían $8y$.`, r`Then both would have $4y$. Adding would leave $8y$.`)]] }),
        zahl(r`$x=$`, 3, () => probieren((x, y) => 3 * x + 4 * y - 1, (x, y) => 5 * x - 2 * y - 19)[0], { tol: 0.001, fallen: [[1.538, t(r`Auch die $19$ wird mit $2$ multipliziert.`, r`El $19$ también se multiplica por $2$.`, r`The $19$ is multiplied by $2$ too.`), () => Math.round(20000 / 13) / 1000]] }),
        zahl(r`$y=$`, -2, () => probieren((x, y) => 3 * x + 4 * y - 1, (x, y) => 5 * x - 2 * y - 19)[1], { fallen: [[2, t(r`$4y=1-9$ ist negativ.`, r`$4y=1-9$ es negativo.`, r`$4y=1-9$ is negative.`)], [2.5, t(r`Ziehe $9$ ab, statt sie zu addieren.`, r`Resta $9$ en lugar de sumarlo.`, r`Subtract $9$ instead of adding it.`), () => (1 + 9) / 4]] }),
      ],
      tipp: t(r`Vor $y$ stehen $4$ und $-2$. Mache aus $-2$ eine $-4$.`, r`Delante de $y$ hay $4$ y $-2$. Convierte el $-2$ en $-4$.`, r`The numbers in front of $y$ are $4$ and $-2$. Turn the $-2$ into $-4$.`),
      schritte: [
        s(t(r`II mal $2$`, r`II por $2$`, r`II times $2$`), r`$$10x-4y=38$$`),
        s(t('Addieren', 'Sumar', 'Add'), t(r`Mit $3x+4y=1$ zusammen fällt $y$ weg:`, r`Junto con $3x+4y=1$, la $y$ desaparece:`, r`Together with $3x+4y=1$, the $y$ disappears:`), r`$$13x=39\RA x=3$$`),
        s(t(r`$y$ berechnen`, r`Calcular $y$`, r`Work out $y$`), r`$$3\mal3+4y=1$$`, r`$$4y=-8\RA y=-2$$`),
      ] },
    { id: 'wie-viele', niveau: 2, punkte: 4, rechner: false,
      titel: t('Eine, keine oder unendlich viele?', '¿Una, ninguna o infinitas?', 'One, none or infinitely many?'),
      aufgabe: [t('Wie viele Lösungen hat das System?', '¿Cuántas soluciones tiene el sistema?', 'How many solutions are there?')],
      felder: [
        wahl(t(r`$6x-3y=12$ und $y=2x-4$`, r`$6x-3y=12$ e $y=2x-4$`, r`$6x-3y=12$ and $y=2x-4$`), WIEVIELE, 2, () => anzahl([6, -3, 12], [2, -1, 4]), { warum: [t(r`Setze ein: $6x-6x+12$ ist immer $12$.`, r`Sustituye: $6x-6x+12$ siempre es $12$.`, r`Substitute: $6x-6x+12$ is always $12$.`), t(r`Prüfe zwei Paare, zum Beispiel $\pt{}{2}{0}$ und $\pt{}{3}{2}$.`, r`Prueba dos pares, por ejemplo $\pt{}{2}{0}$ y $\pt{}{3}{2}$.`, r`Test two pairs, for example $\pt{}{2}{0}$ and $\pt{}{3}{2}$.`), null] }),
        wahl(t(r`$x+y=5$ und $2x+2y=9$`, r`$x+y=5$ y $2x+2y=9$`, r`$x+y=5$ and $2x+2y=9$`), WIEVIELE, 0, () => anzahl([1, 1, 5], [2, 2, 9]), { warum: [null, t('Verdopple die erste Gleichung und vergleiche.', 'Duplica la primera ecuación y compara.', 'Double the first equation and compare.'), t(r`Doppelt so viel wäre $10$, nicht $9$.`, r`El doble sería $10$, no $9$.`, r`Twice as much would be $10$, not $9$.`)] }),
        zahl(t(r`$x-4y=3$ und $-2x+8y=c$ sollen unendlich viele Lösungen haben. Dann ist $c=$`, r`$x-4y=3$ y $-2x+8y=c$ deben tener infinitas soluciones. Entonces $c=$`, r`$x-4y=3$ and $-2x+8y=c$ are to have infinitely many solutions. Then $c=$`), -6, (m) => m.gleich([[3, 0], [7, 1], [-1, -1]].map(([x, y]) => -2 * x + 8 * y)), { fallen: [[6, t(r`Der Faktor ist $-2$, nicht $2$.`, r`El factor es $-2$, no $2$.`, r`The factor is $-2$, not $2$.`), () => 3 * 2], [3, t('Auch die rechte Seite wird multipliziert.', 'El lado derecho también se multiplica.', 'The right-hand side is multiplied too.')]] }),
      ],
      tipp: t('Ist eine Gleichung das Vielfache der anderen? Vergleiche auch die Zahl allein.', '¿Es una ecuación múltiplo de la otra? Compara también el número solo.', 'Is one equation a multiple of the other? Compare the number on its own as well.'),
      schritte: [
        s(t('Erstes System', 'Primer sistema', 'First pair'), r`$$6x-3\mul(2x-4)=12$$`, t(r`Links bleibt $12$, rechts steht $12$. Jedes Paar auf der Geraden passt: unendlich viele.`, r`A la izquierda queda $12$ y a la derecha hay $12$. Sirve cualquier par de la recta: infinitas.`, r`$12$ is left on the left, and there is $12$ on the right. Every pair on the line fits: infinitely many.`)),
        s(t('Zweites System', 'Segundo sistema', 'Second pair'), t(r`Die erste Gleichung verdoppelt ergibt $2x+2y=10$. Es soll aber auch $9$ sein. Das geht nicht: keine Lösung.`, r`El doble de la primera es $2x+2y=10$. Pero también debe dar $9$. Es imposible: no hay solución.`, r`Doubling the first equation gives $2x+2y=10$. But it should also be $9$. That is impossible: no solution.`)),
        s(t(r`Die Zahl $c$`, r`El número $c$`, r`The number $c$`), t(r`Aus $x-4y$ wird $-2x+8y$, wenn du mit $-2$ multiplizierst:`, r`$x-4y$ se convierte en $-2x+8y$ al multiplicar por $-2$:`, r`$x-4y$ becomes $-2x+8y$ when you multiply by $-2$:`), r`$$c=3\mal(-2)=-6$$`),
      ] },
    { id: 'kisten', niveau: 2, punkte: 4, rechner: false,
      titel: t('Zwei Kistentürme', 'Dos torres de cajas', 'Two towers of boxes'),
      aufgabe: [t(r`Kisten der Sorte $x$ sind alle gleich hoch, Kisten der Sorte $y$ auch. Der linke Turm ist $136$ cm hoch, der rechte $132$ cm.`, r`Todas las cajas del tipo $x$ tienen la misma altura, y las del tipo $y$ también. La torre izquierda mide $136$ cm y la derecha, $132$ cm.`, r`All boxes of type $x$ have the same height, and so do all boxes of type $y$. The left tower is $136$ cm high, the right one $132$ cm.`),
        { figur: { x: [-0.4, 9.4], y: [-0.4, 7.2], flaechen: TUERME, strecken: rand(TUERME), texte: namen }, alt: t('Linker Turm: drei Kisten x und darauf zwei Kisten y. Rechter Turm: eine Kiste x und darauf vier Kisten y.', 'Torre izquierda: tres cajas x y encima dos cajas y. Torre derecha: una caja x y encima cuatro cajas y.', 'Left tower: three boxes x with two boxes y on top. Right tower: one box x with four boxes y on top.') }],
      felder: [
        wahl(t('Welches System passt?', '¿Qué sistema corresponde?', 'Which pair of equations fits?'), [t(r`$3x+2y=136$ und $x+4y=132$`, r`$3x+2y=136$ y $x+4y=132$`, r`$3x+2y=136$ and $x+4y=132$`), t(r`$2x+3y=136$ und $4x+y=132$`, r`$2x+3y=136$ y $4x+y=132$`, r`$2x+3y=136$ and $4x+y=132$`), t(r`$3x+2y=132$ und $x+4y=136$`, r`$3x+2y=132$ y $x+4y=136$`, r`$3x+2y=132$ and $x+4y=136$`)], 0, () => [[[3, 2, 136], [1, 4, 132]], [[2, 3, 136], [4, 1, 132]], [[3, 2, 132], [1, 4, 136]]].findIndex((g) => g.every(([a, b, c]) => a * 28 + b * 26 === c)), { warum: [null, t(r`Zähle noch einmal: Links stehen drei Kisten $x$.`, r`Cuenta otra vez: a la izquierda hay tres cajas $x$.`, r`Count again: there are three boxes $x$ on the left.`), t('Die Höhen sind vertauscht.', 'Las alturas están cambiadas.', 'The heights are swapped.')] }),
        zahl(t(r`Höhe einer Kiste $x$`, r`Altura de una caja $x$`, r`Height of a box $x$`), 28, () => probieren((x, y) => 3 * x + 2 * y - 136, (x, y) => x + 4 * y - 132, 50, 1)[0], { einheit: 'cm', fallen: [[26, t(r`Das ist die Höhe von $y$.`, r`Esa es la altura de $y$.`, r`That is the height of $y$.`), () => (132 - 28) / 4]] }),
        zahl(t(r`Höhe einer Kiste $y$`, r`Altura de una caja $y$`, r`Height of a box $y$`), 26, () => probieren((x, y) => 3 * x + 2 * y - 136, (x, y) => x + 4 * y - 132, 50, 1)[1], { einheit: 'cm', fallen: [[28, t(r`Das ist die Höhe von $x$.`, r`Esa es la altura de $x$.`, r`That is the height of $x$.`), () => (136 - 52) / 3]] }),
      ],
      tipp: t(r`Verdopple den linken Turm. Dann kommen in beiden Gleichungen gleich viele $y$ vor.`, r`Duplica la torre izquierda. Así hay la misma cantidad de $y$ en las dos ecuaciones.`, r`Double the left tower. Then both equations contain the same number of $y$.`),
      schritte: [
        s(t('Gleichungen', 'Ecuaciones', 'Equations'), r`$$\begin{aligned}\text{I}\quad&3x+2y=136\\\text{II}\quad&x+4y=132\end{aligned}$$`),
        s(t(r`I mal $2$, dann II abziehen`, r`I por $2$ y restar II`, r`I times $2$, then subtract II`), r`$$6x+4y=272$$`, r`$$5x=140\RA x=28$$`),
        s(t(r`$y$ berechnen`, r`Calcular $y$`, r`Work out $y$`), r`$$28+4y=132$$`, r`$$4y=104\RA y=26$$`),
        s(t('Probe', 'Comprobación', 'Check'), r`$$3\mal28+2\mal26=136$$`),
      ] },
    { id: 'fahrsteig', niveau: 3, punkte: 5, rechner: true,
      titel: t('Auf dem Laufband im Flughafen', 'En la cinta del aeropuerto', 'On the moving walkway at the airport'),
      aufgabe: [t(r`Ein Laufband im Flughafen ist $63$ m lang. Kim geht mit gleichmäßigem Tempo in Fahrtrichtung darüber und braucht $30$ s. Zum Spaß geht Kim auf dem leeren Band auch einmal entgegen der Fahrtrichtung und braucht $70$ s. $x$ ist Kims Gehtempo, $y$ das Tempo des Bandes, beides in m/s.`, r`Una cinta transportadora del aeropuerto mide $63$ m. Kim camina sobre ella a ritmo constante, en el sentido de la marcha, y tarda $30$ s. Por diversión, con la cinta vacía, Kim camina una vez en sentido contrario y tarda $70$ s. $x$ es la velocidad de Kim al caminar; $y$, la de la cinta, las dos en m/s.`, r`A moving walkway at the airport is $63$ m long. Kim walks along it at a steady pace, in the direction of travel, and needs $30$ s. For fun, when it is empty, Kim also walks against the direction of travel once and needs $70$ s. $x$ is Kim’s walking speed, $y$ the speed of the walkway, both in m/s.`)],
      felder: [
        zahl(t(r`Mit dem Band: $x+y=$`, r`A favor de la cinta: $x+y=$`, r`With the walkway: $x+y=$`), 2.1, () => 63 / 30, { einheit: 'm/s', fallen: [[0.476, t('Teile den Weg durch die Zeit, nicht umgekehrt.', 'Divide la distancia entre el tiempo, no al revés.', 'Divide the distance by the time, not the other way round.'), () => Math.round(30000 / 63) / 1000]] }),
        zahl(t(r`Gegen das Band: $x-y=$`, r`En contra de la cinta: $x-y=$`, r`Against the walkway: $x-y=$`), 0.9, () => 63 / 70, { einheit: 'm/s' }),
        zahl(t(r`Kims Gehtempo $x$`, r`Velocidad de Kim $x$`, r`Kim’s walking speed $x$`), 1.5, () => (63 / 30 + 63 / 70) / 2, { einheit: 'm/s', fallen: [[3, t(r`Das ist $2x$. Teile noch durch $2$.`, r`Eso es $2x$. Falta dividir entre $2$.`, r`That is $2x$. You still need to divide by $2$.`), () => 2.1 + 0.9]] }),
        zahl(t(r`Tempo des Bandes $y$`, r`Velocidad de la cinta $y$`, r`Speed of the walkway $y$`), 0.6, () => (63 / 30 - 63 / 70) / 2, { einheit: 'm/s', fallen: [[1.2, t(r`Das ist $2y$. Teile noch durch $2$.`, r`Eso es $2y$. Falta dividir entre $2$.`, r`That is $2y$. You still need to divide by $2$.`), () => 2.1 - 0.9]] }),
      ],
      tipp: t('Tempo ist Weg durch Zeit. In Fahrtrichtung hilft das Band, in der Gegenrichtung bremst es.', 'La velocidad es la distancia entre el tiempo. A favor, la cinta ayuda; en contra, frena.', 'Speed is distance divided by time. In the direction of travel the walkway helps, against it, it slows Kim down.'),
      schritte: [
        s(t('Zwei Gleichungen', 'Dos ecuaciones', 'Two equations'), r`$$x+y=\frac{63}{30}=2.1$$`, r`$$x-y=\frac{63}{70}=0.9$$`),
        s(t('Addieren', 'Sumar', 'Add'), t(r`$y$ fällt sofort weg:`, r`La $y$ desaparece enseguida:`, r`$y$ disappears straight away:`), r`$$2x=3\RA x=1.5$$`),
        s(t('Einsetzen', 'Sustituir', 'Substitute'), r`$$1.5+y=2.1\RA y=0.6$$`),
        s(t('Probe am Text', 'Comprobar con el texto', 'Check against the text'), r`$$2.1\mal30=63$$`, r`$$0.9\mal70=63$$`),
      ] },
  ],
};
