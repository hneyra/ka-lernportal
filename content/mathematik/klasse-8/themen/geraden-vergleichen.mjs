import { t, r, s, zahl, wahl } from '../../../helfer.mjs';

const LAGE = [t('kein Schnittpunkt', 'ningún punto común', 'no point in common'), t('genau ein Schnittpunkt', 'un solo punto común', 'exactly one point in common'), t('dieselbe Gerade', 'la misma recta', 'the same line')];
/** 0 parallel, 1 ein Schnittpunkt, 2 dieselbe Gerade */
const lage = (f, g) => { const d = [0, 1, 2].map((x) => f(x) - g(x)); return d.every((x) => Math.abs(x) < 1e-9) ? 2 : Math.abs(d[1] - d[0]) < 1e-9 ? 0 : 1; };

export default {
  id: 'geraden-vergleichen', reihe: 80, bereich: 'funktionen', farbe: 'indigo', vorher: ['lineare-funktionen'],
  slug: t('geraden-vergleichen', 'comparar-rectas', 'comparing-lines'),
  titel: t('Geraden vergleichen und Schnittpunkte', 'Comparar rectas y puntos de corte', 'Comparing lines and intersection points'),
  kurz: t(
    'Wann sind zwei Angebote gleich gut? Schnittpunkte ablesen, berechnen und deuten.',
    '¿Cuándo dan lo mismo dos ofertas? Leer, calcular e interpretar puntos de corte.',
    'When are two offers equally good? Reading, calculating and interpreting intersection points.',
  ),
  suche: t(
    'Schnittpunkt zweier Geraden gleichsetzen Angebote vergleichen Tarif günstiger ab wann parallel identisch Kosten Grundgebühr',
    'punto de corte intersección de dos rectas igualar comparar ofertas tarifa más barato a partir de cuándo paralelas coincidentes costos cuota fija',
    'intersection of two lines set equal compare offers tariff cheaper from when on parallel identical costs fixed charge',
  ),
  merke: [
    { titel: t('Der Schnittpunkt', 'El punto de corte', 'The intersection point'), text: [
      t(r`Im **Schnittpunkt** haben beide Geraden dasselbe $x$ und dasselbe $y$. Setze deshalb die beiden Terme gleich. Für $y=2x-4$ und $y=-x+5$:`, r`En el **punto de corte**, las dos rectas tienen la misma $x$ y la misma $y$. Por eso se igualan las dos expresiones. Para $y=2x-4$ e $y=-x+5$:`, r`At the **intersection point** both lines have the same $x$ and the same $y$. So set the two expressions equal. For $y=2x-4$ and $y=-x+5$:`),
      r`$$-x+5=2x-4$$`, r`$$9=3x\RA x=3$$`,
      t(r`Setze $x=3$ in eine der Gleichungen ein: $2\mal3-4=2$. Der Schnittpunkt ist $\pt{S}{3}{2}$.`, r`Sustituye $x=3$ en una de las ecuaciones: $2\mal3-4=2$. El punto de corte es $\pt{S}{3}{2}$.`, r`Put $x=3$ into one of the equations: $2\mal3-4=2$. The intersection point is $\pt{S}{3}{2}$.`),
      { plot: { x: [-1, 6], y: [-2, 6], kurven: [{ f: (x) => 2 * x - 4 }, { f: (x) => -x + 5, stil: 'sek' }], punkte: [{ x: 3, y: 2, n: 'S', lage: 'o' }] }, alt: t('Zwei Geraden, eine steigend, eine fallend. Sie schneiden sich im Punkt S(3|2).', 'Dos rectas, una creciente y otra decreciente. Se cortan en el punto S(3; 2).', 'Two lines, one rising and one falling. They cross at the point S(3, 2).') },
    ] },
    { titel: t('Angebote vergleichen', 'Comparar ofertas', 'Comparing offers'), text: [
      t(r`Fester Betrag plus Preis pro Stück ergibt eine Gerade $y=mx+b$. **Vor** dem Schnittpunkt ist das Angebot mit dem kleineren festen Betrag günstiger, **danach** das mit dem kleineren Preis pro Stück. Ist ein Angebot bei beidem kleiner, ist es immer günstiger.`, r`Una cantidad fija más un precio por unidad da una recta $y=mx+b$. **Antes** del punto de corte conviene la oferta con la cantidad fija menor; **después**, la que tiene menor precio por unidad. Si una oferta es menor en las dos cosas, siempre conviene esa.`, r`A fixed amount plus a price per item gives a line $y=mx+b$. **Before** the intersection point, the offer with the smaller fixed amount is cheaper; **after** it, the one with the lower price per item. If one offer is lower on both, it is always cheaper.`),
    ] },
    { titel: t('Drei Möglichkeiten', 'Tres posibilidades', 'Three possibilities'), text: [
      t(r`Vergleiche bei beiden Geraden die Steigung $m$ und den Achsenabschnitt $b$:`, r`Compara en las dos rectas la pendiente $m$ y la ordenada al origen $b$:`, r`Compare the gradient $m$ and the intercept $b$ of the two lines:`),
      { tabelle: [[r`$m$`, r`$b$`, t('Bild', 'Dibujo', 'Graph')], [t('verschieden', 'distintas', 'different'), t('egal', 'da igual', 'any'), t('ein Punkt S', 'un punto S', 'one point S')], [t('gleich', 'iguales', 'equal'), t('verschieden', 'distintas', 'different'), t('parallel', 'paralelas', 'parallel')], [t('gleich', 'iguales', 'equal'), t('gleich', 'iguales', 'equal'), t('eine Gerade', 'una sola recta', 'just one line')]] },
    ] },
  ],
  beispiel: {
    aufgabe: [t(r`Eine Band sucht einen Proberaum. Raum $A$ kostet $18$ € im Monat und $6$ € pro Stunde. Raum $B$ kostet $4$ € im Monat und $9.50$ € pro Stunde. Ab wann lohnt sich Raum $A$?`, r`Una banda busca una sala de ensayo. La sala $A$ cuesta $18$ € al mes y $6$ € por hora. La sala $B$ cuesta $4$ € al mes y $9.50$ € por hora. ¿Desde cuándo conviene la sala $A$?`, r`A band is looking for a rehearsal room. Room $A$ costs $18$ € a month and $6$ € per hour. Room $B$ costs $4$ € a month and $9.50$ € per hour. From how many hours on is room $A$ the better choice?`)],
    schritte: [
      s(t('Gleichungen aufstellen', 'Plantear las ecuaciones', 'Set up the equations'), t(r`$x$ ist die Zahl der Stunden, $y$ der Preis in Euro:`, r`$x$ es el número de horas; $y$, el precio en euros:`, r`$x$ is the number of hours, $y$ the price in euros:`), r`$$y=6x+18$$`, r`$$y=9.5x+4$$`),
      s(t('Gleichsetzen', 'Igualar', 'Set equal'), r`$$9.5x+4=6x+18$$`, r`$$3.5x=14\RA x=4$$`),
      s(t('Preis berechnen', 'Calcular el precio', 'Work out the price'), r`$$6\mal4+18=42$$`),
      s(t('Deuten', 'Interpretar', 'Interpret'), t(r`Bei $4$ Stunden kosten beide $42$ €. Danach steigt $A$ langsamer.`, r`Con $4$ horas, las dos cuestan $42$ €. A partir de ahí, $A$ sube más despacio.`, r`At $4$ hours both cost $42$ €. After that, $A$ rises more slowly.`),
        { plot: { breit: true, x: [0, 9], y: [0, 80], sx: 1, sy: 10, achsen: ['h', '€'], kurven: [{ f: (x) => 6 * x + 18, von: 0, bis: 8.6, n: 'A', nx: 7.8, ny: 16 }, { f: (x) => 9.5 * x + 4, stil: 'sek', von: 0, bis: 7.7, n: 'B', nx: 6, ny: -20 }], punkte: [{ x: 4, y: 42, n: t('(4|42)', '(4; 42)', '(4, 42)'), lage: 'ru' }] }, alt: t('Zwei steigende Geraden für die Räume A und B. Sie schneiden sich bei 4 Stunden und 42 Euro.', 'Dos rectas crecientes para las salas A y B. Se cortan en 4 horas y 42 euros.', 'Two rising lines for rooms A and B. They cross at 4 hours and 42 euros.') }),
    ],
    antwort: t(r`Raum $A$ lohnt sich bei mehr als $4$ Stunden im Monat.`, r`La sala $A$ conviene con más de $4$ horas al mes.`, r`Room $A$ is the better choice for more than $4$ hours a month.`),
  },
  fehler: [
    { titel: t(r`Beim $x$ aufgehört`, r`Parar en la $x$`, r`Stopping at $x$`), text: [t(r`Ein Schnittpunkt hat zwei Koordinaten. Setze $x$ noch ein und schreibe $\pt{S}{x}{y}$.`, r`Un punto de corte tiene dos coordenadas. Falta sustituir $x$ y escribir $\pt{S}{x}{y}$.`, r`An intersection point has two coordinates. Put $x$ in as well and write $\pt{S}{x}{y}$.`)] },
    { titel: t('Die Seiten verwechselt', 'Confundir los lados', 'Mixing up the two sides'), text: [t(r`Weißt du nicht, welches Angebot nach dem Schnittpunkt günstiger ist? Setze eine Zahl ein, die sicher größer ist. Im Beispiel kosten $10$ Stunden $78$ € bei $A$ und $99$ € bei $B$.`, r`¿No sabes qué oferta conviene después del punto de corte? Prueba con un número claramente mayor. En el ejemplo, $10$ horas cuestan $78$ € en $A$ y $99$ € en $B$.`, r`Not sure which offer is cheaper after the intersection? Try a number that is clearly larger. In the example, $10$ hours cost $78$ € with $A$ and $99$ € with $B$.`)] },
    { titel: t('Euro und Cent gemischt', 'Mezclar euros y céntimos', 'Mixing euros and cents'), text: [t(r`Rechne vorher alles in dieselbe Einheit um: $30$ Cent sind $0.30$ €.`, r`Antes pasa todo a la misma unidad: $30$ céntimos son $0.30$ €.`, r`Change everything to the same unit first: $30$ cents are $0.30$ €.`)] },
  ],
  aufgaben: [
    { id: 'schnittpunkt', niveau: 1, punkte: 3, rechner: false,
      titel: t('Wo treffen sie sich?', '¿Dónde se encuentran?', 'Where do they meet?'),
      aufgabe: [t(r`Berechne den Schnittpunkt der Geraden $y=3x-5$ und $y=-2x+10$.`, r`Calcula el punto de corte de las rectas $y=3x-5$ e $y=-2x+10$.`, r`Work out the intersection point of the lines $y=3x-5$ and $y=-2x+10$.`)],
      felder: [
        zahl(r`$x=$`, 3, (m) => m.nullstellen((x) => 3 * x - 5 - (-2 * x + 10))[0], { fallen: [[15, t(r`$3x+2x=5x$. Addiere $2x$ auf beiden Seiten.`, r`$3x+2x=5x$. Suma $2x$ en ambos lados.`, r`$3x+2x=5x$. Add $2x$ on both sides.`), () => 15 / (3 - 2)], [1, t(r`$10+5=15$, nicht $10-5$.`, r`$10+5=15$, no $10-5$.`, r`$10+5=15$, not $10-5$.`), () => (10 - 5) / 5]] }),
        zahl(r`$y=$`, 4, (m) => 3 * m.nullstellen((x) => 5 * x - 15)[0] - 5, { fallen: [[14, t(r`$-5$ wird abgezogen, nicht addiert.`, r`El $5$ se resta, no se suma.`, r`The $5$ is subtracted, not added.`), () => 9 + 5]] }),
      ],
      tipp: t(r`Setze beide Terme gleich. Mit der zweiten Geraden kannst du $y$ kontrollieren.`, r`Iguala las dos expresiones. Con la segunda recta puedes comprobar $y$.`, r`Set the two expressions equal. You can check $y$ with the second line.`),
      schritte: [
        s(t('Gleichsetzen', 'Igualar', 'Set equal'), r`$$-2x+10=3x-5$$`, r`$$15=5x\RA x=3$$`),
        s(t('Einsetzen', 'Sustituir', 'Substitute'), r`$$3\mal3-5=4$$`, t(r`Kontrolle: $-2\mal3+10=4$. Der Schnittpunkt ist $\pt{S}{3}{4}$.`, r`Comprobación: $-2\mal3+10=4$. El punto de corte es $\pt{S}{3}{4}$.`, r`Check: $-2\mal3+10=4$. The intersection point is $\pt{S}{3}{4}$.`)),
      ] },
    { id: 'kopfhoerer', niveau: 1, punkte: 4, rechner: false,
      titel: t('Der Vorsprung schrumpft', 'La ventaja se reduce', 'The lead is shrinking'),
      aufgabe: [t(r`Zwei Kopfhörer werden gleichzeitig eingeschaltet. Kopfhörer $A$ ist zu $\pz{100}$ geladen und verliert pro Stunde $8$ Prozentpunkte. Kopfhörer $B$ ist nur zu $\pz{76}$ geladen, verliert aber nur $5$ Prozentpunkte pro Stunde.`, r`Dos audífonos se encienden a la vez. Los audífonos $A$ tienen $\pz{100}$ de carga y pierden $8$ puntos porcentuales por hora. Los audífonos $B$ solo tienen $\pz{76}$, pero pierden $5$ puntos porcentuales por hora.`, r`Two pairs of headphones are switched on at the same time. Pair $A$ is $\pz{100}$ charged and loses $8$ percentage points per hour. Pair $B$ is only $\pz{76}$ charged but loses only $5$ percentage points per hour.`),
        { plot: { breit: true, x: [0, 16], y: [0, 100], sx: 2, sy: 20, achsen: ['h', '%'], kurven: [{ f: (x) => 100 - 8 * x, von: 0, bis: 12.5, n: 'A', nx: 2.4, ny: 0 }, { f: (x) => 76 - 5 * x, stil: 'sek', von: 0, bis: 15.2, n: 'B', nx: 1.6, ny: 28 }] }, alt: t('Zwei fallende Geraden für den Ladestand. A beginnt bei 100, B bei 76. Sie kreuzen sich zwischen 7 und 9 Stunden.', 'Dos rectas decrecientes para la carga. A empieza en 100 y B en 76. Se cruzan entre 7 y 9 horas.', 'Two falling lines for the charge. A starts at 100, B at 76. They cross between 7 and 9 hours.') }],
      felder: [
        zahl(t('Nach wie vielen Stunden sind beide gleich voll?', '¿A las cuántas horas tienen la misma carga?', 'After how many hours do both have the same charge?'), 8, (m) => m.nullstellen((x) => 100 - 8 * x - (76 - 5 * x), 0, 15)[0], { fallen: [[24, t(r`$24$ ist der Vorsprung am Anfang. Pro Stunde schrumpft er um $3$.`, r`$24$ es la ventaja inicial. Cada hora se reduce en $3$.`, r`$24$ is the lead at the start. It shrinks by $3$ every hour.`), () => 100 - 76]] }),
        zahl(t('Wie viel Prozent sind es dann?', '¿Qué porcentaje es?', 'What percentage is that?'), 36, () => { let a = 100; for (let i = 0; i < 8; i++) a -= 8; return a; }, { einheit: '%', fallen: [[64, t(r`So viel ist verbraucht, nicht übrig.`, r`Eso es lo gastado, no lo que queda.`, r`That is what has been used, not what is left.`), () => 8 * 8]] }),
        wahl(t(r`Wer hat nach $10$ Stunden mehr Ladung?`, r`¿Cuáles tienen más carga a las $10$ horas?`, r`Which pair has more charge after $10$ hours?`), [r`$A$`, r`$B$`, t('beide gleich', 'las dos igual', 'both the same')], 1, () => { const a = 100 - 80, b = 76 - 50; return a > b ? 0 : b > a ? 1 : 2; }, { warum: [t(r`Rechne nach: $A$ hat dann noch $\pz{20}$.`, r`Calcula: a $A$ le queda $\pz{20}$.`, r`Work it out: $A$ then has $\pz{20}$ left.`), null, t(r`Gleich sind sie nur nach $8$ Stunden.`, r`Solo son iguales a las $8$ horas.`, r`They are only equal after $8$ hours.`)] }),
      ],
      tipp: t(r`$A$ hat am Anfang $24$ Prozentpunkte mehr. Um wie viel schrumpft dieser Vorsprung in jeder Stunde?`, r`$A$ empieza con $24$ puntos porcentuales más. ¿Cuánto se reduce esa ventaja cada hora?`, r`$A$ starts with $24$ percentage points more. By how much does this lead shrink every hour?`),
      schritte: [
        s(t('Gleichungen', 'Ecuaciones', 'Equations'), r`$$A:\;y=-8x+100$$`, r`$$B:\;y=-5x+76$$`),
        s(t('Gleichsetzen', 'Igualar', 'Set equal'), r`$$-5x+76=-8x+100$$`, r`$$3x=24\RA x=8$$`, r`$$100-8\mal8=36$$`),
        s(t(r`Nach $10$ Stunden`, r`A las $10$ horas`, r`After $10$ hours`), t(r`$A$ hat noch $\pz{20}$, $B$ noch $\pz{26}$. Jetzt liegt $B$ vorn.`, r`A $A$ le queda $\pz{20}$ y a $B$, $\pz{26}$. Ahora $B$ va por delante.`, r`$A$ has $\pz{20}$ left, $B$ has $\pz{26}$. Now $B$ is ahead.`)),
      ] },
    { id: 'buttons', niveau: 2, punkte: 4, rechner: false,
      titel: t('Buttons für den Tag der offenen Tür', 'Pines para el día de puertas abiertas', 'Badges for the open day'),
      aufgabe: [t(r`Die Schülerzeitung braucht $60$ Buttons. Fertig gekauft kostet ein Button $0.70$ €. Mit einer geliehenen Presse kostet das Material nur $0.30$ € pro Button, aber für die Presse kommt eine Leihgebühr dazu.`, r`El periódico escolar necesita $60$ pines. Comprados hechos, cuestan $0.70$ € cada uno. Con una prensa alquilada, el material cuesta solo $0.30$ € por pin, pero hay que pagar además el alquiler de la prensa.`, r`The school newspaper needs $60$ badges. Ready-made, a badge costs $0.70$ €. With a hired press, the materials cost only $0.30$ € per badge, but there is a hire charge for the press on top.`)],
      felder: [
        zahl(t(r`Wie hoch darf die Leihgebühr sein, damit beides bei $60$ Buttons gleich viel kostet?`, r`¿Cuánto debe costar el alquiler para que las dos opciones cuesten lo mismo con $60$ pines?`, r`What must the hire charge be so that both options cost the same for $60$ badges?`), 24, () => (60 * 70 - 60 * 30) / 100, { einheit: '€', fallen: [[42, t(r`$42$ € kosten die fertigen Buttons. Zieh noch das Material ab.`, r`$42$ € cuestan los pines hechos. Falta restar el material.`, r`$42$ € is the price of the ready-made badges. You still need to subtract the materials.`), () => 60 * 0.7]] }),
        zahl(t(r`Der Copyshop verleiht die Presse für $18$ €. Bei wie vielen Buttons wären beide Wege gleich teuer?`, r`El centro de copiado alquila la prensa por $18$ €. ¿Con cuántos pines costarían lo mismo las dos opciones?`, r`The copy shop hires out the press for $18$ €. For how many badges would both options cost the same?`), 45, (m) => m.nullstellen((x) => 18 + 0.3 * x - 0.7 * x, 0, 200)[0], { fallen: [[18, t(r`Teile durch den Unterschied $0.40$ €, nicht durch $1$ €.`, r`Divide entre la diferencia, $0.40$ €, no entre $1$ €.`, r`Divide by the difference of $0.40$ €, not by $1$ €.`), () => 18 / (0.3 + 0.7)], [60, t(r`$0.30$ € kostet das Material. Gespart werden $0.40$ € pro Button.`, r`$0.30$ € es el material. Lo que se ahorra son $0.40$ € por pin.`, r`$0.30$ € is the cost of the materials. The saving is $0.40$ € per badge.`), () => 18 / 0.3]] }),
        wahl(t(r`Am Ende werden nur $40$ Buttons gebraucht. Was ist dann günstiger?`, r`Al final solo se necesitan $40$ pines. ¿Qué es más barato entonces?`, r`In the end only $40$ badges are needed. What is cheaper then?`), [t(r`selbst pressen für $18$ € Leihgebühr`, r`hacerlos con la prensa alquilada por $18$ €`, r`using the press hired for $18$ €`), t('fertig kaufen', 'comprarlos hechos', 'buying ready-made')], 1, () => (18 + 40 * 0.3 < 40 * 0.7 ? 0 : 1), { warum: [t(r`$40$ liegt vor dem Schnittpunkt. Die Leihgebühr lohnt sich dort noch nicht.`, r`$40$ está antes del punto de corte. Ahí el alquiler todavía no compensa.`, r`$40$ is before the intersection point. The hire charge does not pay off yet.`), null] }),
      ],
      tipp: t('Jeder selbst gemachte Button spart 0.40 €. Damit muss die Leihgebühr bezahlt werden.', 'Cada pin hecho con la prensa ahorra 0.40 €. Con eso hay que pagar el alquiler.', 'Every home-made badge saves 0.40 €. That has to pay for the hire charge.'),
      schritte: [
        s(t(r`$60$ Buttons`, r`$60$ pines`, r`$60$ badges`), t(r`Fertig kosten sie $42$ €, das Material kostet $18$ €:`, r`Hechos cuestan $42$ €; el material, $18$ €:`, r`Ready-made they cost $42$ €, the materials cost $18$ €:`), r`$$\begin{aligned}&0.7\mal60-0.3\mal60\\&=42-18=24\end{aligned}$$`),
        s(t('Gleichsetzen', 'Igualar', 'Set equal'), r`$$0.7x=0.3x+18$$`, r`$$0.4x=18\RA x=45$$`),
        s(t(r`$40$ Buttons`, r`$40$ pines`, r`$40$ badges`), t('Presse:', 'Con la prensa:', 'Press:'), r`$$0.3\mal40+18=30$$`, t('Kaufen:', 'Comprados:', 'Buying:'), r`$$0.7\mal40=28$$`),
      ] },
    { id: 'lage', niveau: 2, punkte: 3, rechner: false,
      titel: t('Schneiden sie sich überhaupt?', '¿Llegan a cortarse?', 'Do they cross at all?'),
      aufgabe: [t('Entscheide, wie die beiden Geraden liegen. Zeichnen ist nicht nötig.', 'Decide cómo están situadas las dos rectas. No hace falta dibujar.', 'Decide how the two lines lie. You do not need to draw them.')],
      felder: [
        wahl(t(r`$y=2x+1$ und $y=2x-4$`, r`$y=2x+1$ e $y=2x-4$`, r`$y=2x+1$ and $y=2x-4$`), LAGE, 0, () => lage((x) => 2 * x + 1, (x) => 2 * x - 4), { warum: [null, t(r`Beide steigen gleich stark. Der Abstand bleibt immer $5$.`, r`Las dos suben igual. La distancia siempre es $5$.`, r`Both rise equally fast. The gap is always $5$.`), t('Die Achsenabschnitte sind verschieden.', 'Las ordenadas al origen son distintas.', 'The intercepts are different.')] }),
        wahl(t(r`$y=x$ und $y=-x$`, r`$y=x$ e $y=-x$`, r`$y=x$ and $y=-x$`), LAGE, 1, () => lage((x) => x, (x) => -x), { warum: [t(r`$1$ und $-1$ sind verschiedene Steigungen.`, r`$1$ y $-1$ son pendientes distintas.`, r`$1$ and $-1$ are different gradients.`), null, t(r`Setze $x=1$ ein.`, r`Sustituye $x=1$.`, r`Put in $x=1$.`)] }),
        wahl(t(r`$y=0.25x+2$ und $y=\frac{x+8}{4}$`, r`$y=0.25x+2$ e $y=\frac{x+8}{4}$`, r`$y=0.25x+2$ and $y=\frac{x+8}{4}$`), LAGE, 2, () => lage((x) => 0.25 * x + 2, (x) => (x + 8) / 4), { warum: [t(r`Teile auch die $8$ durch $4$.`, r`Divide también el $8$ entre $4$.`, r`Divide the $8$ by $4$ as well.`), t('Forme die zweite Gleichung um und vergleiche.', 'Transforma la segunda ecuación y compara.', 'Rewrite the second equation and compare.'), null] }),
      ],
      tipp: t(r`Vergleiche zuerst $m$. Nur wenn $m$ gleich ist, musst du auf $b$ schauen.`, r`Compara primero $m$. Solo si $m$ es igual tienes que mirar $b$.`, r`Compare $m$ first. Only if $m$ is the same do you need to look at $b$.`),
      schritte: [
        s(t('Erstes Paar', 'Primer par', 'First pair'), t(r`Beide haben die Steigung $2$, aber die Achsenabschnitte $1$ und $-4$. Sie sind parallel.`, r`Las dos tienen pendiente $2$, pero ordenadas $1$ y $-4$. Son paralelas.`, r`Both have gradient $2$, but the intercepts are $1$ and $-4$. They are parallel.`)),
        s(t('Zweites Paar', 'Segundo par', 'Second pair'), t(r`Die Steigungen $1$ und $-1$ sind verschieden. Der Schnittpunkt ist $\pt{}{0}{0}$.`, r`Las pendientes $1$ y $-1$ son distintas. El punto de corte es $\pt{}{0}{0}$.`, r`The gradients $1$ and $-1$ are different. The intersection point is $\pt{}{0}{0}$.`)),
        s(t('Drittes Paar', 'Tercer par', 'Third pair'), r`$$\frac{x+8}{4}=\frac{x}{4}+\frac{8}{4}=0.25x+2$$`, t('Es ist dieselbe Gerade.', 'Es la misma recta.', 'It is the same line.')),
      ] },
    { id: 'aufholen', niveau: 2, punkte: 3, rechner: false,
      titel: t('Ole holt auf', 'Ole va ganando terreno', 'Ole is catching up'),
      aufgabe: [t(r`Romy hat $90$ € gespart und legt jede Woche $12$ € dazu. Ole hat erst $30$ €, legt aber jede Woche $20$ € dazu. Beide sparen immer am Sonntag.`, r`Romy tiene ahorrados $90$ € y añade $12$ € cada semana. Ole solo tiene $30$ €, pero añade $20$ € cada semana. Los dos ahorran siempre el domingo.`, r`Romy has saved $90$ € and adds $12$ € every week. Ole has only $30$ € so far but adds $20$ € every week. Both always save on Sundays.`)],
      felder: [
        zahl(t(r`Setzt man $90+12x=30+20x$, kommt heraus: $x=$`, r`Si se plantea $90+12x=30+20x$, sale $x=$`, r`If you set $90+12x=30+20x$, you get $x=$`), 7.5, (m) => m.nullstellen((x) => 90 + 12 * x - 30 - 20 * x)[0], { fallen: [[15, t(r`Der Unterschied am Anfang ist $60$ €, nicht $120$ €.`, r`La diferencia inicial es $60$ €, no $120$ €.`, r`The difference at the start is $60$ €, not $120$ €.`), () => (90 + 30) / 8]] }),
        zahl(t('Nach wie vielen Wochen hat Ole zum ersten Mal mehr als Romy?', '¿A las cuántas semanas tiene Ole por primera vez más que Romy?', 'After how many weeks does Ole have more than Romy for the first time?'), 8, () => { let n = 0, a = 90, b = 30; while (b <= a) { a += 12; b += 20; n++; } return n; }, { fallen: [[7, t(r`Nach $7$ Wochen hat Romy $174$ € und Ole $170$ €.`, r`A las $7$ semanas, Romy tiene $174$ € y Ole, $170$ €.`, r`After $7$ weeks Romy has $174$ € and Ole $170$ €.`), () => Math.floor(7.5)]] }),
        zahl(t(r`Wie groß ist Oles Vorsprung nach $10$ Wochen?`, r`¿Cuánta ventaja lleva Ole a las $10$ semanas?`, r`How large is Ole’s lead after $10$ weeks?`), 20, () => 30 + 200 - (90 + 120), { einheit: '€', fallen: [[80, t(r`Romy hatte am Anfang $60$ € mehr.`, r`Romy empezó con $60$ € más.`, r`Romy had $60$ € more at the start.`), () => 10 * 8]] }),
      ],
      tipp: t('Halbe Wochen gibt es hier nicht: Es wird nur sonntags gespart.', 'Aquí no hay medias semanas: solo se ahorra los domingos.', 'There are no half weeks here: they only save on Sundays.'),
      schritte: [
        s(t('Lösen', 'Resolver', 'Solve'), r`$$90+12x=30+20x$$`, r`$$60=8x\RA x=7.5$$`),
        s(t('Deuten', 'Interpretar', 'Interpret'), t(r`Nach $7$ Wochen liegt noch Romy vorn: $174$ € gegen $170$ €. Nach $8$ Wochen hat Ole $190$ € und Romy $186$ €.`, r`A las $7$ semanas, Romy sigue por delante: $174$ € contra $170$ €. A las $8$ semanas, Ole tiene $190$ € y Romy, $186$ €.`, r`After $7$ weeks Romy is still ahead: $174$ € against $170$ €. After $8$ weeks Ole has $190$ € and Romy has $186$ €.`)),
        s(t(r`Nach $10$ Wochen`, r`A las $10$ semanas`, r`After $10$ weeks`), r`$$30+20\mal10=230$$`, r`$$90+12\mal10=210$$`, r`$$230-210=20$$`),
      ] },
    { id: 'dreieck', niveau: 3, punkte: 4, rechner: false,
      titel: t('Zwei Geraden und die y-Achse', 'Dos rectas y el eje y', 'Two lines and the y-axis'),
      aufgabe: [t(r`Die Geraden $f$ mit $y=0.5x+2$ und $g$ mit $y=-x+11$ bilden zusammen mit der $y$-Achse ein Dreieck.`, r`Las rectas $f$, de ecuación $y=0.5x+2$, y $g$, de ecuación $y=-x+11$, forman un triángulo con el eje $y$.`, r`The lines $f$ with $y=0.5x+2$ and $g$ with $y=-x+11$ form a triangle together with the $y$-axis.`),
        { plot: { x: [-1, 12], y: [-1, 12], kurven: [{ f: (x) => 0.5 * x + 2, n: 'f', nx: 10, ny: 18 }, { f: (x) => -x + 11, stil: 'sek', n: 'g', nx: 9, ny: -2 }], flaechen: [{ f: (x) => -x + 11, g: (x) => 0.5 * x + 2, von: 0, bis: 6 }] }, alt: t('Steigende Gerade f und fallende Gerade g. Das Dreieck zwischen ihnen und der y-Achse ist markiert.', 'Recta creciente f y recta decreciente g. El triángulo entre ellas y el eje y está marcado.', 'Rising line f and falling line g. The triangle between them and the y-axis is shaded.') }],
      felder: [
        zahl(t(r`Schnittpunkt: $x=$`, r`Punto de corte: $x=$`, r`Intersection point: $x=$`), 6, (m) => m.nullstellen((x) => 0.5 * x + 2 - (-x + 11))[0], { fallen: [[18, t(r`$0.5x+x=1.5x$, nicht $0.5x$.`, r`$0.5x+x=1.5x$, no $0.5x$.`, r`$0.5x+x=1.5x$, not $0.5x$.`), () => 9 / 0.5]] }),
        zahl(t(r`Schnittpunkt: $y=$`, r`Punto de corte: $y=$`, r`Intersection point: $y=$`), 5, () => 11 - 6),
        zahl(t('Flächeninhalt des Dreiecks in Kästchen', 'Área del triángulo en cuadritos', 'Area of the triangle in grid squares'), 27, (m) => m.integral((x) => -x + 11 - (0.5 * x + 2), 0, 6), { fallen: [[54, t('Ein Dreieck ist die Hälfte eines Rechtecks.', 'Un triángulo es la mitad de un rectángulo.', 'A triangle is half of a rectangle.'), () => 9 * 6], [22.5, t(r`Die Höhe liegt waagerecht: Es ist das $x$ des Schnittpunkts.`, r`La altura es horizontal: es la $x$ del punto de corte.`, r`The height is horizontal: it is the $x$ of the intersection point.`), () => (9 * 5) / 2]] }),
      ],
      tipp: t(r`Nimm das Stück auf der $y$-Achse als Grundseite. Es reicht von $2$ bis $11$.`, r`Toma como base el trozo del eje $y$. Va de $2$ a $11$.`, r`Use the piece of the $y$-axis as the base. It goes from $2$ to $11$.`),
      schritte: [
        s(t('Schnittpunkt', 'Punto de corte', 'Intersection point'), r`$$-x+11=0.5x+2$$`, r`$$9=1.5x\RA x=6$$`, r`$$-6+11=5$$`),
        s(t('Grundseite und Höhe', 'Base y altura', 'Base and height'), t(r`Grundseite auf der $y$-Achse: $11-2=9$. Die Höhe ist der Abstand des Schnittpunkts von der $y$-Achse, also $6$.`, r`Base sobre el eje $y$: $11-2=9$. La altura es la distancia del punto de corte al eje $y$, es decir, $6$.`, r`Base on the $y$-axis: $11-2=9$. The height is the distance of the intersection point from the $y$-axis, which is $6$.`)),
        s(t('Fläche', 'Área', 'Area'), r`$$\frac{9\mal6}{2}=27$$`),
      ] },
  ],
};
