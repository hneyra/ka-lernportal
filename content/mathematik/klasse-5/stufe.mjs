import { t } from '../../helfer.mjs';

export default {
  id: 'klasse-5',
  reihe: 5,
  slug: t('klasse-5', 'grado-5', 'grade-5'),
  titel: t('Klasse 5', 'Grado 5', 'Grade 5'),
  kurz: t(
    'Große Zahlen, Rechnen, Terme, negative Zahlen, Teiler und erste Brüche, dazu Einheiten, Maßstab, Geraden, Winkel, Symmetrie, Flächen, Körper und Daten.',
    'Números grandes, cálculo, expresiones, números negativos, divisores y primeras fracciones; además, unidades, escala, rectas, ángulos, simetría, áreas, cuerpos y datos.',
    'Large numbers, arithmetic, expressions, negative numbers, factors and first fractions, plus units, scale, lines, angles, symmetry, areas, solids and data.',
  ),
  // Themen erscheinen in dieser Gliederung; `bereich` im Thema verweist auf die id.
  bereiche: [
    { id: 'zahlen', titel: t('Zahlen und ihre Schreibweise', 'Los números y cómo se escriben', 'Numbers and how to write them') },
    { id: 'rechnen', titel: t('Rechnen und Terme', 'Cálculo y expresiones', 'Arithmetic and expressions') },
    { id: 'teiler', titel: t('Teiler und Primzahlen', 'Divisores y números primos', 'Factors and primes') },
    { id: 'muster', titel: t('Zählen, Muster, Sachaufgaben', 'Contar, patrones y problemas', 'Counting, patterns and word problems') },
    { id: 'brueche', titel: t('Erste Brüche', 'Primeras fracciones', 'First fractions') },
    { id: 'groessen', titel: t('Größen und Maßstab', 'Magnitudes y escala', 'Measures and scale') },
    { id: 'geometrie', titel: t('Geraden, Winkel, Symmetrie', 'Rectas, ángulos y simetría', 'Lines, angles and symmetry') },
    { id: 'flaechen', titel: t('Flächen und Körper', 'Áreas y cuerpos', 'Areas and solids') },
    { id: 'daten', titel: t('Daten', 'Datos', 'Data') },
  ],
};
