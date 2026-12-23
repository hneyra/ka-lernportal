import { t } from '../../helfer.mjs';

export default {
  id: 'klasse-12',
  reihe: 12,
  slug: t('klasse-12', 'grado-12', 'grade-12'),
  titel: t('Klasse 12', 'Grado 12', 'Grade 12'),
  kurz: t(
    'Gymnasium, Qualifikationsphase: e-Funktionen, Funktionen aus Bedingungen, Integrale und Binomialverteilung auf dem Weg zum Abitur.',
    'Bachillerato alemán, fase de calificación: funciones con e, funciones a partir de condiciones, integrales y distribución binomial, camino al examen final.',
    'German upper school, qualification phase: functions with e, functions from conditions, integrals and the binomial distribution on the way to the final exams.',
  ),
  // Themen erscheinen in dieser Gliederung; `bereich` im Thema verweist auf die id.
  bereiche: [
    { id: 'ableitungen', titel: t('Differentialrechnung', 'Cálculo diferencial', 'Differential calculus') },
    { id: 'integrale', titel: t('Integralrechnung', 'Cálculo integral', 'Integral calculus') },
    { id: 'stochastik', titel: t('Wahrscheinlichkeit', 'Probabilidad', 'Probability') },
  ],
};
