/** Lösungshefte zu Klasse 5. Format wie in klasse-11/hefte.mjs. Leere Themenliste: Das Thema fehlt noch.
 *  Leerzeilen trennen Kapitel, die in verschiedenen Zweigen bearbeitet werden, damit git sie ohne Konflikt zusammenführt. */
import { t } from '../../helfer.mjs';
const k = (nr, s, themen, titel) => ({ nr, s, themen, titel });

/** Kopf eines Hefts; art = Name in der deutschen Datei */
const heft = (id, seiten, art, kapitel) => ({
  id, seiten, quelle: `hefte/${id}`,
  titel: art === 'Material' ? t(`Material ${id}`, `Material ${id}`, `Worksheets ${id}`) : t(`${art} ${id}`, `Examen ${id}`, `Exam ${id}`),
  datei: art === 'Material' ? t(`Material-${id}-Loesungsheft-DE.pdf`, `Material-${id}-Soluciones-ES.pdf`, `Material-${id}-Solutions-EN.pdf`) : t(`${art}-${id}-Loesungsheft-DE.pdf`, `Examen-${id}-Soluciones-ES.pdf`, `Exam-${id}-Solutions-EN.pdf`),
  kapitel,
});

export default [
  heft('434', 16, 'Mathearbeit', [
    k(1, 4, ['erste-brueche'], t('Vom Bruch zur gemischten Zahl', 'De fracción a número mixto', 'From fraction to mixed number')),
    k(2, 5, ['erste-brueche'], t('Von der gemischten Zahl zum Bruch', 'De número mixto a fracción', 'From mixed number to fraction')),
    k(3, 6, ['erste-brueche', 'einheiten'], t('Bruchteile von Längen', 'Fracciones de una longitud', 'Fractions of a length')),
    k(4, 7, ['erste-brueche'], t('Der Teil ist gesucht', 'Se busca la parte', 'Finding the part')),
    k(5, 8, ['erste-brueche'], t('Das Ganze ist gesucht', 'Se busca el total', 'Finding the whole')),
    k(6, 9, ['erste-brueche'], t('Anteile ablesen', 'Leer la fracción pintada', 'Reading fractions from pictures')),
  ]),

  heft('433', 16, 'Mathearbeit', [
    k(1, 4, ['zahlensysteme'], t('Vom Zweiersystem ins Zehnersystem', 'Del sistema binario al decimal', 'From base two to base ten')),
    k(2, 6, ['zahlensysteme'], t('Vom Zehnersystem ins Zweiersystem', 'Del sistema decimal al binario', 'From base ten to base two')),
    k(3, 8, ['grosse-zahlen'], t('Zahlen in Worten und Ziffern', 'Números con palabras y con cifras', 'Numbers in words and digits')),
    k(4, 10, ['grosse-zahlen'], t('Zahlen runden', 'Redondear números', 'Rounding numbers')),
    k(5, 11, ['grosse-zahlen'], t('Zahlen vergleichen', 'Comparar números', 'Comparing numbers')),
    k(6, 12, ['terme-und-rechenregeln'], t('Vom Text zum Term', 'Del texto a la expresión', 'From words to expressions')),
  ]),

  heft('435', 16, 'Mathearbeit', [
    k(1, 6, ['zaehlen-und-muster'], t('Verschiedene Dinge anordnen', 'Ordenar objetos distintos', 'Arranging different objects')),
    k(2, 7, ['zaehlen-und-muster'], t('Anordnen, wenn einige gleich sind', 'Ordenar cuando algunos son iguales', 'Arranging when some are the same')),
    k(3, 8, ['zaehlen-und-muster'], t('Mit und ohne Wiederholung', 'Con y sin repetición', 'With and without repetition')),
    k(4, 10, ['zaehlen-und-muster'], t('Reihe und Kreis', 'En fila y en círculo', 'In a row and in a circle')),
  ]),

  heft('436', 16, 'Mathearbeit', [
    k(1, 4, ['zahlen-unter-null'], t('Ganze Zahlen addieren und subtrahieren', 'Sumar y restar enteros', 'Adding and subtracting integers')),
    k(2, 6, ['zahlen-unter-null'], t('Ordnen und Betrag', 'Orden y valor absoluto', 'Ordering and absolute value')),
    k(3, 7, ['zahlen-unter-null', 'terme-und-rechenregeln'], t('Klammern setzen', 'Colocar paréntesis', 'Placing brackets')),
    k(4, 8, ['terme-und-rechenregeln', 'zahlen-unter-null'], t('Vom Text zum Term', 'Del texto a la expresión', 'From words to expressions')),
    k(5, 9, ['zahlen-unter-null'], t('Terme mit ganzen Zahlen', 'Expresiones con enteros', 'Expressions with integers')),
    k(6, 10, ['zahlen-unter-null'], t('Sachaufgabe mit ganzen Zahlen', 'Problema con enteros', 'Word problem with integers')),
  ]),

  heft('456', 16, 'Mathearbeit', [
    k(1, 4, ['erste-brueche'], t('Kürzen und gemischte Zahlen', 'Simplificar y números mixtos', 'Simplifying and mixed numbers')),
    k(2, 6, ['erste-brueche'], t('Anteil, Teil und Ganzes', 'Fracción, parte y total', 'Fraction, part and whole')),
    k(3, 7, ['erste-brueche'], t('Anteile in einer Sachaufgabe', 'Fracciones en un problema', 'Fractions in a word problem')),
    k(4, 8, ['erste-brueche'], t('Brüche vergleichen', 'Comparar fracciones', 'Comparing fractions')),
    k(5, 9, ['erste-brueche'], t('Um einen Bruchteil mehr', 'Una fracción más', 'A fraction more')),
  ]),

  heft('454', 20, 'Mathearbeit', [
    k(1, 4, ['einheiten'], t('Einheiten umrechnen', 'Convertir unidades', 'Converting units')),
    k(2, 8, ['einheiten'], t('Größen vergleichen', 'Comparar medidas', 'Comparing measurements')),
    k(3, 9, ['zeit-und-massstab'], t('Beginn, Dauer und Ende', 'Inicio, duración y final', 'Start, duration and end')),
    k(4, 10, ['zeit-und-massstab'], t('Maßstab', 'Escala', 'Scale')),
    k(5, 12, ['koordinaten-und-vierecke', 'umfang-und-flaecheninhalt'], t('Fläche im Koordinatensystem', 'Área en el plano de coordenadas', 'Area on a coordinate grid')),
    k(6, 14, ['umfang-und-flaecheninhalt'], t('Rechteck und Quadrat', 'Rectángulo y cuadrado', 'Rectangle and square')),
  ]),

  heft('461', 20, 'Mathearbeit', [
    k(1, 4, ['schriftlich-rechnen'], t('Schriftlich dividieren mit Rest', 'División escrita con resto', 'Long division with a remainder')),
    k(2, 6, ['grosse-zahlen'], t('Zahlen runden', 'Redondear números', 'Rounding numbers')),
    k(3, 6, ['grosse-zahlen'], t('Rückwärts runden', 'Redondear hacia atrás', 'Rounding backwards')),

    k(4, 7, ['einheiten'], t('Ohne Komma schreiben', 'Escribir sin coma', 'Writing without a decimal point')),
    k(5, 8, ['einheiten'], t('Mit Größen rechnen', 'Calcular con medidas', 'Calculating with measurements')),
    k(6, 10, ['einheiten', 'zeit-und-massstab'], t('Größen einschätzen', 'Valorar medidas', 'Judging measurements')),
    k(7, 11, ['einheiten', 'zeit-und-massstab'], t('Einheiten umrechnen', 'Convertir unidades', 'Converting units')),
    k(8, 12, ['einheiten'], t('Eine Länge aufteilen', 'Repartir una longitud', 'Dividing up a length')),

    k(9, 13, ['sachaufgaben'], t('Zwei Preise finden', 'Hallar dos precios', 'Finding two prices')),
  ]),

  heft('460', 24, 'Mathearbeit', [
    k(1, 4, ['winkel', 'zeit-und-massstab'], t('Wege im Koordinatensystem', 'Recorridos en el plano de coordenadas', 'Routes on a coordinate grid')),
    k(2, 7, ['quader-und-netze'], t('Schrägbilder und Netze', 'Perspectiva y desarrollos', 'Oblique views and nets')),
    k(3, 10, ['umfang-und-flaecheninhalt'], t('Flächeneinheiten', 'Unidades de área', 'Units of area')),
    k(4, 12, ['umfang-und-flaecheninhalt'], t('Rechtecke', 'Rectángulos', 'Rectangles')),
    k(5, 14, ['umfang-und-flaecheninhalt'], t('Sachaufgabe mit Flächen', 'Problema con áreas', 'Word problem with areas')),
    k(6, 15, ['quader-und-netze'], t('Volumeneinheiten', 'Unidades de volumen', 'Units of volume')),
    k(7, 16, ['quader-und-netze'], t('Oberfläche und Volumen', 'Superficie y volumen', 'Surface area and volume')),

    k(8, 18, ['terme-und-rechenregeln'], t('Quadratzahlen', 'Números cuadrados', 'Square numbers')),

    k(9, 19, ['quader-und-netze'], t('Quader und Würfel', 'Prismas rectangulares y cubos', 'Cuboids and cubes')),
  ]),

  heft('465', 24, 'Mathearbeit', [
    k(1, 4, ['teiler-und-primzahlen'], t('ggT und kgV mit Primfaktoren', 'MCD y mcm con factores primos', 'HCF and LCM using prime factors')),

    k(2, 8, ['klasse-6/brueche-addieren'], t('Brüche addieren und subtrahieren', 'Sumar y restar fracciones', 'Adding and subtracting fractions')),
    k(3, 11, ['klasse-6/brueche-multiplizieren'], t('Brüche multiplizieren und dividieren', 'Multiplicar y dividir fracciones', 'Multiplying and dividing fractions')),
    k(4, 14, ['klasse-6/brueche-addieren'], t('Vom Text zum Term mit Brüchen', 'Del texto a la expresión con fracciones', 'From words to expressions with fractions')),
    k(5, 15, ['erste-brueche'], t('Bruchteil und Rest', 'Fracción y resto', 'Fraction and remainder')),
    k(6, 16, ['erste-brueche'], t('Das Ganze ist gesucht', 'Se busca el total', 'Finding the whole')),
  ]),

  heft('468', 16, 'Mathearbeit', [
    k(1, 4, ['terme-und-rechenregeln'], t('Terme berechnen', 'Calcular expresiones', 'Evaluating expressions')),
    k(2, 6, ['terme-und-rechenregeln'], t('Vom Text zum Term', 'Del texto a la expresión', 'From words to expressions')),
    k(3, 8, ['rechenvorteile'], t('Ausmultiplizieren', 'Aplicar la propiedad distributiva', 'Multiplying out')),
    k(4, 9, ['rechenvorteile'], t('Ausklammern', 'Sacar factor común', 'Factorising')),
    k(5, 10, ['sachaufgaben'], t('Gerecht verteilen', 'Repartir por igual', 'Sharing equally')),
  ]),

  heft('463', 16, 'Mathearbeit', [
    k(1, 4, ['koordinaten-und-vierecke'], t('Symmetrieachsen', 'Ejes de simetría', 'Lines of symmetry')),
    k(2, 6, ['koordinaten-und-vierecke'], t('Figuren ergänzen', 'Completar figuras', 'Completing figures')),
    k(3, 8, ['koordinaten-und-vierecke'], t('Spiegeln im Koordinatensystem', 'Reflejar en el plano de coordenadas', 'Reflecting on a coordinate grid')),
    k(4, 10, ['geraden-und-abstand'], t('Abstand von Punkt und Gerade', 'Distancia entre punto y recta', 'Distance from a point to a line')),
  ]),

  heft('469', 20, 'Mathearbeit', [
    k(1, 4, ['terme-und-rechenregeln'], t('Vom Text zum Term', 'Del texto a la expresión', 'From words to expressions')),
    k(2, 6, ['terme-und-rechenregeln'], t('Terme mit Klammern', 'Expresiones con paréntesis', 'Expressions with brackets')),

    k(3, 8, ['koordinaten-und-vierecke'], t('Punkte verbinden', 'Unir puntos', 'Joining points')),
    k(4, 10, ['geraden-und-abstand', 'klasse-6/winkel-und-kreis'], t('Geraden, Kreise und Punktmengen', 'Rectas, círculos y conjuntos de puntos', 'Lines, circles and sets of points')),
  ]),

  heft('466', 24, 'Mathearbeit', [
    k(1, 4, ['koordinaten-und-vierecke'], t('Punkte im Koordinatensystem', 'Puntos en el plano de coordenadas', 'Points on a coordinate grid')),
    k(2, 6, ['geraden-und-abstand'], t('Parallel und senkrecht', 'Paralelas y perpendiculares', 'Parallel and perpendicular')),
    k(3, 9, ['geraden-und-abstand'], t('Abstand von Punkt und Gerade', 'Distancia entre punto y recta', 'Distance from a point to a line')),
    k(4, 11, ['koordinaten-und-vierecke'], t('Besondere Vierecke', 'Cuadriláteros especiales', 'Special quadrilaterals')),
    k(5, 13, ['quader-und-netze'], t('Quader zeichnen', 'Dibujar un prisma rectangular', 'Drawing a cuboid')),
    k(6, 16, ['koordinaten-und-vierecke'], t('Vierecke konstruieren', 'Construir cuadriláteros', 'Constructing quadrilaterals')),
    k(7, 18, ['koordinaten-und-vierecke'], t('Eigenschaften von Vierecken', 'Propiedades de los cuadriláteros', 'Properties of quadrilaterals')),
  ]),

  heft('479', 16, 'Mathearbeit', [
    k(1, 4, ['umfang-und-flaecheninhalt'], t('Flächeneinheiten', 'Unidades de área', 'Units of area')),
    k(2, 7, ['sachaufgaben', 'schriftlich-rechnen'], t('Sachaufgabe', 'Problema', 'Word problem')),
    k(3, 8, ['umfang-und-flaecheninhalt'], t('Flächen vergleichen', 'Comparar áreas', 'Comparing areas')),
    k(4, 10, ['umfang-und-flaecheninhalt'], t('Zusammengesetzte Fläche', 'Área compuesta', 'Compound area')),
  ]),

  heft('471', 20, 'Mathearbeit', [
    k(1, 4, ['einheiten'], t('Einheiten umrechnen', 'Convertir unidades', 'Converting units')),
    k(2, 6, ['einheiten'], t('Mit Größen rechnen', 'Calcular con medidas', 'Calculating with measurements')),

    k(3, 7, ['grosse-zahlen'], t('Zahlen runden', 'Redondear números', 'Rounding numbers')),

    k(4, 8, ['zeit-und-massstab'], t('Beginn, Dauer und Ende', 'Inicio, duración y final', 'Start, duration and end')),
    k(5, 9, ['zeit-und-massstab', 'koordinaten-und-vierecke'], t('Zeiger im Spiegel', 'Agujas en el espejo', 'Clock hands in a mirror')),
    k(6, 10, ['koordinaten-und-vierecke'], t('Symmetrie prüfen', 'Comprobar la simetría', 'Checking symmetry')),
    k(7, 12, ['geraden-und-abstand'], t('Parallelen zeichnen', 'Dibujar paralelas', 'Drawing parallel lines')),
    k(8, 14, ['koordinaten-und-vierecke'], t('Ein Parallelogramm spiegeln', 'Reflejar un paralelogramo', 'Reflecting a parallelogram')),
  ]),

  heft('477', 16, 'Mathearbeit', [
    k(1, 4, ['grosse-zahlen'], t('Zahlen in Ziffern', 'Números en cifras', 'Numbers in digits')),
    k(2, 5, ['grosse-zahlen'], t('Zahlen ordnen', 'Ordenar números', 'Ordering numbers')),
    k(3, 6, ['grosse-zahlen'], t('Zahlen runden', 'Redondear números', 'Rounding numbers')),
    k(4, 8, ['zahlensysteme'], t('Römische Zahlen', 'Números romanos', 'Roman numerals')),
    k(5, 10, ['zahlensysteme'], t('Stellenwertsysteme', 'Sistemas de numeración', 'Number bases')),
    k(6, 12, ['zahlensysteme'], t('Von einem System ins andere', 'De un sistema a otro', 'From one base to another')),
  ]),

  heft('480', 16, 'Mathearbeit', [
    k(1, 4, ['zahlen-unter-null'], t('Potenzen und Vorzeichen', 'Potencias y signos', 'Powers and signs')),
    k(2, 6, ['terme-und-rechenregeln', 'zahlen-unter-null'], t('Vom Text zum Term', 'Del texto a la expresión', 'From words to expressions')),
    k(3, 7, ['zahlen-unter-null'], t('Fehlende Zahlen', 'Números que faltan', 'Missing numbers')),
    k(4, 8, ['rechenvorteile'], t('Das Distributivgesetz', 'La propiedad distributiva', 'The distributive law')),
    k(5, 9, ['zahlen-unter-null'], t('Terme berechnen', 'Calcular expresiones', 'Evaluating expressions')),
    k(6, 10, ['terme-und-rechenregeln'], t('Einen Term gliedern', 'Analizar una expresión', 'The structure of an expression')),
  ]),

  heft('478', 24, 'Mathearbeit', [
    k(1, 4, ['grosse-zahlen'], t('Große Zahlen und Runden', 'Números grandes y redondeo', 'Large numbers and rounding')),

    k(2, 6, ['einheiten'], t('Einheiten umrechnen', 'Convertir unidades', 'Converting units')),

    k(3, 8, ['grosse-zahlen'], t('Zahlenstrahl', 'Recta numérica', 'Number line')),
    k(4, 10, ['zaehlen-und-muster'], t('Zahlenfolgen', 'Sucesiones de números', 'Number sequences')),

    k(5, 12, ['einheiten'], t('Vergleichen und umwandeln', 'Comparar y convertir', 'Comparing and converting')),

    k(6, 14, ['sachaufgaben'], t('Sachaufgabe mit einem Muster', 'Problema con un patrón', 'Word problem with a pattern')),
    k(7, 15, ['zaehlen-und-muster'], t('Möglichkeiten zählen', 'Contar posibilidades', 'Counting possibilities')),
  ]),

  heft('481', 20, 'Mathearbeit', [
    k(1, 4, ['teiler-und-primzahlen'], t('Teilbare Zahlen ergänzen', 'Completar números divisibles', 'Completing divisible numbers')),
    k(2, 7, ['teiler-und-primzahlen'], t('Benachbarte Vielfache', 'Múltiplos vecinos', 'Neighbouring multiples')),
    k(3, 8, ['teiler-und-primzahlen'], t('Primfaktoren', 'Factores primos', 'Prime factors')),

    k(4, 10, ['geraden-und-abstand', 'koordinaten-und-vierecke'], t('Geraden im Koordinatensystem', 'Rectas en el plano de coordenadas', 'Lines on a coordinate grid')),
    k(5, 14, ['geraden-und-abstand'], t('Geraden mit gleichem Abstand', 'Rectas a la misma distancia', 'Lines at the same distance')),
  ]),

  heft('482', 16, 'Mathearbeit', [
    k(1, 4, ['zahlen-unter-null'], t('Terme berechnen', 'Calcular expresiones', 'Evaluating expressions')),
    k(2, 6, ['zahlen-unter-null'], t('Fehlende Zahlen', 'Números que faltan', 'Missing numbers')),

    k(3, 7, ['einheiten'], t('Einheiten umrechnen', 'Convertir unidades', 'Converting units')),
    k(4, 9, ['umfang-und-flaecheninhalt'], t('Umfang', 'Perímetro', 'Perimeter')),

    k(5, 10, ['sachaufgaben'], t('Sachaufgabe in mehreren Schritten', 'Problema en varios pasos', 'Multi-step word problem')),

    k(6, 11, ['zeit-und-massstab'], t('Maßstab', 'Escala', 'Scale')),
  ]),

  heft('483', 20, 'Mathearbeit', [
    k(1, 4, ['einheiten'], t('In die größere Einheit', 'A la unidad mayor', 'To the larger unit')),
    k(2, 6, ['einheiten'], t('In die kleinere Einheit', 'A la unidad menor', 'To the smaller unit')),
    k(3, 7, ['einheiten'], t('Mit Größen rechnen', 'Calcular con medidas', 'Calculating with measurements')),

    k(4, 8, ['zahlensysteme'], t('Vom Zehnersystem ins Zweiersystem', 'Del sistema decimal al binario', 'From base ten to base two')),
    k(5, 10, ['zahlensysteme'], t('Vom Fünfersystem ins Zehnersystem', 'Del sistema quinario al decimal', 'From base five to base ten')),
    k(6, 12, ['zahlensysteme'], t('Zahlen in anderen Systemen ordnen', 'Ordenar números en otros sistemas', 'Ordering numbers in other bases')),
    k(7, 13, ['zahlensysteme'], t('Vorgänger und Nachfolger', 'Anterior y siguiente', 'Numbers before and after')),
    k(8, 14, ['zahlensysteme'], t('Das Dreiersystem', 'El sistema ternario', 'Base three')),
  ]),

  heft('487', 20, 'Mathearbeit', [
    k(1, 4, ['schriftlich-rechnen'], t('Schriftlich rechnen', 'Cálculo escrito', 'Written calculation')),
    k(2, 6, ['terme-und-rechenregeln'], t('Reihenfolge der Rechenschritte', 'Orden de las operaciones', 'Order of operations')),
    k(3, 7, ['terme-und-rechenregeln', 'rechenvorteile'], t('Fehler finden', 'Encontrar errores', 'Finding mistakes')),
    k(4, 8, ['rechenvorteile'], t('Rechenvorteile', 'Atajos de cálculo', 'Clever calculating')),
    k(5, 9, ['terme-und-rechenregeln'], t('Vom Text zum Term', 'Del texto a la expresión', 'From words to expressions')),
    k(6, 10, ['sachaufgaben'], t('Anteilig verteilen', 'Reparto proporcional', 'Sharing in proportion')),
    k(7, 11, ['sachaufgaben'], t('Sachaufgabe in mehreren Schritten', 'Problema en varios pasos', 'Multi-step word problem')),

    k(8, 12, ['winkel'], t('Winkel messen', 'Medir ángulos', 'Measuring angles')),
    k(9, 14, ['geraden-und-abstand', 'klasse-6/winkel-und-kreis'], t('Kreise und Punktmengen', 'Círculos y conjuntos de puntos', 'Circles and sets of points')),
    k(10, 15, ['koordinaten-und-vierecke'], t('Ein Dreieck spiegeln', 'Reflejar un triángulo', 'Reflecting a triangle')),
  ]),

  heft('488', 20, 'Mathearbeit', [
    k(1, 4, ['zahlen-unter-null'], t('Betrag und ganze Zahlen', 'Valor absoluto y enteros', 'Absolute value and integers')),
    k(2, 6, ['terme-und-rechenregeln'], t('Vom Rechenbaum zum Term', 'Del árbol de cálculo a la expresión', 'From calculation tree to expression')),
    k(3, 7, ['schriftlich-rechnen'], t('Unterschied berechnen', 'Calcular la diferencia', 'Finding the difference')),
    k(4, 8, ['terme-und-rechenregeln'], t('Vom Text zum Term', 'Del texto a la expresión', 'From words to expressions')),
    k(5, 9, ['zahlen-unter-null'], t('Sachaufgabe mit ganzen Zahlen', 'Problema con enteros', 'Word problem with integers')),

    k(6, 10, ['geraden-und-abstand'], t('Gerade und Strecke', 'Recta y segmento', 'Line and line segment')),
    k(7, 11, ['quader-und-netze'], t('Netz eines Quaders', 'Desarrollo de un prisma rectangular', 'Net of a cuboid')),
    k(8, 12, ['geraden-und-abstand', 'koordinaten-und-vierecke'], t('Geraden im Koordinatensystem', 'Rectas en el plano de coordenadas', 'Lines on a coordinate grid')),
  ]),

  heft('508', 24, 'Mathearbeit', [
    k(1, 5, ['geraden-und-abstand'], t('Strecke, Gerade, Strahl', 'Segmento, recta, semirrecta', 'Segment, line, ray')),
    k(2, 6, ['geraden-und-abstand'], t('Senkrechte, Parallele, Abstand', 'Perpendicular, paralela, distancia', 'Perpendicular, parallel, distance')),
    k(3, 9, ['geraden-und-abstand'], t('Parallele Geraden finden', 'Encontrar rectas paralelas', 'Finding parallel lines')),
    k(4, 10, ['winkel'], t('Teile eines Winkels', 'Partes de un ángulo', 'Parts of an angle')),
    k(5, 12, ['winkel', 'zeit-und-massstab'], t('Winkel zwischen Uhrzeigern', 'Ángulos entre las agujas del reloj', 'Angles between clock hands')),
    k(6, 13, ['winkel'], t('Winkelarten', 'Tipos de ángulos', 'Types of angles')),
    k(7, 14, ['winkel'], t('Winkel messen', 'Medir ángulos', 'Measuring angles')),
    k(8, 15, ['winkel'], t('Winkel zeichnen', 'Dibujar ángulos', 'Drawing angles')),
    k(9, 16, ['koordinaten-und-vierecke', 'geraden-und-abstand', 'winkel'], t('Dreieck im Koordinatensystem', 'Triángulo en el plano de coordenadas', 'Triangle on a coordinate grid')),
    k(10, 19, ['geraden-und-abstand', 'winkel'], t('Aussagen prüfen', 'Comprobar afirmaciones', 'Checking statements')),
  ]),

  heft('525', 16, 'Mathearbeit', [
    k(1, 4, ['terme-und-rechenregeln'], t('Terme berechnen', 'Calcular expresiones', 'Evaluating expressions')),

    k(2, 6, ['quader-und-netze'], t('Oberfläche eines Würfels', 'Superficie de un cubo', 'Surface area of a cube')),
    k(3, 7, ['quader-und-netze'], t('Ein Schrägbild zeichnen', 'Dibujar en perspectiva', 'Drawing an oblique view')),
    k(4, 8, ['quader-und-netze'], t('Netze eines Quaders', 'Desarrollos de un prisma rectangular', 'Nets of a cuboid')),
    k(5, 9, ['quader-und-netze'], t('Vom Oberflächeninhalt zur Kante', 'De la superficie a la arista', 'From surface area to edge')),
    k(6, 10, ['quader-und-netze', 'klasse-6/wuerfel-und-quader'], t('Gegenüberliegende Flächen', 'Caras opuestas', 'Opposite faces')),
    k(7, 11, ['quader-und-netze', 'klasse-6/wuerfel-und-quader'], t('Würfel und Netz', 'Cubo y desarrollo', 'Cube and net')),
  ]),

  heft('509', 20, 'Mathearbeit', [
    k(1, 4, ['teiler-und-primzahlen'], t('Primfaktoren', 'Factores primos', 'Prime factors')),

    k(2, 6, ['winkel'], t('Einen Winkel über 180° messen', 'Medir un ángulo de más de 180°', 'Measuring an angle over 180°')),

    k(3, 8, ['zahlen-unter-null'], t('Rechnen mit ganzen Zahlen', 'Calcular con enteros', 'Calculating with integers')),
    k(4, 10, ['rechenvorteile', 'zahlen-unter-null'], t('Rechenvorteile', 'Atajos de cálculo', 'Clever calculating')),
    k(5, 11, ['zahlen-unter-null'], t('Vorzeichen eines Produkts', 'Signo de un producto', 'Sign of a product')),

    k(6, 12, ['einheiten'], t('Einheiten umrechnen', 'Convertir unidades', 'Converting units')),
    k(7, 14, ['einheiten', 'zeit-und-massstab'], t('Sachaufgabe zu Weg und Zeit', 'Problema de distancia y tiempo', 'Word problem on distance and time')),
    k(8, 15, ['einheiten'], t('Sachaufgabe mit Größen', 'Problema con medidas', 'Word problem with measurements')),
  ]),

  heft('524', 16, 'Mathearbeit', [
    k(1, 4, ['einheiten'], t('Einheiten umrechnen', 'Convertir unidades', 'Converting units')),
    k(2, 6, ['einheiten'], t('Größen vergleichen', 'Comparar medidas', 'Comparing measurements')),
    k(3, 7, ['zeit-und-massstab'], t('Beginn, Dauer und Ende', 'Inicio, duración y final', 'Start, duration and end')),
    k(4, 8, ['koordinaten-und-vierecke', 'umfang-und-flaecheninhalt'], t('Koordinaten, Umfang, Fläche', 'Coordenadas, perímetro y área', 'Coordinates, perimeter, area')),
    k(5, 10, ['zeit-und-massstab'], t('Sachaufgabe zum Maßstab', 'Problema de escala', 'Word problem on scale')),
    k(6, 11, ['umfang-und-flaecheninhalt'], t('Rechteck und Quadrat', 'Rectángulo y cuadrado', 'Rectangle and square')),
  ]),

  heft('678', 24, 'Mathearbeit', [
    k(1, 4, ['grosse-zahlen'], t('Große Zahlen', 'Números grandes', 'Large numbers')),
    k(2, 6, ['grosse-zahlen'], t('Zahlenstrahl', 'Recta numérica', 'Number line')),
    k(3, 7, ['terme-und-rechenregeln'], t('Gleiche Ergebnisse finden', 'Encontrar resultados iguales', 'Finding equal results')),
    k(4, 8, ['schriftlich-rechnen'], t('Schriftlich rechnen', 'Cálculo escrito', 'Written calculation')),
    k(5, 10, ['terme-und-rechenregeln'], t('Rechenregeln', 'Reglas de cálculo', 'Rules of calculation')),

    k(6, 11, ['einheiten'], t('Einheiten umrechnen', 'Convertir unidades', 'Converting units')),
    k(7, 12, ['umfang-und-flaecheninhalt'], t('Umfang und Fläche', 'Perímetro y área', 'Perimeter and area')),
    k(8, 13, ['umfragen-und-diagramme'], t('Ein Diagramm lesen', 'Leer un gráfico', 'Reading a chart')),
    k(9, 14, ['koordinaten-und-vierecke'], t('Figuren ergänzen', 'Completar figuras', 'Completing figures')),
    k(10, 15, ['klasse-7/zufall-und-wahrscheinlichkeit'], t('Wahrscheinlichkeit am Glücksrad', 'Probabilidad en una ruleta', 'Probability on a spinner')),
    k(11, 16, ['zeit-und-massstab'], t('Uhrzeit und gerechtes Teilen', 'Hora y reparto', 'Time and equal sharing')),

    k(12, 17, ['zaehlen-und-muster'], t('Zahlenfolgen', 'Sucesiones de números', 'Number sequences')),

    k(13, 17, ['quader-und-netze'], t('Körper erkennen', 'Reconocer cuerpos', 'Recognising solids')),

    k(14, 18, ['teiler-und-primzahlen'], t('Eine Behauptung prüfen', 'Comprobar una afirmación', 'Checking a claim')),
  ]),

  heft('719', 16, 'Mathearbeit', [
    k(1, 4, ['grosse-zahlen'], t('Große Zahlen', 'Números grandes', 'Large numbers')),
    k(2, 5, ['grosse-zahlen'], t('Zehnerpotenzen', 'Potencias de diez', 'Powers of ten')),
    k(3, 6, ['grosse-zahlen'], t('Rückwärts runden', 'Redondear hacia atrás', 'Rounding backwards')),
    k(4, 7, ['zahlensysteme'], t('Römische Zahlen', 'Números romanos', 'Roman numerals')),

    k(5, 8, ['umfragen-und-diagramme'], t('Ein Säulendiagramm', 'Un gráfico de columnas', 'A column chart')),

    k(6, 9, ['grosse-zahlen'], t('Vorgänger und Nachfolger', 'Anterior y siguiente', 'Numbers before and after')),
    k(7, 10, ['grosse-zahlen'], t('Zahlenstrahl', 'Recta numérica', 'Number line')),
    k(8, 11, ['sachaufgaben'], t('Sachaufgabe mit Geld', 'Problema con dinero', 'Word problem with money')),
    k(9, 12, ['sachaufgaben'], t('Knobelaufgabe zum Ausgleichen', 'Acertijo de igualar cantidades', 'Puzzle on evening out')),
  ]),

  heft('720', 20, 'Mathearbeit', [
    k(1, 4, ['teiler-und-primzahlen'], t('Teiler und Vielfache', 'Divisores y múltiplos', 'Factors and multiples')),
    k(2, 6, ['teiler-und-primzahlen'], t('Teilbarkeitsregeln', 'Reglas de divisibilidad', 'Divisibility rules')),
    k(3, 8, ['teiler-und-primzahlen'], t('Primzahlen und Primfaktoren', 'Números primos y factores primos', 'Primes and prime factors')),
    k(4, 10, ['teiler-und-primzahlen'], t('kgV und ggT', 'mcm y MCD', 'LCM and HCF')),
    k(5, 12, ['teiler-und-primzahlen'], t('Sachaufgabe mit kgV', 'Problema con mcm', 'Word problem with the LCM')),
    k(6, 13, ['teiler-und-primzahlen'], t('Aussagen prüfen', 'Comprobar afirmaciones', 'Checking statements')),
  ]),

  heft('734', 16, 'Material', [
    k(1, 5, ['quader-und-netze'], t('Kanten zu einem Volumen', 'Aristas para un volumen', 'Edges for a given volume')),
    k(2, 6, ['quader-und-netze'], t('Oberfläche eines Quaders', 'Superficie de un prisma rectangular', 'Surface area of a cuboid')),
    k(3, 8, ['quader-und-netze'], t('Netz eines Quaders', 'Desarrollo de un prisma rectangular', 'Net of a cuboid')),
    k(4, 10, ['quader-und-netze'], t('Netze prüfen', 'Comprobar desarrollos', 'Checking nets')),
  ]),

  heft('733', 16, 'Material', [
    k(1, 4, ['umfang-und-flaecheninhalt'], t('Die Frage verstehen', 'Comprender la pregunta', 'Understanding the question')),
    k(2, 4, ['umfang-und-flaecheninhalt', 'zeit-und-massstab'], t('Einen Lösungsplan machen', 'Hacer un plan', 'Making a plan')),
    k(3, 5, ['umfang-und-flaecheninhalt'], t('Krumme Flächen annähern', 'Aproximar áreas curvas', 'Approximating curved areas')),
  ]),

  heft('1692', 20, 'Material', [
    k(1, 4, ['umfragen-und-diagramme'], t('Gute Umfragefragen', 'Buenas preguntas de encuesta', 'Good survey questions')),
    k(2, 5, ['umfragen-und-diagramme'], t('Eine Umfrage planen', 'Planear una encuesta', 'Planning a survey')),
    k(3, 6, ['umfragen-und-diagramme'], t('Strichliste und Tabelle', 'Conteo y tabla', 'Tally chart and table')),
    k(4, 7, ['umfragen-und-diagramme'], t('Häufigkeitstabelle', 'Tabla de frecuencias', 'Frequency table')),
    k(5, 8, ['umfragen-und-diagramme'], t('Ein Säulendiagramm zeichnen', 'Dibujar un gráfico de columnas', 'Drawing a column chart')),
    k(6, 9, ['umfragen-und-diagramme'], t('Ein Balkendiagramm zeichnen', 'Dibujar un gráfico de barras horizontales', 'Drawing a bar chart')),
    k(7, 10, ['umfragen-und-diagramme'], t('Ein Säulendiagramm ablesen', 'Leer un gráfico de columnas', 'Reading a column chart')),
    k(8, 11, ['umfragen-und-diagramme'], t('Aussagen prüfen', 'Comprobar afirmaciones', 'Checking statements')),
    k(9, 12, ['umfragen-und-diagramme'], t('Fehler im Diagramm', 'Errores en un gráfico', 'Mistakes in a chart')),
    k(10, 13, ['umfragen-und-diagramme'], t('Diagramme, die täuschen', 'Gráficos que engañan', 'Misleading charts')),
    k(11, 14, ['umfragen-und-diagramme'], t('Eine Umfrage auswerten', 'Analizar una encuesta', 'Evaluating a survey')),
  ]),

  heft('1758', 20, 'Mathearbeit', [
    k(1, 4, ['erste-brueche'], t('Anteile ablesen', 'Leer la fracción pintada', 'Reading fractions from pictures')),
    k(2, 5, ['erste-brueche'], t('Kürzen und gemischte Zahlen', 'Simplificar y números mixtos', 'Simplifying and mixed numbers')),
    k(3, 7, ['erste-brueche'], t('Brüche vergleichen', 'Comparar fracciones', 'Comparing fractions')),
    k(4, 8, ['erste-brueche'], t('Anteil, Teil und Ganzes', 'Fracción, parte y total', 'Fraction, part and whole')),
    k(5, 10, ['erste-brueche'], t('Anteile in einer Sachaufgabe', 'Fracciones en un problema', 'Fractions in a word problem')),
    k(6, 12, ['erste-brueche'], t('Um einen Bruchteil mehr', 'Una fracción más', 'A fraction more')),
  ]),

  heft('1778', 20, 'Mathearbeit', [
    k(1, 4, ['einheiten'], t('Einheiten umrechnen', 'Convertir unidades', 'Converting units')),
    k(2, 5, ['einheiten'], t('Mit Größen rechnen', 'Calcular con medidas', 'Calculating with measurements')),

    k(3, 6, ['grosse-zahlen'], t('Zahlen runden', 'Redondear números', 'Rounding numbers')),

    k(4, 7, ['zeit-und-massstab'], t('Beginn, Dauer und Ende', 'Inicio, duración y final', 'Start, duration and end')),
    k(5, 8, ['koordinaten-und-vierecke'], t('Symmetrieachsen', 'Ejes de simetría', 'Lines of symmetry')),
    k(6, 10, ['koordinaten-und-vierecke'], t('Symmetrie von Vierecken', 'Simetría de cuadriláteros', 'Symmetry of quadrilaterals')),
    k(7, 12, ['geraden-und-abstand'], t('Parallelen zeichnen', 'Dibujar paralelas', 'Drawing parallel lines')),
    k(8, 14, ['koordinaten-und-vierecke'], t('Ein Parallelogramm spiegeln', 'Reflejar un paralelogramo', 'Reflecting a parallelogram')),
    k(9, 15, ['zeit-und-massstab', 'koordinaten-und-vierecke'], t('Zeiger im Spiegel', 'Agujas en el espejo', 'Clock hands in a mirror')),
  ]),
];
