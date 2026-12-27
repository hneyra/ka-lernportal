import { t } from '../../helfer.mjs';

export default {
  id: 'klasse-3',
  reihe: 3,
  slug: t('klasse-3', 'grado-3', 'grade-3'),
  titel: t('Klasse 3', 'Grado 3', 'Grade 3'),
  // Nennt nur, was es schon gibt. Mit neuen Themen ergänzen.
  kurz: t(
    'Zahlen bis 1000, runden und schätzen, plus und minus in Schritten und untereinander, Einmaleins, malnehmen und teilen in Schritten, teilen mit Rest, Geld, Uhr und Kalender, Längen, Gewichte und Liter, Rechengeschichten, Tabellen und Diagramme, Formen, Körper und Zufall.',
    'Números hasta 1000, redondear y estimar, sumar y restar en pasos y por escrito, tablas de multiplicar, multiplicar y dividir en pasos, dividir con resto, dinero, reloj y calendario, longitudes, pesos y litros, historias con números, tablas y gráficos, figuras, cuerpos y azar.',
    'Numbers to 1000, rounding and estimating, adding and subtracting in steps and in columns, times tables, multiplying and dividing in steps, remainders, money, clock and calendar, lengths, weights and litres, number stories, tables and charts, shapes, solids and chance.',
  ),
  // „45 ct“ wird gelesen. Passt die Einheit nicht zum Feld, sagt die Seite es.
  einheitPruefen: true,
  // Einfaches Beispiel („12“), wenn eine Eingabe nicht als Zahl lesbar ist.
  grundschule: true,
  // Ein Bereich ohne Themen wird nicht angezeigt.
  bereiche: [
    { id: 'zahlen', titel: t('Zahlen bis 1000', 'Números hasta 1000', 'Numbers to 1000') },
    { id: 'plus-minus', titel: t('Plus und Minus', 'Sumar y restar', 'Plus and minus') },
    { id: 'mal-geteilt', titel: t('Mal und Geteilt', 'Multiplicar y dividir', 'Times and divide') },
    { id: 'groessen', titel: t('Geld und andere Größen', 'Dinero y otras medidas', 'Money and other measures') },
    { id: 'sachaufgaben', titel: t('Sachaufgaben', 'Problemas con texto', 'Word problems') },
    { id: 'geometrie', titel: t('Formen und Körper', 'Figuras y cuerpos', 'Shapes and solids') },
    { id: 'daten', titel: t('Daten, Kombinieren, Zufall', 'Datos, combinar y azar', 'Data, combining and chance') },
  ],
};
