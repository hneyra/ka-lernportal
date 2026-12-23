import { t, r, s, zahl } from '../../../helfer.mjs';

/** Volumen eines Drehkörpers aus dünnen Scheiben: q(z) ist der Radius in der Höhe z. Unabhängig von den Formeln. */
const scheiben = (q, h, n = 20000) => { let v = 0; for (let i = 0; i < n; i++) v += (Math.PI * q(((i + 0.5) * h) / n) ** 2 * h) / n; return v; };
const zylinder = (l, h) => scheiben(() => l, h), kegel = (l, h) => scheiben((z) => (l * z) / h, h), kugel = (l) => scheiben((z) => Math.sqrt(l * l - (z - l) ** 2), 2 * l);
/** Oberfläche als Zuwachs des Volumens, wenn die Kugel eine dünne Schicht bekommt */
const kugelhaut = (l) => (4 / 3) * Math.PI * (((l + 1e-4) ** 3 - (l - 1e-4) ** 3) / 2e-4);
/** Kegelmantel, abgewickelt zu einem Kreisausschnitt: Radius ist die Mantellinie, Bogen der Grundkreis */
const mantel = (l, h) => { const m = Math.hypot(l, h), w = (2 * Math.PI * l) / m; return (w * m * m) / 2; };
const boden = (l, z, ry) => [{ m: [0, z], r: l, ry, von: 180, bis: 360 }, { m: [0, z], r: l, ry, von: 0, bis: 180, stil: 'hilf' }];

