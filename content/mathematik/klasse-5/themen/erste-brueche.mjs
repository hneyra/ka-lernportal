import { t, r, s, zahl, wahl, streifen, kreise, lupe } from '../../../helfer.mjs';

const ab = (w, l = 1) => [l * Math.cos((w * Math.PI) / 180), l * Math.sin((w * Math.PI) / 180)];
/** Sechseck aus zwölf gleichen Dreiecken (Ecken und Seitenmitten), die ersten k sind gefärbt */
const wabe = (k) => { const e = (i) => ab(90 - 30 * i, i % 2 ? Math.sqrt(3) / 2 : 1); return { x: [-2, 2], y: [-1.06, 1.06],
  flaechen: Array.from({ length: k }, (_, i) => ({ ecken: [[0, 0], e(i), e(i + 1)] })),
  strecken: Array.from({ length: 12 }, (_, i) => i).flatMap((i) => [{ von: [0, 0], nach: e(i), stil: 'achse' }, { von: e(i), nach: e(i + 1), stil: 'achse' }]) }; };
/** Zwei Rechtecke mit je vier Teilen: links gleich große, rechts verschieden große */
const TEILE = (() => { const l = [0, 1, 2, 3, 4], q = [5.5, 6, 6.8, 7.6, 9.5], feld = (a, b) => ({ ecken: [[a, 0], [b, 0], [b, 2.2], [a, 2.2]] });
  const linien = (x) => [...x.map((v) => ({ von: [v, 0], nach: [v, 2.2], stil: 'achse' })), ...[0, 2.2].map((y) => ({ von: [x[0], y], nach: [x[4], y], stil: 'achse' }))];
  return { x: [-0.2, 9.7], y: [-0.9, 2.4], flaechen: [feld(0, 1), feld(7.6, 9.5)], strecken: [...linien(l), ...linien(q)], texte: [{ p: [2, -0.05], n: 'A', lage: 'u' }, { p: [7.5, -0.05], n: 'B', lage: 'u' }] }; })();

/** Zwei Tonnen mit vier Abschnitten: vorher drei voll, nachher einer */
const TONNEN = (() => { const tonne = (x, k) => ({ flaechen: [{ ecken: [[x, 0], [x + 2, 0], [x + 2, k * 0.7], [x, k * 0.7]] }], strecken: [...[0, 1, 2, 3].map((y) => ({ von: [x, y * 0.7], nach: [x + 2, y * 0.7], stil: 'achse' })), { von: [x, 0], nach: [x, 2.8], stil: 'achse' }, { von: [x + 2, 0], nach: [x + 2, 2.8], stil: 'achse' }, { von: [x, 2.8], nach: [x + 2, 2.8], stil: 'hilf' }] }), a = tonne(0, 3), b = tonne(4, 1);
  return { x: [-1.5, 7.5], y: [-0.6, 3], flaechen: [...a.flaechen, ...b.flaechen], strecken: [...a.strecken, ...b.strecken], texte: [{ p: [1, 0], n: t('morgens', 'en la mañana', 'morning'), lage: 'u' }, { p: [5, 0], n: t('danach', 'después', 'afterwards'), lage: 'u' }] }; })();

