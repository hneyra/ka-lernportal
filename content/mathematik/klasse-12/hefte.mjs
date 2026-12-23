/** Lösungshefte zu Klasse 12. Format wie in klasse-11/hefte.mjs; Themen einer anderen Klasse mit ihrer id davor. */
import { t } from '../../helfer.mjs';
const k = (nr, s, themen, titel) => ({ nr, s, themen, titel });

export default [
  {
    id: '2221', seiten: 24, quelle: 'hefte/2221',
    titel: t('Abiturübung 2221', 'Práctica 2221', 'Practice 2221'),
    datei: t('Abituruebung-2221-Loesungsheft-DE.pdf', 'Practica-2221-Soluciones-ES.pdf', 'Practice-2221-Solutions-EN.pdf'),
    kapitel: [
      k(1, 4, ['e-funktionen'], t('Werte berechnen und ablesen', 'Calcular y leer valores', 'Calculating and reading values')),
      k(2, 8, ['e-funktionen', 'produkt-kettenregel'], t('Hochpunkt und Wendepunkt', 'Máximo y punto de inflexión', 'Maximum and point of inflection')),
      k(3, 12, ['rate-und-bestand'], t('Von der Rate zur Menge', 'De la tasa a la cantidad', 'From rate to amount')),
      k(4, 18, ['e-funktionen', 'funktionen-bestimmen'], t('Funktionenschar mit e', 'Familia de funciones con e', 'Family of functions with e')),
    ],
  },
  {
    id: '2224', seiten: 20, quelle: 'hefte/2224',
    titel: t('Abiturübung 2224', 'Práctica 2224', 'Practice 2224'),
    datei: t('Abituruebung-2224-Loesungsheft-DE.pdf', 'Practica-2224-Soluciones-ES.pdf', 'Practice-2224-Solutions-EN.pdf'),
    kapitel: [
      k(1, 4, ['binomialverteilung'], t('Binomiale Wahrscheinlichkeiten', 'Probabilidades binomiales', 'Binomial probabilities')),
      k(2, 6, ['binomialverteilung'], t('Verteilung deuten', 'Interpretar la distribución', 'Interpreting the distribution')),
      k(3, 10, ['hypothesentest'], t('Hypothesentest', 'Prueba de hipótesis', 'Hypothesis test')),
    ],
  },
  {
    id: '1602', seiten: 28, quelle: 'hefte/1602',
    titel: t('Klausur 1602', 'Examen 1602', 'Exam 1602'),
    datei: t('Klausur-1602-Loesungsheft-DE.pdf', 'Examen-1602-Soluciones-ES.pdf', 'Exam-1602-Solutions-EN.pdf'),
    kapitel: [
      k(1, 4, ['stammfunktion', 'flaeche-zwischen-graphen', 'klasse-11/tangente'], t('Integral und Flächeninhalt', 'Integral y área', 'Integral and area')),
      k(2, 12, ['rate-und-bestand'], t('Von der Rate zur Menge', 'De la tasa a la cantidad', 'From rate to amount')),
      k(3, 20, ['funktionen-bestimmen', 'klasse-11/funktionenschar'], t('Schar kubischer Funktionen', 'Familia de funciones cúbicas', 'Family of cubic functions')),
    ],
  },
  {
    id: '1194', seiten: 24, quelle: 'hefte/1194',
    titel: t('Klassenarbeit 1194', 'Examen 1194', 'Exam 1194'),
    datei: t('Klassenarbeit-1194-Loesungsheft-DE.pdf', 'Examen-1194-Soluciones-ES.pdf', 'Exam-1194-Solutions-EN.pdf'),
    kapitel: [
      k(1, 4, ['funktionen-bestimmen'], t('Kubische Funktion aus Bedingungen', 'Función cúbica a partir de condiciones', 'Cubic function from conditions')),
      k(2, 6, ['klasse-11/symmetrie', 'klasse-11/tangente'], t('Symmetrie, Tangente und Normale', 'Simetría, tangente y normal', 'Symmetry, tangent and normal')),
      k(3, 8, ['funktionen-bestimmen'], t('Parabel aus Bedingungen', 'Parábola a partir de condiciones', 'Parabola from conditions')),
      k(4, 10, ['klasse-11/kurvendiskussion', 'klasse-11/aenderungsrate'], t('Eine Funktion als Modell', 'Una función como modelo', 'A function as a model')),
      k(5, 14, ['extremwertprobleme'], t('Größte Fläche unter einem Graphen', 'Área máxima bajo una gráfica', 'Greatest area under a graph')),
      k(6, 16, ['extremwertprobleme'], t('Größte Fläche mit einer Bedingung', 'Área máxima con una condición', 'Greatest area with a condition')),
    ],
  },
  {
    id: '1610', seiten: 16, quelle: 'hefte/1610',
    titel: t('Material 1610', 'Material 1610', 'Material 1610'),
    datei: t('Material-1610-Loesungsheft-DE.pdf', 'Material-1610-Soluciones-ES.pdf', 'Material-1610-Solutions-EN.pdf'),
    kapitel: [
      k(1, 4, ['extremwertprobleme'], t('Werte probieren und vergleichen', 'Probar valores y comparar', 'Trying values and comparing')),
      k(2, 6, ['extremwertprobleme'], t('Größte Fläche mit zwei Ansätzen', 'Área máxima con dos planteamientos', 'Greatest area with two approaches')),
      k(3, 10, ['extremwertprobleme'], t('Größtes Volumen', 'Volumen máximo', 'Greatest volume')),
      k(4, 13, ['extremwertprobleme'], t('Die Schritte und ihre Begründung', 'Los pasos y su porqué', 'The steps and the reasons for them')),
    ],
  },
  {
    id: '1603', seiten: 28, quelle: 'hefte/1603',
    titel: t('Klausur 1603', 'Examen 1603', 'Exam 1603'),
    datei: t('Klausur-1603-Loesungsheft-DE.pdf', 'Examen-1603-Soluciones-ES.pdf', 'Exam-1603-Solutions-EN.pdf'),
    kapitel: [
      k(1, 4, ['skalarprodukt'], t('Rechtecke und Winkel im Raum', 'Rectángulos y ángulos en el espacio', 'Rectangles and angles in space')),
      k(2, 14, ['bewegungen-im-raum', 'klasse-11/lagebeziehung'], t('Bewegungen auf Geraden', 'Movimientos en línea recta', 'Motion along straight lines')),
    ],
  },
  {
    id: '1144', seiten: 28, quelle: 'hefte/1144',
    titel: t('Abiturübung 1144', 'Práctica 1144', 'Practice 1144'),
    datei: t('Abituruebung-1144-Loesungsheft-DE.pdf', 'Practica-1144-Soluciones-ES.pdf', 'Practice-1144-Solutions-EN.pdf'),
    kapitel: [
      k(1, 4, ['klasse-11/baumdiagramm', 'klasse-11/vierfeldertafel'], t('Baumdiagramm und bedingte Wahrscheinlichkeit', 'Diagrama de árbol y probabilidad condicionada', 'Tree diagram and conditional probability')),
      k(2, 6, ['binomialverteilung'], t('Binomialverteilung mit kleinem n', 'Distribución binomial con n pequeño', 'Binomial distribution with small n')),
      k(3, 8, ['skalarprodukt'], t('Dreieck und Viereck mit Vektoren', 'Triángulo y cuadrilátero con vectores', 'Triangle and quadrilateral with vectors')),
      k(4, 10, ['ebenen-im-raum'], t('Ebene in Koordinatenform', 'Ecuación general de un plano', 'Cartesian equation of a plane')),
      k(5, 12, ['skalarprodukt', 'ebenen-im-raum', 'binomialverteilung'], t('Aussagen zu Vektoren, Ebenen und Wahrscheinlichkeiten', 'Afirmaciones sobre vectores, planos y probabilidades', 'Statements about vectors, planes and probabilities')),
      k(6, 14, ['binomialverteilung'], t('Binomialverteilung mit dem Taschenrechner', 'Distribución binomial con calculadora', 'Binomial distribution with a calculator')),
      k(7, 16, ['hypothesentest'], t('Hypothesentest', 'Prueba de hipótesis', 'Hypothesis test')),
      k(8, 19, ['skalarprodukt', 'ebenen-im-raum'], t('Winkel und Ebenen in einer Pyramide', 'Ángulos y planos en una pirámide', 'Angles and planes in a pyramid')),
      k(9, 22, ['klasse-11/lagebeziehung', 'ebenen-im-raum'], t('Lagebeziehung, Abstand und Volumen', 'Posición relativa, distancia y volumen', 'Relative position, distance and volume')),
    ],
  },
  {
    id: '1133', seiten: 24, quelle: 'hefte/1133',
    titel: t('Abiturübung 1133', 'Práctica 1133', 'Practice 1133'),
    datei: t('Abituruebung-1133-Loesungsheft-DE.pdf', 'Practica-1133-Soluciones-ES.pdf', 'Practice-1133-Solutions-EN.pdf'),
    kapitel: [
      k(1, 4, ['produkt-kettenregel'], t('Ableitungsregeln', 'Reglas de derivación', 'Differentiation rules')),
      k(2, 5, ['stammfunktion'], t('Bestimmtes Integral und Konstante C', 'Integral definida y constante C', 'Definite integral and constant C')),
      k(3, 6, ['e-funktionen'], t('Gleichung mit e', 'Ecuación con e', 'Equation with e')),
      k(4, 7, ['graphen-zuordnen', 'klasse-11/monotonie'], t('Von der Ableitung zur Funktion', 'De la derivada a la función', 'From the derivative to the function')),
      k(5, 8, ['klasse-11/tangente'], t('Tangente', 'Tangente', 'Tangent')),
      k(6, 9, ['graphen-zuordnen'], t('Graphen von F, f und f′', 'Gráficas de F, f y f′', 'Graphs of F, f and f′')),
      k(7, 10, ['e-funktionen', 'klasse-11/aenderungsrate'], t('Änderungsrate im Sachzusammenhang', 'Tasa de variación en contexto', 'Rate of change in context')),
      k(8, 14, ['rate-und-bestand'], t('Von der Rate zum Bestand', 'De la tasa a la cantidad', 'From rate to total')),
      k(9, 16, ['funktionen-bestimmen', 'stammfunktion'], t('Funktion aus Bedingungen, Flächeninhalt', 'Función a partir de condiciones, área', 'Function from conditions, area')),
    ],
  },
  {
    id: '2282', seiten: 24, quelle: 'hefte/2282',
    titel: t('Abiturübung 2282', 'Práctica 2282', 'Practice 2282'),
    datei: t('Abituruebung-2282-Loesungsheft-DE.pdf', 'Practica-2282-Soluciones-ES.pdf', 'Practice-2282-Solutions-EN.pdf'),
    kapitel: [
      k(1, 4, ['ebenen-im-raum'], t('Länge und Ebenengleichung', 'Longitud y ecuación de un plano', 'Length and equation of a plane')),
      k(2, 6, ['ebenen-im-raum'], t('Neigungswinkel', 'Ángulos de inclinación', 'Angles of inclination')),
      k(3, 10, ['ebenen-im-raum'], t('Abstand zu einer Ebene', 'Distancia a un plano', 'Distance from a plane')),
      k(4, 14, ['ebenen-im-raum'], t('Gerade und Ebene', 'Recta y plano', 'Line and plane')),
      k(5, 18, ['ebenen-im-raum'], t('Winkel und Volumen mit Parameter', 'Ángulo y volumen con parámetro', 'Angle and volume with a parameter')),
    ],
  },
  {
    id: '988', seiten: 20, quelle: 'hefte/988',
    titel: t('Schulaufgabe 988', 'Examen 988', 'Exam 988'),
    datei: t('Schulaufgabe-988-Loesungsheft-DE.pdf', 'Examen-988-Soluciones-ES.pdf', 'Exam-988-Solutions-EN.pdf'),
    kapitel: [
      k(1, 4, ['binomialverteilung'], t('Bernoulli-Kette', 'Cadena de Bernoulli', 'Bernoulli trials')),
      k(2, 6, ['kombinatorik'], t('Kombinatorik', 'Combinatoria', 'Combinatorics')),
      k(3, 8, ['klasse-11/baumdiagramm', 'klasse-11/vierfeldertafel'], t('Baumdiagramm und totale Wahrscheinlichkeit', 'Diagrama de árbol y probabilidad total', 'Tree diagram and total probability')),
      k(4, 10, ['e-funktionen', 'produkt-kettenregel'], t('Exponentialfunktion: Nullstelle und Extrempunkt', 'Función exponencial: cero y extremo', 'Exponential function: zero and turning point')),
      k(5, 12, ['stammfunktion', 'e-funktionen'], t('Stammfunktion und Integral', 'Primitiva e integral', 'Antiderivative and integral')),
    ],
  },
];
