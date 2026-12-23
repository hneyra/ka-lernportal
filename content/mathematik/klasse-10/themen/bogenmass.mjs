import { t, r, s, zahl, menge, wahl } from '../../../helfer.mjs';

const nur = (l) => (l.filter(Boolean).length === 1 ? l.indexOf(true) : -1);
const grad = (w) => (w * Math.PI) / 180;
const auf = (w, l = 1) => [l * Math.cos(grad(w)), l * Math.sin(grad(w))];
/** Punkt nach vielen kleinen Drehungen um je 1°, ohne Sinus des großen Winkels */
const drehen = (w, l = 1) => { let [x, y] = [l, 0]; const c = Math.cos(grad(1)), d = Math.sin(grad(1)); for (let i = 0; i < w; i++) [x, y] = [x * c - y * d, x * d + y * c]; return [x, y]; };
/** Einheitskreis mit Achsen als Grundlage aller Bilder */
const kreis = (mehr) => ({ figur: { x: [-1.45, 1.45], y: [-1.25, 1.25], ...mehr,
  strecken: [{ von: [-1.35, 0], nach: [1.35, 0], stil: 'achse' }, { von: [0, -1.2], nach: [0, 1.2], stil: 'achse' }, ...(mehr.strecken ?? [])],
  boegen: [{ m: [0, 0], r: 1, von: 0, bis: 360, stil: 'grau' }, ...(mehr.boegen ?? [])] } });

