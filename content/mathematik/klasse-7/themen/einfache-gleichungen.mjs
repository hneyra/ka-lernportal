import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const kiste = (x, y, b, stil, n) => ({ ecken: [[x, y], [x + b, y], [x + b, y + b], [x, y + b]], stil, n });
/** Waage im Gleichgewicht. Jede Seite: { x: Anzahl der Kisten mit x, eins: Anzahl der kleinen Gewichte } */
const waage = (links, rechts) => {
  const seite = ({ x = 0, eins = 0 }, mitte) => {
    const reihen = 5, spalten = Math.ceil(eins / reihen), breite = x * 15 + (x && eins ? 3 : 0) + spalten * 6, a = mitte - breite / 2, k = [];
    for (let i = 0; i < x; i++) k.push(kiste(a + i * 15, 0, 13.5, '', 'x'));
    for (let i = 0; i < eins; i++) k.push(kiste(a + x * 15 + (x ? 3 : 0) + Math.floor(i / reihen) * 6, (i % reihen) * 6, 5, 'sek'));
    return k;
  };
  const k = [...seite(links, 28), ...seite(rechts, 92)], linie = (von, nach) => ({ von, nach, stil: 'achse' });
  return { x: [0, 120], y: [-26, 33], flaechen: k.map(({ ecken, stil }) => ({ ecken, stil })),
    strecken: [linie([1, 0], [55, 0]), linie([65, 0], [119, 0]), linie([28, 0], [28, -10]), linie([92, 0], [92, -10]), linie([28, -10], [92, -10]), linie([60, -10], [54, -25]), linie([60, -10], [66, -25]), linie([54, -25], [66, -25])],
    texte: k.filter((q) => q.n).map((q) => ({ p: [q.ecken[0][0] + 6.75, 6.75], n: q.n, lage: 'm' })) };
};
/** Wand von 210 cm Breite mit Bildern gleicher Breite und gleichen Lücken; Maße in cm */
const wand = (bilder, breite, luecke) => { const g = 210; let x = 0; const f = [], tx = [];
  for (let i = 0; i <= bilder; i++) { tx.push({ p: [x + luecke / 2, 26], n: 'x', lage: 'm' }); x += luecke; if (i < bilder) { f.push({ ecken: [[x, 12], [x + breite, 12], [x + breite, 42], [x, 42]] }); x += breite; } }
  return { x: [-4, g + 4], y: [-16, 58], flaechen: f, strecken: [{ von: [0, 0], nach: [g, 0], mass: g, einheit: 'cm', stil: 'achse' }, { von: [g, 0], nach: [g, 56], stil: 'achse' }, { von: [g, 56], nach: [0, 56], stil: 'achse' }, { von: [0, 56], nach: [0, 0], stil: 'achse' }], texte: tx }; };

