import { t } from '../../helfer.mjs';

/** Lösungshefte (PDF): nur Angaben zum Nachschlagen, keine Aufgabentexte.
 *  `seiten` und die Startseite `s` prüft `npm run sync` gegen die Hefte.
 *  Noch unbekannt: null. Das Heft wird dann nicht angezeigt, `npm run sync` nennt die Werte, sobald die PDF da sind.
 *  Kapitel: nr, Seite, Themen (ids), Titel. */
const k = (nr, s, themen, titel) => ({ nr, s, themen, titel });

export default [
  {
    id: '1214', seiten: 24, quelle: '.',
    titel: t('Zentrale Klausur', 'Examen central', 'Central exam'),
    datei: t('Zentrale-Klausur-Loesungsheft-DE.pdf', 'Examen-Central-Soluciones-ES.pdf', 'Central-Exam-Solutions-EN.pdf'),
    kapitel: [
      k(1, 4, ['ableitungsregeln'], t('Ableitungsregeln', 'Reglas de derivación', 'Differentiation rules')),
      k(2, 6, ['gleichungen'], t('Gleichungen lösen', 'Resolver ecuaciones', 'Solving equations')),
      k(3, 8, ['baumdiagramm'], t('Zweistufiges Zufallsexperiment', 'Experimento de dos etapas', 'Two-stage random experiment')),
      k(4, 10, ['graphen'], t('Funktionsterme und Graphen', 'Funciones y sus gráficas', 'Functions and their graphs')),
      k(5, 12, ['aenderungsrate', 'tangente'], t('Änderungsrate und Tangente', 'Tasa de variación y tangente', 'Rate of change and tangent')),
      k(6, 14, ['kurvendiskussion'], t('Kurvendiskussion', 'Estudio de una función', 'Analysing a function')),
      k(7, 16, ['exponentiell'], t('Exponentielles Wachstum', 'Crecimiento exponencial', 'Exponential growth')),
      k(8, 18, ['vierfeldertafel'], t('Vierfeldertafel, bedingte Wahrscheinlichkeit', 'Tabla de doble entrada, probabilidad condicional', 'Two-way table, conditional probability')),
    ],
  },
  {
    id: '1004', seiten: 16, quelle: 'hefte/1004',
    titel: t('Klassenarbeit 1004', 'Examen 1004', 'Exam 1004'),
    datei: t('Klassenarbeit-1004-Loesungsheft-DE.pdf', 'Examen-1004-Soluciones-ES.pdf', 'Exam-1004-Solutions-EN.pdf'),
    kapitel: [
      k(1, 4, ['ableitungsregeln'], t('Ableitungsfunktionen', 'Funciones derivadas', 'Derivatives')),
      k(2, 5, ['gleichungen'], t('Rechnen mit Termen und Brüchen', 'Operaciones con expresiones y fracciones', 'Working with expressions and fractions')),
      k(3, 6, ['aenderungsrate'], t('Mittlere Änderungsrate', 'Tasa de variación media', 'Average rate of change')),
      k(4, 7, ['geraden', 'aenderungsrate'], t('Steigung einer Geraden', 'Pendiente de una recta', 'Gradient of a line')),
      k(5, 8, ['monotonie', 'ableitungsregeln'], t('Steigung einer Funktion', 'Pendiente de una función', 'Gradient of a function')),
      k(6, 10, ['graphen'], t('Transformation von Funktionen', 'Transformación de funciones', 'Transformations of functions')),
    ],
  },
  {
    id: '975', seiten: 12, quelle: 'hefte/975',
    titel: t('Klausur 975', 'Examen 975', 'Exam 975'),
    datei: t('Klausur-975-Loesungsheft-DE.pdf', 'Examen-975-Soluciones-ES.pdf', 'Exam-975-Solutions-EN.pdf'),
    kapitel: [
      k(1, 4, ['wurzel-quadratisch'], t('Wurzelfunktion', 'Función raíz', 'Square root function')),
      k(2, 5, ['wurzel-quadratisch'], t('Quadratische Funktion', 'Función cuadrática', 'Quadratic function')),
      k(3, 6, ['monotonie', 'kurvendiskussion', 'tangente'], t('Ganzrationale Funktionen', 'Funciones polinómicas', 'Polynomial functions')),
    ],
  },
  {
    id: '1581', seiten: 20, quelle: 'hefte/1581',
    titel: t('Klausur 1581', 'Examen 1581', 'Exam 1581'),
    datei: t('Klausur-1581-Loesungsheft-DE.pdf', 'Examen-1581-Soluciones-ES.pdf', 'Exam-1581-Solutions-EN.pdf'),
    kapitel: [
      k(1, 4, ['h-methode'], t('Ableitung mit der $h$-Methode', 'Derivada por definición (método $h$)', 'Differentiation from first principles')),
      k(2, 5, ['ableitungsregeln'], t('Ableitungsregeln', 'Reglas de derivación', 'Differentiation rules')),
      k(3, 6, ['wurzel-quadratisch', 'aenderungsrate'], t('Graph und Sekante', 'Gráfica y secante', 'Graph and secant')),
      k(4, 8, ['monotonie'], t('Monotonie', 'Monotonía', 'Increasing and decreasing functions')),
      k(5, 10, ['aenderungsrate'], t('Änderungsraten im Sachzusammenhang', 'Tasas de variación en contexto', 'Rates of change in context')),
      k(6, 12, ['tangente'], t('Tangente', 'Recta tangente', 'Tangent')),
      k(7, 14, ['kurvendiskussion'], t('Kurvendiskussion im Sachzusammenhang', 'Estudio de una función en contexto', 'Analysing a function in context')),
    ],
  },
  {
    id: '974', seiten: 20, quelle: 'hefte/974',
    titel: t('Klausur 974', 'Examen 974', 'Exam 974'),
    datei: t('Klausur-974-Loesungsheft-DE.pdf', 'Examen-974-Soluciones-ES.pdf', 'Exam-974-Solutions-EN.pdf'),
    kapitel: [
      k(1, 4, ['geraden'], t('Geraden', 'Rectas', 'Straight lines')),
      k(2, 6, ['funktionenschar', 'umkehrfunktion', 'symmetrie'], t('Quadratische Funktionenschar', 'Familia de funciones cuadráticas', 'Family of quadratic functions')),
      k(3, 10, ['symmetrie', 'polynomdivision'], t('Kubische Funktion', 'Función cúbica', 'Cubic function')),
      k(4, 14, ['unendlich'], t('Verhalten im Unendlichen', 'Comportamiento en el infinito', 'Behaviour at infinity')),
    ],
  },
  {
    id: '1043', seiten: 20, quelle: 'hefte/1043',
    titel: t('Klassenarbeit 1043', 'Examen 1043', 'Exam 1043'),
    datei: t('Klassenarbeit-1043-Loesungsheft-DE.pdf', 'Examen-1043-Soluciones-ES.pdf', 'Exam-1043-Solutions-EN.pdf'),
    kapitel: [
      k(1, 4, ['laplace', 'baumdiagramm'], t('Ziehen aus einer Urne', 'Extracciones de una urna', 'Drawing balls from an urn')),
      k(2, 6, ['vierfeldertafel'], t('Vierfeldertafel aufstellen', 'Construir una tabla de doble entrada', 'Setting up a two-way table')),
      k(3, 8, ['baumdiagramm', 'vierfeldertafel', 'unabhaengigkeit'], t('Baumdiagramm und bedingte Wahrscheinlichkeit', 'Diagrama de árbol y probabilidad condicional', 'Tree diagram and conditional probability')),
      k(4, 12, ['unabhaengigkeit'], t('Stochastische Unabhängigkeit', 'Eventos independientes', 'Independent events')),
      k(5, 14, ['erwartungswert'], t('Glücksspiel und Erwartungswert', 'Juego de azar y valor esperado', 'Game of chance and expected value')),
    ],
  },
  {
    id: '1582', seiten: 24, quelle: 'hefte/1582',
    titel: t('Klausur 1582', 'Examen 1582', 'Exam 1582'),
    datei: t('Klausur-1582-Loesungsheft-DE.pdf', 'Examen-1582-Soluciones-ES.pdf', 'Exam-1582-Solutions-EN.pdf'),
    kapitel: [
      k(1, 4, ['laplace'], t('Elementare Wahrscheinlichkeiten', 'Probabilidades elementales', 'Basic probabilities')),
      k(2, 6, ['laplace'], t('Glücksrad', 'Ruleta de la fortuna', 'Wheel of fortune')),
      k(3, 8, ['baumdiagramm', 'erwartungswert'], t('Ziehen ohne Zurücklegen', 'Extracciones sin reposición', 'Drawing without replacement')),
      k(4, 12, ['erwartungswert'], t('Ist das Spiel fair?', '¿Es justo el juego?', 'Is the game fair?')),
      k(5, 14, ['erwartungswert', 'baumdiagramm'], t('Zwei Zufallsgrößen vergleichen', 'Comparar dos variables aleatorias', 'Comparing two random variables')),
      k(6, 16, ['vierfeldertafel'], t('Vierfeldertafel lesen', 'Leer una tabla de doble entrada', 'Reading a two-way table')),
      k(7, 18, ['vierfeldertafel'], t('Vierfeldertafel ergänzen', 'Completar una tabla de doble entrada', 'Completing a two-way table')),
    ],
  },
  {
    id: '1594', seiten: 16, quelle: 'hefte/1594',
    titel: t('Unterrichtsmaterial 1594', 'Material de clase 1594', 'Lesson material 1594'),
    datei: t('Material-1594-Loesungsheft-DE.pdf', 'Material-1594-Soluciones-ES.pdf', 'Material-1594-Solutions-EN.pdf'),
    kapitel: [
      k(1, 4, ['geraden-im-raum', 'lagebeziehung'], t('Geraden im Schrägbild', 'Rectas en un dibujo en perspectiva', 'Lines in an oblique drawing')),
      k(2, 6, ['geraden-im-raum', 'lagebeziehung'], t('Richtungsvektoren und Punktprobe', 'Vectores directores y prueba del punto', 'Direction vectors and point test')),
      k(3, 8, ['lagebeziehung'], t('Geraden mit kollinearen Richtungsvektoren', 'Rectas con vectores directores colineales', 'Lines with collinear direction vectors')),
      k(4, 12, ['lagebeziehung'], t('Lagebeziehung bestimmen', 'Determinar la posición relativa', 'Finding the relative position')),
    ],
  },
];
