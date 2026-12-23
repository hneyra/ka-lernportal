import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const na = r`$\ueber{A}$`, nb = r`$\ueber{B}$`;
const summe = t('Summe', 'Total', 'Total');

export default {
  id: 'vierfeldertafel', reihe: 180, bereich: 'stochastik', farbe: 'violett', vorher: ['baumdiagramm'],
  slug: t('vierfeldertafel', 'tabla-de-doble-entrada', 'two-way-tables'),
  titel: t('Vierfeldertafel und bedingte Wahrscheinlichkeit', 'Tabla de doble entrada y probabilidad condicional', 'Two-way tables and conditional probability'),
  kurz: t(
    'Zwei Merkmale gleichzeitig im Blick, und wie eines das andere beeinflusst.',
    'Dos características a la vez y cómo influye una en la otra.',
    'Two features at once, and how one affects the other.',
  ),
  suche: t(
    'bedingte Wahrscheinlichkeit stochastisch unabhängig Unabhängigkeit Schnittmenge Anteil Test falsch positiv',
    'probabilidad condicional independencia independientes intersección proporción prueba falso positivo eventos sucesos',
    'conditional probability independent independence intersection proportion test false positive',
  ),
  merke: [
    { titel: t('Die Tafel', 'La tabla', 'The table'), text: [t(r`In der Mitte stehen Anteile an **allen**, zum Beispiel $P(A\cap B)$. Zeilen und Spalten addieren sich zu den Rändern, unten rechts steht $1$.`, r`En el centro van proporciones del **total**, por ejemplo $P(A\cap B)$. Cada fila y cada columna suma el valor de su borde; abajo a la derecha va $1$.`, r`The middle shows shares of **everyone**, for example $P(A\cap B)$. Rows and columns add up to the margins, and the bottom right is $1$.`)] },
    { titel: t('Bedingte Wahrscheinlichkeit', 'Probabilidad condicional', 'Conditional probability'), text: [t(r`Wahrscheinlichkeit von $A$, wenn $B$ schon feststeht ($P(B)>0$):`, r`Probabilidad de $A$ cuando ya se sabe que ocurre $B$ ($P(B)>0$):`, r`Probability of $A$ when $B$ is already known ($P(B)>0$):`), r`$$\bed{A}{B}=\frac{P(A\cap B)}{P(B)}$$`] },
    { titel: t('Unabhängigkeit', 'Independencia', 'Independence'), text: [t(r`$A$ und $B$ sind genau dann unabhängig, wenn gilt:`, r`$A$ y $B$ son independientes exactamente cuando se cumple:`, r`$A$ and $B$ are independent exactly when:`), r`$$P(A\cap B)=P(A)\mal P(B)$$`] },
  ],
  beispiel: {
    aufgabe: [t(r`In einem Kino kaufen $\pz{46}$ der Gäste Popcorn ($B$). $\pz{18}$ aller Gäste haben eine Kundenkarte ($A$) und kaufen Popcorn, $\pz{12}$ haben eine Karte und kaufen keins. Hängen Karte und Popcorn zusammen?`, r`En un cine, el $\pz{46}$ del público compra palomitas ($B$). El $\pz{18}$ de todo el público tiene tarjeta de cliente ($A$) y compra palomitas; el $\pz{12}$ tiene tarjeta y no las compra. ¿Hay relación entre la tarjeta y las palomitas?`, r`At a cinema, $\pz{46}$ of the audience buy popcorn ($B$). $\pz{18}$ of the whole audience have a loyalty card ($A$) and buy popcorn, $\pz{12}$ have a card and do not buy any. Are the card and the popcorn connected?`)],
    schritte: [
      s(t('Tafel ausfüllen', 'Completar la tabla', 'Fill in the table'), t('Alle drei Angaben sind Anteile an allen Gästen. Sie gehören direkt in die Tafel, der Rest folgt aus den Summen:', 'Los tres datos son proporciones de todo el público. Van directamente en la tabla y lo demás sale de los totales:', 'All three facts are shares of the whole audience. They go straight into the table, and the rest follows from the totals:'), { tafel: [['', '$B$', nb, summe], ['$A$', '$0.18$', '$0.12$', '$0.3$'], [na, '$0.28$', '$0.42$', '$0.7$'], [summe, '$0.46$', '$0.54$', '$1$']] }),
      s(t('Unabhängig?', '¿Independientes?', 'Independent?'), r`$$P(A)\mal P(B)=0.3\mal0.46=0.138$$`, t(r`In der Tafel steht aber $P(A\cap B)=0.18$. Die Merkmale sind also abhängig.`, r`Pero en la tabla está $P(A\cap B)=0.18$. Las características son, pues, dependientes.`, r`But the table says $P(A\cap B)=0.18$. So the features are dependent.`)),
      s(t('Die beiden Gruppen vergleichen', 'Comparar los dos grupos', 'Compare the two groups'), t('Mit Karte:', 'Con tarjeta:', 'With a card:'), r`$$\bed{B}{A}=\frac{0.18}{0.3}=0.6$$`, t('Ohne Karte:', 'Sin tarjeta:', 'Without a card:'), r`$$\bed{B}{\ueber{A}}=\frac{0.28}{0.7}=0.4$$`),
    ],
    antwort: t(r`Ja. Von den Gästen mit Karte kaufen $\pz{60}$ Popcorn, von denen ohne Karte nur $\pz{40}$.`, r`Sí. De quienes tienen tarjeta, el $\pz{60}$ compra palomitas; de quienes no la tienen, solo el $\pz{40}$.`, r`Yes. Of the people with a card $\pz{60}$ buy popcorn, of those without only $\pz{40}$.`),
  },
  fehler: [
    { titel: t('Bedingte Anteile in die Tafel schreiben', 'Escribir proporciones condicionales en la tabla', 'Writing conditional shares in the table'), text: [t(r`Die $\pz{60}$ aus dem Beispiel gelten nur für die Gäste mit Karte. In die Tafel gehört der Anteil an allen: $0.3\mal0.6=0.18$.`, r`El $\pz{60}$ del ejemplo solo vale para quienes tienen tarjeta. En la tabla va la proporción del total: $0.3\mal0.6=0.18$.`, r`The $\pz{60}$ in the example applies only to people with a card. The table needs the share of everyone: $0.3\mal0.6=0.18$.`)] },
    { titel: t('Bedingung und Ereignis vertauschen', 'Intercambiar condición y evento', 'Swapping condition and event'), text: [t(r`$\bed{A}{B}$ und $\bed{B}{A}$ sind verschieden. Im Nenner steht immer das, was schon feststeht.`, r`$\bed{A}{B}$ y $\bed{B}{A}$ son distintas. En el denominador va siempre lo que ya se sabe.`, r`$\bed{A}{B}$ and $\bed{B}{A}$ are different. The denominator is always what is already known.`)] },
    { titel: t('Unabhängig heißt nicht unvereinbar', 'Independiente no es incompatible', 'Independent is not mutually exclusive'), text: [t('Unabhängige Ereignisse können gut zusammen auftreten. Das eine ändert nur nichts an der Chance des anderen.', 'Dos eventos independientes pueden ocurrir juntos. Solo que uno no cambia la probabilidad del otro.', 'Independent events can happen together. One just does not change the chance of the other.')] },
  ],
  aufgaben: [
    { id: 'tafel-ergaenzen', niveau: 1, punkte: 3, rechner: false,
      titel: t('Die Tafel ergänzen', 'Completar la tabla', 'Completing the table'),
      aufgabe: [t('Bestimme die drei fehlenden Werte in der Mitte.', 'Halla los tres valores que faltan en el centro.', 'Find the three missing values in the middle.'),
        { tafel: [['', '$B$', nb, summe], ['$A$', '$0.35$', '?', '$0.6$'], [na, '?', '?', ''], [summe, '$0.5$', '', '$1$']] }],
      felder: [
        zahl(r`$P(A\cap\ueber{B})=$`, 0.25, () => 0.6 - 0.35),
        zahl(r`$P(\ueber{A}\cap B)=$`, 0.15, () => 0.5 - 0.35),
        zahl(r`$P(\ueber{A}\cap\ueber{B})=$`, 0.25, () => 1 - 0.6 - (0.5 - 0.35), { fallen: [[0.2, t(r`Hier darfst du nicht $0.4\mal0.5$ rechnen. Das ginge nur bei Unabhängigkeit.`, r`Aquí no puedes calcular $0.4\mal0.5$. Eso solo vale si hay independencia.`, r`You may not calculate $0.4\mal0.5$ here. That only works for independent events.`)]] }),
      ],
      tipp: t('Jede Zeile und jede Spalte muss aufgehen.', 'Cada fila y cada columna debe cuadrar.', 'Every row and every column must add up.'),
      schritte: [s(t('Erste Zeile', 'Primera fila', 'First row'), r`$$0.6-0.35=0.25$$`), s(t('Erste Spalte', 'Primera columna', 'First column'), r`$$0.5-0.35=0.15$$`), s(t('Zweite Zeile', 'Segunda fila', 'Second row'), t(r`Die Zeilensumme ist $1-0.6=0.4$:`, r`El total de la fila es $1-0.6=0.4$:`, r`The row total is $1-0.6=0.4$:`), r`$$0.4-0.15=0.25$$`)] },
    { id: 'umfrage', niveau: 1, punkte: 2, rechner: false,
      titel: t('Eine Umfrage auswerten', 'Analizar una encuesta', 'Analysing a survey'),
      aufgabe: [t(r`Von $150$ Befragten sind $90$ unter $18$ ($A$). Von diesen $90$ nutzen $54$ eine Lern-App ($B$).`, r`De $150$ personas encuestadas, $90$ son menores de $18$ ($A$). De esas $90$, $54$ usan una aplicación para estudiar ($B$).`, r`Of $150$ people surveyed, $90$ are under $18$ ($A$). Of these $90$, $54$ use a learning app ($B$).`)],
      felder: [
        zahl(r`$\bed{B}{A}=$`, 0.6, () => 54 / 90, { fallen: [[0.36, t(r`Das ist $P(A\cap B)$. Hier zählen nur die Jugendlichen.`, r`Eso es $P(A\cap B)$. Aquí solo cuentan los menores.`, r`That is $P(A\cap B)$. Only the younger people count here.`)]] }),
        zahl(r`$P(A\cap B)=$`, 0.36, () => 54 / 150, { fallen: [[0.6, t(r`Hier zählen alle $150$ Befragten.`, r`Aquí cuentan las $150$ personas.`, r`Here all $150$ people count.`)]] }),
      ],
      tipp: t('Frage dich jedes Mal: Anteil wovon?', 'Pregúntate cada vez: ¿proporción de qué grupo?', 'Ask yourself each time: a share of whom?'),
      schritte: [s(t('Nur unter den Jüngeren', 'Solo entre los menores', 'Only among the younger ones'), r`$$\bed{B}{A}=\frac{54}{90}=0.6$$`), s(t('Unter allen', 'Entre todos', 'Among everyone'), r`$$P(A\cap B)=\frac{54}{150}=0.36$$`)] },
    { id: 'haeufigkeiten', niveau: 2, punkte: 4, rechner: false,
      titel: t('Vom Text zur Tafel', 'Del texto a la tabla', 'From text to table'),
      aufgabe: [t(r`Ein Campingplatz hat $90$ Stellplätze. $42$ haben Strom ($A$) und $29$ liegen im Schatten ($B$). $54$ Plätze haben mindestens einen dieser beiden Vorteile. Zeichne eine Vierfeldertafel mit Anzahlen.`, r`Un camping tiene $90$ parcelas. $42$ tienen electricidad ($A$) y $29$ están a la sombra ($B$). $54$ parcelas tienen al menos una de estas dos ventajas. Dibuja una tabla de doble entrada con cantidades.`, r`A campsite has $90$ pitches. $42$ have electricity ($A$) and $29$ are in the shade ($B$). $54$ pitches have at least one of these two advantages. Draw a two-way table with counts.`)],
      felder: [
        zahl(t('Plätze mit beiden Vorteilen', 'Parcelas con las dos ventajas', 'Pitches with both advantages'), 17, () => { const p = [...Array(90)].map((_, i) => [i < 42, i < 17 || (i >= 42 && i < 54)]); return p.filter((x) => x[0] && x[1]).length; }, { fallen: [[71, t(r`Beim Addieren zählst du die Plätze mit beiden Vorteilen doppelt. Es sind aber nur $54$ verschiedene.`, r`Al sumar cuentas dos veces las parcelas con las dos ventajas. Pero solo hay $54$ distintas.`, r`When you add, you count the pitches with both advantages twice. But there are only $54$ different ones.`), () => 42 + 29], [12, t('So viele Plätze liegen im Schatten und haben keinen Strom.', 'Tantas parcelas están a la sombra y no tienen electricidad.', 'That many pitches are in the shade and have no electricity.'), () => 54 - 42]] }),
        zahl(t('Plätze ohne Strom in der Sonne', 'Parcelas al sol sin electricidad', 'Pitches in the sun without electricity'), 36, () => { const p = [...Array(90)].map((_, i) => [i < 42, i < 17 || (i >= 42 && i < 54)]); return p.filter((x) => !x[0] && !x[1]).length; }, { fallen: [[19, t('Du hast die Plätze mit beiden Vorteilen zweimal abgezogen.', 'Restaste dos veces las parcelas con las dos ventajas.', 'You subtracted the pitches with both advantages twice.'), () => 90 - 42 - 29]] }),
        zahl(r`$\bed{\ueber{B}}{\ueber{A}}=$`, 0.75, () => { const p = [...Array(90)].map((_, i) => [i < 42, i < 17 || (i >= 42 && i < 54)]); const o = p.filter((x) => !x[0]); return o.filter((x) => !x[1]).length / o.length; }, { fallen: [[36 / 61, t(r`Das ist $\bed{\ueber{A}}{\ueber{B}}$: Du hast durch die Plätze in der Sonne geteilt.`, r`Eso es $\bed{\ueber{A}}{\ueber{B}}$: dividiste entre las parcelas al sol.`, r`That is $\bed{\ueber{A}}{\ueber{B}}$: you divided by the pitches in the sun.`), () => 36 / (90 - 29)], [0.4, t(r`Das ist $P(\ueber{A}\cap\ueber{B})$. Hier zählen nur die Plätze ohne Strom.`, r`Eso es $P(\ueber{A}\cap\ueber{B})$. Aquí solo cuentan las parcelas sin electricidad.`, r`That is $P(\ueber{A}\cap\ueber{B})$. Only the pitches without electricity count here.`), () => 36 / 90]] }),
      ],
      tipp: t(r`Die Plätze mit beiden Vorteilen stecken in den $42$ und auch in den $29$.`, r`Las parcelas con las dos ventajas están incluidas en las $42$ y también en las $29$.`, r`The pitches with both advantages are included in the $42$ and in the $29$ as well.`),
      schritte: [
        s(t('Beide Vorteile', 'Las dos ventajas', 'Both advantages'), t(r`In $42+29=71$ sind die Plätze mit beiden Vorteilen doppelt gezählt:`, r`En $42+29=71$ las parcelas con las dos ventajas se cuentan dos veces:`, r`In $42+29=71$ the pitches with both advantages are counted twice:`), r`$$71-54=17$$`),
        s(t('Tafel ergänzen', 'Completar la tabla', 'Complete the table'), t('Der Rest folgt aus den Summen:', 'Lo demás sale de los totales:', 'The rest follows from the totals:'), { tafel: [['', '$B$', nb, summe], ['$A$', '$17$', '$25$', '$42$'], [na, '$12$', '$36$', '$48$'], [summe, '$29$', '$61$', '$90$']] }),
        s(t('Bedingte Wahrscheinlichkeit', 'Probabilidad condicional', 'Conditional probability'), t('Bei Anzahlen teilst du direkt:', 'Con cantidades se divide directamente:', 'With counts you divide directly:'), r`$$\bed{\ueber{B}}{\ueber{A}}=\frac{36}{48}=0.75$$`, t('Drei Viertel der Plätze ohne Strom liegen in der Sonne.', 'Tres cuartas partes de las parcelas sin electricidad están al sol.', 'Three quarters of the pitches without electricity are in the sun.')),
      ] },
    { id: 'und-oder-wenn', niveau: 2, punkte: 4, rechner: false,
      titel: t('„Und“ oder „von denen“?', '¿«Y» o «de quienes»?', '“And” or “of those”?'),
      aufgabe: [t(r`Auf einem Musikfestival wurden alle Gäste gefragt. $A$: „zeltet auf dem Gelände“, $B$: „isst vegetarisch“. Gib die Antworten in Prozent an.`, r`En un festival de música se preguntó a todos los asistentes. $A$: «acampa en el recinto», $B$: «come vegetariano». Da las respuestas en porcentaje.`, r`Everyone at a music festival was asked. $A$: “camps on the site”, $B$: “eats vegetarian food”. Give your answers as percentages.`),
        { tafel: [['', '$B$', nb, summe], ['$A$', r`$\pz{8}$`, r`$\pz{24}$`, r`$\pz{32}$`], [na, r`$\pz{32}$`, r`$\pz{36}$`, r`$\pz{68}$`], [summe, r`$\pz{40}$`, r`$\pz{60}$`, r`$\pz{100}$`]] }],
      felder: [
        zahl(t('Wie viel Prozent aller Gäste zelten und essen vegetarisch?', '¿Qué porcentaje de todos los asistentes acampa y come vegetariano?', 'What percentage of all guests camp and eat vegetarian food?'), 8, () => 32 - 24, { prozent: true, einheit: '%', fallen: [[25, t('Das ist der Anteil unter den Zeltenden. Hier geht es um alle Gäste.', 'Esa es la proporción entre quienes acampan. Aquí se trata de todos los asistentes.', 'That is the share of the campers. This is about all guests.')], [20, t('Das ist der Anteil unter denen, die vegetarisch essen. Hier geht es um alle Gäste.', 'Esa es la proporción entre quienes comen vegetariano. Aquí se trata de todos los asistentes.', 'That is the share of those who eat vegetarian food. This is about all guests.')]] }),
        zahl(t('Wie viel Prozent der Zeltenden essen vegetarisch?', '¿Qué porcentaje de quienes acampan come vegetariano?', 'What percentage of the campers eat vegetarian food?'), 25, () => { const g = [...Array(100)].map((_, i) => [i < 32, i < 8 || i >= 68]), a = g.filter((x) => x[0]); return (a.filter((x) => x[1]).length / a.length) * 100; }, { prozent: true, einheit: '%', fallen: [[8, t('So viel Prozent sind es von allen Gästen. Teile durch den Anteil der Zeltenden.', 'Ese es el porcentaje de todos los asistentes. Divide entre la proporción de quienes acampan.', 'That is the percentage of all guests. Divide by the share of campers.')], [20, t(r`Das ist $\bed{A}{B}$. Hier steht fest, dass die Person zeltet.`, r`Eso es $\bed{A}{B}$. Aquí se sabe que la persona acampa.`, r`That is $\bed{A}{B}$. Here you know that the person camps.`)]] }),
        zahl(t('Wie viel Prozent derer, die vegetarisch essen, zelten?', '¿Qué porcentaje de quienes comen vegetariano acampa?', 'What percentage of those who eat vegetarian food camp?'), 20, () => { const g = [...Array(100)].map((_, i) => [i < 32, i < 8 || i >= 68]), b = g.filter((x) => x[1]); return (b.filter((x) => x[0]).length / b.length) * 100; }, { prozent: true, einheit: '%', fallen: [[25, t(r`Das ist $\bed{B}{A}$. Geteilt wird durch das, was schon feststeht.`, r`Eso es $\bed{B}{A}$. Se divide entre lo que ya se sabe.`, r`That is $\bed{B}{A}$. You divide by what is already known.`)], [8, t('So viel Prozent sind es von allen Gästen.', 'Ese es el porcentaje de todos los asistentes.', 'That is the percentage of all guests.')]] }),
        wahl(t(r`Wozu gehört die Rechnung $\frac{24}{60}$?`, r`¿A qué corresponde el cálculo $\frac{24}{60}$?`, r`What does the calculation $\frac{24}{60}$ belong to?`), [t('Anteil der nicht vegetarisch Essenden unter den Zeltenden', 'Proporción de quienes no comen vegetariano entre quienes acampan', 'Share of people not eating vegetarian food among the campers'), t('Anteil der Zeltenden unter den nicht vegetarisch Essenden', 'Proporción de quienes acampan entre quienes no comen vegetariano', 'Share of campers among the people not eating vegetarian food'), t('Anteil aller Gäste, die zelten und nicht vegetarisch essen', 'Proporción de todos los asistentes que acampan y no comen vegetariano', 'Share of all guests who camp and do not eat vegetarian food')], 1, () => [24 / 32, 24 / 60, 24 / 100].findIndex((x) => Math.abs(x - 24 / 60) < 1e-9),
          { warum: [t(r`Dann müsste $32$ im Nenner stehen.`, r`Entonces el denominador tendría que ser $32$.`, r`Then the denominator would have to be $32$.`), null, t(r`Dann müsste $100$ im Nenner stehen.`, r`Entonces el denominador tendría que ser $100$.`, r`Then the denominator would have to be $100$.`)] }),
      ],
      tipp: t('Frag dich zuerst: Anteil an wem? Diese Gruppe steht im Nenner.', 'Pregúntate primero: ¿proporción de quiénes? Ese grupo va en el denominador.', 'Ask yourself first: a share of whom? That group goes in the denominator.'),
      schritte: [
        s(t('„Und“: ein Feld der Tafel', '«Y»: una casilla de la tabla', '“And”: a cell of the table'), r`$$P(A\cap B)=\pz{8}$$`),
        s(t('Anteil unter den Zeltenden', 'Proporción entre quienes acampan', 'Share of the campers'), t(r`$A$ steht fest, also kommt $P(A)$ in den Nenner:`, r`Se sabe que ocurrió $A$, así que $P(A)$ va en el denominador:`, r`$A$ is known, so $P(A)$ goes in the denominator:`), r`$$\begin{aligned}\bed{B}{A}&=\frac{8}{32}\\&=0.25=\pz{25}\end{aligned}$$`),
        s(t('Bedingung umgedreht', 'La condición al revés', 'The condition reversed'), t(r`Jetzt steht $B$ fest:`, r`Ahora se sabe que ocurrió $B$:`, r`Now $B$ is known:`), r`$$\begin{aligned}\bed{A}{B}&=\frac{8}{40}\\&=0.2=\pz{20}\end{aligned}$$`),
        s(t('Rechnung zuordnen', 'Reconocer el cálculo', 'Match the calculation'), t(r`Im Nenner steht $60$, der Anteil derer, die nicht vegetarisch essen. Von ihnen zelten $\pz{40}$:`, r`En el denominador está $60$, el porcentaje de quienes no comen vegetariano. De ellos acampa el $\pz{40}$:`, r`The denominator is $60$, the percentage of people not eating vegetarian food. Of these, $\pz{40}$ camp:`), r`$$\bed{A}{\ueber{B}}=\frac{24}{60}=0.4$$`),
      ] },
    { id: 'spamfilter', niveau: 3, punkte: 4, rechner: true,
      titel: t('Der Spamfilter', 'El filtro de spam', 'The spam filter'),
      aufgabe: [t(r`$\pz{20}$ aller E-Mails sind Spam ($A$). Der Filter markiert ($B$) $\pz{90}$ der Spam-Mails, aber auch $\pz{5}$ der normalen Mails.`, r`El $\pz{20}$ de los correos es spam ($A$). El filtro marca ($B$) el $\pz{90}$ del spam, pero también el $\pz{5}$ de los correos normales.`, r`$\pz{20}$ of all emails are spam ($A$). The filter flags ($B$) $\pz{90}$ of the spam but also $\pz{5}$ of the normal emails.`)],
      felder: [
        zahl(r`$P(B)=$`, 0.22, () => { let n = 0; for (let i = 0; i < 1000; i++) n += i < 200 ? (i % 10 < 9) : (i % 20 < 1); return n / 1000; }, { fallen: [[0.18, t('Es werden auch normale Mails markiert.', 'También se marcan correos normales.', 'Normal emails are flagged as well.')], [0.95, t('Die beiden Gruppen sind verschieden groß.', 'Los dos grupos no tienen el mismo tamaño.', 'The two groups have different sizes.')]] }),
        zahl(t(r`$\bed{A}{B}$ (drei Nachkommastellen)`, r`$\bed{A}{B}$ (tres decimales)`, r`$\bed{A}{B}$ (three decimal places)`), 0.818, () => 180 / 220, { tol: 0.0006, fallen: [[0.9, t(r`Das ist $\bed{B}{A}$. Hier steht die Markierung schon fest.`, r`Eso es $\bed{B}{A}$. Aquí lo que ya se sabe es la marca.`, r`That is $\bed{B}{A}$. Here it is the flag that is already known.`)]] }),
      ],
      tipp: t(r`Stelle dir $1000$ Mails vor: $200$ sind Spam, $800$ normal.`, r`Imagina $1000$ correos: $200$ son spam y $800$ normales.`, r`Imagine $1000$ emails: $200$ are spam, $800$ normal.`),
      schritte: [
        s(t('Anteile an allen', 'Proporciones del total', 'Shares of everyone'), r`$$P(A\cap B)=0.2\mal0.9=0.18$$`, r`$$P(\ueber{A}\cap B)=0.8\mal0.05=0.04$$`),
        s(t('Alle markierten', 'Todos los marcados', 'All flagged emails'), r`$$P(B)=0.18+0.04=0.22$$`),
        s(t('Unter den markierten', 'Entre los marcados', 'Among the flagged ones'), r`$$\bed{A}{B}=\frac{0.18}{0.22}\approx0.818$$`, t(r`Etwa $\pz{81.8}$ der markierten Mails sind wirklich Spam.`, r`Aproximadamente el $\pz{81.8}$ de los correos marcados es realmente spam.`, r`About $\pz{81.8}$ of the flagged emails really are spam.`)),
      ] },
    { id: 'unabhaengig', niveau: 2, punkte: 3, rechner: false,
      titel: t('Auf Unabhängigkeit prüfen', 'Comprobar la independencia', 'Testing for independence'),
      aufgabe: [t(r`Bekannt sind $P(A)=0.4$, $P(B)=0.3$ und $P(A\cap B)=0.12$.`, r`Se conocen $P(A)=0.4$, $P(B)=0.3$ y $P(A\cap B)=0.12$.`, r`You know that $P(A)=0.4$, $P(B)=0.3$ and $P(A\cap B)=0.12$.`)],
      felder: [
        zahl(r`$P(A)\mal P(B)=$`, 0.12, () => 0.4 * 0.3, { fallen: [[1.2, t(r`$0.4\mal0.3$ hat zwei Nachkommastellen.`, r`$0.4\mal0.3$ tiene dos decimales.`, r`$0.4\mal0.3$ has two decimal places.`)], [0.7, t('Hier wird multipliziert, nicht addiert.', 'Aquí se multiplica, no se suma.', 'You multiply here, you do not add.')]] }),
        wahl(t(r`Sind $A$ und $B$ unabhängig?`, r`¿Son $A$ y $B$ independientes?`, r`Are $A$ and $B$ independent?`), [t('Ja', 'Sí', 'Yes'), t('Nein', 'No', 'No')], 0, () => (Math.abs(0.4 * 0.3 - 0.12) < 1e-9 ? 0 : 1)),
        zahl(r`$\bed{A}{B}=$`, 0.4, () => 0.12 / 0.3),
      ],
      tipp: t(r`Vergleiche $P(A)\mal P(B)$ mit $P(A\cap B)$.`, r`Compara $P(A)\mal P(B)$ con $P(A\cap B)$.`, r`Compare $P(A)\mal P(B)$ with $P(A\cap B)$.`),
      schritte: [
        s(t('Produkt bilden', 'Formar el producto', 'Form the product'), r`$$0.4\mal0.3=0.12$$`, t(r`Das ist genau $P(A\cap B)$, also sind $A$ und $B$ unabhängig.`, r`Es exactamente $P(A\cap B)$, así que $A$ y $B$ son independientes.`, r`This is exactly $P(A\cap B)$, so $A$ and $B$ are independent.`)),
        s(t('Kontrolle', 'Comprobación', 'Check'), r`$$\bed{A}{B}=\frac{0.12}{0.3}=0.4$$`, t(r`Das ist wieder $P(A)$: Zu wissen, dass $B$ eintritt, ändert nichts.`, r`Es otra vez $P(A)$: saber que ocurre $B$ no cambia nada.`, r`That is $P(A)$ again: knowing that $B$ happens changes nothing.`)),
      ] },
    { id: 'rueckwaerts', niveau: 2, punkte: 3, rechner: false,
      titel: t('Unabhängigkeit nutzen', 'Aprovechar la independencia', 'Using independence'),
      aufgabe: [t(r`$A$ und $B$ sind unabhängig mit $P(A)=0.25$ und $P(B)=0.6$.`, r`$A$ y $B$ son independientes, con $P(A)=0.25$ y $P(B)=0.6$.`, r`$A$ and $B$ are independent with $P(A)=0.25$ and $P(B)=0.6$.`)],
      felder: [
        zahl(r`$P(A\cap B)=$`, 0.15, () => 0.25 * 0.6),
        zahl(t('Weder das eine noch das andere', 'Ni uno ni otro', 'Neither one nor the other'), 0.3, () => 1 - 0.25 - 0.6 + 0.25 * 0.6, { fallen: [[0.15, t(r`$1-0.25-0.6$ reicht nicht: „Beide“ wurde dabei doppelt abgezogen.`, r`$1-0.25-0.6$ no basta: así se resta dos veces «los dos a la vez».`, r`$1-0.25-0.6$ is not enough: it subtracts “both together” twice.`)], [0.85, t('Das ist „nicht beide zusammen“.', 'Eso es «no los dos a la vez».', 'That is “not both together”.')]] }),
      ],
      tipp: t(r`Auch $\ueber{A}$ und $\ueber{B}$ sind dann unabhängig.`, r`Entonces $\ueber{A}$ y $\ueber{B}$ también son independientes.`, r`Then $\ueber{A}$ and $\ueber{B}$ are independent as well.`),
      schritte: [s(t('Beide', 'Los dos', 'Both'), r`$$P(A\cap B)=0.25\mal0.6=0.15$$`), s(t('Keins von beiden', 'Ninguno', 'Neither'), r`$$P(\ueber{A}\cap\ueber{B})=0.75\mal0.4=0.3$$`)] },
  ],
};
