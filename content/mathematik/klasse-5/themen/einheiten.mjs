import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const kasten = (x, y, b, h, stil) => ({ ecken: [[x, y], [x + b, y], [x + b, y + h], [x, y + h]], stil });
const rand = (e, stil = 'achse') => e.map((q, i) => ({ von: q, nach: e[(i + 1) % e.length], stil }));
/** Lineal von a bis b (in cm) mit Millimeterstrichen; darüber liegt ein Schlüssel von u bis v */
const lineal = (a, b, u, v) => ({ x: [a - 0.6, b + 0.6], y: [-1.7, 1.6],
  flaechen: [{ ...kasten(u, 0.42, v - u - 1, 0.22) }, { ...kasten(u, 0.12, 0.22, 0.3) }, { ...kasten(u + 0.45, 0.12, 0.22, 0.3) }],
  sektoren: [{ m: [v - 0.6, 0.53], r: 0.6, von: 0, bis: 360 }],
  boegen: [{ m: [v - 0.6, 0.53], r: 0.6, von: 0, bis: 360 }],
  strecken: [...rand([[a - 0.3, -1.5], [b + 0.35, -1.5], [b + 0.35, 0], [a - 0.3, 0]]),
    ...Array.from({ length: (b - a) * 10 + 1 }, (_, i) => ({ von: [a + i / 10, 0], nach: [a + i / 10, i % 10 ? (i % 5 ? -0.2 : -0.33) : -0.48], stil: 'achse' })),
    { von: [u, 0], nach: [u, 1.35], stil: 'hilf' }, { von: [v, 0], nach: [v, 1.35], stil: 'hilf' }],
  texte: Array.from({ length: b - a + 1 }, (_, i) => ({ p: [a + i, -0.5], n: String(a + i), lage: 'u' })) });
/** Balkenwaage im Gleichgewicht */
const WAAGE = { x: [-5, 5], y: [-0.2, 4.9],
  flaechen: [{ ecken: [[-0.9, 0], [0.9, 0], [0.12, 0.5], [0.12, 3], [-0.12, 3], [-0.12, 0.5]] }, kasten(-1.55, 2.2, 0.75, 0.7, 'sek'), kasten(1.1, 2.2, 1.05, 1.15, 'sek'), kasten(2.4, 2.2, 0.75, 0.7, 'sek')],
  sektoren: [{ m: [-2.75, 3.1], r: 0.9, von: 0, bis: 360 }],
  boegen: [{ m: [-2.75, 3.1], r: 0.9, von: 0, bis: 360, stil: 'achse' }],
  strecken: [{ von: [-2.2, 1.4], nach: [2.2, 1.4], stil: 'achse' }, { von: [-2.2, 1.4], nach: [-2.2, 2.2], stil: 'achse' }, { von: [2.2, 1.4], nach: [2.2, 2.2], stil: 'achse' }, { von: [-3.9, 2.2], nach: [-0.6, 2.2], stil: 'achse' }, { von: [0.6, 2.2], nach: [3.9, 2.2], stil: 'achse' },
    ...rand(kasten(-1.55, 2.2, 0.75, 0.7).ecken), ...rand(kasten(1.1, 2.2, 1.05, 1.15).ecken), ...rand(kasten(2.4, 2.2, 0.75, 0.7).ecken)],
  texte: [{ p: [-2.75, 4.05], n: t('Melone', 'melón', 'melon'), lage: 'o' }, { p: [-1.18, 2.95], n: '50 g', lage: 'o' }, { p: [1.62, 3.4], n: '2 kg', lage: 'o' }, { p: [2.78, 2.95], n: '200 g', lage: 'o' }] };

