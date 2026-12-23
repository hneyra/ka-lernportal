/** Lösungshefte zu Klasse 10. Format wie in klasse-11/hefte.mjs. Leere Themenliste: Das Thema gehört in eine tiefere Klasse und fehlt noch. */
import { t } from '../../helfer.mjs';
const k = (nr, s, themen, titel) => ({ nr, s, themen, titel });

export default [
  {
    id: '881', seiten: 24, quelle: 'hefte/881',
    titel: t('MSA-Übung 881', 'Práctica 881', 'Practice 881'),
    datei: t('MSA-Uebung-881-Loesungsheft-DE.pdf', 'Practica-881-Soluciones-ES.pdf', 'Practice-881-Solutions-EN.pdf'),
    kapitel: [
      k(1, 4, ['potenzgesetze'], t('Potenzen, Wurzeln und Zehnerpotenzen', 'Potencias, raíces y potencias de diez', 'Powers, roots and powers of ten')),
      k(2, 5, [], t('Lineare und quadratische Gleichung', 'Ecuación lineal y cuadrática', 'Linear and quadratic equation')),
      k(3, 5, [], t('Prozentrechnung', 'Porcentajes', 'Percentages')),
      k(4, 6, [], t('Geradengleichung', 'Ecuación de una recta', 'Equation of a line')),
      k(5, 7, ['sinus-kosinus-tangens'], t('Seitenverhältnisse im rechtwinkligen Dreieck', 'Razones en el triángulo rectángulo', 'Ratios in a right-angled triangle')),
      k(6, 7, [], t('Volumen und Oberfläche eines Quaders', 'Volumen y superficie de un prisma rectangular', 'Volume and surface area of a cuboid')),
      k(7, 8, ['wachstum'], t('Lineares und exponentielles Wachstum', 'Crecimiento lineal y exponencial', 'Linear and exponential growth')),
      k(8, 8, [], t('Modalwert, Median und Mittelwert', 'Moda, mediana y media', 'Mode, median and mean')),
      k(9, 9, ['klasse-11/laplace', 'klasse-11/baumdiagramm'], t('Zweistufiges Zufallsexperiment', 'Experimento de dos etapas', 'Two-stage random experiment')),
      k(10, 10, ['sinus-kosinus-tangens'], t('Längen und Winkel berechnen', 'Calcular longitudes y ángulos', 'Finding lengths and angles')),
      k(11, 12, ['zylinder-kegel-kugel'], t('Zylinder und Kegel', 'Cilindro y cono', 'Cylinder and cone')),
      k(12, 14, ['wachstum', 'klasse-11/exponentiell'], t('Exponentielle Abnahme', 'Disminución exponencial', 'Exponential decay')),
      k(13, 17, [], t('Parabel als Modell', 'Una parábola como modelo', 'A parabola as a model')),
    ],
  },
  {
    id: '957', seiten: 20, quelle: 'hefte/957',
    titel: t('Mathearbeit 957', 'Examen 957', 'Exam 957'),
    datei: t('Mathearbeit-957-Loesungsheft-DE.pdf', 'Examen-957-Soluciones-ES.pdf', 'Exam-957-Solutions-EN.pdf'),
    kapitel: [
      k(1, 4, ['bogenmass'], t('Grad- und Bogenmaß', 'Grados y radianes', 'Degrees and radians')),
      k(2, 8, ['zylinder-kegel-kugel'], t('Volumen von Kugeln', 'Volumen de esferas', 'Volume of spheres')),
      k(3, 10, ['kreisausschnitt', 'bogenmass'], t('Kreisausschnitt und Kreisbogen', 'Sector circular y arco', 'Sectors and arcs')),
      k(4, 13, [], t('Quadratische Gleichung', 'Ecuación cuadrática', 'Quadratic equation')),
      k(5, 14, ['kreisausschnitt'], t('Teil eines Kreisrings', 'Parte de un anillo circular', 'Part of a ring')),
    ],
  },
  {
    id: '960', seiten: 20, quelle: 'hefte/960',
    titel: t('Mathearbeit 960', 'Examen 960', 'Exam 960'),
    datei: t('Mathearbeit-960-Loesungsheft-DE.pdf', 'Examen-960-Soluciones-ES.pdf', 'Exam-960-Solutions-EN.pdf'),
    kapitel: [
      k(1, 4, ['potenzgesetze'], t('Terme mit Potenzen und Wurzeln', 'Expresiones con potencias y raíces', 'Expressions with powers and roots')),
      k(2, 8, ['potenzfunktionen'], t('Potenzfunktionen und ihre Graphen', 'Funciones potencia y sus gráficas', 'Power functions and their graphs')),
      k(3, 12, ['wachstum'], t('Zinseszins und Inflation', 'Interés compuesto e inflación', 'Compound interest and inflation')),
    ],
  },
];
