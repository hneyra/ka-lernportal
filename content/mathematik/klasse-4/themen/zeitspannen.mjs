import { t, r, s, zahl, wahl, uhr, uhren } from '../../../helfer.mjs';

const alle = (a, b, p) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);
/** Uhrzeit in Minuten seit Mitternacht */
const um = (h, m) => 60 * h + m;
/** Zeitstrahl mit Sprüngen: zeiten ['14:50', '15:00', …], spruenge ['15 min', '2 h', …] immer von einer Zeit zur nächsten.
 *  Alle Sprünge sind gleich breit gezeichnet, damit die Schrift Platz hat. Rückwärts: Die Pfeile zeigen nach links. */
const zeitstrahl = (zeiten, spruenge, zurueck = false) => { const n = zeiten.length - 1, p = (n + 0.7) / 340, h = 30 * p; return { x: [-0.35, n + 0.35], y: [-30 * p, 58 * p],
  strecken: [{ von: [-0.3, 0], nach: [n + 0.3, 0], stil: 'achse' }, ...zeiten.map((_, i) => ({ von: [i, -5 * p], nach: [i, 5 * p], stil: 'achse' })),
    ...spruenge.flatMap((_, i) => { const [x, d] = zurueck ? [i, 1] : [i + 1, -1]; return [{ von: [x + d * 9 * p, 7 * p], nach: [x, 0], stil: 'sek' }, { von: [x + d * p, 10 * p], nach: [x, 0], stil: 'sek' }]; })],
  boegen: spruenge.map((q, i) => ({ m: [i + 0.5, 0], r: 0.5, ry: h, von: 180, bis: 0, stil: 'sek', n: q })),
  texte: zeiten.map((z, i) => ({ p: [i, -5 * p], n: z, lage: 'u' })) }; };

