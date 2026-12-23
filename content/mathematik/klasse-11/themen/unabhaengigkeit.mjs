import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const na = r`$\ueber{A}$`, nb = r`$\ueber{B}$`;
const summe = t('Summe', 'Total', 'Total');
const jaNein = [t('Ja', 'Sí', 'Yes'), t('Nein', 'No', 'No')];
const wuerfel = [1, 2, 3, 4, 5, 6];
const P = (...bed) => wuerfel.filter((x) => bed.every((b) => b(x))).length / 6;
const gerade = (x) => x % 2 === 0, unter5 = (x) => x < 5, unter4 = (x) => x < 4;
const frei = (a, b) => (Math.abs(P(a, b) - P(a) * P(b)) < 1e-9 ? 0 : 1);

export default {
  id: 'unabhaengigkeit', reihe: 190, bereich: 'stochastik', farbe: 'petrol', vorher: ['vierfeldertafel'],
  slug: t('stochastische-unabhaengigkeit', 'sucesos-independientes', 'independent-events'),
  titel: t('Stochastische Unabhängigkeit', 'Eventos independientes', 'Independent events'),
  kurz: t(
    'Ändert das eine die Chance des anderen? Prüfen, nutzen und richtig deuten.',
    '¿Cambia uno la probabilidad del otro? Comprobar, aprovechar e interpretar bien.',
    'Does one change the chance of the other? Testing, using and interpreting it correctly.',
  ),
  suche: t(
    'unabhängige abhängige Ereignisse Produktregel Vierfeldertafel ergänzen Ursache Zusammenhang unvereinbar mindestens eines',
    'eventos sucesos dependientes regla del producto completar tabla causa relación incompatibles al menos uno',
    'dependent events product rule complete two-way table cause correlation mutually exclusive at least one',
  ),
  merke: [
    { titel: t('Bedeutung', 'Significado', 'Meaning'), text: [t(r`$A$ und $B$ sind unabhängig, wenn sich die Wahrscheinlichkeit von $A$ nicht ändert, sobald man weiß, dass $B$ eingetreten ist (für $P(B)>0$):`, r`$A$ y $B$ son independientes si la probabilidad de $A$ no cambia al saber que ocurrió $B$ (con $P(B)>0$):`, r`$A$ and $B$ are independent if the probability of $A$ does not change once you know that $B$ has happened (for $P(B)>0$):`), r`$$\bed{A}{B}=P(A)$$`] },
    { titel: t('Test', 'Prueba', 'Test'), text: [t('Unabhängig sind sie genau dann, wenn das Produkt passt:', 'Son independientes exactamente cuando cuadra el producto:', 'They are independent exactly when the product fits:'), r`$$P(A\cap B)=P(A)\mal P(B)$$`, t(r`Dann sind auch $A$ und $\ueber{B}$, $\ueber{A}$ und $B$ sowie $\ueber{A}$ und $\ueber{B}$ unabhängig.`, r`Entonces también son independientes $A$ y $\ueber{B}$, $\ueber{A}$ y $B$, y $\ueber{A}$ y $\ueber{B}$.`, r`Then $A$ and $\ueber{B}$, $\ueber{A}$ and $B$, and $\ueber{A}$ and $\ueber{B}$ are independent as well.`)] },
    { titel: t('Keine Aussage über Ursachen', 'No dice nada de las causas', 'It says nothing about causes'), text: [t('Abhängig heißt nur: Die Anteile in den Gruppen sind verschieden. **Warum** sie es sind, zeigt die Rechnung nicht.', 'Dependiente solo significa que las proporciones de los grupos son distintas. El cálculo no muestra **por qué** lo son.', 'Dependent only means that the proportions in the groups differ. The calculation does not show **why** they differ.')] },
  ],
  beispiel: {
    aufgabe: [t(r`Mias Playlist hat $250$ Lieder. $75$ davon sind älter als zehn Jahre ($A$). $120$ Lieder sind länger als vier Minuten ($B$), darunter $45$ der älteren. Sind $A$ und $B$ unabhängig?`, r`La lista de reproducción de Mia tiene $250$ canciones. $75$ de ellas tienen más de diez años ($A$). $120$ canciones duran más de cuatro minutos ($B$), entre ellas $45$ de las más antiguas. ¿Son independientes $A$ y $B$?`, r`Mia's playlist has $250$ songs. $75$ of them are more than ten years old ($A$). $120$ songs are longer than four minutes ($B$), including $45$ of the older ones. Are $A$ and $B$ independent?`)],
    schritte: [
      s(t('Tafel ausfüllen', 'Completar la tabla', 'Fill in the table'), { tafel: [['', '$B$', nb, summe], ['$A$', '$45$', '$30$', '$75$'], [na, '$75$', '$100$', '$175$'], [summe, '$120$', '$130$', '$250$']] }),
      s(t('Produkt berechnen', 'Calcular el producto', 'Calculate the product'), r`$$\begin{aligned}P(A)\mal P(B)&=\frac{75}{250}\mal\frac{120}{250}\\&=0.3\mal0.48=0.144\end{aligned}$$`),
      s(t('Vergleichen', 'Comparar', 'Compare'), r`$$P(A\cap B)=\frac{45}{250}=0.18$$`, t(r`$0.18\ne0.144$, also sind $A$ und $B$ abhängig.`, r`$0.18\ne0.144$; por tanto, $A$ y $B$ son dependientes.`, r`$0.18\ne0.144$, so $A$ and $B$ are dependent.`)),
      s(t('Deuten', 'Interpretar', 'Interpret'), r`$$\bed{B}{A}=\frac{45}{75}=0.6$$`, t(r`Von den älteren Liedern sind $\pz{60}$ länger als vier Minuten, von allen nur $\pz{48}$. Den Grund dafür zeigt diese Rechnung nicht.`, r`De las canciones más antiguas, el $\pz{60}$ dura más de cuatro minutos; del total, solo el $\pz{48}$. Este cálculo no muestra el motivo.`, r`Of the older songs $\pz{60}$ are longer than four minutes, of all songs only $\pz{48}$. This calculation does not show the reason.`)),
    ],
    antwort: t(r`$A$ und $B$ sind abhängig: Die älteren Lieder auf der Liste sind häufiger länger als vier Minuten.`, r`$A$ y $B$ son dependientes: en esta lista, las canciones más antiguas duran más de cuatro minutos con más frecuencia.`, r`$A$ and $B$ are dependent: the older songs on the list are longer than four minutes more often.`),
  },
  fehler: [
    { titel: t('Unabhängig und unvereinbar verwechselt', 'Confundir independiente con incompatible', 'Confusing independent with mutually exclusive'), text: [t(r`Können $A$ und $B$ nie zusammen eintreten, ist $P(A\cap B)=0$. Haben beide eine positive Wahrscheinlichkeit, sind sie dann sogar abhängig.`, r`Si $A$ y $B$ nunca pueden ocurrir a la vez, $P(A\cap B)=0$. Si los dos tienen probabilidad positiva, entonces son incluso dependientes.`, r`If $A$ and $B$ can never happen together, $P(A\cap B)=0$. If both have a positive probability, they are in fact dependent.`)] },
    { titel: t('Das Produkt immer benutzt', 'Usar siempre el producto', 'Always using the product'), text: [t(r`$P(A)\mal P(B)$ ergibt nur bei unabhängigen Ereignissen $P(A\cap B)$. Sonst brauchst du eine bedingte Wahrscheinlichkeit.`, r`$P(A)\mal P(B)$ solo da $P(A\cap B)$ si los eventos son independientes. Si no, necesitas una probabilidad condicional.`, r`$P(A)\mal P(B)$ only gives $P(A\cap B)$ for independent events. Otherwise you need a conditional probability.`)] },
    { titel: t('Aus Abhängigkeit eine Ursache gemacht', 'Convertir la dependencia en causa', 'Turning dependence into a cause'), text: [t('An Tagen mit viel Eisverkauf gibt es mehr Sonnenbrände. Das Eis ist nicht schuld: Hinter beidem steckt die Sonne.', 'Los días en que se vende mucho helado hay más quemaduras de sol. La culpa no es del helado: detrás de las dos cosas está el sol.', 'On days with high ice cream sales there are more sunburns. The ice cream is not to blame: the sun is behind both.')] },
  ],
  aufgaben: [
    { id: 'ein-wuerfel', niveau: 1, punkte: 3, rechner: false,
      titel: t('Ein Wurf, drei Ereignisse', 'Un lanzamiento, tres eventos', 'One roll, three events'),
      aufgabe: [t(r`Du wirfst einen fairen Würfel einmal. $A$: „gerade Zahl“, $B$: „kleiner als $5$“, $C$: „kleiner als $4$“.`, r`Lanzas un dado equilibrado una vez. $A$: «número par», $B$: «menor que $5$», $C$: «menor que $4$».`, r`You roll a fair die once. $A$: “even number”, $B$: “less than $5$”, $C$: “less than $4$”.`)],
      felder: [
        zahl(r`$P(A\cap B)=$`, 1 / 3, () => P(gerade, unter5), { tol: 0.0034, zeige: r`\frac13`, fallen: [[0.5, t(r`Die $6$ ist gerade, aber nicht kleiner als $5$.`, r`El $6$ es par, pero no es menor que $5$.`, r`$6$ is even but not less than $5$.`)]] }),
        wahl(t(r`Sind $A$ und $B$ unabhängig?`, r`¿Son independientes $A$ y $B$?`, r`Are $A$ and $B$ independent?`), jaNein, 0, () => frei(gerade, unter5), { warum: [null, t(r`Rechne nach: $\frac12\mal\frac23$.`, r`Haz la cuenta: $\frac12\mal\frac23$.`, r`Work it out: $\frac12\mal\frac23$.`)] }),
        wahl(t(r`Sind $A$ und $C$ unabhängig?`, r`¿Son independientes $A$ y $C$?`, r`Are $A$ and $C$ independent?`), jaNein, 1, () => frei(gerade, unter4), { warum: [t(r`Unter $1$, $2$ und $3$ ist nur eine gerade Zahl, nicht die Hälfte.`, r`Entre $1$, $2$ y $3$ solo hay un número par, no la mitad.`, r`Among $1$, $2$ and $3$ only one number is even, not half of them.`), null] }),
      ],
      tipp: t('Zähle die Zahlen, die zu beiden Ereignissen gehören, und vergleiche mit dem Produkt.', 'Cuenta los números que pertenecen a los dos eventos y compara con el producto.', 'Count the numbers that belong to both events and compare with the product.'),
      schritte: [
        s(t(r`$A$ und $B$`, r`$A$ y $B$`, r`$A$ and $B$`), t(r`Zu beiden gehören $2$ und $4$:`, r`A los dos pertenecen $2$ y $4$:`, r`$2$ and $4$ belong to both:`), r`$$P(A\cap B)=\frac26=\frac13$$`, r`$$P(A)\mal P(B)=\frac12\mal\frac23=\frac13$$`, t('Die Werte sind gleich: unabhängig.', 'Los valores coinciden: independientes.', 'The values are equal: independent.')),
        s(t(r`$A$ und $C$`, r`$A$ y $C$`, r`$A$ and $C$`), t(r`Nur die $2$ gehört zu beiden:`, r`Solo el $2$ pertenece a los dos:`, r`Only $2$ belongs to both:`), r`$$P(A\cap C)=\frac16$$`, r`$$P(A)\mal P(C)=\frac12\mal\frac12=\frac14$$`, t('Die Werte sind verschieden: abhängig.', 'Los valores son distintos: dependientes.', 'The values differ: dependent.')),
      ] },
    { id: 'tafel', niveau: 2, punkte: 4, rechner: false,
      titel: t('Zwei Angaben genügen', 'Bastan dos datos', 'Two facts are enough'),
      aufgabe: [t(r`$A$ und $B$ sind unabhängig. Bekannt sind nur $P(A)=0.2$ und $P(\ueber{A}\cap\ueber{B})=0.36$. Bestimme die gesuchten Werte.`, r`$A$ y $B$ son independientes. Solo se conocen $P(A)=0.2$ y $P(\ueber{A}\cap\ueber{B})=0.36$. Halla los valores que se piden.`, r`$A$ and $B$ are independent. You only know $P(A)=0.2$ and $P(\ueber{A}\cap\ueber{B})=0.36$. Find the values asked for.`),
        { tafel: [['', '$B$', nb, summe], ['$A$', '?', '', '$0.2$'], [na, '?', '$0.36$', ''], [summe, '', '?', '$1$']] }],
      felder: [
        zahl(r`$P(\ueber{B})=$`, 0.45, (m) => m.nullstellen((q) => 0.8 * q - 0.36, 0, 1)[0], { fallen: [[0.288, t(r`Teile durch $P(\ueber{A})$, statt zu multiplizieren.`, r`Divide entre $P(\ueber{A})$ en lugar de multiplicar.`, r`Divide by $P(\ueber{A})$ instead of multiplying.`)], [0.55, t(r`Das ist $P(B)$.`, r`Eso es $P(B)$.`, r`That is $P(B)$.`)]] }),
        zahl(r`$P(A\cap B)=$`, 0.11, (m) => 0.2 * (1 - m.nullstellen((q) => 0.8 * q - 0.36, 0, 1)[0]), { fallen: [[0.09, t(r`Das ist $P(A\cap\ueber{B})$.`, r`Eso es $P(A\cap\ueber{B})$.`, r`That is $P(A\cap\ueber{B})$.`)]] }),
        zahl(r`$P(\ueber{A}\cap B)=$`, 0.44, () => 1 - 0.2 - 0.36),
      ],
      tipp: t(r`Auch $\ueber{A}$ und $\ueber{B}$ sind unabhängig. Beginne mit $P(\ueber{A})$.`, r`También $\ueber{A}$ y $\ueber{B}$ son independientes. Empieza con $P(\ueber{A})$.`, r`$\ueber{A}$ and $\ueber{B}$ are independent as well. Start with $P(\ueber{A})$.`),
      schritte: [
        s(t('Gegenereignisse nutzen', 'Usar los eventos contrarios', 'Use the complements'), r`$$P(\ueber{A})=1-0.2=0.8$$`, r`$$P(\ueber{B})=\frac{0.36}{0.8}=0.45$$`),
        s(t('Produkt bilden', 'Formar el producto', 'Form the product'), r`$$P(B)=1-0.45=0.55$$`, r`$$P(A\cap B)=0.2\mal0.55=0.11$$`),
        s(t('Zeile ergänzen', 'Completar la fila', 'Complete the row'), r`$$P(\ueber{A}\cap B)=0.8-0.36=0.44$$`, { tafel: [['', '$B$', nb, summe], ['$A$', '$0.11$', '$0.09$', '$0.2$'], [na, '$0.44$', '$0.36$', '$0.8$'], [summe, '$0.55$', '$0.45$', '$1$']] }),
      ] },
    { id: 'rauchmelder', niveau: 2, punkte: 4, rechner: true,
      titel: t('Zwei Rauchmelder', 'Dos detectores de humo', 'Two smoke alarms'),
      aufgabe: [t(r`In einem Flur hängen zwei Rauchmelder. Bei Rauch schlägt der erste mit der Wahrscheinlichkeit $0.95$ an, der zweite mit $0.9$, unabhängig voneinander. Es brennt.`, r`En un pasillo hay dos detectores de humo. Si hay humo, el primero se activa con probabilidad $0.95$ y el segundo con $0.9$, de forma independiente. Hay un incendio.`, r`There are two smoke alarms in a hallway. When there is smoke, the first goes off with probability $0.95$ and the second with $0.9$, independently of each other. There is a fire.`)],
      felder: [
        zahl(t('Mindestens einer schlägt an', 'Se activa al menos uno', 'At least one goes off'), 0.995, () => { let n = 0; for (let i = 0; i < 100; i++) for (let j = 0; j < 10; j++) n += i < 95 || j < 9; return n / 1000; }, { tol: 0.0004, fallen: [[0.855, t('Das ist „beide“. Einer genügt.', 'Eso es «los dos». Basta con uno.', 'That is “both”. One is enough.')], [0.14, t('Das ist „genau einer“.', 'Eso es «exactamente uno».', 'That is “exactly one”.')]] }),
        wahl(t(r`Was gibt der Term $1-0.95\mal0.9$ an? Die Wahrscheinlichkeit, dass …`, r`¿Qué indica la expresión $1-0.95\mal0.9$? La probabilidad de que…`, r`What does the expression $1-0.95\mal0.9$ give? The probability that …`), [t('beide versagen.', 'fallen los dos.', 'both fail.'), t('mindestens einer versagt.', 'falle al menos uno.', 'at least one fails.'), t('mindestens einer anschlägt.', 'se active al menos uno.', 'at least one goes off.'), t('genau einer versagt.', 'falle exactamente uno.', 'exactly one fails.')], 1,
          () => { const q = [(a, b) => !a && !b, (a, b) => !a || !b, (a, b) => a || b, (a, b) => a !== b].map((p) => { let n = 0; for (let i = 0; i < 100; i++) for (let j = 0; j < 10; j++) n += p(i < 95, j < 9); return n / 1000; }); return q.findIndex((x) => Math.abs(x - (1 - 0.95 * 0.9)) < 1e-9); },
          { warum: [t(r`Das wäre $0.05\mal0.1$.`, r`Eso sería $0.05\mal0.1$.`, r`That would be $0.05\mal0.1$.`), null, t(r`Das wäre $1-0.05\mal0.1$.`, r`Eso sería $1-0.05\mal0.1$.`, r`That would be $1-0.05\mal0.1$.`), t('Auch wenn beide versagen, schlagen nicht beide an.', 'Si fallan los dos, también se cumple que no se activan los dos.', 'If both fail, it is also true that not both go off.')] }),
      ],
      tipp: t(r`$0.95\mal0.9$ gehört zu „beide schlagen an“. Was ist das Gegenteil davon?`, r`$0.95\mal0.9$ corresponde a «se activan los dos». ¿Qué es lo contrario?`, r`$0.95\mal0.9$ belongs to “both go off”. What is the opposite of that?`),
      schritte: [
        s(t('Beide versagen', 'Fallan los dos', 'Both fail'), r`$$0.05\mal0.1=0.005$$`),
        s(t('Mindestens einer schlägt an', 'Se activa al menos uno', 'At least one goes off'), r`$$1-0.005=0.995$$`),
        s(t('Term deuten', 'Interpretar la expresión', 'Interpret the expression'), t(r`$0.95\mal0.9=0.855$ ist die Wahrscheinlichkeit für „beide schlagen an“. $1-0.855=0.145$ gehört zum Gegenteil: „Mindestens einer versagt.“`, r`$0.95\mal0.9=0.855$ es la probabilidad de «se activan los dos». $1-0.855=0.145$ corresponde a lo contrario: «Falla al menos uno».`, r`$0.95\mal0.9=0.855$ is the probability of “both go off”. $1-0.855=0.145$ belongs to the opposite: “At least one fails.”`)),
      ] },
    { id: 'retouren', niveau: 2, punkte: 5, rechner: true,
      titel: t('An einer anderen Station zurück', 'Devueltas en otra estación', 'Returned to another station'),
      aufgabe: [t(r`Ein Verleih von Stadträdern wertet $600$ Fahrten aus. $150$ davon waren am Wochenende ($A$). Bei $96$ Fahrten wurde das Rad an einer anderen Station zurückgegeben ($B$), $42$ dieser Fahrten waren am Wochenende.`, r`Un servicio de bicicletas públicas analiza $600$ viajes. $150$ fueron en fin de semana ($A$). En $96$ viajes la bicicleta se devolvió en otra estación ($B$), y $42$ de esos viajes fueron en fin de semana.`, r`A city bike scheme analyses $600$ rides. $150$ of them were at the weekend ($A$). On $96$ rides the bike was returned to another station ($B$), and $42$ of these rides were at the weekend.`)],
      felder: [
        zahl(t(r`Wie viele Wochenendfahrten mit $B$ wären zu erwarten, wenn der Wochentag keine Rolle spielte?`, r`¿Cuántos viajes de fin de semana con $B$ serían de esperar si el día no influyera?`, r`How many weekend rides with $B$ would you expect if the day made no difference?`), 24, (m) => m.nullstellen((x) => x / 150 - 96 / 600, 0, 150)[0], { fallen: [[48, t('Das wäre die Hälfte. Am Wochenende war aber nur ein Viertel der Fahrten.', 'Eso sería la mitad. Pero en fin de semana fue solo una cuarta parte de los viajes.', 'That would be half. But only a quarter of the rides were at the weekend.'), () => 96 / 2]] }),
        zahl(t(r`Tatsächlicher Anteil von $B$ am Wochenende`, r`Proporción real de $B$ en fin de semana`, r`Actual proportion of $B$ at the weekend`), 0.28, () => 42 / 150, { fallen: [[0.07, t(r`Das ist $P(A\cap B)$. Teile durch die Zahl der Wochenendfahrten.`, r`Eso es $P(A\cap B)$. Divide entre el número de viajes de fin de semana.`, r`That is $P(A\cap B)$. Divide by the number of weekend rides.`), () => 42 / 600], [0.4375, t(r`Das ist $\bed{A}{B}$: Du hast durch die Fahrten mit $B$ geteilt.`, r`Eso es $\bed{A}{B}$: dividiste entre los viajes con $B$.`, r`That is $\bed{A}{B}$: you divided by the rides with $B$.`), () => 42 / 96]] }),
        zahl(t(r`Tatsächlicher Anteil von $B$ an den anderen Tagen`, r`Proporción real de $B$ en los demás días`, r`Actual proportion of $B$ on the other days`), 0.12, () => (96 - 42) / (600 - 150), { fallen: [[0.09, t(r`Teile durch die Fahrten an den anderen Tagen, nicht durch alle $600$.`, r`Divide entre los viajes de los demás días, no entre los $600$.`, r`Divide by the rides on the other days, not by all $600$.`), () => (96 - 42) / 600]] }),
        wahl(t('Welcher Schluss ist erlaubt?', '¿Qué conclusión es válida?', 'Which conclusion is allowed?'), [t('Am Wochenende machen die Leute längere Ausflüge, deshalb kommt das häufiger vor.', 'En fin de semana la gente hace excursiones más largas; por eso ocurre más a menudo.', 'People go on longer trips at the weekend, so it happens more often.'), t('Die Merkmale sind abhängig. Der Grund bleibt offen.', 'Las características son dependientes. La causa queda abierta.', 'The features are dependent. The reason remains open.'), t('Die Merkmale sind unabhängig.', 'Las características son independientes.', 'The features are independent.')], 1, 'begriff',
          { warum: [t('Das klingt plausibel, steht aber nicht in den Daten. Vielleicht sind am Wochenende nur die Stationen voll.', 'Suena razonable, pero no está en los datos. Quizá en fin de semana solo están llenas las estaciones.', 'That sounds plausible, but it is not in the data. Perhaps the stations are simply full at the weekend.'), null, t('Dann müssten die beiden Anteile gleich groß sein.', 'Entonces las dos proporciones tendrían que ser iguales.', 'Then the two proportions would have to be equal.')] }),
      ],
      tipp: t(r`Berechne zuerst, bei welchem Anteil aller Fahrten $B$ eintritt.`, r`Calcula primero en qué proporción de todos los viajes ocurre $B$.`, r`First calculate in what proportion of all rides $B$ happens.`),
      schritte: [
        s(t('Ohne Einfluss des Tages', 'Si el día no influyera', 'If the day made no difference'), t('Am Wochenende gälte derselbe Anteil wie insgesamt:', 'En fin de semana valdría la misma proporción que en total:', 'The same proportion as overall would hold at the weekend:'), r`$$P(B)=\frac{96}{600}=0.16$$`, r`$$150\mal0.16=24$$`),
        s(t('Tatsächliche Anteile', 'Proporciones reales', 'Actual proportions'), r`$$\bed{B}{A}=\frac{42}{150}=0.28$$`, r`$$\begin{aligned}96-42&=54\\600-150&=450\end{aligned}$$`, r`$$\bed{B}{\ueber{A}}=\frac{54}{450}=0.12$$`),
        s(t('Schließen', 'Concluir', 'Conclude'), t(r`$\pz{28}$ und $\pz{12}$ sind deutlich verschieden. In diesen Daten sind die Merkmale abhängig. Über die Ursache sagt das nichts.`, r`El $\pz{28}$ y el $\pz{12}$ son claramente distintos. En estos datos, las características son dependientes. Eso no dice nada sobre la causa.`, r`$\pz{28}$ and $\pz{12}$ are clearly different. In these data the features are dependent. That says nothing about the cause.`)),
      ] },
    { id: 'gesucht', niveau: 3, punkte: 4, rechner: false,
      titel: t('Unabhängig oder unvereinbar?', '¿Independientes o incompatibles?', 'Independent or mutually exclusive?'),
      aufgabe: [t(r`Bekannt sind $P(A)=0.25$ und $P(A\cup B)=0.7$. Bestimme $P(B)$ in zwei verschiedenen Fällen.`, r`Se conocen $P(A)=0.25$ y $P(A\cup B)=0.7$. Halla $P(B)$ en dos casos distintos.`, r`You know $P(A)=0.25$ and $P(A\cup B)=0.7$. Find $P(B)$ in two different cases.`)],
      felder: [
        zahl(t(r`$A$ und $B$ treten nie zusammen ein: $P(B)=$`, r`$A$ y $B$ nunca ocurren a la vez: $P(B)=$`, r`$A$ and $B$ never happen together: $P(B)=$`), 0.45, () => 0.7 - 0.25),
        zahl(t(r`$A$ und $B$ sind unabhängig: $P(B)=$`, r`$A$ y $B$ son independientes: $P(B)=$`, r`$A$ and $B$ are independent: $P(B)=$`), 0.6, (m) => m.nullstellen((p) => 1 - (1 - 0.25) * (1 - p) - 0.7, 0, 1)[0], { fallen: [[0.45, t(r`Bei Unabhängigkeit können beide zusammen eintreten. Ziehe $P(A\cap B)$ ab.`, r`Si son independientes, pueden ocurrir los dos a la vez. Resta $P(A\cap B)$.`, r`If they are independent, both can happen together. Subtract $P(A\cap B)$.`)], [0.4, t(r`Das ist $P(\ueber{B})$.`, r`Eso es $P(\ueber{B})$.`, r`That is $P(\ueber{B})$.`)]] }),
      ],
      tipp: t(r`Nutze $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. Was ist $P(A\cap B)$ in jedem Fall?`, r`Usa $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. ¿Cuánto vale $P(A\cap B)$ en cada caso?`, r`Use $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. What is $P(A\cap B)$ in each case?`),
      schritte: [
        s(t('Nie zusammen', 'Nunca a la vez', 'Never together'), t(r`Dann ist $P(A\cap B)=0$:`, r`Entonces $P(A\cap B)=0$:`, r`Then $P(A\cap B)=0$:`), r`$$P(B)=0.7-0.25=0.45$$`),
        s(t('Unabhängig', 'Independientes', 'Independent'), t(r`Mit $p=P(B)$ ist $P(A\cap B)=0.25p$:`, r`Con $p=P(B)$ se tiene $P(A\cap B)=0.25p$:`, r`With $p=P(B)$ we have $P(A\cap B)=0.25p$:`), r`$$0.25+p-0.25p=0.7$$`, r`$$0.75p=0.45\RA p=0.6$$`),
      ] },
  ],
};
