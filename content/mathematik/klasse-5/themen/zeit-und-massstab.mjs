import { t, r, s, zahl, wahl, koordinaten } from '../../../helfer.mjs';

const ab = (w, l, m = [0, 0]) => [m[0] + l * Math.cos((w * Math.PI) / 180), m[1] + l * Math.sin((w * Math.PI) / 180)];
/** Zifferblatt um [x, 0] mit Stunden- und Minutenzeiger und einem Namen darunter */
const uhr = (x, h, min, name) => { const m = [x, 0], zw = Array.from({ length: 12 }, (_, i) => i + 1); return {
  boegen: [{ m, r: 1, von: 0, bis: 360, stil: 'achse' }],
  strecken: [...Array.from({ length: 60 }, (_, i) => ({ von: ab(6 * i, i % 5 ? 0.96 : 0.91, m), nach: ab(6 * i, 1, m), stil: 'achse' })), { von: m, nach: ab(90 - 30 * h - min / 2, 0.45, m) }, { von: m, nach: ab(90 - 6 * min, 0.68, m), stil: 'sek' }],
  punkte: [{ p: m, voll: true }],
  texte: [...zw.map((n) => ({ p: ab(90 - 30 * n, 0.79, m), n: String(n), lage: 'm' })), { p: [x, -1.05], n: name, lage: 'u' }] }; };
const uhren = (...l) => ({ x: [-1.1, 2.6 * (l.length - 1) + 1.1], y: [-1.35, 1.05], ...Object.fromEntries(['boegen', 'strecken', 'punkte', 'texte'].map((k) => [k, l.flatMap((q) => q[k])])) });
const min = (h, m) => 60 * h + m, zeit = (x) => `${Math.floor(x / 60) % 24}:${String(x % 60).padStart(2, '0')}`;
const WEG = [[1, 1], [7, 1], [7, 6]];

