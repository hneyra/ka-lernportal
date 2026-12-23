import { t, r, s, zahl, wahl, kumuliert } from '../../../helfer.mjs';

/** Summe von P(X=k) für k von a bis b, aus der Versuch für Versuch aufgebauten Verteilung */
const summe = (m, n, p, a, b) => m.kette(n, p).slice(a, b + 1).reduce((x, y) => x + y, 0);
/** kleinstes k mit P(X≥k) ≤ α und größtes k mit P(X≤k) ≤ α */
const abK = (m, n, p, alpha) => { for (let k = 0; k <= n; k++) if (summe(m, n, p, k, n) <= alpha) return k; return NaN; };
const bisK = (m, n, p, alpha) => { for (let k = n; k >= 0; k--) if (summe(m, n, p, 0, k) <= alpha) return k; return NaN; };
const tafel = (F, von, bis) => ({ tabelle: [[r`$k$`, r`$P(X\le k)$`], ...Array.from({ length: bis - von + 1 }, (_, i) => [`$${von + i}$`, `$${F(von + i)}$`])] });
const minusEins = (x) => (1 - Number(x)).toFixed(4);

const geige = kumuliert(20, 0.5), mensa = kumuliert(25, 0.3), radio = kumuliert(20, 0.6), becher = kumuliert(25, 0.2), becherNeu = kumuliert(25, 0.4);

