import { t } from '../../helfer.mjs';

export default {
  id: 'klasse-6',
  reihe: 6,
  slug: t('klasse-6', 'grado-6', 'grade-6'),
  titel: t('Klasse 6', 'Grado 6', 'Grade 6'),
  kurz: t(
    'Teiler, Brüche, Dezimalzahlen und negative Zahlen, dazu Winkel, Flächen, Körper, Einheiten, Dreisatz, Terme und Diagramme.',
    'Divisores, fracciones, números decimales y negativos; además, ángulos, áreas, cuerpos, unidades, regla de tres, expresiones y gráficos.',
    'Factors, fractions, decimals and negative numbers, plus angles, areas, solids, units, the rule of three, expressions and charts.',
  ),
  // Themen erscheinen in dieser Gliederung; `bereich` im Thema verweist auf die id.
  bereiche: [
    { id: 'teiler', titel: t('Teiler und Primzahlen', 'Divisores y números primos', 'Factors and primes') },
    { id: 'brueche', titel: t('Brüche', 'Fracciones', 'Fractions') },
    { id: 'zahlen', titel: t('Dezimalzahlen und ganze Zahlen', 'Números decimales y enteros', 'Decimals and integers') },
    { id: 'geometrie', titel: t('Geometrie', 'Geometría', 'Geometry') },
    { id: 'groessen', titel: t('Größen und Verhältnisse', 'Magnitudes y proporciones', 'Measures and proportions') },
    { id: 'terme', titel: t('Terme und Gleichungen', 'Expresiones y ecuaciones', 'Expressions and equations') },
    { id: 'daten', titel: t('Daten', 'Datos', 'Data') },
  ],
};
