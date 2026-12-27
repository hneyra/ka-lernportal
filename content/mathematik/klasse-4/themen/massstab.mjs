import { t, r, s, zahl, wahl, koordinaten } from '../../../helfer.mjs';

const alle = (a, b, p) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);
/** Geschlossener Linienzug auf Karopapier, n-mal so groß und um (x, y) verschoben */
const form = (ecken, n = 1, x = 0, y = 0) => { const e = ecken.map(([a, b]) => [x + n * a, y + n * b]); return { ecken: e, rand: e.map((p, i) => ({ von: p, nach: e[(i + 1) % e.length] })) }; };
const breite = (ecken, i) => Math.max(...ecken.map((p) => p[i])) - Math.min(...ecken.map((p) => p[i]));
const DRACHEN = [[1, 0], [2, 2], [1, 3], [0, 2]], KRONE = [[0, 0], [4, 0], [4, 3], [3, 1], [2, 3], [1, 1], [0, 3]];
const BAHN = [[0, 5], [4, 5], [4, 3], [6, 3], [6, 1]], stuecke = BAHN.slice(1).map((p, i) => Math.abs(p[0] - BAHN[i][0]) + Math.abs(p[1] - BAHN[i][1]));
/** Kleine und große Form nebeneinander */
const zwei = (ecken, n, x, b, h) => { const [k, g] = [form(ecken, 1, 1, 1), form(ecken, n, x, 1)]; return koordinaten(0, b, 0, h, { achsen: false, flaechen: [{ ecken: k.ecken }, { ecken: g.ecken, stil: 'sek' }], strecken: [...k.rand, ...g.rand.map((q) => ({ ...q, stil: 'sek' }))] }); };

