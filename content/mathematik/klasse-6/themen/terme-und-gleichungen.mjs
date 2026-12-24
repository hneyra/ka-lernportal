import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const rand = (ecken, stil) => ecken.map((q, i) => ({ von: q, nach: ecken[(i + 1) % ecken.length], stil }));
/** Schneeflocke aus Perlen: Mitte bei (x|y), sechs Arme mit je n Perlen */
const flocke = (x, y, n) => [[x, y, 'sek'], ...Array.from({ length: 6 }, (_, a) => ((30 + 60 * a) * Math.PI) / 180).flatMap((w) => Array.from({ length: n }, (_, i) => [x + (i + 1) * Math.cos(w), y + (i + 1) * Math.sin(w)]))];
const perlen = (...teile) => { const f = teile.flat().map(([x, y, stil]) => ({ ecken: Array.from({ length: 16 }, (_, i) => [x + 0.42 * Math.cos((i * Math.PI) / 8), y + 0.42 * Math.sin((i * Math.PI) / 8)]), stil })); return { flaechen: f, strecken: f.flatMap((q) => rand(q.ecken, 'achse')) }; };
const zaehle = (n) => flocke(0, 0, n).length;
/** Rechenmaschine: Kästen mit Pfeilen dazwischen */
const maschine = (...texte) => {
  const n = texte.length, x = (i) => i * 3;
  return { x: [-1.2, x(n - 1) + 1.2], y: [-1, 1], strecken: [...texte.flatMap((_, i) => rand([[x(i) - 0.95, -0.5], [x(i) + 0.95, -0.5], [x(i) + 0.95, 0.5], [x(i) - 0.95, 0.5]], i % (n - 1) ? '' : 'achse')), ...texte.slice(1).flatMap((_, i) => [{ von: [x(i) + 1.05, 0], nach: [x(i + 1) - 1.05, 0], stil: 'achse' }, { von: [x(i + 1) - 1.25, 0.14], nach: [x(i + 1) - 1.05, 0], stil: 'achse' }, { von: [x(i + 1) - 1.25, -0.14], nach: [x(i + 1) - 1.05, 0], stil: 'achse' }])],
    texte: texte.map((q, i) => ({ p: [x(i), 0], n: q, lage: 'm' })) };
};
/** n Waben in einer Reihe, jedes Stäbchen einmal */
const waben = (n) => { const h = 1 / Math.sqrt(3), e = (x) => [[x, h / 2], [x + 0.5, h], [x + 1, h / 2], [x + 1, -h / 2], [x + 0.5, -h], [x, -h / 2]]; return [{ von: [0, -h / 2], nach: [0, h / 2] }, ...Array.from({ length: n }, (_, i) => e(i)).flatMap((q) => q.slice(1).map((nach, k) => ({ von: q[k], nach })))]; };

