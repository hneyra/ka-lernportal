import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const alle = (a, b, p) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);
/** Teilen als Suche: Womit muss man malnehmen? Der unabhängige Rechenweg */
const teile = (x, d) => alle(0, x, (n) => n * d <= x && (n + 1) * d > x)[0];
const rest = (x, d) => x - teile(x, d) * d;

export default {
  id: 'schriftlich-dividieren', reihe: 50, bereich: 'rechnen', farbe: 'rot', vorher: ['schriftlich-multiplizieren'],
  slug: t('schriftlich-dividieren', 'dividir-por-escrito', 'written-division'),
  titel: t('Schriftlich teilen', 'Dividir por escrito', 'Written division'),
  kurz: t(
    'Große Zahlen Schritt für Schritt teilen, mit Rest umgehen und mit der Malprobe prüfen.',
    'Dividir números grandes paso a paso, manejar el resto y comprobar multiplicando.',
    'Dividing large numbers step by step, dealing with remainders and checking by multiplying.',
  ),
  suche: t(
    'schriftlich dividieren teilen geteilt Rest Probe Umkehraufgabe Einmaleins herunterholen Null im Ergebnis verteilen',
    'dividir división por escrito resto residuo comprobar operación inversa bajar cifra cero en el cociente repartir',
    'divide division written long division remainder check inverse bring down zero in the answer share',
  ),
  merke: [
    { titel: t('Vier Schritte, immer wieder', 'Cuatro pasos, una y otra vez', 'Four steps, again and again'), text: [
      { karo: { geteilt: [745, 5] } },
      t(r`Fang **links** an. **Teilen:** $5$ passt in $7$ einmal. **Malnehmen:** $1\mal5=5$. **Abziehen:** $7-5=2$. **Herunterholen:** Die $4$ kommt neben die $2$. Jetzt geht es mit $24$ weiter.`, r`Empieza por la **izquierda**. **Dividir:** $5$ cabe una vez en $7$. **Multiplicar:** $1\mal5=5$. **Restar:** $7-5=2$. **Bajar:** el $4$ va junto al $2$. Ahora sigues con $24$.`, r`Start on the **left**. **Divide:** $5$ goes into $7$ once. **Multiply:** $1\mal5=5$. **Subtract:** $7-5=2$. **Bring down:** the $4$ goes next to the $2$. Now carry on with $24$.`),
      t('In anderen Ländern stehen die Zahlen an anderen Plätzen. Die vier Schritte sind die gleichen.', 'En otros países los números van en otros lugares. Los cuatro pasos son los mismos.', 'In other countries the numbers go in different places. The four steps are the same.'),
    ] },
    { titel: t('Die erste Ziffer ist zu klein', 'La primera cifra es muy pequeña', 'The first digit is too small'), text: [
      t(r`Bei $312\geteilt6$ passt die $6$ nicht in die $3$. Nimm gleich zwei Ziffern: $31$.`, r`En $312\geteilt6$, el $6$ no cabe en el $3$. Toma dos cifras de una vez: $31$.`, r`In $312\geteilt6$ the $6$ does not go into the $3$. Take two digits straight away: $31$.`),
      { karo: { geteilt: [312, 6] } },
    ] },
    { titel: t('Eine Null im Ergebnis', 'Un cero en el resultado', 'A zero in the answer'), text: [
      { karo: { geteilt: [824, 4] } },
      t(r`Nach der $8$ holst du die $2$ herunter. $4$ passt in $2$ gar nicht, also **nullmal**. Schreib die $0$ ins Ergebnis!`, r`Después del $8$ bajas el $2$. $4$ no cabe en $2$; cabe **cero** veces. ¡Escribe el $0$ en el resultado!`, r`After the $8$ you bring down the $2$. $4$ does not go into $2$ at all, so **zero** times. Write the $0$ in the answer!`),
    ] },
    { titel: t('Rest und Probe', 'Resto y comprobación', 'Remainder and check'), text: [
      t(r`$500\geteilt3$ ist $166$, und $2$ bleiben übrig. Das ist der **Rest**. Bei $3$ oder mehr würde die $3$ noch einmal passen. Zur Probe nimmst du mal und zählst den Rest dazu:`, r`$500\geteilt3$ es $166$ y sobran $2$. Ese es el **resto**. Si fuera $3$ o más, el $3$ cabría otra vez. Para comprobar, multiplica y suma el resto:`, r`$500\geteilt3$ is $166$, and $2$ are left over. That is the **remainder**. If it were $3$ or more, $3$ would go in once more. To check, multiply and add the remainder:`),
      r`$$166\mal3=498$$`, r`$$498+2=500$$`,
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Eine Werkstatt baut Käfer aus Holz. Jeder Käfer bekommt $6$ Beine. Es liegen $846$ Beine bereit. Wie viele Käfer werden das?`, r`Un taller hace escarabajos de madera. Cada escarabajo lleva $6$ patas. Hay $846$ patas listas. ¿Cuántos escarabajos salen?`, r`A workshop makes wooden beetles. Each beetle gets $6$ legs. There are $846$ legs ready. How many beetles is that?`)],
    schritte: [
      s(t('Überschlag', 'Estimación', 'Estimate'), r`$$900\geteilt6=150$$`),
      s(t('Schriftlich teilen', 'Dividir por escrito', 'Divide on paper'), { karo: { geteilt: [846, 6] } }),
      s(t('Probe', 'Comprobación', 'Check'), r`$$141\mal6=846$$`),
    ],
    antwort: t(r`Es werden $141$ Käfer.`, r`Salen $141$ escarabajos.`, r`That makes $141$ beetles.`),
  },
  fehler: [
    { titel: t('Die Null vergessen', 'Olvidar el cero', 'Forgetting the zero'), text: [t(r`$612\geteilt3$ ist $204$, nicht $24$. Für jede Ziffer, die du herunterholst, schreibst du eine Ziffer ins Ergebnis.`, r`$612\geteilt3$ es $204$, no $24$. Por cada cifra que bajas, escribes una cifra en el resultado.`, r`$612\geteilt3$ is $204$, not $24$. For every digit you bring down, you write one digit in the answer.`)] },
    { titel: t('Der Rest ist zu groß', 'El resto es demasiado grande', 'The remainder is too big'), text: [t(r`Beim Teilen durch $4$ gibt es nur die Reste $0$, $1$, $2$ und $3$. Ist dein Rest $5$? Dann passt die $4$ noch einmal hinein.`, r`Al dividir entre $4$ solo hay restos $0$, $1$, $2$ y $3$. ¿Tu resto es $5$? Entonces el $4$ cabe una vez más.`, r`When you divide by $4$, the only remainders are $0$, $1$, $2$ and $3$. Is your remainder $5$? Then $4$ goes in one more time.`)] },
    { titel: t('Rechts angefangen', 'Empezar por la derecha', 'Starting on the right'), text: [t('Plus, minus und mal fangen rechts an. Teilen fängt links an, bei der größten Stelle.', 'La suma, la resta y la multiplicación empiezan por la derecha. La división empieza por la izquierda, en el lugar que más vale.', 'Plus, minus and times start on the right. Division starts on the left, at the largest place.')] },
  ],
  aufgaben: [
    { id: 'im-kopf', niveau: 1, punkte: 3, rechner: false,
      titel: t('Teilen im Kopf', 'Dividir de cabeza', 'Dividing in your head'),
      aufgabe: [t('Das Einmaleins hilft dir.', 'Las tablas te ayudan.', 'Your times tables will help.')],
      felder: [
        zahl(r`$2100\geteilt3=$`, 700, () => teile(2100, 3), { fallen: [[70, t(r`$3\mal70$ ist nur $210$.`, r`$3\mal70$ es solo $210$.`, r`$3\mal70$ is only $210$.`), () => 210 / 3], [7, t('Vergiss die Nullen nicht.', 'No olvides los ceros.', 'Do not forget the zeros.'), () => 21 / 3]] }),
        zahl(r`$28\,000\geteilt7=$`, 4000, () => teile(28000, 7), { fallen: [[400, t(r`$7\mal400$ ist nur $2800$.`, r`$7\mal400$ es solo $2800$.`, r`$7\mal400$ is only $2800$.`), () => 2800 / 7]] }),
        zahl(r`$450\geteilt9=$`, 50, () => teile(450, 9), { fallen: [[5, t(r`$9\mal5$ ist nur $45$.`, r`$9\mal5$ es solo $45$.`, r`$9\mal5$ is only $45$.`), () => 45 / 9], [500, t(r`$9\mal500$ ist schon $4500$.`, r`$9\mal500$ ya es $4500$.`, r`$9\mal500$ is already $4500$.`), () => 4500 / 9]] }),
      ],
      tipp: t(r`Denke bei $2100\geteilt3$ zuerst an $21\geteilt3$.`, r`En $2100\geteilt3$, piensa primero en $21\geteilt3$.`, r`For $2100\geteilt3$, first think of $21\geteilt3$.`),
      schritte: [
        s(t('Hunderter teilen', 'Dividir centenas', 'Dividing hundreds'), r`$$21\geteilt3=7$$`, r`$$2100\geteilt3=700$$`),
        s(t('Tausender teilen', 'Dividir millares', 'Dividing thousands'), r`$$28\geteilt7=4$$`, r`$$28\,000\geteilt7=4000$$`),
        s(t('Zehner teilen', 'Dividir decenas', 'Dividing tens'), r`$$45\geteilt9=5$$`, r`$$450\geteilt9=50$$`),
      ] },
    { id: 'drei-schritte', niveau: 1, punkte: 3, rechner: false,
      titel: t('Ziffer für Ziffer', 'Cifra por cifra', 'Digit by digit'),
      aufgabe: [t(r`Teile $957$ durch $3$. Fang links an.`, r`Divide $957$ entre $3$. Empieza por la izquierda.`, r`Divide $957$ by $3$. Start on the left.`), { karo: { geteilt: [957, 3], offen: true } }],
      felder: [
        zahl(t(r`Wie oft passt die $3$ in die $9$?`, r`¿Cuántas veces cabe el $3$ en el $9$?`, r`How many times does $3$ go into $9$?`), 3, () => teile(9, 3), { fallen: [[6, t(r`Das ist $9-3$. Hier musst du teilen.`, r`Eso es $9-3$. Aquí hay que dividir.`, r`That is $9-3$. Divide here.`), () => 9 - 3]] }),
        zahl(t(r`Als Nächstes teilst du die $5$. Wie viel bleibt dort übrig?`, r`Después divides el $5$. ¿Cuánto sobra ahí?`, r`Next you divide the $5$. How much is left over there?`), 2, () => rest(5, 3), { fallen: [[1, t(r`So oft passt die $3$ hinein. Was bleibt dann übrig?`, r`Eso es cuántas veces cabe el $3$. ¿Cuánto sobra entonces?`, r`That is how many times $3$ goes in. What is left over then?`), () => teile(5, 3)]] }),
        zahl(r`$957\geteilt3=$`, 319, () => teile(957, 3), { fallen: [[312, t(r`Am Ende teilst du $27$, nicht nur die $7$.`, r`Al final divides $27$, no solo el $7$.`, r`At the end you divide $27$, not just the $7$.`), () => 310 + teile(7, 3)], [2871, t('Du hast malgenommen.', 'Multiplicaste.', 'You multiplied.'), () => 957 * 3]] }),
      ],
      tipp: t(r`Was bei der $5$ übrig bleibt, kommt vor die $7$.`, r`Lo que sobra del $5$ va delante del $7$.`, r`What is left over from the $5$ goes in front of the $7$.`),
      schritte: [
        s(t('Die 9', 'El 9', 'The 9'), r`$$9\geteilt3=3$$`),
        s(t('Die 5', 'El 5', 'The 5'), t(r`Die $3$ passt einmal hinein. Es bleibt übrig:`, r`El $3$ cabe una vez. Sobra:`, r`$3$ goes in once. What is left over:`), r`$$5-3=2$$`),
        s(t('Die 27', 'El 27', 'The 27'), r`$$27\geteilt3=9$$`, { karo: { geteilt: [957, 3] } }, r`$$957\geteilt3=319$$`),
      ] },
    { id: 'nullen-im-ergebnis', niveau: 2, punkte: 4, rechner: false,
      titel: t('Achtung, Null!', '¡Atención, un cero!', 'Watch out, zero!'),
      aufgabe: [t('In jedem Ergebnis steckt mindestens eine Null.', 'En cada resultado hay al menos un cero.', 'There is at least one zero in every answer.')],
      felder: [
        zahl(r`$1218\geteilt6=$`, 203, () => teile(1218, 6), { fallen: [[23, t(r`Nach $12$ holst du eine $1$ herunter. Sie ist zu klein für die $6$. Schreib dafür eine $0$.`, r`Después de $12$ bajas un $1$. Es muy pequeño para el $6$. Escribe un $0$ por él.`, r`After $12$ you bring down a $1$. It is too small for the $6$. Write a $0$ for it.`)], [230, t(r`Prüfe: $230\mal6=1380$.`, r`Comprueba: $230\mal6=1380$.`, r`Check: $230\mal6=1380$.`), () => 1380 / 6]] }),
        zahl(r`$3520\geteilt5=$`, 704, () => teile(3520, 5), { fallen: [[74, t(r`Die $2$ ist zu klein für die $5$. Schreib dafür eine $0$.`, r`El $2$ es muy pequeño para el $5$. Escribe un $0$ por él.`, r`The $2$ is too small for the $5$. Write a $0$ for it.`)], [740, t(r`Prüfe: $740\mal5=3700$.`, r`Comprueba: $740\mal5=3700$.`, r`Check: $740\mal5=3700$.`), () => 3700 / 5]] }),
        zahl(r`$8016\geteilt8=$`, 1002, () => teile(8016, 8), { fallen: [[12, t('Es fehlen zwei Nullen.', 'Faltan dos ceros.', 'Two zeros are missing.')], [102, t('Es fehlt noch eine Null.', 'Falta todavía un cero.', 'One zero is still missing.'), () => 816 / 8]] }),
      ],
      tipp: t('Hast du eine Ziffer heruntergeholt? Dann schreib sofort eine Ziffer ins Ergebnis, auch wenn es eine 0 ist.', '¿Bajaste una cifra? Escribe enseguida una cifra en el resultado, aunque sea un 0.', 'Have you brought down a digit? Then write a digit in the answer straight away, even if it is a 0.'),
      schritte: [
        s(t('Eine Null in der Mitte', 'Un cero en el medio', 'A zero in the middle'), { karo: { geteilt: [1218, 6] } }, r`$$1218\geteilt6=203$$`),
        s(t('Noch eine', 'Otra más', 'Another one'), { karo: { geteilt: [3520, 5] } }, r`$$3520\geteilt5=704$$`),
        s(t('Zwei Nullen', 'Dos ceros', 'Two zeros'), t(r`$8000\geteilt8=1000$ und $16\geteilt8=2$. Zusammen:`, r`$8000\geteilt8=1000$ y $16\geteilt8=2$. En total:`, r`$8000\geteilt8=1000$ and $16\geteilt8=2$. Together:`), r`$$8016\geteilt8=1002$$`),
      ] },
    { id: 'gondel', niveau: 2, punkte: 4, rechner: false,
      titel: t('Mit der Gondel auf den Berg', 'En teleférico a la montaña', 'Up the mountain by cable car'),
      aufgabe: [t(r`$200$ Leute wollen auf den Berg. In die Gondel passen $7$ Leute. Sie fährt so lange, bis alle oben sind.`, r`$200$ personas quieren subir a la montaña. En la cabina caben $7$ personas. Viaja hasta que todas estén arriba.`, r`$200$ people want to go up the mountain. The cable car holds $7$ people. It keeps going until everyone is at the top.`)],
      felder: [
        zahl(t('Wie viele Fahrten nach oben sind nötig?', '¿Cuántos viajes de subida hacen falta?', 'How many trips up are needed?'), 29, () => alle(1, 200, (n) => n * 7 >= 200)[0], { fallen: [[28, t(r`$28\mal7=196$. Es stehen noch Leute unten.`, r`$28\mal7=196$. Todavía queda gente abajo.`, r`$28\mal7=196$. There are still people at the bottom.`), () => teile(200, 7)]] }),
        zahl(t('Alle Fahrten sind voll, nur die letzte nicht. Wie viele Leute sitzen in der letzten?', 'Todos los viajes van llenos, menos el último. ¿Cuántas personas van en el último?', 'Every trip is full except the last one. How many people are on the last trip?'), 4, () => rest(200, 7), { fallen: [[3, t('So viele Plätze bleiben leer.', 'Esos son los lugares vacíos.', 'That is how many places stay empty.'), () => 29 * 7 - 200]] }),
        zahl(t(r`Eine größere Gondel hat $9$ Plätze. Wie viele Fahrten braucht sie?`, r`Una cabina más grande tiene $9$ lugares. ¿Cuántos viajes necesita?`, r`A larger cable car has $9$ places. How many trips does it need?`), 23, () => alle(1, 200, (n) => n * 9 >= 200)[0], { fallen: [[22, t(r`$22\mal9=198$. Zwei Leute stehen noch unten.`, r`$22\mal9=198$. Dos personas siguen abajo.`, r`$22\mal9=198$. Two people are still at the bottom.`), () => teile(200, 9)]] }),
      ],
      tipp: t('Bleibt ein Rest, müssen diese Leute auch noch hinauf.', 'Si hay resto, esas personas también tienen que subir.', 'If there is a remainder, those people still have to go up too.'),
      schritte: [
        s(t('Teilen', 'Dividir', 'Divide'), { karo: { geteilt: [200, 7] } }, t(r`$28$ volle Fahrten, und $4$ Leute bleiben übrig.`, r`$28$ viajes llenos y sobran $4$ personas.`, r`$28$ full trips, and $4$ people are left over.`)),
        s(t('Noch eine Fahrt', 'Un viaje más', 'One more trip'), r`$$28+1=29$$`),
        s(t('Die größere Gondel', 'La cabina más grande', 'The larger cable car'), r`$$22\mal9=198$$`, t(r`$2$ Leute fehlen noch. Das macht $23$ Fahrten.`, r`Faltan $2$ personas. Son $23$ viajes.`, r`$2$ people are still missing. That makes $23$ trips.`)),
      ] },
    { id: 'probe', niveau: 2, punkte: 4, rechner: false,
      titel: t('Stimmt das?', '¿Está bien?', 'Is that right?'),
      aufgabe: [t(r`Rechne $1345\geteilt4$. Prüfe danach die Rechnung von Emil.`, r`Calcula $1345\geteilt4$. Después revisa la cuenta de Emil.`, r`Work out $1345\geteilt4$. Then check Emil's calculation.`), { karo: { geteilt: [1345, 4], offen: true } }],
      felder: [
        zahl(t(r`Was kommt bei $1345\geteilt4$ heraus? Schreib es hier ohne den Rest auf.`, r`¿Cuánto da $1345\geteilt4$? Escríbelo aquí sin el resto.`, r`What is $1345\geteilt4$? Write it here without the remainder.`), 336, () => teile(1345, 4), { fallen: [[335, t(r`Dann wäre der Rest $5$. Das ist zu groß.`, r`Entonces el resto sería $5$. Es demasiado grande.`, r`Then the remainder would be $5$. That is too big.`), () => (1345 - 5) / 4]] }),
        zahl(t('Welcher Rest bleibt?', '¿Qué resto queda?', 'What is the remainder?'), 1, () => rest(1345, 4), { fallen: [[5, t(r`Der Rest muss kleiner als $4$ sein.`, r`El resto debe ser menor que $4$.`, r`The remainder must be smaller than $4$.`), () => 1345 - 335 * 4]] }),
        wahl(t(r`Emil sagt: „$2000\geteilt7$ ist $285$, Rest $3$.“ Was stimmt?`, r`Emil dice: «$2000\geteilt7$ es $285$, resto $3$». ¿Qué es correcto?`, r`Emil says: “$2000\geteilt7$ is $285$, remainder $3$.” What is true?`), [t('Alles ist richtig.', 'Todo está bien.', 'Everything is right.'), t(r`Der Rest ist falsch. Er ist $5$.`, r`El resto está mal. Es $5$.`, r`The remainder is wrong. It is $5$.`), t(r`Das Ergebnis $285$ ist falsch.`, r`El resultado $285$ está mal.`, r`The answer $285$ is wrong.`)], 1, () => (teile(2000, 7) !== 285 ? 2 : rest(2000, 7) === 3 ? 0 : rest(2000, 7) === 5 ? 1 : -1), { warum: [t(r`Mach die Probe: $285\mal7=1995$. Was fehlt bis $2000$?`, r`Comprueba: $285\mal7=1995$. ¿Cuánto falta para $2000$?`, r`Do the check: $285\mal7=1995$. What is missing to $2000$?`), null, t(r`$285\mal7=1995$ passt, denn $286\mal7=2002$ ist zu viel.`, r`$285\mal7=1995$ está bien, porque $286\mal7=2002$ es demasiado.`, r`$285\mal7=1995$ fits, because $286\mal7=2002$ is too much.`)] }),
      ],
      tipp: t('Nimm das Ergebnis mal die Zahl, durch die du teilst. Was dann noch fehlt, ist der Rest.', 'Multiplica el resultado por el número entre el que divides. Lo que falta entonces es el resto.', 'Multiply the answer by the number you divide by. What is still missing then is the remainder.'),
      schritte: [
        s(t('Teilen', 'Dividir', 'Divide'), { karo: { geteilt: [1345, 4] } }, t(r`Das Ergebnis ist $336$, der Rest ist $1$.`, r`El resultado es $336$ y el resto es $1$.`, r`The answer is $336$, the remainder is $1$.`)),
        s(t('Probe', 'Comprobación', 'Check'), r`$$336\mal4=1344$$`, r`$$1344+1=1345$$`),
        s(t('Emils Rechnung', 'La cuenta de Emil', 'Emil’s calculation'), r`$$285\mal7=1995$$`, r`$$2000-1995=5$$`, t(r`Der Rest ist $5$, nicht $3$.`, r`El resto es $5$, no $3$.`, r`The remainder is $5$, not $3$.`)),
      ] },
    { id: 'lichterkette', niveau: 3, punkte: 5, rechner: false,
      titel: t('Die bunte Lichterkette', 'La guirnalda de luces', 'The colourful fairy lights'),
      aufgabe: [t('Eine Lichterkette hat immer die gleiche Reihenfolge: rot, gelb, grün, blau. Danach kommt wieder Rot.', 'Una guirnalda de luces repite siempre el mismo orden: rojo, amarillo, verde, azul. Después empieza otra vez con rojo.', 'A string of fairy lights always has the same order: red, yellow, green, blue. Then it starts again with red.')],
      felder: [
        wahl(t(r`Welche Farbe hat das $75$. Licht?`, r`¿De qué color es la luz número $75$?`, r`What colour is light number $75$?`), [t('rot', 'rojo', 'red'), t('gelb', 'amarillo', 'yellow'), t('grün', 'verde', 'green'), t('blau', 'azul', 'blue')], 2, () => (75 - 1) % 4, { warum: [t(r`Rot sind die Lichter $1$, $5$, $9$ und so weiter.`, r`Rojas son las luces $1$, $5$, $9$, etc.`, r`The red lights are $1$, $5$, $9$ and so on.`), t(r`Der Rest ist $3$, nicht $2$.`, r`El resto es $3$, no $2$.`, r`The remainder is $3$, not $2$.`), null, t(r`Blau ist es nur, wenn kein Rest bleibt.`, r`Es azul solo si no queda resto.`, r`It is only blue if there is no remainder.`)] }),
        zahl(t(r`Die Kette hat $150$ Lichter. Wie viele davon sind blau?`, r`La guirnalda tiene $150$ luces. ¿Cuántas son azules?`, r`The string has $150$ lights. How many of them are blue?`), 37, () => alle(1, 150, (n) => n % 4 === 0).length, { fallen: [[38, t('Die letzte Gruppe ist nicht vollständig. Blau fehlt dort.', 'El último grupo no está completo. Ahí falta el azul.', 'The last group is not complete. Blue is missing there.'), () => alle(1, 150, (n) => n % 4 === 1).length]] }),
        zahl(t(r`Die wievielte Lampe ist das $20$. rote Licht?`, r`¿Qué número de luz es la roja número $20$?`, r`Which light in the string is the $20$th red one?`), 77, () => alle(1, 200, (n) => n % 4 === 1)[19], { fallen: [[80, t(r`Das ist das $20$. blaue Licht.`, r`Esa es la azul número $20$.`, r`That is the $20$th blue light.`), () => 20 * 4], [81, t(r`Das ist schon das $21$. rote Licht.`, r`Esa ya es la roja número $21$.`, r`That is already the $21$st red light.`), () => 20 * 4 + 1]] }),
      ],
      tipp: t(r`Immer $4$ Lichter sind eine Gruppe. Der Rest sagt dir, wo du in der Gruppe bist.`, r`Cada $4$ luces forman un grupo. El resto te dice en qué lugar del grupo estás.`, r`Every $4$ lights make a group. The remainder tells you where you are in the group.`),
      schritte: [
        s(t('Das 75. Licht', 'La luz número 75', 'Light number 75'), r`$$18\mal4=72$$`, t(r`Es bleiben $3$ übrig. Das dritte Licht der Gruppe ist grün.`, r`Sobran $3$. La tercera luz del grupo es verde.`, r`$3$ are left over. The third light in the group is green.`)),
        s(t('Blaue Lichter', 'Luces azules', 'Blue lights'), { karo: { geteilt: [150, 4] } }, t(r`Es gibt $37$ volle Gruppen, jede mit einem blauen Licht.`, r`Hay $37$ grupos completos, cada uno con una luz azul.`, r`There are $37$ full groups, each with one blue light.`)),
        s(t('Das 20. rote Licht', 'La roja número 20', 'Red light number 20'), t(r`Davor stehen $19$ volle Gruppen:`, r`Antes hay $19$ grupos completos:`, r`There are $19$ full groups before it:`), r`$$19\mal4=76$$`, r`$$76+1=77$$`),
      ] },
  ],
};
