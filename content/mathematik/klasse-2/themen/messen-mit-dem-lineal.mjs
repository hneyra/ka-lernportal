import { t, r, s, zahl, wahl, messen, strich, koordinaten, kasten, rand } from '../../../helfer.mjs';

/** Zentimeter auszählen statt rechnen */
const zaehle = (von, bis) => { let n = 0; for (let x = von; x < bis; x++) n++; return n; };
const RAUPE = [0, 4], FEDER = [0, 9], WURM = [2, 9];
const wurm = t('Wurm', 'lombriz', 'worm');
/** Zwei Wege auf Kästchen, jedes Kästchen ist 1 cm breit */
const WEG_A = [[0, 0], [5, 0], [5, 2], [8, 2], [8, 3]], WEG_B = [[0, 0], [0, 3], [8, 3]];
const wege = (weg, stil) => weg.slice(1).map((q, i) => ({ von: weg[i], nach: q, ...(stil ? { stil } : {}) }));
const lang = (weg) => weg.slice(1).reduce((a, [x, y], i) => a + Math.abs(x - weg[i][0]) + Math.abs(y - weg[i][1]), 0);
const KISTE = 40;
const turm = (n) => ({ x: [-20, 90], y: [-4, KISTE * n + 4], flaechen: Array.from({ length: n }, (_, i) => ({ ecken: kasten(0, KISTE * i, 45, KISTE * (i + 1)), stil: i % 2 ? 'sek' : undefined })), strecken: Array.from({ length: n }, (_, i) => rand(kasten(0, KISTE * i, 45, KISTE * (i + 1)), 'achse')).flat().concat(Array.from({ length: n }, (_, i) => ({ von: [45, KISTE * i], nach: [45, KISTE * (i + 1)], mass: KISTE, einheit: 'cm', seite: 1, stil: 'achse' }))) });
const ROT = 4, BLAU = 11;
const staebe = { x: [-0.4, 11.4], y: [-0.2, 3.3], flaechen: [{ ecken: kasten(0, 1.9, ROT, 2.4), stil: 'sek' }, { ecken: kasten(0, 0.4, BLAU, 0.9) }], strecken: [...rand(kasten(0, 1.9, ROT, 2.4), 'achse'), ...rand(kasten(0, 0.4, BLAU, 0.9), 'achse'), { von: [0, 2.4], nach: [ROT, 2.4], mass: ROT, einheit: 'cm', seite: -1, stil: 'achse' }, { von: [0, 0.9], nach: [BLAU, 0.9], mass: BLAU, einheit: 'cm', seite: -1, stil: 'achse' }] };