export default {
  id: 'terme-und-gleichungen', reihe: 150, bereich: 'terme', farbe: 'indigo', vorher: ['klasse-5/terme-und-rechenregeln'],
  slug: t('terme-und-gleichungen', 'expresiones-y-ecuaciones', 'expressions-and-equations'),
  titel: t('Rechnen mit Buchstaben', 'Calcular con letras', 'Working with letters'),
  kurz: t(
    'Terme aus Wörtern und Mustern aufstellen, Zahlen einsetzen und einfache Gleichungen rückwärts lösen.',
    'Escribir expresiones a partir de palabras y patrones, poner números y resolver ecuaciones sencillas hacia atrás.',
    'Writing expressions from words and patterns, putting in numbers and solving simple equations backwards.',
  ),
  suche: t(
    'Term Variable Buchstabe x einsetzen Wert Termart Summe Differenz Produkt Quotient Klammer Muster Folge Gleichung lösen rückwärts rechnen Probe Tabelle probieren',
    'expresión variable letra x sustituir valor suma diferencia producto cociente paréntesis patrón sucesión ecuación resolver hacia atrás comprobar tabla probar',
    'expression variable letter x substitute value sum difference product quotient brackets pattern sequence equation solve backwards check table trial',
  ),
  merke: [
    { titel: t('Ein Buchstabe steht für eine Zahl', 'Una letra representa un número', 'A letter stands for a number'), text: [
      t(r`Ein **Term** ist ein Rechenausdruck, zum Beispiel $3\mal x+1$. Das $x$ ist ein Platz für eine Zahl. Den Malpunkt vor dem Buchstaben lässt man weg: $3\mal x$ schreibt man kurz als $3x$.`, r`Una **expresión** es un cálculo escrito, por ejemplo $3\mal x+1$. La $x$ es el lugar de un número. El signo de multiplicar delante de la letra se omite: $3\mal x$ se escribe simplemente $3x$.`, r`An **expression** is a written calculation, for example $3\mal x+1$. The $x$ is a place for a number. You leave out the multiplication sign in front of the letter: $3\mal x$ is written as $3x$ for short.`),
    ] },
    { titel: t('Zahlen einsetzen', 'Poner números', 'Putting in numbers'), text: [
      t(r`Setzt du für $x$ eine Zahl ein, bekommst du den **Wert** des Terms. Erst mal, dann plus:`, r`Si pones un número en lugar de $x$, obtienes el **valor** de la expresión. Primero se multiplica y después se suma:`, r`If you put a number in for $x$, you get the **value** of the expression. Multiply first, then add:`),
      { tabelle: [['$x$', '$0$', '$1$', '$4$', '$10$'], ['$3x+1$', '$1$', '$4$', '$13$', '$31$']] },
    ] },
    { titel: t('Wie heißt der Term?', '¿Cómo se llama la expresión?', 'What is the expression called?'), text: [
      t(r`Der Name kommt von der Rechnung, die **zuletzt** dran ist. Klammern kommen zuerst, dann mal und geteilt, dann plus und minus.`, r`El nombre viene de la operación que se hace **al final**. Primero van los paréntesis, después multiplicar y dividir, y luego sumar y restar.`, r`The name comes from the operation you do **last**. Brackets come first, then times and divide, then plus and minus.`),
      { tabelle: [[t('Term', 'Expresión', 'Expression'), t('zuletzt', 'al final', 'last'), t('Name', 'Nombre', 'Name')], [r`$8+2\mal x$`, t('plus', 'sumar', 'plus'), t('Summe', 'suma', 'sum')], [r`$(8+2)\mal x$`, t('mal', 'multiplicar', 'times'), t('Produkt', 'producto', 'product')], [r`$x-6\geteilt2$`, t('minus', 'restar', 'minus'), t('Differenz', 'diferencia', 'difference')], [r`$(x-6)\geteilt2$`, t('geteilt', 'dividir', 'divide'), t('Quotient', 'cociente', 'quotient')]] },
    ] },
    { titel: t('Vom Muster zum Term', 'Del patrón a la expresión', 'From pattern to expression'), text: [
      { figur: { x: [-1, 4], y: [-0.8, 0.8], strecken: waben(3) }, alt: t('Drei Sechsecke in einer Reihe, aus Stäbchen gelegt wie Bienenwaben. Nachbarn teilen sich ein Stäbchen.', 'Tres hexágonos en fila hechos con palitos, como celdas de un panal. Los vecinos comparten un palito.', 'Three hexagons in a row made of sticks, like cells of a honeycomb. Neighbours share one stick.') },
      t(r`Ein Stäbchen steht ganz links. Dann braucht jede Wabe noch $5$. Für $n$ Waben sind das $5n+1$ Stäbchen, hier $5\mal3+1=16$.`, r`Hay un palito al comienzo, a la izquierda. Luego cada celda necesita $5$ más. Para $n$ celdas son $5n+1$ palitos; aquí, $5\mal3+1=16$.`, r`One stick stands on the far left. Then each cell needs $5$ more. For $n$ cells that is $5n+1$ sticks, here $5\mal3+1=16$.`),
    ] },
    { titel: t('Eine Gleichung rückwärts lösen', 'Resolver una ecuación hacia atrás', 'Solving an equation backwards'), text: [
      { figur: maschine('x', t('· 4', '· 4', '× 4'), '+ 3', '31'), alt: t('Eine Kette: x, dann mal 4, dann plus 3, heraus kommt 31.', 'Una cadena: x, luego por 4, luego más 3, y sale 31.', 'A chain: x, then times 4, then plus 3, and 31 comes out.') },
      t(r`$4x+3=31$ fragt: Welche Zahl musst du einsetzen? Geh vom Ergebnis zurück und mach immer das Gegenteil:`, r`$4x+3=31$ pregunta: ¿qué número hay que poner? Vuelve desde el resultado y haz siempre lo contrario:`, r`$4x+3=31$ asks: which number do you have to put in? Go back from the result and always do the opposite:`),
      r`$$31-3=28\qquad28\geteilt4=7$$`,
      t(r`Also ist $x=7$. **Probe**: $4\mal7+3=31$. Stimmt.`, r`Entonces, $x=7$. **Comprobación**: $4\mal7+3=31$. Correcto.`, r`So $x=7$. **Check**: $4\mal7+3=31$. Correct.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Lina fährt mit dem Rad $5$-mal um einen See. Danach sind es noch $2$ km bis nach Hause. Zusammen fährt sie $17$ km. Wie lang ist eine Runde um den See?`, r`Lina da $5$ vueltas en bici a un lago. Después le quedan $2$ km hasta su casa. En total recorre $17$ km. ¿Cuánto mide una vuelta al lago?`, r`Lina cycles around a lake $5$ times. After that it is another $2$ km home. Altogether she cycles $17$ km. How long is one lap around the lake?`)],
    schritte: [
      s(t('Gleichung', 'Ecuación', 'Equation'), t(r`$x$ ist die Länge einer Runde in km. Fünf Runden und der Heimweg:`, r`$x$ es lo que mide una vuelta, en km. Cinco vueltas y el camino a casa:`, r`$x$ is the length of one lap in km. Five laps and the way home:`), r`$$5x+2=17$$`),
      s(t('Rückwärts', 'Hacia atrás', 'Backwards'), t('Erst den Heimweg weg, dann durch die fünf Runden teilen:', 'Primero quita el camino a casa y luego divide entre las cinco vueltas:', 'First take away the way home, then divide by the five laps:'), r`$$17-2=15\qquad15\geteilt5=3$$`),
      s(t('Probe', 'Comprobación', 'Check'), r`$$5\mal3+2=17$$`),
    ],
    antwort: t(r`Eine Runde ist $3$ km lang.`, r`Una vuelta mide $3$ km.`, r`One lap is $3$ km long.`),
  },
  fehler: [
    { titel: t('Ziffern nebeneinander gesetzt', 'Poner los dígitos juntos', 'Putting digits side by side'), text: [t(r`Für $x=4$ ist $3x$ nicht $34$. Zwischen $3$ und $x$ steht ein unsichtbarer Malpunkt: $3\mal4=12$.`, r`Con $x=4$, $3x$ no es $34$. Entre el $3$ y la $x$ hay un signo de multiplicar que no se escribe: $3\mal4=12$.`, r`For $x=4$, $3x$ is not $34$. There is an invisible multiplication sign between $3$ and $x$: $3\mal4=12$.`)] },
    { titel: t('Klammer vergessen', 'Olvidar el paréntesis', 'Forgetting the brackets'), text: [t(r`„Das Vierfache der Summe aus $x$ und $7$“ ist $4\mal(x+7)$. Ohne Klammer würdest du nur $x$ mit $4$ malnehmen.`, r`«El cuádruple de la suma de $x$ y $7$» es $4\mal(x+7)$. Sin paréntesis multiplicarías por $4$ solo la $x$.`, r`“Four times the sum of $x$ and $7$” is $4\mal(x+7)$. Without brackets you would only multiply $x$ by $4$.`)] },
    { titel: t('Beim Rückwärtsrechnen die Reihenfolge gelassen', 'Volver en el mismo orden', 'Keeping the order when going backwards'), text: [t(r`Was zuletzt kam, machst du zuerst rückgängig. Bei $4x+3$ ziehst du also zuerst $3$ ab und teilst dann durch $4$.`, r`Lo último que se hizo se deshace primero. En $4x+3$ restas primero $3$ y después divides entre $4$.`, r`What came last is undone first. With $4x+3$ you first subtract $3$ and then divide by $4$.`)] },
  ],
  aufgaben: [
    { id: 'straeusse', niveau: 1, punkte: 5, rechner: false,
      titel: t('Vier Blumensträuße', 'Cuatro ramos de flores', 'Four bunches of flowers'),
      aufgabe: [t(r`In jedem von $4$ Sträußen sind $6$ Rosen und $5$ Margeriten.`, r`En cada uno de $4$ ramos hay $6$ rosas y $5$ margaritas.`, r`Each of $4$ bunches has $6$ roses and $5$ daisies.`)],
      felder: [
        wahl(t('Welcher Term gibt alle Blumen an?', '¿Qué expresión da el total de flores?', 'Which expression gives the total number of flowers?'), [r`$4\mal6+5$`, r`$4\mal(6+5)$`, r`$(4+6)\mal5$`], 1, () => [4 * 6 + 5, 4 * (6 + 5), (4 + 6) * 5].indexOf([1, 2, 3, 4].reduce((q) => q + 6 + 5, 0)), { warum: [t('Hier wären nur in einem Strauß Margeriten.', 'Así habría margaritas en un solo ramo.', 'This would put daisies in only one bunch.'), null, t('Sträuße und Rosen darf man nicht addieren.', 'No se pueden sumar ramos y rosas.', 'You cannot add bunches and roses.')] }),
        zahl(t('Wie viele Blumen sind es?', '¿Cuántas flores son?', 'How many flowers are there?'), 44, () => 4 * (6 + 5), { fallen: [[29, t('Die Klammer kommt zuerst.', 'Primero va el paréntesis.', 'The brackets come first.'), () => 4 * 6 + 5]] }),
        zahl(t(r`In anderen $4$ Sträußen sind je $6$ Rosen und $x$ Margeriten. Wie viele Blumen sind es insgesamt für $x=3$?`, r`En otros $4$ ramos hay $6$ rosas y $x$ margaritas en cada uno. ¿Cuántas flores son en total con $x=3$?`, r`Another $4$ bunches have $6$ roses and $x$ daisies each. How many flowers are there in total for $x=3$?`), 36, () => 4 * (6 + 3), { fallen: [[27, t(r`Jeder der $4$ Sträuße hat $3$ Margeriten.`, r`Cada uno de los $4$ ramos tiene $3$ margaritas.`, r`Each of the $4$ bunches has $3$ daisies.`), () => 4 * 6 + 3]] }),
      ],
      tipp: t('Überlege zuerst, wie viele Blumen in einem Strauß sind.', 'Piensa primero cuántas flores hay en un ramo.', 'Think first how many flowers there are in one bunch.'),
      schritte: [
        s(t('Der Term', 'La expresión', 'The expression'), t(r`Ein Strauß hat $6+5$ Blumen. Davon gibt es $4$, also $4\mal(6+5)$. Das ist ein Produkt.`, r`Un ramo tiene $6+5$ flores. Hay $4$ ramos: $4\mal(6+5)$. Es un producto.`, r`One bunch has $6+5$ flowers. There are $4$ of them, so $4\mal(6+5)$. That is a product.`)),
        s(t('Ausrechnen', 'Calcular', 'Work it out'), r`$$4\mal(6+5)=4\mal11=44$$`),
        s(t('Mit x', 'Con x', 'With x'), t(r`Der Term heißt $4\mal(6+x)$. Für $x=3$:`, r`La expresión es $4\mal(6+x)$. Con $x=3$:`, r`The expression is $4\mal(6+x)$. For $x=3$:`), r`$$4\mal(6+3)=4\mal9=36$$`),
      ] },
    { id: 'alter', niveau: 1, punkte: 5, rechner: false,
      titel: t('Wie alt sind die anderen?', '¿Qué edad tienen los demás?', 'How old are the others?'),
      aufgabe: [t(r`Timo ist $x$ Jahre alt. Seine Schwester Rosa ist $3$ Jahre jünger. Seine Mutter ist $2$ Jahre jünger als das Vierfache von Timos Alter.`, r`Timo tiene $x$ años. Su hermana Rosa tiene $3$ años menos. Su mamá tiene $2$ años menos que el cuádruple de la edad de Timo.`, r`Timo is $x$ years old. His sister Rosa is $3$ years younger. His mother is $2$ years younger than four times Timo’s age.`)],
      felder: [
        wahl(t('Welcher Term gibt Rosas Alter an?', '¿Qué expresión da la edad de Rosa?', 'Which expression gives Rosa’s age?'), [r`$3-x$`, r`$x-3$`, r`$x+3$`], 1, () => [3 - 11, 11 - 3, 11 + 3].indexOf(8), { warum: [t(r`Mit $x=11$ käme etwas Negatives heraus.`, r`Con $x=11$ saldría un número negativo.`, r`With $x=11$ you would get a negative number.`), null, t('Dann wäre Rosa älter als Timo.', 'Entonces Rosa sería mayor que Timo.', 'Then Rosa would be older than Timo.')] }),
        zahl(t(r`Timo ist $11$. Wie alt ist die Mutter?`, r`Timo tiene $11$ años. ¿Qué edad tiene la mamá?`, r`Timo is $11$. How old is the mother?`), 42, () => 4 * 11 - 2, { fallen: [[36, t(r`Erst das Vierfache, dann $2$ abziehen.`, r`Primero el cuádruple y después restar $2$.`, r`First four times, then subtract $2$.`), () => 4 * (11 - 2)], [44, t(r`Die $2$ Jahre fehlen noch.`, r`Todavía faltan los $2$ años.`, r`The $2$ years are still missing.`), () => 4 * 11]] }),
        zahl(t('Wie viele Jahre älter als Rosa ist die Mutter?', '¿Cuántos años más que Rosa tiene la mamá?', 'How many years older than Rosa is the mother?'), 34, () => 4 * 11 - 2 - (11 - 3), { fallen: [[31, t('Das ist der Abstand zu Timo.', 'Esa es la diferencia con Timo.', 'That is the gap to Timo.'), () => 4 * 11 - 2 - 11]] }),
      ],
      tipp: t(r`Setze zuerst eine Zahl ein, zum Beispiel $x=10$. Dann siehst du, ob der Term passt.`, r`Prueba primero con un número, por ejemplo $x=10$. Así ves si la expresión sirve.`, r`Try a number first, for example $x=10$. Then you can see whether the expression fits.`),
      schritte: [
        s(t('Rosa', 'Rosa', 'Rosa'), t(r`Jünger heißt: weniger Jahre. Von $x$ gehen $3$ weg, also $x-3$. Für $x=11$ ist sie $8$.`, r`Menor significa menos años. A $x$ se le quitan $3$: $x-3$. Con $x=11$, ella tiene $8$.`, r`Younger means fewer years. Take $3$ away from $x$, so $x-3$. For $x=11$ she is $8$.`)),
        s(t('Die Mutter', 'La mamá', 'The mother'), t(r`Das Vierfache ist $4x$, davon $2$ weniger: $4x-2$.`, r`El cuádruple es $4x$ y $2$ menos: $4x-2$.`, r`Four times is $4x$, and $2$ less is $4x-2$.`), r`$$4\mal11-2=42$$`),
        s(t('Der Unterschied', 'La diferencia', 'The difference'), r`$$42-8=34$$`),
      ] },
    { id: 'schneeflocken', niveau: 2, punkte: 5, rechner: false,
      titel: t('Schneeflocken aus Perlen', 'Copos de nieve de cuentas', 'Snowflakes made of beads'),
      aufgabe: [t('Nuri legt Schneeflocken aus Perlen. Jede Flocke hat eine Perle in der Mitte und sechs gleich lange Arme.', 'Nuri hace copos de nieve con cuentas. Cada copo tiene una cuenta en el centro y seis brazos igual de largos.', 'Nuri makes snowflakes out of beads. Each flake has one bead in the middle and six arms of equal length.'),
        { figur: { x: [-1.8, 15.2], y: [-3.6, 4.6], ...perlen(flocke(0, 0, 1), flocke(4.6, 0, 2), flocke(11.2, 0, 3)), texte: [{ p: [0, 1.6], n: '1', lage: 'o' }, { p: [4.6, 2.6], n: '2', lage: 'o' }, { p: [11.2, 3.6], n: '3', lage: 'o' }] }, alt: t('Drei Schneeflocken aus Perlen mit den Nummern 1, 2 und 3. Um eine Perle in der Mitte gehen sechs Arme mit je 1, dann je 2, dann je 3 Perlen.', 'Tres copos de cuentas con los números 1, 2 y 3. Alrededor de una cuenta central salen seis brazos de 1, luego de 2 y luego de 3 cuentas.', 'Three snowflakes made of beads, numbered 1, 2 and 3. Around one bead in the middle there are six arms with 1, then 2, then 3 beads each.') }],
      felder: [
        wahl(t(r`Welcher Term gibt an, wie viele Perlen Flocke Nummer $n$ hat?`, r`¿Qué expresión dice cuántas cuentas tiene el copo número $n$?`, r`Which expression tells you how many beads flake number $n$ has?`), [r`$7n$`, r`$6n+1$`, r`$n+6$`], 1, () => [(n) => 7 * n, (n) => 6 * n + 1, (n) => n + 6].findIndex((f) => [1, 2, 3, 9].every((n) => f(n) === zaehle(n))), { warum: [t('Das passt nur bei der ersten Flocke. Die Perle in der Mitte gibt es immer nur einmal.', 'Eso solo vale para el primer copo. La cuenta del centro está siempre una sola vez.', 'That only works for the first flake. There is only ever one bead in the middle.'), null, t(r`Jeder der $6$ Arme hat $n$ Perlen, nicht nur einer.`, r`Cada uno de los $6$ brazos tiene $n$ cuentas, no solo uno.`, r`Each of the $6$ arms has $n$ beads, not just one of them.`)] }),
        zahl(t(r`Wie viele Perlen hat Flocke Nummer $20$ mehr als Flocke Nummer $18$?`, r`¿Cuántas cuentas más que el copo número $18$ tiene el copo número $20$?`, r`How many more beads does flake number $20$ have than flake number $18$?`), 12, () => zaehle(20) - zaehle(18), { fallen: [[2, t('An jedem der sechs Arme kommen zwei Perlen dazu.', 'En cada uno de los seis brazos se agregan dos cuentas.', 'Two beads are added to each of the six arms.'), () => 20 - 18], [6, t('Das ist der Unterschied von einer Flocke zur nächsten. Hier sind es zwei Schritte.', 'Esa es la diferencia entre un copo y el siguiente. Aquí son dos pasos.', 'That is the difference from one flake to the next. Here it is two steps.'), () => zaehle(19) - zaehle(18)]] }),
        zahl(t(r`Aus $50$ Perlen legt Nuri zwei gleich große Flocken. Keine Perle bleibt übrig. Welche Nummer haben die beiden?`, r`Con $50$ cuentas, Nuri hace dos copos iguales. No sobra ninguna cuenta. ¿Qué número tienen los dos?`, r`Nuri uses $50$ beads to make two flakes of the same size. No beads are left over. What is the number of these flakes?`), 4, () => { let n = 1; while (2 * zaehle(n) < 50) n += 1; return 2 * zaehle(n) === 50 ? n : NaN; }, { fallen: [[8, t('So groß könnte eine einzige Flocke werden. Es sollen aber zwei sein.', 'Así de grande podría ser un solo copo. Pero tienen que ser dos.', 'That is how big a single flake could be. But there are to be two.'), () => Math.floor((50 - 1) / 6)], [25, t('So viele Perlen hat eine Flocke. Gefragt ist ihre Nummer.', 'Esas son las cuentas de un copo. Se pide su número.', 'That is how many beads one flake has. The question asks for its number.'), () => 50 / 2]] }),
      ],
      tipp: t('Betrachte die Mitte und die sechs Arme getrennt.', 'Mira por separado el centro y los seis brazos.', 'Look at the middle and the six arms separately.'),
      schritte: [
        s(t('Der Term', 'La expresión', 'The expression'), t(r`Bei Flocke Nummer $n$ hat jeder der $6$ Arme $n$ Perlen, zusammen $6n$. Dazu kommt $1$ Perle in der Mitte: $6n+1$.`, r`En el copo número $n$, cada uno de los $6$ brazos tiene $n$ cuentas; en total, $6n$. Se suma $1$ cuenta en el centro: $6n+1$.`, r`In flake number $n$, each of the $6$ arms has $n$ beads, $6n$ in total. Add $1$ bead in the middle: $6n+1$.`)),
        s(t('Zwei Schritte weiter', 'Dos pasos más', 'Two steps further'), t(r`Von einer Flocke zur nächsten kommen $6$ Perlen dazu, an jedem Arm eine. Zwei Schritte sind $2\mal6=12$.`, r`De un copo al siguiente se agregan $6$ cuentas, una por brazo. Dos pasos son $2\mal6=12$.`, r`From one flake to the next $6$ beads are added, one on each arm. Two steps is $2\mal6=12$.`)),
        s(t('Zwei gleiche Flocken', 'Dos copos iguales', 'Two equal flakes'), t(r`Jede Flocke bekommt $50\geteilt2=25$ Perlen. Jetzt rückwärts: eine Perle für die Mitte weg, den Rest auf sechs Arme verteilen.`, r`A cada copo le tocan $50\geteilt2=25$ cuentas. Ahora, hacia atrás: quita la cuenta del centro y reparte el resto entre los seis brazos.`, r`Each flake gets $50\geteilt2=25$ beads. Now go backwards: take away the bead in the middle and share the rest between the six arms.`), r`$$25-1=24\qquad24\geteilt6=4$$`),
      ] },
    { id: 'kerzen', niveau: 2, punkte: 5, rechner: false,
      titel: t('Kerzen gießen', 'Hacer velas', 'Making candles'),
      aufgabe: [t(r`In einer Werkstatt gießt man Kerzen selbst. Der Docht kostet $1.50$ €. Für jede Kelle Wachs zahlt man $2$ € dazu. $x$ ist die Zahl der Kellen.`, r`En un taller uno mismo hace velas. La mecha cuesta $1.50$ €. Por cada cucharón de cera se pagan $2$ € más. $x$ es el número de cucharones.`, r`In a workshop you make your own candles. The wick costs $1.50$ €. For each ladle of wax you pay another $2$ €. $x$ is the number of ladles.`)],
      felder: [
        wahl(t('Welcher Term gibt den Preis in Euro an?', '¿Qué expresión da el precio en euros?', 'Which expression gives the price in euros?'), [r`$3.5x$`, r`$1.5x+2$`, r`$2x+1.5$`], 2, () => [(x) => 3.5 * x, (x) => 1.5 * x + 2, (x) => 2 * x + 1.5].findIndex((f) => f(1) === 3.5 && f(3) === 1.5 + 2 + 2 + 2), { warum: [t('Den Docht zahlt man nur einmal.', 'La mecha se paga una sola vez.', 'You pay for the wick only once.'), t(r`Hier sind die Preise vertauscht. Einmal zahlt man $1.50$ €, mehrmals $2$ €.`, r`Aquí los precios están cambiados. Una vez se paga $1.50$ € y varias veces, $2$ €.`, r`The prices are swapped here. You pay $1.50$ € once and $2$ € several times.`), null] }),
        zahl(t('Was kostet eine Kerze mit 4 Kellen Wachs?', '¿Cuánto cuesta una vela con 4 cucharones de cera?', 'How much does a candle with 4 ladles of wax cost?'), 9.5, () => 2 * 4 + 1.5, { einheit: '€', fallen: [[14, t('Der Docht kommt nur einmal dazu.', 'La mecha se suma una sola vez.', 'The wick is added only once.'), () => (2 + 1.5) * 4]] }),
        zahl(t(r`Ada hat $14$ €. Wie viele Kellen kann sie höchstens nehmen?`, r`Ada tiene $14$ €. ¿Cuántos cucharones puede tomar como máximo?`, r`Ada has $14$ €. How many ladles can she take at most?`), 6, () => Math.floor((14 - 1.5) / 2), { fallen: [[7, t('Zieh zuerst den Docht ab.', 'Resta primero la mecha.', 'Subtract the wick first.'), () => 14 / 2]] }),
      ],
      tipp: t('Was zahlt man einmal, was mehrmals?', '¿Qué se paga una vez y qué, varias veces?', 'What do you pay once, and what several times?'),
      schritte: [
        s(t('Der Term', 'La expresión', 'The expression'), t(r`$x$ Kellen kosten $2x$ Euro. Dazu kommt einmal der Docht: $2x+1.5$.`, r`$x$ cucharones cuestan $2x$ euros. Se suma una vez la mecha: $2x+1.5$.`, r`$x$ ladles cost $2x$ euros. Add the wick once: $2x+1.5$.`)),
        s(t('Vier Kellen', 'Cuatro cucharones', 'Four ladles'), r`$$2\mal4+1.5=9.5$$`),
        s(t('Mit 14 €', 'Con 14 €', 'With 14 €'), r`$$14-1.5=12.5$$`, r`$$12.5\geteilt2=6.25$$`, t(r`Sie kann $6$ Kellen nehmen und zahlt dann $2\mal6+1.5=13.5$ Euro.`, r`Puede tomar $6$ cucharones y paga $2\mal6+1.5=13.5$ euros.`, r`She can take $6$ ladles and then pays $2\mal6+1.5=13.5$ euros.`)),
      ] },
    { id: 'rueckwaerts', niveau: 2, punkte: 5, rechner: false,
      titel: t('Welche Zahl ging hinein?', '¿Qué número entró?', 'Which number went in?'),
      aufgabe: [t('Eine Kette rechnet mit jeder Zahl, die links hineingeht:', 'Una cadena calcula con cada número que entra por la izquierda:', 'A chain works with every number that goes in on the left:'),
        { figur: maschine('x', '− 2', t('· 5', '· 5', '× 5'), 'y'), alt: t('Eine Kette: x geht hinein, dann minus 2, dann mal 5, y kommt heraus.', 'Una cadena: entra x, luego menos 2, luego por 5, y sale y.', 'A chain: x goes in, then minus 2, then times 5, and y comes out.') }],
      felder: [
        wahl(t('Welcher Term passt zu der Kette?', '¿Qué expresión corresponde a la cadena?', 'Which expression fits the chain?'), [r`$x-2\mal5$`, r`$5\mal(x-2)$`, r`$5x-2$`], 1, () => [(x) => x - 2 * 5, (x) => 5 * (x - 2), (x) => 5 * x - 2].findIndex((f) => [2, 6, 9].every((x) => { let y = x; y -= 2; y *= 5; return f(x) === y; })), { warum: [t(r`Ohne Klammer würde nur die $2$ malgenommen.`, r`Sin paréntesis se multiplicaría solo el $2$.`, r`Without brackets only the $2$ would be multiplied.`), null, t(r`Hier wird erst malgenommen und dann $2$ abgezogen. Die Kette macht es andersherum.`, r`Aquí primero se multiplica y luego se resta $2$. La cadena lo hace al revés.`, r`This multiplies first and then subtracts $2$. The chain does it the other way round.`)] }),
        zahl(t(r`$45$ kommt heraus. Welche Zahl ging hinein?`, r`Sale $45$. ¿Qué número entró?`, r`$45$ comes out. Which number went in?`), 11, () => 45 / 5 + 2, { fallen: [[7, t(r`Das Gegenteil von „minus $2$“ ist „plus $2$“.`, r`Lo contrario de «menos $2$» es «más $2$».`, r`The opposite of “minus $2$” is “plus $2$”.`), () => 45 / 5 - 2], [9.4, t(r`Fang hinten an: erst durch $5$ teilen, dann $2$ dazu.`, r`Empieza por el final: primero divide entre $5$ y luego suma $2$.`, r`Start at the end: first divide by $5$, then add $2$.`), () => (45 + 2) / 5]] }),
        zahl(t('Welche Zahl musst du hineingeben, damit 0 herauskommt?', '¿Qué número tiene que entrar para que salga 0?', 'Which number must go in so that 0 comes out?'), 2, () => 0 / 5 + 2, { fallen: [[0, t(r`Mit $0$ käme $-10$ heraus.`, r`Con $0$ saldría $-10$.`, r`With $0$ you would get $-10$.`), () => 0]] }),
      ],
      tipp: t('Geh von rechts nach links durch die Kette und mach jeden Schritt rückgängig.', 'Recorre la cadena de derecha a izquierda y deshaz cada paso.', 'Go through the chain from right to left and undo each step.'),
      schritte: [
        s(t('Der Term', 'La expresión', 'The expression'), t(r`Zuerst entsteht $x-2$. Das Ganze wird mal $5$ genommen, darum die Klammer: $5\mal(x-2)$.`, r`Primero sale $x-2$. Todo eso se multiplica por $5$, por eso el paréntesis: $5\mal(x-2)$.`, r`First you get $x-2$. All of that is multiplied by $5$, so you need brackets: $5\mal(x-2)$.`)),
        s(t('Von 45 zurück', 'De vuelta desde 45', 'Back from 45'), r`$$45\geteilt5=9\qquad9+2=11$$`, t(r`Probe: $5\mal(11-2)=45$.`, r`Comprobación: $5\mal(11-2)=45$.`, r`Check: $5\mal(11-2)=45$.`)),
        s(t('Von 0 zurück', 'De vuelta desde 0', 'Back from 0'), r`$$0\geteilt5=0\qquad0+2=2$$`),
      ] },
    { id: 'zwei-terme', niveau: 3, punkte: 5, rechner: false,
      titel: t('Zwei Terme im Rennen', 'Una carrera de dos expresiones', 'Two expressions in a race'),
      aufgabe: [t(r`Setze in beide Terme dieselbe Zahl ein und vergleiche.`, r`Pon el mismo número en las dos expresiones y compara.`, r`Put the same number into both expressions and compare.`),
        { tabelle: [['$x$', '$1$', '$2$', '$3$', '…'], ['$5x-3$', '$2$', '$7$', '?', ''], ['$2x+9$', '$11$', '$13$', '?', '']] }],
      felder: [
        zahl(t(r`Welchen Wert hat $5x-3$ für $x=3$?`, r`¿Qué valor tiene $5x-3$ con $x=3$?`, r`What is the value of $5x-3$ for $x=3$?`), 12, () => 5 * 3 - 3, { fallen: [[0, t('Erst mal, dann minus.', 'Primero multiplicar y después restar.', 'Multiply first, then subtract.'), () => 5 * (3 - 3)]] }),
        zahl(t(r`Um wie viel größer ist $2x+9$ als $5x-3$ für $x=3$?`, r`¿Cuánto mayor es $2x+9$ que $5x-3$ con $x=3$?`, r`How much larger is $2x+9$ than $5x-3$ for $x=3$?`), 3, () => 2 * 3 + 9 - (5 * 3 - 3), { fallen: [[6, t(r`So groß ist der Abstand bei $x=2$.`, r`Esa es la diferencia con $x=2$.`, r`That is the gap for $x=2$.`), () => 2 * 2 + 9 - (5 * 2 - 3)]] }),
        zahl(t(r`Für welche Zahl $x$ haben beide Terme denselben Wert?`, r`¿Con qué número $x$ tienen las dos expresiones el mismo valor?`, r`For which number $x$ do both expressions have the same value?`), 4, () => (9 + 3) / (5 - 2), { fallen: [[17, t(r`Das ist der gemeinsame Wert. Gefragt ist die Zahl für $x$.`, r`Ese es el valor común. Se pide el número para $x$.`, r`That is the shared value. The question asks for the number for $x$.`), () => 5 * 4 - 3]] }),
      ],
      tipp: t(r`Setze die Tabelle mit $x=4$, $x=5$ und so weiter fort.`, r`Continúa la tabla con $x=4$, $x=5$, etcétera.`, r`Continue the table with $x=4$, $x=5$ and so on.`),
      schritte: [
        s(t(r`Für $x=3$`, r`Con $x=3$`, r`For $x=3$`), r`$$5\mal3-3=12$$`, r`$$2\mal3+9=15$$`, t(r`Der Abstand ist $15-12=3$.`, r`La diferencia es $15-12=3$.`, r`The gap is $15-12=3$.`)),
        s(t('Der Abstand schrumpft', 'La diferencia se achica', 'The gap shrinks'), t(r`Bei $x=1$ ist er $9$, bei $x=2$ ist er $6$, bei $x=3$ ist er $3$. Jedes Mal werden es $3$ weniger, denn der erste Term wächst um $5$, der zweite nur um $2$.`, r`Con $x=1$ es $9$, con $x=2$ es $6$ y con $x=3$ es $3$. Cada vez son $3$ menos, porque la primera expresión crece $5$ y la segunda, solo $2$.`, r`For $x=1$ it is $9$, for $x=2$ it is $6$, for $x=3$ it is $3$. Each time it is $3$ less, because the first expression grows by $5$ and the second by only $2$.`)),
        s(t('Gleich groß', 'Iguales', 'Equal'), t(r`Beim nächsten Schritt ist der Abstand null, also bei $x=4$. Probe:`, r`En el paso siguiente la diferencia es cero: con $x=4$. Comprobación:`, r`At the next step the gap is zero, so at $x=4$. Check:`), r`$$5\mal4-3=17$$`, r`$$2\mal4+9=17$$`),
      ] },
    { id: 'zug', niveau: 3, punkte: 6, rechner: false,
      titel: t('Wie lang ist ein Wagen?', '¿Cuánto mide un vagón?', 'How long is one carriage?'),
      aufgabe: [t(r`Eine Lokomotive ist $18$ m lang. Mit $6$ gleichen Wagen ist der ganze Zug $168$ m lang. Die Lücken zählen nicht extra.`, r`Una locomotora mide $18$ m. Con $6$ vagones iguales, el tren entero mide $168$ m. Los espacios entre vagones no se cuentan aparte.`, r`A locomotive is $18$ m long. With $6$ equal carriages the whole train is $168$ m long. The gaps are not counted separately.`),
        { figur: { skizze: true, x: [-0.4, 14], y: [-1.1, 1.4], flaechen: [{ ecken: [[0, 0], [1.6, 0], [1.6, 1], [0.5, 1], [0, 0.5]], stil: 'sek' }, ...Array.from({ length: 6 }, (_, i) => ({ ecken: [[1.8 + 2 * i, 0], [3.6 + 2 * i, 0], [3.6 + 2 * i, 1], [1.8 + 2 * i, 1]] }))], strecken: [...rand([[0, 0], [1.6, 0], [1.6, 1], [0.5, 1], [0, 0.5]], 'achse'), ...Array.from({ length: 6 }, (_, i) => rand([[1.8 + 2 * i, 0], [3.6 + 2 * i, 0], [3.6 + 2 * i, 1], [1.8 + 2 * i, 1]], 'achse')).flat(), { von: [0, -0.35], nach: [13.6, -0.35], stil: 'hilf', mass: 168, einheit: 'm' }], texte: [{ p: [0.85, 0.5], n: '18', lage: 'm' }, ...Array.from({ length: 6 }, (_, i) => ({ p: [2.7 + 2 * i, 0.5], n: 'x', lage: 'm' }))] }, alt: t('Ein Zug: vorn eine Lokomotive mit der Länge 18, dahinter 6 gleiche Wagen, jeder mit x beschriftet. Der ganze Zug ist 168 m lang.', 'Un tren: delante una locomotora de largo 18 y detrás 6 vagones iguales, cada uno marcado con x. El tren entero mide 168 m.', 'A train: a locomotive of length 18 at the front, followed by 6 equal carriages, each labelled x. The whole train is 168 m long.') }],
      felder: [
        zahl(t('Wie lang ist ein Wagen?', '¿Cuánto mide un vagón?', 'How long is one carriage?'), 25, () => (168 - 18) / 6, { einheit: 'm', fallen: [[28, t('Zieh zuerst die Lokomotive ab.', 'Resta primero la locomotora.', 'Subtract the locomotive first.'), () => 168 / 6], [24, t('Es sind 6 Wagen. Die Lokomotive ist kein Wagen und hat eine eigene Länge.', 'Son 6 vagones. La locomotora no es un vagón y tiene su propio largo.', 'There are 6 carriages. The locomotive is not a carriage and has its own length.'), () => 168 / 7]] }),
        zahl(t('Wie lang ist der Zug mit 8 Wagen?', '¿Cuánto mide el tren con 8 vagones?', 'How long is the train with 8 carriages?'), 218, () => 18 + 8 * 25, { einheit: 'm', fallen: [[224, t('Die Lokomotive wird nicht mit verlängert.', 'La locomotora no se alarga.', 'The locomotive does not get longer too.'), () => (168 / 6) * 8]] }),
        zahl(t(r`Ein Bahnsteig ist $280$ m lang. Wie viele Wagen darf der Zug höchstens haben, wenn er ganz daneben stehen soll?`, r`Un andén mide $280$ m. ¿Cuántos vagones puede tener el tren como máximo para caber entero junto al andén?`, r`A platform is $280$ m long. How many carriages can the train have at most if all of it must fit alongside?`), 10, () => Math.floor((280 - 18) / 25), { fallen: [[11, t('Vergiss die Lokomotive nicht.', 'No olvides la locomotora.', 'Do not forget the locomotive.'), () => Math.floor(280 / 25)]] }),
      ],
      tipp: t(r`Schreib eine Gleichung: Lokomotive plus sechsmal $x$ ist die ganze Länge.`, r`Escribe una ecuación: la locomotora más seis veces $x$ es el largo total.`, r`Write an equation: the locomotive plus six times $x$ is the whole length.`),
      schritte: [
        s(t('Gleichung und Lösung', 'Ecuación y solución', 'Equation and solution'), r`$$6x+18=168$$`, t(r`Rückwärts: $168-18=150$, dann $150\geteilt6=25$.`, r`Hacia atrás: $168-18=150$ y luego $150\geteilt6=25$.`, r`Backwards: $168-18=150$, then $150\geteilt6=25$.`)),
        s(t('Acht Wagen', 'Ocho vagones', 'Eight carriages'), r`$$8\mal25+18=218$$`),
        s(t('Der Bahnsteig', 'El andén', 'The platform'), r`$$280-18=262$$`, t(r`$10$ Wagen sind $250$ m lang, das passt. $11$ Wagen wären $275$ m, das ist zu lang.`, r`$10$ vagones miden $250$ m: caben. $11$ vagones medirían $275$ m: es demasiado.`, r`$10$ carriages are $250$ m long, which fits. $11$ carriages would be $275$ m, which is too long.`)),
      ] },
  ],
};