export default {
  id: 'massstab', reihe: 110, bereich: 'groessen', farbe: 'gruen', vorher: ['laengen-gewichte-liter'],
  slug: t('massstab', 'escala', 'scale'),
  titel: t('Maßstab', 'La escala', 'Scale'),
  kurz: t(
    'Verkleinern und vergrößern: Pläne, Karten und Modelle richtig lesen.',
    'Reducir y ampliar: leer bien planos, mapas y maquetas.',
    'Making things smaller and bigger: reading plans, maps and models.',
  ),
  suche: t(
    'Maßstab verkleinern vergrößern Verkleinerung Vergrößerung Plan Karte Landkarte Modell Wirklichkeit in echt',
    'escala reducir ampliar reducción ampliación plano mapa maqueta realidad tamaño real',
    'scale reduce enlarge reduction enlargement plan map model real life actual size',
  ),
  merke: [
    { titel: t('Klein gezeichnet, groß in echt', 'Pequeño en papel, grande en la realidad', 'Small on paper, big in real life'), text: [
      t(r`Ein Haus passt nicht auf ein Blatt. Darum zeichnet man es kleiner. Der **Maßstab** sagt, wie viel kleiner. $ {1:10}$ liest du so: „eins zu zehn“. $1$ cm auf dem Papier sind $10$ cm in echt.`, r`Una casa no cabe en una hoja. Por eso se dibuja más pequeña. La **escala** dice cuánto más pequeña. $ {1:10}$ se lee «uno a diez». $1$ cm en el papel son $10$ cm en la realidad.`, r`A house does not fit on a sheet of paper. So you draw it smaller. The **scale** tells you how much smaller. Read $ {1:10}$ as “one to ten”. $1$ cm on paper is $10$ cm in real life.`),
      { tabelle: [[t('Beispiel', 'ejemplo', 'example'), t('Maßstab', 'escala', 'scale'), t(r`$1$ cm ist in echt`, r`$1$ cm es en realidad`, r`$1$ cm is really`)],
        [t('Traktor', 'tractor', 'tractor'), '$ {1:10}$', '$10$ cm'], [t('Zeltplatz', 'camping', 'campsite'), r`$ {1:1000}$`, '$10$ m'], [t('Landkarte', 'mapa', 'map'), r`$ {1:100\,000}$`, '$1$ km']] },
    ] },
    { titel: t('Hin und zurück', 'Ida y vuelta', 'There and back'), text: [
      t(r`**Vom Papier zur Wirklichkeit: mal.** Der Spielzeug-Traktor ist $30$ cm lang. In echt:`, r`**Del papel a la realidad: por.** El tractor de juguete mide $30$ cm. En la realidad:`, r`**From paper to real life: times.** The toy tractor is $30$ cm long. In real life:`), r`$$30\mal10=300$$`, t(r`Das sind $300$ cm, also $3$ m.`, r`Son $300$ cm, es decir, $3$ m.`, r`That is $300$ cm, so $3$ m.`),
      t(r`**Von der Wirklichkeit zum Papier: geteilt.** Ein echtes Rad ist $150$ cm hoch. Am Spielzeug:`, r`**De la realidad al papel: entre.** Una rueda real mide $150$ cm de alto. En el juguete:`, r`**From real life to paper: divide.** A real wheel is $150$ cm high. On the toy:`), r`$$150\geteilt10=15$$`,
    ] },
    { titel: t('Auch größer geht', 'También se puede ampliar', 'Bigger works too'), text: [
      t(r`Steht die große Zahl vorn, wird das Bild **größer**. Bei $ {2:1}$ ist jede Linie doppelt so lang:`, r`Si el número grande va delante, el dibujo es **más grande**. Con $ {2:1}$ cada línea mide el doble:`, r`If the big number comes first, the picture gets **bigger**. With $ {2:1}$ every line is twice as long:`),
      { figur: zwei(DRACHEN, 2, 5, 10, 8), alt: t('Karopapier mit zwei Drachen von gleicher Form. Der kleine ist 2 Kästchen breit und 3 hoch, der große 4 breit und 6 hoch.', 'Papel cuadriculado con dos cometas de la misma forma. La pequeña mide 2 cuadritos de ancho y 3 de alto; la grande, 4 de ancho y 6 de alto.', 'Squared paper with two kites of the same shape. The small one is 2 squares wide and 3 high, the big one 4 wide and 6 high.') },
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Ein Plan vom Freizeitpark hat den Maßstab $ {1:500}$. Vom Eingang bis zum Riesenrad sind es auf dem Plan $7$ cm. Wie weit musst du wirklich gehen?`, r`Un plano del parque de diversiones tiene la escala $ {1:500}$. De la entrada a la rueda gigante hay $7$ cm en el plano. ¿Cuánto tienes que caminar en realidad?`, r`A plan of the theme park has the scale $ {1:500}$. On the plan it is $7$ cm from the entrance to the big wheel. How far do you really have to walk?`)],
    schritte: [
      s(t('Was sagt der Maßstab?', '¿Qué dice la escala?', 'What does the scale say?'), t(r`$1$ cm auf dem Plan sind $500$ cm in echt.`, r`$1$ cm en el plano son $500$ cm en la realidad.`, r`$1$ cm on the plan is $500$ cm in real life.`)),
      s(t('Malnehmen', 'Multiplicar', 'Multiply'), r`$$7\mal500=3500$$`),
      s(t('In Meter umrechnen', 'Convertir a metros', 'Change into metres'), r`$$3500\geteilt100=35$$`),
    ],
    antwort: t(r`Du musst $35$ m gehen.`, r`Tienes que caminar $35$ m.`, r`You have to walk $35$ m.`),
  },
  fehler: [
    { titel: t('Die Einheit springt', 'La unidad salta', 'The unit jumps'), text: [t(r`Rechnest du mit cm, kommen auch cm heraus. $3500$ cm sind $35$ m und nicht $3500$ m. Sonst wäre der Park riesig!`, r`Si calculas con cm, también salen cm. $3500$ cm son $35$ m y no $3500$ m. ¡Si no, el parque sería enorme!`, r`If you calculate with cm, you also get cm. $3500$ cm is $35$ m and not $3500$ m. Otherwise the park would be huge!`)] },
    { titel: t('In die falsche Richtung', 'En la dirección equivocada', 'The wrong way round'), text: [t('Frag dich vorher: Muss das Ergebnis größer oder kleiner werden? Ein echter Traktor ist größer als das Spielzeug.', 'Pregúntate antes: ¿el resultado debe ser más grande o más pequeño? Un tractor real es más grande que el juguete.', 'Ask yourself first: should the result be bigger or smaller? A real tractor is bigger than the toy.')] },
    { titel: t('Nur in die Breite gezogen', 'Estirar solo a lo ancho', 'Stretched only sideways'), text: [t(r`Bei $ {2:1}$ werden **alle** Linien doppelt so lang, auch die nach oben. Sonst sieht der Drachen platt gedrückt aus.`, r`Con $ {2:1}$ **todas** las líneas miden el doble, también las que van hacia arriba. Si no, la cometa parece aplastada.`, r`With $ {2:1}$ **all** the lines get twice as long, the ones going up as well. Otherwise the kite looks squashed.`)] },
  ],
  aufgaben: [
    { id: 'dinosaurier', niveau: 1, punkte: 4, rechner: false,
      titel: t('Der Dino im Museum', 'El dinosaurio del museo', 'The dinosaur in the museum'),
      aufgabe: [t(r`Im Museum steht ein Modell von einem Dinosaurier. Es hat den Maßstab $ {1:40}$.`, r`En el museo hay una maqueta de un dinosaurio. Tiene la escala $ {1:40}$.`, r`There is a model of a dinosaur in the museum. It has the scale $ {1:40}$.`)],
      felder: [
        zahl(t(r`Das Modell ist $30$ cm lang. Wie viele Zentimeter lang war der echte Dino?`, r`La maqueta mide $30$ cm. ¿Cuántos centímetros medía el dinosaurio real?`, r`The model is $30$ cm long. How many centimetres long was the real dinosaur?`), 1200, () => 30 * 40, { einheit: 'cm', fallen: [[70, t(r`$40$-mal so lang heißt mal, nicht plus.`, r`$40$ veces más largo es por, no más.`, r`$40$ times as long means times, not plus.`), () => 30 + 40], [120, t(r`Das ist erst mal $4$. Du brauchst mal $40$.`, r`Eso es solo por $4$. Necesitas por $40$.`, r`That is only times $4$. You need times $40$.`), () => 30 * 4]] }),
        zahl(t('Wie viele Meter sind das?', '¿Cuántos metros son?', 'How many metres is that?'), 12, () => (30 * 40) / 100, { einheit: 'm', fallen: [[120, t(r`Ein Meter hat $100$ Zentimeter, nicht $10$.`, r`Un metro tiene $100$ centímetros, no $10$.`, r`A metre has $100$ centimetres, not $10$.`), () => 1200 / 10]] }),
        zahl(t(r`Der echte Kopf war $120$ cm lang. Wie lang ist er am Modell?`, r`La cabeza real medía $120$ cm. ¿Cuánto mide en la maqueta?`, r`The real head was $120$ cm long. How long is it on the model?`), 3, () => alle(1, 100, (x) => 40 * x === 120)[0], { einheit: 'cm', fallen: [[4800, t('Ein Kopf, länger als das ganze Modell? Hier musst du teilen.', '¿Una cabeza más larga que toda la maqueta? Aquí tienes que dividir.', 'A head longer than the whole model? Here you have to divide.'), () => 120 * 40]] }),
      ],
      tipp: t(r`$1$ cm am Modell sind $40$ cm am echten Dino.`, r`$1$ cm en la maqueta son $40$ cm en el dinosaurio real.`, r`$1$ cm on the model is $40$ cm on the real dinosaur.`),
      schritte: [
        s(t('Vom Modell zum echten Dino', 'De la maqueta al dinosaurio real', 'From the model to the real dinosaur'), r`$$30\mal40=1200$$`),
        s(t('In Meter', 'En metros', 'In metres'), r`$$1200\geteilt100=12$$`),
        s(t('Vom echten Kopf zum Modell', 'De la cabeza real a la maqueta', 'From the real head to the model'), r`$$120\geteilt40=3$$`),
      ] },
    { id: 'murmelbahn', niveau: 1, punkte: 4, rechner: false,
      titel: t('Ein Plan für die Murmelbahn', 'Un plano para la pista de canicas', 'A plan for the marble run'),
      aufgabe: [t(r`Juri plant eine Murmelbahn und zeichnet sie von oben. Ein Kästchen steht für $30$ cm. Die Bahn geht von $A$ nach $B$.`, r`Juri planea una pista de canicas y la dibuja vista desde arriba. Un cuadrito representa $30$ cm. La pista va de $A$ a $B$.`, r`Juri is planning a marble run and draws it from above. One square stands for $30$ cm. The run goes from $A$ to $B$.`),
        { figur: koordinaten(-1, 7, 0, 6, { achsen: false, strecken: BAHN.slice(1).map((p, i) => ({ von: BAHN[i], nach: p })), punkte: [{ p: BAHN[0], n: 'A', lage: 'o', voll: true }, { p: BAHN.at(-1), n: 'B', lage: 'r', voll: true }] }), alt: t('Karopapier mit einer Bahn. Von A geht sie 4 Kästchen nach rechts, 2 nach unten, 2 nach rechts und 2 nach unten bis B.', 'Papel cuadriculado con una pista. Desde A va 4 cuadritos a la derecha, 2 hacia abajo, 2 a la derecha y 2 hacia abajo hasta B.', 'Squared paper with a marble run. From A it goes 4 squares to the right, 2 down, 2 to the right and 2 down to B.') }],
      felder: [
        zahl(t('Wie lang wird das längste gerade Stück in echt?', '¿Cuánto medirá en la realidad el tramo recto más largo?', 'How long will the longest straight part really be?'), 120, () => 30 * Math.max(...stuecke), { einheit: 'cm', fallen: [[34, t(r`Jedes Kästchen steht für $30$ cm. Rechne mal, nicht plus.`, r`Cada cuadrito representa $30$ cm. Usa por, no más.`, r`Every square stands for $30$ cm. Use times, not plus.`), () => 30 + 4], [150, t('Zähle die Kästchenlängen, nicht die Ecken der Kästchen.', 'Cuenta los lados de los cuadritos, no las esquinas.', 'Count the sides of the squares, not the corners.'), () => 30 * (4 + 1)]] }),
        zahl(t(r`Juri hat Rohre, die $60$ cm lang sind. Wie viele braucht er für die ganze Bahn?`, r`Juri tiene tubos de $60$ cm. ¿Cuántos necesita para toda la pista?`, r`Juri has pipes that are $60$ cm long. How many does he need for the whole run?`), 5, () => stuecke.reduce((n, k) => n + (30 * k) / 60, 0), { fallen: [[10, t('Ein Rohr ist so lang wie zwei Kästchen.', 'Un tubo mide lo mismo que dos cuadritos.', 'One pipe is as long as two squares.'), () => stuecke.reduce((n, k) => n + k, 0)], [4, t('Das längste Stück braucht mehr als ein Rohr.', 'El tramo más largo necesita más de un tubo.', 'The longest part needs more than one pipe.'), () => stuecke.length]] }),
        zahl(t(r`Unten steht eine Kiste. Sie ist $90$ cm breit. Wie viele Kästchen breit zeichnet er sie?`, r`Abajo hay una caja. Mide $90$ cm de ancho. ¿De cuántos cuadritos de ancho la dibuja?`, r`At the bottom there is a box. It is $90$ cm wide. How many squares wide does he draw it?`), 3, () => alle(1, 50, (k) => 30 * k === 90)[0], { fallen: [[9, t(r`$9$ Kästchen wären $270$ cm.`, r`$9$ cuadritos serían $270$ cm.`, r`$9$ squares would be $270$ cm.`), () => 90 / 10], [60, t(r`Wie oft passt $30$ in $90$? Teile.`, r`¿Cuántas veces cabe $30$ en $90$? Divide.`, r`How many times does $30$ fit into $90$? Divide.`), () => 90 - 30]] }),
      ],
      tipp: t('Wie viele Kästchen lang ist ein Rohr auf dem Plan?', '¿Cuántos cuadritos mide un tubo en el plano?', 'How many squares long is one pipe on the plan?'),
      schritte: [
        s(t('Das längste Stück', 'El tramo más largo', 'The longest part'), t(r`Es ist $4$ Kästchen lang:`, r`Mide $4$ cuadritos:`, r`It is $4$ squares long:`), r`$$4\mal30=120$$`),
        s(t('Die Rohre', 'Los tubos', 'The pipes'), t('Ein Rohr ist auf dem Plan zwei Kästchen lang:', 'En el plano, un tubo mide dos cuadritos:', 'On the plan one pipe is two squares long:'), r`$$60\geteilt30=2$$`, t('Das lange Stück braucht zwei Rohre, die drei kurzen je eines:', 'El tramo largo necesita dos tubos y los tres cortos, uno cada uno:', 'The long part needs two pipes, the three short ones need one each:'), r`$$2+1+1+1=5$$`),
        s(t('Die Kiste', 'La caja', 'The box'), r`$$90\geteilt30=3$$`),
      ] },
    { id: 'salzkorn', niveau: 2, punkte: 4, rechner: false,
      titel: t('Ein Salzkorn unter dem Mikroskop', 'Un grano de sal en el microscopio', 'A grain of salt under the microscope'),
      aufgabe: [t(r`Lotte hat ein Mikroskop mit Bildschirm. Sie stellt $ {20:1}$ ein. Auf dem Bildschirm ist ein Salzkorn jetzt $2$ cm breit.`, r`Lotte tiene un microscopio con pantalla. Pone $ {20:1}$. En la pantalla, un grano de sal mide ahora $2$ cm de ancho.`, r`Lotte has a microscope with a screen. She sets it to $ {20:1}$. On the screen a grain of salt is now $2$ cm wide.`)],
      felder: [
        zahl(t('Wie viele Millimeter ist das Salzkorn wirklich breit?', '¿Cuántos milímetros mide de verdad el grano de sal?', 'How many millimetres wide is the grain of salt really?'), 1, () => alle(1, 50, (x) => 20 * x === 2 * 10)[0], { einheit: 'mm', fallen: [[40, t('So groß ist kein Salzkorn! Der Bildschirm zeigt es größer. Du musst teilen.', '¡Ningún grano de sal es tan grande! La pantalla lo muestra más grande. Tienes que dividir.', 'No grain of salt is that big! The screen shows it bigger. You have to divide.'), () => 2 * 20], [10, t(r`Rechne $2$ cm in Millimeter um. Teile dann durch $20$.`, r`Convierte $2$ cm a milímetros. Luego divide entre $20$.`, r`Change $2$ cm into millimetres. Then divide by $20$.`), () => 20 / 2]] }),
        zahl(t(r`Jetzt stellt Lotte $ {50:1}$ ein. Wie breit ist das Korn nun auf dem Bildschirm?`, r`Ahora Lotte pone $ {50:1}$. ¿Cuánto mide el grano en la pantalla?`, r`Now Lotte sets it to $ {50:1}$. How wide is the grain on the screen now?`), 5, () => (50 * 1) / 10, { einheit: 'cm', fallen: [[50, t('Das sind Millimeter. Gefragt sind Zentimeter.', 'Son milímetros. Se piden centímetros.', 'Those are millimetres. The question asks for centimetres.'), () => 50 * 1], [100, t('Nimm die echte Breite, nicht die vom ersten Bild.', 'Usa el ancho real, no el de la primera imagen.', 'Use the real width, not the one from the first picture.'), () => 50 * 2]] }),
        zahl(t(r`Der Bildschirm ist $20$ cm breit. Das Korn soll ihn genau ausfüllen. Wie viel zu $1$ muss sie einstellen?`, r`La pantalla mide $20$ cm de ancho. El grano debe llenarla justo. ¿Cuánto a $1$ debe poner?`, r`The screen is $20$ cm wide. The grain should fill it exactly. How much to $1$ must she set?`), 200, () => (20 * 10) / 1, { fallen: [[20, t(r`Bei $ {20:1}$ ist das Korn nur $2$ cm breit.`, r`Con $ {20:1}$ el grano mide solo $2$ cm.`, r`At $ {20:1}$ the grain is only $2$ cm wide.`), () => 20 / 1]] }),
      ],
      tipp: t('Rechne alles in Millimetern.', 'Calcula todo en milímetros.', 'Work everything out in millimetres.'),
      schritte: [
        s(t('Die echte Breite', 'El ancho real', 'The real width'), t(r`$2$ cm sind $20$ mm. Zurück in die Wirklichkeit wird geteilt:`, r`$2$ cm son $20$ mm. Para volver a la realidad se divide:`, r`$2$ cm is $20$ mm. Going back to real life means dividing:`), r`$$20\geteilt20=1$$`),
        s(t('Noch größer', 'Más grande todavía', 'Even bigger'), r`$$50\mal1=50$$`, t(r`$50$ mm sind $5$ cm.`, r`$50$ mm son $5$ cm.`, r`$50$ mm is $5$ cm.`)),
        s(t('Bildschirm voll', 'Pantalla llena', 'Full screen'), t(r`$20$ cm sind $200$ mm. Das ist $200$-mal so breit wie das Korn. Der Maßstab ist $ {200:1}$.`, r`$20$ cm son $200$ mm. Es $200$ veces el ancho del grano. La escala es $ {200:1}$.`, r`$20$ cm is $200$ mm. That is $200$ times as wide as the grain. The scale is $ {200:1}$.`)),
      ] },
    { id: 'schlittenhunde', niveau: 2, punkte: 4, rechner: false,
      titel: t('Die Karte ohne Maßstab', 'El mapa sin escala', 'The map without a scale'),
      aufgabe: [t(r`Aino fährt mit dem Hundeschlitten zu einer Hütte. Auf ihrer Karte fehlt die Ecke mit dem Maßstab. Auf einem Schild steht: noch $2$ km bis zur Hütte. Auf der Karte misst Aino dafür $8$ cm.`, r`Aino va en trineo de perros a una cabaña. A su mapa le falta la esquina con la escala. Un letrero dice: faltan $2$ km hasta la cabaña. En el mapa, Aino mide $8$ cm.`, r`Aino is driving a dog sled to a hut. The corner with the scale is missing from her map. A sign says: $2$ km to the hut. On the map Aino measures $8$ cm for this.`)],
      felder: [
        zahl(t(r`Wie viele Meter bedeutet $1$ cm auf der Karte?`, r`¿Cuántos metros significa $1$ cm en el mapa?`, r`How many metres does $1$ cm on the map mean?`), 250, () => alle(1, 1000, (m) => 8 * m === 2000)[0], { einheit: 'm', fallen: [[4, t('Rechne die Kilometer erst in Meter um. Dann teile durch die Zentimeter.', 'Primero convierte los kilómetros a metros. Luego divide entre los centímetros.', 'First change the kilometres into metres. Then divide by the centimetres.'), () => 8 / 2], [25, t(r`$2$ km sind $2000$ m, nicht $200$ m.`, r`$2$ km son $2000$ m, no $200$ m.`, r`$2$ km is $2000$ m, not $200$ m.`), () => 200 / 8]] }),
        zahl(t(r`Welche Zahl fehlt im Maßstab? $1$ zu …`, r`¿Qué número falta en la escala? $1$ a…`, r`Which number is missing in the scale? $1$ to …`), 25000, () => 250 * 100, { fallen: [[250, t('Das sind Meter. Im Maßstab steht auf beiden Seiten dieselbe Einheit, hier Zentimeter.', 'Son metros. En la escala va la misma unidad a los dos lados, aquí centímetros.', 'Those are metres. A scale uses the same unit on both sides, here centimetres.'), () => 2000 / 8], [2500, t(r`Ein Meter hat $100$ Zentimeter, nicht $10$.`, r`Un metro tiene $100$ centímetros, no $10$.`, r`A metre has $100$ centimetres, not $10$.`), () => 250 * 10]] }),
        zahl(t(r`Ein Elch steht $500$ m neben der Hütte. Wie weit ist das auf der Karte?`, r`Un alce está a $500$ m de la cabaña. ¿Cuánto es eso en el mapa?`, r`A moose is standing $500$ m from the hut. How far is that on the map?`), 2, () => alle(1, 50, (x) => 250 * x === 500)[0], { einheit: 'cm', fallen: [[250, t(r`Frag dich: Wie oft passen $250$ m in $500$ m?`, r`Pregúntate: ¿cuántas veces caben $250$ m en $500$ m?`, r`Ask yourself: how many times does $250$ m fit into $500$ m?`), () => 500 - 250]] }),
      ],
      tipp: t(r`$2$ km sind $2000$ m. Verteile sie auf $8$ Zentimeter.`, r`$2$ km son $2000$ m. Repártelos en $8$ centímetros.`, r`$2$ km is $2000$ m. Share them out over $8$ centimetres.`),
      schritte: [
        s(t('Was ein Zentimeter bedeutet', 'Qué significa un centímetro', 'What one centimetre means'), r`$$2000\geteilt8=250$$`),
        s(t('Der Maßstab', 'La escala', 'The scale'), t(r`$250$ m in Zentimetern:`, r`$250$ m en centímetros:`, r`$250$ m in centimetres:`), r`$$250\mal100=25\,000$$`, t(r`Der Maßstab ist $ {1:25\,000}$.`, r`La escala es $ {1:25\,000}$.`, r`The scale is $ {1:25\,000}$.`)),
        s(t('Der Elch', 'El alce', 'The moose'), r`$$500\geteilt250=2$$`),
      ] },
    { id: 'krone', niveau: 3, punkte: 4, rechner: false,
      titel: t('Eine Krone, dreimal so groß', 'Una corona, tres veces más grande', 'A crown, three times as big'),
      aufgabe: [t(r`Diese Krone soll im Maßstab $ {3:1}$ auf ein Plakat.`, r`Esta corona va a un cartel con la escala $ {3:1}$.`, r`This crown is going on a poster at the scale $ {3:1}$.`),
        { figur: koordinaten(0, 8, 0, 5, { achsen: false, flaechen: [{ ecken: form(KRONE, 1, 2, 1).ecken }], strecken: form(KRONE, 1, 2, 1).rand }), alt: t('Karopapier mit einer Krone. Sie ist 4 Kästchen breit und hat drei Zacken, die 3 Kästchen hoch sind.', 'Papel cuadriculado con una corona. Mide 4 cuadritos de ancho y tiene tres puntas de 3 cuadritos de alto.', 'Squared paper with a crown. It is 4 squares wide and has three points that are 3 squares high.') }],
      felder: [
        zahl(t('Wie viele Kästchen breit wird die große Krone?', '¿Cuántos cuadritos de ancho tendrá la corona grande?', 'How many squares wide will the big crown be?'), 12, () => 3 * breite(KRONE, 0), { fallen: [[7, t('Dreimal so breit heißt mal, nicht plus.', 'Tres veces más ancha es por, no más.', 'Three times as wide means times, not plus.'), () => 4 + 3]] }),
        zahl(t('Wie viele Kästchen hoch wird sie?', '¿Cuántos cuadritos de alto tendrá?', 'How many squares high will it be?'), 9, () => 3 * breite(KRONE, 1), { fallen: [[3, t('Auch die Höhe wird dreimal so groß.', 'La altura también se hace tres veces más grande.', 'The height gets three times as big too.'), () => breite(KRONE, 1)], [6, t('Dreimal so hoch heißt mal, nicht plus.', 'Tres veces más alta es por, no más.', 'Three times as high means times, not plus.'), () => 3 + 3]] }),
        zahl(t('In der kleinen Krone ist genau ein Kästchen als Edelstein gelb. Wie viele Kästchen malst du in der großen Krone gelb?', 'En la corona pequeña, un solo cuadrito es amarillo: la joya. ¿Cuántos cuadritos pintas de amarillo en la corona grande?', 'In the small crown exactly one square is yellow: the jewel. How many squares do you colour yellow in the big crown?'), 9, () => 3 * 3, { fallen: [[3, t('Der Edelstein wird dreimal so breit **und** dreimal so hoch.', 'La joya se hace tres veces más ancha **y** tres veces más alta.', 'The jewel gets three times as wide **and** three times as high.'), () => 1 * 3]] }),
      ],
      tipp: t('Zeichne den großen Edelstein auf Karopapier und zähle.', 'Dibuja la joya grande en papel cuadriculado y cuenta.', 'Draw the big jewel on squared paper and count.'),
      schritte: [
        s(t('Breite und Höhe', 'Ancho y alto', 'Width and height'), r`$$3\mal4=12$$`, r`$$3\mal3=9$$`, { figur: zwei(KRONE, 3, 6, 19, 11), alt: t('Links die kleine Krone, 4 Kästchen breit und 3 hoch. Rechts die große Krone, 12 breit und 9 hoch.', 'A la izquierda, la corona pequeña, de 4 cuadritos de ancho y 3 de alto. A la derecha, la grande, de 12 de ancho y 9 de alto.', 'On the left the small crown, 4 squares wide and 3 high. On the right the big crown, 12 wide and 9 high.') }),
        s(t('Der Edelstein', 'La joya', 'The jewel'), t(r`Aus einem Kästchen wird ein Quadrat mit $3$ Reihen zu je $3$ Kästchen:`, r`Un cuadrito se convierte en un cuadrado de $3$ filas con $3$ cuadritos cada una:`, r`One square turns into a big square with $3$ rows of $3$ squares:`), r`$$3\mal3=9$$`),
      ] },
    { id: 'krokodil-und-wal', niveau: 3, punkte: 4, rechner: false,
      titel: t('Krokodil und Blauwal auf einem Blatt', 'Un cocodrilo y una ballena en una hoja', 'A crocodile and a blue whale on one sheet'),
      aufgabe: [t(r`Ein echtes Krokodil ist $5$ m lang. Fenja malt es $50$ cm lang auf ein Plakat.`, r`Un cocodrilo real mide $5$ m. Fenja lo pinta de $50$ cm en un cartel.`, r`A real crocodile is $5$ m long. Fenja paints it $50$ cm long on a poster.`)],
      felder: [
        zahl(t(r`Der Maßstab ist $1$ zu …`, r`La escala es $1$ a…`, r`The scale is $1$ to …`), 10, () => (5 * 100) / 50, { fallen: [[100, t(r`Bei $ {1:100}$ wäre das Krokodil nur $5$ cm lang.`, r`Con $ {1:100}$ el cocodrilo mediría solo $5$ cm.`, r`At $ {1:100}$ the crocodile would only be $5$ cm long.`), () => 500 / 5], [450, t('Der Maßstab sagt, wie oft es hineinpasst. Teile.', 'La escala dice cuántas veces cabe. Divide.', 'The scale tells you how many times it fits. Divide.'), () => 500 - 50]] }),
        zahl(t(r`Ein Blauwal ist $30$ m lang. Wie viele Zentimeter lang wird er im selben Maßstab?`, r`Una ballena azul mide $30$ m. ¿Cuántos centímetros medirá con la misma escala?`, r`A blue whale is $30$ m long. How many centimetres long will it be at the same scale?`), 300, () => (30 * 100) / 10, { einheit: 'cm', fallen: [[3, t('Das sind Meter. Gefragt sind Zentimeter.', 'Son metros. Se piden centímetros.', 'Those are metres. The question asks for centimetres.'), () => 30 / 10]] }),
        wahl(t(r`Der Wal soll auf ein Blatt, das $32$ cm lang ist. Welcher Maßstab passt?`, r`La ballena debe caber en una hoja de $32$ cm de largo. ¿Qué escala sirve?`, r`The whale has to fit on a sheet that is $32$ cm long. Which scale works?`), ['$ {1:10}$', '$ {1:50}$', '$ {1:100}$'], 2, () => [10, 50, 100].findIndex((m) => 3000 / m <= 32), { warum: [t(r`Dann ist der Wal $300$ cm lang.`, r`Entonces la ballena mide $300$ cm.`, r`Then the whale is $300$ cm long.`), t(r`Dann ist der Wal $60$ cm lang. Das ist fast doppelt so lang wie das Blatt.`, r`Entonces la ballena mide $60$ cm. Es casi el doble que la hoja.`, r`Then the whale is $60$ cm long. That is almost twice as long as the sheet.`), null] }),
      ],
      tipp: t('Schreib zuerst alle Längen in Zentimetern auf.', 'Escribe primero todas las longitudes en centímetros.', 'First write down all the lengths in centimetres.'),
      schritte: [
        s(t('Der Maßstab', 'La escala', 'The scale'), t(r`$5$ m sind $500$ cm.`, r`$5$ m son $500$ cm.`, r`$5$ m is $500$ cm.`), r`$$500\geteilt50=10$$`, t(r`Der Maßstab ist $ {1:10}$.`, r`La escala es $ {1:10}$.`, r`The scale is $ {1:10}$.`)),
        s(t('Der Wal auf dem Plakat', 'La ballena en el cartel', 'The whale on the poster'), t(r`$30$ m sind $3000$ cm.`, r`$30$ m son $3000$ cm.`, r`$30$ m is $3000$ cm.`), r`$$3000\geteilt10=300$$`),
        s(t('Der Wal auf dem Blatt', 'La ballena en la hoja', 'The whale on the sheet'), r`$$3000\geteilt50=60$$`, r`$$3000\geteilt100=30$$`, t(r`Bei $ {1:100}$ ist er $30$ cm lang. Das passt.`, r`Con $ {1:100}$ mide $30$ cm. Cabe.`, r`At $ {1:100}$ it is $30$ cm long. That fits.`)),
      ] },
  ],
};