export default {
  id: 'messen-mit-dem-lineal', reihe: 120, bereich: 'groessen', farbe: 'petrol', vorher: ['zahlen-bis-100'],
  slug: t('messen-mit-dem-lineal', 'medir-con-la-regla', 'measuring-with-a-ruler'),
  titel: t('Messen mit dem Lineal', 'Medir con la regla', 'Measuring with a ruler'),
  kurz: t('Zentimeter und Meter: messen, vergleichen und mit Längen rechnen.', 'Centímetros y metros: medir, comparar y calcular con longitudes.', 'Centimetres and metres: measure, compare and calculate with lengths.'),
  suche: t(
    'Länge messen Lineal Zentimeter Meter cm m lang kurz länger kürzer Strecke Weg Kästchen Grundschule',
    'longitud medir regla centímetro metro cm m largo corto más largo camino cuadrícula primaria',
    'length measure ruler centimetre metre cm m long short longer shorter path squares primary school',
  ),
  merke: [
    { titel: t('Richtig anlegen', 'Colocar bien la regla', 'Lining up the ruler'), text: [
      messen(10, [{ von: 0, bis: 7, n: t('Zweig', 'ramita', 'twig') }]),
      t(r`Der Anfang liegt bei der $0$. Das Ende liegt bei der $7$. Der Zweig ist $7$ cm lang.`, r`El inicio está en el $0$. El final está en el $7$. La ramita mide $7$ cm.`, r`The start is at $0$. The end is at $7$. The twig is $7$ cm long.`),
    ] },
    { titel: t('Zentimeter und Meter', 'Centímetros y metros', 'Centimetres and metres'), text: [
      t('Ein Zentimeter (cm) ist etwa so breit wie dein kleiner Finger.', 'Un centímetro (cm) es más o menos el ancho de tu dedo meñique.', 'A centimetre (cm) is about as wide as your little finger.'),
      t('Ein Meter (m) ist etwa ein sehr großer Schritt.', 'Un metro (m) es más o menos un paso muy grande.', 'A metre (m) is about one very big step.'),
      t(r`$1$ m sind $100$ cm.`, r`$1$ m son $100$ cm.`, r`$1$ m is $100$ cm.`),
    ] },
    { titel: t('Es fängt nicht bei null an?', '¿No empieza en cero?', 'It does not start at zero?'), text: [
      messen(10, [{ von: 1, bis: 6, n: t('Haken', 'gancho', 'hook') }]),
      t(r`Dann zähle die Schritte vom Anfang bis zum Ende. Von $1$ bis $6$ sind es $5$ Schritte.`, r`Entonces cuenta los pasos desde el inicio hasta el final. De $1$ a $6$ hay $5$ pasos.`, r`Then count the steps from the start to the end. From $1$ to $6$ is $5$ steps.`),
    ] },
    { titel: t('Mit Längen rechnen', 'Calcular con longitudes', 'Calculating with lengths'), text: [
      t(r`Rechne nur mit gleichen Einheiten: cm mit cm, m mit m.`, r`Calcula solo con unidades iguales: cm con cm, m con m.`, r`Only calculate with the same units: cm with cm, m with m.`),
      t(r`Von $1$ m schneidest du $40$ cm ab. Denk: $1$ m sind $100$ cm.`, r`De $1$ m cortas $40$ cm. Piensa: $1$ m son $100$ cm.`, r`You cut $40$ cm off $1$ m. Think: $1$ m is $100$ cm.`),
      r`$$100-40=60$$`,
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Ein Frosch springt dreimal. Jeder Sprung ist $30$ cm weit. Wie viel fehlt ihm bis $1$ m?`, r`Una rana salta tres veces. Cada salto mide $30$ cm. ¿Cuánto le falta para llegar a $1$ m?`, r`A frog jumps three times. Each jump is $30$ cm long. How far is it from $1$ m?`), strich(0, [30, 30, 30])],
    schritte: [
      s(t('Drei Sprünge', 'Tres saltos', 'Three jumps'), r`$$30+30+30=90$$`),
      s(t('Gleiche Einheit', 'La misma unidad', 'The same unit'), t(r`$1$ m sind $100$ cm.`, r`$1$ m son $100$ cm.`, r`$1$ m is $100$ cm.`)),
      s(t('Was fehlt', 'Lo que falta', 'What is missing'), r`$$100-90=10$$`),
    ],
    antwort: t(r`Dem Frosch fehlen $10$ cm.`, r`A la rana le faltan $10$ cm.`, r`The frog is $10$ cm short.`),
  },
  fehler: [
    { titel: t(r`Bei der $1$ angefangen`, r`Empezar en el $1$`, r`Starting at $1$`), text: [
      t(r`Leg den Anfang an die $0$, nicht an die $1$. Sonst kommt $1$ cm zu viel heraus.`, r`Pon el inicio en el $0$, no en el $1$. Si no, te sale $1$ cm de más.`, r`Put the start at $0$, not at $1$. Otherwise you get $1$ cm too much.`)] },
    { titel: t('Striche gezählt statt Schritte', 'Contar rayas y no pasos', 'Counting marks, not steps'), text: [
      t(r`Von $0$ bis $3$ sind es $4$ Striche, aber nur $3$ Schritte. Also $3$ cm.`, r`De $0$ a $3$ hay $4$ rayas, pero solo $3$ pasos. Entonces, $3$ cm.`, r`From $0$ to $3$ there are $4$ marks, but only $3$ steps. So $3$ cm.`)] },
    { titel: t('cm und m verwechselt', 'Confundir cm y m', 'Mixing up cm and m'), text: [
      t(r`$20$ cm sind kürzer als $1$ m. Schau auf das Zeichen, nicht nur auf die Zahl.`, r`$20$ cm es más corto que $1$ m. Mira el signo, no solo el número.`, r`$20$ cm is shorter than $1$ m. Look at the unit, not just the number.`)] },
  ],
  aufgaben: [
    { id: 'raupe-und-feder', niveau: 1, punkte: 3, rechner: false,
      titel: t('Raupe und Feder', 'Oruga y pluma', 'Caterpillar and feather'),
      aufgabe: [t('Das Lineal zeigt Zentimeter.', 'La regla muestra centímetros.', 'The ruler shows centimetres.'), messen(10, [{ von: RAUPE[0], bis: RAUPE[1], n: t('Raupe', 'oruga', 'caterpillar') }, { von: FEDER[0], bis: FEDER[1], n: t('Feder', 'pluma', 'feather') }])],
      felder: [
        zahl(t('Wie lang ist die Raupe?', '¿Cuánto mide la oruga?', 'How long is the caterpillar?'), 4, () => zaehle(...RAUPE), { einheit: 'cm', fallen: [[5, t('Zähle die Schritte, nicht die Striche.', 'Cuenta los pasos, no las rayas.', 'Count the steps, not the marks.'), () => zaehle(...RAUPE) + 1], [9, t('So lang ist die Feder.', 'Eso mide la pluma.', 'That is the feather.'), () => zaehle(...FEDER)]] }),
        zahl(t('Wie lang ist die Feder?', '¿Cuánto mide la pluma?', 'How long is the feather?'), 9, () => zaehle(...FEDER), { einheit: 'cm', fallen: [[10, t(r`Die Feder endet vor der $10$.`, r`La pluma termina antes del $10$.`, r`The feather ends before $10$.`)], [4, t('So lang ist die Raupe.', 'Eso mide la oruga.', 'That is the caterpillar.'), () => zaehle(...RAUPE)]] }),
        zahl(t(r`Die Raupe streckt sich. Jetzt ist sie $2$ cm länger. Wie lang ist sie nun?`, r`La oruga se estira. Ahora mide $2$ cm más. ¿Cuánto mide ahora?`, r`The caterpillar stretches. Now it is $2$ cm longer. How long is it now?`), 6, () => 4 + 2, { einheit: 'cm', fallen: [[2, t('Das kommt nur dazu.', 'Eso es solo lo que se agrega.', 'That is only what is added.')], [11, t('Das wäre die Feder.', 'Eso sería la pluma.', 'That would be the feather.'), () => 9 + 2]] }),
      ],
      tipp: t('Schau, über welcher Zahl das Ende liegt.', 'Mira sobre qué número está el final.', 'See which number the end is above.'),
      schritte: [
        s(t('Die Raupe', 'La oruga', 'The caterpillar'), t(r`Sie beginnt bei $0$ und endet bei $4$. Sie ist $4$ cm lang.`, r`Empieza en $0$ y termina en $4$. Mide $4$ cm.`, r`It starts at $0$ and ends at $4$. It is $4$ cm long.`)),
        s(t('Die Feder', 'La pluma', 'The feather'), t(r`Sie beginnt bei $0$ und endet bei $9$. Sie ist $9$ cm lang.`, r`Empieza en $0$ y termina en $9$. Mide $9$ cm.`, r`It starts at $0$ and ends at $9$. It is $9$ cm long.`)),
        s(t('Die Raupe streckt sich', 'La oruga se estira', 'The caterpillar stretches'), r`$$4+2=6$$`),
      ] },
    { id: 'was-passt-zur-laenge', niveau: 1, punkte: 3, rechner: false,
      titel: t('Kann das stimmen?', '¿Puede ser?', 'Can that be right?'),
      aufgabe: [t('Bei Timo fehlen die Einheiten. Hilf ihm.', 'A Timo le faltan las unidades. Ayúdale.', 'Timo’s units are missing. Help him.')],
      felder: [
        wahl(t(r`Eine Karotte ist ungefähr $18$ … lang.`, r`Una zanahoria mide unos $18$…`, r`A carrot is about $18$ … long.`), ['cm', 'm'], 0, 'begriff', { warum: [null, t(r`$18$ m, so lang ist ein Lastwagen mit Anhänger.`, r`$18$ m es lo que mide un camión con remolque.`, r`$18$ m is as long as a lorry with a trailer.`)] }),
        wahl(t(r`Ein großer Elefant ist ungefähr $3$ … hoch.`, r`Un elefante grande mide unos $3$… de alto.`, r`A big elephant is about $3$ … tall.`), ['cm', 'm'], 1, 'begriff', { warum: [t(r`$3$ cm sind so kurz wie dein Daumen.`, r`$3$ cm es tan corto como tu pulgar.`, r`$3$ cm is as short as your thumb.`), null] }),
        wahl(t(r`Was ist ungefähr $1$ m lang?`, r`¿Qué mide más o menos $1$ m?`, r`What is about $1$ m long?`), [t('ein Apfelkern', 'una semilla de manzana', 'an apple pip'), t('ein Lastwagen', 'un camión', 'a lorry'), t('eine Gitarre', 'una guitarra', 'a guitar')], 2, 'begriff', { warum: [t('Der ist kleiner als dein Fingernagel.', 'Es más pequeña que tu uña.', 'That is smaller than your fingernail.'), t('Der ist viel länger als ein großer Schritt.', 'Es mucho más largo que un paso grande.', 'That is much longer than one big step.'), null] }),
      ],
      tipp: t('Zeig die Länge mit den Händen. Passt sie dazwischen?', 'Muestra la longitud con las manos. ¿Cabe entre ellas?', 'Show the length with your hands. Does it fit between them?'),
      schritte: [
        s(t('Die Karotte', 'La zanahoria', 'The carrot'), t(r`Sie passt in deine Hände. Es sind $18$ cm.`, r`Cabe entre tus manos. Son $18$ cm.`, r`It fits in your hands. It is $18$ cm.`)),
        s(t('Der Elefant', 'El elefante', 'The elephant'), t(r`Er ist viel größer als du. Es sind $3$ m.`, r`Es mucho más alto que tú. Son $3$ m.`, r`It is much taller than you. It is $3$ m.`)),
        s(t('Ein Meter', 'Un metro', 'One metre'), t('Eine Gitarre ist etwa so lang wie ein großer Schritt.', 'Una guitarra mide más o menos un paso grande.', 'A guitar is about as long as one big step.')),
      ] },
    { id: 'der-wurm-kriecht', niveau: 2, punkte: 3, rechner: false,
      titel: t('Der Wurm kriecht', 'La lombriz se mueve', 'The worm crawls'),
      aufgabe: [t('Ein Wurm liegt am Lineal. Er bleibt immer gleich lang.', 'Una lombriz está junto a la regla. Siempre mide lo mismo.', 'A worm lies next to a ruler. It always stays the same length.'), messen(12, [{ von: WURM[0], bis: WURM[1], n: wurm }])],
      felder: [
        zahl(t('Wie lang ist der Wurm?', '¿Cuánto mide la lombriz?', 'How long is the worm?'), 7, () => zaehle(...WURM), { einheit: 'cm', fallen: [[9, t(r`Der Wurm fängt nicht bei der $0$ an.`, r`La lombriz no empieza en el $0$.`, r`The worm does not start at $0$.`), () => WURM[1]], [8, t('Zähle die Schritte, nicht die Striche.', 'Cuenta los pasos, no las rayas.', 'Count the steps, not the marks.'), () => zaehle(...WURM) + 1], [11, t('Rechne minus, nicht plus.', 'Resta, no sumes.', 'Subtract, do not add.'), () => 9 + 2]] }),
        zahl(t(r`Er kriecht zurück. Jetzt fängt er bei der $0$ an. Bei welcher Zahl endet er?`, r`Retrocede. Ahora empieza en el $0$. ¿En qué número termina?`, r`It crawls back. Now it starts at $0$. Which number does it end at?`), 7, () => { let x = 0; for (let i = WURM[0]; i < WURM[1]; i++) x++; return x; }, { fallen: [[9, t('Der ganze Wurm ist weitergekrochen, auch sein Ende.', 'Se movió toda la lombriz, también su final.', 'The whole worm has moved, its end too.'), () => WURM[1]]] }),
        zahl(t(r`Dann kriecht er vor. Er fängt jetzt bei der $5$ an. Bei welcher Zahl endet er?`, r`Después avanza. Ahora empieza en el $5$. ¿En qué número termina?`, r`Then it crawls forward. Now it starts at $5$. Which number does it end at?`), 12, () => { let x = 5; for (let i = WURM[0]; i < WURM[1]; i++) x++; return x; }, { fallen: [[7, t(r`Zähle von der $5$ aus weiter.`, r`Sigue contando desde el $5$.`, r`Count on from $5$.`), () => 9 - 2], [14, t(r`Der Wurm ist $7$ cm lang, nicht $9$ cm.`, r`La lombriz mide $7$ cm, no $9$ cm.`, r`The worm is $7$ cm long, not $9$ cm.`), () => 5 + 9], [11, t(r`Fang mit der $6$ an zu zählen.`, r`Empieza a contar en el $6$.`, r`Start counting at $6$.`), () => 5 + 7 - 1]] }),
      ],
      tipp: t('Zähle die Schritte vom Anfang bis zum Ende.', 'Cuenta los pasos desde el inicio hasta el final.', 'Count the steps from the start to the end.'),
      schritte: [
        s(t('Wie lang?', '¿Cuánto mide?', 'How long?'), t(r`Von $2$ bis $9$ sind es $7$ Schritte.`, r`De $2$ a $9$ hay $7$ pasos.`, r`From $2$ to $9$ is $7$ steps.`), r`$$9-2=7$$`),
        s(t(r`Start bei $0$`, r`Inicio en $0$`, r`Start at $0$`), r`$$0+7=7$$`),
        s(t(r`Start bei $5$`, r`Inicio en $5$`, r`Start at $5$`), r`$$5+7=12$$`, messen(12, [{ von: 5, bis: 12, n: wurm }])),
      ] },
    { id: 'zwei-wege-zum-kruemel', niveau: 2, punkte: 3, rechner: false,
      titel: t('Zwei Wege zum Krümel', 'Dos caminos a la miga', 'Two paths to the crumb'),
      aufgabe: [t('Eine Ameise will zum Krümel. Jedes Kästchen ist einen Zentimeter breit und hoch.', 'Una hormiga quiere llegar a la miga. Cada cuadrito mide un centímetro de ancho y de alto.', 'An ant wants to get to the crumb. Each square is one centimetre wide and high.'), { figur: { gross: true, ...koordinaten(0, 8, 0, 3, { achsen: false, strecken: [...wege(WEG_A), ...wege(WEG_B, 'sek')], punkte: [{ p: [0, 0], voll: true }, { p: [8, 3], voll: true }], texte: [{ p: [2.5, 0], n: 'A', lage: 'o' }, { p: [4, 3], n: 'B', lage: 'u' }] }) }, alt: t('Zwei Wege auf Kästchen von links unten nach rechts oben. Weg A: 5 nach rechts, 2 hoch, 3 nach rechts, 1 hoch. Weg B: 3 hoch, 8 nach rechts.', 'Dos caminos en una cuadrícula, de abajo a la izquierda hasta arriba a la derecha. Camino A: 5 a la derecha, 2 arriba, 3 a la derecha, 1 arriba. Camino B: 3 arriba, 8 a la derecha.', 'Two paths on squares from bottom left to top right. Path A: 5 right, 2 up, 3 right, 1 up. Path B: 3 up, 8 right.') }],
      felder: [
        zahl(t('Wie lang ist Weg A?', '¿Cuánto mide el camino A?', 'How long is path A?'), 11, () => lang(WEG_A), { einheit: 'cm', fallen: [[8, t('Die Stücke nach oben zählen auch.', 'Los tramos hacia arriba también cuentan.', 'The parts going up count too.'), () => 5 + 3], [10, t('Das letzte kleine Stück nach oben zählt auch.', 'El último tramo pequeño hacia arriba también cuenta.', 'The last little part going up counts too.'), () => 5 + 2 + 3], [12, t('Zähle die Schritte, nicht die Punkte.', 'Cuenta los pasos, no los puntos.', 'Count the steps, not the points.'), () => lang(WEG_A) + 1]] }),
        wahl(t('Wie ist Weg B?', '¿Cómo es el camino B?', 'What about path B?'), [t('kürzer als A', 'más corto que A', 'shorter than A'), t('genauso lang wie A', 'igual de largo que A', 'the same length as A'), t('länger als A', 'más largo que A', 'longer than A')], 1, () => Math.sign(lang(WEG_B) - lang(WEG_A)) + 1, { warum: [t('B hat weniger Ecken. Zähle trotzdem die Schritte.', 'B tiene menos esquinas. Cuenta igual los pasos.', 'B has fewer corners. Count the steps all the same.'), null, t('B sieht nur größer aus. Zähle die Schritte.', 'B solo parece más grande. Cuenta los pasos.', 'B only looks bigger. Count the steps.')] }),
        zahl(t('Die Ameise geht auf A hin und auf A zurück. Wie weit läuft sie?', 'La hormiga va por A y vuelve por A. ¿Cuánto camina?', 'The ant goes there on A and back on A. How far does it walk?'), 22, () => 2 * lang(WEG_A), { einheit: 'cm', fallen: [[11, t('Das ist nur der Hinweg.', 'Eso es solo la ida.', 'That is only the way there.'), () => lang(WEG_A)], [33, t('Das wären drei Wege.', 'Eso serían tres caminos.', 'That would be three trips.'), () => 3 * lang(WEG_A)]] }),
      ],
      tipp: t('Fahr den Weg mit dem Finger nach. Zähle jede Kästchenseite.', 'Sigue el camino con el dedo. Cuenta cada lado de cuadrito.', 'Trace the path with your finger. Count each side of a square.'),
      schritte: [
        s(t('Weg A', 'Camino A', 'Path A'), r`$$5+2+3+1=11$$`),
        s(t('Weg B', 'Camino B', 'Path B'), r`$$3+8=11$$`, t('Beide Wege sind gleich lang.', 'Los dos caminos miden lo mismo.', 'Both paths are the same length.')),
        s(t('Hin und zurück', 'Ida y vuelta', 'There and back'), r`$$11+11=22$$`),
      ] },
    { id: 'kisten-stapeln', niveau: 2, punkte: 3, rechner: false,
      titel: t('Kisten stapeln', 'Apilar cajas', 'Stacking boxes'),
      aufgabe: [t('Enno stapelt gleiche Kisten.', 'Enno apila cajas iguales.', 'Enno stacks boxes that are all the same.'), { figur: turm(2), alt: t('Zwei gleiche Kisten übereinander. Jede ist 40 cm hoch.', 'Dos cajas iguales, una sobre otra. Cada una mide 40 cm de alto.', 'Two equal boxes on top of each other. Each one is 40 cm high.') }],
      felder: [
        zahl(t(r`Wie hoch sind die $2$ Kisten zusammen?`, r`¿Qué altura tienen las $2$ cajas juntas?`, r`How high are the $2$ boxes together?`), 80, () => KISTE + KISTE, { einheit: 'cm', fallen: [[42, t('Jede Kiste ist gleich hoch. Rechne die Höhe zweimal.', 'Cada caja mide lo mismo. Suma la altura dos veces.', 'Each box is the same height. Add the height twice.'), () => KISTE + 2], [40, t('So hoch ist nur eine Kiste.', 'Eso mide una sola caja.', 'That is just one box.'), () => KISTE], [8, t('Das sind acht Zehner.', 'Son ocho decenas.', 'That is eight tens.'), () => 4 + 4]] }),
        zahl(t(r`Wie viel fehlt noch bis $1$ m?`, r`¿Cuánto falta para llegar a $1$ m?`, r`How much is missing to reach $1$ m?`), 20, () => 100 - 2 * KISTE, { einheit: 'cm', fallen: [[60, t('So viel fehlt bei nur einer Kiste.', 'Eso falta con una sola caja.', 'That is what is missing with just one box.'), () => 100 - KISTE], [2, t('Es fehlen zwei Zehner.', 'Faltan dos decenas.', 'Two tens are missing.'), () => 10 - 8]] }),
        zahl(t(r`Enno baut weiter. Der Turm soll genau $2$ m hoch werden. Wie viele Kisten hat er dann insgesamt?`, r`Enno sigue. La torre debe medir justo $2$ m. ¿Cuántas cajas tiene en total?`, r`Enno keeps going. The tower should be exactly $2$ m high. How many boxes does it have in total?`), 5, () => { let h = 0, n = 0; while (h < 200) { h += KISTE; n++; } return h === 200 ? n : NaN; }, { fallen: [[3, t('So viele kommen noch dazu. Zähle alle.', 'Esas son las que faltan. Cuenta todas.', 'That is how many he adds. Count them all.'), () => 5 - 2], [4, t(r`$4$ Kisten sind erst $160$ cm hoch.`, r`$4$ cajas miden solo $160$ cm.`, r`$4$ boxes are only $160$ cm high.`), () => 160 / KISTE], [50, t('Zähle die Kisten, nicht die Zentimeter.', 'Cuenta las cajas, no los centímetros.', 'Count the boxes, not the centimetres.'), () => 200 / 4]] }),
      ],
      tipp: t(r`$1$ m sind $100$ cm. $2$ m sind $200$ cm.`, r`$1$ m son $100$ cm. $2$ m son $200$ cm.`, r`$1$ m is $100$ cm. $2$ m is $200$ cm.`),
      schritte: [
        s(t('Zwei Kisten', 'Dos cajas', 'Two boxes'), r`$$40+40=80$$`),
        s(t('Bis zum Meter', 'Hasta el metro', 'Up to one metre'), r`$$100-80=20$$`),
        s(t('Zwei Meter', 'Dos metros', 'Two metres'), strich(0, [40, 40, 40, 40, 40]), t(r`Das sind $5$ Kisten.`, r`Son $5$ cajas.`, r`That is $5$ boxes.`)),
      ] },
    { id: 'messen-ohne-lineal', niveau: 3, punkte: 4, rechner: false,
      titel: t('Messen ohne Lineal', 'Medir sin regla', 'Measuring without a ruler'),
      aufgabe: [t('Suki hat kein Lineal, nur einen kurzen und einen langen Stab. Sie legt die Stäbe an und macht Striche.', 'Suki no tiene regla, solo una varilla corta y una larga. Coloca las varillas y hace marcas.', 'Suki has no ruler, just a short stick and a long stick. She lines them up and makes marks.'), { figur: staebe, alt: t('Zwei Stäbe. Der kurze ist 4 cm lang, der lange 11 cm.', 'Dos varillas. La corta mide 4 cm y la larga 11 cm.', 'Two sticks. The short one is 4 cm long, the long one 11 cm.') }],
      felder: [
        zahl(t('Sie legt beide Stäbe hintereinander. Wie lang ist das?', 'Pone las dos varillas una tras otra. ¿Cuánto mide eso?', 'She puts both sticks end to end. How long is that?'), 15, () => ROT + BLAU, { einheit: 'cm', fallen: [[7, t('Hintereinander wird es länger. Rechne plus.', 'Una tras otra es más largo. Suma.', 'End to end it gets longer. Add.'), () => BLAU - ROT], [44, t('Rechne plus, nicht mal.', 'Suma, no multipliques.', 'Add, do not multiply.'), () => ROT * BLAU]] }),
        zahl(t('Sie legt beide nebeneinander, am Anfang gleich. Wie weit schaut der lange über den kurzen hinaus?', 'Las pone lado a lado, con el mismo inicio. ¿Cuánto sobresale la larga?', 'She puts them side by side, starting level. How far does the long one stick out past the short one?'), 7, () => zaehle(ROT, BLAU), { einheit: 'cm', fallen: [[15, t('Jetzt liegen sie nebeneinander. Rechne minus.', 'Ahora están lado a lado. Resta.', 'Now they are side by side. Subtract.'), () => ROT + BLAU], [11, t('So lang ist der ganze lange Stab.', 'Eso mide la varilla larga entera.', 'That is the whole long stick.')]] }),
        zahl(t(r`Sie will $12$ cm messen und nimmt nur den kurzen Stab. Wie oft legt sie ihn an?`, r`Quiere medir $12$ cm y usa solo la varilla corta. ¿Cuántas veces la coloca?`, r`She wants to measure $12$ cm using only the short stick. How many times does she put it down?`), 3, () => { let n = 0; for (let x = 0; x < 12; x += ROT) n++; return n; }, { fallen: [[8, t('Rechne nicht minus. Zähle in Viererschritten.', 'No restes. Cuenta de cuatro en cuatro.', 'Do not subtract. Count in fours.'), () => 12 - ROT], [2, t(r`Nach zweimal sind es erst $8$ cm.`, r`Después de dos veces son solo $8$ cm.`, r`After two times it is only $8$ cm.`), () => 8 / ROT]] }),
        zahl(t(r`Jetzt will sie genau $3$ cm. Sie zeichnet den langen Stab nach. Dann nimmt sie den kurzen Stab mehrmals davon weg. Wie oft?`, r`Ahora quiere justo $3$ cm. Dibuja la varilla larga. Después le quita varias veces la corta. ¿Cuántas veces?`, r`Now she wants exactly $3$ cm. She draws along the long stick. Then she takes away the short stick several times. How many times?`), 2, () => { let x = BLAU, n = 0; while (x > 3) { x -= ROT; n++; } return x === 3 ? n : NaN; }, { fallen: [[1, t(r`Dann bleiben noch $7$ cm.`, r`Entonces quedan $7$ cm.`, r`Then there are $7$ cm left.`), () => (BLAU - 7) / ROT], [8, t('So viele cm nimmt sie weg. Wie oft legt sie den Stab an?', 'Esos son los cm que quita. ¿Cuántas veces pone la varilla?', 'That is how many cm she takes away. How many times does she use the stick?'), () => BLAU - 3]] }),
      ],
      tipp: t('Lege zwei Papierstreifen in diesen Längen hin und probiere.', 'Prueba con dos tiras de papel de esas medidas.', 'Try it with two paper strips of these lengths.'),
      schritte: [
        s(t('Hintereinander', 'Una tras otra', 'End to end'), r`$$11+4=15$$`),
        s(t('Nebeneinander', 'Lado a lado', 'Side by side'), r`$$11-4=7$$`),
        s(t('Zwölf Zentimeter', 'Doce centímetros', 'Twelve centimetres'), r`$$4+4+4=12$$`, t(r`Das sind $3$ kurze Stäbe.`, r`Son $3$ varillas cortas.`, r`That is $3$ short sticks.`)),
        s(t('Drei Zentimeter', 'Tres centímetros', 'Three centimetres'), r`$$11-4-4=3$$`, t(r`Sie nimmt den kurzen Stab $2$-mal weg.`, r`Quita la varilla corta $2$ veces.`, r`She takes away the short stick $2$ times.`)),
      ] },
  ],
};
