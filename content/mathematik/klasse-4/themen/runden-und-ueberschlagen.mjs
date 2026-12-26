import { t, r, s, zahl, wahl, lupe } from '../../../helfer.mjs';

const alle = (a, b, p) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);
/** Rundet auf ein Vielfaches der Stelle, die Mitte nach oben */
const runde = (x, stelle) => Math.floor((x + stelle / 2) / stelle) * stelle;
const ab = (x, stelle) => Math.floor(x / stelle) * stelle;

export default {
  id: 'runden-und-ueberschlagen', reihe: 20, bereich: 'zahlen', farbe: 'petrol', vorher: ['zahlen-bis-eine-million'],
  slug: t('runden-und-ueberschlagen', 'redondear-y-estimar', 'rounding-and-estimating'),
  titel: t('Runden und Überschlagen', 'Redondear y estimar', 'Rounding and estimating'),
  kurz: t(
    'Zahlen auf Zehner, Hunderter oder Tausender runden und Ergebnisse schnell im Kopf schätzen.',
    'Redondear a decenas, centenas o millares y estimar resultados rápido y de cabeza.',
    'Rounding to tens, hundreds or thousands, and quickly estimating results in your head.',
  ),
  suche: t(
    'runden aufrunden abrunden Überschlag überschlagen ungefähr schätzen Zehner Hunderter Tausender Zehntausender Rundungsregel',
    'redondear hacia arriba hacia abajo estimar estimación aproximadamente decenas centenas millares regla',
    'round rounding up down estimate estimating roughly about tens hundreds thousands rule',
  ),
  merke: [
    { titel: t('Warum runden?', '¿Por qué redondear?', 'Why round?'), text: [
      t(r`Oft reicht es, eine Zahl **ungefähr** zu kennen. Runde Zahlen kannst du dir leicht merken. Das Zeichen $\approx$ heißt „ungefähr gleich“.`, r`Muchas veces basta con conocer un número **más o menos**. Los números redondos se recuerdan fácil. El signo $\approx$ significa «aproximadamente igual».`, r`Often it is enough to know a number **roughly**. Round numbers are easy to remember. The sign $\approx$ means “about the same as”.`),
      { figur: lupe(6000, 7000, 10, [[6800, '6800']]), alt: t('Zahlenstrahl von 6000 bis 7000 in zehn gleichen Teilen. Die Zahl 6800 liegt nahe bei 7000.', 'Recta numérica de 6000 a 7000 en diez partes iguales. El número 6800 está cerca de 7000.', 'Number line from 6000 to 7000 in ten equal parts. The number 6800 is close to 7000.') },
      t(r`$6800$ liegt näher an $7000$ als an $6000$. Auf Tausender gerundet ist es $7000$.`, r`$6800$ está más cerca de $7000$ que de $6000$. Redondeado a millares es $7000$.`, r`$6800$ is closer to $7000$ than to $6000$. Rounded to thousands it is $7000$.`),
    ] },
    { titel: t('Die Regel', 'La regla', 'The rule'), text: [
      t('Zwei Ziffern sind wichtig: die Ziffer an der Stelle, auf die du rundest, und ihre **rechte Nachbarin**. Die Nachbarin entscheidet.', 'Importan dos cifras: la del lugar que redondeas y su **vecina de la derecha**. La vecina decide.', 'Two digits matter: the one in the place you are rounding and its **neighbour on the right**. The neighbour decides.'),
      { tabelle: [[t('Ziffer daneben', 'Cifra de al lado', 'Digit next to it'), t('Was tun?', '¿Qué hacer?', 'What to do')],
        [t(r`$0$, $1$, $2$, $3$, $4$`, r`$0$, $1$, $2$, $3$, $4$`, r`$0$, $1$, $2$, $3$, $4$`), t('abrunden: Die Stelle bleibt.', 'hacia abajo: el lugar queda igual.', 'round down: the place stays.')],
        [t(r`$5$, $6$, $7$, $8$, $9$`, r`$5$, $6$, $7$, $8$, $9$`, r`$5$, $6$, $7$, $8$, $9$`), t(r`aufrunden: Die Stelle wird um $1$ größer.`, r`hacia arriba: el lugar sube $1$.`, r`round up: the place goes up by $1$.`)]] },
      t('Rechts davon stehen danach nur noch Nullen.', 'A la derecha quedan después solo ceros.', 'After that there are only zeros to the right.'),
    ] },
    { titel: t('Eine Zahl, viele Rundungen', 'Un número, muchos redondeos', 'One number, many ways to round'), text: [
      t(r`So sieht das bei $38\,462$ aus:`, r`Así queda con $38\,462$:`, r`This is what it looks like for $38\,462$:`),
      { tabelle: [[t('auf Zehner', 'a decenas', 'to tens'), r`$38\,460$`], [t('auf Hunderter', 'a centenas', 'to hundreds'), r`$38\,500$`], [t('auf Tausender', 'a millares', 'to thousands'), r`$38\,000$`], [t('auf Zehntausender', 'a decenas de millar', 'to ten thousands'), r`$40\,000$`]] },
    ] },
    { titel: t('Überschlagen', 'Estimar', 'Estimating'), text: [
      t('Runde zuerst, rechne dann im Kopf. So weißt du schnell, wie groß das Ergebnis ungefähr ist.', 'Primero redondea y después calcula de cabeza. Así sabes rápido qué tan grande es el resultado, más o menos.', 'Round first, then calculate in your head. That way you quickly know roughly how big the result is.'),
      t(r`$3120+4890$ ist ungefähr:`, r`$3120+4890$ es más o menos:`, r`$3120+4890$ is roughly:`), r`$$3000+5000=8000$$`,
      t(r`Beim Teilen nimmst du eine Zahl, die gut passt. Für $2512\geteilt6$ rechnest du:`, r`Para dividir, toma un número que combine bien. Para $2512\geteilt6$ calculas:`, r`For dividing, take a number that fits well. For $2512\geteilt6$ you work out:`), r`$$2400\geteilt6=400$$`,
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Kinder bauen eine Seifenkiste. Das Holz kostet $178$ €, die Räder kosten $43$ €, die Farbe kostet $57$ €. Sie haben $300$ € gespart. Reicht das? Überschlage mit Zehnern.`, r`Unos niños construyen un carrito de madera. La madera cuesta $178$ €, las ruedas $43$ € y la pintura $57$ €. Ahorraron $300$ €. ¿Alcanza? Estima con decenas.`, r`Some children are building a soapbox car. The wood costs €$178$, the wheels cost €$43$ and the paint costs €$57$. They have saved €$300$. Is that enough? Estimate with tens.`)],
    schritte: [
      s(t('Auf Zehner runden', 'Redondear a decenas', 'Round to tens'), r`$$178\approx180$$`, r`$$43\approx40$$`, r`$$57\approx60$$`),
      s(t('Zusammenzählen', 'Sumar', 'Add up'), r`$$180+40+60=280$$`),
      s(t('Vergleichen', 'Comparar', 'Compare'), t(r`$280$ € sind weniger als $300$ €.`, r`$280$ € es menos que $300$ €.`, r`€$280$ is less than €$300$.`)),
    ],
    antwort: t(r`Ja, das Geld reicht. Es kostet ungefähr $280$ €.`, r`Sí, el dinero alcanza. Cuesta unos $280$ €.`, r`Yes, the money is enough. It costs about €$280$.`),
  },
  fehler: [
    { titel: t('Einfach abgeschnitten', 'Solo cortar', 'Just cutting off'), text: [t(r`$4790$ auf Tausender ist nicht $4000$. Neben der $4$ steht eine $7$. Du rundest auf: $5000$.`, r`$4790$ redondeado a millares no es $4000$. Al lado del $4$ hay un $7$. Redondeas hacia arriba: $5000$.`, r`$4790$ rounded to thousands is not $4000$. Next to the $4$ there is a $7$. You round up: $5000$.`)] },
    { titel: t('Nullen vergessen', 'Olvidar los ceros', 'Forgetting the zeros'), text: [t(r`$6482$ auf Hunderter ist $6500$, nicht $65$ und nicht $6582$. Die runde Zahl ist ungefähr so groß wie die alte.`, r`$6482$ redondeado a centenas es $6500$, no $65$ ni $6582$. El número redondo es más o menos igual de grande que el de antes.`, r`$6482$ rounded to hundreds is $6500$, not $65$ and not $6582$. The round number is about as big as the old one.`)] },
    { titel: t('Die 9 beim Aufrunden', 'El 9 al redondear hacia arriba', 'The 9 when rounding up'), text: [t(r`$59\,700$ auf Tausender: Aus $59$ Tausendern werden $60$ Tausender. Es ist $60\,000$, nicht $50\,000$.`, r`$59\,700$ a millares: $59$ millares pasan a ser $60$ millares. Es $60\,000$, no $50\,000$.`, r`$59\,700$ to thousands: $59$ thousands become $60$ thousands. It is $60\,000$, not $50\,000$.`)] },
  ],
  aufgaben: [
    { id: 'auf-oder-ab', niveau: 1, punkte: 3, rechner: false,
      titel: t('Auf oder ab?', '¿Arriba o abajo?', 'Up or down?'),
      aufgabe: [t('Runde jede Zahl auf die Stelle, die dabeisteht.', 'Redondea cada número al lugar indicado.', 'Round each number to the place given.')],
      felder: [
        zahl(t(r`$7364$ auf Hunderter`, r`$7364$ a centenas`, r`$7364$ to hundreds`), 7400, () => runde(7364, 100), { fallen: [[7300, t(r`Neben der $3$ steht eine $6$. Du musst aufrunden.`, r`Al lado del $3$ hay un $6$. Debes redondear hacia arriba.`, r`Next to the $3$ there is a $6$. You have to round up.`), () => ab(7364, 100)], [7360, t('Das ist auf Zehner gerundet.', 'Eso está redondeado a decenas.', 'That is rounded to tens.'), () => runde(7364, 10)]] }),
        zahl(t(r`$52\,849$ auf Tausender`, r`$52\,849$ a millares`, r`$52\,849$ to thousands`), 53000, () => runde(52849, 1000), { fallen: [[52000, t(r`Neben der $2$ steht eine $8$. Du musst aufrunden.`, r`Al lado del $2$ hay un $8$. Debes redondear hacia arriba.`, r`Next to the $2$ there is an $8$. You have to round up.`), () => ab(52849, 1000)], [53, t('Vergiss die Nullen nicht.', 'No olvides los ceros.', 'Do not forget the zeros.'), () => runde(52849, 1000) / 1000]] }),
        zahl(t(r`$52\,849$ auf Zehntausender`, r`$52\,849$ a decenas de millar`, r`$52\,849$ to ten thousands`), 50000, () => runde(52849, 10000), { fallen: [[60000, t(r`Neben der $5$ steht eine $2$. Du musst abrunden.`, r`Al lado del $5$ hay un $2$. Debes redondear hacia abajo.`, r`Next to the $5$ there is a $2$. You have to round down.`), () => Math.ceil(52849 / 10000) * 10000]] }),
      ],
      tipp: t('Tippe mit dem Finger auf die Stelle, auf die du rundest. Rutsche dann eine Ziffer nach rechts: Ist sie 5 oder größer?', 'Pon el dedo en el lugar que redondeas. Después pasa una cifra a la derecha: ¿es 5 o más?', 'Put your finger on the place you are rounding. Then slide one digit to the right: is it 5 or more?'),
      schritte: [
        s(t('Auf Hunderter', 'A centenas', 'To hundreds'), t(r`Die Hunderterstelle ist $3$, daneben steht $6$. Aufrunden:`, r`La cifra de las centenas es $3$ y al lado hay $6$. Hacia arriba:`, r`The hundreds digit is $3$, next to it is $6$. Round up:`), r`$$7364\approx7400$$`),
        s(t('Auf Tausender', 'A millares', 'To thousands'), t(r`Die Tausenderstelle ist $2$, daneben steht $8$. Aufrunden:`, r`La cifra de los millares es $2$ y al lado hay $8$. Hacia arriba:`, r`The thousands digit is $2$, next to it is $8$. Round up:`), r`$$52\,849\approx53\,000$$`),
        s(t('Auf Zehntausender', 'A decenas de millar', 'To ten thousands'), t(r`Die Zehntausenderstelle ist $5$, daneben steht $2$. Abrunden:`, r`La cifra de las decenas de millar es $5$ y al lado hay $2$. Hacia abajo:`, r`The ten thousands digit is $5$, next to it is $2$. Round down:`), r`$$52\,849\approx50\,000$$`),
      ] },
    { id: 'pinguine', niveau: 1, punkte: 3, rechner: false,
      titel: t('Wie viele Pinguine sind das?', '¿Cuántos pingüinos son?', 'How many penguins is that?'),
      aufgabe: [t(r`Eine Forscherin hat Pinguine auf Fotos gezählt. Es sind $186\,240$. Im Radio sagt sie: „Es sind rund $190\,000$.“`, r`Una investigadora contó pingüinos en fotos. Son $186\,240$. En la radio dice: «Son unos $190\,000$».`, r`A researcher has counted penguins in photos. There are $186\,240$. On the radio she says: “There are about $190\,000$.”`)],
      felder: [
        wahl(t('Auf welche Stelle hat sie gerundet?', '¿A qué lugar redondeó?', 'Which place did she round to?'), [t('Hunderter', 'centenas', 'hundreds'), t('Tausender', 'millares', 'thousands'), t('Zehntausender', 'decenas de millar', 'ten thousands'), t('Hunderttausender', 'centenas de millar', 'hundred thousands')], 2, () => [100, 1000, 10000, 100000].findIndex((x) => runde(186240, x) === 190000), { warum: [t(r`Das wäre $186\,200$.`, r`Eso sería $186\,200$.`, r`That would be $186\,200$.`), t(r`Das wäre $186\,000$.`, r`Eso sería $186\,000$.`, r`That would be $186\,000$.`), null, t(r`Das wäre $200\,000$.`, r`Eso sería $200\,000$.`, r`That would be $200\,000$.`)] }),
        zahl(t('Runde die Zahl der Pinguine auf Hunderttausender.', 'Redondea el número de pingüinos a centenas de millar.', 'Round the number of penguins to hundred thousands.'), 200000, () => runde(186240, 100000), { fallen: [[100000, t(r`Neben der $1$ steht eine $8$. Du musst aufrunden.`, r`Al lado del $1$ hay un $8$. Debes redondear hacia arriba.`, r`Next to the $1$ there is an $8$. You have to round up.`), () => ab(186240, 100000)]] }),
        zahl(t('Runde sie auf Tausender.', 'Redondéalo a millares.', 'Round it to thousands.'), 186000, () => runde(186240, 1000), { fallen: [[187000, t(r`Neben der $6$ steht eine $2$. Du musst abrunden.`, r`Al lado del $6$ hay un $2$. Debes redondear hacia abajo.`, r`Next to the $6$ there is a $2$. You have to round down.`), () => Math.ceil(186240 / 1000) * 1000], [186200, t('Das ist auf Hunderter gerundet.', 'Eso está redondeado a centenas.', 'That is rounded to hundreds.'), () => runde(186240, 100)]] }),
      ],
      tipp: t(r`Zähle bei $190\,000$ die Stellen, bis die Nullen anfangen.`, r`En $190\,000$, mira en qué lugar empiezan los ceros.`, r`In $190\,000$, look at the place where the zeros start.`),
      schritte: [
        s(t('Im Radio', 'En la radio', 'On the radio'), t(r`Die letzte Ziffer vor den Nullen ist die $9$. Sie steht bei den Zehntausendern.`, r`La última cifra antes de los ceros es el $9$. Está en las decenas de millar.`, r`The last digit before the zeros is the $9$. It is in the ten thousands place.`)),
        s(t('Auf Hunderttausender', 'A centenas de millar', 'To hundred thousands'), t(r`Neben der $1$ steht $8$. Aufrunden:`, r`Al lado del $1$ hay $8$. Hacia arriba:`, r`Next to the $1$ is $8$. Round up:`), r`$$186\,240\approx200\,000$$`),
        s(t('Auf Tausender', 'A millares', 'To thousands'), t(r`Neben der $6$ steht $2$. Abrunden:`, r`Al lado del $6$ hay $2$. Hacia abajo:`, r`Next to the $6$ is $2$. Round down:`), r`$$186\,240\approx186\,000$$`),
      ] },
    { id: 'neunen-kippen', niveau: 2, punkte: 3, rechner: false,
      titel: t('Wenn die Neun umkippt', 'Cuando el nueve cambia', 'When the nine rolls over'),
      aufgabe: [t('Hier wird aus einer 9 beim Aufrunden eine 10. Pass gut auf!', 'Aquí, al redondear hacia arriba, un 9 se convierte en 10. ¡Atención!', 'Here a 9 becomes a 10 when you round up. Watch out!')],
      felder: [
        zahl(t(r`$4962$ auf Hunderter`, r`$4962$ a centenas`, r`$4962$ to hundreds`), 5000, () => runde(4962, 100), { fallen: [[4900, t(r`Neben der $9$ steht eine $6$. Du musst aufrunden.`, r`Al lado del $9$ hay un $6$. Debes redondear hacia arriba.`, r`Next to the $9$ there is a $6$. You have to round up.`), () => ab(4962, 100)], [4000, t(r`Aus $49$ Hundertern werden $50$ Hunderter.`, r`$49$ centenas pasan a ser $50$ centenas.`, r`$49$ hundreds become $50$ hundreds.`), () => ab(4962, 1000)]] }),
        zahl(t(r`$79\,803$ auf Tausender`, r`$79\,803$ a millares`, r`$79\,803$ to thousands`), 80000, () => runde(79803, 1000), { fallen: [[79000, t(r`Neben der $9$ steht eine $8$. Du musst aufrunden.`, r`Al lado del $9$ hay un $8$. Debes redondear hacia arriba.`, r`Next to the $9$ there is an $8$. You have to round up.`), () => ab(79803, 1000)], [70000, t(r`Aus $79$ Tausendern werden $80$ Tausender.`, r`$79$ millares pasan a ser $80$ millares.`, r`$79$ thousands become $80$ thousands.`), () => ab(79803, 10000)]] }),
        zahl(t(r`$299\,950$ auf Hunderter`, r`$299\,950$ a centenas`, r`$299\,950$ to hundreds`), 300000, () => runde(299950, 100), { fallen: [[299900, t(r`Bei $5$ rundest du auf.`, r`Con $5$ redondeas hacia arriba.`, r`With $5$ you round up.`), () => ab(299950, 100)], [299000, t(r`Aus $2999$ Hundertern werden $3000$ Hunderter.`, r`$2999$ centenas pasan a ser $3000$ centenas.`, r`$2999$ hundreds become $3000$ hundreds.`), () => ab(299950, 1000)]] }),
      ],
      tipp: t(r`Lies $4962$ als $49$ Hunderter und $62$. Was kommt nach $49$?`, r`Lee $4962$ como $49$ centenas y $62$. ¿Qué viene después de $49$?`, r`Read $4962$ as $49$ hundreds and $62$. What comes after $49$?`),
      schritte: [
        s(t('Hunderter', 'Centenas', 'Hundreds'), t(r`Aufrunden. Aus $49$ Hundertern werden $50$ Hunderter:`, r`Hacia arriba. $49$ centenas pasan a ser $50$ centenas:`, r`Round up. $49$ hundreds become $50$ hundreds:`), r`$$4962\approx5000$$`),
        s(t('Tausender', 'Millares', 'Thousands'), t(r`Aufrunden. Aus $79$ Tausendern werden $80$ Tausender:`, r`Hacia arriba. $79$ millares pasan a ser $80$ millares:`, r`Round up. $79$ thousands become $80$ thousands:`), r`$$79\,803\approx80\,000$$`),
        s(t('Viele Neunen', 'Muchos nueves', 'Lots of nines'), t(r`Neben der letzten $9$ steht $5$. Aufrunden, und alle Neunen kippen um:`, r`Al lado del último $9$ hay $5$. Hacia arriba, y cambian todos los nueves:`, r`Next to the last $9$ is $5$. Round up, and all the nines roll over:`), r`$$299\,950\approx300\,000$$`),
      ] },
    { id: 'schnell-geschaetzt', niveau: 2, punkte: 4, rechner: false,
      titel: t('Schnell geschätzt', 'Estimación rápida', 'A quick estimate'),
      aufgabe: [t('Rechne nicht genau. Überschlage nur im Kopf.', 'No calcules exacto. Solo estima de cabeza.', 'Do not calculate exactly. Just estimate in your head.')],
      felder: [
        zahl(t(r`$4130+2890$: Runde beide Zahlen auf Tausender.`, r`$4130+2890$: redondea los dos números a millares.`, r`$4130+2890$: round both numbers to thousands.`), 7000, () => runde(4130, 1000) + runde(2890, 1000), { fallen: [[6000, t(r`$2890$ liegt nahe bei $3000$.`, r`$2890$ está cerca de $3000$.`, r`$2890$ is close to $3000$.`), () => ab(4130, 1000) + ab(2890, 1000)], [7020, t('Das ist genau gerechnet. Gesucht ist der Überschlag.', 'Ese es el resultado exacto. Se pide la estimación.', 'That is the exact result. You need the estimate.'), () => 4130 + 2890]] }),
        zahl(t(r`$8940-3170$: Runde beide Zahlen auf Tausender.`, r`$8940-3170$: redondea los dos números a millares.`, r`$8940-3170$: round both numbers to thousands.`), 6000, () => runde(8940, 1000) - runde(3170, 1000), { fallen: [[5000, t(r`$8940$ liegt nahe bei $9000$.`, r`$8940$ está cerca de $9000$.`, r`$8940$ is close to $9000$.`), () => ab(8940, 1000) - ab(3170, 1000)], [5770, t('Das ist genau gerechnet. Gesucht ist der Überschlag.', 'Ese es el resultado exacto. Se pide la estimación.', 'That is the exact result. You need the estimate.'), () => 8940 - 3170]] }),
        zahl(t(r`$6\mal712$: Runde $712$ auf Hunderter.`, r`$6\mal712$: redondea $712$ a centenas.`, r`$6\mal712$: round $712$ to hundreds.`), 4200, () => 6 * runde(712, 100), { fallen: [[420, t('Hier fehlt eine Null.', 'Aquí falta un cero.', 'A zero is missing here.'), () => 6 * 70], [4272, t('Das ist genau gerechnet. Gesucht ist der Überschlag.', 'Ese es el resultado exacto. Se pide la estimación.', 'That is the exact result. You need the estimate.'), () => 6 * 712]] }),
        zahl(t(r`$3468\geteilt5$: Rechne mit $3500$ statt mit $3468$.`, r`$3468\geteilt5$: calcula con $3500$ en lugar de $3468$.`, r`$3468\geteilt5$: use $3500$ instead of $3468$.`), 700, () => alle(1, 3500, (x) => 5 * x === 3500)[0], { fallen: [[70, t(r`$5\mal70$ ist nur $350$.`, r`$5\mal70$ es solo $350$.`, r`$5\mal70$ is only $350$.`), () => 350 / 5]] }),
      ],
      tipp: t(r`$6\mal700$: Rechne $6\mal7$ und hänge zwei Nullen an.`, r`$6\mal700$: calcula $6\mal7$ y agrega dos ceros.`, r`$6\mal700$: work out $6\mal7$ and add two zeros.`),
      schritte: [
        s(t('Plus', 'Suma', 'Plus'), r`$$4000+3000=7000$$`),
        s(t('Minus', 'Resta', 'Minus'), r`$$9000-3000=6000$$`),
        s(t('Mal', 'Multiplicación', 'Times'), r`$$6\mal700=4200$$`),
        s(t('Geteilt', 'División', 'Divide'), t(r`$35\geteilt5=7$, also:`, r`$35\geteilt5=7$; entonces:`, r`$35\geteilt5=7$, so:`), r`$$3500\geteilt5=700$$`),
      ] },
    { id: 'sicher-falsch', niveau: 2, punkte: 3, rechner: false,
      titel: t('Eine Rechnung ist sicher falsch', 'Una cuenta está mal, seguro', 'One calculation is definitely wrong'),
      aufgabe: [t('Vier Kinder haben gerechnet. Drei Ergebnisse stimmen. Ein Überschlag verrät dir das falsche.', 'Cuatro niños calcularon. Tres resultados están bien. Una estimación te muestra cuál está mal.', 'Four children have done calculations. Three results are right. An estimate shows you the wrong one.'),
        { tabelle: [['Ida', r`$3940+5071=9011$`], ['Milo', r`$7114-3902=3212$`], ['Suri', r`$3\mal2985=8955$`], ['Theo', t(r`$6312\geteilt8$ ist $79$.`, r`$6312\geteilt8$ es $79$.`, r`$6312\geteilt8$ is $79$.`)]] }],
      felder: [
        wahl(t('Wer hat sich verrechnet?', '¿Quién se equivocó?', 'Who made a mistake?'), ['Ida', 'Milo', 'Suri', 'Theo'], 3, () => [3940 + 5071 === 9011, 7114 - 3902 === 3212, 3 * 2985 === 8955, 6312 / 8 === 79].indexOf(false), { warum: [t(r`$4000+5000=9000$. Das passt.`, r`$4000+5000=9000$. Concuerda.`, r`$4000+5000=9000$. That fits.`), t(r`$7000-4000=3000$. Das passt.`, r`$7000-4000=3000$. Concuerda.`, r`$7000-4000=3000$. That fits.`), t(r`$3\mal3000=9000$. Das passt.`, r`$3\mal3000=9000$. Concuerda.`, r`$3\mal3000=9000$. That fits.`), null] }),
        zahl(t(r`Überschlage die falsche Rechnung mit $6400$ statt $6312$. Was kommt heraus?`, r`Estima la cuenta equivocada con $6400$ en lugar de $6312$. ¿Cuánto da?`, r`Estimate the wrong calculation with $6400$ instead of $6312$. What do you get?`), 800, () => alle(1, 6400, (x) => 8 * x === 6400)[0], { fallen: [[80, t(r`$8\mal80$ ist nur $640$.`, r`$8\mal80$ es solo $640$.`, r`$8\mal80$ is only $640$.`), () => 640 / 8]] }),
      ],
      tipp: t('Runde in jeder Rechnung so, dass du sie im Kopf schaffst. Vergleiche dann.', 'En cada cuenta, redondea para poder hacerla de cabeza. Después compara.', 'In each calculation, round so that you can do it in your head. Then compare.'),
      schritte: [
        s(t('Ida, Milo und Suri', 'Ida, Milo y Suri', 'Ida, Milo and Suri'), r`$$4000+5000=9000$$`, r`$$7000-4000=3000$$`, r`$$3\mal3000=9000$$`, t('Alle drei Ergebnisse liegen in der Nähe.', 'Los tres resultados están cerca.', 'All three results are close.')),
        s(t('Theo', 'Theo', 'Theo'), r`$$6400\geteilt8=800$$`, t(r`Theo hat $79$. Das ist viel zu klein. Er hat eine Stelle vergessen.`, r`Theo tiene $79$. Es demasiado pequeño. Olvidó una cifra.`, r`Theo has $79$. That is far too small. He forgot a digit.`)),
      ] },
    { id: 'heimliche-zahl', niveau: 3, punkte: 4, rechner: false,
      titel: t('Die heimliche Zahl', 'El número secreto', 'The secret number'),
      aufgabe: [t(r`Noor denkt an eine Zahl. Sie rundet sie auf Zehner und erhält $650$.`, r`Noor piensa en un número. Lo redondea a decenas y obtiene $650$.`, r`Noor thinks of a number. She rounds it to tens and gets $650$.`)],
      felder: [
        zahl(t('Welche ist die kleinste Zahl, die es sein kann?', '¿Cuál es el número más pequeño que puede ser?', 'What is the smallest number it could be?'), 645, () => alle(1, 999, (x) => runde(x, 10) === 650)[0], { fallen: [[646, t(r`Bei $5$ wird schon aufgerundet.`, r`Con $5$ ya se redondea hacia arriba.`, r`You already round up with $5$.`)], [650, t('Auch kleinere Zahlen werden aufgerundet.', 'También se redondean hacia arriba números menores.', 'Smaller numbers are rounded up too.')], [644, t(r`$644$ wird abgerundet zu $640$.`, r`$644$ se redondea hacia abajo a $640$.`, r`$644$ is rounded down to $640$.`)]] }),
        zahl(t('Wie viele verschiedene Zahlen können es sein?', '¿Cuántos números distintos son posibles?', 'How many different numbers are possible?'), 10, () => alle(1, 999, (x) => runde(x, 10) === 650).length, { fallen: [[9, t(r`Von $645$ bis $654$: Zähle beide Enden mit.`, r`De $645$ a $654$: cuenta también los dos extremos.`, r`From $645$ to $654$: count both ends as well.`), () => 654 - 645]] }),
        zahl(t('Noor sagt: „Meine Zahl hat vorne und hinten die gleiche Ziffer.“ Wie heißt sie?', 'Noor dice: «Mi número tiene la misma cifra al principio y al final». ¿Cuál es?', 'Noor says: “My number has the same digit at the front and at the back.” What is it?'), 646, () => alle(100, 999, (x) => runde(x, 10) === 650 && Math.floor(x / 100) === x % 10)[0], { fallen: [[656, t(r`$656$ wird aufgerundet zu $660$.`, r`$656$ se redondea hacia arriba a $660$.`, r`$656$ is rounded up to $660$.`)], [666, t(r`$666$ wird aufgerundet zu $670$.`, r`$666$ se redondea hacia arriba a $670$.`, r`$666$ is rounded up to $670$.`)]] }),
      ],
      tipp: t(r`Probiere Zahlen kurz vor $650$: $649$, $648$, $647$ … Bei welcher klappt es nicht mehr?`, r`Prueba números justo antes de $650$: $649$, $648$, $647$… ¿Con cuál ya no funciona?`, r`Try numbers just before $650$: $649$, $648$, $647$ … Which one no longer works?`),
      schritte: [
        s(t('Die kleinste Zahl', 'El más pequeño', 'The smallest number'), t(r`$645$ endet auf $5$ und wird aufgerundet. $644$ wird abgerundet. Also ist es $645$.`, r`$645$ termina en $5$ y se redondea hacia arriba. $644$ se redondea hacia abajo. Entonces es $645$.`, r`$645$ ends in $5$ and is rounded up. $644$ is rounded down. So it is $645$.`)),
        s(t('Alle Zahlen', 'Todos los números', 'All the numbers'), t(r`Es sind $645$, $646$, $647$, $648$, $649$ und $650$, $651$, $652$, $653$, $654$. Das sind $10$ Zahlen.`, r`Son $645$, $646$, $647$, $648$, $649$ y $650$, $651$, $652$, $653$, $654$. Son $10$ números.`, r`They are $645$, $646$, $647$, $648$, $649$ and $650$, $651$, $652$, $653$, $654$. That is $10$ numbers.`)),
        s(t('Noors Zahl', 'El número de Noor', 'Noor’s number'), t(r`Vorne steht immer eine $6$. Nur $646$ hat auch hinten eine $6$.`, r`Al principio siempre hay un $6$. Solo $646$ termina también en $6$.`, r`There is always a $6$ at the front. Only $646$ also has a $6$ at the back.`)),
      ] },
  ],
};
