import { t } from '../../helfer.mjs';

export default {
  id: 'klasse-4',
  reihe: 4,
  slug: t('klasse-4', 'grado-4', 'grade-4'),
  titel: t('Klasse 4', 'Grado 4', 'Grade 4'),
  // Nennt nur, was es schon gibt. Mit neuen Themen ergänzen.
  kurz: t(
    'Zahlen bis eine Million, runden, schriftlich rechnen, Rechenketten, Teiler und Vielfache, Sachaufgaben, Längen, Gewichte, Liter, Zeit, Maßstab, Fläche, Umfang, Linien, Kreis, Körper, Netze, Spiegeln, Drehen, Brüche, Diagramme, Zufall und Kombinieren.',
    'Números hasta un millón, redondear, calcular por escrito, cadenas de cálculo, divisores y múltiplos, problemas, longitudes, pesos, litros, tiempo, escala, área, perímetro, líneas, círculo, cuerpos, desarrollos, reflejar, girar, fracciones, gráficos, azar y combinar.',
    'Numbers to one million, rounding, written calculation, number chains, factors and multiples, word problems, lengths, weights, litres, time, scale, area, perimeter, lines, circles, solids, nets, reflecting, turning, fractions, charts, chance and combining.',
  ),
  // „200 g“ wird gelesen. Passt die Einheit nicht zum Feld, sagt die Seite es.
  einheitPruefen: true,
  // Einfaches Beispiel („12“), wenn eine Eingabe nicht als Zahl lesbar ist.
  grundschule: true,
  // Ein Bereich ohne Themen wird nicht angezeigt.
  bereiche: [
    { id: 'zahlen', titel: t('Zahlen bis eine Million', 'Números hasta un millón', 'Numbers to one million') },
    { id: 'rechnen', titel: t('Schriftlich rechnen', 'Calcular por escrito', 'Written calculation') },
    { id: 'knobeln', titel: t('Rätsel, Teiler, Sachaufgaben', 'Acertijos, divisores y problemas', 'Puzzles, factors and word problems') },
    { id: 'groessen', titel: t('Größen und Maßstab', 'Medidas y escala', 'Measures and scale') },
    { id: 'geometrie', titel: t('Flächen, Körper, Symmetrie', 'Figuras, cuerpos y simetría', 'Shapes, solids and symmetry') },
    { id: 'brueche', titel: t('Brüche', 'Fracciones', 'Fractions') },
    { id: 'daten', titel: t('Daten und Zufall', 'Datos y azar', 'Data and chance') },
  ],
};
