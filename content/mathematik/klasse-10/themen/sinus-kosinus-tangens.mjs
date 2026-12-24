import { t, r, s, zahl } from '../../../helfer.mjs';

const grad = (w) => (w * Math.PI) / 180;
/** Größe eines Winkels im Dreieck aus den drei Seiten, über den Flächeninhalt (Heron) statt über Sinus oder Kosinus eines Taschenrechners */
const winkelZu = (gegen, an1, an2) => { const p = (gegen + an1 + an2) / 2, A = Math.sqrt(p * (p - gegen) * (p - an1) * (p - an2)); return (2 * Math.atan2(4 * A, (an1 + an2) ** 2 - gegen ** 2) * 180) / Math.PI; };
/** Punkt in Entfernung l unter dem Winkel w */
const punkt = (l, w) => [l * Math.cos(grad(w)), l * Math.sin(grad(w))];

export default {
  id: 'sinus-kosinus-tangens', reihe: 60, bereich: 'trigonometrie', farbe: 'petrol', vorher: ['klasse-7/winkelsumme'],
  slug: t('sinus-kosinus-tangens', 'seno-coseno-tangente', 'sine-cosine-tangent'),
  titel: t('Sinus, Kosinus und Tangens', 'Seno, coseno y tangente', 'Sine, cosine and tangent'),
  kurz: t(
    'Ein Winkel und eine Seite genügen, um ein rechtwinkliges Dreieck ganz zu berechnen.',
    'Con un ángulo y un lado basta para calcular todo un triángulo rectángulo.',
    'One angle and one side are enough to work out a whole right-angled triangle.',
  ),
  suche: t(
    'Trigonometrie rechtwinkliges Dreieck Gegenkathete Ankathete Hypotenuse Winkel berechnen Höhe Länge Steigung sin cos tan',
    'trigonometría triángulo rectángulo cateto opuesto cateto adyacente hipotenusa calcular ángulo altura longitud pendiente sin cos tan sen',
    'trigonometry right-angled triangle opposite adjacent hypotenuse finding angles height length slope sin cos tan SOHCAHTOA',
  ),
  merke: [
    { titel: t('Die Namen der Seiten', 'Los nombres de los lados', 'Naming the sides'), text: [
      t(r`Die **Hypotenuse** liegt dem rechten Winkel gegenüber. Sie ist die längste Seite. Die beiden anderen Seiten heißen Katheten. Von $\alpha$ aus gesehen gibt es die **Gegenkathete** (gegenüber von $\alpha$) und die **Ankathete** (sie liegt an $\alpha$ an).`, r`La **hipotenusa** está enfrente del ángulo recto. Es el lado más largo. Los otros dos lados se llaman catetos. Visto desde $\alpha$, uno es el **cateto opuesto** (enfrente de $\alpha$) y el otro, el **cateto adyacente** (junto a $\alpha$).`, r`The **hypotenuse** is opposite the right angle. It is the longest side. Seen from $\alpha$, one of the other two sides is the **opposite** side (across from $\alpha$) and the other is the **adjacent** side (next to $\alpha$).`),
      { figur: { x: [-1.2, 10.6], y: [-1.1, 6.4], flaechen: [{ ecken: [[0, 0], [8, 0], [8, 5.6]] }], strecken: [
        { von: [0, 0], nach: [8, 0], n: t('Ankathete', 'cateto adyacente', 'adjacent') },
        { von: [8, 0], nach: [8, 5.6], stil: 'sek' },
        { von: [8, 5.6], nach: [0, 0], stil: 'grau' }],
        winkel: [{ m: [0, 0], von: 0, bis: 35, n: 'α', r: 46 }, { m: [8, 0], von: 90, bis: 180, recht: true }],
        texte: [{ p: [3.7, 3.1], n: t('Hypotenuse', 'hipotenusa', 'hypotenuse'), lage: 'lo' }, { p: [8, 1.9], n: t('Gegenkathete', 'cateto opuesto', 'opposite'), lage: 'l' }] },
        alt: t('Rechtwinkliges Dreieck. Der Winkel α liegt links unten, der rechte Winkel rechts unten. Unten verläuft die Ankathete, rechts die Gegenkathete, schräg die Hypotenuse.', 'Triángulo rectángulo. El ángulo α está abajo a la izquierda y el ángulo recto, abajo a la derecha. Abajo está el cateto adyacente, a la derecha el opuesto y en diagonal la hipotenusa.', 'Right-angled triangle. The angle α is at bottom left, the right angle at bottom right. The adjacent side is at the bottom, the opposite side on the right, the hypotenuse is slanted.') },
    ] },
    { titel: t('Drei Verhältnisse', 'Tres razones', 'Three ratios'), text: [
      t('In jedem rechtwinkligen Dreieck mit demselben Winkel sind diese Brüche gleich, egal wie groß das Dreieck ist:', 'En todo triángulo rectángulo con el mismo ángulo, estas fracciones son iguales, sin importar el tamaño del triángulo:', 'In every right-angled triangle with the same angle these fractions are equal, no matter how big the triangle is:'),
      t(r`$$\begin{aligned}\sin\alpha&=\frac{\text{Gegenkathete}}{\text{Hypotenuse}}\\[10pt]\cos\alpha&=\frac{\text{Ankathete}}{\text{Hypotenuse}}\\[10pt]\tan\alpha&=\frac{\text{Gegenkathete}}{\text{Ankathete}}\end{aligned}$$`, r`$$\begin{aligned}\sin\alpha&=\frac{\text{cateto opuesto}}{\text{hipotenusa}}\\[10pt]\cos\alpha&=\frac{\text{cateto adyacente}}{\text{hipotenusa}}\\[10pt]\tan\alpha&=\frac{\text{cateto opuesto}}{\text{cateto adyacente}}\end{aligned}$$`, r`$$\begin{aligned}\sin\alpha&=\frac{\text{opposite}}{\text{hypotenuse}}\\[10pt]\cos\alpha&=\frac{\text{adjacent}}{\text{hypotenuse}}\\[10pt]\tan\alpha&=\frac{\text{opposite}}{\text{adjacent}}\end{aligned}$$`),
    ] },
    { titel: t('Den Winkel suchen', 'Buscar el ángulo', 'Finding the angle'), text: [
      t(r`Kennst du zwei Seiten, bekommst du den Winkel mit der Umkehrtaste, zum Beispiel $\sin^{-1}$. Der Taschenrechner muss auf Grad stehen. Test: $\sin30°$ ist genau $0.5$.`, r`Si conoces dos lados, obtienes el ángulo con la tecla inversa, por ejemplo $\sin^{-1}$. La calculadora debe estar en grados. Prueba: $\sin30°$ es exactamente $0.5$.`, r`If you know two sides, the inverse key gives you the angle, for example $\sin^{-1}$. The calculator must be in degree mode. Test: $\sin30°$ is exactly $0.5$.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Eine Rolltreppe ist $16$ Meter lang und steigt mit $27°$ an. Welche Höhe überwindet sie, und wie viel Platz braucht sie am Boden?`, r`Una escalera mecánica mide $16$ metros y sube con un ángulo de $27°$. ¿Hasta qué altura llega y cuánto espacio ocupa en el suelo?`, r`An escalator is $16$ metres long and rises at an angle of $27°$. What height does it cover, and how much floor space does it need?`)],
    schritte: [
      s(t('Skizze und Namen', 'Dibujo y nombres', 'Sketch and names'), t(r`Die Rolltreppe ist die Hypotenuse. Die Höhe $h$ liegt dem Winkel gegenüber, die Strecke $b$ am Boden liegt an.`, r`La escalera es la hipotenusa. La altura $h$ está enfrente del ángulo y el tramo $b$ del suelo es adyacente.`, r`The escalator is the hypotenuse. The height $h$ is opposite the angle, the distance $b$ on the floor is adjacent.`)),
      s(t('Höhe mit dem Sinus', 'Altura con el seno', 'Height with the sine'), r`$$\sin27°=\frac{h}{16}$$`, r`$$h=16\mal\sin27°\approx7.26$$`),
      s(t('Boden mit dem Kosinus', 'Suelo con el coseno', 'Floor with the cosine'), r`$$\cos27°=\frac{b}{16}$$`, r`$$b=16\mal\cos27°\approx14.26$$`),
    ],
    bild: { figur: { x: [-1.5, 17], y: [-1.8, 8.6], strecken: [{ von: [0, 0], nach: punkt(16, 27), mass: 16, einheit: 'm', seite: -1 }, { von: [0, 0], nach: [punkt(16, 27)[0], 0], n: 'b', stil: 'grau' }, { von: [punkt(16, 27)[0], 0], nach: punkt(16, 27), n: 'h', stil: 'sek' }], winkel: [{ m: [0, 0], von: 0, bis: 27, mass: 27, r: 48 }, { m: [punkt(16, 27)[0], 0], von: 90, bis: 180, recht: true }] },
      alt: t('Rechtwinkliges Dreieck: schräge Seite 16 m, Winkel 27° links unten, b am Boden, h senkrecht rechts.', 'Triángulo rectángulo: lado inclinado de 16 m, ángulo de 27° abajo a la izquierda, b en el suelo y h vertical a la derecha.', 'Right-angled triangle: slanted side 16 m, angle 27° at bottom left, b along the floor, h vertical on the right.') },
    antwort: t(r`Sie überwindet etwa $7.26$ m Höhe und braucht am Boden etwa $14.26$ m.`, r`Llega a unos $7.26$ m de altura y ocupa unos $14.26$ m en el suelo.`, r`It covers a height of about $7.26$ m and needs about $14.26$ m of floor.`),
  },
  fehler: [
    { titel: t('Seiten nach ihrer Lage im Bild benennen', 'Nombrar los lados por su posición en el dibujo', 'Naming sides by their position in the picture'), text: [t(r`Die Ankathete ist nicht immer unten. Vom anderen Winkel aus gesehen tauschen Gegenkathete und Ankathete ihre Rollen.`, r`El cateto adyacente no siempre está abajo. Visto desde el otro ángulo, el opuesto y el adyacente cambian de papel.`, r`The adjacent side is not always at the bottom. Seen from the other angle, opposite and adjacent swap roles.`)] },
    { titel: t('Falsch umgestellt', 'Despejar mal', 'Rearranging wrongly'), text: [t(r`Aus $\sin40°=\frac{5}{c}$ folgt $c=\frac{5}{\sin40°}\approx7.78$ und nicht $5\mal\sin40°\approx3.21$. Kontrolle: Die Hypotenuse muss länger sein als die Kathete.`, r`De $\sin40°=\frac{5}{c}$ resulta $c=\frac{5}{\sin40°}\approx7.78$ y no $5\mal\sin40°\approx3.21$. Control: la hipotenusa debe ser más larga que el cateto.`, r`From $\sin40°=\frac{5}{c}$ you get $c=\frac{5}{\sin40°}\approx7.78$, not $5\mal\sin40°\approx3.21$. Check: the hypotenuse must be longer than the other side.`)] },
    { titel: t('Kein rechter Winkel', 'No hay ángulo recto', 'No right angle'), text: [t('Sinus, Kosinus und Tangens als Seitenverhältnis gelten nur im rechtwinkligen Dreieck. Sonst zeichnest du zuerst eine Höhe ein.', 'Seno, coseno y tangente como razones de lados solo valen en el triángulo rectángulo. Si no lo es, traza primero una altura.', 'Sine, cosine and tangent as side ratios only work in a right-angled triangle. Otherwise draw in a height first.')] },
  ],
  aufgaben: [
    { id: 'verhaeltnisse', niveau: 1, punkte: 3, rechner: false,
      titel: t('Brüche am Dreieck ablesen', 'Leer fracciones en el triángulo', 'Reading fractions from a triangle'),
      aufgabe: [t('Gib die Werte als Bruch an.', 'Da los valores como fracción.', 'Give the values as fractions.'),
        { figur: { x: [-6, 49], y: [-6, 31], strecken: [{ von: [0, 0], nach: [45, 0], mass: 45, stil: 'grau' }, { von: [0, 28], nach: [0, 0], mass: 28, stil: 'grau' }, { von: [45, 0], nach: [0, 28], mass: 53 }], winkel: [{ m: [0, 0], von: 0, bis: 90, recht: true }, { m: [45, 0], von: 180 - winkelZu(28, 45, 53), bis: 180, n: 'α', r: 48 }, { m: [0, 28], von: 270, bis: 270 + winkelZu(45, 28, 53), n: 'β', r: 30 }] },
          alt: t('Rechtwinkliges Dreieck mit den Katheten 45 (unten) und 28 (links) und der Hypotenuse 29. Der Winkel α liegt rechts unten, β liegt oben.', 'Triángulo rectángulo con catetos 45 (abajo) y 28 (izquierda) e hipotenusa 29. El ángulo α está abajo a la derecha y β está arriba.', 'Right-angled triangle with sides 45 (bottom) and 28 (left) and hypotenuse 29. The angle α is at bottom right, β is at the top.') }],
      felder: [
        zahl(r`$\cos\alpha=$`, 45 / 53, () => Math.cos(grad(winkelZu(28, 45, 53))), { tol: 0.0006, zeige: r`\frac{45}{53}`, fallen: [[28 / 53, t(r`$28$ liegt gegenüber von $\alpha$. Für den Kosinus brauchst du die Ankathete.`, r`$28$ está enfrente de $\alpha$. Para el coseno necesitas el cateto adyacente.`, r`$28$ is opposite $\alpha$. For the cosine you need the adjacent side.`), () => 28 / 53]] }),
        zahl(r`$\tan\alpha=$`, 28 / 45, () => Math.tan(grad(winkelZu(28, 45, 53))), { tol: 0.0006, zeige: r`\frac{28}{45}`, fallen: [[45 / 28, t('Gegenkathete geteilt durch Ankathete, nicht umgekehrt.', 'Cateto opuesto entre cateto adyacente, no al revés.', 'Opposite divided by adjacent, not the other way round.'), () => 45 / 28]] }),
        zahl(r`$\sin\beta=$`, 45 / 53, () => Math.sin(grad(winkelZu(45, 28, 53))), { tol: 0.0006, zeige: r`\frac{45}{53}`, fallen: [[28 / 53, t(r`Schau jetzt von $\beta$ aus. Gegenüber liegt die Seite mit $45$.`, r`Ahora mira desde $\beta$. Enfrente está el lado de $45$.`, r`Now look from $\beta$. The side opposite is the one with $45$.`), () => 28 / 53]] }),
      ],
      tipp: t(r`Lege den Finger auf den Winkel. Welche Seite berührt er nicht?`, r`Pon el dedo en el ángulo. ¿Qué lado no toca?`, r`Put your finger on the angle. Which side does it not touch?`),
      schritte: [
        s(t(r`Von $\alpha$ aus`, r`Desde $\alpha$`, r`From $\alpha$`), t(r`Ankathete $45$, Gegenkathete $28$, Hypotenuse $53$:`, r`Adyacente $45$, opuesto $28$, hipotenusa $53$:`, r`Adjacent $45$, opposite $28$, hypotenuse $53$:`), r`$$\cos\alpha=\frac{45}{53}\qquad\tan\alpha=\frac{28}{45}$$`),
        s(t(r`Von $\beta$ aus`, r`Desde $\beta$`, r`From $\beta$`), t(r`Jetzt ist $45$ die Gegenkathete:`, r`Ahora $45$ es el cateto opuesto:`, r`Now $45$ is the opposite side:`), r`$$\sin\beta=\frac{45}{53}$$`, t(r`Das ist derselbe Wert wie $\cos\alpha$. Die beiden Winkel ergänzen sich zu $90°$.`, r`Es el mismo valor que $\cos\alpha$. Los dos ángulos suman $90°$.`, r`This is the same value as $\cos\alpha$. The two angles add up to $90°$.`)),
      ] },
    { id: 'seiten-berechnen', niveau: 1, punkte: 4, rechner: true,
      titel: t('Fehlende Seiten berechnen', 'Calcular los lados que faltan', 'Finding missing sides'),
      aufgabe: [t(r`Ein Dreieck hat bei $C$ einen rechten Winkel. Die Hypotenuse $c$ ist $12$ cm lang, und es ist $\alpha=40°$. Die Seite $a$ liegt $\alpha$ gegenüber. Runde auf zwei Nachkommastellen.`, r`Un triángulo tiene un ángulo recto en $C$. La hipotenusa $c$ mide $12$ cm y $\alpha=40°$. El lado $a$ está enfrente de $\alpha$. Redondea a dos decimales.`, r`A triangle has a right angle at $C$. The hypotenuse $c$ is $12$ cm long, and $\alpha=40°$. The side $a$ is opposite $\alpha$. Round to two decimal places.`)],
      felder: [
        zahl(r`$a=$`, 7.71, () => punkt(12, 40)[1], { tol: 0.006, einheit: 'cm', fallen: [[9.19, t(r`Das ist die Ankathete. $a$ liegt $\alpha$ gegenüber: Nimm den Sinus.`, r`Ese es el cateto adyacente. $a$ está enfrente de $\alpha$: usa el seno.`, r`That is the adjacent side. $a$ is opposite $\alpha$: use the sine.`), () => punkt(12, 40)[0]], [18.67, t('Eine Kathete kann nicht länger sein als die Hypotenuse. Multipliziere, statt zu teilen.', 'Un cateto no puede ser más largo que la hipotenusa. Multiplica en vez de dividir.', 'No side can be longer than the hypotenuse. Multiply instead of dividing.'), () => 12 / Math.sin(grad(40))], [8.94, t('Dein Taschenrechner steht auf Bogenmaß (RAD). Stelle ihn auf Grad (DEG).', 'Tu calculadora está en radianes (RAD). Cámbiala a grados (DEG).', 'Your calculator is in radian mode (RAD). Switch it to degrees (DEG).'), () => 12 * Math.sin(40)]] }),
        zahl(r`$b=$`, 9.19, () => punkt(12, 40)[0], { tol: 0.006, einheit: 'cm' }),
        zahl(r`$\beta=$`, 50, () => 180 - 90 - 40, { einheit: '°' }),
      ],
      tipp: t(r`Bei $a$ sind Gegenkathete und Hypotenuse im Spiel. Welche der drei Formeln enthält beide?`, r`Para $a$ intervienen el cateto opuesto y la hipotenusa. ¿Cuál de las tres fórmulas contiene los dos?`, r`For $a$, the opposite side and the hypotenuse are involved. Which of the three formulas contains both?`),
      schritte: [
        s(r`$a$`, r`$$\sin40°=\frac{a}{12}$$`, r`$$a=12\mal\sin40°\approx7.71$$`),
        s(r`$b$`, r`$$b=12\mal\cos40°\approx9.19$$`),
        s(r`$\beta$`, r`$$\beta=90°-40°=50°$$`),
      ] },
    { id: 'winkel-berechnen', niveau: 2, punkte: 4, rechner: true,
      titel: t('Den Winkel finden', 'Hallar el ángulo', 'Finding the angle'),
      aufgabe: [t(r`In einem rechtwinkligen Dreieck sind die beiden Katheten $5$ cm und $9$ cm lang. Runde auf eine Nachkommastelle.`, r`En un triángulo rectángulo, los dos catetos miden $5$ cm y $9$ cm. Redondea a un decimal.`, r`In a right-angled triangle the two shorter sides are $5$ cm and $9$ cm long. Round to one decimal place.`)],
      felder: [
        zahl(t('Der kleinste Winkel des Dreiecks', 'El ángulo más pequeño del triángulo', 'The smallest angle of the triangle'), 29.1, () => winkelZu(5, 9, Math.hypot(5, 9)), { tol: 0.06, einheit: '°', fallen: [[60.9, t(r`Das ist der andere spitze Winkel. Der kleinste Winkel liegt der kürzesten Seite gegenüber.`, r`Ese es el otro ángulo agudo. El ángulo más pequeño está enfrente del lado más corto.`, r`That is the other acute angle. The smallest angle is opposite the shortest side.`), () => winkelZu(9, 5, Math.hypot(5, 9))], [33.7, t(r`$9$ ist nicht die Hypotenuse. Mit zwei Katheten brauchst du den Tangens.`, r`$9$ no es la hipotenusa. Con dos catetos necesitas la tangente.`, r`$9$ is not the hypotenuse. With the two shorter sides you need the tangent.`), () => (Math.asin(5 / 9) * 180) / Math.PI]] }),
        zahl(t('Länge der Hypotenuse', 'Longitud de la hipotenusa', 'Length of the hypotenuse'), 10.3, () => 9 / Math.cos(grad(winkelZu(5, 9, Math.hypot(5, 9)))), { tol: 0.06, einheit: 'cm', fallen: [[14, t('Katheten darf man nicht einfach addieren. Nimm den Satz des Pythagoras.', 'Los catetos no se suman sin más. Usa el teorema de Pitágoras.', "You cannot simply add the two sides. Use Pythagoras' theorem."), () => 5 + 9]] }),
      ],
      tipp: t('Beide Katheten kommen nur in einer der drei Formeln zusammen vor.', 'Los dos catetos aparecen juntos solo en una de las tres fórmulas.', 'Only one of the three formulas contains both shorter sides.'),
      schritte: [
        s(t('Tangens', 'Tangente', 'Tangent'), t(r`Der kleinste Winkel liegt der Seite mit $5$ cm gegenüber:`, r`El ángulo más pequeño está enfrente del lado de $5$ cm:`, r`The smallest angle is opposite the $5$ cm side:`), r`$$\tan\alpha=\frac59$$`, r`$$\alpha=\tan^{-1}\left(\frac59\right)\approx29.1°$$`),
        s(t('Hypotenuse', 'Hipotenusa', 'Hypotenuse'), r`$$c=\sqrt{5^2+9^2}=\sqrt{106}\approx10.3$$`),
      ] },
    { id: 'seilrutsche', niveau: 2, punkte: 4, rechner: true,
      titel: t('Die Seilrutsche', 'La tirolesa', 'The zip wire'),
      aufgabe: [t(r`Eine Seilrutsche ist $120$ Meter lang. Der Start liegt $18$ Meter höher als das Ziel. Nimm das Seil als gerade an und runde auf eine Nachkommastelle.`, r`Una tirolesa mide $120$ metros. La salida está $18$ metros más alta que la llegada. Supón que el cable es recto y redondea a un decimal.`, r`A zip wire is $120$ metres long. The start is $18$ metres higher than the finish. Assume that the wire is straight and round to one decimal place.`)],
      felder: [
        zahl(t('Winkel zwischen Seil und Waagerechter', 'Ángulo entre el cable y la horizontal', 'Angle between the wire and the horizontal'), 8.6, () => winkelZu(18, 120, Math.sqrt(120 ** 2 - 18 ** 2)), { tol: 0.06, einheit: '°', fallen: [[81.4, t(r`Das ist der Winkel zur Senkrechten.`, r`Ese es el ángulo con la vertical.`, r`That is the angle to the vertical.`), () => 90 - winkelZu(18, 120, Math.sqrt(120 ** 2 - 18 ** 2))]] }),
        zahl(t('Waagerechte Entfernung von Start und Ziel', 'Distancia horizontal entre salida y llegada', 'Horizontal distance between start and finish'), 118.6, () => Math.sqrt(120 ** 2 - 18 ** 2), { tol: 0.06, einheit: 'm', fallen: [[121.3, t(r`$120$ Meter ist die Hypotenuse. Die waagerechte Strecke ist kürzer.`, r`$120$ metros es la hipotenusa. El tramo horizontal es más corto.`, r`$120$ metres is the hypotenuse. The horizontal distance is shorter.`), () => Math.hypot(120, 18)]] }),
      ],
      tipp: t('Mach eine Skizze. Das Seil ist die Hypotenuse.', 'Haz un dibujo. El cable es la hipotenusa.', 'Draw a sketch. The wire is the hypotenuse.'),
      schritte: [
        s(t('Winkel', 'Ángulo', 'Angle'), t(r`Der Höhenunterschied liegt dem Winkel gegenüber:`, r`La diferencia de altura está enfrente del ángulo:`, r`The difference in height is opposite the angle:`), r`$$\sin\alpha=\frac{18}{120}=0.15$$`, r`$$\alpha=\sin^{-1}(0.15)\approx8.6°$$`),
        s(t('Entfernung', 'Distancia', 'Distance'), r`$$\sqrt{120^2-18^2}=\sqrt{14076}\approx118.6$$`),
      ] },
    { id: 'stehleiter', niveau: 3, punkte: 4, rechner: true,
      titel: t('Die Stehleiter', 'La escalera de tijera', 'The stepladder'),
      aufgabe: [t(r`Die beiden Schenkel einer Stehleiter sind je $2.5$ Meter lang. Oben bilden sie einen Winkel von $36°$. Runde auf zwei Nachkommastellen.`, r`Los dos lados de una escalera de tijera miden $2.5$ metros cada uno. Arriba forman un ángulo de $36°$. Redondea a dos decimales.`, r`The two legs of a stepladder are each $2.5$ metres long. At the top they form an angle of $36°$. Round to two decimal places.`),
        { figur: { x: [-1.5, 1.5], y: [-0.25, 2.75], strecken: [{ von: [-2.5 * Math.sin(grad(18)), 0], nach: [0, 2.5 * Math.cos(grad(18))], mass: 2.5, einheit: 'm', seite: -1 }, { von: [2.5 * Math.sin(grad(18)), 0], nach: [0, 2.5 * Math.cos(grad(18))], mass: 2.5, einheit: 'm' }, { von: [-1.3, 0], nach: [1.3, 0], stil: 'achse' }], winkel: [{ m: [0, 2.5 * Math.cos(grad(18))], von: 252, bis: 288, mass: 36, r: 46 }] },
          alt: t('Gleichschenkliges Dreieck auf dem Boden: zwei Schenkel mit je 2,5 m, oben der Winkel 36°.', 'Triángulo isósceles sobre el suelo: dos lados de 2,5 m y arriba un ángulo de 36°.', 'Isosceles triangle on the floor: two legs of 2.5 m each, with an angle of 36° at the top.') }],
      felder: [
        zahl(t('Abstand der Füße am Boden', 'Distancia entre los pies en el suelo', 'Distance between the feet on the floor'), 1.55, () => Math.hypot(punkt(2.5, 0)[0] - punkt(2.5, 36)[0], punkt(2.5, 36)[1]), { tol: 0.006, einheit: 'm', fallen: [[0.77, t('Das ist nur die Hälfte. Die Höhe teilt den Abstand in zwei gleiche Teile.', 'Eso es solo la mitad. La altura divide la distancia en dos partes iguales.', 'That is only half of it. The height divides the distance into two equal parts.'), () => 2.5 * Math.sin(grad(18))], [1.47, t('Das ganze Dreieck hat keinen rechten Winkel. Teile es zuerst durch die Höhe.', 'El triángulo completo no tiene ángulo recto. Divídelo primero con la altura.', 'The whole triangle has no right angle. First split it with the height.'), () => 2.5 * Math.sin(grad(36))]] }),
        zahl(t('Höhe der Leiter', 'Altura de la escalera', 'Height of the ladder'), 2.38, () => Math.sqrt(2.5 ** 2 - (Math.hypot(punkt(2.5, 0)[0] - punkt(2.5, 36)[0], punkt(2.5, 36)[1]) / 2) ** 2), { tol: 0.006, einheit: 'm', fallen: [[2.02, t(r`Du hast $36°$ genommen. In der halben Figur ist der Winkel nur $18°$.`, r`Usaste $36°$. En la mitad de la figura el ángulo es solo $18°$.`, r`You used $36°$. In half of the figure the angle is only $18°$.`), () => 2.5 * Math.cos(grad(36))]] }),
      ],
      tipp: t('Zeichne die Höhe ein. Sie halbiert den Winkel und den Abstand am Boden.', 'Traza la altura. Divide por la mitad el ángulo y la distancia en el suelo.', 'Draw in the height. It halves the angle and the distance on the floor.'),
      schritte: [
        s(t('Rechtwinkliges Dreieck finden', 'Encontrar un triángulo rectángulo', 'Find a right-angled triangle'), t(r`Die Höhe teilt die Figur in zwei gleiche Dreiecke. Oben bleibt ein Winkel von $18°$.`, r`La altura divide la figura en dos triángulos iguales. Arriba queda un ángulo de $18°$.`, r`The height splits the figure into two equal triangles. At the top an angle of $18°$ remains.`)),
        s(t('Abstand der Füße', 'Distancia entre los pies', 'Distance between the feet'), r`$$2\mal2.5\mal\sin18°\approx1.55$$`),
        s(t('Höhe', 'Altura', 'Height'), r`$$2.5\mal\cos18°\approx2.38$$`),
      ] },
    { id: 'kanal', niveau: 3, punkte: 5, rechner: true,
      titel: t('Wie breit ist der Kanal?', '¿Qué ancho tiene el canal?', 'How wide is the canal?'),
      aufgabe: [t(r`Aus einem Fenster in $9$ Metern Höhe siehst du auf einen Kanal. Zum nahen Ufer blickst du unter $48°$ nach unten, zum fernen Ufer unter $22°$ (jeweils von der Waagerechten aus gemessen).`, r`Desde una ventana a $9$ metros de altura miras un canal. Hacia la orilla cercana miras con un ángulo de $48°$ hacia abajo, y hacia la orilla lejana, de $22°$ (medidos desde la horizontal).`, r`From a window $9$ metres up you look at a canal. You look down at the near bank at an angle of $48°$ and at the far bank at $22°$ (both measured from the horizontal).`),
        { figur: { x: [-2.5, 24.5], y: [-2.5, 10.5], flaechen: [{ ecken: [[9 / Math.tan(grad(48)), 0], [9 / Math.tan(grad(22)), 0], [9 / Math.tan(grad(22)), -1], [9 / Math.tan(grad(48)), -1]] }], strecken: [{ von: [0, 9], nach: [0, 0], mass: 9, einheit: 'm', stil: 'achse' }, { von: [-1, 0], nach: [24, 0], stil: 'achse' }, { von: [0, 9], nach: [13, 9], stil: 'hilf' }, { von: [0, 9], nach: [9 / Math.tan(grad(48)), 0] }, { von: [0, 9], nach: [9 / Math.tan(grad(22)), 0], stil: 'sek' }], winkel: [{ m: [0, 9], von: 312, bis: 360, mass: 48, r: 66, bei: 324 }, { m: [0, 9], von: 338, bis: 360, mass: 22, r: 112 }], texte: [{ p: [15.2, -1.9], n: t('Kanal', 'canal', 'canal'), lage: 'm' }] },
          alt: t('Links ein Fenster in 9 m Höhe. Zwei Sehstrahlen gehen nach rechts unten: der steile mit 48° zum nahen Ufer, der flache mit 22° zum fernen Ufer. Zwischen den Ufern liegt der Kanal.', 'A la izquierda, una ventana a 9 m de altura. Dos líneas de visión bajan hacia la derecha: la inclinada, con 48°, a la orilla cercana, y la más plana, con 22°, a la lejana. Entre las orillas está el canal.', 'On the left a window at a height of 9 m. Two lines of sight go down to the right: the steep one at 48° to the near bank, the flat one at 22° to the far bank. The canal lies between the banks.') }],
      felder: [
        zahl(t('Entfernung vom Haus zum nahen Ufer (zwei Nachkommastellen)', 'Distancia de la casa a la orilla cercana (dos decimales)', 'Distance from the house to the near bank (two decimal places)'), 8.1, () => (9 * Math.sin(grad(42))) / Math.sin(grad(48)), { tol: 0.006, einheit: 'm', fallen: [[9.9955, t(r`Der Winkel liegt auch unten am Ufer. Dort ist $9$ m die **Gegen**kathete.`, r`El ángulo aparece también abajo, en la orilla. Ahí $9$ m es el cateto **opuesto**.`, r`The angle also appears down at the bank. There $9$ m is the **opposite** side.`), () => 9 * Math.tan(grad(48))]] }),
        zahl(t('Breite des Kanals (zwei Nachkommastellen)', 'Ancho del canal (dos decimales)', 'Width of the canal (two decimal places)'), 14.17, () => (9 * Math.sin(grad(68))) / Math.sin(grad(22)) - (9 * Math.sin(grad(42))) / Math.sin(grad(48)), { tol: 0.012, einheit: 'm', fallen: [[22.28, t('Das ist die Entfernung bis zum fernen Ufer. Ziehe das Stück bis zum nahen Ufer ab.', 'Esa es la distancia hasta la orilla lejana. Resta el tramo hasta la orilla cercana.', 'That is the distance to the far bank. Subtract the part up to the near bank.'), () => 9 / Math.tan(grad(22))], [18.45, t(r`Du darfst die Winkel nicht voneinander abziehen und dann rechnen. Berechne beide Entfernungen einzeln.`, r`No puedes restar los ángulos y calcular después. Calcula las dos distancias por separado.`, r`You cannot subtract the angles first and then calculate. Work out the two distances separately.`), () => 9 / Math.tan(grad(26))]] }),
      ],
      tipp: t(r`Der Blickwinkel nach unten kommt am Ufer noch einmal vor, zwischen Boden und Sehstrahl. So entstehen zwei rechtwinklige Dreiecke mit der Höhe $9$ m.`, r`El ángulo de visión hacia abajo aparece otra vez en la orilla, entre el suelo y la línea de visión. Así hay dos triángulos rectángulos con altura $9$ m.`, r`The viewing angle appears again at the bank, between the ground and the line of sight. So you have two right-angled triangles with height $9$ m.`),
      schritte: [
        s(t('Nahes Ufer', 'Orilla cercana', 'Near bank'), r`$$\tan48°=\frac{9}{x}$$`, r`$$x=\frac{9}{\tan48°}\approx8.10$$`),
        s(t('Fernes Ufer', 'Orilla lejana', 'Far bank'), r`$$y=\frac{9}{\tan22°}\approx22.28$$`),
        s(t('Breite', 'Ancho', 'Width'), t('Mit den ungerundeten Werten:', 'Con los valores sin redondear:', 'With the unrounded values:'), r`$$\frac{9}{\tan22°}-\frac{9}{\tan48°}\approx14.17$$`),
      ] },
  ],
};
