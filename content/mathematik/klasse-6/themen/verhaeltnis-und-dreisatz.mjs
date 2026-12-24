import { t, r, s, zahl, wahl, streifen } from '../../../helfer.mjs';

const kasten = (x, y, b, h) => [[x, y], [x + b, y], [x + b, y + h], [x, y + h]];
const rand = (ecken, stil) => ecken.map((q, i) => ({ von: q, nach: ecken[(i + 1) % ecken.length], stil }));
/** Zimmerplan im Maßstab 1 : 50, Maße in cm auf dem Papier */
const BETT = kasten(0, 3, 2, 4), TISCH = kasten(6.2, 0, 2.8, 1.4);
const wagen = (n) => 100 + 30 * (n - 1);

export default {
  id: 'verhaeltnis-und-dreisatz', reihe: 140, bereich: 'groessen', farbe: 'rot', vorher: ['brueche-und-anteile', 'groessen-und-einheiten'],
  slug: t('verhaeltnis-und-dreisatz', 'razones-y-regla-de-tres', 'ratio-and-rule-of-three'),
  titel: t('Verhältnis und Dreisatz', 'Razones y regla de tres', 'Ratio and the rule of three'),
  kurz: t(
    'Mischungen im richtigen Verhältnis, Rechnen über die Eins, Fälle, in denen das nicht klappt, und Maßstab.',
    'Mezclas en la razón correcta, calcular pasando por uno, casos en que eso no funciona y escala.',
    'Mixing in the right ratio, working via one, cases where that does not work, and scale.',
  ),
  suche: t(
    'Verhältnis Mischung Dreisatz proportional Zuordnung Tabelle über die Eins je mehr desto mehr antiproportional je mehr desto weniger Maßstab Plan verkleinern vergrößern',
    'razón mezcla regla de tres proporcional tabla pasar por uno cuanto más más inversa cuanto más menos escala plano reducir ampliar',
    'ratio mixture rule of three unitary method proportional table via one the more the more inverse the more the less scale plan reduce enlarge',
  ),
  merke: [
    { titel: t('Was ein Verhältnis sagt', 'Qué dice una razón', 'What a ratio tells you'), text: [
      { figur: streifen([4, 1, 4]), alt: t('Ein Streifen aus 4 gleichen Feldern. Eines hat die erste Farbe, drei haben die zweite.', 'Una tira de 4 casillas iguales. Una tiene el primer color y tres, el segundo.', 'A strip of 4 equal parts. One has the first colour, three have the second.') },
      t(r`Für Mörtel nimmt man Zement und Sand im Verhältnis $1:3$, gelesen „eins zu drei“. Auf jeden Eimer Zement kommen drei Eimer Sand. Zusammen sind das $4$ Teile, also ist $\frac14$ der Mischung Zement.`, r`Para el mortero se usan cemento y arena en razón $1:3$, se lee «uno a tres». Por cada balde de cemento van tres baldes de arena. Juntas son $4$ partes, así que $\frac14$ de la mezcla es cemento.`, r`For mortar you use cement and sand in the ratio $1:3$, read “one to three”. For every bucket of cement there are three buckets of sand. Together that is $4$ parts, so $\frac14$ of the mixture is cement.`),
    ] },
    { titel: t('Gleiches Verhältnis', 'La misma razón', 'The same ratio'), text: [
      t(r`Nimmst du von **beidem** doppelt so viel, bleibt die Mischung gleich: $1:3$ ist dasselbe wie $2:6$ oder $5:15$. Das ist wie beim Erweitern von Brüchen. Zählst du auf beiden Seiten nur etwas dazu, ändert sich die Mischung.`, r`Si tomas el doble de **las dos cosas**, la mezcla no cambia: $1:3$ es lo mismo que $2:6$ o $5:15$. Es como amplificar fracciones. Si solo sumas algo a los dos lados, la mezcla cambia.`, r`If you take twice as much of **both**, the mixture stays the same: $1:3$ is the same as $2:6$ or $5:15$. It works like expanding fractions. If you just add something to both sides, the mixture changes.`),
    ] },
    { titel: t('Dreisatz: über die Eins', 'Regla de tres: pasar por uno', 'Rule of three: go via one'), text: [
      t(r`$6$ m Kabel wiegen $420$ g. Wie schwer sind $10$ m? Rechne zuerst aus, was **ein** Meter wiegt.`, r`$6$ m de cable pesan $420$ g. ¿Cuánto pesan $10$ m? Calcula primero cuánto pesa **un** metro.`, r`$6$ m of cable weigh $420$ g. How heavy are $10$ m? First work out what **one** metre weighs.`),
      { tabelle: [[t('Kabel', 'Cable', 'Cable'), t('Gewicht', 'Peso', 'Weight')], ['$6$ m', '$420$ g'], ['$1$ m', '$70$ g'], ['$10$ m', '$700$ g']] },
    ] },
    { titel: t('Klappt das immer?', '¿Funciona siempre?', 'Does it always work?'), text: [
      t(r`Nur wenn doppelt so viel auch doppelt so viel kostet, wiegt oder dauert. Ein Lied dauert mit $20$ Sängern genauso lange wie mit $10$. Und sind es um $6$ Uhr $10$ Grad, sind es um $12$ Uhr nicht einfach $20$ Grad.`, r`Solo si el doble también cuesta, pesa o dura el doble. Una canción dura lo mismo con $20$ cantantes que con $10$. Y si a las $6$ hay $10$ grados, a las $12$ no tiene por qué haber $20$ grados.`, r`Only if twice as much also costs, weighs or lasts twice as much. A song lasts just as long with $20$ singers as with $10$. And if it is $10$ degrees at $6$ o’clock, it is not simply $20$ degrees at $12$ o’clock.`),
    ] },
    { titel: t('Je mehr, desto weniger', 'Cuanto más, menos', 'The more, the less'), text: [
      t(r`Manchmal läuft es andersherum: Verteilen doppelt so viele Leute dieselben Flugblätter, hat jeder nur halb so viele. Dann rechnest du zuerst aus, wie viel es **insgesamt** ist, und teilst neu auf.`, r`A veces va al revés: si el doble de personas reparte los mismos volantes, a cada una le toca la mitad. Entonces calculas primero cuánto hay **en total** y lo vuelves a repartir.`, r`Sometimes it goes the other way: if twice as many people hand out the same leaflets, each has only half as many. Then first work out how many there are **in total** and share them out again.`),
    ] },
    { titel: t('Maßstab', 'Escala', 'Scale'), text: [
      { figur: { x: [-1, 7], y: [-0.8, 1], strecken: [{ von: [0, 0], nach: [6, 0], mass: 6, einheit: 'cm' }, { von: [0, -0.2], nach: [0, 0.2] }, { von: [6, -0.2], nach: [6, 0.2] }] }, alt: t('Eine Strecke auf einem Plan, 6 cm lang.', 'Un segmento en un plano, de 6 cm de largo.', 'A line on a plan, 6 cm long.') },
      t(r`Maßstab $1:200$ heißt: $1$ cm auf dem Plan sind in Wirklichkeit $200$ cm. Die Strecke im Bild ist also $6\mal200=1200$ cm lang, das sind $12$ m.`, r`La escala $1:200$ significa: $1$ cm en el plano son $200$ cm en la realidad. El segmento del dibujo mide entonces $6\mal200=1200$ cm, que son $12$ m.`, r`A scale of $1:200$ means that $1$ cm on the plan is $200$ cm in real life. So the line in the picture is $6\mal200=1200$ cm long, which is $12$ m.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Ein $8$ m langes Stück Dachrinne wiegt $12$ kg. Wie schwer sind $15$ m davon?`, r`Un trozo de canaleta de $8$ m pesa $12$ kg. ¿Cuánto pesan $15$ m?`, r`An $8$ m length of gutter weighs $12$ kg. How heavy are $15$ m of it?`)],
    schritte: [
      s(t('Darf ich so rechnen?', '¿Puedo calcular así?', 'Can I work this way?'), t('Ja. Doppelt so lang ist auch doppelt so schwer.', 'Sí. El doble de largo pesa el doble.', 'Yes. Twice as long is also twice as heavy.')),
      s(t('Ein Meter', 'Un metro', 'One metre'), r`$$12\geteilt8=1.5$$`),
      s(t('Fünfzehn Meter', 'Quince metros', 'Fifteen metres'), r`$$15\mal1.5=22.5$$`),
    ],
    antwort: t(r`$15$ m wiegen $22.5$ kg.`, r`$15$ m pesan $22.5$ kg.`, r`$15$ m weigh $22.5$ kg.`),
  },
  fehler: [
    { titel: t('Dazugezählt statt malgenommen', 'Sumar en vez de multiplicar', 'Adding instead of multiplying'), text: [t(r`Aus $2:5$ wird nicht $4:7$. Beide Zahlen brauchen dieselbe Malzahl: $2:5=4:10$.`, r`$2:5$ no pasa a ser $4:7$. Los dos números se multiplican por lo mismo: $2:5=4:10$.`, r`$2:5$ does not become $4:7$. Both numbers must be multiplied by the same number: $2:5=4:10$.`)] },
    { titel: t('Teil und Ganzes verwechselt', 'Confundir la parte y el total', 'Mixing up part and whole'), text: [t(r`Bei $1:3$ ist nicht ein Drittel Zement. Es sind $1+3=4$ Teile, also ein Viertel.`, r`En $1:3$, el cemento no es un tercio. Son $1+3=4$ partes, o sea, un cuarto.`, r`With $1:3$, the cement is not one third. There are $1+3=4$ parts, so it is one quarter.`)] },
    { titel: t('Immer den Dreisatz genommen', 'Usar siempre la regla de tres', 'Always using the rule of three'), text: [t('Frag zuerst: Wird es doppelt so viel, wenn ich das Doppelte nehme? Wenn nicht, passt die Rechnung über die Eins nicht.', 'Pregunta primero: si tomo el doble, ¿sale el doble? Si no, el cálculo pasando por uno no sirve.', 'Ask first: if I take twice as much, do I get twice as much? If not, working via one does not fit.')] },
  ],
  aufgaben: [
    { id: 'stoff', niveau: 1, punkte: 5, rechner: true,
      titel: t('Stoff vom Ballen', 'Tela por metro', 'Fabric by the metre'),
      aufgabe: [t(r`$4$ m Vorhangstoff kosten $26$ €. Der Preis hängt nur von der Länge ab.`, r`$4$ m de tela para cortinas cuestan $26$ €. El precio depende solo del largo.`, r`$4$ m of curtain fabric cost $26$ €. The price depends only on the length.`)],
      felder: [
        zahl(t(r`Was kosten $9$ m?`, r`¿Cuánto cuestan $9$ m?`, r`What do $9$ m cost?`), 58.5, () => (26 / 4) * 9, { einheit: '€', fallen: [[31, t(r`Fünf Meter mehr kosten nicht nur $5$ € mehr.`, r`Cinco metros más no cuestan solo $5$ € más.`, r`Five more metres do not cost just $5$ € more.`), () => 26 + (9 - 4)], [234, t(r`$26$ € ist der Preis für vier Meter, nicht für einen.`, r`$26$ € es el precio de cuatro metros, no de uno.`, r`$26$ € is the price of four metres, not of one.`), () => 26 * 9]] }),
        zahl(t(r`Wie viele Meter bekommst du für $39$ €?`, r`¿Cuántos metros te dan por $39$ €?`, r`How many metres do you get for $39$ €?`), 6, () => 39 / (26 / 4), { einheit: 'm', fallen: [[9.75, t(r`Teile durch den Preis für einen Meter, nicht durch $4$.`, r`Divide entre el precio de un metro, no entre $4$.`, r`Divide by the price of one metre, not by $4$.`), () => 39 / 4]] }),
        zahl(t(r`Für ein Kissen reichen $40$ cm. Was kostet dieses Stück?`, r`Para un cojín bastan $40$ cm. ¿Cuánto cuesta ese trozo?`, r`$40$ cm is enough for a cushion. What does this piece cost?`), 2.6, () => (26 / 4) * 0.4, { einheit: '€', fallen: [[260, t(r`$40$ cm sind $0.4$ m. Das Stück kostet weniger als ein Meter.`, r`$40$ cm son $0.4$ m. El trozo cuesta menos que un metro.`, r`$40$ cm is $0.4$ m. The piece costs less than one metre.`), () => (26 / 4) * 40]] }),
      ],
      tipp: t('Der Preis für einen Meter hilft dir bei allen Fragen.', 'El precio de un metro te sirve para todas las preguntas.', 'The price of one metre helps you with every question.'),
      schritte: [
        s(t('Neun Meter', 'Nueve metros', 'Nine metres'), t('Zuerst der Preis für einen Meter:', 'Primero, el precio de un metro:', 'First the price of one metre:'), r`$$26\geteilt4=6.5\qquad9\mal6.5=58.5$$`),
        s(t('Rückwärts', 'Hacia atrás', 'Backwards'), t(r`Wie oft passen $6.5$ € in $39$ €?`, r`¿Cuántas veces caben $6.5$ € en $39$ €?`, r`How many times does $6.5$ € fit into $39$ €?`), r`$$39\geteilt6.5=6$$`),
        s(t('Das kleine Stück', 'El trozo pequeño', 'The small piece'), t(r`$40$ cm sind $0.4$ m.`, r`$40$ cm son $0.4$ m.`, r`$40$ cm is $0.4$ m.`), r`$$0.4\mal6.5=2.6$$`),
      ] },
    { id: 'gruen', niveau: 2, punkte: 5, rechner: false,
      titel: t('Grün mischen', 'Mezclar verde', 'Mixing green'),
      aufgabe: [t(r`Zoe mischt Blau und Gelb im Verhältnis $2:3$. So entsteht ihr Lieblingsgrün.`, r`Zoe mezcla azul y amarillo en razón $2:3$. Así sale su verde favorito.`, r`Zoe mixes blue and yellow in the ratio $2:3$. That gives her favourite green.`),
        { figur: streifen([5, 2, 5]), alt: t('Ein Streifen aus 5 gleichen Feldern. Zwei haben die erste Farbe, drei die zweite.', 'Una tira de 5 casillas iguales. Dos tienen el primer color y tres, el segundo.', 'A strip of 5 equal parts. Two have the first colour, three have the second.') }],
      felder: [
        zahl(t(r`Sie braucht $20$ Dosen Grün. Wie viele Dosen Blau nimmt sie?`, r`Necesita $20$ latas de verde. ¿Cuántas latas de azul usa?`, r`She needs $20$ tins of green. How many tins of blue does she use?`), 8, () => (20 / (2 + 3)) * 2, { fallen: [[12, t('Das ist Gelb.', 'Eso es el amarillo.', 'That is the yellow.'), () => (20 / 5) * 3], [10, t('Es ist nicht halb und halb. Blau sind 2 von 5 Teilen.', 'No es mitad y mitad. El azul son 2 de 5 partes.', 'It is not half and half. Blue is 2 out of 5 parts.'), () => 20 / 2]] }),
        zahl(t(r`Am nächsten Tag hat sie nur noch $9$ Dosen Gelb und nimmt alle. Wie viele Dosen Blau passen dazu?`, r`Al día siguiente le quedan solo $9$ latas de amarillo y las usa todas. ¿Cuántas latas de azul corresponden?`, r`The next day she has only $9$ tins of yellow left and uses them all. How many tins of blue go with them?`), 6, () => (9 / 3) * 2, { fallen: [[8, t(r`Nicht $1$ abziehen, sondern überlegen: Wie oft passen $3$ Teile in $9$?`, r`No restes $1$; piensa: ¿cuántas veces caben $3$ partes en $9$?`, r`Do not subtract $1$. Think: how many times do $3$ parts fit into $9$?`), () => 9 - 1]] }),
        zahl(t(r`In einem Topf sind aus Versehen $5$ Dosen Blau und $6$ Dosen Gelb. Wie viel Gelb fehlt noch?`, r`En un balde hay por error $5$ latas de azul y $6$ de amarillo. ¿Cuánto amarillo falta?`, r`By mistake, one pot has $5$ tins of blue and $6$ tins of yellow. How much more yellow is needed?`), 1.5, () => (5 / 2) * 3 - 6, { fallen: [[7.5, t('So viel Gelb muss es am Ende sein. Ein Teil ist schon drin.', 'Ese es el amarillo que debe haber al final. Una parte ya está.', 'That is how much yellow there must be in the end. Some is already in.'), () => (5 / 2) * 3]] }),
      ],
      tipp: t('Rechne immer zuerst aus, wie viele Dosen zu einem Teil gehören.', 'Calcula siempre primero cuántas latas corresponden a una parte.', 'Always work out first how many tins make one part.'),
      schritte: [
        s(t('20 Dosen Grün', '20 latas de verde', '20 tins of green'), t(r`Es sind $2+3=5$ Teile. Ein Teil: $20\geteilt5=4$ Dosen.`, r`Son $2+3=5$ partes. Una parte: $20\geteilt5=4$ latas.`, r`There are $2+3=5$ parts. One part: $20\geteilt5=4$ tins.`), r`$$2\mal4=8$$`),
        s(t('9 Dosen Gelb', '9 latas de amarillo', '9 tins of yellow'), t(r`$3$ Teile sind $9$ Dosen, ein Teil ist also $3$ Dosen.`, r`$3$ partes son $9$ latas; una parte son $3$ latas.`, r`$3$ parts are $9$ tins, so one part is $3$ tins.`), r`$$2\mal3=6$$`),
        s(t('Der Topf mit zu viel Blau', 'El balde con demasiado azul', 'The pot with too much blue'), t(r`$2$ Teile sind $5$ Dosen, ein Teil ist $2.5$ Dosen. Gelb müssen es $3$ Teile sein:`, r`$2$ partes son $5$ latas; una parte son $2.5$ latas. De amarillo deben ser $3$ partes:`, r`$2$ parts are $5$ tins, so one part is $2.5$ tins. Yellow must be $3$ parts:`), r`$$3\mal2.5=7.5\qquad7.5-6=1.5$$`),
      ] },
    { id: 'puls', niveau: 2, punkte: 5, rechner: false,
      titel: t('Den Puls zählen', 'Contar el pulso', 'Counting your pulse'),
      aufgabe: [t(r`Ada zählt ihre Herzschläge. In Ruhe sind es $21$ in $15$ Sekunden. Nach einem Lauf sind es $23$ in $10$ Sekunden. Die Schläge kommen gleichmäßig.`, r`Ada cuenta los latidos de su corazón. En reposo son $21$ en $15$ segundos. Después de correr son $23$ en $10$ segundos. Los latidos son regulares.`, r`Ada counts her heartbeats. At rest there are $21$ in $15$ seconds. After a run there are $23$ in $10$ seconds. The beats are regular.`)],
      felder: [
        zahl(t('Wie viele Schläge sind es in Ruhe in einer Minute?', '¿Cuántos latidos son en reposo en un minuto?', 'How many beats per minute is that at rest?'), 84, () => (21 * 60) / 15, { fallen: [[315, t(r`Nicht mal $15$. Überlege, wie oft $15$ Sekunden in eine Minute passen.`, r`No por $15$. Piensa cuántas veces caben $15$ segundos en un minuto.`, r`Do not multiply by $15$. Think how many times $15$ seconds fits into a minute.`), () => 21 * 15]] }),
        zahl(t('Und nach dem Lauf?', '¿Y después de correr?', 'And after the run?'), 138, () => (23 * 60) / 10, { fallen: [[92, t(r`Jetzt hat sie nur $10$ Sekunden gezählt. Die passen $6$-mal in eine Minute.`, r`Ahora contó solo $10$ segundos. Caben $6$ veces en un minuto.`, r`This time she counted for only $10$ seconds. That fits into a minute $6$ times.`), () => 23 * 4]] }),
        wahl(t(r`Levi zählt in Ruhe $28$ Schläge in $20$ Sekunden. Wessen Herz schlägt in Ruhe schneller?`, r`Levi cuenta en reposo $28$ latidos en $20$ segundos. ¿El corazón de quién late más rápido en reposo?`, r`At rest, Levi counts $28$ beats in $20$ seconds. Whose heart beats faster at rest?`), ['Ada', 'Levi', t('beide gleich schnell', 'los dos igual', 'both the same')], 2, () => { const a = 21 * 4, l = 28 * 3; return a > l ? 0 : a < l ? 1 : 2; }, { warum: [t('Rechne beide auf eine Minute um.', 'Pasa los dos a un minuto.', 'Convert both to one minute.'), t('Er hat mehr Schläge gezählt, aber auch länger.', 'Contó más latidos, pero también durante más tiempo.', 'He counted more beats, but for longer too.'), null] }),
      ],
      tipp: t(r`Du musst hier nicht über die Eins gehen. Eine Minute sind $4$-mal $15$ Sekunden.`, r`Aquí no hace falta pasar por uno. Un minuto son $4$ veces $15$ segundos.`, r`You do not have to go via one here. A minute is $4$ times $15$ seconds.`),
      schritte: [
        s(t('In Ruhe', 'En reposo', 'At rest'), r`$$60\geteilt15=4\qquad4\mal21=84$$`),
        s(t('Nach dem Lauf', 'Después de correr', 'After the run'), r`$$60\geteilt10=6\qquad6\mal23=138$$`),
        s(t('Levi', 'Levi', 'Levi'), t(r`$20$ Sekunden passen $3$-mal in eine Minute: $3\mal28=84$. Das ist genau so viel wie bei Ada.`, r`$20$ segundos caben $3$ veces en un minuto: $3\mal28=84$. Es justo lo mismo que Ada.`, r`$20$ seconds fits into a minute $3$ times: $3\mal28=84$. That is exactly the same as Ada.`)),
      ] },
    { id: 'zimmerplan', niveau: 2, punkte: 5, rechner: false,
      titel: t('Ein Zimmer auf dem Plan', 'Un cuarto en el plano', 'A room on a plan'),
      aufgabe: [t(r`Der Plan zeigt ein Zimmer im Maßstab $1:50$. Die Maße gelten auf dem Papier.`, r`El plano muestra un cuarto a escala $1:50$. Las medidas son las del papel.`, r`The plan shows a room at a scale of $1:50$. The measurements are those on paper.`),
        { figur: { x: [-2.5, 11.5], y: [-1, 7.4], flaechen: [{ ecken: BETT }, { ecken: TISCH, stil: 'sek' }], strecken: [...rand(kasten(0, 0, 9, 7)).slice(1), { von: [0, 0], nach: [9, 0], mass: 9, einheit: 'cm' }, { von: [9, 0], nach: [9, 7], mass: 7, einheit: 'cm' }, ...rand(BETT, 'achse').slice(0, 1), { von: [2, 3], nach: [2, 7], stil: 'achse', mass: 4, einheit: 'cm' }, ...rand(TISCH, 'achse')], texte: [{ p: [1, 5], n: t('Bett', 'cama', 'bed'), lage: 'm' }, { p: [7.6, 0.7], n: t('Tisch', 'mesa', 'desk'), lage: 'm' }] }, alt: t('Ein Rechteck, auf dem Papier 9 cm lang und 7 cm breit. Links oben steht ein Bett, 4 cm lang. Rechts unten steht ein Tisch.', 'Un rectángulo de 9 cm de largo y 7 cm de ancho en el papel. Arriba a la izquierda hay una cama de 4 cm de largo. Abajo a la derecha hay una mesa.', 'A rectangle, 9 cm long and 7 cm wide on paper. At the top left there is a bed, 4 cm long. At the bottom right there is a desk.') }],
      felder: [
        zahl(t('Wie lang ist das Zimmer in Wirklichkeit?', '¿Cuánto mide el cuarto de largo en la realidad?', 'How long is the room in real life?'), 4.5, () => (9 * 50) / 100, { einheit: 'm', fallen: [[450, t('Das sind Zentimeter.', 'Eso son centímetros.', 'That is in centimetres.'), () => 9 * 50], [3.5, t('Das ist die kürzere Seite.', 'Ese es el lado más corto.', 'That is the shorter side.'), () => (7 * 50) / 100]] }),
        zahl(t(r`Ein Schrank ist $1.5$ m breit. Wie breit wird er auf dem Plan?`, r`Un armario mide $1.5$ m de ancho. ¿Qué ancho tiene en el plano?`, r`A wardrobe is $1.5$ m wide. How wide is it on the plan?`), 3, () => 150 / 50, { einheit: 'cm', fallen: [[7.5, t('Vom Zimmer zum Plan wird es kleiner: durch 50 teilen, nicht malnehmen.', 'Del cuarto al plano se hace más pequeño: divide entre 50, no multipliques.', 'From the room to the plan it gets smaller: divide by 50, do not multiply.'), () => (1.5 * 50) / 10]] }),
        wahl(t(r`Das Zimmer wird noch einmal im Maßstab $1:25$ gezeichnet. Wie sieht der neue Plan aus?`, r`El cuarto se dibuja otra vez a escala $1:25$. ¿Cómo es el plano nuevo?`, r`The room is drawn again at a scale of $1:25$. What does the new plan look like?`), [t('halb so lang und halb so breit', 'la mitad de largo y la mitad de ancho', 'half as long and half as wide'), t('gleich groß', 'igual de grande', 'the same size'), t('doppelt so lang und doppelt so breit', 'el doble de largo y el doble de ancho', 'twice as long and twice as wide')], 2, () => { const f = (450 / 25) / (450 / 50); return f < 1 ? 0 : f === 1 ? 1 : 2; }, { warum: [t(r`$1$ cm steht jetzt nur für $25$ cm. Du brauchst also mehr Zentimeter.`, r`Ahora $1$ cm representa solo $25$ cm. Necesitas más centímetros.`, r`Now $1$ cm stands for only $25$ cm. So you need more centimetres.`), t('Der Maßstab ändert die Größe der Zeichnung.', 'La escala cambia el tamaño del dibujo.', 'The scale changes the size of the drawing.'), null] }),
      ],
      tipp: t(r`$1$ cm auf dem Plan sind $50$ cm im Zimmer, also ein halber Meter.`, r`$1$ cm en el plano son $50$ cm en el cuarto, o sea, medio metro.`, r`$1$ cm on the plan is $50$ cm in the room, so half a metre.`),
      schritte: [
        s(t('Vom Plan ins Zimmer', 'Del plano al cuarto', 'From the plan to the room'), r`$$9\mal50=450$$`, t(r`$450$ cm sind $4.5$ m.`, r`$450$ cm son $4.5$ m.`, r`$450$ cm is $4.5$ m.`)),
        s(t('Vom Zimmer auf den Plan', 'Del cuarto al plano', 'From the room to the plan'), t(r`$1.5$ m sind $150$ cm.`, r`$1.5$ m son $150$ cm.`, r`$1.5$ m is $150$ cm.`), r`$$150\geteilt50=3$$`),
        s(t('Der andere Maßstab', 'La otra escala', 'The other scale'), t(r`Die Länge ist jetzt $450\geteilt25=18$ cm statt $9$ cm, also doppelt so lang.`, r`El largo es ahora $450\geteilt25=18$ cm en vez de $9$ cm: el doble.`, r`The length is now $450\geteilt25=18$ cm instead of $9$ cm, so twice as long.`)),
      ] },
    { id: 'einkaufswagen', niveau: 2, punkte: 5, rechner: false,
      titel: t('Eine Schlange Einkaufswagen', 'Una fila de carritos de compras', 'A line of shopping trolleys'),
      aufgabe: [t(r`Ein Einkaufswagen ist $100$ cm lang. Schiebt man Wagen ineinander, macht jeder weitere die Schlange nur $30$ cm länger.`, r`Un carrito de compras mide $100$ cm de largo. Si se meten unos en otros, cada carrito más alarga la fila solo $30$ cm.`, r`A shopping trolley is $100$ cm long. When trolleys are pushed into each other, each extra one makes the line only $30$ cm longer.`),
        { tabelle: [[t('Wagen', 'Carritos', 'Trolleys'), '$1$', '$2$', '$3$', '$5$'], [t('Länge in cm', 'Largo en cm', 'Length in cm'), '$100$', '$130$', '$160$', '?']] }],
      felder: [
        zahl(t(r`Wie lang sind $5$ Wagen?`, r`¿Cuánto miden $5$ carritos?`, r`How long are $5$ trolleys?`), 220, () => wagen(5), { einheit: 'cm', fallen: [[250, t(r`Nach dem ersten Wagen kommen nur noch $4$ weitere.`, r`Después del primer carrito vienen solo $4$ más.`, r`After the first trolley there are only $4$ more.`), () => 100 + 5 * 30], [500, t('Die Wagen stehen nicht hintereinander, sie stecken ineinander.', 'Los carritos no van uno detrás de otro: están metidos unos en otros.', 'The trolleys are not behind each other, they are pushed together.'), () => 5 * 100]] }),
        wahl(t(r`Sind $10$ Wagen doppelt so lang wie $5$?`, r`¿Miden $10$ carritos el doble que $5$?`, r`Are $10$ trolleys twice as long as $5$?`), [t('ja', 'sí', 'yes'), t('nein, kürzer', 'no, menos', 'no, shorter'), t('nein, länger', 'no, más', 'no, longer')], 1, () => (wagen(10) === 2 * wagen(5) ? 0 : wagen(10) < 2 * wagen(5) ? 1 : 2), { warum: [t(r`Der erste Wagen zählt mit $100$ cm nur einmal, nicht zweimal.`, r`El primer carrito cuenta con sus $100$ cm una sola vez, no dos.`, r`The first trolley counts with its $100$ cm only once, not twice.`), null, t('Rechne beide Längen aus und vergleiche.', 'Calcula los dos largos y compara.', 'Work out both lengths and compare.')] }),
        zahl(t(r`Wie viele Wagen passen in eine Lücke von $4$ m?`, r`¿Cuántos carritos caben en un espacio de $4$ m?`, r`How many trolleys fit into a space of $4$ m?`), 11, () => (400 - 100) / 30 + 1, { fallen: [[10, t('Zähle den ersten Wagen auch mit.', 'Cuenta también el primer carrito.', 'Count the first trolley too.'), () => (400 - 100) / 30], [13, t(r`Der erste Wagen braucht $100$ cm, nicht $30$ cm.`, r`El primer carrito ocupa $100$ cm, no $30$ cm.`, r`The first trolley needs $100$ cm, not $30$ cm.`), () => Math.floor(400 / 30)]] }),
      ],
      tipp: t('Trenne immer den ersten Wagen von den anderen.', 'Separa siempre el primer carrito de los demás.', 'Always keep the first trolley separate from the others.'),
      schritte: [
        s(t('Fünf Wagen', 'Cinco carritos', 'Five trolleys'), r`$$100+4\mal30=220$$`),
        s(t('Zehn Wagen', 'Diez carritos', 'Ten trolleys'), r`$$100+9\mal30=370$$`, t(r`Doppelt so lang wie $5$ Wagen wären $440$ cm. Es sind weniger. Die Länge ist hier **nicht** proportional zur Zahl der Wagen.`, r`El doble de $5$ carritos serían $440$ cm. Es menos. Aquí el largo **no** es proporcional al número de carritos.`, r`Twice as long as $5$ trolleys would be $440$ cm. It is less. Here the length is **not** proportional to the number of trolleys.`)),
        s(t('Die Lücke', 'El espacio', 'The space'), t(r`$4$ m sind $400$ cm. Nach dem ersten Wagen bleiben $400-100=300$ cm, das reicht für $300\geteilt30=10$ weitere. Zusammen sind es $11$ Wagen.`, r`$4$ m son $400$ cm. Después del primer carrito quedan $400-100=300$ cm, que alcanzan para $300\geteilt30=10$ más. En total son $11$ carritos.`, r`$4$ m is $400$ cm. After the first trolley $400-100=300$ cm are left, enough for $300\geteilt30=10$ more. That makes $11$ trolleys.`)),
      ] },
    { id: 'geschenk', niveau: 2, punkte: 5, rechner: false,
      titel: t('Ein Geschenk für die Trainerin', 'Un regalo para la entrenadora', 'A present for the coach'),
      aufgabe: [t(r`Ein Team kauft für seine Trainerin ein Geschenk. Machen $6$ Kinder mit, zahlt jedes $9$ €. Der Preis des Geschenks bleibt gleich, und alle zahlen gleich viel.`, r`Un equipo compra un regalo para su entrenadora. Si participan $6$ niños, cada uno paga $9$ €. El precio del regalo no cambia y todos pagan lo mismo.`, r`A team buys a present for its coach. If $6$ children join in, each pays $9$ €. The price of the present stays the same, and everyone pays the same amount.`)],
      felder: [
        zahl(t('Was kostet das Geschenk?', '¿Cuánto cuesta el regalo?', 'How much does the present cost?'), 54, () => 6 * 9, { einheit: '€' }),
        zahl(t(r`Es machen $9$ Kinder mit. Wie viel zahlt jedes?`, r`Participan $9$ niños. ¿Cuánto paga cada uno?`, r`$9$ children join in. How much does each pay?`), 6, () => 54 / 9, { einheit: '€', fallen: [[13.5, t('Wenn mehr Kinder mitmachen, zahlt jedes weniger, nicht mehr.', 'Si participan más niños, cada uno paga menos, no más.', 'If more children join in, each pays less, not more.'), () => (9 / 6) * 9]] }),
        zahl(t(r`Niemand möchte mehr als $4$ € zahlen. Wie viele Kinder müssen mindestens mitmachen?`, r`Nadie quiere pagar más de $4$ €. ¿Cuántos niños deben participar como mínimo?`, r`Nobody wants to pay more than $4$ €. How many children must join in at least?`), 14, () => Math.ceil(54 / 4), { fallen: [[13, t(r`Mit $13$ Kindern kommen nur $52$ € zusammen.`, r`Con $13$ niños se juntan solo $52$ €.`, r`With $13$ children you collect only $52$ €.`), () => Math.floor(54 / 4)]] }),
      ],
      tipp: t('Der Gesamtpreis ist immer derselbe. Ihn teilst du jedes Mal neu auf.', 'El precio total es siempre el mismo. Cada vez lo repartes de nuevo.', 'The total price is always the same. Each time you share it out again.'),
      schritte: [
        s(t('Der Preis', 'El precio', 'The price'), r`$$6\mal9=54$$`),
        s(t('Neun Kinder', 'Nueve niños', 'Nine children'), r`$$54\geteilt9=6$$`),
        s(t('Höchstens 4 €', 'Como máximo 4 €', 'At most 4 €'), r`$$54\geteilt4=13.5$$`, t(r`Halbe Kinder gibt es nicht, und $13$ sind zu wenige. Es müssen $14$ sein.`, r`No hay medios niños y $13$ son pocos. Deben ser $14$.`, r`There are no half children, and $13$ is too few. It must be $14$.`)),
      ] },
    { id: 'plakat', niveau: 3, punkte: 5, rechner: false,
      titel: t('Vom Foto zum Plakat', 'De la foto al cartel', 'From photo to wall print'),
      aufgabe: [t(r`Ein Foto ist $6$ cm breit und $9$ cm hoch. Es wird vergrößert, ohne dass etwas verzerrt aussieht.`, r`Una foto mide $6$ cm de ancho y $9$ cm de alto. Se amplía sin que nada se vea deformado.`, r`A photo is $6$ cm wide and $9$ cm high. It is enlarged without anything looking distorted.`),
        { figur: { x: [-10, 28], y: [-2.5, 19], flaechen: [{ ecken: kasten(0, 0, 6, 9) }, { ecken: kasten(12, 0, 12, 18), stil: 'sek' }], strecken: [{ von: [0, 0], nach: [6, 0], mass: 6, einheit: 'cm' }, { von: [6, 0], nach: [6, 9] }, { von: [6, 9], nach: [0, 9] }, { von: [0, 9], nach: [0, 0], mass: 9, einheit: 'cm' }, ...rand(kasten(12, 0, 12, 18), 'sek')] }, alt: t('Ein kleines Rechteck, 6 cm breit und 9 cm hoch. Daneben ein größeres mit derselben Form, ohne Maße.', 'Un rectángulo pequeño, de 6 cm de ancho y 9 cm de alto. Al lado, uno más grande con la misma forma, sin medidas.', 'A small rectangle, 6 cm wide and 9 cm high. Next to it a larger one with the same shape, without measurements.') }],
      felder: [
        zahl(t(r`Das Plakat soll $40$ cm breit werden. Wie hoch wird es?`, r`El cartel debe medir $40$ cm de ancho. ¿Cuánto mide de alto?`, r`The wall print is to be $40$ cm wide. How high will it be?`), 60, () => (40 / 6) * 9, { einheit: 'cm', fallen: [[43, t(r`Nicht auf beiden Seiten $34$ cm dazuzählen. Dann wäre das Bild fast quadratisch.`, r`No sumes $34$ cm a los dos lados. La imagen quedaría casi cuadrada.`, r`Do not add $34$ cm to both sides. Then the picture would be almost square.`), () => 9 + (40 - 6)]] }),
        wahl(t('Welche Größe passt auch genau zum Foto?', '¿Qué tamaño también corresponde justo a la foto?', 'Which size also fits the photo exactly?'), [r`$30$ cm $\times$ $40$ cm`, r`$24$ cm $\times$ $36$ cm`, r`$25$ cm $\times$ $28$ cm`], 1, () => [[30, 40], [24, 36], [25, 28]].findIndex(([a, b]) => a * 9 === b * 6), { warum: [t(r`Zu $30$ cm Breite gehören $45$ cm Höhe.`, r`A $30$ cm de ancho le corresponden $45$ cm de alto.`, r`A width of $30$ cm needs a height of $45$ cm.`), null, t(r`Hier wurden zu beiden Seiten $19$ cm addiert.`, r`Aquí se sumaron $19$ cm a los dos lados.`, r`Here $19$ cm was added to both sides.`)] }),
        zahl(t(r`Auf dem Foto ist ein Hund $2.4$ cm groß. Wie groß ist er auf dem Plakat mit $40$ cm Breite?`, r`En la foto, un perro mide $2.4$ cm. ¿Cuánto mide en el cartel de $40$ cm de ancho?`, r`On the photo a dog is $2.4$ cm tall. How tall is it on the wall print that is $40$ cm wide?`), 16, () => (2.4 / 6) * 40, { einheit: 'cm', fallen: [[36.4, t('Auch der Hund wird malgenommen, nicht nur verlängert.', 'También el perro se multiplica; no se le suma nada.', 'The dog is multiplied too, nothing is added.'), () => 2.4 + (40 - 6)]] }),
      ],
      tipp: t('Die Höhe ist beim Foto immer anderthalbmal so groß wie die Breite.', 'En la foto, el alto es siempre una vez y media el ancho.', 'In the photo, the height is always one and a half times the width.'),
      schritte: [
        s(t('Breite und Höhe', 'Ancho y alto', 'Width and height'), t(r`Zu $1$ cm Breite gehören $9\geteilt6=1.5$ cm Höhe.`, r`A $1$ cm de ancho le corresponden $9\geteilt6=1.5$ cm de alto.`, r`For $1$ cm of width there are $9\geteilt6=1.5$ cm of height.`), r`$$40\mal1.5=60$$`),
        s(t('Größen prüfen', 'Revisar los tamaños', 'Check the sizes'), r`$$30\mal1.5=45\qquad24\mal1.5=36$$`, r`$$25\mal1.5=37.5$$`, t(r`Nur $24$ cm mal $36$ cm passt.`, r`Solo sirve $24$ cm por $36$ cm.`, r`Only $24$ cm by $36$ cm fits.`)),
        s(t('Der Hund', 'El perro', 'The dog'), t(r`Aus $6$ cm werden $40$ cm, aus $0.6$ cm also $4$ cm. $2.4$ cm sind viermal $0.6$ cm:`, r`De $6$ cm salen $40$ cm; entonces, de $0.6$ cm salen $4$ cm. $2.4$ cm son cuatro veces $0.6$ cm:`, r`$6$ cm becomes $40$ cm, so $0.6$ cm becomes $4$ cm. $2.4$ cm is four times $0.6$ cm:`), r`$$4\mal4=16$$`),
      ] },
  ],
};
