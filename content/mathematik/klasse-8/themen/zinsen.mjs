import { t, r, s, zahl } from '../../../helfer.mjs';

/** Zinsen, Tag für Tag aufaddiert: ein Jahr hat 360 Zinstage */
const zinsen = (kapital, satz, tage = 360) => { let z = 0; for (let i = 0; i < tage; i++) z += (kapital * satz) / 100 / 360; return z; };
/** Guthaben nach einigen Jahren, die Zinsen bleiben auf dem Konto */
const konto = (kapital, satz, jahre) => { let k = kapital; for (let i = 0; i < jahre; i++) k += (k * satz) / 100; return k; };
/** Zinstage zwischen zwei Daten [Tag, Monat], jeder Monat mit 30 Tagen */
const tage = ([a, b], [c, d]) => { let n = 0; while (a !== c || b !== d) { n++; a++; if (a > 30) { a = 1; b++; } } return n; };

const strich = (von, nach) => ({ von, nach, stil: 'achse' });
/** Ein Zinsjahr als Streifen aus zwölf Monaten zu 30 Tagen, die ersten `bis` Tage gefärbt */
const jahr = (bis) => ({ x: [-28, 388], y: [-32, 76], flaechen: [{ ecken: [[0, 0], [bis, 0], [bis, 40], [0, 40]] }],
  strecken: [strich([0, 0], [360, 0]), strich([0, 40], [360, 40]), ...Array.from({ length: 13 }, (_, i) => strich([30 * i, i % 3 ? 14 : 0], [30 * i, i % 3 ? 26 : 40])), { von: [bis, 0], nach: [bis, 46] }],
  texte: [{ p: [0, 0], n: '0', lage: 'u' }, { p: [90, 0], n: '90', lage: 'u' }, { p: [180, 0], n: '180', lage: 'u' }, { p: [270, 0], n: '270', lage: 'u' }, { p: [360, 0], n: '360', lage: 'u' }, { p: [bis, 44], n: t(`${bis} Tage`, `${bis} días`, `${bis} days`), lage: 'o' }] });

