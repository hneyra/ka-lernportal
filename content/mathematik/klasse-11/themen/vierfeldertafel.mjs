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
    'probabilidad condicional independencia independientes intersección proporción prueba falso positivo',
    'conditional probability independent independence intersection proportion test false positive',
  ),
  merke: [
    { titel: t('Die Tafel', 'La tabla', 'The table'), text: [t(r`In der Mitte stehen Anteile an **allen**, zum Beispiel $P(A\cap B)$. Zeilen und Spalten addieren sich zu den Rändern, unten rechts steht $1$.`, r`En el centro van proporciones del **total**, por ejemplo $P(A\cap B)$. Cada fila y cada columna suma el valor de su borde; abajo a la derecha va $1$.`, r`The middle shows shares of **everyone**, for example $P(A\cap B)$. Rows and columns add up to the margins, and the bottom right is $1$.`)] },
    { titel: t('Bedingte Wahrscheinlichkeit', 'Probabilidad condicional', 'Conditional probability'), text: [t(r`Wahrscheinlichkeit von $A$, wenn $B$ schon feststeht ($P(B)>0$):`, r`Probabilidad de $A$ cuando ya se sabe que ocurre $B$ ($P(B)>0$):`, r`Probability of $A$ when $B$ is already known ($P(B)>0$):`), r`$$\bed{A}{B}=\frac{P(A\cap B)}{P(B)}$$`] },
    { titel: t('Unabhängigkeit', 'Independencia', 'Independence'), text: [t(r`$A$ und $B$ sind genau dann unabhängig, wenn gilt:`, r`$A$ y $B$ son independientes exactamente cuando se cumple:`, r`$A$ and $B$ are independent exactly when:`), r`$$P(A\cap B)=P(A)\mal P(B)$$`] },
  ],
  beispiel: {
    aufgabe: [t(r`An einer Schule spielen $\pz{40}$ ein Instrument ($A$). Im Chor ($B$) singen $\pz{35}$ derer, die ein Instrument spielen, und $\pz{10}$ der anderen. Welcher Anteil des Chors spielt ein Instrument?`, r`En una escuela, el $\pz{40}$ toca un instrumento ($A$). En el coro ($B$) canta el $\pz{35}$ de quienes tocan un instrumento y el $\pz{10}$ de quienes no tocan ninguno. ¿Qué proporción del coro toca un instrumento?`, r`At a school, $\pz{40}$ of pupils play an instrument ($A$). The choir ($B$) includes $\pz{35}$ of the pupils who play an instrument and $\pz{10}$ of those who do not. What proportion of the choir plays an instrument?`)],
    schritte: [
      s(t('Anteile an allen berechnen', 'Calcular proporciones del total', 'Calculate shares of everyone'), r`$$P(A\cap B)=0.4\mal0.35=0.14$$`, r`$$P(\ueber{A}\cap B)=0.6\mal0.1=0.06$$`),
      s(t('Tafel ausfüllen', 'Completar la tabla', 'Fill in the table'), { tafel: [['', '$B$', nb, summe], ['$A$', '$0.14$', '$0.26$', '$0.4$'], [na, '$0.06$', '$0.54$', '$0.6$'], [summe, '$0.2$', '$0.8$', '$1$']] }),
      s(t('Bedingte Wahrscheinlichkeit', 'Probabilidad condicional', 'Conditional probability'), r`$$\bed{A}{B}=\frac{0.14}{0.2}=0.7$$`),
      s(t('Unabhängig?', '¿Independientes?', 'Independent?'), t(r`$0.4\mal0.2=0.08$, aber $P(A\cap B)=0.14$. Die Merkmale sind also abhängig.`, r`$0.4\mal0.2=0.08$, pero $P(A\cap B)=0.14$. Las características son, pues, dependientes.`, r`$0.4\mal0.2=0.08$, but $P(A\cap B)=0.14$. So the features are dependent.`)),
    ],
    antwort: t(r`Im Chor spielen $\pz{70}$ ein Instrument, in der ganzen Schule nur $\pz{40}$.`, r`En el coro, el $\pz{70}$ toca un instrumento; en toda la escuela, solo el $\pz{40}$.`, r`In the choir $\pz{70}$ play an instrument, in the whole school only $\pz{40}$.`),
  },
  fehler: [
    { titel: t('Bedingte Anteile in die Tafel schreiben', 'Escribir proporciones condicionales en la tabla', 'Writing conditional shares in the table'), text: [t(r`Die $\pz{35}$ aus dem Beispiel gelten nur für eine Gruppe. In die Tafel gehört der Anteil an allen: $0.4\mal0.35$.`, r`El $\pz{35}$ del ejemplo solo vale para un grupo. En la tabla va la proporción del total: $0.4\mal0.35$.`, r`The $\pz{35}$ in the example applies to one group only. The table needs the share of everyone: $0.4\mal0.35$.`)] },
    { titel: t('Bedingung und Ereignis vertauschen', 'Intercambiar condición y suceso', 'Swapping condition and event'), text: [t(r`$\bed{A}{B}$ und $\bed{B}{A}$ sind verschieden. Im Nenner steht immer das, was schon feststeht.`, r`$\bed{A}{B}$ y $\bed{B}{A}$ son distintas. En el denominador va siempre lo que ya se sabe.`, r`$\bed{A}{B}$ and $\bed{B}{A}$ are different. The denominator is always what is already known.`)] },
    { titel: t('Unabhängig heißt nicht unvereinbar', 'Independiente no es incompatible', 'Independent is not mutually exclusive'), text: [t('Unabhängige Ereignisse können gut zusammen auftreten. Das eine ändert nur nichts an der Chance des anderen.', 'Dos sucesos independientes pueden ocurrir juntos. Solo que uno no cambia la probabilidad del otro.', 'Independent events can happen together. One just does not change the chance of the other.')] },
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
