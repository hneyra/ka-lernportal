import { t } from '../../helfer.mjs';

export default {
  id: 'klasse-8',
  reihe: 8,
  slug: t('klasse-8', 'grado-8', 'grade-8'),
  titel: t('Klasse 8', 'Grado 8', 'Grade 8'),
  kurz: t(
    'Terme, Gleichungen und Geraden, dazu Prozente und Zinsen, Kreis und Zylinder, Daten und Zufall.',
    'Expresiones, ecuaciones y rectas, además de porcentajes e intereses, círculo y cilindro, datos y azar.',
    'Expressions, equations and straight lines, plus percentages and interest, circles and cylinders, data and chance.',
  ),
  // Themen erscheinen in dieser Gliederung; `bereich` im Thema verweist auf die id.
  bereiche: [
    { id: 'algebra', titel: t('Zahlen und Terme', 'Números y expresiones', 'Numbers and expressions') },
    { id: 'gleichungen', titel: t('Gleichungen', 'Ecuaciones', 'Equations') },
    { id: 'funktionen', titel: t('Zuordnungen und lineare Funktionen', 'Relaciones y funciones lineales', 'Relationships and linear functions') },
    { id: 'prozente', titel: t('Prozente und Zinsen', 'Porcentajes e intereses', 'Percentages and interest') },
    { id: 'koerper', titel: t('Kreis und Körper', 'Círculo y cuerpos', 'Circles and solids') },
    { id: 'daten', titel: t('Daten und Zufall', 'Datos y azar', 'Data and chance') },
  ],
};