export default {
  id: 'erste-brueche', reihe: 110, bereich: 'brueche', farbe: 'pink', vorher: [],
  slug: t('erste-brueche', 'primeras-fracciones', 'first-fractions'),
  titel: t('Erste Brüche', 'Primeras fracciones', 'First fractions'),
  kurz: t(
    'Anteile erkennen, kürzen, vergleichen und als gemischte Zahl schreiben. Und den Bruchteil einer Menge finden.',
    'Reconocer partes, simplificar, comparar y escribir números mixtos. Y hallar la fracción de una cantidad.',
    'Recognising parts, simplifying, comparing and writing mixed numbers. And finding a fraction of an amount.',
  ),
  suche: t(
    'Bruch Brüche Anteil Zähler Nenner Bruchstrich kürzen erweitern gemischte Zahl unechter Bruch vergleichen Bruchteil Ganzes Hälfte Viertel Drittel Fünftel',
    'fracción fracciones parte numerador denominador simplificar amplificar número mixto fracción impropia comparar total mitad cuarto tercio quinto',
    'fraction part numerator denominator simplify cancel expand mixed number improper fraction compare whole half quarter third fifth',
  ),
  merke: [
    { titel: t('Gleich große Teile', 'Partes iguales', 'Equal parts'), text: [
      { figur: TEILE, alt: t('Zwei Rechtecke aus je vier Teilen, ein Teil ist gefärbt. Bei A sind alle Teile gleich groß, bei B verschieden.', 'Dos rectángulos de cuatro partes cada uno, con una pintada. En A todas las partes son iguales; en B son distintas.', 'Two rectangles with four parts each, one part coloured. In A all parts are the same size, in B they are different.') },
      t(r`Bei $A$ ist $\frac14$ gefärbt. Bei $B$ nicht: Dort sind die Teile verschieden groß.`, r`En $A$ está pintado $\frac14$. En $B$ no: allí las partes tienen tamaños distintos.`, r`In $A$, $\frac14$ is coloured. Not in $B$: the parts there have different sizes.`),
      t(r`Der **Nenner** unten sagt: So viele gleiche Teile hat das Ganze. Der **Zähler** oben sagt: So viele nehme ich.`, r`El **denominador**, abajo, dice en cuántas partes iguales se divide el total. El **numerador**, arriba, dice cuántas tomo.`, r`The **denominator** at the bottom says how many equal parts the whole has. The **numerator** at the top says how many I take.`),
    ] },
    { titel: t('Kürzen: gleicher Wert, größere Stücke', 'Simplificar: mismo valor, trozos más grandes', 'Simplifying: same value, bigger pieces'), text: [
      { figur: streifen([9, 6], [3, 2]), alt: t('Zwei gleich lange Streifen. Oben sind 6 von 9 Feldern gefärbt, unten 2 von 3. Beide gefärbten Teile sind gleich lang.', 'Dos tiras de igual largo. Arriba hay 6 de 9 casillas pintadas; abajo, 2 de 3. Las partes pintadas miden lo mismo.', 'Two strips of the same length. In the top one 6 of 9 boxes are coloured, in the bottom one 2 of 3. The coloured parts are the same length.') },
      t(r`Teile oben und unten durch **dieselbe** Zahl. Hier ist es $3$:`, r`Divide arriba y abajo entre el **mismo** número. Aquí es $3$:`, r`Divide the top and bottom by the **same** number. Here it is $3$:`), r`$$\frac69=\frac23$$`,
    ] },
    { titel: t('Mehr als ein Ganzes', 'Más que un entero', 'More than one whole'), text: [
      { figur: kreise([4, 4], [4, 4], [4, 1]), alt: t('Drei Kreise aus je 4 gleichen Stücken. Zwei sind ganz gefärbt, vom dritten 1 Stück.', 'Tres círculos de 4 partes iguales. Dos están pintados enteros; del tercero, 1 parte.', 'Three circles with 4 equal pieces each. Two are fully coloured, and 1 piece of the third.') },
      t(r`Das sind $9$ Viertel. Je $4$ Viertel sind ein Ganzes. $9\geteilt4$ ist $2$, Rest $1$:`, r`Son $9$ cuartos. Cada $4$ cuartos forman un entero. $9\geteilt4$ es $2$ y sobra $1$:`, r`That is $9$ quarters. Every $4$ quarters make a whole. $9\geteilt4$ is $2$, remainder $1$:`), r`$$\frac94=2\frac14$$`,
      t(r`Zurück geht es so: $2\mal4+1=9$ Viertel.`, r`Al revés es así: $2\mal4+1=9$ cuartos.`, r`Going back works like this: $2\mal4+1=9$ quarters.`),
    ] },
    { titel: t('Bruchteil von einer Menge', 'Fracción de una cantidad', 'A fraction of an amount'), text: [
      t(r`$\frac35$ von $20$ Nüssen: Teile erst in $5$ gleiche Haufen, dann nimm $3$ davon.`, r`$\frac35$ de $20$ nueces: reparte primero en $5$ montones iguales y luego toma $3$.`, r`$\frac35$ of $20$ nuts: first share into $5$ equal piles, then take $3$ of them.`), r`$$20\geteilt5=4\qquad3\mal4=12$$`,
    ] },
    { titel: t('Brüche vergleichen', 'Comparar fracciones', 'Comparing fractions'), text: [
      t(r`**Gleicher Nenner:** Der größere Zähler gewinnt. $\frac59$ ist mehr als $\frac49$.`, r`**Mismo denominador:** gana el numerador mayor. $\frac59$ es más que $\frac49$.`, r`**Same denominator:** the larger numerator wins. $\frac59$ is more than $\frac49$.`),
      t(r`**Gleicher Zähler:** Der kleinere Nenner gewinnt, denn die Stücke sind größer. $\frac25$ ist mehr als $\frac27$.`, r`**Mismo numerador:** gana el denominador menor, porque los trozos son más grandes. $\frac25$ es más que $\frac27$.`, r`**Same numerator:** the smaller denominator wins, because the pieces are bigger. $\frac25$ is more than $\frac27$.`),
      t(r`**Sonst:** Mach die Nenner gleich. $\frac23$ und $\frac34$ sind $\frac{8}{12}$ und $\frac{9}{12}$.`, r`**En los demás casos:** iguala los denominadores. $\frac23$ y $\frac34$ son $\frac{8}{12}$ y $\frac{9}{12}$.`, r`**Otherwise:** make the denominators the same. $\frac23$ and $\frac34$ are $\frac{8}{12}$ and $\frac{9}{12}$.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Auf dem Hofladen-Regal stehen $20$ Gläser Marmelade. $8$ davon sind Erdbeere. Welcher Anteil ist das? Am Abend sind $\frac34$ aller Gläser verkauft. Wie viele sind das?`, r`En el estante de una granja hay $20$ frascos de mermelada. $8$ son de fresa. ¿Qué fracción es? Al final del día se vendieron $\frac34$ de todos los frascos. ¿Cuántos son?`, r`There are $20$ jars of jam on a farm shop shelf. $8$ of them are strawberry. What fraction is that? By the evening $\frac34$ of all the jars are sold. How many is that?`)],
    schritte: [
      s(t('Der Anteil', 'La fracción', 'The fraction'), t(r`$8$ von $20$ sind $\frac{8}{20}$. Oben und unten geht durch $4$:`, r`$8$ de $20$ son $\frac{8}{20}$. Arriba y abajo se pueden dividir entre $4$:`, r`$8$ out of $20$ is $\frac{8}{20}$. Top and bottom can both be divided by $4$:`), r`$$\frac{8}{20}=\frac25$$`),
      s(t('Drei Viertel aller Gläser', 'Tres cuartos de los frascos', 'Three quarters of the jars'), r`$$20\geteilt4=5\qquad3\mal5=15$$`),
    ],
    antwort: t(r`$\frac25$ der Gläser sind Erdbeere. Verkauft sind $15$ Gläser.`, r`$\frac25$ de los frascos son de fresa. Se vendieron $15$ frascos.`, r`$\frac25$ of the jars are strawberry. $15$ jars are sold.`),
  },
  fehler: [
    { titel: t('Teil durch Rest statt Teil durch Ganzes', 'Parte entre resto en vez de parte entre total', 'Part over rest instead of part over whole'), text: [t(r`$3$ rote und $5$ blaue Perlen: Rot ist nicht $\frac35$, sondern $\frac38$. Unten stehen **alle** Perlen.`, r`$3$ cuentas rojas y $5$ azules: las rojas no son $\frac35$, sino $\frac38$. Abajo van **todas** las cuentas.`, r`$3$ red and $5$ blue beads: red is not $\frac35$ but $\frac38$. **All** the beads go at the bottom.`)] },
    { titel: t('Großer Nenner, großer Bruch?', '¿Denominador grande, fracción grande?', 'Big denominator, big fraction?'), text: [t(r`$\frac18$ ist kleiner als $\frac15$. Je mehr Kinder teilen, desto kleiner wird jedes Stück.`, r`$\frac18$ es menor que $\frac15$. Cuantos más niños reparten, más pequeño es cada trozo.`, r`$\frac18$ is less than $\frac15$. The more children share, the smaller each piece gets.`)] },
    { titel: t('Beim Kürzen abgezogen', 'Restar al simplificar', 'Subtracting when simplifying'), text: [t(r`Aus $\frac{9}{12}$ wird nicht $\frac69$, wenn du oben und unten $3$ abziehst. Kürzen heißt **teilen**: $\frac{9}{12}=\frac34$.`, r`$\frac{9}{12}$ no se convierte en $\frac69$ restando $3$ arriba y abajo. Simplificar es **dividir**: $\frac{9}{12}=\frac34$.`, r`$\frac{9}{12}$ does not become $\frac69$ by subtracting $3$ from top and bottom. Simplifying means **dividing**: $\frac{9}{12}=\frac34$.`)] },
  ],
  aufgaben: [
    { id: 'wabe', niveau: 1, punkte: 3, rechner: false,
      titel: t('Eine Wabe voll Honig', 'Una celda con miel', 'A honeycomb cell'),
      aufgabe: [t('Eine Wabe ist in gleiche Dreiecke geteilt. In den gefärbten Dreiecken ist schon Honig.', 'Una celda de panal está dividida en triángulos iguales. En los triángulos pintados ya hay miel.', 'A honeycomb cell is split into equal triangles. The coloured triangles already hold honey.'),
        { figur: wabe(10), alt: t('Ein Sechseck aus 12 gleichen Dreiecken. 10 davon sind gefärbt.', 'Un hexágono de 12 triángulos iguales. 10 están pintados.', 'A hexagon made of 12 equal triangles. 10 of them are coloured.') }],
      felder: [
        zahl(t('Welcher Anteil ist voll? Schreib den Bruch gekürzt.', '¿Qué fracción está llena? Escríbela simplificada.', 'What fraction is full? Write it in its simplest form.'), 5 / 6, () => 10 / 12, { gekuerzt: true, zeige: r`\frac56`, tol: 0.0001, fallen: [[1 / 6, t('Das ist der leere Teil. Gefragt ist der volle.', 'Esa es la parte vacía. Se pregunta por la llena.', 'That is the empty part. The question is about the full part.'), () => 2 / 12], [5, t('Du hast voll durch leer gerechnet. Unten steht das Ganze.', 'Dividiste lo lleno entre lo vacío. Abajo va el total.', 'You divided full by empty. The whole goes at the bottom.'), () => 10 / 2]] }),
        zahl(t('Welcher Anteil ist noch leer? Schreib den Bruch gekürzt.', '¿Qué fracción está vacía? Escríbela simplificada.', 'What fraction is still empty? Write it in its simplest form.'), 1 / 6, () => 2 / 12, { gekuerzt: true, zeige: r`\frac16`, tol: 0.0001, fallen: [[0.2, t('Unten stehen alle Dreiecke, nicht nur die gefärbten.', 'Abajo van todos los triángulos, no solo los pintados.', 'All the triangles go at the bottom, not just the coloured ones.'), () => 2 / 10]] }),
        zahl(t(r`Eine zweite Wabe ist genauso groß und genauso voll. Sie ist aber nur in $6$ gleiche Dreiecke geteilt. Wie viele davon sind voll?`, r`Otra celda es igual de grande y está igual de llena. Pero está dividida en solo $6$ triángulos iguales. ¿Cuántos de ellos están llenos?`, r`A second cell is the same size and just as full. But it is split into only $6$ equal triangles. How many of them are full?`), 5, () => (10 / 12) * 6, { fallen: [[10, t(r`Es gibt hier nur $6$ Dreiecke. Jedes ist so groß wie zwei kleine.`, r`Aquí solo hay $6$ triángulos. Cada uno es tan grande como dos pequeños.`, r`There are only $6$ triangles here. Each one is as big as two small ones.`), () => 10], [4, t(r`Du hast $6$ abgezogen. Die Dreiecke sind aber doppelt so groß: Teile durch $2$.`, r`Restaste $6$. Pero los triángulos son el doble de grandes: divide entre $2$.`, r`You subtracted $6$. But the triangles are twice as big: divide by $2$.`), () => 10 - 6]] }),
      ],
      tipp: t('Zähl zuerst alle Dreiecke. Diese Zahl steht unten.', 'Cuenta primero todos los triángulos. Ese número va abajo.', 'Count all the triangles first. That number goes at the bottom.'),
      schritte: [
        s(t('Voll', 'Lleno', 'Full'), t(r`$10$ von $12$ Dreiecken. Teile beides durch $2$:`, r`$10$ de $12$ triángulos. Divide ambos entre $2$:`, r`$10$ out of $12$ triangles. Divide both by $2$:`), r`$$\frac{10}{12}=\frac56$$`),
        s(t('Leer', 'Vacío', 'Empty'), t(r`$2$ von $12$ Dreiecken:`, r`$2$ de $12$ triángulos:`, r`$2$ out of $12$ triangles:`), r`$$\frac{2}{12}=\frac16$$`),
        s(t('Die zweite Wabe', 'La otra celda', 'The second cell'), t(r`Auch hier sind $\frac56$ voll. Das sind $5$ von $6$ Dreiecken.`, r`Aquí también está lleno $\frac56$. Son $5$ de $6$ triángulos.`, r`Here too, $\frac56$ is full. That is $5$ out of $6$ triangles.`)),
      ] },
    { id: 'musikstunde', niveau: 1, punkte: 4, rechner: false,
      titel: t('Eine Stunde im Musikraum', 'Una hora en la sala de música', 'An hour in the music room'),
      aufgabe: [t(r`Eine Band hat den Musikraum genau eine Stunde lang. $\frac15$ der Stunde bauen sie auf. $\frac23$ der Stunde spielen sie. In der übrigen Zeit räumen sie auf.`, r`Una banda tiene la sala de música durante una hora exacta. Usan $\frac15$ de la hora para instalarse y $\frac23$ de la hora para tocar. En el tiempo que queda, ordenan.`, r`A band has the music room for exactly one hour. They set up for $\frac15$ of the hour. They play for $\frac23$ of the hour. They tidy up in the time that is left.`)],
      felder: [
        zahl(t('Wie viele Minuten bauen sie auf?', '¿Cuántos minutos se instalan?', 'How many minutes do they set up?'), 12, () => 60 / 5, { einheit: 'min', fallen: [[20, t(r`Eine Stunde hat $60$ Minuten, nicht $100$.`, r`Una hora tiene $60$ minutos, no $100$.`, r`An hour has $60$ minutes, not $100$.`), () => 100 / 5]] }),
        zahl(t('Wie viele Minuten spielen sie?', '¿Cuántos minutos tocan?', 'How many minutes do they play?'), 40, () => (60 * 2) / 3, { einheit: 'min', fallen: [[20, t('Das ist erst ein Drittel. Du brauchst zwei.', 'Eso es solo un tercio. Necesitas dos.', 'That is only one third. You need two.'), () => 60 / 3]] }),
        zahl(t('Welcher Anteil der Stunde bleibt zum Aufräumen? Schreib den Bruch gekürzt.', '¿Qué fracción de la hora queda para ordenar? Escríbela simplificada.', 'What fraction of the hour is left for tidying up? Write it in its simplest form.'), 2 / 15, () => (60 - 12 - 40) / 60, { gekuerzt: true, zeige: r`\frac{2}{15}`, tol: 0.0001, fallen: [[0.08, t(r`$8$ Minuten von $60$, nicht von $100$.`, r`$8$ minutos de $60$, no de $100$.`, r`$8$ minutes out of $60$, not out of $100$.`), () => 8 / 100]] }),
      ],
      tipp: t(r`Rechne mit $60$ Minuten.`, r`Calcula con $60$ minutos.`, r`Work with $60$ minutes.`),
      schritte: [
        s(t('Aufbauen', 'Instalarse', 'Setting up'), r`$$60\geteilt5=12$$`),
        s(t('Spielen', 'Tocar', 'Playing'), r`$$60\geteilt3=20\qquad2\mal20=40$$`),
        s(t('Aufräumen', 'Ordenar', 'Tidying up'), r`$$60-12-40=8$$`, t(r`$8$ von $60$ Minuten. Teile beides durch $4$:`, r`$8$ de $60$ minutos. Divide ambos entre $4$:`, r`$8$ out of $60$ minutes. Divide both by $4$:`), r`$$\frac{8}{60}=\frac{2}{15}$$`),
      ] },
    { id: 'huepfstrecke', niveau: 2, punkte: 4, rechner: false,
      titel: t('Zwischen den ganzen Zahlen', 'Entre los números enteros', 'Between the whole numbers'),
      aufgabe: [t('Zwischen zwei ganzen Zahlen liegen hier immer fünf gleiche Schritte.', 'Aquí, entre dos números enteros hay siempre cinco pasos iguales.', 'Here there are always five equal steps between two whole numbers.'),
        { figur: lupe(0, 3, 15, [[1.4, 'A'], [2.6, 'B']], [0, 1, 2, 3]), alt: t('Zahlengerade von 0 bis 3, jeder Abschnitt hat fünf gleiche Schritte. A liegt zwei Schritte nach der 1, B drei Schritte nach der 2.', 'Recta numérica de 0 a 3; cada tramo tiene cinco pasos iguales. A está dos pasos después del 1; B, tres pasos después del 2.', 'Number line from 0 to 3, each section has five equal steps. A is two steps after 1, B is three steps after 2.') }],
      felder: [
        wahl(t(r`Welche Zahl gehört zu $A$?`, r`¿Qué número corresponde a $A$?`, r`Which number belongs to $A$?`), [r`$1\frac25$`, r`$1\frac24$`, r`$2\frac15$`], 0, () => [1 + 2 / 5, 1 + 2 / 4, 2 + 1 / 5].findIndex((v) => Math.abs(v - 1.4) < 1e-9), { warum: [null, t('Zähl die Schritte, nicht die Striche dazwischen.', 'Cuenta los pasos, no las rayitas de en medio.', 'Count the steps, not the marks in between.'), t(r`Das liegt rechts von der $2$.`, r`Eso está a la derecha del $2$.`, r`That is to the right of $2$.`)] }),
        zahl(t(r`$B$ ist $2\frac35$. Wie viele Fünftel sind das?`, r`$B$ es $2\frac35$. ¿Cuántos quintos son?`, r`$B$ is $2\frac35$. How many fifths is that?`), 13, () => 2.6 * 5, { fallen: [[5, t(r`Jedes Ganze hat $5$ Fünftel. Du hast nur $2+3$ gerechnet.`, r`Cada entero tiene $5$ quintos. Solo sumaste $2+3$.`, r`Each whole has $5$ fifths. You only added $2+3$.`), () => 2 + 3], [10, t('Das sind die beiden Ganzen. Es kommen noch Fünftel dazu.', 'Esos son los dos enteros. Faltan más quintos.', 'Those are the two wholes. There are some more fifths.'), () => 2 * 5]] }),
        zahl(t(r`$C$ liegt bei $\frac{17}{5}$, also rechts neben dem Bild. Zwischen welcher ganzen Zahl und der nächsten? Schreib die kleinere.`, r`$C$ está en $\frac{17}{5}$, o sea, a la derecha del dibujo. ¿Entre qué número entero y el siguiente? Escribe el menor.`, r`$C$ is at $\frac{17}{5}$, so to the right of the picture. Between which whole number and the next one? Write the smaller one.`), 3, () => Math.floor(17 / 5), { fallen: [[2, t(r`$3\mal5=15$ passt auch noch in $17$.`, r`$3\mal5=15$ todavía cabe en $17$.`, r`$3\mal5=15$ still fits into $17$.`), () => 17 % 5]] }),
      ],
      tipp: t('Ein Schritt ist ein Fünftel.', 'Un paso es un quinto.', 'One step is one fifth.'),
      schritte: [
        s(t(r`Punkt $A$`, r`El punto $A$`, r`Point $A$`), t(r`Ein Ganzes und $2$ Schritte: $1\frac25$.`, r`Un entero y $2$ pasos: $1\frac25$.`, r`One whole and $2$ steps: $1\frac25$.`)),
        s(t(r`Punkt $B$`, r`El punto $B$`, r`Point $B$`), r`$$2\mal5+3=13$$`, r`$$2\frac35=\frac{13}{5}$$`),
        s(t(r`Punkt $C$`, r`El punto $C$`, r`Point $C$`), t(r`$17\geteilt5$ ist $3$, Rest $2$. Also ist es $3\frac25$ und liegt zwischen $3$ und $4$.`, r`$17\geteilt5$ es $3$ y sobran $2$. Entonces es $3\frac25$ y está entre $3$ y $4$.`, r`$17\geteilt5$ is $3$, remainder $2$. So it is $3\frac25$ and lies between $3$ and $4$.`)),
      ] },
    { id: 'kastanien', niveau: 2, punkte: 4, rechner: false,
      titel: t('Kastanien sammeln', 'Juntar castañas', 'Collecting chestnuts'),
      aufgabe: [t(r`Frida hat $56$ Kastanien gesammelt. $\frac27$ davon bekommt der Tierpark. Von den übrigen Kastanien schenkt sie $12$ ihrem Bruder.`, r`Frida juntó $56$ castañas. Lleva $\frac27$ de ellas al parque de animales. De las castañas que le quedan, regala $12$ a su hermano.`, r`Frida has collected $56$ chestnuts. She takes $\frac27$ of them to the animal park. She gives $12$ of the remaining chestnuts to her brother.`)],
      felder: [
        zahl(t('Wie viele Kastanien bekommt der Tierpark?', '¿Cuántas castañas recibe el parque de animales?', 'How many chestnuts does the animal park get?'), 16, () => (56 * 2) / 7, { fallen: [[8, t('Das ist erst ein Siebtel.', 'Eso es solo un séptimo.', 'That is only one seventh.'), () => 56 / 7], [28, t(r`Teile durch den Nenner $7$, nicht durch $2$.`, r`Divide entre el denominador $7$, no entre $2$.`, r`Divide by the denominator $7$, not by $2$.`), () => 56 / 2]] }),
        zahl(t('Wie viele Kastanien hat Frida danach noch, bevor sie ihrem Bruder etwas schenkt?', '¿Cuántas castañas le quedan a Frida antes de regalarle algunas a su hermano?', 'How many chestnuts does Frida have left before she gives any to her brother?'), 40, () => 56 - (56 * 2) / 7, { fallen: [[48, t('Du hast nur ein Siebtel abgezogen. Es sind zwei.', 'Restaste solo un séptimo. Son dos.', 'You only subtracted one seventh. It is two.'), () => 56 - 56 / 7]] }),
        zahl(t('Welchen Anteil der übrigen Kastanien bekommt ihr Bruder? Schreib den Bruch gekürzt.', '¿Qué fracción de las castañas que quedaban recibe su hermano? Escríbela simplificada.', 'What fraction of the remaining chestnuts does her brother get? Write it in its simplest form.'), 3 / 10, () => 12 / 40, { gekuerzt: true, zeige: r`\frac{3}{10}`, tol: 0.0001, fallen: [[3 / 14, t(r`Unten stehen nur die übrigen Kastanien, nicht alle $56$.`, r`Abajo van solo las castañas que quedaban, no las $56$.`, r`Only the remaining chestnuts go at the bottom, not all $56$.`), () => 12 / 56], [3 / 7, t(r`Unten stehen alle $40$ übrigen Kastanien, auch die $12$ für den Bruder.`, r`Abajo van las $40$ castañas que quedaban, también las $12$ del hermano.`, r`All $40$ remaining chestnuts go at the bottom, including the brother's $12$.`), () => 12 / (40 - 12)]] }),
      ],
      tipp: t('Rechne erst aus, wie viele ein Siebtel sind.', 'Calcula primero cuántas son un séptimo.', 'First work out how many one seventh is.'),
      schritte: [
        s(t('Für den Tierpark', 'Para el parque', 'For the animal park'), r`$$56\geteilt7=8\qquad2\mal8=16$$`),
        s(t('Übrig', 'Lo que queda', 'What is left'), r`$$56-16=40$$`),
        s(t('Für den Bruder', 'Para el hermano', 'For her brother'), t(r`$12$ von $40$ Kastanien. Teile beides durch $4$:`, r`$12$ de $40$ castañas. Divide ambos entre $4$:`, r`$12$ out of $40$ chestnuts. Divide both by $4$:`), r`$$\frac{12}{40}=\frac{3}{10}$$`),
      ] },
    { id: 'bruchduell', niveau: 2, punkte: 4, rechner: false,
      titel: t('Das Duell der Brüche', 'El duelo de fracciones', 'The fraction duel'),
      aufgabe: [t('Frida und Malik spielen Karten. Auf jeder Karte steht ein Bruch. Wer den größeren Bruch hat, gewinnt die Runde.', 'Frida y Malik juegan a las cartas. En cada carta hay una fracción. Gana la ronda quien tiene la fracción mayor.', 'Frida and Malik are playing cards. There is a fraction on each card. Whoever has the larger fraction wins the round.'),
        { tabelle: [[t('Runde', 'Ronda', 'Round'), 'Frida', 'Malik'], [r`$1$`, r`$\frac37$`, r`$\frac35$`], [r`$2$`, r`$\frac78$`, r`$\frac56$`], [r`$3$`, r`$\frac{?}{12}$`, r`$\frac23$`]] }],
      felder: [
        wahl(t(r`Welche Karte gewinnt Runde $1$?`, r`¿Qué carta gana la ronda $1$?`, r`Which card wins round $1$?`), [r`$\frac37$`, r`$\frac35$`, t('keine, sie sind gleich', 'ninguna, son iguales', 'neither, they are equal')], 1, () => (3 / 7 > 3 / 5 ? 0 : 3 / 7 < 3 / 5 ? 1 : 2), { warum: [t(r`Teilt man in $7$ Teile, sind die Stücke kleiner als bei $5$ Teilen.`, r`Si se divide en $7$ partes, los trozos son más pequeños que con $5$.`, r`If you split into $7$ parts, the pieces are smaller than with $5$ parts.`), null, t('Es sind gleich viele Stücke, aber nicht gleich große.', 'Hay la misma cantidad de trozos, pero no son del mismo tamaño.', 'There are the same number of pieces, but they are not the same size.')] }),
        wahl(t(r`Schau, was jeweils bis zum Ganzen fehlt. Welche Karte gewinnt Runde $2$?`, r`Mira cuánto le falta a cada una para el entero. ¿Qué carta gana la ronda $2$?`, r`Look at how much is missing from each to make a whole. Which card wins round $2$?`), [r`$\frac78$`, r`$\frac56$`, t('keine, sie sind gleich', 'ninguna, son iguales', 'neither, they are equal')], 0, () => (7 / 8 > 5 / 6 ? 0 : 7 / 8 < 5 / 6 ? 1 : 2), { warum: [null, t(r`Hier fehlt $\frac16$. Das ist mehr als $\frac18$.`, r`Aquí falta $\frac16$. Eso es más que $\frac18$.`, r`Here $\frac16$ is missing. That is more than $\frac18$.`), t('Beiden fehlt ein Stück. Die Stücke sind aber verschieden groß.', 'A las dos les falta un trozo. Pero los trozos son de distinto tamaño.', 'Each is missing one piece. But the pieces are different sizes.')] }),
        zahl(t(r`Frida gewinnt Runde $3$ ganz knapp. Welche Zahl steht mindestens oben auf ihrer Karte?`, r`Frida gana la ronda $3$ por muy poco. ¿Qué número hay como mínimo arriba en su carta?`, r`Frida only just wins round $3$. What is the smallest number that can be at the top of her card?`), 9, () => { let n = 1; while (3 * n <= 2 * 12) n++; return n; }, { fallen: [[8, t(r`$\frac{8}{12}$ ist genau so groß wie $\frac23$. Das ist noch kein Sieg.`, r`$\frac{8}{12}$ es igual a $\frac23$. Eso todavía no es ganar.`, r`$\frac{8}{12}$ is exactly equal to $\frac23$. That is not a win yet.`), () => (2 * 12) / 3], [3, t(r`Dann hätte Frida nur $\frac{3}{12}$. Mach zuerst die Nenner gleich.`, r`Entonces Frida tendría solo $\frac{3}{12}$. Iguala primero los denominadores.`, r`Then Frida would only have $\frac{3}{12}$. Make the denominators the same first.`), () => 2 + 1]] }),
      ],
      tipp: t(r`Für Runde $3$: Schreib $\frac23$ mit dem Nenner $12$.`, r`Para la ronda $3$: escribe $\frac23$ con denominador $12$.`, r`For round $3$: write $\frac23$ with the denominator $12$.`),
      schritte: [
        s(t('Gleicher Zähler', 'Mismo numerador', 'Same numerator'), t(r`Fünftel sind größer als Siebtel. Also ist $\frac35$ mehr als $\frac37$.`, r`Los quintos son más grandes que los séptimos. Por eso $\frac35$ es más que $\frac37$.`, r`Fifths are bigger than sevenths. So $\frac35$ is more than $\frac37$.`)),
        s(t('Was fehlt zum Ganzen?', '¿Cuánto falta para el entero?', 'What is missing to make a whole?'), t(r`Bei $\frac78$ fehlt nur $\frac18$, bei $\frac56$ fehlt $\frac16$. Ein Achtel ist weniger. Also ist $\frac78$ größer.`, r`A $\frac78$ le falta solo $\frac18$; a $\frac56$, $\frac16$. Un octavo es menos. Por eso $\frac78$ es mayor.`, r`$\frac78$ is only missing $\frac18$, $\frac56$ is missing $\frac16$. An eighth is less. So $\frac78$ is larger.`)),
        s(t('Gleicher Nenner', 'Mismo denominador', 'Same denominator'), r`$$\frac23=\frac{8}{12}$$`, t(r`Frida braucht mehr als $8$ Zwölftel, also mindestens $9$.`, r`Frida necesita más de $8$ doceavos, o sea, al menos $9$.`, r`Frida needs more than $8$ twelfths, so at least $9$.`)),
      ] },
    { id: 'regentonne', niveau: 3, punkte: 5, rechner: false,
      titel: t('Die Regentonne', 'El barril de lluvia', 'The rain barrel'),
      aufgabe: [t(r`Am Morgen ist eine Regentonne zu $\frac34$ voll. Selma gießt den Garten und verbraucht $60$ Liter. Danach ist die Tonne nur noch zu $\frac14$ voll.`, r`En la mañana, un barril de lluvia está lleno hasta $\frac34$. Selma riega el jardín y gasta $60$ litros. Después, el barril está lleno solo hasta $\frac14$.`, r`In the morning a rain barrel is $\frac34$ full. Selma waters the garden and uses $60$ litres. After that the barrel is only $\frac14$ full.`),
        { figur: TONNEN, alt: t('Zwei gleiche Tonnen, jede in 4 gleich hohe Abschnitte geteilt. Morgens sind 3 Abschnitte voll, danach nur noch 1.', 'Dos barriles iguales, cada uno dividido en 4 partes de igual altura. En la mañana hay 3 partes llenas; después, solo 1.', 'Two equal barrels, each split into 4 sections of the same height. In the morning 3 sections are full, afterwards only 1.') }],
      felder: [
        zahl(t('Welchen Anteil der Tonne hat Selma verbraucht? Schreib den Bruch gekürzt.', '¿Qué fracción del barril gastó Selma? Escríbela simplificada.', 'What fraction of the barrel did Selma use? Write it in its simplest form.'), 1 / 2, () => 3 / 4 - 1 / 4, { gekuerzt: true, zeige: r`\frac12`, tol: 0.0001, fallen: [[0.75, t('So voll war die Tonne am Morgen. Etwas Wasser ist noch da.', 'Así de lleno estaba en la mañana. Todavía queda agua.', 'That is how full it was in the morning. Some water is still there.'), () => 3 / 4]] }),
        zahl(t('Wie viele Liter passen in die ganze Tonne?', '¿Cuántos litros caben en todo el barril?', 'How many litres does the whole barrel hold?'), 120, () => 60 / (3 / 4 - 1 / 4), { einheit: t('Liter', 'litros', 'litres'), fallen: [[80, t(r`Die $60$ Liter sind nicht $\frac34$ der Tonne, sondern weniger.`, r`Los $60$ litros no son $\frac34$ del barril, sino menos.`, r`The $60$ litres is not $\frac34$ of the barrel but less.`), () => (60 / 3) * 4], [240, t(r`Die $60$ Liter sind zwei Abschnitte, nicht einer.`, r`Los $60$ litros son dos partes, no una.`, r`The $60$ litres is two sections, not one.`), () => 60 * 4]] }),
        zahl(t('Wie viele Liter sind jetzt noch in der Tonne?', '¿Cuántos litros quedan ahora en el barril?', 'How many litres are left in the barrel now?'), 30, () => 120 / 4, { einheit: t('Liter', 'litros', 'litres'), fallen: [[15, t(r`Nimm $\frac14$ der ganzen Tonne, nicht $\frac14$ von $60$.`, r`Toma $\frac14$ de todo el barril, no $\frac14$ de $60$.`, r`Take $\frac14$ of the whole barrel, not $\frac14$ of $60$.`), () => 60 / 4]] }),
      ],
      tipp: t('Um wie viele Abschnitte ist das Wasser gesunken?', '¿Cuántas partes bajó el agua?', 'By how many sections has the water gone down?'),
      schritte: [
        s(t('Verbraucht', 'Lo gastado', 'Used'), t(r`Von $3$ Abschnitten ist $1$ übrig. Es fehlen $2$ von $4$.`, r`De $3$ partes queda $1$. Faltan $2$ de $4$.`, r`Of $3$ sections $1$ is left. $2$ out of $4$ are gone.`), r`$$\frac24=\frac12$$`),
        s(t('Die ganze Tonne', 'Todo el barril', 'The whole barrel'), t(r`Die Hälfte sind $60$ Liter.`, r`La mitad son $60$ litros.`, r`Half of it is $60$ litres.`), r`$$2\mal60=120$$`),
        s(t('Der Rest', 'Lo que queda', 'What is left'), r`$$120\geteilt4=30$$`),
      ] },
  ],
};