export default {
  id: 'zeit-und-massstab', reihe: 130, bereich: 'groessen', farbe: 'rot', vorher: ['einheiten'],
  slug: t('zeit-und-massstab', 'tiempo-y-escala', 'time-and-scale'),
  titel: t('Zeit und Maßstab', 'Tiempo y escala', 'Time and scale'),
  kurz: t(
    'Beginn, Dauer und Ende berechnen und auf Karten und Modellen echte Längen finden.',
    'Calcular inicio, duración y final, y hallar longitudes reales en mapas y maquetas.',
    'Working out start, duration and end, and finding real lengths on maps and models.',
  ),
  suche: t(
    'Zeit Uhr Uhrzeit Stunde Minute Sekunde Tag Beginn Dauer Ende Zeitspanne Fahrplan Mitternacht Maßstab Karte Modell Vergrößerung Verkleinerung Wirklichkeit',
    'tiempo reloj hora minuto segundo día inicio duración final intervalo horario medianoche escala mapa maqueta ampliación reducción realidad',
    'time clock hour minute second day start duration end timetable midnight scale map model enlargement reduction real life',
  ),
  merke: [
    { titel: t(r`Zeit geht nicht bis $100$`, r`El tiempo no llega a $100$`, r`Time does not go up to $100$`), text: [
      t(r`$1$ Tag hat $24$ Stunden. $1$ Stunde hat $60$ Minuten. $1$ Minute hat $60$ Sekunden.`, r`$1$ día tiene $24$ horas. $1$ hora tiene $60$ minutos. $1$ minuto tiene $60$ segundos.`, r`$1$ day has $24$ hours. $1$ hour has $60$ minutes. $1$ minute has $60$ seconds.`),
      t(r`$3$ h $10$ min sind also $3\mal60+10=190$ Minuten.`, r`Entonces, $3$ h $10$ min son $3\mal60+10=190$ minutos.`, r`So $3$ h $10$ min is $3\mal60+10=190$ minutes.`),
    ] },
    { titel: t('In Sprüngen zur vollen Stunde', 'A saltos hasta la hora en punto', 'Jump to the full hour'), text: [
      t('Wie lange dauert es von 13:40 bis 17:15? Spring zuerst zur nächsten vollen Stunde:', '¿Cuánto tiempo pasa de 13:40 a 17:15? Salta primero a la siguiente hora en punto:', 'How long is it from 13:40 to 17:15? First jump to the next full hour:'),
      { tabelle: [[t('von', 'de', 'from'), t('bis', 'a', 'to'), t('Sprung', 'salto', 'jump')], ['13:40', '14:00', r`$20$ min`], ['14:00', '17:00', r`$3$ h`], ['17:00', '17:15', r`$15$ min`]] },
      t(r`Zusammen sind es $3$ h $35$ min.`, r`En total son $3$ h $35$ min.`, r`Altogether that is $3$ h $35$ min.`),
    ] },
    { titel: t('Rückwärts zum Beginn', 'Hacia atrás hasta el inicio', 'Backwards to the start'), text: [
      t(r`Kennst du das Ende und die Dauer, dann geh rückwärts. Ein Konzert endet um 19:20 und dauert $40$ Minuten. $20$ Minuten zurück ist es 19:00, noch $20$ zurück ist es 18:40.`, r`Si conoces el final y la duración, ve hacia atrás. Un concierto termina a las 19:20 y dura $40$ minutos. $20$ minutos antes son las 19:00; otros $20$ antes, las 18:40.`, r`If you know the end and the duration, go backwards. A concert ends at 19:20 and lasts $40$ minutes. $20$ minutes earlier it is 19:00, another $20$ earlier it is 18:40.`),
    ] },
    { titel: t('Was der Maßstab sagt', 'Qué dice la escala', 'What the scale tells you'), text: [
      t(r`$1:2000$ heißt: $1$ cm auf der Karte sind $2000$ cm in Wirklichkeit, also $20$ m.`, r`$1:2000$ significa: $1$ cm en el mapa son $2000$ cm en la realidad, o sea, $20$ m.`, r`$1:2000$ means: $1$ cm on the map is $2000$ cm in real life, so $20$ m.`),
      t(r`**Von der Karte zur Wirklichkeit: mal.** $4$ cm auf dieser Karte sind $4\mal20=80$ m.`, r`**Del mapa a la realidad: multiplica.** $4$ cm en este mapa son $4\mal20=80$ m.`, r`**From the map to real life: multiply.** $4$ cm on this map is $4\mal20=80$ m.`),
      t(r`**Von der Wirklichkeit zur Karte: geteilt.** $120$ m sind auf dieser Karte $120\geteilt20=6$ cm.`, r`**De la realidad al mapa: divide.** $120$ m son en este mapa $120\geteilt20=6$ cm.`, r`**From real life to the map: divide.** $120$ m on this map is $120\geteilt20=6$ cm.`),
    ] },
    { titel: t('Kleiner oder größer?', '¿Más pequeño o más grande?', 'Smaller or larger?'), text: [
      t(r`Steht die $1$ vorn wie bei $1:60$, ist das Bild kleiner als das Original. Steht die $1$ hinten wie bei $5:1$, ist das Bild größer. Dann sind $5$ cm im Bild nur $1$ cm in Wirklichkeit.`, r`Si el $1$ está delante, como en $1:60$, la imagen es más pequeña que el original. Si el $1$ está detrás, como en $5:1$, la imagen es más grande. Entonces $5$ cm en la imagen son solo $1$ cm en la realidad.`, r`If the $1$ comes first, as in $1:60$, the picture is smaller than the original. If the $1$ comes last, as in $5:1$, the picture is larger. Then $5$ cm in the picture is only $1$ cm in real life.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Emil startet um 15:45. Auf seiner Karte im Maßstab $1:10000$ ist der Weg $28$ cm lang. In einer Stunde schafft er $4$ km. Wie lang ist der Weg, und wie lange ist Emil unterwegs?`, r`Emil sale a las 15:45. En su mapa a escala $1:10000$, el camino mide $28$ cm. En una hora avanza $4$ km. ¿Cuánto mide el camino y cuánto tarda Emil?`, r`Emil sets off at 15:45. On his map with the scale $1:10000$ the path is $28$ cm long. He covers $4$ km in one hour. How long is the path, and how long does Emil take?`)],
    schritte: [
      s(t('Ein Zentimeter auf der Karte', 'Un centímetro en el mapa', 'One centimetre on the map'), t(r`$10000$ cm sind $100$ m.`, r`$10000$ cm son $100$ m.`, r`$10000$ cm is $100$ m.`)),
      s(t('Der ganze Weg', 'Todo el camino', 'The whole path'), r`$$28\mal100=2800$$`, t(r`Das sind $2800$ m.`, r`Son $2800$ m.`, r`That is $2800$ m.`)),
      s(t('Die Zeit', 'El tiempo', 'The time'), t(r`$4$ km in $60$ Minuten: Für $400$ m braucht er $6$ Minuten.`, r`$4$ km en $60$ minutos: para $400$ m necesita $6$ minutos.`, r`$4$ km in $60$ minutes: he needs $6$ minutes for $400$ m.`), r`$$2800\geteilt400=7\qquad7\mal6=42$$`),
      s(t('Die Ankunft', 'La llegada', 'The arrival'), t(r`$15$ Minuten bis 16:00, dann noch $27$ Minuten: 16:27.`, r`$15$ minutos hasta las 16:00 y otros $27$ minutos: 16:27.`, r`$15$ minutes to 16:00, then another $27$ minutes: 16:27.`)),
    ],
    antwort: t(r`Der Weg ist $2800$ m lang. Emil braucht $42$ Minuten und kommt um 16:27 an.`, r`El camino mide $2800$ m. Emil tarda $42$ minutos y llega a las 16:27.`, r`The path is $2800$ m long. Emil takes $42$ minutes and arrives at 16:27.`),
  },
  fehler: [
    { titel: t('Minuten wie Hunderter behandelt', 'Tratar los minutos como si fueran cien', 'Treating an hour like a hundred'), text: [t(r`$1$ h $25$ min sind nicht $125$ Minuten, sondern $60+25=85$ Minuten.`, r`$1$ h $25$ min no son $125$ minutos, sino $60+25=85$ minutos.`, r`$1$ h $25$ min is not $125$ minutes but $60+25=85$ minutes.`)] },
    { titel: t('Pausen falsch gezählt', 'Contar mal las pausas', 'Counting breaks wrongly'), text: [t(r`Zwischen $5$ Spielen liegen nur $4$ Pausen. Nach dem letzten Spiel kommt keine mehr.`, r`Entre $5$ partidos hay solo $4$ pausas. Después del último no hay ninguna.`, r`Between $5$ matches there are only $4$ breaks. There is none after the last match.`)] },
    { titel: t('Zentimeter und Meter verwechselt', 'Confundir centímetros y metros', 'Mixing up centimetres and metres'), text: [t(r`Bei $1:3000$ sind $1$ cm auf der Karte $3000$ **Zentimeter**. Rechne das noch in Meter um: $3000\geteilt100=30$.`, r`En $1:3000$, $1$ cm en el mapa son $3000$ **centímetros**. Falta pasarlo a metros: $3000\geteilt100=30$.`, r`With $1:3000$, $1$ cm on the map is $3000$ **centimetres**. You still need to change that to metres: $3000\geteilt100=30$.`)] },
  ],
  aufgaben: [
    { id: 'zwei-uhren', niveau: 1, punkte: 3, rechner: false,
      titel: t('Ein Puzzle am Vormittag', 'Un rompecabezas por la mañana', 'A jigsaw in the morning'),
      aufgabe: [t('Amira legt an einem Vormittag ein Puzzle. Die linke Uhr zeigt den Beginn, die rechte das Ende.', 'Amira arma un rompecabezas en una mañana. El reloj de la izquierda muestra el inicio; el de la derecha, el final.', 'Amira does a jigsaw one morning. The left clock shows the start, the right clock shows the end.'),
        { figur: uhren(uhr(0, 10, 20, t('Beginn', 'inicio', 'start')), uhr(2.6, 11, 45, t('Ende', 'final', 'end'))), alt: t('Zwei Uhren. Links steht der kurze Zeiger etwas nach der 10 und der lange auf der 4. Rechts steht der kurze Zeiger kurz vor der 12 und der lange auf der 9.', 'Dos relojes. A la izquierda, la aguja corta está un poco después del 10 y la larga en el 4. A la derecha, la corta está poco antes del 12 y la larga en el 9.', 'Two clocks. On the left the short hand is a little past 10 and the long hand is on 4. On the right the short hand is just before 12 and the long hand is on 9.') }],
      felder: [
        wahl(t('Wann hat Amira begonnen?', '¿A qué hora empezó Amira?', 'When did Amira start?'), ['10:04', '4:50', '10:20'], 2, 'begriff', { warum: [t(r`Der lange Zeiger auf der $4$ bedeutet $4\mal5$ Minuten.`, r`La aguja larga en el $4$ significa $4\mal5$ minutos.`, r`The long hand on $4$ means $4\mal5$ minutes.`), t('Der kurze Zeiger zeigt die Stunden.', 'La aguja corta marca las horas.', 'The short hand shows the hours.'), null] }),
        zahl(t('Wie viele Minuten hat sie gepuzzelt?', '¿Cuántos minutos estuvo armándolo?', 'How many minutes did she spend on it?'), 85, () => min(11, 45) - min(10, 20), { einheit: 'min', fallen: [[125, t(r`Eine Stunde hat $60$ Minuten, nicht $100$.`, r`Una hora tiene $60$ minutos, no $100$.`, r`An hour has $60$ minutes, not $100$.`), () => 1145 - 1020], [25, t('Da ist auch noch eine ganze Stunde dabei.', 'También hay una hora entera.', 'There is a whole hour in there as well.'), () => 45 - 20]] }),
        zahl(t('Um 12:30 gibt es Essen. Wie viele Minuten sind es vom Ende des Puzzles bis dahin?', 'A las 12:30 es el almuerzo. ¿Cuántos minutos pasan desde el final del rompecabezas hasta esa hora?', 'Lunch is at 12:30. How many minutes is that after she finished the jigsaw?'), 45, () => min(12, 30) - min(11, 45), { einheit: 'min', fallen: [[85, t(r`Von 11:45 bis 12:00 sind es nur $15$ Minuten.`, r`De 11:45 a 12:00 hay solo $15$ minutos.`, r`From 11:45 to 12:00 is only $15$ minutes.`), () => 1230 - 1145]] }),
      ],
      tipp: t('Von einer Zahl zur nächsten braucht der lange Zeiger 5 Minuten.', 'De un número al siguiente, la aguja larga tarda 5 minutos.', 'The long hand takes 5 minutes from one number to the next.'),
      schritte: [
        s(t('Die Uhren ablesen', 'Leer los relojes', 'Read the clocks'), t('Beginn 10:20, Ende 11:45.', 'Inicio a las 10:20, final a las 11:45.', 'Start 10:20, end 11:45.')),
        s(t('Die Dauer', 'La duración', 'The duration'), t(r`Von 10:20 bis 11:20 ist es $1$ Stunde. Bis 11:45 kommen $25$ Minuten dazu.`, r`De 10:20 a 11:20 hay $1$ hora. Hasta las 11:45 hay $25$ minutos más.`, r`From 10:20 to 11:20 is $1$ hour. Until 11:45 there are $25$ more minutes.`), r`$$60+25=85$$`),
        s(t('Bis zum Essen', 'Hasta el almuerzo', 'Until lunch'), t(r`$15$ Minuten bis 12:00, dann noch $30$ Minuten:`, r`$15$ minutos hasta las 12:00 y otros $30$ minutos:`, r`$15$ minutes to 12:00, then another $30$ minutes:`), r`$$15+30=45$$`),
      ] },
    { id: 'filmabend', niveau: 1, punkte: 3, rechner: false,
      titel: t('Ein Film mit Pause', 'Una película con pausa', 'A film with a break'),
      aufgabe: [t(r`Im Gemeindesaal beginnt um 16:25 ein Film. Er läuft $95$ Minuten. In der Mitte gibt es eine Pause von $20$ Minuten.`, r`En el salón comunal empieza una película a las 16:25. Dura $95$ minutos. A la mitad hay una pausa de $20$ minutos.`, r`A film starts in the village hall at 16:25. It runs for $95$ minutes. In the middle there is a break of $20$ minutes.`)],
      felder: [
        zahl(t('Wie viele Minuten dauert alles zusammen?', '¿Cuántos minutos dura todo?', 'How many minutes does everything last?'), 115, () => 95 + 20, { einheit: 'min' }),
        wahl(t('Wann ist der Film zu Ende?', '¿A qué hora termina la película?', 'When does the film end?'), ['17:40', '18:00', '18:20'], 2, () => ['17:40', '18:00', '18:20'].indexOf(zeit(min(16, 25) + 115)), { warum: [t(r`$115$ Minuten sind nicht $1$ h $15$ min.`, r`$115$ minutos no son $1$ h $15$ min.`, r`$115$ minutes is not $1$ h $15$ min.`), t('Da fehlt die Pause.', 'Ahí falta la pausa.', 'The break is missing there.'), null] }),
        zahl(t('Oles Bus fährt um 19:05. Wie viele Minuten muss er warten?', 'El autobús de Ole sale a las 19:05. ¿Cuántos minutos tiene que esperar?', 'Ole’s bus leaves at 19:05. How many minutes does he have to wait?'), 45, () => min(19, 5) - (min(16, 25) + 115), { einheit: 'min', fallen: [[85, t(r`Von 18:20 bis 19:00 sind es nur $40$ Minuten.`, r`De 18:20 a 19:00 hay solo $40$ minutos.`, r`From 18:20 to 19:00 is only $40$ minutes.`), () => 1905 - 1820]] }),
      ],
      tipp: t('Spring zuerst zur vollen Stunde.', 'Salta primero a la hora en punto.', 'Jump to the full hour first.'),
      schritte: [
        s(t('Film und Pause', 'Película y pausa', 'Film and break'), r`$$95+20=115$$`),
        s(t('Das Ende', 'El final', 'The end'), t(r`$35$ Minuten bis 17:00. Es bleiben $115-35=80$ Minuten, das sind $1$ h $20$ min. Der Film endet um 18:20.`, r`$35$ minutos hasta las 17:00. Quedan $115-35=80$ minutos, que son $1$ h $20$ min. La película termina a las 18:20.`, r`$35$ minutes to 17:00. That leaves $115-35=80$ minutes, which is $1$ h $20$ min. The film ends at 18:20.`)),
        s(t('Der Bus', 'El autobús', 'The bus'), r`$$40+5=45$$`),
      ] },
    { id: 'schatzkarte', niveau: 2, punkte: 4, rechner: false,
      titel: t('Die Schatzkarte', 'El mapa del tesoro', 'The treasure map'),
      aufgabe: [t(r`Eine Schatzkarte hat den Maßstab $1:5000$. Der Weg geht vom Zelt über die Brücke zum Schatz. Jedes Kästchen ist auf der Karte $1$ cm breit.`, r`Un mapa del tesoro tiene la escala $1:5000$. El camino va de la carpa al tesoro pasando por el puente. Cada cuadrito mide $1$ cm en el mapa.`, r`A treasure map has the scale $1:5000$. The path goes from the tent over the bridge to the treasure. Each square is $1$ cm wide on the map.`),
        { figur: koordinaten(0, 9, 0, 7, { achsen: false, strecken: WEG.slice(1).map((q, i) => ({ von: WEG[i], nach: q })), punkte: [{ p: WEG[0], n: t('Zelt', 'carpa', 'tent'), lage: 'o', voll: true }, { p: WEG[1], n: t('Brücke', 'puente', 'bridge'), lage: 'ro', voll: true }, { p: WEG[2], n: t('Schatz', 'tesoro', 'treasure'), lage: 'l', voll: true }] }), alt: t('Karopapier mit einem Weg. Vom Zelt geht er 6 Kästchen nach rechts zur Brücke und dann 5 Kästchen nach oben zum Schatz.', 'Papel cuadriculado con un camino. Desde la carpa va 6 cuadritos a la derecha hasta el puente y luego 5 cuadritos hacia arriba hasta el tesoro.', 'Squared paper with a path. From the tent it goes 6 squares to the right to the bridge, then 5 squares up to the treasure.') }],
      felder: [
        zahl(t(r`Wie viele Meter sind $1$ cm auf der Karte?`, r`¿Cuántos metros son $1$ cm en el mapa?`, r`How many metres is $1$ cm on the map?`), 50, () => 5000 / 100, { einheit: 'm', fallen: [[5000, t('Das sind Zentimeter. Rechne noch in Meter um.', 'Eso son centímetros. Falta pasarlos a metros.', 'That is centimetres. You still need to change it to metres.'), () => 5000], [5, t(r`$1$ m hat $100$ cm, nicht $1000$.`, r`$1$ m tiene $100$ cm, no $1000$.`, r`$1$ m has $100$ cm, not $1000$.`), () => 5000 / 1000]] }),
        zahl(t('Wie viele Meter lang ist der ganze Weg?', '¿Cuántos metros mide todo el camino?', 'How many metres long is the whole path?'), 550, () => WEG.slice(1).reduce((n, q, i) => n + Math.hypot(q[0] - WEG[i][0], q[1] - WEG[i][1]), 0) * 50, { einheit: 'm', fallen: [[300, t('Das ist nur das Stück bis zur Brücke.', 'Ese es solo el tramo hasta el puente.', 'That is only the part up to the bridge.'), () => 6 * 50]] }),
        zahl(t(r`Eine andere Karte hat den Maßstab $1:10000$. Wie viele Zentimeter lang ist der Weg dort?`, r`Otro mapa tiene la escala $1:10000$. ¿Cuántos centímetros mide allí el camino?`, r`Another map has the scale $1:10000$. How many centimetres long is the path there?`), 5.5, () => 55000 / 10000, { einheit: 'cm', fallen: [[22, t('Auf dieser Karte ist alles kleiner, nicht größer.', 'En este mapa todo es más pequeño, no más grande.', 'On this map everything is smaller, not larger.'), () => 11 * 2]] }),
      ],
      tipp: t(r`Zähl die Kästchen. $5000$ cm sind wie viele Meter?`, r`Cuenta los cuadritos. ¿Cuántos metros son $5000$ cm?`, r`Count the squares. How many metres is $5000$ cm?`),
      schritte: [
        s(t('Ein Kästchen', 'Un cuadrito', 'One square'), r`$$5000\geteilt100=50$$`),
        s(t('Der Weg', 'El camino', 'The path'), t(r`Auf der Karte: $6+5=11$ cm.`, r`En el mapa: $6+5=11$ cm.`, r`On the map: $6+5=11$ cm.`), r`$$11\mal50=550$$`),
        s(t('Die andere Karte', 'El otro mapa', 'The other map'), t(r`Dort ist $1$ cm in Wirklichkeit $100$ m lang.`, r`Allí, $1$ cm son $100$ m en la realidad.`, r`There $1$ cm is $100$ m in real life.`), r`$$550\geteilt100=5.5$$`),
      ] },
    { id: 'nachtzug', niveau: 2, punkte: 4, rechner: false,
      titel: t('Mit dem Nachtzug', 'En el tren nocturno', 'On the night train'),
      aufgabe: [t('Frida fährt mit dem Nachtzug zu ihrer Oma. Der Zug fährt um 21:40 ab und kommt am nächsten Morgen um 6:15 an.', 'Frida viaja en tren nocturno a casa de su abuela. El tren sale a las 21:40 y llega a la mañana siguiente a las 6:15.', 'Frida takes the night train to her grandma’s. The train leaves at 21:40 and arrives the next morning at 6:15.')],
      felder: [
        zahl(t('Wie viele Minuten sind es von der Abfahrt bis Mitternacht?', '¿Cuántos minutos hay desde la salida hasta la medianoche?', 'How many minutes is it from departure to midnight?'), 140, () => min(24, 0) - min(21, 40), { einheit: 'min', fallen: [[260, t(r`Eine Stunde hat $60$ Minuten. Spring erst bis 22:00.`, r`Una hora tiene $60$ minutos. Salta primero hasta las 22:00.`, r`An hour has $60$ minutes. Jump to 22:00 first.`), () => 2400 - 2140]] }),
        wahl(t('Wie lange dauert die Fahrt?', '¿Cuánto dura el viaje?', 'How long is the journey?'), [r`$8$ h $35$ min`, r`$9$ h $35$ min`, r`$15$ h $25$ min`], 0, () => [515, 575, 925].indexOf(min(30, 15) - min(21, 40)), { warum: [null, t(r`Von 21:40 bis 5:40 sind es $8$ Stunden, nicht $9$.`, r`De 21:40 a 5:40 hay $8$ horas, no $9$.`, r`From 21:40 to 5:40 is $8$ hours, not $9$.`), t('So lange ist es vom Morgen bis zum Abend. Der Zug fährt aber durch die Nacht.', 'Ese es el tiempo de la mañana a la noche. Pero el tren viaja durante la noche.', 'That is the time from morning to evening. But the train travels through the night.')] }),
        zahl(t(r`Heute hat der Zug $20$ Minuten Verspätung bei der Ankunft. Wie viele Minuten ist Frida unterwegs?`, r`Hoy el tren llega con $20$ minutos de retraso. ¿Cuántos minutos viaja Frida?`, r`Today the train arrives $20$ minutes late. How many minutes is Frida travelling?`), 535, () => 24 * 60 - min(21, 40) + min(6, 35), { einheit: 'min', fallen: [[495, t('Der Zug kommt später an. Die Fahrt wird länger.', 'El tren llega más tarde. El viaje se alarga.', 'The train arrives later. The journey gets longer.'), () => 515 - 20]] }),
      ],
      tipp: t('Rechne in zwei Teilen: bis Mitternacht und danach.', 'Calcula en dos partes: hasta la medianoche y después.', 'Work in two parts: up to midnight and after it.'),
      schritte: [
        s(t('Bis Mitternacht', 'Hasta la medianoche', 'Up to midnight'), t(r`$20$ Minuten bis 22:00, dann $2$ Stunden:`, r`$20$ minutos hasta las 22:00 y luego $2$ horas:`, r`$20$ minutes to 22:00, then $2$ hours:`), r`$$20+2\mal60=140$$`),
        s(t('Die ganze Fahrt', 'Todo el viaje', 'The whole journey'), t(r`Vor Mitternacht $2$ h $20$ min, danach $6$ h $15$ min. Zusammen $8$ h $35$ min.`, r`Antes de la medianoche, $2$ h $20$ min; después, $6$ h $15$ min. En total, $8$ h $35$ min.`, r`Before midnight $2$ h $20$ min, after it $6$ h $15$ min. Altogether $8$ h $35$ min.`)),
        s(t('Mit Verspätung', 'Con retraso', 'With the delay'), r`$$8\mal60+35=515$$`, r`$$515+20=535$$`),
      ] },
    { id: 'modelle', niveau: 2, punkte: 4, rechner: false,
      titel: t('Kleiner Bus, großer Käfer', 'Autobús pequeño, escarabajo grande', 'Small bus, big beetle'),
      aufgabe: [t(r`Kian hat einen Modellbus im Maßstab $1:60$. In seinem Tierbuch ist ein Marienkäfer viel größer gezeichnet als in Wirklichkeit.`, r`Kian tiene un autobús a escala $1:60$. En su libro de animales, una mariquita está dibujada mucho más grande que en la realidad.`, r`Kian has a model bus with the scale $1:60$. In his animal book a ladybird is drawn much larger than in real life.`)],
      felder: [
        zahl(t(r`Der echte Bus ist $12$ m lang. Wie viele Zentimeter lang ist das Modell?`, r`El autobús real mide $12$ m. ¿Cuántos centímetros mide el modelo?`, r`The real bus is $12$ m long. How many centimetres long is the model?`), 20, () => 1200 / 60, { einheit: 'cm', fallen: [[72000, t('Das Modell ist kleiner als der Bus. Teile.', 'El modelo es más pequeño que el autobús. Divide.', 'The model is smaller than the bus. Divide.'), () => 1200 * 60]] }),
        zahl(t(r`Ein Rad am Modell ist $1.5$ cm hoch. Wie viele Zentimeter hoch ist das echte Rad?`, r`Una rueda del modelo mide $1.5$ cm de alto. ¿Cuántos centímetros mide la rueda real?`, r`A wheel on the model is $1.5$ cm tall. How many centimetres tall is the real wheel?`), 90, () => 1.5 * 60, { einheit: 'cm', fallen: [[40, t('Das echte Rad ist größer als das am Modell. Rechne mal.', 'La rueda real es más grande que la del modelo. Multiplica.', 'The real wheel is larger than the one on the model. Multiply.'), () => 60 / 1.5]] }),
        wahl(t(r`Der Marienkäfer ist in Wirklichkeit $7$ mm lang und im Buch $7$ cm. Welcher Maßstab ist das?`, r`La mariquita mide $7$ mm en la realidad y $7$ cm en el libro. ¿Qué escala es?`, r`The ladybird is $7$ mm long in real life and $7$ cm in the book. Which scale is that?`), [r`$1:10$`, r`$10:1$`, r`$100:1$`], 1, () => [0.1, 10, 100].indexOf(70 / 7), { warum: [t('Dann wäre das Bild kleiner als der Käfer.', 'Entonces la imagen sería más pequeña que la mariquita.', 'Then the picture would be smaller than the ladybird.'), null, t(r`$7$ cm sind $70$ mm, nicht $700$ mm.`, r`$7$ cm son $70$ mm, no $700$ mm.`, r`$7$ cm is $70$ mm, not $700$ mm.`)] }),
      ],
      tipp: t(r`Am Modell ist alles $60$-mal so klein.`, r`En el modelo todo es $60$ veces más pequeño.`, r`On the model, real lengths are divided by $60$.`),
      schritte: [
        s(t('Der Bus', 'El autobús', 'The bus'), t(r`$12$ m sind $1200$ cm.`, r`$12$ m son $1200$ cm.`, r`$12$ m is $1200$ cm.`), r`$$1200\geteilt60=20$$`),
        s(t('Das Rad', 'La rueda', 'The wheel'), r`$$1.5\mal60=90$$`),
        s(t('Der Käfer', 'La mariquita', 'The ladybird'), t(r`$7$ cm sind $70$ mm. Das ist $10$-mal so lang wie $7$ mm, also $10:1$.`, r`$7$ cm son $70$ mm. Es $10$ veces más largo que $7$ mm, o sea, $10:1$.`, r`$7$ cm is $70$ mm. That is $10$ times as long as $7$ mm, so $10:1$.`)),
      ] },
    { id: 'turnier', niveau: 3, punkte: 5, rechner: false,
      titel: t('Ein Turnier auf dem Schulhof', 'Un torneo en el patio', 'A tournament in the playground'),
      aufgabe: [t(r`Auf dem Schulhof gibt es ein Turnier mit $8$ Spielen. Ein Spiel dauert $12$ Minuten. Zwischen zwei Spielen sind $3$ Minuten Pause. Das erste Spiel beginnt um 9:00.`, r`En el patio de la escuela hay un torneo de $8$ partidos. Cada partido dura $12$ minutos. Entre dos partidos hay $3$ minutos de pausa. El primero empieza a las 9:00.`, r`There is a tournament with $8$ matches in the playground. Each match lasts $12$ minutes. There is a $3$-minute break between two matches. The first match starts at 9:00.`)],
      felder: [
        zahl(t('Wie viele Pausen gibt es?', '¿Cuántas pausas hay?', 'How many breaks are there?'), 7, () => 8 - 1, { fallen: [[8, t('Nach dem letzten Spiel ist das Turnier vorbei. Da kommt keine Pause mehr.', 'Después del último partido se acaba el torneo. Ya no hay pausa.', 'After the last match the tournament is over. There is no break then.'), () => 8]] }),
        wahl(t('Wann endet das letzte Spiel?', '¿A qué hora termina el último partido?', 'When does the last match end?'), ['10:36', '10:57', '11:00'], 1, () => ['10:36', '10:57', '11:00'].indexOf(zeit(min(9, 0) + 8 * 12 + 7 * 3)), { warum: [t('Da fehlen die Pausen.', 'Ahí faltan las pausas.', 'The breaks are missing there.'), null, t('Da ist eine Pause zu viel dabei.', 'Ahí sobra una pausa.', 'That includes one break too many.')] }),
        zahl(t('Junas Mannschaft spielt um 10:15. Das wievielte Spiel ist das?', 'El equipo de Juna juega a las 10:15. ¿Qué número de partido es?', 'Juna’s team plays at 10:15. Which number match is that?'), 6, () => 75 / 15 + 1, { fallen: [[5, t('Fünf Spiele sind dann schon vorbei. Junas Spiel ist das nächste.', 'Para entonces ya terminaron cinco partidos. El de Juna es el siguiente.', 'Five matches are already over by then. Juna’s match is the next one.'), () => 75 / 15]] }),
      ],
      tipp: t(r`Alle $15$ Minuten beginnt ein neues Spiel.`, r`Cada $15$ minutos empieza un partido nuevo.`, r`A new match starts every $15$ minutes.`),
      schritte: [
        s(t('Spiele und Pausen', 'Partidos y pausas', 'Matches and breaks'), t(r`Zwischen $8$ Spielen liegen $7$ Pausen.`, r`Entre $8$ partidos hay $7$ pausas.`, r`There are $7$ breaks between $8$ matches.`), r`$$8\mal12+7\mal3=96+21=117$$`),
        s(t('Das Ende', 'El final', 'The end'), t(r`$117$ Minuten sind $1$ h $57$ min. Es ist 10:57.`, r`$117$ minutos son $1$ h $57$ min. Son las 10:57.`, r`$117$ minutes is $1$ h $57$ min. It is 10:57.`)),
        s(t('Junas Spiel', 'El partido de Juna', 'Juna’s match'), t(r`Von 9:00 bis 10:15 sind es $75$ Minuten. Vorher waren $75\geteilt15=5$ Spiele. Junas Spiel ist also Nummer $6$.`, r`De 9:00 a 10:15 hay $75$ minutos. Antes hubo $75\geteilt15=5$ partidos. El de Juna es, entonces, el número $6$.`, r`From 9:00 to 10:15 is $75$ minutes. There were $75\geteilt15=5$ matches before. So Juna’s match is number $6$.`)),
      ] },
  ],
};
