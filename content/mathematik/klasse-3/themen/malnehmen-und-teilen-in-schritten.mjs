import { t, r, s, zahl, malfeld } from '../../../helfer.mjs';

const alle = (a, b, p) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);
/** Der unabhängige Rechenweg: mal als wiederholtes Plus, geteilt als Suche */
const mal = (a, b) => Array(a).fill(b).reduce((x, y) => x + y, 0);
const teile = (a, b) => alle(0, 1000, (x) => mal(b, x) === a)[0];

export default {
  id: 'malnehmen-und-teilen-in-schritten', reihe: 60, bereich: 'mal-geteilt', farbe: 'pink', vorher: ['einmaleins', 'plus-und-minus-in-schritten'],
  slug: t('malnehmen-und-teilen-in-schritten', 'multiplicar-y-dividir-en-pasos', 'multiplying-and-dividing-in-steps'),
  titel: t('Malnehmen und Teilen in Schritten', 'Multiplicar y dividir en pasos', 'Multiplying and dividing in steps'),
  kurz: t(
    'Mit Nullen rechnen und größere Zahlen zerlegen: im Malfeld, im Malkreuz und beim Teilen.',
    'Calcular con ceros y descomponer números más grandes: con un dibujo, con una tabla y al dividir.',
    'Working with zeros and splitting larger numbers: in a picture, in a grid and when dividing.',
  ),
  suche: t(
    'halbschriftlich multiplizieren dividieren malnehmen teilen zerlegen Malkreuz Malfeld Zehnerzahlen Nullen verdoppeln halbieren großes Einmaleins',
    'multiplicar dividir en pasos descomponer tabla de multiplicación decenas ceros duplicar mitad',
    'multiply divide in steps partition grid method area model multiples of ten zeros doubling halving',
  ),
  merke: [
    { titel: t('Mit Nullen rechnen', 'Calcular con ceros', 'Working with zeros'), text: [
      t(r`$3\mal60$ sind $3$-mal $6$ Zehner. Das sind $18$ Zehner:`, r`$3\mal60$ es $3$ veces $6$ decenas. Son $18$ decenas:`, r`$3\mal60$ is $3$ times $6$ tens. That is $18$ tens:`),
      r`$$3\mal6=18$$`, r`$$3\mal60=180$$`,
      t(r`Beim Teilen geht es genauso. $18$ Zehner geteilt durch $3$ sind $6$ Zehner:`, r`Al dividir es igual. $18$ decenas entre $3$ son $6$ decenas:`, r`Dividing works the same way. $18$ tens divided by $3$ is $6$ tens:`),
      r`$$180\geteilt3=60$$`,
    ] },
    { titel: t('Malnehmen: erst Zehner, dann Einer', 'Multiplicar: primero decenas, después unidades', 'Multiplying: tens first, then ones'), text: [
      t(r`Zerlege $17$ in $10$ und $7$. Dann rechnest du zwei leichte Aufgaben:`, r`Descompón $17$ en $10$ y $7$. Así haces dos cuentas fáciles:`, r`Split $17$ into $10$ and $7$. Then you have two easy calculations:`),
      { figur: malfeld(6, [10, 7]), alt: t('Rechteck mit 6 Reihen. Es ist in einen Teil mit 10 Spalten und einen Teil mit 7 Spalten geteilt.', 'Rectángulo de 6 filas. Está dividido en una parte de 10 columnas y otra de 7 columnas.', 'Rectangle with 6 rows. It is split into a part with 10 columns and a part with 7 columns.') },
      r`$$6\mal10=60$$`, r`$$6\mal7=42$$`, r`$$60+42=102$$`,
    ] },
    { titel: t('Das Malkreuz', 'La tabla de multiplicar en partes', 'The multiplication grid'), text: [
      t(r`Im Malkreuz schreibst du das kurz auf. So sieht $4\mal68$ aus:`, r`En esta tabla lo anotas de forma corta. Así se ve $4\mal68$:`, r`The grid is a short way to write this. This is $4\mal68$:`),
      { tabelle: [[t('mal', 'por', 'times'), '$60$', '$8$'], ['$4$', '$240$', '$32$']] },
      r`$$240+32=272$$`,
    ] },
    { titel: t('Teilen: geschickt zerlegen', 'Dividir: descomponer con maña', 'Dividing: split cleverly'), text: [
      t(r`Bei $68\geteilt4$ suchst du zuerst eine leichte Zahl. $40$ passt gut, denn $40\geteilt4=10$. Es bleiben $28$:`, r`En $68\geteilt4$ busca primero un número fácil. $40$ sirve, porque $40\geteilt4=10$. Quedan $28$:`, r`For $68\geteilt4$, first look for an easy number. $40$ works well, because $40\geteilt4=10$. That leaves $28$:`),
      r`$$28\geteilt4=7$$`, r`$$68\geteilt4=10+7=17$$`,
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Mila pflanzt Tulpen im Park. Es gibt $7$ Beete. In jedes Beet kommen $28$ Tulpen. Wie viele Tulpen braucht sie?`, r`Mila planta tulipanes en el parque. Hay $7$ canteros. En cada cantero van $28$ tulipanes. ¿Cuántos tulipanes necesita?`, r`Mila is planting tulips in the park. There are $7$ flower beds. Each bed gets $28$ tulips. How many tulips does she need?`)],
    schritte: [
      s(t('Zerlegen', 'Descomponer', 'Split it up'), t(r`$28$ sind $20$ und $8$.`, r`$28$ son $20$ y $8$.`, r`$28$ is $20$ and $8$.`)),
      s(t('Zwei leichte Aufgaben', 'Dos cuentas fáciles', 'Two easy calculations'), r`$$7\mal20=140$$`, r`$$7\mal8=56$$`),
      s(t('Zusammenzählen', 'Sumar', 'Add'), r`$$140+56=196$$`),
    ],
    antwort: t(r`Mila braucht $196$ Tulpen.`, r`Mila necesita $196$ tulipanes.`, r`Mila needs $196$ tulips.`),
  },
  fehler: [
    { titel: t('Nur die Zehner malgenommen', 'Multiplicar solo las decenas', 'Only multiplying the tens'), text: [t(r`$5\mal23$ ist nicht $103$. Du musst auch die $3$ malnehmen: $100+15=115$.`, r`$5\mal23$ no es $103$. También hay que multiplicar el $3$: $100+15=115$.`, r`$5\mal23$ is not $103$. You have to multiply the $3$ as well: $100+15=115$.`)] },
    { titel: t('Eine Null vergessen', 'Olvidar un cero', 'Forgetting a zero'), text: [t(r`$8\mal50$ ist $400$, nicht $40$. Schon $8\mal5$ ist $40$.`, r`$8\mal50$ es $400$, no $40$. Ya $8\mal5$ es $40$.`, r`$8\mal50$ is $400$, not $40$. $8\mal5$ is already $40$.`)] },
    { titel: t('Beim Teilen ungeschickt zerlegt', 'Descomponer mal al dividir', 'Splitting badly when dividing'), text: [t(r`Bei $81\geteilt3$ helfen $80$ und $1$ nicht, denn $80$ kannst du nicht ohne Rest durch $3$ teilen. Nimm $60$ und $21$. Dann ist es $20+7=27$.`, r`En $81\geteilt3$ no ayudan $80$ y $1$, porque $80$ entre $3$ deja resto. Usa $60$ y $21$. Entonces es $20+7=27$.`, r`For $81\geteilt3$, $80$ and $1$ do not help, because $80$ divided by $3$ leaves a remainder. Use $60$ and $21$. Then it is $20+7=27$.`)] },
  ],
  aufgaben: [
    { id: 'mit-nullen', niveau: 1, punkte: 3, rechner: false,
      titel: t('Zehner malnehmen und teilen', 'Multiplicar y dividir decenas', 'Multiplying and dividing tens'),
      aufgabe: [t('Denk zuerst an die kleine Aufgabe ohne die Null.', 'Piensa primero en la cuenta pequeña, sin el cero.', 'Think of the small calculation without the zero first.')],
      felder: [
        zahl(r`$4\mal90=$`, 360, () => mal(4, 90), { fallen: [[36, t(r`Das ist $4\mal9$. Es sind aber $9$ Zehner.`, r`Eso es $4\mal9$. Pero son $9$ decenas.`, r`That is $4\mal9$. But here it is $9$ tens.`), () => 4 * 9], [94, t('Das ist plus. Hier steht mal.', 'Eso es más. Aquí dice por.', 'That is plus. This is times.'), () => 4 + 90], [320, t(r`Prüfe noch einmal $4\mal9$.`, r`Revisa otra vez $4\mal9$.`, r`Check $4\mal9$ again.`), () => 4 * 80]] }),
        zahl(r`$420\geteilt6=$`, 70, () => teile(420, 6), { fallen: [[7, t(r`Das ist $42\geteilt6$. Es sind aber $42$ Zehner.`, r`Eso es $42\geteilt6$. Pero son $42$ decenas.`, r`That is $42\geteilt6$. But here it is $42$ tens.`), () => 42 / 6], [60, t(r`$6\mal60$ ist erst $360$.`, r`$6\mal60$ es solo $360$.`, r`$6\mal60$ is only $360$.`), () => 360 / 6]] }),
        zahl(t(r`$\square\mal80=240$. Welche Zahl gehört ins Kästchen?`, r`$\square\mal80=240$. ¿Qué número va en la casilla?`, r`$\square\mal80=240$. Which number goes in the box?`), 3, () => alle(0, 240, (x) => mal(x, 80) === 240)[0], { fallen: [[30, t(r`$30\mal80$ ist viel zu viel.`, r`$30\mal80$ es demasiado.`, r`$30\mal80$ is far too much.`), () => 240 / 8], [160, t(r`Du hast $240-80$ gerechnet. Wie oft passt $80$ in $240$?`, r`Calculaste $240-80$. ¿Cuántas veces cabe $80$ en $240$?`, r`You worked out $240-80$. How many times does $80$ go into $240$?`), () => 240 - 80]] }),
      ],
      tipp: t(r`$4\mal9=36$. Wie viele Zehner sind das bei $4\mal90$?`, r`$4\mal9=36$. ¿Cuántas decenas son en $4\mal90$?`, r`$4\mal9=36$. How many tens is that in $4\mal90$?`),
      schritte: [
        s(t('Mal', 'Por', 'Times'), r`$$4\mal9=36$$`, r`$$4\mal90=360$$`),
        s(t('Geteilt', 'Dividir', 'Divide'), r`$$42\geteilt6=7$$`, r`$$420\geteilt6=70$$`),
        s(t('Das Kästchen', 'La casilla', 'The box'), t(r`$3\mal8=24$, also:`, r`$3\mal8=24$; entonces:`, r`$3\mal8=24$, so:`), r`$$3\mal80=240$$`),
      ] },
    { id: 'malkreuz', niveau: 1, punkte: 3, rechner: false,
      titel: t('Ein Malkreuz ausfüllen', 'Completar la tabla', 'Filling in a grid'),
      aufgabe: [t(r`Rechne $7\mal52$ mit dem Malkreuz.`, r`Calcula $7\mal52$ con la tabla.`, r`Work out $7\mal52$ with the grid.`), { tabelle: [[t('mal', 'por', 'times'), '$50$', '$2$'], ['$7$', 'A', 'B']] }],
      felder: [
        zahl(t('Zahl A', 'Número A', 'Number A'), 350, () => mal(7, 50), { fallen: [[35, t(r`Das ist $7\mal5$. Oben steht aber $50$.`, r`Eso es $7\mal5$. Pero arriba dice $50$.`, r`That is $7\mal5$. But the top says $50$.`), () => 7 * 5], [57, t('Hier wird malgenommen, nicht zusammengezählt.', 'Aquí se multiplica, no se suma.', 'You multiply here, you do not add.'), () => 7 + 50]] }),
        zahl(t('Zahl B', 'Número B', 'Number B'), 14, () => mal(7, 2), { fallen: [[9, t('Hier wird malgenommen, nicht zusammengezählt.', 'Aquí se multiplica, no se suma.', 'You multiply here, you do not add.'), () => 7 + 2]] }),
        zahl(r`$7\mal52=$`, 364, () => mal(7, 52), { fallen: [[352, t(r`Auch die $2$ wird mit $7$ malgenommen.`, r`También el $2$ se multiplica por $7$.`, r`The $2$ is multiplied by $7$ as well.`), () => 350 + 2], [49, t(r`A ist $350$, nicht $35$.`, r`A es $350$, no $35$.`, r`A is $350$, not $35$.`), () => 35 + 14], [354, t(r`Zähl noch einmal genau: $350+10$ und dann $4$ dazu.`, r`Suma otra vez con cuidado: $350+10$ y luego $4$ más.`, r`Add again carefully: $350+10$ and then $4$ more.`), () => 364 - 10]] }),
      ],
      tipp: t(r`Für A nimmst du die $7$ mit der $50$ mal.`, r`Para A multiplica $7$ por $50$.`, r`For A, multiply $7$ by $50$.`),
      schritte: [
        s(t('Zehner', 'Decenas', 'Tens'), r`$$7\mal50=350$$`),
        s(t('Einer', 'Unidades', 'Ones'), r`$$7\mal2=14$$`),
        s(t('Zusammen', 'Juntos', 'Together'), r`$$350+14=364$$`),
      ] },
    { id: 'geschickt-teilen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Geschickt zerlegen, dann teilen', 'Descomponer y después dividir', 'Split cleverly, then divide'),
      aufgabe: [t('Suche zuerst eine Zahl, die leicht zu teilen ist. Was übrig bleibt, ist dann klein.', 'Busca primero un número fácil de dividir. Lo que queda ya es pequeño.', 'First look for a number that is easy to divide. What is left is then small.')],
      felder: [
        zahl(r`$87\geteilt3=$`, 29, () => teile(87, 3), { fallen: [[20, t(r`Das ist erst $60\geteilt3$. Es fehlen noch $27$.`, r`Eso es solo $60\geteilt3$. Todavía faltan $27$.`, r`That is only $60\geteilt3$. There are still $27$ left.`), () => 60 / 3], [27, t(r`$27$ ist das, was nach $60$ übrig bleibt. Teile es noch durch $3$.`, r`$27$ es lo que queda después de $60$. Divídelo todavía entre $3$.`, r`$27$ is what is left after $60$. You still have to divide it by $3$.`), () => 87 - 60]] }),
        zahl(r`$76\geteilt4=$`, 19, () => teile(76, 4), { fallen: [[10, t(r`Das ist erst $40\geteilt4$. Es fehlen noch $36$.`, r`Eso es solo $40\geteilt4$. Todavía faltan $36$.`, r`That is only $40\geteilt4$. There are still $36$ left.`), () => 40 / 4], [18, t(r`$4\mal18$ ist erst $72$.`, r`$4\mal18$ es solo $72$.`, r`$4\mal18$ is only $72$.`), () => 72 / 4]] }),
        zahl(r`$135\geteilt5=$`, 27, () => teile(135, 5), { fallen: [[20, t(r`Das ist erst $100\geteilt5$. Es fehlen noch $35$.`, r`Eso es solo $100\geteilt5$. Todavía faltan $35$.`, r`That is only $100\geteilt5$. There are still $35$ left.`), () => 100 / 5], [207, t(r`$20$ und $7$ sind zusammen $27$.`, r`$20$ y $7$ son $27$.`, r`$20$ and $7$ make $27$.`), () => 200 + 35 / 5]] }),
      ],
      tipp: t(r`$87$ sind $60$ und $27$. Beide Zahlen kannst du durch $3$ teilen.`, r`$87$ son $60$ y $27$. Los dos números se pueden dividir entre $3$.`, r`$87$ is $60$ and $27$. You can divide both numbers by $3$.`),
      schritte: [
        s(t('60 und 27', '60 y 27', '60 and 27'), r`$$60\geteilt3=20$$`, r`$$27\geteilt3=9$$`, r`$$87\geteilt3=20+9=29$$`),
        s(t('40 und 36', '40 y 36', '40 and 36'), r`$$40\geteilt4=10$$`, r`$$36\geteilt4=9$$`, r`$$76\geteilt4=10+9=19$$`),
        s(t('100 und 35', '100 y 35', '100 and 35'), r`$$100\geteilt5=20$$`, r`$$35\geteilt5=7$$`, r`$$135\geteilt5=20+7=27$$`),
      ] },
    { id: 'mosaik', niveau: 2, punkte: 4, rechner: false,
      titel: t('Bilder aus Steinchen', 'Cuadros de piedritas', 'Pictures made of little stones'),
      aufgabe: [t(r`Eine Klasse legt Mosaike. Für ein Bild braucht man $32$ blaue Steinchen. Die Klasse legt $8$ Bilder.`, r`Una clase hace mosaicos. Para un cuadro se necesitan $32$ piedritas azules. La clase hace $8$ cuadros.`, r`A class is making mosaics. One picture needs $32$ blue stones. The class makes $8$ pictures.`)],
      felder: [
        zahl(t('Wie viele blaue Steinchen brauchen sie?', '¿Cuántas piedritas azules necesitan?', 'How many blue stones do they need?'), 256, () => mal(8, 32), { fallen: [[242, t(r`Auch die $2$ wird mit $8$ malgenommen.`, r`También el $2$ se multiplica por $8$.`, r`The $2$ is multiplied by $8$ as well.`), () => 8 * 30 + 2], [40, t(r`**Jedes** Bild braucht $32$ Steinchen. Rechne mal.`, r`**Cada** cuadro necesita $32$ piedritas. Multiplica.`, r`**Each** picture needs $32$ stones. Use times.`), () => 32 + 8]] }),
        zahl(t(r`In der Kiste liegen $300$ blaue Steinchen. Wie viele bleiben übrig?`, r`En la caja hay $300$ piedritas azules. ¿Cuántas sobran?`, r`There are $300$ blue stones in the box. How many are left over?`), 44, () => 300 - mal(8, 32), { fallen: [[54, t(r`Von $256$ bis $300$: erst $4$, dann $40$.`, r`De $256$ a $300$: primero $4$, después $40$.`, r`From $256$ to $300$: first $4$, then $40$.`), () => 300 - 246], [268, t('Das ist nur ein Bild. Es sind acht.', 'Eso es solo un cuadro. Son ocho.', 'That is only one picture. There are eight.'), () => 300 - 32]] }),
        zahl(t(r`Dazu kommen $72$ gelbe Steinchen. Sie werden gleichmäßig auf $4$ Bilder verteilt. Wie viele gelbe kommen in ein Bild?`, r`Además hay $72$ piedritas amarillas. Se reparten por igual en $4$ cuadros. ¿Cuántas amarillas van en un cuadro?`, r`There are also $72$ yellow stones. They are shared equally between $4$ pictures. How many yellow ones go in one picture?`), 18, () => teile(72, 4), { fallen: [[9, t(r`Die gelben Steinchen kommen nur auf $4$ Bilder, nicht auf $8$.`, r`Las piedritas amarillas van solo en $4$ cuadros, no en $8$.`, r`The yellow stones only go in $4$ pictures, not $8$.`), () => 72 / 8], [68, t('Hier wird verteilt. Rechne geteilt.', 'Aquí se reparte. Divide.', 'They are being shared out. Divide.'), () => 72 - 4]] }),
      ],
      tipp: t(r`Zerlege $32$ in $30$ und $2$. Bei $72$ helfen $40$ und $32$.`, r`Descompón $32$ en $30$ y $2$. Con $72$ ayudan $40$ y $32$.`, r`Split $32$ into $30$ and $2$. For $72$, $40$ and $32$ help.`),
      schritte: [
        s(t('Blaue Steinchen', 'Piedritas azules', 'Blue stones'), r`$$8\mal30=240$$`, r`$$8\mal2=16$$`, r`$$240+16=256$$`),
        s(t('Was bleibt übrig?', '¿Qué sobra?', 'What is left over?'), r`$$300-256=44$$`),
        s(t('Gelbe Steinchen', 'Piedritas amarillas', 'Yellow stones'), r`$$40\geteilt4=10$$`, r`$$32\geteilt4=8$$`, r`$$72\geteilt4=10+8=18$$`),
      ] },
    { id: 'verdoppeln', niveau: 2, punkte: 4, rechner: false,
      titel: t('Verdoppeln macht es leicht', 'Duplicar lo hace fácil', 'Doubling makes it easy'),
      aufgabe: [t(r`Mal $4$ ist doppelt und noch einmal doppelt. Bei mal $8$ verdoppelst du dreimal.`, r`Multiplicar por $4$ es duplicar dos veces. Multiplicar por $8$ es duplicar tres veces.`, r`Times $4$ is double and double again. For times $8$ you double three times.`)],
      felder: [
        zahl(r`$2\mal45=$`, 90, () => mal(2, 45), { fallen: [[80, t(r`Vergiss die $5$ nicht: $5+5=10$.`, r`No olvides el $5$: $5+5=10$.`, r`Do not forget the $5$: $5+5=10$.`), () => 2 * 40], [47, t('Das ist plus. Hier steht mal.', 'Eso es más. Aquí dice por.', 'That is plus. This is times.'), () => 2 + 45]] }),
        zahl(r`$4\mal45=$`, 180, () => mal(4, 45), { fallen: [[135, t(r`Das ist $3\mal45$. Verdopple $90$.`, r`Eso es $3\mal45$. Duplica $90$.`, r`That is $3\mal45$. Double $90$.`), () => 3 * 45], [92, t(r`Verdopple $90$. Zähle nicht $2$ dazu.`, r`Duplica $90$. No sumes $2$.`, r`Double $90$. Do not add $2$.`), () => 90 + 2]] }),
        zahl(r`$8\mal45=$`, 360, () => mal(8, 45), { fallen: [[270, t(r`Das ist $6\mal45$. Verdopple $180$.`, r`Eso es $6\mal45$. Duplica $180$.`, r`That is $6\mal45$. Double $180$.`), () => 6 * 45], [184, t(r`Verdopple $180$. Zähle nicht $4$ dazu.`, r`Duplica $180$. No sumes $4$.`, r`Double $180$. Do not add $4$.`), () => 180 + 4]] }),
      ],
      tipp: t(r`Doppelt so viel wie $45$: $40+40$ und $5+5$.`, r`El doble de $45$: $40+40$ y $5+5$.`, r`Double $45$: $40+40$ and $5+5$.`),
      schritte: [
        s(t('Einmal verdoppeln', 'Duplicar una vez', 'Double once'), r`$$2\mal45=80+10=90$$`),
        s(t('Noch einmal', 'Otra vez', 'Double again'), r`$$4\mal45=90+90=180$$`),
        s(t('Und noch einmal', 'Y otra vez', 'And again'), r`$$8\mal45=180+180=360$$`),
      ] },
    { id: 'fehlende-ziffern', niveau: 3, punkte: 5, rechner: false,
      titel: t('Fehlende Ziffern', 'Cifras que faltan', 'Missing digits'),
      aufgabe: [t('In jedes Kästchen gehört genau eine Ziffer.', 'En cada casilla va una sola cifra.', 'Exactly one digit goes in each box.')],
      felder: [
        zahl(t(r`$7\mal3\square=252$. Welche Ziffer fehlt?`, r`$7\mal3\square=252$. ¿Qué cifra falta?`, r`$7\mal3\square=252$. Which digit is missing?`), 6, () => alle(0, 9, (x) => mal(7, 30 + x) === 252)[0], { fallen: [[36, t('Das ist die ganze Zahl. Schreib nur die fehlende Ziffer.', 'Ese es el número completo. Escribe solo la cifra que falta.', 'That is the whole number. Write only the missing digit.'), () => 252 / 7], [42, t(r`$42$ fehlen noch zu $210$. Teile durch $7$.`, r`$42$ es lo que falta desde $210$. Divide entre $7$.`, r`$42$ is what is missing from $210$. Divide by $7$.`), () => 252 - 210]] }),
        zahl(t(r`$\square8\mal5=190$. Welche Ziffer fehlt?`, r`$\square8\mal5=190$. ¿Qué cifra falta?`, r`$\square8\mal5=190$. Which digit is missing?`), 3, () => alle(1, 9, (x) => mal(5, 10 * x + 8) === 190)[0], { fallen: [[38, t('Das ist die ganze Zahl. Schreib nur die fehlende Ziffer.', 'Ese es el número completo. Escribe solo la cifra que falta.', 'That is the whole number. Write only the missing digit.'), () => 190 / 5], [30, t(r`Vorn stehen $3$ Zehner. Welche Ziffer schreibst du dafür?`, r`Adelante hay $3$ decenas. ¿Qué cifra escribes?`, r`There are $3$ tens at the front. Which digit do you write for that?`), () => 38 - 8]] }),
        zahl(t(r`$1\square2\geteilt6=17$. Welche Ziffer fehlt?`, r`$1\square2\geteilt6=17$. ¿Qué cifra falta?`, r`$1\square2\geteilt6=17$. Which digit is missing?`), 0, () => alle(0, 9, (x) => mal(6, 17) === 102 + 10 * x)[0], { fallen: [[102, t('Das ist die ganze Zahl. Schreib nur die fehlende Ziffer.', 'Ese es el número completo. Escribe solo la cifra que falta.', 'That is the whole number. Write only the missing digit.'), () => 6 * 17]] }),
      ],
      tipp: t(r`$7\mal30=210$. Wie viel fehlt noch bis $252$?`, r`$7\mal30=210$. ¿Cuánto falta hasta $252$?`, r`$7\mal30=210$. How much is missing to reach $252$?`),
      schritte: [
        s(t('Erste Ziffer', 'Primera cifra', 'First digit'), r`$$252-210=42$$`, r`$$42\geteilt7=6$$`),
        s(t('Zweite Ziffer', 'Segunda cifra', 'Second digit'), t(r`$5\mal8=40$. Für die Zehner bleiben $150$, und $5\mal30=150$. Vorn fehlt eine $3$.`, r`$5\mal8=40$. Para las decenas quedan $150$, y $5\mal30=150$. Adelante falta un $3$.`, r`$5\mal8=40$. That leaves $150$ for the tens, and $5\mal30=150$. A $3$ is missing at the front.`), r`$$38\mal5=190$$`),
        s(t('Dritte Ziffer', 'Tercera cifra', 'Third digit'), t('Rechne rückwärts:', 'Calcula al revés:', 'Work backwards:'), r`$$6\mal17=60+42=102$$`, t(r`In der Mitte steht eine $0$.`, r`En el medio hay un $0$.`, r`There is a $0$ in the middle.`)),
      ] },
  ],
};
