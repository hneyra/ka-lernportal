import { t, r, s, zahl, wahl, geld, rechenstrich } from '../../../helfer.mjs';

/** Gerechnet wird in Cent: der unabhängige Rechenweg neben den Preisen mit Komma */
const summe = (...w) => w.reduce((a, b) => a + b, 0);
/** Preise am Marktstand in Cent */
const DRACHEN = [615, 651, 605, 650];
const MUENZEN = [1, 2, 5, 10, 20, 50, 100, 200];
/** Alle Arten, mit genau n Münzen den Betrag zu legen, Münzen aufsteigend */
const legen = (betrag, n, ab = 0) => n === 0 ? (betrag === 0 ? [[]] : []) : MUENZEN.flatMap((m, i) => i < ab || m > betrag ? [] : legen(betrag - m, n - 1, i).map((x) => [m, ...x]));
/** Feige und Mango in Cent aus den beiden Angeboten */
const [FEIGE, MANGO] = Array.from({ length: 230 }, (_, k) => [k, 230 - 2 * k]).find(([k, m]) => m > 0 && 2 * k + 2 * m === 380);

export default {
  id: 'geld', reihe: 80, bereich: 'groessen', farbe: 'violett', vorher: ['plus-und-minus-in-schritten'],
  slug: t('geld', 'dinero', 'money'),
  titel: t('Rechnen mit Geld', 'Calcular con dinero', 'Working with money'),
  kurz: t(
    'Euro und Cent, Preise mit Komma, zusammenzählen, vergleichen und Rückgeld ausrechnen.',
    'Euros y céntimos, precios con coma, sumar, comparar y calcular el cambio.',
    'Euros and cents, prices with a point, adding, comparing and working out change.',
  ),
  suche: t(
    'Geld Euro Cent Münzen Scheine Preise Komma Kommaschreibweise einkaufen bezahlen Rückgeld Wechselgeld vergleichen billiger teurer',
    'dinero euros céntimos monedas billetes precios coma comprar pagar cambio vuelto comparar barato caro',
    'money euros cents coins notes prices decimal point shopping paying change compare cheaper dearer',
  ),
  merke: [
    { titel: t('Euro und Cent', 'Euros y céntimos', 'Euros and cents'), text: [
      t(r`$1$ € sind $100$ ct.`, r`$1$ € son $100$ ct.`, r`€$1$ is $100$ ct.`),
      { figur: geld([500, 200, 50, 5]), alt: t('Ein Schein zu 5 €, Münzen zu 2 €, 50 ct und 5 ct.', 'Un billete de 5 €, monedas de 2 €, 50 ct y 5 ct.', 'A €5 note, coins of €2, 50 ct and 5 ct.') },
      t(r`Das sind $7$ € und $55$ ct. Mit Komma schreibst du: $7.55$ €`, r`Son $7$ € y $55$ ct. Con coma se escribe: $7.55$ €`, r`That is €$7$ and $55$ ct. With a point you write: €$7.55$`),
    ] },
    { titel: t('Hinter dem Komma: immer zwei Ziffern', 'Después de la coma: siempre dos cifras', 'After the point: always two digits'), text: [
      t('Vor dem Komma stehen die Euro. Hinter dem Komma stehen die Cent.', 'Antes de la coma van los euros. Después de la coma van los céntimos.', 'The euros come before the point. The cents come after the point.'),
      { tabelle: [[t(r`$5$ € $45$ ct`, r`$5$ € $45$ ct`, r`€$5$ and $45$ ct`), r`$545$ ct`, t(r`$5.45$ €`, r`$5.45$ €`, r`€$5.45$`)], [t(r`$5$ € $5$ ct`, r`$5$ € $5$ ct`, r`€$5$ and $5$ ct`), r`$505$ ct`, t(r`$5.05$ €`, r`$5.05$ €`, r`€$5.05$`)], [r`$45$ ct`, r`$45$ ct`, t(r`$0.45$ €`, r`$0.45$ €`, r`€$0.45$`)]] },
      t(r`Bei $5$ ct brauchst du eine Null: $5.05$ € und nicht $5.5$ €.`, r`Con $5$ ct necesitas un cero: $5.05$ € y no $5.5$ €.`, r`With $5$ ct you need a zero: €$5.05$ and not €$5.5$.`),
    ] },
    { titel: t('Preise zusammenzählen', 'Sumar precios', 'Adding prices'), text: [
      t(r`$4.60$ € und $2.70$ €: Rechne erst die Euro, dann die Cent.`, r`$4.60$ € y $2.70$ €: suma primero los euros y después los céntimos.`, r`€$4.60$ and €$2.70$: add the euros first, then the cents.`),
      t(r`$4$ € und $2$ € sind $6$ €. $60$ ct und $70$ ct sind $130$ ct, also $1$ € und $30$ ct.`, r`$4$ € y $2$ € son $6$ €. $60$ ct y $70$ ct son $130$ ct, es decir, $1$ € y $30$ ct.`, r`€$4$ and €$2$ is €$6$. $60$ ct and $70$ ct is $130$ ct, so €$1$ and $30$ ct.`),
      r`$$4.60+2.70=7.30$$`,
    ] },
    { titel: t('Rückgeld: bis zum Schein ergänzen', 'El cambio: completar hasta el billete', 'Change: count up to the note'), text: [
      t(r`Etwas kostet $6.35$ €. Du zahlst mit $10$ €. Zähle in Cent hoch, von $635$ bis $1000$:`, r`Algo cuesta $6.35$ €. Pagas con $10$ €. Cuenta en céntimos, de $635$ a $1000$:`, r`Something costs €$6.35$. You pay with €$10$. Count up in cents, from $635$ to $1000$:`),
      { figur: rechenstrich(635, [5, 60, 300]), alt: t('Rechenstrich: von 635 plus 5 bis 640, plus 60 bis 700, plus 300 bis 1000.', 'Línea de cálculo: de 635 más 5 a 640, más 60 a 700, más 300 a 1000.', 'Empty number line: from 635 plus 5 to 640, plus 60 to 700, plus 300 to 1000.') },
      t(r`Das sind $365$ ct. Du bekommst $3.65$ € zurück.`, r`Son $365$ ct. Te devuelven $3.65$ €.`, r`That is $365$ ct. You get €$3.65$ back.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Mila kauft für die Wanderung einen Kompass für $7.80$ € und eine Karte für $4.50$ €. An der Kasse gibt sie $20$ € hin. Was bekommt sie zurück?`, r`Mila compra para la excursión una brújula de $7.80$ € y un mapa de $4.50$ €. Paga con un billete de $20$ €. ¿Cuánto dinero le devuelven?`, r`Mila buys a compass for €$7.80$ and a map for €$4.50$ for a hike. She pays with a €$20$ note. How much money does she get back?`)],
    schritte: [
      s(t('Beide Preise zusammen', 'Los dos precios juntos', 'Both prices together'), t(r`$7$ € und $4$ € sind $11$ €. $80$ ct und $50$ ct sind $1$ € und $30$ ct.`, r`$7$ € y $4$ € son $11$ €. $80$ ct y $50$ ct son $1$ € y $30$ ct.`, r`€$7$ and €$4$ is €$11$. $80$ ct and $50$ ct is €$1$ and $30$ ct.`), r`$$7.80+4.50=12.30$$`),
      s(t('Rückgeld', 'El cambio', 'The change'), t(r`Von $12.30$ € bis $13$ € fehlen $70$ ct. Bis $20$ € fehlen noch $7$ €.`, r`De $12.30$ € a $13$ € faltan $70$ ct. Hasta $20$ € faltan $7$ € más.`, r`From €$12.30$ to €$13$ it is $70$ ct. To €$20$ it is another €$7$.`), r`$$20-12.30=7.70$$`),
    ],
    antwort: t(r`Mila bekommt $7.70$ € zurück.`, r`A Mila le devuelven $7.70$ €.`, r`Mila gets €$7.70$ back.`),
  },
  fehler: [
    { titel: t('Die Null vergessen', 'Olvidar el cero', 'Forgetting the zero'), text: [t(r`$2$ € und $6$ ct sind $2.06$ €. $2.60$ € sind $2$ € und $60$ ct.`, r`$2$ € y $6$ ct son $2.06$ €. $2.60$ € son $2$ € y $60$ ct.`, r`€$2$ and $6$ ct is €$2.06$. €$2.60$ is €$2$ and $60$ ct.`)] },
    { titel: t('Cent und Euro durcheinander', 'Mezclar céntimos y euros', 'Mixing up cents and euros'), text: [t(r`$90$ ct sind weniger als $2$ €, auch wenn $90$ größer als $2$ ist. Schau immer auf die Einheit.`, r`$90$ ct es menos que $2$ €, aunque $90$ es mayor que $2$. Mira siempre la unidad.`, r`$90$ ct is less than €$2$, even though $90$ is larger than $2$. Always look at the unit.`)] },
    { titel: t('Über den Euro gerechnet', 'Pasarse del euro', 'Going over a euro'), text: [t(r`$3.80$ € und $40$ ct sind $4.20$ €, nicht $3.120$ €. Aus $120$ ct werden $1$ € und $20$ ct.`, r`$3.80$ € y $40$ ct son $4.20$ €, no $3.120$ €. $120$ ct son $1$ € y $20$ ct.`, r`€$3.80$ and $40$ ct is €$4.20$, not €$3.120$. $120$ ct becomes €$1$ and $20$ ct.`)] },
  ],
  aufgaben: [
    { id: 'geld-zaehlen', niveau: 1, punkte: 3, rechner: false,
      titel: t('Zähl das Geld', 'Cuenta el dinero', 'Count the money'),
      aufgabe: [t('Das liegt in Inas Schatzkiste:', 'Esto hay en la caja de tesoros de Ina:', 'This is in Ina’s treasure box:'), { figur: geld([500, 200, 200, 50, 10, 5]), alt: t('Ein Schein zu 5 €, zwei Münzen zu 2 €, je eine Münze zu 50 ct, 10 ct und 5 ct.', 'Un billete de 5 €, dos monedas de 2 €, y una moneda de 50 ct, una de 10 ct y una de 5 ct.', 'A €5 note, two €2 coins, and one coin each of 50 ct, 10 ct and 5 ct.') }],
      felder: [
        zahl(t('Wie viel Geld ist das? Schreib mit Komma.', '¿Cuánto dinero es? Escríbelo con coma.', 'How much money is that? Write it with a point.'), 9.65, () => summe(500, 200, 200, 50, 10, 5) / 100, { einheit: '€', fallen: [[7.65, t(r`Es sind **zwei** Münzen zu $2$ €.`, r`Son **dos** monedas de $2$ €.`, r`There are **two** €$2$ coins.`), () => summe(500, 200, 50, 10, 5) / 100], [9.55, t(r`Die Münze zu $10$ ct fehlt noch.`, r`Falta la moneda de $10$ ct.`, r`The $10$ ct coin is still missing.`), () => summe(500, 400, 50, 5) / 100]] }),
        zahl(t('Wie viele Cent sind das?', '¿Cuántos céntimos son?', 'How many cents is that?'), 965, () => summe(500, 200, 200, 50, 10, 5), { einheit: 'ct', fallen: [[65, t('Vergiss die Euro nicht.', 'No olvides los euros.', 'Do not forget the euros.'), () => summe(50, 10, 5)], [74, t(r`$1$ € sind $100$ ct.`, r`$1$ € son $100$ ct.`, r`€$1$ is $100$ ct.`), () => 9 + 65]] }),
        zahl(t(r`Ina legt noch eine Münze zu $20$ ct dazu. Wie viel Geld ist jetzt in der Kiste?`, r`Ina agrega una moneda de $20$ ct. ¿Cuánto dinero hay ahora en la caja?`, r`Ina adds a $20$ ct coin. How much money is in the box now?`), 9.85, () => summe(965, 20) / 100, { einheit: '€', fallen: [[9.67, t(r`Das sind nur $2$ ct mehr.`, r`Eso es solo $2$ ct más.`, r`That is only $2$ ct more.`), () => 967 / 100], [11.65, t(r`Das sind $2$ € mehr, nicht $20$ ct.`, r`Eso es $2$ € más, no $20$ ct.`, r`That is €$2$ more, not $20$ ct.`), () => 1165 / 100]] }),
      ],
      tipp: t('Zähl zuerst die Euro. Dann zählst du die Cent.', 'Cuenta primero los euros. Después cuenta los céntimos.', 'Count the euros first. Then count the cents.'),
      schritte: [
        s(t('Euro und Cent', 'Euros y céntimos', 'Euros and cents'), t('Die Euro:', 'Los euros:', 'The euros:'), r`$$5+2+2=9$$`, t('Die Cent:', 'Los céntimos:', 'The cents:'), r`$$50+10+5=65$$`, t(r`Zusammen: $9.65$ €`, r`En total: $9.65$ €`, r`Altogether: €$9.65$`)),
        s(t('In Cent', 'En céntimos', 'In cents'), r`$$900+65=965$$`),
        s(t('Noch 20 ct', '20 ct más', 'Another 20 ct'), t(r`$65$ ct und $20$ ct sind $85$ ct. Also: $9.85$ €`, r`$65$ ct y $20$ ct son $85$ ct. Entonces: $9.85$ €`, r`$65$ ct and $20$ ct is $85$ ct. So: €$9.85$`)),
      ] },
    { id: 'mit-komma', niveau: 1, punkte: 3, rechner: false,
      titel: t('Mit und ohne Komma', 'Con y sin coma', 'With and without the point'),
      aufgabe: [t(r`Denk daran: $1$ € sind $100$ ct.`, r`Recuerda: $1$ € son $100$ ct.`, r`Remember: €$1$ is $100$ ct.`)],
      felder: [
        zahl(t(r`Schreib $7$ € und $8$ ct in Euro mit Komma.`, r`Escribe $7$ € y $8$ ct en euros con coma.`, r`Write €$7$ and $8$ ct in euros with a point.`), 7.08, () => summe(700, 8) / 100, { einheit: '€', fallen: [[7.8, t(r`Das wären $80$ ct. Vor die $8$ gehört eine Null.`, r`Eso serían $80$ ct. Delante del $8$ va un cero.`, r`That would be $80$ ct. A zero goes in front of the $8$.`), () => summe(700, 80) / 100], [15, t('Euro und Cent darfst du nicht einfach zusammenzählen.', 'No se pueden sumar euros y céntimos así nomás.', 'You cannot simply add euros and cents.'), () => 7 + 8]] }),
        zahl(t(r`Schreib $370$ ct in Euro mit Komma.`, r`Escribe $370$ ct en euros con coma.`, r`Write $370$ ct in euros with a point.`), 3.7, () => 370 / 100, { einheit: '€', fallen: [[37, t(r`$37$ € sind viel mehr. $300$ ct sind $3$ €.`, r`$37$ € es mucho más. $300$ ct son $3$ €.`, r`€$37$ is much more. $300$ ct is €$3$.`), () => 370 / 10], [3.07, t(r`Das sind nur $307$ ct.`, r`Eso son solo $307$ ct.`, r`That is only $307$ ct.`), () => 307 / 100]] }),
        zahl(t(r`Wie viele Cent sind $4.05$ €?`, r`¿Cuántos céntimos son $4.05$ €?`, r`How many cents is €$4.05$?`), 405, () => summe(4 * 100, 5), { einheit: 'ct', fallen: [[45, t(r`$4$ € sind schon $400$ ct.`, r`$4$ € ya son $400$ ct.`, r`€$4$ is already $400$ ct.`), () => 4 * 10 + 5], [450, t(r`Hinter dem Komma steht $05$. Das sind nur $5$ ct.`, r`Después de la coma dice $05$. Son solo $5$ ct.`, r`After the point it says $05$. That is only $5$ ct.`), () => 4 * 100 + 50]] }),
      ],
      tipp: t('Schreib die Cent mit zwei Ziffern. Notfalls hilft eine Null.', 'Escribe los céntimos con dos cifras. Si hace falta, usa un cero.', 'Write the cents with two digits. Use a zero if you need one.'),
      schritte: [
        s(t('8 Cent', '8 céntimos', '8 cents'), t(r`$8$ ct schreibst du als $08$. Also: $7.08$ €`, r`$8$ ct se escribe $08$. Entonces: $7.08$ €`, r`You write $8$ ct as $08$. So: €$7.08$`)),
        s(t('370 Cent', '370 céntimos', '370 cents'), t(r`$370$ ct sind $3$ € und $70$ ct. Also: $3.70$ €`, r`$370$ ct son $3$ € y $70$ ct. Entonces: $3.70$ €`, r`$370$ ct is €$3$ and $70$ ct. So: €$3.70$`)),
        s(t('In Cent', 'En céntimos', 'In cents'), r`$$400+5=405$$`),
      ] },
    { id: 'drachen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Vier Preise vergleichen', 'Comparar cuatro precios', 'Comparing four prices'),
      aufgabe: [t('An vier Ständen gibt es den gleichen Drachen. Die Preise sind verschieden aufgeschrieben.', 'En cuatro puestos venden la misma cometa. Los precios están escritos de distinta forma.', 'Four stalls sell the same kite. The prices are written in different ways.'), { tabelle: [['A', t(r`$6.15$ €`, r`$6.15$ €`, r`€$6.15$`)], ['B', r`$651$ ct`], ['C', t(r`$6$ € $5$ ct`, r`$6$ € $5$ ct`, r`€$6$ and $5$ ct`)], ['D', t(r`$6.50$ €`, r`$6.50$ €`, r`€$6.50$`)]] }],
      felder: [
        wahl(t('Wo ist der Drachen am teuersten?', '¿Dónde es más cara la cometa?', 'Where does the kite cost the most?'), ['A', 'B', 'C', 'D'], 1, () => DRACHEN.indexOf(Math.max(...DRACHEN)), { warum: [t(r`$6.15$ € sind $615$ ct. Das ist weniger als $651$ ct.`, r`$6.15$ € son $615$ ct. Es menos que $651$ ct.`, r`€$6.15$ is $615$ ct. That is less than $651$ ct.`), null, t(r`$6$ € $5$ ct sind nur $605$ ct.`, r`$6$ € $5$ ct son solo $605$ ct.`, r`€$6$ and $5$ ct is only $605$ ct.`), t(r`$6.50$ € sind $650$ ct. Vergleiche mit Stand B.`, r`$6.50$ € son $650$ ct. Compara con el puesto B.`, r`€$6.50$ is $650$ ct. Compare with stall B.`)] }),
        wahl(t('Wo ist er am billigsten?', '¿Dónde es más barata?', 'Where does it cost the least?'), ['A', 'B', 'C', 'D'], 2, () => DRACHEN.indexOf(Math.min(...DRACHEN)), { warum: [t(r`$6.15$ € sind $615$ ct. Vergleiche mit Stand C.`, r`$6.15$ € son $615$ ct. Compara con el puesto C.`, r`€$6.15$ is $615$ ct. Compare with stall C.`), t(r`$651$ ct sind mehr als $6.50$ €.`, r`$651$ ct es más que $6.50$ €.`, r`$651$ ct is more than €$6.50$.`), null, t(r`$6.50$ € sind $650$ ct. Vergleiche mit Stand C.`, r`$6.50$ € son $650$ ct. Compara con el puesto C.`, r`€$6.50$ is $650$ ct. Compare with stall C.`)] }),
        zahl(t('Wie viel Cent sparst du am billigsten Stand gegenüber dem teuersten?', '¿Cuántos céntimos ahorras en el puesto más barato frente al más caro?', 'How many cents do you save at the cheapest stall compared with the dearest?'), 46, () => Math.max(...DRACHEN) - Math.min(...DRACHEN), { einheit: 'ct', fallen: [[36, t(r`Das ist der Unterschied zwischen A und B.`, r`Esa es la diferencia entre A y B.`, r`That is the difference between A and B.`), () => 651 - 615], [45, t(r`Das ist der Unterschied zwischen C und D.`, r`Esa es la diferencia entre C y D.`, r`That is the difference between C and D.`), () => 650 - 605]] }),
      ],
      tipp: t('Schreib alle vier Preise in Cent auf.', 'Escribe los cuatro precios en céntimos.', 'Write all four prices in cents.'),
      schritte: [
        s(t('Alles in Cent', 'Todo en céntimos', 'Everything in cents'), t(r`A: $615$ ct, B: $651$ ct, C: $605$ ct, D: $650$ ct`, r`A: $615$ ct, B: $651$ ct, C: $605$ ct, D: $650$ ct`, r`A: $615$ ct, B: $651$ ct, C: $605$ ct, D: $650$ ct`)),
        s(t('Größte und kleinste Zahl', 'Número mayor y menor', 'Largest and smallest number'), t(r`$651$ ist am größten: Stand B. $605$ ist am kleinsten: Stand C.`, r`$651$ es el mayor: puesto B. $605$ es el menor: puesto C.`, r`$651$ is the largest: stall B. $605$ is the smallest: stall C.`)),
        s(t('Unterschied', 'Diferencia', 'Difference'), r`$$651-605=46$$`),
      ] },
    { id: 'bastelladen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Im Bastelladen', 'En la tienda de manualidades', 'At the craft shop'),
      aufgabe: [t('Das sind die Preise:', 'Estos son los precios:', 'These are the prices:'), { tabelle: [[t('Pinsel', 'pincel', 'paintbrush'), t(r`$1.95$ €`, r`$1.95$ €`, r`€$1.95$`)], [t('Wolle', 'lana', 'wool'), t(r`$3.30$ €`, r`$3.30$ €`, r`€$3.30$`)], [t('Kleber', 'pegamento', 'glue'), t(r`$2.75$ €`, r`$2.75$ €`, r`€$2.75$`)]] }],
      felder: [
        zahl(t('Tarek kauft den Pinsel und die Wolle. Wie viel kostet das zusammen?', 'Tarek compra el pincel y la lana. ¿Cuánto cuesta todo junto?', 'Tarek buys the paintbrush and the wool. How much is that altogether?'), 5.25, () => summe(195, 330) / 100, { einheit: '€', fallen: [[4.25, t(r`$95$ ct und $30$ ct sind mehr als $1$ €.`, r`$95$ ct y $30$ ct es más de $1$ €.`, r`$95$ ct and $30$ ct is more than €$1$.`), () => 4 + (95 + 30 - 100) / 100]] }),
        zahl(t(r`Tarek zahlt mit einem Schein zu $10$ €. Wie viel bekommt er zurück?`, r`Tarek paga con un billete de $10$ €. ¿Cuánto le devuelven?`, r`Tarek pays with a €$10$ note. How much does he get back?`), 4.75, () => (1000 - summe(195, 330)) / 100, { einheit: '€', fallen: [[5.75, t(r`Prüfe mit plus: $5.25+5.75$ ist mehr als $10$.`, r`Comprueba con una suma: $5.25+5.75$ es más que $10$.`, r`Check with plus: $5.25+5.75$ is more than $10$.`), () => (1100 - 525) / 100], [5.25, t('So viel kosten die Sachen. Gefragt ist das Rückgeld.', 'Eso cuestan las cosas. Se pregunta por el cambio.', 'That is the price. The question is about the change.'), () => 525 / 100]] }),
        zahl(t('Ina kauft alle drei Sachen. Wie viel kostet das?', 'Ina compra las tres cosas. ¿Cuánto cuesta?', 'Ina buys all three things. How much does that cost?'), 8, () => summe(195, 330, 275) / 100, { einheit: '€', fallen: [[7, t(r`$95$, $30$ und $75$ ct sind zusammen $2$ €.`, r`$95$, $30$ y $75$ ct son en total $2$ €.`, r`$95$, $30$ and $75$ ct make €$2$ altogether.`), () => 6 + 1], [6, t('Du hast nur die Euro gezählt. Die Cent fehlen noch.', 'Contaste solo los euros. Faltan los céntimos.', 'You only counted the euros. The cents are still missing.'), () => 1 + 3 + 2]] }),
      ],
      tipp: t(r`$1.95$ € sind fast $2$ €. Rechne mit $2$ € und nimm $5$ ct weg.`, r`$1.95$ € son casi $2$ €. Calcula con $2$ € y quita $5$ ct.`, r`€$1.95$ is almost €$2$. Work with €$2$ and take away $5$ ct.`),
      schritte: [
        s(t('Pinsel und Wolle', 'Pincel y lana', 'Paintbrush and wool'), r`$$3.30+2=5.30$$`, r`$$5.30-0.05=5.25$$`),
        s(t('Rückgeld', 'El cambio', 'The change'), t(r`Von $5.25$ € bis $6$ € fehlen $75$ ct. Bis $10$ € fehlen noch $4$ €.`, r`De $5.25$ € a $6$ € faltan $75$ ct. Hasta $10$ € faltan $4$ € más.`, r`From €$5.25$ to €$6$ it is $75$ ct. To €$10$ it is another €$4$.`), r`$$10-5.25=4.75$$`),
        s(t('Alle drei Sachen', 'Las tres cosas', 'All three things'), r`$$5.25+2.75=8$$`),
      ] },
    { id: 'muenzraetsel', niveau: 2, punkte: 4, rechner: false,
      titel: t('Münzen in der Hosentasche', 'Monedas en el bolsillo', 'Coins in a pocket'),
      aufgabe: [t('Diese Münzen gibt es:', 'Estas monedas existen:', 'These are the coins there are:'), { figur: geld([1, 2, 5, 10, 20, 50, 100, 200]), alt: t('Münzen zu 1 ct, 2 ct, 5 ct, 10 ct, 20 ct, 50 ct, 1 € und 2 €.', 'Monedas de 1 ct, 2 ct, 5 ct, 10 ct, 20 ct, 50 ct, 1 € y 2 €.', 'Coins of 1 ct, 2 ct, 5 ct, 10 ct, 20 ct, 50 ct, €1 and €2.') }],
      felder: [
        zahl(t(r`Tarek hat genau $3$ Münzen. Zusammen sind es $75$ ct. Welche von seinen Münzen ist am wenigsten wert?`, r`Tarek tiene exactamente $3$ monedas. En total son $75$ ct. ¿Cuál de sus monedas vale menos?`, r`Tarek has exactly $3$ coins. Altogether they make $75$ ct. Which of his coins is worth the least?`), 5, () => { const l = legen(75, 3); return l.length === 1 ? l[0][0] : NaN; }, { einheit: 'ct', fallen: [[25, t(r`Eine Münze zu $25$ ct gibt es hier nicht.`, r`Aquí no hay monedas de $25$ ct.`, r`There is no $25$ ct coin here.`), () => 75 / 3], [20, t(r`$50$ ct und $20$ ct sind erst $70$ ct. Es fehlt eine Münze.`, r`$50$ ct y $20$ ct son solo $70$ ct. Falta una moneda.`, r`$50$ ct and $20$ ct is only $70$ ct. One coin is missing.`)]] }),
        zahl(t(r`Mila hat genau $4$ Münzen. Zusammen sind es $1$ €. Welche von ihren Münzen ist am wenigsten wert?`, r`Mila tiene exactamente $4$ monedas. En total son $1$ €. ¿Cuál de sus monedas vale menos?`, r`Mila has exactly $4$ coins. Altogether they make €$1$. Which of her coins is worth the least?`), 10, () => { const l = legen(100, 4); return l.length === 1 ? l[0][0] : NaN; }, { einheit: 'ct', fallen: [[25, t(r`Eine Münze zu $25$ ct gibt es hier nicht.`, r`Aquí no hay monedas de $25$ ct.`, r`There is no $25$ ct coin here.`), () => 100 / 4], [20, t(r`$4$ Münzen zu $20$ ct sind nur $80$ ct. Nimm auch eine zu $50$ ct.`, r`$4$ monedas de $20$ ct son solo $80$ ct. Usa también una de $50$ ct.`, r`$4$ coins of $20$ ct make only $80$ ct. Use a $50$ ct coin as well.`), () => 80 / 4]] }),
        zahl(t(r`Ina hat nur Münzen zu $20$ ct. Zusammen sind es $2$ €. Wie viele Münzen hat sie?`, r`Ina tiene solo monedas de $20$ ct. En total son $2$ €. ¿Cuántas monedas tiene?`, r`Ina only has $20$ ct coins. Altogether they make €$2$. How many coins does she have?`), 10, () => legen(200, 10).filter((l) => l.every((m) => m === 20)).length * 10, { fallen: [[5, t(r`Das ist erst $1$ €.`, r`Eso es solo $1$ €.`, r`That is only €$1$.`), () => 100 / 20], [40, t(r`Teile $200$ ct durch $20$ ct.`, r`Divide $200$ ct entre $20$ ct.`, r`Divide $200$ ct by $20$ ct.`), () => 2 * 20]] }),
      ],
      tipp: t(r`Probiere zuerst mit einer Münze zu $50$ ct. Wie viel fehlt dann noch?`, r`Prueba primero con una moneda de $50$ ct. ¿Cuánto falta entonces?`, r`Try a $50$ ct coin first. How much is still missing then?`),
      schritte: [
        s(t('Drei Münzen', 'Tres monedas', 'Three coins'), r`$$50+20+5=75$$`),
        s(t('Vier Münzen', 'Cuatro monedas', 'Four coins'), r`$$50+20+20+10=100$$`),
        s(t('Nur 20 ct', 'Solo 20 ct', 'Only 20 ct'), t(r`$2$ € sind $200$ ct.`, r`$2$ € son $200$ ct.`, r`€$2$ is $200$ ct.`), r`$$200\geteilt20=10$$`),
      ] },
    { id: 'feige-und-mango', niveau: 3, punkte: 5, rechner: false,
      titel: t('Feige und Mango', 'Higo y mango', 'Fig and mango'),
      aufgabe: [t('Am Obststand stehen zwei Schilder:', 'En el puesto de fruta hay dos carteles:', 'There are two signs at the fruit stall:'), { tabelle: [[t(r`$2$ Feigen und $1$ Mango`, r`$2$ higos y $1$ mango`, r`$2$ figs and $1$ mango`), t(r`$2.30$ €`, r`$2.30$ €`, r`€$2.30$`)], [t(r`$2$ Feigen und $2$ Mangos`, r`$2$ higos y $2$ mangos`, r`$2$ figs and $2$ mangoes`), t(r`$3.80$ €`, r`$3.80$ €`, r`€$3.80$`)]] }, t('Jede Feige kostet gleich viel. Jede Mango kostet gleich viel.', 'Todos los higos cuestan lo mismo. Todos los mangos cuestan lo mismo.', 'All figs cost the same. All mangoes cost the same.')],
      felder: [
        zahl(t('Wie viel kostet eine Mango?', '¿Cuánto cuesta un mango?', 'How much is one mango?'), 1.5, () => MANGO / 100, { einheit: '€', fallen: [[1.9, t('Du hast den zweiten Preis halbiert. Dann hast du noch eine Feige dabei.', 'Dividiste el segundo precio a la mitad. Ahí todavía hay un higo.', 'You halved the second price. That still includes a fig.'), () => 380 / 2 / 100]] }),
        zahl(t('Wie viel kostet eine Feige?', '¿Cuánto cuesta un higo?', 'How much is one fig?'), 0.4, () => FEIGE / 100, { einheit: '€', fallen: [[0.8, t('So viel kosten zwei Feigen.', 'Eso cuestan dos higos.', 'That is the price of two figs.'), () => 2 * FEIGE / 100], [1.15, t('In der Hälfte steckt auch noch eine halbe Mango.', 'En esa mitad también hay medio mango.', 'That half still includes half a mango.'), () => 230 / 2 / 100]] }),
        zahl(t(r`Wie viel kosten $4$ Feigen und $1$ Mango?`, r`¿Cuánto cuestan $4$ higos y $1$ mango?`, r`How much are $4$ figs and $1$ mango?`), 3.1, () => summe(4 * FEIGE, MANGO) / 100, { einheit: '€', fallen: [[4.6, t('Es sind mehr Feigen, aber nur eine Mango.', 'Hay más higos, pero solo un mango.', 'There are more figs, but only one mango.'), () => 2 * 230 / 100], [2.7, t('Es kommen zwei Feigen dazu, nicht nur eine.', 'Se agregan dos higos, no solo uno.', 'Two more figs are added, not just one.'), () => summe(230, FEIGE) / 100]] }),
      ],
      tipp: t('Vergleiche die beiden Schilder. Was ist beim zweiten Schild mehr?', 'Compara los dos carteles. ¿Qué hay de más en el segundo?', 'Compare the two signs. What is extra on the second sign?'),
      schritte: [
        s(t('Der Unterschied ist eine Mango', 'La diferencia es un mango', 'The difference is one mango'), r`$$3.80-2.30=1.50$$`),
        s(t('Dann die Feigen', 'Después los higos', 'Then the figs'), t('Zwei Feigen kosten:', 'Dos higos cuestan:', 'Two figs cost:'), r`$$2.30-1.50=0.80$$`, t('Eine Feige kostet die Hälfte:', 'Un higo cuesta la mitad:', 'One fig is half of that:'), r`$$0.80\geteilt2=0.40$$`),
        s(t('Zwei Feigen mehr', 'Dos higos más', 'Two more figs'), r`$$2.30+0.80=3.10$$`),
      ] },
  ],
};
