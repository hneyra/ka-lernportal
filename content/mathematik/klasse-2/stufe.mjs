import { t } from '../../helfer.mjs';

export default {
  id: 'klasse-2',
  reihe: 2,
  slug: t('klasse-2', 'grado-2', 'grade-2'),
  titel: t('Klasse 2', 'Grado 2', 'Grade 2'),
  // Nennt nur, was es schon gibt. Mit neuen Themen ergänzen.
  kurz: t(
    'Zahlen bis 100, plus und minus, Zahlenmauern, Einmaleins und Teilen, Geld, Uhr und Kalender, Längen, Rechengeschichten, Formen und Körper, Strichlisten, Tabellen und Zufall, Muster und Reihen.',
    'Números hasta 100, sumar y restar, muros de números, tablas y dividir, dinero, reloj y calendario, longitudes, historias con números, figuras y cuerpos, rayitas, tablas y azar, patrones y series.',
    'Numbers to 100, plus and minus, number walls, times tables and dividing, money, clock and calendar, lengths, number stories, shapes and solids, tallies, tables and chance, patterns and sequences.',
  ),
  // „45 ct“ wird gelesen. Passt die Einheit nicht zum Feld, sagt die Seite es.
  einheitPruefen: true,
  // Einfaches Beispiel („12“), wenn eine Eingabe nicht als Zahl lesbar ist.
  grundschule: true,
  // Ein Bereich ohne Themen wird nicht angezeigt.
  bereiche: [
    { id: 'zahlen', titel: t('Zahlen bis 100', 'Números hasta 100', 'Numbers to 100') },
    { id: 'plus-minus', titel: t('Plus und Minus', 'Sumar y restar', 'Plus and minus') },
    { id: 'mal-geteilt', titel: t('Mal und Geteilt', 'Multiplicar y dividir', 'Times and divide') },
    { id: 'groessen', titel: t('Geld, Zeit, Längen', 'Dinero, tiempo, longitudes', 'Money, time, lengths') },
    { id: 'sachaufgaben', titel: t('Rechengeschichten', 'Historias con números', 'Number stories') },
    { id: 'geometrie', titel: t('Formen und Körper', 'Figuras y cuerpos', 'Shapes and solids') },
    { id: 'daten', titel: t('Daten und Zufall', 'Datos y azar', 'Data and chance') },
    { id: 'muster', titel: t('Muster', 'Patrones', 'Patterns') },
  ],
};
