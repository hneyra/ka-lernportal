/** Lösungshefte zu Klasse 12. Format wie in klasse-11/hefte.mjs; Themen einer anderen Klasse mit ihrer id davor. */
import { t } from '../../helfer.mjs';
const k = (nr, s, themen, titel) => ({ nr, s, themen, titel });

export default [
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
