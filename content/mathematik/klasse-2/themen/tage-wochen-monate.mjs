import { t, r, s, zahl, wahl, monat, TAGE, kasten, rand } from '../../../helfer.mjs';

const MONATE = [t('Januar', 'enero', 'January'), t('Februar', 'febrero', 'February'), t('März', 'marzo', 'March'), t('April', 'abril', 'April'), t('Mai', 'mayo', 'May'), t('Juni', 'junio', 'June'), t('Juli', 'julio', 'July'), t('August', 'agosto', 'August'), t('September', 'septiembre', 'September'), t('Oktober', 'octubre', 'October'), t('November', 'noviembre', 'November'), t('Dezember', 'diciembre', 'December')];
const TAG = [t('Montag', 'lunes', 'Monday'), t('Dienstag', 'martes', 'Tuesday'), t('Mittwoch', 'miércoles', 'Wednesday'), t('Donnerstag', 'jueves', 'Thursday'), t('Freitag', 'viernes', 'Friday'), t('Samstag', 'sábado', 'Saturday'), t('Sonntag', 'domingo', 'Sunday')];
const [MO, DI, MI, DO, FR, SA, SO] = [0, 1, 2, 3, 4, 5, 6];
/** Tag für Tag weiter: der Weg des Kindes */
const nach = (tag, n) => { let x = tag; for (let i = 0; i < n; i++) x = x === SO ? MO : x + 1; return x; };
const wt = (...l) => l.map((i) => TAG[i]);
const jahr = { tabelle: [0, 3, 6, 9].map((a) => [0, 1, 2].map((i) => t(...['de', 'es', 'en'].map((l) => `$${a + i + 1}$ ${MONATE[a + i][l]}`)))) };
/** Die sieben Tage in einer Reihe */
const woche = { figur: { x: [0, 7], y: [-0.75, 0.05], flaechen: [{ ecken: kasten(0, -0.7, 5, 0) }, { ecken: kasten(5, -0.7, 7, 0), stil: 'sek' }], strecken: TAGE.flatMap((_, i) => rand(kasten(i, -0.7, i + 1, 0), 'achse')), texte: TAGE.map((n, i) => ({ p: [i + 0.5, -0.35], n, lage: 'm' })) },
  alt: t('Eine Woche in sieben Kästchen: Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag.', 'Una semana en siete casillas: lunes, martes, miércoles, jueves, viernes, sábado, domingo.', 'A week in seven boxes: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.') };
/** September: Der 1. ist ein Dienstag, 30 Tage */
const SEPT = Array.from({ length: 30 }, (_, i) => nach(DI, i));

