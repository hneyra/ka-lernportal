import { t, r, s, zahl, rechenstrich } from '../../../helfer.mjs';

const alle = (a, b, p) => Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(p);
/** Der unabhängige Rechenweg: minus als Suche nach der Zahl, die mit b zusammen a ergibt */
const minus = (a, b) => alle(0, 1000, (x) => x + b === a)[0];
const plus = (a, b) => alle(0, 1000, (x) => x - b === a)[0];

export default {
  id: 'plus-und-minus-in-schritten', reihe: 30, bereich: 'plus-minus', farbe: 'gruen', vorher: ['klasse-2/plus-ueber-den-zehner', 'zahlen-bis-1000'],
  slug: t('plus-und-minus-in-schritten', 'sumar-y-restar-en-pasos', 'adding-and-subtracting-in-steps'),
  titel: t('Plus und Minus in Schritten', 'Sumar y restar en pasos', 'Adding and subtracting in steps'),
  kurz: t(
    'Große Zahlen zerlegen, am Rechenstrich springen und mit runden Zahlen geschickt rechnen.',
    'Descomponer números grandes, saltar en la línea de cálculo y usar números redondos.',
    'Splitting up large numbers, jumping along an empty number line and using round numbers.',
  ),
  suche: t(
    'plus minus addieren subtrahieren halbschriftlich schrittweise zerlegen Rechenstrich ergänzen Zahlenmauer geschickt rechnen Umkehraufgabe',
    'sumar restar en pasos descomponer línea de cálculo completar muro de números cálculo mental operación inversa',
    'add subtract plus minus in steps partition jump empty number line count up number wall mental strategies inverse',
  ),
  merke: [
    { titel: t('Plus: in Sprüngen nach vorn', 'Suma: a saltos hacia delante', 'Plus: jumping forwards'), text: [
      t(r`Zerlege die zweite Zahl: $256$ sind $200$, $50$ und $6$. Zähle die Teile nacheinander dazu.`, r`Descompón el segundo número: $256$ son $200$, $50$ y $6$. Suma las partes una tras otra.`, r`Split up the second number: $256$ is $200$, $50$ and $6$. Add the parts one after the other.`),
      { figur: rechenstrich(437, [200, 50, 6]), alt: t('Rechenstrich: von 437 plus 200 bis 637, plus 50 bis 687, plus 6 bis 693.', 'Línea de cálculo: de 437 más 200 a 637, más 50 a 687, más 6 a 693.', 'Empty number line: from 437 plus 200 to 637, plus 50 to 687, plus 6 to 693.') },
      r`$$437+256=693$$`,
    ] },
    { titel: t('Minus: in Sprüngen zurück', 'Resta: a saltos hacia atrás', 'Minus: jumping back'), text: [
      t(r`$345$ sind $300$, $40$ und $5$. Zieh die Teile nacheinander ab.`, r`$345$ son $300$, $40$ y $5$. Resta las partes una tras otra.`, r`$345$ is $300$, $40$ and $5$. Take the parts away one after the other.`),
      { figur: rechenstrich(768, [-300, -40, -5]), alt: t('Rechenstrich: von 768 zurück, minus 300 bis 468, minus 40 bis 428, minus 5 bis 423.', 'Línea de cálculo: desde 768 hacia atrás, menos 300 a 468, menos 40 a 428, menos 5 a 423.', 'Empty number line: back from 768, minus 300 to 468, minus 40 to 428, minus 5 to 423.') },
      r`$$768-345=423$$`,
    ] },
    { titel: t('Der Trick mit runden Zahlen', 'El truco de los números redondos', 'The trick with round numbers'), text: [
      t(r`$199$ ist fast $200$. Rechne erst mit $200$. Dann hast du $1$ zu viel dazugezählt:`, r`$199$ es casi $200$. Calcula primero con $200$. Entonces sumaste $1$ de más:`, r`$199$ is almost $200$. Work with $200$ first. Then you have added $1$ too many:`),
      r`$$365+200=565$$`, r`$$565-1=564$$`,
      t(r`Bei minus ist es andersherum. Mit $200$ nimmst du $1$ zu viel weg. Gib es zurück:`, r`En la resta es al revés. Con $200$ quitas $1$ de más. Devuélvelo:`, r`With minus it is the other way round. With $200$ you take away $1$ too many. Give it back:`),
      r`$$540-200=340$$`, r`$$340+1=341$$`,
    ] },
    { titel: t('Kleiner Unterschied? Ergänzen!', '¿Poca diferencia? ¡Completa!', 'Small difference? Count up!'), text: [
      t(r`Bei $503-496$ liegen die Zahlen nah zusammen. Zähle von $496$ hoch bis $503$: erst $4$, dann $3$.`, r`En $503-496$ los números están cerca. Cuenta desde $496$ hasta $503$: primero $4$, después $3$.`, r`In $503-496$ the numbers are close together. Count up from $496$ to $503$: first $4$, then $3$.`),
      { figur: rechenstrich(496, [4, 3]), alt: t('Rechenstrich: von 496 plus 4 bis 500, plus 3 bis 503.', 'Línea de cálculo: de 496 más 4 a 500, más 3 a 503.', 'Empty number line: from 496 plus 4 to 500, plus 3 to 503.') },
      r`$$503-496=7$$`,
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Amira hüpft auf dem Trampolin. Am Vormittag schafft sie $268$ Sprünge. Am Nachmittag schafft sie $125$ Sprünge. Wie viele sind das zusammen?`, r`Amira salta en el trampolín. Por la mañana hace $268$ saltos. Por la tarde hace $125$ saltos. ¿Cuántos son en total?`, r`Amira is bouncing on the trampoline. In the morning she does $268$ bounces. In the afternoon she does $125$ bounces. How many is that altogether?`)],
    schritte: [
      s(t('Hunderter dazu', 'Sumar las centenas', 'Add the hundreds'), r`$$268+100=368$$`),
      s(t('Zehner dazu', 'Sumar las decenas', 'Add the tens'), r`$$368+20=388$$`),
      s(t('Einer dazu', 'Sumar las unidades', 'Add the ones'), r`$$388+5=393$$`),
    ],
    antwort: t(r`Amira schafft zusammen $393$ Sprünge.`, r`Amira hace $393$ saltos en total.`, r`Amira does $393$ bounces altogether.`),
  },
  fehler: [
    { titel: t('Ein Teil vergessen', 'Olvidar una parte', 'Forgetting a part'), text: [t(r`Bei $524+143$ musst du $100$, $40$ **und** $3$ dazuzählen. $664$ ist noch nicht fertig. Richtig ist $667$.`, r`En $524+143$ tienes que sumar $100$, $40$ **y** $3$. $664$ todavía no está completo. Lo correcto es $667$.`, r`In $524+143$ you have to add $100$, $40$ **and** $3$. $664$ is not finished yet. The correct answer is $667$.`)] },
    { titel: t('Beim Trick falsch herum', 'El truco al revés', 'The trick the wrong way round'), text: [t(r`Bei $650-298$ nimmst du mit $300$ zu viel weg. Du musst $2$ zurückgeben. Es ist $352$, nicht $348$.`, r`En $650-298$, con $300$ quitas de más. Tienes que devolver $2$. Es $352$, no $348$.`, r`In $650-298$ you take away too many with $300$. You have to give $2$ back. It is $352$, not $348$.`)] },
    { titel: t('Zehner und Einer verwechselt', 'Confundir decenas y unidades', 'Mixing up tens and ones'), text: [t(r`$430+50$ ist $480$, nicht $435$. Die $5$ steht hier für $5$ Zehner.`, r`$430+50$ es $480$, no $435$. Aquí el $5$ son $5$ decenas.`, r`$430+50$ is $480$, not $435$. Here the $5$ means $5$ tens.`)] },
  ],
  aufgaben: [
    { id: 'drei-spruenge', niveau: 1, punkte: 3, rechner: false,
      titel: t('Drei Sprünge nach vorn', 'Tres saltos hacia delante', 'Three jumps forwards'),
      aufgabe: [t(r`So rechnest du $413+352$. Welche Zahlen gehören an die Stellen A, B und C?`, r`Así calculas $413+352$. ¿Qué números van en A, B y C?`, r`This is how you work out $413+352$. Which numbers go at A, B and C?`), { figur: rechenstrich(413, [300, 50, 2], { zahlen: { 1: 'A', 2: 'B', 3: 'C' } }), alt: t('Rechenstrich: von 413 plus 300 bis A, plus 50 bis B, plus 2 bis C.', 'Línea de cálculo: de 413 más 300 a A, más 50 a B, más 2 a C.', 'Empty number line: from 413 plus 300 to A, plus 50 to B, plus 2 to C.') }],
      felder: [
        zahl(t('Zahl A', 'Número A', 'Number A'), 713, () => plus(413, 300), { fallen: [[443, t(r`Das ist $30$ mehr. Es sollen $300$ mehr sein.`, r`Eso es $30$ más. Tienen que ser $300$ más.`, r`That is $30$ more. It should be $300$ more.`), () => 413 + 30]] }),
        zahl(t('Zahl B', 'Número B', 'Number B'), 763, () => plus(713, 50), { fallen: [[718, t(r`Das ist nur $5$ mehr als A.`, r`Eso es solo $5$ más que A.`, r`That is only $5$ more than A.`), () => 713 + 5], [463, t('Spring von A aus weiter, nicht wieder vom Start.', 'Sigue desde A, no otra vez desde el inicio.', 'Jump on from A, not from the start again.'), () => 413 + 50]] }),
        zahl(t('Zahl C', 'Número C', 'Number C'), 765, () => plus(413, 352), { fallen: [[783, t(r`Das ist $20$ mehr als B. Es kommen nur $2$ dazu.`, r`Eso es $20$ más que B. Solo se suman $2$.`, r`That is $20$ more than B. Only $2$ are added.`), () => 763 + 20]] }),
      ],
      tipp: t(r`Bei $+300$ ändert sich nur die Ziffer der Hunderter.`, r`Con $+300$ solo cambia la cifra de las centenas.`, r`With $+300$ only the hundreds digit changes.`),
      schritte: [
        s(t('Bis A', 'Hasta A', 'To A'), r`$$413+300=713$$`),
        s(t('Bis B', 'Hasta B', 'To B'), r`$$713+50=763$$`),
        s(t('Bis C', 'Hasta C', 'To C'), r`$$763+2=765$$`, t('C ist das Ergebnis:', 'C es el resultado:', 'C is the result:'), r`$$413+352=765$$`),
      ] },
    { id: 'ueber-den-hunderter', niveau: 1, punkte: 3, rechner: false,
      titel: t('Über den Hunderter', 'Pasar la centena', 'Crossing the hundred'),
      aufgabe: [t('Mach an der Hunderterzahl eine kleine Pause. Rechne dann weiter.', 'Haz una pequeña pausa en la centena. Después sigue.', 'Take a short break at the hundred. Then carry on.')],
      felder: [
        zahl(r`$370+60=$`, 430, () => plus(370, 60), { fallen: [[330, t('Du bist über den Hunderter gesprungen. Es sind mehr als 400.', 'Pasaste a otra centena. Son más de 400.', 'You crossed the hundred. It is more than 400.'), () => 300 + (70 + 60) % 100], [376, t('Das sind nur 6 mehr.', 'Eso es solo 6 más.', 'That is only 6 more.'), () => 370 + 6]] }),
        zahl(r`$620-70=$`, 550, () => minus(620, 70), { fallen: [[650, t('Rechne erst 20 zurück bis 600. Dann noch 50 zurück.', 'Retrocede primero 20 hasta 600. Luego 50 más.', 'Go back 20 to 600 first. Then another 50 back.'), () => 600 + (70 - 20)], [690, t('Hier steht ein Minus.', 'Aquí hay un signo menos.', 'This is a minus.'), () => 620 + 70]] }),
        zahl(r`$704-9=$`, 695, () => minus(704, 9), { fallen: [[705, t('Rechne erst 4 zurück bis 700. Dann noch 5 zurück.', 'Retrocede primero 4 hasta 700. Luego 5 más.', 'Go back 4 to 700 first. Then another 5 back.'), () => 700 + (9 - 4)], [713, t('Hier steht ein Minus.', 'Aquí hay un signo menos.', 'This is a minus.'), () => 704 + 9], [614, t(r`Du hast $90$ abgezogen.`, r`Restaste $90$.`, r`You took away $90$.`), () => 704 - 90]] }),
      ],
      tipp: t(r`Zerlege die $60$: Erst $30$ bis zur $400$, dann der Rest.`, r`Descompón el $60$: primero $30$ hasta $400$, después el resto.`, r`Split the $60$: first $30$ up to $400$, then the rest.`),
      schritte: [
        s(t('Über die 400', 'Pasar el 400', 'Crossing 400'), r`$$370+30=400$$`, r`$$400+30=430$$`),
        s(t('Zurück über die 600', 'Volver a pasar el 600', 'Back across 600'), r`$$620-20=600$$`, r`$$600-50=550$$`),
        s(t('Zurück über die 700', 'Volver a pasar el 700', 'Back across 700'), r`$$704-4=700$$`, r`$$700-5=695$$`),
      ] },
    { id: 'fast-rund', niveau: 2, punkte: 4, rechner: false,
      titel: t('Fast rund', 'Casi redondo', 'Almost round'),
      aufgabe: [t('Benutze den Trick mit den runden Zahlen.', 'Usa el truco de los números redondos.', 'Use the trick with round numbers.')],
      felder: [
        zahl(r`$578+299=$`, 877, () => plus(578, 299), { fallen: [[879, t(r`Du hast mit $300$ gerechnet. Das war $1$ zu viel, also geh $1$ zurück.`, r`Calculaste con $300$. Era $1$ de más; entonces retrocede $1$.`, r`You used $300$. That was $1$ too many, so go back $1$.`), () => 578 + 300 + 1], [878, t(r`Das ist $578+300$. Es fehlt noch ein Schritt.`, r`Eso es $578+300$. Falta un paso.`, r`That is $578+300$. One step is still missing.`), () => 578 + 300]] }),
        zahl(r`$823-398=$`, 425, () => minus(823, 398), { fallen: [[421, t(r`Du hast $400$ weggenommen. Das war zu viel. Gib $2$ zurück.`, r`Quitaste $400$. Era de más. Devuelve $2$.`, r`You took away $400$. That was too many. Give $2$ back.`), () => 823 - 400 - 2], [423, t(r`Das ist $823-400$. Es fehlt noch ein Schritt.`, r`Eso es $823-400$. Falta un paso.`, r`That is $823-400$. One step is still missing.`), () => 823 - 400]] }),
        zahl(r`$305-297=$`, 8, () => minus(305, 297), { fallen: [[12, t(r`Zähle von $297$ hoch: erst bis $300$, dann bis $305$.`, r`Cuenta desde $297$: primero hasta $300$, después hasta $305$.`, r`Count up from $297$: first to $300$, then to $305$.`)], [108, t(r`Die Zahlen liegen viel näher zusammen.`, r`Los números están mucho más cerca.`, r`The numbers are much closer together.`)], [192, t(r`Hier wurde bei jeder Stelle die kleinere Ziffer abgezogen. Zähle lieber hoch.`, r`Aquí se restó en cada lugar la cifra menor. Mejor cuenta hacia arriba.`, r`Here the smaller digit was taken away in each place. It is better to count up.`), () => (3 - 2) * 100 + 9 * 10 + (7 - 5)]] }),
      ],
      tipp: t(r`$299$ ist fast $300$. $398$ ist fast $400$. Bei der letzten Aufgabe zählst du einfach hoch.`, r`$299$ es casi $300$. $398$ es casi $400$. En la última cuenta solo cuentas hacia arriba.`, r`$299$ is almost $300$. $398$ is almost $400$. For the last one you just count up.`),
      schritte: [
        s(t('Mit 300 rechnen', 'Calcular con 300', 'Work with 300'), r`$$578+300=878$$`, r`$$878-1=877$$`),
        s(t('Mit 400 rechnen', 'Calcular con 400', 'Work with 400'), r`$$823-400=423$$`, r`$$423+2=425$$`),
        s(t('Hochzählen', 'Contar hacia arriba', 'Count up'), t(r`Von $297$ bis $300$ sind es $3$. Von $300$ bis $305$ sind es $5$.`, r`De $297$ a $300$ hay $3$. De $300$ a $305$ hay $5$.`, r`From $297$ to $300$ it is $3$. From $300$ to $305$ it is $5$.`), r`$$3+5=8$$`),
      ] },
    { id: 'mauer', niveau: 2, punkte: 4, rechner: false,
      titel: t('Eine Mauer mit Lücken', 'Un muro con huecos', 'A wall with gaps'),
      aufgabe: [t('So ist die Mauer gebaut: Zähle zwei Nachbarn zusammen. Das Ergebnis steht auf dem Stein direkt darüber.', 'Así está hecho el muro: suma dos ladrillos vecinos. El resultado va en el ladrillo que está justo encima.', 'This is how the wall is built: add two neighbouring bricks. The result goes on the brick right above them.'), { mauer: [95, 140, 70], luecken: [['A', 0, 0], ['B', 1, 1], ['C', 0, 2]] }],
      felder: [
        zahl(t('Stein A', 'Ladrillo A', 'Brick A'), 95, () => minus(235, 140), { fallen: [[375, t(r`A und $140$ ergeben zusammen $235$. Rechne also minus.`, r`A y $140$ suman $235$. Entonces resta.`, r`A and $140$ add up to $235$. So use minus.`), () => 235 + 140]] }),
        zahl(t('Stein B', 'Ladrillo B', 'Brick B'), 210, () => minus(445, 235), { fallen: [[680, t(r`B ist ein Teil von $445$. B muss kleiner sein.`, r`B es una parte de $445$. B tiene que ser menor.`, r`B is a part of $445$. B must be smaller.`), () => 445 + 235]] }),
        zahl(t('Stein C', 'Ladrillo C', 'Brick C'), 70, () => minus(210, 140), { fallen: [[350, t(r`$140$ und C ergeben zusammen B. Rechne also minus.`, r`$140$ y C suman B. Entonces resta.`, r`$140$ and C add up to B. So use minus.`), () => 210 + 140]] }),
        zahl(t(r`Aus der $140$ wird $150$. A und C bleiben gleich. Um wie viel wird der Stein ganz oben größer?`, r`El $140$ pasa a ser $150$. A y C quedan igual. ¿Cuánto aumenta el ladrillo de más arriba?`, r`The $140$ becomes $150$. A and C stay the same. By how much does the brick at the very top get larger?`), 20, () => (95 + 150) + (150 + 70) - 445, { fallen: [[10, t(r`Über der $140$ liegen zwei Steine. Beide werden größer.`, r`Encima del $140$ hay dos ladrillos. Los dos aumentan.`, r`There are two bricks above the $140$. Both get larger.`), () => 150 - 140], [465, t('So groß ist der Stein jetzt. Gefragt ist nur, wie viel dazukommt.', 'Ese es el nuevo ladrillo. Se pregunta solo cuánto aumenta.', 'That is the new brick. The question is only how much is added.'), () => (95 + 150) + (150 + 70)]] }),
      ],
      tipp: t(r`Fang bei A an. Wie viel fehlt von $140$ bis $235$?`, r`Empieza por A. ¿Cuánto falta de $140$ a $235$?`, r`Start with A. How much is missing from $140$ to $235$?`),
      schritte: [
        s(t('Stein A', 'Ladrillo A', 'Brick A'), t(r`Von $140$ bis $200$ fehlen $60$. Bis $235$ fehlen noch $35$.`, r`De $140$ a $200$ faltan $60$. Hasta $235$ faltan $35$ más.`, r`From $140$ to $200$ it is $60$. To $235$ it is another $35$.`), r`$$235-140=95$$`),
        s(t('Stein B', 'Ladrillo B', 'Brick B'), r`$$445-235=210$$`),
        s(t('Stein C', 'Ladrillo C', 'Brick C'), r`$$210-140=70$$`),
        s(t('Der Stein ganz oben', 'El ladrillo de más arriba', 'The brick at the top'), t(r`Beide Steine über der $140$ werden um $10$ größer:`, r`Los dos ladrillos encima del $140$ aumentan $10$:`, r`Both bricks above the $140$ get $10$ larger:`), r`$$10+10=20$$`),
      ] },
    { id: 'leuchtturm', niveau: 2, punkte: 4, rechner: false,
      titel: t('Auf den Leuchtturm', 'Subir al faro', 'Up the lighthouse'),
      aufgabe: [t(r`Ein Leuchtturm hat $354$ Stufen. Juri und Oma steigen hinauf. Nach $180$ Stufen machen sie eine Pause.`, r`Un faro tiene $354$ escalones. Juri y su abuela suben. Después de $180$ escalones hacen una pausa.`, r`A lighthouse has $354$ steps. Juri and Grandma are climbing it. After $180$ steps they take a break.`)],
      felder: [
        zahl(t('Wie viele Stufen fehlen noch bis ganz oben?', '¿Cuántos escalones faltan hasta arriba?', 'How many steps are left to the top?'), 174, () => minus(354, 180), { fallen: [[534, t('Es fehlen weniger Stufen, als der Turm hat. Rechne minus.', 'Faltan menos escalones de los que tiene el faro. Resta.', 'There are fewer steps left than the lighthouse has. Use minus.'), () => 354 + 180], [274, t(r`Prüfe mit plus: $180+274$ ist zu viel.`, r`Comprueba con una suma: $180+274$ es demasiado.`, r`Check with plus: $180+274$ is too much.`), () => 354 - 80]] }),
        zahl(t(r`Nach der Pause steigen sie noch $95$ Stufen. Auf welcher Stufe stehen sie jetzt?`, r`Después de la pausa suben $95$ escalones más. ¿En qué escalón están ahora?`, r`After the break they climb another $95$ steps. Which step are they on now?`), 275, () => plus(180, 95), { fallen: [[85, t('Sie steigen weiter nach oben. Rechne plus.', 'Siguen subiendo. Suma.', 'They keep climbing. Use plus.'), () => 180 - 95], [175, t(r`$80+95$ ist mehr als $100$. Der Hunderter fehlt.`, r`$80+95$ es más que $100$. Falta la centena.`, r`$80+95$ is more than $100$. The hundred is missing.`), () => 100 + (80 + 95) % 100]] }),
        zahl(t('Juri geht ganz nach oben und wieder ganz hinunter. Über wie viele Stufen geht er insgesamt?', 'Juri sube hasta arriba y vuelve a bajar hasta el suelo. ¿Cuántos escalones recorre en total?', 'Juri goes all the way up and all the way down again. How many steps is that altogether?'), 708, () => 354 * 2, { fallen: [[354, t('Das ist nur der Weg nach oben.', 'Eso es solo la subida.', 'That is only the way up.')], [608, t(r`$50+50$ gibt noch einen Hunderter.`, r`$50+50$ da una centena más.`, r`$50+50$ makes one more hundred.`), () => 600 + (54 + 54) % 100]] }),
      ],
      tipp: t(r`Zerlege $180$ in $100$ und $80$. Bei der letzten Frage hilft Verdoppeln.`, r`Descompón $180$ en $100$ y $80$. En la última pregunta ayuda duplicar.`, r`Split $180$ into $100$ and $80$. Doubling helps with the last question.`),
      schritte: [
        s(t('Was fehlt noch?', '¿Cuánto falta?', 'What is left?'), r`$$354-100=254$$`, r`$$254-80=174$$`),
        s(t('Nach der Pause', 'Después de la pausa', 'After the break'), r`$$180+95=275$$`),
        s(t('Hinauf und hinunter', 'Subir y bajar', 'Up and down'), r`$$354+354=708$$`),
      ] },
    { id: 'gleich-viel', niveau: 3, punkte: 5, rechner: false,
      titel: t('Auf beiden Seiten gleich viel', 'Lo mismo en los dos lados', 'The same on both sides'),
      aufgabe: [t('Links und rechts vom Gleichzeichen kommt das Gleiche heraus. Du musst nicht alles ausrechnen!', 'A la izquierda y a la derecha del signo igual sale lo mismo. ¡No tienes que calcularlo todo!', 'The left side and the right side of the equals sign give the same. You do not have to work everything out!')],
      felder: [
        zahl(t(r`$497+136=500+\square$. Welche Zahl gehört ins Kästchen?`, r`$497+136=500+\square$. ¿Qué número va en la casilla?`, r`$497+136=500+\square$. Which number goes in the box?`), 133, () => alle(0, 1000, (x) => 500 + x === 497 + 136)[0], { fallen: [[139, t(r`Links wird die erste Zahl um $3$ größer. Dann muss die zweite kleiner werden.`, r`El primer número aumenta $3$. Entonces el segundo tiene que disminuir.`, r`The first number gets $3$ larger. So the second one has to get smaller.`), () => 136 + 3], [633, t('Das ist das ganze Ergebnis. Gesucht ist nur die Zahl im Kästchen.', 'Ese es el resultado completo. Se pide solo el número de la casilla.', 'That is the whole result. You only need the number in the box.'), () => 497 + 136]] }),
        zahl(t(r`$604-297=\square-300$. Welche Zahl gehört ins Kästchen?`, r`$604-297=\square-300$. ¿Qué número va en la casilla?`, r`$604-297=\square-300$. Which number goes in the box?`), 607, () => alle(300, 1000, (x) => x - 300 === 604 - 297)[0], { fallen: [[601, t(r`Du nimmst rechts $3$ mehr weg. Also brauchst du am Anfang auch $3$ mehr.`, r`A la derecha quitas $3$ más. Entonces al principio también necesitas $3$ más.`, r`On the right you take away $3$ more. So you also need $3$ more at the start.`), () => 604 - 3], [307, t('Das ist das ganze Ergebnis. Gesucht ist nur die Zahl im Kästchen.', 'Ese es el resultado completo. Se pide solo el número de la casilla.', 'That is the whole result. You only need the number in the box.'), () => 604 - 297]] }),
        zahl(r`$604-297=$`, 307, () => minus(604, 297), { fallen: [[301, t(r`Rechne $607-300$, nicht $601-300$.`, r`Calcula $607-300$, no $601-300$.`, r`Work out $607-300$, not $601-300$.`), () => 601 - 300], [407, t(r`Prüfe mit plus: $297+407$ ist zu viel.`, r`Comprueba con una suma: $297+407$ es demasiado.`, r`Check with plus: $297+407$ is too much.`), () => 707 - 300]] }),
      ],
      tipp: t(r`Von $497$ bis $500$ sind es $3$. Wo kannst du diese $3$ wegnehmen?`, r`De $497$ a $500$ hay $3$. ¿De dónde puedes sacar ese $3$?`, r`From $497$ to $500$ it is $3$. Where can you take that $3$ from?`),
      schritte: [
        s(t('Bei plus verschieben', 'En la suma, pasar de un lado a otro', 'With plus, move some across'), t(r`Gib der $497$ drei dazu. Nimm sie bei der $136$ weg:`, r`Dale tres al $497$. Quítaselos al $136$:`, r`Give the $497$ three more. Take them from the $136$:`), r`$$497+136=500+133$$`),
        s(t('Bei minus beide größer machen', 'En la resta, aumentar los dos', 'With minus, make both larger'), t(r`Mach beide Zahlen um $3$ größer. Der Unterschied bleibt gleich:`, r`Aumenta $3$ los dos números. La diferencia queda igual:`, r`Make both numbers $3$ larger. The difference stays the same:`), r`$$604-297=607-300$$`),
        s(t('Leicht ausrechnen', 'Calcular fácil', 'Easy to work out'), r`$$607-300=307$$`),
      ] },
  ],
};
