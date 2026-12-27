import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const alle = (a, b, p) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);
/** Messkrug: ein Strich je Teil, `voll` Teile sind gefüllt, an jedem zweiten Strich steht eine Zahl in ml */
const krug = (teile, voll, ml) => ({ x: [-5, 9], y: [-0.4, teile + 0.9],
  flaechen: [{ ecken: [[0, 0], [4, 0], [4, voll], [0, voll]] }],
  strecken: [{ von: [0, teile + 0.6], nach: [0, 0] }, { von: [0, 0], nach: [4, 0] }, { von: [4, 0], nach: [4, teile + 0.6] }, { von: [0, voll], nach: [4, voll] },
    ...Array.from({ length: teile }, (_, i) => ({ von: [i % 2 ? 2.8 : 3.3, i + 1], nach: [4, i + 1], stil: 'achse' })),
    { von: [0, teile - 1], nach: [-1.4, teile - 1] }, { von: [-1.4, teile - 1], nach: [-1.4, 2] }, { von: [-1.4, 2], nach: [0, 2] }],
  texte: Array.from({ length: teile / 2 }, (_, i) => ({ p: [4, 2 * (i + 1)], n: `${2 * (i + 1) * ml} ml`, lage: 'r' })) });

export default {
  id: 'laengen-gewichte-liter', reihe: 90, bereich: 'groessen', farbe: 'petrol', vorher: ['zahlen-bis-eine-million'],
  slug: t('laengen-gewichte-liter', 'longitudes-pesos-litros', 'lengths-weights-litres'),
  titel: t('Längen, Gewichte und Liter', 'Longitudes, pesos y litros', 'Lengths, weights and litres'),
  kurz: t(
    'Kilometer, Kilogramm und Liter in kleinere Einheiten umrechnen und mit ihnen rechnen.',
    'Convertir kilómetros, kilogramos y litros a unidades más pequeñas y calcular con ellos.',
    'Changing kilometres, kilograms and litres into smaller units and calculating with them.',
  ),
  suche: t(
    'Größen Einheiten umrechnen umwandeln Kilometer Meter Zentimeter Millimeter Tonne Kilogramm Gramm Liter Milliliter Messbecher Komma',
    'medidas unidades convertir kilómetro metro centímetro milímetro tonelada kilogramo gramo litro mililitro jarra coma',
    'measures units convert change kilometre metre centimetre millimetre tonne kilogram gram litre millilitre measuring jug decimal point',
  ),
  merke: [
    { titel: t('Wie lang ist das?', '¿Cuánto mide?', 'How long is it?'), text: [
      { tabelle: [[t('Länge', 'longitud', 'length'), t('genauso lang', 'lo mismo', 'the same as'), t('ungefähr wie', 'más o menos como', 'about like')],
        [t('1 Kilometer (km)', '1 kilómetro (km)', '1 kilometre (km)'), '$1000$ m', t('15 Minuten zu Fuß', '15 minutos a pie', 'a 15-minute walk')],
        [t('1 Meter (m)', '1 metro (m)', '1 metre (m)'), '$100$ cm', t('eine Tür breit', 'el ancho de una puerta', 'the width of a door')],
        [t('1 Zentimeter (cm)', '1 centímetro (cm)', '1 centimetre (cm)'), '$10$ mm', t('dein kleiner Finger breit', 'el ancho de tu meñique', 'the width of your little finger')]] },
    ] },
    { titel: t('Wie schwer? Wie viel passt hinein?', '¿Cuánto pesa? ¿Cuánto cabe?', 'How heavy? How much fits in?'), text: [
      { tabelle: [[t('Menge', 'cantidad', 'amount'), t('genauso viel', 'lo mismo', 'the same as'), t('ungefähr wie', 'más o menos como', 'about like')],
        [t('1 Tonne (t)', '1 tonelada (t)', '1 tonne (t)'), '$1000$ kg', t('ein kleines Auto', 'un auto pequeño', 'a small car')],
        [t('1 Kilogramm (kg)', '1 kilogramo (kg)', '1 kilogram (kg)'), '$1000$ g', t('eine Packung Zucker', 'un paquete de azúcar', 'a bag of sugar')],
        [t('1 Liter (l)', '1 litro (l)', '1 litre (l)'), '$1000$ ml', t('eine Packung Milch', 'un cartón de leche', 'a carton of milk')]] },
      t(r`Merkst du etwas? Bei Tonne, Kilogramm und Liter geht es immer um $1000$.`, r`¿Notas algo? Con tonelada, kilogramo y litro siempre son $1000$.`, r`Do you notice something? For tonnes, kilograms and litres it is always $1000$.`),
    ] },
    { titel: t('Zwei Einheiten zusammenfassen', 'Juntar dos unidades', 'Putting two units together'), text: [
      t(r`Wie viel Gramm sind $3$ kg $80$ g? Rechne die Kilogramm um und zähle die Gramm dazu:`, r`¿Cuántos gramos son $3$ kg $80$ g? Convierte los kilogramos y suma los gramos:`, r`How many grams are $3$ kg $80$ g? Change the kilograms and add the grams:`),
      r`$$3000+80=3080$$`,
      t(r`Also sind es $3080$ g. Die Null in der Mitte ist wichtig!`, r`Entonces son $3080$ g. ¡El cero del medio es importante!`, r`So it is $3080$ g. The zero in the middle matters!`),
    ] },
    { titel: t('Was macht das Komma?', '¿Qué hace la coma?', 'What does the decimal point do?'), text: [
      t('Vor dem Komma steht die große Einheit. Dahinter steht, was noch dazukommt. Bei kg, km und l gehören **drei** Stellen dahinter, bei Metern und Zentimetern **zwei**. Fehlen Stellen, hänge Nullen an.', 'Antes de la coma está la unidad grande. Después está lo que se agrega. Con kg, km y l van **tres** cifras después; con metros y centímetros, **dos**. Si faltan cifras, agrega ceros.', 'In front of the point is the big unit. Behind it is what comes on top. For kg, km and l there are **three** digits behind it, for metres and centimetres **two**. If digits are missing, add zeros.'),
      { tabelle: [[t('Beispiel', 'ejemplo', 'example'), t('mit Komma', 'con coma', 'with a point'), t('ohne Komma', 'sin coma', 'without a point')], [t('eine Katze', 'un gato', 'a cat'), '$4.2$ kg', '$4200$ g'], [t('eine Flasche', 'una botella', 'a bottle'), '$0.5$ l', '$500$ ml'], [t('ein Boot', 'un bote', 'a boat'), '$6.3$ m', '$630$ cm']] },
      t(r`Bei der Katze füllst du so auf: $4.2$ kg sind $4.200$ kg.`, r`Con el gato se completa así: $4.2$ kg son $4.200$ kg.`, r`For the cat you fill up like this: $4.2$ kg is $4.200$ kg.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Eine Giraffe ist $4$ m $50$ cm groß. Ihr Baby misst $1$ m $85$ cm. Wie viel muss es noch wachsen, bis es so groß wie die Mutter ist?`, r`Una jirafa mide $4$ m $50$ cm. Su cría mide $1$ m $85$ cm. ¿Cuánto debe crecer hasta ser tan alta como su madre?`, r`A giraffe is $4$ m $50$ cm tall. Her baby measures $1$ m $85$ cm. How much does it still have to grow until it is as tall as its mother?`)],
    schritte: [
      s(t('Alles in Zentimeter', 'Todo en centímetros', 'Everything in centimetres'), t('Die Mutter:', 'La madre:', 'The mother:'), r`$$400+50=450$$`, t('Das Baby:', 'La cría:', 'The baby:'), r`$$100+85=185$$`),
      s(t('Unterschied', 'La diferencia', 'The difference'), r`$$450-185=265$$`),
      s(t('Zurück in Meter und Zentimeter', 'Volver a metros y centímetros', 'Back to metres and centimetres'), t(r`In $265$ cm stecken $2$ ganze Meter. $65$ cm bleiben übrig.`, r`En $265$ cm hay $2$ metros enteros. Sobran $65$ cm.`, r`There are $2$ whole metres in $265$ cm. $65$ cm are left over.`)),
    ],
    antwort: t(r`Das Baby muss noch $2$ m $65$ cm wachsen.`, r`La cría debe crecer $2$ m $65$ cm más.`, r`The baby still has to grow $2$ m $65$ cm.`),
  },
  fehler: [
    { titel: t('Eine Null verschluckt', 'Comerse un cero', 'Swallowing a zero'), text: [t(r`$4$ km $30$ m sind nicht $430$ m, sondern $4030$ m. Denk an $4000+30$.`, r`$4$ km $30$ m no son $430$ m, sino $4030$ m. Piensa en $4000+30$.`, r`$4$ km $30$ m is not $430$ m, it is $4030$ m. Think of $4000+30$.`)] },
    { titel: t('Riesenmaus und Zwergwal', 'Ratón gigante y ballena enana', 'Giant mouse and tiny whale'), text: [t(r`Wiegt eine Maus $20$ kg? Nein, $20$ g! Stell dir das Ding immer vor. So merkst du, ob deine Einheit passt.`, r`¿Un ratón pesa $20$ kg? ¡No, $20$ g! Imagina siempre la cosa. Así notas si tu unidad encaja.`, r`Does a mouse weigh $20$ kg? No, $20$ g! Always picture the thing. Then you will notice whether your unit fits.`)] },
    { titel: t('Das Komma falsch gelesen', 'Leer mal la coma', 'Reading the decimal point wrongly'), text: [t(r`$2.4$ l sind nicht $2$ l und $4$ ml. Fülle mit Nullen auf: $2.400$ l. Das sind $2$ l und $400$ ml.`, r`$2.4$ l no son $2$ l y $4$ ml. Completa con ceros: $2.400$ l. Son $2$ l y $400$ ml.`, r`$2.4$ l is not $2$ l and $4$ ml. Fill up with zeros: $2.400$ l. That is $2$ l and $400$ ml.`)] },
  ],
  aufgaben: [
    { id: 'einmal-umrechnen', niveau: 1, punkte: 4, rechner: false,
      titel: t('Groß in klein, klein in groß', 'De grande a pequeño y al revés', 'Big to small, small to big'),
      aufgabe: [t('Rechne in die andere Einheit um.', 'Convierte a la otra unidad.', 'Change into the other unit.')],
      felder: [
        zahl(t(r`$6$ km sind`, r`$6$ km son`, r`$6$ km is`), 6000, () => 6 * 1000, { einheit: 'm', fallen: [[600, t(r`Ein Kilometer hat $1000$ Meter, nicht $100$.`, r`Un kilómetro tiene $1000$ metros, no $100$.`, r`A kilometre has $1000$ metres, not $100$.`), () => 6 * 100]] }),
        zahl(t(r`$8$ m sind`, r`$8$ m son`, r`$8$ m is`), 800, () => 8 * 100, { einheit: 'cm', fallen: [[8000, t(r`Ein Meter hat $100$ Zentimeter, nicht $1000$.`, r`Un metro tiene $100$ centímetros, no $1000$.`, r`A metre has $100$ centimetres, not $1000$.`), () => 8 * 1000], [80, t(r`Ein Meter hat $100$ Zentimeter, nicht $10$.`, r`Un metro tiene $100$ centímetros, no $10$.`, r`A metre has $100$ centimetres, not $10$.`), () => 8 * 10]] }),
        zahl(t(r`$120$ mm sind`, r`$120$ mm son`, r`$120$ mm is`), 12, () => alle(1, 200, (c) => 10 * c === 120)[0], { einheit: 'cm', fallen: [[1200, t('Zentimeter sind größer als Millimeter. Du brauchst weniger davon.', 'Los centímetros son más grandes que los milímetros. Necesitas menos.', 'Centimetres are bigger than millimetres. You need fewer of them.'), () => 120 * 10]] }),
        zahl(t(r`$9000$ ml sind`, r`$9000$ ml son`, r`$9000$ ml is`), 9, () => alle(1, 100, (l) => 1000 * l === 9000)[0], { einheit: 'l', fallen: [[90, t(r`Ein Liter hat $1000$ Milliliter, nicht $100$.`, r`Un litro tiene $1000$ mililitros, no $100$.`, r`A litre has $1000$ millilitres, not $100$.`), () => 9000 / 100]] }),
      ],
      tipp: t('Wird die Einheit kleiner, wird die Zahl größer.', 'Si la unidad es más pequeña, el número es más grande.', 'If the unit gets smaller, the number gets bigger.'),
      schritte: [
        s(t('Kilometer in Meter', 'Kilómetros a metros', 'Kilometres to metres'), r`$$6\mal1000=6000$$`),
        s(t('Meter in Zentimeter', 'Metros a centímetros', 'Metres to centimetres'), r`$$8\mal100=800$$`),
        s(t('Millimeter in Zentimeter', 'Milímetros a centímetros', 'Millimetres to centimetres'), r`$$120\geteilt10=12$$`),
        s(t('Milliliter in Liter', 'Mililitros a litros', 'Millilitres to litres'), r`$$9000\geteilt1000=9$$`),
      ] },
    { id: 'zwei-einheiten', niveau: 1, punkte: 4, rechner: false,
      titel: t('Zwei Einheiten auf einmal', 'Dos unidades a la vez', 'Two units at once'),
      aufgabe: [t('Fasse zusammen oder teile auf.', 'Junta o separa.', 'Put together or split up.')],
      felder: [
        zahl(t(r`$3$ m $8$ cm sind`, r`$3$ m $8$ cm son`, r`$3$ m $8$ cm is`), 308, () => 3 * 100 + 8, { einheit: 'cm', fallen: [[38, t(r`$3$ m sind schon $300$ cm.`, r`$3$ m ya son $300$ cm.`, r`$3$ m is already $300$ cm.`), () => 3 * 10 + 8], [380, t(r`Es kommen $8$ cm dazu, nicht $80$ cm.`, r`Se agregan $8$ cm, no $80$ cm.`, r`You add $8$ cm, not $80$ cm.`), () => 300 + 80]] }),
        zahl(t(r`$2$ kg $45$ g sind`, r`$2$ kg $45$ g son`, r`$2$ kg $45$ g is`), 2045, () => 2 * 1000 + 45, { einheit: 'g', fallen: [[245, t(r`$2$ kg sind $2000$ g, nicht $200$ g.`, r`$2$ kg son $2000$ g, no $200$ g.`, r`$2$ kg is $2000$ g, not $200$ g.`), () => 2 * 100 + 45]] }),
        zahl(t(r`Wie viele ganze Kilometer stecken in $8020$ m?`, r`¿Cuántos kilómetros enteros hay en $8020$ m?`, r`How many whole kilometres are there in $8020$ m?`), 8, () => Math.floor(8020 / 1000), { einheit: 'km', fallen: [[80, t(r`Ein Kilometer hat $1000$ Meter.`, r`Un kilómetro tiene $1000$ metros.`, r`A kilometre has $1000$ metres.`), () => Math.floor(8020 / 100)]] }),
        zahl(t('Wie viele Meter bleiben dann noch übrig?', '¿Cuántos metros sobran entonces?', 'How many metres are then left over?'), 20, () => 8020 % 1000, { einheit: 'm', fallen: [[2, t(r`Schau noch einmal: $8020$ sind $8000$ und …`, r`Mira otra vez: $8020$ son $8000$ y…`, r`Look again: $8020$ is $8000$ and …`), () => (8020 % 1000) / 10]] }),
      ],
      tipp: t('Rechne zuerst nur die große Einheit um.', 'Convierte primero solo la unidad grande.', 'First change only the big unit.'),
      schritte: [
        s(t('Meter und Zentimeter', 'Metros y centímetros', 'Metres and centimetres'), r`$$300+8=308$$`),
        s(t('Kilogramm und Gramm', 'Kilogramos y gramos', 'Kilograms and grams'), r`$$2000+45=2045$$`),
        s(t('Aufteilen', 'Separar', 'Splitting up'), r`$$8020=8000+20$$`, t(r`Das sind $8$ km und $20$ m.`, r`Son $8$ km y $20$ m.`, r`That is $8$ km and $20$ m.`)),
      ] },
    { id: 'mit-komma', niveau: 2, punkte: 4, rechner: false,
      titel: t('Zahlen mit Komma', 'Números con coma', 'Numbers with a decimal point'),
      aufgabe: [t('Schreibe ohne Komma. Fülle hinter dem Komma mit Nullen auf.', 'Escribe sin coma. Completa con ceros después de la coma.', 'Write without a decimal point. Fill up with zeros behind the point.')],
      felder: [
        zahl(t(r`$3.5$ l sind`, r`$3.5$ l son`, r`$3.5$ l is`), 3500, () => 3000 + 1000 / 2, { einheit: 'ml', fallen: [[3005, t(r`Hinter das Komma gehören drei Stellen: $3.500$ l.`, r`Después de la coma van tres cifras: $3.500$ l.`, r`There are three digits behind the point: $3.500$ l.`), () => 3 * 1000 + 5], [350, t(r`$3$ l sind schon $3000$ ml.`, r`$3$ l ya son $3000$ ml.`, r`$3$ l is already $3000$ ml.`), () => 3.5 * 100]] }),
        zahl(t(r`$2.07$ m sind`, r`$2.07$ m son`, r`$2.07$ m is`), 207, () => 2 * 100 + 7, { einheit: 'cm', fallen: [[270, t(r`Hinter dem Komma steht $07$. Das sind $7$ cm.`, r`Después de la coma dice $07$. Son $7$ cm.`, r`Behind the point it says $07$. That is $7$ cm.`), () => 2 * 100 + 70], [27, t('Die Null zählt mit. Lass sie nicht weg.', 'El cero cuenta. No lo quites.', 'The zero counts. Do not leave it out.'), () => 2 * 10 + 7]] }),
        wahl(t('Drei Steine liegen auf dem Tisch. Welcher ist der schwerste?', 'Hay tres piedras sobre la mesa. ¿Cuál es la más pesada?', 'Three stones are lying on the table. Which one is the heaviest?'), ['$0.9$ kg', '$1$ kg $90$ g', '$1009$ g'], 1, () => { const g = [900, 1000 + 90, 1009]; return g.indexOf(Math.max(...g)); }, { warum: [t(r`$0.9$ kg sind nur $900$ g.`, r`$0.9$ kg son solo $900$ g.`, r`$0.9$ kg is only $900$ g.`), null, t(r`$1$ kg $90$ g sind $1090$ g. Das ist mehr als $1009$ g.`, r`$1$ kg $90$ g son $1090$ g. Es más que $1009$ g.`, r`$1$ kg $90$ g is $1090$ g. That is more than $1009$ g.`)] }),
      ],
      tipp: t('Beim Vergleichen hilft: alles in die kleine Einheit.', 'Para comparar ayuda pasar todo a la unidad pequeña.', 'For comparing it helps to put everything into the small unit.'),
      schritte: [
        s(t('Liter', 'Litros', 'Litres'), t(r`$3.5$ l sind $3.500$ l:`, r`$3.5$ l son $3.500$ l:`, r`$3.5$ l is $3.500$ l:`), r`$$3000+500=3500$$`),
        s(t('Meter', 'Metros', 'Metres'), t(r`$2.07$ m sind $2$ m und $7$ cm:`, r`$2.07$ m son $2$ m y $7$ cm:`, r`$2.07$ m is $2$ m and $7$ cm:`), r`$$200+7=207$$`),
        s(t('Die Steine', 'Las piedras', 'The stones'), t(r`In Gramm sind es $900$, $1090$ und $1009$. Am schwersten ist der Stein mit $1$ kg $90$ g.`, r`En gramos son $900$, $1090$ y $1009$. La más pesada es la de $1$ kg $90$ g.`, r`In grams they are $900$, $1090$ and $1009$. The heaviest is the one with $1$ kg $90$ g.`)),
      ] },
    { id: 'himbeersaft', niveau: 2, punkte: 4, rechner: false,
      titel: t('Himbeersaft im Krug', 'Jugo de frambuesa en la jarra', 'Raspberry juice in the jug'),
      aufgabe: [t('In diesem Krug ist Himbeersaft. Nicht an jedem Strich steht eine Zahl.', 'En esta jarra hay jugo de frambuesa. No todas las marcas tienen número.', 'There is raspberry juice in this jug. Not every mark has a number.'), { figur: krug(8, 5, 250), alt: t('Ein Krug mit acht Strichen in gleichen Abständen. An jedem zweiten steht eine Zahl: 500, 1000, 1500 und 2000 ml. Der Saft reicht bis zum fünften Strich.', 'Una jarra con ocho marcas a la misma distancia. Cada dos marcas hay un número: 500, 1000, 1500 y 2000 ml. El jugo llega a la quinta marca.', 'A jug with eight evenly spaced marks. Every second one has a number: 500, 1000, 1500 and 2000 ml. The juice reaches the fifth mark.') }],
      felder: [
        zahl(t('Wie viel ist es von einem Strich zum nächsten?', '¿Cuánto hay de una marca a la siguiente?', 'How much is it from one mark to the next?'), 250, () => 2000 / 8, { einheit: 'ml', fallen: [[500, t(r`Zwischen $500$ und $1000$ ist noch ein Strich.`, r`Entre $500$ y $1000$ hay otra marca.`, r`There is another mark between $500$ and $1000$.`), () => 1000 - 500], [100, t('Zähle, wie viele Schritte es bis zur ersten Zahl sind.', 'Cuenta cuántos pasos hay hasta el primer número.', 'Count how many steps there are to the first number.'), () => 500 / 5]] }),
        zahl(t('Wie viel Saft ist im Krug?', '¿Cuánto jugo hay en la jarra?', 'How much juice is in the jug?'), 1250, () => (5 * 2000) / 8, { einheit: 'ml', fallen: [[1100, t(r`Ein Schritt ist hier mehr als $100$ ml.`, r`Aquí un paso es más de $100$ ml.`, r`Here one step is more than $100$ ml.`), () => 1000 + 100], [1500, t('Der Saft reicht nur bis zum Strich darunter.', 'El jugo solo llega a la marca de abajo.', 'The juice only reaches the mark below that.'), () => 6 * 250]] }),
        zahl(t(r`Noor gießt noch $3$ Tassen mit je $200$ ml Wasser dazu. Wie viel ist jetzt im Krug?`, r`Noor agrega $3$ tazas de $200$ ml de agua. ¿Cuánto hay ahora en la jarra?`, r`Noor pours in $3$ cups of water, $200$ ml each. How much is in the jug now?`), 1850, () => 1250 + 200 + 200 + 200, { einheit: 'ml', fallen: [[1450, t('Das ist nur eine Tasse. Es sind drei.', 'Eso es solo una taza. Son tres.', 'That is only one cup. There are three.'), () => 1250 + 200], [600, t('So viel Wasser kommt dazu. Der Saft ist auch noch da.', 'Esa es el agua que se agrega. El jugo también está.', 'That is how much water goes in. The juice is still there too.'), () => 3 * 200]] }),
      ],
      tipp: t(r`Bis $500$ ml sind es zwei gleiche Schritte.`, r`Hasta $500$ ml hay dos pasos iguales.`, r`It takes two equal steps to get to $500$ ml.`),
      schritte: [
        s(t('Ein Schritt', 'Un paso', 'One step'), r`$$500\geteilt2=250$$`),
        s(t('Der Saft', 'El jugo', 'The juice'), t(r`Ein Strich über $1000$ ml:`, r`Una marca por encima de $1000$ ml:`, r`One mark above $1000$ ml:`), r`$$1000+250=1250$$`),
        s(t('Mit Wasser', 'Con agua', 'With water'), r`$$3\mal200=600$$`, r`$$1250+600=1850$$`),
      ] },
    { id: 'seidenfaden', niveau: 3, punkte: 4, rechner: false,
      titel: t('Der lange Faden der Seidenraupe', 'El largo hilo del gusano de seda', 'The silkworm’s long thread'),
      aufgabe: [t(r`Eine Seidenraupe spinnt sich in einen Kokon ein. Dafür braucht sie einen einzigen Faden. Er ist $900$ m lang.`, r`Un gusano de seda se envuelve en un capullo. Para eso usa un solo hilo. Mide $900$ m.`, r`A silkworm spins itself into a cocoon. It uses one single thread. The thread is $900$ m long.`)],
      felder: [
        zahl(t(r`Wie lang sind die Fäden von $3$ Kokons zusammen? Ganze Kilometer:`, r`¿Cuánto miden juntos los hilos de $3$ capullos? Kilómetros enteros:`, r`How long are the threads of $3$ cocoons altogether? Whole kilometres:`), 2, () => Math.floor((3 * 900) / 1000), { einheit: 'km', fallen: [[27, t(r`Ein Kilometer hat $1000$ Meter, nicht $100$.`, r`Un kilómetro tiene $1000$ metros, no $100$.`, r`A kilometre has $1000$ metres, not $100$.`), () => (3 * 900) / 100], [3, t(r`Für $3$ ganze Kilometer fehlt noch etwas.`, r`Para $3$ kilómetros enteros todavía falta algo.`, r`It is not quite $3$ whole kilometres.`), () => Math.ceil((3 * 900) / 1000)]] }),
        zahl(t('Und noch so viele Meter:', 'Y estos metros más:', 'And this many more metres:'), 700, () => (3 * 900) % 1000, { einheit: 'm', fallen: [[2700, t('Die ganzen Kilometer musst du hier abziehen.', 'Aquí debes restar los kilómetros enteros.', 'You have to take away the whole kilometres here.'), () => 3 * 900]] }),
        zahl(t(r`In einer Minute spinnt die Raupe $30$ cm Faden. Wie viele Minuten braucht sie für $6$ m?`, r`En un minuto el gusano hace $30$ cm de hilo. ¿Cuántos minutos necesita para $6$ m?`, r`In one minute the silkworm spins $30$ cm of thread. How many minutes does it need for $6$ m?`), 20, () => alle(1, 100, (n) => 30 * n === 600)[0], { einheit: 'min', fallen: [[5, t(r`$30\geteilt6$ passt nicht. Rechne die $6$ m erst in Zentimeter um.`, r`$30\geteilt6$ no sirve. Primero convierte los $6$ m a centímetros.`, r`$30\geteilt6$ does not work. First change the $6$ m into centimetres.`), () => 30 / 6], [2, t(r`$6$ m sind $600$ cm, nicht $60$ cm.`, r`$6$ m son $600$ cm, no $60$ cm.`, r`$6$ m is $600$ cm, not $60$ cm.`), () => 60 / 30], [180, t('Frag dich: Wie oft passt das kleine Stück in das große? Teile.', 'Pregúntate: ¿cuántas veces cabe el trozo pequeño en el grande? Divide.', 'Ask yourself: how many times does the small piece fit into the big one? Divide.'), () => 6 * 30]] }),
      ],
      tipp: t('Bring zuerst alles in dieselbe Einheit.', 'Primero pasa todo a la misma unidad.', 'First put everything into the same unit.'),
      schritte: [
        s(t('Drei Kokons', 'Tres capullos', 'Three cocoons'), r`$$3\mal900=2700$$`, t(r`$2700$ m sind $2$ km $700$ m.`, r`$2700$ m son $2$ km $700$ m.`, r`$2700$ m is $2$ km $700$ m.`)),
        s(t('Wie lange spinnt sie?', '¿Cuánto tarda?', 'How long does it spin?'), t(r`$6$ m sind $600$ cm.`, r`$6$ m son $600$ cm.`, r`$6$ m is $600$ cm.`), r`$$600\geteilt30=20$$`),
      ] },
    { id: 'seeotter', niveau: 3, punkte: 4, rechner: false,
      titel: t('Ein Seeotter hat immer Hunger', 'Una nutria marina siempre tiene hambre', 'A sea otter is always hungry'),
      aufgabe: [t(r`Ein Seeotter frisst jeden Tag $8$ kg. Am liebsten mag er Krebse. Ein Krebs wiegt $400$ g.`, r`Una nutria marina come $8$ kg cada día. Lo que más le gusta son los cangrejos. Un cangrejo pesa $400$ g.`, r`A sea otter eats $8$ kg every day. Its favourite food is crabs. One crab weighs $400$ g.`)],
      felder: [
        zahl(t('An einem Tag frisst er nur Krebse. Wie viele sind das?', 'Un día come solo cangrejos. ¿Cuántos son?', 'One day it eats nothing but crabs. How many is that?'), 20, () => alle(1, 100, (n) => n * 400 === 8000)[0], { fallen: [[50, t(r`Rechne erst die $8$ kg in Gramm um.`, r`Primero convierte los $8$ kg a gramos.`, r`First change the $8$ kg into grams.`), () => 400 / 8], [2, t(r`$8$ kg sind $8000$ g, nicht $800$ g.`, r`$8$ kg son $8000$ g, no $800$ g.`, r`$8$ kg is $8000$ g, not $800$ g.`), () => 800 / 400]] }),
        zahl(t(r`Er will $5$ Tage lang nichts als Krebse. Wie viele Krebse muss er fangen?`, r`Quiere comer solo cangrejos durante $5$ días. ¿Cuántos cangrejos debe atrapar?`, r`It wants nothing but crabs for $5$ days. How many crabs does it have to catch?`), 100, () => (5 * 8000) / 400, { fallen: [[25, t('So viele fängt er an jedem Tag. Rechne mal, nicht plus.', 'Atrapa esa cantidad cada día. Usa por, no más.', 'It catches that many every day. Use times, not plus.'), () => 20 + 5]] }),
        zahl(t('Nach wie vielen Tagen hat er zum ersten Mal mehr als eine halbe Tonne gefressen?', '¿Después de cuántos días comió por primera vez más de media tonelada?', 'After how many days has it eaten more than half a tonne for the first time?'), 63, () => alle(1, 200, (n) => 8 * n > 500)[0], { fallen: [[62, t(r`Nach $62$ Tagen sind es $496$ kg. Das ist noch etwas zu wenig.`, r`Después de $62$ días son $496$ kg. Todavía falta un poco.`, r`After $62$ days it is $496$ kg. That is still a little too little.`), () => Math.floor(500 / 8)], [126, t(r`Das ist eine ganze Tonne. Eine halbe Tonne sind $500$ kg.`, r`Eso es una tonelada entera. Media tonelada son $500$ kg.`, r`That is a whole tonne. Half a tonne is $500$ kg.`), () => Math.floor(1000 / 8) + 1]] }),
      ],
      tipp: t(r`Eine Tonne sind $1000$ kg. Wie viel ist die Hälfte?`, r`Una tonelada son $1000$ kg. ¿Cuánto es la mitad?`, r`A tonne is $1000$ kg. How much is half of that?`),
      schritte: [
        s(t('Krebse an einem Tag', 'Cangrejos en un día', 'Crabs in one day'), t(r`$8$ kg sind $8000$ g.`, r`$8$ kg son $8000$ g.`, r`$8$ kg is $8000$ g.`), r`$$8000\geteilt400=20$$`),
        s(t('Fünf Tage', 'Cinco días', 'Five days'), r`$$5\mal20=100$$`),
        s(t('Eine halbe Tonne', 'Media tonelada', 'Half a tonne'), t(r`Das sind $500$ kg. $500\geteilt8$ ist $62$, Rest $4$. Nach $62$ Tagen fehlt also noch etwas. Einen Tag später:`, r`Son $500$ kg. $500\geteilt8$ es $62$, resto $4$. Entonces, después de $62$ días falta un poco. Un día después:`, r`That is $500$ kg. $500\geteilt8$ is $62$, remainder $4$. So after $62$ days there is still a bit missing. One day later:`), r`$$63\mal8=504$$`),
      ] },
  ],
};
