import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const { exp } = Math;
const sonne = (x) => -0.5 * x * x + 7 * x, bad = (x) => 2 * x + 8, boot = (x) => 0.6 * x - 0.03 * x * x, luft = (x) => 1.2 * exp(-0.4 * x);
const vogel = (x) => 30 - 5 * x, ein = (x) => 90 * x - 15 * x * x, aus = (x) => 30 * x, autos = (x) => ein(x) - aus(x);

export default {
  id: 'rate-und-bestand', reihe: 90, bereich: 'integrale', farbe: 'rot', vorher: ['stammfunktion', 'klasse-11/aenderungsrate'],
  slug: t('von-der-rate-zum-bestand', 'de-la-tasa-a-la-cantidad', 'from-rate-to-total'),
  titel: t('Von der Rate zum Bestand', 'De la tasa a la cantidad', 'From rate to total'),
  kurz: t(
    'Was kommt dazu, was geht weg? Mit dem Integral aus Änderungsraten Mengen berechnen.',
    '¿Cuánto entra y cuánto sale? Calcular cantidades a partir de tasas con la integral.',
    'What comes in, what goes out? Use integrals to turn rates into amounts.',
  ),
  suche: t(
    'Änderungsrate Bestandsfunktion Zufluss Abfluss Mittelwert Integral Zuwachs Gesamtänderung Geschwindigkeit Weg rekonstruieren',
    'tasa de variación acumulación entrada salida valor medio integral aumento cambio total velocidad distancia',
    'rate of change accumulation inflow outflow mean value integral increase total change velocity distance',
  ),
  merke: [
    { titel: t('Das Integral einer Rate', 'La integral de una tasa', 'The integral of a rate'), text: [t(
      'Eine Rate sagt, wie viel pro Minute, Stunde oder Tag dazukommt. Ihr Integral ist die Änderung in dieser Zeit. Die Einheiten passen: Liter pro Minute mal Minuten gibt Liter.',
      'Una tasa dice cuánto se añade por minuto, hora o día. Su integral es el cambio en ese tiempo. Las unidades encajan: litros por minuto por minutos da litros.',
      'A rate tells you how much is added per minute, hour or day. Its integral is the change during that time. The units fit: litres per minute times minutes gives litres.')] },
    { titel: t('Bestand', 'Cantidad', 'Amount'), text: [
      t(r`Zum Anfangsbestand $B(0)$ kommt die Änderung dazu:`, r`A la cantidad inicial $B(0)$ se le suma el cambio:`, r`Add the change to the initial amount $B(0)$:`),
      r`$$B(t)=B(0)+\int_0^tf(x)\,dx$$`,
    ] },
    { titel: t('Zufluss und Abfluss', 'Entrada y salida', 'Inflow and outflow'), text: [t(
      'Integriere „Zufluss minus Abfluss“. Solange mehr zufließt als abfließt, wächst der Bestand. Wo sich das umkehrt, kann er am größten sein. Vergleiche mit den Rändern.',
      'Integra «entrada menos salida». Mientras entra más de lo que sale, la cantidad crece. Donde eso se invierte puede estar el máximo. Compara con los extremos del intervalo.',
      'Integrate “inflow minus outflow”. As long as more comes in than goes out, the amount grows. Where this reverses, it may be largest. Compare with the ends of the interval.')] },
    { titel: t('Mittelwert', 'Valor medio', 'Mean value'), text: [
      t(r`Der Mittelwert von $f$ auf $\iv{a}{b}$ ist das Integral, geteilt durch die Länge:`, r`El valor medio de $f$ en $\iv{a}{b}$ es la integral dividida entre la longitud:`, r`The mean value of $f$ on $\iv{a}{b}$ is the integral divided by the length:`),
      r`$$\frac{1}{b-a}\mul\int_a^bf(x)\,dx$$`,
    ] },
  ],
  beispiel: {
    aufgabe: [t(
      r`Die Solaranlage eines Freibads liefert $p(t)=-0.5t^2+7t$ Kilowatt, $t$ in Stunden nach Sonnenaufgang, $0\le t\le14$. Das Bad verbraucht $v(t)=2t+8$ Kilowatt, weil die Pumpen immer mehr Strom brauchen. Der Überschuss lädt einen Akku; reicht die Sonne nicht, kommt Strom aus dem Netz. Wie viel Energie nimmt der Akku an diesem Tag auf?`,
      r`La instalación solar de una piscina produce $p(t)=-0.5t^2+7t$ kilovatios, con $t$ en horas desde el amanecer, $0\le t\le14$. La piscina consume $v(t)=2t+8$ kilovatios, porque las bombas necesitan cada vez más corriente. Lo que sobra carga una batería; cuando el sol no alcanza, la corriente viene de la red. ¿Cuánta energía recibe la batería ese día?`,
      r`The solar panels of an open-air pool produce $p(t)=-0.5t^2+7t$ kilowatts, $t$ in hours after sunrise, $0\le t\le14$. The pool uses $v(t)=2t+8$ kilowatts, because the pumps need more and more power. The surplus charges a battery; when there is not enough sun, power comes from the grid. How much energy does the battery take in on that day?`)],
    schritte: [
      s(t('Überschuss', 'Excedente', 'Surplus'), t('Erzeugung minus Verbrauch:', 'Producción menos consumo:', 'Production minus consumption:'), r`$$p(t)-v(t)=-0.5t^2+5t-8$$`),
      s(t('Nullstellen', 'Ceros', 'Zeros'), t(r`Teile $-0.5t^2+5t-8=0$ durch $-0.5$:`, r`Divide $-0.5t^2+5t-8=0$ entre $-0.5$:`, r`Divide $-0.5t^2+5t-8=0$ by $-0.5$:`), r`$$t^2-10t+16=(t-2)(t-8)=0$$`, t(r`Nur zwischen $t=2$ und $t=8$ ist der Überschuss positiv.`, r`Solo entre $t=2$ y $t=8$ el excedente es positivo.`, r`The surplus is positive only between $t=2$ and $t=8$.`)),
      s(t('Integrieren', 'Integrar', 'Integrate'), r`$$\begin{aligned}&\int_2^8(-0.5t^2+5t-8)\,dt\\&=\Big[-\frac{t^3}{6}+2.5t^2-8t\Big]_2^8\\&=\frac{32}{3}-\left(-\frac{22}{3}\right)=18\end{aligned}$$`),
    ],
    bild: {
      plot: { x: [0, 14], y: [0, 36], sx: 2, sy: 6, breit: true, achsen: ['t', ''], flaechen: [{ f: sonne, g: bad, von: 2, bis: 8 }], kurven: [{ f: sonne, n: 'p', nx: 11, ny: 0 }, { f: bad, stil: 'sek', n: 'v', nx: 11, ny: 16 }], punkte: [{ x: 2, y: 12 }, { x: 8, y: 24 }] },
      alt: t('Nach unten geöffnete Parabel p und die steigende Gerade v; die Fläche dazwischen von t = 2 bis t = 8 ist gefärbt', 'Parábola p abierta hacia abajo y recta creciente v; el área entre ambas de t = 2 a t = 8 está coloreada', 'Downward-opening parabola p and the rising line v; the area between them from t = 2 to t = 8 is shaded'),
    },
    antwort: t(r`Der Akku lädt von $t=2$ bis $t=8$ und nimmt $18$ Kilowattstunden auf.`, r`La batería se carga de $t=2$ a $t=8$ y recibe $18$ kilovatios hora.`, r`The battery charges from $t=2$ to $t=8$ and takes in $18$ kilowatt-hours.`),
  },
  fehler: [
    { titel: t('Den Anfang vergessen', 'Olvidar el inicio', 'Forgetting the start'), text: [t(
      'Das Integral liefert nur die Änderung. Für den Bestand brauchst du auch den Anfangswert.',
      'La integral solo da el cambio. Para la cantidad necesitas también el valor inicial.',
      'The integral only gives the change. For the amount you also need the initial value.')] },
    { titel: t('Größte Rate und größter Bestand', 'Tasa máxima y cantidad máxima', 'Greatest rate and greatest amount'), text: [t(
      'Wenn die Rate am größten ist, wächst der Bestand am schnellsten. Solange die Rate danach noch positiv ist, nimmt er weiter zu.',
      'Cuando la tasa es máxima, la cantidad crece más rápido. Mientras la tasa siga siendo positiva, sigue aumentando.',
      'When the rate is greatest, the amount grows fastest. As long as the rate stays positive, it keeps growing.')] },
    { titel: t('Mittelwert aus zwei Werten', 'Media de dos valores', 'Averaging two values'), text: [t(
      'Anfang und Ende zu mitteln stimmt sicher nur bei Geraden. Sonst brauchst du das Integral.',
      'Promediar el inicio y el final solo es seguro con rectas. En los demás casos necesitas la integral.',
      'Averaging start and end is only sure to work for straight lines. Otherwise you need the integral.')] },
  ],
  aufgaben: [
    {
      id: 'bambus', niveau: 1, punkte: 3, rechner: false,
      titel: t('Der Bambus wächst', 'El bambú crece', 'The bamboo grows'),
      aufgabe: [t(r`Ein Bambus wächst am Tag $t$ mit der Rate $w(t)=6+0.4t$ in Zentimetern pro Tag.`, r`Un bambú crece en el día $t$ con la tasa $w(t)=6+0.4t$, en centímetros por día.`, r`On day $t$ a bamboo plant grows at the rate $w(t)=6+0.4t$ in centimetres per day.`)],
      felder: [
        wahl(t(r`Was gibt $\int_0^{10}w(t)\,dt$ an?`, r`¿Qué indica $\int_0^{10}w(t)\,dt$?`, r`What does $\int_0^{10}w(t)\,dt$ tell you?`), [
          t(r`wie schnell er am Tag $10$ wächst`, r`con qué rapidez crece el día $10$`, r`how fast it grows on day $10$`),
          t(r`um wie viele Zentimeter er in den ersten $10$ Tagen wächst`, r`cuántos centímetros crece en los primeros $10$ días`, r`by how many centimetres it grows in the first $10$ days`),
          t(r`wie hoch er nach $10$ Tagen ist`, r`qué altura tiene después de $10$ días`, r`how tall it is after $10$ days`),
        ], 1, 'begriff', { warum: [t(r`Das ist $w(10)$.`, r`Eso es $w(10)$.`, r`That is $w(10)$.`), null, t('Dazu müsstest du wissen, wie hoch er am Anfang war.', 'Para eso tendrías que saber qué altura tenía al principio.', 'For that you would have to know how tall it was at the start.')] }),
        zahl(t('Wert dieses Integrals', 'Valor de esa integral', 'Value of this integral'), 80, (m) => m.integral((x) => 6 + 0.4 * x, 0, 10), { fallen: [
          [10, t('Das ist die Rate am letzten Tag.', 'Esa es la tasa del último día.', 'That is the rate on the last day.'), () => 6 + 0.4 * 10],
          [100, t('So schnell wächst er erst am Ende, nicht die ganze Zeit.', 'Solo crece así de rápido al final, no todo el tiempo.', 'It only grows that fast at the end, not all the time.'), () => (6 + 0.4 * 10) * 10],
          [60, t('Die Rate bleibt nicht gleich. Sie nimmt zu.', 'La tasa no es constante. Va aumentando.', 'The rate does not stay the same. It increases.'), () => 6 * 10]] }),
      ],
      tipp: t('Achte auf die Einheiten: Zentimeter pro Tag, multipliziert mit Tagen.', 'Fíjate en las unidades: centímetros por día multiplicados por días.', 'Look at the units: centimetres per day, multiplied by days.'),
      schritte: [
        s(t('Bedeutung', 'Significado', 'Meaning'), t(r`Rate mal Zeit gibt eine Länge. Das Integral addiert das Wachstum aller $10$ Tage. Die Höhe am Anfang steckt nicht darin.`, r`Tasa por tiempo da una longitud. La integral suma el crecimiento de los $10$ días. La altura inicial no está incluida.`, r`Rate times time gives a length. The integral adds up the growth of all $10$ days. The height at the start is not included.`)),
        s(t('Berechnen', 'Calcular', 'Evaluate'), r`$$\begin{aligned}&\int_0^{10}(6+0.4t)\,dt\\&=\Big[6t+0.2t^2\Big]_0^{10}\\&=60+20=80\end{aligned}$$`, t(r`Er wächst um $80$ Zentimeter.`, r`Crece $80$ centímetros.`, r`It grows by $80$ centimetres.`)),
      ],
    },
    {
      id: 'ruderboot', niveau: 1, punkte: 3, rechner: false,
      titel: t('Von Ufer zu Ufer', 'De orilla a orilla', 'From bank to bank'),
      aufgabe: [t(r`Ein Ruderboot überquert in $20$ Sekunden auf dem kürzesten Weg einen Kanal. Seine Geschwindigkeit in Metern pro Sekunde ist $v(t)=0.6t-0.03t^2$ für $0\le t\le20$.`, r`Un bote de remos cruza un canal en $20$ segundos por el camino más corto. Su velocidad en metros por segundo es $v(t)=0.6t-0.03t^2$ para $0\le t\le20$.`, r`A rowing boat crosses a canal by the shortest route in $20$ seconds. Its velocity in metres per second is $v(t)=0.6t-0.03t^2$ for $0\le t\le20$.`)],
      felder: [
        zahl(t('Wie breit ist der Kanal (in Metern)?', '¿Qué ancho tiene el canal (en metros)?', 'How wide is the canal (in metres)?'), 40, (m) => m.integral(boot, 0, 20), { fallen: [[60, t(r`So weit käme es, wenn es immer mit der höchsten Geschwindigkeit führe.`, r`Hasta ahí llegaría si fuera siempre a la velocidad máxima.`, r`It would get that far if it always travelled at top speed.`), (m) => 20 * m.gipfel(boot, 0, 20)]] }),
        zahl(t('Ein zweites Boot fährt gleichmäßig. Es legt zur selben Zeit ab und kommt zur selben Zeit an. Wie schnell ist es (in Metern pro Sekunde)?', 'Un segundo bote va siempre a la misma velocidad. Sale y llega al mismo tiempo. ¿A qué velocidad va (en metros por segundo)?', 'A second boat travels at constant speed. It leaves and arrives at the same times. How fast is it (in metres per second)?'), 2, (m) => m.integral(boot, 0, 20) / 20, { fallen: [
          [3, t('Das ist die höchste Geschwindigkeit.', 'Esa es la velocidad máxima.', 'That is the greatest velocity.'), (m) => m.gipfel(boot, 0, 20)],
          [0, t('Anfang und Ende zu mitteln reicht nicht. Dazwischen fährt das Boot.', 'No basta con promediar el inicio y el final. Mientras tanto, el bote se mueve.', 'Averaging start and end is not enough. The boat moves in between.'), () => (boot(0) + boot(20)) / 2]] }),
      ],
      tipp: t('Die Geschwindigkeit ist die Rate, mit der der Weg wächst.', 'La velocidad es la tasa con la que crece la distancia.', 'Velocity is the rate at which distance grows.'),
      schritte: [
        s(t('Weg', 'Distancia', 'Distance'), r`$$\begin{aligned}&\int_0^{20}(0.6t-0.03t^2)\,dt\\&=\Big[0.3t^2-0.01t^3\Big]_0^{20}\\&=120-80=40\end{aligned}$$`),
        s(t('Mittelwert', 'Valor medio', 'Mean value'), t(r`Das zweite Boot fährt mit der mittleren Geschwindigkeit. Teile durch die $20$ Sekunden:`, r`El segundo bote va a la velocidad media. Divide entre los $20$ segundos:`, r`The second boat travels at the mean velocity. Divide by the $20$ seconds:`), r`$$\frac{40}{20}=2$$`,
          { plot: { x: [0, 20], y: [0, 4], sx: 5, breit: true, achsen: ['t', 'v'], flaechen: [{ f: boot, von: 0, bis: 20 }], kurven: [{ f: boot }, { f: () => 2, stil: 'sek' }] }, alt: t('Parabelbogen von t = 0 bis t = 20 mit der höchsten Stelle 3; die Fläche darunter ist gefärbt, eine waagerechte Gerade zeigt den Mittelwert 2', 'Arco de parábola de t = 0 a t = 20 con altura máxima 3; el área debajo está coloreada y una recta horizontal muestra el valor medio 2', 'Parabolic arc from t = 0 to t = 20 with greatest height 3; the area below is shaded and a horizontal line shows the mean value 2') },
          t(r`Das Rechteck mit der Höhe $2$ ist genauso groß wie die gefärbte Fläche.`, r`El rectángulo de altura $2$ tiene la misma área que la región coloreada.`, r`The rectangle of height $2$ has the same area as the shaded region.`)),
      ],
    },
    {
      id: 'bussard', niveau: 2, punkte: 5, rechner: false,
      titel: t('Der Bussard kreist', 'El vuelo del águila', 'The circling buzzard'),
      aufgabe: [t(r`Ein Bussard kreist $120$ m über dem Boden. Ab jetzt ändert sich seine Höhe mit der Rate $v(t)=30-5t$ in Metern pro Minute, $0\le t\le10$.`, r`Un águila vuela en círculos a $120$ m del suelo. Desde ahora su altura cambia con la tasa $v(t)=30-5t$ en metros por minuto, $0\le t\le10$.`, r`A buzzard is circling $120$ m above the ground. From now on its height changes at the rate $v(t)=30-5t$ in metres per minute, $0\le t\le10$.`)],
      felder: [
        zahl(t('Höhe am Ende (in Metern)', 'Altura al final (en metros)', 'Height at the end (in metres)'), 170, (m) => 120 + m.integral(vogel, 0, 10), { fallen: [[50, t('Das ist nur die Änderung. Wie hoch war er am Anfang?', 'Eso es solo el cambio. ¿A qué altura volaba al principio?', 'That is only the change. How high was it at the start?'), (m) => m.integral(vogel, 0, 10)]] }),
        zahl(t('Größte Höhe (in Metern)', 'Altura máxima (en metros)', 'Greatest height (in metres)'), 210, (m) => 120 + m.gipfel((x) => m.integral(vogel, 0, x), 0, 10), { fallen: [[90, t('So viel ist er gestiegen. Der Anfang fehlt noch.', 'Eso es lo que subió. Falta sumar el inicio.', 'That is how far it rose. The start is still missing.'), (m) => m.integral(vogel, 0, 6)]] }),
        zahl(t('Wie viele Höhenmeter legt er insgesamt zurück, aufwärts und abwärts zusammen?', '¿Cuántos metros de altura recorre en total, sumando subida y bajada?', 'How many metres does it travel vertically in total, up and down together?'), 130, (m) => m.flaeche(vogel, 0, 10), { fallen: [[50, t('Hier heben sich Steigen und Sinken teilweise auf. Rechne beide Teile einzeln.', 'Así la subida y la bajada se compensan en parte. Calcula cada tramo por separado.', 'Here rising and sinking partly cancel out. Work out both parts separately.'), (m) => m.integral(vogel, 0, 10)]] }),
      ],
      tipp: t('Wann wechselt die Rate das Vorzeichen? Teile die Zeit dort auf.', '¿Cuándo cambia de signo la tasa? Divide ahí el tiempo.', 'When does the rate change sign? Split the time there.'),
      schritte: [
        s(t('Umkehrpunkt', 'Punto de cambio', 'Turning point'), r`$$30-5t=0\RA t=6$$`, t(r`Bis $t=6$ steigt der Bussard, danach sinkt er.`, r`Hasta $t=6$ el águila sube; después baja.`, r`Until $t=6$ the buzzard rises, then it sinks.`)),
        s(t('Beide Teile', 'Los dos tramos', 'Both parts'), r`$$\int_0^6(30-5t)\,dt=90$$`, r`$$\int_6^{10}(30-5t)\,dt=-40$$`),
        s(t('Höhen', 'Alturas', 'Heights'), t('Am höchsten Punkt:', 'En el punto más alto:', 'At the highest point:'), r`$$120+90=210$$`, t('Am Ende:', 'Al final:', 'At the end:'), r`$$210-40=170$$`),
        s(t('Weg nach oben und unten', 'Recorrido de subida y bajada', 'Distance up and down'), r`$$90+40=130$$`),
      ],
    },
    {
      id: 'fahrradreifen', niveau: 2, punkte: 5, rechner: true,
      titel: t('Das Loch im Reifen', 'El pinchazo', 'The puncture'),
      aufgabe: [t(r`Ein Fahrradreifen enthält $9$ Liter Luft. Durch ein Loch entweicht Luft, aber Dichtmilch schließt es nach und nach. Die Verlustrate ist $a(t)=1.2e^{-0.4t}$ in Litern pro Minute, $t$ in Minuten. Runde auf zwei Nachkommastellen.`, r`Una rueda de bicicleta contiene $9$ litros de aire. Por un agujero se escapa aire, pero un líquido sellante lo va cerrando. La tasa de pérdida es $a(t)=1.2e^{-0.4t}$ en litros por minuto, con $t$ en minutos. Redondea a dos decimales.`, r`A bicycle tyre contains $9$ litres of air. Air escapes through a hole, but sealant gradually closes it. The rate of loss is $a(t)=1.2e^{-0.4t}$ in litres per minute, $t$ in minutes. Round to two decimal places.`)],
      felder: [
        zahl(t(r`Wie viele Liter sind nach $5$ Minuten noch im Reifen?`, r`¿Cuántos litros quedan en la rueda después de $5$ minutos?`, r`How many litres are left in the tyre after $5$ minutes?`), 6.41, (m) => 9 - m.integral(luft, 0, 5), { tol: 0.006, fallen: [
          [2.59, t('So viel ist entwichen. Gefragt ist, was übrig bleibt.', 'Eso es lo que se escapó. Se pregunta lo que queda.', 'That is how much has escaped. The question is what is left.'), (m) => m.integral(luft, 0, 5)],
          [0.16, t('Das ist die Verlustrate in diesem Moment.', 'Esa es la tasa de pérdida en ese momento.', 'That is the rate of loss at that moment.'), () => luft(5)]] }),
        zahl(t('Welcher Luftmenge nähert sich der Reifen auf lange Sicht (in Litern)?', '¿A qué cantidad de aire se acerca la rueda a largo plazo (en litros)?', 'Which amount of air does the tyre approach in the long run (in litres)?'), 6, (m) => 9 - m.integral(luft, 0, 60), { tol: 0.001, fallen: [[3, t('So viel geht insgesamt verloren.', 'Eso es lo que se pierde en total.', 'That is how much is lost in total.'), (m) => m.integral(luft, 0, 60)]] }),
        zahl(t(r`Nach wie vielen Minuten sind $1.5$ Liter entwichen?`, r`¿Después de cuántos minutos se escaparon $1.5$ litros?`, r`After how many minutes have $1.5$ litres escaped?`), 1.73, (m) => m.nullstellen((b) => m.integral(luft, 0, b) - 1.5, 0.1, 4)[0], { tol: 0.006, fallen: [[1.25, t(r`Die Rate bleibt nicht bei $1.2$. Sie nimmt ab.`, r`La tasa no se queda en $1.2$. Va disminuyendo.`, r`The rate does not stay at $1.2$. It decreases.`), () => 1.5 / 1.2]] }),
      ],
      tipp: t(r`Stelle zuerst eine Formel für den Verlust bis zum Zeitpunkt $b$ auf. Beim Integrieren teilst du durch $-0.4$.`, r`Escribe primero una fórmula para la pérdida hasta el instante $b$. Al integrar se divide entre $-0.4$.`, r`First find a formula for the loss up to time $b$. When integrating you divide by $-0.4$.`),
      schritte: [
        s(t('Verlust bis zur Zeit b', 'Pérdida hasta el instante b', 'Loss up to time b'), r`$$\begin{aligned}&\int_0^b1.2e^{-0.4t}\,dt\\&=\Big[-3e^{-0.4t}\Big]_0^b\\&=3-3e^{-0.4b}\end{aligned}$$`),
        s(t(r`Nach $5$ Minuten`, r`Después de $5$ minutos`, r`After $5$ minutes`), r`$$3-3e^{-2}\approx2.59$$`, r`$$9-2.59=6.41$$`),
        s(t('Auf lange Sicht', 'A largo plazo', 'In the long run'), t(r`$e^{-0.4b}$ geht gegen $0$. Es entweichen also höchstens $3$ Liter, und $9-3=6$ Liter bleiben.`, r`$e^{-0.4b}$ tiende a $0$. Se escapan, por tanto, $3$ litros como mucho, y quedan $9-3=6$ litros.`, r`$e^{-0.4b}$ tends to $0$. So at most $3$ litres escape, and $9-3=6$ litres remain.`)),
        s(t('Zeitpunkt', 'Instante', 'Time'), r`$$3-3e^{-0.4b}=1.5$$`, r`$$e^{-0.4b}=0.5$$`, r`$$b=\frac{\ln0.5}{-0.4}\approx1.73$$`),
      ],
    },
    {
      id: 'flohmarkt', niveau: 3, punkte: 6, rechner: true,
      titel: t('Parken beim Flohmarkt', 'Estacionar en el mercado de pulgas', 'Parking at the flea market'),
      aufgabe: [
        t(r`Als der Flohmarkt öffnet, stehen $40$ Autos auf dem Parkplatz. Danach fahren Autos mit der Rate $z(t)=90t-15t^2$ hinein und mit der Rate $a(t)=30t$ hinaus, beides in Autos pro Stunde, $0\le t\le6$.`, r`Cuando abre el mercado de pulgas hay $40$ autos en el estacionamiento. Después entran autos con la tasa $z(t)=90t-15t^2$ y salen con la tasa $a(t)=30t$, ambas en autos por hora, $0\le t\le6$.`, r`When the flea market opens, $40$ cars are in the car park. After that, cars arrive at the rate $z(t)=90t-15t^2$ and leave at the rate $a(t)=30t$, both in cars per hour, $0\le t\le6$.`),
        { plot: { x: [0, 6], y: [0, 180], sy: 30, breit: true, achsen: ['t', ''], flaechen: [{ f: ein, g: aus, von: 0, bis: 4 }, { f: aus, g: ein, von: 4, bis: 6, stil: 'sek' }], kurven: [{ f: ein, n: 'z', nx: 2.9, ny: -9 }, { f: aus, stil: 'sek', n: 'a', nx: 5, ny: 14 }] }, alt: t('Parabelbogen z und Gerade a durch den Ursprung; sie schneiden sich bei t = 4. Die Fläche dazwischen ist links und rechts davon verschieden gefärbt.', 'Arco de parábola z y recta a que pasa por el origen; se cortan en t = 4. El área entre ambas tiene colores distintos a izquierda y derecha.', 'Parabolic arc z and line a through the origin; they cross at t = 4. The area between them is shaded differently on the left and on the right.') },
      ],
      felder: [
        zahl(t(r`Die meisten Autos stehen dort bei $t=$`, r`El mayor número de autos se alcanza en $t=$`, r`The number of cars is greatest at $t=$`), 4, (m) => m.maxStelle((x) => 40 + 30 * x * x - 5 * x ** 3, 0, 6), { fallen: [[3, t('Dann kommen die meisten pro Stunde an. Es fahren aber immer noch mehr hinein als hinaus.', 'Entonces llegan más por hora que nunca. Pero siguen entrando más de los que salen.', 'That is when most arrive per hour. But there are still more arriving than leaving.'), (m) => m.maxStelle(ein, 0, 6)]] }),
        zahl(t('Anzahl der Autos zu diesem Zeitpunkt', 'Número de autos en ese momento', 'Number of cars at that time'), 200, (m) => 40 + m.integral(autos, 0, 4), { fallen: [
          [160, t(r`Am Anfang standen schon $40$ Autos dort.`, r`Al principio ya había $40$ autos.`, r`There were already $40$ cars at the start.`), (m) => m.integral(autos, 0, 4)],
          [440, t('Du hast nur die Ankommenden gezählt.', 'Solo contaste los que llegan.', 'You only counted the arrivals.'), (m) => 40 + m.integral(ein, 0, 4)]] }),
        zahl(t(r`Wie viele Autos stehen in den $6$ Stunden im Mittel dort?`, r`¿Cuántos autos hay en promedio durante las $6$ horas?`, r`How many cars are there on average during the $6$ hours?`), 130, (m) => m.integral((x) => 40 + 30 * x * x - 5 * x ** 3, 0, 6) / 6, { fallen: [
          [120, t('Der Mittelwert ist nicht die Mitte zwischen dem kleinsten und dem größten Wert.', 'El valor medio no es el punto medio entre el menor y el mayor valor.', 'The mean value is not halfway between the smallest and the greatest value.'), () => (40 + 200) / 2],
          [90, t('Der Anfangsbestand fehlt.', 'Falta la cantidad inicial.', 'The initial number is missing.'), (m) => m.integral((x) => 30 * x * x - 5 * x ** 3, 0, 6) / 6]] }),
      ],
      tipp: t(r`Bilde zuerst $z(t)-a(t)$. Für die letzte Frage brauchst du eine Formel für die Anzahl $B(t)$ und deren Mittelwert.`, r`Calcula primero $z(t)-a(t)$. Para la última pregunta necesitas una fórmula para el número $B(t)$ y su valor medio.`, r`First work out $z(t)-a(t)$. For the last question you need a formula for the number $B(t)$ and its mean value.`),
      schritte: [
        s(t('Zufahrt minus Abfahrt', 'Entradas menos salidas', 'Arrivals minus departures'), r`$$z(t)-a(t)=60t-15t^2$$`, r`$$60t-15t^2=15t\mul(4-t)$$`, t(r`Bis $t=4$ ist das positiv, danach negativ. Bei $t=4$ ist der Platz also am vollsten.`, r`Hasta $t=4$ es positivo; después, negativo. Por eso en $t=4$ es cuando más autos hay.`, r`Up to $t=4$ this is positive, afterwards negative. So the car park is fullest at $t=4$.`)),
        s(t('Anzahl der Autos', 'Número de autos', 'Number of cars'), r`$$B(t)=40+30t^2-5t^3$$`, r`$$B(4)=40+480-320=200$$`, t(r`An den Rändern sind es weniger: $B(0)=40$ und $B(6)=40$.`, r`En los extremos hay menos: $B(0)=40$ y $B(6)=40$.`, r`At the ends there are fewer: $B(0)=40$ and $B(6)=40$.`)),
        s(t('Mittelwert', 'Valor medio', 'Mean value'), r`$$\begin{aligned}&\int_0^6(40+30t^2-5t^3)\,dt\\&=\Big[40t+10t^3-1.25t^4\Big]_0^6\\&=240+2160-1620=780\end{aligned}$$`, t(r`Geteilt durch die $6$ Stunden:`, r`Dividido entre las $6$ horas:`, r`Divided by the $6$ hours:`), r`$$\frac{780}{6}=130$$`),
      ],
    },
  ],
};