export default {
  id: 'bogenmass', reihe: 70, bereich: 'trigonometrie', farbe: 'violett', vorher: ['sinus-kosinus-tangens'],
  slug: t('bogenmass', 'radianes', 'radians'),
  titel: t('Einheitskreis und Bogenmaß', 'Circunferencia unitaria y radianes', 'Unit circle and radians'),
  kurz: t(
    'Winkel als Länge messen und Sinus und Kosinus auch für Winkel über 90° bestimmen.',
    'Medir ángulos como longitudes y hallar el seno y el coseno también de ángulos de más de 90°.',
    'Measuring angles as lengths and finding sine and cosine for angles above 90° as well.',
  ),
  suche: t(
    'Bogenmaß Gradmaß Pi Radiant Einheitskreis Quadrant Vorzeichen Sinus Kosinus große Winkel volle Umdrehung RAD DEG',
    'radianes grados pi circunferencia unitaria cuadrante signo seno coseno ángulos grandes vuelta completa RAD DEG',
    'radians degrees pi unit circle quadrant sign sine cosine large angles full turn RAD DEG',
  ),
  merke: [
    { titel: t('Der Einheitskreis', 'La circunferencia unitaria', 'The unit circle'), text: [
      t(r`Der Einheitskreis hat den Radius $1$. Du startest rechts und drehst gegen den Uhrzeigersinn um $\alpha$. Der Punkt $P$, bei dem du ankommst, hat die Koordinaten $\cos\alpha$ (nach rechts) und $\sin\alpha$ (nach oben).`, r`La circunferencia unitaria tiene radio $1$. Empiezas a la derecha y giras $\alpha$ en sentido contrario a las agujas del reloj. El punto $P$ al que llegas tiene las coordenadas $\cos\alpha$ (hacia la derecha) y $\sin\alpha$ (hacia arriba).`, r`The unit circle has radius $1$. You start on the right and turn anticlockwise through $\alpha$. The point $P$ where you arrive has the coordinates $\cos\alpha$ (to the right) and $\sin\alpha$ (upwards).`),
      { ...kreis({ boegen: [{ m: [0, 0], r: 1, von: 0, bis: 50, n: 'x' }], strecken: [{ von: [0, 0], nach: auf(50), n: '1', seite: -1 }, { von: [auf(50)[0], 0], nach: auf(50), stil: 'sek' }], winkel: [{ m: [0, 0], von: 0, bis: 50, n: 'α', r: 24 }], punkte: [{ p: auf(50), n: 'P', lage: 'ro' }], texte: [{ p: [auf(50)[0] / 2, 0], n: 'cos α', lage: 'u' }, { p: [0.81, 0.17], n: 'sin α', lage: 'm' }] }),
        alt: t('Einheitskreis mit einem Punkt P rechts oben beim Winkel α. Die Höhe von P ist sin α, der Abstand nach rechts ist cos α. Der Bogen vom Start bis P heißt x.', 'Circunferencia unitaria con un punto P arriba a la derecha en el ángulo α. La altura de P es sen α y la distancia hacia la derecha es cos α. El arco desde el inicio hasta P se llama x.', 'Unit circle with a point P at top right at the angle α. The height of P is sin α, the distance to the right is cos α. The arc from the start to P is called x.') },
    ] },
    { titel: t('Grad und Bogenmaß', 'Grados y radianes', 'Degrees and radians'), text: [
      t(r`Das **Bogenmaß** $x$ ist die Länge des Bogens auf dem Einheitskreis. Der halbe Kreis ist $\pi$ lang. Also gehört $180°$ zu $\pi$.`, r`La medida en **radianes** $x$ es la longitud del arco en la circunferencia unitaria. Media circunferencia mide $\pi$. Por eso $180°$ corresponde a $\pi$.`, r`The angle in **radians** $x$ is the length of the arc on the unit circle. Half the circle has length $\pi$. So $180°$ corresponds to $\pi$.`),
      r`$$x=\alpha\mal\frac{\pi}{180°}$$`, r`$$\alpha=x\mal\frac{180°}{\pi}$$`,
      { tabelle: [[t('Grad', 'Grados', 'Degrees'), '$30°$', '$45°$', '$60°$', '$90°$'], [t('Bogenmaß', 'Radianes', 'Radians'), r`$\frac{\pi}{6}$`, r`$\frac{\pi}{4}$`, r`$\frac{\pi}{3}$`, r`$\frac{\pi}{2}$`]] },
    ] },
    { titel: t('Große Winkel', 'Ángulos grandes', 'Large angles'), text: [
      t(r`Nach $360°$ bist du wieder am Start. Volle Umdrehungen darfst du also abziehen. Danach hilft die Symmetrie des Kreises:`, r`Después de $360°$ estás otra vez en el inicio. Por eso puedes restar vueltas completas. Luego ayuda la simetría de la circunferencia:`, r`After $360°$ you are back at the start. So you may subtract full turns. After that, the symmetry of the circle helps:`),
      r`$$\sin(180°-\alpha)=\sin\alpha$$`, r`$$\cos(360°-\alpha)=\cos\alpha$$`,
      t(r`Oberhalb der waagerechten Achse ist der Sinus positiv, rechts von der senkrechten Achse der Kosinus.`, r`Por encima del eje horizontal, el seno es positivo; a la derecha del eje vertical, lo es el coseno.`, r`Above the horizontal axis the sine is positive; to the right of the vertical axis the cosine is positive.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Bestimme $\sin500°$ mithilfe eines Winkels zwischen $0°$ und $90°$. Gib auch das Bogenmaß des Winkels an, bei dem du nach den vollen Umdrehungen stehst.`, r`Halla $\sin500°$ con ayuda de un ángulo entre $0°$ y $90°$. Da también en radianes el ángulo en el que quedas después de las vueltas completas.`, r`Find $\sin500°$ with the help of an angle between $0°$ and $90°$. Also give, in radians, the angle you are at after the full turns.`)],
    schritte: [
      s(t('Volle Umdrehungen abziehen', 'Restar vueltas completas', 'Subtract full turns'), r`$$500°-360°=140°$$`),
      s(t('Symmetrie nutzen', 'Usar la simetría', 'Use the symmetry'), t(r`$140°$ liegt links oben. Auf derselben Höhe liegt rechts der Punkt zu $180°-140°=40°$.`, r`$140°$ está arriba a la izquierda. A la misma altura, a la derecha, está el punto de $180°-140°=40°$.`, r`$140°$ is at top left. At the same height on the right is the point for $180°-140°=40°$.`), r`$$\sin500°=\sin140°=\sin40°\approx0.643$$`),
      s(t('Bogenmaß', 'Radianes', 'Radians'), r`$$140\mal\frac{\pi}{180}=\frac{7\pi}{9}\approx2.44$$`),
    ],
    bild: { ...kreis({ strecken: [{ von: [0, 0], nach: auf(140) }, { von: [0, 0], nach: auf(40), stil: 'sek' }, { von: auf(140), nach: auf(40), stil: 'hilf' }], winkel: [{ m: [0, 0], von: 0, bis: 140, mass: 140, r: 24, bei: 54 }, { m: [0, 0], von: 0, bis: 40, mass: 40, r: 56 }], punkte: [{ p: auf(140) }, { p: auf(40) }] }),
      alt: t('Einheitskreis mit zwei Punkten auf gleicher Höhe: links oben bei 140°, rechts oben bei 40°.', 'Circunferencia unitaria con dos puntos a la misma altura: arriba a la izquierda en 140° y arriba a la derecha en 40°.', 'Unit circle with two points at the same height: top left at 140°, top right at 40°.') },
    antwort: t(r`$\sin500°=\sin40°\approx0.643$. Der Winkel $140°$ ist im Bogenmaß $\frac{7\pi}{9}$.`, r`$\sin500°=\sin40°\approx0.643$. El ángulo $140°$ en radianes es $\frac{7\pi}{9}$.`, r`$\sin500°=\sin40°\approx0.643$. The angle $140°$ is $\frac{7\pi}{9}$ in radians.`),
  },
  fehler: [
    { titel: t('Taschenrechner im falschen Modus', 'Calculadora en el modo equivocado', 'Calculator in the wrong mode'), text: [t(r`$\sin90°=1$. Zeigt dein Taschenrechner $0.894$, rechnet er im Bogenmaß. Steht ein Gradzeichen da, brauchst du DEG. Steht nur eine Zahl oder $\pi$ da, brauchst du RAD.`, r`$\sin90°=1$. Si tu calculadora muestra $0.894$, está calculando en radianes. Si aparece el signo de grado, necesitas DEG. Si solo hay un número o $\pi$, necesitas RAD.`, r`$\sin90°=1$. If your calculator shows $0.894$, it is working in radians. If there is a degree sign, you need DEG. If there is only a number or $\pi$, you need RAD.`)] },
    { titel: t('Sinus und Kosinus gleich behandeln', 'Tratar igual el seno y el coseno', 'Treating sine and cosine alike'), text: [t(r`$180°-\alpha$ hat denselben **Sinus**, aber der Kosinus wechselt das Vorzeichen: $\cos140°=-\cos40°$.`, r`$180°-\alpha$ tiene el mismo **seno**, pero el coseno cambia de signo: $\cos140°=-\cos40°$.`, r`$180°-\alpha$ has the same **sine**, but the cosine changes sign: $\cos140°=-\cos40°$.`)] },
    { titel: t('Nur eine Lösung angeben', 'Dar solo una solución', 'Giving only one solution'), text: [t(r`Der Taschenrechner nennt zu $\sin\alpha=0.5$ nur $30°$. Zwischen $0°$ und $360°$ passt auch $150°$.`, r`Para $\sin\alpha=0.5$, la calculadora solo da $30°$. Entre $0°$ y $360°$ también sirve $150°$.`, r`For $\sin\alpha=0.5$ the calculator only gives $30°$. Between $0°$ and $360°$, $150°$ works as well.`)] },
  ],
  aufgaben: [
    { id: 'umrechnen', niveau: 1, punkte: 3, rechner: true,
      titel: t('Hin und her umrechnen', 'Convertir en los dos sentidos', 'Converting both ways'),
      aufgabe: [t('Rechne zwischen Grad und Bogenmaß um.', 'Convierte entre grados y radianes.', 'Convert between degrees and radians.')],
      felder: [
        zahl(t(r`$72°$ sind im Bogenmaß $k\mul\pi$ mit $k=$`, r`$72°$ son $k\mul\pi$ radianes, con $k=$`, r`$72°$ is $k\mul\pi$ radians with $k=$`), 0.4, () => 72 / 180, { zeige: r`\frac25`, fallen: [[0.2, t(r`Teile durch $180$, nicht durch $360$. Der halbe Kreis ist $\pi$.`, r`Divide entre $180$, no entre $360$. Media circunferencia es $\pi$.`, r`Divide by $180$, not by $360$. Half the circle is $\pi$.`), () => 72 / 360]] }),
        zahl(t(r`Das Bogenmaß $\frac{5\pi}{6}$ in Grad`, r`$\frac{5\pi}{6}$ radianes en grados`, r`$\frac{5\pi}{6}$ radians in degrees`), 150, () => (5 / 6) * 180, { einheit: '°', fallen: [[300, t(r`$\pi$ gehört zu $180°$, nicht zu $360°$.`, r`$\pi$ corresponde a $180°$, no a $360°$.`, r`$\pi$ corresponds to $180°$, not to $360°$.`), () => (5 / 6) * 360]] }),
        zahl(t(r`Das Bogenmaß $2.5$ in Grad (eine Nachkommastelle)`, r`$2.5$ radianes en grados (un decimal)`, r`$2.5$ radians in degrees (one decimal place)`), 143.2, (m) => m.nullstellen((w) => grad(w) - 2.5, 0, 360)[0], { tol: 0.06, einheit: '°', fallen: [[450, t(r`Es fehlt $\pi$: Teile noch durch $\pi$.`, r`Falta $\pi$: divide además entre $\pi$.`, r`$\pi$ is missing: divide by $\pi$ as well.`), () => 2.5 * 180]] }),
      ],
      tipp: t(r`$180°$ und $\pi$ sind derselbe Winkel. Von dort aus geht alles mit dem Dreisatz.`, r`$180°$ y $\pi$ son el mismo ángulo. Desde ahí, todo sale con una regla de tres.`, r`$180°$ and $\pi$ are the same angle. From there you can use proportion.`),
      schritte: [
        s(r`$72°$`, r`$$72\mal\frac{\pi}{180}=\frac{2\pi}{5}$$`, t(r`Also ist $k=\frac25=0.4$.`, r`Entonces $k=\frac25=0.4$.`, r`So $k=\frac25=0.4$.`)),
        s(r`$\frac{5\pi}{6}$`, t(r`Ersetze $\pi$ durch $180°$:`, r`Sustituye $\pi$ por $180°$:`, r`Replace $\pi$ by $180°$:`), r`$$\frac{5\mal180}{6}=150$$`),
        s(r`$2.5$`, r`$$2.5\mal\frac{180}{\pi}\approx143.2$$`),
      ] },
    { id: 'quadrant', niveau: 1, punkte: 3, rechner: false,
      titel: t('Wo liegt der Punkt?', '¿Dónde está el punto?', 'Where is the point?'),
      aufgabe: [t(r`Die Achsen teilen den Einheitskreis in vier **Quadranten**. Man zählt sie gegen den Uhrzeigersinn, rechts oben ist der erste.`, r`Los ejes dividen la circunferencia unitaria en cuatro **cuadrantes**. Se cuentan en sentido contrario a las agujas del reloj; el primero está arriba a la derecha.`, r`The axes divide the unit circle into four **quadrants**. You count them anticlockwise, starting with the one at top right.`),
        { ...kreis({ texte: [{ p: [0.42, 0.42], n: '1', lage: 'm' }, { p: [-0.42, 0.42], n: '2', lage: 'm' }, { p: [-0.42, -0.42], n: '3', lage: 'm' }, { p: [0.42, -0.42], n: '4', lage: 'm' }] }), alt: t('Einheitskreis mit nummerierten Vierteln: 1 rechts oben, 2 links oben, 3 links unten, 4 rechts unten.', 'Circunferencia unitaria con los cuartos numerados: 1 arriba a la derecha, 2 arriba a la izquierda, 3 abajo a la izquierda, 4 abajo a la derecha.', 'Unit circle with numbered quarters: 1 top right, 2 top left, 3 bottom left, 4 bottom right.') }],
      felder: [
        zahl(t(r`Quadrant von $290°$`, r`Cuadrante de $290°$`, r`Quadrant of $290°$`), 4, () => Math.floor(290 / 90) + 1, { fallen: [[3, t(r`Der dritte Quadrant endet bei $270°$.`, r`El tercer cuadrante termina en $270°$.`, r`The third quadrant ends at $270°$.`)]] }),
        zahl(t(r`Quadrant des Bogenmaßes $4$`, r`Cuadrante de $4$ radianes`, r`Quadrant of $4$ radians`), 3, () => Math.floor(4 / (Math.PI / 2)) + 1, { fallen: [[1, t(r`Es sind nicht $4°$. Im Bogenmaß ist der halbe Kreis ungefähr $3.14$.`, r`No son $4°$. En radianes, media circunferencia es aproximadamente $3.14$.`, r`It is not $4°$. In radians, half the circle is about $3.14$.`), () => Math.floor(4 / 90) + 1], [4, t(r`Der vierte Quadrant beginnt erst bei $\frac{3\pi}{2}\approx4.71$.`, r`El cuarto cuadrante empieza recién en $\frac{3\pi}{2}\approx4.71$.`, r`The fourth quadrant only starts at $\frac{3\pi}{2}\approx4.71$.`)]] }),
        wahl(t('Bei welchem Winkel sind Sinus und Kosinus beide negativ?', '¿Con qué ángulo son negativos tanto el seno como el coseno?', 'For which angle are sine and cosine both negative?'), ['$100°$', '$200°$', '$300°$', '$400°$'], 1, () => nur([100, 200, 300, 400].map((w) => drehen(w).every((x) => x < 0))), { warum: [
          t(r`$100°$ liegt oben: Der Sinus ist positiv.`, r`$100°$ está arriba: el seno es positivo.`, r`$100°$ is at the top: the sine is positive.`), null,
          t(r`$300°$ liegt rechts: Der Kosinus ist positiv.`, r`$300°$ está a la derecha: el coseno es positivo.`, r`$300°$ is on the right: the cosine is positive.`),
          t(r`$400°$ ist dieselbe Stelle wie $40°$. Dort sind beide positiv.`, r`$400°$ es el mismo lugar que $40°$. Ahí los dos son positivos.`, r`$400°$ is the same place as $40°$. Both are positive there.`)] }),
      ],
      tipp: t(r`Die Grenzen liegen bei $90°$, $180°$, $270°$ und $360°$. Im Bogenmaß sind das etwa $1.57$, $3.14$, $4.71$ und $6.28$.`, r`Los límites están en $90°$, $180°$, $270°$ y $360°$. En radianes son aproximadamente $1.57$, $3.14$, $4.71$ y $6.28$.`, r`The boundaries are at $90°$, $180°$, $270°$ and $360°$. In radians these are about $1.57$, $3.14$, $4.71$ and $6.28$.`),
      schritte: [
        s(r`$290°$`, t(r`$290°$ liegt zwischen $270°$ und $360°$, also im Quadranten $4$.`, r`$290°$ está entre $270°$ y $360°$, es decir, en el cuadrante $4$.`, r`$290°$ lies between $270°$ and $360°$, so it is in quadrant $4$.`)),
        s(t(r`Bogenmaß $4$`, r`$4$ radianes`, r`$4$ radians`), t(r`$4$ liegt zwischen $3.14$ und $4.71$, also im Quadranten $3$.`, r`$4$ está entre $3.14$ y $4.71$, es decir, en el cuadrante $3$.`, r`$4$ lies between $3.14$ and $4.71$, so it is in quadrant $3$.`)),
        s(t('Beide negativ', 'Los dos negativos', 'Both negative'), t(r`Der Punkt muss links unten liegen, also zwischen $180°$ und $270°$. Das ist nur $200°$.`, r`El punto debe estar abajo a la izquierda, es decir, entre $180°$ y $270°$. Solo cumple $200°$.`, r`The point must be at bottom left, so between $180°$ and $270°$. Only $200°$ fits.`)),
      ] },
    { id: 'viele-umdrehungen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Viele Umdrehungen', 'Muchas vueltas', 'Many turns'),
      aufgabe: [t(r`Führe jeden Wert auf einen Winkel zwischen $0°$ und $90°$ zurück.`, r`Reduce cada valor a un ángulo entre $0°$ y $90°$.`, r`Reduce each value to an angle between $0°$ and $90°$.`)],
      felder: [
        zahl(t(r`$\sin1190°=\sin\alpha$ mit $\alpha=$`, r`$\sin1190°=\sin\alpha$ con $\alpha=$`, r`$\sin1190°=\sin\alpha$ with $\alpha=$`), 70, (m) => m.nullstellen((w) => auf(w)[1] - drehen(1190)[1], 0, 90)[0], { einheit: '°', fallen: [[110, t(r`Das stimmt fast. $110°$ liegt aber noch nicht zwischen $0°$ und $90°$. Spiegele an der senkrechten Achse.`, r`Casi. Pero $110°$ todavía no está entre $0°$ y $90°$. Refleja en el eje vertical.`, r`Nearly. But $110°$ is not yet between $0°$ and $90°$. Reflect in the vertical axis.`), () => 1190 - 3 * 360], [20, t(r`Spiegeln heißt $180°-110°$, nicht $110°-90°$.`, r`Reflejar significa $180°-110°$, no $110°-90°$.`, r`Reflecting means $180°-110°$, not $110°-90°$.`), () => 110 - 90]] }),
        zahl(t(r`$\cos1000°=\cos\beta$ mit $\beta=$`, r`$\cos1000°=\cos\beta$ con $\beta=$`, r`$\cos1000°=\cos\beta$ with $\beta=$`), 80, (m) => m.nullstellen((w) => auf(w)[0] - drehen(1000)[0], 0, 90)[0], { einheit: '°', fallen: [[10, t(r`Beim Kosinus spiegelst du an der waagerechten Achse: $360°-280°$.`, r`Con el coseno se refleja en el eje horizontal: $360°-280°$.`, r`For the cosine you reflect in the horizontal axis: $360°-280°$.`), () => 280 - 270]] }),
        wahl(r`$\sin585°=$`, [r`$\sin45°$`, r`$-\sin45°$`, r`$\sin75°$`, r`$-\sin75°$`], 1, () => nur([1, -1].flatMap((v) => [[v, 45]]).concat([[1, 75], [-1, 75]]).map(([v, w]) => Math.abs(v * auf(w)[1] - drehen(585)[1]) < 1e-6)), { warum: [
          t(r`Der Punkt liegt unterhalb der waagerechten Achse. Der Sinus ist dort negativ.`, r`El punto está debajo del eje horizontal. Ahí el seno es negativo.`, r`The point is below the horizontal axis. The sine is negative there.`), null,
          t(r`Ziehe $360°$ ab. Wie weit ist es dann noch über $180°$ hinaus?`, r`Resta $360°$. ¿Cuánto se pasa entonces de $180°$?`, r`Subtract $360°$. How far past $180°$ are you then?`),
          t(r`Das Vorzeichen stimmt. $225°$ liegt aber $45°$ hinter $180°$.`, r`El signo es correcto. Pero $225°$ está $45°$ después de $180°$.`, r`The sign is right. But $225°$ is $45°$ past $180°$.`)] }),
        zahl(t(r`$\cos\frac{7\pi}{3}=$`, r`$\cos\frac{7\pi}{3}=$`, r`$\cos\frac{7\pi}{3}=$`), 0.5, () => drehen(420)[0], { zeige: r`\frac12` }),
      ],
      tipp: t(r`Ziehe zuerst so oft $360°$ ab, wie es geht. Im Bogenmaß ist eine volle Umdrehung $2\pi$.`, r`Primero resta $360°$ tantas veces como puedas. En radianes, una vuelta completa es $2\pi$.`, r`First subtract $360°$ as often as you can. In radians a full turn is $2\pi$.`),
      schritte: [
        s(r`$\sin1190°$`, r`$$1190°-3\mal360°=110°$$`, r`$$180°-110°=70°$$`),
        s(r`$\cos1000°$`, r`$$1000°-2\mal360°=280°$$`, r`$$360°-280°=80°$$`),
        s(r`$\sin585°$`, r`$$585°-360°=225°$$`, t(r`Das liegt links unten, $45°$ hinter $180°$. Der Sinus ist negativ: $-\sin45°$.`, r`Está abajo a la izquierda, $45°$ después de $180°$. El seno es negativo: $-\sin45°$.`, r`That is at bottom left, $45°$ past $180°$. The sine is negative: $-\sin45°$.`)),
        s(r`$\cos\frac{7\pi}{3}$`, r`$$\frac{7\pi}{3}-2\pi=\frac{\pi}{3}$$`, r`$$\cos\frac{\pi}{3}=\frac12$$`),
      ] },
    { id: 'winkel-gesucht', niveau: 2, punkte: 5, rechner: true,
      titel: t('Alle passenden Winkel', 'Todos los ángulos que sirven', 'All the angles that fit'),
      aufgabe: [t(r`Gesucht sind alle Winkel zwischen $0°$ und $360°$. Runde auf eine Nachkommastelle.`, r`Se buscan todos los ángulos entre $0°$ y $360°$. Redondea a un decimal.`, r`Find all the angles between $0°$ and $360°$. Round to one decimal place.`)],
      felder: [
        menge(r`$\sin\alpha=0.6$`, [36.9, 143.1], (m) => m.nullstellen((w) => auf(w)[1] - 0.6, 0, 360), { tol: 0.06, einheit: '°' }),
        menge(r`$\cos\alpha=-0.3$`, [107.5, 252.5], (m) => m.nullstellen((w) => auf(w)[0] + 0.3, 0, 360), { tol: 0.06, einheit: '°' }),
        zahl(t(r`Wie viele Winkel haben $\sin\alpha=1.2$?`, r`¿Cuántos ángulos cumplen $\sin\alpha=1.2$?`, r`How many angles have $\sin\alpha=1.2$?`), 0, (m) => m.nullstellen((w) => auf(w)[1] - 1.2, 0, 360).length, { fallen: [[2, t(r`Auf dem Einheitskreis kommt man höchstens bis zur Höhe $1$.`, r`En la circunferencia unitaria se llega como máximo a la altura $1$.`, r`On the unit circle you can only reach height $1$.`)]] }),
      ],
      tipp: t('Der Taschenrechner gibt dir einen Winkel. Den zweiten findest du durch Spiegeln: beim Sinus nach links, beim Kosinus nach unten.', 'La calculadora te da un ángulo. El segundo se halla por reflexión: con el seno, hacia la izquierda; con el coseno, hacia abajo.', 'The calculator gives you one angle. You find the second one by reflecting: to the left for the sine, downwards for the cosine.'),
      schritte: [
        s(r`$\sin\alpha=0.6$`, r`$$\alpha=\sin^{-1}(0.6)\approx36.9°$$`, t(r`Auf gleicher Höhe liegt links:`, r`A la misma altura, a la izquierda, está:`, r`At the same height on the left there is:`), r`$$180°-36.9°=143.1°$$`),
        s(r`$\cos\alpha=-0.3$`, r`$$\alpha=\cos^{-1}(-0.3)\approx107.5°$$`, t('Genau darunter liegt:', 'Justo debajo está:', 'Directly below there is:'), r`$$360°-107.5°=252.5°$$`),
        s(r`$\sin\alpha=1.2$`, t(r`Der Sinus liegt immer zwischen $-1$ und $1$. Es gibt $0$ Winkel.`, r`El seno siempre está entre $-1$ y $1$. Hay $0$ ángulos.`, r`The sine is always between $-1$ and $1$. There are $0$ angles.`)),
      ] },
    { id: 'toepferscheibe', niveau: 3, punkte: 6, rechner: true,
      titel: t('Der Punkt auf der Töpferscheibe', 'El punto en el torno de alfarero', "The dot on the potter's wheel"),
      aufgabe: [t(r`Auf einer Töpferscheibe klebt $15$ cm von der Mitte entfernt ein Farbpunkt. Er startet genau rechts. Die Scheibe dreht sich gegen den Uhrzeigersinn, in jeder Sekunde um $40°$. Die Mitte ist der Ursprung. Betrachte den Punkt nach $20$ Sekunden und runde auf eine Nachkommastelle.`, r`En un torno de alfarero hay un punto de pintura a $15$ cm del centro. Empieza justo a la derecha. El torno gira en sentido contrario a las agujas del reloj, $40°$ cada segundo. El centro es el origen. Observa el punto después de $20$ segundos y redondea a un decimal.`, r`There is a dot of paint on a potter's wheel, $15$ cm from the centre. It starts exactly on the right. The wheel turns anticlockwise, through $40°$ every second. The centre is the origin. Look at the dot after $20$ seconds and round to one decimal place.`)],
      felder: [
        zahl(t(r`Bei welchem Winkel zwischen $0°$ und $360°$ steht der Punkt?`, r`¿En qué ángulo entre $0°$ y $360°$ está el punto?`, r`At what angle between $0°$ and $360°$ is the dot?`), 80, () => { const [x, y] = drehen(800); return Math.round((Math.atan2(y, x) * 180) / Math.PI); }, { einheit: '°' }),
        zahl(t('Seine Koordinate nach rechts', 'Su coordenada hacia la derecha', 'Its coordinate to the right'), 2.6, () => drehen(800, 15)[0], { tol: 0.06, einheit: 'cm', fallen: [[14.8, t('Nach rechts zeigt der Kosinus, nach oben der Sinus.', 'Hacia la derecha va el coseno y hacia arriba, el seno.', 'The cosine goes to the right, the sine goes up.'), () => drehen(800, 15)[1]], [0.2, t(r`Das gilt für den Radius $1$. Multipliziere mit $15$.`, r`Eso vale para radio $1$. Multiplica por $15$.`, r`That is for radius $1$. Multiply by $15$.`)]] }),
        zahl(t('Seine Koordinate nach oben', 'Su coordenada hacia arriba', 'Its coordinate upwards'), 14.8, () => drehen(800, 15)[1], { tol: 0.06, einheit: 'cm' }),
        zahl(t(r`Wie lang war sein Weg in den $20$ Sekunden?`, r`¿Qué distancia recorrió en los $20$ segundos?`, r`How far did it travel in the $20$ seconds?`), 209.4, () => (800 / 360) * 2 * Math.PI * 15, { tol: 0.06, einheit: 'cm', fallen: [[20.9, t(r`Das ist nur das Stück für $80°$. Es fehlen zwei volle Umdrehungen.`, r`Ese es solo el tramo de $80°$. Faltan dos vueltas completas.`, r`That is only the part for $80°$. Two full turns are missing.`), () => (80 / 360) * 2 * Math.PI * 15]] }),
      ],
      tipp: t(r`Auf dem Einheitskreis wäre der Weg genau das Bogenmaß. Hier ist der Radius $15$-mal so groß.`, r`En la circunferencia unitaria, el recorrido sería exactamente el ángulo en radianes. Aquí el radio es $15$ veces mayor.`, r`On the unit circle the distance would be exactly the angle in radians. Here the radius is $15$ times as large.`),
      schritte: [
        s(t('Winkel', 'Ángulo', 'Angle'), r`$$20\mal40°=800°$$`, r`$$800°-2\mal360°=80°$$`),
        s(t('Koordinaten', 'Coordenadas', 'Coordinates'), r`$$15\mal\cos80°\approx2.6$$`, r`$$15\mal\sin80°\approx14.8$$`),
        s(t('Weg', 'Recorrido', 'Distance'), t(r`Nimm den ganzen Winkel $800°$ im Bogenmaß, mal Radius:`, r`Toma el ángulo completo de $800°$ en radianes, por el radio:`, r`Take the whole angle of $800°$ in radians, times the radius:`), r`$$800\mal\frac{\pi}{180}\mal15\approx209.4$$`),
      ] },
  ],
};
