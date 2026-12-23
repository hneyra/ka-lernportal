import { t } from '../../helfer.mjs';

export default {
  id: 'klasse-10',
  reihe: 10,
  slug: t('klasse-10', 'grado-10', 'grade-10'),
  titel: t('Klasse 10', 'Grado 10', 'Grade 10'),
  kurz: t(
    'Gymnasium und Mittlerer Schulabschluss: Potenzen, Wachstum, Sinus und Kosinus, Kreise und runde Körper.',
    'Secundaria alemana, hasta el examen de nivel medio (MSA): potencias, crecimiento, seno y coseno, círculos y cuerpos redondos.',
    'German secondary school, up to the intermediate leaving exam (MSA): powers, growth, sine and cosine, circles and round solids.',
  ),
  // Themen erscheinen in dieser Gliederung; `bereich` im Thema verweist auf die id.
  bereiche: [
    { id: 'algebra', titel: t('Zahlen und Terme', 'Números y expresiones', 'Numbers and expressions') },
    { id: 'funktionen', titel: t('Funktionen und Wachstum', 'Funciones y crecimiento', 'Functions and growth') },
    { id: 'trigonometrie', titel: t('Dreiecke und Winkel', 'Triángulos y ángulos', 'Triangles and angles') },
    { id: 'koerper', titel: t('Kreis und Körper', 'Círculo y cuerpos', 'Circles and solids') },
  ],
};
