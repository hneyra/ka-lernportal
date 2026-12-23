import { t, r, s, zahl, menge, wahl } from '../../../helfer.mjs';

const grad = (w) => (w * Math.PI) / 180;
/** Punkt in Entfernung l unter dem Winkel w */
const punkt = (l, w) => [l * Math.cos(grad(w)), l * Math.sin(grad(w))];
const abstand = ([a, b], [c, d]) => Math.hypot(a - c, b - d);
/** Ecke C über der Strecke von (0|0) bis (c|0) aus den beiden Winkeln daran: Schnitt zweier Geraden, ohne Sinussatz */
const spitze = (c, alpha, beta) => { const x = (c * Math.tan(grad(beta))) / (Math.tan(grad(alpha)) + Math.tan(grad(beta))); return [x, x * Math.tan(grad(alpha))]; };
/** Winkel gegenüber der Seite `gegen`, über den Flächeninhalt nach Heron statt mit dem Kosinussatz */
const winkelZu = (gegen, an1, an2) => { const p = (gegen + an1 + an2) / 2, A = Math.sqrt(p * (p - gegen) * (p - an1) * (p - an2)); return (2 * Math.atan2(4 * A, (an1 + an2) ** 2 - gegen ** 2) * 180) / Math.PI; };
/** Stellen auf der Grundlinie im Abstand a von C = punkt(b, alpha): die möglichen Ecken B */
const eckenB = (m, a, b, alpha) => m.nullstellen((x) => abstand([x, 0], punkt(b, alpha)) - a, 0.01, 60);

const C = punkt(6.2, 52), allgemein = [[0, 0], [8, 0], C];
const D = punkt(7, 35), halb = Math.sqrt(25 - D[1] ** 2);
const S = spitze(12, 54, 67);
const K = punkt(3, 40);

