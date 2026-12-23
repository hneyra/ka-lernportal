import { t } from '../../helfer.mjs';

export default {
  id: 'klasse-9',
  reihe: 9,
  slug: t('klasse-9', 'grado-9', 'grade-9'),
  titel: t('Klasse 9', 'Grado 9', 'Grade 9'),
  kurz: t(
    'Wurzeln, Parabeln und quadratische Gleichungen, dazu Pythagoras, Ähnlichkeit und Prismen.',
    'Raíces, parábolas y ecuaciones cuadráticas, además de Pitágoras, semejanza y prismas.',
    'Square roots, parabolas and quadratic equations, plus Pythagoras, similarity and prisms.',
  ),
  // Themen erscheinen in dieser Gliederung; `bereich` im Thema verweist auf die id.
  bereiche: [
    { id: 'algebra', titel: t('Wurzeln und Gleichungen', 'Raíces y ecuaciones', 'Roots and equations') },
    { id: 'funktionen', titel: t('Quadratische Funktionen', 'Funciones cuadráticas', 'Quadratic functions') },
    { id: 'dreiecke', titel: t('Pythagoras und Ähnlichkeit', 'Pitágoras y semejanza', 'Pythagoras and similarity') },
    { id: 'koerper', titel: t('Körper', 'Cuerpos geométricos', 'Solids') },
  ],
};
