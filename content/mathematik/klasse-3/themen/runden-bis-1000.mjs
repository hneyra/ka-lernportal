import { t, r, s, zahl, wahl, lupe } from '../../../helfer.mjs';

const alle = (a, b, p) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);
/** Rundet auf ein Vielfaches der Stelle, die Mitte nach oben */
const runde = (x, stelle) => Math.floor((x + stelle / 2) / stelle) * stelle;
const ab = (x, stelle) => Math.floor(x / stelle) * stelle, auf = (x, stelle) => Math.ceil(x / stelle) * stelle;

export default {
  id: 'runden-bis-1000', reihe: 20, bereich: 'zahlen', farbe: 'petrol', vorher: ['zahlen-bis-1000'],
  slug: t('runden-bis-1000', 'redondear-hasta-1000', 'rounding-to-1000'),
  titel: t('Runden und Schätzen bis 1000', 'Redondear y estimar hasta 1000', 'Rounding and estimating to 1000'),
  kurz: t(
    'Auf Zehner und Hunderter runden und mit einem Überschlag prüfen, ob ein Ergebnis passt.',
    'Redondear a decenas y centenas y revisar con una estimación si un resultado tiene sentido.',
    'Rounding to tens and hundreds, and using an estimate to check whether a result makes sense.',
  ),
  suche: t(
    'runden aufrunden abrunden auf Zehner auf Hunderter Überschlag überschlagen ungefähr rund schätzen Rundungsregel',
    'redondear hacia arriba hacia abajo decenas centenas estimar estimación aproximadamente más o menos regla',
    'round rounding up down nearest ten nearest hundred estimate estimating roughly about rule',
  ),
  merke: [
    { titel: t('Runden heißt: zum nächsten Zehner', 'Redondear es ir a la decena más cercana', 'Rounding means going to the nearest ten'), text: [
      { figur: lupe(470, 480, 10, [[473, '473']]), alt: t('Zahlenstrahl von 470 bis 480 in Einerschritten. Die Zahl 473 liegt näher an 470.', 'Recta numérica de 470 a 480 de uno en uno. El número 473 está más cerca de 470.', 'Number line from 470 to 480 in steps of one. The number 473 is closer to 470.') },
      t(r`$473$ liegt näher an $470$ als an $480$. Also rundest du auf $470$ ab. Das Zeichen $\approx$ heißt „ungefähr gleich“.`, r`$473$ está más cerca de $470$ que de $480$. Entonces redondeas hacia abajo, a $470$. El signo $\approx$ significa «aproximadamente igual».`, r`$473$ is closer to $470$ than to $480$. So you round down to $470$. The sign $\approx$ means “about the same as”.`),
      r`$$473\approx470$$`,
    ] },
    { titel: t('Welche Ziffer entscheidet?', '¿Qué cifra decide?', 'Which digit decides?'), text: [
      t('Auf **Zehner** runden: Schau auf die Einer.', 'Redondear a **decenas**: mira las unidades.', 'Rounding to **tens**: look at the ones.'),
      t('Auf **Hunderter** runden: Schau auf die Zehner.', 'Redondear a **centenas**: mira las decenas.', 'Rounding to **hundreds**: look at the tens.'),
      { tabelle: [[t('Ziffer', 'Cifra', 'Digit'), t('So rundest du', 'Así redondeas', 'How you round')],
        [r`$0,\ 1,\ 2,\ 3,\ 4$`, t('ab', 'hacia abajo', 'down')], [r`$5,\ 6,\ 7,\ 8,\ 9$`, t('auf', 'hacia arriba', 'up')]] },
    ] },
    { titel: t('Eine Zahl, zwei Rundungen', 'Un número, dos redondeos', 'One number, two ways to round'), text: [
      t(r`Auf Zehner: Bei $547$ stehen $7$ Einer. Du rundest auf.`, r`A decenas: $547$ tiene $7$ unidades. Redondeas hacia arriba.`, r`To tens: $547$ has $7$ ones. You round up.`), r`$$547\approx550$$`,
      t(r`Auf Hunderter: Bei $547$ stehen $4$ Zehner. Du rundest ab.`, r`A centenas: $547$ tiene $4$ decenas. Redondeas hacia abajo.`, r`To hundreds: $547$ has $4$ tens. You round down.`), r`$$547\approx500$$`,
    ] },
    { titel: t('Der Überschlag', 'La estimación', 'The estimate'), text: [
      t(r`Runde zuerst. Rechne dann im Kopf. Für $312+489$ rechnest du:`, r`Primero redondea. Después calcula de cabeza. Para $312+489$ calculas:`, r`Round first. Then work it out in your head. For $312+489$ you do:`),
      r`$$300+500=800$$`,
      t(r`Das genaue Ergebnis liegt in der Nähe von $800$.`, r`El resultado exacto está cerca de $800$.`, r`The exact result is close to $800$.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Eine Fähre hat $600$ Plätze. Am Hafen warten $218$ Erwachsene und $294$ Kinder. Passen alle auf die Fähre? Überschlage mit Hundertern.`, r`Un ferry tiene $600$ lugares. En el puerto esperan $218$ adultos y $294$ niños. ¿Caben todos en el ferry? Estima con centenas.`, r`A ferry has $600$ places. $218$ adults and $294$ children are waiting at the harbour. Do they all fit on the ferry? Estimate with hundreds.`)],
    schritte: [
      s(t('Auf Hunderter runden', 'Redondear a centenas', 'Round to hundreds'), r`$$218\approx200$$`, r`$$294\approx300$$`),
      s(t('Zusammenzählen', 'Sumar', 'Add up'), r`$$200+300=500$$`),
      s(t('Vergleichen', 'Comparar', 'Compare'), t(r`$500$ ist viel weniger als $600$.`, r`$500$ es mucho menos que $600$.`, r`$500$ is a lot less than $600$.`)),
    ],
    antwort: t(r`Ja, alle passen auf die Fähre. Es sind ungefähr $500$ Leute.`, r`Sí, todos caben en el ferry. Son unas $500$ personas.`, r`Yes, they all fit on the ferry. There are about $500$ people.`),
  },
  fehler: [
    { titel: t('Einfach abgeschnitten', 'Solo cortar', 'Just cutting off'), text: [t(r`$368$ auf Zehner ist nicht $360$. Es sind $8$ Einer. Du rundest auf: $370$.`, r`$368$ a decenas no es $360$. Hay $8$ unidades. Redondeas hacia arriba: $370$.`, r`$368$ to tens is not $360$. There are $8$ ones. You round up: $370$.`)] },
    { titel: t('Zweimal gerundet', 'Redondear dos veces', 'Rounding twice'), text: [t(r`$846$ auf Hunderter ist $800$. Runde nicht erst auf $850$ und dann auf $900$. Schau immer auf die Zahl vom Anfang.`, r`$846$ a centenas es $800$. No redondees primero a $850$ y después a $900$. Mira siempre el número del principio.`, r`$846$ to hundreds is $800$. Do not round to $850$ first and then to $900$. Always look at the number you started with.`)] },
    { titel: t('Die 5 vergessen', 'Olvidar el 5', 'Forgetting about 5'), text: [t(r`Bei $5$ rundest du immer auf. $235$ auf Zehner ist $240$.`, r`Con $5$ siempre redondeas hacia arriba. $235$ a decenas es $240$.`, r`With $5$ you always round up. $235$ to tens is $240$.`)] },
  ],
  aufgaben: [
    { id: 'zum-zehner', niveau: 1, punkte: 3, rechner: false,
      titel: t('Zum nächsten Zehner', 'A la decena más cercana', 'To the nearest ten'),
      aufgabe: [t('Runde auf Zehner. Der Zahlenstrahl hilft dir bei der ersten Zahl.', 'Redondea a decenas. La recta te ayuda con el primer número.', 'Round to tens. The number line helps you with the first number.'), { figur: lupe(710, 720, 10, [[717, '717']]), alt: t('Zahlenstrahl von 710 bis 720 in Einerschritten. Die Zahl 717 ist markiert.', 'Recta numérica de 710 a 720 de uno en uno. Está marcado el número 717.', 'Number line from 710 to 720 in steps of one. The number 717 is marked.') }],
      felder: [
        zahl(r`$717\approx$`, 720, () => runde(717, 10), { fallen: [[710, t(r`Bis $720$ sind es nur $3$. Das ist näher.`, r`Hasta $720$ hay solo $3$. Está más cerca.`, r`It is only $3$ to $720$. That is closer.`), () => ab(717, 10)], [700, t('Das ist auf Hunderter gerundet.', 'Eso está redondeado a centenas.', 'That is rounded to hundreds.'), () => runde(717, 100)]] }),
        zahl(r`$342\approx$`, 340, () => runde(342, 10), { fallen: [[350, t(r`Es sind nur $2$ Einer. Du rundest ab.`, r`Hay solo $2$ unidades. Redondeas hacia abajo.`, r`There are only $2$ ones. You round down.`), () => auf(342, 10)], [300, t('Das ist auf Hunderter gerundet.', 'Eso está redondeado a centenas.', 'That is rounded to hundreds.'), () => runde(342, 100)]] }),
        zahl(r`$585\approx$`, 590, () => runde(585, 10), { fallen: [[580, t(r`Bei $5$ rundest du auf.`, r`Con $5$ redondeas hacia arriba.`, r`With $5$ you round up.`), () => ab(585, 10)], [600, t('Das ist auf Hunderter gerundet.', 'Eso está redondeado a centenas.', 'That is rounded to hundreds.'), () => runde(585, 100)]] }),
      ],
      tipp: t('Schau auf die letzte Ziffer. Ist sie 5 oder größer? Dann rundest du auf.', 'Mira la última cifra. ¿Es 5 o más? Entonces redondeas hacia arriba.', 'Look at the last digit. Is it 5 or more? Then you round up.'),
      schritte: [
        s(t('Sieben Einer: auf', 'Siete unidades: hacia arriba', 'Seven ones: up'), r`$$717\approx720$$`),
        s(t('Zwei Einer: ab', 'Dos unidades: hacia abajo', 'Two ones: down'), r`$$342\approx340$$`),
        s(t('Fünf Einer: auf', 'Cinco unidades: hacia arriba', 'Five ones: up'), r`$$585\approx590$$`),
      ] },
    { id: 'zum-hunderter', niveau: 1, punkte: 3, rechner: false,
      titel: t('Zum nächsten Hunderter', 'A la centena más cercana', 'To the nearest hundred'),
      aufgabe: [t('Runde jetzt auf Hunderter. Schau dafür auf die Zehner.', 'Ahora redondea a centenas. Para eso, mira las decenas.', 'Now round to hundreds. Look at the tens for this.'), { figur: lupe(600, 700, 10, [[638, '638']]), alt: t('Zahlenstrahl von 600 bis 700 in Zehnerschritten. Die Zahl 638 ist markiert.', 'Recta numérica de 600 a 700 de diez en diez. Está marcado el número 638.', 'Number line from 600 to 700 in steps of ten. The number 638 is marked.') }],
      felder: [
        zahl(r`$638\approx$`, 600, () => runde(638, 100), { fallen: [[640, t('Das ist auf Zehner gerundet.', 'Eso está redondeado a decenas.', 'That is rounded to tens.'), () => runde(638, 10)], [700, t(r`Es sind nur $3$ Zehner. Die $8$ Einer entscheiden hier nicht.`, r`Hay solo $3$ decenas. Las $8$ unidades no deciden aquí.`, r`There are only $3$ tens. The $8$ ones do not decide here.`), () => auf(638, 100)]] }),
        zahl(r`$274\approx$`, 300, () => runde(274, 100), { fallen: [[200, t(r`Es sind $7$ Zehner. Du rundest auf.`, r`Hay $7$ decenas. Redondeas hacia arriba.`, r`There are $7$ tens. You round up.`), () => ab(274, 100)], [270, t('Das ist auf Zehner gerundet.', 'Eso está redondeado a decenas.', 'That is rounded to tens.'), () => runde(274, 10)]] }),
        zahl(r`$957\approx$`, 1000, () => runde(957, 100), { fallen: [[900, t(r`Es sind $5$ Zehner. Du rundest auf.`, r`Hay $5$ decenas. Redondeas hacia arriba.`, r`There are $5$ tens. You round up.`), () => ab(957, 100)], [960, t('Das ist auf Zehner gerundet.', 'Eso está redondeado a decenas.', 'That is rounded to tens.'), () => runde(957, 10)], [100, t(r`Nach $9$ Hundertern kommen $10$ Hunderter. Das ist mehr als $100$.`, r`Después de $9$ centenas vienen $10$ centenas. Eso es más que $100$.`, r`After $9$ hundreds come $10$ hundreds. That is more than $100$.`)]] }),
      ],
      tipp: t('Beim Runden auf Hunderter zählt nur die mittlere Ziffer.', 'Al redondear a centenas solo cuenta la cifra del medio.', 'When you round to hundreds, only the middle digit counts.'),
      schritte: [
        s(t('Drei Zehner: ab', 'Tres decenas: hacia abajo', 'Three tens: down'), r`$$638\approx600$$`),
        s(t('Sieben Zehner: auf', 'Siete decenas: hacia arriba', 'Seven tens: up'), r`$$274\approx300$$`),
        s(t('Fünf Zehner: auf', 'Cinco decenas: hacia arriba', 'Five tens: up'), t(r`Aus $9$ Hundertern werden $10$ Hunderter:`, r`$9$ centenas pasan a ser $10$ centenas:`, r`$9$ hundreds become $10$ hundreds:`), r`$$957\approx1000$$`),
      ] },
    { id: 'fledermaeuse', niveau: 2, punkte: 4, rechner: false,
      titel: t('Das Schild an der Höhle', 'El letrero de la cueva', 'The sign at the cave'),
      aufgabe: [t(r`An einer Höhle steht: „Hier schlafen rund $400$ Fledermäuse.“ Die genaue Zahl wurde auf Hunderter gerundet.`, r`En una cueva dice: «Aquí duermen unos $400$ murciélagos». El número exacto se redondeó a centenas.`, r`A sign at a cave says: “About $400$ bats sleep here.” The exact number was rounded to hundreds.`)],
      felder: [
        wahl(t('Welche dieser Zahlen kann die genaue Zahl sein?', '¿Cuál de estos números puede ser el exacto?', 'Which of these numbers can be the exact number?'), ['$339$', '$367$', '$452$', '$476$'], 1, () => [339, 367, 452, 476].findIndex((x) => runde(x, 100) === 400), { warum: [t(r`Das sind nur $3$ Zehner. Gerundet ist es $300$.`, r`Hay solo $3$ decenas. Redondeado es $300$.`, r`That has only $3$ tens. Rounded it is $300$.`), null, t(r`Das sind $5$ Zehner. Gerundet ist es $500$.`, r`Hay $5$ decenas. Redondeado es $500$.`, r`That has $5$ tens. Rounded it is $500$.`), t(r`Das sind $7$ Zehner. Gerundet ist es $500$.`, r`Hay $7$ decenas. Redondeado es $500$.`, r`That has $7$ tens. Rounded it is $500$.`)] }),
        zahl(t(r`Ein Jahr später sind es genau $449$ Fledermäuse. Runde auf Zehner.`, r`Un año después hay exactamente $449$ murciélagos. Redondea a decenas.`, r`A year later there are exactly $449$ bats. Round to tens.`), 450, () => runde(449, 10), { fallen: [[440, t(r`Es sind $9$ Einer. Du rundest auf.`, r`Hay $9$ unidades. Redondeas hacia arriba.`, r`There are $9$ ones. You round up.`), () => ab(449, 10)], [400, t('Das ist auf Hunderter gerundet.', 'Eso está redondeado a centenas.', 'That is rounded to hundreds.'), () => runde(449, 100)]] }),
        zahl(t(r`Runde die $449$ auf Hunderter.`, r`Redondea $449$ a centenas.`, r`Round $449$ to hundreds.`), 400, () => runde(449, 100), { fallen: [[500, t(r`Du hast zweimal gerundet. Schau auf $449$, nicht auf $450$.`, r`Redondeaste dos veces. Mira $449$, no $450$.`, r`You rounded twice. Look at $449$, not at $450$.`), () => runde(runde(449, 10), 100)], [450, t('Das ist auf Zehner gerundet.', 'Eso está redondeado a decenas.', 'That is rounded to tens.'), () => runde(449, 10)]] }),
      ],
      tipp: t('Auf Hunderter: Nur die Zehner entscheiden.', 'A centenas: solo deciden las decenas.', 'To hundreds: only the tens decide.'),
      schritte: [
        s(t('Die genaue Zahl', 'El número exacto', 'The exact number'), t(r`$339$ wird $300$. $452$ und $476$ werden $500$. Nur diese Zahl passt:`, r`$339$ pasa a $300$. $452$ y $476$ pasan a $500$. Solo sirve este número:`, r`$339$ becomes $300$. $452$ and $476$ become $500$. Only this number fits:`), r`$$367\approx400$$`),
        s(t('Auf Zehner', 'A decenas', 'To tens'), r`$$449\approx450$$`),
        s(t('Auf Hunderter', 'A centenas', 'To hundreds'), t(r`$449$ hat $4$ Zehner. Du rundest ab:`, r`$449$ tiene $4$ decenas. Redondeas hacia abajo:`, r`$449$ has $4$ tens. You round down:`), r`$$449\approx400$$`),
      ] },
    { id: 'im-kopf-ueberschlagen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Nur ungefähr', 'Solo más o menos', 'Just roughly'),
      aufgabe: [t('Rechne nicht genau. Runde jede Zahl auf Hunderter. Rechne dann im Kopf.', 'No calcules exacto. Redondea cada número a centenas. Después calcula de cabeza.', 'Do not work it out exactly. Round each number to hundreds. Then do it in your head.')],
      felder: [
        zahl(t(r`$293+514$ ist ungefähr:`, r`$293+514$ es más o menos:`, r`$293+514$ is roughly:`), 800, () => runde(293, 100) + runde(514, 100), { fallen: [[807, t('Das ist genau gerechnet. Gesucht ist der Überschlag.', 'Ese es el resultado exacto. Se pide la estimación.', 'That is the exact result. You need the estimate.'), () => 293 + 514], [700, t(r`$293$ liegt nahe bei $300$.`, r`$293$ está cerca de $300$.`, r`$293$ is close to $300$.`), () => ab(293, 100) + ab(514, 100)]] }),
        zahl(t(r`$921-386$ ist ungefähr:`, r`$921-386$ es más o menos:`, r`$921-386$ is roughly:`), 500, () => runde(921, 100) - runde(386, 100), { fallen: [[535, t('Das ist genau gerechnet. Gesucht ist der Überschlag.', 'Ese es el resultado exacto. Se pide la estimación.', 'That is the exact result. You need the estimate.'), () => 921 - 386], [600, t(r`$386$ liegt nahe bei $400$.`, r`$386$ está cerca de $400$.`, r`$386$ is close to $400$.`), () => ab(921, 100) - ab(386, 100)]] }),
        zahl(t(r`$117+286+402$ ist ungefähr:`, r`$117+286+402$ es más o menos:`, r`$117+286+402$ is roughly:`), 800, () => [117, 286, 402].reduce((k, x) => k + runde(x, 100), 0), { fallen: [[805, t('Das ist genau gerechnet. Gesucht ist der Überschlag.', 'Ese es el resultado exacto. Se pide la estimación.', 'That is the exact result. You need the estimate.'), () => 117 + 286 + 402], [700, t(r`$286$ liegt nahe bei $300$.`, r`$286$ está cerca de $300$.`, r`$286$ is close to $300$.`), () => [117, 286, 402].reduce((k, x) => k + ab(x, 100), 0)]] }),
      ],
      tipp: t(r`Aus $293$ wird $300$. Aus $514$ wird $500$.`, r`$293$ pasa a $300$. $514$ pasa a $500$.`, r`$293$ becomes $300$. $514$ becomes $500$.`),
      schritte: [
        s(t('Plus', 'Suma', 'Plus'), r`$$300+500=800$$`),
        s(t('Minus', 'Resta', 'Minus'), r`$$900-400=500$$`),
        s(t('Drei Zahlen', 'Tres números', 'Three numbers'), r`$$100+300+400=800$$`),
      ] },
    { id: 'passt-das', niveau: 2, punkte: 3, rechner: false,
      titel: t('Der verwischte Zettel', 'La nota borrosa', 'The smudged note'),
      aufgabe: [t(r`Samir hat eine Plusaufgabe aufgeschrieben. Dann hat es geregnet. Er weiß nur noch: Der Überschlag mit Hundertern war $900$.`, r`Samir anotó una suma. Después llovió. Solo recuerda una cosa: la estimación con centenas era $900$.`, r`Samir wrote down an addition. Then it rained. He only remembers one thing: the estimate with hundreds was $900$.`)],
      felder: [
        wahl(t('Welche Aufgabe passt dazu?', '¿Qué cuenta corresponde?', 'Which calculation fits?'), ['$582+387$', '$482+279$', '$482+387$', '$382+387$'], 2, () => [[582, 387], [482, 279], [482, 387], [382, 387]].findIndex(([a, b]) => runde(a, 100) + runde(b, 100) === 900), { warum: [t(r`Hier rechnest du $600+400$.`, r`Aquí calculas $600+400$.`, r`Here you work out $600+400$.`), t(r`Hier rechnest du $500+300$.`, r`Aquí calculas $500+300$.`, r`Here you work out $500+300$.`), null, t(r`Hier rechnest du $400+400$.`, r`Aquí calculas $400+400$.`, r`Here you work out $400+400$.`)] }),
        zahl(t(r`Samirs Schwester rechnet $612+197$ und erhält $909$. Überschlage mit Hundertern. Was kommt heraus?`, r`La hermana de Samir calcula $612+197$ y obtiene $909$. Estima con centenas. ¿Cuánto da?`, r`Samir’s sister works out $612+197$ and gets $909$. Estimate with hundreds. What do you get?`), 800, () => runde(612, 100) + runde(197, 100), { fallen: [[809, t('Das ist genau gerechnet. Gesucht ist der Überschlag.', 'Ese es el resultado exacto. Se pide la estimación.', 'That is the exact result. You need the estimate.'), () => 612 + 197], [700, t(r`$197$ liegt nahe bei $200$.`, r`$197$ está cerca de $200$.`, r`$197$ is close to $200$.`), () => ab(612, 100) + ab(197, 100)], [900, t(r`Runde $612$ und $197$, nicht das Ergebnis.`, r`Redondea $612$ y $197$, no el resultado.`, r`Round $612$ and $197$, not the result.`), () => runde(909, 100)]] }),
        wahl(t(r`Kann $909$ also stimmen?`, r`Entonces, ¿puede ser correcto $909$?`, r`So can $909$ be right?`), [t('Ja, das passt gut.', 'Sí, concuerda bien.', 'Yes, it fits well.'), t('Nein, das ist zu groß.', 'No, es demasiado grande.', 'No, it is too large.'), t('Nein, das ist zu klein.', 'No, es demasiado pequeño.', 'No, it is too small.')], 1, () => (612 + 197 === 909 ? 0 : 612 + 197 < 909 ? 1 : 2), { warum: [t(r`Vergleiche mit deinem Überschlag. Es sind über $100$ Unterschied.`, r`Compara con tu estimación. Hay más de $100$ de diferencia.`, r`Compare it with your estimate. The difference is more than $100$.`), null, t(r`Vergleiche $909$ mit deinem Überschlag. Welche Zahl ist größer?`, r`Compara $909$ con tu estimación. ¿Qué número es mayor?`, r`Compare $909$ with your estimate. Which number is larger?`)] }),
      ],
      tipp: t('Runde in jeder Aufgabe beide Zahlen auf Hunderter und zähle sie zusammen.', 'En cada cuenta, redondea los dos números a centenas y súmalos.', 'In each calculation, round both numbers to hundreds and add them.'),
      schritte: [
        s(t('Der Zettel', 'La nota', 'The note'), t(r`Bei $482+387$ rechnest du:`, r`En $482+387$ calculas:`, r`For $482+387$ you work out:`), r`$$500+400=900$$`),
        s(t('Der Überschlag', 'La estimación', 'The estimate'), r`$$600+200=800$$`),
        s(t('Vergleichen', 'Comparar', 'Compare'), t(r`$909$ ist viel größer als $800$. Das Ergebnis ist falsch. Richtig ist $809$.`, r`$909$ es mucho más grande que $800$. El resultado está mal. Lo correcto es $809$.`, r`$909$ is much larger than $800$. The result is wrong. The correct one is $809$.`)),
      ] },
    { id: 'versteckte-zahl', niveau: 3, punkte: 5, rechner: false,
      titel: t('Vor dem Runden', 'Antes de redondear', 'Before the rounding'),
      aufgabe: [t(r`Liv denkt an eine ganze Zahl. Sie rundet sie auf Hunderter und erhält $300$.`, r`Liv piensa en un número entero. Lo redondea a centenas y obtiene $300$.`, r`Liv thinks of a whole number. Liv rounds it to hundreds and gets $300$.`)],
      felder: [
        zahl(t('Welche ist die kleinste Zahl, die es sein kann?', '¿Cuál es el número más pequeño que puede ser?', 'What is the smallest number it can be?'), 250, () => alle(1, 999, (x) => runde(x, 100) === 300)[0], { fallen: [[295, t('Das gilt beim Runden auf Zehner. Hier geht es um Hunderter.', 'Eso vale al redondear a decenas. Aquí se trata de centenas.', 'That is for rounding to tens. This is about hundreds.'), () => alle(1, 999, (x) => runde(x, 10) === 300)[0]], [251, t(r`Bei $5$ Zehnern rundest du schon auf. Es geht noch kleiner.`, r`Con $5$ decenas ya redondeas hacia arriba. Puede ser menor.`, r`With $5$ tens you already round up. It can be smaller.`)], [300, t(r`Auch kleinere Zahlen werden zu $300$ aufgerundet.`, r`También números menores se redondean hacia arriba a $300$.`, r`Smaller numbers are rounded up to $300$ too.`)]] }),
        zahl(t('Welche ist die größte Zahl, die es sein kann?', '¿Cuál es el número más grande que puede ser?', 'What is the largest number it can be?'), 349, () => alle(1, 999, (x) => runde(x, 100) === 300).at(-1), { fallen: [[350, t(r`$350$ wird schon auf $400$ aufgerundet.`, r`$350$ ya se redondea hacia arriba, a $400$.`, r`$350$ is already rounded up to $400$.`)], [340, t('Bei den Einern geht noch mehr.', 'En las unidades todavía se puede más.', 'You can still go higher in the ones.')], [304, t('Das gilt beim Runden auf Zehner. Hier geht es um Hunderter.', 'Eso vale al redondear a decenas. Aquí se trata de centenas.', 'That is for rounding to tens. This is about hundreds.'), () => alle(1, 999, (x) => runde(x, 10) === 300).at(-1)]] }),
        zahl(t('Wie viele verschiedene Zahlen kann Liv sich gedacht haben?', '¿En cuántos números distintos puede haber pensado Liv?', 'How many different numbers could Liv have thought of?'), 100, () => alle(1, 999, (x) => runde(x, 100) === 300).length, { fallen: [[99, t(r`Fast! Zähle auch die erste Zahl mit. Von $1$ bis $3$ sind es ja auch drei Zahlen und nicht zwei.`, r`¡Casi! Cuenta también el primer número. Del $1$ al $3$ también hay tres números, no dos.`, r`Nearly! Count the first number as well. From $1$ to $3$ there are three numbers, not two.`), () => 349 - 250], [50, t(r`Es gibt Zahlen vor $300$ und Zahlen ab $300$. Zähle beide Teile.`, r`Hay números antes de $300$ y números desde $300$. Cuenta las dos partes.`, r`There are numbers before $300$ and numbers from $300$ on. Count both parts.`), () => 300 - 250]] }),
      ],
      tipp: t(r`Probiere Zahlen kurz vor $300$: $290$, $280$, $270$ … Bei welchem Zehner klappt es nicht mehr?`, r`Prueba números antes de $300$: $290$, $280$, $270$… ¿Con qué decena ya no funciona?`, r`Try numbers before $300$: $290$, $280$, $270$ … At which ten does it stop working?`),
      schritte: [
        s(t('Die kleinste Zahl', 'El más pequeño', 'The smallest number'), t(r`$250$ hat $5$ Zehner und wird aufgerundet. $249$ hat $4$ Zehner und wird abgerundet. Also ist es $250$.`, r`$250$ tiene $5$ decenas y se redondea hacia arriba. $249$ tiene $4$ decenas y se redondea hacia abajo. Entonces es $250$.`, r`$250$ has $5$ tens and is rounded up. $249$ has $4$ tens and is rounded down. So it is $250$.`)),
        s(t('Die größte Zahl', 'El más grande', 'The largest number'), t(r`$349$ hat $4$ Zehner und wird abgerundet. $350$ wird schon aufgerundet. Also ist es $349$.`, r`$349$ tiene $4$ decenas y se redondea hacia abajo. $350$ ya se redondea hacia arriba. Entonces es $349$.`, r`$349$ has $4$ tens and is rounded down. $350$ is already rounded up. So it is $349$.`)),
        s(t('Alle Zahlen zählen', 'Contar todos los números', 'Count all the numbers'), t(r`Von $250$ bis $299$ sind es $50$ Zahlen. Von $300$ bis $349$ sind es auch $50$ Zahlen.`, r`De $250$ a $299$ hay $50$ números. De $300$ a $349$ hay otros $50$ números.`, r`From $250$ to $299$ there are $50$ numbers. From $300$ to $349$ there are $50$ numbers as well.`), r`$$50+50=100$$`),
      ] },
  ],
};
