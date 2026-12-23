import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

/** Prozentstreifen von 0 bis `bis` Prozent: teile [[von, nach, Stil oder 'leer', Name], …], oben und unten [[Stelle in Prozent, Text], …] */
const streifen = ({ bis = 100, teile = [], oben = [], unten = [] }) => {
  const p = bis / 296, h = 34 * p, linie = (von, nach) => ({ von, nach, stil: 'achse' });
  return { x: [-22 * p, bis + 22 * p], y: [-30 * p, h + (oben.length ? 28 : 6) * p],
    flaechen: teile.filter((q) => q[2] !== 'leer').map(([a, b, stil]) => ({ ecken: [[a, 0], [b, 0], [b, h], [a, h]], stil })),
    strecken: [linie([0, 0], [bis, 0]), linie([0, h], [bis, h]), ...[...new Set([0, bis, ...teile.flatMap(([a, b]) => [a, b])])].map((x) => linie([x, 0], [x, h])), ...unten.map(([x]) => linie([x, -5 * p], [x, 0])), ...oben.map(([x]) => linie([x, h], [x, h + 5 * p]))],
    texte: [...teile.filter((q) => q[3]).map(([a, b, , n]) => ({ p: [(a + b) / 2, h / 2], n, lage: 'm' })), ...oben.map(([x, n]) => ({ p: [x, h + 3 * p], n, lage: 'o' })), ...unten.map(([x, n]) => ({ p: [x, -4 * p], n, lage: 'u' }))] };
};
const pz = (n) => t(`${n} %`, `${n} %`, `${n}%`);
/** Wert nach mehreren Änderungen in Prozent, jede vom gerade erreichten Wert */
const nach = (start, ...aenderungen) => aenderungen.reduce((w, p) => w + (w / 100) * p, start);
/** Startwert zu einem Endwert, durch Probieren statt durch Teilen */
const vorher = (m, ende, ...aenderungen) => m.nullstellen((x) => nach(x, ...aenderungen) - ende, 0, 5 * ende)[0];