export default {
  id: 'zylinder-kegel-kugel', reihe: 100, bereich: 'koerper', farbe: 'rot', vorher: ['kreisausschnitt', 'klasse-8/prismen-und-zylinder'],
  slug: t('zylinder-kegel-kugel', 'cilindro-cono-esfera', 'cylinder-cone-sphere'),
  titel: t('Zylinder, Kegel und Kugel', 'Cilindro, cono y esfera', 'Cylinder, cone and sphere'),
  kurz: t(
    'Wie viel passt hinein, und wie viel Material braucht man außen herum?',
    '¿Cuánto cabe dentro y cuánto material se necesita alrededor?',
    'How much fits inside, and how much material do you need for the outside?',
  ),
  suche: t(
    'Volumen Oberfläche Mantelfläche Mantellinie Zylinder Kegel Kugel Radius Höhe Liter zusammengesetzte Körper',
    'volumen superficie área lateral generatriz cilindro cono esfera radio altura litros cuerpos compuestos',
    'volume surface area curved surface slant height cylinder cone sphere radius height litres composite solids',
  ),
  merke: [
    { titel: t('Zylinder', 'Cilindro', 'Cylinder'), text: [
      t(r`Volumen: Grundfläche mal Höhe. Der **Mantel** $M$ ist die gekrümmte Fläche. Aufgerollt ist er ein Rechteck. Zur Oberfläche $O$ gehören auch Boden und Deckel.`, r`Volumen: área de la base por altura. El **área lateral** $M$ es la de la superficie curva. Desenrollada es un rectángulo. A la superficie total $O$ pertenecen también las dos bases.`, r`Volume: base area times height. The **curved surface** $M$ unrolls to a rectangle. The total surface area $O$ also includes the top and the bottom.`),
      { figur: { x: [-5.4, 5.4], y: [-1.2, 5.1], strecken: [{ von: [-2.4, 0], nach: [-2.4, 4] }, { von: [2.4, 0], nach: [2.4, 4], n: 'h' }, { von: [0, 4], nach: [2.4, 4], stil: 'sek' }], boegen: [...boden(2.4, 0, 0.9), { m: [0, 4], r: 2.4, ry: 0.9, von: 0, bis: 360 }], punkte: [{ p: [0, 4] }], texte: [{ p: [1.1, 4], n: 'r', lage: 'o' }] },
        alt: t('Zylinder mit Radius r am Deckel und Höhe h an der Seite.', 'Cilindro con radio r en la tapa y altura h al costado.', 'Cylinder with radius r at the top and height h at the side.') },
      r`$$V=\pi r^2\mul h$$`, r`$$M=2\pi r\mul h\qquad O=2\pi r^2+M$$`,
    ] },
    { titel: t('Kegel', 'Cono', 'Cone'), text: [
      t(r`In einen Zylinder passt der Inhalt von drei Kegeln mit gleichem $r$ und $h$. Für den Mantel brauchst du die **Mantellinie** $s$. Du findest sie mit Pythagoras.`, r`En un cilindro cabe el contenido de tres conos con los mismos $r$ y $h$. Para el área lateral necesitas la **generatriz** $s$. Se halla con Pitágoras.`, r`A cylinder holds as much as three cones with the same $r$ and $h$. For the curved surface you need the **slant height** $s$. You find it with Pythagoras.`),
      { figur: { x: [-5.4, 5.4], y: [-1.2, 5.1], strecken: [{ von: [-2.4, 0], nach: [0, 4.5] }, { von: [0, 4.5], nach: [2.4, 0], n: 's', seite: -1 }, { von: [0, 0], nach: [0, 4.5], n: 'h', stil: 'hilf', seite: -1 }, { von: [0, 0], nach: [2.4, 0], stil: 'sek' }], boegen: boden(2.4, 0, 0.9), winkel: [{ m: [0, 0], von: 0, bis: 90, recht: true }], texte: [{ p: [1.4, 0], n: 'r', lage: 'o' }] },
        alt: t('Kegel mit Radius r am Boden, Höhe h in der Mitte und Mantellinie s an der Seite. Zwischen r und h ist ein rechter Winkel.', 'Cono con radio r en la base, altura h en el centro y generatriz s al costado. Entre r y h hay un ángulo recto.', 'Cone with radius r at the base, height h in the middle and slant height s along the side. There is a right angle between r and h.') },
      r`$$V=\frac13\pi r^2\mul h$$`, r`$$s=\sqrt{r^2+h^2}\qquad M=\pi r\mul s$$`,
    ] },
    { titel: t('Kugel', 'Esfera', 'Sphere'), text: [
      t(r`Bei der Kugel reicht der Radius:`, r`En la esfera basta con el radio:`, r`For a sphere the radius is enough:`),
      r`$$V=\frac43\pi r^3\qquad O=4\pi r^2$$`,
      t(r`Eselsbrücke: Volumen hat $r^3$ (cm³), Fläche hat $r^2$ (cm²).`, r`Truco para recordarlo: el volumen lleva $r^3$ (cm³); el área, $r^2$ (cm²).`, r`Memory aid: volume has $r^3$ (cm³), area has $r^2$ (cm²).`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Eine Eiswaffel ist ein Kegel mit dem Radius $3$ cm und der Höhe $12$ cm. Sie ist ganz mit Eis gefüllt, und oben sitzt noch eine halbe Kugel Eis mit demselben Radius. Wie viel Eis ist das?`, r`Un barquillo es un cono con radio de $3$ cm y altura de $12$ cm. Está lleno de helado y encima lleva media esfera de helado con el mismo radio. ¿Cuánto helado es?`, r`An ice-cream cone has radius $3$ cm and height $12$ cm. It is completely filled with ice cream, and on top there is half a sphere of ice cream with the same radius. How much ice cream is that?`)],
    schritte: [
      s(t('Zerlegen', 'Descomponer', 'Split it up'), t('Der Körper besteht aus einem Kegel und einer halben Kugel.', 'El cuerpo se compone de un cono y media esfera.', 'The solid is made of a cone and half a sphere.')),
      s(t('Kegel', 'Cono', 'Cone'), r`$$\frac13\pi\mal3^2\mal12=36\pi$$`),
      s(t('Halbe Kugel', 'Media esfera', 'Half sphere'), r`$$\frac12\mal\frac43\pi\mal3^3=18\pi$$`),
      s(t('Zusammen', 'En total', 'Together'), r`$$36\pi+18\pi=54\pi\approx169.6$$`),
    ],
    bild: { figur: { x: [-11, 11], y: [-1, 16.4], strecken: [{ von: [-3, 12], nach: [0, 0] }, { von: [0, 0], nach: [3, 12] }, { von: [0, 12], nach: [0, 0], stil: 'hilf' }, { von: [-4.6, 12], nach: [-4.6, 0], mass: 12, einheit: 'cm', stil: 'achse' }, { von: [0, 12], nach: [3, 12], stil: 'sek' }], boegen: [{ m: [0, 12], r: 3, von: 0, bis: 180 }, ...boden(3, 12, 0.7)], texte: [{ p: [3, 12], von: [0, 12], mass: 3, einheit: 'cm', lage: 'r' }] },
      alt: t('Kegel mit der Spitze nach unten, 12 cm hoch, darauf eine Halbkugel mit dem Radius 3 cm.', 'Cono con la punta hacia abajo, de 12 cm de altura, y encima una semiesfera con radio 3 cm.', 'Cone with its point at the bottom, 12 cm high, with a hemisphere of radius 3 cm on top.') },
    antwort: t(r`Es sind etwa $169.6$ cm³ Eis.`, r`Son unos $169.6$ cm³ de helado.`, r`It is about $169.6$ cm³ of ice cream.`),
  },
  fehler: [
    { titel: t('Durchmesser eingesetzt', 'Usar el diámetro', 'Using the diameter'), text: [t(r`In allen Formeln steht der **Radius**. Mit dem Durchmesser wird das Kugelvolumen $2^3=8$-mal zu groß.`, r`En todas las fórmulas aparece el **radio**. Con el diámetro, el volumen de la esfera sale $2^3=8$ veces mayor.`, r`All the formulas use the **radius**. With the diameter, the volume of a sphere comes out $2^3=8$ times too large.`)] },
    { titel: t(r`Höhe und Mantellinie verwechselt`, r`Confundir altura y generatriz`, r`Mixing up height and slant height`), text: [t(r`Für das Volumen des Kegels brauchst du $h$, für den Mantel $s$. Immer gilt $s>h$.`, r`Para el volumen del cono necesitas $h$; para el área lateral, $s$. Siempre se cumple $s>h$.`, r`For the volume of a cone you need $h$, for the curved surface $s$. It is always true that $s>h$.`)] },
    { titel: t('Liter und Kubikzentimeter', 'Litros y centímetros cúbicos', 'Litres and cubic centimetres'), text: [t(r`Ein Liter sind $1000$ cm³, also ein Würfel mit $10$ cm Kantenlänge.`, r`Un litro son $1000$ cm³, es decir, un cubo con aristas de $10$ cm.`, r`One litre is $1000$ cm³, a cube with edges of $10$ cm.`)] },
  ],
  aufgaben: [
    { id: 'trommel', niveau: 1, punkte: 4, rechner: true,
      titel: t('Die Trommel', 'El tambor', 'The drum'),
      aufgabe: [t(r`Eine Trommel ist ein Zylinder mit $30$ cm Durchmesser und $20$ cm Höhe. Oben und unten ist sie mit einem Fell bespannt. Runde auf eine Nachkommastelle.`, r`Un tambor es un cilindro de $30$ cm de diámetro y $20$ cm de altura. Arriba y abajo lleva un parche. Redondea a un decimal.`, r`A drum is a cylinder with diameter $30$ cm and height $20$ cm. It has a skin at the top and at the bottom. Round to one decimal place.`)],
      felder: [
        zahl(t('Volumen in Litern', 'Volumen en litros', 'Volume in litres'), 14.1, () => zylinder(15, 20) / 1000, { tol: 0.06, einheit: 'l', fallen: [[56.5, t(r`Du hast den Durchmesser eingesetzt. Der Radius ist $15$ cm.`, r`Usaste el diámetro. El radio es $15$ cm.`, r`You used the diameter. The radius is $15$ cm.`), () => zylinder(30, 20) / 1000]] }),
        zahl(t('Fläche der beiden Felle zusammen', 'Área de los dos parches juntos', 'Area of both skins together'), 1413.7, () => 2 * Math.PI * 15 * 15, { tol: 0.06, einheit: 'cm²', fallen: [[706.9, t('Das ist nur ein Fell.', 'Ese es solo un parche.', 'That is only one skin.'), () => Math.PI * 225]] }),
        zahl(t('Fläche der Seitenwand', 'Área de la pared lateral', 'Area of the side wall'), 1885, () => 2 * Math.PI * 15 * 20, { tol: 0.06, einheit: 'cm²' }),
      ],
      tipp: t('Halbiere zuerst den Durchmesser. Die Seitenwand ist aufgerollt ein Rechteck: Kreisumfang mal Höhe.', 'Primero divide el diámetro por la mitad. La pared lateral desenrollada es un rectángulo: longitud de la circunferencia por altura.', 'Halve the diameter first. Unrolled, the side wall is a rectangle: circumference times height.'),
      schritte: [
        s(t('Volumen', 'Volumen', 'Volume'), r`$$V=\pi\mal15^2\mal20=4500\pi$$`, r`$$4500\pi\approx14137$$`, t(r`Das sind etwa $14.1$ Liter.`, r`Son unos $14.1$ litros.`, r`That is about $14.1$ litres.`)),
        s(t('Felle', 'Parches', 'Skins'), r`$$2\mal\pi\mal15^2=450\pi\approx1413.7$$`),
        s(t('Seitenwand', 'Pared lateral', 'Side wall'), r`$$2\pi\mal15\mal20=600\pi\approx1885.0$$`),
      ] },
    { id: 'fussball', niveau: 1, punkte: 3, rechner: true,
      titel: t('Luft im Fußball', 'Aire en el balón', 'Air in a football'),
      aufgabe: [t(r`Ein Fußball hat einen Durchmesser von $22$ cm. Runde auf ganze Zahlen.`, r`Un balón de fútbol tiene un diámetro de $22$ cm. Redondea a números enteros.`, r`A football has a diameter of $22$ cm. Round to whole numbers.`)],
      felder: [
        zahl(t('Volumen', 'Volumen', 'Volume'), 5575, () => kugel(11), { tol: 0.6, einheit: 'cm³', fallen: [[44602, t(r`Du hast den Durchmesser eingesetzt. Halbiere ihn zuerst.`, r`Usaste el diámetro. Primero divídelo por la mitad.`, r`You used the diameter. Halve it first.`), () => Math.round(kugel(22))]] }),
        zahl(t('Oberfläche', 'Superficie', 'Surface area'), 1521, () => kugelhaut(11), { tol: 0.6, einheit: 'cm²', fallen: [[380, t('Das ist die Fläche eines Kreises. Die Kugel hat viermal so viel.', 'Esa es el área de un círculo. La esfera tiene cuatro veces más.', 'That is the area of a circle. The sphere has four times as much.'), () => Math.round(Math.PI * 121)]] }),
      ],
      tipp: t(r`Der Radius ist $11$ cm.`, r`El radio es $11$ cm.`, r`The radius is $11$ cm.`),
      schritte: [
        s(t('Volumen', 'Volumen', 'Volume'), r`$$V=\frac43\pi\mal11^3\approx5575$$`),
        s(t('Oberfläche', 'Superficie', 'Surface area'), r`$$O=4\pi\mal11^2=484\pi\approx1521$$`),
      ] },
    { id: 'partyhut', niveau: 2, punkte: 4, rechner: true,
      titel: t('Der Partyhut', 'El gorro de fiesta', 'The party hat'),
      aufgabe: [t(r`Ein Partyhut aus Pappe ist ein Kegel ohne Boden. Der Radius unten ist $10$ cm, die Höhe $24$ cm.`, r`Un gorro de fiesta de cartulina es un cono sin base. El radio de abajo es $10$ cm y la altura, $24$ cm.`, r`A cardboard party hat is a cone without a base. The radius at the bottom is $10$ cm and the height is $24$ cm.`)],
      felder: [
        zahl(t(r`Mantellinie $s$`, r`Generatriz $s$`, r`Slant height $s$`), 26, (m) => m.nullstellen((x) => x * x - 10 * 10 - 24 * 24, 1, 99)[0], { einheit: 'cm', fallen: [[34, t('Seiten darf man nicht einfach addieren. Nimm Pythagoras.', 'Los lados no se suman sin más. Usa Pitágoras.', 'You cannot simply add the sides. Use Pythagoras.'), () => 10 + 24]] }),
        zahl(t('Benötigte Pappe (eine Nachkommastelle)', 'Cartulina necesaria (un decimal)', 'Cardboard needed (one decimal place)'), 816.8, () => mantel(10, 24), { tol: 0.06, einheit: 'cm²', fallen: [[754, t(r`Du hast die Höhe genommen. Für den Mantel brauchst du $s$.`, r`Usaste la altura. Para el área lateral necesitas $s$.`, r`You used the height. For the curved surface you need $s$.`), () => Math.round(Math.PI * 240)], [1131, t('Der Hut hat keinen Boden. Lass die Kreisfläche weg.', 'El gorro no tiene base. No sumes el círculo.', 'The hat has no base. Leave out the circle.'), () => Math.round(mantel(10, 24) + Math.PI * 100)]] }),
        zahl(t('Volumen in Litern (eine Nachkommastelle)', 'Volumen en litros (un decimal)', 'Volume in litres (one decimal place)'), 2.5, () => kegel(10, 24) / 1000, { tol: 0.06, einheit: 'l', fallen: [[7.5, t('Das wäre ein Zylinder. Beim Kegel ist es ein Drittel davon.', 'Eso sería un cilindro. En el cono es la tercera parte.', 'That would be a cylinder. A cone is a third of that.'), () => Math.round(zylinder(10, 24) / 100) / 10]] }),
      ],
      tipp: t(r`$r$, $h$ und $s$ bilden ein rechtwinkliges Dreieck. $s$ ist die Hypotenuse.`, r`$r$, $h$ y $s$ forman un triángulo rectángulo. $s$ es la hipotenusa.`, r`$r$, $h$ and $s$ form a right-angled triangle. $s$ is the hypotenuse.`),
      schritte: [
        s(t('Mantellinie', 'Generatriz', 'Slant height'), r`$$s=\sqrt{10^2+24^2}=\sqrt{676}=26$$`),
        s(t('Mantel', 'Área lateral', 'Curved surface'), r`$$M=\pi\mal10\mal26=260\pi$$`, r`$$260\pi\approx816.8$$`),
        s(t('Volumen', 'Volumen', 'Volume'), r`$$V=\frac13\pi\mal10^2\mal24=800\pi$$`, r`$$800\pi\approx2513$$`, t(r`Das sind etwa $2.5$ Liter.`, r`Son unos $2.5$ litros.`, r`That is about $2.5$ litres.`)),
      ] },
    { id: 'knete', niveau: 2, punkte: 4, rechner: true,
      titel: t('Kugeln aus Knete', 'Bolitas de plastilina', 'Balls of modelling clay'),
      aufgabe: [t(r`Eine Rolle Knete ist ein Zylinder mit dem Radius $5$ cm und der Höhe $12$ cm. Daraus sollen Kugeln mit dem Radius $2.5$ cm werden.`, r`Una barra de plastilina es un cilindro con radio de $5$ cm y altura de $12$ cm. Con ella se quieren hacer bolitas con radio de $2.5$ cm.`, r`A roll of modelling clay is a cylinder with radius $5$ cm and height $12$ cm. It is to be made into balls with radius $2.5$ cm.`)],
      felder: [
        zahl(t('Volumen einer Kugel (eine Nachkommastelle)', 'Volumen de una bolita (un decimal)', 'Volume of one ball (one decimal place)'), 65.4, () => kugel(2.5), { tol: 0.06, einheit: 'cm³' }),
        zahl(t('Wie viele ganze Kugeln werden es?', '¿Cuántas bolitas enteras salen?', 'How many whole balls can be made?'), 14, () => Math.floor(zylinder(5, 12) / kugel(2.5)), { fallen: [[15, t('Aufrunden geht hier nicht: Für die letzte Kugel reicht die Knete nicht.', 'Aquí no se redondea hacia arriba: la plastilina no alcanza para la última bolita.', 'You cannot round up here: there is not enough clay for the last ball.'), () => Math.ceil(zylinder(5, 12) / kugel(2.5))]] }),
        zahl(t(r`Die Kugeln sollen nur halb so großen Radius haben. Wie viel Mal so viele Kugeln werden es dann ungefähr?`, r`Las bolitas deben tener solo la mitad del radio. ¿Por cuánto se multiplica aproximadamente la cantidad de bolitas?`, r`The balls should have only half the radius. By roughly what factor does the number of balls increase?`), 8, (m) => Math.round(kugel(2.5) / kugel(1.25)), { fallen: [[2, t(r`Der Radius steht hoch $3$ in der Formel.`, r`En la fórmula, el radio está elevado a $3$.`, r`In the formula the radius is raised to the power $3$.`)], [4, t(r`Das gilt für die Oberfläche. Beim Volumen steht $r^3$.`, r`Eso vale para la superficie. En el volumen aparece $r^3$.`, r`That is true for the surface area. The volume has $r^3$.`), () => 2 * 2]] }),
      ],
      tipp: t('Beim Umformen bleibt das Volumen gleich.', 'Al cambiar la forma, el volumen no cambia.', 'When you change the shape, the volume stays the same.'),
      schritte: [
        s(t('Knete', 'Plastilina', 'Clay'), r`$$\pi\mal5^2\mal12=300\pi\approx942.5$$`),
        s(t('Eine Kugel', 'Una bolita', 'One ball'), r`$$\frac43\pi\mal2.5^3\approx65.4$$`),
        s(t('Teilen', 'Dividir', 'Divide'), r`$$\frac{942.5}{65.4}\approx14.4$$`, t(r`Es werden $14$ ganze Kugeln, ein Rest bleibt übrig.`, r`Salen $14$ bolitas enteras y sobra un resto.`, r`You get $14$ whole balls, with some clay left over.`)),
        s(t('Halber Radius', 'La mitad del radio', 'Half the radius'), t(r`Jede Kugel hat nur noch $\left(\frac12\right)^3=\frac18$ des Volumens. Es werden etwa $8$-mal so viele.`, r`Cada bolita tiene solo $\left(\frac12\right)^3=\frac18$ del volumen. Salen unas $8$ veces más.`, r`Each ball has only $\left(\frac12\right)^3=\frac18$ of the volume. You get about $8$ times as many.`)),
      ] },
    { id: 'messbecher', niveau: 2, punkte: 3, rechner: true,
      titel: t('Der Strich am Messbecher', 'La marca en la jarra medidora', 'The mark on the measuring jug'),
      aufgabe: [t(r`Ein Messbecher ist ein Zylinder mit einem Innendurchmesser von $10$ cm. Runde auf eine Nachkommastelle.`, r`Una jarra medidora es un cilindro con un diámetro interior de $10$ cm. Redondea a un decimal.`, r`A measuring jug is a cylinder with an inside diameter of $10$ cm. Round to one decimal place.`)],
      felder: [
        zahl(t(r`In welcher Höhe ist der Strich für $1$ Liter?`, r`¿A qué altura está la marca de $1$ litro?`, r`At what height is the mark for $1$ litre?`), 12.7, (m) => m.nullstellen((h) => 25 * Math.PI * h - 1000, 1, 60)[0], { tol: 0.06, einheit: 'cm', fallen: [[3.2, t('Du hast mit dem Durchmesser gerechnet.', 'Calculaste con el diámetro.', 'You calculated with the diameter.'), () => Math.round(10000 / (Math.PI * 100)) / 10]] }),
        zahl(t(r`Ein anderer Becher ist innen doppelt so breit. Wie hoch steht $1$ Liter darin?`, r`Otra jarra es por dentro el doble de ancha. ¿Hasta qué altura llega $1$ litro?`, r`Another jug is twice as wide inside. How high does $1$ litre come up in it?`), 3.2, (m) => m.nullstellen((h) => 100 * Math.PI * h - 1000, 0.5, 60)[0], { tol: 0.06, einheit: 'cm', fallen: [[6.4, t(r`Doppelter Radius heißt vierfache Grundfläche. Die Höhe ist also nur ein Viertel.`, r`El doble de radio significa cuatro veces el área de la base. Por eso la altura es solo la cuarta parte.`, r`Twice the radius means four times the base area. So the height is only a quarter.`), () => Math.round((10 * 1000) / (Math.PI * 25) / 2) / 10]] }),
      ],
      tipp: t(r`$1$ Liter sind $1000$ cm³. Setze in $V=\pi r^2\mul h$ ein und löse nach $h$ auf.`, r`$1$ litro son $1000$ cm³. Sustituye en $V=\pi r^2\mul h$ y despeja $h$.`, r`$1$ litre is $1000$ cm³. Substitute into $V=\pi r^2\mul h$ and solve for $h$.`),
      schritte: [
        s(t('Gleichung', 'Ecuación', 'Equation'), r`$$\pi\mal5^2\mul h=1000$$`, r`$$h=\frac{1000}{25\pi}\approx12.7$$`),
        s(t('Doppelt so breit', 'El doble de ancha', 'Twice as wide'), r`$$h=\frac{1000}{100\pi}\approx3.2$$`),
      ] },
    { id: 'halb-voll', niveau: 3, punkte: 5, rechner: true,
      titel: t('Halb hoch ist nicht halb voll', 'A media altura no es medio lleno', 'Half the height is not half full'),
      aufgabe: [t(r`Ein Glas hat die Form eines Kegels mit der Spitze nach unten. Es ist oben $8$ cm breit und innen $9$ cm tief. Runde auf eine Nachkommastelle.`, r`Una copa tiene la forma de un cono con la punta hacia abajo. Arriba mide $8$ cm de ancho y por dentro $9$ cm de profundidad. Redondea a un decimal.`, r`A glass has the shape of a cone with its point at the bottom. It is $8$ cm wide at the top and $9$ cm deep inside. Round to one decimal place.`),
        { figur: { x: [-9.5, 9.5], y: [-0.8, 10.4], flaechen: [{ ecken: [[0, 0], [2, 4.5], [-2, 4.5]] }], strecken: [{ von: [0, 0], nach: [4, 9] }, { von: [0, 0], nach: [-4, 9] }, { von: [-2, 4.5], nach: [2, 4.5], stil: 'sek' }, { von: [5.6, 0], nach: [5.6, 9], mass: 9, einheit: 'cm', stil: 'achse' }], boegen: [{ m: [0, 9], r: 4, ry: 0.8, von: 0, bis: 360 }] },
          alt: t('Kegelförmiges Glas mit der Spitze nach unten, 9 cm tief, gefüllt bis zur halben Höhe.', 'Copa en forma de cono con la punta hacia abajo, de 9 cm de profundidad, llena hasta la mitad de la altura.', 'Cone-shaped glass with its point at the bottom, 9 cm deep, filled to half its height.') }],
      felder: [
        zahl(t('Volumen des vollen Glases', 'Volumen de la copa llena', 'Volume of the full glass'), 150.8, () => kegel(4, 9), { tol: 0.06, einheit: 'cm³', fallen: [[603.2, t(r`$8$ cm ist der Durchmesser.`, r`$8$ cm es el diámetro.`, r`$8$ cm is the diameter.`), () => Math.round(10 * kegel(8, 9)) / 10], [452.4, t('Beim Kegel fehlt noch der Faktor ein Drittel.', 'En el cono falta todavía el factor un tercio.', 'For a cone you still need the factor one third.'), () => Math.round(10 * zylinder(4, 9)) / 10]] }),
        zahl(t('Inhalt, wenn das Glas nur bis zur halben Höhe gefüllt ist', 'Contenido cuando la copa está llena solo hasta la mitad de la altura', 'Contents when the glass is filled only to half its height'), 18.8, () => scheiben((z) => (4 * z) / 9, 4.5), { tol: 0.06, einheit: 'cm³', fallen: [[75.4, t('Auf halber Höhe ist das Glas auch nur halb so breit.', 'A media altura, la copa también tiene solo la mitad del ancho.', 'At half the height the glass is also only half as wide.'), () => Math.round(10 * kegel(4, 4.5)) / 10]] }),
        zahl(t('Welcher Prozentsatz des Glases ist dann gefüllt?', '¿Qué porcentaje de la copa está lleno entonces?', 'What percentage of the glass is filled then?'), 12.5, () => (100 * scheiben((z) => (4 * z) / 9, 4.5)) / kegel(4, 9), { tol: 0.06, prozent: true, einheit: '%' }),
      ],
      tipp: t(r`Auch die Flüssigkeit bildet einen Kegel. Ihr Radius ist $2$ cm.`, r`El líquido también forma un cono. Su radio es $2$ cm.`, r`The liquid forms a cone as well. Its radius is $2$ cm.`),
      schritte: [
        s(t('Volles Glas', 'Copa llena', 'Full glass'), r`$$\frac13\pi\mal4^2\mal9=48\pi\approx150.8$$`),
        s(t('Halbe Höhe', 'Media altura', 'Half the height'), t(r`Radius und Höhe halbieren sich beide:`, r`El radio y la altura se reducen a la mitad:`, r`Radius and height are both halved:`), r`$$\frac13\pi\mal2^2\mal4.5=6\pi\approx18.8$$`),
        s(t('Anteil', 'Parte', 'Fraction'), r`$$\frac{6\pi}{48\pi}=\frac18=0.125$$`, t(r`Das sind nur $\pz{12.5}$.`, r`Es solo el $\pz{12.5}$.`, r`That is only $\pz{12.5}$.`)),
      ] },
  ],
};
