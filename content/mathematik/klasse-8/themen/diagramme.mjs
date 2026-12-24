import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const pz = (n) => t(`${n} %`, `${n} %`, `${n}%`);
const summe = (l) => l.reduce((a, b) => a + b, 0);
const auf = (w, l) => [l * Math.cos((w * Math.PI) / 180), l * Math.sin((w * Math.PI) / 180)];

/** Kreisdiagramm: oben beginnen, im Uhrzeigersinn. teile = [[Wert, Beschriftung innen, Beschriftung außen]] */
const STILE = ['', 'sek', 'grau'];
const kuchen = (teile) => {
  const g = summe(teile.map((q) => q[0])); let w = 90;
  const sektoren = [], strecken = [], texte = [];
  teile.forEach(([n, innen, aussen], i) => {
    const bis = w, von = w - (360 * n) / g, mitte = (von + bis) / 2; w = von;
    if (i < 3) sektoren.push({ m: [0, 0], r: 1, von, bis, stil: STILE[i] });
    strecken.push({ von: [0, 0], nach: auf(bis, 1) });
    if (innen) texte.push({ p: auf(mitte, n / g < 0.13 ? 0.76 : 0.62), n: innen, lage: 'm' });
    if (aussen) { const [x, y] = auf(mitte, 1.03); texte.push({ p: [x, y], n: aussen, lage: (x > 0 ? 'r' : 'l') + (Math.abs(y) < 0.5 ? '' : y > 0 ? 'o' : 'u') }); }
  });
  return { x: [-2.1, 2.1], y: [-1.3, 1.3], sektoren, boegen: [{ m: [0, 0], r: 1, von: 0, bis: 360 }], strecken, texte };
};
/** Streifendiagramm, 15 Einheiten lang */
const STREIFEN = [6, 4.5, 3, 1.5];
const streifen = (namen) => { let x = 0; const f = [], k = [], tx = []; STREIFEN.forEach((l, i) => { const e = [[x, 0], [x + l, 0], [x + l, 1.6], [x, 1.6]]; if (i < 3) f.push({ ecken: e, stil: STILE[i] }); k.push({ von: [x, 0], nach: [x + l, 0], mass: l, einheit: 'cm' }, { von: [x + l, 0], nach: [x + l, 1.6] }, { von: [x + l, 1.6], nach: [x, 1.6] }); if (!i) k.push({ von: [0, 1.6], nach: [0, 0] }); tx.push({ p: [x + l / 2, 1.7], n: namen[i], lage: 'o' }); x += l; }); return { x: [-0.6, 15.6], y: [-1.4, 3], flaechen: f, strecken: k, texte: tx }; };
/** Zwei Säulen; oben die echten Werte, unten der Name. boden = Beginn der Achse */
const saeulen = (werte, namen, boden, hoehe, marken) => { const o = (v) => ((v - boden) / hoehe) * 5; return { x: [-3.6, 7.4], y: [-1.1, 6],
  flaechen: werte.map((v, i) => ({ ecken: [[1 + 2.6 * i, 0], [2.4 + 2.6 * i, 0], [2.4 + 2.6 * i, o(v)], [1 + 2.6 * i, o(v)]], stil: STILE[i] })),
  strecken: [{ von: [0, 0], nach: [5.8, 0], stil: 'achse' }, { von: [0, 0], nach: [0, 5.4], stil: 'achse' }, ...marken.map((v) => ({ von: [-0.15, o(v)], nach: [0.15, o(v)], stil: 'achse' })),
    ...werte.flatMap((v, i) => { const a = 1 + 2.6 * i, b = a + 1.4; return [{ von: [a, 0], nach: [a, o(v)] }, { von: [a, o(v)], nach: [b, o(v)] }, { von: [b, o(v)], nach: [b, 0] }]; })],
  texte: [...marken.map((v) => ({ p: [-0.15, o(v)], n: String(v), lage: 'l' })), ...werte.map((v, i) => ({ p: [1.7 + 2.6 * i, o(v)], n: String(v), lage: 'o' })), ...namen.map((n, i) => ({ p: [1.7 + 2.6 * i, 0], n, lage: 'u' }))] }; };
/** Haus als Bildsymbol mit Ecke links unten bei x, Breite b und Höhe h */
const haus = (x, b, h) => ({ f: { ecken: [[x, 0], [x + b, 0], [x + b, 0.6 * h], [x + b / 2, h], [x, 0.6 * h]] }, s: [[0, 0], [1, 0], [1, 0.6], [0.5, 1], [0, 0.6]].map(([u, v], i, l) => { const [c, d] = l[(i + 1) % 5]; return { von: [x + u * b, v * h], nach: [x + c * b, d * h] }; }) });
const H1 = haus(0, 2, 2), H2 = haus(4, 4, 4);

