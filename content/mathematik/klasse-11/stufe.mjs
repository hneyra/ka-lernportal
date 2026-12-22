import { t } from '../../helfer.mjs';

export default {
  id: 'klasse-11',
  reihe: 11,
  slug: t('klasse-11', 'grado-11', 'grade-11'),
  titel: t('Klasse 11', 'Grado 11', 'Grade 11'),
  kurz: t(
    'Gymnasium, Einführungsphase: von Gleichungen und Ableitungen bis zu Wahrscheinlichkeit und Geraden im Raum.',
    'Bachillerato alemán, año de introducción: de las ecuaciones y derivadas a la probabilidad y las rectas en el espacio.',
    'German upper school, introductory year: from equations and derivatives to probability and lines in space.',
  ),
  // Themen erscheinen in dieser Gliederung; `bereich` im Thema verweist auf die id.
  bereiche: [
    { id: 'algebra', titel: t('Algebra', 'Álgebra', 'Algebra') },
    { id: 'funktionen', titel: t('Funktionen', 'Funciones', 'Functions') },
    { id: 'analysis', titel: t('Analysis', 'Análisis', 'Calculus') },
    { id: 'stochastik', titel: t('Stochastik', 'Probabilidad', 'Probability') },
    { id: 'geometrie', titel: t('Geometrie', 'Geometría', 'Geometry') },
  ],
};
