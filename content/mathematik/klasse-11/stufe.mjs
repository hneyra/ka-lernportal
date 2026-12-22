import { t } from '../../helfer.mjs';

export default {
  id: 'klasse-11',
  reihe: 11,
  slug: t('klasse-11', 'grado-11', 'grade-11'),
  titel: t('Klasse 11', 'Grado 11', 'Grade 11'),
  kurz: t(
    'Gymnasium, Einführungsphase: von Gleichungen bis zur bedingten Wahrscheinlichkeit.',
    'Bachillerato alemán, año de introducción: de las ecuaciones a la probabilidad condicional.',
    'German upper school, introductory year: from equations to conditional probability.',
  ),
  // Themen erscheinen in dieser Gliederung; `bereich` im Thema verweist auf die id.
  bereiche: [
    { id: 'algebra', titel: t('Algebra', 'Álgebra', 'Algebra') },
    { id: 'funktionen', titel: t('Funktionen', 'Funciones', 'Functions') },
    { id: 'analysis', titel: t('Analysis', 'Análisis', 'Calculus') },
    { id: 'stochastik', titel: t('Stochastik', 'Probabilidad', 'Probability') },
  ],
};
