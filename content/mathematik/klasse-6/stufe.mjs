import { t } from '../../helfer.mjs';

export default {
  id: 'klasse-6',
  reihe: 6,
  slug: t('klasse-6', 'grado-6', 'grade-6'),
  titel: t('Klasse 6', 'Grado 6', 'Grade 6'),
  kurz: t(
    'Teiler und Primzahlen, Brüche verstehen und mit ihnen rechnen, Dezimalzahlen und negative Zahlen.',
    'Divisores y números primos, entender las fracciones y calcular con ellas, números decimales y negativos.',
    'Factors and primes, understanding and using fractions, decimals and negative numbers.',
  ),
  // Themen erscheinen in dieser Gliederung; `bereich` im Thema verweist auf die id.
  bereiche: [
    { id: 'teiler', titel: t('Teiler und Primzahlen', 'Divisores y números primos', 'Factors and primes') },
    { id: 'brueche', titel: t('Brüche', 'Fracciones', 'Fractions') },
    { id: 'zahlen', titel: t('Dezimalzahlen und ganze Zahlen', 'Números decimales y enteros', 'Decimals and integers') },
  ],
};