export default {
  id: 'zinsen', reihe: 110, bereich: 'prozente', farbe: 'petrol', vorher: ['prozentrechnung'],
  slug: t('zinsen', 'intereses', 'interest'),
  titel: t('Zinsen', 'Intereses', 'Interest'),
  kurz: t(
    'Zinsen für ein Jahr, für Monate und für Tage, und was passiert, wenn auch die Zinsen Zinsen bringen.',
    'Intereses de un año, de varios meses o de varios días, y qué pasa cuando los intereses también dan intereses.',
    'Interest for a year, for months and for days, and what happens when the interest earns interest too.',
  ),
  suche: t(
    'Zinsen Zinssatz Kapital Zinsrechnung Jahreszinsen Monatszinsen Tageszinsen Zinstage Zinseszins Kredit Sparen Guthaben Konto Zinsformel',
    'intereses tasa de interés capital interés simple interés compuesto mensual diario días de interés préstamo ahorro saldo cuenta fórmula',
    'interest rate principal simple interest compound interest monthly daily days loan savings balance account formula',
  ),
  merke: [
    { titel: t('Zinsen sind Prozentrechnung', 'Los intereses son porcentajes', 'Interest is a percentage'), text: [
      t(r`Wer sich Geld leiht, zahlt dafür etwas: die **Zinsen** $Z$. Wer Geld spart, bekommt Zinsen. Das geliehene oder gesparte Geld heißt **Kapital** $K$. Der **Zinssatz** $p$ sagt, wie viel Prozent davon die Zinsen **für ein ganzes Jahr** sind.`, r`Quien pide dinero prestado paga algo por ello: los **intereses** $Z$. Quien ahorra recibe intereses. El dinero prestado o ahorrado se llama **capital** $K$. La **tasa de interés** $p$ dice qué porcentaje del capital son los intereses **de un año entero**.`, r`If you borrow money, you pay something for it: the **interest** $Z$. If you save money, you receive interest. The money borrowed or saved is called the **principal** $K$. The **interest rate** $p$ tells you what percentage of it the interest is **for a whole year**.`),
      { tabelle: [[t('Zinsen', 'Intereses', 'Interest'), t('Prozente', 'Porcentajes', 'Percentages')], [t('Kapital K', 'capital K', 'principal K'), t('Grundwert G', 'total G', 'whole G')], [t('Zinsen Z', 'intereses Z', 'interest Z'), t('Prozentwert W', 'parte W', 'part W')], [t('Zinssatz p', 'tasa p', 'rate p'), t('Prozentsatz p', 'porcentaje p', 'percentage p')]] },
      t(r`$600$ € zu $\pz{3}$ bringen in einem Jahr $600\mal0.03=18$ € Zinsen.`, r`$600$ € al $\pz{3}$ dan en un año $600\mal0.03=18$ € de intereses.`, r`$600$ € at $\pz{3}$ earns $600\mal0.03=18$ € interest in one year.`),
    ] },
    { titel: t('Nur ein Teil des Jahres', 'Solo una parte del año', 'Only part of a year'), text: [
      t(r`Liegt das Geld kürzer auf dem Konto, gibt es nur den passenden Teil der Jahreszinsen. Zum Rechnen vereinbart man: Ein Jahr hat $360$ Tage, jeder Monat hat $30$ Tage.`, r`Si el dinero está menos tiempo en la cuenta, solo se paga la parte correspondiente de los intereses anuales. Para calcular se acuerda que un año tiene $360$ días y cada mes, $30$ días.`, r`If the money is in the account for less time, you only get the matching part of the yearly interest. For the calculation people agree on this: a year has $360$ days and every month has $30$ days.`),
      { figur: jahr(60), alt: t('Streifen für ein Zinsjahr mit 360 Tagen. Er ist in vier Vierteljahre geteilt. Die ersten 60 Tage sind gefärbt.', 'Tira que representa un año de 360 días, dividida en cuatro trimestres. Los primeros 60 días están coloreados.', 'Bar for an interest year of 360 days, divided into four quarters. The first 60 days are shaded.') },
      t(r`$60$ Tage sind ein Sechstel vom Jahr. Aus $18$ € Jahreszinsen werden $3$ €. Mit $m$ Monaten oder $t$ Tagen gilt:`, r`$60$ días son la sexta parte del año. De $18$ € de intereses anuales quedan $3$ €. Con $m$ meses o $t$ días se cumple:`, r`$60$ days is one sixth of the year. $18$ € yearly interest becomes $3$ €. For $m$ months or $t$ days:`),
      r`$$Z=K\mul p\mul\frac{m}{12}$$`, r`$$Z=K\mul p\mul\frac{t}{360}$$`,
      t(r`Rückwärts hilft immer der Umweg über das ganze Jahr. Suchst du den Zinssatz, rechne die Zinsen zuerst auf ein Jahr hoch. Suchst du die Zeit, vergleiche mit den Jahreszinsen: $4$ € von $16$ € sind ein Viertel, also $90$ Tage.`, r`Hacia atrás siempre ayuda pasar por el año entero. Si buscas la tasa, calcula primero los intereses de un año. Si buscas el tiempo, compara con los intereses anuales: $4$ € de $16$ € es la cuarta parte, es decir, $90$ días.`, r`Working backwards, it always helps to go via the whole year. If you want the rate, first work out the interest for a full year. If you want the time, compare with the yearly interest: $4$ € out of $16$ € is a quarter, so $90$ days.`),
    ] },
    { titel: t('Zinseszins', 'Interés compuesto', 'Compound interest'), text: [
      t(r`Bleiben die Zinsen auf dem Konto, bringen sie im nächsten Jahr selbst Zinsen. Bei $\pz{6}$ rechnest du jedes Jahr mal $1.06$. Nach $n$ Jahren sind es:`, r`Si los intereses se quedan en la cuenta, al año siguiente también dan intereses. Con el $\pz{6}$ multiplicas cada año por $1.06$. Después de $n$ años hay:`, r`If the interest stays in the account, it earns interest itself in the next year. At $\pz{6}$ you multiply by $1.06$ every year. After $n$ years there is:`),
      r`$$K\mal1.06^n$$`,
      t(r`Ist der Zinssatz jedes Jahr anders, multiplizierst du die verschiedenen Faktoren. Erst $\pz{2}$, dann $\pz{5}$: $1.02\mal1.05=1.071$, zusammen also $\pz{7.1}$ mehr. Das gilt für jedes Kapital, ob klein oder groß.`, r`Si la tasa cambia cada año, multiplicas los distintos factores. Primero $\pz{2}$ y luego $\pz{5}$: $1.02\mal1.05=1.071$, en total un $\pz{7.1}$ más. Vale para cualquier capital, pequeño o grande.`, r`If the rate is different each year, you multiply the different multipliers. First $\pz{2}$, then $\pz{5}$: $1.02\mal1.05=1.071$, so $\pz{7.1}$ more in total. This holds for any principal, small or large.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Auf einem Konto liegen $2400$ € zu $\pz{4}$. Wie viele Zinsen gibt es nach $5$ Monaten? Wie viel Geld ist es nach $2$ Jahren, wenn die Zinsen auf dem Konto bleiben?`, r`En una cuenta hay $2400$ € al $\pz{4}$. ¿Cuántos intereses hay después de $5$ meses? ¿Cuánto dinero hay después de $2$ años si los intereses se quedan en la cuenta?`, r`There is $2400$ € in an account at $\pz{4}$. How much interest is there after $5$ months? How much money is there after $2$ years if the interest stays in the account?`)],
    schritte: [
      s(t('Zinsen für ein Jahr', 'Intereses de un año', 'Interest for one year'), r`$$2400\mal0.04=96$$`),
      s(t('Der passende Teil', 'La parte que corresponde', 'The matching part'), t(r`$5$ von $12$ Monaten:`, r`$5$ de $12$ meses:`, r`$5$ out of $12$ months:`), r`$$96\mal\frac{5}{12}=40$$`),
      s(t('Zwei Jahre mit Zinseszins', 'Dos años con interés compuesto', 'Two years with compound interest'), t(r`Jedes Jahr mal $1.04$:`, r`Cada año por $1.04$:`, r`Times $1.04$ each year:`), r`$$2400\mal1.04^2=2595.84$$`),
    ],
    antwort: t(r`Nach $5$ Monaten sind es $40$ € Zinsen. Nach $2$ Jahren liegen $2595.84$ € auf dem Konto.`, r`Después de $5$ meses hay $40$ € de intereses. Después de $2$ años hay $2595.84$ € en la cuenta.`, r`After $5$ months there is $40$ € interest. After $2$ years there is $2595.84$ € in the account.`),
  },
  fehler: [
    { titel: t('Die Zeit vergessen', 'Olvidar el tiempo', 'Forgetting the time'), text: [t(r`Der Zinssatz gilt immer für ein ganzes Jahr. Für $3$ Monate gibt es nur ein Viertel der Jahreszinsen.`, r`La tasa vale siempre para un año entero. En $3$ meses solo se paga la cuarta parte de los intereses anuales.`, r`The interest rate is always for a whole year. For $3$ months you only get a quarter of the yearly interest.`)] },
    { titel: t('Monate und Tage gemischt', 'Mezclar meses y días', 'Mixing months and days'), text: [t(r`Monate teilst du durch $12$, Tage durch $360$. $2$ Monate und $10$ Tage sind $70$ Tage, also $\frac{70}{360}$ vom Jahr.`, r`Los meses se dividen entre $12$ y los días, entre $360$. $2$ meses y $10$ días son $70$ días, es decir, $\frac{70}{360}$ del año.`, r`Divide months by $12$ and days by $360$. $2$ months and $10$ days is $70$ days, so $\frac{70}{360}$ of the year.`)] },
    { titel: t('Beim Zinseszins nur addiert', 'Solo sumar en el interés compuesto', 'Only adding with compound interest'), text: [t(r`$\pz{10}$ in drei Jahren hintereinander sind nicht $\pz{30}$. Es gilt $1.1^3=1.331$, also $\pz{33.1}$ mehr.`, r`Un $\pz{10}$ durante tres años seguidos no es un $\pz{30}$. Se cumple $1.1^3=1.331$, es decir, un $\pz{33.1}$ más.`, r`$\pz{10}$ for three years in a row is not $\pz{30}$. We have $1.1^3=1.331$, so $\pz{33.1}$ more.`)] },
  ],
  aufgaben: [
    { id: 'ein-jahr', niveau: 1, punkte: 3, rechner: true,
      titel: t('Sparen für ein Jahr', 'Ahorrar durante un año', 'Saving for one year'),
      aufgabe: [t(r`Drei Freundinnen legen Geld für genau ein Jahr an. Berechne die fehlende Größe.`, r`Tres amigas ahorran dinero durante exactamente un año. Calcula la cantidad que falta.`, r`Three friends put money into savings for exactly one year. Work out the missing quantity.`)],
      felder: [
        zahl(t(r`Mara spart für den Führerschein: $650$ € zu $\pz{2}$. Zinsen?`, r`Mara ahorra para la licencia de conducir: $650$ € al $\pz{2}$. ¿Intereses?`, r`Mara is saving for her driving licence: $650$ € at $\pz{2}$. Interest?`), 13, () => zinsen(650, 2), { einheit: '€', fallen: [[1300, t(r`$\pz{2}$ sind $0.02$, nicht $2$.`, r`El $\pz{2}$ es $0.02$, no $2$.`, r`$\pz{2}$ is $0.02$, not $2$.`), () => 650 * 2]] }),
        zahl(t(r`Nele bekommt für $480$ € nach einem Jahr $12$ € Zinsen. Zinssatz?`, r`Nele recibe $12$ € de intereses por $480$ € después de un año. ¿Tasa de interés?`, r`Nele receives $12$ € interest on $480$ € after one year. Interest rate?`), 2.5, (m) => m.nullstellen((p) => (480 * p) / 100 - 12, 0, 50)[0], { prozent: true, einheit: '%', fallen: [[40, t(r`Teile die Zinsen durch das Kapital, nicht umgekehrt.`, r`Divide los intereses entre el capital, no al revés.`, r`Divide the interest by the principal, not the other way round.`), () => 480 / 12]] }),
        zahl(t(r`Olga bekommt bei $\pz{1.5}$ nach einem Jahr $27$ € Zinsen. Kapital?`, r`Olga recibe $27$ € de intereses después de un año al $\pz{1.5}$. ¿Capital?`, r`Olga receives $27$ € interest after one year at $\pz{1.5}$. Principal?`), 1800, (m) => m.nullstellen((k) => (k * 1.5) / 100 - 27, 0, 9000)[0], { einheit: '€', fallen: [[0.405, t(r`Das sind $\pz{1.5}$ von $27$ €. Die $27$ € sind aber die Zinsen, nicht das Kapital.`, r`Eso es el $\pz{1.5}$ de $27$ €. Pero los $27$ € son los intereses, no el capital.`, r`That is $\pz{1.5}$ of $27$ €. But $27$ € is the interest, not the principal.`), () => (27 * 1.5) / 100]] }),
      ],
      tipp: t(r`Das Kapital ist immer $\pz{100}$.`, r`El capital es siempre el $\pz{100}$.`, r`The principal is always $\pz{100}$.`),
      schritte: [
        s('Mara', r`$$650\mal0.02=13$$`),
        s('Nele', r`$$12\geteilt480=0.025=\pz{2.5}$$`),
        s('Olga', r`$$27\geteilt0.015=1800$$`),
      ] },
    { id: 'schuelerfirma', niveau: 2, punkte: 4, rechner: true,
      titel: t('Ein Kredit für die Schülerfirma', 'Un préstamo para la empresa escolar', 'A loan for the school company'),
      aufgabe: [t(r`Eine Schülerfirma bedruckt T-Shirts. Für die Maschine leiht sie sich beim Förderverein $900$ € zu $\pz{6}$.`, r`Una empresa escolar estampa camisetas. Para comprar la máquina, la asociación de padres le presta $900$ € al $\pz{6}$.`, r`A company run by pupils prints T-shirts. To buy the machine, it borrows $900$ € at $\pz{6}$ from the parents' association.`)],
      felder: [
        zahl(t(r`Wie viele Zinsen fallen in $4$ Monaten an?`, r`¿Cuántos intereses hay que pagar por $4$ meses?`, r`How much interest is due for $4$ months?`), 18, () => zinsen(900, 6, 120), { einheit: '€', fallen: [[54, t('Das sind die Zinsen für ein ganzes Jahr.', 'Esos son los intereses de un año entero.', 'That is the interest for a whole year.'), () => zinsen(900, 6)], [216, t(r`Der Zinssatz gilt für ein Jahr, nicht für einen Monat.`, r`La tasa vale para un año, no para un mes.`, r`The rate is for a year, not for a month.`), () => 4 * zinsen(900, 6)]] }),
        zahl(t(r`Wie viel muss sie nach $4$ Monaten insgesamt zurückzahlen?`, r`¿Cuánto debe devolver en total después de $4$ meses?`, r`How much does it have to pay back altogether after $4$ months?`), 918, () => 900 + zinsen(900, 6, 120), { einheit: '€' }),
        zahl(t(r`Die T-Shirts verkaufen sich so gut, dass sie das Geld schon nach $50$ Tagen zurückgibt. Wie viele Zinsen sind es dann?`, r`Las camisetas se venden tan bien que devuelve el dinero ya después de $50$ días. ¿Cuántos intereses paga entonces?`, r`The T-shirts sell so well that it pays the money back after only $50$ days. How much interest is it then?`), 7.5, () => zinsen(900, 6, 50), { einheit: '€', fallen: [[225, t(r`Tage teilst du durch $360$, nicht durch $12$.`, r`Los días se dividen entre $360$, no entre $12$.`, r`Divide days by $360$, not by $12$.`), () => (54 * 50) / 12]] }),
      ],
      tipp: t('Berechne zuerst die Zinsen für ein ganzes Jahr.', 'Calcula primero los intereses de un año entero.', 'First work out the interest for a whole year.'),
      schritte: [
        s(t('Ein Jahr', 'Un año', 'One year'), r`$$900\mal0.06=54$$`),
        s(t('Vier Monate', 'Cuatro meses', 'Four months'), r`$$54\mal\frac{4}{12}=18$$`),
        s(t('Zurückzahlen', 'Devolver', 'Paying back'), r`$$900+18=918$$`),
        s(t(r`$50$ Tage`, r`$50$ días`, r`$50$ days`), r`$$54\mal\frac{50}{360}=7.5$$`),
      ] },
    { id: 'spaeter-zahlen', niveau: 2, punkte: 4, rechner: true,
      titel: t('Heute kaufen, später zahlen', 'Compra hoy y paga después', 'Buy now, pay later'),
      aufgabe: [t(r`Ein Händler wirbt für ein Mikrofon: „Zahle heute $320$ € oder in $3$ Monaten $328$ €.“ Wer später zahlt, leiht sich also $320$ € und zahlt dafür Zinsen.`, r`Una tienda anuncia un micrófono: «Paga hoy $320$ € o dentro de $3$ meses $328$ €». Quien paga después recibe, en realidad, un préstamo de $320$ € y paga intereses.`, r`A shop advertises a microphone: “Pay $320$ € today, or $328$ € in $3$ months.” So if you pay later, you are borrowing $320$ € and paying interest for it.`)],
      felder: [
        zahl(t(r`Wie viele Zinsen wären das in einem ganzen Jahr?`, r`¿Cuántos intereses serían en un año entero?`, r`How much interest would that be for a whole year?`), 32, () => ((328 - 320) / 90) * 360, { einheit: '€', fallen: [[8, t(r`Das sind die Zinsen für $3$ Monate.`, r`Esos son los intereses de $3$ meses.`, r`That is the interest for $3$ months.`), () => 328 - 320]] }),
        zahl(t('Welchem Zinssatz entspricht das Angebot?', '¿A qué tasa de interés equivale la oferta?', 'What interest rate is the offer equal to?'), 10, (m) => m.nullstellen((p) => zinsen(320, p, 90) - 8, 0, 100)[0], { prozent: true, einheit: '%', fallen: [[2.5, t('Der Zinssatz gilt für ein Jahr, nicht für ein Vierteljahr.', 'La tasa vale para un año, no para un trimestre.', 'The rate is for a year, not for a quarter of a year.'), () => (100 * 8) / 320]] }),
        zahl(t(r`Eine Bank verlangt $\pz{7}$. Wie viele Zinsen kosten $320$ € dort für $3$ Monate?`, r`Un banco cobra el $\pz{7}$. ¿Cuántos intereses cuestan allí $320$ € durante $3$ meses?`, r`A bank charges $\pz{7}$. How much interest does $320$ € cost there for $3$ months?`), 5.6, () => zinsen(320, 7, 90), { einheit: '€', fallen: [[22.4, t('Das sind die Zinsen für ein ganzes Jahr.', 'Esos son los intereses de un año entero.', 'That is the interest for a whole year.'), () => zinsen(320, 7)]] }),
      ],
      tipp: t(r`Wie oft passen $3$ Monate in ein Jahr?`, r`¿Cuántas veces caben $3$ meses en un año?`, r`How many times do $3$ months fit into a year?`),
      schritte: [
        s(t('Zinsen für drei Monate', 'Intereses de tres meses', 'Interest for three months'), r`$$328-320=8$$`),
        s(t('Auf ein Jahr hochrechnen', 'Pasar a un año', 'Scale up to a year'), t(r`Ein Jahr hat viermal $3$ Monate:`, r`Un año tiene cuatro veces $3$ meses:`, r`A year is four times $3$ months:`), r`$$8\mal4=32$$`),
        s(t('Zinssatz', 'Tasa de interés', 'Interest rate'), r`$$32\geteilt320=0.1=\pz{10}$$`),
        s(t('Bei der Bank', 'En el banco', 'At the bank'), r`$$320\mal0.07\mal\frac{3}{12}=5.6$$`),
      ] },
    { id: 'zinstage', niveau: 2, punkte: 4, rechner: true,
      titel: t('Vom Frühling bis zum Sommer', 'De la primavera al verano', 'From spring to summer'),
      aufgabe: [t(r`Yara zahlt am $10$. März $1440$ € auf ein Konto ein. Der Zinssatz ist $\pz{2.5}$. Am $25$. August hebt sie alles wieder ab. Rechne mit $30$ Tagen für jeden Monat.`, r`Yara ingresa $1440$ € en una cuenta el $10$ de marzo. La tasa es del $\pz{2.5}$. El $25$ de agosto lo retira todo. Cuenta $30$ días por mes.`, r`Yara pays $1440$ € into an account on $10$ March. The interest rate is $\pz{2.5}$. On $25$ August she takes everything out again. Count $30$ days for every month.`)],
      felder: [
        zahl(t('Wie viele Zinstage sind das?', '¿Cuántos días de interés son?', 'How many days of interest is that?'), 165, () => tage([10, 3], [25, 8]), { fallen: [[195, t('Vom 10. März bis zum 10. August sind es fünf Monate, nicht sechs.', 'Del 10 de marzo al 10 de agosto hay cinco meses, no seis.', 'From 10 March to 10 August is five months, not six.'), () => 6 * 30 + 15]] }),
        zahl(t('Wie viele Zinsen bekommt sie?', '¿Cuántos intereses recibe?', 'How much interest does she receive?'), 16.5, () => zinsen(1440, 2.5, 165), { einheit: '€', fallen: [[36, t('Das sind die Zinsen für ein ganzes Jahr.', 'Esos son los intereses de un año entero.', 'That is the interest for a whole year.'), () => zinsen(1440, 2.5)]] }),
        zahl(t(r`Yara hatte auf $24$ € Zinsen gehofft. Wie viele Tage hätte das Geld dafür auf dem Konto liegen müssen?`, r`Yara esperaba recibir $24$ € de intereses. ¿Cuántos días tendría que haber estado el dinero en la cuenta?`, r`Yara had hoped for $24$ € interest. How many days would the money have needed to stay in the account?`), 240, () => { let n = 0; while (zinsen(1440, 2.5, n) < 24 - 1e-9) n++; return n; }, { fallen: [[8, t('Das sind Monate. Gefragt sind Tage.', 'Eso son meses. Se piden días.', 'That is months. The question asks for days.'), () => (24 / 36) * 12]] }),
      ],
      tipp: t('Zähle zuerst ganze Monate, dann die restlichen Tage.', 'Cuenta primero los meses enteros y luego los días que faltan.', 'Count whole months first, then the remaining days.'),
      schritte: [
        s(t('Tage zählen', 'Contar los días', 'Count the days'), t(r`Vom $10$. März bis zum $10$. August sind es $5$ Monate, dann noch $15$ Tage:`, r`Del $10$ de marzo al $10$ de agosto hay $5$ meses, y luego $15$ días más:`, r`From $10$ March to $10$ August is $5$ months, then another $15$ days:`), r`$$5\mal30+15=165$$`),
        s(t('Zinsen', 'Intereses', 'Interest'), t('Für ein Jahr und dann für den passenden Teil:', 'De un año y luego de la parte que corresponde:', 'For a year, then for the matching part:'), r`$$1440\mal0.025=36$$`, r`$$36\mal\frac{165}{360}=16.5$$`),
        s(t(r`$24$ € Zinsen`, r`$24$ € de intereses`, r`$24$ € interest`), t(r`Welcher Teil der Jahreszinsen ist das?`, r`¿Qué parte de los intereses anuales es?`, r`What part of the yearly interest is that?`), r`$$\frac{24}{36}\mal360=240$$`),
      ] },
    { id: 'abheben', niveau: 2, punkte: 5, rechner: true,
      titel: t('Abheben oder stehen lassen?', '¿Retirar o dejar?', 'Withdraw or leave it?'),
      aufgabe: [t(r`Ella und Finn legen je $800$ € zu $\pz{5}$ an. Finn hebt die Zinsen am Ende jedes Jahres ab und legt sie in eine Dose. Ella lässt ihre Zinsen auf dem Konto. Runde auf Cent.`, r`Ella y Finn ponen $800$ € cada uno al $\pz{5}$. Finn retira los intereses al final de cada año y los guarda en una lata. Ella deja los suyos en la cuenta. Redondea a céntimos.`, r`Ella and Finn each put $800$ € into savings at $\pz{5}$. At the end of each year Finn withdraws his interest and puts it in a tin. Ella leaves hers in the account. Round to the nearest cent.`)],
      felder: [
        zahl(t(r`Wie viel Geld ist nach $4$ Jahren in Finns Dose?`, r`¿Cuánto dinero hay en la lata de Finn después de $4$ años?`, r`How much money is in Finn's tin after $4$ years?`), 160, () => { let d = 0; for (let i = 0; i < 4; i++) d += zinsen(800, 5); return d; }, { einheit: '€', fallen: [[40, t('So viel kommt in einem Jahr dazu.', 'Eso es lo que se añade en un año.', 'That is what is added in one year.'), () => zinsen(800, 5)]] }),
        zahl(t(r`Wie viel Geld hat Ella nach $4$ Jahren auf dem Konto?`, r`¿Cuánto dinero tiene Ella en la cuenta después de $4$ años?`, r`How much money does Ella have in her account after $4$ years?`), 972.41, () => konto(800, 5, 4), { einheit: '€', tol: 0.006, fallen: [[960, t('Auch die Zinsen bringen bei Ella Zinsen. Rechne jedes Jahr mit dem neuen Kontostand.', 'En el caso de Ella, los intereses también dan intereses. Usa cada año el saldo nuevo.', "Ella's interest earns interest too. Use the new balance each year."), () => 800 + 4 * 40]] }),
        zahl(t(r`Wie viel mehr Zinsen bekommt Ella im Jahr $4$ als im Jahr $1$?`, r`¿Cuánto más recibe Ella de intereses en el año $4$ que en el año $1$?`, r`How much more interest does Ella receive in year $4$ than in year $1$?`), 6.31, () => konto(800, 5, 4) - konto(800, 5, 3) - zinsen(800, 5), { einheit: '€', tol: 0.006, fallen: [[12.41, t(r`So viel mehr hat Ella nach $4$ Jahren insgesamt. Vergleiche nur die Zinsen aus Jahr $4$ und Jahr $1$.`, r`Eso es lo que Ella tiene de más en total después de $4$ años. Compara solo los intereses del año $4$ y del año $1$.`, r`That is how much more Ella has altogether after $4$ years. Compare only the interest from year $4$ and year $1$.`), () => konto(800, 5, 4) - 800 - 160]] }),
      ],
      tipp: t(r`Bei Finn sind es jedes Jahr gleich viele Zinsen. Bei Ella rechnest du jedes Jahr mal $1.05$.`, r`Finn recibe cada año los mismos intereses. En el caso de Ella multiplicas cada año por $1.05$.`, r`Finn gets the same interest every year. For Ella you multiply by $1.05$ each year.`),
      schritte: [
        s('Finn', r`$$4\mal800\mal0.05=160$$`),
        s('Ella', r`$$800\mal1.05^4\approx972.41$$`),
        s(t('Ellas Zinsen Jahr für Jahr', 'Los intereses de Ella año por año', "Ella's interest year by year"), t(r`Auch die Zinsen wachsen jedes Jahr mit dem Faktor $1.05$:`, r`Los intereses también crecen cada año con el factor $1.05$:`, r`The interest also grows by the multiplier $1.05$ each year:`),
          { tabelle: [[t('Jahr', 'Año', 'Year'), t('Zinsen', 'Intereses', 'Interest')], ['1', '40 €'], ['2', '42 €'], ['3', '44.10 €'], ['4', '46.31 €']] }, r`$$46.31-40=6.31$$`),
      ] },
    { id: 'altes-sparbuch', niveau: 3, punkte: 4, rechner: true,
      titel: t('Das vergessene Sparbuch', 'La libreta de ahorros olvidada', 'The forgotten savings book'),
      aufgabe: [t(r`In einem alten Sparbuch stehen nur zwei Zahlen: am Anfang $1250$ €, genau zwei Jahre später $1352$ €. Der Zinssatz war in beiden Jahren gleich, und die Zinsen blieben auf dem Konto.`, r`En una vieja libreta de ahorros solo hay dos números: al inicio, $1250$ €; exactamente dos años después, $1352$ €. La tasa fue la misma los dos años y los intereses se quedaron en la cuenta.`, r`An old savings book shows only two numbers: $1250$ € at the start and $1352$ € exactly two years later. The interest rate was the same in both years, and the interest stayed in the account.`)],
      felder: [
        zahl(t('Um wie viel Prozent ist das Geld in den zwei Jahren insgesamt gewachsen?', '¿En qué porcentaje creció el dinero en total en los dos años?', 'By what percentage did the money grow altogether over the two years?'), 8.16, () => (100 * (1352 - 1250)) / 1250, { prozent: true, einheit: '%', tol: 0.004, fallen: [[7.54, t(r`Vergleiche mit dem Anfang, also mit $1250$ €.`, r`Compara con el inicio, es decir, con $1250$ €.`, r`Compare with the start, that is with $1250$ €.`), () => (100 * 102) / 1352]] }),
        zahl(t('Wie hoch war der Zinssatz pro Jahr?', '¿Cuál era la tasa de interés anual?', 'What was the interest rate per year?'), 4, (m) => m.nullstellen((p) => konto(1250, p, 2) - 1352, 0, 50)[0], { prozent: true, einheit: '%', fallen: [[4.08, t('Die Hälfte ist etwas zu viel: Im zweiten Jahr wurden auch die Zinsen verzinst.', 'La mitad es un poco demasiado: en el segundo año los intereses también dieron intereses.', 'Half is a little too much: in the second year the interest earned interest too.'), () => 8.16 / 2]] }),
        zahl(t('Wie viel wäre es ein Jahr später gewesen?', '¿Cuánto habría sido un año después?', 'How much would it have been one year later?'), 1406.08, () => konto(1250, 4, 3), { einheit: '€', tol: 0.006, fallen: [[1403, t(r`Du hast noch einmal $51$ € addiert. Die Zinsen werden aber jedes Jahr mehr.`, r`Sumaste otra vez $51$ €. Pero los intereses aumentan cada año.`, r`You added $51$ € again. But the interest gets bigger each year.`), () => 1352 + 102 / 2]] }),
      ],
      tipp: t(r`Gesucht ist ein Faktor, der zweimal hintereinander angewendet wird. Probiere $1.03$, $1.04$ und $1.05$.`, r`Buscas un factor que se aplica dos veces seguidas. Prueba con $1.03$, $1.04$ y $1.05$.`, r`You are looking for a multiplier that is used twice in a row. Try $1.03$, $1.04$ and $1.05$.`),
      schritte: [
        s(t('Beide Jahre zusammen', 'Los dos años juntos', 'Both years together'), r`$$1352\geteilt1250=1.0816$$`, t(r`Das sind $\pz{8.16}$ mehr.`, r`Es un $\pz{8.16}$ más.`, r`That is $\pz{8.16}$ more.`)),
        s(t('Ein Jahr: probieren', 'Un año: probar', 'One year: trying out'), r`$$1.03^2=1.0609$$`, r`$$1.04^2=1.0816$$`, t(r`Der Faktor $1.04$ passt genau, also war der Zinssatz $\pz{4}$.`, r`El factor $1.04$ encaja exactamente, así que la tasa era del $\pz{4}$.`, r`The multiplier $1.04$ fits exactly, so the rate was $\pz{4}$.`)),
        s(t('Das dritte Jahr', 'El tercer año', 'The third year'), r`$$1352\mal1.04=1406.08$$`),
      ] },
  ],
};
