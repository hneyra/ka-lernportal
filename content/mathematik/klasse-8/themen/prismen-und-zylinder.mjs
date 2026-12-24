import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

/** Kreisfläche und Umfang aus einem Vieleck mit sehr vielen Ecken, unabhängig von den Formeln */
const N = 200000;
const kreis = (radius) => (N * radius * radius * Math.sin((2 * Math.PI) / N)) / 2;
const umfang = (radius) => N * 2 * radius * Math.sin(Math.PI / N);
/** Flächeninhalt und Umfang eines Vielecks aus seinen Eckpunkten */
const flaeche = (e) => Math.abs(e.reduce((z, [x, y], i) => { const [u, v] = e[(i + 1) % e.length]; return z + x * v - u * y; }, 0)) / 2;
const rand = (e) => e.reduce((z, p, i) => { const q = e[(i + 1) % e.length]; return z + Math.hypot(q[0] - p[0], q[1] - p[1]); }, 0);
const WINKEL = [[0, 0], [6, 0], [6, 1], [1, 1], [1, 6], [0, 6]];

/** Zylinder von vorn: Ellipsen oben und unten, die hintere Hälfte unten gestrichelt. ry ist die halbe Höhe der Ellipse im Bild. */
const zylinder = (x, y, radius, h, ry, stil) => ({
  boegen: [{ m: [x, y + h], r: radius, ry, von: 0, bis: 360, stil }, { m: [x, y], r: radius, ry, von: 180, bis: 360, stil }, { m: [x, y], r: radius, ry, von: 0, bis: 180, stil: 'hilf' }],
  strecken: [{ von: [x - radius, y], nach: [x - radius, y + h], stil }, { von: [x + radius, y], nach: [x + radius, y + h], stil }],
});
const ellipse = (x, y, radius, ry) => ({ ecken: Array.from({ length: 48 }, (_, i) => { const w = (i * Math.PI) / 24; return [x + radius * Math.cos(w), y + ry * Math.sin(w)]; }) });
const FORM = zylinder(0, 0, 3, 6, 0.8), TONNE = zylinder(0, 0, 30, 90, 8);

