import { t } from '../../helfer.mjs';

export default {
  id: 'klasse-8',
  reihe: 8,
  slug: t('klasse-8', 'grado-8', 'grade-8'),
  titel: t('Klasse 8', 'Grado 8', 'Grade 8'),
  kurz: t(
    'Rechnen mit negativen Zahlen und Termen, Gleichungen lösen, Zuordnungen und Geraden.',
    'Números negativos y expresiones, ecuaciones, proporcionalidad y rectas.',
    'Negative numbers and algebraic expressions, equations, proportion and straight lines.',
  ),
  // Themen erscheinen in dieser Gliederung; `bereich` im Thema verweist auf die id.
  bereiche: [
    { id: 'algebra', titel: t('Zahlen und Terme', 'Números y expresiones', 'Numbers and expressions') },
    { id: 'gleichungen', titel: t('Gleichungen', 'Ecuaciones', 'Equations') },
    { id: 'funktionen', titel: t('Zuordnungen und lineare Funktionen', 'Relaciones y funciones lineales', 'Relationships and linear functions') },
  ],
};