export default {
  id: 'prozentrechnung', reihe: 100, bereich: 'prozente', farbe: 'gruen', vorher: ['proportional-antiproportional'],
  slug: t('prozentrechnung', 'porcentajes', 'percentages'),
  titel: t('Prozente und Veränderungen', 'Porcentajes y variaciones', 'Percentages and percentage change'),
  kurz: t(
    'Anteil, Ganzes und Prozentsatz finden, Zunahme und Abnahme mit einem Faktor rechnen, auch rückwärts.',
    'Hallar la parte, el total y el porcentaje, y calcular aumentos y descuentos con un factor, también hacia atrás.',
    'Finding the part, the whole and the percentage, and working out increases and decreases with a multiplier, also backwards.',
  ),
  suche: t(
    'Prozent Prozentrechnung Grundwert Prozentwert Prozentsatz Dreisatz Rabatt Mehrwertsteuer Preiserhöhung Preissenkung Wachstumsfaktor Änderungsfaktor Prozentstreifen netto brutto rückwärts',
    'porcentaje tanto por ciento total parte regla de tres descuento rebaja IVA impuesto aumento factor de variación precio neto bruto hacia atrás',
    'percent percentage whole part discount sale VAT tax increase decrease multiplier reverse percentages net gross percentage bar',
  ),
  merke: [
    { titel: t('Drei Größen', 'Tres cantidades', 'Three quantities'), text: [
      t(r`Prozent heißt „von hundert“: $\pz{1}=\frac{1}{100}=0.01$. Das **Ganze** ist immer $\pz{100}$. Es heißt **Grundwert** $G$. Der Teil davon heißt **Prozentwert** $W$, sein Anteil **Prozentsatz** $p$.`, r`Por ciento significa «de cada cien»: $\pz{1}=\frac{1}{100}=0.01$. El **total** es siempre el $\pz{100}$. Lo llamamos $G$. La **parte** se llama $W$ y su **porcentaje**, $p$.`, r`Per cent means “out of a hundred”: $\pz{1}=\frac{1}{100}=0.01$. The **whole** is always $\pz{100}$. We call it $G$. The **part** is called $W$ and its **percentage** $p$.`),
      t(r`Beispiel: In einem Beet stehen $50$ Tulpen, $14$ davon sind gelb. Das sind $14\geteilt50=0.28=\pz{28}$.`, r`Ejemplo: en un jardín hay $50$ tulipanes y $14$ son amarillos. Es decir, $14\geteilt50=0.28=\pz{28}$.`, r`Example: there are $50$ tulips in a flower bed, and $14$ of them are yellow. That is $14\geteilt50=0.28=\pz{28}$.`),
      { figur: streifen({ teile: [[0, 28, ''], [28, 100, 'leer']], oben: [[0, '0'], [28, 'W = 14'], [100, 'G = 50']], unten: [[0, pz(0)], [28, pz(28)], [100, pz(100)]] }), alt: t('Streifen von 0 % bis 100 %. Über 100 % steht der Grundwert G = 50, über 28 % der Prozentwert W = 14. Der Teil bis 28 % ist gefärbt.', 'Tira de 0 % a 100 %. Sobre el 100 % está el total G = 50 y sobre el 28 %, la parte W = 14. La zona hasta el 28 % está coloreada.', 'Bar from 0% to 100%. Above 100% is the whole G = 50, above 28% the part W = 14. The section up to 28% is shaded.') },
      r`$$W=G\mul p$$`, r`$$p=\frac{W}{G}\qquad G=\frac{W}{p}$$`,
      t(r`Schreib $p$ dabei als Dezimalzahl, zum Beispiel $0.28$ statt $\pz{28}$.`, r`Escribe $p$ como número decimal, por ejemplo $0.28$ en vez de $\pz{28}$.`, r`Write $p$ as a decimal here, for example $0.28$ instead of $\pz{28}$.`),
    ] },
    { titel: t('Mehr oder weniger: der Faktor', 'Más o menos: el factor', 'More or less: the multiplier'), text: [
      t(r`Kommen $\pz{15}$ dazu, hast du danach $\pz{115}$ vom alten Wert. Du rechnest mal $1.15$. Gehen $\pz{15}$ weg, bleiben $\pz{85}$. Du rechnest mal $0.85$.`, r`Si se suma un $\pz{15}$, después tienes el $\pz{115}$ del valor inicial: multiplicas por $1.15$. Si se quita un $\pz{15}$, queda el $\pz{85}$: multiplicas por $0.85$.`, r`If $\pz{15}$ is added, you then have $\pz{115}$ of the old value: you multiply by $1.15$. If $\pz{15}$ is taken away, $\pz{85}$ is left: you multiply by $0.85$.`),
      { figur: streifen({ bis: 115, teile: [[0, 100, '', t('alter Wert', 'valor inicial', 'old value')], [100, 115, 'sek']], unten: [[0, pz(0)], [100, pz(100)]], oben: [[115, pz(115)]] }), alt: t('Streifen: Der alte Wert reicht von 0 % bis 100 %. Rechts kommt ein kleines Stück dazu, es endet bei 115 %.', 'Tira: el valor inicial va de 0 % a 100 %. A la derecha se añade un trozo pequeño que termina en 115 %.', 'Bar: the old value goes from 0% to 100%. A small piece is added on the right and ends at 115%.') },
      t(r`Eine Veränderung berechnest du so: neuer Wert geteilt durch alter Wert. Aus $1.15$ wird $+\pz{15}$, aus $0.85$ wird $-\pz{15}$.`, r`Una variación se calcula así: valor nuevo entre valor inicial. De $1.15$ sale $+\pz{15}$; de $0.85$ sale $-\pz{15}$.`, r`You work out a change like this: new value divided by old value. $1.15$ means $+\pz{15}$, and $0.85$ means $-\pz{15}$.`),
    ] },
    { titel: t('Mehrere Änderungen und rückwärts', 'Varios cambios y hacia atrás', 'Several changes, and backwards'), text: [
      t(r`Bei Änderungen nacheinander **multiplizierst** du die Faktoren. Erst $-\pz{40}$, dann $+\pz{50}$ ergibt $0.6\mal1.5=0.9$. Am Ende fehlen also $\pz{10}$, obwohl $50$ mehr ist als $40$. Denn die zweite Änderung geht von einem kleineren Wert aus.`, r`Si hay varios cambios seguidos, **multiplicas** los factores. Primero $-\pz{40}$ y luego $+\pz{50}$ da $0.6\mal1.5=0.9$. Al final falta un $\pz{10}$, aunque $50$ es más que $40$. Es que el segundo cambio parte de un valor menor.`, r`For changes one after the other you **multiply** the multipliers. First $-\pz{40}$, then $+\pz{50}$ gives $0.6\mal1.5=0.9$. In the end $\pz{10}$ is missing, although $50$ is more than $40$. This is because the second change starts from a smaller value.`),
      t(r`Suchst du den **alten** Wert, **teilst** du den neuen Wert durch den Faktor.`, r`Si buscas el valor **inicial**, **divides** el valor nuevo entre el factor.`, r`If you want the **old** value, you **divide** the new value by the multiplier.`),
      t(r`So ist es auch bei der **Mehrwertsteuer**. Sie wird zum Preis ohne Steuer dazugerechnet, in Deutschland meist $\pz{19}$. Mit Steuer: mal $1.19$. Wieder ohne Steuer: geteilt durch $1.19$.`, r`Así funciona también el **IVA**. Se suma al precio sin impuesto; en Alemania suele ser el $\pz{19}$. Con impuesto: por $1.19$. Otra vez sin impuesto: entre $1.19$.`, r`**VAT** works the same way. It is added to the price without tax, in Germany usually $\pz{19}$. With tax: times $1.19$. Back to the price without tax: divided by $1.19$.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`In einem Bienenstock leben im April $20000$ Bienen. Bis Juni werden es $\pz{60}$ mehr, danach bis Oktober $\pz{45}$ weniger. Wie viele Bienen sind es im Oktober? Um wie viel Prozent hat sich die Zahl seit April verändert?`, r`En una colmena viven $20000$ abejas en abril. Hasta junio aumentan un $\pz{60}$ y después, hasta octubre, disminuyen un $\pz{45}$. ¿Cuántas abejas hay en octubre? ¿En qué porcentaje cambió el número desde abril?`, r`In April $20000$ bees live in a hive. By June there are $\pz{60}$ more, and then by October $\pz{45}$ fewer. How many bees are there in October? By what percentage has the number changed since April?`)],
    schritte: [
      s(t('Faktoren finden', 'Hallar los factores', 'Find the multipliers'), t(r`Mehr: $\pz{100}+\pz{60}=\pz{160}$, also mal $1.6$. Weniger: $\pz{100}-\pz{45}=\pz{55}$, also mal $0.55$.`, r`Más: $\pz{100}+\pz{60}=\pz{160}$, así que por $1.6$. Menos: $\pz{100}-\pz{45}=\pz{55}$, así que por $0.55$.`, r`More: $\pz{100}+\pz{60}=\pz{160}$, so times $1.6$. Fewer: $\pz{100}-\pz{45}=\pz{55}$, so times $0.55$.`)),
      s(t('Nacheinander rechnen', 'Calcular paso a paso', 'One after the other'), r`$$20000\mal1.6=32000$$`, r`$$32000\mal0.55=17600$$`),
      s(t('Gesamte Veränderung', 'Variación total', 'Total change'), t(r`Beide Faktoren zusammen:`, r`Los dos factores juntos:`, r`Both multipliers together:`), r`$$1.6\mal0.55=0.88$$`, t(r`Es sind noch $\pz{88}$, also $\pz{12}$ weniger.`, r`Queda el $\pz{88}$, es decir, un $\pz{12}$ menos.`, r`$\pz{88}$ is left, so $\pz{12}$ fewer.`)),
    ],
    antwort: t(r`Im Oktober sind es $17600$ Bienen. Das sind $\pz{12}$ weniger als im April.`, r`En octubre hay $17600$ abejas, un $\pz{12}$ menos que en abril.`, r`In October there are $17600$ bees. That is $\pz{12}$ fewer than in April.`),
  },
  fehler: [
    { titel: t('Prozentsätze addiert', 'Sumar los porcentajes', 'Adding the percentages'), text: [t(r`Erst $+\pz{50}$, dann $+\pz{20}$ sind nicht $+\pz{70}$. Es gilt $1.5\mal1.2=1.8$, also $+\pz{80}$.`, r`Primero $+\pz{50}$ y luego $+\pz{20}$ no es $+\pz{70}$. Se cumple $1.5\mal1.2=1.8$, es decir, $+\pz{80}$.`, r`First $+\pz{50}$, then $+\pz{20}$ is not $+\pz{70}$. We have $1.5\mal1.2=1.8$, so $+\pz{80}$.`)] },
    { titel: t('Rückwärts vom falschen Wert gerechnet', 'Volver atrás desde el valor equivocado', 'Going backwards from the wrong value'), text: [t(r`Nach $\pz{40}$ Rabatt kostet etwas $90$ €. Der alte Preis ist nicht $90\mal1.4=126$ €. Die $90$ € sind $\pz{60}$ vom alten Preis: $90\geteilt0.6=150$ €.`, r`Con un $\pz{40}$ de descuento, algo cuesta $90$ €. El precio inicial no es $90\mal1.4=126$ €. Los $90$ € son el $\pz{60}$ del precio inicial: $90\geteilt0.6=150$ €.`, r`After a discount of $\pz{40}$ something costs $90$ €. The old price is not $90\mal1.4=126$ €. The $90$ € are $\pz{60}$ of the old price: $90\geteilt0.6=150$ €.`)] },
    { titel: t('„Um“ und „auf“ verwechselt', 'Confundir «bajar un tanto» con «bajar a un tanto»', 'Mixing up “by” and “to”'), text: [t(r`Sinkt ein Preis **um** $\pz{30}$, bleiben $\pz{70}$. Sinkt er **auf** $\pz{30}$, bleiben nur $\pz{30}$.`, r`Si un precio baja **un** $\pz{30}$, queda el $\pz{70}$. Si baja **al** $\pz{30}$, solo queda el $\pz{30}$.`, r`If a price falls **by** $\pz{30}$, $\pz{70}$ is left. If it falls **to** $\pz{30}$, only $\pz{30}$ is left.`)] },
  ],
  aufgaben: [
    { id: 'speicher', niveau: 1, punkte: 4, rechner: false,
      titel: t('Der Speicher ist fast voll', 'La memoria está casi llena', 'Storage almost full'),
      aufgabe: [t(r`Ein Handy hat $120$ GB Speicher. Fotos belegen $30$ GB, Apps belegen $\pz{40}$ des Speichers. Der Rest ist frei.`, r`Un celular tiene $120$ GB de memoria. Las fotos ocupan $30$ GB y las aplicaciones, el $\pz{40}$ de la memoria. El resto está libre.`, r`A phone has $120$ GB of storage. Photos take up $30$ GB and apps take up $\pz{40}$ of the storage. The rest is free.`),
        { figur: streifen({ teile: [[0, 25, '', t('Fotos', 'Fotos', 'Photos')], [25, 65, 'sek', 'Apps'], [65, 100, 'leer', t('frei', 'libre', 'free')]], oben: [[0, '0'], [25, '30'], [100, '120']], unten: [[0, pz(0)], [25, '?'], [100, pz(100)]] }), alt: t('Streifen für 120 GB. Der erste Teil sind die Fotos bis 30 GB, der zugehörige Prozentsatz ist gesucht. Danach kommen Apps und freier Platz.', 'Tira que representa 120 GB. La primera parte son las fotos, hasta 30 GB; falta su porcentaje. Después vienen las aplicaciones y el espacio libre.', 'Bar for 120 GB. The first part is photos up to 30 GB; the matching percentage is missing. Then come apps and free space.') }],
      felder: [
        zahl(t('Wie viel Prozent des Speichers belegen die Fotos?', '¿Qué porcentaje de la memoria ocupan las fotos?', 'What percentage of the storage do the photos take up?'), 25, (m) => m.nullstellen((p) => (120 / 100) * p - 30, 0, 100)[0], { prozent: true, einheit: '%', fallen: [[30, t(r`$30$ GB sind nicht $\pz{30}$. Das Ganze ist $120$ GB.`, r`$30$ GB no son el $\pz{30}$. El total es $120$ GB.`, r`$30$ GB is not $\pz{30}$. The whole is $120$ GB.`), () => 30]] }),
        zahl(t('Wie viel belegen die Apps?', '¿Cuánto ocupan las aplicaciones?', 'How much do the apps take up?'), 48, () => (120 / 100) * 40, { einheit: 'GB', fallen: [[40, t(r`$\pz{40}$ sind nicht $40$ GB. Rechne $\pz{40}$ von $120$ GB.`, r`El $\pz{40}$ no son $40$ GB. Calcula el $\pz{40}$ de $120$ GB.`, r`$\pz{40}$ is not $40$ GB. Work out $\pz{40}$ of $120$ GB.`), () => 40]] }),
        zahl(t('Wie viel ist frei?', '¿Cuánto queda libre?', 'How much is free?'), 42, () => 120 - 30 - 1.2 * 40, { einheit: 'GB', fallen: [[35, t(r`Das ist der Anteil in Prozent. Gesucht sind GB.`, r`Ese es el porcentaje. Se piden GB.`, r`That is the percentage. The question asks for GB.`), () => 100 - 25 - 40]] }),
        zahl(t(r`Auf einem Tablet belegen $30$ GB Fotos nur $\pz{12}$. Wie groß ist sein Speicher?`, r`En una tableta, $30$ GB de fotos ocupan solo el $\pz{12}$. ¿Cuánta memoria tiene?`, r`On a tablet, $30$ GB of photos take up only $\pz{12}$. How big is its storage?`), 250, (m) => m.nullstellen((g) => (g / 100) * 12 - 30, 0, 1000)[0], { einheit: 'GB', fallen: [[3.6, t(r`Das sind $\pz{12}$ von $30$ GB. Hier sind $30$ GB aber der Teil.`, r`Eso es el $\pz{12}$ de $30$ GB. Pero aquí $30$ GB son la parte.`, r`That is $\pz{12}$ of $30$ GB. But here $30$ GB is the part.`), () => (30 / 100) * 12]] }),
      ],
      tipp: t(r`Frag dich jedes Mal: Was sind die $\pz{100}$?`, r`Pregúntate cada vez: ¿cuál es el $\pz{100}$?`, r`Ask yourself each time: what is the $\pz{100}$?`),
      schritte: [
        s(t('Fotos', 'Fotos', 'Photos'), r`$$30\geteilt120=0.25=\pz{25}$$`),
        s(t('Apps', 'Aplicaciones', 'Apps'), r`$$120\mal0.4=48$$`),
        s(t('Frei', 'Libre', 'Free'), r`$$120-30-48=42$$`),
        s(t('Tablet', 'Tableta', 'Tablet'), t(r`Jetzt fehlt das Ganze. $30$ GB sind $\pz{12}$:`, r`Ahora falta el total. $30$ GB son el $\pz{12}$:`, r`Now the whole is missing. $30$ GB is $\pz{12}$:`), r`$$30\geteilt0.12=250$$`),
      ] },
    { id: 'kopierer', niveau: 1, punkte: 4, rechner: false,
      titel: t('Zoom am Kopierer', 'El zoom de la fotocopiadora', 'Zoom on the photocopier'),
      aufgabe: [t(r`Ein Kopierer kann Bilder größer oder kleiner machen. Bei Zoom $\pz{100}$ bleibt jede Länge gleich. Es geht hier immer um die Länge.`, r`Una fotocopiadora puede ampliar o reducir imágenes. Con un zoom del $\pz{100}$, las longitudes no cambian. Aquí hablamos siempre de la longitud.`, r`A photocopier can make pictures larger or smaller. At zoom $\pz{100}$ every length stays the same. All the questions here are about length.`)],
      felder: [
        zahl(t(r`Ein Bild soll um $\pz{35}$ länger werden. Mit welchem Faktor multipliziert der Kopierer?`, r`Una imagen debe quedar un $\pz{35}$ más larga. ¿Por qué factor multiplica la fotocopiadora?`, r`A picture is to become $\pz{35}$ longer. Which multiplier does the photocopier use?`), 1.35, () => nach(1, 35), { fallen: [[0.35, t('Damit würde das Bild viel kürzer. Das alte Bild gehört noch dazu.', 'Así la imagen quedaría mucho más corta. Falta contar la imagen inicial.', 'That would make the picture much shorter. The old picture still counts.'), () => 35 / 100]] }),
        zahl(t(r`Der Zoom steht auf $\pz{70}$. Um wie viel Prozent wird das Bild kürzer?`, r`El zoom está al $\pz{70}$. ¿En qué porcentaje se acorta la imagen?`, r`The zoom is set to $\pz{70}$. By what percentage does the picture get shorter?`), 30, () => 100 - 70, { prozent: true, einheit: '%', fallen: [[70, t(r`$\pz{70}$ bleiben übrig. Gefragt ist, was fehlt.`, r`El $\pz{70}$ es lo que queda. Se pide lo que falta.`, r`$\pz{70}$ is what is left. The question asks what is missing.`), () => 70]] }),
        zahl(t(r`Aus $20$ cm werden $17$ cm. Welcher Faktor ist das?`, r`De $20$ cm se pasa a $17$ cm. ¿Qué factor es?`, r`$20$ cm becomes $17$ cm. Which multiplier is this?`), 0.85, (m) => m.nullstellen((q) => 20 * q - 17, 0, 5)[0], { fallen: [[0.15, t('So viel fehlt. Der Faktor sagt, was übrig bleibt.', 'Eso es lo que falta. El factor dice lo que queda.', 'That is how much is missing. The multiplier tells you what is left.'), () => 3 / 20]] }),
        zahl(t(r`Ein Plakat wird mit Zoom $\pz{320}$ kopiert. Um wie viel Prozent wird es länger?`, r`Un cartel se copia con un zoom del $\pz{320}$. ¿En qué porcentaje se alarga?`, r`A poster is copied at zoom $\pz{320}$. By what percentage does it get longer?`), 220, () => 320 - 100, { prozent: true, einheit: '%', fallen: [[320, t(r`Es wird **auf** $\pz{320}$ vergrößert. Die ersten $\pz{100}$ waren schon da.`, r`Se amplía **al** $\pz{320}$. El primer $\pz{100}$ ya estaba.`, r`It is enlarged **to** $\pz{320}$. The first $\pz{100}$ was already there.`), () => 320]] }),
      ],
      tipp: t(r`Denk an den Streifen: Das alte Bild ist $\pz{100}$ lang.`, r`Piensa en la tira: la imagen inicial mide el $\pz{100}$.`, r`Think of the bar: the old picture is $\pz{100}$ long.`),
      schritte: [
        s(t('Länger', 'Más larga', 'Longer'), r`$$\pz{100}+\pz{35}=\pz{135}=1.35$$`),
        s(t('Kürzer', 'Más corta', 'Shorter'), r`$$\pz{100}-\pz{70}=\pz{30}$$`),
        s(t('Neu durch alt', 'Nuevo entre inicial', 'New divided by old'), r`$$17\geteilt20=0.85$$`),
        s(t('Plakat', 'Cartel', 'Poster'), r`$$\pz{320}-\pz{100}=\pz{220}$$`),
      ] },
    { id: 'aprikosen', niveau: 2, punkte: 4, rechner: true,
      titel: t('Getrocknete Aprikosen', 'Albaricoques secos', 'Dried apricots'),
      aufgabe: [t(r`Frische Aprikosen wiegen $750$ g. Nach dem Trocknen sind es noch $180$ g. Danach liegen sie über Nacht im Wasser und wiegen am Morgen $225$ g.`, r`Unos albaricoques frescos pesan $750$ g. Después de secarse pesan $180$ g. Luego pasan la noche en agua y por la mañana pesan $225$ g.`, r`Fresh apricots weigh $750$ g. After drying, they weigh $180$ g. Then they are left in water overnight and weigh $225$ g in the morning.`)],
      felder: [
        zahl(t('Um wie viel Prozent werden sie beim Trocknen leichter?', '¿Qué porcentaje de peso pierden al secarse?', 'By what percentage do they get lighter when drying?'), 76, (m) => -m.nullstellen((p) => nach(750, p) - 180, -100, 100)[0], { prozent: true, einheit: '%', fallen: [[24, t('So viel Prozent bleiben übrig. Gefragt ist der Verlust.', 'Ese es el porcentaje que queda. Se pide lo que se pierde.', 'That is the percentage left. The question asks for the loss.'), () => (180 / 750) * 100]] }),
        zahl(t('Um wie viel Prozent werden sie im Wasser schwerer?', '¿Qué porcentaje de peso ganan en el agua?', 'By what percentage do they get heavier in the water?'), 25, (m) => m.nullstellen((p) => nach(180, p) - 225, -100, 100)[0], { prozent: true, einheit: '%', fallen: [[20, t(r`Du hast durch $225$ geteilt. Vor dem Einweichen waren es $180$ g.`, r`Dividiste entre $225$. Antes del remojo eran $180$ g.`, r`You divided by $225$. Before soaking they weighed $180$ g.`), () => (45 / 225) * 100], [6, t(r`Du hast mit den frischen Aprikosen verglichen. Vor dem Einweichen waren es $180$ g.`, r`Comparaste con los albaricoques frescos. Antes del remojo eran $180$ g.`, r`You compared with the fresh apricots. Before soaking they weighed $180$ g.`), () => (45 / 750) * 100]] }),
        zahl(t('Wie viel Prozent fehlen am Ende im Vergleich zu den frischen Aprikosen?', '¿Qué porcentaje falta al final en comparación con los albaricoques frescos?', 'What percentage is missing at the end compared with the fresh apricots?'), 70, () => (100 * (750 - 225)) / 750, { prozent: true, einheit: '%', fallen: [[51, t('Prozentsätze mit verschiedenen Grundwerten darf man nicht addieren oder abziehen.', 'No se pueden sumar ni restar porcentajes que tienen totales distintos.', 'You cannot add or subtract percentages that belong to different wholes.'), () => 76 - 25], [30, t('Das bleibt übrig.', 'Eso es lo que queda.', 'That is what is left.'), () => (225 / 750) * 100]] }),
      ],
      tipp: t('Teile jedes Mal den neuen Wert durch den Wert davor.', 'Divide cada vez el valor nuevo entre el valor anterior.', 'Each time, divide the new value by the value before.'),
      schritte: [
        s(t('Trocknen', 'Secado', 'Drying'), r`$$180\geteilt750=0.24$$`, t(r`Es bleiben $\pz{24}$. Verloren gehen:`, r`Queda el $\pz{24}$. Se pierde:`, r`$\pz{24}$ is left. The loss is:`), r`$$\pz{100}-\pz{24}=\pz{76}$$`),
        s(t('Einweichen', 'Remojo', 'Soaking'), r`$$225\geteilt180=1.25$$`, t(r`Das sind $\pz{25}$ mehr.`, r`Es un $\pz{25}$ más.`, r`That is $\pz{25}$ more.`)),
        s(t('Insgesamt', 'En total', 'Overall'), r`$$225\geteilt750=0.3$$`, r`$$\pz{100}-\pz{30}=\pz{70}$$`),
      ] },
    { id: 'rueckwaerts', niveau: 2, punkte: 4, rechner: true,
      titel: t('Wie war es vorher?', '¿Cómo era antes?', 'What was it before?'),
      aufgabe: [t(r`An einer Musikschule lernen $351$ Kinder. Das sind $\pz{8}$ mehr als im Vorjahr. Ein Gletscher ist heute $10.2$ km² groß. Das sind $\pz{15}$ weniger als vor zehn Jahren.`, r`En una escuela de música aprenden $351$ niños. Es un $\pz{8}$ más que el año anterior. Un glaciar mide hoy $10.2$ km². Es un $\pz{15}$ menos que hace diez años.`, r`$351$ children learn at a music school. That is $\pz{8}$ more than last year. A glacier covers $10.2$ km² today. That is $\pz{15}$ less than ten years ago.`)],
      felder: [
        zahl(t('Wie viele Kinder waren es im Vorjahr?', '¿Cuántos niños eran el año anterior?', 'How many children were there last year?'), 325, (m) => vorher(m, 351, 8), { fallen: [[322.92, t(r`Du hast $\pz{8}$ von der neuen Zahl abgezogen. Die $\pz{8}$ beziehen sich auf das Vorjahr.`, r`Restaste el $\pz{8}$ del número nuevo. El $\pz{8}$ se refiere al año anterior.`, r`You took $\pz{8}$ off the new number. The $\pz{8}$ refers to last year.`), () => nach(351, -8)]] }),
        zahl(t('Wie groß war der Gletscher vor zehn Jahren?', '¿Cuánto medía el glaciar hace diez años?', 'How large was the glacier ten years ago?'), 12, (m) => vorher(m, 10.2, -15), { einheit: 'km²', fallen: [[11.73, t(r`Du hast $\pz{15}$ von der heutigen Fläche dazugezählt. Heute sind es $\pz{85}$ der alten Fläche.`, r`Sumaste el $\pz{15}$ de la superficie actual. La de hoy es el $\pz{85}$ de la inicial.`, r`You added $\pz{15}$ of today's area. Today's area is $\pz{85}$ of the old one.`), () => nach(10.2, 15)]] }),
        zahl(t(r`Wie groß wäre er in zehn Jahren, wenn er noch einmal $\pz{15}$ verliert?`, r`¿Cuánto medirá dentro de diez años si vuelve a perder un $\pz{15}$?`, r`How large would it be in ten years' time if it loses another $\pz{15}$?`), 8.67, () => nach(12, -15, -15), { einheit: 'km²', tol: 0.006, fallen: [[8.4, t('Der Verlust wird beim zweiten Mal kleiner, weil auch der Gletscher kleiner ist.', 'La segunda vez se pierde menos, porque el glaciar también es más pequeño.', 'The second loss is smaller, because the glacier is smaller too.'), () => 12 - 2 * 1.8]] }),
      ],
      tipp: t(r`Welcher Wert ist $\pz{100}$? Wie viel Prozent sind es heute?`, r`¿Qué valor es el $\pz{100}$? ¿Qué porcentaje es el de hoy?`, r`Which value is $\pz{100}$? What percentage is today's value?`),
      schritte: [
        s(t('Musikschule', 'Escuela de música', 'Music school'), t(r`$351$ Kinder sind $\pz{108}$ der alten Zahl:`, r`$351$ niños son el $\pz{108}$ del número inicial:`, r`$351$ children are $\pz{108}$ of the old number:`), r`$$351\geteilt1.08=325$$`),
        s(t('Gletscher früher', 'El glaciar antes', 'Glacier in the past'), t(r`$10.2$ km² sind $\pz{85}$ der alten Fläche:`, r`$10.2$ km² son el $\pz{85}$ de la superficie inicial:`, r`$10.2$ km² is $\pz{85}$ of the old area:`), r`$$10.2\geteilt0.85=12$$`),
        s(t('Gletscher später', 'El glaciar después', 'Glacier in the future'), r`$$10.2\mal0.85=8.67$$`),
        s(t('Probe', 'Comprobación', 'Check'), r`$$325\mal1.08=351$$`),
      ] },
    { id: 'stausee', niveau: 3, punkte: 4, rechner: true,
      titel: t('Ein See wird voller und leerer', 'Un embalse sube y baja', 'A reservoir rises and falls'),
      aufgabe: [t(r`Die Wassermenge in einem Stausee nimmt im Frühling um $\pz{25}$ zu und im Sommer um $\pz{30}$ ab.`, r`El agua de un embalse aumenta un $\pz{25}$ en primavera y disminuye un $\pz{30}$ en verano.`, r`The amount of water in a reservoir increases by $\pz{25}$ in spring and decreases by $\pz{30}$ in summer.`)],
      felder: [
        zahl(t('Mit welchem Faktor kommst du direkt vom Anfang zum Ende des Sommers?', '¿Con qué factor pasas directamente del inicio al final del verano?', 'Which multiplier takes you straight from the start to the end of summer?'), 0.875, () => nach(1, 25, -30), { fallen: [[0.95, t('Du hast die Prozentsätze verrechnet. Multipliziere die Faktoren.', 'Juntaste los porcentajes. Multiplica los factores.', 'You combined the percentages. Multiply the multipliers.'), () => 1 + 0.25 - 0.3]] }),
        zahl(t('Um wie viel Prozent ist es am Ende weniger als am Anfang?', '¿Qué porcentaje menos hay al final que al inicio?', 'By what percentage is there less at the end than at the start?'), 12.5, () => 100 - nach(100, 25, -30), { prozent: true, einheit: '%', fallen: [[5, t(r`Die $\pz{30}$ gehen von der größeren Menge im Frühling weg.`, r`El $\pz{30}$ se quita de la cantidad mayor de la primavera.`, r`The $\pz{30}$ is taken off the larger amount in spring.`), () => 30 - 25]] }),
        zahl(t('Um wie viel Prozent muss es danach steigen, damit wieder so viel Wasser da ist wie am Anfang? Runde auf eine Nachkommastelle.', '¿En qué porcentaje debe aumentar después para que haya tanta agua como al inicio? Redondea a un decimal.', 'By what percentage must it then rise for there to be as much water as at the start? Round to one decimal place.'), 14.3, (m) => m.nullstellen((p) => nach(100, 25, -30, p) - 100, 0, 100)[0], { tol: 0.06, prozent: true, einheit: '%', fallen: [[12.5, t('Jetzt ist die Menge am Ende des Sommers das Ganze. Sie ist kleiner als am Anfang.', 'Ahora el total es la cantidad del final del verano. Es menor que la del inicio.', 'Now the amount at the end of summer is the whole. It is smaller than at the start.'), () => 100 - nach(100, 25, -30)]] }),
      ],
      tipp: t(r`Setze am Anfang $100$ ein. Wie viel ist es nach dem Frühling, wie viel nach dem Sommer?`, r`Empieza con $100$. ¿Cuánto hay después de la primavera y cuánto después del verano?`, r`Start with $100$. How much is there after spring, and how much after summer?`),
      schritte: [
        s(t('Faktoren', 'Factores', 'Multipliers'), r`$$1.25\mal0.7=0.875$$`),
        s(t('In Prozent', 'En porcentaje', 'As a percentage'), t(r`Es sind noch $\pz{87.5}$ da. Es fehlen:`, r`Queda el $\pz{87.5}$. Falta:`, r`$\pz{87.5}$ is left. Missing:`), r`$$\pz{100}-\pz{87.5}=\pz{12.5}$$`),
        s(t('Zurück zum Anfang', 'Volver al inicio', 'Back to the start'), t(r`Aus $87.5$ sollen wieder $100$ werden:`, r`De $87.5$ hay que volver a $100$:`, r`$87.5$ must become $100$ again:`), r`$$100\geteilt87.5\approx1.143$$`, t(r`Das sind etwa $\pz{14.3}$ mehr.`, r`Es aproximadamente un $\pz{14.3}$ más.`, r`That is about $\pz{14.3}$ more.`)),
      ] },
    { id: 'steuer-geschenkt', niveau: 3, punkte: 5, rechner: true,
      titel: t('„Wir schenken dir die Mehrwertsteuer!“', '«¡Te regalamos el IVA!»', '“We pay the VAT for you!”'),
      aufgabe: [t(r`Ein Kopfhörer kostet $83.30$ €. In diesem Preis stecken $\pz{19}$ Mehrwertsteuer: Sie wurden zum Preis ohne Steuer dazugerechnet. Laden A wirbt: „Du zahlst nur den Preis ohne Steuer.“ Laden B verkauft denselben Kopfhörer für $83.30$ € und gibt $\pz{18}$ Rabatt.`, r`Unos audífonos cuestan $83.30$ €. Ese precio incluye un $\pz{19}$ de IVA, que se sumó al precio sin impuesto. La tienda A anuncia: «Pagas solo el precio sin impuesto». La tienda B vende los mismos audífonos por $83.30$ € y hace un $\pz{18}$ de descuento.`, r`Some headphones cost $83.30$ €. This price includes $\pz{19}$ VAT, which was added to the price without tax. Shop A advertises: “You only pay the price without tax.” Shop B sells the same headphones for $83.30$ € and gives a discount of $\pz{18}$.`)],
      felder: [
        zahl(t('Preis im Laden A', 'Precio en la tienda A', 'Price in shop A'), 70, (m) => vorher(m, 83.3, 19), { einheit: '€', fallen: [[67.47, t(r`Die $\pz{19}$ wurden vom Preis ohne Steuer berechnet, nicht von $83.30$ €.`, r`El $\pz{19}$ se calculó sobre el precio sin impuesto, no sobre $83.30$ €.`, r`The $\pz{19}$ was worked out on the price without tax, not on $83.30$ €.`), () => nach(83.3, -19)]] }),
        zahl(t('Preis im Laden B, auf Cent gerundet', 'Precio en la tienda B, redondeado a céntimos', 'Price in shop B, to the nearest cent'), 68.31, () => nach(83.3, -18), { einheit: '€', tol: 0.006, fallen: [[14.99, t('Das ist der Rabatt, nicht der Preis.', 'Ese es el descuento, no el precio.', 'That is the discount, not the price.'), () => (83.3 / 100) * 18]] }),
        zahl(t('Wie viel Prozent Rabatt gibt Laden A in Wirklichkeit? Runde auf ganze Prozent.', '¿Qué porcentaje de descuento hace en realidad la tienda A? Redondea a un porcentaje entero.', 'What percentage discount does shop A really give? Round to a whole percentage.'), 16, () => (100 * (83.3 - 70)) / 83.3, { tol: 0.06, prozent: true, einheit: '%', fallen: [[19, t(r`Der Rabatt wird mit dem Preis $83.30$ € verglichen, nicht mit $70$ €.`, r`El descuento se compara con el precio de $83.30$ €, no con $70$ €.`, r`The discount is compared with the price of $83.30$ €, not with $70$ €.`), () => (100 * 13.3) / 70]] }),
      ],
      tipp: t(r`$83.30$ € sind $\pz{119}$ vom Preis ohne Steuer.`, r`$83.30$ € son el $\pz{119}$ del precio sin impuesto.`, r`$83.30$ € is $\pz{119}$ of the price without tax.`),
      schritte: [
        s(t('Laden A', 'Tienda A', 'Shop A'), r`$$83.30\geteilt1.19=70$$`),
        s(t('Laden B', 'Tienda B', 'Shop B'), r`$$83.30\mal0.82\approx68.31$$`, t('Laden B ist also günstiger.', 'La tienda B es, por tanto, más barata.', 'So shop B is cheaper.')),
        s(t('Der wahre Rabatt', 'El descuento real', 'The real discount'), t(r`Du sparst $83.30-70=13.30$ €. Verglichen mit dem alten Preis:`, r`Ahorras $83.30-70=13.30$ €. Comparado con el precio inicial:`, r`You save $83.30-70=13.30$ €. Compared with the old price:`), r`$$13.30\geteilt83.30\approx0.16=\pz{16}$$`),
      ] },
  ],
};
