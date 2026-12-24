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
/** p Prozent von g über ein Prozent */
const teil = (p, g) => (g / 100) * p;
/** Das Ganze, wenn w der Teil zu p Prozent ist: durch Probieren statt durch Teilen */
const ganzes = (m, p, w) => m.nullstellen((g) => teil(p, g) - w, 0, 100 * w)[0];
/** Prozentsatz zum Teil w vom Ganzen g */
const satz = (m, w, g) => m.nullstellen((p) => teil(p, g) - w, 0, 200)[0];

export default {
  id: 'prozente', reihe: 80, bereich: 'zuordnungen', farbe: 'pink', vorher: ['brueche-und-dezimalzahlen', 'zuordnungen-und-dreisatz'],
  slug: t('prozente', 'porcentajes-basicos', 'percentage-basics'),
  titel: t('Prozente: Teil, Prozentsatz, Ganzes', 'Porcentajes: parte, tanto por ciento y total', 'Percentages: part, percentage and whole'),
  kurz: t(
    'Mit dem Streifen und dem Dreisatz den Teil, den Prozentsatz oder das Ganze finden, dazu Rabatt und Aufschlag.',
    'Con la tira y la regla de tres, hallar la parte, el tanto por ciento o el total, y calcular descuentos y aumentos.',
    'Using a bar and the unitary method to find the part, the percentage or the whole, plus discounts and increases.',
  ),
  suche: t(
    'Prozent Hundertstel Prozentstreifen Grundwert Prozentwert Prozentsatz Dreisatz Rabatt Aufschlag sparen teurer billiger Angebot vergleichen',
    'porcentaje tanto por ciento centésimas tira total parte regla de tres descuento aumento ahorro más caro más barato comparar ofertas',
    'percent percentage hundredths bar whole part unitary method discount increase saving dearer cheaper compare offers',
  ),
  merke: [
    { titel: t('Prozent heißt „von hundert“', 'Por ciento significa «de cada cien»', 'Per cent means “out of a hundred”'), text: [
      t(r`Teile das Ganze in $100$ gleiche Teile. Ein Teil davon ist $\pz{1}$. Diese Anteile solltest du auswendig kennen:`, r`Divide el total en $100$ partes iguales. Una de ellas es el $\pz{1}$. Conviene saber de memoria estas partes:`, r`Split the whole into $100$ equal parts. One of them is $\pz{1}$. You should know these shares by heart:`),
      { tabelle: [[t('Prozent', 'Porcentaje', 'Percentage'), t('Anteil', 'Parte', 'Share'), t('So geht es im Kopf', 'Así se calcula mentalmente', 'How to do it in your head')], [r`$\pz{50}$`, r`$\frac12$`, t('durch 2', 'entre 2', 'divide by 2')], [r`$\pz{25}$`, r`$\frac14$`, t('durch 4', 'entre 4', 'divide by 4')], [r`$\pz{20}$`, r`$\frac15$`, t('durch 5', 'entre 5', 'divide by 5')], [r`$\pz{10}$`, r`$\frac{1}{10}$`, t('durch 10', 'entre 10', 'divide by 10')], [r`$\pz{1}$`, r`$\frac{1}{100}$`, t('durch 100', 'entre 100', 'divide by 100')]] },
    ] },
    { titel: t('Der Streifen', 'La tira', 'The bar'), text: [
      t(r`In einem Regal stehen $50$ Bücher, $18$ davon sind Comics. Der ganze Streifen ist das **Ganze**, also $\pz{100}$. Der gefärbte Teil ist der **Teil**:`, r`En un estante hay $50$ libros y $18$ son cómics. La tira entera es el **total**, es decir, el $\pz{100}$. La zona coloreada es la **parte**:`, r`There are $50$ books on a shelf, and $18$ of them are comics. The full bar is the **whole**, so $\pz{100}$. The shaded section is the **part**:`),
      { figur: streifen({ teile: [[0, 36, ''], [36, 100, 'leer']], oben: [[0, '0'], [36, '18'], [100, '50']], unten: [[0, pz(0)], [36, pz(36)], [100, pz(100)]] }), alt: t('Streifen von 0 % bis 100 %. Oben stehen Bücher: 18 über 36 % und 50 über 100 %. Der Teil bis 36 % ist gefärbt.', 'Tira de 0 % a 100 %. Arriba están los libros: 18 sobre el 36 % y 50 sobre el 100 %. La zona hasta el 36 % está coloreada.', 'Bar from 0% to 100%. The books are above it: 18 above 36% and 50 above 100%. The section up to 36% is shaded.') },
      t(r`Oben stehen die Werte, unten die Prozente. Beides gehört proportional zusammen. Deshalb klappt der Dreisatz. Im Heft heißt das Ganze oft **Grundwert** $G$, der Teil **Prozentwert** $W$ und die Zahl vor dem Prozentzeichen gehört zum **Prozentsatz** $\pz{p}$.`, r`Arriba están los valores; abajo, los porcentajes. Son directamente proporcionales. Por eso funciona la regla de tres. Para abreviar, llamamos $G$ al total, $W$ a la parte y $\pz{p}$ al **tanto por ciento**.`, r`The values are above, the percentages below. They are in direct proportion. That is why the unitary method works. For short, we call the whole $G$, the part $W$ and the **percentage** $\pz{p}$.`),
    ] },
    { titel: t('Drei Fragen, ein Weg', 'Tres preguntas, un camino', 'Three questions, one method'), text: [
      t(r`**Teil gesucht:** Wie viel sind $\pz{30}$ von $70$? Geh über $\pz{10}$: $70\geteilt10\mal3=21$.`, r`**Se busca la parte:** ¿cuánto es el $\pz{30}$ de $70$? Pasa por el $\pz{10}$: $70\geteilt10\mal3=21$.`, r`**Finding the part:** what is $\pz{30}$ of $70$? Go through $\pz{10}$: $70\geteilt10\mal3=21$.`),
      t(r`**Prozentsatz gesucht:** Wie viel Prozent sind $18$ von $50$? Teil durch Ganzes: $18\geteilt50=0.36=\pz{36}$.`, r`**Se busca el porcentaje:** ¿qué porcentaje es $18$ de $50$? Parte entre total: $18\geteilt50=0.36=\pz{36}$.`, r`**Finding the percentage:** what percentage is $18$ out of $50$? Part divided by whole: $18\geteilt50=0.36=\pz{36}$.`),
      t(r`**Ganzes gesucht:** $\pz{8}$ sind $20$. Wie viel sind $\pz{100}$? Geh über $\pz{1}$: $20\geteilt8\mal100=250$.`, r`**Se busca el total:** el $\pz{8}$ son $20$. ¿Cuánto es el $\pz{100}$? Pasa por el $\pz{1}$: $20\geteilt8\mal100=250$.`, r`**Finding the whole:** $\pz{8}$ is $20$. How much is $\pz{100}$? Go through $\pz{1}$: $20\geteilt8\mal100=250$.`),
    ] },
    { titel: t('Teurer und billiger', 'Más caro y más barato', 'Dearer and cheaper'), text: [
      t(r`Der **alte** Preis ist immer $\pz{100}$. Rechne aus, wie viel dazukommt oder wegfällt. $40$ € und $\pz{5}$ mehr: $2$ € kommen dazu, der neue Preis ist $42$ €.`, r`El precio **inicial** es siempre el $\pz{100}$. Calcula cuánto se suma o se quita. $40$ € y un $\pz{5}$ más: se suman $2$ € y el precio nuevo es $42$ €.`, r`The **old** price is always $\pz{100}$. Work out how much is added or taken off. $40$ € and $\pz{5}$ more: $2$ € is added, and the new price is $42$ €.`),
      t(r`Es geht auch in einem Schritt. Bei $\pz{5}$ mehr hast du $\pz{105}$, also rechnest du mal $1.05$. Bei $\pz{15}$ Rabatt bleiben $\pz{85}$, also mal $0.85$.`, r`También se puede en un solo paso. Con un $\pz{5}$ más tienes el $\pz{105}$, así que multiplicas por $1.05$. Con un $\pz{15}$ de descuento queda el $\pz{85}$: por $0.85$.`, r`You can also do it in one step. With $\pz{5}$ more you have $\pz{105}$, so multiply by $1.05$. With a discount of $\pz{15}$, $\pz{85}$ is left, so multiply by $0.85$.`),
      t(r`Willst du wissen, um wie viel Prozent sich etwas geändert hat? Teile den **Unterschied** durch den **alten** Wert.`, r`¿Quieres saber en qué porcentaje cambió algo? Divide la **diferencia** entre el valor **inicial**.`, r`Do you want to know by what percentage something has changed? Divide the **difference** by the **old** value.`),
    ] },
    { titel: t('Nacheinander und im Vergleich', 'Uno tras otro y en comparación', 'One after another, and comparing'), text: [
      t(r`Bei zwei Änderungen nacheinander zählt die zweite vom **neuen** Wert. $200$ € werden mit $+\pz{50}$ zu $300$ € und dann mit $-\pz{50}$ zu $150$ €, nicht wieder zu $200$ €.`, r`Si hay dos cambios seguidos, el segundo se calcula sobre el valor **nuevo**. $200$ € con $+\pz{50}$ son $300$ €, y luego con $-\pz{50}$ son $150$ €, no otra vez $200$ €.`, r`With two changes in a row, the second one is worked out from the **new** value. $200$ € becomes $300$ € with $+\pz{50}$, and then $150$ € with $-\pz{50}$, not $200$ € again.`),
      t(r`Angebote vergleichst du mit dem Endpreis für die **gleiche Menge**. „$\pz{60}$ mehr Inhalt“ und „$\pz{60}$ billiger“ sind nicht dasselbe.`, r`Compara las ofertas con el precio final para la **misma cantidad**. «Un $\pz{60}$ más de contenido» y «un $\pz{60}$ más barato» no son lo mismo.`, r`Compare offers by the final price for the **same amount**. “$\pz{60}$ extra” and “$\pz{60}$ cheaper” are not the same.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Eine Schwimmhalle hat heute $240$ Gäste. $\pz{35}$ kommen mit einer Zehnerkarte. $84$ Gäste sind Kinder. Wie viele haben eine Zehnerkarte? Wie viel Prozent sind Kinder?`, r`Una piscina cubierta tiene hoy $240$ visitantes. El $\pz{35}$ viene con un abono de diez entradas. Hay $84$ niños. ¿Cuántos tienen abono? ¿Qué porcentaje son niños?`, r`An indoor pool has $240$ visitors today. $\pz{35}$ come with a ten-visit pass. $84$ visitors are children. How many have a pass? What percentage are children?`)],
    schritte: [
      s(t('Was ist das Ganze?', '¿Cuál es el total?', 'What is the whole?'), t(r`Beide Fragen meinen alle Gäste: $240$ sind $\pz{100}$.`, r`Las dos preguntas se refieren a todos los visitantes: $240$ son el $\pz{100}$.`, r`Both questions are about all the visitors: $240$ is $\pz{100}$.`)),
      s(t('Teil gesucht', 'Se busca la parte', 'Finding the part'), t(r`$\pz{1}$ sind $2.4$ Gäste:`, r`El $\pz{1}$ son $2.4$ visitantes:`, r`$\pz{1}$ is $2.4$ visitors:`), r`$$35\mal2.4=84$$`),
      s(t('Prozentsatz gesucht', 'Se busca el porcentaje', 'Finding the percentage'), r`$$84\geteilt240=0.35=\pz{35}$$`),
      s(t('Vergleichen', 'Comparar', 'Compare'), t('Beide Male kommt dasselbe Paar heraus. Die eine Frage ist die Umkehrung der anderen.', 'Las dos veces sale la misma pareja. Una pregunta es la inversa de la otra.', 'You get the same pair both times. One question is the reverse of the other.')),
    ],
    antwort: t(r`$84$ Gäste haben eine Zehnerkarte. $\pz{35}$ der Gäste sind Kinder.`, r`$84$ visitantes tienen abono. El $\pz{35}$ de los visitantes son niños.`, r`$84$ visitors have a pass. $\pz{35}$ of the visitors are children.`),
  },
  fehler: [
    { titel: t('Prozent mit Stück verwechselt', 'Confundir porcentaje y cantidad', 'Mixing up percentage and number'), text: [t(r`$12$ von $30$ Kindern sind nicht $\pz{12}$, sondern $12\geteilt30=0.4=\pz{40}$.`, r`$12$ de $30$ niños no son el $\pz{12}$, sino $12\geteilt30=0.4=\pz{40}$.`, r`$12$ out of $30$ children is not $\pz{12}$ but $12\geteilt30=0.4=\pz{40}$.`)] },
    { titel: t('Teil und Ganzes vertauscht', 'Intercambiar parte y total', 'Swapping part and whole'), text: [t(r`„$9$ € sind $\pz{45}$ des Preises.“ Hier sind $9$ € der Teil. Der Preis ist also **mehr** als $9$ €, nämlich $20$ €.`, r`«$9$ € son el $\pz{45}$ del precio». Aquí $9$ € son la parte. Entonces el precio es **más** que $9$ €: son $20$ €.`, r`“$9$ € is $\pz{45}$ of the price.” Here $9$ € is the part. So the price is **more** than $9$ €, namely $20$ €.`)] },
    { titel: t('Nur den Rabatt aufgeschrieben', 'Escribir solo el descuento', 'Writing down only the discount'), text: [t(r`$\pz{10}$ Rabatt auf $70$ € sind $7$ €. Zu zahlen sind aber $63$ €.`, r`Un $\pz{10}$ de descuento sobre $70$ € son $7$ €. Pero se pagan $63$ €.`, r`A discount of $\pz{10}$ on $70$ € is $7$ €. But you pay $63$ €.`)] },
  ],
  aufgaben: [
    { id: 'puzzle', niveau: 1, punkte: 4, rechner: false,
      titel: t('Fünfhundert Puzzleteile', 'Quinientas piezas', 'Five hundred pieces'),
      aufgabe: [t(r`Ein Puzzle hat $500$ Teile. Am Freitag liegen $\pz{20}$ davon richtig, am Samstag sind es insgesamt $\pz{37}$.`, r`Un rompecabezas tiene $500$ piezas. El viernes, el $\pz{20}$ ya está en su lugar; el sábado, en total, el $\pz{37}$.`, r`A jigsaw has $500$ pieces. On Friday $\pz{20}$ of them are in place, and by Saturday it is $\pz{37}$ in total.`),
        { figur: streifen({ teile: [[0, 20, ''], [20, 37, 'sek'], [37, 100, 'leer']], unten: [[0, pz(0)], [20, pz(20)], [37, pz(37)], [100, pz(100)]], oben: [[0, '0'], [100, '500']] }), alt: t('Streifen von 0 % bis 100 % für 500 Teile. Der erste Abschnitt reicht bis 20 %, der zweite bis 37 %.', 'Tira de 0 % a 100 % que representa 500 piezas. El primer tramo llega al 20 % y el segundo, al 37 %.', 'Bar from 0% to 100% for 500 pieces. The first section goes up to 20%, the second up to 37%.') }],
      felder: [
        zahl(t(r`Wie viele Teile sind $\pz{1}$?`, r`¿Cuántas piezas son el $\pz{1}$?`, r`How many pieces is $\pz{1}$?`), 5, () => 500 / 100, { fallen: [[1, t(r`$\pz{1}$ von $500$ ist mehr als ein Teil.`, r`El $\pz{1}$ de $500$ es más que una pieza.`, r`$\pz{1}$ of $500$ is more than one piece.`)], [50, t(r`Das sind $\pz{10}$.`, r`Eso es el $\pz{10}$.`, r`That is $\pz{10}$.`), () => 500 / 10]] }),
        zahl(t('Wie viele Teile liegen am Freitag richtig?', '¿Cuántas piezas están en su lugar el viernes?', 'How many pieces are in place on Friday?'), 100, () => teil(20, 500), { fallen: [[20, t(r`$\pz{20}$ sind nicht $20$ Teile.`, r`El $\pz{20}$ no son $20$ piezas.`, r`$\pz{20}$ is not $20$ pieces.`)], [25, t(r`$\pz{20}$ ist ein Fünftel. Teile durch $5$, nicht durch $20$.`, r`El $\pz{20}$ es un quinto. Divide entre $5$, no entre $20$.`, r`$\pz{20}$ is one fifth. Divide by $5$, not by $20$.`), () => 500 / 20]] }),
        zahl(t('Wie viele kommen am Samstag dazu?', '¿Cuántas se agregan el sábado?', 'How many are added on Saturday?'), 85, () => teil(37, 500) - teil(20, 500), { fallen: [[185, t('So viele liegen am Samstag insgesamt.', 'Esas son todas las que hay el sábado.', 'That is the total on Saturday.'), () => teil(37, 500)]] }),
        zahl(t('Wie viele Teile fehlen dann noch?', '¿Cuántas piezas faltan entonces?', 'How many pieces are still missing then?'), 315, () => 500 - 185, { fallen: [[63, t('Das ist der Anteil in Prozent.', 'Ese es el porcentaje.', 'That is the percentage.'), () => 100 - 37]] }),
      ],
      tipp: t(r`Rechne zuerst $\pz{1}$ aus. Damit geht alles andere.`, r`Calcula primero el $\pz{1}$. Con eso sale todo lo demás.`, r`Work out $\pz{1}$ first. Everything else follows from it.`),
      schritte: [
        s(t('Ein Prozent', 'El uno por ciento', 'One per cent'), r`$$500\geteilt100=5$$`),
        s(t('Freitag', 'Viernes', 'Friday'), r`$$20\mal5=100$$`),
        s(t('Samstag', 'Sábado', 'Saturday'), t(r`Dazu kommen $\pz{37}-\pz{20}=\pz{17}$:`, r`Se agrega $\pz{37}-\pz{20}=\pz{17}$:`, r`$\pz{37}-\pz{20}=\pz{17}$ is added:`), r`$$17\mal5=85$$`),
        s(t('Der Rest', 'El resto', 'The rest'), r`$$500-100-85=315$$`),
      ] },
    { id: 'schlafen', niveau: 1, punkte: 4, rechner: false,
      titel: t('Wer schläft am längsten?', '¿Quién duerme más?', 'Who sleeps the longest?'),
      aufgabe: [t(r`Ein Tag hat $24$ Stunden. Die Tabelle zeigt, wie lange manche Tiere ungefähr schlafen.`, r`Un día tiene $24$ horas. La tabla muestra cuánto duermen, más o menos, algunos animales.`, r`A day has $24$ hours. The table shows roughly how long some animals sleep.`),
        { tabelle: [[t('Tier', 'Animal', 'Animal'), t('Schlaf in h', 'Sueño en h', 'Sleep in h')], [t('Igel', 'Erizo', 'Hedgehog'), '18'], [t('Katze', 'Gato', 'Cat'), '12'], [t('Pferd', 'Caballo', 'Horse'), '3']] }],
      felder: [
        zahl(t('Wie viel Prozent des Tages schläft ein Igel?', '¿Qué porcentaje del día duerme un erizo?', 'What percentage of the day does a hedgehog sleep?'), 75, (m) => satz(m, 18, 24), { prozent: true, einheit: '%', fallen: [[18, t(r`$18$ Stunden sind nicht $\pz{18}$. Das Ganze ist $24$.`, r`$18$ horas no son el $\pz{18}$. El total es $24$.`, r`$18$ hours is not $\pz{18}$. The whole is $24$.`)], [25, t('So viel Prozent des Tages ist der Igel wach.', 'Ese es el porcentaje del día que está despierto.', 'That is the percentage of the day it is awake.'), () => (6 / 24) * 100]] }),
        zahl(t('Und eine Katze?', '¿Y un gato?', 'And a cat?'), 50, (m) => satz(m, 12, 24), { prozent: true, einheit: '%', fallen: [[12, t(r`$12$ von $24$ ist die Hälfte.`, r`$12$ de $24$ es la mitad.`, r`$12$ out of $24$ is half.`)]] }),
        zahl(t('Und ein Pferd?', '¿Y un caballo?', 'And a horse?'), 12.5, (m) => satz(m, 3, 24), { prozent: true, einheit: '%', fallen: [[8, t(r`Du hast $24\geteilt3$ gerechnet. Der Teil steht vorn: $3\geteilt24$.`, r`Calculaste $24\geteilt3$. La parte va primero: $3\geteilt24$.`, r`You worked out $24\geteilt3$. The part comes first: $3\geteilt24$.`), () => 24 / 3], [3, t(r`$3$ Stunden sind nicht $\pz{3}$.`, r`$3$ horas no son el $\pz{3}$.`, r`$3$ hours is not $\pz{3}$.`)]] }),
        zahl(t(r`Ein Baby schläft $\pz{62.5}$ des Tages. Wie viele Stunden sind das?`, r`Un bebé duerme el $\pz{62.5}$ del día. ¿Cuántas horas son?`, r`A baby sleeps for $\pz{62.5}$ of the day. How many hours is that?`), 15, () => teil(62.5, 24), { einheit: 'h', fallen: [[9, t('So lange ist das Baby wach.', 'Eso es lo que está despierto.', 'That is how long the baby is awake.'), () => 24 - 15]] }),
      ],
      tipp: t(r`Ein Viertel von $24$ Stunden sind $6$ Stunden. Ein Achtel sind $3$ Stunden.`, r`Un cuarto de $24$ horas son $6$ horas. Un octavo son $3$ horas.`, r`A quarter of $24$ hours is $6$ hours. An eighth is $3$ hours.`),
      schritte: [
        s(t('Igel', 'Erizo', 'Hedgehog'), r`$$\frac{18}{24}=\frac34=\pz{75}$$`),
        s(t('Katze', 'Gato', 'Cat'), r`$$\frac{12}{24}=\frac12=\pz{50}$$`),
        s(t('Pferd', 'Caballo', 'Horse'), r`$$\frac{3}{24}=\frac18=\pz{12.5}$$`),
        s(t('Baby', 'Bebé', 'Baby'), t(r`$\pz{62.5}$ sind fünfmal $\pz{12.5}$. Und $\pz{12.5}$ sind $3$ Stunden:`, r`$\pz{62.5}$ es cinco veces $\pz{12.5}$. Y el $\pz{12.5}$ son $3$ horas:`, r`$\pz{62.5}$ is five times $\pz{12.5}$. And $\pz{12.5}$ is $3$ hours:`), r`$$5\mal3=15$$`),
      ] },
    { id: 'treppe', niveau: 2, punkte: 4, rechner: false,
      titel: t('Der Aufstieg zum Leuchtturm', 'La subida al faro', 'Climbing the lighthouse'),
      aufgabe: [t(r`Olga steigt auf einen Leuchtturm. Nach $140$ Stufen steht auf einem Schild: „Du hast $\pz{35}$ geschafft!“`, r`Olga sube a un faro. Después de $140$ escalones, un cartel dice: «¡Ya subiste el $\pz{35}$!».`, r`Olga is climbing a lighthouse. After $140$ steps a sign says, “You have done $\pz{35}$!”`),
        { figur: streifen({ teile: [[0, 35, ''], [35, 100, 'leer']], oben: [[0, '0'], [35, '140'], [100, '?']], unten: [[0, pz(0)], [35, pz(35)], [100, pz(100)]] }), alt: t('Streifen von 0 % bis 100 %. Über 35 % stehen 140 Stufen, über 100 % steht ein Fragezeichen.', 'Tira de 0 % a 100 %. Sobre el 35 % hay 140 escalones; sobre el 100 %, un signo de pregunta.', 'Bar from 0% to 100%. Above 35% there are 140 steps, above 100% there is a question mark.') }],
      felder: [
        zahl(t(r`Wie viele Stufen sind $\pz{5}$?`, r`¿Cuántos escalones son el $\pz{5}$?`, r`How many steps is $\pz{5}$?`), 20, () => 140 / 7, { fallen: [[28, t(r`$\pz{5}$ ist hier ein Siebtel von $\pz{35}$, nicht ein Fünftel.`, r`El $\pz{5}$ es aquí un séptimo del $\pz{35}$, no un quinto.`, r`Here $\pz{5}$ is one seventh of $\pz{35}$, not one fifth.`), () => 140 / 5], [7, t(r`Das sind $\pz{5}$ von $140$. Aber $140$ ist nicht das Ganze.`, r`Eso es el $\pz{5}$ de $140$. Pero $140$ no es el total.`, r`That is $\pz{5}$ of $140$. But $140$ is not the whole.`), () => teil(5, 140)]] }),
        zahl(t('Wie viele Stufen hat der ganze Turm?', '¿Cuántos escalones tiene todo el faro?', 'How many steps does the whole lighthouse have?'), 400, (m) => ganzes(m, 35, 140), { fallen: [[49, t(r`Du hast $\pz{35}$ von $140$ gerechnet. $140$ ist schon der Teil.`, r`Calculaste el $\pz{35}$ de $140$. $140$ ya es la parte.`, r`You worked out $\pz{35}$ of $140$. $140$ is already the part.`), () => teil(35, 140)]] }),
        zahl(t(r`Bei welcher Stufe kann das Schild „$\pz{75}$“ stehen?`, r`¿En qué escalón puede estar el cartel «$\pz{75}$»?`, r`At which step can the sign “$\pz{75}$” be?`), 300, () => 400 - 400 / 4, { fallen: [[105, t(r`Das sind $\pz{75}$ von $140$ Stufen. Nimm den ganzen Turm.`, r`Eso es el $\pz{75}$ de $140$ escalones. Usa todo el faro.`, r`That is $\pz{75}$ of $140$ steps. Use the whole lighthouse.`), () => teil(75, 140)]] }),
        zahl(t('Olga geht noch 120 Stufen weiter. Wie viel Prozent des ganzen Weges sind dann geschafft?', 'Olga sube 120 escalones más. ¿Qué porcentaje de todo el camino lleva entonces?', 'Olga climbs another 120 steps. What percentage of the whole way has she done then?'), 65, (m) => satz(m, 140 + 120, 400), { prozent: true, einheit: '%', fallen: [[30, t(r`Das ist nur das neue Stück. Die ersten $\pz{35}$ kommen dazu.`, r`Eso es solo el tramo nuevo. Falta sumar el primer $\pz{35}$.`, r`That is only the new part. Add the first $\pz{35}$.`), () => (120 / 400) * 100]] }),
      ],
      tipp: t(r`$35=7\mal5$. Rechne zuerst $\pz{5}$ aus und dann $\pz{100}$.`, r`$35=7\mal5$. Calcula primero el $\pz{5}$ y luego el $\pz{100}$.`, r`$35=7\mal5$. First work out $\pz{5}$ and then $\pz{100}$.`),
      schritte: [
        s(t('Fünf Prozent', 'El cinco por ciento', 'Five per cent'), r`$$140\geteilt7=20$$`),
        s(t('Das Ganze', 'El total', 'The whole'), r`$$20\mal20=400$$`),
        s(t('Das zweite Schild', 'El segundo cartel', 'The second sign'), r`$$400\geteilt4\mal3=300$$`),
        s(t('Weiter oben', 'Más arriba', 'Further up'), r`$$\frac{140+120}{400}=\frac{260}{400}=0.65$$`, t(r`Das sind $\pz{65}$.`, r`Eso es el $\pz{65}$.`, r`That is $\pz{65}$.`)),
      ] },
    { id: 'glocke', niveau: 2, punkte: 4, rechner: true,
      titel: t('Eine Glocke aus Bronze', 'Una campana de bronce', 'A bronze bell'),
      aufgabe: [t(r`Glocken gießt man aus Bronze. Diese Bronze besteht zu $\pz{22}$ aus Zinn, der Rest ist Kupfer. Eine Glocke wiegt $300$ kg.`, r`Las campanas se hacen de bronce. Este bronce tiene un $\pz{22}$ de estaño y el resto es cobre. Una campana pesa $300$ kg.`, r`Bells are cast in bronze. This bronze is $\pz{22}$ tin, and the rest is copper. A bell weighs $300$ kg.`)],
      felder: [
        zahl(t('Wie viel Zinn steckt in der Glocke?', '¿Cuánto estaño hay en la campana?', 'How much tin is in the bell?'), 66, () => teil(22, 300), { einheit: 'kg', fallen: [[22, t(r`$\pz{22}$ sind nur bei $100$ kg genau $22$ kg.`, r`El $\pz{22}$ son $22$ kg solo si el total es de $100$ kg.`, r`$\pz{22}$ is exactly $22$ kg only for $100$ kg.`)]] }),
        zahl(t('Wie viel Prozent der Glocke sind Kupfer?', '¿Qué porcentaje de la campana es cobre?', 'What percentage of the bell is copper?'), 78, () => 100 - 22, { prozent: true, einheit: '%', fallen: [[234, t('Das sind die Kilogramm. Gefragt sind Prozent.', 'Esos son los kilogramos. Se pide el porcentaje.', 'Those are the kilograms. The question asks for a percentage.'), () => 300 - 66]] }),
        zahl(t(r`Für eine größere Glocke werden $110$ kg Zinn gebraucht. Wie schwer wird sie?`, r`Para una campana más grande se necesitan $110$ kg de estaño. ¿Cuánto pesará?`, r`A larger bell needs $110$ kg of tin. How heavy will it be?`), 500, (m) => ganzes(m, 22, 110), { einheit: 'kg', fallen: [[24.2, t(r`$110$ kg sind der Teil. Die Glocke ist schwerer.`, r`$110$ kg son la parte. La campana pesa más.`, r`$110$ kg is the part. The bell is heavier.`), () => teil(22, 110)]] }),
        zahl(t(r`Eine alte Glocke wiegt $250$ kg und enthält $45$ kg Zinn. Wie viel Prozent sind das?`, r`Una campana antigua pesa $250$ kg y contiene $45$ kg de estaño. ¿Qué porcentaje es?`, r`An old bell weighs $250$ kg and contains $45$ kg of tin. What percentage is that?`), 18, (m) => satz(m, 45, 250), { prozent: true, einheit: '%', fallen: [[45, t(r`$45$ kg sind nicht $\pz{45}$. Teile durch das Ganze.`, r`$45$ kg no son el $\pz{45}$. Divide entre el total.`, r`$45$ kg is not $\pz{45}$. Divide by the whole.`)]] }),
      ],
      tipp: t('Frag jedes Mal: Suche ich den Teil, das Ganze oder den Prozentsatz?', 'Pregúntate cada vez: ¿busco la parte, el total o el porcentaje?', 'Ask each time: am I looking for the part, the whole or the percentage?'),
      schritte: [
        s(t('Teil', 'Parte', 'Part'), r`$$300\geteilt100\mal22=66$$`),
        s(t('Kupfer', 'Cobre', 'Copper'), r`$$\pz{100}-\pz{22}=\pz{78}$$`),
        s(t('Ganzes', 'Total', 'Whole'), r`$$110\geteilt22\mal100=500$$`),
        s(t('Prozentsatz', 'Porcentaje', 'Percentage'), r`$$45\geteilt250=0.18=\pz{18}$$`),
      ] },
    { id: 'flohmarkt', niveau: 2, punkte: 5, rechner: true,
      titel: t('Flohmarkt und Vereinsbeitrag', 'Mercado de pulgas y cuota del club', 'Flea market and club fee'),
      aufgabe: [t(r`Auf dem Flohmarkt soll ein gebrauchtes Keyboard $65$ € kosten. Am Abend gibt es $\pz{12}$ Rabatt.`, r`En el mercado de pulgas, un teclado musical usado cuesta $65$ €. Al final del día hay un $\pz{12}$ de descuento.`, r`At the flea market a used keyboard costs $65$ €. In the evening there is a discount of $\pz{12}$.`)],
      felder: [
        zahl(t('Was kostet das Keyboard am Abend?', '¿Cuánto cuesta el teclado al final del día?', 'What does the keyboard cost in the evening?'), 57.2, () => teil(88, 65), { einheit: '€', fallen: [[53, t(r`Du hast $12$ € abgezogen, nicht $\pz{12}$.`, r`Restaste $12$ €, no el $\pz{12}$.`, r`You subtracted $12$ €, not $\pz{12}$.`), () => 65 - 12], [7.8, t('Das ist der Rabatt. Gefragt ist der neue Preis.', 'Ese es el descuento. Se pide el precio nuevo.', 'That is the discount. The question asks for the new price.'), () => teil(12, 65)], [72.8, t('Rabatt macht billiger.', 'Con descuento es más barato.', 'A discount makes it cheaper.'), () => 65 + 7.8]] }),
        zahl(t(r`Eine Lampe kostet statt $40$ € nur noch $26$ €. Wie viel Prozent Rabatt sind das?`, r`Una lámpara cuesta $26$ € en vez de $40$ €. ¿Qué porcentaje de descuento es?`, r`A lamp costs only $26$ € instead of $40$ €. What percentage discount is that?`), 35, (m) => satz(m, 40 - 26, 40), { prozent: true, einheit: '%', fallen: [[14, t('Das ist der Rabatt in Euro.', 'Ese es el descuento en euros.', 'That is the discount in euros.'), () => 40 - 26], [65, t('So viel Prozent bezahlt man noch.', 'Ese es el porcentaje que todavía se paga.', 'That is the percentage you still pay.'), () => (26 / 40) * 100]] }),
        zahl(t(r`Der Sportverein kostet im Jahr $84$ €. Der Beitrag steigt um $\pz{5}$. Wie hoch ist er dann?`, r`El club deportivo cuesta $84$ € al año. La cuota sube un $\pz{5}$. ¿Cuánto es entonces?`, r`The sports club costs $84$ € a year. The fee goes up by $\pz{5}$. How much is it then?`), 88.2, () => 84 + 8.4 / 2, { einheit: '€', fallen: [[4.2, t('So viel kommt dazu. Gefragt ist der neue Beitrag.', 'Eso es lo que se suma. Se pide la cuota nueva.', 'That is what is added. The question asks for the new fee.'), () => teil(5, 84)], [89, t(r`$\pz{5}$ sind nicht $5$ €.`, r`El $\pz{5}$ no son $5$ €.`, r`$\pz{5}$ is not $5$ €.`), () => 84 + 5]] }),
      ],
      tipp: t(r`Der alte Preis ist immer $\pz{100}$. Wie viel Prozent sind es nach der Änderung?`, r`El precio inicial es siempre el $\pz{100}$. ¿Qué porcentaje es después del cambio?`, r`The old price is always $\pz{100}$. What percentage is it after the change?`),
      schritte: [
        s(t('Keyboard', 'Teclado', 'Keyboard'), t(r`$\pz{12}$ von $65$ € sind:`, r`El $\pz{12}$ de $65$ € es:`, r`$\pz{12}$ of $65$ € is:`), r`$$65\mal0.12=7.8$$`, r`$$65-7.8=57.2$$`, t(r`In einem Schritt: $65\mal0.88=57.2$.`, r`En un solo paso: $65\mal0.88=57.2$.`, r`In one step: $65\mal0.88=57.2$.`)),
        s(t('Lampe', 'Lámpara', 'Lamp'), t(r`Der Unterschied ist $40-26=14$ €. Teile durch den alten Preis:`, r`La diferencia es $40-26=14$ €. Divide entre el precio inicial:`, r`The difference is $40-26=14$ €. Divide by the old price:`), r`$$14\geteilt40=0.35=\pz{35}$$`),
        s(t('Verein', 'Club', 'Club'), t(r`Es sind jetzt $\pz{105}$ vom alten Beitrag:`, r`Ahora es el $\pz{105}$ de la cuota anterior:`, r`It is now $\pz{105}$ of the old fee:`), r`$$84\mal1.05=88.2$$`),
      ] },
    { id: 'kanal', niveau: 3, punkte: 5, rechner: true,
      titel: t('Zwanzig rauf, zwanzig runter', 'Veinte más, veinte menos', 'Twenty up, twenty down'),
      aufgabe: [t(r`Ein Videokanal hat $500$ Abonnenten. Im März kommen $\pz{20}$ dazu, im April gehen $\pz{20}$ wieder weg.`, r`Un canal de videos tiene $500$ suscriptores. En marzo aumentan un $\pz{20}$ y en abril disminuyen un $\pz{20}$.`, r`A video channel has $500$ subscribers. In March the number goes up by $\pz{20}$, and in April it goes down by $\pz{20}$.`)],
      felder: [
        zahl(t('Wie viele sind es Ende März?', '¿Cuántos hay a fines de marzo?', 'How many are there at the end of March?'), 600, () => 500 + teil(20, 500), { fallen: [[520, t(r`$\pz{20}$ von $500$ sind mehr als $20$ Personen.`, r`El $\pz{20}$ de $500$ son más de $20$ personas.`, r`$\pz{20}$ of $500$ is more than $20$ people.`), () => 500 + 20]] }),
        zahl(t('Wie viele sind es Ende April?', '¿Cuántos hay a fines de abril?', 'How many are there at the end of April?'), 480, () => 600 - teil(20, 600), { fallen: [[500, t(r`Im April sind $\pz{20}$ von $600$ gemeint, nicht von $500$.`, r`En abril es el $\pz{20}$ de $600$, no de $500$.`, r`In April it is $\pz{20}$ of $600$, not of $500$.`), () => 600 - teil(20, 500)]] }),
        zahl(t('Um wie viel Prozent ist die Zahl insgesamt gesunken?', '¿En qué porcentaje bajó el número en total?', 'By what percentage has the number fallen overall?'), 4, (m) => satz(m, 500 - 480, 500), { prozent: true, einheit: '%', fallen: [[20, t(r`Das sind Personen. Teile noch durch $500$.`, r`Esas son personas. Falta dividir entre $500$.`, r`Those are people. You still have to divide by $500$.`), () => 500 - 480], [0, t('Prozente von verschiedenen Zahlen heben sich nicht auf.', 'Los porcentajes de números distintos no se anulan.', 'Percentages of different numbers do not cancel out.'), () => 20 - 20]] }),
        wahl(t(r`Ein anderer Kanal mit $500$ Abonnenten verliert erst $\pz{20}$ und gewinnt dann $\pz{20}$. Wie geht es aus?`, r`Otro canal con $500$ suscriptores pierde primero un $\pz{20}$ y luego gana un $\pz{20}$. ¿Cómo termina?`, r`Another channel with $500$ subscribers first loses $\pz{20}$ and then gains $\pz{20}$. How does it end up?`), [t(r`mit mehr als $480$`, r`con más de $480$`, r`with more than $480$`), t(r`mit genau $480$`, r`con $480$ exactos`, r`with exactly $480$`), t(r`mit weniger als $480$`, r`con menos de $480$`, r`with fewer than $480$`)], 1, () => { const x = 400 + teil(20, 400); return x > 480 ? 0 : x === 480 ? 1 : 2; }, { warum: [t(r`Rechne nach: Nach dem Verlust sind es $400$.`, r`Haz la cuenta: después de la pérdida son $400$.`, r`Work it out: after the loss there are $400$.`), null, t(r`Rechne nach: $\pz{20}$ von $400$ sind $80$.`, r`Haz la cuenta: el $\pz{20}$ de $400$ son $80$.`, r`Work it out: $\pz{20}$ of $400$ is $80$.`)] }),
      ],
      tipp: t(r`Schreib nach jedem Monat die neue Zahl auf. Sie ist das neue Ganze.`, r`Anota el número nuevo después de cada mes. Ese es el nuevo total.`, r`Write down the new number after each month. It is the new whole.`),
      schritte: [
        s(t('März', 'Marzo', 'March'), r`$$500+100=600$$`),
        s(t('April', 'Abril', 'April'), t(r`$\pz{20}$ von $600$ sind $120$:`, r`El $\pz{20}$ de $600$ son $120$:`, r`$\pz{20}$ of $600$ is $120$:`), r`$$600-120=480$$`),
        s(t('Insgesamt', 'En total', 'Overall'), r`$$20\geteilt500=0.04=\pz{4}$$`),
        s(t('Umgekehrt', 'Al revés', 'The other way round'), t(r`Erst $500-100=400$, dann $400+80=480$. Es ist egal, was zuerst kommt.`, r`Primero $500-100=400$, luego $400+80=480$. Da igual qué va primero.`, r`First $500-100=400$, then $400+80=480$. It does not matter which comes first.`)),
      ] },
  ],
};
