import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const rand = (ecken, stil) => ecken.map((q, i) => ({ von: q, nach: ecken[(i + 1) % ecken.length], stil }));
const feld = (x, y, stil) => ({ ecken: [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]], stil });
/** Kreuz aus Fliesen: Mitte bei (x|y), jeder Arm hat n Fliesen */
const kreuz = (x, y, n) => [[x, y, 'sek'], ...Array.from({ length: n }, (_, i) => i + 1).flatMap((i) => [[x + i, y], [x - i, y], [x, y + i], [x, y - i]])].map((q) => feld(...q));
const kreuze = (...teile) => { const f = teile.flat(); return { flaechen: f, strecken: f.flatMap((q) => rand(q.ecken, 'achse')) }; };
const zaehle = (n) => kreuz(0, 0, n).length;
/** Rechenmaschine: Kästen mit Pfeilen dazwischen */
const maschine = (...texte) => {
  const n = texte.length, x = (i) => i * 3;
  return { x: [-1.2, x(n - 1) + 1.2], y: [-1, 1], strecken: [...texte.flatMap((_, i) => rand([[x(i) - 0.95, -0.5], [x(i) + 0.95, -0.5], [x(i) + 0.95, 0.5], [x(i) - 0.95, 0.5]], i % (n - 1) ? '' : 'achse')), ...texte.slice(1).flatMap((_, i) => [{ von: [x(i) + 1.05, 0], nach: [x(i + 1) - 1.05, 0], stil: 'achse' }, { von: [x(i + 1) - 1.25, 0.14], nach: [x(i + 1) - 1.05, 0], stil: 'achse' }, { von: [x(i + 1) - 1.25, -0.14], nach: [x(i + 1) - 1.05, 0], stil: 'achse' }])],
    texte: texte.map((q, i) => ({ p: [x(i), 0], n: q, lage: 'm' })) };
};
const reihe = (n) => Array.from({ length: n + 1 }, (_, i) => ({ von: [i, 0], nach: [i, 1] })).concat(Array.from({ length: n }, (_, i) => [{ von: [i, 0], nach: [i + 1, 0] }, { von: [i, 1], nach: [i + 1, 1] }]).flat());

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
      { figur: { x: [-1, 5], y: [-0.3, 1.3], strecken: reihe(4) }, alt: t('Vier Quadrate in einer Reihe, aus Stäbchen gelegt. Nachbarn teilen sich ein Stäbchen.', 'Cuatro cuadrados en fila hechos con palitos. Los vecinos comparten un palito.', 'Four squares in a row made of sticks. Neighbours share one stick.') },
      t(r`Ein Stäbchen steht ganz links. Dann braucht jedes Quadrat noch $3$. Für $n$ Quadrate sind das $3n+1$ Stäbchen, hier $3\mal4+1=13$.`, r`Hay un palito al comienzo, a la izquierda. Luego cada cuadrado necesita $3$ más. Para $n$ cuadrados son $3n+1$ palitos; aquí, $3\mal4+1=13$.`, r`One stick stands on the far left. Then each square needs $3$ more. For $n$ squares that is $3n+1$ sticks, here $3\mal4+1=13$.`),
    ] },
    { titel: t('Eine Gleichung rückwärts lösen', 'Resolver una ecuación hacia atrás', 'Solving an equation backwards'), text: [
      { figur: maschine('x', t('· 4', '· 4', '× 4'), '+ 3', '31'), alt: t('Eine Kette: x, dann mal 4, dann plus 3, heraus kommt 31.', 'Una cadena: x, luego por 4, luego más 3, y sale 31.', 'A chain: x, then times 4, then plus 3, and 31 comes out.') },
      t(r`$4x+3=31$ fragt: Welche Zahl musst du einsetzen? Geh vom Ergebnis zurück und mach immer das Gegenteil:`, r`$4x+3=31$ pregunta: ¿qué número hay que poner? Vuelve desde el resultado y haz siempre lo contrario:`, r`$4x+3=31$ asks: which number do you have to put in? Go back from the result and always do the opposite:`),
      r`$$31-3=28\qquad28\geteilt4=7$$`,
      t(r`Also ist $x=7$. **Probe**: $4\mal7+3=31$. Stimmt.`, r`Entonces, $x=7$. **Comprobación**: $4\mal7+3=31$. Correcto.`, r`So $x=7$. **Check**: $4\mal7+3=31$. Correct.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Ein leerer Blumenkasten wiegt $2$ kg. Mit $5$ gleichen Schaufeln Erde darin wiegt er $17$ kg. Wie viel wiegt eine Schaufel Erde?`, r`Una jardinera vacía pesa $2$ kg. Con $5$ paladas iguales de tierra pesa $17$ kg. ¿Cuánto pesa una palada de tierra?`, r`An empty window box weighs $2$ kg. With $5$ equal shovels of soil in it, it weighs $17$ kg. How much does one shovel of soil weigh?`)],
    schritte: [
      s(t('Gleichung', 'Ecuación', 'Equation'), t(r`$x$ ist das Gewicht von einer Schaufel Erde in kg. Fünf davon und der Kasten:`, r`$x$ es el peso de una palada de tierra, en kg. Cinco paladas y la jardinera:`, r`$x$ is the weight of one shovel of soil in kg. Five of them and the box:`), r`$$5x+2=17$$`),
      s(t('Rückwärts', 'Hacia atrás', 'Backwards'), t('Erst den Kasten weg, dann auf fünf Schaufeln verteilen:', 'Primero quita la jardinera y luego reparte entre cinco paladas:', 'First take away the box, then share between five shovels:'), r`$$17-2=15\qquad15\geteilt5=3$$`),
      s(t('Probe', 'Comprobación', 'Check'), r`$$5\mal3+2=17$$`),
    ],
    antwort: t(r`Eine Schaufel Erde wiegt $3$ kg.`, r`Una palada de tierra pesa $3$ kg.`, r`One shovel of soil weighs $3$ kg.`),
  },
  fehler: [
    { titel: t('Ziffern nebeneinander gesetzt', 'Poner los dígitos juntos', 'Putting digits side by side'), text: [t(r`Für $x=4$ ist $3x$ nicht $34$. Zwischen $3$ und $x$ steht ein unsichtbarer Malpunkt: $3\mal4=12$.`, r`Con $x=4$, $3x$ no es $34$. Entre el $3$ y la $x$ hay un signo de multiplicar que no se escribe: $3\mal4=12$.`, r`For $x=4$, $3x$ is not $34$. There is an invisible multiplication sign between $3$ and $x$: $3\mal4=12$.`)] },
    { titel: t('Klammer vergessen', 'Olvidar el paréntesis', 'Forgetting the brackets'), text: [t(r`„Das Doppelte der Summe aus $x$ und $5$“ ist $2\mal(x+5)$. Ohne Klammer würdest du nur $x$ verdoppeln.`, r`«El doble de la suma de $x$ y $5$» es $2\mal(x+5)$. Sin paréntesis duplicarías solo la $x$.`, r`“Double the sum of $x$ and $5$” is $2\mal(x+5)$. Without brackets you would only double $x$.`)] },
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
    { id: 'fliesenkreuze', niveau: 2, punkte: 5, rechner: false,
      titel: t('Kreuze aus Fliesen', 'Cruces de baldosas', 'Crosses made of tiles'),
      aufgabe: [t('Die Kreuze wachsen immer nach derselben Regel weiter.', 'Las cruces crecen siempre con la misma regla.', 'The crosses keep growing by the same rule.'),
        { figur: { x: [-1.5, 20], y: [-3.2, 4.2], ...kreuze(kreuz(0.5, 0, 1), kreuz(6, 0, 2), kreuz(14, 0, 3)) }, alt: t('Drei Kreuze aus quadratischen Fliesen. Um eine Fliese in der Mitte gehen vier Arme mit je 1, dann je 2, dann je 3 Fliesen.', 'Tres cruces de baldosas cuadradas. Alrededor de una baldosa central salen cuatro brazos de 1, luego de 2 y luego de 3 baldosas.', 'Three crosses made of square tiles. Around one tile in the middle there are four arms with 1, then 2, then 3 tiles each.') }],
      felder: [
        wahl(t(r`Nuri rechnet die Fliesen von Kreuz Nummer $n$ mit $4n+1$ aus. Wofür steht die $1$?`, r`Nuri calcula las baldosas de la cruz número $n$ con $4n+1$. ¿Qué representa el $1$?`, r`Nuri works out the tiles of cross number $n$ with $4n+1$. What does the $1$ stand for?`), [t('für das erste Kreuz', 'la primera cruz', 'the first cross'), t('für die Fliese in der Mitte', 'la baldosa del centro', 'the tile in the middle'), t('für die neue Fliese an einem Arm', 'la baldosa nueva de un brazo', 'the new tile on one arm')], 1, 'begriff', { warum: [t(r`Für die Nummer des Kreuzes steht $n$.`, r`El número de la cruz es $n$.`, r`The number of the cross is $n$.`), null, t(r`Die Arme stecken schon in $4n$.`, r`Los brazos ya están en $4n$.`, r`The arms are already in $4n$.`)] }),
        zahl(t(r`Wie viele Fliesen braucht Kreuz Nummer $20$ mehr als Kreuz Nummer $18$?`, r`¿Cuántas baldosas más que la cruz número $18$ necesita la cruz número $20$?`, r`How many more tiles does cross number $20$ need than cross number $18$?`), 8, () => zaehle(20) - zaehle(18), { fallen: [[2, t('An jedem der vier Arme kommen zwei Fliesen dazu.', 'En cada uno de los cuatro brazos se agregan dos baldosas.', 'Two tiles are added to each of the four arms.'), () => 20 - 18], [4, t('Das ist der Unterschied von einem Kreuz zum nächsten. Hier sind es zwei Schritte.', 'Esa es la diferencia entre una cruz y la siguiente. Aquí son dos pasos.', 'That is the difference from one cross to the next. Here it is two steps.'), () => zaehle(19) - zaehle(18)]] }),
        zahl(t(r`Nuri hat $55$ Fliesen und legt damit ein möglichst großes Kreuz. Wie viele Fliesen bleiben übrig?`, r`Nuri tiene $55$ baldosas y forma la cruz más grande que puede. ¿Cuántas baldosas le sobran?`, r`Nuri has $55$ tiles and lays the largest cross possible. How many tiles are left over?`), 2, () => { let n = 1; while (zaehle(n + 1) <= 55) n += 1; return 55 - zaehle(n); }, { fallen: [[3, t('Denk auch an die Fliese in der Mitte.', 'Piensa también en la baldosa del centro.', 'Remember the tile in the middle too.'), () => 55 % 4]] }),
      ],
      tipp: t('Betrachte die Mitte und die vier Arme getrennt.', 'Mira por separado el centro y los cuatro brazos.', 'Look at the middle and the four arms separately.'),
      schritte: [
        s(t('Der Term', 'La expresión', 'The expression'), t(r`Beim Kreuz Nummer $n$ hat jeder der $4$ Arme $n$ Fliesen, zusammen $4n$. Dazu kommt $1$ Fliese in der Mitte.`, r`En la cruz número $n$, cada uno de los $4$ brazos tiene $n$ baldosas; en total, $4n$. Se suma $1$ baldosa en el centro.`, r`In cross number $n$, each of the $4$ arms has $n$ tiles, $4n$ in total. Add $1$ tile in the middle.`)),
        s(t('Zwei Schritte weiter', 'Dos pasos más', 'Two steps further'), t(r`Von einem Kreuz zum nächsten kommen $4$ Fliesen dazu, an jedem Arm eine. Zwei Schritte sind $2\mal4=8$.`, r`De una cruz a la siguiente se agregan $4$ baldosas, una por brazo. Dos pasos son $2\mal4=8$.`, r`From one cross to the next $4$ tiles are added, one on each arm. Two steps is $2\mal4=8$.`)),
        s(t('Mit 55 Fliesen', 'Con 55 baldosas', 'With 55 tiles'), t(r`Eine Fliese kommt in die Mitte, $54$ bleiben für die Arme. Vier gleich lange Arme mit je $13$ Fliesen brauchen $4\mal13=52$.`, r`Una baldosa va al centro y quedan $54$ para los brazos. Cuatro brazos iguales de $13$ baldosas necesitan $4\mal13=52$.`, r`One tile goes in the middle, which leaves $54$ for the arms. Four equal arms of $13$ tiles need $4\mal13=52$.`), r`$$54-52=2$$`),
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
