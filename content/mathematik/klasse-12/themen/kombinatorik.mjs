import { t, r, s, zahl } from '../../../helfer.mjs';

// Planungsgruppe: Nummern 0 bis 5 sind Jugendliche, 6 bis 9 Lehrkräfte
const lehrkraefte = (l) => l.filter((i) => i > 5).length;

export default {
  id: 'kombinatorik', reihe: 110, bereich: 'stochastik', farbe: 'ocker', vorher: ['klasse-11/laplace'],
  slug: t('kombinatorik', 'combinatoria', 'combinatorics'),
  titel: t('Kombinatorik', 'Combinatoria', 'Combinatorics'),
  kurz: t(
    'Möglichkeiten zählen: mit oder ohne Reihenfolge, mit oder ohne Wiederholung.',
    'Contar posibilidades: con o sin orden, con o sin repetición.',
    'Counting possibilities: with or without order, with or without repetition.',
  ),
  suche: t(
    'Anzahl der Möglichkeiten Fakultät Binomialkoeffizient n über k Permutation Variation Auswahl Zählprinzip Anordnung',
    'número de posibilidades factorial coeficiente binomial n sobre k permutación variación combinación principio multiplicativo',
    'number of possibilities factorial binomial coefficient n choose k permutation combination selection counting principle arrangement',
  ),
  merke: [
    { titel: t('Stufe für Stufe multiplizieren', 'Multiplicar etapa por etapa', 'Multiply stage by stage'), text: [t(
      r`Triffst du mehrere Entscheidungen nacheinander, multiplizierst du die Anzahlen. Sind bei jeder von $k$ Stellen dieselben $n$ Zeichen erlaubt, gibt es $n^k$ Möglichkeiten.`,
      r`Si tomas varias decisiones seguidas, multiplica las cantidades. Si en cada uno de $k$ lugares se permiten los mismos $n$ signos, hay $n^k$ posibilidades.`,
      r`If you make several decisions one after another, multiply the numbers. If the same $n$ symbols are allowed in each of $k$ places, there are $n^k$ possibilities.`)] },
    { titel: t('Ohne Wiederholung, mit Reihenfolge', 'Sin repetición, con orden', 'No repetition, order matters'), text: [
      t(r`Mit jeder Stufe steht ein Ding weniger zur Wahl. Drei von fünf in einer Reihe: $5\mal4\mal3=60$. Für $n$ verschiedene Dinge gibt es $n!$ Reihenfolgen (gelesen „$n$ Fakultät“):`, r`En cada etapa queda una cosa menos para elegir. Tres de cinco en fila: $5\mal4\mal3=60$. Para $n$ cosas distintas hay $n!$ órdenes (se lee «$n$ factorial»):`, r`At each stage there is one item fewer to choose from. Three out of five in a row: $5\mal4\mal3=60$. $n$ different items can be ordered in $n!$ ways (read “$n$ factorial”):`),
      r`$$n!=n\mal(n-1)\mal\ldots\mal2\mal1$$`,
    ] },
    { titel: t('Ohne Wiederholung, ohne Reihenfolge', 'Sin repetición, sin orden', 'No repetition, order does not matter'), text: [
      t(r`Zähle erst mit Reihenfolge und teile dann durch die $k!$ Reihenfolgen derselben Auswahl. Das ergibt den Binomialkoeffizienten „$n$ über $k$“:`, r`Cuenta primero con orden y luego divide entre los $k!$ órdenes de la misma selección. Así se obtiene el coeficiente binomial «$n$ sobre $k$»:`, r`First count with order, then divide by the $k!$ orders of the same selection. This gives the binomial coefficient “$n$ choose $k$”:`),
      r`$$\binom{n}{k}=\frac{n!}{k!\mul(n-k)!}$$`,
      t(r`Dabei ist $0!=1$ festgelegt. Deshalb gilt $\binom{n}{0}=\binom{n}{n}=1$.`, r`Se define $0!=1$. Por eso, $\binom{n}{0}=\binom{n}{n}=1$.`, r`By definition, $0!=1$. That is why $\binom{n}{0}=\binom{n}{n}=1$.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(
      r`Eine Eisdiele hat $8$ Sorten. In einen Becher kommen $3$ Kugeln verschiedener Sorten. Wie viele verschiedene Becher sind möglich?`,
      r`Una heladería tiene $8$ sabores. En un vaso van $3$ bolas de sabores distintos. ¿Cuántos vasos diferentes son posibles?`,
      r`An ice cream parlour has $8$ flavours. A tub holds $3$ scoops of different flavours. How many different tubs are possible?`)],
    schritte: [
      s(t('Zwei Fragen klären', 'Aclarar dos preguntas', 'Settle two questions'), t('Wiederholung? Nein, die Sorten sind verschieden. Reihenfolge? Nein, im Becher liegen die Kugeln durcheinander.', '¿Repetición? No, los sabores son distintos. ¿Orden? No, en el vaso las bolas están mezcladas.', 'Repetition? No, the flavours are different. Order? No, the scoops are all jumbled up in the tub.')),
      s(t('Erst mit Reihenfolge zählen', 'Contar primero con orden', 'First count with order'), r`$$8\mal7\mal6=336$$`),
      s(t('Durch die Reihenfolgen teilen', 'Dividir entre los órdenes', 'Divide by the number of orders'), t(r`Jeder Becher wurde $3!=6$ Mal gezählt:`, r`Cada vaso se contó $3!=6$ veces:`, r`Every tub was counted $3!=6$ times:`), r`$$\binom{8}{3}=\frac{336}{6}=56$$`),
    ],
    antwort: t(r`Es sind $56$ verschiedene Becher möglich.`, r`Son posibles $56$ vasos diferentes.`, r`There are $56$ different tubs.`),
  },
  fehler: [
    { titel: t('Reihenfolge mitgezählt', 'Contar el orden de más', 'Counting the order by mistake'), text: [t(
      'Frage dich: Entsteht etwas Neues, wenn ich zwei Dinge vertausche? Wenn nicht, musst du noch teilen.',
      'Pregúntate: ¿sale algo nuevo si intercambio dos cosas? Si no, todavía tienes que dividir.',
      'Ask yourself: do I get something new if I swap two items? If not, you still have to divide.')] },
    { titel: t('Addieren statt multiplizieren', 'Sumar en vez de multiplicar', 'Adding instead of multiplying'), text: [t(
      '„Und dann“ bedeutet multiplizieren. „Entweder oder“ bedeutet addieren, wenn sich die Fälle ausschließen.',
      '«Y después» significa multiplicar. «O bien» significa sumar, si los casos se excluyen.',
      '“And then” means multiply. “Either or” means add, as long as the cases exclude each other.')] },
    { titel: t('Fakultäten kürzen wie Brüche', 'Simplificar factoriales como números', 'Cancelling factorials like numbers'), text: [t(
      r`$\frac{6!}{3!}$ ist nicht $2!$. Schreibe die Faktoren aus: $\frac{6!}{3!}=6\mal5\mal4=120$.`,
      r`$\frac{6!}{3!}$ no es $2!$. Escribe los factores: $\frac{6!}{3!}=6\mal5\mal4=120$.`,
      r`$\frac{6!}{3!}$ is not $2!$. Write out the factors: $\frac{6!}{3!}=6\mal5\mal4=120$.`)] },
  ],
  aufgaben: [
    {
      id: 'fakultaet-im-kopf', niveau: 1, punkte: 3, rechner: false,
      titel: t('Geschickt kürzen', 'Simplificar con habilidad', 'Cancelling cleverly'),
      aufgabe: [t('Berechne ohne Taschenrechner. Kürze, bevor du multiplizierst.', 'Calcula sin calculadora. Simplifica antes de multiplicar.', 'Work these out without a calculator. Cancel before you multiply.')],
      felder: [
        zahl(r`$\frac{6!}{4!}=$`, 30, (m) => m.anzahl(6, 2), { fallen: [[1.5, t(r`$\frac{6!}{4!}$ ist nicht $\frac64$. Schreibe die Faktoren aus.`, r`$\frac{6!}{4!}$ no es $\frac64$. Escribe los factores.`, r`$\frac{6!}{4!}$ is not $\frac64$. Write out the factors.`), () => 6 / 4]] }),
        zahl(r`$\binom{7}{2}=$`, 21, (m) => m.anzahl(7, 2, { ordnung: false }), { fallen: [[42, t(r`Teile noch durch $2!$.`, r`Falta dividir entre $2!$.`, r`You still have to divide by $2!$.`), (m) => m.anzahl(7, 2)]] }),
        zahl(r`$\binom{40}{39}=$`, 40, (m) => m.anzahl(40, 1, { ordnung: false })),
      ],
      tipp: t(r`Bei der letzten Aufgabe: $39$ auswählen heißt, genau ein Ding wegzulassen.`, r`En el último: elegir $39$ significa dejar fuera exactamente una cosa.`, r`For the last one: choosing $39$ means leaving out exactly one item.`),
      schritte: [
        s(t('Fakultäten kürzen', 'Simplificar los factoriales', 'Cancel the factorials'), r`$$\frac{6!}{4!}=6\mal5=30$$`),
        s(t('Binomialkoeffizient', 'Coeficiente binomial', 'Binomial coefficient'), r`$$\binom{7}{2}=\frac{7\mal6}{2\mal1}=21$$`),
        s(t('Umgekehrt denken', 'Pensar al revés', 'Think the other way round'), t(r`Wer $39$ von $40$ auswählt, lässt ein Ding weg. Dafür gibt es $40$ Möglichkeiten:`, r`Quien elige $39$ de $40$ deja fuera una cosa. Para eso hay $40$ posibilidades:`, r`Choosing $39$ out of $40$ means leaving one item out. There are $40$ ways to do that:`), r`$$\binom{40}{39}=\binom{40}{1}=40$$`),
      ],
    },
    {
      id: 'morsezeichen', niveau: 1, punkte: 3, rechner: false,
      titel: t('Punkt oder Strich', 'Punto o raya', 'Dot or dash'),
      aufgabe: [t(
        r`Ein Morsezeichen ist eine Folge aus Punkten und Strichen. „Punkt, Strich“ und „Strich, Punkt“ sind verschiedene Zeichen.`,
        r`Un signo morse es una sucesión de puntos y rayas. «Punto, raya» y «raya, punto» son signos distintos.`,
        r`A Morse character is a sequence of dots and dashes. “Dot, dash” and “dash, dot” are different characters.`)],
      felder: [
        zahl(t(r`Folgen mit genau $4$ Punkten oder Strichen insgesamt`, r`Sucesiones con exactamente $4$ puntos o rayas en total`, r`Sequences with exactly $4$ dots or dashes in total`), 16, (m) => m.anzahl(2, 4, { zurueck: true }), { fallen: [[8, t(r`Multipliziere für jede Stelle mit $2$, statt $4\mal2$ zu rechnen.`, r`Multiplica por $2$ en cada lugar en vez de calcular $4\mal2$.`, r`Multiply by $2$ for each place instead of working out $4\mal2$.`), () => 4 * 2]] }),
        zahl(t(r`Folgen mit mindestens $1$ und höchstens $4$ Punkten oder Strichen`, r`Sucesiones con al menos $1$ y como máximo $4$ puntos o rayas`, r`Sequences with at least $1$ and at most $4$ dots or dashes`), 30, (m) => [1, 2, 3, 4].reduce((n, k) => n + m.anzahl(2, k, { zurueck: true }), 0), { fallen: [[16, t('Auch kürzere Folgen zählen mit.', 'Las sucesiones más cortas también cuentan.', 'Shorter sequences count as well.'), () => 2 ** 4]] }),
      ],
      tipp: t('An jeder Stelle gibt es dieselben zwei Möglichkeiten. Verschiedene Längen schließen sich aus.', 'En cada lugar hay las mismas dos posibilidades. Las distintas longitudes se excluyen entre sí.', 'There are the same two options in every place. Different lengths exclude each other.'),
      schritte: [
        s(t('Vier Stellen', 'Cuatro lugares', 'Four places'), t('Wiederholung ist erlaubt und die Reihenfolge zählt:', 'Se permite repetir y el orden importa:', 'Repetition is allowed and order matters:'), r`$$2\mal2\mal2\mal2=2^4=16$$`),
        s(t('Alle Längen', 'Todas las longitudes', 'All lengths'), t('Eine Folge hat genau eine Länge. Deshalb darfst du addieren:', 'Una sucesión tiene una sola longitud. Por eso puedes sumar:', 'A sequence has exactly one length. That is why you can add:'), r`$$2^1+2^2+2^3+2^4=30$$`),
      ],
    },
    {
      id: 'jeder-gegen-jeden', niveau: 2, punkte: 4, rechner: false,
      titel: t('Jeder gegen jeden', 'Todos contra todos', 'Everyone plays everyone'),
      aufgabe: [t(
        r`Bei einem Tischtennisturnier spielt jede Person genau einmal gegen jede andere.`,
        r`En un torneo de tenis de mesa, cada persona juega exactamente una vez contra cada una de las demás.`,
        r`In a table tennis tournament each person plays every other person exactly once.`)],
      felder: [
        zahl(t(r`Anzahl der Spiele bei $10$ Personen`, r`Número de partidos con $10$ personas`, r`Number of matches with $10$ people`), 45, (m) => m.anzahl(10, 2, { ordnung: false }), { fallen: [[90, t('So zählst du jedes Spiel doppelt.', 'Así cuentas cada partido dos veces.', 'This counts every match twice.'), (m) => m.anzahl(10, 2)], [100, t('Niemand spielt gegen sich selbst.', 'Nadie juega contra sí mismo.', 'Nobody plays against themselves.'), (m) => m.anzahl(10, 2, { zurueck: true })]] }),
        zahl(t(r`Es gab insgesamt $28$ Spiele. Anzahl der Personen`, r`Hubo $28$ partidos en total. Número de personas`, r`There were $28$ matches in total. Number of people`), 8, (m) => m.erste((n) => n > 1 && Number.isInteger(n) && m.anzahl(n, 2, { ordnung: false }) === 28)),
      ],
      tipp: t('Ein Spiel ist eine Auswahl von zwei Personen. Spielt die Reihenfolge eine Rolle?', 'Un partido es una selección de dos personas. ¿Importa el orden?', 'A match is a selection of two people. Does the order matter?'),
      schritte: [
        s(t('Zwei aus zehn', 'Dos de diez', 'Two out of ten'), r`$$\binom{10}{2}=\frac{10\mal9}{2}=45$$`),
        s(t('Rückwärts rechnen', 'Calcular al revés', 'Work backwards'), t(r`Bei $n$ Personen sind es $\frac{n(n-1)}{2}$ Spiele. Das soll $28$ sein:`, r`Con $n$ personas hay $\frac{n(n-1)}{2}$ partidos. Eso debe ser $28$:`, r`With $n$ people there are $\frac{n(n-1)}{2}$ matches. This should be $28$:`), r`$$n\mul(n-1)=56$$`, t(r`Zwei aufeinanderfolgende Zahlen mit dem Produkt $56$ sind $7$ und $8$. Also waren es $8$ Personen.`, r`Dos números consecutivos con producto $56$ son $7$ y $8$. Por tanto, eran $8$ personas.`, r`Two consecutive numbers with product $56$ are $7$ and $8$. So there were $8$ people.`)),
      ],
    },
    {
      id: 'buecher-im-regal', niveau: 2, punkte: 4, rechner: false,
      titel: t('Bücher im Regal', 'Libros en el estante', 'Books on the shelf'),
      aufgabe: [t(
        r`Sechs verschiedene Bücher sollen nebeneinander ins Regal. Zwei davon sind Krimis.`,
        r`Seis libros distintos van uno al lado del otro en un estante. Dos de ellos son novelas policíacas.`,
        r`Six different books are to be placed side by side on a shelf. Two of them are crime novels.`)],
      felder: [
        zahl(t('Anzahl aller Anordnungen', 'Número total de ordenaciones', 'Number of all arrangements'), 720, (m) => m.anzahl(6, 6)),
        zahl(t('Anordnungen, bei denen die beiden Krimis direkt nebeneinander stehen', 'Ordenaciones en las que las dos novelas policíacas quedan juntas', 'Arrangements in which the two crime novels stand right next to each other'), 240, (m) => m.anzahl(6, 6, { pred: (l) => Math.abs(l.indexOf(0) - l.indexOf(1)) === 1 }), { fallen: [[120, t('Die beiden Krimis können auch untereinander tauschen.', 'Las dos novelas policíacas también pueden intercambiarse.', 'The two crime novels can also swap places.'), (m) => m.anzahl(5, 5)]] }),
      ],
      tipp: t('Binde die beiden Krimis in Gedanken zu einem Block zusammen.', 'Imagina que atas las dos novelas policíacas en un solo bloque.', 'Imagine tying the two crime novels together into one bundle.'),
      schritte: [
        s(t('Alle Anordnungen', 'Todas las ordenaciones', 'All arrangements'), r`$$6!=6\mal5\mal4\mal3\mal2\mal1=720$$`),
        s(t('Block bilden', 'Formar un bloque', 'Make a bundle'), t(r`Der Block und die $4$ übrigen Bücher sind zusammen $5$ Dinge: $5!=120$ Reihenfolgen.`, r`El bloque y los otros $4$ libros son $5$ cosas en total: $5!=120$ órdenes.`, r`The bundle and the other $4$ books are $5$ items in total: $5!=120$ orders.`)),
        s(t('Im Block tauschen', 'Intercambiar dentro del bloque', 'Swap inside the bundle'), t(r`Innerhalb des Blocks gibt es $2$ Reihenfolgen:`, r`Dentro del bloque hay $2$ órdenes:`, r`There are $2$ orders inside the bundle:`), r`$$2\mal120=240$$`),
      ],
    },
    {
      id: 'planungsgruppe', niveau: 3, punkte: 6, rechner: true,
      titel: t('Die Planungsgruppe', 'El grupo organizador', 'The planning group'),
      aufgabe: [t(
        r`Für die Planung des Sommerfests melden sich $6$ Jugendliche und $4$ Lehrkräfte. Daraus wird eine Gruppe von $4$ Personen gebildet. Alle haben dieselbe Aufgabe.`,
        r`Para organizar la fiesta de verano se ofrecen $6$ jóvenes y $4$ docentes. Con ellos se forma un grupo de $4$ personas. Todas tienen la misma tarea.`,
        r`To plan the summer party, $6$ students and $4$ teachers volunteer. A group of $4$ people is formed from them. They all have the same job.`)],
      felder: [
        zahl(t('Gruppen mit genau einer Lehrkraft', 'Grupos con exactamente un docente', 'Groups with exactly one teacher'), 80, (m) => m.anzahl(10, 4, { ordnung: false, pred: (l) => lehrkraefte(l) === 1 }), { fallen: [[24, t('Beide Auswahlen gehören zusammen: multiplizieren, nicht addieren.', 'Las dos elecciones van juntas: multiplica, no sumes.', 'The two choices go together: multiply, do not add.'), (m) => 4 + m.anzahl(6, 3, { ordnung: false })]] }),
        zahl(t('Gruppen mit mindestens einer Lehrkraft', 'Grupos con al menos un docente', 'Groups with at least one teacher'), 195, (m) => m.anzahl(10, 4, { ordnung: false, pred: (l) => lehrkraefte(l) > 0 }), { fallen: [[336, t('So zählst du Gruppen mit mehreren Lehrkräften mehrfach. Nimm das Gegenteil.', 'Así cuentas varias veces los grupos con varios docentes. Usa el caso contrario.', 'This counts groups with several teachers more than once. Use the opposite.'), (m) => 4 * m.anzahl(9, 3, { ordnung: false })], [210, t('Das sind alle Gruppen.', 'Esos son todos los grupos.', 'That is all the groups.'), (m) => m.anzahl(10, 4, { ordnung: false })]] }),
        zahl(t('Die Gruppe wird ausgelost. Wahrscheinlichkeit für genau eine Lehrkraft', 'El grupo se sortea. Probabilidad de que haya exactamente un docente', 'The group is drawn at random. Probability of exactly one teacher'), 8 / 21, (m) => m.zaehle('jjjjjjllll'.split(''), 4, false, (z) => z.filter((x) => x === 'l').length === 1), { tol: 0.002, zeige: r`\frac{8}{21}` }),
      ],
      tipp: t('Wähle die Lehrkräfte und die Jugendlichen getrennt aus. Bei „mindestens“ hilft das Gegenteil.', 'Elige por separado a los docentes y a los jóvenes. Con «al menos» ayuda el caso contrario.', 'Choose the teachers and the students separately. For “at least”, use the opposite.'),
      schritte: [
        s(t('Genau eine Lehrkraft', 'Exactamente un docente', 'Exactly one teacher'), t(r`Eine von $4$ Lehrkräften und drei von $6$ Jugendlichen:`, r`Un docente de $4$ y tres jóvenes de $6$:`, r`One of $4$ teachers and three of $6$ students:`), r`$$\binom{4}{1}\mal\binom{6}{3}=4\mal20=80$$`),
        s(t('Mindestens eine Lehrkraft', 'Al menos un docente', 'At least one teacher'), t('Zieh von allen Gruppen die ohne Lehrkraft ab:', 'Resta de todos los grupos los que no tienen docentes:', 'Subtract the groups without a teacher from all groups:'), r`$$\binom{10}{4}-\binom{6}{4}=210-15=195$$`),
        s(t('Wahrscheinlichkeit', 'Probabilidad', 'Probability'), t('Beim Auslosen sind alle Gruppen gleich wahrscheinlich:', 'En el sorteo, todos los grupos son igual de probables:', 'In a random draw all groups are equally likely:'), r`$$\frac{80}{210}=\frac{8}{21}\approx0.381$$`),
      ],
    },
  ],
};
