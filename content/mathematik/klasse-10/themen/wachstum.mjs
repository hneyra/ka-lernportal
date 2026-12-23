import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

/** n-mal denselben Schritt ausführen, ohne Potenz */
const oft = (start, n, schritt) => { let x = start; for (let i = 0; i < n; i++) x = schritt(x); return x; };

export default {
  id: 'wachstum', reihe: 50, bereich: 'funktionen', farbe: 'pink', vorher: ['potenzgesetze'],
  slug: t('lineares-und-exponentielles-wachstum', 'crecimiento-lineal-y-exponencial', 'linear-and-exponential-growth'),
  titel: t('Lineares und exponentielles Wachstum', 'Crecimiento lineal y exponencial', 'Linear and exponential growth'),
  kurz: t(
    'Immer gleich viel dazu oder immer mal dieselbe Zahl? Mit Zinseszins und Preisen, die steigen.',
    '¿Siempre se suma lo mismo o siempre se multiplica por lo mismo? Con interés compuesto y precios que suben.',
    'Always adding the same amount or always multiplying by the same number? With compound interest and rising prices.',
  ),
  suche: t(
    'Wachstum linear exponentiell Wachstumsfaktor Prozent Zinsen Zinseszins Zinssatz Kapital Inflation Kaufkraft Abnahme Vergleich',
    'crecimiento lineal exponencial factor porcentaje intereses interés compuesto tasa capital inflación poder adquisitivo disminución comparación',
    'growth linear exponential growth factor percent interest compound interest rate capital inflation purchasing power decrease comparison',
  ),
  merke: [
    { titel: t('Linear: immer gleich viel dazu', 'Lineal: siempre se suma lo mismo', 'Linear: always add the same amount'), text: [
      r`$$f(t)=c+m\mul t$$`,
      t(r`$c$ ist der Startwert. In jedem Schritt kommt $m$ dazu. Der Graph ist eine Gerade.`, r`$c$ es el valor inicial. En cada paso se suma $m$. La gráfica es una recta.`, r`$c$ is the starting value. In every step $m$ is added. The graph is a straight line.`),
    ] },
    { titel: t('Exponentiell: immer mal dieselbe Zahl', 'Exponencial: siempre se multiplica por lo mismo', 'Exponential: always multiply by the same number'), text: [
      r`$$g(t)=c\mul a^t$$`,
      t(r`$c$ ist der Startwert. In jedem Schritt wird mit dem **Wachstumsfaktor** $a$ multipliziert. Ist $a>1$, wächst der Wert. Liegt $a$ zwischen $0$ und $1$, nimmt er ab.`, r`$c$ es el valor inicial. En cada paso se multiplica por el **factor de crecimiento** $a$. Si $a>1$, el valor crece. Si $a$ está entre $0$ y $1$, disminuye.`, r`$c$ is the starting value. In every step you multiply by the **growth factor** $a$. If $a>1$, the value grows. If $a$ lies between $0$ and $1$, it decreases.`),
    ] },
    { titel: t('Prozent und Zinseszins', 'Porcentaje e interés compuesto', 'Percentages and compound interest'), text: [
      t(r`Plus $\pz{5}$ heißt mal $1.05$. Minus $\pz{5}$ heißt mal $0.95$. Bleiben die Zinsen auf dem Konto, werden sie im nächsten Jahr mitverzinst. Aus einem Kapital $K_0$ wird bei $p$ Prozent nach $n$ Jahren:`, r`Más un $\pz{5}$ significa por $1.05$. Menos un $\pz{5}$ significa por $0.95$. Si los intereses se quedan en la cuenta, al año siguiente también generan intereses. Con un $p$ por ciento, un capital $K_0$ se convierte después de $n$ años en:`, r`Plus $\pz{5}$ means times $1.05$. Minus $\pz{5}$ means times $0.95$. If the interest stays in the account, it earns interest itself the next year. At $p$ percent, a sum of money $K_0$ becomes after $n$ years:`),
      r`$$K_n=K_0\mal\left(1+\frac{p}{100}\right)^n$$`,
    ] },
    { titel: t('Den Faktor finden', 'Hallar el factor', 'Finding the factor'), text: [
      t(r`Kennst du Anfang und Ende, teile zuerst. Danach ziehst du die $n$-te Wurzel. $n$ ist die Zahl der Schritte.`, r`Si conoces el principio y el final, primero divide. Luego saca la raíz de índice $n$. $n$ es el número de pasos.`, r`If you know the start and the end, divide first. Then take the $n$th root. $n$ is the number of steps.`),
      r`$$a=\sqrt[n]{\frac{K_n}{K_0}}$$`,
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Mia bekommt $20$ € Taschengeld im Monat. Sie darf wählen. Vorschlag A: jedes Jahr $4$ € mehr. Vorschlag B: jedes Jahr $\pz{15}$ mehr. Ab wann ist B besser?`, r`Mia recibe $20$ € de mesada al mes. Puede elegir. Propuesta A: cada año $4$ € más. Propuesta B: cada año un $\pz{15}$ más. ¿A partir de cuándo es mejor B?`, r`Mia gets €$20$ pocket money a month. She can choose. Offer A: €$4$ more every year. Offer B: $\pz{15}$ more every year. From when is B better?`)],
    schritte: [
      s(t('Zwei Gleichungen', 'Dos ecuaciones', 'Two equations'), t('A ist linear, B ist exponentiell:', 'A es lineal y B es exponencial:', 'A is linear, B is exponential:'), r`$$f(t)=20+4t$$`, r`$$g(t)=20\mal1.15^t$$`),
      s(t('Tabelle anlegen', 'Hacer una tabla', 'Make a table'), { tabelle: [['$t$', '$4$', '$5$', '$6$'], ['$f(t)$', '$36$', '$40$', '$44$'], ['$g(t)$', r`$\approx34.98$`, r`$\approx40.23$`, r`$\approx46.26$`]] }),
      s(t('Vergleichen', 'Comparar', 'Compare'), t(r`Zuerst liegt A vorn. Nach $5$ Jahren hat B knapp überholt. Danach wächst der Vorsprung immer schneller.`, r`Al principio gana A. Después de $5$ años, B lo supera por poco. Desde entonces, la ventaja crece cada vez más rápido.`, r`At first A is ahead. After $5$ years B has just overtaken it. From then on the lead grows faster and faster.`)),
    ],
    bild: { plot: { x: [0, 9], y: [0, 75], sx: 1, sy: 10, kurven: [{ f: (x) => 20 + 4 * x, stil: 'grau', n: 'f', nx: 8, ny: 18 }, { f: (x) => 20 * 1.15 ** x, n: 'g', nx: 7.4, ny: -10 }], punkte: [{ x: 5, y: 20 * 1.15 ** 5 }], achsen: ['t', '€'], breit: true },
      alt: t('Eine Gerade und eine Kurve beginnen beide bei 20. Die Kurve liegt zuerst knapp unter der Geraden, trifft sie kurz vor t = 5 und liegt danach darüber.', 'Una recta y una curva empiezan en 20. La curva va primero un poco por debajo de la recta, la alcanza poco antes de t = 5 y luego queda por encima.', 'A straight line and a curve both start at 20. At first the curve is just below the line, meets it shortly before t = 5 and is above it afterwards.') },
    antwort: t(r`Nach $5$ Jahren ist Vorschlag B zum ersten Mal besser: $40.23$ € statt $40$ €.`, r`Después de $5$ años, la propuesta B es mejor por primera vez: $40.23$ € en lugar de $40$ €.`, r`After $5$ years, offer B is better for the first time: €$40.23$ instead of €$40$.`),
  },
  fehler: [
    { titel: t('Prozente einfach addieren', 'Sumar los porcentajes', 'Simply adding percentages'), text: [t(r`$3$ Jahre lang $\pz{10}$ mehr sind nicht $\pz{30}$ mehr. Es gilt $1.1^3=1.331$, also $\pz{33.1}$ mehr.`, r`Un $\pz{10}$ más durante $3$ años no es un $\pz{30}$ más. Se cumple $1.1^3=1.331$, es decir, un $\pz{33.1}$ más.`, r`$\pz{10}$ more for $3$ years is not $\pz{30}$ more. $1.1^3=1.331$, so it is $\pz{33.1}$ more.`)] },
    { titel: t('Nur auf den ersten Schritt schauen', 'Mirar solo el primer paso', 'Looking only at the first step'), text: [t(r`Von $4$ auf $6$ kann „plus $2$“ oder „mal $1.5$“ sein. Erst der nächste Wert entscheidet: $8$ ist linear, $9$ ist exponentiell.`, r`De $4$ a $6$ puede ser «más $2$» o «por $1.5$». Solo el valor siguiente lo decide: $8$ es lineal, $9$ es exponencial.`, r`From $4$ to $6$ can be “plus $2$” or “times $1.5$”. Only the next value decides: $8$ is linear, $9$ is exponential.`)] },
    { titel: t('Den Unterschied durch die Jahre teilen', 'Dividir la diferencia entre los años', 'Dividing the difference by the years'), text: [t(r`Wächst etwas in $2$ Jahren um $\pz{44}$, sind das nicht $\pz{22}$ pro Jahr, sondern $\pz{20}$. Denn $\sqrt{1.44}=1.2$.`, r`Si algo crece un $\pz{44}$ en $2$ años, no es un $\pz{22}$ por año, sino un $\pz{20}$. Porque $\sqrt{1.44}=1.2$.`, r`If something grows by $\pz{44}$ in $2$ years, that is not $\pz{22}$ a year but $\pz{20}$. Because $\sqrt{1.44}=1.2$.`)] },
  ],
  aufgaben: [
    { id: 'welche-art', niveau: 1, punkte: 4, rechner: true,
      titel: t('Plus oder mal?', '¿Más o por?', 'Plus or times?'),
      aufgabe: [t(r`Aus einer Regentonne mit $180$ Litern laufen jede Minute $7.5$ Liter ab. Eine Neuigkeit kennen am Anfang $4$ Personen, und jede Stunde sind es dreimal so viele.`, r`De un barril con $180$ litros de agua de lluvia salen $7.5$ litros por minuto. Una noticia la conocen al principio $4$ personas, y cada hora son el triple.`, r`$7.5$ litres of water run out of a $180$-litre water butt every minute. At first $4$ people know a piece of news, and every hour three times as many people know it.`)],
      felder: [
        wahl(t(r`Wasser in der Tonne nach $t$ Minuten`, r`Agua en el barril después de $t$ minutos`, r`Water in the butt after $t$ minutes`), [r`$180\mal7.5^t$`, r`$180-7.5t$`, r`$180\mal0.925^t$`, r`$7.5-180t$`], 1, (m) => m.eine((x) => 180 - 7.5 * x, ['t']), { warum: [
          t(r`Jede Minute läuft gleich viel ab. Das ist ein Minus, kein Mal.`, r`Cada minuto sale la misma cantidad. Es una resta, no una multiplicación.`, r`The same amount runs out every minute. That is a minus, not a times.`), null,
          t(r`Das wäre eine Abnahme um $\pz{7.5}$. Hier sind es $7.5$ **Liter**.`, r`Eso sería una disminución del $\pz{7.5}$. Aquí son $7.5$ **litros**.`, r`That would be a decrease of $\pz{7.5}$. Here it is $7.5$ **litres**.`),
          t(r`Der Startwert ist $180$, nicht $7.5$.`, r`El valor inicial es $180$, no $7.5$.`, r`The starting value is $180$, not $7.5$.`)] }),
        zahl(t(r`Liter in der Tonne nach $8$ Minuten`, r`Litros en el barril después de $8$ minutos`, r`Litres in the butt after $8$ minutes`), 120, () => oft(180, 8, (x) => x - 7.5), { einheit: t('l', 'l', 'l'), fallen: [[60, t('So viel ist schon abgelaufen. Gefragt ist der Rest.', 'Eso es lo que ya salió. Se pregunta por lo que queda.', 'That much has already run out. The question is what is left.'), () => 8 * 7.5]] }),
        zahl(t(r`Personen, die die Neuigkeit nach $5$ Stunden kennen`, r`Personas que conocen la noticia después de $5$ horas`, r`People who know the news after $5$ hours`), 972, () => oft(4, 5, (x) => 3 * x), { fallen: [[60, t(r`Du hast linear gerechnet. Es wird fünfmal hintereinander mit $3$ multipliziert.`, r`Calculaste de forma lineal. Se multiplica cinco veces seguidas por $3$.`, r`You calculated linearly. You multiply by $3$ five times in a row.`), () => 4 * 3 * 5], [324, t(r`Das ist der Wert nach $4$ Stunden.`, r`Ese es el valor después de $4$ horas.`, r`That is the value after $4$ hours.`), () => oft(4, 4, (x) => 3 * x)]] }),
      ],
      tipp: t(r`Wird in jedem Schritt addiert, subtrahiert oder multipliziert?`, r`¿En cada paso se suma, se resta o se multiplica?`, r`In each step, do you add, subtract or multiply?`),
      schritte: [
        s(t('Die Tonne', 'El barril', 'The water butt'), t('Jede Minute verschwindet gleich viel. Das ist linear:', 'Cada minuto desaparece la misma cantidad. Es lineal:', 'The same amount disappears every minute. That is linear:'), r`$$f(t)=180-7.5t$$`, r`$$f(8)=180-7.5\mal8=120$$`),
        s(t('Die Neuigkeit', 'La noticia', 'The news'), t(r`Jede Stunde wird mit $3$ multipliziert. Das ist exponentiell:`, r`Cada hora se multiplica por $3$. Es exponencial:`, r`Every hour you multiply by $3$. That is exponential:`), r`$$g(t)=4\mal3^t$$`, r`$$g(5)=4\mal3^5=4\mal243=972$$`),
      ] },
    { id: 'zinsen', niveau: 1, punkte: 4, rechner: true,
      titel: t('Zinsen auf Zinsen', 'Intereses sobre intereses', 'Interest on interest'),
      aufgabe: [t(r`Lena legt $1500$ € für $4$ Jahre zu $\pz{2}$ pro Jahr an. Die Zinsen bleiben auf dem Konto. Runde auf Cent.`, r`Lena deposita $1500$ € durante $4$ años al $\pz{2}$ anual. Los intereses se quedan en la cuenta. Redondea a dos decimales.`, r`Lena invests €$1500$ for $4$ years at $\pz{2}$ a year. The interest stays in the account. Round to the nearest cent.`)],
      felder: [
        zahl(t(r`Guthaben nach $4$ Jahren`, r`Saldo después de $4$ años`, r`Balance after $4$ years`), 1623.65, () => oft(1500, 4, (x) => x + x * 0.02), { tol: 0.006, einheit: '€', fallen: [[1620, t(r`Das sind viermal $30$ €. Die Zinsen werden aber mitverzinst.`, r`Eso son cuatro veces $30$ €. Pero los intereses también generan intereses.`, r`That is four times €$30$. But the interest earns interest too.`), () => 1500 + 4 * 30], [3110.4, t(r`$\pz{2}$ mehr heißt mal $1.02$, nicht mal $1.2$.`, r`Un $\pz{2}$ más significa por $1.02$, no por $1.2$.`, r`$\pz{2}$ more means times $1.02$, not times $1.2$.`), () => oft(1500, 4, (x) => x * 1.2)]] }),
        zahl(t('Wie viel davon sind Zinsen?', '¿Cuánto de eso son intereses?', 'How much of that is interest?'), 123.65, () => oft(1500, 4, (x) => x + x * 0.02) - 1500, { tol: 0.006, einheit: '€' }),
        zahl(t('Wie viel mehr ist das als bei Zinsen, die jedes Jahr ausgezahlt werden?', '¿Cuánto más es que si los intereses se pagaran cada año?', 'How much more is that than if the interest were paid out every year?'), 3.65, () => oft(1500, 4, (x) => x + x * 0.02) - 1500 - 4 * 1500 * 0.02, { tol: 0.006, einheit: '€' }),
      ],
      tipp: t(r`Der Faktor pro Jahr ist $1.02$.`, r`El factor por año es $1.02$.`, r`The factor per year is $1.02$.`),
      schritte: [
        s(t('Guthaben', 'Saldo', 'Balance'), r`$$1500\mal1.02^4\approx1623.65$$`),
        s(t('Zinsen', 'Intereses', 'Interest'), r`$$1623.65-1500=123.65$$`),
        s(t('Ohne Zinseszins', 'Sin interés compuesto', 'Without compound interest'), t(r`$\pz{2}$ von $1500$ € sind $30$ € im Jahr, in $4$ Jahren also $120$ €. Der Zinseszins bringt:`, r`El $\pz{2}$ de $1500$ € son $30$ € al año, es decir, $120$ € en $4$ años. El interés compuesto aporta:`, r`$\pz{2}$ of €$1500$ is €$30$ a year, so €$120$ in $4$ years. Compound interest adds:`), r`$$123.65-120=3.65$$`),
      ] },
    { id: 'gummiball', niveau: 2, punkte: 4, rechner: true,
      titel: t('Der Gummiball', 'La pelota de goma', 'The rubber ball'),
      aufgabe: [t(r`Ein Ball fällt aus $1.6$ Metern Höhe. Nach jedem Aufprall steigt er wieder auf $\pz{75}$ der vorigen Höhe.`, r`Una pelota cae desde $1.6$ metros de altura. Después de cada rebote sube hasta el $\pz{75}$ de la altura anterior.`, r`A ball is dropped from a height of $1.6$ metres. After each bounce it rises to $\pz{75}$ of the previous height.`)],
      felder: [
        zahl(t('Höhe nach dem dritten Aufprall (in Metern)', 'Altura después del tercer rebote (en metros)', 'Height after the third bounce (in metres)'), 0.675, () => oft(1.6, 3, (x) => (x * 3) / 4), { tol: 0.006, einheit: 'm', fallen: [[0.4, t(r`Du ziehst jedes Mal $0.4$ m ab. Es sind aber jedes Mal $\pz{75}$ der **vorigen** Höhe.`, r`Restas $0.4$ m cada vez. Pero cada vez es el $\pz{75}$ de la altura **anterior**.`, r`You subtract $0.4$ m every time. But each time it is $\pz{75}$ of the **previous** height.`), () => 1.6 - 3 * 0.4], [0.025, t(r`Mal $0.25$ wäre der Verlust. Es bleiben $\pz{75}$.`, r`Por $0.25$ sería la pérdida. Queda el $\pz{75}$.`, r`Times $0.25$ would be the loss. $\pz{75}$ remains.`), () => oft(1.6, 3, (x) => x / 4)]] }),
        zahl(t(r`Nach wie vielen Aufprallen bleibt er zum ersten Mal unter $20$ Zentimetern?`, r`¿Después de cuántos rebotes queda por primera vez por debajo de $20$ centímetros?`, r`After how many bounces does it stay below $20$ centimetres for the first time?`), 8, () => { let h = 1.6, n = 0; while (h >= 0.2) { h *= 0.75; n++; } return n; }, { fallen: [[7, t(r`Nach $7$ Aufprallen sind es noch etwa $0.21$ m.`, r`Después de $7$ rebotes son todavía unos $0.21$ m.`, r`After $7$ bounces it is still about $0.21$ m.`)]] }),
      ],
      tipp: t(r`Schreibe die Höhe nach $n$ Aufprallen als $1.6\mal0.75^n$. Die zweite Frage löst du durch Probieren.`, r`Escribe la altura después de $n$ rebotes como $1.6\mal0.75^n$. La segunda pregunta se resuelve probando.`, r`Write the height after $n$ bounces as $1.6\mal0.75^n$. Answer the second question by trying values.`),
      schritte: [
        s(t('Gleichung', 'Ecuación', 'Equation'), r`$$h(n)=1.6\mal0.75^n$$`, r`$$h(3)=1.6\mal0.75^3=0.675$$`),
        s(t('Probieren', 'Probar', 'Try values'), r`$$h(7)=1.6\mal0.75^7\approx0.214$$`, r`$$h(8)=1.6\mal0.75^8\approx0.160$$`, t(r`Nach $7$ Aufprallen sind es noch über $20$ Zentimeter, nach $8$ nicht mehr.`, r`Después de $7$ rebotes son todavía más de $20$ centímetros; después de $8$, ya no.`, r`After $7$ bounces it is still more than $20$ centimetres, after $8$ it is not.`)),
      ] },
    { id: 'zwei-punkte', niveau: 2, punkte: 5, rechner: true,
      titel: t('Zwei Punkte, zwei Modelle', 'Dos puntos, dos modelos', 'Two points, two models'),
      aufgabe: [t(r`Ein Videokanal über Baumhäuser hat zu Beginn $25$ Abos und nach $2$ Monaten $36$. Wie geht es weiter? Einmal rechnest du mit linearem und einmal mit exponentiellem Wachstum.`, r`Un canal de videos sobre casas en los árboles tiene $25$ suscriptores al principio y $36$ después de $2$ meses. ¿Cómo sigue? Calcula una vez con crecimiento lineal y otra con crecimiento exponencial.`, r`A video channel about tree houses has $25$ subscribers at the start and $36$ after $2$ months. What happens next? Work it out once with linear and once with exponential growth.`)],
      felder: [
        zahl(t('Linear: Zuwachs pro Monat', 'Lineal: aumento por mes', 'Linear: increase per month'), 5.5, (m) => m.sekante((x) => (x ? 36 : 25), 0, 2), { fallen: [[11, t(r`Das ist der Zuwachs in $2$ Monaten.`, r`Ese es el aumento en $2$ meses.`, r`That is the increase over $2$ months.`), () => 36 - 25]] }),
        zahl(t('Exponentiell: Faktor pro Monat', 'Exponencial: factor por mes', 'Exponential: factor per month'), 1.2, (m) => m.nullstellen((a) => 25 * a * a - 36, 0, 5)[0], { fallen: [[1.44, t(r`Das ist der Faktor für $2$ Monate. Ziehe die Wurzel.`, r`Ese es el factor para $2$ meses. Saca la raíz.`, r`That is the factor for $2$ months. Take the square root.`), () => 36 / 25], [0.72, t(r`Zweimal derselbe Faktor heißt $a\mal a$. Ziehe die Wurzel, statt zu halbieren.`, r`Dos veces el mismo factor es $a\mal a$. Saca la raíz en vez de dividir por la mitad.`, r`The same factor twice means $a\mal a$. Take the square root instead of halving.`), () => 36 / 25 / 2]] }),
        zahl(t(r`Unterschied der beiden Vorhersagen nach $10$ Monaten, auf ganze Abos gerundet`, r`Diferencia entre las dos predicciones después de $10$ meses, redondeada a suscriptores enteros`, r`Difference between the two predictions after $10$ months, to the nearest whole subscriber`), 75, () => oft(25, 10, (x) => x * 1.2) - (25 + 10 * 5.5), { tol: 0.5 }),
      ],
      tipp: t('Linear: Wie viel kommt in einem Monat dazu? Exponentiell: Welche Zahl ergibt zweimal malgenommen das Verhältnis?', 'Lineal: ¿cuánto se suma en un mes? Exponencial: ¿qué número, multiplicado dos veces, da el cociente?', 'Linear: how much is added in one month? Exponential: which number, multiplied twice, gives the ratio?'),
      schritte: [
        s(t('Linear', 'Lineal', 'Linear'), r`$$m=\frac{36-25}{2}=5.5$$`, r`$$f(t)=25+5.5t$$`),
        s(t('Exponentiell', 'Exponencial', 'Exponential'), r`$$25\mul a^2=36\RA a=\sqrt{\frac{36}{25}}=1.2$$`, r`$$g(t)=25\mal1.2^t$$`),
        s(t(r`Nach $10$ Monaten`, r`Después de $10$ meses`, r`After $10$ months`), r`$$f(10)=25+5.5\mal10=80$$`, r`$$g(10)=25\mal1.2^{10}\approx154.8$$`, t(r`Der Unterschied ist rund $75$ Abos. Zwei Werte allein sagen also nicht, welches Modell stimmt.`, r`La diferencia es de unos $75$ suscriptores. Dos valores solos no dicen, entonces, qué modelo es el correcto.`, r`The difference is about $75$ subscribers. So two values alone do not tell you which model is right.`)),
      ] },
    { id: 'sammelkarte', niveau: 2, punkte: 4, rechner: true,
      titel: t('Wie schnell steigt der Wert?', '¿Con qué rapidez sube el valor?', 'How fast does the value rise?'),
      aufgabe: [t(r`Eine Sammelkarte war $60$ € wert. $5$ Jahre später sind es $96.63$ €. Nimm an, dass der Wert jedes Jahr um denselben Prozentsatz gestiegen ist.`, r`Una carta coleccionable valía $60$ €. $5$ años después vale $96.63$ €. Supón que el valor subió cada año el mismo porcentaje.`, r`A trading card was worth €$60$. $5$ years later it is worth €$96.63$. Assume that the value rose by the same percentage every year.`)],
      felder: [
        zahl(t('Um wie viel Prozent stieg der Wert pro Jahr (auf ganze Prozent gerundet)?', '¿Qué porcentaje subió el valor por año (redondeado a un porcentaje entero)?', 'By what percentage did the value rise each year (to the nearest whole percent)?'), 10, (m) => 100 * (m.nullstellen((a) => 60 * a ** 5 - 96.63, 0.5, 3)[0] - 1), { tol: 0.05, prozent: true, einheit: '%', fallen: [[12.2, t(r`Du hast die gesamte Steigerung durch $5$ geteilt. Der Faktor wirkt aber fünfmal hintereinander: Ziehe die fünfte Wurzel.`, r`Dividiste el aumento total entre $5$. Pero el factor actúa cinco veces seguidas: saca la raíz quinta.`, r`You divided the total increase by $5$. But the factor acts five times in a row: take the fifth root.`), () => (100 * (96.63 / 60 - 1)) / 5], [61.05, t(r`Das ist die Steigerung in allen $5$ Jahren zusammen.`, r`Ese es el aumento de los $5$ años juntos.`, r`That is the increase over all $5$ years together.`), () => 100 * (96.63 / 60 - 1)]] }),
        zahl(t(r`Wert nach weiteren $5$ Jahren, wenn es so weitergeht`, r`Valor después de otros $5$ años, si sigue así`, r`Value after another $5$ years if this continues`), 155.62, () => oft(60, 10, (x) => x * 1.1), { tol: 0.05, einheit: '€', fallen: [[133.26, t(r`Es kommt nicht derselbe Betrag dazu, sondern derselbe Faktor.`, r`No se suma la misma cantidad, sino que se aplica el mismo factor.`, r`It is not the same amount that is added but the same factor that applies.`), () => 96.63 + 36.63]] }),
      ],
      tipp: t(r`Teile den neuen Wert durch den alten. Das Ergebnis ist $a^5$.`, r`Divide el valor nuevo entre el antiguo. El resultado es $a^5$.`, r`Divide the new value by the old one. The result is $a^5$.`),
      schritte: [
        s(t('Gleichung', 'Ecuación', 'Equation'), r`$$60\mul a^5=96.63$$`, r`$$a^5=\frac{96.63}{60}=1.6105$$`),
        s(t('Fünfte Wurzel', 'Raíz quinta', 'Fifth root'), r`$$a=\sqrt[5]{1.6105}\approx1.10$$`, t(r`Mal $1.10$ heißt $\pz{10}$ mehr.`, r`Por $1.10$ significa un $\pz{10}$ más.`, r`Times $1.10$ means $\pz{10}$ more.`)),
        s(t(r`Nach insgesamt $10$ Jahren`, r`Después de $10$ años en total`, r`After $10$ years in total`), r`$$60\mal1.1^{10}\approx155.62$$`),
      ] },
    { id: 'preise-steigen', niveau: 3, punkte: 6, rechner: true,
      titel: t('Wenn die Preise steigen', 'Cuando suben los precios', 'When prices rise'),
      aufgabe: [t(r`**Inflation** heißt: Die Preise steigen. Nimm an, dass alles jedes Jahr um $\pz{3}$ teurer wird. Ein Wocheneinkauf kostet heute $80$ €. Runde auf Cent.`, r`**Inflación** significa que los precios suben. Supón que todo se encarece un $\pz{3}$ cada año. La compra semanal cuesta hoy $80$ €. Redondea a dos decimales.`, r`**Inflation** means that prices rise. Assume that everything gets $\pz{3}$ more expensive every year. The weekly shop costs €$80$ today. Round to the nearest cent.`)],
      felder: [
        zahl(t(r`Preis desselben Einkaufs in $10$ Jahren`, r`Precio de la misma compra en $10$ años`, r`Price of the same shop in $10$ years`), 107.51, () => oft(80, 10, (x) => x * 1.03), { tol: 0.006, einheit: '€', fallen: [[104, t(r`$10$-mal $\pz{3}$ sind nicht $\pz{30}$. Der Faktor $1.03$ wirkt zehnmal hintereinander.`, r`$10$ veces un $\pz{3}$ no es un $\pz{30}$. El factor $1.03$ actúa diez veces seguidas.`, r`$10$ times $\pz{3}$ is not $\pz{30}$. The factor $1.03$ acts ten times in a row.`), () => 80 * 1.3]] }),
        zahl(t(r`Du versteckst heute $100$ € in einer Schublade. Was du in $10$ Jahren damit kaufen kannst, kostet heute …`, r`Hoy guardas $100$ € en un cajón. Lo que podrás comprar con ellos en $10$ años cuesta hoy…`, r`You hide €$100$ in a drawer today. What you can buy with it in $10$ years costs today …`), 74.41, (m) => m.nullstellen((x) => oft(x, 10, (y) => y * 1.03) - 100, 1, 200)[0], { tol: 0.006, einheit: '€', fallen: [[73.74, t(r`„Plus $\pz{3}$“ rückwärts heißt durch $1.03$ teilen und nicht mit $0.97$ multiplizieren.`, r`«Más un $\pz{3}$» al revés significa dividir entre $1.03$, no multiplicar por $0.97$.`, r`“Plus $\pz{3}$” backwards means dividing by $1.03$, not multiplying by $0.97$.`), () => oft(100, 10, (x) => x * 0.97)], [134.39, t('Die Preise steigen, also kannst du später weniger kaufen, nicht mehr.', 'Los precios suben, así que más adelante puedes comprar menos, no más.', 'Prices rise, so later you can buy less, not more.'), () => oft(100, 10, (x) => x * 1.03)]] }),
        zahl(t(r`Stattdessen bringst du die $100$ € für $\pz{2}$ Zinsen im Jahr zur Bank. Was du in $10$ Jahren damit kaufen kannst, kostet heute …`, r`En lugar de eso, llevas los $100$ € al banco al $\pz{2}$ anual. Lo que podrás comprar con ellos en $10$ años cuesta hoy…`, r`Instead you put the €$100$ in the bank at $\pz{2}$ interest a year. What you can buy with it in $10$ years costs today …`), 90.7, () => oft(100, 10, (x) => (x * 1.02) / 1.03), { tol: 0.006, einheit: '€', fallen: [[121.9, t('Das steht dann auf dem Konto. Die Preise sind aber auch gestiegen.', 'Eso es lo que habrá en la cuenta. Pero los precios también subieron.', 'That is what will be in the account. But prices have risen as well.'), () => oft(100, 10, (x) => x * 1.02)]] }),
      ],
      tipp: t(r`In die Zukunft: mal $1.03$ für jedes Jahr. Zurück auf heutige Preise: geteilt durch $1.03$ für jedes Jahr.`, r`Hacia el futuro: por $1.03$ cada año. De vuelta a los precios de hoy: dividido entre $1.03$ cada año.`, r`Into the future: times $1.03$ for each year. Back to today's prices: divided by $1.03$ for each year.`),
      schritte: [
        s(t('Der Einkauf wird teurer', 'La compra se encarece', 'The shop gets more expensive'), r`$$80\mal1.03^{10}\approx107.51$$`),
        s(t('Das Geld in der Schublade', 'El dinero en el cajón', 'The money in the drawer'), t(r`Eine Ware, die in $10$ Jahren $100$ € kostet, kostet heute $x$ €:`, r`Un producto que en $10$ años costará $100$ € cuesta hoy $x$ €:`, r`Something that will cost €$100$ in $10$ years costs €$x$ today:`), r`$$x\mal1.03^{10}=100$$`, r`$$x=\frac{100}{1.03^{10}}\approx74.41$$`),
        s(t('Das Geld auf der Bank', 'El dinero en el banco', 'The money in the bank'), r`$$\frac{100\mal1.02^{10}}{1.03^{10}}\approx90.70$$`, t('Auch mit Zinsen verlierst du etwas, weil die Preise schneller steigen als dein Guthaben.', 'Aun con intereses pierdes algo, porque los precios suben más rápido que tu saldo.', 'Even with interest you lose a little, because prices rise faster than your balance.')),
      ] },
  ],
};
