/** Lösungshefte zu Klasse 13. Format wie in klasse-11/hefte.mjs; Themen einer anderen Klasse mit ihrer id davor. */
import { t } from '../../helfer.mjs';
const k = (nr, s, themen, titel) => ({ nr, s, themen, titel });

export default [
  {
    id: '991', seiten: 28, quelle: 'hefte/991',
    titel: t('Klausur 991', 'Examen 991', 'Exam 991'),
    datei: t('Klausur-991-Loesungsheft-DE.pdf', 'Examen-991-Soluciones-ES.pdf', 'Exam-991-Solutions-EN.pdf'),
    kapitel: [
      k(1, 4, ['gebrochenrationale-funktionen', 'klasse-11/unendlich'], t('Gebrochenrationale Funktionen', 'Funciones racionales', 'Rational functions')),
      k(2, 12, ['abstaende', 'klasse-12/ebenen-im-raum'], t('Abstände, Winkel und Volumen mit Ebenen', 'Distancias, ángulos y volumen con planos', 'Distances, angles and volume with planes')),
    ],
  },
  {
    id: '1256', seiten: 32, quelle: 'hefte/1256',
    titel: t('Klassenarbeit 1256', 'Examen 1256', 'Exam 1256'),
    datei: t('Klassenarbeit-1256-Loesungsheft-DE.pdf', 'Examen-1256-Soluciones-ES.pdf', 'Exam-1256-Solutions-EN.pdf'),
    kapitel: [
      k(1, 4, ['normalverteilung', 'normalnaeherung'], t('Grundlagen der Normalverteilung', 'Bases de la distribución normal', 'Basics of the normal distribution')),
      k(2, 18, ['normalverteilung'], t('Standardnormalverteilung', 'Distribución normal estándar', 'Standard normal distribution')),
      k(3, 20, ['normalnaeherung', 'klasse-12/binomialverteilung'], t('Näherung der Binomialverteilung', 'Aproximación de la binomial', 'Approximating the binomial distribution')),
      k(4, 24, ['normalverteilung'], t('Normalverteilte Messwerte', 'Medidas con distribución normal', 'Normally distributed measurements')),
    ],
  },
  {
    id: '1257', seiten: 24, quelle: 'hefte/1257',
    titel: t('Klausur 1257', 'Examen 1257', 'Exam 1257'),
    datei: t('Klausur-1257-Loesungsheft-DE.pdf', 'Examen-1257-Soluciones-ES.pdf', 'Exam-1257-Solutions-EN.pdf'),
    kapitel: [
      k(1, 4, ['klasse-12/produkt-kettenregel', 'klasse-12/e-funktionen'], t('Ableitungen mit der e-Funktion', 'Derivadas con la función exponencial', 'Derivatives with the exponential function')),
      k(2, 8, ['klasse-12/e-funktionen', 'klasse-11/tangente'], t('Untersuchung einer e-Funktion', 'Estudio de una función con e', 'Investigating a function with e')),
      k(3, 12, ['e-funktionen-modelle'], t('Eine e-Funktion als Modell', 'Una función con e como modelo', 'A function with e as a model')),
    ],
  },
];