/** Dieselben Werte 80 und 90, einmal mit Achse ab 0 und einmal ab 70 */
const neben = (f, dx) => { const v = ([x, y]) => [x + dx, y]; return { flaechen: f.flaechen.map((q) => ({ ...q, ecken: q.ecken.map(v) })), strecken: f.strecken.map((q) => ({ ...q, von: v(q.von), nach: v(q.nach) })), texte: f.texte.map((q) => ({ ...q, p: v(q.p) })) }; };
const LINKS = saeulen([80, 90], ['A', 'B'], 0, 90, [0, 40, 80]), RECHTS = neben(saeulen([80, 90], ['A', 'B'], 70, 20, [70, 80, 90]), 8.4);
const ZWEI = { x: [-1.6, 14.6], y: [-1.1, 6], flaechen: [...LINKS.flaechen, ...RECHTS.flaechen], strecken: [...LINKS.strecken, ...RECHTS.strecken], texte: [...LINKS.texte, ...RECHTS.texte] };

const KLASSEN = [[0, 20, 7], [20, 40, 15], [40, 60, 18], [60, 80, 10]];
const TIERE = [22, 13, 9, 6];

export default {
  id: 'diagramme', reihe: 150, bereich: 'daten', farbe: 'ocker', vorher: ['prozentrechnung', 'klasse-6/daten-und-diagramme'],
  slug: t('diagramme', 'diagramas', 'charts'),
  titel: t('Diagramme zeichnen und durchschauen', 'Hacer diagramas y descubrir sus trucos', 'Drawing charts and seeing through them'),
  kurz: t(
    'Kreis- und Streifendiagramme, Klassen und die Tricks, mit denen Bilder täuschen.',
    'Diagramas circulares y de tira, intervalos y los trucos con los que engañan los dibujos.',
    'Pie charts and strip charts, classes, and the tricks that make pictures misleading.',
  ),
  suche: t(
    'Kreisdiagramm Streifendiagramm Säulendiagramm Balkendiagramm Histogramm Klasseneinteilung relative Häufigkeit Prozent Winkel Klassenmitte irreführend Achse',
    'diagrama circular de sectores tira columnas barras histograma intervalos frecuencia relativa porcentaje ángulo marca de clase engañoso eje',
    'pie chart strip chart bar chart histogram class intervals relative frequency percentage angle midpoint misleading axis',
  ),
  merke: [
    { titel: t('Vom Anteil zum Winkel', 'De la parte al ángulo', 'From share to angle'), text: [
      t(r`Ein halber Kreis hat $180°$ und zeigt $\pz{50}$, ein Viertelkreis hat $90°$ und zeigt $\pz{25}$. Für $\pz{1}$ teilst du den ganzen Kreis durch $100$: $360°\geteilt100=3.6°$. Im Streifen teilst du die Länge auf dieselbe Weise auf.`, r`Medio círculo tiene $180°$ y muestra el $\pz{50}$; un cuarto de círculo tiene $90°$ y muestra el $\pz{25}$. Para el $\pz{1}$ divides el círculo entero entre $100$: $360°\geteilt100=3.6°$. En la tira repartes el largo de la misma manera.`, r`Half a circle has $180°$ and shows $\pz{50}$, a quarter circle has $90°$ and shows $\pz{25}$. For $\pz{1}$ you divide the whole circle by $100$: $360°\geteilt100=3.6°$. In a strip you divide up the length in the same way.`),
      { figur: kuchen([[50, pz(50)], [25, pz(25)], [15, pz(15)], [10, null, pz(10)]]), alt: t('Kreisdiagramm mit vier Teilen: 50 % ist der halbe Kreis, 25 % ein Viertel, dazu 15 % und 10 %.', 'Diagrama circular con cuatro partes: 50 % es medio círculo, 25 % es un cuarto, y además 15 % y 10 %.', 'Pie chart with four parts: 50% is half the circle, 25% a quarter, plus 15% and 10%.') },
      t(r`Der Weg ist immer: Anzahl geteilt durch Gesamtzahl gibt den Anteil. Anteil mal $360°$ gibt den Winkel.`, r`El camino es siempre: cantidad entre total da la parte. Parte por $360°$ da el ángulo.`, r`The route is always: number divided by total gives the share. Share times $360°$ gives the angle.`),
    ] },
    { titel: t('Klassen', 'Intervalos', 'Classes'), text: [
      t(r`Bei vielen verschiedenen Werten fasst man sie zu **Klassen** zusammen, zum Beispiel $0$ bis unter $20$ Minuten, $20$ bis unter $40$ Minuten. Die genauen Werte sind dann weg. Den Mittelwert kannst du nur noch **schätzen**. Nimm dafür für alle Werte einer Klasse die **Klassenmitte**, in der ersten Klasse also $10$ Minuten.`, r`Cuando hay muchos valores distintos, se agrupan en **intervalos**, por ejemplo de $0$ a menos de $20$ minutos y de $20$ a menos de $40$ minutos. Entonces los valores exactos se pierden. La media solo se puede **estimar**. Para eso usas el **centro del intervalo** en lugar de cada valor; en el primer intervalo son $10$ minutos.`, r`When there are many different values, they are grouped into **classes**, for example $0$ to under $20$ minutes and $20$ to under $40$ minutes. Then the exact values are gone. You can only **estimate** the mean. To do this, use the **midpoint** of the class for all its values, so $10$ minutes in the first class.`),
    ] },
    { titel: t('Wenn Bilder täuschen', 'Cuando los dibujos engañan', 'When pictures mislead'), text: [
      t(r`Dieselben zwei Werte, $80$ und $90$, können sehr verschieden aussehen. Links beginnt die Achse bei $0$. Rechts beginnt sie bei $70$, und die zweite Säule sieht doppelt so hoch aus.`, r`Los mismos dos valores, $80$ y $90$, pueden verse muy distintos. A la izquierda el eje empieza en $0$. A la derecha empieza en $70$ y la segunda columna parece el doble de alta.`, r`The same two values, $80$ and $90$, can look very different. On the left the axis starts at $0$. On the right it starts at $70$, and the second bar looks twice as high.`),
      { figur: ZWEI, alt: t('Zwei Säulendiagramme mit den Werten 80 und 90. Links beginnt die Achse bei 0, die Säulen sind fast gleich hoch. Rechts beginnt sie bei 70, die zweite Säule ist doppelt so hoch wie die erste.', 'Dos diagramas de columnas con los valores 80 y 90. A la izquierda el eje empieza en 0 y las columnas son casi iguales. A la derecha empieza en 70 y la segunda columna es el doble de alta que la primera.', 'Two bar charts with the values 80 and 90. On the left the axis starts at 0 and the bars are almost equal. On the right it starts at 70 and the second bar is twice as high as the first.') },
      t(r`Prüfe deshalb: Wo beginnt die Achse? Sind die Abstände gleich? Wird ein Bild in Höhe **und** Breite vergrößert?`, r`Por eso, comprueba: ¿dónde empieza el eje? ¿Las distancias son iguales? ¿Un dibujo se agranda a lo alto **y** a lo ancho?`, r`So check: where does the axis start? Are the steps equal? Is a picture enlarged in height **and** width?`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`In einem Tierheim leben $50$ Tiere: $22$ Katzen, $13$ Hunde, $9$ Kaninchen und $6$ Vögel. Welche Winkel haben die vier Teile im Kreisdiagramm?`, r`En un refugio viven $50$ animales: $22$ gatos, $13$ perros, $9$ conejos y $6$ pájaros. ¿Qué ángulos tienen las cuatro partes en el diagrama circular?`, r`There are $50$ animals in a shelter: $22$ cats, $13$ dogs, $9$ rabbits and $6$ birds. What are the angles of the four parts in the pie chart?`)],
    schritte: [
      s(t('Anteile', 'Partes', 'Shares'), t('Anzahl geteilt durch Gesamtzahl:', 'Cantidad entre total:', 'Number divided by total:'), r`$$22\geteilt50=0.44=\pz{44}$$`, r`$$13\geteilt50=0.26=\pz{26}$$`, r`$$9\geteilt50=0.18=\pz{18}$$`, r`$$6\geteilt50=0.12=\pz{12}$$`),
      s(t('Winkel', 'Ángulos', 'Angles'), t(r`Jeden Anteil mal $360°$:`, r`Cada parte por $360°$:`, r`Each share times $360°$:`), r`$$0.44\mal360°=158.4°$$`, r`$$0.26\mal360°=93.6°$$`, r`$$0.18\mal360°=64.8°$$`, r`$$0.12\mal360°=43.2°$$`),
      s(t('Probe', 'Comprobación', 'Check'), r`$$\begin{aligned}&158.4°+93.6°\\&+64.8°+43.2°=360°\end{aligned}$$`),
    ],
    bild: { figur: kuchen(TIERE.map((n, i) => [n, pz(n * 2), [t('Katzen', 'gatos', 'cats'), t('Hunde', 'perros', 'dogs'), t('Kaninchen', 'conejos', 'rabbits'), t('Vögel', 'pájaros', 'birds')][i]])), alt: t('Kreisdiagramm: Katzen 44 %, Hunde 26 %, Kaninchen 18 %, Vögel 12 %.', 'Diagrama circular: gatos 44 %, perros 26 %, conejos 18 %, pájaros 12 %.', 'Pie chart: cats 44%, dogs 26%, rabbits 18%, birds 12%.') },
    antwort: t(r`Katzen $158.4°$, Hunde $93.6°$, Kaninchen $64.8°$, Vögel $43.2°$.`, r`Gatos $158.4°$, perros $93.6°$, conejos $64.8°$, pájaros $43.2°$.`, r`Cats $158.4°$, dogs $93.6°$, rabbits $64.8°$, birds $43.2°$.`),
  },
  fehler: [
    { titel: t('Prozent als Grad gezeichnet', 'Dibujar el porcentaje como grados', 'Drawing the percentage as degrees'), text: [t(r`$\pz{10}$ sind nicht $10°$, sondern $36°$. Mach die Probe: Alle Winkel zusammen ergeben $360°$.`, r`El $\pz{10}$ no son $10°$, sino $36°$. Comprueba: todos los ángulos juntos suman $360°$.`, r`$\pz{10}$ is not $10°$ but $36°$. Check: all the angles add up to $360°$.`)] },
    { titel: t('Klassen ohne Mitte', 'Intervalos sin centro', 'Classes without a midpoint'), text: [t(r`Rechne bei der Klasse $20$ bis unter $40$ weder mit $20$ noch mit $40$, sondern mit $30$.`, r`En el intervalo de $20$ a menos de $40$ no calcules ni con $20$ ni con $40$, sino con $30$.`, r`For the class $20$ to under $40$, use neither $20$ nor $40$, but $30$.`)] },
    { titel: t('Nur auf die Höhe der Säulen geschaut', 'Mirar solo la altura de las columnas', 'Looking only at the height of the bars'), text: [t('Lies zuerst die Zahlen an der Achse. Erst dann vergleichst du die Säulen.', 'Lee primero los números del eje. Solo después compara las columnas.', 'Read the numbers on the axis first. Only then compare the bars.')] },
  ],
  aufgaben: [
    { id: 'tagesablauf', niveau: 1, punkte: 4, rechner: false,
      titel: t('Ein Tag als Kreis', 'Un día en un círculo', 'A day as a circle'),
      aufgabe: [t(r`Luca zeichnet seinen Dienstag als Kreisdiagramm. Der ganze Kreis steht für $24$ Stunden. Er schläft $9$ Stunden und ist $6$ Stunden in der Schule.`, r`Luca dibuja su martes como diagrama circular. El círculo entero representa $24$ horas. Duerme $9$ horas y pasa $6$ horas en la escuela.`, r`Luca draws his Tuesday as a pie chart. The whole circle stands for $24$ hours. He sleeps for $9$ hours and is at school for $6$ hours.`),
        { figur: kuchen([[9, t('Schlaf', 'dormir', 'sleep')], [6, t('Schule', 'escuela', 'school')], [5, t('Hobbys', 'hobbies', 'hobbies')], [4, t('Rest', 'resto', 'rest')]]), alt: t('Kreisdiagramm mit vier Teilen, vom größten zum kleinsten: Schlaf, Schule, Hobbys, Rest.', 'Diagrama circular con cuatro partes, de la mayor a la menor: dormir, escuela, hobbies, resto.', 'Pie chart with four parts, from largest to smallest: sleep, school, hobbies, the rest.') }],
      felder: [
        zahl(t('Welchen Winkel hat der Teil für den Schlaf?', '¿Qué ángulo tiene la parte de dormir?', 'What is the angle of the part for sleep?'), 135, () => (360 * 9) / 24, { einheit: '°', fallen: [[37.5, t('Das ist der Anteil in Prozent. Gefragt ist der Winkel.', 'Ese es el porcentaje. Se pide el ángulo.', 'That is the percentage. The question asks for the angle.'), () => (100 * 9) / 24]] }),
        zahl(t('Wie viel Prozent des Tages ist er in der Schule?', '¿Qué porcentaje del día pasa en la escuela?', 'What percentage of the day is he at school?'), 25, () => (100 * 6) / 24, { prozent: true, einheit: '%', fallen: [[90, t('Das ist der Winkel in Grad.', 'Ese es el ángulo en grados.', 'That is the angle in degrees.'), () => (360 * 6) / 24]] }),
        zahl(t(r`Der Teil für seine Hobbys hat $75°$. Wie viele Stunden sind das?`, r`La parte de sus hobbies tiene $75°$. ¿Cuántas horas son?`, r`The part for his hobbies has $75°$. How many hours is that?`), 5, () => (75 * 24) / 360, { einheit: 'h' }),
        zahl(t('Welchen Winkel hat der Rest?', '¿Qué ángulo tiene el resto?', 'What is the angle for the rest?'), 60, () => 360 - (360 * 9) / 24 - (360 * 6) / 24 - 75, { einheit: '°' }),
      ],
      tipp: t(r`$24$ Stunden sind $360°$. Welcher Winkel gehört dann zu $1$ Stunde?`, r`$24$ horas son $360°$. ¿Qué ángulo le corresponde a $1$ hora?`, r`$24$ hours are $360°$. So what angle belongs to $1$ hour?`),
      schritte: [
        s(t('Eine Stunde', 'Una hora', 'One hour'), r`$$360°\geteilt24=15°$$`),
        s(t('Schlaf', 'Dormir', 'Sleep'), r`$$9\mal15°=135°$$`),
        s(t('Schule', 'Escuela', 'School'), r`$$6\geteilt24=0.25=\pz{25}$$`),
        s(t('Hobbys', 'Hobbies', 'Hobbies'), r`$$75°\geteilt15°=5$$`),
        s(t('Rest', 'Resto', 'The rest'), t(r`Es bleiben $24-9-6-5=4$ Stunden:`, r`Quedan $24-9-6-5=4$ horas:`, r`That leaves $24-9-6-5=4$ hours:`), r`$$4\mal15°=60°$$`),
      ] },
    { id: 'muell', niveau: 1, punkte: 4, rechner: false,
      titel: t('Müll im Streifen', 'La basura en una tira', 'Waste in a strip'),
      aufgabe: [t(r`Eine Familie hat ein Jahr lang ihren Müll gewogen. Es waren $240$ kg. Der Streifen ist $15$ cm lang und zeigt, wie sich der Müll verteilt.`, r`Una familia pesó su basura durante un año. Fueron $240$ kg. La tira mide $15$ cm y muestra cómo se reparte la basura.`, r`A family weighed their waste for a year. It came to $240$ kg. The strip is $15$ cm long and shows how the waste is divided up.`),
        { figur: streifen([t('Restmüll', 'común', 'general'), t('Bio', 'orgánica', 'organic'), t('Papier', 'papel', 'paper'), t('Glas', 'vidrio', 'glass')]), alt: t('Streifen aus vier Teilen: Restmüll 6 cm, Bio 4,5 cm, Papier 3 cm, Glas 1,5 cm.', 'Tira de cuatro partes: basura común 6 cm, orgánica 4,5 cm, papel 3 cm, vidrio 1,5 cm.', 'Strip with four parts: general waste 6 cm, organic 4.5 cm, paper 3 cm, glass 1.5 cm.') }],
      felder: [
        zahl(t('Wie viel Prozent sind Restmüll?', '¿Qué porcentaje es basura común?', 'What percentage is general waste?'), 40, () => (100 * STREIFEN[0]) / summe(STREIFEN), { prozent: true, einheit: '%', fallen: [[6, t(r`Das ist die Länge in cm. Vergleiche mit den $15$ cm.`, r`Esa es la longitud en cm. Compárala con los $15$ cm.`, r`That is the length in cm. Compare it with the $15$ cm.`), () => STREIFEN[0]]] }),
        zahl(t('Wie viel Kilogramm Biomüll waren es?', '¿Cuántos kilogramos de basura orgánica fueron?', 'How many kilograms of organic waste were there?'), 72, () => (240 * STREIFEN[1]) / summe(STREIFEN), { einheit: 'kg', fallen: [[30, t('Das ist der Anteil in Prozent.', 'Ese es el porcentaje.', 'That is the percentage.'), () => (100 * STREIFEN[1]) / summe(STREIFEN)]] }),
        zahl(t(r`Die Familie malt den Streifen für ein Plakat neu. Er soll jetzt $1$ m lang sein. Wie lang wird der Teil für Papier?`, r`La familia vuelve a dibujar la tira para un póster. Ahora debe medir $1$ m. ¿Cuánto mide la parte del papel?`, r`The family redraws the strip for a poster. It should now be $1$ m long. How long is the part for paper?`), 20, () => (100 * STREIFEN[2]) / summe(STREIFEN), { einheit: 'cm', fallen: [[88, t(r`Der Streifen wird nicht überall um dieselbe Länge größer. Die Anteile bleiben gleich.`, r`No se suma la misma longitud en todas partes. Las partes conservan su porcentaje.`, r`You do not add the same length everywhere. The shares stay the same.`), () => 3 + (100 - 15)]] }),
      ],
      tipp: t(r`Der ganze Streifen steht für $\pz{100}$. Wie viel cm sind $\pz{10}$?`, r`La tira entera representa el $\pz{100}$. ¿Cuántos cm son el $\pz{10}$?`, r`The whole strip stands for $\pz{100}$. How many cm is $\pz{10}$?`),
      schritte: [
        s(t('Restmüll', 'Basura común', 'General waste'), r`$$6\geteilt15=0.4=\pz{40}$$`),
        s(t('Biomüll', 'Basura orgánica', 'Organic waste'), r`$$4.5\geteilt15=0.3=\pz{30}$$`, r`$$0.3\mal240=72$$`),
        s(t('Plakat', 'Póster', 'Poster'), t(r`Papier hat $3\geteilt15=0.2=\pz{20}$. Der neue Streifen ist $100$ cm lang:`, r`El papel es $3\geteilt15=0.2=\pz{20}$. La tira nueva mide $100$ cm:`, r`Paper is $3\geteilt15=0.2=\pz{20}$. The new strip is $100$ cm long:`), r`$$0.2\mal100=20$$`),
      ] },
    { id: 'museum', niveau: 2, punkte: 5, rechner: true,
      titel: t('Wie lange bleiben die Gäste?', '¿Cuánto se quedan los visitantes?', 'How long do visitors stay?'),
      aufgabe: [t(r`Ein kleines Museum notiert bei $50$ Gästen, wie viele Minuten sie bleiben. Die Klasse $20$–$40$ bedeutet: mindestens $20$ und weniger als $40$ Minuten.`, r`Un museo pequeño anota cuántos minutos se quedan $50$ visitantes. El intervalo $20$–$40$ significa: al menos $20$ y menos de $40$ minutos.`, r`A small museum notes how many minutes $50$ visitors stay. The class $20$–$40$ means: at least $20$ and less than $40$ minutes.`),
        { tabelle: [[t('Minuten', 'Minutos', 'Minutes'), ...KLASSEN.map(([a, b]) => `${a}–${b}`)], [t('Gäste', 'Visitantes', 'Visitors'), ...KLASSEN.map((q) => String(q[2]))]] },
        t(r`Später fällt der Kassiererin ein: Die $15$ Gäste in der Klasse $20$–$40$ waren eine Gruppe und blieben alle genau $36$ Minuten.`, r`Más tarde, la cajera recuerda: los $15$ visitantes del intervalo $20$–$40$ eran un grupo y se quedaron todos exactamente $36$ minutos.`, r`Later the cashier remembers: the $15$ visitors in the class $20$–$40$ were a group, and all of them stayed exactly $36$ minutes.`)],
      felder: [
        zahl(t('Schätze den Mittelwert zuerst nur mit der Tabelle, also mit den Klassenmitten.', 'Estima la media primero solo con la tabla, es decir, con los centros de los intervalos.', 'First estimate the mean from the table only, using the midpoints of the classes.'), 42.4, () => summe(KLASSEN.flatMap(([a, b, n]) => Array(n).fill((a + b) / 2))) / 50, { einheit: 'min', fallen: [[40, t('Du hast nur die Klassenmitten gemittelt. In den Klassen sind aber verschieden viele Gäste.', 'Solo hiciste la media de los centros. Pero en cada intervalo hay un número distinto de visitantes.', 'You only averaged the midpoints. But the classes contain different numbers of visitors.'), () => summe(KLASSEN.map(([a, b]) => (a + b) / 2)) / 4], [52.4, t('Du hast mit dem oberen Rand der Klassen gerechnet.', 'Calculaste con el extremo superior de los intervalos.', 'You used the upper ends of the classes.'), () => summe(KLASSEN.map(([, b, n]) => b * n)) / 50]] }),
        zahl(t('Wie viele Minuten hast du für die Gruppe insgesamt zu wenig gerechnet?', '¿Cuántos minutos contaste de menos para todo el grupo?', 'How many minutes too few did you count for the group altogether?'), 90, () => summe(Array(15).fill(36)) - summe(Array(15).fill(30)), { einheit: 'min', fallen: [[6, t('So viel fehlt bei einem einzigen Gast.', 'Eso es lo que falta con un solo visitante.', 'That is what is missing for a single visitor.'), () => 36 - 30]] }),
        zahl(t('Verbessere deine Schätzung für den Mittelwert aller Gäste.', 'Mejora tu estimación de la media de todos los visitantes.', 'Improve your estimate of the mean for all the visitors.'), 44.2, () => summe(KLASSEN.flatMap(([a, b, n]) => Array(n).fill(a === 20 ? 36 : (a + b) / 2))) / 50, { einheit: 'min', fallen: [[48.4, t(r`Nur $15$ von $50$ Gästen blieben länger als gedacht, nicht alle.`, r`Solo $15$ de $50$ visitantes se quedaron más de lo pensado, no todos.`, r`Only $15$ out of $50$ visitors stayed longer than assumed, not all of them.`), () => 42.4 + 36 - 30]] }),
      ],
      tipp: t(r`Die Klassenmitten sind $10$, $30$, $50$ und $70$. Rechne mit der Summe aller Minuten.`, r`Los centros son $10$, $30$, $50$ y $70$. Trabaja con la suma de todos los minutos.`, r`The midpoints are $10$, $30$, $50$ and $70$. Work with the total of all the minutes.`),
      schritte: [
        s(t('Erste Schätzung', 'Primera estimación', 'First estimate'), r`$$\begin{aligned}&7\mal10+15\mal30\\&+18\mal50+10\mal70=2120\end{aligned}$$`, r`$$2120\geteilt50=42.4$$`),
        s(t('Die Gruppe', 'El grupo', 'The group'), t(r`Du hast für jeden $30$ statt $36$ Minuten gerechnet:`, r`Para cada uno contaste $30$ minutos en vez de $36$:`, r`For each one you used $30$ instead of $36$ minutes:`), r`$$15\mal(36-30)=90$$`),
        s(t('Bessere Schätzung', 'Mejor estimación', 'Better estimate'), r`$$(2120+90)\geteilt50=44.2$$`),
      ] },
    { id: 'haeuser', niveau: 2, punkte: 4, rechner: false,
      titel: t('Doppelt so viele Häuser?', '¿El doble de casas?', 'Twice as many houses?'),
      aufgabe: [t(r`Eine Baufirma wirbt: „Wir haben doppelt so viele Häuser gebaut wie im Vorjahr!“ Im Bild ist das zweite Haus doppelt so hoch und doppelt so breit wie das erste.`, r`Una constructora anuncia: «¡Construimos el doble de casas que el año anterior!». En el dibujo, la segunda casa es el doble de alta y el doble de ancha que la primera.`, r`A building company advertises: “We have built twice as many houses as last year!” In the picture the second house is twice as high and twice as wide as the first.`),
        { figur: { x: [-2, 10], y: [-0.5, 4.6], flaechen: [H1.f, { ...H2.f, stil: 'sek' }], strecken: [...H1.s, ...H2.s] }, alt: t('Zwei Häuser mit derselben Form. Das rechte ist doppelt so hoch und doppelt so breit wie das linke.', 'Dos casas de la misma forma. La de la derecha es el doble de alta y el doble de ancha que la de la izquierda.', 'Two houses of the same shape. The one on the right is twice as high and twice as wide as the one on the left.') }],
      felder: [
        zahl(t('Wievielmal so groß ist die Fläche des zweiten Hauses im Bild?', 'En el dibujo, ¿cuántas veces el área de la primera casa tiene la segunda?', 'How many times as large is the area of the second house in the picture?'), 4, () => { const f = (e) => Math.abs(e.reduce((z, [x, y], i) => { const [u, v] = e[(i + 1) % e.length]; return z + x * v - u * y; }, 0)) / 2; return f(H2.f.ecken) / f(H1.f.ecken); }, { fallen: [[2, t('Doppelt so breit gibt schon das Doppelte. Doppelt so hoch verdoppelt noch einmal.', 'El doble de ancho ya da el doble. El doble de alto lo duplica otra vez.', 'Twice as wide already doubles it. Twice as high doubles it again.'), () => 4 / 2]] }),
        zahl(t(r`Für dreimal so viele Häuser macht die Firma das kleine Haus $3$-mal so hoch und $3$-mal so breit. Wievielmal so groß wird seine Fläche?`, r`Para mostrar el triple de casas, la empresa dibuja la casa pequeña $3$ veces más alta y $3$ veces más ancha. ¿Por cuánto se multiplica su área?`, r`To show three times as many houses, the company makes the small house $3$ times as high and $3$ times as wide. How many times as large does its area become?`), 9, () => { let n = 0; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) n++; return n; }, { fallen: [[6, t('Höhe und Breite werden multipliziert, nicht addiert.', 'El alto y el ancho se multiplican, no se suman.', 'Height and width are multiplied, not added.'), () => 3 + 3]] }),
        wahl(t('Wie zeigt man eine Verdopplung ehrlich?', '¿Cómo se muestra con honestidad que algo se duplicó?', 'How can you show doubling honestly?'), [t('ein Haus, in alle Richtungen doppelt so groß', 'una casa del doble de tamaño en todas las direcciones', 'one house, twice as large in every direction'), t('zwei gleich große Häuser nebeneinander', 'dos casas iguales, una al lado de la otra', 'two houses of the same size side by side'), t('ein Haus in einer kräftigeren Farbe', 'una casa de un color más fuerte', 'one house in a stronger colour')], 1, 'begriff', { warum: [t('Genau das täuscht: Die Fläche wird viermal so groß.', 'Justo eso engaña: el área se hace cuatro veces mayor.', 'That is exactly what misleads: the area becomes four times as large.'), null, t('An der Farbe kann man keine Anzahl ablesen.', 'El color no permite leer ninguna cantidad.', 'You cannot read a number from a colour.')] }),
      ],
      tipp: t('Wie viele kleine Häuser passen von der Fläche her in das große?', 'Según el área, ¿cuántas casas pequeñas caben en la grande?', 'Going by area, how many small houses fit into the large one?'),
      schritte: [
        s(t('Fläche', 'Área', 'Area'), t('Breite mal zwei und Höhe mal zwei:', 'Ancho por dos y alto por dos:', 'Width times two and height times two:'), r`$$2\mal2=4$$`),
        s(t('Verdreifacht', 'Triplicado', 'Tripled'), r`$$3\mal3=9$$`),
        s(t('Ehrlich zeichnen', 'Dibujar con honestidad', 'Drawing honestly'), t('Zwei gleich große Häuser haben zusammen genau die doppelte Fläche. So passt das Bild zur Zahl.', 'Dos casas iguales tienen juntas exactamente el doble de área. Así el dibujo corresponde al número.', 'Two houses of the same size have exactly twice the area together. That way the picture matches the number.')),
      ] },
    { id: 'eisdielen', niveau: 3, punkte: 5, rechner: true,
      titel: t('Zwei Eisdielen', 'Dos heladerías', 'Two ice cream parlours'),
      aufgabe: [t(r`Die Eisdiele Polar wirbt mit diesem Bild. Es zeigt die verkauften Kugeln an einem Samstag: $650$ bei Polar und $620$ bei Vanilla. Die Achse beginnt bei $600$.`, r`La heladería Polar hace publicidad con este dibujo. Muestra las bolas de helado vendidas un sábado: $650$ en Polar y $620$ en Vanilla. El eje empieza en $600$.`, r`The ice cream parlour Polar uses this picture in an advert. It shows the scoops sold on a Saturday: $650$ at Polar and $620$ at Vanilla. The axis starts at $600$.`),
        { figur: saeulen([620, 650], ['Vanilla', 'Polar'], 600, 50, [600, 620, 640]), alt: t('Säulendiagramm mit einer Achse ab 600. Die Säule von Vanilla reicht bis 620, die Säule von Polar bis 650 und sieht viel höher aus.', 'Diagrama de columnas con un eje que empieza en 600. La columna de Vanilla llega a 620; la de Polar, a 650 y parece mucho más alta.', 'Bar chart with an axis starting at 600. The bar for Vanilla reaches 620, the bar for Polar reaches 650 and looks much higher.') }],
      felder: [
        zahl(t('Wievielmal so hoch wie die Säule von Vanilla ist die Säule von Polar im Bild?', 'En el dibujo, ¿cuántas veces la altura de la columna de Vanilla mide la de Polar?', 'How many times as high as the bar for Vanilla is the bar for Polar in the picture?'), 2.5, () => (650 - 600) / (620 - 600), { fallen: [[1.05, t(r`So wäre es bei einer Achse ab $0$. Im Bild fehlen die ersten $600$.`, r`Así sería con un eje desde $0$. En el dibujo faltan los primeros $600$.`, r`That would be right for an axis from $0$. In the picture the first $600$ are missing.`), () => 650 / 620]] }),
        zahl(t('Wie viel Prozent mehr hat Polar wirklich verkauft? Runde auf eine Nachkommastelle.', '¿Qué porcentaje más vendió Polar en realidad? Redondea a un decimal.', 'By what percentage did Polar really sell more? Round to one decimal place.'), 4.8, () => 100 * (650 / 620 - 1), { tol: 0.06, prozent: true, einheit: '%', fallen: [[150, t('So sieht es im Bild aus. Rechne mit den echten Zahlen.', 'Eso es lo que parece en el dibujo. Calcula con los números reales.', 'That is how it looks in the picture. Use the real numbers.'), () => 100 * (50 / 20 - 1)]] }),
        zahl(t('Polar möchte lieber, dass seine Säule genau doppelt so hoch aussieht. Bei welcher Zahl müsste die Achse beginnen?', 'Polar prefiere que su columna parezca exactamente el doble de alta. ¿En qué número tendría que empezar el eje?', 'Polar would rather have its bar look exactly twice as high. At what number would the axis have to start?'), 590, (m) => m.nullstellen((x) => 650 - x - 2 * (620 - x), 0, 610)[0]),
      ],
      tipp: t(r`Im Bild siehst du nur das Stück über $600$. Für die letzte Frage nennst du den Beginn der Achse $x$. Dann sind die Säulen $620-x$ und $650-x$ hoch.`, r`En el dibujo solo ves la parte por encima de $600$. Para la última pregunta, llama $x$ al inicio del eje. Entonces las columnas miden $620-x$ y $650-x$.`, r`In the picture you only see the part above $600$. For the last question, call the start of the axis $x$. Then the bars are $620-x$ and $650-x$ high.`),
      schritte: [
        s(t('Im Bild', 'En el dibujo', 'In the picture'), r`$$650-600=50$$`, r`$$620-600=20$$`, r`$$50\geteilt20=2.5$$`),
        s(t('In Wirklichkeit', 'En realidad', 'In reality'), t(r`Es sind $30$ Kugeln mehr, verglichen mit $620$:`, r`Son $30$ bolas más, comparadas con $620$:`, r`It is $30$ scoops more, compared with $620$:`), r`$$30\geteilt620\approx0.048=\pz{4.8}$$`),
        s(t('Doppelt so hoch', 'El doble de alta', 'Twice as high'), t(r`Der Unterschied ist $30$. Die kleine Säule muss also auch genau $30$ hoch sein:`, r`La diferencia es $30$. La columna pequeña también debe medir, entonces, exactamente $30$:`, r`The difference is $30$. So the small bar must also be exactly $30$ high:`), r`$$620-x=30$$`, r`$$x=590$$`),
      ] },
  ],
};
