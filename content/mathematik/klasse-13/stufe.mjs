import { t } from '../../helfer.mjs';

export default {
  id: 'klasse-13',
  reihe: 13,
  slug: t('klasse-13', 'grado-13', 'grade-13'),
  titel: t('Klasse 13', 'Grado 13', 'Grade 13'),
  kurz: t(
    'Gymnasium, letztes Jahr vor dem Abitur: gebrochenrationale Funktionen, e-Funktionen als Modell, Abstände und Lotfußpunkte im Raum, Normalverteilung.',
    'Bachillerato alemán, último año antes del examen final: funciones racionales, funciones con e como modelo, distancias y pies de perpendiculares en el espacio, distribución normal.',
    'German upper school, the last year before the final exams: rational functions, functions with e as models, distances and feet of perpendiculars in space, the normal distribution.',
  ),
  bereiche: [
    { id: 'ableitungen', titel: t('Differentialrechnung', 'Cálculo diferencial', 'Differential calculus') },
    { id: 'geometrie', titel: t('Geometrie im Raum', 'Geometría del espacio', 'Geometry in space') },
    { id: 'stochastik', titel: t('Wahrscheinlichkeit', 'Probabilidad', 'Probability') },
  ],
};