export default {
  id: 'prismen-und-zylinder', reihe: 130, bereich: 'koerper', farbe: 'rot', vorher: ['kreis', 'klasse-7/trapez-und-vielecke', 'klasse-6/wuerfel-und-quader'],
  slug: t('prismen-und-zylinder', 'prismas-y-cilindros', 'prisms-and-cylinders'),
  titel: t('Prismen und Zylinder', 'Prismas y cilindros', 'Prisms and cylinders'),
  kurz: t(
    'Grundfläche mal Höhe: Volumen, Mantel, Oberfläche und Masse von Körpern, die überall gleich dick sind.',
    'Área de la base por altura: volumen, área lateral, área total y masa de cuerpos con la misma sección en toda su altura.',
    'Area of the base times height: volume, curved surface, surface area and mass of solids with the same cross-section all the way up.',
  ),
  suche: t(
    'Zylinder Prisma Volumen Oberfläche Mantelfläche Grundfläche Körperhöhe Netz Dichte Masse Liter Hohlzylinder Dose Rohr Füllhöhe umfüllen',
    'cilindro prisma volumen área total superficie área lateral base altura desarrollo densidad masa litros cilindro hueco lata tubo nivel',
    'cylinder prism volume surface area curved surface lateral area base height net density mass litres hollow cylinder tin pipe water level',
  ),
  merke: [
    { titel: t('Volumen: Grundfläche mal Höhe', 'Volumen: base por altura', 'Volume: base times height'), text: [
      t(r`Ein Stapel gleicher Bierdeckel ist überall gleich dick. Sind die Deckel rund, ist der Stapel ein **Zylinder**. Sind sie eckig, ist er ein **Prisma**. Auch ein Quader ist ein Prisma. Für alle gilt:`, r`Una pila de posavasos iguales tiene el mismo grosor en toda su altura. Si son redondos, la pila es un **cilindro**. Si tienen esquinas, es un **prisma**. Una caja rectangular también es un prisma. Para todos vale:`, r`A stack of identical drink mats is equally thick all the way up. If the mats are round, the stack is a **cylinder**. If they have corners, it is a **prism**. A cuboid is a prism too. For all of them:`),
      { figur: { x: [-5.2, 6.2], y: [-1.7, 7.6], flaechen: [ellipse(0, 0, 3, 0.8)], boegen: FORM.boegen, strecken: [...FORM.strecken, { von: [0, 6], nach: [3, 6], stil: 'achse', n: 'r', seite: -1 }, { von: [4, 0], nach: [4, 6], stil: 'achse', n: 'h' }], punkte: [{ p: [0, 6] }], texte: [{ p: [0, 0], n: 'G', lage: 'm' }] }, alt: t('Zylinder mit gefärbter Grundfläche G, Radius r auf der Deckfläche und Höhe h.', 'Cilindro con la base G coloreada, el radio r en la tapa y la altura h.', 'Cylinder with shaded base G, radius r on the top and height h.') },
      r`$$V=G\mul h$$`,
      t(r`Beim Zylinder ist die Grundfläche ein Kreis: $G=\pi\mul r^2$. Rückwärts: Die Höhe ist $h=\frac{V}{G}$.`, r`En el cilindro la base es un círculo: $G=\pi\mul r^2$. Hacia atrás: la altura es $h=\frac{V}{G}$.`, r`In a cylinder the base is a circle: $G=\pi\mul r^2$. Backwards: the height is $h=\frac{V}{G}$.`),
      t(r`Ein Prisma kann auch liegen. $G$ ist dann die Fläche, die vorn und hinten gleich aussieht. Ist sie ein Trapez oder ein Vieleck, zerlegst du sie in Rechtecke und Dreiecke.`, r`Un prisma también puede estar acostado. Entonces $G$ es la cara que se ve igual por delante y por detrás. Si es un trapecio u otro polígono, la descompones en rectángulos y triángulos.`, r`A prism can also lie on its side. Then $G$ is the face that looks the same at the front and at the back. If it is a trapezium or another polygon, split it into rectangles and triangles.`),
    ] },
    { titel: t('Mantel und Oberfläche', 'Área lateral y área total', 'Curved surface and total surface'), text: [
      t(r`Löst du das Etikett von einer Dose, liegt ein Rechteck vor dir. Es ist so hoch wie die Dose und so lang wie der Umfang $u$ des Kreises. Das ist der **Mantel** $M$.`, r`Si despegas la etiqueta de una lata, tienes un rectángulo. Mide de alto lo mismo que la lata y de largo, el contorno $u$ del círculo. Es la **superficie lateral** $M$.`, r`If you peel the label off a tin, you get a rectangle. It is as high as the tin and as long as the circumference $u$ of the circle. This is the **curved surface** $M$.`),
      { figur: { x: [-1.2, 8.2], y: [-2.5, 5.6], flaechen: [{ ecken: [[0, 0], [2 * Math.PI, 0], [2 * Math.PI, 3], [0, 3]] }], sektoren: [{ m: [2, -1], r: 1, von: 0, bis: 360, stil: 'sek' }, { m: [2, 4], r: 1, von: 0, bis: 360, stil: 'sek' }], boegen: [{ m: [2, -1], r: 1, von: 0, bis: 360 }, { m: [2, 4], r: 1, von: 0, bis: 360 }], strecken: [{ von: [0, 0], nach: [2 * Math.PI, 0] }, { von: [2 * Math.PI, 0], nach: [2 * Math.PI, 3], n: 'h' }, { von: [2 * Math.PI, 3], nach: [0, 3] }, { von: [0, 3], nach: [0, 0] }, { von: [2, 4], nach: [3, 4], stil: 'achse', n: 'r', seite: -1 }], texte: [{ p: [Math.PI, 1.5], n: 'M', lage: 'm' }, { p: [2, -1], n: 'G', lage: 'm' }, { p: [4.9, 0], n: 'u = 2 · π · r', lage: 'u' }] }, alt: t('Netz eines Zylinders: ein Rechteck M mit der Höhe h und der Länge u = 2 · π · r, darüber und darunter je ein Kreis mit dem Radius r.', 'Desarrollo de un cilindro: un rectángulo M de altura h y largo u = 2 · π · r, con un círculo de radio r arriba y otro abajo.', 'Net of a cylinder: a rectangle M with height h and length u = 2 · π · r, with a circle of radius r above and one below.') },
      r`$$M=u\mul h$$`, r`$$O=2\mul G+M$$`,
      t(r`Beides gilt auch für Prismen, dort ist $u$ der Umfang des Vielecks. Fehlt der Deckel, zählst du $G$ nur einmal.`, r`Las dos fórmulas valen también para los prismas; allí $u$ es el perímetro del polígono. Si falta la tapa, cuentas $G$ solo una vez.`, r`Both formulas work for prisms too; there $u$ is the perimeter of the polygon. If there is no lid, count $G$ only once.`),
      t(r`Geht ein rundes Loch durch den Körper, ziehst du beim Volumen das Loch ab. Bei der Oberfläche fehlen zwei Kreise, einer an jedem Ende. Dafür kommt die Innenwand dazu. Sie ist der Mantel des Lochs.`, r`Si un agujero redondo atraviesa el cuerpo, en el volumen restas el agujero. En el área total faltan dos círculos, uno en cada extremo. En cambio, se suma la pared interior. Esta es la superficie lateral del agujero.`, r`If a round hole goes right through the solid, subtract the hole from the volume. For the surface area, two circles are missing, one at each end, but the inside wall is added. It is the curved surface of the hole.`),
    ] },
    { titel: t('Liter und Masse', 'Litros y masa', 'Litres and mass'), text: [
      t(r`$1$ Liter ist $1$ dm³, also $1000$ cm³. Die **Dichte** sagt, wie viel $1$ cm³ wiegt. Masse = Dichte mal Volumen.`, r`$1$ litro es $1$ dm³, es decir, $1000$ cm³. La **densidad** dice cuánto pesa $1$ cm³. Masa = densidad por volumen.`, r`$1$ litre is $1$ dm³, which is $1000$ cm³. The **density** tells you how much $1$ cm³ weighs. Mass = density times volume.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Eine Regentonne aus Blech ist ein Zylinder mit $60$ cm Durchmesser und $90$ cm Höhe. Sie hat einen Boden, aber keinen Deckel. Wie viel Blech steckt in der Tonne? Wie viele Liter passen hinein?`, r`Un barril de chapa para la lluvia es un cilindro de $60$ cm de diámetro y $90$ cm de altura. Tiene fondo, pero no tapa. ¿Cuánta chapa tiene el barril? ¿Cuántos litros caben?`, r`A rain barrel made of sheet metal is a cylinder with a diameter of $60$ cm and a height of $90$ cm. It has a bottom but no lid. How much sheet metal is in the barrel? How many litres does it hold?`)],
    schritte: [
      s(t('Grundfläche', 'Base', 'Base'), t(r`Der Radius ist die Hälfte von $60$ cm:`, r`El radio es la mitad de $60$ cm:`, r`The radius is half of $60$ cm:`), r`$$G=\pi\mal30^2\approx2827.4$$`),
      s(t('Mantel', 'Superficie lateral', 'Curved surface'), r`$$M=2\mal\pi\mal30\mal90\approx16964.6$$`),
      s(t('Blech', 'Chapa', 'Sheet metal'), t('Mantel und nur ein Kreis, denn oben ist die Tonne offen:', 'Superficie lateral y un solo círculo, porque arriba está abierto:', 'Curved surface and only one circle, because the top is open:'), r`$$16964.6+2827.4=19792$$`, t(r`Das sind cm², also fast $2$ m².`, r`Son cm², es decir, casi $2$ m².`, r`These are cm², so almost $2$ m².`)),
      s(t('Volumen', 'Volumen', 'Volume'), r`$$V=\pi\mal30^2\mal90\approx254469$$`, t(r`Das sind cm³. Geteilt durch $1000$ ergibt das etwa $254$ Liter.`, r`Son cm³. Dividido entre $1000$ da unos $254$ litros.`, r`These are cm³. Divided by $1000$ that is about $254$ litres.`)),
    ],
    bild: { figur: { x: [-75, 75], y: [-14, 122], boegen: TONNE.boegen, strecken: [...TONNE.strecken, { von: [-30, 104], nach: [30, 104], stil: 'achse', mass: 60, einheit: 'cm', seite: -1 }, { von: [38, 0], nach: [38, 90], stil: 'achse', mass: 90, einheit: 'cm' }] }, alt: t('Zylinder mit 60 cm Durchmesser und 90 cm Höhe.', 'Cilindro de 60 cm de diámetro y 90 cm de altura.', 'Cylinder with diameter 60 cm and height 90 cm.') },
    antwort: t(r`In der Tonne stecken etwa $19792$ cm² Blech, also fast $2$ m². Hinein passen etwa $254$ Liter.`, r`El barril tiene unos $19792$ cm² de chapa, es decir, casi $2$ m². Caben unos $254$ litros.`, r`There is about $19792$ cm² of sheet metal in the barrel, almost $2$ m². It holds about $254$ litres.`),
  },
  fehler: [
    { titel: t('Durchmesser statt Radius', 'Diámetro en vez de radio', 'Diameter instead of radius'), text: [t(r`Mit dem Durchmesser in $\pi\mul r^2$ wird das Volumen viermal so groß. Halbiere zuerst.`, r`Si usas el diámetro en $\pi\mul r^2$, el volumen sale cuatro veces mayor. Primero calcula la mitad.`, r`If you use the diameter in $\pi\mul r^2$, the volume comes out four times too large. Halve it first.`)] },
    { titel: t('Zu viele oder zu wenige Kreise', 'Demasiados círculos o muy pocos', 'Too many or too few circles'), text: [t('Überlege, welche Flächen es wirklich gibt. Eine Dose hat Boden und Deckel, ein Trinkglas nur einen Boden, ein Rohr keins von beiden.', 'Piensa qué superficies existen de verdad. Una lata tiene fondo y tapa; un vaso, solo fondo; un tubo, ninguno de los dos.', 'Think about which faces are really there. A tin has a bottom and a lid, a drinking glass only a bottom, a pipe neither.')] },
    { titel: t('Einheiten gemischt', 'Mezclar unidades', 'Mixing units'), text: [t(r`Rechne alle Längen vorher in dieselbe Einheit um. $2.5$ m sind $250$ cm.`, r`Pasa antes todas las longitudes a la misma unidad. $2.5$ m son $250$ cm.`, r`Convert all lengths to the same unit first. $2.5$ m is $250$ cm.`)] },
  ],
  aufgaben: [
    { id: 'puck', niveau: 1, punkte: 3, rechner: true,
      titel: t('Wie schwer ist ein Puck?', '¿Cuánto pesa un disco de hockey?', 'How heavy is a puck?'),
      aufgabe: [t(r`Ein Puck beim Eishockey ist ein flacher Zylinder aus Gummi: $7.6$ cm Durchmesser und $2.5$ cm Höhe. $1$ cm³ Gummi wiegt $1.5$ g.`, r`El disco de hockey sobre hielo es un cilindro plano de caucho: $7.6$ cm de diámetro y $2.5$ cm de altura. $1$ cm³ de caucho pesa $1.5$ g.`, r`An ice hockey puck is a flat rubber cylinder: $7.6$ cm in diameter and $2.5$ cm high. $1$ cm³ of rubber weighs $1.5$ g.`)],
      felder: [
        zahl(t('Radius', 'Radio', 'Radius'), 3.8, () => 7.6 / 2, { einheit: 'cm' }),
        zahl(t('Volumen, auf eine Nachkommastelle gerundet', 'Volumen, redondeado a un decimal', 'Volume, to one decimal place'), 113.4, () => kreis(3.8) * 2.5, { tol: 0.06, einheit: 'cm³', fallen: [[453.6, t('Du hast mit dem Durchmesser gerechnet.', 'Calculaste con el diámetro.', 'You used the diameter.'), () => kreis(7.6) * 2.5], [59.7, t('Das ist der Mantel. Für das Volumen brauchst du die Kreisfläche.', 'Esa es el área lateral. Para el volumen necesitas el área del círculo.', 'That is the curved surface. For the volume you need the area of the circle.'), () => umfang(3.8) * 2.5]] }),
        zahl(t('Masse, auf ganze Gramm gerundet', 'Masa, redondeada a gramos enteros', 'Mass, to the nearest gram'), 170, () => kreis(3.8) * 2.5 * 1.5, { tol: 0.5, einheit: 'g', fallen: [[75.6, t('Die Dichte ist die Masse von 1 cm³. Du musst multiplizieren.', 'La densidad es la masa de 1 cm³. Hay que multiplicar.', 'The density is the mass of 1 cm³. You need to multiply.'), () => (kreis(3.8) * 2.5) / 1.5]] }),
      ],
      tipp: t('Zuerst der Radius, dann die Kreisfläche, dann mal Höhe.', 'Primero el radio, luego el área del círculo y después por la altura.', 'First the radius, then the area of the circle, then times the height.'),
      schritte: [
        s(t('Radius', 'Radio', 'Radius'), r`$$7.6\geteilt2=3.8$$`),
        s(t('Volumen', 'Volumen', 'Volume'), r`$$V=\pi\mal3.8^2\mal2.5\approx113.4$$`),
        s(t('Masse', 'Masa', 'Mass'), r`$$113.4\mal1.5\approx170$$`),
      ] },
    { id: 'etikett', niveau: 2, punkte: 4, rechner: true,
      titel: t('Ein Etikett rund ums Glas', 'Una etiqueta alrededor del frasco', 'A label around the jar'),
      aufgabe: [t(r`Ein Marmeladenglas ist ein Zylinder mit $7$ cm Durchmesser. Das Etikett aus Papier läuft einmal ganz herum und ist $6$ cm hoch. Damit es klebt, liegen die Enden $1$ cm übereinander.`, r`Un frasco de mermelada es un cilindro de $7$ cm de diámetro. La etiqueta de papel da toda la vuelta y mide $6$ cm de alto. Para poder pegarla, los extremos se superponen $1$ cm.`, r`A jam jar is a cylinder with a diameter of $7$ cm. The paper label goes all the way round and is $6$ cm high. So that it can be glued, the ends overlap by $1$ cm.`)],
      felder: [
        zahl(t('Wie lang ist das Papier? Runde auf eine Nachkommastelle.', '¿Cuánto mide de largo el papel? Redondea a un decimal.', 'How long is the paper? Round to one decimal place.'), 23, () => umfang(3.5) + 1, { tol: 0.06, einheit: 'cm', fallen: [[22, t(r`Es fehlt noch $1$ cm zum Kleben.`, r`Falta $1$ cm para pegar.`, r`The $1$ cm for gluing is missing.`), () => Math.round(umfang(3.5) * 10) / 10]] }),
        zahl(t('Wie viel Papier braucht ein Etikett? Runde auf ganze cm².', '¿Cuánto papel lleva una etiqueta? Redondea a cm² enteros.', 'How much paper does one label need? Round to the nearest cm².'), 138, () => (umfang(3.5) + 1) * 6, { tol: 0.5, einheit: 'cm²', fallen: [[230.9, t('Du hast mit der Kreisfläche gerechnet. Das Etikett ist ein Rechteck.', 'Calculaste con el área del círculo. La etiqueta es un rectángulo.', 'You used the area of the circle. The label is a rectangle.'), () => kreis(3.5) * 6]] }),
        zahl(t(r`Wie viele Etiketten kannst du höchstens aus einem Streifen Papier schneiden, der $6$ cm hoch und $1$ m lang ist?`, r`¿Cuántas etiquetas puedes cortar como máximo de una tira de papel de $6$ cm de alto y $1$ m de largo?`, r`What is the greatest number of labels you can cut from a strip of paper that is $6$ cm high and $1$ m long?`), 4, () => { let n = 0; while ((n + 1) * (umfang(3.5) + 1) <= 100) n++; return n; }, { fallen: [[5, t('Fünf sind zu lang. Hier musst du abrunden.', 'Cinco no caben. Aquí hay que redondear hacia abajo.', 'Five are too long. You have to round down here.'), () => Math.ceil(100 / (umfang(3.5) + 1))]] }),
      ],
      tipp: t('Rolle das Etikett in Gedanken ab. Welche Form hat es?', 'Desenrolla la etiqueta en tu mente. ¿Qué forma tiene?', 'Unroll the label in your mind. What shape is it?'),
      schritte: [
        s(t('Einmal herum', 'Una vuelta', 'Once around'), r`$$u=\pi\mal7\approx22.0$$`),
        s(t('Mit Rand zum Kleben', 'Con el borde para pegar', 'With the strip for gluing'), r`$$22.0+1=23.0$$`),
        s(t('Papier', 'Papel', 'Paper'), r`$$23.0\mal6=138$$`),
        s(t('Streifen', 'Tira', 'Strip'), t(r`$1$ m sind $100$ cm:`, r`$1$ m son $100$ cm:`, r`$1$ m is $100$ cm:`), r`$$100\geteilt23.0\approx4.3$$`, t(r`Es werden $4$ ganze Etiketten.`, r`Salen $4$ etiquetas enteras.`, r`That makes $4$ whole labels.`)),
      ] },
    { id: 'umfuellen', niveau: 2, punkte: 5, rechner: true,
      titel: t('Saft umfüllen', 'Pasar jugo a los vasos', 'Pouring juice'),
      aufgabe: [t(r`Eine Saftpackung ist innen $9$ cm lang, $6$ cm breit und $20$ cm hoch. Sie ist ganz voll. Mila gießt den Saft in zylinderförmige Gläser. Sie sind innen $6$ cm weit, und Mila füllt jedes $10$ cm hoch.`, r`Un cartón de jugo mide por dentro $9$ cm de largo, $6$ cm de ancho y $20$ cm de alto. Está lleno. Mila sirve el jugo en vasos cilíndricos de $6$ cm de diámetro interior y llena cada uno hasta $10$ cm de altura.`, r`A juice carton is $9$ cm long, $6$ cm wide and $20$ cm high on the inside. It is completely full. Mila pours the juice into cylindrical glasses. They are $6$ cm across on the inside, and Mila fills each one to a height of $10$ cm.`)],
      felder: [
        zahl(t('Wie viel Saft ist in der Packung?', '¿Cuánto jugo hay en el cartón?', 'How much juice is in the carton?'), 1080, () => flaeche([[0, 0], [9, 0], [9, 6], [0, 6]]) * 20, { einheit: 'cm³' }),
        zahl(t('Wie viel Saft kommt in ein Glas? Runde auf ganze cm³.', '¿Cuánto jugo va en cada vaso? Redondea a cm³ enteros.', 'How much juice goes into one glass? Round to the nearest cm³.'), 283, () => kreis(3) * 10, { tol: 0.5, einheit: 'cm³', fallen: [[1130.97, t(r`$6$ cm ist der Durchmesser. Der Radius ist $3$ cm.`, r`$6$ cm es el diámetro. El radio es $3$ cm.`, r`$6$ cm is the diameter. The radius is $3$ cm.`), () => kreis(6) * 10]] }),
        zahl(t('Wie viele Gläser werden auf diese Weise voll?', '¿Cuántos vasos se llenan de esta manera?', 'How many glasses can be filled like this?'), 3, () => { let n = 0; while ((n + 1) * kreis(3) * 10 <= 1080) n++; return n; }, { fallen: [[4, t('Für das vierte Glas reicht der Saft nicht ganz.', 'Para el cuarto vaso no alcanza del todo.', 'There is not quite enough juice for the fourth glass.'), () => Math.ceil(1080 / (kreis(3) * 10))]] }),
        zahl(t('Der Rest kommt in ein weiteres Glas. Wie hoch steht der Saft dort? Runde auf eine Nachkommastelle.', 'El resto va a otro vaso. ¿Hasta qué altura llega ahí el jugo? Redondea a un decimal.', 'The rest goes into another glass. How high is the juice in it? Round to one decimal place.'), 8.2, (m) => m.nullstellen((h) => kreis(3) * (30 + h) - 1080, 0, 20)[0], { tol: 0.06, einheit: 'cm' }),
      ],
      tipp: t('Beide Male gilt: Grundfläche mal Höhe. Die Höhe des Restes ist Volumen geteilt durch Grundfläche.', 'En los dos casos vale: área de la base por altura. La altura del resto es volumen entre área de la base.', 'Both times it is area of the base times height. The height of the rest is volume divided by area of the base.'),
      schritte: [
        s(t('Packung', 'Cartón', 'Carton'), r`$$9\mal6\mal20=1080$$`),
        s(t('Ein Glas', 'Un vaso', 'One glass'), r`$$\pi\mal3^2\mal10\approx283$$`),
        s(t('Volle Gläser', 'Vasos llenos', 'Full glasses'), r`$$1080\geteilt282.7\approx3.8$$`, t(r`Es werden $3$ Gläser voll.`, r`Se llenan $3$ vasos.`, r`$3$ glasses are filled.`)),
        s(t('Rest', 'Resto', 'The rest'), r`$$1080-3\mal282.7=231.9$$`, r`$$h=231.9\geteilt(\pi\mal3^2)\approx8.2$$`),
      ] },
    { id: 'winkelprofil', niveau: 2, punkte: 5, rechner: true,
      titel: t('Eine Schiene aus Aluminium', 'Un perfil de aluminio', 'An aluminium rail'),
      aufgabe: [t(r`Eine Schiene hat von vorn die Form eines L, wie im Bild. Sie ist überall $1$ cm dick und $2.5$ m lang. $1$ cm³ Aluminium wiegt $2.7$ g.`, r`Un perfil visto de frente tiene forma de L, como en el dibujo. Tiene un grosor de $1$ cm en todas partes y mide $2.5$ m de largo. $1$ cm³ de aluminio pesa $2.7$ g.`, r`Seen from the front, a rail has the shape of an L, as in the picture. It is $1$ cm thick everywhere and $2.5$ m long. $1$ cm³ of aluminium weighs $2.7$ g.`),
        { figur: { x: [-3.2, 9.2], y: [-1, 7], flaechen: [{ ecken: WINKEL }], strecken: [{ von: [0, 0], nach: [6, 0], mass: 6, einheit: 'cm' }, { von: [6, 0], nach: [6, 1], mass: 1, einheit: 'cm' }, { von: [6, 1], nach: [1, 1] }, { von: [1, 1], nach: [1, 6] }, { von: [1, 6], nach: [0, 6], mass: 1, einheit: 'cm' }, { von: [0, 6], nach: [0, 0], mass: 6, einheit: 'cm' }] }, alt: t('Form eines L: außen links 6 cm hoch und unten 6 cm lang, beide Schenkel 1 cm dick.', 'Forma de L: por fuera mide 6 cm de alto a la izquierda y 6 cm de largo abajo; los dos brazos tienen 1 cm de grosor.', 'L-shape: 6 cm high on the outside left and 6 cm long at the bottom, both arms 1 cm thick.') }],
      felder: [
        zahl(t('Fläche des L', 'Área de la L', 'Area of the L'), 11, () => flaeche(WINKEL), { einheit: 'cm²', fallen: [[12, t('Die Ecke gehört zu beiden Schenkeln. Zähle sie nur einmal.', 'La esquina pertenece a los dos brazos. Cuéntala una sola vez.', 'The corner belongs to both arms. Count it only once.'), () => 6 + 6]] }),
        zahl(t('Masse der ganzen Schiene in kg, auf zwei Nachkommastellen gerundet', 'Masa del perfil entero en kg, redondeada a dos decimales', 'Mass of the whole rail in kg, to two decimal places'), 7.43, () => (flaeche(WINKEL) * 250 * 2.7) / 1000, { tol: 0.006, einheit: 'kg', fallen: [[0.07, t(r`$2.5$ m sind $250$ cm.`, r`$2.5$ m son $250$ cm.`, r`$2.5$ m is $250$ cm.`), () => (11 * 2.5 * 2.7) / 1000]] }),
        zahl(t('Die Schiene wird ganz lackiert, auch an den beiden Enden. Wie viele cm² sind das?', 'El perfil se barniza por completo, también en los dos extremos. ¿Cuántos cm² son?', 'The whole rail is varnished, including both ends. How many cm² is that?'), 6022, () => rand(WINKEL) * 250 + 2 * flaeche(WINKEL), { einheit: 'cm²', fallen: [[6000, t('Es fehlen die beiden Enden.', 'Faltan los dos extremos.', 'The two ends are missing.'), () => rand(WINKEL) * 250], [6011, t('Es gibt zwei Enden, vorn und hinten.', 'Hay dos extremos, delante y detrás.', 'There are two ends, front and back.'), () => rand(WINKEL) * 250 + 11]] }),
      ],
      tipp: t('Das L ist die Grundfläche. Die Höhe des Prismas ist hier die Länge der Schiene.', 'La L es la base. La altura del prisma es aquí el largo del perfil.', 'The L is the base. Here the height of the prism is the length of the rail.'),
      schritte: [
        s(t('Grundfläche', 'Base', 'Base'), t(r`Ein Schenkel mit $6$ cm, der andere noch mit $5$ cm:`, r`Un brazo de $6$ cm y el otro, ya solo de $5$ cm:`, r`One arm is $6$ cm, the other only $5$ cm more:`), r`$$6\mal1+5\mal1=11$$`),
        s(t('Volumen und Masse', 'Volumen y masa', 'Volume and mass'), r`$$11\mal250=2750$$`, r`$$2750\mal2.7=7425$$`, t(r`$7425$ g sind etwa $7.43$ kg.`, r`$7425$ g son unos $7.43$ kg.`, r`$7425$ g is about $7.43$ kg.`)),
        s(t('Rand des L', 'Contorno de la L', 'Perimeter of the L'), r`$$6+1+5+5+1+6=24$$`),
        s(t('Lackieren', 'Barnizar', 'Varnishing'), t('Mantel und zwei Enden:', 'Superficie lateral y dos extremos:', 'Lateral surface and two ends:'), r`$$24\mal250+2\mal11=6022$$`),
      ] },
    { id: 'toepfe', niveau: 2, punkte: 3, rechner: false,
      titel: t('Breiter oder höher?', '¿Más ancho o más alto?', 'Wider or taller?'),
      aufgabe: [t(r`Ein Topf ist ein Zylinder. Du vergleichst ihn mit drei anderen zylinderförmigen Töpfen. Wievielmal so viel passt hinein?`, r`Una olla es un cilindro. La comparas con otras tres ollas cilíndricas. ¿Cuántas veces la cantidad de la primera cabe en cada una?`, r`A pot is a cylinder. You compare it with three other cylindrical pots. How many times as much do they hold?`),
        { figur: { x: [-3.2, 14.2], y: [-1.4, 5], ...[zylinder(-1, 0, 1, 2, 0.3), zylinder(3, 0, 1, 4, 0.3), zylinder(7, 0, 2, 2, 0.6), zylinder(12, 0, 2, 1, 0.6)].reduce((a, b) => ({ boegen: [...a.boegen, ...b.boegen], strecken: [...a.strecken, ...b.strecken] })), texte: [{ p: [-1, 0.9], n: 'T', lage: 'm' }, { p: [3, 1.9], n: 'A', lage: 'm' }, { p: [7, 0.9], n: 'B', lage: 'm' }, { p: [12, 0.1], n: 'C', lage: 'm' }] }, alt: t('Vier Töpfe. T ist der Topf vom Anfang. A ist gleich breit und doppelt so hoch, B doppelt so breit und gleich hoch, C doppelt so breit und halb so hoch.', 'Cuatro ollas. T es la olla inicial. A tiene el mismo ancho y el doble de altura; B, el doble de ancho y la misma altura; C, el doble de ancho y la mitad de altura.', 'Four pots. T is the original pot. A is equally wide and twice as high, B twice as wide and equally high, C twice as wide and half as high.') }],
      felder: [
        zahl(t('Topf A: gleicher Radius, doppelte Höhe', 'Olla A: mismo radio, doble altura', 'Pot A: same radius, twice the height'), 2, () => (kreis(1) * 4) / (kreis(1) * 2)),
        zahl(t('Topf B: doppelter Radius, gleiche Höhe', 'Olla B: doble radio, misma altura', 'Pot B: twice the radius, same height'), 4, () => (kreis(2) * 2) / (kreis(1) * 2), { fallen: [[2, t('Der Radius wird quadriert. Der Topf wird in zwei Richtungen breiter.', 'El radio se eleva al cuadrado. La olla se ensancha en dos direcciones.', 'The radius is squared. The pot gets wider in two directions.'), () => 2 / 1]] }),
        zahl(t('Topf C: doppelter Radius, halbe Höhe', 'Olla C: doble radio, mitad de altura', 'Pot C: twice the radius, half the height'), 2, () => (kreis(2) * 1) / (kreis(1) * 2), { fallen: [[1, t('Die halbe Höhe gleicht den doppelten Radius nicht aus, denn der Radius zählt zweimal.', 'La mitad de altura no compensa el doble de radio, porque el radio cuenta dos veces.', 'Half the height does not make up for twice the radius, because the radius counts twice.'), () => 2 * 0.5]] }),
      ],
      tipp: t(r`Setze einfache Zahlen ein, zum Beispiel $r=1$ und $h=2$, und lass $\pi$ stehen.`, r`Usa números sencillos, por ejemplo $r=1$ y $h=2$, y deja $\pi$ sin calcular.`, r`Use simple numbers, for example $r=1$ and $h=2$, and leave $\pi$ as it is.`),
      schritte: [
        s(t('Topf am Anfang', 'Olla inicial', 'Original pot'), t(r`Mit $r=1$ und $h=2$:`, r`Con $r=1$ y $h=2$:`, r`With $r=1$ and $h=2$:`), r`$$\pi\mal1^2\mal2=2\pi$$`),
        s(t('Topf A', 'Olla A', 'Pot A'), r`$$\pi\mal1^2\mal4=4\pi$$`, t(r`Das ist $2$-mal so viel.`, r`Es $2$ veces la cantidad inicial.`, r`That is $2$ times as much.`)),
        s(t('Topf B', 'Olla B', 'Pot B'), r`$$\pi\mal2^2\mal2=8\pi$$`, t(r`Das ist $4$-mal so viel.`, r`Es $4$ veces la cantidad inicial.`, r`That is $4$ times as much.`)),
        s(t('Topf C', 'Olla C', 'Pot C'), r`$$\pi\mal2^2\mal1=4\pi$$`, t(r`Wieder $2$-mal so viel.`, r`Otra vez $2$ veces la cantidad inicial.`, r`Again $2$ times as much.`)),
      ] },
    { id: 'klebeband', niveau: 3, punkte: 5, rechner: true,
      titel: t('Wie viel Klebeband ist auf der Rolle?', '¿Cuánta cinta queda en el rollo?', 'How much tape is on the roll?'),
      aufgabe: [t(r`Eine Rolle Klebeband ist $5$ cm breit. Von der Seite siehst du einen Ring: außen $10$ cm Durchmesser, innen $8$ cm. Das Band selbst ist $0.005$ cm dick.`, r`Un rollo de cinta adhesiva mide $5$ cm de ancho. De lado se ve un anillo: $10$ cm de diámetro por fuera y $8$ cm por dentro. La cinta tiene un grosor de $0.005$ cm.`, r`A roll of sticky tape is $5$ cm wide. From the side you see a ring: $10$ cm in diameter on the outside, $8$ cm on the inside. The tape itself is $0.005$ cm thick.`),
        { figur: { x: [-8.5, 8.5], y: [-7, 5.4], sektoren: [{ m: [0, 0], r: 5, innen: 4, von: 0, bis: 360 }], boegen: [{ m: [0, 0], r: 5, von: 0, bis: 360 }, { m: [0, 0], r: 4, von: 0, bis: 360 }], strecken: [{ von: [-4, 0], nach: [4, 0], stil: 'achse', mass: 8, einheit: 'cm' }, { von: [-5, -5.7], nach: [5, -5.7], stil: 'achse', mass: 10, einheit: 'cm' }, { von: [-5, 0], nach: [-5, -5.9], stil: 'hilf' }, { von: [5, 0], nach: [5, -5.9], stil: 'hilf' }] }, alt: t('Rolle von der Seite: ein gefärbter Ring mit 10 cm Durchmesser außen und 8 cm innen.', 'Rollo visto de lado: un anillo coloreado de 10 cm de diámetro por fuera y 8 cm por dentro.', 'Roll seen from the side: a shaded ring with a diameter of 10 cm on the outside and 8 cm on the inside.') }],
      felder: [
        zahl(t('Volumen des Klebebands, auf eine Nachkommastelle gerundet', 'Volumen de la cinta, redondeado a un decimal', 'Volume of the tape, to one decimal place'), 141.4, () => (kreis(5) - kreis(4)) * 5, { tol: 0.06, einheit: 'cm³', fallen: [[565.5, t('Du hast mit den Durchmessern gerechnet.', 'Calculaste con los diámetros.', 'You used the diameters.'), () => (kreis(10) - kreis(8)) * 5], [15.7, t(r`$5^2-4^2$ ist nicht $(5-4)^2$.`, r`$5^2-4^2$ no es $(5-4)^2$.`, r`$5^2-4^2$ is not $(5-4)^2$.`), () => kreis(1) * 5]] }),
        wahl(t('Du ziehst das ganze Band ab und legst es gerade hin. Was bleibt gleich?', 'Desenrollas toda la cinta y la pones recta. ¿Qué no cambia?', 'You pull off all the tape and lay it out straight. What stays the same?'), [t('das Volumen', 'el volumen', 'the volume'), t('die Oberfläche', 'el área total', 'the surface area'), t('die Form', 'la forma', 'the shape')], 0, 'begriff', { warum: [null, t('Auf der Rolle liegt das Band aufeinander. Abgerollt ist viel mehr Fläche frei.', 'En el rollo, la cinta está una vuelta sobre otra. Desenrollada queda mucha más superficie libre.', 'On the roll the layers lie on top of each other. Unrolled, much more surface is free.'), t('Aus dem Ring wird ein sehr flacher, langer Quader.', 'El anillo se convierte en un prisma rectangular muy plano y largo.', 'The ring becomes a very flat, long cuboid.')] }),
        zahl(t('Wie viele Meter Band sind auf der Rolle? Runde auf ganze Meter.', '¿Cuántos metros de cinta hay en el rollo? Redondea a metros enteros.', 'How many metres of tape are on the roll? Round to the nearest metre.'), 57, (m) => m.nullstellen((x) => 100 * x * 5 * 0.005 - (kreis(5) - kreis(4)) * 5, 0, 500)[0], { tol: 0.5, einheit: 'm', fallen: [[5654.9, t('Das sind Zentimeter.', 'Son centímetros.', 'That is in centimetres.'), () => ((kreis(5) - kreis(4)) * 5) / (5 * 0.005)]] }),
      ],
      tipp: t(r`Das gerade Band ist ein Quader: Länge mal $5$ cm mal $0.005$ cm.`, r`La cinta recta es un prisma rectangular: largo por $5$ cm por $0.005$ cm.`, r`The straight tape is a cuboid: length times $5$ cm times $0.005$ cm.`),
      schritte: [
        s(t('Ring', 'Anillo', 'Ring'), t(r`Die Radien sind $5$ cm und $4$ cm:`, r`Los radios son $5$ cm y $4$ cm:`, r`The radii are $5$ cm and $4$ cm:`), r`$$\pi\mal5^2-\pi\mal4^2=9\pi$$`),
        s(t('Volumen', 'Volumen', 'Volume'), r`$$9\pi\mal5\approx141.4$$`),
        s(t('Abrollen', 'Desenrollar', 'Unrolling'), t('Das Volumen bleibt gleich. Teile durch Breite und Dicke:', 'El volumen no cambia. Divide entre el ancho y el grosor:', 'The volume stays the same. Divide by width and thickness:'), r`$$5\mal0.005=0.025$$`, r`$$141.4\geteilt0.025=5656$$`, t(r`Das sind cm, also etwa $57$ m.`, r`Son cm, es decir, unos $57$ m.`, r`That is in cm, so about $57$ m.`)),
      ] },
  ],
};
