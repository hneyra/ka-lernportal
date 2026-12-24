import { t } from '../../helfer.mjs';

export default {
  id: 'klasse-7',
  reihe: 7,
  slug: t('klasse-7', 'grado-7', 'grade-7'),
  titel: t('Klasse 7', 'Grado 7', 'Grade 7'),
  kurz: t(
    'Brüche, Dezimalzahlen und negative Zahlen, erste Terme und Gleichungen, dazu Dreisatz und Prozente.',
    'Fracciones, decimales y números negativos, primeras expresiones y ecuaciones, además de regla de tres y porcentajes.',
    'Fractions, decimals and negative numbers, first expressions and equations, plus proportion and percentages.',
  ),
  // Themen erscheinen in dieser Gliederung; `bereich` im Thema verweist auf die id.
  bereiche: [
    { id: 'zahlen', titel: t('Brüche und negative Zahlen', 'Fracciones y números negativos', 'Fractions and negative numbers') },
    { id: 'algebra', titel: t('Terme und Gleichungen', 'Expresiones y ecuaciones', 'Expressions and equations') },
    { id: 'zuordnungen', titel: t('Zuordnungen und Prozente', 'Proporcionalidad y porcentajes', 'Proportion and percentages') },
  ],
};
