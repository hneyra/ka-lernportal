import { t, r, s, zahl, wahl, lineal } from '../../../helfer.mjs';

/** Zwei Stäbe über dem Lineal, in cm */
const STAB = [{ von: 0, bis: 5.5, n: 'A' }, { von: 7, bis: 10, n: 'B' }], mm = ({ von, bis }) => Math.round(10 * bis) - Math.round(10 * von);
/** Rundweg um den See: Orte und die Meter bis zum nächsten Ort */
const ORTE = [t('Steg', 'muelle', 'jetty'), t('Mühle', 'molino', 'mill'), t('Brücke', 'puente', 'bridge'), t('Turm', 'torre', 'tower')], WEGE = [270, 190, 310, 230], PAUSE = 500;
const summe = (l) => l.reduce((a, b) => a + b, 0), weg = (von, bis) => summe(WEGE.slice(von, bis));
/** Skizze der Karte: Steg unten links, von dort gegen den Uhrzeigersinn */
const ECKE = [[90, 35], [250, 35], [250, 135], [90, 135]], see = { x: [0, 340], y: [0, 172], skizze: true, boegen: [{ m: [170, 85], r: 55, ry: 26, von: 0, bis: 360, stil: 'sek' }],
  strecken: ECKE.map((q, i) => ({ von: q, nach: ECKE[(i + 1) % 4], mass: WEGE[i], einheit: 'm' })), punkte: ECKE.map((q, i) => ({ p: q, n: ORTE[i], lage: ['lu', 'ru', 'ro', 'lo'][i], voll: true })), texte: [{ p: [170, 85], n: t('See', 'lago', 'lake'), lage: 'm' }] };
/** Drei Schals, jede Länge als [Meter, Zentimeter] */
const SCHAL = [[1, 35], [0, 153], [1, 7]].map(([m, cm]) => 100 * m + cm);
/** Zwei Stücke, die zusammen `ganz` cm ergeben und die Bedingung erfüllen: das kurze Stück */
const kurz = (ganz, passt) => { const l = Array.from({ length: ganz - 1 }, (_, i) => i + 1).filter((k) => k < ganz - k && passt(k, ganz - k)); return l.length === 1 ? l[0] : NaN; };
const band = { x: [0, 340], y: [-6, 78], flaechen: [{ ecken: [[60, 44], [200, 44], [200, 66], [60, 66]] }, { ecken: [[60, 8], [200, 8], [200, 30], [60, 30]] }, { ecken: [[200, 8], [320, 8], [320, 30], [200, 30]], stil: 'sek' }],
  strecken: [[60, 44, 200, 66], [60, 8, 200, 30], [200, 8, 320, 30]].flatMap(([a, b, c, d]) => [[a, b, c, b], [c, b, c, d], [c, d, a, d], [a, d, a, b]].map(([e, f, g, h]) => ({ von: [e, f], nach: [g, h], stil: 'achse' }))),
  texte: [{ p: [58, 55], n: t('kurz', 'corto', 'short'), lage: 'l' }, { p: [58, 19], n: t('lang', 'largo', 'long'), lage: 'l' }, { p: [260, 19], n: '+ 30', lage: 'm' }] };