export default {
  id: 'sinussatz-kosinussatz', reihe: 65, bereich: 'trigonometrie', farbe: 'indigo', vorher: ['sinus-kosinus-tangens'],
  slug: t('sinussatz-und-kosinussatz', 'teorema-del-seno-y-del-coseno', 'sine-rule-and-cosine-rule'),
  titel: t('Sinussatz und Kosinussatz', 'Teorema del seno y del coseno', 'Sine rule and cosine rule'),
  kurz: t(
    'Seiten und Winkel in jedem Dreieck berechnen, auch ohne rechten Winkel.',
    'Calcular lados y ángulos en cualquier triángulo, aunque no tenga ángulo recto.',
    'Finding sides and angles in any triangle, even without a right angle.',
  ),
  suche: t(
    'allgemeines Dreieck Trigonometrie Sinussatz Kosinussatz Flächeninhalt zwei Seiten und ein Winkel SSW SWS WSW SSS zwei Lösungen stumpfer Winkel Entfernung berechnen',
    'triángulo cualquiera oblicuángulo trigonometría ley de senos ley de cosenos teorema del seno teorema del coseno área dos lados y un ángulo dos soluciones ángulo obtuso calcular distancia',
    'any triangle trigonometry law of sines law of cosines sine rule cosine rule area two sides and an angle ambiguous case two solutions obtuse angle distance',
  ),
  merke: [
    { titel: t('Seite und Winkel gegenüber', 'Cada lado y su ángulo opuesto', 'Each side and the angle opposite'), text: [
      t(r`Die Seite $a$ liegt der Ecke $A$ gegenüber, $b$ liegt $B$ gegenüber und $c$ liegt $C$ gegenüber. Die Winkel heißen der Reihe nach $\alpha$, $\beta$ und $\gamma$.`, r`El lado $a$ está enfrente del vértice $A$; $b$, enfrente de $B$; y $c$, enfrente de $C$. Los ángulos se llaman, en ese orden, $\alpha$, $\beta$ y $\gamma$.`, r`Side $a$ is opposite corner $A$, $b$ is opposite $B$ and $c$ is opposite $C$. The angles are called $\alpha$, $\beta$ and $\gamma$ in that order.`),
      { figur: { x: [-1.2, 9.2], y: [-1, 5.9], flaechen: [{ ecken: allgemein }], strecken: [{ von: [0, 0], nach: [8, 0], n: 'c' }, { von: [8, 0], nach: C, n: 'a' }, { von: C, nach: [0, 0], n: 'b' }],
        winkel: [{ m: [0, 0], von: 0, bis: 52, n: 'α', r: 30 }, { m: [8, 0], von: 180 - winkelZu(6.2, 8, abstand([8, 0], C)), bis: 180, n: 'β', r: 30 }, { m: C, von: 232, bis: 232 + winkelZu(8, 6.2, abstand([8, 0], C)), n: 'γ', r: 26 }],
        punkte: [{ p: [0, 0], n: 'A', lage: 'l' }, { p: [8, 0], n: 'B', lage: 'r' }, { p: C, n: 'C', lage: 'o' }] },
        alt: t('Dreieck ABC ohne rechten Winkel. Unten die Seite c, rechts a, links b. Der Winkel α liegt bei A, β bei B, γ bei C.', 'Triángulo ABC sin ángulo recto. Abajo el lado c, a la derecha a, a la izquierda b. El ángulo α está en A, β en B y γ en C.', 'Triangle ABC without a right angle. Side c at the bottom, a on the right, b on the left. The angle α is at A, β at B, γ at C.') },
    ] },
    { titel: t('Sinussatz', 'Teorema del seno', 'Sine rule'), text: [
      r`$$\frac{a}{\sin\alpha}=\frac{b}{\sin\beta}=\frac{c}{\sin\gamma}$$`,
      t('Du brauchst **ein vollständiges Paar**: eine Seite und den Winkel gegenüber. Dazu noch eine Seite oder einen Winkel.', 'Necesitas **una pareja completa**: un lado y el ángulo de enfrente. Además, otro lado u otro ángulo.', 'You need **one complete pair**: a side and the angle opposite it. Plus one more side or angle.'),
    ] },
    { titel: t('Kosinussatz', 'Teorema del coseno', 'Cosine rule'), text: [
      r`$$c^2=a^2+b^2-2ab\mul\cos\gamma$$`,
      t(r`Das ist der Satz des Pythagoras mit einer Korrektur. Bei $\gamma=90°$ ist $\cos\gamma=0$, und die Korrektur fällt weg. $\gamma$ ist immer der Winkel **zwischen** den beiden Seiten $a$ und $b$. Sind alle drei Seiten bekannt, stellst du nach dem Winkel um:`, r`Es es el teorema de Pitágoras con una corrección. Si $\gamma=90°$, entonces $\cos\gamma=0$ y la corrección desaparece. $\gamma$ siempre es el ángulo **entre** los lados $a$ y $b$. Si conoces los tres lados, despeja el ángulo:`, r`This is Pythagoras' theorem with a correction. For $\gamma=90°$, $\cos\gamma=0$ and the correction disappears. $\gamma$ is always the angle **between** the two sides $a$ and $b$. If you know all three sides, rearrange for the angle:`),
      r`$$\cos\gamma=\frac{a^2+b^2-c^2}{2ab}$$`,
    ] },
    { titel: t('Welcher Satz passt?', '¿Qué teorema sirve?', 'Which rule fits?'), text: [
      { tabelle: [
        [t('Bekannt sind', 'Se conocen', 'You know'), t('Fang an mit', 'Empieza con', 'Start with')],
        [t('zwei Winkel und eine Seite', 'dos ángulos y un lado', 'two angles and one side'), t('Sinussatz', 'teorema del seno', 'sine rule')],
        [t('zwei Seiten und der Winkel dazwischen', 'dos lados y el ángulo entre ellos', 'two sides and the angle between them'), t('Kosinussatz', 'teorema del coseno', 'cosine rule')],
        [t('drei Seiten', 'tres lados', 'three sides'), t('Kosinussatz', 'teorema del coseno', 'cosine rule')],
        [t('zwei Seiten und ein Winkel, der nicht dazwischen liegt', 'dos lados y un ángulo que no está entre ellos', 'two sides and an angle that is not between them'), t('Sinussatz, Vorsicht: vielleicht zwei Dreiecke', 'teorema del seno; cuidado: puede haber dos triángulos', 'sine rule; careful: there may be two triangles')],
      ] },
      t('Auch für den Flächeninhalt genügen zwei Seiten und der Winkel dazwischen:', 'También para el área bastan dos lados y el ángulo entre ellos:', 'Two sides and the angle between them are also enough for the area:'),
      r`$$A=\frac12ab\mul\sin\gamma$$`,
    ] },
    { titel: t('Manchmal gibt es zwei Dreiecke', 'A veces hay dos triángulos', 'Sometimes there are two triangles'), text: [
      t(r`Der Sinus kann einen spitzen und einen stumpfen Winkel nicht unterscheiden: $\sin(180°-\beta)=\sin\beta$. Der Taschenrechner nennt nur den spitzen Winkel. Prüfe darum immer auch $180°-\beta$. Passt dieser Winkel noch zusammen mit $\alpha$ unter $180°$, gibt es ein zweites Dreieck.`, r`El seno no distingue entre un ángulo agudo y uno obtuso: $\sin(180°-\beta)=\sin\beta$. La calculadora solo da el ángulo agudo. Por eso, prueba siempre también $180°-\beta$. Si ese ángulo, sumado a $\alpha$, queda por debajo de $180°$, hay un segundo triángulo.`, r`The sine cannot tell an acute angle from an obtuse one: $\sin(180°-\beta)=\sin\beta$. The calculator only gives the acute angle. So always test $180°-\beta$ as well. If this angle and $\alpha$ together are still less than $180°$, there is a second triangle.`),
      { figur: { x: [-0.9, 9.9], y: [-1.1, 5], strecken: [{ von: [0, 0], nach: [9.6, 0], stil: 'achse' }, { von: [0, 0], nach: D, n: 'b', seite: -1 }, { von: D, nach: [D[0] + halb, 0], n: 'a', seite: -1 }, { von: D, nach: [D[0] - halb, 0], n: 'a', stil: 'sek', seite: -1 }],
        boegen: [{ m: D, r: 5, von: 222, bis: 318, stil: 'hilf' }],
        winkel: [{ m: [0, 0], von: 0, bis: 35, n: 'α', r: 34 }],
        punkte: [{ p: [0, 0], n: 'A', lage: 'u' }, { p: D, n: 'C', lage: 'o' }, { p: [D[0] + halb, 0], n: t('B₁', 'B₁', 'B₁'), lage: 'ru' }, { p: [D[0] - halb, 0], n: t('B₂', 'B₂', 'B₂'), lage: 'lu' }] },
        alt: t('Von A aus geht die Seite b schräg nach oben zu C. Ein Kreis um C mit dem Radius a schneidet die Grundlinie in zwei Punkten B₁ und B₂. Beide ergeben ein Dreieck.', 'Desde A, el lado b sube inclinado hasta C. Una circunferencia con centro C y radio a corta la base en dos puntos, B₁ y B₂. Con los dos se forma un triángulo.', 'From A the side b slopes up to C. A circle about C with radius a cuts the base line in two points B₁ and B₂. Both give a triangle.') },
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Von einer Berghütte führen zwei gerade Wege zu zwei Seen. Der eine ist $4$ km lang, der andere $6$ km. Die Wege bilden einen Winkel von $70°$. Wie weit sind die Seen voneinander entfernt, und wie groß ist der Winkel $\beta$ am ferneren See?`, r`Desde un refugio de montaña salen dos caminos rectos hacia dos lagos. Uno mide $4$ km y el otro $6$ km. Los caminos forman un ángulo de $70°$. ¿Qué distancia hay entre los lagos y cuánto mide el ángulo $\beta$ en el lago más lejano?`, r`Two straight paths lead from a mountain hut to two lakes. One is $4$ km long, the other $6$ km. The paths form an angle of $70°$. How far apart are the lakes, and how big is the angle $\beta$ at the lake further away?`)],
    schritte: [
      s(t('Satz wählen', 'Elegir el teorema', 'Choose the rule'), t(r`Bekannt sind zwei Seiten und der Winkel dazwischen. Ein vollständiges Paar fehlt. Also zuerst der Kosinussatz.`, r`Se conocen dos lados y el ángulo entre ellos. Falta una pareja completa. Entonces, primero el teorema del coseno.`, r`You know two sides and the angle between them. There is no complete pair. So start with the cosine rule.`)),
      s(t('Entfernung', 'Distancia', 'Distance'), r`$$d^2=4^2+6^2-2\mal4\mal6\mal\cos70°$$`, r`$$d=\sqrt{52-48\mal\cos70°}\approx5.97$$`),
      s(t('Winkel mit dem Sinussatz', 'Ángulo con el teorema del seno', 'Angle with the sine rule'), t(r`Jetzt gibt es ein Paar: $d$ und $70°$. Dem Winkel $\beta$ liegt der Weg mit $4$ km gegenüber:`, r`Ahora hay una pareja: $d$ y $70°$. Enfrente del ángulo $\beta$ está el camino de $4$ km:`, r`Now there is a pair: $d$ and $70°$. Opposite the angle $\beta$ is the $4$ km path:`), r`$$\sin\beta=\frac{4\mal\sin70°}{5.97}\approx0.630$$`, r`$$\beta\approx\sin^{-1}(0.630)\approx39.1°$$`),
      s(t('Zweiter Winkel?', '¿Un segundo ángulo?', 'A second angle?'), t(r`$180°-39.1°=140.9°$ geht nicht, denn mit $70°$ wären es schon mehr als $180°$.`, r`$180°-39.1°=140.9°$ no es posible, porque junto con $70°$ ya pasaría de $180°$.`, r`$180°-39.1°=140.9°$ is not possible, because together with $70°$ it would already be more than $180°$.`)),
    ],
    bild: { figur: { x: [-1, 7], y: [-0.9, 4.6], strecken: [{ von: [0, 0], nach: [6, 0], mass: 6, einheit: 'km' }, { von: [0, 0], nach: punkt(4, 70), mass: 4, einheit: 'km', seite: -1 }, { von: punkt(4, 70), nach: [6, 0], n: 'd', stil: 'sek', seite: -1 }], winkel: [{ m: [0, 0], von: 0, bis: 70, mass: 70, r: 30 }, { m: [6, 0], von: 180 - winkelZu(4, 6, abstand(punkt(4, 70), [6, 0])), bis: 180, n: 'β', r: 34 }], punkte: [{ p: [0, 0] }, { p: [6, 0] }, { p: punkt(4, 70) }] },
      alt: t('Dreieck: von der Hütte links unten gehen Wege mit 6 km und 4 km aus, dazwischen 70°. Die gesuchte Strecke d verbindet die beiden Seen, β liegt rechts unten.', 'Triángulo: desde el refugio, abajo a la izquierda, salen caminos de 6 km y 4 km con 70° entre ellos. El tramo buscado d une los dos lagos; β está abajo a la derecha.', 'Triangle: from the hut at bottom left, paths of 6 km and 4 km lead off with 70° between them. The unknown distance d joins the two lakes, β is at bottom right.') },
    antwort: t(r`Die Seen sind etwa $5.97$ km voneinander entfernt, und $\beta$ ist etwa $39.1°$ groß.`, r`Los lagos están a unos $5.97$ km uno del otro y $\beta$ mide unos $39.1°$.`, r`The lakes are about $5.97$ km apart, and $\beta$ is about $39.1°$.`),
  },
  fehler: [
    { titel: t('Falsches Paar', 'Pareja equivocada', 'Wrong pair'), text: [t(r`Im Sinussatz gehört zu jeder Seite der Winkel **gegenüber**, nicht einer der beiden Winkel an der Seite. Zeichne vom Winkel einen Pfeil quer durch das Dreieck. Er trifft die richtige Seite.`, r`En el teorema del seno, a cada lado le corresponde el ángulo **de enfrente**, no uno de los que están junto al lado. Dibuja una flecha desde el ángulo a través del triángulo: llega al lado correcto.`, r`In the sine rule, each side belongs with the angle **opposite**, not with one of the angles next to it. Draw an arrow from the angle across the triangle. It hits the right side.`)] },
    { titel: t('Punkt vor Strich vergessen', 'Olvidar el orden de las operaciones', 'Ignoring the order of operations'), text: [t(r`$52-48\mal\cos70°$ ist nicht $4\mal\cos70°$. Rechne zuerst das Produkt: $52-16.42=35.58$.`, r`$52-48\mal\cos70°$ no es $4\mal\cos70°$. Primero calcula el producto: $52-16.42=35.58$.`, r`$52-48\mal\cos70°$ is not $4\mal\cos70°$. Work out the product first: $52-16.42=35.58$.`)] },
    { titel: t('Minus bei stumpfen Winkeln', 'El signo con ángulos obtusos', 'Signs with obtuse angles'), text: [t(r`Für Winkel über $90°$ ist der Kosinus negativ. Aus Minus wird dann Plus: $-2ab\mul\cos120°=+ab$. Die dritte Seite wird länger als bei Pythagoras, nicht kürzer.`, r`Para ángulos mayores que $90°$, el coseno es negativo. Entonces menos se convierte en más: $-2ab\mul\cos120°=+ab$. El tercer lado resulta más largo que con Pitágoras, no más corto.`, r`For angles above $90°$ the cosine is negative. Then minus becomes plus: $-2ab\mul\cos120°=+ab$. The third side gets longer than with Pythagoras, not shorter.`)] },
  ],
  aufgaben: [
    { id: 'welcher-satz', niveau: 1, punkte: 3, rechner: false,
      titel: t('Womit fängst du an?', '¿Con qué empiezas?', 'Where do you start?'),
      aufgabe: [t('Du sollst alle Seiten und Winkel berechnen. Welchen Satz brauchst du zuerst?', 'Tienes que calcular todos los lados y ángulos. ¿Qué teorema necesitas primero?', 'You need to find all sides and angles. Which rule do you need first?')],
      felder: [
        wahl(t(r`Bekannt: $a$, $b$ und $c$`, r`Se conocen $a$, $b$ y $c$`, r`You know $a$, $b$ and $c$`), [t('Sinussatz', 'Teorema del seno', 'Sine rule'), t('Kosinussatz', 'Teorema del coseno', 'Cosine rule')], 1, 'begriff', { warum: [t('Es ist kein Winkel bekannt, also gibt es kein Paar.', 'No se conoce ningún ángulo, así que no hay pareja.', 'No angle is known, so there is no pair.'), null] }),
        wahl(t(r`Bekannt: $c$, $\alpha$ und $\beta$`, r`Se conocen $c$, $\alpha$ y $\beta$`, r`You know $c$, $\alpha$ and $\beta$`), [t('Sinussatz', 'Teorema del seno', 'Sine rule'), t('Kosinussatz', 'Teorema del coseno', 'Cosine rule')], 0, 'begriff', { warum: [null, t(r`Der Kosinussatz braucht mindestens zwei Seiten. Den Winkel $\gamma$ bekommst du aber geschenkt.`, r`El teorema del coseno necesita al menos dos lados. En cambio, el ángulo $\gamma$ sale gratis.`, r`The cosine rule needs at least two sides. But you get the angle $\gamma$ for free.`)] }),
        wahl(t(r`Bekannt: $b$, $c$ und $\alpha$`, r`Se conocen $b$, $c$ y $\alpha$`, r`You know $b$, $c$ and $\alpha$`), [t('Sinussatz', 'Teorema del seno', 'Sine rule'), t('Kosinussatz', 'Teorema del coseno', 'Cosine rule')], 1, 'begriff', { warum: [t(r`$\alpha$ liegt zwischen $b$ und $c$. Die Seite gegenüber, $a$, fehlt.`, r`$\alpha$ está entre $b$ y $c$. Falta el lado de enfrente, $a$.`, r`$\alpha$ is between $b$ and $c$. The side opposite, $a$, is missing.`), null] }),
      ],
      tipp: t('Mach eine Skizze und markiere, was bekannt ist. Gibt es eine Seite mit ihrem Winkel gegenüber?', 'Haz un dibujo y marca lo que se conoce. ¿Hay un lado con su ángulo de enfrente?', 'Draw a sketch and mark what you know. Is there a side together with the angle opposite?'),
      schritte: [
        s(t('Drei Seiten', 'Tres lados', 'Three sides'), t('Kein Winkel, also kein Paar: Kosinussatz, nach dem Winkel umgestellt.', 'Ningún ángulo, así que no hay pareja: teorema del coseno, despejando el ángulo.', 'No angle, so no pair: cosine rule, rearranged for the angle.')),
        s(t('Zwei Winkel und eine Seite', 'Dos ángulos y un lado', 'Two angles and a side'), t(r`$\gamma=180°-\alpha-\beta$. Damit ist das Paar aus $c$ und $\gamma$ vollständig: Sinussatz.`, r`$\gamma=180°-\alpha-\beta$. Con eso, la pareja $c$ y $\gamma$ está completa: teorema del seno.`, r`$\gamma=180°-\alpha-\beta$. This completes the pair $c$ and $\gamma$: sine rule.`)),
        s(t('Zwei Seiten und der Winkel dazwischen', 'Dos lados y el ángulo entre ellos', 'Two sides and the angle between them'), t(r`Kosinussatz für $a$:`, r`Teorema del coseno para $a$:`, r`Cosine rule for $a$:`), r`$$a^2=b^2+c^2-2bc\mul\cos\alpha$$`),
      ] },
    { id: 'mit-dem-sinussatz', niveau: 1, punkte: 4, rechner: true,
      titel: t('Zwei Winkel und eine Seite', 'Dos ángulos y un lado', 'Two angles and one side'),
      aufgabe: [t(r`In einem Dreieck sind $a=9$ cm, $\alpha=48°$ und $\beta=75°$. Runde auf zwei Nachkommastellen.`, r`En un triángulo, $a=9$ cm, $\alpha=48°$ y $\beta=75°$. Redondea a dos decimales.`, r`In a triangle, $a=9$ cm, $\alpha=48°$ and $\beta=75°$. Round to two decimal places.`)],
      felder: [
        zahl(r`$\gamma=$`, 57, () => 180 - 48 - 75, { einheit: '°' }),
        zahl(r`$b=$`, 11.7, () => { const E = spitze(1, 48, 75); return (9 * abstand([0, 0], E)) / abstand([1, 0], E); }, { tol: 0.006, einheit: 'cm', fallen: [[6.92, t(r`Die Winkel sind vertauscht. Zu $a$ gehört $\alpha$, zu $b$ gehört $\beta$.`, r`Los ángulos están intercambiados. A $a$ le corresponde $\alpha$ y a $b$, $\beta$.`, r`The angles are swapped. $a$ goes with $\alpha$ and $b$ goes with $\beta$.`), () => (9 * Math.sin(grad(48))) / Math.sin(grad(75))], [14.06, t(r`Die Winkel selbst stehen nicht im gleichen Verhältnis wie die Seiten. Nimm den Sinus.`, r`Los ángulos no guardan la misma proporción que los lados. Usa el seno.`, r`The angles themselves are not in the same ratio as the sides. Use the sine.`), () => (9 * 75) / 48]] }),
        zahl(r`$c=$`, 10.16, () => 9 / abstand([1, 0], spitze(1, 48, 75)), { tol: 0.006, einheit: 'cm' }),
      ],
      tipp: t(r`$a$ und $\alpha$ bilden ein vollständiges Paar. Der größte Winkel muss der längsten Seite gegenüberliegen.`, r`$a$ y $\alpha$ forman una pareja completa. El ángulo mayor tiene que estar enfrente del lado más largo.`, r`$a$ and $\alpha$ form a complete pair. The largest angle must be opposite the longest side.`),
      schritte: [
        s(t('Dritter Winkel', 'Tercer ángulo', 'Third angle'), r`$$\gamma=180°-48°-75°=57°$$`),
        s(r`$b$`, r`$$\frac{b}{\sin75°}=\frac{9}{\sin48°}$$`, r`$$b=\frac{9\mal\sin75°}{\sin48°}\approx11.70$$`),
        s(r`$c$`, r`$$c=\frac{9\mal\sin57°}{\sin48°}\approx10.16$$`, t(r`Kontrolle: $48°<57°<75°$ und $9<10.16<11.70$. Die Reihenfolge stimmt.`, r`Control: $48°<57°<75°$ y $9<10.16<11.70$. El orden coincide.`, r`Check: $48°<57°<75°$ and $9<10.16<11.70$. The order matches.`)),
      ] },
    { id: 'mit-dem-kosinussatz', niveau: 2, punkte: 5, rechner: true,
      titel: t('Ein stumpfer Winkel', 'Un ángulo obtuso', 'An obtuse angle'),
      aufgabe: [t(r`Dreieck I hat die Seiten $a=6$ cm und $b=10$ cm und dazwischen den Winkel $\gamma=115°$. Dreieck II hat die Seiten $4$ cm, $6$ cm und $9$ cm.`, r`El triángulo I tiene los lados $a=6$ cm y $b=10$ cm y, entre ellos, el ángulo $\gamma=115°$. El triángulo II tiene los lados $4$ cm, $6$ cm y $9$ cm.`, r`Triangle I has sides $a=6$ cm and $b=10$ cm with the angle $\gamma=115°$ between them. Triangle II has sides $4$ cm, $6$ cm and $9$ cm.`)],
      felder: [
        zahl(t(r`I: Seite $c$ (zwei Nachkommastellen)`, r`I: lado $c$ (dos decimales)`, r`I: side $c$ (two decimal places)`), 13.66, () => abstand(punkt(6, 0), punkt(10, 115)), { tol: 0.006, einheit: 'cm', fallen: [[9.24, t(r`$\cos115°$ ist negativ. Aus $-120\mal\cos115°$ wird etwas Positives.`, r`$\cos115°$ es negativo. $-120\mal\cos115°$ da un número positivo.`, r`$\cos115°$ is negative. $-120\mal\cos115°$ gives something positive.`), () => abstand(punkt(6, 0), punkt(10, 65))], [11.66, t('Pythagoras gilt nur bei einem rechten Winkel. Hier fehlt die Korrektur.', 'Pitágoras solo vale con un ángulo recto. Aquí falta la corrección.', 'Pythagoras only works with a right angle. The correction is missing here.'), () => Math.hypot(6, 10)]] }),
        zahl(t('I: Flächeninhalt (zwei Nachkommastellen)', 'I: área (dos decimales)', 'I: area (two decimal places)'), 27.19, () => (6 * punkt(10, 115)[1]) / 2, { tol: 0.006, einheit: 'cm²', fallen: [[54.38, t('Es fehlt der Faktor ein halb. Das wäre ein Parallelogramm.', 'Falta el factor un medio. Eso sería un paralelogramo.', 'The factor one half is missing. That would be a parallelogram.'), () => 6 * punkt(10, 115)[1]], [30, t(r`$\frac12\mal6\mal10$ gilt nur für einen rechten Winkel. Es fehlt $\sin115°$.`, r`$\frac12\mal6\mal10$ solo vale para un ángulo recto. Falta $\sin115°$.`, r`$\frac12\mal6\mal10$ only works for a right angle. $\sin115°$ is missing.`), () => (6 * 10) / 2]] }),
        zahl(t('II: größter Winkel (eine Nachkommastelle)', 'II: ángulo mayor (un decimal)', 'II: largest angle (one decimal place)'), 127.2, () => winkelZu(9, 4, 6), { tol: 0.06, einheit: '°', fallen: [[52.8, t(r`Du hast das Minus verloren. $16+36-81$ ist negativ, also ist der Winkel größer als $90°$.`, r`Perdiste el signo menos. $16+36-81$ es negativo, así que el ángulo es mayor que $90°$.`, r`You lost the minus. $16+36-81$ is negative, so the angle is greater than $90°$.`), () => 180 - winkelZu(9, 4, 6)], [32.1, t(r`Dieser Winkel liegt der Seite mit $6$ cm gegenüber. Der größte liegt der längsten Seite gegenüber.`, r`Ese ángulo está enfrente del lado de $6$ cm. El mayor está enfrente del lado más largo.`, r`That angle is opposite the $6$ cm side. The largest one is opposite the longest side.`), () => winkelZu(6, 4, 9)]] }),
      ],
      tipp: t('Bei drei Seiten: Der größte Winkel liegt der längsten Seite gegenüber. Diese Seite wird im Zähler abgezogen.', 'Con tres lados: el ángulo mayor está enfrente del lado más largo. Ese lado es el que se resta en el numerador.', 'With three sides: the largest angle is opposite the longest side. That side is the one subtracted in the numerator.'),
      schritte: [
        s(t('Seite c', 'Lado c', 'Side c'), r`$$c^2=136-120\mal\cos115°$$`, r`$$c^2\approx186.71$$`, r`$$c\approx\sqrt{186.71}\approx13.66$$`),
        s(t('Flächeninhalt', 'Área', 'Area'), r`$$\frac12\mal6\mal10\mal\sin115°\approx27.19$$`),
        s(t('Größter Winkel in Dreieck II', 'Ángulo mayor del triángulo II', 'Largest angle in triangle II'), t(r`Er liegt der Seite mit $9$ cm gegenüber:`, r`Está enfrente del lado de $9$ cm:`, r`It is opposite the $9$ cm side:`), r`$$\frac{4^2+6^2-9^2}{2\mal4\mal6}=-\frac{29}{48}$$`, r`$$\cos^{-1}\left(-\frac{29}{48}\right)\approx127.2°$$`),
      ] },
    { id: 'rauch-im-wald', niveau: 2, punkte: 4, rechner: true,
      titel: t('Rauch über dem Wald', 'Humo sobre el bosque', 'Smoke over the forest'),
      aufgabe: [t(r`Zwei Aussichtstürme $A$ und $B$ stehen $12$ km voneinander entfernt. Von beiden sieht man dieselbe Rauchsäule $R$. In $A$ misst man zwischen $AB$ und $AR$ einen Winkel von $54°$, in $B$ zwischen $BA$ und $BR$ einen Winkel von $67°$. Runde auf eine Nachkommastelle.`, r`Dos torres de vigilancia $A$ y $B$ están a $12$ km una de otra. Desde las dos se ve la misma columna de humo $R$. En $A$ se mide un ángulo de $54°$ entre $AB$ y $AR$; en $B$, un ángulo de $67°$ entre $BA$ y $BR$. Redondea a un decimal.`, r`Two lookout towers $A$ and $B$ are $12$ km apart. The same column of smoke $R$ can be seen from both. At $A$ the angle between $AB$ and $AR$ is $54°$, at $B$ the angle between $BA$ and $BR$ is $67°$. Round to one decimal place.`),
        { figur: { x: [-1.6, 13.6], y: [-1.7, 11.9], strecken: [{ von: [0, 0], nach: [12, 0], mass: 12, einheit: 'km' }, { von: [0, 0], nach: S, stil: 'grau' }, { von: [12, 0], nach: S, stil: 'grau' }], winkel: [{ m: [0, 0], von: 0, bis: 54, mass: 54, r: 32 }, { m: [12, 0], von: 113, bis: 180, mass: 67, r: 32 }], punkte: [{ p: [0, 0], n: 'A', lage: 'u' }, { p: [12, 0], n: 'B', lage: 'u' }, { p: S, n: 'R', lage: 'o' }] },
          alt: t('Dreieck ABR: unten die Strecke AB mit 12 km, bei A der Winkel 54°, bei B der Winkel 67°, oben R.', 'Triángulo ABR: abajo el segmento AB de 12 km, en A el ángulo de 54°, en B el ángulo de 67° y arriba R.', 'Triangle ABR: the line AB of 12 km at the bottom, the angle 54° at A, the angle 67° at B, and R at the top.') }],
      felder: [
        zahl(t(r`Entfernung von $A$ zum Rauch`, r`Distancia de $A$ al humo`, r`Distance from $A$ to the smoke`), 12.9, () => abstand([0, 0], spitze(12, 54, 67)), { tol: 0.06, einheit: 'km', fallen: [[11.3, t(r`Das ist die Entfernung von $B$. Der Strecke $AR$ liegt der Winkel bei $B$ gegenüber.`, r`Esa es la distancia desde $B$. Enfrente del segmento $AR$ está el ángulo de $B$.`, r`That is the distance from $B$. The angle opposite $AR$ is the one at $B$.`), () => abstand([12, 0], spitze(12, 54, 67))]] }),
        zahl(t(r`Entfernung von $B$ zum Rauch`, r`Distancia de $B$ al humo`, r`Distance from $B$ to the smoke`), 11.3, () => abstand([12, 0], spitze(12, 54, 67)), { tol: 0.06, einheit: 'km' }),
        zahl(t(r`Abstand des Rauchs von der geraden Straße durch $A$ und $B$`, r`Distancia del humo a la carretera recta que pasa por $A$ y $B$`, r`Distance of the smoke from the straight road through $A$ and $B$`), 10.4, () => spitze(12, 54, 67)[1], { tol: 0.06, einheit: 'km' }),
      ],
      tipp: t(r`Berechne zuerst den dritten Winkel bei $R$. Er liegt der bekannten Strecke gegenüber.`, r`Calcula primero el tercer ángulo, en $R$. Está enfrente del segmento conocido.`, r`Work out the third angle at $R$ first. It is opposite the side you know.`),
      schritte: [
        s(t('Winkel beim Rauch', 'Ángulo en el humo', 'Angle at the smoke'), r`$$180°-54°-67°=59°$$`),
        s(t('Sinussatz', 'Teorema del seno', 'Sine rule'), r`$$\frac{12\mal\sin67°}{\sin59°}\approx12.9$$`, r`$$\frac{12\mal\sin54°}{\sin59°}\approx11.3$$`),
        s(t('Abstand zur Straße', 'Distancia a la carretera', 'Distance to the road'), t(r`Die Höhe des Dreiecks bildet mit $AR$ ein rechtwinkliges Dreieck. Rechne mit $12.89$ statt $12.9$ weiter:`, r`La altura del triángulo forma con $AR$ un triángulo rectángulo. Sigue calculando con $12.89$ en lugar de $12.9$:`, r`The height of the triangle forms a right-angled triangle with $AR$. Carry on with $12.89$ instead of $12.9$:`), r`$$12.89\mal\sin54°\approx10.4$$`),
      ] },
    { id: 'kajaktour', niveau: 3, punkte: 5, rechner: true,
      titel: t('Mit dem Kajak über den See', 'En kayak por el lago', 'Across the lake by kayak'),
      aufgabe: [t(r`Noah paddelt vom Steg aus $5$ km geradeaus. Dann dreht er das Kajak um $40°$ nach links und paddelt noch $3$ km geradeaus bis zum Ziel $Z$. Runde die Entfernung auf zwei Nachkommastellen und den Winkel auf eine.`, r`Noah rema desde el muelle $5$ km en línea recta. Luego gira el kayak $40°$ hacia la izquierda y rema otros $3$ km en línea recta hasta el destino $Z$. Redondea la distancia a dos decimales y el ángulo a uno.`, r`Noah paddles $5$ km straight ahead from the jetty. Then he turns the kayak $40°$ to the left and paddles another $3$ km straight ahead to the finish $Z$. Round the distance to two decimal places and the angle to one.`),
        { figur: { x: [-0.9, 8.3], y: [-0.9, 2.9], strecken: [{ von: [0, 0], nach: [5, 0], mass: 5, einheit: 'km' }, { von: [5, 0], nach: [7.6, 0], stil: 'hilf' }, { von: [5, 0], nach: [5 + K[0], K[1]] }, { von: [0, 0], nach: [5 + K[0], K[1]], stil: 'sek' }], winkel: [{ m: [5, 0], von: 0, bis: 40, mass: 40, r: 34 }], punkte: [{ p: [0, 0], n: t('Steg', 'muelle', 'jetty'), lage: 'o' }, { p: [5, 0] }, { p: [5 + K[0], K[1]], n: 'Z', lage: 'o' }], texte: [{ p: [5 + 0.68 * K[0], 0.68 * K[1]], n: '3 km', lage: 'ru' }] },
          alt: t('Weg vom Steg 5 km nach rechts, dann um 40° nach links gedreht 3 km bis Z. Eine Linie verbindet den Steg direkt mit Z.', 'Recorrido desde el muelle: 5 km hacia la derecha, luego un giro de 40° a la izquierda y 3 km hasta Z. Una línea une directamente el muelle con Z.', 'Route from the jetty: 5 km to the right, then a turn of 40° to the left and 3 km to Z. A line joins the jetty directly to Z.') }],
      felder: [
        zahl(t(r`Winkel zwischen den beiden Wegstücken im Dreieck`, r`Ángulo entre los dos tramos dentro del triángulo`, r`Angle between the two parts of the route inside the triangle`), 140, () => 180 - 40, { einheit: '°', fallen: [[40, t('Um diesen Winkel dreht sich das Boot. Er liegt außerhalb des Dreiecks.', 'Ese es el ángulo que gira el kayak. Está fuera del triángulo.', 'That is the angle the boat turns through. It lies outside the triangle.')]] }),
        zahl(t('Entfernung zum Steg am Ende', 'Distancia al muelle al final', 'Distance from the jetty at the end'), 7.55, () => abstand([0, 0], [5 + punkt(3, 40)[0], punkt(3, 40)[1]]), { tol: 0.006, einheit: 'km', fallen: [[3.32, t(r`Du hast mit $40°$ gerechnet. Im Dreieck liegt der Winkel $180°-40°$.`, r`Calculaste con $40°$. Dentro del triángulo, el ángulo es $180°-40°$.`, r`You used $40°$. Inside the triangle the angle is $180°-40°$.`), () => abstand([0, 0], [5 - punkt(3, 40)[0], punkt(3, 40)[1]])]] }),
        zahl(t('Winkel am Steg zwischen dem ersten Wegstück und der direkten Linie', 'Ángulo en el muelle entre el primer tramo y la línea directa', 'Angle at the jetty between the first part of the route and the direct line'), 14.8, () => (Math.atan2(punkt(3, 40)[1], 5 + punkt(3, 40)[0]) * 180) / Math.PI, { tol: 0.06, einheit: '°' }),
      ],
      tipp: t(r`Der Drehwinkel und der Winkel im Dreieck liegen nebeneinander auf einer Geraden. Zusammen sind es $180°$.`, r`El ángulo de giro y el ángulo del triángulo están uno al lado del otro sobre una recta. Juntos suman $180°$.`, r`The angle of the turn and the angle in the triangle lie side by side on a straight line. Together they make $180°$.`),
      schritte: [
        s(t('Winkel im Dreieck', 'Ángulo del triángulo', 'Angle in the triangle'), r`$$180°-40°=140°$$`),
        s(t('Kosinussatz', 'Teorema del coseno', 'Cosine rule'), r`$$d^2=25+9-30\mal\cos140°$$`, r`$$d\approx\sqrt{56.98}\approx7.55$$`),
        s(t('Sinussatz', 'Teorema del seno', 'Sine rule'), t(r`Dem Winkel am Steg liegt das Stück mit $3$ km gegenüber:`, r`Enfrente del ángulo del muelle está el tramo de $3$ km:`, r`Opposite the angle at the jetty is the $3$ km part:`), r`$$\sin\epsilon=\frac{3\mal\sin140°}{7.55}$$`, r`$$\sin^{-1}\left(\frac{3\mal\sin140°}{7.55}\right)\approx14.8°$$`, t(r`Einen zweiten Winkel gibt es nicht, denn im Dreieck ist schon ein stumpfer Winkel.`, r`No hay un segundo ángulo, porque el triángulo ya tiene un ángulo obtuso.`, r`There is no second angle, because the triangle already has an obtuse angle.`)),
      ] },
    { id: 'zwei-dreiecke', niveau: 3, punkte: 6, rechner: true,
      titel: t('Ein Dreieck oder zwei?', '¿Un triángulo o dos?', 'One triangle or two?'),
      aufgabe: [t(r`Gegeben sind $\alpha=40°$, $b=8$ cm und $a=6$ cm. Runde Winkel auf eine Nachkommastelle und Längen auf zwei.`, r`Se dan $\alpha=40°$, $b=8$ cm y $a=6$ cm. Redondea los ángulos a un decimal y las longitudes a dos.`, r`You are given $\alpha=40°$, $b=8$ cm and $a=6$ cm. Round angles to one decimal place and lengths to two.`)],
      felder: [
        menge(t(r`Mögliche Winkel $\beta$ (in Grad)`, r`Valores posibles de $\beta$ (en grados)`, r`Possible angles $\beta$ (in degrees)`), [59, 121], (m) => eckenB(m, 6, 8, 40).map((x) => winkelZu(8, 6, x)), { tol: 0.06 }),
        menge(t(r`Mögliche Längen von $c$ (in cm)`, r`Longitudes posibles de $c$ (en cm)`, r`Possible lengths of $c$ (in cm)`), [3.04, 9.22], (m) => eckenB(m, 6, 8, 40), { tol: 0.02 }),
        zahl(t(r`Wie viele Dreiecke gibt es, wenn $a=9$ cm ist?`, r`¿Cuántos triángulos hay si $a=9$ cm?`, r`How many triangles are there if $a=9$ cm?`), 1, (m) => eckenB(m, 9, 8, 40).length, { fallen: [[2, t(r`Der stumpfe Winkel wäre etwa $145.2°$. Zusammen mit $40°$ ist das zu viel.`, r`El ángulo obtuso sería de unos $145.2°$. Junto con $40°$ es demasiado.`, r`The obtuse angle would be about $145.2°$. Together with $40°$ that is too much.`)]] }),
      ],
      tipp: t(r`Der Taschenrechner zeigt nur einen Winkel $\beta$. Prüfe auch $180°-\beta$ und rechne mit beiden weiter.`, r`La calculadora muestra solo un ángulo $\beta$. Prueba también $180°-\beta$ y sigue con los dos.`, r`The calculator shows only one angle $\beta$. Test $180°-\beta$ too and carry on with both.`),
      schritte: [
        s(t('Sinussatz', 'Teorema del seno', 'Sine rule'), r`$$\sin\beta=\frac{8\mal\sin40°}{6}\approx0.857$$`, r`$$\beta_1\approx59.0°$$`, r`$$\beta_2\approx180°-59.0°=121.0°$$`, t(r`Beide passen, denn $40°+121.0°$ ist kleiner als $180°$.`, r`Los dos sirven, porque $40°+121.0°$ es menor que $180°$.`, r`Both fit, because $40°+121.0°$ is less than $180°$.`)),
        s(t('Dritter Winkel', 'Tercer ángulo', 'Third angle'), r`$$\gamma_1\approx81.0°\qquad\gamma_2\approx19.0°$$`),
        s(t('Dritte Seite', 'Tercer lado', 'Third side'), r`$$c_1\approx\frac{6\mal\sin81.0°}{\sin40°}\approx9.22$$`, r`$$c_2\approx\frac{6\mal\sin19.0°}{\sin40°}\approx3.04$$`),
        s(t(r`Mit $a=9$ cm`, r`Con $a=9$ cm`, r`With $a=9$ cm`), t(r`Jetzt ist $\beta\approx34.8°$. Der andere Winkel, $145.2°$, passt nicht mehr zu $40°$. Es gibt nur $1$ Dreieck. Das ist immer so, wenn $a$ mindestens so lang ist wie $b$.`, r`Ahora $\beta\approx34.8°$. El otro ángulo, $145.2°$, ya no cabe junto a $40°$. Solo hay $1$ triángulo. Siempre es así cuando $a$ es al menos tan largo como $b$.`, r`Now $\beta\approx34.8°$. The other angle, $145.2°$, no longer fits with $40°$. There is only $1$ triangle. This is always so when $a$ is at least as long as $b$.`)),
      ] },
  ],
};