export default {
  id: 'einfache-gleichungen', reihe: 60, bereich: 'algebra', farbe: 'rot', vorher: ['terme'],
  slug: t('einfache-gleichungen', 'ecuaciones-sencillas', 'simple-equations'),
  titel: t('Einfache Gleichungen', 'Ecuaciones sencillas', 'Simple equations'),
  kurz: t(
    'Mit der Waage im Kopf Schritt für Schritt zur gesuchten Zahl, auch bei Textaufgaben.',
    'Con la idea de la balanza, llegar paso a paso al número buscado, también en problemas con texto.',
    'With a balance in mind, find the unknown number step by step, also in word problems.',
  ),
  suche: t(
    'Gleichung lösen Waage Umkehraufgabe Gegenrechnung Äquivalenzumformung Textaufgabe Sachaufgabe Gleichung aufstellen Probe Variable x auf beiden Seiten',
    'resolver ecuación balanza operación inversa problema con texto plantear ecuación comprobación incógnita x en los dos lados',
    'solve equation balance inverse operation word problem set up equation check unknown x on both sides',
  ),
  merke: [
    { titel: t('Beide Seiten sind gleich schwer', 'Los dos lados pesan lo mismo', 'Both sides weigh the same'), text: [
      t(r`Eine **Gleichung** sagt: Links und rechts ist gleich viel. Gesucht ist die Zahl für $x$, bei der das stimmt. Hier sind es zwei Kisten und $3$ Gewichte gegen $11$ Gewichte: $2x+3=11$.`, r`Una **ecuación** dice: a la izquierda y a la derecha hay lo mismo. Se busca el número $x$ que lo hace cierto. Aquí hay dos cajas y $3$ pesas frente a $11$ pesas: $2x+3=11$.`, r`An **equation** says that the left and the right are equal. You are looking for the number $x$ that makes this true. Here there are two boxes and $3$ weights against $11$ weights: $2x+3=11$.`),
      { figur: waage({ x: 2, eins: 3 }, { eins: 11 }), alt: t('Waage im Gleichgewicht. Links liegen zwei Kisten mit x und 3 kleine Gewichte, rechts 11 kleine Gewichte.', 'Balanza en equilibrio. A la izquierda hay dos cajas con x y 3 pesas pequeñas; a la derecha, 11 pesas pequeñas.', 'Balance scales in balance. On the left are two boxes marked x and 3 small weights, on the right 11 small weights.') },
      t(r`Nimm auf **beiden** Seiten $3$ Gewichte weg. Teile dann **beide** Seiten durch $2$. Die Waage bleibt im Gleichgewicht:`, r`Quita $3$ pesas en los **dos** lados. Luego divide los **dos** lados entre $2$. La balanza sigue en equilibrio:`, r`Take $3$ weights off **both** sides. Then divide **both** sides by $2$. The scales stay balanced:`),
      r`$$\begin{aligned}2x+3&=11\\2x&=8\\x&=4\end{aligned}$$`,
    ] },
    { titel: t('Immer die Gegenrechnung', 'Siempre la operación contraria', 'Always the opposite operation'), text: [
      t(r`Was stört, machst du rückgängig. Aus plus wird minus, aus mal wird geteilt, und umgekehrt. Entferne zuerst, was addiert oder abgezogen wird. Löse danach die Vorzahl oder den Bruch auf.`, r`Lo que estorba se deshace. De más pasas a menos, de por pasas a entre, y al revés. Quita primero lo que se suma o se resta. Después elimina el número que acompaña a la $x$ o la fracción.`, r`Undo whatever is in the way. Plus becomes minus, times becomes divided by, and the other way round. First remove what is added or subtracted. Then deal with the number in front of $x$ or the fraction.`),
      r`$$\begin{aligned}\frac{x}{6}-4&=-1\\\frac{x}{6}&=3\\x&=18\end{aligned}$$`,
      t(r`$x$ darf auch negativ oder ein Bruch sein: Aus $-4x=10$ wird $x=-2.5$. Steht $x$ in einer Klammer, löse zuerst die Klammer auf.`, r`$x$ también puede ser negativo o una fracción: de $-4x=10$ sale $x=-2.5$. Si la $x$ está en un paréntesis, quita primero el paréntesis.`, r`$x$ can also be negative or a fraction: $-4x=10$ gives $x=-2.5$. If $x$ is inside a bracket, expand the bracket first.`),
    ] },
    { titel: t('x auf beiden Seiten', 'x en los dos lados', 'x on both sides'), text: [
      t(r`Nimm auf beiden Seiten gleich viele $x$ weg, bis nur noch auf einer Seite ein $x$ steht:`, r`Quita la misma cantidad de $x$ en los dos lados, hasta que solo quede $x$ en un lado:`, r`Take the same number of $x$ off both sides until there is an $x$ on one side only:`),
      r`$$\begin{aligned}7x+2&=3x+18\\4x+2&=18\\4x&=16\\x&=4\end{aligned}$$`,
    ] },
    { titel: t('Vom Text zur Gleichung', 'Del texto a la ecuación', 'From text to equation'), text: [
      t(r`**1.** Leg fest, was $x$ ist. Nimm am besten die Größe, mit der die anderen verglichen werden. **2.** Schreib alles andere mit $x$: $5$ mehr ist $x+5$, doppelt so viel ist $2x$, ein Viertel davon ist $\frac14x$. **3.** Suche im Text, was gleich ist. **4.** Löse. **5.** Prüfe am **Text**, nicht nur an der Gleichung, und schreib einen Antwortsatz.`, r`**1.** Decide qué es $x$. Lo mejor es la cantidad con la que se comparan las demás. **2.** Escribe todo lo demás con $x$: $5$ más es $x+5$, el doble es $2x$, un cuarto es $\frac14x$. **3.** Busca en el texto qué es igual. **4.** Resuelve. **5.** Comprueba con el **texto**, no solo con la ecuación, y escribe una respuesta completa.`, r`**1.** Decide what $x$ is. It is best to use the quantity that the others are compared with. **2.** Write everything else with $x$: $5$ more is $x+5$, twice as much is $2x$, a quarter of it is $\frac14x$. **3.** Find what is equal in the text. **4.** Solve. **5.** Check with the **text**, not only with the equation, and write a full answer.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Eine Buchreihe hat drei Bände mit zusammen $540$ Seiten. Band $2$ hat $40$ Seiten mehr als Band $1$. Band $3$ hat halb so viele Seiten wie Band $1$. Wie viele Seiten hat jeder Band?`, r`Una colección tiene tres tomos con $540$ páginas en total. El tomo $2$ tiene $40$ páginas más que el tomo $1$. El tomo $3$ tiene la mitad de páginas que el tomo $1$. ¿Cuántas páginas tiene cada tomo?`, r`A series has three volumes with $540$ pages altogether. Volume $2$ has $40$ pages more than volume $1$. Volume $3$ has half as many pages as volume $1$. How many pages does each volume have?`)],
    schritte: [
      s(t('x festlegen', 'Elegir x', 'Choose x'), t(r`Beide anderen werden mit Band $1$ verglichen. Also: Band $1$ hat $x$ Seiten, Band $2$ hat $x+40$ und Band $3$ hat $\frac12x$.`, r`Los otros dos se comparan con el tomo $1$. Entonces: el tomo $1$ tiene $x$ páginas, el tomo $2$ tiene $x+40$ y el tomo $3$ tiene $\frac12x$.`, r`The other two are compared with volume $1$. So volume $1$ has $x$ pages, volume $2$ has $x+40$ and volume $3$ has $\frac12x$.`)),
      s(t('Gleichung', 'Ecuación', 'Equation'), r`$$x+x+40+\frac12x=540$$`, t('Zusammenfassen:', 'Reducir:', 'Collect like terms:'), r`$$2.5x+40=540$$`),
      s(t('Lösen', 'Resolver', 'Solve'), r`$$\begin{aligned}2.5x&=500\\x&=200\end{aligned}$$`),
      s(t('Probe am Text', 'Comprobar con el texto', 'Check with the text'), t(r`$200$, $240$ und $100$ Seiten. Zusammen sind es $200+240+100=540$.`, r`$200$, $240$ y $100$ páginas. En total son $200+240+100=540$.`, r`$200$, $240$ and $100$ pages. Together that is $200+240+100=540$.`)),
    ],
    antwort: t(r`Die Bände haben $200$, $240$ und $100$ Seiten.`, r`Los tomos tienen $200$, $240$ y $100$ páginas.`, r`The volumes have $200$, $240$ and $100$ pages.`),
  },
  fehler: [
    { titel: t('Dieselbe Rechnung statt der Gegenrechnung', 'La misma operación en vez de la contraria', 'The same operation instead of the opposite'), text: [t(r`Bei $x-6=10$ musst du $6$ **addieren**: $x=16$. Wer noch einmal abzieht, bekommt $4$, und $4-6$ ist nicht $10$.`, r`En $x-6=10$ hay que **sumar** $6$: $x=16$. Quien vuelve a restar obtiene $4$, y $4-6$ no es $10$.`, r`In $x-6=10$ you have to **add** $6$: $x=16$. If you subtract again, you get $4$, and $4-6$ is not $10$.`)] },
    { titel: t('Zu früh geteilt', 'Dividir demasiado pronto', 'Dividing too early'), text: [t(r`$2x+3=11$ durch $2$ ergibt nicht $x+3=5.5$. Auch die $3$ müsste geteilt werden. Zieh deshalb zuerst die $3$ ab.`, r`$2x+3=11$ entre $2$ no da $x+3=5.5$. También habría que dividir el $3$. Por eso, resta primero el $3$.`, r`$2x+3=11$ divided by $2$ is not $x+3=5.5$. The $3$ would have to be divided too. So subtract the $3$ first.`)] },
    { titel: t('Die Frage nicht beantwortet', 'No responder la pregunta', 'Not answering the question'), text: [t(r`$x$ ist oft nur **eine** der gesuchten Größen. Lies am Ende die Frage noch einmal.`, r`Muchas veces $x$ es solo **una** de las cantidades que se piden. Al final, vuelve a leer la pregunta.`, r`Often $x$ is only **one** of the quantities asked for. Read the question again at the end.`)] },
  ],
  aufgaben: [
    { id: 'kisten', niveau: 1, punkte: 4, rechner: false,
      titel: t('Was wiegt eine Kiste?', '¿Cuánto pesa una caja?', 'What does one box weigh?'),
      aufgabe: [t(r`Die Waage ist im Gleichgewicht. Links liegen $3$ gleiche Kisten und $4$ Gewichte, rechts $19$ Gewichte. Jedes kleine Gewicht wiegt $1$ kg.`, r`La balanza está en equilibrio. A la izquierda hay $3$ cajas iguales y $4$ pesas; a la derecha, $19$ pesas. Cada pesa pequeña es de $1$ kg.`, r`The scales are balanced. On the left are $3$ equal boxes and $4$ weights, on the right $19$ weights. Each small weight is $1$ kg.`),
        { figur: waage({ x: 3, eins: 4 }, { eins: 19 }), alt: t('Waage im Gleichgewicht. Links drei Kisten mit x und 4 kleine Gewichte, rechts 19 kleine Gewichte.', 'Balanza en equilibrio. A la izquierda, tres cajas con x y 4 pesas pequeñas; a la derecha, 19 pesas pequeñas.', 'Balance scales in balance. On the left three boxes marked x and 4 small weights, on the right 19 small weights.') }],
      felder: [
        wahl(t('Welche Gleichung passt zum Bild?', '¿Qué ecuación corresponde al dibujo?', 'Which equation matches the picture?'), [r`$7x=19$`, r`$3x+4=19$`, r`$4x+3=19$`, r`$3x=19+4$`], 1, () => [[7, 0, 19], [3, 4, 19], [4, 3, 19], [3, 0, 23]].findIndex(([a, b, c]) => a === 3 && b === 4 && c === 19), { warum: [t('Kisten und Gewichte sind verschieden. Du kannst sie nicht zusammenzählen.', 'Las cajas y las pesas son distintas. No se pueden sumar juntas.', 'Boxes and weights are different. You cannot count them together.'), null, t(r`Es sind $3$ Kisten und $4$ Gewichte, nicht umgekehrt.`, r`Son $3$ cajas y $4$ pesas, no al revés.`, r`There are $3$ boxes and $4$ weights, not the other way round.`), t(r`Die $4$ Gewichte liegen links, nicht rechts.`, r`Las $4$ pesas están a la izquierda, no a la derecha.`, r`The $4$ weights are on the left, not on the right.`)] }),
        zahl(t(r`Du nimmst auf beiden Seiten $4$ Gewichte weg. Wie viele bleiben rechts?`, r`Quitas $4$ pesas en los dos lados. ¿Cuántas quedan a la derecha?`, r`You take $4$ weights off both sides. How many are left on the right?`), 15, () => 19 - 4, { fallen: [[23, t('Wegnehmen heißt minus.', 'Quitar significa restar.', 'Taking away means minus.'), () => 19 + 4]] }),
        zahl(t('Wie schwer ist eine Kiste?', '¿Cuánto pesa una caja?', 'How heavy is one box?'), 5, (m) => m.nullstellen((x) => 3 * x + 4 - 19)[0], { einheit: 'kg', fallen: [[15, t('So schwer sind alle drei Kisten zusammen.', 'Eso pesan las tres cajas juntas.', 'That is how heavy all three boxes are together.'), () => 19 - 4]] }),
        zahl(t(r`Auf einer anderen Waage liegen links $6$ Kisten und rechts $2$ solche Kisten und $12$ Gewichte. Alles ist im Gleichgewicht. Wie schwer ist dort eine Kiste?`, r`En otra balanza hay $6$ cajas a la izquierda; a la derecha hay $2$ de esas cajas y $12$ pesas. Está en equilibrio. ¿Cuánto pesa allí una caja?`, r`On another set of scales there are $6$ boxes on the left, and $2$ of the same boxes and $12$ weights on the right. The scales are balanced. How heavy is one box there?`), 3, (m) => m.nullstellen((x) => 6 * x - 2 * x - 12)[0], { einheit: 'kg', fallen: [[2, t(r`Nimm zuerst auf beiden Seiten $2$ Kisten weg.`, r`Quita primero $2$ cajas en los dos lados.`, r`First take $2$ boxes off both sides.`), () => 12 / 6]] }),
      ],
      tipp: t('Nimm auf beiden Seiten das Gleiche weg, bis die Kisten allein sind.', 'Quita lo mismo en los dos lados hasta que las cajas queden solas.', 'Take the same off both sides until the boxes are on their own.'),
      schritte: [
        s(t('Gleichung', 'Ecuación', 'Equation'), r`$$3x+4=19$$`),
        s(t('Gewichte wegnehmen', 'Quitar pesas', 'Take weights off'), r`$$3x=19-4=15$$`),
        s(t('Durch drei', 'Entre tres', 'Divide by three'), r`$$x=15\geteilt3=5$$`),
        s(t('Kisten wegnehmen', 'Quitar cajas', 'Take boxes off'), r`$$\begin{aligned}6x&=2x+12\\4x&=12\\x&=3\end{aligned}$$`),
      ] },
    { id: 'ein-schritt', niveau: 1, punkte: 4, rechner: false,
      titel: t('Ein Schritt genügt', 'Basta un paso', 'One step is enough'),
      aufgabe: [t('Welche Zahl ist x? Überlege jedes Mal, was die Gegenrechnung ist.', '¿Qué número es x? Piensa cada vez cuál es la operación contraria.', 'Which number is x? Think each time about the opposite operation.')],
      felder: [
        zahl(r`$x+17=9$`, -8, (m) => m.nullstellen((x) => x + 17 - 9)[0], { fallen: [[26, t(r`Zieh $17$ ab, statt zu addieren.`, r`Resta $17$ en lugar de sumar.`, r`Subtract $17$ instead of adding.`), () => 9 + 17], [8, t(r`$8+17$ ist $25$. Rechne $9-17$.`, r`$8+17$ es $25$. Calcula $9-17$.`, r`$8+17$ is $25$. Work out $9-17$.`), () => 17 - 9]] }),
        zahl(r`$-6x=42$`, -7, (m) => m.nullstellen((x) => -6 * x - 42)[0], { fallen: [[7, t(r`$-6\mal7$ ist $-42$.`, r`$-6\mal7$ es $-42$.`, r`$-6\mal7$ is $-42$.`)], [48, t(r`$-6x$ heißt $-6$ **mal** $x$. Du musst teilen.`, r`$-6x$ significa $-6$ **por** $x$. Hay que dividir.`, r`$-6x$ means $-6$ **times** $x$. You have to divide.`), () => 42 + 6]] }),
        zahl(r`$\frac{x}{5}=-3$`, -15, (m) => m.nullstellen((x) => x / 5 + 3)[0], { fallen: [[-0.6, t(r`$x$ wurde durch $5$ geteilt. Mach das mit mal $5$ rückgängig.`, r`$x$ se dividió entre $5$. Deshazlo multiplicando por $5$.`, r`$x$ was divided by $5$. Undo that by multiplying by $5$.`), () => -3 / 5]] }),
        zahl(r`$x-2.5=4$`, 6.5, (m) => m.nullstellen((x) => x - 2.5 - 4)[0], { fallen: [[1.5, t(r`Addiere $2.5$ auf beiden Seiten.`, r`Suma $2.5$ en los dos lados.`, r`Add $2.5$ to both sides.`), () => 4 - 2.5]] }),
      ],
      tipp: t('Setze dein Ergebnis zur Probe in die Gleichung ein.', 'Pon tu resultado en la ecuación para comprobarlo.', 'Put your result into the equation to check it.'),
      schritte: [
        s(t('Minus 17', 'Menos 17', 'Minus 17'), r`$$x=9-17=-8$$`),
        s(t('Durch −6', 'Entre −6', 'Divide by −6'), r`$$x=42\geteilt(-6)=-7$$`),
        s(t('Mal 5', 'Por 5', 'Times 5'), r`$$x=-3\mal5=-15$$`),
        s(t('Plus 2.5', 'Más 2.5', 'Plus 2.5'), r`$$x=4+2.5=6.5$$`),
      ] },
    { id: 'zwei-schritte', niveau: 2, punkte: 5, rechner: false,
      titel: t('Zuerst das Einzelne, dann das Mal', 'Primero lo suelto, luego la multiplicación', 'First the loose number, then the times'),
      aufgabe: [t('Löse in zwei Schritten. Schreib jeden Schritt in eine neue Zeile.', 'Resuelve en dos pasos. Escribe cada paso en una línea nueva.', 'Solve in two steps. Write each step on a new line.')],
      felder: [
        zahl(r`$6x-9=33$`, 7, (m) => m.nullstellen((x) => 6 * x - 9 - 33)[0], { fallen: [[4, t(r`Addiere $9$ auf beiden Seiten.`, r`Suma $9$ en los dos lados.`, r`Add $9$ to both sides.`), () => (33 - 9) / 6], [42, t(r`Das ist $6x$. Teile noch durch $6$.`, r`Eso es $6x$. Falta dividir entre $6$.`, r`That is $6x$. You still have to divide by $6$.`), () => 33 + 9]] }),
        zahl(r`$\frac{x}{8}+9=12$`, 24, (m) => m.nullstellen((x) => x / 8 + 9 - 12, -100, 100)[0], { fallen: [[0.375, t(r`$x$ wird durch $8$ geteilt. Rechne am Ende mal $8$.`, r`$x$ se divide entre $8$. Al final multiplica por $8$.`, r`$x$ is divided by $8$. Multiply by $8$ at the end.`), () => (12 - 9) / 8], [87, t(r`Zieh zuerst die $9$ ab. Rechne danach mal $8$.`, r`Resta primero el $9$. Después multiplica por $8$.`, r`Subtract the $9$ first. Then multiply by $8$.`), () => 12 * 8 - 9]] }),
        zahl(r`$9-2x=15$`, -3, (m) => m.nullstellen((x) => 9 - 2 * x - 15)[0], { fallen: [[3, t(r`Probe: $9-2\mal3=3$, nicht $15$. Vor $2x$ steht ein Minus.`, r`Comprueba: $9-2\mal3=3$, no $15$. Delante de $2x$ hay un menos.`, r`Check: $9-2\mal3=3$, not $15$. There is a minus in front of $2x$.`)], [-12, t(r`Zieh auf der rechten Seite $9$ ab: $15-9=6$.`, r`Resta $9$ en el lado derecho: $15-9=6$.`, r`Subtract $9$ on the right: $15-9=6$.`), () => -(15 + 9) / 2]] }),
        zahl(r`$3(x+1.5)=12$`, 2.5, (m) => m.nullstellen((x) => 3 * (x + 1.5) - 12)[0], { fallen: [[3.5, t(r`Die $3$ gilt auch für $1.5$ in der Klammer.`, r`El $3$ también multiplica al $1.5$ del paréntesis.`, r`The $3$ also multiplies the $1.5$ in the bracket.`), () => (12 - 1.5) / 3]] }),
      ],
      tipp: t(r`Bei der letzten Gleichung kannst du auch zuerst durch $3$ teilen.`, r`En la última ecuación también puedes dividir primero entre $3$.`, r`In the last equation you can also divide by $3$ first.`),
      schritte: [
        s(t('Plus 9, dann durch 6', 'Más 9, luego entre 6', 'Plus 9, then divide by 6'), r`$$\begin{aligned}6x&=42\\x&=7\end{aligned}$$`),
        s(t('Minus 9, dann mal 8', 'Menos 9, luego por 8', 'Minus 9, then times 8'), r`$$\begin{aligned}\frac{x}{8}&=3\\x&=24\end{aligned}$$`),
        s(t('Minus 9, dann durch −2', 'Menos 9, luego entre −2', 'Minus 9, then divide by −2'), r`$$\begin{aligned}-2x&=6\\x&=-3\end{aligned}$$`),
        s(t('Klammer auflösen', 'Quitar el paréntesis', 'Expand the bracket'), r`$$\begin{aligned}3x+4.5&=12\\3x&=7.5\\x&=2.5\end{aligned}$$`),
      ] },
    { id: 'bilder', niveau: 2, punkte: 4, rechner: false,
      titel: t('Bilder gerade aufhängen', 'Colgar cuadros bien repartidos', 'Hanging pictures evenly'),
      aufgabe: [t(r`Eine Wand ist $210$ cm breit. Darauf sollen $3$ Bilder hängen, jedes $40$ cm breit. Alle vier Lücken sollen gleich breit sein, nämlich $x$ cm.`, r`Una pared mide $210$ cm de ancho. Se van a colgar $3$ cuadros de $40$ cm de ancho cada uno. Los cuatro espacios deben ser iguales, de $x$ cm.`, r`A wall is $210$ cm wide. $3$ pictures are to hang on it, each $40$ cm wide. All four gaps should be equally wide, namely $x$ cm.`),
        { figur: wand(3, 40, 22.5), alt: t('Eine Wand, 210 cm breit. Drei gleich breite Bilder hängen nebeneinander. Links, rechts und dazwischen sind vier gleiche Lücken mit der Beschriftung x.', 'Una pared de 210 cm de ancho. Tres cuadros iguales cuelgan uno al lado del otro. A la izquierda, a la derecha y en medio hay cuatro espacios iguales con la etiqueta x.', 'A wall, 210 cm wide. Three equally wide pictures hang next to each other. On the left, on the right and in between there are four equal gaps labelled x.') }],
      felder: [
        wahl(t('Welche Gleichung passt?', '¿Qué ecuación corresponde?', 'Which equation fits?'), [r`$3x+40=210$`, r`$4x+40=210$`, r`$4x+120=210$`, r`$3x+120=210$`], 2, () => [[3, 40], [4, 40], [4, 120], [3, 120]].findIndex(([a, b]) => a === 3 + 1 && b === 40 + 40 + 40), { warum: [t('Zähle Lücken und Bilder im Bild nach.', 'Cuenta en el dibujo los espacios y los cuadros.', 'Count the gaps and the pictures in the drawing.'), t(r`Drei Bilder brauchen $3\mal40$ cm.`, r`Tres cuadros ocupan $3\mal40$ cm.`, r`Three pictures take up $3\mal40$ cm.`), null, t('Auch ganz links und ganz rechts ist eine Lücke.', 'También hay un espacio en cada extremo.', 'There is also a gap at each end.')] }),
        zahl(t('Wie breit ist eine Lücke?', '¿Cuánto mide cada espacio?', 'How wide is one gap?'), 22.5, (m) => m.nullstellen((x) => 4 * x + 120 - 210, 0, 200)[0], { einheit: 'cm', fallen: [[30, t('Es gibt eine Lücke mehr als Bilder.', 'Hay un espacio más que cuadros.', 'There is one more gap than there are pictures.'), () => 90 / 3], [42.5, t('Du hast nur ein Bild abgezogen.', 'Restaste un solo cuadro.', 'You only subtracted one picture.'), () => (210 - 40) / 4]] }),
        zahl(t(r`Stattdessen soll nur ein Bild hängen, $64$ cm breit und genau in der Mitte. Wie weit ist es dann vom Bild bis zu jeder Seite der Wand?`, r`En lugar de eso se cuelga un solo cuadro de $64$ cm de ancho, justo en el centro. ¿Qué distancia hay entonces del cuadro a cada lado de la pared?`, r`Instead, only one picture is to hang there, $64$ cm wide and exactly in the middle. How far is it from the picture to each side of the wall?`), 73, (m) => m.nullstellen((x) => x + 64 + x - 210, 0, 200)[0], { einheit: 'cm', fallen: [[146, t('Das ist der Platz links und rechts zusammen.', 'Ese es el espacio de los dos lados juntos.', 'That is the space on both sides together.'), () => 210 - 64], [41, t('Zieh zuerst das ganze Bild ab. Teile dann durch 2.', 'Resta primero todo el cuadro. Luego divide entre 2.', 'Subtract the whole picture first. Then divide by 2.'), () => 105 - 64]] }),
      ],
      tipp: t('Geh in Gedanken von links nach rechts an der Wand entlang.', 'Recorre mentalmente la pared de izquierda a derecha.', 'Walk along the wall from left to right in your mind.'),
      schritte: [
        s(t('Gleichung', 'Ecuación', 'Equation'), t(r`Vier Lücken und drei Bilder füllen die Wand:`, r`Cuatro espacios y tres cuadros llenan la pared:`, r`Four gaps and three pictures fill the wall:`), r`$$4x+3\mal40=210$$`),
        s(t('Lösen', 'Resolver', 'Solve'), r`$$\begin{aligned}4x&=90\\x&=22.5\end{aligned}$$`),
        s(t('Ein Bild', 'Un cuadro', 'One picture'), r`$$\begin{aligned}2x+64&=210\\2x&=146\\x&=73\end{aligned}$$`),
      ] },
    { id: 'pflanzen', niveau: 2, punkte: 5, rechner: false,
      titel: t('Wann sind sie gleich hoch?', '¿Cuándo miden lo mismo?', 'When are they the same height?'),
      aufgabe: [t(r`Eine Sonnenblume ist $35$ cm hoch und wächst $4$ cm pro Woche. Eine Bohne ist $14$ cm hoch und wächst $7$ cm pro Woche.`, r`Un girasol mide $35$ cm y crece $4$ cm por semana. Una planta de frijol mide $14$ cm y crece $7$ cm por semana.`, r`A sunflower is $35$ cm tall and grows $4$ cm a week. A bean plant is $14$ cm tall and grows $7$ cm a week.`)],
      felder: [
        wahl(t(r`$x$ ist die Anzahl der Wochen. Welche Gleichung sagt „beide sind gleich hoch“?`, r`$x$ es el número de semanas. ¿Qué ecuación dice «las dos miden lo mismo»?`, r`$x$ is the number of weeks. Which equation says “both are the same height”?`), [r`$39x=21x$`, r`$35x+4=14x+7$`, r`$35+4x=14+7x$`, r`$4x+7x=35+14$`], 2, () => [(x) => [39 * x, 21 * x], (x) => [35 * x + 4, 14 * x + 7], (x) => [35 + 4 * x, 14 + 7 * x], (x) => [11 * x, 49]].findIndex((f) => { const [a, b] = f(3); return a === 35 + 4 + 4 + 4 && b === 14 + 7 + 7 + 7; }), { warum: [t('Die Höhe am Anfang wächst nicht mit den Wochen.', 'La altura inicial no depende de las semanas.', 'The starting height does not grow with the weeks.'), t(r`Zu $x$ gehört das, was jede Woche dazukommt.`, r`La $x$ va con lo que crece cada semana.`, r`$x$ belongs with what is added every week.`), null, t('Links soll nur die Sonnenblume stehen, rechts nur die Bohne.', 'A la izquierda debe estar solo el girasol; a la derecha, solo el frijol.', 'Only the sunflower should be on the left, and only the bean plant on the right.')] }),
        zahl(t('Nach wie vielen Wochen sind beide gleich hoch?', '¿Después de cuántas semanas miden lo mismo?', 'After how many weeks are they the same height?'), 7, (m) => m.nullstellen((x) => 35 + 4 * x - 14 - 7 * x)[0], { fallen: [[21, t(r`So viele Zentimeter muss die Bohne aufholen. Jede Woche holt sie $3$ cm auf.`, r`Esos son los centímetros que el frijol debe recuperar. Cada semana recupera $3$ cm.`, r`That is how many centimetres the bean plant has to catch up. It gains $3$ cm every week.`), () => 35 - 14]] }),
        zahl(t('Wie hoch sind sie dann?', '¿Cuánto miden entonces?', 'How tall are they then?'), 63, () => { let a = 35, b = 14; while (a > b) { a += 4; b += 7; } return a; }, { einheit: 'cm', fallen: [[28, t('Das ist nur gewachsen. Die Höhe am Anfang kommt dazu.', 'Eso es solo lo que creció. Falta la altura inicial.', 'That is only the growth. Add the starting height.'), () => 4 * 7]] }),
        zahl(t(r`Um wie viele Zentimeter ist die Bohne nach $10$ Wochen höher?`, r`¿Cuántos centímetros más mide el frijol después de $10$ semanas?`, r`By how many centimetres is the bean plant taller after $10$ weeks?`), 9, () => 14 + 7 * 10 - (35 + 4 * 10), { einheit: 'cm', fallen: [[30, t(r`Die Sonnenblume hatte einen Vorsprung von $21$ cm.`, r`El girasol tenía una ventaja de $21$ cm.`, r`The sunflower had a head start of $21$ cm.`), () => 10 * 3]] }),
      ],
      tipp: t(r`Schreib für jede Pflanze einen Term mit $x$ auf.`, r`Escribe para cada planta una expresión con $x$.`, r`Write an expression with $x$ for each plant.`),
      schritte: [
        s(t('Zwei Terme', 'Dos expresiones', 'Two expressions'), t(r`Sonnenblume: $35+4x$. Bohne: $14+7x$.`, r`Girasol: $35+4x$. Frijol: $14+7x$.`, r`Sunflower: $35+4x$. Bean plant: $14+7x$.`)),
        s(t('Lösen', 'Resolver', 'Solve'), r`$$\begin{aligned}35+4x&=14+7x\\35&=14+3x\\21&=3x\\7&=x\end{aligned}$$`),
        s(t('Höhe', 'Altura', 'Height'), r`$$35+4\mal7=63$$`),
        s(t(r`Nach $10$ Wochen`, r`Después de $10$ semanas`, r`After $10$ weeks`), r`$$\begin{aligned}&(14+70)-(35+40)\\&=84-75=9\end{aligned}$$`),
      ] },
    { id: 'kalender', niveau: 3, punkte: 5, rechner: false,
      titel: t('Der Kalendertrick', 'El truco del calendario', 'The calendar trick'),
      aufgabe: [t(r`In einem Kalenderblatt stehen gleiche Wochentage untereinander. Eine Zeile tiefer ist das Datum um $7$ größer.`, r`En una hoja de calendario, los mismos días de la semana están uno debajo del otro. Una fila más abajo, la fecha es $7$ mayor.`, r`On a calendar page, the same days of the week are below each other. One row further down, the date is $7$ greater.`),
        { tabelle: [[t('Mo', 'lun', 'Mon'), t('Di', 'mar', 'Tue'), t('Mi', 'mié', 'Wed')], ['$x$', '$x+1$', '$x+2$'], ['$x+7$', '$x+8$', '$x+9$'], ['$x+14$', '$x+15$', '$x+16$']] }],
      felder: [
        zahl(t(r`Drei Montage untereinander haben zusammen die Summe $45$. Welches Datum hat der erste?`, r`Tres lunes seguidos, uno debajo del otro, suman $45$. ¿Qué fecha tiene el primero?`, r`Three Mondays below each other add up to $45$. What is the date of the first one?`), 8, () => { for (let x = 1; x <= 17; x++) if (x + (x + 7) + (x + 14) === 45) return x; return 0; }, { fallen: [[15, t('Das ist der mittlere Montag.', 'Ese es el lunes del medio.', 'That is the Monday in the middle.'), () => 45 / 3], [14, t(r`Aufeinander folgende Montage liegen $7$ Tage auseinander, nicht $1$.`, r`Dos lunes seguidos están a $7$ días de distancia, no a $1$.`, r`Mondays in a row are $7$ days apart, not $1$.`), () => (45 - 3) / 3]] }),
        zahl(t(r`Ein Quadrat aus vier Tagen, zum Beispiel $x$, $x+1$, $x+7$ und $x+8$, hat die Summe $72$. Welche Zahl ist die kleinste?`, r`Un cuadrado de cuatro días, por ejemplo $x$, $x+1$, $x+7$ y $x+8$, suma $72$. ¿Cuál es el número menor?`, r`A square of four days, for example $x$, $x+1$, $x+7$ and $x+8$, has the sum $72$. Which number is the smallest?`), 14, () => { for (let x = 1; x < 24; x++) if (x + x + 1 + x + 7 + x + 8 === 72) return x; return 0; }, { fallen: [[18, t(r`Das ist $72\geteilt4$. Die anderen Tage sind aber größer als $x$.`, r`Eso es $72\geteilt4$. Pero los otros días son mayores que $x$.`, r`That is $72\geteilt4$. But the other days are greater than $x$.`), () => 72 / 4]] }),
        wahl(t(r`Können drei Montage untereinander die Summe $40$ haben?`, r`¿Pueden tres lunes uno debajo del otro sumar $40$?`, r`Can three Mondays below each other add up to $40$?`), [t('ja', 'sí', 'yes'), t(r`nein, denn $40$ ist nicht durch $3$ teilbar`, r`no, porque $40$ no es divisible entre $3$`, r`no, because $40$ is not divisible by $3$`), t(r`nein, denn $40$ ist zu klein`, r`no, porque $40$ es demasiado pequeño`, r`no, because $40$ is too small`)], 1, () => { const w = []; for (let x = 1; x <= 17; x++) w.push(3 * x + 21); return w.includes(40) ? 0 : Math.min(...w) < 40 ? 1 : 2; }, { warum: [t(r`Dann wäre $3x=19$. Ein Datum ist aber eine ganze Zahl.`, r`Entonces sería $3x=19$. Pero una fecha es un número entero.`, r`Then $3x=19$. But a date is a whole number.`), null, t(r`$24$, $27$, $30$ gehen. Zu klein ist $40$ also nicht.`, r`$24$, $27$ y $30$ sí son posibles. Entonces $40$ no es demasiado pequeño.`, r`$24$, $27$ and $30$ are possible. So $40$ is not too small.`)] }),
      ],
      tipp: t(r`Nenne das erste Datum $x$. Schreib die anderen mit $x$ auf und addiere.`, r`Llama $x$ a la primera fecha. Escribe las otras con $x$ y suma.`, r`Call the first date $x$. Write the others with $x$ and add.`),
      schritte: [
        s(t('Drei Montage', 'Tres lunes', 'Three Mondays'), r`$$x+(x+7)+(x+14)=3x+21$$`, r`$$\begin{aligned}3x+21&=45\\3x&=24\\x&=8\end{aligned}$$`, t(r`Probe: $8+15+22=45$.`, r`Comprobación: $8+15+22=45$.`, r`Check: $8+15+22=45$.`)),
        s(t('Vier Tage', 'Cuatro días', 'Four days'), r`$$\begin{aligned}4x+16&=72\\4x&=56\\x&=14\end{aligned}$$`),
        s(t('Geht 40?', '¿Se puede 40?', 'Is 40 possible?'), t(r`$3x+21$ ist immer durch $3$ teilbar, denn $3x$ und $21$ sind es. $40$ ist es nicht.`, r`$3x+21$ siempre es divisible entre $3$, porque $3x$ y $21$ lo son. $40$ no lo es.`, r`$3x+21$ is always divisible by $3$, because $3x$ and $21$ are. $40$ is not.`)),
      ] },
  ],
};