export default {
  id: 'hypothesentest', reihe: 130, bereich: 'stochastik', farbe: 'rot', vorher: ['binomialverteilung'],
  slug: t('hypothesentest', 'contraste-de-hipotesis', 'hypothesis-test'),
  titel: t('Hypothesentest', 'Contraste de hipótesis', 'Hypothesis test'),
  kurz: t(
    'Mit einer Stichprobe eine Vermutung prüfen: Hypothesen, Ablehnungsbereich und die zwei möglichen Fehler.',
    'Poner a prueba una suposición con una muestra: hipótesis, región de rechazo y los dos errores posibles.',
    'Testing a claim with a sample: hypotheses, critical region and the two possible errors.',
  ),
  suche: t(
    'Nullhypothese Gegenhypothese Signifikanzniveau Ablehnungsbereich Annahmebereich Fehler erster zweiter Art Alphafehler Betafehler Irrtumswahrscheinlichkeit rechtsseitig linksseitig Stichprobe',
    'prueba de hipótesis nula alternativa nivel de significación región crítica error tipo I II unilateral cola muestra',
    'null alternative hypothesis significance level critical rejection region type I II error one-tailed one-sided sample',
  ),
  merke: [
    { titel: t('Zwei Hypothesen', 'Dos hipótesis', 'Two hypotheses'), text: [
      t(r`Die **Nullhypothese** $H_0$ ist die Annahme, die geprüft wird. Die **Gegenhypothese** $H_1$ ist die Vermutung, für die man Belege sucht. Vermutet man „mehr als $\pz{30}$“, dann gilt $H_1\colon\ p>0.3$ und $H_0\colon\ p\le0.3$.`, r`La **hipótesis nula** $H_0$ es la suposición que se pone a prueba. La **hipótesis alternativa** $H_1$ es la sospecha para la que se buscan pruebas. Si se sospecha «más del $\pz{30}$», entonces $H_1\colon\ p>0.3$ y $H_0\colon\ p\le0.3$.`, r`The **null hypothesis** $H_0$ is the assumption being tested. The **alternative hypothesis** $H_1$ is the claim you are looking for evidence for. If you suspect “more than $\pz{30}$”, then $H_1\colon\ p>0.3$ and $H_0\colon\ p\le0.3$.`),
    ] },
    { titel: t('Ablehnungsbereich', 'Región de rechazo', 'Critical region'), text: [
      t(r`Rechne mit der Grenze von $H_0$, hier $p=0.3$. Gesucht sind Ergebnisse, die dann sehr selten sind und für $H_1$ sprechen. Zusammen dürfen sie höchstens die Wahrscheinlichkeit $\alpha$ haben. Das **Signifikanzniveau** $\alpha$ legt man vorher fest, oft $\pz{5}$.`, r`Calcula con el límite de $H_0$, aquí $p=0.3$. Se buscan resultados que entonces serían muy raros y que apuntan a $H_1$. Todos juntos pueden tener como máximo la probabilidad $\alpha$. El **nivel de significación** $\alpha$ se fija antes, a menudo $\pz{5}$.`, r`Work with the boundary value of $H_0$, here $p=0.3$. You are looking for results that would then be very rare and that point towards $H_1$. Together they may have probability $\alpha$ at most. The **significance level** $\alpha$ is fixed in advance, often $\pz{5}$.`),
      t(r`Bei $H_1\colon\ p>p_0$ liegt der Bereich rechts: Suche das kleinste $k$ mit`, r`Con $H_1\colon\ p>p_0$ la región está a la derecha: busca el menor $k$ con`, r`For $H_1\colon\ p>p_0$ the region is on the right: find the smallest $k$ with`),
      r`$$\begin{aligned}P(X\ge k)&=1-P(X\le k-1)\\&\le\alpha\end{aligned}$$`,
      t(r`Bei $H_1\colon\ p<p_0$ liegt er links: Suche das größte $k$ mit $P(X\le k)\le\alpha$.`, r`Con $H_1\colon\ p<p_0$ está a la izquierda: busca el mayor $k$ con $P(X\le k)\le\alpha$.`, r`For $H_1\colon\ p<p_0$ it is on the left: find the largest $k$ with $P(X\le k)\le\alpha$.`),
    ] },
    { titel: t('Zwei mögliche Fehler', 'Dos errores posibles', 'Two possible errors'), text: [
      { tafel: [['', t(r`$H_0$ stimmt`, r`$H_0$ es cierta`, r`$H_0$ is true`), t(r`$H_0$ ist falsch`, r`$H_0$ es falsa`, r`$H_0$ is false`)],
        [t(r`$H_0$ abgelehnt`, r`se rechaza $H_0$`, r`$H_0$ rejected`), t('Fehler erster Art', 'error de tipo I', 'type I error'), t('richtig', 'correcto', 'correct')],
        [t(r`$H_0$ nicht abgelehnt`, r`no se rechaza $H_0$`, r`$H_0$ not rejected`), t('richtig', 'correcto', 'correct'), t('Fehler zweiter Art', 'error de tipo II', 'type II error')]] },
    ] },
    { titel: t('Was man schließen darf', 'Qué se puede concluir', 'What you may conclude'), text: [
      t(r`Ein Test beweist nichts. Wird $H_0$ abgelehnt, dann passt das Ergebnis schlecht zu $H_0$. Wird $H_0$ nicht abgelehnt, dann reichen die Daten nicht aus. $H_0$ kann trotzdem falsch sein.`, r`Un contraste no demuestra nada. Si se rechaza $H_0$, el resultado encaja mal con $H_0$. Si no se rechaza $H_0$, los datos no son suficientes. Aun así, $H_0$ puede ser falsa.`, r`A test does not prove anything. If $H_0$ is rejected, the result does not fit $H_0$ well. If $H_0$ is not rejected, the data are not strong enough. $H_0$ may still be false.`),
    ] },
  ],
  beispiel: {
    aufgabe: [
      t(r`Nora sagt, sie höre, ob eine Geige alt oder neu ist. Sie hört $20$ kurze Aufnahmen und urteilt jedes Mal. Ab wie vielen richtigen Urteilen glaubt man ihr auf dem Niveau $\alpha=\pz{5}$, dass sie nicht nur rät?`, r`Nora dice que distingue de oído si un violín es antiguo o nuevo. Escucha $20$ grabaciones cortas y responde cada vez. ¿A partir de cuántos aciertos se le cree, con nivel $\alpha=\pz{5}$, que no está adivinando?`, r`Nora says she can hear whether a violin is old or new. She listens to $20$ short recordings and gives a verdict each time. From how many correct verdicts on do we believe, at the level $\alpha=\pz{5}$, that she is not just guessing?`),
      tafel(geige, 12, 15)],
    schritte: [
      s(t('Hypothesen', 'Hipótesis', 'Hypotheses'), t(r`Wer rät, liegt mit $p=0.5$ richtig. $H_0\colon\ p\le0.5$ und $H_1\colon\ p>0.5$.`, r`Quien adivina acierta con $p=0.5$. $H_0\colon\ p\le0.5$ y $H_1\colon\ p>0.5$.`, r`Someone who guesses is right with $p=0.5$. $H_0\colon\ p\le0.5$ and $H_1\colon\ p>0.5$.`)),
      s(t('Verteilung an der Grenze', 'Distribución en el límite', 'Distribution at the boundary'), t(r`$X$ ist die Zahl der richtigen Urteile. Für $p=0.5$ ist $X$ binomialverteilt mit $n=20$. Viele richtige Urteile sprechen gegen $H_0$, der Bereich liegt also rechts.`, r`$X$ es el número de aciertos. Para $p=0.5$, $X$ sigue una distribución binomial con $n=20$. Muchos aciertos hablan en contra de $H_0$; por tanto, la región está a la derecha.`, r`$X$ is the number of correct verdicts. For $p=0.5$, $X$ is binomially distributed with $n=20$. Many correct verdicts speak against $H_0$, so the region is on the right.`)),
      s(t('Grenze suchen', 'Buscar el límite', 'Find the boundary'), `$$\\begin{aligned}P(X\\ge14)&=1-${geige(13)}\\\\&=${minusEins(geige(13))}\\end{aligned}$$`, `$$\\begin{aligned}P(X\\ge15)&=1-${geige(14)}\\\\&=${minusEins(geige(14))}\\end{aligned}$$`, t(r`$14$ ist noch zu häufig, ab $15$ bleibt man unter $0.05$.`, r`Con $14$ todavía es demasiado frecuente; a partir de $15$ se queda por debajo de $0.05$.`, r`$14$ is still too likely, from $15$ on you stay below $0.05$.`)),
    ],
    bild: {
      binomial: { n: 20, p: 0.5, an: [15, 16, 17, 18, 19, 20] },
      alt: t('Histogramm der richtigen Urteile von 0 bis 20 beim Raten, mit dem Gipfel bei 10. Die kleinen Säulen ab 15 sind hervorgehoben.', 'Histograma de los aciertos de 0 a 20 al adivinar, con el máximo en 10. Las barras pequeñas a partir de 15 están destacadas.', 'Histogram of the number of correct verdicts from 0 to 20 when guessing, with its peak at 10. The small bars from 15 on are highlighted.'),
    },
    antwort: t(r`Ab $15$ richtigen Urteilen wird $H_0$ abgelehnt. Bei $14$ oder weniger reicht das Ergebnis nicht aus.`, r`A partir de $15$ aciertos se rechaza $H_0$. Con $14$ o menos, el resultado no es suficiente.`, r`From $15$ correct verdicts on, $H_0$ is rejected. With $14$ or fewer the result is not strong enough.`),
  },
  fehler: [
    { titel: t('Um eins verrutscht', 'Desplazarse en uno', 'Off by one'), text: [t(r`$P(X\ge k)$ ist $1-P(X\le k-1)$, nicht $1-P(X\le k)$. Das Ergebnis $k$ selbst gehört dazu.`, r`$P(X\ge k)$ es $1-P(X\le k-1)$, no $1-P(X\le k)$. El propio resultado $k$ también cuenta.`, r`$P(X\ge k)$ is $1-P(X\le k-1)$, not $1-P(X\le k)$. The result $k$ itself is included.`)] },
    { titel: t(r`„$H_0$ ist bewiesen“`, r`«$H_0$ está demostrada»`, r`“$H_0$ has been proved”`), text: [t(r`Nicht abgelehnt heißt nur: Es gibt keinen ausreichenden Beleg dagegen. Eine größere Stichprobe könnte anders ausgehen.`, r`No rechazar solo significa que no hay pruebas suficientes en contra. Una muestra mayor podría dar otro resultado.`, r`Not rejected only means that there is not enough evidence against it. A larger sample could turn out differently.`)] },
    { titel: t('Nur ein Ergebnis betrachtet', 'Mirar un solo resultado', 'Looking at a single result'), text: [t(r`Vergleiche nicht $P(X=k)$ mit $\alpha$. Es zählt die Summe über den ganzen Bereich.`, r`No compares $P(X=k)$ con $\alpha$. Lo que cuenta es la suma de toda la región.`, r`Do not compare $P(X=k)$ with $\alpha$. What counts is the sum over the whole region.`)] },
  ],
  aufgaben: [
    { id: 'welche-hypothese', niveau: 1, punkte: 3, rechner: false,
      titel: t('Die passenden Hypothesen', 'Las hipótesis adecuadas', 'The right hypotheses'),
      aufgabe: [t(r`Bisher keimen $\pz{70}$ der Samen einer Sonnenblumensorte. Eine Gärtnerin lagert die Samen jetzt kühler und vermutet, dass dadurch mehr Samen keimen. Sie sät $50$ davon aus. $p$ ist die Wahrscheinlichkeit, dass ein kühl gelagerter Samen keimt.`, r`Hasta ahora germina el $\pz{70}$ de las semillas de una variedad de girasol. Una jardinera guarda ahora las semillas en un lugar más frío y sospecha que así germinan más. Siembra $50$ de ellas. $p$ es la probabilidad de que germine una semilla guardada en frío.`, r`So far $\pz{70}$ of the seeds of a type of sunflower germinate. A gardener now stores the seeds in a cooler place and suspects that more seeds germinate this way. She sows $50$ of them. $p$ is the probability that a seed stored in the cool place germinates.`)],
      felder: [
        wahl(t('Für welche Hypothese sucht sie Belege?', '¿Para qué hipótesis busca pruebas?', 'Which hypothesis is she looking for evidence for?'), ['$p=0.7$', '$p<0.7$', '$p>0.7$', '$p>0.5$'], 2, 'begriff', { warum: [
          t('So wäre es, wenn das kühle Lagern nichts ändert.', 'Eso sería así si el frío no cambiara nada.', 'That would be the case if cool storage changed nothing.'),
          t(r`Dann würden weniger Samen keimen. Sie vermutet das Gegenteil.`, r`Entonces germinarían menos semillas. Ella sospecha lo contrario.`, r`Then fewer seeds would germinate. She suspects the opposite.`),
          null,
          t(r`Verglichen wird mit dem bisherigen Anteil, nicht mit der Hälfte.`, r`Se compara con la proporción anterior, no con la mitad.`, r`The comparison is with the previous proportion, not with one half.`),
        ] }),
        wahl(t(r`Welche Ergebnisse sprechen gegen $H_0$?`, r`¿Qué resultados hablan en contra de $H_0$?`, r`Which results speak against $H_0$?`), [t('Sehr wenige gekeimte Samen', 'Muy pocas semillas germinadas', 'Very few germinated seeds'), t(r`Ungefähr $35$ gekeimte Samen`, r`Unas $35$ semillas germinadas`, r`About $35$ germinated seeds`), t('Sehr viele gekeimte Samen', 'Muchísimas semillas germinadas', 'Very many germinated seeds')], 2, 'begriff', { warum: [
          t(r`Wenige gekeimte Samen passen zu $p\le0.7$, also zu $H_0$.`, r`Pocas semillas germinadas encajan con $p\le0.7$, es decir, con $H_0$.`, r`Few germinated seeds fit $p\le0.7$, which is $H_0$.`),
          t(r`$35$ von $50$ sind genau $\pz{70}$. Das passt gut zu $H_0$.`, r`$35$ de $50$ son justo el $\pz{70}$. Eso encaja bien con $H_0$.`, r`$35$ out of $50$ is exactly $\pz{70}$. That fits $H_0$ well.`), null] }),
        wahl(t('Was wäre hier ein Fehler erster Art?', '¿Cuál sería aquí un error de tipo I?', 'What would be a type I error here?'), [
          t(r`Das kühle Lagern hilft, aber $H_0$ wird nicht abgelehnt.`, r`El frío ayuda, pero no se rechaza $H_0$.`, r`Cool storage helps, but $H_0$ is not rejected.`),
          t(r`Das kühle Lagern hilft nicht, aber $H_0$ wird abgelehnt.`, r`El frío no ayuda, pero se rechaza $H_0$.`, r`Cool storage does not help, but $H_0$ is rejected.`),
          t(r`Das kühle Lagern hilft, und $H_0$ wird abgelehnt.`, r`El frío ayuda y se rechaza $H_0$.`, r`Cool storage helps, and $H_0$ is rejected.`),
        ], 1, 'begriff', { warum: [
          t('Hier bleibt eine echte Verbesserung unentdeckt. Das ist der Fehler zweiter Art.', 'Aquí no se detecta una mejora real. Ese es el error de tipo II.', 'Here a real improvement goes unnoticed. That is a type II error.'), null,
          t('Das ist eine richtige Entscheidung.', 'Esa es una decisión correcta.', 'That is a correct decision.')] }),
      ],
      tipp: t(r`$H_1$ ist die Vermutung. $H_0$ ist das Gegenteil davon.`, r`$H_1$ es la sospecha. $H_0$ es lo contrario.`, r`$H_1$ is the suspicion. $H_0$ is its opposite.`),
      schritte: [
        s(t('Hypothesen', 'Hipótesis', 'Hypotheses'), r`$$H_1\colon\ p>0.7$$`, r`$$H_0\colon\ p\le0.7$$`),
        s(t('Was spricht gegen die Nullhypothese?', '¿Qué habla en contra de la hipótesis nula?', 'What speaks against the null hypothesis?'), t(r`Bei $p=0.7$ sind $50\mal0.7=35$ gekeimte Samen zu erwarten. Nur deutlich mehr als $35$ sprechen für $H_1$.`, r`Con $p=0.7$ se esperan $50\mal0.7=35$ semillas germinadas. Solo un número claramente mayor que $35$ apunta a $H_1$.`, r`With $p=0.7$ you expect $50\mal0.7=35$ germinated seeds. Only clearly more than $35$ point towards $H_1$.`)),
        s(t('Fehler erster Art', 'Error de tipo I', 'Type I error'), t(r`$H_0$ stimmt, wird aber abgelehnt: Die Gärtnerin glaubt an eine Verbesserung, die es nicht gibt.`, r`$H_0$ es cierta, pero se rechaza: la jardinera cree en una mejora que no existe.`, r`$H_0$ is true but is rejected: the gardener believes in an improvement that does not exist.`)),
      ] },
    { id: 'neue-rezepte', niveau: 2, punkte: 6, rechner: true,
      titel: t('Neue Rezepte in der Schulmensa', 'Recetas nuevas en el comedor escolar', 'New recipes in the school canteen'),
      aufgabe: [t(r`Bisher wählen höchstens $\pz{30}$ der Gäste einer Mensa das vegetarische Gericht. Die Köchin vermutet, dass der Anteil durch neue Rezepte gestiegen ist. $25$ zufällig ausgewählte Gäste werden beobachtet, $X$ zählt die vegetarischen Gerichte. Die Tabelle gilt für $n=25$ und $p=0.3$.`, r`Hasta ahora, como máximo el $\pz{30}$ de los clientes de un comedor elige el plato vegetariano. La cocinera sospecha que la proporción aumentó con las recetas nuevas. Se observa a $25$ clientes elegidos al azar; $X$ cuenta los platos vegetarianos. La tabla vale para $n=25$ y $p=0.3$.`, r`So far at most $\pz{30}$ of the guests in a canteen choose the vegetarian dish. The cook suspects that new recipes have increased this proportion. $25$ guests chosen at random are observed, and $X$ counts the vegetarian dishes. The table is for $n=25$ and $p=0.3$.`), tafel(mensa, 9, 13)],
      felder: [
        zahl(t(r`Die Köchin schlägt vor, $H_0$ schon ab $11$ vegetarischen Gerichten abzulehnen. Wie wahrscheinlich ist das bei $p=0.3$ (vier Nachkommastellen)?`, r`La cocinera propone rechazar $H_0$ ya a partir de $11$ platos vegetarianos. ¿Qué probabilidad tiene eso con $p=0.3$ (cuatro decimales)?`, r`The cook suggests rejecting $H_0$ from $11$ vegetarian dishes on. How likely is that if $p=0.3$ (four decimal places)?`), 0.0978, (m) => summe(m, 25, 0.3, 11, 25), { tol: 0.0001, fallen: [
          [0.0442, t(r`Du hast $1-P(X\le11)$ gerechnet. Die $11$ gehört aber noch dazu.`, r`Calculaste $1-P(X\le11)$. Pero el $11$ también cuenta.`, r`You calculated $1-P(X\le11)$. But $11$ itself is included.`), (m) => summe(m, 25, 0.3, 12, 25)],
          [0.9022, t('Das ist die Wahrscheinlichkeit für das Gegenteil.', 'Esa es la probabilidad del suceso contrario.', 'That is the probability of the complement.'), (m) => summe(m, 25, 0.3, 0, 10)]] }),
        zahl(t(r`Ab wie vielen vegetarischen Gerichten wird $H_0$ auf dem Niveau $\pz{5}$ abgelehnt?`, r`¿A partir de cuántos platos vegetarianos se rechaza $H_0$ con un nivel del $\pz{5}$?`, r`From how many vegetarian dishes on is $H_0$ rejected at the $\pz{5}$ level?`), 12, (m) => abK(m, 25, 0.3, 0.05), { fallen: [
          [11, t(r`$P(X\le11)$ ist zwar größer als $0.95$. Der Ablehnungsbereich beginnt aber erst danach.`, r`$P(X\le11)$ sí es mayor que $0.95$. Pero la región de rechazo empieza después.`, r`$P(X\le11)$ is indeed greater than $0.95$. But the critical region only starts after that.`), (m) => abK(m, 25, 0.3, 0.05) - 1]] }),
        wahl(t(r`Es werden $13$ vegetarische Gerichte gezählt. Was gilt jetzt?`, r`Se cuentan $13$ platos vegetarianos. ¿Qué se cumple ahora?`, r`$13$ vegetarian dishes are counted. What is true now?`), [
          t(r`$H_0$ wird abgelehnt. Ein Fehler erster Art ist möglich.`, r`Se rechaza $H_0$. Es posible un error de tipo I.`, r`$H_0$ is rejected. A type I error is possible.`),
          t(r`$H_0$ wird abgelehnt. Ein Fehler zweiter Art ist möglich.`, r`Se rechaza $H_0$. Es posible un error de tipo II.`, r`$H_0$ is rejected. A type II error is possible.`),
          t(r`$H_0$ wird nicht abgelehnt. Ein Fehler zweiter Art ist möglich.`, r`No se rechaza $H_0$. Es posible un error de tipo II.`, r`$H_0$ is not rejected. A type II error is possible.`),
        ], 0, (m) => (13 >= abK(m, 25, 0.3, 0.05) ? 0 : 2), { warum: [null,
          t(r`Der Fehler zweiter Art kann nur passieren, wenn man $H_0$ nicht ablehnt.`, r`El error de tipo II solo puede ocurrir si no se rechaza $H_0$.`, r`A type II error can only happen if $H_0$ is not rejected.`),
          t(r`Vergleiche $13$ mit dem Beginn des Ablehnungsbereichs.`, r`Compara $13$ con el inicio de la región de rechazo.`, r`Compare $13$ with the start of the critical region.`)] }),
      ],
      tipp: t(r`$P(X\ge11)$ ist das Gegenteil von „höchstens $10$“.`, r`$P(X\ge11)$ es lo contrario de «como máximo $10$».`, r`$P(X\ge11)$ is the complement of “at most $10$”.`),
      schritte: [
        s(t('Vorschlag prüfen', 'Revisar la propuesta', 'Test the suggestion'), `$$\\begin{aligned}P(X\\ge11)&=1-P(X\\le10)\\\\&=1-${mensa(10)}\\\\&=${minusEins(mensa(10))}\\end{aligned}$$`, t(r`Das ist mehr als $\pz{5}$, der Vorschlag ist zu großzügig.`, r`Eso es más del $\pz{5}$; la propuesta es demasiado generosa.`, r`That is more than $\pz{5}$, so the suggestion is too generous.`)),
        s(t('Einen Schritt weiter', 'Un paso más', 'One step further'), `$$\\begin{aligned}P(X\\ge12)&=1-${mensa(11)}\\\\&=${minusEins(mensa(11))}\\end{aligned}$$`, t(r`Das ist weniger als $\pz{5}$. Abgelehnt wird also ab $12$ vegetarischen Gerichten.`, r`Eso es menos del $\pz{5}$. Se rechaza, pues, a partir de $12$ platos vegetarianos.`, r`That is less than $\pz{5}$. So rejection starts at $12$ vegetarian dishes.`)),
        s(t('Entscheidung', 'Decisión', 'Decision'), t(r`$13$ liegt im Ablehnungsbereich. $H_0$ wird abgelehnt. Falls $H_0$ doch stimmt, ist das ein Fehler erster Art.`, r`$13$ está en la región de rechazo. Se rechaza $H_0$. Si $H_0$ fuera cierta a pesar de todo, sería un error de tipo I.`, r`$13$ is in the critical region. $H_0$ is rejected. If $H_0$ is true after all, this is a type I error.`)),
      ] },
    { id: 'lokalradio', niveau: 2, punkte: 5, rechner: true,
      titel: t('Wie bekannt ist das Lokalradio?', '¿Qué tan conocida es la radio local?', 'How well known is the local radio station?'),
      aufgabe: [t(r`Ein Lokalradio behauptet, mindestens $\pz{60}$ der Einwohner würden es kennen. Eine Zeitung hält das für übertrieben. Sie befragt $20$ zufällig ausgewählte Personen und testet auf dem Niveau $\pz{1}$. $X$ zählt, wer das Radio kennt. Die Tabelle gilt für $n=20$ und $p=0.6$.`, r`Una radio local afirma que al menos el $\pz{60}$ de los habitantes la conoce. Un periódico cree que eso es exagerado. Pregunta a $20$ personas elegidas al azar y hace el contraste con un nivel del $\pz{1}$. $X$ cuenta quiénes conocen la radio. La tabla vale para $n=20$ y $p=0.6$.`, r`A local radio station claims that at least $\pz{60}$ of the residents know it. A newspaper thinks this is exaggerated. It asks $20$ people chosen at random and tests at the $\pz{1}$ level. $X$ counts those who know the station. The table is for $n=20$ and $p=0.6$.`), tafel(radio, 5, 9)],
      felder: [
        wahl(t('Wo liegt der Ablehnungsbereich?', '¿Dónde está la región de rechazo?', 'Where is the critical region?'), [t(r`Links, bei kleinen Werten von $X$`, r`A la izquierda, en los valores pequeños de $X$`, r`On the left, at small values of $X$`), t(r`Rechts, bei großen Werten von $X$`, r`A la derecha, en los valores grandes de $X$`, r`On the right, at large values of $X$`), t('Auf beiden Seiten', 'En los dos lados', 'On both sides')], 0, 'begriff', { warum: [null,
          t(r`Viele Personen, die das Radio kennen, würden die Behauptung ja stützen.`, r`Que muchas personas conozcan la radio apoyaría la afirmación.`, r`Many people knowing the station would support the claim.`),
          t(r`Die Zeitung vermutet nur „weniger als $\pz{60}$“, nicht „mehr oder weniger“.`, r`El periódico solo sospecha «menos del $\pz{60}$», no «más o menos».`, r`The newspaper only suspects “less than $\pz{60}$”, not “more or less”.`)] }),
        zahl(t(r`Bis zu welcher Anzahl wird $H_0$ abgelehnt?`, r`¿Hasta qué número se rechaza $H_0$?`, r`Up to which number is $H_0$ rejected?`), 6, (m) => bisK(m, 20, 0.6, 0.01), { fallen: [
          [7, t(r`Das wäre die Grenze für das Niveau $\pz{5}$. Hier gilt $\pz{1}$.`, r`Ese sería el límite para un nivel del $\pz{5}$. Aquí es del $\pz{1}$.`, r`That would be the boundary for the $\pz{5}$ level. Here it is $\pz{1}$.`), (m) => bisK(m, 20, 0.6, 0.05)]] }),
        wahl(t(r`$8$ Personen kennen das Radio, das sind nur $\pz{40}$. Was darf die Zeitung schreiben?`, r`$8$ personas conocen la radio, es decir, solo el $\pz{40}$. ¿Qué puede escribir el periódico?`, r`$8$ people know the station, which is only $\pz{40}$. What may the newspaper write?`), [
          t('Die Behauptung des Radios ist bewiesen.', 'La afirmación de la radio está demostrada.', 'The station’s claim has been proved.'),
          t('Die Umfrage reicht nicht aus, um die Behauptung zu widerlegen.', 'La encuesta no alcanza para refutar la afirmación.', 'The survey is not enough to disprove the claim.'),
          t('Die Behauptung des Radios ist falsch.', 'La afirmación de la radio es falsa.', 'The station’s claim is false.'),
        ], 1, (m) => (8 <= bisK(m, 20, 0.6, 0.01) ? 2 : 1), { warum: [
          t(r`Nicht abgelehnt heißt nicht bewiesen. $\pz{40}$ in der Stichprobe sprechen ja eher dagegen.`, r`No rechazar no significa demostrar. Un $\pz{40}$ en la muestra más bien habla en contra.`, r`Not rejected does not mean proved. $\pz{40}$ in the sample rather speaks against it.`), null,
          t(r`$8$ liegt nicht im Ablehnungsbereich. So ein Ergebnis kommt auch bei $p=0.6$ vor.`, r`$8$ no está en la región de rechazo. Un resultado así también ocurre con $p=0.6$.`, r`$8$ is not in the critical region. A result like this also happens when $p=0.6$.`)] }),
      ],
      tipp: t(r`Suche die letzte Zeile, in der $P(X\le k)$ noch höchstens $0.01$ ist.`, r`Busca la última fila en la que $P(X\le k)$ todavía es como máximo $0.01$.`, r`Find the last row in which $P(X\le k)$ is still at most $0.01$.`),
      schritte: [
        s(t('Hypothesen', 'Hipótesis', 'Hypotheses'), t(r`$H_0\colon\ p\ge0.6$ und $H_1\colon\ p<0.6$. Nur kleine Werte von $X$ sprechen gegen $H_0$, also liegt der Bereich links.`, r`$H_0\colon\ p\ge0.6$ y $H_1\colon\ p<0.6$. Solo los valores pequeños de $X$ hablan en contra de $H_0$; por eso la región está a la izquierda.`, r`$H_0\colon\ p\ge0.6$ and $H_1\colon\ p<0.6$. Only small values of $X$ speak against $H_0$, so the region is on the left.`)),
        s(t('Tabelle lesen', 'Leer la tabla', 'Read the table'), `$$P(X\\le6)=${radio(6)}<0.01$$`, `$$P(X\\le7)=${radio(7)}>0.01$$`, t(r`$H_0$ wird abgelehnt, wenn höchstens $6$ Personen das Radio kennen.`, r`Se rechaza $H_0$ si como máximo $6$ personas conocen la radio.`, r`$H_0$ is rejected if at most $6$ people know the station.`)),
        s(t('Entscheidung', 'Decisión', 'Decision'), t(r`$8$ ist größer als $6$. $H_0$ wird nicht abgelehnt. Auch bei $p=0.6$ gibt es in gut $\pz{5}$ aller Umfragen höchstens $8$ Treffer.`, r`$8$ es mayor que $6$. No se rechaza $H_0$. Incluso con $p=0.6$, algo más del $\pz{5}$ de las encuestas da como máximo $8$ aciertos.`, r`$8$ is greater than $6$. $H_0$ is not rejected. Even with $p=0.6$, a little over $\pz{5}$ of all surveys give at most $8$ successes.`)),
      ] },
    { id: 'was-stimmt', niveau: 2, punkte: 3, rechner: false,
      titel: t('Pünktliche Busse', 'Autobuses puntuales', 'Buses on time'),
      aufgabe: [t(r`Ein Busbetrieb verspricht, dass mindestens $\pz{90}$ der Busse pünktlich sind. Der Fahrgastverband testet $H_0\colon\ p\ge0.9$ gegen $H_1\colon\ p<0.9$ auf dem Niveau $\alpha=\pz{5}$.`, r`Una empresa de autobuses promete que al menos el $\pz{90}$ de los autobuses llega a tiempo. La asociación de pasajeros contrasta $H_0\colon\ p\ge0.9$ con $H_1\colon\ p<0.9$ con un nivel $\alpha=\pz{5}$.`, r`A bus company promises that at least $\pz{90}$ of its buses are on time. The passengers’ association tests $H_0\colon\ p\ge0.9$ against $H_1\colon\ p<0.9$ at the level $\alpha=\pz{5}$.`)],
      felder: [
        wahl(t('Was wäre hier ein Fehler zweiter Art?', '¿Cuál sería aquí un error de tipo II?', 'What would be a type II error here?'), [
          t('Der Betrieb hält sein Versprechen, wird aber zu Unrecht kritisiert.', 'La empresa cumple su promesa, pero se la critica sin razón.', 'The company keeps its promise but is criticised unfairly.'),
          t('Zu viele Busse sind unpünktlich, aber der Test deckt es nicht auf.', 'Demasiados autobuses llegan tarde, pero el contraste no lo detecta.', 'Too many buses are late, but the test does not reveal it.'),
          t('Zu viele Busse sind unpünktlich, und der Test deckt es auf.', 'Demasiados autobuses llegan tarde y el contraste lo detecta.', 'Too many buses are late, and the test reveals it.'),
        ], 1, 'begriff', { warum: [
          t(r`Hier stimmt $H_0$ und wird trotzdem abgelehnt. Das ist der Fehler erster Art.`, r`Aquí $H_0$ es cierta y aun así se rechaza. Ese es el error de tipo I.`, r`Here $H_0$ is true but is rejected all the same. That is a type I error.`), null,
          t('Das ist kein Fehler, sondern eine richtige Entscheidung.', 'Eso no es un error, sino una decisión correcta.', 'That is not an error but a correct decision.')] }),
        wahl(t(r`Was bedeutet $\alpha=\pz{5}$?`, r`¿Qué significa $\alpha=\pz{5}$?`, r`What does $\alpha=\pz{5}$ mean?`), [
          t(r`Nach einer Ablehnung ist $H_0$ mit einer Wahrscheinlichkeit von $\pz{5}$ richtig.`, r`Después de un rechazo, $H_0$ es cierta con una probabilidad del $\pz{5}$.`, r`After a rejection, $H_0$ is true with probability $\pz{5}$.`),
          t(r`$\pz{5}$ der Busse dürfen zu spät kommen.`, r`El $\pz{5}$ de los autobuses puede llegar tarde.`, r`$\pz{5}$ of the buses may be late.`),
          t(r`Wenn $H_0$ stimmt, wird sie mit höchstens $\pz{5}$ Wahrscheinlichkeit abgelehnt.`, r`Si $H_0$ es cierta, se rechaza con una probabilidad de como máximo el $\pz{5}$.`, r`If $H_0$ is true, it is rejected with probability $\pz{5}$ at most.`),
        ], 2, 'begriff', { warum: [
          t(r`$\alpha$ sagt nichts darüber, wie wahrscheinlich $H_0$ ist. $\alpha$ geht davon aus, dass $H_0$ stimmt.`, r`$\alpha$ no dice qué tan probable es $H_0$. $\alpha$ parte de que $H_0$ es cierta.`, r`$\alpha$ does not say how likely $H_0$ is. It starts from the assumption that $H_0$ is true.`),
          t(r`$\alpha$ gehört zum Test, nicht zu den Bussen. Versprochen sind höchstens $\pz{10}$ unpünktliche Busse.`, r`$\alpha$ es del contraste, no de los autobuses. La promesa es como máximo un $\pz{10}$ de retrasos.`, r`$\alpha$ belongs to the test, not to the buses. The promise is that at most $\pz{10}$ are late.`), null] }),
        wahl(t(r`Der Verband senkt $\alpha$ auf $\pz{1}$ und lässt die Stichprobe gleich groß. Was passiert mit dem Fehler zweiter Art?`, r`La asociación baja $\alpha$ al $\pz{1}$ y mantiene el tamaño de la muestra. ¿Qué pasa con el error de tipo II?`, r`The association lowers $\alpha$ to $\pz{1}$ and keeps the same sample size. What happens to the type II error?`), [
          t('Er wird seltener.', 'Se vuelve menos frecuente.', 'It becomes less likely.'), t('Er wird häufiger oder bleibt gleich.', 'Se vuelve más frecuente o queda igual.', 'It becomes more likely or stays the same.'), t('Er ist jetzt ausgeschlossen.', 'Ahora queda descartado.', 'It is now impossible.'),
        ], 1, (m) => { const beta = (alpha) => summe(m, 50, 0.8, bisK(m, 50, 0.9, alpha) + 1, 50); return beta(0.01) >= beta(0.05) ? 1 : 0; }, { warum: [
          t(r`Der Ablehnungsbereich wird kleiner. Man lehnt also seltener ab, auch wenn $H_0$ falsch ist.`, r`La región de rechazo se hace más pequeña. Se rechaza con menos frecuencia, también cuando $H_0$ es falsa.`, r`The critical region gets smaller. So you reject less often, even when $H_0$ is false.`), null,
          t(r`Ausgeschlossen ist er nur, wenn man $H_0$ immer ablehnt.`, r`Solo queda descartado si siempre se rechaza $H_0$.`, r`It is only impossible if you always reject $H_0$.`)] }),
      ],
      tipp: t(r`Frage dich jedes Mal: Was ist wirklich der Fall, und was wird entschieden?`, r`Pregúntate cada vez: ¿qué ocurre en realidad y qué se decide?`, r`Ask yourself each time: what is really the case, and what is decided?`),
      schritte: [
        s(t('Fehler zweiter Art', 'Error de tipo II', 'Type II error'), t(r`$H_0$ ist falsch, wird aber nicht abgelehnt. Hier: Der Betrieb ist zu unpünktlich, und niemand merkt es.`, r`$H_0$ es falsa, pero no se rechaza. Aquí: hay demasiados retrasos y nadie lo nota.`, r`$H_0$ is false but is not rejected. Here: too many buses are late and nobody notices.`)),
        s(t(r`Bedeutung von $\alpha$`, r`Significado de $\alpha$`, r`Meaning of $\alpha$`), t(r`$\alpha$ ist eine Obergrenze für den Fehler erster Art. Gerechnet wird unter der Annahme, dass $H_0$ stimmt.`, r`$\alpha$ es un límite superior para el error de tipo I. Se calcula suponiendo que $H_0$ es cierta.`, r`$\alpha$ is an upper limit for the type I error. It is calculated assuming that $H_0$ is true.`)),
        s(t('Strengerer Test', 'Un contraste más estricto', 'A stricter test'), t(r`Ein kleineres $\alpha$ macht den Ablehnungsbereich kleiner oder lässt ihn gleich. Eine falsche Nullhypothese wird dann seltener entdeckt oder genauso oft. Beide Fehler zugleich verringert man am besten mit einer größeren Stichprobe.`, r`Con un $\alpha$ menor, la región de rechazo se reduce o queda igual. Entonces una hipótesis nula falsa se descubre menos veces o las mismas. La mejor manera de reducir los dos errores a la vez es una muestra mayor.`, r`A smaller $\alpha$ makes the critical region smaller or leaves it the same. A false null hypothesis is then found less often or equally often. The best way to reduce both errors at once is a larger sample.`)),
      ] },
    { id: 'mehrwegbecher', niveau: 3, punkte: 7, rechner: true,
      titel: t('Rabatt für den eigenen Becher', 'Descuento por llevar tu propio vaso', 'A discount for your own cup'),
      aufgabe: [t(r`In einem Café bringen bisher höchstens $\pz{20}$ der Gäste einen eigenen Becher mit. Jetzt gibt es dafür Rabatt. Getestet wird $H_0\colon\ p\le0.2$ mit $25$ zufällig ausgewählten Gästen auf dem Niveau $\pz{5}$. Die Tabelle zeigt $P(X\le k)$ für $n=25$.`, r`En una cafetería, hasta ahora como máximo el $\pz{20}$ de los clientes lleva su propio vaso. Ahora hay un descuento por hacerlo. Se contrasta $H_0\colon\ p\le0.2$ con $25$ clientes elegidos al azar y un nivel del $\pz{5}$. La tabla muestra $P(X\le k)$ para $n=25$.`, r`In a coffee shop at most $\pz{20}$ of the customers have brought their own cup so far. Now there is a discount for doing so. $H_0\colon\ p\le0.2$ is tested with $25$ customers chosen at random at the $\pz{5}$ level. The table shows $P(X\le k)$ for $n=25$.`),
        { tabelle: [[r`$k$`, r`$p=0.2$`, r`$p=0.4$`], ...[6, 7, 8, 9, 10].map((k) => [`$${k}$`, `$${becher(k)}$`, `$${becherNeu(k)}$`])] }],
      felder: [
        zahl(t(r`Ab wie vielen eigenen Bechern wird $H_0$ abgelehnt?`, r`¿A partir de cuántos vasos propios se rechaza $H_0$?`, r`What is the smallest number of own cups for which $H_0$ is rejected?`), 9, (m) => abK(m, 25, 0.2, 0.05), { fallen: [
          [8, t(r`$P(X\ge8)=1-P(X\le7)$ ist noch größer als $0.05$.`, r`$P(X\ge8)=1-P(X\le7)$ todavía es mayor que $0.05$.`, r`$P(X\ge8)=1-P(X\le7)$ is still greater than $0.05$.`), (m) => abK(m, 25, 0.2, 0.05) - 1]] }),
        zahl(t(r`In Wahrheit bringen jetzt $\pz{40}$ einen Becher mit. Mit welcher Wahrscheinlichkeit wird das mit diesem Test nicht erkannt (vier Nachkommastellen)?`, r`En realidad, ahora el $\pz{40}$ lleva su vaso. ¿Con qué probabilidad este contraste no lo detecta (cuatro decimales)?`, r`In reality $\pz{40}$ now bring a cup. What is the probability that this test does not detect it (four decimal places)?`), 0.2735, (m) => summe(m, 25, 0.4, 0, abK(m, 25, 0.2, 0.05) - 1), { tol: 0.0001, fallen: [
          [0.9532, t(r`Du hast die Spalte $p=0.2$ benutzt. Wirklich gilt jetzt $p=0.4$.`, r`Usaste la columna $p=0.2$. En realidad ahora $p=0.4$.`, r`You used the column $p=0.2$. In reality $p=0.4$ now.`), (m) => summe(m, 25, 0.2, 0, 8)],
          [0.4246, t(r`Bei $9$ Bechern wird $H_0$ schon abgelehnt. Nimm nur die Werte darunter.`, r`Con $9$ vasos ya se rechaza $H_0$. Toma solo los valores menores.`, r`With $9$ cups $H_0$ is already rejected. Use only the values below that.`), (m) => summe(m, 25, 0.4, 0, 9)],
          [0.7265, t('Das ist die Wahrscheinlichkeit, dass der Test die Änderung erkennt.', 'Esa es la probabilidad de que el contraste detecte el cambio.', 'That is the probability that the test does detect the change.'), (m) => summe(m, 25, 0.4, 9, 25)]] }),
        wahl(t('Womit werden beide Fehler zugleich unwahrscheinlicher?', '¿Con qué se reducen los dos errores a la vez?', 'What makes both errors less likely at the same time?'), [
          t(r`Schon ab $8$ Bechern ablehnen`, r`Rechazar ya a partir de $8$ vasos`, r`Rejecting from $8$ cups on`), t(r`Erst ab $11$ Bechern ablehnen`, r`Rechazar solo a partir de $11$ vasos`, r`Rejecting only from $11$ cups on`), t(r`$100$ Gäste beobachten und ab $28$ Bechern ablehnen`, r`Observar a $100$ clientes y rechazar a partir de $28$ vasos`, r`Observing $100$ customers and rejecting from $28$ cups on`),
        ], 2, (m) => { const f = (n, k) => [summe(m, n, 0.2, k, n), summe(m, n, 0.4, 0, k - 1)], [a, b] = f(25, 9), gut = [[25, 8], [25, 11], [100, 28]].map(([n, k]) => { const [c, d] = f(n, k); return c < a && d < b; }); return gut.filter(Boolean).length === 1 ? gut.indexOf(true) : -1; }, { warum: [
          t('Dann wird der Fehler zweiter Art kleiner, aber der Fehler erster Art größer.', 'Así baja el error de tipo II, pero sube el de tipo I.', 'Then the type II error gets smaller but the type I error gets larger.'),
          t('Dann wird der Fehler erster Art kleiner, aber der Fehler zweiter Art größer.', 'Así baja el error de tipo I, pero sube el de tipo II.', 'Then the type I error gets smaller but the type II error gets larger.'), null] }),
      ],
      tipp: t(r`Nicht erkannt heißt: $X$ liegt nicht im Ablehnungsbereich. Welche Spalte gilt, wenn wirklich $\pz{40}$ einen Becher mitbringen?`, r`No detectar significa que $X$ no está en la región de rechazo. ¿Qué columna vale si en realidad el $\pz{40}$ lleva su vaso?`, r`Not detected means that $X$ is not in the critical region. Which column applies if really $\pz{40}$ bring a cup?`),
      schritte: [
        s(t('Grenze suchen', 'Buscar el límite', 'Find the boundary'), t(r`Spalte $p=0.2$:`, r`Columna $p=0.2$:`, r`Column $p=0.2$:`), `$$\\begin{aligned}P(X\\ge8)&=1-${becher(7)}\\\\&=${minusEins(becher(7))}\\end{aligned}$$`, `$$\\begin{aligned}P(X\\ge9)&=1-${becher(8)}\\\\&=${minusEins(becher(8))}\\end{aligned}$$`, t(r`Abgelehnt wird ab $9$ Bechern.`, r`Se rechaza a partir de $9$ vasos.`, r`Rejection starts at $9$ cups.`)),
        s(t('Fehler zweiter Art', 'Error de tipo II', 'Type II error'), t(r`Nicht abgelehnt wird bei höchstens $8$ Bechern. Jetzt gilt die Spalte $p=0.4$:`, r`No se rechaza con $8$ vasos como máximo. Ahora vale la columna $p=0.4$:`, r`There is no rejection with at most $8$ cups. Now the column $p=0.4$ applies:`), `$$P(X\\le8)=${becherNeu(8)}$$`, t(r`In gut einem Viertel der Fälle bleibt die Änderung unbemerkt.`, r`En algo más de una cuarta parte de los casos, el cambio pasa desapercibido.`, r`In a little over a quarter of all cases the change goes unnoticed.`)),
        s(t('Beide Fehler verringern', 'Reducir los dos errores', 'Reducing both errors'), t(r`Verschiebt man nur die Grenze, wird ein Fehler kleiner und der andere größer. Erst mit mehr Gästen trennen sich die Verteilungen für $p=0.2$ und $p=0.4$ deutlicher.`, r`Si solo se mueve el límite, un error baja y el otro sube. Solo con más clientes se separan mejor las distribuciones de $p=0.2$ y $p=0.4$.`, r`If you only move the boundary, one error gets smaller and the other larger. Only with more customers do the distributions for $p=0.2$ and $p=0.4$ separate more clearly.`)),
      ] },
  ],
};
