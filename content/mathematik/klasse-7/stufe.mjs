import { t } from '../../helfer.mjs';

export default {
  id: 'klasse-7',
  reihe: 7,
  slug: t('klasse-7', 'grado-7', 'grade-7'),
  titel: t('Klasse 7', 'Grado 7', 'Grade 7'),
  kurz: t(
    'Brüche und negative Zahlen, Terme und Gleichungen, Dreisatz und Prozente, dazu Winkel, Dreiecke, Flächen, Daten und Zufall.',
    'Fracciones y números negativos, expresiones y ecuaciones, regla de tres y porcentajes, además de ángulos, triángulos, áreas, datos y azar.',
    'Fractions and negative numbers, expressions and equations, proportion and percentages, plus angles, triangles, areas, data and chance.',
  ),
  // Themen erscheinen in dieser Gliederung; `bereich` im Thema verweist auf die id.
  bereiche: [
    { id: 'zahlen', titel: t('Brüche und negative Zahlen', 'Fracciones y números negativos', 'Fractions and negative numbers') },
    { id: 'algebra', titel: t('Terme und Gleichungen', 'Expresiones y ecuaciones', 'Expressions and equations') },
    { id: 'zuordnungen', titel: t('Zuordnungen und Prozente', 'Proporcionalidad y porcentajes', 'Proportion and percentages') },
    { id: 'winkel', titel: t('Winkel und Dreiecke', 'Ángulos y triángulos', 'Angles and triangles') },
    { id: 'flaechen', titel: t('Flächen', 'Áreas', 'Areas') },
    { id: 'daten', titel: t('Daten und Zufall', 'Datos y azar', 'Data and chance') },
  ],
};
