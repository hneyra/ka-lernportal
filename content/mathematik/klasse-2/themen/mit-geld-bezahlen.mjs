import { t, r, s, zahl, wahl, muenzen, strich } from '../../../helfer.mjs';

const summe = (l) => l.reduce((a, b) => a + b, 0);
const MUENZEN = [50, 20, 10, 5, 2, 1];
/** Alle Arten, einen Betrag zu legen, die kürzeste zuerst: der unabhängige Weg neben „immer die größte Münze“ */
const legen = (n, ab = 0) => (n === 0 ? [[]] : MUENZEN.flatMap((m, i) => (i < ab || m > n ? [] : legen(n - m, i).map((x) => [m, ...x])))).sort((a, b) => a.length - b.length);
const TASCHE = [20, 10, 5, 2, 2], ROSA = [500, 100, 100, 20, 20], BEN = [10, 10, 10, 10, 10, 10], EVA = [50, 50];
const STAB = 6, HUT = 17, UMHANG = 24;
const euro = (n) => t(`$${n}$ €`, `$${n}$ €`, `€$${n}$`);

export default {
  id: 'mit-geld-bezahlen', reihe: 90, bereich: 'groessen', farbe: 'ocker', vorher: ['plus-ueber-den-zehner', 'minus-ueber-den-zehner'],
  slug: t('mit-geld-bezahlen', 'pagar-con-dinero', 'paying-with-money'),
  titel: t('Mit Geld bezahlen', 'Pagar con dinero', 'Paying with money'),
  kurz: t('Münzen zählen, genau bezahlen und Rückgeld finden.', 'Contar monedas, pagar justo y hallar el cambio.', 'Count coins, pay exactly and find the change.'),
  suche: t(
    'Geld Euro Cent Münzen Scheine zählen bezahlen einkaufen Preis Rückgeld Wechselgeld wenige Münzen Grundschule',
    'dinero euros céntimos monedas billetes contar pagar comprar precio cambio vuelto pocas monedas primaria',
    'money euros cents coins notes count pay shopping price change few coins primary school',
  ),
  merke: [
    { titel: t('Euro und Cent', 'Euros y céntimos', 'Euros and cents'), text: [
      muenzen([1, 2, 5, 10, 20, 50, 100, 200]),
      t('Auf jeder Münze steht, was sie wert ist.', 'Cada moneda dice cuánto vale.', 'Each coin shows what it is worth.'),
      t(r`Es gibt Cent (ct) und Euro (€). $100$ ct sind $1$ €.`, r`Hay céntimos (ct) y euros (€). $100$ ct son $1$ €.`, r`There are cents (ct) and euros (€). $100$ ct is €$1$.`),
      t(r`Scheine sind mehr wert: $5$ €, $10$ €, $20$ €, $50$ € und mehr.`, r`Los billetes valen más: $5$ €, $10$ €, $20$ €, $50$ € y más.`, r`Notes are worth more: €$5$, €$10$, €$20$, €$50$ and more.`),
    ] },
    { titel: t('Geld zählen', 'Contar dinero', 'Counting money'), text: [
      muenzen([1000, 200, 200, 20, 5]),
      t('Zähle zuerst die Euro. Fang mit dem größten an.', 'Cuenta primero los euros. Empieza por el mayor.', 'Count the euros first. Start with the largest.'),
      r`$$10+2+2=14$$`,
      t('Zähle dann die Cent:', 'Después cuenta los céntimos:', 'Then count the cents:'),
      r`$$20+5=25$$`,
      t(r`Das sind $14$ € $25$ ct.`, r`Son $14$ € $25$ ct.`, r`That is €$14$ and $25$ ct.`),
    ] },
    { titel: t('Wenige Münzen nehmen', 'Usar pocas monedas', 'Using few coins'), text: [
      t(r`Du willst $67$ ct legen. Nimm immer die größte Münze, die noch passt.`, r`Quieres formar $67$ ct. Toma siempre la moneda más grande que quepa.`, r`You want to make $67$ ct. Always take the largest coin that still fits.`),
      muenzen([50, 10, 5, 2]),
      r`$$50+10+5+2=67$$`,
    ] },
    { titel: t('Rückgeld', 'El cambio', 'Change'), text: [
      t(r`Etwas kostet $11$ €. Du gibst $20$ €. Das ist zu viel.`, r`Algo cuesta $11$ €. Pagas con $20$ €. Es demasiado.`, r`Something costs €$11$. You give €$20$. That is too much.`),
      t(r`Zähle vom Preis weiter bis $20$:`, r`Cuenta desde el precio hasta $20$:`, r`Count on from the price to $20$:`),
      strich(11, [9]),
      t(r`Du bekommst $9$ € zurück.`, r`Te devuelven $9$ €.`, r`You get €$9$ back.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Pina kauft Schmetterlingsflügel für $19$ € und eine Maske für $8$ €.`, r`Pina compra unas alas de mariposa por $19$ € y una máscara por $8$ €.`, r`Pina buys butterfly wings for €$19$ and a mask for €$8$.`), t('Sie bezahlt mit diesen Scheinen:', 'Paga con estos billetes:', 'She pays with these notes:'), muenzen([2000, 1000]), t('Wie viel bekommt sie zurück?', '¿Cuánto le devuelven?', 'How much does she get back?')],
    schritte: [
      s(t('Beide Preise', 'Los dos precios', 'Both prices'), r`$$19+8=27$$`),
      s(t('Pinas Geld', 'El dinero de Pina', 'Pina’s money'), r`$$20+10=30$$`),
      s(t('Rückgeld', 'El cambio', 'The change'), r`$$27+3=30$$`),
    ],
    antwort: t(r`Pina bekommt $3$ € zurück.`, r`A Pina le devuelven $3$ €.`, r`Pina gets €$3$ back.`),
  },
  fehler: [
    { titel: t('Münzen gezählt statt Geld', 'Contar monedas y no dinero', 'Counting coins, not money'), text: [
      muenzen([20, 20, 5]),
      t(r`Das sind $3$ Münzen, aber $45$ ct.`, r`Son $3$ monedas, pero $45$ ct.`, r`That is $3$ coins, but $45$ ct.`)] },
    { titel: t('Euro und Cent gemischt', 'Mezclar euros y céntimos', 'Mixing euros and cents'), text: [
      t(r`$2$ € und $10$ ct sind nicht $12$ €. Es sind $2$ € $10$ ct.`, r`$2$ € y $10$ ct no son $12$ €. Son $2$ € $10$ ct.`, r`€$2$ and $10$ ct is not €$12$. It is €$2$ and $10$ ct.`)] },
    { titel: t('Große Zahl, wenig Geld', 'Número grande, poco dinero', 'Large number, little money'), text: [
      t(r`$50$ ct sind weniger als $1$ €. Schau auf das Zeichen hinter der Zahl.`, r`$50$ ct es menos que $1$ €. Mira el signo junto al número.`, r`$50$ ct is less than €$1$. Look at the sign next to the number.`)] },
  ],
  aufgaben: [
    { id: 'hosentasche', niveau: 1, punkte: 3, rechner: false,
      titel: t('Was ist in der Hosentasche?', '¿Qué hay en el bolsillo?', 'What is in the pocket?'),
      aufgabe: [t('Max leert seine Hosentasche. Das liegt auf dem Tisch:', 'Max vacía su bolsillo. Esto queda en la mesa:', 'Max empties his pocket. This is on the table:'), muenzen(TASCHE)],
      felder: [
        zahl(t('Wie viele Münzen sind es?', '¿Cuántas monedas son?', 'How many coins are there?'), 5, () => muenzen(TASCHE).figur.boegen.length, { fallen: [[39, t('So viel Geld ist es. Zähle hier nur die Münzen.', 'Eso es el dinero. Aquí cuenta solo las monedas.', 'That is the money. Here, just count the coins.'), () => summe(TASCHE)], [4, t('Zwei Münzen sehen gleich aus. Zähle beide.', 'Hay dos monedas iguales. Cuenta las dos.', 'Two coins look the same. Count them both.'), () => new Set(TASCHE).size]] }),
        zahl(t('Wie viel Cent sind es zusammen?', '¿Cuántos céntimos son en total?', 'How many cents is it altogether?'), 39, () => 100 - 61, { einheit: 'ct', fallen: [[5, t('So viele Münzen sind es. Zähle, was sie wert sind.', 'Esas son las monedas. Cuenta lo que valen.', 'That is the number of coins. Count what they are worth.'), () => TASCHE.length], [37, t(r`Es gibt zwei Münzen zu $2$ ct.`, r`Hay dos monedas de $2$ ct.`, r`There are two $2$ ct coins.`), () => summe(TASCHE) - 2]] }),
        zahl(t(r`Eine Münze rollt weg. Jetzt sind es nur noch $29$ ct. Welche Münze war das?`, r`Una moneda se va rodando. Ahora quedan solo $29$ ct. ¿Qué moneda era?`, r`One coin rolls away. Now there is only $29$ ct left. Which coin was it?`), 10, () => TASCHE.find((m) => summe(TASCHE) - m === 29), { einheit: 'ct', fallen: [[29, t('So viel liegt noch da. Was fehlt?', 'Eso es lo que queda. ¿Qué falta?', 'That is what is left. What is missing?')], [20, t(r`Dann wären nur noch $19$ ct da.`, r`Entonces quedarían solo $19$ ct.`, r`Then only $19$ ct would be left.`), () => summe(TASCHE) - 19]] }),
      ],
      tipp: t('Fang mit der größten Münze an. Zähle dann weiter.', 'Empieza con la moneda más grande. Después sigue contando.', 'Start with the largest coin. Then count on.'),
      schritte: [
        s(t('Die Münzen', 'Las monedas', 'The coins'), t(r`Es liegen $5$ Münzen da.`, r`Hay $5$ monedas.`, r`There are $5$ coins.`)),
        s(t('Das Geld', 'El dinero', 'The money'), r`$$20+10+5+2+2=39$$`),
        s(t('Die fehlende Münze', 'La moneda que falta', 'The missing coin'), r`$$39-29=10$$`, t(r`Es war die Münze zu $10$ ct.`, r`Era la moneda de $10$ ct.`, r`It was the $10$ ct coin.`)),
      ] },
    { id: 'rosas-geld', niveau: 1, punkte: 3, rechner: false,
      titel: t('Rosas Geld', 'El dinero de Rosa', 'Rosa’s money'),
      aufgabe: [t('So viel Geld hat Rosa:', 'Este es el dinero de Rosa:', 'This is Rosa’s money:'), muenzen(ROSA)],
      felder: [
        zahl(t('Wie viele Euro sind es? Lass die Cent noch weg.', '¿Cuántos euros son? Deja aparte los céntimos.', 'How many euros is it? Leave the cents for now.'), 7, () => 5 + 2 * 1, { einheit: '€', fallen: [[6, t(r`Es sind zwei Münzen zu $1$ €.`, r`Hay dos monedas de $1$ €.`, r`There are two €$1$ coins.`), () => 5 + 1], [47, t('Euro und Cent darfst du nicht mischen.', 'No mezcles los euros con los céntimos.', 'Do not mix euros and cents.'), () => 5 + 1 + 1 + 20 + 20], [7.4, t('Schreib hier nur die Euro.', 'Escribe aquí solo los euros.', 'Write only the euros here.'), () => summe(ROSA) / 100]] }),
        zahl(t('Wie viele Cent sind es noch dazu?', '¿Y cuántos céntimos hay además?', 'And how many cents are there as well?'), 40, () => summe(ROSA) % 100, { einheit: 'ct', fallen: [[20, t(r`Es sind zwei Münzen zu $20$ ct.`, r`Hay dos monedas de $20$ ct.`, r`There are two $20$ ct coins.`)], [2, t('So viele Münzen sind es. Zähle, was sie wert sind.', 'Esas son las monedas. Cuenta lo que valen.', 'That is the number of coins. Count what they are worth.'), () => ROSA.filter((x) => x < 100).length]] }),
        zahl(t(r`Rosa bekommt noch $3$ Münzen zu $20$ ct. Wie viele Euro hat sie dann?`, r`Rosa recibe $3$ monedas más de $20$ ct. ¿Cuántos euros tiene entonces?`, r`Rosa gets $3$ more $20$ ct coins. How many euros does she have then?`), 8, () => summe([...ROSA, 20, 20, 20]) / 100, { einheit: '€', fallen: [[7, t('Zähle auch die Cent zusammen. Wird es ein ganzer Euro?', 'Suma también los céntimos. ¿Forman un euro?', 'Add up the cents too. Do they make a whole euro?')], [10, t('Es kommen Cent dazu, keine Euro.', 'Llegan céntimos, no euros.', 'She gets cents, not euros.'), () => 7 + 3]] }),
      ],
      tipp: t(r`Denk daran: $100$ ct sind $1$ €.`, r`Recuerda: $100$ ct son $1$ €.`, r`Remember: $100$ ct is €$1$.`),
      schritte: [
        s(t('Die Euro', 'Los euros', 'The euros'), r`$$5+1+1=7$$`),
        s(t('Die Cent', 'Los céntimos', 'The cents'), r`$$20+20=40$$`),
        s(t('Drei Münzen dazu', 'Tres monedas más', 'Three more coins'), r`$$40+20+20+20=100$$`, t(r`$100$ ct sind $1$ €. Rosa hat $8$ €.`, r`$100$ ct son $1$ €. Rosa tiene $8$ €.`, r`$100$ ct is €$1$. Rosa has €$8$.`)),
      ] },
    { id: 'der-faule-automat', niveau: 2, punkte: 3, rechner: false,
      titel: t('Der faule Automat', 'La máquina perezosa', 'The lazy machine'),
      aufgabe: [t('Dieser Automat ist faul. Er will so wenige Münzen wie möglich.', 'Esta máquina es perezosa. Quiere la menor cantidad de monedas.', 'This machine is lazy. It wants as few coins as possible.'), t('Du bezahlst immer genau. Diese Münzen hast du, von jeder ganz viele:', 'Siempre pagas justo. Tienes estas monedas, muchas de cada una:', 'You always pay exactly. You have these coins, lots of each:'), muenzen(MUENZEN)],
      felder: [
        zahl(t(r`Eine Seife kostet $72$ ct. Wie viele Münzen nimmst du?`, r`Un jabón cuesta $72$ ct. ¿Cuántas monedas usas?`, r`A soap costs $72$ ct. How many coins do you use?`), 3, () => legen(72)[0].length, { fallen: [[4, t(r`Es geht mit einer Münze weniger. Nimm für $2$ ct nur eine.`, r`Se puede con una moneda menos. Para $2$ ct usa solo una.`, r`You can do it with one coin fewer. Use just one for $2$ ct.`), () => [50, 20, 1, 1].length], [5, t(r`Fang mit $50$ ct an.`, r`Empieza con $50$ ct.`, r`Start with $50$ ct.`), () => [20, 20, 20, 10, 2].length]] }),
        zahl(t('Welche von diesen Münzen für die Seife ist am wenigsten wert?', '¿Cuál de esas monedas para el jabón vale menos?', 'Which of those coins for the soap is worth the least?'), 2, () => Math.min(...legen(72)[0]), { einheit: 'ct', fallen: [[1, t(r`Zwei Münzen zu $1$ ct sind zu viele. Nimm eine zu $2$ ct.`, r`Dos monedas de $1$ ct son demasiadas. Usa una de $2$ ct.`, r`Two $1$ ct coins are too many. Use one $2$ ct coin.`)], [50, t('Das ist die Münze, die am meisten wert ist.', 'Esa es la moneda que más vale.', 'That is the coin that is worth the most.'), () => Math.max(...legen(72)[0])]] }),
        zahl(t(r`Ein Kamm kostet $28$ ct. Wie viele Münzen nimmst du jetzt?`, r`Un peine cuesta $28$ ct. ¿Cuántas monedas usas ahora?`, r`A comb costs $28$ ct. How many coins do you use now?`), 4, () => legen(28)[0].length, { fallen: [[5, t(r`Es geht mit einer Münze weniger. Fang mit $20$ ct an.`, r`Se puede con una moneda menos. Empieza con $20$ ct.`, r`You can do it with one coin fewer. Start with $20$ ct.`), () => [10, 10, 5, 2, 1].length], [3, t(r`Rechne nach. Sind es wirklich $28$ ct?`, r`Revisa la suma. ¿De verdad son $28$ ct?`, r`Add them up. Is it really $28$ ct?`)]] }),
      ],
      tipp: t('Nimm immer die größte Münze, die noch passt.', 'Toma siempre la moneda más grande que quepa.', 'Always take the largest coin that still fits.'),
      schritte: [
        s(t('Die Seife', 'El jabón', 'The soap'), r`$$50+20+2=72$$`, t(r`Das sind $3$ Münzen. Am wenigsten wert ist die zu $2$ ct.`, r`Son $3$ monedas. La que menos vale es la de $2$ ct.`, r`That is $3$ coins. The $2$ ct coin is worth the least.`)),
        s(t('Der Kamm', 'El peine', 'The comb'), r`$$20+5+2+1=28$$`, t(r`Das sind $4$ Münzen.`, r`Son $4$ monedas.`, r`That is $4$ coins.`)),
      ] },
    { id: 'zauberladen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Im Zauberladen', 'En la tienda de magia', 'At the magic shop'),
      aufgabe: [t('Hier gibt es alles zum Zaubern:', 'Aquí hay de todo para hacer magia:', 'Here is everything you need for magic:'), { tabelle: [[t('Zauberstab', 'varita', 'wand'), euro(STAB)], [t('Hut', 'sombrero', 'hat'), euro(HUT)], [t('Umhang', 'capa', 'cloak'), euro(UMHANG)]] }],
      felder: [
        zahl(t('Was kosten Zauberstab und Hut zusammen?', '¿Cuánto cuestan la varita y el sombrero juntos?', 'How much are the wand and the hat together?'), 23, () => STAB + HUT, { einheit: '€', fallen: [[13, t(r`Der Zehner von der $17$ fehlt noch.`, r`Falta la decena de $17$.`, r`The ten of $17$ is still missing.`), () => 6 + 7], [30, t('Das sind Zauberstab und Umhang.', 'Eso es la varita y la capa.', 'That is the wand and the cloak.'), () => STAB + UMHANG], [11, t('Zusammen heißt plus.', 'Juntos es sumar.', 'Together means plus.'), () => HUT - STAB]] }),
        zahl(t(r`Nora kauft den Umhang. Sie gibt einen Schein zu $50$ €. Wie viel bekommt sie zurück?`, r`Nora compra la capa. Da un billete de $50$ €. ¿Cuánto le devuelven?`, r`Nora buys the cloak. She gives a €$50$ note. How much does she get back?`), 26, () => 50 - UMHANG, { einheit: '€', fallen: [[24, t('So viel kostet der Umhang.', 'Eso cuesta la capa.', 'That is the price of the cloak.')], [36, t(r`Prüfe mit plus: $24+36$ ist mehr als $50$.`, r`Comprueba sumando: $24+36$ es más de $50$.`, r`Check with plus: $24+36$ is more than $50$.`), () => 60 - UMHANG], [74, t('Du bekommst weniger zurück, als du gibst.', 'Te devuelven menos de lo que pagas.', 'You get back less than you give.'), () => 50 + UMHANG]] }),
        zahl(t(r`Ole hat $40$ €. Er kauft den Umhang. Danach möchte er noch den Hut. Wie viel Geld fehlt ihm dafür?`, r`Ole tiene $40$ €. Compra la capa. Después quiere también el sombrero. ¿Cuánto dinero le falta?`, r`Ole has €$40$. He buys the cloak. Then he wants the hat too. How much money is he short?`), 1, () => UMHANG + HUT - 40, { einheit: '€', fallen: [[16, t('So viel hat er noch. Vergleiche es mit dem Hut.', 'Eso le queda. Compáralo con el sombrero.', 'That is what he has left. Compare it with the hat.'), () => 40 - UMHANG], [0, t(r`$24+17$ ist mehr als $40$.`, r`$24+17$ es más de $40$.`, r`$24+17$ is more than $40$.`)], [41, t('So viel kostet beides. Er hat schon viel davon.', 'Eso cuestan los dos. Ya tiene una gran parte.', 'That is the price of both. He already has most of it.'), () => UMHANG + HUT]] }),
      ],
      tipp: t(r`Rückgeld: Zähle vom Preis weiter bis $50$.`, r`Para el cambio, cuenta desde el precio hasta $50$.`, r`For the change, count on from the price to $50$.`),
      schritte: [
        s(t('Zusammen', 'Juntos', 'Together'), r`$$17+6=23$$`),
        s(t('Noras Rückgeld', 'El cambio de Nora', 'Nora’s change'), strich(24, [6, 20]), r`$$50-24=26$$`),
        s(t('Oles Geld', 'El dinero de Ole', 'Ole’s money'), r`$$40-24=16$$`, t(r`Der Hut kostet $17$ €. Es fehlt $1$ €.`, r`El sombrero cuesta $17$ €. Falta $1$ €.`, r`The hat costs €$17$. He is €$1$ short.`)),
      ] },
    { id: 'die-pfauenfeder', niveau: 2, punkte: 4, rechner: false,
      titel: t('Die Pfauenfeder', 'La pluma de pavo real', 'The peacock feather'),
      aufgabe: [t(r`Eine Feder kostet $48$ ct. Ida zahlt mit $1$ €. Der Verkäufer zählt weiter:`, r`Una pluma cuesta $48$ ct. Ida paga con $1$ €. El vendedor sigue contando:`, r`A feather costs $48$ ct. Ida pays with €$1$. The seller counts on:`), strich(48, [2, 50], { boegen: { 0: 'A', 1: 'B' } })],
      felder: [
        zahl(t('Wie groß ist der Sprung A?', '¿De cuánto es el salto A?', 'How big is jump A?'), 2, () => 50 - 48, { fallen: [[50, t('So groß ist der andere Sprung.', 'De eso es el otro salto.', 'That is the other jump.'), () => 100 - 50], [12, t(r`Zähle nach: $49$, $50$.`, r`Cuenta otra vez: $49$, $50$.`, r`Count again: $49$, $50$.`), () => 60 - 48]] }),
        zahl(t('Wie groß ist der Sprung B?', '¿De cuánto es el salto B?', 'How big is jump B?'), 50, () => 100 - 50, { fallen: [[52, t('Das sind beide Sprünge zusammen.', 'Eso son los dos saltos juntos.', 'That is both jumps together.'), () => 100 - 48], [100, t('Da endet der Sprung. Wie weit ist er?', 'Ahí termina el salto. ¿Cuánto avanza?', 'That is where the jump ends. How far does it go?')]] }),
        zahl(t('Wie viel Cent bekommt Ida zurück?', '¿Cuántos céntimos le devuelven a Ida?', 'How many cents does Ida get back?'), 52, () => 100 - 48, { einheit: 'ct', fallen: [[62, t(r`Prüfe: $48+62$ ist mehr als $100$.`, r`Comprueba: $48+62$ es más de $100$.`, r`Check: $48+62$ is more than $100$.`), () => 110 - 48], [50, t('Der erste Sprung zählt auch mit.', 'El primer salto también cuenta.', 'The first jump counts too.'), () => 100 - 50], [48, t('So viel kostet die Feder.', 'Eso cuesta la pluma.', 'That is the price of the feather.')]] }),
        zahl(t('Der Verkäufer nimmt dafür möglichst wenige Münzen. Wie viele Münzen bekommt Ida?', 'El vendedor usa la menor cantidad de monedas. ¿Cuántas recibe Ida?', 'The seller uses as few coins as possible. How many coins does Ida get?'), 2, () => legen(100 - 48)[0].length, { fallen: [[3, t(r`Für $2$ ct reicht eine Münze.`, r`Para $2$ ct basta una moneda.`, r`One coin is enough for $2$ ct.`), () => [50, 1, 1].length], [52, t('Zähle die Münzen, nicht die Cent.', 'Cuenta las monedas, no los céntimos.', 'Count the coins, not the cents.'), () => 100 - 48]] }),
      ],
      tipp: t(r`$1$ € sind $100$ ct. Spring zuerst zum Zehner.`, r`$1$ € son $100$ ct. Salta primero a la decena.`, r`€$1$ is $100$ ct. Jump to the ten first.`),
      schritte: [
        s(t('Sprung A', 'Salto A', 'Jump A'), r`$$48+2=50$$`),
        s(t('Sprung B', 'Salto B', 'Jump B'), r`$$50+50=100$$`),
        s(t('Rückgeld', 'El cambio', 'The change'), r`$$2+50=52$$`, t(r`Eine Münze zu $50$ ct und eine zu $2$ ct: Das sind $2$ Münzen.`, r`Una moneda de $50$ ct y una de $2$ ct: son $2$ monedas.`, r`One $50$ ct coin and one $2$ ct coin: that is $2$ coins.`)),
      ] },
    { id: 'viele-muenzen', niveau: 3, punkte: 4, rechner: false,
      titel: t('Viele Münzen, viel Geld?', '¿Muchas monedas, mucho dinero?', 'Lots of coins, lots of money?'),
      aufgabe: [t('Das hat Ben:', 'Esto tiene Ben:', 'Ben has this:'), muenzen(BEN), t('Und das hat Eva:', 'Y esto tiene Eva:', 'And Eva has this:'), muenzen(EVA)],
      felder: [
        wahl(t('Wer hat mehr Geld?', '¿Quién tiene más dinero?', 'Who has more money?'), ['Ben', 'Eva', t('Beide haben gleich viel.', 'Los dos tienen lo mismo.', 'They both have the same.')], 1, () => [summe(BEN) > summe(EVA), summe(BEN) < summe(EVA), summe(BEN) === summe(EVA)].indexOf(true), { warum: [t('Ben hat mehr Münzen. Aber was sind sie wert?', 'Ben tiene más monedas. Pero ¿cuánto valen?', 'Ben has more coins. But what are they worth?'), null, t('Zähle bei beiden die Cent.', 'Cuenta los céntimos de los dos.', 'Count the cents for both of them.')] }),
        zahl(t('Wie viel Cent sind es mehr?', '¿Cuántos céntimos más son?', 'How many cents more is it?'), 40, () => summe(EVA) - summe(BEN), { einheit: 'ct', fallen: [[4, t('Das ist der Unterschied bei den Münzen.', 'Esa es la diferencia de monedas.', 'That is the difference in coins.'), () => BEN.length - EVA.length], [60, t('So viel hat Ben.', 'Eso tiene Ben.', 'That is what Ben has.'), () => summe(BEN)], [100, t('So viel hat Eva.', 'Eso tiene Eva.', 'That is what Eva has.'), () => summe(EVA)]] }),
        zahl(t(r`Ben bekommt neue Münzen zu $10$ ct. Er will auch $1$ € haben. Wie viele neue Münzen braucht er?`, r`Ben recibe monedas nuevas de $10$ ct. También quiere tener $1$ €. ¿Cuántas monedas nuevas necesita?`, r`Ben gets new $10$ ct coins. He wants to have €$1$ too. How many new coins does he need?`), 4, () => (100 - summe(BEN)) / 10, { fallen: [[40, t(r`$40$ ct fehlen. Wie viele Münzen zu $10$ ct sind das?`, r`Faltan $40$ ct. ¿Cuántas monedas de $10$ ct son?`, r`$40$ ct is missing. How many $10$ ct coins is that?`), () => 100 - 60], [10, t(r`Ben hat schon $6$ Münzen.`, r`Ben ya tiene $6$ monedas.`, r`Ben already has $6$ coins.`), () => 100 / 10]] }),
        zahl(t(r`Eva tauscht ihr ganzes Geld in Münzen zu $5$ ct. Wie viele Münzen sind das?`, r`Eva cambia todo su dinero en monedas de $5$ ct. ¿Cuántas monedas son?`, r`Eva swaps all her money for $5$ ct coins. How many coins is that?`), 20, () => { let n = 0; for (let k = 100; k > 0; k -= 5) n++; return n; }, { fallen: [[10, t(r`Das ist nur für eine Münze zu $50$ ct.`, r`Eso es solo por una moneda de $50$ ct.`, r`That is for just one $50$ ct coin.`), () => 50 / 5], [2, t('So viele Münzen hat sie jetzt.', 'Esas son las que tiene ahora.', 'That is how many she has now.'), () => EVA.length]] }),
      ],
      tipp: t('Zähle zuerst, wie viel Cent jeder hat.', 'Cuenta primero los céntimos de cada uno.', 'First count how many cents each one has.'),
      schritte: [
        s(t('Bens Geld', 'El dinero de Ben', 'Ben’s money'), r`$$6\mal10=60$$`),
        s(t('Evas Geld', 'El dinero de Eva', 'Eva’s money'), r`$$50+50=100$$`, t(r`Eva hat mehr: $100-60=40$.`, r`Eva tiene más: $100-60=40$.`, r`Eva has more: $100-60=40$.`)),
        s(t('Neue Münzen für Ben', 'Monedas nuevas para Ben', 'New coins for Ben'), r`$$60+4\mal10=100$$`),
        s(t('Eva tauscht', 'Eva cambia', 'Eva swaps'), t(r`$10$ Münzen zu $5$ ct sind $50$ ct. Eva hat das zweimal.`, r`$10$ monedas de $5$ ct son $50$ ct. Eva tiene eso dos veces.`, r`$10$ coins of $5$ ct make $50$ ct. Eva has that twice.`), r`$$10+10=20$$`),
      ] },
  ],
};
