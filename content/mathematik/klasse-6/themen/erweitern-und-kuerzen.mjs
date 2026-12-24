import { t, r, s, zahl, wahl, streifen, kreise } from '../../../helfer.mjs';

/** Alle Zahlen von a bis b, für die p gilt */
const alle = (a, b, p) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);

export default {
  id: 'erweitern-und-kuerzen', reihe: 40, bereich: 'brueche', farbe: 'petrol', vorher: ['brueche-und-anteile', 'primzahlen-ggt-kgv'],
  slug: t('brueche-erweitern-kuerzen-vergleichen', 'fracciones-equivalentes', 'equivalent-fractions'),
  titel: t('Brüche erweitern, kürzen, vergleichen', 'Ampliar, simplificar y comparar fracciones', 'Equivalent fractions and comparing'),
  kurz: t(
    'Denselben Anteil mit anderen Zahlen schreiben und entscheiden, welcher von zwei Brüchen größer ist.',
    'Escribir la misma parte con otros números y decidir cuál de dos fracciones es mayor.',
    'Writing the same fraction with different numbers and deciding which of two fractions is larger.',
  ),
  suche: t(
    'Brüche erweitern kürzen vergleichen ordnen gleichwertig gleichnamig Hauptnenner vollständig gekürzt Prozent Hundertstel größer kleiner',
    'fracciones equivalentes ampliar amplificar simplificar reducir comparar ordenar común denominador irreducible porcentaje centésimos mayor menor',
    'equivalent fractions expand simplify reduce cancel compare order common denominator lowest terms percent hundredths larger smaller',
  ),
  merke: [
    { titel: t('Gleich viel, feiner geteilt', 'Lo mismo, en partes más finas', 'The same amount in smaller pieces'), text: [
      { figur: streifen([3, 2], [6, 4], [12, 8]), alt: t('Drei gleich lange Streifen: 2 von 3 Feldern, 4 von 6 Feldern und 8 von 12 Feldern sind gefärbt. Die gefärbten Teile sind gleich lang.', 'Tres tiras igual de largas: están pintadas 2 de 3 casillas, 4 de 6 y 8 de 12. Las partes pintadas miden lo mismo.', 'Three strips of the same length: 2 of 3 parts, 4 of 6 parts and 8 of 12 parts are coloured. The coloured parts are equally long.') },
      r`$$\frac23=\frac46=\frac{8}{12}$$`,
      t('Die Stücke werden kleiner, dafür sind es mehr. Der gefärbte Teil bleibt gleich.', 'Las partes son más pequeñas, pero hay más. Lo pintado queda igual.', 'The pieces get smaller, but there are more of them. The coloured part stays the same.'),
    ] },
    { titel: t('Erweitern', 'Ampliar', 'Expanding'), text: [
      t(r`Nimm Zähler **und** Nenner mit derselben Zahl mal. Hier mit $4$:`, r`Multiplica el numerador **y** el denominador por el mismo número. Aquí, por $4$:`, r`Multiply the numerator **and** the denominator by the same number. Here by $4$:`),
      r`$$\frac38=\frac{3\mal4}{8\mal4}=\frac{12}{32}$$`,
    ] },
    { titel: t('Kürzen', 'Simplificar', 'Simplifying'), text: [
      t(r`Teile Zähler **und** Nenner durch dieselbe Zahl. Mit dem ggT bist du in einem Schritt fertig. Der ggT von $27$ und $45$ ist $9$:`, r`Divide el numerador **y** el denominador entre el mismo número. Con el MCD terminas en un solo paso. El MCD de $27$ y $45$ es $9$:`, r`Divide the numerator **and** the denominator by the same number. With the HCF you finish in one step. The HCF of $27$ and $45$ is $9$:`),
      r`$$\frac{27}{45}=\frac{27\geteilt9}{45\geteilt9}=\frac35$$`,
    ] },
    { titel: t('Vergleichen: gleicher Nenner, gleicher Zähler', 'Comparar: mismo denominador o mismo numerador', 'Comparing: same denominator, same numerator'), text: [
      t(r`Gleicher Nenner: Mehr Stücke sind mehr. $\frac57$ ist größer als $\frac37$.`, r`Mismo denominador: más partes es más. $\frac57$ es mayor que $\frac37$.`, r`Same denominator: more pieces means more. $\frac57$ is larger than $\frac37$.`),
      t(r`Gleicher Zähler: Größere Stücke sind mehr. $\frac25$ ist größer als $\frac29$, denn Fünftel sind größer als Neuntel.`, r`Mismo numerador: partes más grandes es más. $\frac25$ es mayor que $\frac29$, porque los quintos son más grandes que los novenos.`, r`Same numerator: larger pieces means more. $\frac25$ is larger than $\frac29$, because fifths are larger than ninths.`),
    ] },
    { titel: t('Vergleichen: alles verschieden', 'Comparar: todo distinto', 'Comparing: everything different'), text: [
      t(r`Erweitere beide auf denselben Nenner. Für $\frac34$ und $\frac57$ passt $28$:`, r`Amplía las dos hasta tener el mismo denominador. Para $\frac34$ y $\frac57$ sirve $28$:`, r`Expand both to the same denominator. For $\frac34$ and $\frac57$ you can use $28$:`),
      r`$$\frac34=\frac{21}{28}\qquad\frac57=\frac{20}{28}$$`,
      t(r`Also ist $\frac34$ ein wenig größer.`, r`Entonces $\frac34$ es un poco mayor.`, r`So $\frac34$ is slightly larger.`),
    ] },
    { titel: t('Abkürzung: mit der Hälfte vergleichen', 'Atajo: comparar con la mitad', 'Shortcut: compare with one half'), text: [
      t(r`$\frac49$ ist weniger als $\frac12$, denn die Hälfte von $9$ ist $4.5$. $\frac58$ ist mehr als $\frac12$, denn die Hälfte von $8$ ist $4$. Also ist $\frac58$ größer.`, r`$\frac49$ es menos que $\frac12$, porque la mitad de $9$ es $4.5$. $\frac58$ es más que $\frac12$, porque la mitad de $8$ es $4$. Entonces $\frac58$ es mayor.`, r`$\frac49$ is less than $\frac12$, because half of $9$ is $4.5$. $\frac58$ is more than $\frac12$, because half of $8$ is $4$. So $\frac58$ is larger.`),
    ] },
    { titel: t('Prozent sind Hundertstel', 'El porcentaje son centésimos', 'Percent means hundredths'), text: [
      t(r`Erweitere auf den Nenner $100$. Dann kannst du die Prozentzahl oben ablesen:`, r`Amplía hasta el denominador $100$. Entonces el porcentaje se lee arriba:`, r`Expand to the denominator $100$. Then you can read the percentage at the top:`),
      r`$$\frac14=\frac{25}{100}=\pz{25}$$`,
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Welcher Bruch ist größer: $\frac56$ oder $\frac79$?`, r`¿Qué fracción es mayor: $\frac56$ o $\frac79$?`, r`Which fraction is larger: $\frac56$ or $\frac79$?`)],
    schritte: [
      s(t('Gemeinsamen Nenner suchen', 'Buscar un denominador común', 'Find a common denominator'), t(r`Das kgV von $6$ und $9$ ist $18$.`, r`El mcm de $6$ y $9$ es $18$.`, r`The LCM of $6$ and $9$ is $18$.`)),
      s(t('Beide erweitern', 'Ampliar las dos', 'Expand both'), r`$$\frac56=\frac{5\mal3}{6\mal3}=\frac{15}{18}$$`, r`$$\frac79=\frac{7\mal2}{9\mal2}=\frac{14}{18}$$`),
      s(t('Vergleichen', 'Comparar', 'Compare'), t(r`$15$ Achtzehntel sind mehr als $14$ Achtzehntel.`, r`$15$ dieciochoavos son más que $14$ dieciochoavos.`, r`$15$ eighteenths are more than $14$ eighteenths.`)),
    ],
    antwort: t(r`$\frac56$ ist größer, aber nur um $\frac{1}{18}$.`, r`$\frac56$ es mayor, pero solo por $\frac{1}{18}$.`, r`$\frac56$ is larger, but only by $\frac{1}{18}$.`),
  },
  fehler: [
    { titel: t('Addiert statt malgenommen', 'Sumar en vez de multiplicar', 'Adding instead of multiplying'), text: [t(r`Oben und unten $2$ dazu, das ändert den Bruch: Aus $\frac23$ wird $\frac45$, und das ist mehr. Beim Erweitern wird **malgenommen**.`, r`Sumar $2$ arriba y abajo cambia la fracción: de $\frac23$ sale $\frac45$, y eso es más. Para ampliar se **multiplica**.`, r`Adding $2$ at the top and bottom changes the fraction: $\frac23$ becomes $\frac45$, and that is more. To expand a fraction, you **multiply**.`)] },
    { titel: t('Nur unten gerechnet', 'Cambiar solo abajo', 'Changing only the bottom'), text: [t(r`Aus $\frac27$ wird nicht $\frac{2}{21}$. Dreimal so viele Stücke brauchst du auch oben: $\frac{6}{21}$.`, r`De $\frac27$ no sale $\frac{2}{21}$. Arriba también necesitas el triple de partes: $\frac{6}{21}$.`, r`$\frac27$ does not become $\frac{2}{21}$. You need three times as many pieces at the top too: $\frac{6}{21}$.`)] },
    { titel: t('Große Zahlen, großer Bruch?', '¿Números grandes, fracción grande?', 'Large numbers, large fraction?'), text: [t(r`$\frac38$ hat größere Zahlen als $\frac12$, ist aber kleiner. Wichtig ist, welcher **Teil** gemeint ist.`, r`$\frac38$ tiene números más grandes que $\frac12$, pero es menor. Lo que importa es qué **parte** es.`, r`$\frac38$ has larger numbers than $\frac12$, but it is smaller. What matters is which **part** is meant.`)] },
  ],
  aufgaben: [
    { id: 'papier-falten', niveau: 1, punkte: 4, rechner: false,
      titel: t('Papier falten', 'Doblar papel', 'Folding paper'),
      aufgabe: [t(r`Rosa faltet einen Papierstreifen in $4$ gleiche Teile und malt $3$ davon an. Dann faltet sie weiter: Jedes Teil wird halbiert, danach noch einmal.`, r`Rosa dobla una tira de papel en $4$ partes iguales y pinta $3$. Después sigue doblando: cada parte se divide por la mitad, y luego otra vez.`, r`Rosa folds a strip of paper into $4$ equal parts and paints $3$ of them. Then she keeps folding: every part is halved, and then halved again.`),
        { figur: streifen([4, 3], [8, 6]), alt: t('Zwei gleich lange Streifen. Oben sind 3 von 4 Feldern gefärbt, unten 6 von 8 Feldern.', 'Dos tiras igual de largas. Arriba están pintadas 3 de 4 casillas; abajo, 6 de 8.', 'Two strips of the same length. At the top 3 of 4 parts are coloured, below 6 of 8 parts.') }],
      felder: [
        zahl(t(r`Am Ende sind es $16$ Teile. Wie viele davon sind bemalt?`, r`Al final hay $16$ partes. ¿Cuántas están pintadas?`, r`In the end there are $16$ parts. How many of them are painted?`), 12, () => (3 / 4) * 16, { fallen: [[3, t('Auch die bemalten Teile werden gefaltet. Es werden mehr.', 'Las partes pintadas también se doblan. Hay más.', 'The painted parts are folded too. There are more of them.')], [15, t(r`Nicht $12$ dazuzählen, sondern mal $4$ rechnen.`, r`No se suma $12$: se multiplica por $4$.`, r`Do not add $12$. Multiply by $4$.`), () => 3 + 12]] }),
        zahl(t(r`Mit welcher Zahl wurde $\frac34$ dabei erweitert?`, r`¿Por qué número se amplió $\frac34$?`, r`By which number was $\frac34$ expanded?`), 4, () => 16 / 4, { fallen: [[12, t(r`$4+12=16$, aber beim Erweitern wird malgenommen.`, r`$4+12=16$, pero para ampliar se multiplica.`, r`$4+12=16$, but to expand a fraction you multiply.`), () => 16 - 4]] }),
        wahl(t('Welcher Bruch zeigt einen anderen Anteil?', '¿Qué fracción muestra una parte distinta?', 'Which fraction shows a different amount?'), [r`$\frac{9}{12}$`, r`$\frac{15}{20}$`, r`$\frac{7}{8}$`, r`$\frac{30}{40}$`], 2, () => [9 / 12, 15 / 20, 7 / 8, 30 / 40].findIndex((x) => x !== 0.75), { warum: [t(r`Mit $3$ gekürzt ist das $\frac34$.`, r`Dividida entre $3$ es $\frac34$.`, r`Divided by $3$ this is $\frac34$.`), t(r`Mit $5$ gekürzt ist das $\frac34$.`, r`Dividida entre $5$ es $\frac34$.`, r`Divided by $5$ this is $\frac34$.`), null, t(r`Mit $10$ gekürzt ist das $\frac34$.`, r`Dividida entre $10$ es $\frac34$.`, r`Divided by $10$ this is $\frac34$.`)] }),
      ],
      tipp: t('Beim Halbieren verdoppeln sich beide Zahlen: alle Teile und die bemalten Teile.', 'Al partir por la mitad se duplican los dos números: todas las partes y las pintadas.', 'When you halve the parts, both numbers double: all parts and the painted parts.'),
      schritte: [
        s(t('Einmal halbieren', 'Partir una vez', 'Halve once'), r`$$\frac34=\frac{3\mal2}{4\mal2}=\frac68$$`),
        s(t('Noch einmal', 'Otra vez', 'Once more'), r`$$\frac68=\frac{6\mal2}{8\mal2}=\frac{12}{16}$$`, t(r`$12$ von $16$ Teilen sind bemalt.`, r`Están pintadas $12$ de $16$ partes.`, r`$12$ of the $16$ parts are painted.`)),
        s(t('Zusammen', 'En total', 'Altogether'), t(r`Zweimal verdoppeln ist mal $4$.`, r`Duplicar dos veces es multiplicar por $4$.`, r`Doubling twice is the same as times $4$.`)),
        s(t('Der andere Anteil', 'La parte distinta', 'The different one'), t(r`$\frac34$ ist $\frac68$, nicht $\frac78$.`, r`$\frac34$ es $\frac68$, no $\frac78$.`, r`$\frac34$ is $\frac68$, not $\frac78$.`)),
      ] },
    { id: 'schritt-fuer-schritt', niveau: 1, punkte: 4, rechner: false,
      titel: t('In einem Schritt kürzen', 'Simplificar en un paso', 'Simplifying in one step'),
      aufgabe: [t('Nuri kürzt in drei Schritten:', 'Nuri simplifica en tres pasos:', 'Nuri simplifies in three steps:'), r`$$\frac{60}{84}=\frac{30}{42}=\frac{15}{21}=\frac57$$`],
      felder: [
        zahl(t('Mit welcher Zahl hätte Nuri in einem Schritt kürzen können?', '¿Entre qué número podía dividir Nuri para hacerlo en un paso?', 'Which number could Nuri have divided by to do it in one step?'), 12, () => alle(1, 60, (k) => 60 % k === 0 && 84 % k === 0).at(-1), { fallen: [[7, t(r`Die Schritte werden malgenommen: erst $2$, dann $2$, dann $3$.`, r`Los pasos se multiplican: primero $2$, después $2$, después $3$.`, r`The steps are multiplied: first $2$, then $2$, then $3$.`), () => 2 + 2 + 3]] }),
        wahl(t('Welcher Bruch lässt sich **nicht** mehr kürzen?', '¿Qué fracción ya **no** se puede simplificar?', 'Which fraction **cannot** be simplified any further?'), [r`$\frac{6}{9}$`, r`$\frac{8}{15}$`, r`$\frac{10}{25}$`, r`$\frac{14}{21}$`], 1, () => [[6, 9], [8, 15], [10, 25], [14, 21]].findIndex(([a, b]) => alle(2, a, (k) => a % k === 0 && b % k === 0).length === 0), { warum: [t(r`Beide Zahlen sind durch $3$ teilbar.`, r`Los dos números son divisibles entre $3$.`, r`Both numbers are divisible by $3$.`), null, t(r`Beide Zahlen sind durch $5$ teilbar.`, r`Los dos números son divisibles entre $5$.`, r`Both numbers are divisible by $5$.`), t(r`Beide Zahlen sind durch $7$ teilbar.`, r`Los dos números son divisibles entre $7$.`, r`Both numbers are divisible by $7$.`)] }),
        zahl(t(r`Erweitere $\frac57$ so, dass unten $63$ steht. Welche Zahl steht oben?`, r`Amplía $\frac57$ para que abajo quede $63$. ¿Qué número va arriba?`, r`Expand $\frac57$ so that the bottom number is $63$. Which number is at the top?`), 45, () => (5 / 7) * 63, { fallen: [[61, t(r`Du hast $56$ addiert. Beim Erweitern wird malgenommen.`, r`Sumaste $56$. Para ampliar se multiplica.`, r`You added $56$. To expand a fraction you multiply.`), () => 5 + 56]] }),
        zahl(t(r`Kürze $\frac{48}{80}$ so weit wie möglich. Welche Zahl steht dann unten?`, r`Simplifica $\frac{48}{80}$ todo lo posible. ¿Qué número queda abajo?`, r`Simplify $\frac{48}{80}$ as far as possible. Which number is at the bottom?`), 5, () => 80 / alle(1, 48, (k) => 48 % k === 0 && 80 % k === 0).at(-1), { fallen: [[10, t(r`$\frac{6}{10}$ kannst du noch durch $2$ kürzen.`, r`$\frac{6}{10}$ todavía se puede dividir entre $2$.`, r`$\frac{6}{10}$ can still be divided by $2$.`), () => 80 / 8]] }),
      ],
      tipp: t('Suche eine Zahl, durch die beide teilbar sind. Die Teilbarkeitsregeln helfen dir.', 'Busca un número entre el que ambos sean divisibles. Las reglas de divisibilidad te ayudan.', 'Look for a number that divides both. The divisibility rules will help you.'),
      schritte: [
        s(t('Schritte zusammenfassen', 'Juntar los pasos', 'Combine the steps'), t(r`Nuri kürzt mit $2$, mit $2$ und mit $3$:`, r`Nuri divide entre $2$, entre $2$ y entre $3$:`, r`Nuri divides by $2$, by $2$ and by $3$:`), r`$$2\mal2\mal3=12$$`),
        s(t('Nicht kürzbar', 'No se puede simplificar', 'Cannot be simplified'), t(r`$8=2\mal2\mal2$ und $15=3\mal5$ haben nichts gemeinsam.`, r`$8=2\mal2\mal2$ y $15=3\mal5$ no tienen nada en común.`, r`$8=2\mal2\mal2$ and $15=3\mal5$ have nothing in common.`)),
        s(t('Erweitern', 'Ampliar', 'Expand'), t(r`$63\geteilt7=9$, also mit $9$ erweitern:`, r`$63\geteilt7=9$, entonces se amplía por $9$:`, r`$63\geteilt7=9$, so expand by $9$:`), r`$$\frac57=\frac{5\mal9}{7\mal9}=\frac{45}{63}$$`),
        s(t('Kürzen', 'Simplificar', 'Simplify'), t(r`Der ggT von $48$ und $80$ ist $16$:`, r`El MCD de $48$ y $80$ es $16$:`, r`The HCF of $48$ and $80$ is $16$:`), r`$$\frac{48}{80}=\frac{48\geteilt16}{80\geteilt16}=\frac35$$`),
      ] },
    { id: 'schnecken', niveau: 2, punkte: 4, rechner: false,
      titel: t('Das Schneckenrennen', 'La carrera de caracoles', 'The snail race'),
      aufgabe: [t(r`Drei Schnecken kriechen auf drei gleich langen Bahnen. Schnecke $A$ hat $\frac56$ der Bahn geschafft, $B$ hat $\frac78$ geschafft und $C$ hat $\frac34$ geschafft.`, r`Tres caracoles avanzan por tres pistas igual de largas. El caracol $A$ ya recorrió $\frac56$ de la pista; $B$, $\frac78$, y $C$, $\frac34$.`, r`Three snails are crawling along three tracks of the same length. Snail $A$ has covered $\frac56$ of the track, $B$ has covered $\frac78$ and $C$ has covered $\frac34$.`),
        { figur: streifen([6, 5], [8, 7], [4, 3]), alt: t('Drei gleich lange Bahnen übereinander: oben sind 5 von 6 Feldern gefärbt, in der Mitte 7 von 8, unten 3 von 4.', 'Tres pistas igual de largas: arriba están pintadas 5 de 6 casillas, en medio 7 de 8 y abajo 3 de 4.', 'Three tracks of the same length: at the top 5 of 6 parts are coloured, in the middle 7 of 8, at the bottom 3 of 4.') }],
      felder: [
        zahl(t(r`Welcher Teil der Bahn liegt noch vor $B$?`, r`¿Qué parte de la pista le falta a $B$?`, r`What fraction of the track does $B$ still have to go?`), 0.125, () => 1 - 7 / 8, { zeige: r`\frac18`, fallen: [[0.875, t('So viel ist schon geschafft.', 'Eso es lo que ya recorrió.', 'That is how much is already done.'), () => 7 / 8]] }),
        wahl(t('Welche Schnecke ist am weitesten?', '¿Qué caracol va más adelante?', 'Which snail has got furthest?'), [r`$A$`, r`$B$`, r`$C$`, t('alle gleich weit', 'todos van igual', 'all the same')], 1, () => { const w = [5 / 6, 7 / 8, 3 / 4]; return w.indexOf(Math.max(...w)); }, { warum: [t(r`Hier fehlt ein Sechstel. Das ist mehr als ein Achtel.`, r`Aquí falta un sexto. Eso es más que un octavo.`, r`One sixth is left here. That is more than one eighth.`), null, t(r`Hier fehlt ein Viertel. Das ist das größte Stück.`, r`Aquí falta un cuarto. Es el trozo más grande.`, r`One quarter is left here. That is the largest piece.`), t('Überall fehlt zwar ein Feld, aber die Felder sind verschieden groß.', 'A todos les falta una casilla, pero las casillas no son igual de grandes.', 'Each has one part left to go, but the parts are different sizes.')] }),
        zahl(t(r`Schreib $\frac56$ mit dem Nenner $24$. Welche Zahl steht oben?`, r`Escribe $\frac56$ con denominador $24$. ¿Qué número va arriba?`, r`Write $\frac56$ with the denominator $24$. Which number is at the top?`), 20, () => (24 * 5) / 6, { fallen: [[23, t(r`$6+18=24$, aber beim Erweitern wird malgenommen.`, r`$6+18=24$, pero para ampliar se multiplica.`, r`$6+18=24$, but to expand a fraction you multiply.`), () => 5 + 18]] }),
        zahl(t(r`Wie viele Vierundzwanzigstel liegt $B$ vor $C$?`, r`¿Cuántos veinticuatroavos le lleva $B$ a $C$?`, r`How many twenty-fourths is $B$ ahead of $C$?`), 3, () => 24 * (7 / 8 - 3 / 4), { fallen: [[4, t(r`$7-3$ geht nicht, denn Achtel und Viertel sind verschieden groß.`, r`$7-3$ no sirve, porque los octavos y los cuartos son de distinto tamaño.`, r`$7-3$ does not work, because eighths and quarters are different sizes.`), () => 7 - 3]] }),
      ],
      tipp: t('Schau, wie viel jeder Schnecke bis zum Ziel noch fehlt.', 'Mira cuánto le falta a cada caracol para llegar a la meta.', 'Look at how far each snail still has to go.'),
      schritte: [
        s(t('Was fehlt?', '¿Qué falta?', 'What is left?'), t(r`Es fehlen $\frac16$, $\frac18$ und $\frac14$. Das kleinste Stück ist $\frac18$. Also ist $B$ am weitesten.`, r`Faltan $\frac16$, $\frac18$ y $\frac14$. El trozo más pequeño es $\frac18$. Entonces $B$ va más adelante.`, r`$\frac16$, $\frac18$ and $\frac14$ are left. The smallest piece is $\frac18$. So $B$ has got furthest.`)),
        s(t('Auf 24 erweitern', 'Ampliar a 24', 'Expand to 24'), r`$$\frac56=\frac{5\mal4}{6\mal4}=\frac{20}{24}$$`, r`$$\frac78=\frac{7\mal3}{8\mal3}=\frac{21}{24}$$`, r`$$\frac34=\frac{3\mal6}{4\mal6}=\frac{18}{24}$$`),
        s(t('Vorsprung', 'Ventaja', 'Lead'), r`$$21-18=3$$`),
      ] },
    { id: 'ueber-der-haelfte', niveau: 2, punkte: 4, rechner: false,
      titel: t('Mehr oder weniger als die Hälfte?', '¿Más o menos que la mitad?', 'More or less than half?'),
      aufgabe: [t(r`Bei einer Abstimmung im Verein wird ein Plan angenommen, wenn **mehr als** die Hälfte dafür ist.`, r`En una votación del club, un plan se aprueba si **más de** la mitad está a favor.`, r`In a club vote, a plan is accepted if **more than** half are in favour.`)],
      felder: [
        wahl(t('Welcher Plan wird angenommen?', '¿Qué plan se aprueba?', 'Which plan is accepted?'), [t(r`$\frac{5}{11}$ dafür`, r`$\frac{5}{11}$ a favor`, r`$\frac{5}{11}$ in favour`), t(r`$\frac{9}{18}$ dafür`, r`$\frac{9}{18}$ a favor`, r`$\frac{9}{18}$ in favour`), t(r`$\frac{7}{12}$ dafür`, r`$\frac{7}{12}$ a favor`, r`$\frac{7}{12}$ in favour`), t(r`$\frac{6}{13}$ dafür`, r`$\frac{6}{13}$ a favor`, r`$\frac{6}{13}$ in favour`)], 2, () => [5 / 11, 9 / 18, 7 / 12, 6 / 13].findIndex((x) => x > 0.5), { warum: [t(r`Die Hälfte von $11$ ist $5.5$.`, r`La mitad de $11$ es $5.5$.`, r`Half of $11$ is $5.5$.`), t('Das ist genau die Hälfte. Es muss mehr sein.', 'Es justo la mitad. Tiene que ser más.', 'That is exactly half. It has to be more.'), null, t(r`Die Hälfte von $13$ ist $6.5$.`, r`La mitad de $13$ es $6.5$.`, r`Half of $13$ is $6.5$.`)] }),
        zahl(t(r`Es stimmen $15$ Leute ab. Wie viele müssen mindestens dafür sein?`, r`Votan $15$ personas. ¿Cuántas deben estar a favor como mínimo?`, r`$15$ people vote. How many must be in favour at least?`), 8, () => alle(0, 15, (x) => x / 15 > 1 / 2)[0], { fallen: [[7, t(r`$\frac{7}{15}$ ist weniger als die Hälfte.`, r`$\frac{7}{15}$ es menos que la mitad.`, r`$\frac{7}{15}$ is less than half.`), () => Math.floor(15 / 2)]] }),
        wahl(t(r`Für neue Regeln im Verein müssen mehr als $\frac34$ dafür sein. Welches Ergebnis reicht für einen normalen Plan, aber **nicht** für neue Regeln?`, r`Para cambiar las reglas del club hace falta que más de $\frac34$ estén a favor. ¿Qué resultado alcanza para un plan normal, pero **no** para cambiar las reglas?`, r`To change the club rules, more than $\frac34$ must be in favour. Which result is enough for a normal plan, but **not** for the club rules?`), [r`$\frac37$`, r`$\frac58$`, r`$\frac45$`, r`$\frac78$`], 1, () => [3 / 7, 5 / 8, 4 / 5, 7 / 8].findIndex((x) => x > 1 / 2 && x <= 3 / 4), { warum: [t(r`Die Hälfte von $7$ ist $3.5$. Das reicht auch für einen normalen Plan nicht.`, r`La mitad de $7$ es $3.5$. No alcanza ni para un plan normal.`, r`Half of $7$ is $3.5$. That is not even enough for a normal plan.`), null, t(r`Mit dem Nenner $20$: $\frac{16}{20}$ ist mehr als $\frac{15}{20}$. Das reicht auch für neue Regeln.`, r`Con denominador $20$: $\frac{16}{20}$ es más que $\frac{15}{20}$. También alcanza para cambiar las reglas.`, r`With the denominator $20$: $\frac{16}{20}$ is more than $\frac{15}{20}$. That is enough for the club rules too.`), t(r`$\frac34$ sind $\frac68$, und $\frac78$ ist mehr. Das reicht auch für neue Regeln.`, r`$\frac34$ son $\frac68$, y $\frac78$ es más. También alcanza para cambiar las reglas.`, r`$\frac34$ is $\frac68$, and $\frac78$ is more. That is enough for the club rules too.`)] }),
      ],
      tipp: t('Halbiere den Nenner und vergleiche mit dem Zähler.', 'Calcula la mitad del denominador y compárala con el numerador.', 'Halve the denominator and compare it with the numerator.'),
      schritte: [
        s(t('Mit der Hälfte vergleichen', 'Comparar con la mitad', 'Compare with half'), t(r`Die Hälfte von $12$ ist $6$, und $7$ ist mehr. Bei den anderen reicht es nicht.`, r`La mitad de $12$ es $6$, y $7$ es más. En las otras no alcanza.`, r`Half of $12$ is $6$, and $7$ is more. The others are not enough.`)),
        s(t('Bei 15 Leuten', 'Con 15 personas', 'With 15 people'), t(r`Die Hälfte von $15$ ist $7.5$. Die nächste ganze Zahl darüber ist $8$.`, r`La mitad de $15$ es $7.5$. El siguiente número entero es $8$.`, r`Half of $15$ is $7.5$. The next whole number above that is $8$.`)),
        s(t('Zwischen einem Halben und drei Vierteln', 'Entre un medio y tres cuartos', 'Between one half and three quarters'), t(r`Mit dem Nenner $8$: $\frac12=\frac48$ und $\frac34=\frac68$. Dazwischen liegt $\frac58$.`, r`Con denominador $8$: $\frac12=\frac48$ y $\frac34=\frac68$. En medio está $\frac58$.`, r`With the denominator $8$: $\frac12=\frac48$ and $\frac34=\frac68$. $\frac58$ is in between.`)),
      ] },
    { id: 'stoff-etikett', niveau: 2, punkte: 4, rechner: false,
      titel: t('Welcher Pullover hat mehr Wolle?', '¿Qué suéter tiene más lana?', 'Which jumper has more wool?'),
      aufgabe: [t('Drei Pullover enthalten verschieden viel Wolle. Auf den Etiketten sollen Prozentzahlen stehen.', 'Tres suéteres tienen distinta cantidad de lana. En las etiquetas van porcentajes.', 'Three jumpers contain different amounts of wool. The labels should show percentages.'),
        { tabelle: [[t('Pullover', 'Suéter', 'Jumper'), t('Anteil Wolle', 'Parte de lana', 'Fraction of wool')], ['A', r`$\frac35$`], ['B', r`$\frac{13}{20}$`], ['C', r`$\frac{16}{25}$`]] }],
      felder: [
        zahl(t('Wie viel Prozent Wolle hat Pullover A?', '¿Qué porcentaje de lana tiene el suéter A?', 'What percentage of jumper A is wool?'), 60, () => (3 / 5) * 100, { einheit: '%', fallen: [[35, t(r`$\frac35$ ist nicht $\pz{35}$. Erweitere auf Hundertstel.`, r`$\frac35$ no es $\pz{35}$. Amplía a centésimos.`, r`$\frac35$ is not $\pz{35}$. Expand to hundredths.`)]] }),
        wahl(t('Welcher Pullover hat den größten Anteil Wolle?', '¿Qué suéter tiene la mayor parte de lana?', 'Which jumper has the largest fraction of wool?'), ['A', 'B', 'C'], 1, () => { const w = [60, 13 * 5, 16 * 4]; return w.indexOf(Math.max(...w)); }, { warum: [t(r`$\frac35$ sind $\pz{60}$. Rechne auch die anderen um.`, r`$\frac35$ es $\pz{60}$. Convierte también los otros.`, r`$\frac35$ is $\pz{60}$. Convert the others too.`), null, t(r`Zähler und Nenner sind hier am größten, der Anteil aber nicht: Es sind $\pz{64}$.`, r`Aquí el numerador y el denominador son los mayores, pero la parte no: es $\pz{64}$.`, r`The numerator and denominator are the largest here, but the fraction is not: it is $\pz{64}$.`)] }),
        zahl(t(r`Auf dem Etikett eines vierten Pullovers steht $\pz{85}$ Wolle. Schreib das als Bruch mit dem Nenner $20$. Welche Zahl steht oben?`, r`En la etiqueta de un cuarto suéter dice $\pz{85}$ de lana. Escríbelo como fracción con denominador $20$. ¿Qué número va arriba?`, r`The label of a fourth jumper says $\pz{85}$ wool. Write this as a fraction with the denominator $20$. Which number is at the top?`), 17, () => alle(0, 20, (z) => z * 5 === 85)[0], { fallen: [[5, t(r`Du hast $80$ abgezogen. Beim Kürzen wird geteilt.`, r`Restaste $80$. Para simplificar se divide.`, r`You subtracted $80$. To simplify a fraction you divide.`), () => 85 - 80]] }),
      ],
      tipp: t(r`Überlege, womit du $5$, $20$ und $25$ malnehmen musst, damit $100$ herauskommt.`, r`Piensa por cuánto hay que multiplicar $5$, $20$ y $25$ para llegar a $100$.`, r`Think about what you have to multiply $5$, $20$ and $25$ by to get $100$.`),
      schritte: [
        s(t('Pullover A', 'Suéter A', 'Jumper A'), r`$$\frac35=\frac{3\mal20}{5\mal20}=\frac{60}{100}=\pz{60}$$`),
        s(t('Pullover B', 'Suéter B', 'Jumper B'), r`$$\frac{13}{20}=\frac{13\mal5}{20\mal5}=\frac{65}{100}=\pz{65}$$`),
        s(t('Pullover C', 'Suéter C', 'Jumper C'), r`$$\frac{16}{25}=\frac{16\mal4}{25\mal4}=\frac{64}{100}=\pz{64}$$`, t('B hat den größten Anteil Wolle.', 'B tiene la mayor parte de lana.', 'B has the largest fraction of wool.')),
        s(t('Rückwärts', 'Al revés', 'Backwards'), t(r`$100\geteilt20=5$, also mit $5$ kürzen:`, r`$100\geteilt20=5$, entonces se divide entre $5$:`, r`$100\geteilt20=5$, so divide by $5$:`), r`$$\pz{85}=\frac{85}{100}=\frac{17}{20}$$`),
      ] },
    { id: 'bruchraetsel', niveau: 3, punkte: 5, rechner: false,
      titel: t('Bruchrätsel', 'Adivinanzas de fracciones', 'Fraction riddles'),
      aufgabe: [t('Finde jedes Mal den gesuchten Bruch.', 'Encuentra cada vez la fracción que se busca.', 'Find the missing fraction each time.')],
      felder: [
        wahl(t(r`Ich bin gleich viel wie $\frac34$. Mein Zähler und mein Nenner sind zusammen $35$.`, r`Valgo lo mismo que $\frac34$. Mi numerador y mi denominador suman $35$.`, r`I am equal to $\frac34$. My numerator and denominator add up to $35$.`), [r`$\frac{12}{16}$`, r`$\frac{15}{20}$`, r`$\frac{17}{18}$`, r`$\frac{20}{15}$`], 1, () => [[12, 16], [15, 20], [17, 18], [20, 15]].findIndex(([a, b]) => a / b === 0.75 && a + b === 35), { warum: [t(r`Der Wert stimmt, aber $12+16=28$.`, r`El valor es correcto, pero $12+16=28$.`, r`The value is right, but $12+16=28$.`), null, t(r`Die Summe stimmt, aber der Wert ist nicht $\frac34$.`, r`La suma es correcta, pero no vale $\frac34$.`, r`The sum is right, but the value is not $\frac34$.`), t('Der Bruch steht auf dem Kopf.', 'La fracción está al revés.', 'The fraction is upside down.')] }),
        zahl(t(r`Ich bin gleich viel wie $\frac25$. Mein Nenner ist um $21$ größer als mein Zähler. Wie heißt mein Zähler?`, r`Valgo lo mismo que $\frac25$. Mi denominador es $21$ mayor que mi numerador. ¿Cuál es mi numerador?`, r`I am equal to $\frac25$. My denominator is $21$ more than my numerator. What is my numerator?`), 14, () => alle(1, 100, (z) => 5 * z === 2 * (z + 21))[0], { fallen: [[42, t(r`Der Unterschied bei $\frac25$ ist $3$, nicht $1$. Teile $21$ zuerst durch $3$.`, r`En $\frac25$ la diferencia es $3$, no $1$. Primero divide $21$ entre $3$.`, r`The difference in $\frac25$ is $3$, not $1$. Divide $21$ by $3$ first.`), () => 21 * 2]] }),
        zahl(t(r`Zähler und Nenner von $\frac27$ werden um dieselbe Zahl größer. Dann ist der Bruch gleich $\frac12$. Um welche Zahl?`, r`Al numerador y al denominador de $\frac27$ se les suma el mismo número. Entonces la fracción vale $\frac12$. ¿Qué número es?`, r`The same number is added to the numerator and the denominator of $\frac27$. Then the fraction equals $\frac12$. Which number is it?`), 3, () => alle(0, 50, (x) => (2 + x) / (7 + x) === 0.5)[0], { fallen: [[2, t(r`$\frac49$ ist noch nicht ganz die Hälfte.`, r`$\frac49$ todavía no llega a la mitad.`, r`$\frac49$ is not quite half yet.`)]] }),
      ],
      tipp: t('Schreib eine Reihe mit gleichwertigen Brüchen auf oder probiere der Reihe nach.', 'Escribe una lista de fracciones equivalentes o prueba en orden.', 'Write a list of equivalent fractions, or try numbers in order.'),
      schritte: [
        s(t('Summe 35', 'Suma 35', 'Sum 35'), t(r`$3+4=7$ und $35\geteilt7=5$. Also mit $5$ erweitern:`, r`$3+4=7$ y $35\geteilt7=5$. Entonces se amplía por $5$:`, r`$3+4=7$ and $35\geteilt7=5$. So expand by $5$:`), r`$$\frac34=\frac{15}{20}$$`),
        s(t('Unterschied 21', 'Diferencia 21', 'Difference 21'), t(r`$5-2=3$ und $21\geteilt3=7$. Also mit $7$ erweitern:`, r`$5-2=3$ y $21\geteilt3=7$. Entonces se amplía por $7$:`, r`$5-2=3$ and $21\geteilt3=7$. So expand by $7$:`), r`$$\frac25=\frac{14}{35}$$`),
        s(t('Der Reihe nach probieren', 'Probar en orden', 'Try in order'), t(r`Um $1$: $\frac38$. Um $2$: $\frac49$. Um $3$: $\frac{5}{10}$. Das ist die Hälfte.`, r`Con $1$: $\frac38$. Con $2$: $\frac49$. Con $3$: $\frac{5}{10}$. Esa es la mitad.`, r`Add $1$: $\frac38$. Add $2$: $\frac49$. Add $3$: $\frac{5}{10}$. That is one half.`)),
      ] },
  ],
};