export default {
  id: 'zeitspannen', reihe: 100, bereich: 'groessen', farbe: 'rot', vorher: ['laengen-gewichte-liter'],
  slug: t('zeitspannen', 'cuanto-tiempo-pasa', 'time-intervals'),
  titel: t('Uhrzeit und Zeitspannen', 'La hora y cuánto tiempo pasa', 'Clock times and time intervals'),
  kurz: t(
    'Uhren ablesen, ausrechnen, wie lange etwas dauert, und mit Fahrplan und Kalender umgehen.',
    'Leer relojes, calcular cuánto dura algo y usar horarios y calendarios.',
    'Reading clocks, working out how long something takes, and using timetables and calendars.',
  ),
  suche: t(
    'Zeit Uhr Uhrzeit Zeitspanne Dauer Beginn Ende Stunde Minute Sekunde Fahrplan Kalender Woche Monat Mitternacht Zeitstrahl',
    'tiempo reloj hora duración inicio final minuto segundo horario calendario semana mes medianoche línea de tiempo',
    'time clock duration start end hour minute second timetable calendar week month midnight timeline',
  ),
  merke: [
    { titel: t('Zeit hat eigene Zahlen', 'El tiempo tiene sus propios números', 'Time has its own numbers'), text: [
      { tabelle: [[t('Zeit', 'tiempo', 'time'), t('ist so lang wie', 'dura lo mismo que', 'is as long as')],
        [t('1 Minute (min)', '1 minuto (min)', '1 minute (min)'), t(r`$60$ Sekunden (s)`, r`$60$ segundos (s)`, r`$60$ seconds (s)`)], [t('1 Stunde (h)', '1 hora (h)', '1 hour (h)'), t(r`$60$ Minuten`, r`$60$ minutos`, r`$60$ minutes`)],
        [t('1 Tag', '1 día', '1 day'), t(r`$24$ Stunden`, r`$24$ horas`, r`$24$ hours`)], [t('1 Woche', '1 semana', '1 week'), t(r`$7$ Tage`, r`$7$ días`, r`$7$ days`)], [t('1 Jahr', '1 año', '1 year'), t(r`$12$ Monate`, r`$12$ meses`, r`$12$ months`)]] },
      t(r`$4$ h $5$ min sind also so viele Minuten:`, r`Entonces, $4$ h $5$ min son estos minutos:`, r`So $4$ h $5$ min is this many minutes:`), r`$$4\mal60+5=245$$`,
    ] },
    { titel: t('Eine Uhr, zwei Uhrzeiten', 'Un reloj, dos horas', 'One clock, two times'), text: [
      t('Kurzer Zeiger: die Stunde. Langer Zeiger: die Minuten. Von einer Zahl zur nächsten sind es 5 Minuten.', 'Aguja corta: la hora. Aguja larga: los minutos. De un número al siguiente son 5 minutos.', 'Short hand: the hour. Long hand: the minutes. From one number to the next it is 5 minutes.'),
      { figur: { ...uhren(uhr(0, 4, 50, '')), x: [-2, 2], y: [-1.05, 1.05] }, alt: t('Eine Uhr. Der kurze Zeiger steht kurz vor der 5, der lange auf der 10.', 'Un reloj. La aguja corta está poco antes del 5 y la larga en el 10.', 'A clock. The short hand is just before 5 and the long hand is on 10.') },
      t('Nachts ist es hier 4:50 Uhr. Am Nachmittag kommen 12 Stunden dazu: 16:50 Uhr.', 'De madrugada, aquí son las 4:50. Por la tarde se suman 12 horas: las 16:50.', 'Early in the morning this is 4:50. In the afternoon you add 12 hours: 16:50.'),
    ] },
    { titel: t('Mit Sprüngen ans Ziel', 'A saltos hasta el final', 'Jumping to the end'), text: [
      t('Wie lange dauert es von 14:50 Uhr bis 17:05 Uhr? Spring erst bis zur vollen Stunde, dann in ganzen Stunden, dann den Rest.', '¿Cuánto pasa de las 14:50 a las 17:05? Salta primero hasta la hora en punto, luego horas enteras y después el resto.', 'How long is it from 14:50 to 17:05? First jump to the full hour, then in whole hours, then the rest.'),
      { figur: zeitstrahl(['14:50', '15:00', '17:00', '17:05'], ['10 min', t('2 Stunden', '2 horas', '2 hours'), '5 min']), alt: t('Zeitstrahl mit drei Sprüngen: von 14:50 bis 15:00 sind es 10 min, bis 17:00 noch 2 h, bis 17:05 noch 5 min.', 'Línea de tiempo con tres saltos: de 14:50 a 15:00 son 10 min, hasta 17:00 otras 2 h, hasta 17:05 otros 5 min.', 'Timeline with three jumps: from 14:50 to 15:00 is 10 min, to 17:00 another 2 h, to 17:05 another 5 min.') },
      t(r`Zusammen: $2$ h $15$ min.`, r`En total: $2$ h $15$ min.`, r`Altogether: $2$ h $15$ min.`),
    ] },
    { titel: t('Der Kalender wiederholt sich', 'El calendario se repite', 'The calendar repeats'), text: [
      t(r`Nach $7$, $14$ oder $21$ Tagen ist wieder derselbe Wochentag. Und nicht jeder Monat ist gleich lang: Der Mai hat $31$ Tage, der Juni $30$, der Februar meistens $28$.`, r`Después de $7$, $14$ o $21$ días es otra vez el mismo día de la semana. Y no todos los meses duran igual: mayo tiene $31$ días, junio $30$ y febrero casi siempre $28$.`, r`After $7$, $14$ or $21$ days it is the same day of the week again. And not every month is the same length: May has $31$ days, June $30$, and February usually $28$.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t('Ada baut im Schnee eine Höhle. Sie fängt um 10:35 Uhr an. Um 13:15 Uhr ist die Höhle fertig. Wie lange hat sie gebaut?', 'Ada construye una cueva en la nieve. Empieza a las 10:35. A las 13:15 la cueva está lista. ¿Cuánto tiempo tardó?', 'Ada is building a cave in the snow. She starts at 10:35. At 13:15 the cave is finished. How long did it take her?')],
    schritte: [
      s(t('Springen', 'Saltar', 'Jump'), { figur: zeitstrahl(['10:35', '11:00', '13:00', '13:15'], ['25 min', t('2 Stunden', '2 horas', '2 hours'), '15 min']), alt: t('Zeitstrahl mit drei Sprüngen: von 10:35 bis 11:00 sind es 25 min, bis 13:00 noch 2 h, bis 13:15 noch 15 min.', 'Línea de tiempo con tres saltos: de 10:35 a 11:00 son 25 min, hasta 13:00 otras 2 h, hasta 13:15 otros 15 min.', 'Timeline with three jumps: from 10:35 to 11:00 is 25 min, to 13:00 another 2 h, to 13:15 another 15 min.') }),
      s(t('Die Minuten zusammenzählen', 'Sumar los minutos', 'Add up the minutes'), r`$$25+15=40$$`, t(r`Dazu kommen die $2$ Stunden.`, r`A eso se suman las $2$ horas.`, r`Then there are the $2$ hours as well.`)),
    ],
    antwort: t(r`Ada hat $2$ h $40$ min gebaut.`, r`Ada tardó $2$ h $40$ min.`, r`It took Ada $2$ h $40$ min.`),
  },
  fehler: [
    { titel: t('Mit 100 Minuten gerechnet', 'Calcular con 100 minutos', 'Using 100 minutes'), text: [t('Von 9:50 Uhr bis 10:10 Uhr sind es nicht 60 Minuten, sondern 20. Nach 9:59 Uhr kommt schon 10:00 Uhr.', 'De las 9:50 a las 10:10 no pasan 60 minutos, sino 20. Después de las 9:59 ya vienen las 10:00.', 'From 9:50 to 10:10 is not 60 minutes, it is 20. After 9:59 comes 10:00 straight away.')] },
    { titel: t('75 Minuten stehen lassen', 'Dejar 75 minutos', 'Leaving 75 minutes'), text: [t(r`$1$ h $75$ min kannst du noch umwandeln: $75$ min sind $1$ h $15$ min. Zusammen sind es $2$ h $15$ min.`, r`$1$ h $75$ min todavía se puede cambiar: $75$ min son $1$ h $15$ min. En total son $2$ h $15$ min.`, r`$1$ h $75$ min can still be changed: $75$ min is $1$ h $15$ min. Altogether it is $2$ h $15$ min.`)] },
    { titel: t('Die Zeiger vertauscht', 'Confundir las agujas', 'Mixing up the hands'), text: [t('Schau zuerst auf den **kurzen** Zeiger. Steht er zwischen zwei Zahlen, gilt die Zahl, an der er schon vorbei ist.', 'Mira primero la aguja **corta**. Si está entre dos números, vale el número que ya pasó.', 'Look at the **short** hand first. If it is between two numbers, the one it has already passed counts.')] },
  ],
  aufgaben: [
    { id: 'zeit-umrechnen', niveau: 1, punkte: 4, rechner: false,
      titel: t('Minuten, Stunden, Sekunden', 'Minutos, horas, segundos', 'Minutes, hours, seconds'),
      aufgabe: [t(r`Rechne um. Denk an die $60$.`, r`Convierte. Piensa en el $60$.`, r`Change the units. Think of $60$.`)],
      felder: [
        zahl(t(r`$6$ Minuten sind`, r`$6$ minutos son`, r`$6$ minutes is`), 360, () => 6 * 60, { einheit: 's', fallen: [[600, t(r`Eine Minute hat $60$ Sekunden, nicht $100$.`, r`Un minuto tiene $60$ segundos, no $100$.`, r`A minute has $60$ seconds, not $100$.`), () => 6 * 100]] }),
        zahl(t(r`$2$ h $35$ min sind`, r`$2$ h $35$ min son`, r`$2$ h $35$ min is`), 155, () => um(2, 35), { einheit: 'min', fallen: [[235, t(r`Zwei Stunden sind $120$ Minuten, nicht $200$.`, r`Dos horas son $120$ minutos, no $200$.`, r`Two hours is $120$ minutes, not $200$.`), () => 2 * 100 + 35], [120, t(r`Die $35$ Minuten fehlen noch.`, r`Faltan los $35$ minutos.`, r`The $35$ minutes are still missing.`), () => 2 * 60]] }),
        zahl(t(r`Wie viele ganze Stunden stecken in $200$ min?`, r`¿Cuántas horas enteras hay en $200$ min?`, r`How many whole hours are there in $200$ min?`), 3, () => Math.floor(200 / 60), { einheit: 'h', fallen: [[2, t(r`Teile nicht durch $100$. In eine Stunde passen nur $60$ Minuten.`, r`No dividas entre $100$. En una hora solo caben $60$ minutos.`, r`Do not divide by $100$. Only $60$ minutes fit into an hour.`), () => 200 / 100]] }),
        zahl(t('Wie viele Minuten bleiben dann noch übrig?', '¿Cuántos minutos sobran entonces?', 'How many minutes are then left over?'), 20, () => 200 % 60, { einheit: 'min', fallen: [[80, t('Da steckt noch eine ganze Stunde drin.', 'Ahí todavía hay una hora entera.', 'There is still a whole hour in there.'), () => 200 - 2 * 60]] }),
      ],
      tipp: t(r`Immer $60$ weiter: $60$, $120$, $180$, $240$ …`, r`Siempre $60$ más: $60$, $120$, $180$, $240$…`, r`Always $60$ more: $60$, $120$, $180$, $240$ …`),
      schritte: [
        s(t('Minuten in Sekunden', 'Minutos a segundos', 'Minutes to seconds'), r`$$6\mal60=360$$`),
        s(t('Stunden und Minuten', 'Horas y minutos', 'Hours and minutes'), r`$$2\mal60=120$$`, r`$$120+35=155$$`),
        s(t('Rückwärts', 'Al revés', 'The other way round'), r`$$3\mal60=180$$`, r`$$200-180=20$$`, t(r`$200$ min sind $3$ h $20$ min.`, r`$200$ min son $3$ h $20$ min.`, r`$200$ min is $3$ h $20$ min.`)),
      ] },
    { id: 'backstube', niveau: 1, punkte: 4, rechner: false,
      titel: t('In der Backstube', 'En la panadería', 'In the bakery'),
      aufgabe: [t(r`Es ist Nachmittag. Ein Bäcker schiebt Brote in den Ofen und schaut auf die Uhr. Die Brote backen $40$ Minuten.`, r`Es por la tarde. Un panadero mete panes en el horno y mira el reloj. Los panes se hornean $40$ minutos.`, r`It is the afternoon. A baker puts loaves into the oven and looks at the clock. The loaves bake for $40$ minutes.`), { figur: { ...uhren(uhr(0, 3, 35, '')), x: [-2, 2], y: [-1.05, 1.05] }, alt: t('Eine Uhr. Der kurze Zeiger steht zwischen der 3 und der 4, der lange auf der 7.', 'Un reloj. La aguja corta está entre el 3 y el 4, la larga en el 7.', 'A clock. The short hand is between 3 and 4, the long hand is on 7.') }],
      felder: [
        zahl(t('Wie spät ist es auf der Uhr? Stunde:', '¿Qué hora es en el reloj? Hora:', 'What time does the clock show? Hour:'), 15, () => 12 + 3, { fallen: [[3, t(r`Es ist Nachmittag. Zähle $12$ Stunden dazu.`, r`Es por la tarde. Suma $12$ horas.`, r`It is the afternoon. Add $12$ hours.`), () => 15 - 12], [16, t('Der kurze Zeiger ist noch nicht bei der 4.', 'La aguja corta todavía no llega al 4.', 'The short hand has not reached 4 yet.'), () => 12 + 4]] }),
        zahl(t('Minuten auf der Uhr:', 'Minutos en el reloj:', 'Minutes on the clock:'), 35, () => 7 * 5, { fallen: [[7, t(r`Der lange Zeiger steht auf der 7. Von Zahl zu Zahl sind es $5$ Minuten.`, r`La aguja larga está en el 7. De número a número son $5$ minutos.`, r`The long hand is on 7. From number to number it is $5$ minutes.`), () => 35 / 5]] }),
        zahl(t('Wann sind die Brote fertig? Stunde:', '¿Cuándo están listos los panes? Hora:', 'When are the loaves done? Hour:'), 16, () => Math.floor((um(15, 35) + 40) / 60), { fallen: [[15, t('Bis zur nächsten vollen Stunde fehlen nur 25 Minuten.', 'Hasta la próxima hora en punto faltan solo 25 minutos.', 'It is only 25 minutes to the next full hour.'), () => Math.floor(um(15, 35) / 60)], [4, t(r`Es ist Nachmittag. Zähle $12$ Stunden dazu.`, r`Es por la tarde. Suma $12$ horas.`, r`It is the afternoon. Add $12$ hours.`), () => 16 - 12]] }),
        zahl(t('Und die Minuten:', 'Y los minutos:', 'And the minutes:'), 15, () => (um(15, 35) + 40) % 60, { fallen: [[75, t(r`Mehr als $59$ Minuten gibt es auf der Uhr nicht. Es ist schon eine Stunde später.`, r`En el reloj no hay más de $59$ minutos. Ya es una hora más tarde.`, r`A clock never shows more than $59$ minutes. It is already an hour later.`), () => 35 + 40]] }),
      ],
      tipp: t('Spring zuerst bis zur vollen Stunde. Wie viele Minuten bleiben dann noch?', 'Salta primero hasta la hora en punto. ¿Cuántos minutos quedan?', 'First jump to the full hour. How many minutes are left then?'),
      schritte: [
        s(t('Die Uhr ablesen', 'Leer el reloj', 'Read the clock'), t('Der kurze Zeiger ist an der 3 vorbei, der lange steht auf der 7. Am Nachmittag ist das 15:35 Uhr.', 'La aguja corta ya pasó el 3 y la larga está en el 7. Por la tarde son las 15:35.', 'The short hand has passed 3 and the long hand is on 7. In the afternoon that is 15:35.')),
        s(t('Bis zur vollen Stunde', 'Hasta la hora en punto', 'Up to the full hour'), t(r`Von 15:35 Uhr bis 16:00 Uhr sind es $25$ Minuten.`, r`De las 15:35 a las 16:00 hay $25$ minutos.`, r`From 15:35 to 16:00 is $25$ minutes.`)),
        s(t('Der Rest', 'El resto', 'The rest'), r`$$40-25=15$$`, t('Die Brote sind um 16:15 Uhr fertig.', 'Los panes están listos a las 16:15.', 'The loaves are done at 16:15.')),
      ] },
    { id: 'solarboot', niveau: 2, punkte: 4, rechner: false,
      titel: t('Mit dem Solarboot über den See', 'En barco solar por el lago', 'Across the lake by solar boat'),
      aufgabe: [t(r`Milla fährt mit Boot 1 zur Insel. Dort will sie mindestens $40$ Minuten klettern. Danach fährt sie weiter zum Strandbad.`, r`Milla va a la isla en el barco 1. Allí quiere trepar al menos $40$ minutos. Después sigue hasta la playa.`, r`Milla takes boat 1 to the island. She wants to climb there for at least $40$ minutes. Then she travels on to the beach.`),
        { tabelle: [[t('Halt', 'parada', 'stop'), t('Boot 1', 'barco 1', 'boat 1'), t('Boot 2', 'barco 2', 'boat 2'), t('Boot 3', 'barco 3', 'boat 3')], [t('Waldsteg', 'bosque', 'forest pier'), '10:05', '10:30', '10:55'], [t('Insel', 'isla', 'island'), '10:22', '10:47', '11:12'], [t('Strandbad', 'playa', 'beach'), '10:40', '11:05', '11:30']] }],
      felder: [
        zahl(t('Mit welchem Boot fährt Milla weiter? Boot Nummer:', '¿En qué barco sigue Milla? Barco número:', 'Which boat does Milla travel on with? Boat number:'), 3, () => 1 + alle(0, 2, (k) => 25 * k >= 40)[0], { fallen: [[2, t(r`Bis Boot 2 kommt, vergehen nur $25$ Minuten.`, r`Hasta que llega el barco 2 pasan solo $25$ minutos.`, r`Only $25$ minutes pass before boat 2 arrives.`), () => 1 + Math.floor(40 / 25)]] }),
        zahl(t(r`Sie klettert genau $40$ Minuten. Wie lange wartet sie danach auf das Boot?`, r`Trepa exactamente $40$ minutos. ¿Cuánto espera después el barco?`, r`She climbs for exactly $40$ minutes. How long does she then wait for the boat?`), 10, () => um(11, 12) - (um(10, 22) + 40), { einheit: 'min', fallen: [[50, t('So lange ist sie insgesamt auf der Insel.', 'Eso es todo el tiempo que está en la isla.', 'That is how long she is on the island altogether.'), () => um(11, 12) - um(10, 22)]] }),
        zahl(t('Wie viele Minuten vergehen für Milla vom Waldsteg bis zum Strandbad, mit allem?', '¿Cuántos minutos pasan para Milla desde el bosque hasta la playa, con todo?', 'How many minutes go by for Milla from the forest pier to the beach, with everything?'), 85, () => um(11, 30) - um(10, 5), { einheit: 'min', fallen: [[35, t('Das wäre die Fahrt ohne Pause auf der Insel.', 'Eso sería el viaje sin la pausa en la isla.', 'That would be the trip without the break on the island.'), () => um(10, 40) - um(10, 5)], [125, t(r`$1$ h $25$ min sind nicht $125$ Minuten. Eine Stunde hat $60$ Minuten.`, r`$1$ h $25$ min no son $125$ minutos. Una hora tiene $60$ minutos.`, r`$1$ h $25$ min is not $125$ minutes. An hour has $60$ minutes.`), () => 100 + 25]] }),
      ],
      tipp: t('Wann ist Milla mit dem Klettern fertig?', '¿A qué hora termina Milla de trepar?', 'What time does Milla finish climbing?'),
      schritte: [
        s(t('Fertig mit Klettern', 'Terminar de trepar', 'Done with climbing'), t(r`Milla ist um 10:22 Uhr auf der Insel. $40$ Minuten später ist es 11:02 Uhr.`, r`Milla llega a la isla a las 10:22. $40$ minutos después son las 11:02.`, r`Milla reaches the island at 10:22. $40$ minutes later it is 11:02.`)),
        s(t('Das nächste Boot', 'El próximo barco', 'The next boat'), t(r`Boot 2 ist schon weg. Boot 3 kommt um 11:12 Uhr. Sie wartet $10$ Minuten.`, r`El barco 2 ya se fue. El barco 3 llega a las 11:12. Espera $10$ minutos.`, r`Boat 2 has already gone. Boat 3 comes at 11:12. She waits $10$ minutes.`)),
        s(t('Alles zusammen', 'Todo junto', 'Everything together'), t('Start um 10:05 Uhr mit Boot 1, Ankunft um 11:30 Uhr mit Boot 3. Bis 11:05 Uhr ist es eine Stunde, dann noch 25 Minuten:', 'Sale a las 10:05 en el barco 1 y llega a las 11:30 en el barco 3. Hasta las 11:05 es una hora y luego 25 minutos:', 'She starts at 10:05 on boat 1 and arrives at 11:30 on boat 3. Until 11:05 it is one hour, then another 25 minutes:'), r`$$60+25=85$$`),
      ] },
    { id: 'pizza', niveau: 2, punkte: 4, rechner: false,
      titel: t('Pizza um halb sieben', 'Pizza a las seis y media', 'Pizza at half past six'),
      aufgabe: [t('Um 18:30 Uhr soll die Pizza auf dem Tisch stehen. So lange dauert es:', 'A las 18:30 la pizza debe estar en la mesa. Esto es lo que tarda:', 'The pizza should be on the table at 18:30. This is how long it takes:'), { tabelle: [[t('Was?', '¿qué?', 'what?'), t('Wie lange?', '¿cuánto?', 'how long?')], [t('Teig ruhen lassen', 'dejar reposar la masa', 'let the dough rest'), t(r`$1$ h $10$ min`, r`$1$ h $10$ min`, r`$1$ h $10$ min`)], [t('belegen', 'poner los ingredientes', 'add toppings'), '$15$ min'], [t('backen', 'hornear', 'bake'), '$20$ min']] }],
      felder: [
        zahl(t('Wie viele Minuten sind das zusammen?', '¿Cuántos minutos son en total?', 'How many minutes is that altogether?'), 105, () => 70 + 15 + 20, { einheit: 'min', fallen: [[145, t(r`$1$ h $10$ min sind $70$ Minuten, nicht $110$.`, r`$1$ h $10$ min son $70$ minutos, no $110$.`, r`$1$ h $10$ min is $70$ minutes, not $110$.`), () => 110 + 15 + 20], [45, t('Die ganze Stunde fehlt noch.', 'Falta la hora entera.', 'The whole hour is still missing.'), () => 10 + 15 + 20]] }),
        zahl(t('Ab wann muss der Teig spätestens ruhen? Stunde:', '¿A qué hora debe empezar a reposar la masa, a más tardar? Hora:', 'What is the latest time the dough can start resting? Hour:'), 16, () => Math.floor((um(18, 30) - 105) / 60), { fallen: [[17, t('Eine Stunde zurück ist es 17:30 Uhr. Aber es geht noch weiter zurück.', 'Una hora antes son las 17:30. Pero hay que retroceder más.', 'One hour back is 17:30. But you have to go back even further.'), () => 18 - 1], [20, t('Du musst rückwärts rechnen.', 'Tienes que calcular hacia atrás.', 'You have to work backwards.'), () => Math.floor((um(18, 30) + 105) / 60)], [4, t(r`Es ist Nachmittag. Zähle $12$ Stunden dazu.`, r`Es por la tarde. Suma $12$ horas.`, r`It is the afternoon. Add $12$ hours.`), () => 16 - 12]] }),
        zahl(t('Und die Minuten:', 'Y los minutos:', 'And the minutes:'), 45, () => (um(18, 30) - 105) % 60, { fallen: [[15, t(r`Von 17:30 Uhr musst du noch $45$ Minuten **zurück**. Spring über 17:00 Uhr.`, r`Desde las 17:30 debes retroceder $45$ minutos. Salta por las 17:00.`, r`From 17:30 you still have to go **back** $45$ minutes. Jump via 17:00.`), () => 45 - 30]] }),
      ],
      tipp: t('Fang um 18:30 Uhr an und spring rückwärts.', 'Empieza a las 18:30 y salta hacia atrás.', 'Start at 18:30 and jump backwards.'),
      schritte: [
        s(t('Alles zusammen', 'Todo junto', 'Everything together'), t(r`$1$ h $10$ min sind $70$ min.`, r`$1$ h $10$ min son $70$ min.`, r`$1$ h $10$ min is $70$ min.`), r`$$70+15+20=105$$`, t(r`Das sind $1$ h $45$ min.`, r`Son $1$ h $45$ min.`, r`That is $1$ h $45$ min.`)),
        s(t('Rückwärts springen', 'Saltar hacia atrás', 'Jump backwards'), { figur: zeitstrahl(['16:45', '17:00', '17:30', '18:30'], ['15 min', '30 min', t('1 Stunde', '1 hora', '1 hour')], true), alt: t('Zeitstrahl rückwärts: von 18:30 eine Stunde zurück bis 17:30, dann 30 min bis 17:00, dann 15 min bis 16:45.', 'Línea de tiempo hacia atrás: de 18:30 una hora hasta 17:30, luego 30 min hasta 17:00, luego 15 min hasta 16:45.', 'Timeline backwards: from 18:30 one hour back to 17:30, then 30 min to 17:00, then 15 min to 16:45.') }, t('Der Teig muss spätestens ab 16:45 Uhr ruhen.', 'La masa debe empezar a reposar a más tardar a las 16:45.', 'The dough has to start resting at 16:45 at the latest.')),
      ] },
    { id: 'kueken', niveau: 2, punkte: 4, rechner: false,
      titel: t('Wann schlüpfen die Küken?', '¿Cuándo nacen los pollitos?', 'When will the chicks hatch?'),
      aufgabe: [t(r`Eier vom Huhn brauchen $21$ Tage, bis die Küken schlüpfen. Eier von der Ente brauchen $28$ Tage. Am Mittwoch, dem $8$. Mai, legt Yaro Hühnereier in den Brutkasten. Dort ist es immer schön warm.`, r`Los huevos de gallina necesitan $21$ días hasta que nacen los pollitos. Los de pato necesitan $28$ días. El miércoles $8$ de mayo, Yaro pone huevos de gallina en la incubadora. Allí siempre hace calor.`, r`Hens’ eggs need $21$ days until the chicks hatch. Ducks’ eggs need $28$ days. On Wednesday, $8$ May, Yaro puts hens’ eggs into the incubator. It is always nice and warm in there.`)],
      felder: [
        zahl(t('An welchem Tag im Mai schlüpfen die Hühnerküken?', '¿Qué día de mayo nacen los pollitos?', 'On which day in May do the chicks hatch?'), 29, () => new Date(Date.UTC(2024, 4, 8 + 21)).getUTCDate(), { fallen: [[28, t(r`Einen Tag nach dem $8$. Mai ist der $9$. Mai. Zähle $21$ Tage weiter.`, r`Un día después del $8$ de mayo es el $9$ de mayo. Cuenta $21$ días más.`, r`One day after $8$ May is $9$ May. Count on $21$ days.`), () => 8 + 20]] }),
        wahl(t('Welcher Wochentag ist das?', '¿Qué día de la semana es?', 'What day of the week is that?'), [t('Montag', 'lunes', 'Monday'), t('Mittwoch', 'miércoles', 'Wednesday'), t('Freitag', 'viernes', 'Friday')], 1, () => ({ 1: 0, 3: 1, 5: 2 })[(3 + 21) % 7], { warum: [t('Nach 7 Tagen ist es wieder derselbe Wochentag.', 'Después de 7 días es otra vez el mismo día de la semana.', 'After 7 days it is the same day of the week again.'), null, t('Drei ganze Wochen ändern den Wochentag nicht.', 'Tres semanas enteras no cambian el día de la semana.', 'Three whole weeks do not change the day of the week.')] }),
        zahl(t(r`Die Entenküken sollen am $10$. Juni schlüpfen. An welchem Tag im Mai müssen die Eier in den Brutkasten?`, r`Los patitos deben nacer el $10$ de junio. ¿Qué día de mayo deben ir los huevos a la incubadora?`, r`The ducklings should hatch on $10$ June. On which day in May must the eggs go into the incubator?`), 13, () => new Date(Date.UTC(2024, 5, 10 - 28)).getUTCDate(), { fallen: [[12, t(r`Der Mai hat $31$ Tage, nicht $30$.`, r`Mayo tiene $31$ días, no $30$.`, r`May has $31$ days, not $30$.`), () => 10 + 30 - 28], [18, t(r`Im Juni sind es erst $10$ Tage. Die anderen $18$ gehst du vom Ende des Mai zurück.`, r`En junio van solo $10$ días. Los otros $18$ los retrocedes desde el final de mayo.`, r`June only gives you $10$ days. Go back the other $18$ from the end of May.`), () => 28 - 10]] }),
      ],
      tipp: t(r`$21$ Tage sind genau drei Wochen.`, r`$21$ días son exactamente tres semanas.`, r`$21$ days is exactly three weeks.`),
      schritte: [
        s(t('Drei Wochen weiter', 'Tres semanas más', 'Three weeks on'), r`$$8+21=29$$`, t(r`Am $29$. Mai schlüpfen die Küken. Es ist wieder ein Mittwoch.`, r`El $29$ de mayo nacen los pollitos. Es otra vez miércoles.`, r`The chicks hatch on $29$ May. It is a Wednesday again.`)),
        s(t('Rückwärts in den Mai', 'Hacia atrás hasta mayo', 'Back into May'), t(r`Vom $10$. Juni sind es $10$ Tage zurück bis zum $31$. Mai. Es fehlen noch:`, r`Del $10$ de junio son $10$ días hacia atrás hasta el $31$ de mayo. Faltan todavía:`, r`From $10$ June it is $10$ days back to $31$ May. Still to go:`), r`$$28-10=18$$`, r`$$31-18=13$$`, t(r`Am $13$. Mai müssen die Enteneier in den Brutkasten.`, r`El $13$ de mayo los huevos de pato deben ir a la incubadora.`, r`On $13$ May the ducks’ eggs must go into the incubator.`)),
      ] },
    { id: 'polarlicht', niveau: 3, punkte: 4, rechner: false,
      titel: t('Fotos vom Polarlicht', 'Fotos de la aurora', 'Photos of the northern lights'),
      aufgabe: [t(r`Eine Kamera fotografiert nachts das Polarlicht. Das erste Foto macht sie um 22:20 Uhr. Dann macht sie alle $10$ Minuten ein Foto. Das letzte entsteht um 1:20 Uhr.`, r`Una cámara fotografía la aurora por la noche. Toma la primera foto a las 22:20. Después toma una foto cada $10$ minutos. La última es a la 1:20.`, r`A camera takes photos of the northern lights at night. It takes the first photo at 22:20. Then it takes one every $10$ minutes. The last one is at 1:20.`)],
      felder: [
        zahl(t('Wie viele Stunden liegen zwischen dem ersten und dem letzten Foto?', '¿Cuántas horas hay entre la primera y la última foto?', 'How many hours are there between the first and the last photo?'), 3, () => (um(24 + 1, 20) - um(22, 20)) / 60, { einheit: 'h', fallen: [[21, t('Dazwischen liegt Mitternacht. Rechne erst bis 0:00 Uhr und dann weiter.', 'En medio está la medianoche. Calcula primero hasta las 0:00 y después sigue.', 'Midnight is in between. First count to 0:00 and then carry on.'), () => 22 - 1]] }),
        zahl(t('Wie viele Fotos sind es insgesamt?', '¿Cuántas fotos son en total?', 'How many photos are there altogether?'), 19, () => alle(0, 180, (m) => m % 10 === 0).length, { fallen: [[18, t('Das sind die Pausen dazwischen. Das allererste Foto zählt auch.', 'Esas son las pausas entre fotos. La primera foto también cuenta.', 'Those are the gaps in between. The very first photo counts too.'), () => 180 / 10]] }),
        zahl(t('Das wievielte Foto entsteht genau um Mitternacht? Nummer:', '¿Qué número de foto es la de medianoche?', 'Which photo is taken exactly at midnight? Number:'), 11, () => alle(0, 180, (m) => m % 10 === 0).indexOf(um(24, 0) - um(22, 20)) + 1, { fallen: [[10, t('Foto 1 ist schon um 22:20 Uhr da. Zähle es mit.', 'La foto 1 ya está a las 22:20. Cuéntala también.', 'Photo 1 is already there at 22:20. Count it too.'), () => 100 / 10]] }),
      ],
      tipp: t('Schreib die Zeiten der ersten Fotos auf: 22:20, 22:30, 22:40 …', 'Escribe las horas de las primeras fotos: 22:20, 22:30, 22:40…', 'Write down the times of the first photos: 22:20, 22:30, 22:40 …'),
      schritte: [
        s(t('Über Mitternacht springen', 'Saltar la medianoche', 'Jump over midnight'), { figur: zeitstrahl(['22:20', '0:00', '1:20'], ['1 h 40 min', '1 h 20 min']), alt: t('Zeitstrahl mit zwei Sprüngen: von 22:20 bis 0:00 sind es 1 h 40 min, bis 1:20 noch 1 h 20 min.', 'Línea de tiempo con dos saltos: de 22:20 a 0:00 son 1 h 40 min, hasta 1:20 otros 1 h 20 min.', 'Timeline with two jumps: from 22:20 to 0:00 is 1 h 40 min, to 1:20 another 1 h 20 min.') }, t(r`Zusammen sind das $3$ Stunden.`, r`En total son $3$ horas.`, r`Altogether that is $3$ hours.`)),
        s(t('Alle Fotos', 'Todas las fotos', 'All the photos'), t(r`$3$ Stunden sind $180$ Minuten:`, r`$3$ horas son $180$ minutos:`, r`$3$ hours is $180$ minutes:`), r`$$180\geteilt10=18$$`, t('So oft vergehen 10 Minuten. Dazu kommt das erste Foto:', 'Tantas veces pasan 10 minutos. Se suma la primera foto:', 'That is how often 10 minutes pass. Then add the first photo:'), r`$$18+1=19$$`),
        s(t('Um Mitternacht', 'A medianoche', 'At midnight'), t(r`Bis Mitternacht sind es $100$ Minuten:`, r`Hasta medianoche son $100$ minutos:`, r`It is $100$ minutes to midnight:`), r`$$100\geteilt10=10$$`, r`$$10+1=11$$`),
      ] },
  ],
};
