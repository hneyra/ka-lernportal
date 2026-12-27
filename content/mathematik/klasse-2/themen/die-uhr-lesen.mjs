import { t, r, s, zahl, wahl, uhrbild, kreise } from '../../../helfer.mjs';

/** Zeit in Minuten; so oft passt eine Zeit in eine andere */
const um = (h, m = 0) => 60 * h + m;
const oft = (n, je) => { let k = 0; while (n > 0) { n -= je; k++; } return n === 0 ? k : NaN; };
/** Zahl am Zifferblatt, auf der ein Zeiger steht */
const kurz = (min) => ((min / 60 + 11) % 12) + 1, lang = (min) => (min % 60) / 5 || 12;
const spur = (...k) => ({ figur: kreise(...k.map((n) => [4, n])) });

export default {
  id: 'die-uhr-lesen', reihe: 100, bereich: 'groessen', farbe: 'blau', vorher: ['zahlen-bis-100'],
  slug: t('die-uhr-lesen', 'leer-el-reloj', 'telling-the-time'),
  titel: t('Die Uhr lesen', 'Leer el reloj', 'Telling the time'),
  kurz: t('Volle Stunden, halbe Stunden, Viertelstunden und wie lange etwas dauert.', 'Horas en punto, medias horas, cuartos de hora y cuánto dura algo.', 'Full hours, half hours, quarter hours and how long things take.'),
  suche: t(
    'Uhr Uhrzeit Zeit Zeiger Stunde Minute volle Stunde halb Viertel nach Viertel vor Viertelstunde Dauer später Grundschule',
    'reloj hora tiempo aguja minuto en punto y media y cuarto cuarto de hora duración más tarde primaria',
    'clock time hand hour minute o’clock half past quarter past quarter to duration later primary school',
  ),
  merke: [
    { titel: t('Zwei Zeiger', 'Dos agujas', 'Two hands'), text: [
      uhrbild([4, 0]),
      t('Der kurze Zeiger zeigt die Stunde.', 'La aguja corta muestra la hora.', 'The short hand shows the hour.'),
      t('Der lange Zeiger zeigt die Minuten.', 'La aguja larga muestra los minutos.', 'The long hand shows the minutes.'),
      t(r`Der lange Zeiger steht auf der $12$? Dann ist die Stunde voll. Hier ist es $4$ Uhr.`, r`¿La aguja larga está en el $12$? Es una hora en punto. Aquí son las $4$.`, r`Is the long hand on the $12$? Then it is a full hour. Here it is $4$ o’clock.`),
    ] },
    { titel: t('Halbe Stunde', 'Media hora', 'Half an hour'), text: [
      uhrbild([4, 30]),
      t(r`Der lange Zeiger steht auf der $6$. Er ist halb herum.`, r`La aguja larga está en el $6$. Dio media vuelta.`, r`The long hand is on the $6$. It has gone halfway round.`),
      t('Es ist **halb fünf**: 4:30 Uhr. Die Stunde bis fünf ist halb geschafft.', 'Son las **cuatro y media**: 4:30. Pasó media hora desde las cuatro.', 'It is **half past four**: 4:30. Half an hour has gone since four.'),
    ] },
    { titel: t('Viertelstunde', 'Cuarto de hora', 'Quarter of an hour'), text: [
      uhrbild([2, 15, t('Viertel nach zwei', 'dos y cuarto', 'quarter past two')], [2, 45, t('Viertel vor drei', 'cuarto para las tres', 'quarter to three')]),
      t(r`Langer Zeiger auf der $3$: Viertel **nach**.`, r`Aguja larga en el $3$: **y cuarto**.`, r`Long hand on the $3$: quarter **past**.`),
      t(r`Langer Zeiger auf der $9$: Viertel **vor** der nächsten Stunde.`, r`Aguja larga en el $9$: un cuarto **para** la hora siguiente.`, r`Long hand on the $9$: quarter **to** the next hour.`),
    ] },
    { titel: t('Stunden (h) und Minuten (min)', 'Horas (h) y minutos (min)', 'Hours (h) and minutes (min)'), text: [
      { tabelle: [[t('eine Stunde', 'una hora', 'one hour'), r`$60$ min`], [t('eine halbe Stunde', 'media hora', 'half an hour'), r`$30$ min`], [t('eine Viertelstunde', 'un cuarto de hora', 'a quarter of an hour'), r`$15$ min`]] },
      t(r`Ein Tag hat $24$ Stunden. Der kurze Zeiger läuft zweimal herum.`, r`Un día tiene $24$ horas. La aguja corta da dos vueltas.`, r`A day has $24$ hours. The short hand goes round twice.`),
      t(r`Nach $12$ Uhr mittags zählst du weiter: $2$ Uhr am Nachmittag ist 14:00 Uhr.`, r`Después de las $12$ del mediodía sigues contando: las $2$ de la tarde son las 14:00.`, r`After $12$ noon you count on: $2$ o’clock in the afternoon is 14:00.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t('Eine Spinne baut ihr Netz. Uhr A zeigt den Anfang. Uhr B zeigt das Ende.', 'Una araña teje su tela. El reloj A muestra el inicio. El reloj B muestra el final.', 'A spider builds its web. Clock A shows the start. Clock B shows the end.'), uhrbild([7, 0, 'A'], [9, 30, 'B']), t('Wie lange baut die Spinne?', '¿Cuánto tiempo teje la araña?', 'How long does the spider work?')],
    schritte: [
      s(t('Uhr A', 'Reloj A', 'Clock A'), t(r`Der lange Zeiger steht auf der $12$. Es ist $7$ Uhr.`, r`La aguja larga está en el $12$. Son las $7$.`, r`The long hand is on the $12$. It is $7$ o’clock.`)),
      s(t('Uhr B', 'Reloj B', 'Clock B'), t(r`Der lange Zeiger steht auf der $6$. Es ist halb zehn, also 9:30 Uhr.`, r`La aguja larga está en el $6$. Son las nueve y media: 9:30.`, r`The long hand is on the $6$. It is half past nine: 9:30.`)),
      s(t('Von A nach B', 'De A a B', 'From A to B'), t(r`Von $7$ Uhr bis $9$ Uhr sind es $2$ Stunden. Dazu kommt eine halbe Stunde.`, r`De las $7$ a las $9$ son $2$ horas. Y media hora más.`, r`From $7$ o’clock to $9$ o’clock is $2$ hours. Then half an hour more.`)),
    ],
    antwort: t(r`Die Spinne baut $2$ Stunden und $30$ Minuten.`, r`La araña teje $2$ horas y $30$ minutos.`, r`The spider works for $2$ hours and $30$ minutes.`),
  },
  fehler: [
    { titel: t('Zeiger vertauscht', 'Agujas cambiadas', 'Hands mixed up'), text: [
      uhrbild([9, 0]),
      t(r`Hier ist es $9$ Uhr, nicht $12$ Uhr. Die Stunde zeigt der **kurze** Zeiger.`, r`Aquí son las $9$, no las $12$. La hora la muestra la aguja **corta**.`, r`Here it is $9$ o’clock, not $12$ o’clock. The **short** hand shows the hour.`)] },
    { titel: t('Halb und die falsche Stunde', 'Y media con la hora equivocada', 'Half past the wrong hour'), text: [
      t('Halb sechs ist 5:30 Uhr, nicht 6:30 Uhr.', 'Las cinco y media son las 5:30, no las 6:30.', 'Half past five is 5:30, not 6:30.')] },
    { titel: t('Eine Stunde zu früh', 'Una hora antes de tiempo', 'One hour too soon'), text: [
      t(r`Um 8:45 Uhr steht der kurze Zeiger fast auf der $9$. Aber es ist noch nicht $9$ Uhr.`, r`A las 8:45 la aguja corta está casi en el $9$. Pero todavía no son las $9$.`, r`At 8:45 the short hand is almost on the $9$. But it is not $9$ o’clock yet.`)] },
  ],
  aufgaben: [
    { id: 'zwei-wecker', niveau: 1, punkte: 3, rechner: false,
      titel: t('Zwei Wecker', 'Dos despertadores', 'Two alarm clocks'),
      aufgabe: [t('Schau dir die beiden Wecker an.', 'Mira los dos despertadores.', 'Look at the two alarm clocks.'), uhrbild([6, 0, 'A'], [1, 30, 'B'])],
      felder: [
        zahl(t('Bei A ist es früh am Morgen. Wie viel Uhr ist es? Schreib die Stunde.', 'En A es temprano por la mañana. ¿Qué hora es? Escribe la hora.', 'On A it is early in the morning. What time is it? Write the hour.'), 6, () => kurz(um(6)), { fallen: [[18, t('So sagst du es am Abend.', 'Así se dice por la tarde.', 'That is for the evening.'), () => 6 + 12], [12, t('Da steht der lange Zeiger. Schau auf den kurzen.', 'Ahí está la aguja larga. Mira la corta.', 'That is the long hand. Look at the short one.'), () => lang(um(6))]] }),
        wahl(t('Wie spät ist es bei B?', '¿Qué hora marca B?', 'What time does B show?'), [t('halb eins', 'las doce y media', 'half past twelve'), t('halb zwei', 'la una y media', 'half past one'), t('halb drei', 'las dos y media', 'half past two')], 1, () => [um(0, 30), um(1, 30), um(2, 30)].findIndex((x) => kurz(x) === 1.5 && lang(x) === 6), { warum: [t(r`Der kurze Zeiger ist schon hinter der $1$.`, r`La aguja corta ya pasó el $1$.`, r`The short hand has already passed the $1$.`), null, t(r`Der kurze Zeiger ist noch vor der $2$.`, r`La aguja corta todavía no llega al $2$.`, r`The short hand has not reached the $2$ yet.`)] }),
        zahl(t('Bei A vergeht genau eine Stunde. Auf welcher Zahl steht dann der **lange** Zeiger?', 'En A pasa justo una hora. ¿En qué número está entonces la aguja **larga**?', 'Exactly one hour goes by on A. Which number is the **long** hand on then?'), 12, () => lang(um(6) + 60), { fallen: [[7, t('Dort steht dann der kurze Zeiger.', 'Ahí está entonces la aguja corta.', 'That is where the short hand is then.'), () => kurz(um(7))], [1, t('In einer Stunde läuft er einmal ganz herum.', 'En una hora da una vuelta completa.', 'In one hour it goes all the way round.')]] }),
      ],
      tipp: t(r`Langer Zeiger auf der $12$: volle Stunde. Langer Zeiger auf der $6$: halb.`, r`Aguja larga en el $12$: hora en punto. Aguja larga en el $6$: y media.`, r`Long hand on the $12$: full hour. Long hand on the $6$: half past.`),
      schritte: [
        s(t('Wecker A', 'Despertador A', 'Alarm clock A'), t(r`Der kurze Zeiger steht auf der $6$. Es ist $6$ Uhr.`, r`La aguja corta está en el $6$. Son las $6$.`, r`The short hand is on the $6$. It is $6$ o’clock.`)),
        s(t('Wecker B', 'Despertador B', 'Alarm clock B'), t(r`Der kurze Zeiger steht zwischen $1$ und $2$. Es ist halb zwei.`, r`La aguja corta está entre el $1$ y el $2$. Es la una y media.`, r`The short hand is between $1$ and $2$. It is half past one.`)),
        s(t('Eine Stunde später', 'Una hora después', 'One hour later'), t(r`Der lange Zeiger läuft einmal herum. Er steht wieder auf der $12$.`, r`La aguja larga da una vuelta. Está otra vez en el $12$.`, r`The long hand goes round once. It is back on the $12$.`)),
      ] },
    { id: 'viertel-vor-und-nach', niveau: 1, punkte: 3, rechner: false,
      titel: t('Davor oder danach?', '¿Antes o después?', 'Before or after?'),
      aufgabe: [t('Bei beiden Uhren geht es um eine Viertelstunde.', 'En los dos relojes se trata de un cuarto de hora.', 'Both clocks are about a quarter of an hour.'), uhrbild([5, 15, 'A'], [6, 45, 'B'])],
      felder: [
        wahl(t('Wie spät ist es bei A?', '¿Qué hora marca A?', 'What time does A show?'), [t('Viertel vor fünf', 'un cuarto para las cinco', 'quarter to five'), t('Viertel nach fünf', 'las cinco y cuarto', 'quarter past five'), t('Viertel nach sechs', 'las seis y cuarto', 'quarter past six')], 1, () => [um(4, 45), um(5, 15), um(6, 15)].indexOf(um(5) + 15), { warum: [t(r`Der kurze Zeiger ist schon hinter der $5$.`, r`La aguja corta ya pasó el $5$.`, r`The short hand has already passed the $5$.`), null, t(r`Der kurze Zeiger ist noch vor der $6$.`, r`La aguja corta todavía no llega al $6$.`, r`The short hand has not reached the $6$ yet.`)] }),
        wahl(t('Wie spät ist es bei B?', '¿Qué hora marca B?', 'What time does B show?'), [t('Viertel vor sieben', 'un cuarto para las siete', 'quarter to seven'), t('Viertel vor sechs', 'un cuarto para las seis', 'quarter to six'), t('Viertel nach sieben', 'las siete y cuarto', 'quarter past seven')], 0, () => [um(6, 45), um(5, 45), um(7, 15)].indexOf(um(7) - 15), { warum: [null, t(r`Der kurze Zeiger ist schon fast bei der $7$.`, r`La aguja corta ya está casi en el $7$.`, r`The short hand is already almost at the $7$.`), t(r`Der lange Zeiger steht auf der $9$. Das heißt „vor“.`, r`La aguja larga está en el $9$. Eso es «para».`, r`The long hand is on the $9$. That means “to”.`)] }),
        zahl(t(r`Wie viele Minuten fehlen bei B bis $7$ Uhr?`, r`¿Cuántos minutos faltan en B para las $7$?`, r`How many minutes are left on B until $7$ o’clock?`), 15, () => um(7) - um(6, 45), { einheit: 'min', fallen: [[45, t(r`So viele Minuten sind seit $6$ Uhr vergangen.`, r`Esos son los minutos desde las $6$.`, r`That is how many minutes have passed since $6$ o’clock.`), () => um(6, 45) - um(6)], [3, t(r`Von einer Zahl zur nächsten sind es $5$ Minuten.`, r`De un número al siguiente hay $5$ minutos.`, r`From one number to the next is $5$ minutes.`), () => 12 - 9], [9, t(r`Auf der $9$ steht der lange Zeiger. Zähle von dort bis zur $12$.`, r`La aguja larga está en el $9$. Cuenta desde ahí hasta el $12$.`, r`The long hand is on the $9$. Count from there to the $12$.`), () => lang(um(6, 45))]] }),
      ],
      tipp: t(r`Langer Zeiger auf der $3$: nach. Langer Zeiger auf der $9$: vor.`, r`Aguja larga en el $3$: y cuarto. Aguja larga en el $9$: un cuarto para.`, r`Long hand on the $3$: past. Long hand on the $9$: to.`),
      schritte: [
        s(t('Uhr A', 'Reloj A', 'Clock A'), t(r`Der lange Zeiger steht auf der $3$. Es ist Viertel nach fünf.`, r`La aguja larga está en el $3$. Son las cinco y cuarto.`, r`The long hand is on the $3$. It is quarter past five.`)),
        s(t('Uhr B', 'Reloj B', 'Clock B'), t(r`Der lange Zeiger steht auf der $9$. Es ist Viertel vor sieben.`, r`La aguja larga está en el $9$. Es un cuarto para las siete.`, r`The long hand is on the $9$. It is quarter to seven.`)),
        s(t('Die Minuten', 'Los minutos', 'The minutes'), t(r`Von der $9$ bis zur $12$ sind es $3$ Schritte. Jeder zählt $5$ Minuten.`, r`Del $9$ al $12$ hay $3$ pasos. Cada uno vale $5$ minutos.`, r`From the $9$ to the $12$ is $3$ steps. Each one is $5$ minutes.`), r`$$3\mal5=15$$`),
      ] },
    { id: 'sanduhr', niveau: 2, punkte: 3, rechner: false,
      titel: t('Kims Sanduhr', 'El reloj de arena de Kim', 'Kim’s sand timer'),
      aufgabe: [t('Kims Sanduhr läuft genau eine Viertelstunde.', 'El reloj de arena de Kim dura justo un cuarto de hora.', 'Kim’s sand timer runs for exactly a quarter of an hour.'), { ...spur(1), alt: t('Ein Kreis aus vier gleichen Teilen. Ein Teil ist gefärbt.', 'Un círculo con cuatro partes iguales. Una parte tiene color.', 'A circle in four equal parts. One part is coloured.') }, t('Der ganze Kreis ist eine Stunde.', 'El círculo entero es una hora.', 'The whole circle is one hour.')],
      felder: [
        zahl(t('Wie viele Minuten läuft der Sand?', '¿Cuántos minutos cae la arena?', 'How many minutes does the sand run?'), 15, () => 60 / 4, { einheit: 'min', fallen: [[30, t('Das ist eine halbe Stunde.', 'Eso es media hora.', 'That is half an hour.'), () => 60 / 2], [25, t(r`Eine Stunde hat $60$ Minuten, nicht $100$.`, r`Una hora tiene $60$ minutos, no $100$.`, r`An hour has $60$ minutes, not $100$.`), () => 100 / 4]] }),
        zahl(t('Kim dreht sie sofort um. Der Sand läuft noch einmal durch. Wie viele Minuten sind es dann zusammen?', 'Kim le da la vuelta enseguida. La arena cae otra vez. ¿Cuántos minutos son en total?', 'Kim turns it over at once. The sand runs through again. How many minutes is that altogether?'), 30, () => 2 * (60 / 4), { einheit: 'min', fallen: [[15, t('So lange dauert es nur einmal.', 'Eso dura una sola vez.', 'That is how long it takes just once.')], [45, t('So lange dauert es dreimal.', 'Eso dura tres veces.', 'That is how long it takes three times.'), () => 3 * 15], [60, t('Das ist schon eine ganze Stunde.', 'Eso ya es una hora entera.', 'That is a whole hour already.')]] }),
        zahl(t('Wie oft läuft der Sand in einer ganzen Stunde durch?', '¿Cuántas veces cae toda la arena en una hora?', 'How many times does the sand run through in a whole hour?'), 4, () => oft(60, 15), { fallen: [[2, t('Das ist erst eine halbe Stunde.', 'Eso es solo media hora.', 'That is only half an hour.'), () => oft(30, 15)], [3, t('So oft dreht Kim die Uhr um. Das erste Mal zählt auch.', 'Eso son las vueltas que da Kim. La primera vez también cuenta.', 'That is how often Kim turns it. The first time counts too.'), () => oft(60, 15) - 1], [60, t('So viele Minuten hat die Stunde.', 'Esos son los minutos de una hora.', 'That is the number of minutes in an hour.')]] }),
      ],
      tipp: t('Zähle die vier Teile im Kreis.', 'Cuenta las cuatro partes del círculo.', 'Count the four parts of the circle.'),
      schritte: [
        s(t('Einmal', 'Una vez', 'Once'), t(r`Eine Viertelstunde hat $15$ Minuten.`, r`Un cuarto de hora tiene $15$ minutos.`, r`A quarter of an hour has $15$ minutes.`)),
        s(t('Zweimal', 'Dos veces', 'Twice'), r`$$15+15=30$$`),
        s(t('Eine ganze Stunde', 'Una hora entera', 'A whole hour'), r`$$15+15+15+15=60$$`, t(r`Der Sand läuft $4$-mal durch.`, r`La arena cae $4$ veces.`, r`The sand runs through $4$ times.`)),
      ] },
    { id: 'schnecke-unterwegs', niveau: 2, punkte: 3, rechner: false,
      titel: t('Eine Schnecke ist unterwegs', 'Un caracol en camino', 'A snail on its way'),
      aufgabe: [t('Am Morgen beginnt eine Schnecke ihren Weg. Dann zeigt die Uhr:', 'Por la mañana, un caracol se pone en camino. El reloj marca:', 'In the morning a snail sets off. The clock shows:'), uhrbild([7, 30]), t('Bis zum Salat braucht sie eine halbe Stunde.', 'Hasta la lechuga tarda media hora.', 'It takes half an hour to reach the lettuce.')],
      felder: [
        zahl(t('Wie viel Uhr ist es, wenn sie beim Salat ist?', '¿Qué hora es cuando llega a la lechuga?', 'What time is it when it reaches the lettuce?'), 8, () => (um(7, 30) + 30) / 60, { fallen: [[7, t(r`Es ist schon halb acht. $7$ Uhr ist vorbei.`, r`Ya son las siete y media. Las $7$ ya pasaron.`, r`It is already half past seven. $7$ o’clock is over.`)], [9, t('Das wäre eine Stunde später.', 'Eso sería una hora más tarde.', 'That would be one hour later.'), () => 8 + 1], [12, t('Da steht der lange Zeiger. Schau auf den kurzen.', 'Ahí está la aguja larga. Mira la corta.', 'That is the long hand. Look at the short one.'), () => lang(um(8))]] }),
        zahl(t('Sie frisst eine Viertelstunde lang. Auf welcher Zahl steht dann der lange Zeiger?', 'Come durante un cuarto de hora. ¿En qué número está entonces la aguja larga?', 'It eats for a quarter of an hour. Which number is the long hand on then?'), 3, () => lang(um(8, 15)), { fallen: [[15, t(r`So viele Minuten sind es. Am Zifferblatt steht dort eine $3$.`, r`Esos son los minutos. En el reloj, ahí está el $3$.`, r`That is the number of minutes. On the clock face there is a $3$ there.`), () => um(8, 15) - um(8)], [9, t('Dann wären schon drei Viertelstunden vorbei.', 'Entonces ya habrían pasado tres cuartos de hora.', 'Then three quarters of an hour would have passed.'), () => lang(um(8, 45))]] }),
        wahl(t(r`Danach schläft sie genau $2$ Stunden. Wie spät wacht sie auf?`, r`Después duerme justo $2$ horas. ¿A qué hora se despierta?`, r`Then it sleeps for exactly $2$ hours. What time does it wake up?`), [t('um zehn Uhr', 'a las diez', 'at ten o’clock'), t('um Viertel nach neun', 'a las nueve y cuarto', 'at quarter past nine'), t('um Viertel nach zehn', 'a las diez y cuarto', 'at quarter past ten')], 2, () => [um(10), um(9, 15), um(10, 15)].indexOf(um(7, 30) + 30 + 15 + 120), { warum: [t('Denk an die Viertelstunde beim Fressen.', 'Piensa en el cuarto de hora que comió.', 'Think of the quarter of an hour it spent eating.'), t(r`Das ist erst $1$ Stunde Schlaf.`, r`Eso es solo $1$ hora de sueño.`, r`That is only $1$ hour of sleep.`), null] }),
      ],
      tipp: t('Zeig mit dem Finger, wie der lange Zeiger läuft.', 'Muestra con el dedo cómo avanza la aguja larga.', 'Show with your finger how the long hand moves.'),
      schritte: [
        s(t('Beim Salat', 'En la lechuga', 'At the lettuce'), t(r`Von halb acht bis $8$ Uhr ist es eine halbe Stunde.`, r`De las siete y media a las $8$ hay media hora.`, r`From half past seven to $8$ o’clock is half an hour.`)),
        s(t('Nach dem Fressen', 'Después de comer', 'After eating'), uhrbild([8, 15]), t(r`Der lange Zeiger steht auf der $3$.`, r`La aguja larga está en el $3$.`, r`The long hand is on the $3$.`)),
        s(t('Nach dem Schlafen', 'Después de dormir', 'After sleeping'), t(r`Der kurze Zeiger geht $2$ Zahlen weiter. Es ist Viertel nach zehn.`, r`La aguja corta avanza $2$ números. Son las diez y cuarto.`, r`The short hand moves on $2$ numbers. It is quarter past ten.`)),
      ] },
    { id: 'zwei-zuege', niveau: 2, punkte: 4, rechner: false,
      titel: t('Am Bahnhof', 'En la estación', 'At the station'),
      aufgabe: [t('Auf der Anzeige stehen zwei Züge:', 'En el tablero hay dos trenes:', 'The board shows two trains:'), { tabelle: [[t('Zug in die Berge', 'tren a la montaña', 'train to the mountains'), '13:00'], [t('Zug ans Meer', 'tren al mar', 'train to the sea'), '19:00']] }, t('Daneben hängt eine Uhr mit Zeigern.', 'Al lado cuelga un reloj de agujas.', 'Next to it there is a clock with hands.')],
      felder: [
        zahl(t('Der Zug in die Berge fährt ab. Auf welcher Zahl steht der **kurze** Zeiger?', 'Sale el tren a la montaña. ¿En qué número está la aguja **corta**?', 'The train to the mountains leaves. Which number is the **short** hand on?'), 1, () => kurz(um(13)), { fallen: [[3, t(r`Nimm $12$ weg, nicht $10$.`, r`Quita $12$, no $10$.`, r`Take away $12$, not $10$.`), () => 13 - 10], [13, t(r`Am Zifferblatt steht keine $13$.`, r`En el reloj no hay un $13$.`, r`There is no $13$ on the clock face.`)], [12, t('Da steht der lange Zeiger.', 'Ahí está la aguja larga.', 'That is the long hand.'), () => lang(um(13))]] }),
        zahl(t('Und wo steht er, wenn der Zug ans Meer abfährt?', '¿Y dónde está cuando sale el tren al mar?', 'And where is it when the train to the sea leaves?'), 7, () => kurz(um(19)), { fallen: [[9, t(r`Nimm $12$ weg, nicht $10$.`, r`Quita $12$, no $10$.`, r`Take away $12$, not $10$.`), () => 19 - 10], [19, t(r`Am Zifferblatt steht keine $19$.`, r`En el reloj no hay un $19$.`, r`There is no $19$ on the clock face.`)], [12, t('Da steht der lange Zeiger.', 'Ahí está la aguja larga.', 'That is the long hand.'), () => lang(um(19))]] }),
        zahl(t('Wie viele Stunden liegen zwischen den beiden Zügen?', '¿Cuántas horas hay entre los dos trenes?', 'How many hours are there between the two trains?'), 6, () => (um(19) - um(13)) / 60, { einheit: 'h', fallen: [[5, t(r`Zähle weiter: $14$, $15$, $16$, …`, r`Sigue contando: $14$, $15$, $16$, …`, r`Count on: $14$, $15$, $16$, …`), () => 19 - 13 - 1], [7, t(r`Zähle die $13$ nicht mit.`, r`No cuentes el $13$.`, r`Do not count the $13$.`), () => 19 - 13 + 1]] }),
        zahl(t(r`Ein dritter Zug fährt um $4$ Uhr am Nachmittag. Welche Zahl steht auf der Anzeige vor dem Doppelpunkt?`, r`Un tercer tren sale a las $4$ de la tarde. ¿Qué número muestra el tablero antes de los dos puntos?`, r`A third train leaves at $4$ o’clock in the afternoon. Which number does the board show before the colon?`), 16, () => 4 + 12, { fallen: [[4, t(r`Das wäre in der Nacht. Am Nachmittag zählst du ab $12$ weiter.`, r`Eso sería de madrugada. Por la tarde sigues contando desde $12$.`, r`That would be at night. In the afternoon you count on from $12$.`)], [14, t(r`$14$ Uhr ist $2$ Uhr am Nachmittag.`, r`Las $14$ son las $2$ de la tarde.`, r`$14$ is $2$ o’clock in the afternoon.`), () => 10 + 4]] }),
      ],
      tipp: t(r`Nach dem Mittag zählt die Anzeige weiter: $13$, $14$, $15$, …`, r`Después del mediodía el tablero sigue: $13$, $14$, $15$, …`, r`After noon the board counts on: $13$, $14$, $15$, …`),
      schritte: [
        s(t('In die Berge', 'A la montaña', 'To the mountains'), r`$$13-12=1$$`),
        s(t('Ans Meer', 'Al mar', 'To the sea'), r`$$19-12=7$$`),
        s(t('Dazwischen', 'Entre los dos', 'In between'), t(r`Von $13$ Uhr bis $19$ Uhr:`, r`De las $13$ a las $19$:`, r`From $13$ to $19$:`), r`$$19-13=6$$`),
        s(t('Der dritte Zug', 'El tercer tren', 'The third train'), r`$$12+4=16$$`),
      ] },
    { id: 'auf-dem-floss', niveau: 3, punkte: 4, rechner: false,
      titel: t('Mit dem Floß', 'En la balsa', 'On the raft'),
      aufgabe: [t('Zwei Freunde fahren mit dem Floß. Uhr A zeigt den Start am Vormittag. Uhr B zeigt das Ende am Nachmittag.', 'Dos amigos viajan en balsa. El reloj A muestra la salida por la mañana. El reloj B muestra la llegada por la tarde.', 'Two friends go on a raft. Clock A shows the start in the morning. Clock B shows the end in the afternoon.'), uhrbild([10, 0, 'A'], [1, 0, 'B'])],
      felder: [
        zahl(t('Wie viele Stunden sind sie unterwegs?', '¿Cuántas horas están en camino?', 'How many hours are they travelling?'), 3, () => (um(13) - um(10)) / 60, { einheit: 'h', fallen: [[9, t(r`Rechne nicht minus. Zähle weiter: $11$, $12$, $1$.`, r`No restes. Sigue contando: $11$, $12$, $1$.`, r`Do not subtract. Count on: $11$, $12$, $1$.`), () => 10 - 1], [2, t(r`Das ist nur bis $12$ Uhr.`, r`Eso es solo hasta las $12$.`, r`That is only up to $12$ o’clock.`), () => 12 - 10], [4, t(r`Zähle die $10$ nicht mit.`, r`No cuentes el $10$.`, r`Do not count the $10$.`), () => [10, 11, 12, 1].length]] }),
        wahl(t('Genau in der Mitte der Fahrt machen sie Pause. Wann ist das?', 'Justo a la mitad del viaje hacen una pausa. ¿Cuándo es?', 'They have a break exactly halfway through the trip. When is that?'), [t('um elf Uhr', 'a las once', 'at eleven o’clock'), t('um halb zwölf', 'a las once y media', 'at half past eleven'), t('um zwölf Uhr', 'a las doce', 'at twelve o’clock')], 1, () => [um(11), um(11, 30), um(12)].indexOf((um(10) + um(13)) / 2), { warum: [t(r`Davor wäre $1$ Stunde, danach wären es $2$.`, r`Antes habría $1$ hora y después $2$.`, r`Before that is $1$ hour, after it there are $2$.`), null, t(r`Davor wären $2$ Stunden, danach wäre es $1$.`, r`Antes habría $2$ horas y después $1$.`, r`Before that is $2$ hours, after it there is $1$.`)] }),
        wahl(t(r`Morgen starten sie wieder um $10$ Uhr. Die Fahrt dauert dann eine halbe Stunde länger. Wann sind sie da?`, r`Mañana salen otra vez a las $10$. El viaje dura media hora más. ¿Cuándo llegan?`, r`Tomorrow they start at $10$ o’clock again. The trip takes half an hour longer. When do they arrive?`), [t('um halb eins', 'a las doce y media', 'at half past twelve'), t('um ein Uhr', 'a la una', 'at one o’clock'), t('um halb zwei', 'a la una y media', 'at half past one')], 2, () => [um(12, 30), um(13), um(13, 30)].indexOf(um(10) + 180 + 30), { warum: [t('Das wäre eine halbe Stunde kürzer.', 'Eso sería media hora menos.', 'That would be half an hour shorter.'), t('So war es heute. Morgen dauert es länger.', 'Así fue hoy. Mañana dura más.', 'That was today. Tomorrow it takes longer.'), null] }),
      ],
      tipp: t(r`Zähle die Stunden mit den Fingern. Nach $12$ kommt wieder $1$.`, r`Cuenta las horas con los dedos. Después de $12$ viene otra vez $1$.`, r`Count the hours on your fingers. After $12$ comes $1$ again.`),
      schritte: [
        s(t('Von A nach B', 'De A a B', 'From A to B'), t(r`$11$ Uhr, $12$ Uhr, $1$ Uhr: Das sind $3$ Stunden.`, r`Las $11$, las $12$, la $1$: son $3$ horas.`, r`$11$ o’clock, $12$ o’clock, $1$ o’clock: that is $3$ hours.`)),
        s(t('Die Mitte', 'La mitad', 'The middle'), t('Die Hälfte sind eineinhalb Stunden. Von zehn Uhr aus ist das halb zwölf.', 'La mitad es una hora y media. Desde las diez, son las once y media.', 'Half of it is one and a half hours. From ten o’clock that is half past eleven.')),
        s(t('Morgen', 'Mañana', 'Tomorrow'), t('Eine halbe Stunde nach ein Uhr ist es halb zwei.', 'Media hora después de la una es la una y media.', 'Half an hour after one o’clock it is half past one.')),
      ] },
  ],
};
