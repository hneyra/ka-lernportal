/** Lösungshefte zu Klasse 12. Format wie in klasse-11/hefte.mjs; Themen einer anderen Klasse mit ihrer id davor. */
import { t } from '../../helfer.mjs';
const k = (nr, s, themen, titel) => ({ nr, s, themen, titel });

export default [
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
