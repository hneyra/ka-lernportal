import { t, r, s, zahl, menge, wahl } from '../../../helfer.mjs';

const { exp, log } = Math;

export default {
  id: 'produkt-kettenregel', reihe: 10, bereich: 'ableitungen', farbe: 'indigo', vorher: ['klasse-11/ableitungsregeln', 'klasse-11/tangente'],
  slug: t('produkt-und-kettenregel', 'regla-del-producto-y-de-la-cadena', 'product-and-chain-rule'),
  titel: t('Produkt- und Kettenregel', 'Regla del producto y de la cadena', 'Product and chain rule'),
  kurz: t(
    'Produkte und verschachtelte Funktionen ableiten, ohne alles auszumultiplizieren.',
    'Derivar productos y funciones compuestas sin desarrollar todo.',
    'Differentiate products and nested functions without expanding everything.',
  ),
  suche: t(
    'innere Ableitung äußere Funktion Verkettung verkettet ableiten Klammer hoch natürlicher Logarithmus',
    'derivada interior función exterior composición compuesta derivar paréntesis potencia logaritmo natural',
    'inner derivative outer function composite nested differentiate bracket power natural logarithm',
  ),
  merke: [
    { titel: t('Produktregel', 'Regla del producto', 'Product rule'), text: [
      t(r`Für $f(x)=u(x)\mul v(x)$ gilt:`, r`Para $f(x)=u(x)\mul v(x)$ vale:`, r`For $f(x)=u(x)\mul v(x)$:`),
      r`$$\begin{aligned}f'(x)&=u'(x)\mul v(x)\\&+u(x)\mul v'(x)\end{aligned}$$`,
      t('In jedem Summanden ist genau ein Faktor abgeleitet.', 'En cada sumando hay exactamente un factor derivado.', 'In each term exactly one factor is differentiated.'),
    ] },
    { titel: t('Kettenregel', 'Regla de la cadena', 'Chain rule'), text: [
      t(r`Für $f(x)=u(v(x))$ gilt: äußere Ableitung mal innere Ableitung.`, r`Para $f(x)=u(v(x))$ vale: derivada exterior por derivada interior.`, r`For $f(x)=u(v(x))$: outer derivative times inner derivative.`),
      r`$$f'(x)=u'(v(x))\mul v'(x)$$`,
      t('Die innere Funktion bleibt dabei in der äußeren Ableitung stehen.', 'La función interior se queda tal cual dentro de la derivada exterior.', 'The inner function stays unchanged inside the outer derivative.'),
    ] },
    { titel: t('Zwei neue Ableitungen', 'Dos derivadas nuevas', 'Two new derivatives'), text: [
      t(r`Die Ableitung von $e^x$ ist wieder $e^x$. Die Ableitung von $\ln x$ ist $\frac1x$, für $x>0$.`, r`La derivada de $e^x$ es otra vez $e^x$. La derivada de $\ln x$ es $\frac1x$, para $x>0$.`, r`The derivative of $e^x$ is $e^x$ again. The derivative of $\ln x$ is $\frac1x$, for $x>0$.`),
    ] },
  ],
  beispiel: {
    aufgabe: [t(
      r`Gegeben ist $f(x)=x\mul(x-4)^3$. An welchen Stellen hat der Graph eine waagerechte Tangente?`,
      r`Sea $f(x)=x\mul(x-4)^3$. ¿En qué valores de $x$ tiene la gráfica una tangente horizontal?`,
      r`Let $f(x)=x\mul(x-4)^3$. For which values of $x$ does the graph have a horizontal tangent?`,
    )],
    schritte: [
      s(t('Faktoren einzeln ableiten', 'Derivar cada factor', 'Differentiate each factor'),
        r`$$u(x)=x,\quad u'(x)=1$$`,
        r`$$\begin{aligned}v(x)&=(x-4)^3\\v'(x)&=3(x-4)^2\mal1\end{aligned}$$`,
        t(r`Bei $v$ hilft die Kettenregel: Die innere Funktion $x-4$ hat die Ableitung $1$.`, r`Para $v$ sirve la regla de la cadena: la función interior $x-4$ tiene derivada $1$.`, r`For $v$ use the chain rule: the inner function $x-4$ has derivative $1$.`)),
      s(t('Produktregel anwenden', 'Aplicar la regla del producto', 'Apply the product rule'),
        r`$$f'(x)=(x-4)^3+x\mal3(x-4)^2$$`),
      s(t('Ausklammern', 'Sacar factor común', 'Factorise'),
        t(r`Beide Summanden enthalten $(x-4)^2$:`, r`Los dos sumandos contienen $(x-4)^2$:`, r`Both terms contain $(x-4)^2$:`),
        r`$$\begin{aligned}f'(x)&=(x-4)^2\mul(x-4+3x)\\&=(x-4)^2\mul(4x-4)\end{aligned}$$`),
      s(t('Nullstellen von f′', 'Ceros de f′', 'Zeros of f′'),
        t(r`Ein Produkt ist $0$, wenn ein Faktor $0$ ist: $x=4$ oder $x=1$.`, r`Un producto es $0$ si uno de sus factores es $0$: $x=4$ o $x=1$.`, r`A product is $0$ if one of its factors is $0$: $x=4$ or $x=1$.`)),
    ],
    bild: {
      plot: { x: [-1, 6], y: [-30, 20], sy: 10, breit: true, kurven: [{ f: (x) => x * (x - 4) ** 3 }, { f: () => -27, von: 0, bis: 2, stil: 'sek' }, { f: () => 0, von: 3, bis: 5, stil: 'sek' }], punkte: [{ x: 1, y: -27 }, { x: 4, y: 0 }] },
      alt: t('Graph mit einem Tiefpunkt bei x = 1 und einem Sattelpunkt auf der x-Achse bei x = 4, jeweils mit waagerechter Tangente', 'Gráfica con un mínimo en x = 1 y un punto de silla sobre el eje x en x = 4, ambos con tangente horizontal', 'Graph with a minimum at x = 1 and a saddle point on the x-axis at x = 4, each with a horizontal tangent'),
    },
    antwort: t(r`Waagerechte Tangenten gibt es bei $x=1$ und bei $x=4$.`, r`Hay tangentes horizontales en $x=1$ y en $x=4$.`, r`There are horizontal tangents at $x=1$ and at $x=4$.`),
  },
  fehler: [
    { titel: t('Nur die Ableitungen multiplizieren', 'Multiplicar solo las derivadas', 'Just multiplying the derivatives'), text: [t(
      r`$u'(x)\mul v'(x)$ ist nicht die Ableitung des Produkts. Prüfe es an $x\mul x$: Es käme $1$ heraus, richtig ist $2x$.`,
      r`$u'(x)\mul v'(x)$ no es la derivada del producto. Compruébalo con $x\mul x$: saldría $1$, y lo correcto es $2x$.`,
      r`$u'(x)\mul v'(x)$ is not the derivative of the product. Test it with $x\mul x$: you would get $1$, but $2x$ is correct.`)] },
    { titel: t('Innere Ableitung vergessen', 'Olvidar la derivada interior', 'Forgetting the inner derivative'), text: [t(
      r`Die Ableitung von $(5x+2)^3$ ist $3(5x+2)^2\mal5$. Ohne den Faktor $5$ ist die Steigung zu klein.`,
      r`La derivada de $(5x+2)^3$ es $3(5x+2)^2\mal5$. Sin el factor $5$, la pendiente sale demasiado pequeña.`,
      r`The derivative of $(5x+2)^3$ is $3(5x+2)^2\mal5$. Without the factor $5$ the gradient is too small.`)] },
    { titel: t('Zu früh ausmultiplizieren', 'Desarrollar demasiado pronto', 'Expanding too early'), text: [t(
      'Suchst du Nullstellen der Ableitung, dann klammere aus. Ein Produkt zeigt die Nullstellen, eine lange Summe versteckt sie.',
      'Si buscas los ceros de la derivada, saca factor común. Un producto muestra los ceros; una suma larga los esconde.',
      'If you are looking for zeros of the derivative, factorise. A product shows the zeros, a long sum hides them.')] },
  ],
  aufgaben: [
    {
      id: 'aussen-und-innen', niveau: 1, punkte: 3, rechner: false,
      titel: t('Außen und innen', 'Exterior e interior', 'Outer and inner'),
      aufgabe: [t(
        r`Gegeben sind $h(x)=(3x+1)^5$ und $g(x)=(4-x)^3$.`,
        r`Sean $h(x)=(3x+1)^5$ y $g(x)=(4-x)^3$.`,
        r`Let $h(x)=(3x+1)^5$ and $g(x)=(4-x)^3$.`)],
      felder: [
        wahl(t(r`Welcher Term ist $h'(x)$?`, r`¿Qué expresión es $h'(x)$?`, r`Which expression is $h'(x)$?`),
          [r`$5(3x+1)^4$`, r`$15x^4$`, r`$15(3x+1)^4$`, r`$15(3x+1)^5$`], 2, (m) => m.eine(m.d((x) => (3 * x + 1) ** 5)),
          { warum: [
            t(r`Es fehlt die innere Ableitung $3$.`, r`Falta la derivada interior $3$.`, r`The inner derivative $3$ is missing.`),
            t('Die Klammer muss als Ganzes stehen bleiben.', 'El paréntesis debe quedar completo.', 'The bracket must stay as a whole.'),
            null,
            t('Der Exponent wird um eins kleiner.', 'El exponente disminuye en uno.', 'The exponent goes down by one.')] }),
        zahl(r`$g'(2)=$`, -12, (m) => m.d((x) => (4 - x) ** 3)(2), { fallen: [[12, t(r`Die innere Funktion $4-x$ hat die Ableitung $-1$.`, r`La función interior $4-x$ tiene derivada $-1$.`, r`The inner function $4-x$ has derivative $-1$.`), () => 3 * (4 - 2) ** 2]] }),
      ],
      tipp: t('Was steht in der Klammer? Leite auch das ab und multipliziere damit.', '¿Qué hay dentro del paréntesis? Derívalo también y multiplica por el resultado.', 'What is inside the bracket? Differentiate that too and multiply by it.'),
      schritte: [
        s(t('Erste Funktion', 'Primera función', 'First function'), t(r`Außen steht „hoch $5$“, innen $3x+1$ mit der Ableitung $3$.`, r`Por fuera hay una potencia de exponente $5$ y por dentro $3x+1$, con derivada $3$.`, r`The outer function is “to the power of $5$”, the inner one is $3x+1$ with derivative $3$.`), r`$$\begin{aligned}h'(x)&=5(3x+1)^4\mal3\\&=15(3x+1)^4\end{aligned}$$`),
        s(t('Zweite Funktion', 'Segunda función', 'Second function'), r`$$\begin{aligned}g'(x)&=3(4-x)^2\mal(-1)\\&=-3(4-x)^2\end{aligned}$$`),
        s(t('Einsetzen', 'Sustituir', 'Substitute'), r`$$g'(2)=-3\mal2^2=-12$$`),
      ],
    },
    {
      id: 'parabel-mal-e', niveau: 1, punkte: 3, rechner: false,
      titel: t('Parabel mal e-Funktion', 'Parábola por exponencial', 'Parabola times exponential'),
      aufgabe: [t(r`Gegeben ist $f(x)=(x^2-3)\mul e^x$.`, r`Sea $f(x)=(x^2-3)\mul e^x$.`, r`Let $f(x)=(x^2-3)\mul e^x$.`)],
      felder: [
        wahl(t(r`Welcher Term ist $f'(x)$?`, r`¿Qué expresión es $f'(x)$?`, r`Which expression is $f'(x)$?`),
          [r`$(x^2+2x-3)\mul e^x$`, r`$2x\mul e^x$`, r`$(x^2-3)\mul e^x$`, r`$(x^2-2x-3)\mul e^x$`], 0, (m) => m.eine(m.d((x) => (x * x - 3) * exp(x))),
          { warum: [
            null,
            t('Hier sind nur die beiden Ableitungen multipliziert.', 'Aquí solo se multiplicaron las dos derivadas.', 'Here the two derivatives were just multiplied.'),
            t('Auch der erste Faktor hängt von x ab und muss abgeleitet werden.', 'El primer factor también depende de x y hay que derivarlo.', 'The first factor also depends on x and has to be differentiated.'),
            t('Die Produktregel hat ein Pluszeichen.', 'La regla del producto lleva un signo más.', 'The product rule has a plus sign.')] }),
        menge(t(r`Alle Stellen mit $f'(x)=0$`, r`Todos los valores de $x$ con $f'(x)=0$`, r`All values of $x$ with $f'(x)=0$`), [-3, 1], (m) => m.nullstellen(m.d((x) => (x * x - 3) * exp(x)), -8, 5)),
      ],
      tipp: t(r`$e^x$ steckt in beiden Summanden. Klammere es aus; es wird nie $0$.`, r`$e^x$ aparece en los dos sumandos. Sácalo como factor común; nunca vale $0$.`, r`$e^x$ is in both terms. Factor it out; it is never $0$.`),
      schritte: [
        s(t('Produktregel', 'Regla del producto', 'Product rule'), r`$$f'(x)=2x\mul e^x+(x^2-3)\mul e^x$$`),
        s(t('Ausklammern', 'Sacar factor común', 'Factorise'), r`$$f'(x)=(x^2+2x-3)\mul e^x$$`),
        s(t('Nullstellen', 'Ceros', 'Zeros'), t(r`Weil $e^x>0$ ist, muss die Klammer $0$ sein:`, r`Como $e^x>0$, el paréntesis tiene que ser $0$:`, r`Because $e^x>0$, the bracket has to be $0$:`), r`$$x^2+2x-3=(x+3)(x-1)=0$$`, t(r`Also $x=-3$ oder $x=1$.`, r`Entonces $x=-3$ o $x=1$.`, r`So $x=-3$ or $x=1$.`)),
      ],
    },
    {
      id: 'fehler-finden', niveau: 2, punkte: 4, rechner: false,
      titel: t('Wo steckt der Fehler?', '¿Dónde está el error?', 'Where is the mistake?'),
      aufgabe: [t(
        r`Gesucht ist die Ableitung von $f(x)=x^2\mul(2x-1)^3$. Auf einem Notizzettel steht als Ergebnis der Term $12x\mul(2x-1)^2$. Er ist falsch.`,
        r`Se busca la derivada de $f(x)=x^2\mul(2x-1)^3$. En un papel aparece como resultado la expresión $12x\mul(2x-1)^2$. Es incorrecta.`,
        r`You want the derivative of $f(x)=x^2\mul(2x-1)^3$. A note gives the expression $12x\mul(2x-1)^2$ as the result. It is wrong.`)],
      felder: [
        wahl(t('Was ist passiert?', '¿Qué pasó?', 'What happened?'), [
          t('Die innere Ableitung fehlt.', 'Falta la derivada interior.', 'The inner derivative is missing.'),
          t('Der Exponent wurde nicht verringert.', 'No se redujo el exponente.', 'The exponent was not reduced.'),
          t('Die Ableitungen der beiden Faktoren wurden multipliziert.', 'Se multiplicaron las derivadas de los dos factores.', 'The derivatives of the two factors were multiplied.'),
        ], 2, 'begriff', { warum: [
          t(r`Die innere Ableitung $2$ steckt in $6(2x-1)^2$. Sie ist also da.`, r`La derivada interior $2$ está dentro de $6(2x-1)^2$. Así que no falta.`, r`The inner derivative $2$ is part of $6(2x-1)^2$. So it is there.`),
          t(r`Aus dem Exponenten $3$ ist eine $2$ geworden. Das stimmt.`, r`El exponente $3$ pasó a ser $2$. Eso está bien.`, r`The exponent $3$ has become $2$. That is correct.`), null] }),
        zahl(t(r`Richtig ist $f'(1)=$`, r`Lo correcto es $f'(1)=$`, r`The correct value is $f'(1)=$`), 8, (m) => m.d((x) => x * x * (2 * x - 1) ** 3)(1), { fallen: [
          [12, t('Das ist der Wert des falschen Terms.', 'Ese es el valor de la expresión incorrecta.', 'That is the value of the wrong expression.'), (m) => m.d((x) => x * x)(1) * m.d((x) => (2 * x - 1) ** 3)(1)],
          [5, t('Beim zweiten Faktor fehlt die innere Ableitung.', 'En el segundo factor falta la derivada interior.', 'The inner derivative of the second factor is missing.'), () => 2 * 1 + 1 * 3 * 1 ** 2]] }),
      ],
      tipp: t('Leite jeden Faktor für sich ab und vergleiche mit dem Zettel.', 'Deriva cada factor por separado y compara con el papel.', 'Differentiate each factor on its own and compare with the note.'),
      schritte: [
        s(t('Faktoren ableiten', 'Derivar los factores', 'Differentiate the factors'),
          r`$$u(x)=x^2,\quad u'(x)=2x$$`, r`$$\begin{aligned}v(x)&=(2x-1)^3\\v'(x)&=6(2x-1)^2\end{aligned}$$`),
        s(t('Den Fehler erkennen', 'Reconocer el error', 'Spot the mistake'), t(r`Der Zettel zeigt genau $2x\mal6(2x-1)^2$, also $u'(x)\mul v'(x)$. Das ist nicht die Produktregel.`, r`El papel muestra justo $2x\mal6(2x-1)^2$, es decir, $u'(x)\mul v'(x)$. Esa no es la regla del producto.`, r`The note shows exactly $2x\mal6(2x-1)^2$, that is $u'(x)\mul v'(x)$. This is not the product rule.`)),
        s(t('Richtig rechnen', 'Calcular bien', 'Do it correctly'), r`$$\begin{aligned}f'(x)&=2x\mul(2x-1)^3\\&+x^2\mal6(2x-1)^2\end{aligned}$$`, r`$$f'(1)=2\mal1+1\mal6=8$$`),
      ],
    },
    {
      id: 'logarithmus-innen', niveau: 2, punkte: 4, rechner: false,
      titel: t('Ein Logarithmus außen', 'Un logaritmo por fuera', 'A logarithm outside'),
      aufgabe: [t(r`Gegeben ist $f(x)=\ln(x^2+4)$.`, r`Sea $f(x)=\ln(x^2+4)$.`, r`Let $f(x)=\ln(x^2+4)$.`)],
      felder: [
        zahl(r`$f'(2)=$`, 0.5, (m) => m.d((x) => log(x * x + 4))(2), { fallen: [[0.125, t(r`Multipliziere noch mit der Ableitung von $x^2+4$.`, r`Falta multiplicar por la derivada de $x^2+4$.`, r`You still have to multiply by the derivative of $x^2+4$.`), () => 1 / (2 ** 2 + 4)]] }),
        menge(t(r`Alle Stellen mit der Steigung $0.4$`, r`Todos los valores de $x$ con pendiente $0.4$`, r`All values of $x$ with gradient $0.4$`), [1, 4], (m) => m.nullstellen((x) => m.d((u) => log(u * u + 4))(x) - 0.4, -10, 10)),
      ],
      tipp: t(r`Die äußere Funktion ist $\ln$. Ihre Ableitung ist „eins durch das Innere“.`, r`La función exterior es $\ln$. Su derivada es «uno entre la función interior».`, r`The outer function is $\ln$. Its derivative is “one over the inside”.`),
      schritte: [
        s(t('Kettenregel', 'Regla de la cadena', 'Chain rule'), t(r`$x^2+4$ ist immer positiv, also ist $f$ für alle $x$ definiert.`, r`$x^2+4$ siempre es positivo; por eso $f$ está definida para todo $x$.`, r`$x^2+4$ is always positive, so $f$ is defined for all $x$.`), r`$$f'(x)=\frac{1}{x^2+4}\mal2x=\frac{2x}{x^2+4}$$`),
        s(t('Einsetzen', 'Sustituir', 'Substitute'), r`$$f'(2)=\frac48=0.5$$`),
        s(t('Steigung vorgeben', 'Fijar la pendiente', 'Set the gradient'), t(r`Setze $\frac{2x}{x^2+4}=0.4$ und multipliziere mit dem Nenner:`, r`Plantea $\frac{2x}{x^2+4}=0.4$ y multiplica por el denominador:`, r`Set $\frac{2x}{x^2+4}=0.4$ and multiply by the denominator:`), r`$$2x=0.4x^2+1.6$$`, r`$$x^2-5x+4=0$$`, r`$$(x-1)(x-4)=0$$`, t(r`Also $x=1$ oder $x=4$.`, r`Entonces $x=1$ o $x=4$.`, r`So $x=1$ or $x=4$.`)),
      ],
    },
    {
      id: 'nur-eine-tabelle', niveau: 3, punkte: 5, rechner: false,
      titel: t('Nur eine Tabelle', 'Solo una tabla', 'Only a table'),
      aufgabe: [
        t(r`Von zwei Funktionen $u$ und $v$ kennst du nur diese Werte:`, r`De dos funciones $u$ y $v$ solo conoces estos valores:`, r`You only know these values of two functions $u$ and $v$:`),
        { tabelle: [[r`$x$`, r`$2$`, r`$3$`], [r`$u(x)$`, r`$3$`, r`$1$`], [r`$u'(x)$`, r`$-1$`, r`$4$`], [r`$v(x)$`, r`$4$`, r`$6$`], [r`$v'(x)$`, r`$5$`, r`$-2$`]] },
        t(r`Es ist $p(x)=u(x)\mul v(x)$, $q(x)=v(u(x))$ und $w(x)=(u(x))^3$.`, r`Sean $p(x)=u(x)\mul v(x)$, $q(x)=v(u(x))$ y $w(x)=(u(x))^3$.`, r`Let $p(x)=u(x)\mul v(x)$, $q(x)=v(u(x))$ and $w(x)=(u(x))^3$.`),
      ],
      felder: [
        zahl(r`$p'(2)=$`, 11, (m) => m.d((x) => U(x) * V(x))(2), { fallen: [[-5, t('Du hast nur die Ableitungen multipliziert.', 'Multiplicaste solo las derivadas.', 'You only multiplied the derivatives.'), (m) => m.d(U)(2) * m.d(V)(2)]] }),
        zahl(r`$q'(2)=$`, 2, (m) => m.d((x) => V(U(x)))(2), { fallen: [[-5, t(r`Die äußere Ableitung gehört an die Stelle $u(2)$, nicht an die Stelle $2$.`, r`La derivada exterior se evalúa en $u(2)$, no en $2$.`, r`The outer derivative is taken at $u(2)$, not at $2$.`), (m) => m.d(V)(2) * m.d(U)(2)]] }),
        zahl(r`$w'(2)=$`, -27, (m) => m.d((x) => U(x) ** 3)(2), { fallen: [[27, t('Es fehlt die innere Ableitung.', 'Falta la derivada interior.', 'The inner derivative is missing.'), () => 3 * U(2) ** 2]] }),
      ],
      tipp: t(r`Schreibe zuerst die Regel mit $u$ und $v$ auf. Setze erst danach $x=2$ ein.`, r`Escribe primero la regla con $u$ y $v$. Sustituye $x=2$ solo después.`, r`First write down the rule with $u$ and $v$. Only then substitute $x=2$.`),
      schritte: [
        s(t('Produktregel', 'Regla del producto', 'Product rule'), r`$$\begin{aligned}p'(2)&=u'(2)\mul v(2)+u(2)\mul v'(2)\\&=-1\mal4+3\mal5=11\end{aligned}$$`),
        s(t('Kettenregel', 'Regla de la cadena', 'Chain rule'), t(r`Die innere Funktion liefert $u(2)=3$. Deshalb brauchst du $v'(3)$:`, r`La función interior da $u(2)=3$. Por eso necesitas $v'(3)$:`, r`The inner function gives $u(2)=3$. That is why you need $v'(3)$:`), r`$$\begin{aligned}q'(2)&=v'(u(2))\mul u'(2)\\&=-2\mal(-1)=2\end{aligned}$$`),
        s(t('Potenz mit innerer Funktion', 'Potencia con función interior', 'Power with an inner function'), r`$$\begin{aligned}w'(2)&=3\mul(u(2))^2\mul u'(2)\\&=3\mal3^2\mal(-1)=-27\end{aligned}$$`),
      ],
    },
  ],
};

// Zwei Funktionen mit genau den Tabellenwerten, damit die Antworten numerisch nachgerechnet werden können
function U(x) { const h = x - 2; return 3 - h - 8 * h ** 2 + 7 * h ** 3; }
function V(x) { const h = x - 2; return 4 + 5 * h - 2 * h ** 2 - h ** 3; }