export default {
  id: 'tage-wochen-monate', reihe: 110, bereich: 'groessen', farbe: 'gruen', vorher: ['einmaleins-reihen'],
  slug: t('tage-wochen-monate', 'dias-semanas-meses', 'days-weeks-months'),
  titel: t('Tage, Wochen, Monate', 'Días, semanas, meses', 'Days, weeks, months'),
  kurz: t('Wochentage zählen, den Kalender lesen und die Monate kennen.', 'Contar días de la semana, leer el calendario y conocer los meses.', 'Count weekdays, read a calendar and know the months.'),
  suche: t(
    'Kalender Tag Woche Monat Jahr Wochentag Montag Datum Geburtstag Januar Dezember gestern morgen Grundschule',
    'calendario día semana mes año lunes fecha cumpleaños enero diciembre ayer mañana primaria',
    'calendar day week month year weekday Monday date birthday January December yesterday tomorrow primary school',
  ),
  merke: [
    { titel: t('Die Woche', 'La semana', 'The week'), text: [
      woche,
      t(r`Eine Woche hat $7$ Tage. Nach Sonntag kommt wieder Montag.`, r`Una semana tiene $7$ días. Después del domingo viene otra vez el lunes.`, r`A week has $7$ days. After Sunday comes Monday again.`),
      t(r`Nach genau $7$ Tagen ist wieder der **gleiche** Wochentag.`, r`Después de justo $7$ días es otra vez el **mismo** día de la semana.`, r`After exactly $7$ days it is the **same** weekday again.`),
    ] },
    { titel: t('Tage weiterzählen', 'Contar días', 'Counting days'), text: [
      t(r`Heute ist Donnerstag. Was ist in $3$ Tagen?`, r`Hoy es jueves. ¿Qué día será en $3$ días?`, r`Today is Thursday. What day is it in $3$ days?`),
      t(r`Fang mit dem Tag **danach** an: Freitag ($1$), Samstag ($2$), Sonntag ($3$).`, r`Empieza con el día **siguiente**: viernes ($1$), sábado ($2$), domingo ($3$).`, r`Start with the **next** day: Friday ($1$), Saturday ($2$), Sunday ($3$).`),
    ] },
    { titel: t('Das Jahr', 'El año', 'The year'), text: [
      t(r`Ein Jahr hat $12$ Monate. Nach Dezember kommt wieder Januar.`, r`Un año tiene $12$ meses. Después de diciembre viene otra vez enero.`, r`A year has $12$ months. After December comes January again.`),
      jahr,
      t(r`Ein Monat hat $30$ oder $31$ Tage. Nur der Februar ist kürzer: $28$ Tage, manchmal $29$.`, r`Un mes tiene $30$ o $31$ días. Solo febrero es más corto: $28$ días, a veces $29$.`, r`A month has $30$ or $31$ days. Only February is shorter: $28$ days, sometimes $29$.`),
    ] },
    { titel: t('Das Kalenderblatt', 'La hoja del calendario', 'The calendar page'), text: [
      { figur: monat(DO, 31), alt: t('Kalenderblatt mit 31 Tagen. Der 1. ist ein Donnerstag, der 31. ein Samstag.', 'Hoja de calendario con 31 días. El 1 es jueves y el 31 es sábado.', 'Calendar page with 31 days. The 1st is a Thursday, the 31st a Saturday.') },
      t('Oben steht der Wochentag. Eine Zeile tiefer ist eine Woche später.', 'Arriba está el día de la semana. Una fila más abajo es una semana después.', 'The weekday is at the top. One row down is one week later.'),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Am Mittwoch legt Fina eine Avocado ins Wasser. Nach $10$ Tagen sieht sie eine Wurzel. Welcher Wochentag ist das?`, r`El miércoles, Fina pone una semilla de aguacate en agua. Después de $10$ días ve una raíz. ¿Qué día de la semana es?`, r`On Wednesday Fina puts an avocado stone in water. After $10$ days she sees a root. Which weekday is that?`), woche],
    schritte: [
      s(t('Die ganze Woche', 'La semana entera', 'The whole week'), t(r`Nach $7$ Tagen ist wieder Mittwoch.`, r`Después de $7$ días es otra vez miércoles.`, r`After $7$ days it is Wednesday again.`)),
      s(t('Der Rest', 'El resto', 'The rest'), r`$$10-7=3$$`, t(r`Noch $3$ Tage: Donnerstag, Freitag, Samstag.`, r`Faltan $3$ días: jueves, viernes, sábado.`, r`$3$ more days: Thursday, Friday, Saturday.`)),
    ],
    antwort: t('Es ist ein Samstag.', 'Es sábado.', 'It is a Saturday.'),
  },
  fehler: [
    { titel: t('Den ersten Tag mitgezählt', 'Contar también el primer día', 'Counting the first day'), text: [
      t(r`Heute ist Samstag. In $2$ Tagen ist Montag, nicht Sonntag. Fang erst morgen an zu zählen.`, r`Hoy es sábado. En $2$ días es lunes, no domingo. Empieza a contar mañana.`, r`Today is Saturday. In $2$ days it is Monday, not Sunday. Start counting tomorrow.`)] },
    { titel: t('Nur auf den Tag geschaut', 'Mirar solo el día', 'Looking only at the day'), text: [
      t(r`Der $2$. Juni kommt **nach** dem $20$. April. Schau zuerst auf den Monat.`, r`El $2$ de junio viene **después** del $20$ de abril. Mira primero el mes.`, r`$2$ June comes **after** $20$ April. Look at the month first.`)] },
    { titel: t('Jeder Monat beginnt am Montag?', '¿Cada mes empieza en lunes?', 'Does every month start on a Monday?'), text: [
      t(r`Nein. Der $1$. kann jeder Wochentag sein. Schau oben im Kalender nach.`, r`No. El día $1$ puede ser cualquier día de la semana. Mira arriba en el calendario.`, r`No. The $1$st can be any weekday. Look at the top of the calendar.`)] },
  ],
  aufgaben: [
    { id: 'die-bohne', niveau: 1, punkte: 3, rechner: false,
      titel: t('Die Bohne', 'El frijol', 'The bean'),
      aufgabe: [t(r`Juri steckt am **Freitag** eine Bohne in die Erde. Genau $4$ Tage danach kommt das erste Blatt.`, r`Juri siembra un frijol el **viernes**. Justo $4$ días después sale la primera hoja.`, r`Juri plants a bean on **Friday**. Exactly $4$ days later the first leaf comes out.`), woche],
      felder: [
        wahl(t('An welchem Tag kommt das Blatt?', '¿Qué día sale la hoja?', 'On which day does the leaf come out?'), wt(MO, DI, MI), 1, () => [MO, DI, MI].indexOf(nach(FR, 4)), { warum: [t('Freitag zählt nicht mit. Fang mit Samstag an.', 'El viernes no cuenta. Empieza con el sábado.', 'Friday does not count. Start with Saturday.'), null, t(r`Das sind schon $5$ Tage.`, r`Eso ya son $5$ días.`, r`That is $5$ days already.`)] }),
        wahl(t('Juri hat die Bohne einen Tag vor dem Pflanzen gekauft. Wann war das?', 'Juri compró el frijol un día antes de sembrarlo. ¿Cuándo fue?', 'Juri bought the bean one day before planting it. When was that?'), wt(MI, DO, SA), 1, () => [MI, DO, SA].findIndex((x) => nach(x, 1) === FR), { warum: [t(r`Das sind $2$ Tage davor.`, r`Eso es $2$ días antes.`, r`That is $2$ days before.`), null, t('Samstag kommt nach Freitag.', 'El sábado viene después del viernes.', 'Saturday comes after Friday.')] }),
        zahl(t('Genau eine Woche nach dem Pflanzen macht Juri ein Foto. Wie viele Tage ist das Blatt dann alt?', 'Justo una semana después de sembrar, Juri toma una foto. ¿Cuántos días tiene la hoja entonces?', 'Exactly one week after planting, Juri takes a photo. How many days old is the leaf then?'), 3, () => { let d = nach(FR, 4), n = 0; while (d !== FR) { d = nach(d, 1); n++; } return n; }, { fallen: [[7, t(r`So lange ist die Bohne in der Erde. Das Blatt kam erst nach $4$ Tagen.`, r`Eso lleva el frijol en la tierra. La hoja salió después de $4$ días.`, r`That is how long the bean has been planted. The leaf only came after $4$ days.`)], [4, t('So lange dauert es bis zum Blatt. Zähle ab dem Blatt.', 'Eso tarda en salir la hoja. Cuenta desde la hoja.', 'That is how long the leaf took to come. Count from the leaf.')], [11, t('Rechne minus, nicht plus.', 'Resta, no sumes.', 'Subtract, do not add.'), () => 7 + 4]] }),
      ],
      tipp: t('Geh mit dem Finger Tag für Tag weiter. Nach Sonntag geht es links weiter.', 'Avanza con el dedo día por día. Después del domingo sigue a la izquierda.', 'Move your finger day by day. After Sunday, go on from the left.'),
      schritte: [
        s(t('Das Blatt', 'La hoja', 'The leaf'), t(r`Samstag ($1$), Sonntag ($2$), Montag ($3$), Dienstag ($4$).`, r`Sábado ($1$), domingo ($2$), lunes ($3$), martes ($4$).`, r`Saturday ($1$), Sunday ($2$), Monday ($3$), Tuesday ($4$).`)),
        s(t('Der Tag davor', 'El día antes', 'The day before'), t('Vor Freitag kommt Donnerstag.', 'Antes del viernes viene el jueves.', 'Before Friday comes Thursday.')),
        s(t('Das Foto', 'La foto', 'The photo'), r`$$7-4=3$$`),
      ] },
    { id: 'das-pinguin-ei', niveau: 1, punkte: 3, rechner: false,
      titel: t('Das Pinguin-Ei', 'El huevo de pingüino', 'The penguin egg'),
      aufgabe: [t(r`Ein Pinguin wärmt sein Ei auf den Füßen. Das dauert $9$ Wochen.`, r`Un pingüino calienta su huevo sobre las patas. Tarda $9$ semanas.`, r`A penguin keeps its egg warm on its feet. It takes $9$ weeks.`), woche],
      felder: [
        zahl(t(r`Wie viele Tage sind $9$ Wochen?`, r`¿Cuántos días son $9$ semanas?`, r`How many days are $9$ weeks?`), 63, () => Array(9).fill(7).reduce((a, b) => a + b, 0), { fallen: [[16, t('Rechne mal, nicht plus.', 'Multiplica, no sumes.', 'Multiply, do not add.'), () => 9 + 7], [45, t(r`Eine Woche hat $7$ Tage, nicht $5$.`, r`Una semana tiene $7$ días, no $5$.`, r`A week has $7$ days, not $5$.`), () => 9 * 5], [90, t(r`Eine Woche hat $7$ Tage, nicht $10$.`, r`Una semana tiene $7$ días, no $10$.`, r`A week has $7$ days, not $10$.`), () => 9 * 10], [56, t(r`Das sind erst $8$ Wochen.`, r`Eso son solo $8$ semanas.`, r`That is only $8$ weeks.`), () => 8 * 7]] }),
        zahl(t(r`$60$ Tage sind geschafft. Wie viele Tage fehlen noch?`, r`Ya pasaron $60$ días. ¿Cuántos días faltan?`, r`$60$ days have passed. How many days are left?`), 3, () => 9 * 7 - 60, { fallen: [[51, t(r`$60$ sind Tage, $9$ sind Wochen. Nimm die Tage aus der ersten Frage.`, r`$60$ son días y $9$ son semanas. Usa los días de la primera pregunta.`, r`$60$ is days, $9$ is weeks. Use the days from the first question.`), () => 60 - 9]] }),
        zahl(t(r`Das Küken ist $12$ Tage alt. Das ist $1$ Woche und wie viele Tage?`, r`El pollito tiene $12$ días. Eso es $1$ semana ¿y cuántos días?`, r`The chick is $12$ days old. That is $1$ week and how many days?`), 5, () => 12 % 7, { fallen: [[2, t(r`Eine Woche hat $7$ Tage, nicht $10$.`, r`Una semana tiene $7$ días, no $10$.`, r`A week has $7$ days, not $10$.`), () => 12 - 10], [11, t(r`Nimm $7$ Tage weg, nicht nur einen.`, r`Quita $7$ días, no solo uno.`, r`Take away $7$ days, not just one.`), () => 12 - 1]] }),
      ],
      tipp: t(r`Denk an die Reihe der $7$.`, r`Piensa en la tabla del $7$.`, r`Think of the $7$ times table.`),
      schritte: [
        s(t('Wochen in Tage', 'Semanas en días', 'Weeks into days'), r`$$9\mal7=63$$`),
        s(t('Was noch fehlt', 'Lo que falta', 'What is left'), r`$$63-60=3$$`),
        s(t('Das Küken', 'El pollito', 'The chick'), r`$$12-7=5$$`),
      ] },
    { id: 'der-september', niveau: 2, punkte: 4, rechner: false,
      titel: t('Ein Blatt vom September', 'Una hoja de septiembre', 'A September page'),
      aufgabe: [t('So sieht dieser September aus:', 'Así es este septiembre:', 'This is what this September looks like:'), { figur: monat(DI, 30), alt: t('Kalenderblatt mit 30 Tagen. Der 1. ist ein Dienstag, der 7. ein Montag.', 'Hoja de calendario con 30 días. El 1 es martes y el 7 es lunes.', 'Calendar page with 30 days. The 1st is a Tuesday, the 7th a Monday.') }],
      felder: [
        wahl(t(r`Welcher Wochentag ist der $16$.?`, r`¿Qué día de la semana es el $16$?`, r`Which weekday is the $16$th?`), wt(DI, MI, DO), 1, () => [DI, MI, DO].indexOf(SEPT[16 - 1]), { warum: [t(r`Das ist der $15$.`, r`Ese es el $15$.`, r`That is the $15$th.`), null, t(r`Das ist der $17$.`, r`Ese es el $17$.`, r`That is the $17$th.`)] }),
        zahl(t(r`Amir leiht am $9$. ein Buch aus. Genau $2$ Wochen später bringt er es zurück. Am wievielten?`, r`Amir saca un libro prestado el $9$. Lo devuelve justo $2$ semanas después. ¿Qué número de día es?`, r`Amir borrows a book on the $9$th. He takes it back exactly $2$ weeks later. Which date is that? Write just the number.`), 23, () => { let d = 9, montage = 0; while (montage < 2) { d++; if (SEPT[d - 1] === SEPT[9 - 1]) montage++; } return d; }, { fallen: [[16, t('Das ist erst eine Woche später.', 'Eso es solo una semana después.', 'That is only one week later.'), () => 9 + 7], [11, t(r`Es sind $2$ Wochen, nicht $2$ Tage.`, r`Son $2$ semanas, no $2$ días.`, r`It is $2$ weeks, not $2$ days.`), () => 9 + 2]] }),
        zahl(t('Am Samstag und am Sonntag ist keine Schule. Wie viele solche Tage hat dieser Monat?', 'El sábado y el domingo no hay escuela. ¿Cuántos días así tiene este mes?', 'There is no school on Saturday and Sunday. How many of these days are there in this month?'), 8, () => SEPT.filter((x) => x >= SA).length, { fallen: [[4, t('Zähle Samstage und Sonntage.', 'Cuenta los sábados y los domingos.', 'Count the Saturdays and the Sundays.'), () => SEPT.filter((x) => x === SA).length], [22, t('Das sind die anderen Tage.', 'Esos son los otros días.', 'Those are the other days.'), () => SEPT.filter((x) => x < SA).length]] }),
        wahl(t('Mit welchem Wochentag beginnt der Oktober?', '¿Con qué día de la semana empieza octubre?', 'On which weekday does October start?'), wt(MI, DO, DI), 1, () => [MI, DO, DI].indexOf(nach(SEPT.at(-1), 1)), { warum: [t(r`Das ist der letzte Tag im September.`, r`Ese es el último día de septiembre.`, r`That is the last day of September.`), null, t('So beginnt der September.', 'Así empieza septiembre.', 'That is how September starts.')] }),
      ],
      tipp: t('Eine Woche später heißt: im Kalender eine Zeile tiefer.', 'Una semana después es una fila más abajo en el calendario.', 'One week later means one row down in the calendar.'),
      schritte: [
        s(t(r`Der $16$.`, r`El $16$`, r`The $16$th`), t('Oben über der Zahl steht Mittwoch.', 'Arriba, sobre el número, dice miércoles.', 'Above the number it says Wednesday.')),
        s(t('Das Buch', 'El libro', 'The book'), r`$$9+7+7=23$$`),
        s(t('Tage ohne Schule', 'Días sin escuela', 'Days without school'), t(r`Es gibt $4$ Samstage und $4$ Sonntage.`, r`Hay $4$ sábados y $4$ domingos.`, r`There are $4$ Saturdays and $4$ Sundays.`), r`$$4+4=8$$`),
        s(t('Der Oktober', 'Octubre', 'October'), t(r`Der $30$. ist ein Mittwoch. Danach kommt Donnerstag.`, r`El $30$ es miércoles. Después viene el jueves.`, r`The $30$th is a Wednesday. Next comes Thursday.`)),
      ] },
    { id: 'der-igel-schlaeft', niveau: 2, punkte: 3, rechner: false,
      titel: t('Der Igel schläft', 'El erizo duerme', 'The hedgehog sleeps'),
      aufgabe: [t('Ein Igel schläft den ganzen November. Er schläft weiter bis zum letzten Tag im März.', 'Un erizo duerme todo noviembre. Sigue durmiendo hasta el último día de marzo.', 'A hedgehog sleeps all November. It sleeps on until the last day of March.'), jahr],
      felder: [
        zahl(t('Wie viele Monate schläft er?', '¿Cuántos meses duerme?', 'How many months does it sleep?'), 5, () => { let m = 11, n = 1; while (m !== 3) { m = m === 12 ? 1 : m + 1; n++; } return n; }, { fallen: [[4, t('November und März zählen beide mit.', 'Noviembre y marzo cuentan los dos.', 'November and March both count.'), () => 1 + 3], [3, t('Zähle auch November und Dezember.', 'Cuenta también noviembre y diciembre.', 'Count November and December too.')], [8, t('Rechne nicht minus. Nach Dezember kommt wieder Januar.', 'No restes. Después de diciembre viene otra vez enero.', 'Do not subtract. After December comes January again.'), () => 11 - 3]] }),
        zahl(t('Wie viele Monate im Jahr ist er wach?', '¿Cuántos meses del año está despierto?', 'How many months of the year is it awake?'), 7, () => 12 - 5, { fallen: [[5, t('So lange schläft er.', 'Eso duerme.', 'That is how long it sleeps.')], [2, t(r`Ein Jahr hat $12$ Monate, keine $7$.`, r`Un año tiene $12$ meses, no $7$.`, r`A year has $12$ months, not $7$.`), () => 7 - 5]] }),
        wahl(t(r`Im April wacht er auf. $3$ Monate später gibt es kleine Igel. In welchem Monat ist das?`, r`En abril se despierta. $3$ meses después nacen los erizos pequeños. ¿En qué mes es?`, r`It wakes up in April. $3$ months later there are baby hedgehogs. Which month is that?`), [MONATE[5], MONATE[6], MONATE[7]], 1, () => [6, 7, 8].indexOf(4 + 3), { warum: [t('April zählt nicht mit. Fang mit Mai an.', 'Abril no cuenta. Empieza con mayo.', 'April does not count. Start with May.'), null, t(r`Das sind $4$ Monate später.`, r`Eso es $4$ meses después.`, r`That is $4$ months later.`)] }),
      ],
      tipp: t('Geh mit dem Finger durch die Monate. Nach Dezember geht es oben weiter.', 'Recorre los meses con el dedo. Después de diciembre sigue arriba.', 'Move your finger through the months. After December, go on at the top.'),
      schritte: [
        s(t('Schlafen', 'Dormir', 'Sleeping'), t(r`November, Dezember, Januar, Februar, März: Das sind $5$ Monate.`, r`Noviembre, diciembre, enero, febrero, marzo: son $5$ meses.`, r`November, December, January, February, March: that is $5$ months.`)),
        s(t('Wach sein', 'Estar despierto', 'Being awake'), r`$$12-5=7$$`),
        s(t('Kleine Igel', 'Erizos pequeños', 'Baby hedgehogs'), t(r`Mai ($1$), Juni ($2$), Juli ($3$).`, r`Mayo ($1$), junio ($2$), julio ($3$).`, r`May ($1$), June ($2$), July ($3$).`)),
      ] },
    { id: 'drei-geburtstage', niveau: 2, punkte: 3, rechner: false,
      titel: t('Drei Geburtstage', 'Tres cumpleaños', 'Three birthdays'),
      aufgabe: [t('So stehen sie im Kalender:', 'Así están en el calendario:', 'This is how they are in the calendar:'), { tabelle: [['Ida', t(r`$28$. Februar`, r`$28$ de febrero`, r`$28$ February`)], ['Cem', t(r`$3$. Mai`, r`$3$ de mayo`, r`$3$ May`)], ['Zoe', t(r`$17$. März`, r`$17$ de marzo`, r`$17$ March`)]] }],
      felder: [
        wahl(t('Wer hat im Jahr zuerst Geburtstag?', '¿Quién cumple años primero en el año?', 'Whose birthday comes first in the year?'), ['Ida', 'Cem', 'Zoe'], 0, () => { const l = [2 * 100 + 28, 5 * 100 + 3, 3 * 100 + 17]; return l.indexOf(Math.min(...l)); }, { warum: [null, t(r`Die $3$ ist klein. Aber schau zuerst auf den Monat.`, r`El $3$ es pequeño. Pero mira primero el mes.`, r`$3$ is small. But look at the month first.`), t('März kommt nach Februar.', 'Marzo viene después de febrero.', 'March comes after February.')] }),
        wahl(t('Zwischen den Geburtstagen von Zoe und Cem liegt ein ganzer Monat. Welcher?', 'Entre los cumpleaños de Zoe y Cem hay un mes entero. ¿Cuál?', 'There is one whole month between the birthdays of Zoe and Cem. Which one?'), [MONATE[1], MONATE[3], MONATE[5]], 1, () => [2, 4, 6].findIndex((m) => m > 3 && m < 5), { warum: [t('Februar kommt vor März.', 'Febrero viene antes de marzo.', 'February comes before March.'), null, t('Juni kommt nach Mai.', 'Junio viene después de mayo.', 'June comes after May.')] }),
        zahl(t('Zoe feiert genau eine Woche nach ihrem Geburtstag. Am wievielten März ist das Fest?', 'Zoe celebra justo una semana después de su cumpleaños. ¿Qué día de marzo es la fiesta?', 'Zoe’s party is exactly one week after her birthday. Which day in March is it? Write just the number.'), 24, () => 17 + 7, { fallen: [[18, t(r`Eine Woche hat $7$ Tage.`, r`Una semana tiene $7$ días.`, r`A week has $7$ days.`), () => 17 + 1], [10, t('Das ist eine Woche davor.', 'Eso es una semana antes.', 'That is one week before.'), () => 17 - 7]] }),
      ],
      tipp: t('Schau zuerst auf den Monat, dann auf den Tag.', 'Mira primero el mes y después el día.', 'Look at the month first, then at the day.'),
      schritte: [
        s(t('Der Reihe nach', 'En orden', 'In order'), t('Februar, März, Mai: zuerst Ida, dann Zoe, dann Cem.', 'Febrero, marzo, mayo: primero Ida, después Zoe y después Cem.', 'February, March, May: first Ida, then Zoe, then Cem.')),
        s(t('Dazwischen', 'En medio', 'In between'), t('Zwischen März und Mai liegt der April.', 'Entre marzo y mayo está abril.', 'April is between March and May.')),
        s(t('Das Fest', 'La fiesta', 'The party'), r`$$17+7=24$$`),
      ] },
    { id: 'giessen-und-fuettern', niveau: 3, punkte: 4, rechner: false,
      titel: t('Gießen und füttern', 'Regar y dar de comer', 'Watering and feeding'),
      aufgabe: [t(r`Romy gießt alle $2$ Tage die Tomaten. Alle $3$ Tage füttert sie ihre Schlange. Am **Montag** macht sie beides.`, r`Romy riega los tomates cada $2$ días. Cada $3$ días da de comer a su serpiente. El **lunes** hace las dos cosas.`, r`Romy waters the tomatoes every $2$ days. Every $3$ days she feeds her snake. On **Monday** she does both.`), woche],
      felder: [
        wahl(t('Wann gießt sie zum nächsten Mal?', '¿Cuándo riega la próxima vez?', 'When does she water next?'), wt(DI, MI, DO), 1, () => [DI, MI, DO].indexOf(nach(MO, 2)), { warum: [t(r`Das ist erst $1$ Tag später.`, r`Eso es solo $1$ día después.`, r`That is only $1$ day later.`), null, t('Dann füttert sie die Schlange.', 'Ese día da de comer a la serpiente.', 'That is when she feeds the snake.')] }),
        zahl(t('Nach wie vielen Tagen macht sie zum ersten Mal wieder beides?', '¿Después de cuántos días vuelve a hacer las dos cosas por primera vez?', 'After how many days does she do both again for the first time?'), 6, () => { let n = 1; while (n % 2 || n % 3) n++; return n; }, { fallen: [[5, t(r`Rechne nicht plus. Nach $5$ Tagen macht sie nichts von beidem.`, r`No sumes. Después de $5$ días no hace ninguna de las dos.`, r`Do not add. After $5$ days she does neither.`), () => 2 + 3], [3, t('Dann füttert sie nur.', 'Ese día solo da de comer.', 'That day she only feeds.')], [4, t('Dann gießt sie nur.', 'Ese día solo riega.', 'That day she only waters.')], [12, t('Es geht schon früher.', 'Ocurre antes.', 'It happens sooner.'), () => 2 * 6]] }),
        wahl(t('Welcher Wochentag ist das?', '¿Qué día de la semana es?', 'Which weekday is that?'), wt(SA, SO, MO), 1, () => [SA, SO, MO].indexOf(nach(MO, 6)), { warum: [t('Der erste Montag zählt nicht mit.', 'El primer lunes no cuenta.', 'The first Monday does not count.'), null, t(r`Wieder Montag ist es erst nach $7$ Tagen.`, r`Otra vez es lunes después de $7$ días.`, r`It is Monday again only after $7$ days.`)] }),
      ],
      tipp: t(r`Schreib zwei Reihen auf: $2$, $4$, … und $3$, …`, r`Escribe dos series: $2$, $4$, … y $3$, …`, r`Write down two lists: $2$, $4$, … and $3$, …`),
      schritte: [
        s(t('Gießen', 'Regar', 'Watering'), t(r`Nach $2$, $4$, $6$ Tagen. Zuerst also am Mittwoch.`, r`Después de $2$, $4$, $6$ días. O sea, primero el miércoles.`, r`After $2$, $4$, $6$ days. So first on Wednesday.`)),
        s(t('Füttern', 'Dar de comer', 'Feeding'), t(r`Nach $3$, $6$ Tagen.`, r`Después de $3$, $6$ días.`, r`After $3$, $6$ days.`)),
        s(t('Beides', 'Las dos cosas', 'Both'), t(r`Die $6$ steht in beiden Reihen. $6$ Tage nach Montag ist Sonntag.`, r`El $6$ está en las dos series. $6$ días después del lunes es domingo.`, r`$6$ is in both lists. $6$ days after Monday is Sunday.`)),
      ] },
  ],
};