export default {
  id: 'laengen', reihe: 100, bereich: 'groessen', farbe: 'blau', vorher: ['klasse-2/messen-mit-dem-lineal', 'geld'],
  slug: t('laengen', 'longitudes', 'lengths'),
  titel: t('Längen: mm, cm, m und km', 'Longitudes: mm, cm, m y km', 'Lengths: mm, cm, m and km'),
  kurz: t(
    'Mit dem Lineal messen, die passende Einheit finden, umrechnen und mit Längen rechnen.',
    'Medir con la regla, encontrar la unidad adecuada, convertir y calcular con longitudes.',
    'Measuring with a ruler, choosing the right unit, converting and calculating with lengths.',
  ),
  suche: t(
    'Länge messen Lineal Millimeter Zentimeter Meter Kilometer umrechnen umwandeln Einheit Komma Weg Entfernung',
    'longitud medir regla milímetro centímetro metro kilómetro convertir unidad coma camino distancia',
    'length measure ruler millimetre centimetre metre kilometre convert unit decimal point path distance',
  ),
  merke: [
    { titel: t('Vier Einheiten', 'Cuatro unidades', 'Four units'), text: [
      { tabelle: [[t('1 Millimeter (mm)', '1 milímetro (mm)', '1 millimetre (mm)'), t('so dick wie eine Plastikkarte', 'el grosor de una tarjeta de plástico', 'as thick as a plastic card')], [t('1 Zentimeter (cm)', '1 centímetro (cm)', '1 centimetre (cm)'), t('so breit wie ein Gummibärchen', 'el ancho de un osito de goma', 'as wide as a gummy bear')], [t('1 Meter (m)', '1 metro (m)', '1 metre (m)'), t('so hoch wie eine Türklinke', 'la altura de una manija de puerta', 'as high as a door handle')], [t('1 Kilometer (km)', '1 kilómetro (km)', '1 kilometre (km)'), t('zweieinhalb Runden im Stadion', 'dos vueltas y media a la pista del estadio', 'two and a half laps of a running track')]] },
    ] },
    { titel: t('Messen mit dem Lineal', 'Medir con la regla', 'Measuring with a ruler'), text: [
      { figur: lineal(10, [{ von: 0, bis: 6.3, n: '' }]), alt: t('Ein Stab liegt über einem Lineal. Er beginnt bei 0 und endet drei kleine Striche hinter der 6.', 'Una varilla está sobre una regla. Empieza en 0 y termina tres rayitas después del 6.', 'A stick lies above a ruler. It starts at 0 and ends three small marks after 6.') },
      t('Leg die **Null** an den Anfang, nicht den Rand vom Lineal. Zwischen zwei Zahlen liegen zehn kleine Teile. Jedes ist einen Millimeter lang.', 'Pon el **cero** en el inicio, no el borde de la regla. Entre dos números hay diez partes pequeñas. Cada una mide un milímetro.', 'Put the **zero** at the start, not the edge of the ruler. Between two numbers there are ten small parts. Each one is a millimetre long.'),
      t(r`Der Stab ist $6$ cm und $3$ mm lang. Das sind $63$ mm.`, r`La varilla mide $6$ cm y $3$ mm. Son $63$ mm.`, r`The stick is $6$ cm and $3$ mm long. That is $63$ mm.`),
    ] },
    { titel: t('Umrechnen', 'Convertir', 'Converting'), text: [
      { tabelle: [[t(r`$1$ cm`, r`$1$ cm`, r`$1$ cm`), r`$10$ mm`], [r`$1$ m`, r`$100$ cm`], [r`$1$ km`, r`$1000$ m`]] },
      t(r`Wie viele Zentimeter sind $4$ m $30$ cm? Rechne die Meter um. Zähl den Rest dazu.`, r`¿Cuántos centímetros son $4$ m $30$ cm? Convierte los metros. Suma lo demás.`, r`How many centimetres is $4$ m $30$ cm? Convert the metres. Add the rest.`), r`$$400+30=430$$`,
    ] },
    { titel: t('Meter mit Komma', 'Metros con coma', 'Metres with a decimal point'), text: [
      t(r`Das kennst du vom Geld: Vor dem Komma stehen die Meter. Dahinter stehen die Zentimeter, immer mit zwei Ziffern.`, r`Lo conoces del dinero: antes de la coma van los metros. Después van los centímetros, siempre con dos cifras.`, r`You know this from money: the metres come before the point. The centimetres come after it, always with two digits.`),
      { tabelle: [[r`$1$ m $40$ cm`, r`$140$ cm`, r`$1.40$ m`], [r`$1$ m $4$ cm`, r`$104$ cm`, r`$1.04$ m`]] },
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Pablo klebt zwei Papierschlangen aneinander. Die eine ist $1$ m $75$ cm lang, die andere $80$ cm. Wie lang ist die ganze Schlange?`, r`Pablo pega dos serpentinas de papel. Una mide $1$ m $75$ cm y la otra $80$ cm. ¿Cuánto mide la serpentina entera?`, r`Pablo glues two paper streamers together. One is $1$ m $75$ cm long, the other is $80$ cm. How long is the whole streamer?`)],
    schritte: [
      s(t('Gleiche Einheit', 'La misma unidad', 'The same unit'), t(r`Rechne alles in Zentimeter. $1$ m $75$ cm sind $175$ cm.`, r`Pasa todo a centímetros. $1$ m $75$ cm son $175$ cm.`, r`Change everything into centimetres. $1$ m $75$ cm is $175$ cm.`)),
      s(t('Zusammenzählen', 'Sumar', 'Add'), r`$$175+80=255$$`),
      s(t('Wieder mit Metern', 'Otra vez con metros', 'Back to metres'), t(r`$255$ cm sind $2$ m $55$ cm.`, r`$255$ cm son $2$ m $55$ cm.`, r`$255$ cm is $2$ m $55$ cm.`)),
    ],
    antwort: t(r`Die ganze Schlange ist $2$ m $55$ cm lang.`, r`La serpentina entera mide $2$ m $55$ cm.`, r`The whole streamer is $2$ m $55$ cm long.`),
  },
  fehler: [
    { titel: t('Beim Rand angefangen', 'Empezar en el borde', 'Starting at the edge'), text: [t('Bei vielen Linealen kommt vor der Null noch ein Stück. Leg immer den Strich bei der Null an.', 'En muchas reglas hay un trozo antes del cero. Apoya siempre la raya del cero.', 'Many rulers have a bit before the zero. Always line up the mark at zero.')] },
    { titel: t('Die Null vergessen', 'Olvidar el cero', 'Forgetting the zero'), text: [t(r`$4$ m $6$ cm sind $406$ cm, nicht $46$ cm. Vier Meter sind ja schon $400$ cm.`, r`$4$ m $6$ cm son $406$ cm, no $46$ cm. Cuatro metros ya son $400$ cm.`, r`$4$ m $6$ cm is $406$ cm, not $46$ cm. Four metres is already $400$ cm.`)] },
    { titel: t('Verschiedene Einheiten gemischt', 'Mezclar unidades distintas', 'Mixing different units'), text: [t(r`$3$ m und $20$ cm sind nicht $23$. Rechne zuerst alles in die gleiche Einheit um.`, r`$3$ m y $20$ cm no son $23$. Primero pasa todo a la misma unidad.`, r`$3$ m and $20$ cm is not $23$. Change everything into the same unit first.`)] },
  ],
  aufgaben: [
    { id: 'einheit-fehlt', niveau: 1, punkte: 3, rechner: false,
      titel: t('Die Einheit fehlt', 'Falta la unidad', 'The unit is missing'),
      aufgabe: [t('Ein Forscher hat die Einheiten verwischt. Welche passt?', 'A un investigador se le borraron las unidades. ¿Cuál va?', 'A researcher has smudged the units. Which one fits?')],
      felder: [
        wahl(t(r`Ein Reiskorn ist ungefähr $7$ … lang.`, r`Un grano de arroz mide unos $7$…`, r`A grain of rice is about $7$ … long.`), ['mm', 'cm', 'm', 'km'], 0, 'begriff', { warum: [null, t(r`$7$ cm sind so lang wie dein Finger.`, r`$7$ cm es tan largo como tu dedo.`, r`$7$ cm is as long as your finger.`), t(r`$7$ m sind länger als ein Auto.`, r`$7$ m es más largo que un auto.`, r`$7$ m is longer than a car.`), t(r`Für $7$ km läufst du mehr als eine Stunde.`, r`Para $7$ km caminas más de una hora.`, r`Walking $7$ km takes you more than an hour.`)] }),
        wahl(t(r`Der Bodensee ist ein sehr großer See. Er ist ungefähr $63$ … lang.`, r`El lago de Constanza es un lago muy grande. Mide unos $63$… de largo.`, r`Lake Constance is a very big lake. It is about $63$ … long.`), ['mm', 'cm', 'm', 'km'], 3, 'begriff', { warum: [t('Das ist nur so lang wie dein Finger.', 'Eso es apenas el largo de tu dedo.', 'That is only as long as your finger.'), t('Über so einen See könntest du springen.', 'Un lago así lo cruzas de un salto.', 'You could jump over a lake like that.'), t('Das ist kürzer als ein Fußballfeld.', 'Eso es más corto que una cancha de fútbol.', 'That is shorter than a football pitch.'), null] }),
        wahl(t(r`Eine große Giraffe ist ungefähr $5$ … hoch.`, r`Una jirafa grande mide unos $5$… de alto.`, r`A big giraffe is about $5$ … tall.`), ['mm', 'cm', 'm', 'km'], 2, 'begriff', { warum: [t('So groß ist eine Ameise.', 'Así de grande es una hormiga.', 'That is the size of an ant.'), t('Dann passt die Giraffe in deine Hand.', 'Entonces la jirafa cabe en tu mano.', 'Then the giraffe would fit in your hand.'), null, t('So hoch ist nicht einmal ein Berg in den Alpen.', 'Ni una montaña de los Alpes es tan alta.', 'Not even a mountain in the Alps is that high.')] }),
      ],
      tipp: t('Zeig die Länge mit deinen Händen. Geht das?', 'Muestra la longitud con las manos. ¿Se puede?', 'Show the length with your hands. Can you?'),
      schritte: [
        s(t('Winzig', 'Diminuto', 'Tiny'), t('Ein Reiskorn passt auf deinen Fingernagel. Das misst du in Millimetern (mm).', 'Un grano de arroz cabe en tu uña. Eso se mide en milímetros (mm).', 'A grain of rice fits on your fingernail. You measure that in millimetres (mm).')),
        s(t('Sehr weit', 'Muy lejos', 'Very far'), t('Mit dem Auto brauchst du für den See etwa eine Stunde. Das misst du in Kilometern (km).', 'En auto tardas más o menos una hora en recorrer el lago. Eso se mide en kilómetros (km).', 'It takes about an hour to drive along the lake. You measure that in kilometres (km).')),
        s(t('Höher als ein Zimmer', 'Más alto que una habitación', 'Taller than a room'), t('Ein Zimmer ist etwa zweieinhalb Meter hoch. Eine Giraffe ist doppelt so hoch. Das misst du in Metern (m).', 'Una habitación mide unos dos metros y medio de alto. Una jirafa mide el doble. Eso se mide en metros (m).', 'A room is about two and a half metres high. A giraffe is twice that. You measure it in metres (m).')),
      ] },
    { id: 'am-lineal', niveau: 1, punkte: 3, rechner: false,
      titel: t('Zwei Stäbe am Lineal', 'Dos varillas en la regla', 'Two sticks at the ruler'),
      aufgabe: [t('Das Lineal zeigt Zentimeter. Schau genau, wo jeder Stab anfängt.', 'La regla muestra centímetros. Mira bien dónde empieza cada varilla.', 'The ruler shows centimetres. Look carefully where each stick starts.'), { figur: lineal(10, STAB), alt: t('Zwei Stäbe über einem Lineal. Stab A reicht von 0 bis zur Mitte zwischen 5 und 6. Stab B reicht von 7 bis 10.', 'Dos varillas sobre una regla. La varilla A va de 0 a la mitad entre 5 y 6. La varilla B va de 7 a 10.', 'Two sticks above a ruler. Stick A goes from 0 to halfway between 5 and 6. Stick B goes from 7 to 10.') }],
      felder: [
        zahl(t('Wie viele Millimeter ist Stab A lang?', '¿Cuántos milímetros mide la varilla A?', 'How many millimetres long is stick A?'), 55, () => mm(STAB[0]), { einheit: 'mm', fallen: [[5.5, t('Das sind die Zentimeter. Gefragt sind Millimeter.', 'Esos son los centímetros. Se preguntan los milímetros.', 'Those are the centimetres. The question is about millimetres.'), () => mm(STAB[0]) / 10], [50, t('Hinter der 5 geht der Stab noch weiter.', 'Después del 5 la varilla sigue un poco más.', 'The stick goes on a little after 5.'), () => 5 * 10]] }),
        zahl(t('Wie viele Zentimeter ist Stab B lang?', '¿Cuántos centímetros mide la varilla B?', 'How many centimetres long is stick B?'), 3, () => mm(STAB[1]) / 10, { einheit: 'cm', fallen: [[10, t('Der Stab fängt nicht bei der Null an.', 'La varilla no empieza en el cero.', 'The stick does not start at zero.'), () => STAB[1].bis], [4, t('Zähle die Stücke zwischen den Zahlen, nicht die Zahlen.', 'Cuenta los tramos entre los números, no los números.', 'Count the gaps between the numbers, not the numbers.'), () => [7, 8, 9, 10].length]] }),
        zahl(t('Wie viele Millimeter ist A länger als B?', '¿Cuántos milímetros es A más larga que B?', 'How many millimetres longer is A than B?'), 25, () => mm(STAB[0]) - mm(STAB[1]), { einheit: 'mm', fallen: [[52, t(r`Rechne Stab B zuerst in Millimeter um.`, r`Primero pasa la varilla B a milímetros.`, r`Change stick B into millimetres first.`), () => 55 - 3], [2.5, t('Das sind die Zentimeter. Gefragt sind Millimeter.', 'Esos son los centímetros. Se preguntan los milímetros.', 'Those are the centimetres. The question is about millimetres.'), () => 5.5 - 3]] }),
      ],
      tipp: t(r`Ein Zentimeter hat $10$ Millimeter. Der Strich in der Mitte ist bei $5$ Millimetern.`, r`Un centímetro tiene $10$ milímetros. La raya del medio está en los $5$ milímetros.`, r`A centimetre has $10$ millimetres. The mark in the middle is at $5$ millimetres.`),
      schritte: [
        s(t('Stab A', 'Varilla A', 'Stick A'), t(r`$5$ cm und $5$ mm:`, r`$5$ cm y $5$ mm:`, r`$5$ cm and $5$ mm:`), r`$$50+5=55$$`),
        s(t('Stab B', 'Varilla B', 'Stick B'), t(r`Er reicht von $7$ bis $10$:`, r`Va de $7$ a $10$:`, r`It goes from $7$ to $10$:`), r`$$10-7=3$$`),
        s(t('Der Unterschied', 'La diferencia', 'The difference'), t(r`$3$ cm sind $30$ mm.`, r`$3$ cm son $30$ mm.`, r`$3$ cm is $30$ mm.`), r`$$55-30=25$$`),
      ] },
    { id: 'in-eine-einheit', niveau: 1, punkte: 3, rechner: false,
      titel: t('Alles in eine Einheit', 'Todo en una unidad', 'All in one unit'),
      aufgabe: [t('Rechne um. Achte auf die Einheit hinter dem Feld.', 'Convierte. Fíjate en la unidad detrás de la casilla.', 'Convert. Look at the unit after the box.')],
      felder: [
        zahl(t(r`$8$ m $4$ cm sind`, r`$8$ m $4$ cm son`, r`$8$ m $4$ cm is`), 804, () => 8 * 100 + 4, { einheit: 'cm', fallen: [[84, t(r`Acht Meter sind schon $800$ cm.`, r`Ocho metros ya son $800$ cm.`, r`Eight metres is already $800$ cm.`), () => 8 * 10 + 4], [840, t(r`Es sind nur $4$ cm, nicht $40$ cm.`, r`Son solo $4$ cm, no $40$ cm.`, r`It is only $4$ cm, not $40$ cm.`), () => 8 * 100 + 40]] }),
        zahl(t(r`$14$ cm $8$ mm sind`, r`$14$ cm $8$ mm son`, r`$14$ cm $8$ mm is`), 148, () => 14 * 10 + 8, { einheit: 'mm', fallen: [[22, t('Du hast Zentimeter und Millimeter einfach zusammengezählt.', 'Sumaste centímetros y milímetros sin convertir.', 'You just added centimetres and millimetres.'), () => 14 + 8], [1408, t(r`Ein Zentimeter hat $10$ mm, nicht $100$.`, r`Un centímetro tiene $10$ mm, no $100$.`, r`A centimetre has $10$ mm, not $100$.`), () => 14 * 100 + 8]] }),
        zahl(t(r`$300$ cm sind`, r`$300$ cm son`, r`$300$ cm is`), 3, () => 300 / 100, { einheit: 'm', fallen: [[30, t(r`Ein Meter hat $100$ cm, nicht $10$.`, r`Un metro tiene $100$ cm, no $10$.`, r`A metre has $100$ cm, not $10$.`), () => 300 / 10]] }),
      ],
      tipp: t(r`Wie viele Hunderter stecken in $300$? Jeder ist ein Meter.`, r`¿Cuántas centenas hay en $300$? Cada una es un metro.`, r`How many hundreds are in $300$? Each one is a metre.`),
      schritte: [
        s(t('Meter in Zentimeter', 'Metros a centímetros', 'Metres to centimetres'), r`$$8\mal100=800$$`, r`$$800+4=804$$`),
        s(t('Zentimeter in Millimeter', 'Centímetros a milímetros', 'Centimetres to millimetres'), r`$$14\mal10=140$$`, r`$$140+8=148$$`),
        s(t('Zentimeter in Meter', 'Centímetros a metros', 'Centimetres to metres'), r`$$300\geteilt100=3$$`),
      ] },
    { id: 'rund-um-den-see', niveau: 2, punkte: 4, rechner: false,
      titel: t('Einmal rund um den See', 'Una vuelta al lago', 'Once around the lake'),
      aufgabe: [t('Ein Weg führt rund um den See. Die Karte ist nur eine Skizze.', 'Un camino da la vuelta al lago. El mapa es solo un esquema.', 'A path goes around the lake. The map is only a sketch.'), { figur: see, alt: t('Ein Rundweg um einen See mit vier Orten. Vom Steg zur Mühle 270 m, von der Mühle zur Brücke 190 m, von der Brücke zum Turm 310 m, vom Turm zum Steg 230 m.', 'Un camino alrededor de un lago con cuatro lugares. Del muelle al molino 270 m, del molino al puente 190 m, del puente a la torre 310 m, de la torre al muelle 230 m.', 'A path around a lake with four places. From the jetty to the mill 270 m, from the mill to the bridge 190 m, from the bridge to the tower 310 m, from the tower to the jetty 230 m.') }],
      felder: [
        zahl(t('Nele geht einmal ganz herum. Wie viele Kilometer sind das?', 'Nele da una vuelta completa. ¿Cuántos kilómetros son?', 'Nele walks all the way round once. How many kilometres is that?'), 1, () => summe(WEGE) / 1000, { einheit: 'km', fallen: [[1000, t('Richtig gerechnet! Das sind aber Meter. Gefragt sind Kilometer.', '¡Bien calculado! Pero son metros. Se preguntan los kilómetros.', 'Well worked out! But that is metres. The question is about kilometres.'), () => summe(WEGE)], [10, t(r`Ein Kilometer hat $1000$ m, nicht $100$.`, r`Un kilómetro tiene $1000$ m, no $100$.`, r`A kilometre has $1000$ m, not $100$.`), () => summe(WEGE) / 100]] }),
        zahl(t(r`Ole startet am Steg und geht zuerst zur Mühle. Nach $500$ m macht er Pause. Wie viele Meter ist er da schon hinter der Brücke?`, r`Ole sale del muelle, primero hacia el molino. Después de $500$ m hace una pausa. ¿Cuántos metros pasó ya del puente?`, r`Ole sets off from the jetty, towards the mill first. After $500$ m he takes a break. How many metres past the bridge is he by then?`), 40, () => PAUSE - weg(0, 2), { einheit: 'm', fallen: [[230, t('So weit ist es von der Mühle bis zu Oles Pause.', 'Eso hay desde el molino hasta la pausa de Ole.', 'That is how far it is from the mill to Ole’s break.'), () => PAUSE - weg(0, 1)], [460, t('So weit ist es vom Steg bis zur Brücke. Ole ist schon weiter.', 'Eso hay del muelle al puente. Ole ya está más lejos.', 'That is how far it is from the jetty to the bridge. Ole is already further on.'), () => weg(0, 2)]] }),
        zahl(t('Wie viele Meter sind es von seiner Pause noch bis zum Turm?', '¿Cuántos metros faltan desde su pausa hasta la torre?', 'How many metres is it from his break to the tower?'), 270, () => weg(0, 3) - PAUSE, { einheit: 'm', fallen: [[310, t('Ein Stück hinter der Brücke ist er schon gelaufen.', 'Ya caminó un trozo después del puente.', 'He has already walked a bit past the bridge.'), () => weg(2, 3)], [500, t('So weit ist es bis zurück zum Steg.', 'Eso falta para volver al muelle.', 'That is how far it is back to the jetty.'), () => weg(0, 4) - PAUSE]] }),
      ],
      tipp: t(r`Suche zwei Teile, die zusammen einen glatten Hunderter ergeben. $1$ km sind $1000$ m.`, r`Busca dos tramos que juntos den centenas exactas. $1$ km son $1000$ m.`, r`Look for two parts that make a round hundred together. $1$ km is $1000$ m.`),
      schritte: [
        s(t('Einmal herum', 'La vuelta completa', 'All the way round'), r`$$270+230=500$$`, r`$$190+310=500$$`, r`$$500+500=1000$$`, t(r`$1000$ m sind $1$ km.`, r`$1000$ m son $1$ km.`, r`$1000$ m is $1$ km.`)),
        s(t('Oles Pause', 'La pausa de Ole', 'Ole’s break'), t('Bis zur Brücke:', 'Hasta el puente:', 'As far as the bridge:'), r`$$270+190=460$$`, r`$$500-460=40$$`),
        s(t('Bis zum Turm', 'Hasta la torre', 'To the tower'), t('Von der Brücke zum Turm sind es 310 m:', 'Del puente a la torre hay 310 m:', 'From the bridge to the tower it is 310 m:'), r`$$310-40=270$$`),
      ] },
    { id: 'drei-schals', niveau: 2, punkte: 4, rechner: false,
      titel: t('Drei lange Schals', 'Tres bufandas largas', 'Three long scarves'),
      aufgabe: [t('Oma hat drei Schals gestrickt. Die Längen hat sie verschieden aufgeschrieben.', 'La abuela tejió tres bufandas. Anotó las longitudes de distinta forma.', 'Grandma has knitted three scarves. She wrote the lengths in different ways.'), { tabelle: [[t('rot', 'roja', 'red'), r`$1.35$ m`], [t('blau', 'azul', 'blue'), r`$153$ cm`], [t('grün', 'verde', 'green'), r`$1$ m $7$ cm`]] }],
      felder: [
        zahl(t('Schreib die Länge vom grünen Schal in Meter mit Komma.', 'Escribe la longitud de la bufanda verde en metros con coma.', 'Write the length of the green scarf in metres with a decimal point.'), 1.07, () => SCHAL[2] / 100, { einheit: 'm', fallen: [[1.7, t(r`Das wären $70$ cm nach dem Meter. Vor die $7$ gehört eine Null.`, r`Eso serían $70$ cm después del metro. Delante del $7$ va un cero.`, r`That would be $70$ cm after the metre. A zero goes in front of the $7$.`), () => 170 / 100], [107, t('Das sind die Zentimeter. Gefragt sind Meter mit Komma.', 'Esos son los centímetros. Se preguntan los metros con coma.', 'Those are the centimetres. The question is about metres with a decimal point.'), () => SCHAL[2]]] }),
        wahl(t('Welcher Schal ist am längsten?', '¿Qué bufanda es la más larga?', 'Which scarf is the longest?'), [t('der rote', 'la roja', 'the red one'), t('der blaue', 'la azul', 'the blue one'), t('der grüne', 'la verde', 'the green one')], 1, () => SCHAL.indexOf(Math.max(...SCHAL)), { warum: [t(r`$1.35$ m sind $135$ cm. Vergleiche mit $153$ cm.`, r`$1.35$ m son $135$ cm. Compara con $153$ cm.`, r`$1.35$ m is $135$ cm. Compare with $153$ cm.`), null, t(r`$1$ m $7$ cm sind nur $107$ cm.`, r`$1$ m $7$ cm son solo $107$ cm.`, r`$1$ m $7$ cm is only $107$ cm.`)] }),
        zahl(t('Oma näht alle drei aneinander. Wie viele Zentimeter ist der Riesenschal lang?', 'La abuela cose las tres, una tras otra. ¿Cuántos centímetros mide la bufanda gigante?', 'Grandma sews all three end to end. How many centimetres long is the giant scarf?'), 395, () => summe(SCHAL), { einheit: 'cm', fallen: [[288, t('Der grüne Schal fehlt noch.', 'Falta la bufanda verde.', 'The green scarf is still missing.'), () => SCHAL[0] + SCHAL[1]], [458, t(r`$1$ m $7$ cm sind $107$ cm, nicht $170$ cm.`, r`$1$ m $7$ cm son $107$ cm, no $170$ cm.`, r`$1$ m $7$ cm is $107$ cm, not $170$ cm.`), () => 135 + 153 + 170], [3.95, t('Das sind die Meter. Gefragt sind Zentimeter.', 'Esos son los metros. Se preguntan los centímetros.', 'Those are the metres. The question is about centimetres.'), () => summe(SCHAL) / 100]] }),
      ],
      tipp: t('Schreib alle drei Längen in Zentimetern auf.', 'Escribe las tres longitudes en centímetros.', 'Write all three lengths in centimetres.'),
      schritte: [
        s(t('Mit Komma', 'Con coma', 'With a decimal point'), t(r`$1$ m und $7$ cm: Die $7$ wird zu $07$. Also $1.07$ m.`, r`$1$ m y $7$ cm: el $7$ se escribe $07$. Entonces, $1.07$ m.`, r`$1$ m and $7$ cm: the $7$ becomes $07$. So $1.07$ m.`)),
        s(t('Vergleichen', 'Comparar', 'Compare'), t(r`Rot $135$ cm, blau $153$ cm, grün $107$ cm. Der blaue ist am längsten.`, r`Roja $135$ cm, azul $153$ cm, verde $107$ cm. La azul es la más larga.`, r`Red $135$ cm, blue $153$ cm, green $107$ cm. The blue one is the longest.`)),
        s(t('Zusammennähen', 'Coser todo', 'Sew them together'), r`$$135+107=242$$`, r`$$242+153=395$$`),
      ] },
    { id: 'zerschnittenes-band', niveau: 3, punkte: 5, rechner: false,
      titel: t('Ein Band, zwei Stücke', 'Una cinta, dos trozos', 'One ribbon, two pieces'),
      aufgabe: [t(r`Rika schneidet ein Band von $1$ m Länge in zwei Stücke. Das lange Stück ist $30$ cm länger als das kurze.`, r`Rika corta una cinta de $1$ m en dos trozos. El trozo largo mide $30$ cm más que el corto.`, r`Rika cuts a ribbon $1$ m long into two pieces. The long piece is $30$ cm longer than the short one.`), { figur: band, alt: t('Zwei Balken untereinander. Der obere heißt kurz. Der untere heißt lang: Er besteht aus einem gleich langen Teil und noch 30 dazu.', 'Dos barras, una debajo de otra. La de arriba dice corto. La de abajo dice largo: tiene una parte igual y 30 más.', 'Two bars, one below the other. The top one says short. The bottom one says long: it has an equal part and 30 more.') }],
      felder: [
        zahl(t('Wie lang ist das kurze Stück?', '¿Cuánto mide el trozo corto?', 'How long is the short piece?'), 35, () => kurz(100, (k, l) => l - k === 30), { einheit: 'cm', fallen: [[50, t('Dann wären beide Stücke gleich lang.', 'Entonces los dos trozos serían iguales.', 'Then both pieces would be the same length.'), () => 100 / 2], [70, t(r`Nimm erst die $30$ cm weg. Teile den Rest auf **zwei** Stücke auf.`, r`Quita primero los $30$ cm. Reparte lo que queda en **dos** trozos.`, r`Take away the $30$ cm first. Share the rest between **two** pieces.`), () => 100 - 30], [20, t(r`Prüfe: Dann wäre das lange Stück $80$ cm. Das sind $60$ cm mehr.`, r`Comprueba: entonces el largo mediría $80$ cm. Son $60$ cm más.`, r`Check: then the long piece would be $80$ cm. That is $60$ cm more.`), () => 50 - 30]] }),
        zahl(t('Und wie lang ist das lange Stück?', '¿Y cuánto mide el trozo largo?', 'And how long is the long piece?'), 65, () => 100 - kurz(100, (k, l) => l - k === 30), { einheit: 'cm', fallen: [[80, t(r`Zusammen müssen beide Stücke $100$ cm ergeben.`, r`Los dos trozos juntos deben dar $100$ cm.`, r`Both pieces together must make $100$ cm.`), () => 50 + 30]] }),
        zahl(t(r`Ein zweites Band ist auch $1$ m lang. Diesmal ist das lange Stück $3$-mal so lang wie das kurze. Wie lang ist das kurze?`, r`Otra cinta también mide $1$ m. Esta vez el trozo largo mide $3$ veces lo que mide el corto. ¿Cuánto mide el corto?`, r`Another ribbon is also $1$ m long. This time the long piece is $3$ times as long as the short one. How long is the short one?`), 25, () => kurz(100, (k, l) => l === 3 * k), { einheit: 'cm', fallen: [[75, t('Das ist das lange Stück.', 'Ese es el trozo largo.', 'That is the long piece.'), () => 100 - 25], [33, t('Das kurze Stück zählt auch mit. Es sind also vier gleiche Teile.', 'El trozo corto también cuenta. Son entonces cuatro partes iguales.', 'The short piece counts too. So there are four equal parts.'), () => Math.floor(100 / 3)]] }),
      ],
      tipp: t(r`$1$ m sind $100$ cm. Nimm in Gedanken die $30$ cm weg, die das lange Stück mehr hat.`, r`$1$ m son $100$ cm. Quita en la mente los $30$ cm que el largo tiene de más.`, r`$1$ m is $100$ cm. In your head, take away the $30$ cm that the long piece has extra.`),
      schritte: [
        s(t('Das kurze Stück', 'El trozo corto', 'The short piece'), t('Ohne den Rest sind beide Stücke gleich lang:', 'Sin lo que sobra, los dos trozos son iguales:', 'Without the extra bit, both pieces are the same length:'), r`$$100-30=70$$`, r`$$70\geteilt2=35$$`),
        s(t('Das lange Stück', 'El trozo largo', 'The long piece'), r`$$35+30=65$$`),
        s(t('Das zweite Band', 'La segunda cinta', 'The second ribbon'), t(r`Ein Teil für das kurze und $3$ Teile für das lange sind zusammen $4$ Teile:`, r`Una parte para el corto y $3$ para el largo son en total $4$ partes:`, r`One part for the short piece and $3$ for the long one makes $4$ parts:`), r`$$100\geteilt4=25$$`),
      ] },
  ],
};
