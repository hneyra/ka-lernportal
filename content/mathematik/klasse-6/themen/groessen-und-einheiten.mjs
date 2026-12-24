import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

/** Quadrat aus 10 mal 10 kleinen Quadraten, eines davon gefärbt */
const hunderter = { x: [-6, 16], y: [-0.3, 10.3], flaechen: [{ ecken: [[0, 9], [1, 9], [1, 10], [0, 10]] }],
  strecken: Array.from({ length: 11 }, (_, i) => [{ von: [i, 0], nach: [i, 10], stil: i % 10 ? 'gitter' : 'achse' }, { von: [0, i], nach: [10, i], stil: i % 10 ? 'gitter' : 'achse' }]).flat() };

export default {
  id: 'groessen-und-einheiten', reihe: 130, bereich: 'groessen', farbe: 'ocker', vorher: ['dezimalzahlen', 'klasse-5/einheiten'],
  slug: t('groessen-und-einheiten', 'magnitudes-y-unidades', 'measures-and-units'),
  titel: t('Größen und Einheiten', 'Magnitudes y unidades', 'Measures and units'),
  kurz: t(
    'Längen, Gewichte, Zeiten, Flächen und Volumen umrechnen und dabei die richtige Umrechnungszahl nehmen.',
    'Convertir longitudes, pesos, tiempos, áreas y volúmenes usando el factor correcto.',
    'Converting lengths, weights, times, areas and volumes with the right conversion factor.',
  ),
  suche: t(
    'Einheiten umrechnen Kilometer Meter Dezimeter Zentimeter Millimeter Tonne Kilogramm Gramm Milligramm Stunde Minute Sekunde Quadratmeter Hektar Liter Milliliter Kubikmeter Umrechnungszahl',
    'convertir unidades kilómetro metro decímetro centímetro milímetro tonelada kilogramo gramo miligramo hora minuto segundo metro cuadrado hectárea litro mililitro metro cúbico factor',
    'convert units kilometre metre decimetre centimetre millimetre tonne kilogram gram milligram hour minute second square metre hectare litre millilitre cubic metre conversion factor',
  ),
  merke: [
    { titel: t('Kleinere Einheit, größere Zahl', 'Unidad más pequeña, número más grande', 'Smaller unit, larger number'), text: [
      t(r`Eine Länge ändert sich nicht, wenn du sie anders aufschreibst. Nimmst du eine **kleinere** Einheit, brauchst du **mehr** davon: also malnehmen. Bei einer größeren Einheit teilst du.`, r`Una longitud no cambia si la escribes de otra manera. Si usas una unidad **más pequeña**, necesitas **más**: hay que multiplicar. Con una unidad más grande, divides.`, r`A length does not change when you write it differently. If you use a **smaller** unit, you need **more** of them, so multiply. With a larger unit you divide.`),
      t(r`$2.7$ m sind $270$ cm. $45$ mm sind $4.5$ cm.`, r`$2.7$ m son $270$ cm. $45$ mm son $4.5$ cm.`, r`$2.7$ m is $270$ cm. $45$ mm is $4.5$ cm.`),
    ] },
    { titel: t('Längen und Gewichte', 'Longitudes y pesos', 'Lengths and weights'), text: [
      { tabelle: [[t('Einheit', 'Unidad', 'Unit'), t('gleich viel wie', 'es igual a', 'is the same as')], ['$1$ km', '$1000$ m'], ['$1$ m', t('$10$ dm oder $100$ cm', '$10$ dm o $100$ cm', '$10$ dm or $100$ cm')], ['$1$ cm', '$10$ mm'], ['$1$ t', '$1000$ kg'], ['$1$ kg', '$1000$ g'], ['$1$ g', '$1000$ mg']] },
    ] },
    { titel: t('Zeit ist anders', 'El tiempo es distinto', 'Time is different'), text: [
      t(r`Eine Stunde hat $60$ Minuten, nicht $100$. Eine halbe Stunde ist $0.5$ h, das sind $30$ Minuten. Nimm den Teil hinter dem Komma immer mal $60$:`, r`Una hora tiene $60$ minutos, no $100$. Media hora es $0.5$ h, que son $30$ minutos. La parte decimal se multiplica siempre por $60$:`, r`An hour has $60$ minutes, not $100$. Half an hour is $0.5$ h, which is $30$ minutes. Always multiply the part after the decimal point by $60$:`),
      r`$$0.7\mal60=42$$`,
      t(r`Also sind $3.7$ h dasselbe wie $3$ h $42$ min.`, r`Entonces, $3.7$ h es lo mismo que $3$ h $42$ min.`, r`So $3.7$ h is the same as $3$ h $42$ min.`),
    ] },
    { titel: t('Flächen: immer mal 100', 'Áreas: siempre por 100', 'Areas: always times 100'), text: [
      { figur: hunderter, alt: t('Ein großes Quadrat aus 10 mal 10 kleinen Quadraten. Eines ist gefärbt.', 'Un cuadrado grande de 10 por 10 cuadraditos. Uno está pintado.', 'A large square made of 10 by 10 small squares. One is coloured.') },
      t(r`In ein Quadrat mit $1$ dm Seite passen $10$ Reihen mit je $10$ Quadraten von $1$ cm². Darum sind $1$ dm² genau $100$ cm². Genauso sind $1$ m² genau $100$ dm². Für große Flächen gibt es den **Hektar**: $1$ ha sind $10\,000$ m².`, r`En un cuadrado de $1$ dm de lado caben $10$ filas de $10$ cuadrados de $1$ cm². Por eso, $1$ dm² son justo $100$ cm². Igual, $1$ m² son justo $100$ dm². Para superficies grandes existe la **hectárea**: $1$ ha son $10\,000$ m².`, r`A square with $1$ dm sides holds $10$ rows of $10$ squares of $1$ cm². So $1$ dm² is exactly $100$ cm². In the same way $1$ m² is exactly $100$ dm². For large areas there is the **hectare**: $1$ ha is $10\,000$ m².`),
    ] },
    { titel: t('Volumen: immer mal 1000', 'Volúmenes: siempre por 1000', 'Volumes: always times 1000'), text: [
      t(r`In einen Würfel mit $1$ dm Kante passen $10\mal10\mal10=1000$ cm³. Das ist genau ein **Liter**.`, r`En un cubo de $1$ dm de arista caben $10\mal10\mal10=1000$ cm³. Eso es justo un **litro**.`, r`A cube with $1$ dm edges holds $10\mal10\mal10=1000$ cm³. That is exactly one **litre**.`),
      { tabelle: [[t('Volumen', 'Volumen', 'Volume'), t('Flüssigkeit', 'Líquido', 'Liquid')], ['$1$ cm³', '$1$ ml'], ['$1$ dm³', '$1$ l'], ['$1$ m³', '$1000$ l']] },
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Ein Faultier schafft am Boden $4$ m in einer Minute. Wie lange braucht es für $0.6$ km?`, r`Un perezoso avanza por el suelo $4$ m en un minuto. ¿Cuánto tarda en recorrer $0.6$ km?`, r`On the ground, a sloth covers $4$ m in one minute. How long does it take for $0.6$ km?`)],
    schritte: [
      s(t('Gleiche Einheit', 'La misma unidad', 'The same unit'), t('Meter sind kleiner als Kilometer, die Zahl wird größer:', 'El metro es más pequeño que el kilómetro; el número crece:', 'Metres are smaller than kilometres, so the number gets larger:'), r`$$0.6\mal1000=600$$`),
      s(t('Wie viele Minuten?', '¿Cuántos minutos?', 'How many minutes?'), r`$$600\geteilt4=150$$`),
      s(t('In Stunden und Minuten', 'En horas y minutos', 'In hours and minutes'), t(r`$2$ Stunden sind $120$ Minuten, es bleiben $150-120=30$ Minuten.`, r`$2$ horas son $120$ minutos y quedan $150-120=30$ minutos.`, r`$2$ hours is $120$ minutes, which leaves $150-120=30$ minutes.`)),
    ],
    antwort: t(r`Das Faultier braucht $2$ h $30$ min.`, r`El perezoso tarda $2$ h $30$ min.`, r`The sloth takes $2$ h $30$ min.`),
  },
  fehler: [
    { titel: t('Mal statt geteilt', 'Multiplicar en vez de dividir', 'Multiplying instead of dividing'), text: [t(r`$350$ g sind nicht $350\,000$ kg, das wären fast $10$ volle Lastwagen. Frag dich: Wird die Einheit größer? Dann muss die Zahl kleiner werden: $0.35$ kg.`, r`$350$ g no son $350\,000$ kg: eso serían casi $10$ camiones llenos. Pregúntate: ¿la unidad es más grande? Entonces el número debe ser más pequeño: $0.35$ kg.`, r`$350$ g is not $350\,000$ kg, which would be almost $10$ full lorries. Ask yourself: is the unit getting larger? Then the number must get smaller: $0.35$ kg.`)] },
    { titel: t('Zeit mit Komma falsch gelesen', 'Leer mal el tiempo con decimales', 'Misreading decimal time'), text: [t(r`$1.25$ h sind nicht $1$ h $25$ min. Ein Viertel einer Stunde sind $15$ Minuten, also $1$ h $15$ min.`, r`$1.25$ h no son $1$ h $25$ min. Un cuarto de hora son $15$ minutos; entonces es $1$ h $15$ min.`, r`$1.25$ h is not $1$ h $25$ min. A quarter of an hour is $15$ minutes, so it is $1$ h $15$ min.`)] },
    { titel: t('Flächen wie Längen umgerechnet', 'Convertir áreas como longitudes', 'Converting areas like lengths'), text: [t(r`$1$ m hat $100$ cm. Aber $1$ m² hat $100$ Reihen mit je $100$ Quadraten, also $10\,000$ cm².`, r`$1$ m tiene $100$ cm. Pero $1$ m² tiene $100$ filas de $100$ cuadrados, o sea, $10\,000$ cm².`, r`$1$ m has $100$ cm. But $1$ m² has $100$ rows of $100$ squares, so $10\,000$ cm².`)] },
  ],
  aufgaben: [
    { id: 'paket', niveau: 1, punkte: 5, rechner: false,
      titel: t('Ein Paket packen', 'Preparar un paquete', 'Packing a parcel'),
      aufgabe: [t('In ein Paket kommen diese Dinge:', 'En un paquete van estas cosas:', 'These things go into a parcel:'),
        { tabelle: [[t('Ding', 'Cosa', 'Thing'), t('Gewicht', 'Peso', 'Weight')], [t('Buch', 'Libro', 'Book'), r`$450$ g`], [t('Brettspiel', 'Juego de mesa', 'Board game'), r`$1.2$ kg`], [t('Pullover', 'Suéter', 'Jumper'), r`$380$ g`], [t('leerer Karton', 'Caja vacía', 'Empty box'), r`$270$ g`]] }],
      felder: [
        zahl(t('Wie viel Gramm wiegt das Brettspiel?', '¿Cuántos gramos pesa el juego de mesa?', 'How many grams does the board game weigh?'), 1200, () => 1.2 * 1000, { einheit: 'g', fallen: [[120, t(r`Ein Kilogramm hat $1000$ Gramm, nicht $100$.`, r`Un kilogramo tiene $1000$ gramos, no $100$.`, r`One kilogram has $1000$ grams, not $100$.`), () => 1.2 * 100]] }),
        zahl(t('Wie viel Kilogramm wiegt das ganze Paket?', '¿Cuántos kilogramos pesa el paquete entero?', 'How many kilograms does the whole parcel weigh?'), 2.3, () => (450 + 1200 + 380 + 270) / 1000, { einheit: 'kg', fallen: [[2300, t('Das sind Gramm.', 'Eso son gramos.', 'That is in grams.'), () => 450 + 1200 + 380 + 270], [2.03, t('Der Karton wiegt auch etwas.', 'La caja también pesa.', 'The box weighs something too.'), () => (450 + 1200 + 380) / 1000]] }),
        zahl(t(r`Das Paket darf höchstens $2$ kg wiegen. Wie viel Gramm sind es zu viel?`, r`El paquete puede pesar como máximo $2$ kg. ¿Cuántos gramos sobran?`, r`The parcel may weigh at most $2$ kg. By how many grams is it too heavy?`), 300, () => 2300 - 2000, { einheit: 'g', fallen: [[30, t(r`Nimm $0.3$ kg mal $1000$, nicht mal $100$.`, r`Multiplica $0.3$ kg por $1000$, no por $100$.`, r`Multiply $0.3$ kg by $1000$, not by $100$.`), () => 0.3 * 100]] }),
      ],
      tipp: t('Schreib zuerst alle Gewichte in Gramm.', 'Escribe primero todos los pesos en gramos.', 'Write all the weights in grams first.'),
      schritte: [
        s(t('Kilogramm in Gramm', 'De kilogramos a gramos', 'Kilograms to grams'), r`$$1.2\mal1000=1200$$`),
        s(t('Alles zusammen', 'Todo junto', 'Everything together'), r`$$450+1200+380+270=2300$$`, t(r`$2300$ g sind $2.3$ kg.`, r`$2300$ g son $2.3$ kg.`, r`$2300$ g is $2.3$ kg.`)),
        s(t('Zu viel', 'Lo que sobra', 'Too much'), t(r`Erlaubt sind $2$ kg, das sind $2000$ g.`, r`Se permiten $2$ kg, que son $2000$ g.`, r`The limit is $2$ kg, which is $2000$ g.`), r`$$2300-2000=300$$`),
      ] },
    { id: 'papierkette', niveau: 1, punkte: 5, rechner: false,
      titel: t('Eine Papierkette für die Party', 'Una cadena de papel para la fiesta', 'A paper chain for the party'),
      aufgabe: [t(r`Bo knotet vier Stücke Papierkette aneinander. Sie sind $2.4$ m, $85$ cm, $6$ dm und $350$ mm lang. Die Knoten zählen nicht.`, r`Bo une cuatro trozos de cadena de papel. Miden $2.4$ m, $85$ cm, $6$ dm y $350$ mm. Los nudos no cuentan.`, r`Bo ties four pieces of paper chain together. They are $2.4$ m, $85$ cm, $6$ dm and $350$ mm long. The knots do not count.`)],
      felder: [
        zahl(t(r`Wie viele Zentimeter sind $350$ mm?`, r`¿Cuántos centímetros son $350$ mm?`, r`How many centimetres are $350$ mm?`), 35, () => 350 / 10, { einheit: 'cm', fallen: [[3.5, t(r`$1$ cm hat $10$ mm, nicht $100$.`, r`$1$ cm tiene $10$ mm, no $100$.`, r`$1$ cm has $10$ mm, not $100$.`), () => 350 / 100], [3500, t('Zentimeter sind größer als Millimeter, also wird die Zahl kleiner.', 'El centímetro es más grande que el milímetro; el número se hace más pequeño.', 'Centimetres are larger than millimetres, so the number gets smaller.'), () => 350 * 10]] }),
        zahl(t('Wie viele Meter lang ist die ganze Kette?', '¿Cuántos metros mide la cadena entera?', 'How many metres long is the whole chain?'), 4.2, () => (240 + 85 + 60 + 35) / 100, { einheit: 'm', fallen: [[420, t('Das sind Zentimeter.', 'Eso son centímetros.', 'That is in centimetres.'), () => 240 + 85 + 60 + 35], [3.66, t(r`$6$ dm sind $60$ cm, nicht $6$ cm.`, r`$6$ dm son $60$ cm, no $6$ cm.`, r`$6$ dm is $60$ cm, not $6$ cm.`), () => (240 + 85 + 6 + 35) / 100]] }),
        zahl(t(r`Die Kette soll $5$ m lang werden. Jeder neue Ring macht sie $4$ cm länger. Wie viele Ringe fehlen noch?`, r`La cadena debe medir $5$ m. Cada anillo nuevo la alarga $4$ cm. ¿Cuántos anillos faltan?`, r`The chain should be $5$ m long. Each new ring makes it $4$ cm longer. How many rings are still needed?`), 20, () => (500 - 420) / 4, { fallen: [[80, t('So viele Zentimeter fehlen. Ein Ring sind schon 4 davon.', 'Esos son los centímetros que faltan. Un anillo ya son 4.', 'That is how many centimetres are missing. One ring already makes 4 of them.'), () => 500 - 420], [2, t(r`$0.8$ m sind $80$ cm, nicht $8$ cm.`, r`$0.8$ m son $80$ cm, no $8$ cm.`, r`$0.8$ m is $80$ cm, not $8$ cm.`), () => 8 / 4]] }),
      ],
      tipp: t('Rechne alle Stücke in Zentimeter um.', 'Pasa todos los trozos a centímetros.', 'Convert all the pieces to centimetres.'),
      schritte: [
        s(t('Alles in Zentimeter', 'Todo en centímetros', 'Everything in centimetres'), r`$$2.4\mal100=240\qquad6\mal10=60$$`, r`$$350\geteilt10=35$$`),
        s(t('Die ganze Kette', 'La cadena entera', 'The whole chain'), r`$$240+85+60+35=420$$`, t(r`$420$ cm sind $4.2$ m.`, r`$420$ cm son $4.2$ m.`, r`$420$ cm is $4.2$ m.`)),
        s(t('Was fehlt', 'Lo que falta', 'What is missing'), r`$$500-420=80\qquad80\geteilt4=20$$`),
      ] },
    { id: 'hoerspiel', niveau: 2, punkte: 4, rechner: false,
      titel: t('Drei Folgen Hörspiel', 'Tres capítulos de un audiocuento', 'Three audio story episodes'),
      aufgabe: [t(r`Oskar hört auf einer Autofahrt drei Folgen eines Hörspiels. Jede dauert $48$ Minuten.`, r`En un viaje en auto, Oskar escucha tres capítulos de un audiocuento. Cada uno dura $48$ minutos.`, r`On a car journey, Oskar listens to three episodes of an audio story. Each lasts $48$ minutes.`)],
      felder: [
        zahl(t('Wie viele Minuten sind das zusammen?', '¿Cuántos minutos son en total?', 'How many minutes is that altogether?'), 144, () => 3 * 48, { einheit: 'min' }),
        wahl(t('Welche Angabe bedeutet dasselbe?', '¿Qué indicación significa lo mismo?', 'Which means the same?'), [r`$1$ h $44$ min`, r`$2$ h $24$ min`, r`$2$ h $44$ min`], 1, () => [104, 144, 164].indexOf(144), { warum: [t(r`Eine Stunde hat $60$ Minuten, nicht $100$.`, r`Una hora tiene $60$ minutos, no $100$.`, r`An hour has $60$ minutes, not $100$.`), null, t(r`$2$ Stunden sind schon $120$ Minuten. Es fehlen nur noch $24$.`, r`$2$ horas ya son $120$ minutos. Faltan solo $24$.`, r`$2$ hours is already $120$ minutes. Only $24$ are left.`)] }),
        zahl(t('Wie viele Stunden sind das als Dezimalzahl?', '¿Cuántas horas son, en número decimal?', 'How many hours is that as a decimal?'), 2.4, () => 144 / 60, { einheit: 'h', fallen: [[2.24, t(r`$24$ Minuten sind nicht $0.24$ Stunden. Teile durch $60$.`, r`$24$ minutos no son $0.24$ horas. Divide entre $60$.`, r`$24$ minutes is not $0.24$ hours. Divide by $60$.`), () => 2 + 24 / 100], [1.44, t('Eine Stunde hat 60 Minuten, nicht 100.', 'Una hora tiene 60 minutos, no 100.', 'An hour has 60 minutes, not 100.'), () => 144 / 100]] }),
      ],
      tipp: t(r`Zieh von den Minuten so oft $60$ ab, wie es geht.`, r`Resta $60$ a los minutos todas las veces que puedas.`, r`Subtract $60$ from the minutes as many times as you can.`),
      schritte: [
        s(t('Alle Minuten', 'Todos los minutos', 'All the minutes'), r`$$3\mal48=144$$`),
        s(t('Stunden abtrennen', 'Separar las horas', 'Split off the hours'), r`$$144-60-60=24$$`, t(r`Das sind $2$ h $24$ min.`, r`Son $2$ h $24$ min.`, r`That is $2$ h $24$ min.`)),
        s(t('Als Dezimalzahl', 'En número decimal', 'As a decimal'), r`$$144\geteilt60=2.4$$`, t(r`Probe: $0.4\mal60=24$ Minuten.`, r`Comprobación: $0.4\mal60=24$ minutos.`, r`Check: $0.4\mal60=24$ minutes.`)),
      ] },
    { id: 'seifenspender', niveau: 2, punkte: 5, rechner: true,
      titel: t('Der Seifenspender', 'El dispensador de jabón', 'The soap dispenser'),
      aufgabe: [t(r`In eine Flasche passen $0.3$ l flüssige Seife. Bei jedem Druck kommen $1.5$ ml heraus.`, r`En una botella caben $0.3$ l de jabón líquido. Cada vez que se presiona salen $1.5$ ml.`, r`A bottle holds $0.3$ l of liquid soap. Each push gives $1.5$ ml.`)],
      felder: [
        zahl(t('Wie viele Milliliter Seife sind in der vollen Flasche?', '¿Cuántos mililitros de jabón hay en la botella llena?', 'How many millilitres of soap are in the full bottle?'), 300, () => 0.3 * 1000, { einheit: 'ml', fallen: [[30, t(r`Ein Liter hat $1000$ ml, nicht $100$.`, r`Un litro tiene $1000$ ml, no $100$.`, r`One litre has $1000$ ml, not $100$.`), () => 0.3 * 100]] }),
        zahl(t(r`Eine Familie drückt $40$-mal am Tag. Wie viele Tage reicht die volle Flasche?`, r`Una familia presiona $40$ veces al día. ¿Para cuántos días alcanza la botella llena?`, r`A family pushes $40$ times a day. How many days does the full bottle last?`), 5, () => 300 / 1.5 / 40, { fallen: [[7.5, t(r`Jeder Druck braucht $1.5$ ml, nicht $1$ ml.`, r`Cada presión gasta $1.5$ ml, no $1$ ml.`, r`Each push uses $1.5$ ml, not $1$ ml.`), () => 300 / 40], [200, t('So viele Male kann man drücken. Teile noch auf die Tage auf.', 'Esas son las veces que se puede presionar. Falta repartirlas en días.', 'That is the number of pushes. You still have to share them out over the days.'), () => 300 / 1.5]] }),
        zahl(t(r`Ein Nachfüllbeutel hat $0.75$ l. Wie viele leere Flaschen füllt er?`, r`Una bolsa de repuesto tiene $0.75$ l. ¿Cuántas botellas vacías llena?`, r`A refill bag holds $0.75$ l. How many empty bottles does it fill?`), 2.5, () => 0.75 / 0.3, { fallen: [[0.4, t('Teile den Beutel durch die Flasche, nicht umgekehrt.', 'Divide la bolsa entre la botella, no al revés.', 'Divide the bag by the bottle, not the other way round.'), () => 0.3 / 0.75]] }),
      ],
      tipp: t('Rechne überall in Milliliter. Dann stört das Komma weniger.', 'Calcula todo en mililitros. Así la coma molesta menos.', 'Work in millilitres everywhere. Then the decimal point is less of a bother.'),
      schritte: [
        s(t('In Milliliter', 'En mililitros', 'In millilitres'), r`$$0.3\mal1000=300$$`),
        s(t('Wie lange sie reicht', 'Cuánto dura', 'How long it lasts'), t(r`An einem Tag: $40\mal1.5=60$ ml.`, r`En un día: $40\mal1.5=60$ ml.`, r`In one day: $40\mal1.5=60$ ml.`), r`$$300\geteilt60=5$$`),
        s(t('Der Nachfüllbeutel', 'La bolsa de repuesto', 'The refill bag'), t(r`$0.75$ l sind $750$ ml.`, r`$0.75$ l son $750$ ml.`, r`$0.75$ l is $750$ ml.`), r`$$750\geteilt300=2.5$$`, t('Zwei Flaschen werden voll, die dritte nur halb.', 'Llena dos botellas; la tercera queda a la mitad.', 'Two bottles are filled, the third only halfway.')),
      ] },
    { id: 'erdbeerfeld', niveau: 2, punkte: 5, rechner: true,
      titel: t('Ein Erdbeerfeld', 'Un campo de fresas', 'A strawberry field'),
      aufgabe: [t(r`Ein rechteckiges Erdbeerfeld ist $120$ m lang und $50$ m breit. Eine Maschine lockert die Erde auf, in jeder Minute $25$ m².`, r`Un campo rectangular de fresas mide $120$ m de largo y $50$ m de ancho. Una máquina afloja la tierra: $25$ m² por minuto.`, r`A rectangular strawberry field is $120$ m long and $50$ m wide. A machine loosens the soil, $25$ m² every minute.`)],
      felder: [
        zahl(t('Wie groß ist das Feld in Hektar?', '¿Cuántas hectáreas mide el campo?', 'How big is the field in hectares?'), 0.6, () => (120 * 50) / 10000, { einheit: 'ha', fallen: [[60, t(r`Ein Hektar hat $10\,000$ m², nicht $100$ m².`, r`Una hectárea tiene $10\,000$ m², no $100$ m².`, r`One hectare has $10\,000$ m², not $100$ m².`), () => (120 * 50) / 100], [6, t(r`Ein Hektar hat $10\,000$ m², nicht $1000$ m².`, r`Una hectárea tiene $10\,000$ m², no $1000$ m².`, r`One hectare has $10\,000$ m², not $1000$ m².`), () => (120 * 50) / 1000]] }),
        zahl(t('Wie viele Stunden braucht die Maschine für das ganze Feld?', '¿Cuántas horas necesita la máquina para todo el campo?', 'How many hours does the machine need for the whole field?'), 4, () => (120 * 50) / 25 / 60, { einheit: 'h', fallen: [[240, t('Das sind Minuten.', 'Eso son minutos.', 'That is in minutes.'), () => (120 * 50) / 25], [2.4, t(r`Eine Stunde hat $60$ Minuten, nicht $100$.`, r`Una hora tiene $60$ minutos, no $100$.`, r`An hour has $60$ minutes, not $100$.`), () => (120 * 50) / 25 / 100]] }),
        zahl(t(r`Der ganze Hof hat $3$ ha. Wie viele solche Felder passen darauf?`, r`Toda la granja tiene $3$ ha. ¿Cuántos campos así caben en ella?`, r`The whole farm has $3$ ha. How many fields like this fit on it?`), 5, () => 3 / 0.6, { fallen: [[1.8, t('Gefragt ist, wie oft das Feld hineinpasst: teilen.', 'Se pregunta cuántas veces cabe el campo: hay que dividir.', 'The question is how many times the field fits in: divide.'), () => 3 * 0.6]] }),
      ],
      tipp: t('Rechne zuerst die Fläche in Quadratmetern aus.', 'Calcula primero el área en metros cuadrados.', 'Work out the area in square metres first.'),
      schritte: [
        s(t('Die Fläche', 'El área', 'The area'), r`$$120\mal50=6000$$`, t(r`$10\,000$ m² sind $1$ ha, also sind $6000$ m² genau $0.6$ ha.`, r`$10\,000$ m² son $1$ ha; entonces, $6000$ m² son justo $0.6$ ha.`, r`$10\,000$ m² is $1$ ha, so $6000$ m² is exactly $0.6$ ha.`)),
        s(t('Die Zeit', 'El tiempo', 'The time'), r`$$6000\geteilt25=240$$`, t(r`$240$ Minuten sind $240\geteilt60=4$ Stunden.`, r`$240$ minutos son $240\geteilt60=4$ horas.`, r`$240$ minutes is $240\geteilt60=4$ hours.`)),
        s(t('Wie viele Felder?', '¿Cuántos campos?', 'How many fields?'), r`$$3\geteilt0.6=5$$`),
      ] },
    { id: 'wasserhahn', niveau: 3, punkte: 5, rechner: true,
      titel: t('Der tropfende Wasserhahn', 'La llave que gotea', 'The dripping tap'),
      aufgabe: [t(r`Aus einem Wasserhahn fällt jede Sekunde ein Tropfen. $20$ Tropfen sind zusammen $1$ ml.`, r`De una llave cae una gota cada segundo. $20$ gotas juntas son $1$ ml.`, r`One drop falls from a tap every second. $20$ drops together make $1$ ml.`)],
      felder: [
        zahl(t('Wie viele Milliliter sind das in einer Minute?', '¿Cuántos mililitros son en un minuto?', 'How many millilitres is that in one minute?'), 3, () => 60 / 20, { einheit: 'ml', fallen: [[1200, t(r`Erst $20$ Tropfen geben $1$ ml, also teilen.`, r`Hacen falta $20$ gotas para $1$ ml: hay que dividir.`, r`It takes $20$ drops to make $1$ ml, so divide.`), () => 60 * 20]] }),
        zahl(t('Und wie viele Liter in einem ganzen Tag?', '¿Y cuántos litros en un día entero?', 'And how many litres in a whole day?'), 4.32, () => (24 * 60 * 60) / 20 / 1000, { einheit: 'l', fallen: [[4320, t('Das sind Milliliter.', 'Eso son mililitros.', 'That is in millilitres.'), () => (24 * 60 * 60) / 20], [0.18, t('Das ist erst eine Stunde. Ein Tag hat 24 davon.', 'Eso es solo una hora. Un día tiene 24.', 'That is only one hour. A day has 24 of them.'), () => (60 * 60) / 20 / 1000]] }),
        zahl(t(r`Ein leerer Eimer fasst $13$ l. Nach wie vielen ganzen Tagen ist er zum ersten Mal übergelaufen?`, r`En un balde vacío caben $13$ l. ¿Después de cuántos días enteros ya se ha desbordado?`, r`An empty bucket holds $13$ l. After how many full days has it overflowed for the first time?`), 4, () => Math.ceil(13 / 4.32), { fallen: [[3, t(r`Nach $3$ Tagen sind es $12.96$ l. Das passt gerade noch.`, r`Después de $3$ días son $12.96$ l. Todavía cabe, por poco.`, r`After $3$ days it is $12.96$ l. That just about fits.`), () => Math.floor(13 / 4.32)]] }),
      ],
      tipp: t('Geh in Schritten: Minute, Stunde, Tag. Rechne erst am Ende in Liter um.', 'Ve por pasos: minuto, hora, día. Pasa a litros solo al final.', 'Go step by step: minute, hour, day. Convert to litres only at the end.'),
      schritte: [
        s(t('Eine Minute', 'Un minuto', 'One minute'), t(r`Eine Minute hat $60$ Sekunden, also $60$ Tropfen.`, r`Un minuto tiene $60$ segundos, o sea, $60$ gotas.`, r`One minute has $60$ seconds, so $60$ drops.`), r`$$60\geteilt20=3$$`),
        s(t('Ein Tag', 'Un día', 'One day'), r`$$3\mal60=180$$`, r`$$180\mal24=4320$$`, t(r`$4320$ ml sind $4.32$ l.`, r`$4320$ ml son $4.32$ l.`, r`$4320$ ml is $4.32$ l.`)),
        s(t('Der Eimer', 'El balde', 'The bucket'), r`$$3\mal4.32=12.96$$`, r`$$4\mal4.32=17.28$$`, t(r`Nach $3$ Tagen passt es gerade noch, nach $4$ Tagen ist er übergelaufen.`, r`Después de $3$ días todavía cabe, por poco; después de $4$ días ya se desbordó.`, r`After $3$ days it only just fits, after $4$ days it has overflowed.`)),
      ] },
    { id: 'millimeterpapier', niveau: 3, punkte: 5, rechner: true,
      titel: t('Millimeterpapier ausmalen', 'Colorear papel milimetrado', 'Colouring in graph paper'),
      aufgabe: [t(r`Auf Millimeterpapier ist jedes kleinste Kästchen $1$ mm lang und $1$ mm breit. Rosa malt ein Quadrat mit $1$ dm Seite aus, Kästchen für Kästchen. Für jedes braucht sie eine Sekunde.`, r`En papel milimetrado, cada cuadradito más pequeño mide $1$ mm por $1$ mm. Rosa colorea un cuadrado de $1$ dm de lado, cuadradito por cuadradito. Para cada uno necesita un segundo.`, r`On graph paper, each of the smallest squares is $1$ mm by $1$ mm. Rosa colours in a square with $1$ dm sides, one small square at a time. Each one takes her a second.`)],
      felder: [
        zahl(t(r`Wie viele Kästchen liegen in einem Quadratzentimeter?`, r`¿Cuántos cuadraditos hay en un centímetro cuadrado?`, r`How many small squares are in one square centimetre?`), 100, () => 10 * 10, { fallen: [[10, t(r`$10$ liegen in einer Reihe. Es gibt aber $10$ Reihen.`, r`$10$ están en una fila. Pero hay $10$ filas.`, r`$10$ are in one row. But there are $10$ rows.`), () => 10]] }),
        zahl(t('Wie viele malt Rosa insgesamt aus?', '¿Cuántos colorea Rosa en total?', 'How many does Rosa colour in altogether?'), 10000, () => 100 * 100, { fallen: [[1000, t(r`$1$ dm² hat $100$ cm², nicht $10$.`, r`$1$ dm² tiene $100$ cm², no $10$.`, r`$1$ dm² has $100$ cm², not $10$.`), () => 100 * 10]] }),
        wahl(t('Wie lange dauert das ungefähr?', '¿Cuánto tarda más o menos?', 'Roughly how long does it take?'), [t('ungefähr 17 Minuten', 'unos 17 minutos', 'about 17 minutes'), t('fast 3 Stunden', 'casi 3 horas', 'almost 3 hours'), t('mehr als einen Tag', 'más de un día', 'more than a day')], 1, () => { const h = 10000 / 3600; return h < 1 ? 0 : h > 2.5 && h < 3 ? 1 : 2; }, { warum: [t(r`Das wären nur $1000$ Sekunden.`, r`Eso serían solo $1000$ segundos.`, r`That would be only $1000$ seconds.`), null, t(r`Ein Tag hat $86400$ Sekunden.`, r`Un día tiene $86400$ segundos.`, r`A day has $86400$ seconds.`)] }),
      ],
      tipp: t(r`$1$ dm sind $100$ mm. So viele Kästchen liegen in einer Reihe.`, r`$1$ dm son $100$ mm. Esos son los cuadraditos de una fila.`, r`$1$ dm is $100$ mm. That is how many small squares are in one row.`),
      schritte: [
        s(t('Ein Quadratzentimeter', 'Un centímetro cuadrado', 'One square centimetre'), r`$$10\mal10=100$$`),
        s(t('Das ganze Quadrat', 'El cuadrado entero', 'The whole square'), t(r`Jede Reihe hat $100$ Kästchen, und es gibt $100$ Reihen:`, r`Cada fila tiene $100$ cuadraditos y hay $100$ filas:`, r`Each row has $100$ small squares, and there are $100$ rows:`), r`$$100\mal100=10000$$`),
        s(t('Die Zeit', 'El tiempo', 'The time'), t(r`Eine Stunde hat $60\mal60=3600$ Sekunden. Zwei Stunden sind $7200$, drei Stunden $10800$ Sekunden. $10000$ liegt knapp unter drei Stunden.`, r`Una hora tiene $60\mal60=3600$ segundos. Dos horas son $7200$ y tres horas, $10800$ segundos. $10000$ está un poco por debajo de tres horas.`, r`An hour has $60\mal60=3600$ seconds. Two hours is $7200$, three hours is $10800$ seconds. $10000$ is just under three hours.`)),
      ] },
  ],
};