export default {
  id: 'einheiten', reihe: 120, bereich: 'groessen', farbe: 'ocker', vorher: ['schriftlich-rechnen'],
  slug: t('einheiten-umrechnen', 'convertir-unidades', 'converting-units'),
  titel: t('Einheiten umrechnen', 'Convertir unidades', 'Converting units'),
  kurz: t(
    'Längen, Gewichte und Geld in eine andere Einheit umrechnen und damit rechnen, auch mit Komma.',
    'Pasar longitudes, pesos y dinero a otra unidad y calcular con ellos, también con coma.',
    'Changing lengths, weights and money into another unit and calculating with them, including decimals.',
  ),
  suche: t(
    'Einheiten Größen Länge Masse Gewicht Geld Millimeter Zentimeter Dezimeter Meter Kilometer Milligramm Gramm Kilogramm Tonne Euro Cent umwandeln umrechnen Komma',
    'unidades magnitudes longitud masa peso dinero milímetro centímetro decímetro metro kilómetro miligramo gramo kilogramo tonelada euro céntimo convertir coma',
    'units measures length mass weight money millimetre centimetre decimetre metre kilometre milligram gram kilogram tonne euro cent convert decimal point',
  ),
  merke: [
    { titel: t('Die Längen', 'Las longitudes', 'Lengths'), text: [
      { tabelle: [[t('Einheit', 'Unidad', 'Unit'), t('ist so viel wie', 'equivale a', 'is the same as'), t('zum Beispiel', 'por ejemplo', 'for example')],
        [t(r`$1$ km`, r`$1$ km`, r`$1$ km`), r`$1000$ m`, t('ein kurzer Spaziergang', 'un paseo corto', 'a short walk')],
        [r`$1$ m`, r`$10$ dm`, t('ein großer Schritt', 'un paso grande', 'a big step')],
        [r`$1$ dm`, r`$10$ cm`, t('eine Hand breit', 'el ancho de una mano', 'the width of a hand')],
        [r`$1$ cm`, r`$10$ mm`, t('ein Fingernagel', 'una uña', 'a fingernail')]] },
      t(r`Von m bis mm gilt: Jede Einheit hat $10$ von der nächsten. Nur bei km und m sind es $1000$.`, r`De m a mm, cada unidad tiene $10$ de la siguiente. Solo entre km y m son $1000$.`, r`From m down to mm, each unit has $10$ of the next one. Only for km and m it is $1000$.`),
    ] },
    { titel: t('Gewichte und Geld', 'Pesos y dinero', 'Weights and money'), text: [
      { tabelle: [[t('Einheit', 'Unidad', 'Unit'), t('ist so viel wie', 'equivale a', 'is the same as')], [r`$1$ t`, r`$1000$ kg`], [r`$1$ kg`, r`$1000$ g`], [r`$1$ g`, r`$1000$ mg`], [r`$1$ €`, t(r`$100$ Cent`, r`$100$ céntimos`, r`$100$ cents`)]] },
      t(r`Bei Gewichten sind es immer $1000$.`, r`En los pesos son siempre $1000$.`, r`With weights it is always $1000$.`),
    ] },
    { titel: t('Mal oder geteilt?', '¿Multiplicar o dividir?', 'Multiply or divide?'), text: [
      t(r`**In die kleinere Einheit: mal.** Du brauchst mehr davon. $7$ m sind $7\mal100=700$ cm.`, r`**A la unidad menor: multiplica.** Necesitas más de ellas. $7$ m son $7\mal100=700$ cm.`, r`**To the smaller unit: multiply.** You need more of them. $7$ m is $7\mal100=700$ cm.`),
      t(r`**In die größere Einheit: geteilt.** Du brauchst weniger davon. $6000$ g sind $6000\geteilt1000=6$ kg.`, r`**A la unidad mayor: divide.** Necesitas menos de ellas. $6000$ g son $6000\geteilt1000=6$ kg.`, r`**To the larger unit: divide.** You need fewer of them. $6000$ g is $6000\geteilt1000=6$ kg.`),
    ] },
    { titel: t('Mit Komma: die Einheitentafel', 'Con coma: la tabla de unidades', 'With decimals: the unit table'), text: [
      { tabelle: [[t('Länge', 'Longitud', 'Length'), 'm', 'dm', 'cm', 'mm'], [r`$3.08$ m`, r`$3$`, r`$0$`, r`$8$`, r`$0$`]] },
      t(r`Vor dem Komma stehen die Meter. Danach kommen dm, cm und mm. Lies bis zur Spalte cm: $3.08$ m sind $308$ cm. Lies bis zur Spalte mm: Es sind $3080$ mm.`, r`Antes de la coma están los metros. Después vienen dm, cm y mm. Lee hasta la columna cm: $3.08$ m son $308$ cm. Lee hasta la columna mm: son $3080$ mm.`, r`The metres stand before the decimal point. Then come dm, cm and mm. Read as far as the cm column: $3.08$ m is $308$ cm. Read as far as the mm column: it is $3080$ mm.`),
    ] },
    { titel: t('Erst gleiche Einheit, dann rechnen', 'Primero la misma unidad, después calcular', 'Same unit first, then calculate'), text: [
      t(r`$1.6$ kg und $250$ g kannst du nicht einfach addieren. Rechne beides in Gramm:`, r`No puedes sumar $1.6$ kg y $250$ g directamente. Pasa todo a gramos:`, r`You cannot simply add $1.6$ kg and $250$ g. Change both to grams:`), r`$$1600+250=1850$$`,
      t(r`Das sind $1850$ g oder $1.85$ kg.`, r`Son $1850$ g o $1.85$ kg.`, r`That is $1850$ g or $1.85$ kg.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Selma hat eine Rolle mit $3$ m Geschenkband. Sie braucht $85$ cm für ein kleines und $1.2$ m für ein großes Geschenk. Wie viel Band bleibt übrig?`, r`Selma tiene un rollo con $3$ m de cinta de regalo. Usa $85$ cm para un regalo pequeño y $1.2$ m para uno grande. ¿Cuánta cinta queda?`, r`Selma has a roll with $3$ m of gift ribbon. She needs $85$ cm for a small present and $1.2$ m for a big one. How much ribbon is left?`)],
    schritte: [
      s(t('Alles in Zentimeter', 'Todo en centímetros', 'Everything in centimetres'), r`$$3\mal100=300\qquad1.2\mal100=120$$`),
      s(t('Abziehen', 'Restar', 'Subtract'), r`$$300-85-120=95$$`),
      s(t('Zurück in Meter', 'De vuelta a metros', 'Back to metres'), r`$$95\geteilt100=0.95$$`),
    ],
    antwort: t(r`Es bleiben $95$ cm übrig, das sind $0.95$ m.`, r`Quedan $95$ cm, es decir, $0.95$ m.`, r`$95$ cm is left, which is $0.95$ m.`),
  },
  fehler: [
    { titel: t('Mit der falschen Zahl gerechnet', 'Usar el número equivocado', 'Using the wrong number'), text: [t(r`$1$ m hat $100$ cm, aber $1$ kg hat $1000$ g. Denk an etwas, das du kennst: Eine Packung Mehl wiegt $1$ kg, und darauf steht $1000$ g.`, r`$1$ m tiene $100$ cm, pero $1$ kg tiene $1000$ g. Piensa en algo conocido: un paquete de harina pesa $1$ kg y en él dice $1000$ g.`, r`$1$ m has $100$ cm, but $1$ kg has $1000$ g. Think of something you know: a bag of flour weighs $1$ kg, and it says $1000$ g on it.`)] },
    { titel: t('Die Null vergessen', 'Olvidar el cero', 'Forgetting the zero'), text: [t(r`$3$ m $5$ cm sind nicht $3.5$ m. Es sind $305$ cm, also $3.05$ m. Bei den dm steht eine Null.`, r`$3$ m $5$ cm no son $3.5$ m. Son $305$ cm, o sea, $3.05$ m. En los dm va un cero.`, r`$3$ m $5$ cm is not $3.5$ m. It is $305$ cm, so $3.05$ m. There is a zero for the dm.`)] },
    { titel: t('Verschiedene Einheiten gemischt', 'Mezclar unidades', 'Mixing units'), text: [t(r`$48$ cm geteilt durch $8$ mm ist nicht $6$. Schreib zuerst beides in Millimeter.`, r`$48$ cm divididos entre $8$ mm no son $6$. Escribe primero todo en milímetros.`, r`$48$ cm divided by $8$ mm is not $6$. First write both in millimetres.`)] },
  ],
  aufgaben: [
    { id: 'igel', niveau: 1, punkte: 3, rechner: false,
      titel: t('Steckbrief eines Igels', 'La ficha de un erizo', 'Hedgehog fact file'),
      aufgabe: [t('Theo schreibt einen Steckbrief über den Igel in seinem Garten. Er hat die Einheiten vergessen.', 'Theo escribe una ficha sobre el erizo de su jardín. Olvidó las unidades.', 'Theo is writing a fact file about the hedgehog in his garden. He has forgotten the units.')],
      felder: [
        wahl(t(r`Der Igel ist $25$ … lang.`, r`El erizo mide $25$ … de largo.`, r`The hedgehog is $25$ … long.`), ['mm', 'cm', 'm'], 1, 'begriff', { warum: [t('So lang ist eher ein großer Käfer.', 'Eso mide más bien un escarabajo grande.', 'That is more like a big beetle.'), null, t('So lang sind zwei Busse hintereinander.', 'Eso miden dos autobuses en fila.', 'That is as long as two buses in a row.')] }),
        wahl(t(r`Er wiegt $900$ … .`, r`Pesa $900$ … .`, r`It weighs $900$ … .`), ['mg', 'g', 'kg'], 1, 'begriff', { warum: [t('So viel wiegt ungefähr eine Büroklammer.', 'Eso pesa más o menos un clip.', 'That is about what a paper clip weighs.'), null, t('So viel wiegt ein Pferd oder mehr.', 'Eso pesa un caballo, o más.', 'That is what a horse weighs, or more.')] }),
        zahl(t(r`Vor dem Winterschlaf soll er $1.2$ kg wiegen. Wie viel Gramm fehlen noch?`, r`Antes de hibernar debe pesar $1.2$ kg. ¿Cuántos gramos le faltan?`, r`Before hibernating it should weigh $1.2$ kg. How many grams are still missing?`), 300, () => 1.2 * 1000 - 900, { einheit: 'g', fallen: [[102, t(r`$1.2$ kg sind $1200$ g, nicht $1002$ g.`, r`$1.2$ kg son $1200$ g, no $1002$ g.`, r`$1.2$ kg is $1200$ g, not $1002$ g.`), () => 1000 + 2 - 900]] }),
      ],
      tipp: t('Ein Lineal in der Federmappe ist etwas kürzer als der Igel. Eine Packung Mehl ist etwas schwerer.', 'Una regla corta mide un poco menos que el erizo. Un paquete de harina pesa un poco más.', 'A short ruler is a little shorter than the hedgehog. A bag of flour is a little heavier.'),
      schritte: [
        s(t('Länge und Gewicht', 'Longitud y peso', 'Length and weight'), t(r`Der Igel ist $25$ cm lang und wiegt $900$ g.`, r`El erizo mide $25$ cm y pesa $900$ g.`, r`The hedgehog is $25$ cm long and weighs $900$ g.`)),
        s(t('Was fehlt noch?', '¿Cuánto falta?', 'What is still missing?'), r`$$1.2\mal1000=1200$$`, r`$$1200-900=300$$`),
      ] },
    { id: 'lineal', niveau: 1, punkte: 3, rechner: false,
      titel: t('Das abgebrochene Lineal', 'La regla rota', 'The broken ruler'),
      aufgabe: [t('Von Junas Lineal ist ein Stück abgebrochen. Sie misst damit trotzdem einen Schlüssel.', 'A la regla de Juna se le rompió un pedazo. Aun así, mide con ella una llave.', 'A piece of Juna’s ruler has broken off. She still uses it to measure a key.'),
        { figur: lineal(3, 11, 4, 9.5), alt: t('Ein Lineal, das bei 3 beginnt und bis 11 geht. Der Schlüssel liegt von 4 bis genau in die Mitte zwischen 9 und 10.', 'Una regla que empieza en 3 y llega hasta 11. La llave va desde 4 hasta justo la mitad entre 9 y 10.', 'A ruler that starts at 3 and goes up to 11. The key reaches from 4 to exactly halfway between 9 and 10.') }],
      felder: [
        zahl(t('Wie viele Zentimeter lang ist der Schlüssel?', '¿Cuántos centímetros mide la llave?', 'How many centimetres long is the key?'), 5.5, () => 95 / 10 - 40 / 10, { einheit: 'cm', fallen: [[9.5, t(r`Der Schlüssel beginnt nicht bei $0$, sondern bei $4$.`, r`La llave no empieza en $0$, sino en $4$.`, r`The key does not start at $0$ but at $4$.`), () => 9.5], [6.5, t(r`Das Lineal beginnt bei $3$, der Schlüssel erst bei $4$.`, r`La regla empieza en $3$, pero la llave en $4$.`, r`The ruler starts at $3$, but the key starts at $4$.`), () => 9.5 - 3]] }),
        zahl(t('Wie viele Millimeter sind das?', '¿Cuántos milímetros son?', 'How many millimetres is that?'), 55, () => 95 - 40, { einheit: 'mm', fallen: [[550, t(r`$1$ cm hat $10$ mm, nicht $100$.`, r`$1$ cm tiene $10$ mm, no $100$.`, r`$1$ cm has $10$ mm, not $100$.`), () => 5.5 * 100]] }),
        zahl(t(r`Ein Pinsel ist $1.7$ dm lang. Wie viele Zentimeter sind das?`, r`Un pincel mide $1.7$ dm. ¿Cuántos centímetros son?`, r`A paintbrush is $1.7$ dm long. How many centimetres is that?`), 17, () => 1.7 * 10, { einheit: 'cm', fallen: [[170, t(r`$1$ dm hat $10$ cm. $100$ cm sind schon $1$ m.`, r`$1$ dm tiene $10$ cm. $100$ cm ya son $1$ m.`, r`$1$ dm has $10$ cm. $100$ cm is already $1$ m.`), () => 1.7 * 100]] }),
      ],
      tipp: t(r`Zähl die Schritte von $4$ an.`, r`Cuenta los pasos a partir de $4$.`, r`Count the steps starting from $4$.`),
      schritte: [
        s(t('Ende minus Anfang', 'Final menos inicio', 'End minus start'), r`$$9.5-4=5.5$$`),
        s(t('In Millimeter', 'En milímetros', 'In millimetres'), r`$$5.5\mal10=55$$`),
        s(t('Der Pinsel', 'El pincel', 'The paintbrush'), r`$$1.7\mal10=17$$`),
      ] },
    { id: 'spardose', niveau: 1, punkte: 3, rechner: false,
      titel: t('Münzen aus der Spardose', 'Monedas de la alcancía', 'Coins from the money box'),
      aufgabe: [t(r`Malik leert seine Spardose. Er findet $3$ Münzen zu $2$ €, $7$ Münzen zu $50$ Cent und $4$ Münzen zu $20$ Cent.`, r`Malik vacía su alcancía. Encuentra $3$ monedas de $2$ €, $7$ monedas de $50$ céntimos y $4$ monedas de $20$ céntimos.`, r`Malik empties his money box. He finds $3$ coins worth $2$ €, $7$ coins worth $50$ cents and $4$ coins worth $20$ cents.`)],
      felder: [
        zahl(t('Wie viele Cent sind das zusammen?', '¿Cuántos céntimos son en total?', 'How many cents is that altogether?'), 1030, () => 3 * 200 + 7 * 50 + 4 * 20, { einheit: t('Cent', 'céntimos', 'cents'), fallen: [[436, t(r`$2$ € sind $200$ Cent, nicht $2$ Cent.`, r`$2$ € son $200$ céntimos, no $2$.`, r`$2$ € is $200$ cents, not $2$.`), () => 3 * 2 + 7 * 50 + 4 * 20]] }),
        zahl(t('Wie viele Euro sind das?', '¿Cuántos euros son?', 'How many euros is that?'), 10.3, () => 6 + 3.5 + 0.8, { einheit: '€', fallen: [[103, t(r`Teile durch $100$, nicht durch $10$.`, r`Divide entre $100$, no entre $10$.`, r`Divide by $100$, not by $10$.`), () => 1030 / 10]] }),
        zahl(t(r`Ein Buch über Drachen kostet $14.90$ €. Wie viel Euro fehlen ihm?`, r`Un libro de dragones cuesta $14.90$ €. ¿Cuántos euros le faltan?`, r`A book about dragons costs $14.90$ €. How many euros is he short?`), 4.6, () => (1490 - 1030) / 100, { einheit: '€', fallen: [[4.87, t(r`$10$ € und $30$ Cent sind $10.30$ €, nicht $10.03$ €.`, r`$10$ € y $30$ céntimos son $10.30$ €, no $10.03$ €.`, r`$10$ € and $30$ cents is $10.30$ €, not $10.03$ €.`), () => 14.9 - 10.03]] }),
      ],
      tipp: t('Rechne jede Sorte Münzen einzeln in Cent.', 'Calcula cada tipo de moneda por separado, en céntimos.', 'Work out each kind of coin separately, in cents.'),
      schritte: [
        s(t('Jede Sorte in Cent', 'Cada tipo en céntimos', 'Each kind in cents'), r`$$3\mal200=600$$`, r`$$7\mal50=350$$`, r`$$4\mal20=80$$`),
        s(t('Zusammen', 'En total', 'Altogether'), r`$$600+350+80=1030$$`, r`$$1030\geteilt100=10.30$$`),
        s(t('Was fehlt', 'Lo que falta', 'What is missing'), r`$$14.90-10.30=4.60$$`),
      ] },
    { id: 'waage', niveau: 2, punkte: 4, rechner: false,
      titel: t('Eine Melone auf der Waage', 'Un melón en la balanza', 'A melon on the scales'),
      aufgabe: [t('Die Waage steht im Gleichgewicht. Auf beiden Seiten liegt also gleich viel.', 'La balanza está en equilibrio. Hay lo mismo en los dos lados.', 'The scales are balanced. So there is the same weight on both sides.'),
        { figur: WAAGE, alt: t('Eine Waage im Gleichgewicht. Links liegen eine Melone und ein Gewicht mit 50 g. Rechts liegen Gewichte mit 2 kg und 200 g.', 'Una balanza en equilibrio. A la izquierda hay un melón y una pesa de 50 g. A la derecha, pesas de 2 kg y 200 g.', 'Balanced scales. On the left there is a melon and a 50 g weight. On the right there are weights of 2 kg and 200 g.') }],
      felder: [
        zahl(t('Wie viel Gramm liegen auf der rechten Seite?', '¿Cuántos gramos hay en el lado derecho?', 'How many grams are on the right-hand side?'), 2200, () => 2 * 1000 + 200, { einheit: 'g', fallen: [[400, t(r`$1$ kg hat $1000$ g, nicht $100$.`, r`$1$ kg tiene $1000$ g, no $100$.`, r`$1$ kg has $1000$ g, not $100$.`), () => 2 * 100 + 200], [202, t('Rechne die Kilogramm zuerst in Gramm um.', 'Pasa primero los kilogramos a gramos.', 'Change the kilograms to grams first.'), () => 2 + 200]] }),
        zahl(t('Wie viel Gramm wiegt die Melone?', '¿Cuántos gramos pesa el melón?', 'How many grams does the melon weigh?'), 2150, () => 2200 - 50, { einheit: 'g', fallen: [[2250, t(r`Links liegt schon ein Gewicht mit $50$ g. Die Melone ist also leichter als die rechte Seite.`, r`A la izquierda ya hay una pesa de $50$ g. El melón pesa menos que el lado derecho.`, r`There is already a $50$ g weight on the left. So the melon is lighter than the right-hand side.`), () => 2200 + 50]] }),
        zahl(t('Wie viele Kilogramm sind das?', '¿Cuántos kilogramos son?', 'How many kilograms is that?'), 2.15, () => 2 + 150 / 1000, { einheit: 'kg', fallen: [[21.5, t(r`Teile durch $1000$, nicht durch $100$.`, r`Divide entre $1000$, no entre $100$.`, r`Divide by $1000$, not by $100$.`), () => 2150 / 100]] }),
      ],
      tipp: t(r`Nimm in Gedanken auf beiden Seiten $50$ g weg.`, r`Imagina que quitas $50$ g de los dos lados.`, r`Imagine taking $50$ g away from both sides.`),
      schritte: [
        s(t('Die rechte Seite', 'El lado derecho', 'The right-hand side'), r`$$2\mal1000+200=2200$$`),
        s(t('Die Melone', 'El melón', 'The melon'), r`$$2200-50=2150$$`),
        s(t('In Kilogramm', 'En kilogramos', 'In kilograms'), r`$$2150\geteilt1000=2.15$$`),
      ] },
    { id: 'buecherregal', niveau: 2, punkte: 4, rechner: false,
      titel: t('Platz im Bücherregal', 'Espacio en el estante', 'Space on the bookshelf'),
      aufgabe: [t(r`Ein Regalbrett ist $90$ cm lang. Darauf stehen $12$ dicke Lexika. Jedes ist $3.5$ cm dick.`, r`Un estante mide $90$ cm de largo. Hay $12$ enciclopedias gruesas en él. Cada una tiene $3.5$ cm de grosor.`, r`A shelf is $90$ cm long. There are $12$ thick encyclopedias on it. Each one is $3.5$ cm thick.`)],
      felder: [
        zahl(t('Wie viele Zentimeter brauchen die Lexika?', '¿Cuántos centímetros ocupan las enciclopedias?', 'How many centimetres do the encyclopedias take up?'), 42, () => (12 * 35) / 10, { einheit: 'cm', fallen: [[36.5, t(r`Die halben Zentimeter gibt es auch $12$-mal.`, r`Los medios centímetros también se repiten $12$ veces.`, r`The half centimetres also come $12$ times.`), () => 12 * 3 + 0.5]] }),
        zahl(t('Wie viele Zentimeter sind noch frei?', '¿Cuántos centímetros quedan libres?', 'How many centimetres are still free?'), 48, () => 90 - 12 * 3.5, { einheit: 'cm' }),
        zahl(t(r`Ein Comicheft ist $8$ mm dick. Wie viele Hefte passen noch hinein?`, r`Una historieta tiene $8$ mm de grosor. ¿Cuántas caben todavía?`, r`A comic is $8$ mm thick. How many comics still fit?`), 60, () => 480 / 8, { fallen: [[6, t('Zentimeter und Millimeter gemischt. Rechne den freien Platz erst in Millimeter um.', 'Mezclaste centímetros y milímetros. Pasa primero el espacio libre a milímetros.', 'You mixed centimetres and millimetres. Change the free space to millimetres first.'), () => 48 / 8], [112.5, t('Die Lexika stehen auch noch auf dem Brett.', 'Las enciclopedias también están en el estante.', 'The encyclopedias are still on the shelf too.'), () => 900 / 8]] }),
      ],
      tipp: t('Zwei Lexika zusammen sind genau so dick wie eine ganze Zahl in Zentimetern.', 'Dos enciclopedias juntas miden un número entero de centímetros.', 'Two encyclopedias together measure a whole number of centimetres.'),
      schritte: [
        s(t('Die Lexika', 'Las enciclopedias', 'The encyclopedias'), t(r`Zwei zusammen: $2\mal3.5=7$ cm. Es sind $6$ Paare:`, r`Dos juntas: $2\mal3.5=7$ cm. Son $6$ pares:`, r`Two together: $2\mal3.5=7$ cm. There are $6$ pairs:`), r`$$6\mal7=42$$`),
        s(t('Freier Platz', 'Espacio libre', 'Free space'), r`$$90-42=48$$`),
        s(t('Die Comics', 'Las historietas', 'The comics'), t(r`$48$ cm sind $480$ mm.`, r`$48$ cm son $480$ mm.`, r`$48$ cm is $480$ mm.`), r`$$480\geteilt8=60$$`),
      ] },
    { id: 'knaeckebrot', niveau: 3, punkte: 5, rechner: false,
      titel: t('Ein Turm aus Knäckebrot', 'Una torre de galletas crocantes', 'A tower of crispbread'),
      aufgabe: [t(r`Eine Scheibe Knäckebrot ist $6$ mm dick. In einem Paket liegen $20$ Scheiben übereinander. Zusammen wiegen sie $0.24$ kg.`, r`Una galleta crocante tiene $6$ mm de grosor. En un paquete hay $20$ galletas, una sobre otra. Juntas pesan $0.24$ kg.`, r`A slice of crispbread is $6$ mm thick. In a pack there are $20$ slices on top of each other. Together they weigh $0.24$ kg.`)],
      felder: [
        zahl(t('Wie viele Zentimeter hoch ist der Stapel in einem Paket?', '¿Cuántos centímetros de alto tiene la pila de un paquete?', 'How many centimetres high is the pile in one pack?'), 12, () => (20 * 6) / 10, { einheit: 'cm', fallen: [[120, t('Das sind Millimeter. Gefragt sind Zentimeter.', 'Eso son milímetros. Se piden centímetros.', 'That is millimetres. The question asks for centimetres.'), () => 20 * 6]] }),
        zahl(t('Wie viel Gramm wiegt eine Scheibe?', '¿Cuántos gramos pesa una galleta?', 'How many grams does one slice weigh?'), 12, () => 240 / 20, { einheit: 'g', fallen: [[1.2, t(r`$0.24$ kg sind $240$ g, nicht $24$ g.`, r`$0.24$ kg son $240$ g, no $24$ g.`, r`$0.24$ kg is $240$ g, not $24$ g.`), () => 24 / 20]] }),
        zahl(t(r`Theo ist $1.2$ m groß. Er stapelt Scheiben, bis der Turm so hoch ist wie er. Wie viele Kilogramm Knäckebrot sind das?`, r`Theo mide $1.2$ m. Apila galletas hasta que la torre es tan alta como él. ¿Cuántos kilogramos de galletas son?`, r`Theo is $1.2$ m tall. He piles up slices until the tower is as tall as he is. How many kilograms of crispbread is that?`), 2.4, () => ((1200 / 6) * 12) / 1000, { einheit: 'kg', fallen: [[10, t('So viele Pakete sind es. Jedes wiegt weniger als ein Kilogramm.', 'Esa es la cantidad de paquetes. Cada uno pesa menos de un kilogramo.', 'That is the number of packs. Each one weighs less than one kilogram.'), () => 120 / 12], [0.24, t(r`$1.2$ m sind $120$ cm, nicht $12$ cm.`, r`$1.2$ m son $120$ cm, no $12$ cm.`, r`$1.2$ m is $120$ cm, not $12$ cm.`), () => (12 / 12) * 0.24]] }),
      ],
      tipp: t('Wie viele Stapel aus einem Paket passen übereinander in den Turm?', '¿Cuántas pilas de un paquete caben una sobre otra en la torre?', 'How many piles from one pack fit on top of each other in the tower?'),
      schritte: [
        s(t('Die Höhe', 'La altura', 'The height'), r`$$20\mal6=120$$`, t(r`$120$ mm sind $12$ cm.`, r`$120$ mm son $12$ cm.`, r`$120$ mm is $12$ cm.`)),
        s(t('Eine Scheibe', 'Una galleta', 'One slice'), t(r`$0.24$ kg sind $240$ g.`, r`$0.24$ kg son $240$ g.`, r`$0.24$ kg is $240$ g.`), r`$$240\geteilt20=12$$`),
        s(t('Der Turm', 'La torre', 'The tower'), t(r`$1.2$ m sind $120$ cm. Das sind $120\geteilt12=10$ Pakete.`, r`$1.2$ m son $120$ cm. Son $120\geteilt12=10$ paquetes.`, r`$1.2$ m is $120$ cm. That is $120\geteilt12=10$ packs.`), r`$$10\mal0.24=2.4$$`),
      ] },
  ],
};
