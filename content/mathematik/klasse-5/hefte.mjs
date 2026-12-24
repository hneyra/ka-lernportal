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
    k(1, 4, [], t('Vom Bruch zur gemischten Zahl', 'De fracción a número mixto', 'From fraction to mixed number')),
    k(2, 5, [], t('Von der gemischten Zahl zum Bruch', 'De número mixto a fracción', 'From mixed number to fraction')),
    k(3, 6, [], t('Bruchteile von Längen', 'Fracciones de una longitud', 'Fractions of a length')),
    k(4, 7, [], t('Der Teil ist gesucht', 'Se busca la parte', 'Finding the part')),
    k(5, 8, [], t('Das Ganze ist gesucht', 'Se busca el total', 'Finding the whole')),
    k(6, 9, [], t('Anteile ablesen', 'Leer la fracción pintada', 'Reading fractions from pictures')),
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
    k(1, 4, [], t('Kürzen und gemischte Zahlen', 'Simplificar y números mixtos', 'Simplifying and mixed numbers')),
    k(2, 6, [], t('Anteil, Teil und Ganzes', 'Fracción, parte y total', 'Fraction, part and whole')),
    k(3, 7, [], t('Anteile in einer Sachaufgabe', 'Fracciones en un problema', 'Fractions in a word problem')),
    k(4, 8, [], t('Brüche vergleichen', 'Comparar fracciones', 'Comparing fractions')),
    k(5, 9, [], t('Um einen Bruchteil mehr', 'Una fracción más', 'A fraction more')),
  ]),

  heft('454', 20, 'Mathearbeit', [
    k(1, 4, [], t('Einheiten umrechnen', 'Convertir unidades', 'Converting units')),
    k(2, 8, [], t('Größen vergleichen', 'Comparar medidas', 'Comparing measurements')),
    k(3, 9, [], t('Beginn, Dauer und Ende', 'Inicio, duración y final', 'Start, duration and end')),
    k(4, 10, [], t('Maßstab', 'Escala', 'Scale')),
    k(5, 12, [], t('Fläche im Koordinatensystem', 'Área en el plano de coordenadas', 'Area on a coordinate grid')),
    k(6, 14, [], t('Rechteck und Quadrat', 'Rectángulo y cuadrado', 'Rectangle and square')),
  ]),

  heft('461', 20, 'Mathearbeit', [
    k(1, 4, ['schriftlich-rechnen'], t('Schriftlich dividieren mit Rest', 'División escrita con resto', 'Long division with a remainder')),
    k(2, 6, ['grosse-zahlen'], t('Zahlen runden', 'Redondear números', 'Rounding numbers')),
    k(3, 6, ['grosse-zahlen'], t('Rückwärts runden', 'Redondear hacia atrás', 'Rounding backwards')),

    k(4, 7, [], t('Ohne Komma schreiben', 'Escribir sin coma', 'Writing without a decimal point')),
    k(5, 8, [], t('Mit Größen rechnen', 'Calcular con medidas', 'Calculating with measurements')),
    k(6, 10, [], t('Größen einschätzen', 'Valorar medidas', 'Judging measurements')),
    k(7, 11, [], t('Einheiten umrechnen', 'Convertir unidades', 'Converting units')),
    k(8, 12, [], t('Eine Länge aufteilen', 'Repartir una longitud', 'Dividing up a length')),

    k(9, 13, ['sachaufgaben'], t('Zwei Preise finden', 'Hallar dos precios', 'Finding two prices')),
  ]),

  heft('460', 24, 'Mathearbeit', [
    k(1, 4, [], t('Wege im Koordinatensystem', 'Recorridos en el plano de coordenadas', 'Routes on a coordinate grid')),
    k(2, 7, [], t('Schrägbilder und Netze', 'Perspectiva y desarrollos', 'Oblique views and nets')),
    k(3, 10, [], t('Flächeneinheiten', 'Unidades de área', 'Units of area')),
    k(4, 12, [], t('Rechtecke', 'Rectángulos', 'Rectangles')),
    k(5, 14, [], t('Sachaufgabe mit Flächen', 'Problema con áreas', 'Word problem with areas')),
    k(6, 15, [], t('Volumeneinheiten', 'Unidades de volumen', 'Units of volume')),
    k(7, 16, [], t('Oberfläche und Volumen', 'Superficie y volumen', 'Surface area and volume')),

    k(8, 18, ['terme-und-rechenregeln'], t('Quadratzahlen', 'Números cuadrados', 'Square numbers')),

    k(9, 19, [], t('Quader und Würfel', 'Prismas rectangulares y cubos', 'Cuboids and cubes')),
  ]),

  heft('465', 24, 'Mathearbeit', [
    k(1, 4, ['teiler-und-primzahlen'], t('ggT und kgV mit Primfaktoren', 'MCD y mcm con factores primos', 'HCF and LCM using prime factors')),

    k(2, 8, [], t('Brüche addieren und subtrahieren', 'Sumar y restar fracciones', 'Adding and subtracting fractions')),
    k(3, 11, [], t('Brüche multiplizieren und dividieren', 'Multiplicar y dividir fracciones', 'Multiplying and dividing fractions')),
    k(4, 14, [], t('Vom Text zum Term mit Brüchen', 'Del texto a la expresión con fracciones', 'From words to expressions with fractions')),
    k(5, 15, [], t('Bruchteil und Rest', 'Fracción y resto', 'Fraction and remainder')),
    k(6, 16, [], t('Das Ganze ist gesucht', 'Se busca el total', 'Finding the whole')),
  ]),

  heft('468', 16, 'Mathearbeit', [
    k(1, 4, ['terme-und-rechenregeln'], t('Terme berechnen', 'Calcular expresiones', 'Evaluating expressions')),
    k(2, 6, ['terme-und-rechenregeln'], t('Vom Text zum Term', 'Del texto a la expresión', 'From words to expressions')),
    k(3, 8, ['rechenvorteile'], t('Ausmultiplizieren', 'Aplicar la propiedad distributiva', 'Multiplying out')),
    k(4, 9, ['rechenvorteile'], t('Ausklammern', 'Sacar factor común', 'Factorising')),
    k(5, 10, ['sachaufgaben'], t('Gerecht verteilen', 'Repartir por igual', 'Sharing equally')),
  ]),

  heft('463', 16, 'Mathearbeit', [
    k(1, 4, [], t('Symmetrieachsen', 'Ejes de simetría', 'Lines of symmetry')),
    k(2, 6, [], t('Figuren ergänzen', 'Completar figuras', 'Completing figures')),
    k(3, 8, [], t('Spiegeln im Koordinatensystem', 'Reflejar en el plano de coordenadas', 'Reflecting on a coordinate grid')),
    k(4, 10, [], t('Abstand von Punkt und Gerade', 'Distancia entre punto y recta', 'Distance from a point to a line')),
  ]),

  heft('469', 20, 'Mathearbeit', [
    k(1, 4, ['terme-und-rechenregeln'], t('Vom Text zum Term', 'Del texto a la expresión', 'From words to expressions')),
    k(2, 6, ['terme-und-rechenregeln'], t('Terme mit Klammern', 'Expresiones con paréntesis', 'Expressions with brackets')),

    k(3, 8, [], t('Punkte verbinden', 'Unir puntos', 'Joining points')),
    k(4, 10, [], t('Geraden, Kreise und Punktmengen', 'Rectas, círculos y conjuntos de puntos', 'Lines, circles and sets of points')),
  ]),

  heft('466', 24, 'Mathearbeit', [
    k(1, 4, [], t('Punkte im Koordinatensystem', 'Puntos en el plano de coordenadas', 'Points on a coordinate grid')),
    k(2, 6, [], t('Parallel und senkrecht', 'Paralelas y perpendiculares', 'Parallel and perpendicular')),
    k(3, 9, [], t('Abstand von Punkt und Gerade', 'Distancia entre punto y recta', 'Distance from a point to a line')),
    k(4, 11, [], t('Besondere Vierecke', 'Cuadriláteros especiales', 'Special quadrilaterals')),
    k(5, 13, [], t('Quader zeichnen', 'Dibujar un prisma rectangular', 'Drawing a cuboid')),
    k(6, 16, [], t('Vierecke konstruieren', 'Construir cuadriláteros', 'Constructing quadrilaterals')),
    k(7, 18, [], t('Eigenschaften von Vierecken', 'Propiedades de los cuadriláteros', 'Properties of quadrilaterals')),
  ]),

  heft('479', 16, 'Mathearbeit', [
    k(1, 4, [], t('Flächeneinheiten', 'Unidades de área', 'Units of area')),
    k(2, 7, [], t('Sachaufgabe', 'Problema', 'Word problem')),
    k(3, 8, [], t('Flächen vergleichen', 'Comparar áreas', 'Comparing areas')),
    k(4, 10, [], t('Zusammengesetzte Fläche', 'Área compuesta', 'Compound area')),
  ]),

  heft('471', 20, 'Mathearbeit', [
    k(1, 4, [], t('Einheiten umrechnen', 'Convertir unidades', 'Converting units')),
    k(2, 6, [], t('Mit Größen rechnen', 'Calcular con medidas', 'Calculating with measurements')),

    k(3, 7, ['grosse-zahlen'], t('Zahlen runden', 'Redondear números', 'Rounding numbers')),

    k(4, 8, [], t('Beginn, Dauer und Ende', 'Inicio, duración y final', 'Start, duration and end')),
    k(5, 9, [], t('Zeiger im Spiegel', 'Agujas en el espejo', 'Clock hands in a mirror')),
    k(6, 10, [], t('Symmetrie prüfen', 'Comprobar la simetría', 'Checking symmetry')),
    k(7, 12, [], t('Parallelen zeichnen', 'Dibujar paralelas', 'Drawing parallel lines')),
    k(8, 14, [], t('Ein Parallelogramm spiegeln', 'Reflejar un paralelogramo', 'Reflecting a parallelogram')),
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

    k(2, 6, [], t('Einheiten umrechnen', 'Convertir unidades', 'Converting units')),

    k(3, 8, ['grosse-zahlen'], t('Zahlenstrahl', 'Recta numérica', 'Number line')),
    k(4, 10, ['zaehlen-und-muster'], t('Zahlenfolgen', 'Sucesiones de números', 'Number sequences')),

    k(5, 12, [], t('Vergleichen und umwandeln', 'Comparar y convertir', 'Comparing and converting')),

    k(6, 14, ['sachaufgaben'], t('Sachaufgabe mit einem Muster', 'Problema con un patrón', 'Word problem with a pattern')),
    k(7, 15, ['zaehlen-und-muster'], t('Möglichkeiten zählen', 'Contar posibilidades', 'Counting possibilities')),
  ]),

  heft('481', 20, 'Mathearbeit', [
    k(1, 4, ['teiler-und-primzahlen'], t('Teilbare Zahlen ergänzen', 'Completar números divisibles', 'Completing divisible numbers')),
    k(2, 7, ['teiler-und-primzahlen'], t('Benachbarte Vielfache', 'Múltiplos vecinos', 'Neighbouring multiples')),
    k(3, 8, ['teiler-und-primzahlen'], t('Primfaktoren', 'Factores primos', 'Prime factors')),

    k(4, 10, [], t('Geraden im Koordinatensystem', 'Rectas en el plano de coordenadas', 'Lines on a coordinate grid')),
    k(5, 14, [], t('Geraden mit gleichem Abstand', 'Rectas a la misma distancia', 'Lines at the same distance')),
  ]),

  heft('482', 16, 'Mathearbeit', [
    k(1, 4, ['zahlen-unter-null'], t('Terme berechnen', 'Calcular expresiones', 'Evaluating expressions')),
    k(2, 6, ['zahlen-unter-null'], t('Fehlende Zahlen', 'Números que faltan', 'Missing numbers')),

    k(3, 7, [], t('Einheiten umrechnen', 'Convertir unidades', 'Converting units')),
    k(4, 9, [], t('Umfang', 'Perímetro', 'Perimeter')),

    k(5, 10, ['sachaufgaben'], t('Sachaufgabe in mehreren Schritten', 'Problema en varios pasos', 'Multi-step word problem')),

    k(6, 11, [], t('Maßstab', 'Escala', 'Scale')),
  ]),

  heft('483', 20, 'Mathearbeit', [
    k(1, 4, [], t('In die größere Einheit', 'A la unidad mayor', 'To the larger unit')),
    k(2, 6, [], t('In die kleinere Einheit', 'A la unidad menor', 'To the smaller unit')),
    k(3, 7, [], t('Mit Größen rechnen', 'Calcular con medidas', 'Calculating with measurements')),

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

    k(8, 12, [], t('Winkel messen', 'Medir ángulos', 'Measuring angles')),
    k(9, 14, [], t('Kreise und Punktmengen', 'Círculos y conjuntos de puntos', 'Circles and sets of points')),
    k(10, 15, [], t('Ein Dreieck spiegeln', 'Reflejar un triángulo', 'Reflecting a triangle')),
  ]),

  heft('488', 20, 'Mathearbeit', [
    k(1, 4, ['zahlen-unter-null'], t('Betrag und ganze Zahlen', 'Valor absoluto y enteros', 'Absolute value and integers')),
    k(2, 6, ['terme-und-rechenregeln'], t('Vom Rechenbaum zum Term', 'Del árbol de cálculo a la expresión', 'From calculation tree to expression')),
    k(3, 7, ['schriftlich-rechnen'], t('Unterschied berechnen', 'Calcular la diferencia', 'Finding the difference')),
    k(4, 8, ['terme-und-rechenregeln'], t('Vom Text zum Term', 'Del texto a la expresión', 'From words to expressions')),
    k(5, 9, ['zahlen-unter-null'], t('Sachaufgabe mit ganzen Zahlen', 'Problema con enteros', 'Word problem with integers')),

    k(6, 10, [], t('Gerade und Strecke', 'Recta y segmento', 'Line and line segment')),
    k(7, 11, [], t('Netz eines Quaders', 'Desarrollo de un prisma rectangular', 'Net of a cuboid')),
    k(8, 12, [], t('Geraden im Koordinatensystem', 'Rectas en el plano de coordenadas', 'Lines on a coordinate grid')),
  ]),

  heft('508', 24, 'Mathearbeit', [
    k(1, 5, [], t('Strecke, Gerade, Strahl', 'Segmento, recta, semirrecta', 'Segment, line, ray')),
    k(2, 6, [], t('Senkrechte, Parallele, Abstand', 'Perpendicular, paralela, distancia', 'Perpendicular, parallel, distance')),
    k(3, 9, [], t('Parallele Geraden finden', 'Encontrar rectas paralelas', 'Finding parallel lines')),
    k(4, 10, [], t('Teile eines Winkels', 'Partes de un ángulo', 'Parts of an angle')),
    k(5, 12, [], t('Winkel zwischen Uhrzeigern', 'Ángulos entre las agujas del reloj', 'Angles between clock hands')),
    k(6, 13, [], t('Winkelarten', 'Tipos de ángulos', 'Types of angles')),
    k(7, 14, [], t('Winkel messen', 'Medir ángulos', 'Measuring angles')),
    k(8, 15, [], t('Winkel zeichnen', 'Dibujar ángulos', 'Drawing angles')),
    k(9, 16, [], t('Dreieck im Koordinatensystem', 'Triángulo en el plano de coordenadas', 'Triangle on a coordinate grid')),
    k(10, 19, [], t('Aussagen prüfen', 'Comprobar afirmaciones', 'Checking statements')),
  ]),

  heft('525', 16, 'Mathearbeit', [
    k(1, 4, ['terme-und-rechenregeln'], t('Terme berechnen', 'Calcular expresiones', 'Evaluating expressions')),

    k(2, 6, [], t('Oberfläche eines Würfels', 'Superficie de un cubo', 'Surface area of a cube')),
    k(3, 7, [], t('Ein Schrägbild zeichnen', 'Dibujar en perspectiva', 'Drawing an oblique view')),
    k(4, 8, [], t('Netze eines Quaders', 'Desarrollos de un prisma rectangular', 'Nets of a cuboid')),
    k(5, 9, [], t('Vom Oberflächeninhalt zur Kante', 'De la superficie a la arista', 'From surface area to edge')),
    k(6, 10, [], t('Gegenüberliegende Flächen', 'Caras opuestas', 'Opposite faces')),
    k(7, 11, [], t('Würfel und Netz', 'Cubo y desarrollo', 'Cube and net')),
  ]),

  heft('509', 20, 'Mathearbeit', [
    k(1, 4, ['teiler-und-primzahlen'], t('Primfaktoren', 'Factores primos', 'Prime factors')),

    k(2, 6, [], t('Einen Winkel über 180° messen', 'Medir un ángulo de más de 180°', 'Measuring an angle over 180°')),

    k(3, 8, ['zahlen-unter-null'], t('Rechnen mit ganzen Zahlen', 'Calcular con enteros', 'Calculating with integers')),
    k(4, 10, ['rechenvorteile', 'zahlen-unter-null'], t('Rechenvorteile', 'Atajos de cálculo', 'Clever calculating')),
    k(5, 11, ['zahlen-unter-null'], t('Vorzeichen eines Produkts', 'Signo de un producto', 'Sign of a product')),

    k(6, 12, [], t('Einheiten umrechnen', 'Convertir unidades', 'Converting units')),
    k(7, 14, [], t('Sachaufgabe zu Weg und Zeit', 'Problema de distancia y tiempo', 'Word problem on distance and time')),
    k(8, 15, [], t('Sachaufgabe mit Größen', 'Problema con medidas', 'Word problem with measurements')),
  ]),

  heft('524', 16, 'Mathearbeit', [
    k(1, 4, [], t('Einheiten umrechnen', 'Convertir unidades', 'Converting units')),
    k(2, 6, [], t('Größen vergleichen', 'Comparar medidas', 'Comparing measurements')),
    k(3, 7, [], t('Beginn, Dauer und Ende', 'Inicio, duración y final', 'Start, duration and end')),
    k(4, 8, [], t('Koordinaten, Umfang, Fläche', 'Coordenadas, perímetro y área', 'Coordinates, perimeter, area')),
    k(5, 10, [], t('Sachaufgabe zum Maßstab', 'Problema de escala', 'Word problem on scale')),
    k(6, 11, [], t('Rechteck und Quadrat', 'Rectángulo y cuadrado', 'Rectangle and square')),
  ]),

  heft('678', 24, 'Mathearbeit', [
    k(1, 4, ['grosse-zahlen'], t('Große Zahlen', 'Números grandes', 'Large numbers')),
    k(2, 6, ['grosse-zahlen'], t('Zahlenstrahl', 'Recta numérica', 'Number line')),
    k(3, 7, ['terme-und-rechenregeln'], t('Gleiche Ergebnisse finden', 'Encontrar resultados iguales', 'Finding equal results')),
    k(4, 8, ['schriftlich-rechnen'], t('Schriftlich rechnen', 'Cálculo escrito', 'Written calculation')),
    k(5, 10, ['terme-und-rechenregeln'], t('Rechenregeln', 'Reglas de cálculo', 'Rules of calculation')),

    k(6, 11, [], t('Einheiten umrechnen', 'Convertir unidades', 'Converting units')),
    k(7, 12, [], t('Umfang und Fläche', 'Perímetro y área', 'Perimeter and area')),
    k(8, 13, [], t('Ein Diagramm lesen', 'Leer un gráfico', 'Reading a chart')),
    k(9, 14, [], t('Figuren ergänzen', 'Completar figuras', 'Completing figures')),
    k(10, 15, [], t('Wahrscheinlichkeit am Glücksrad', 'Probabilidad en una ruleta', 'Probability on a spinner')),
    k(11, 16, [], t('Uhrzeit und gerechtes Teilen', 'Hora y reparto', 'Time and equal sharing')),

    k(12, 17, ['zaehlen-und-muster'], t('Zahlenfolgen', 'Sucesiones de números', 'Number sequences')),

    k(13, 17, [], t('Körper erkennen', 'Reconocer cuerpos', 'Recognising solids')),

    k(14, 18, ['teiler-und-primzahlen'], t('Eine Behauptung prüfen', 'Comprobar una afirmación', 'Checking a claim')),
  ]),

  heft('719', 16, 'Mathearbeit', [
    k(1, 4, ['grosse-zahlen'], t('Große Zahlen', 'Números grandes', 'Large numbers')),
    k(2, 5, ['grosse-zahlen'], t('Zehnerpotenzen', 'Potencias de diez', 'Powers of ten')),
    k(3, 6, ['grosse-zahlen'], t('Rückwärts runden', 'Redondear hacia atrás', 'Rounding backwards')),
    k(4, 7, ['zahlensysteme'], t('Römische Zahlen', 'Números romanos', 'Roman numerals')),

    k(5, 8, [], t('Ein Säulendiagramm', 'Un gráfico de columnas', 'A column chart')),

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
    k(1, 5, [], t('Kanten zu einem Volumen', 'Aristas para un volumen', 'Edges for a given volume')),
    k(2, 6, [], t('Oberfläche eines Quaders', 'Superficie de un prisma rectangular', 'Surface area of a cuboid')),
    k(3, 8, [], t('Netz eines Quaders', 'Desarrollo de un prisma rectangular', 'Net of a cuboid')),
    k(4, 10, [], t('Netze prüfen', 'Comprobar desarrollos', 'Checking nets')),
  ]),

  heft('733', 16, 'Material', [
    k(1, 4, [], t('Die Frage verstehen', 'Comprender la pregunta', 'Understanding the question')),
    k(2, 4, [], t('Einen Lösungsplan machen', 'Hacer un plan', 'Making a plan')),
    k(3, 5, [], t('Krumme Flächen annähern', 'Aproximar áreas curvas', 'Approximating curved areas')),
  ]),

  heft('1692', 20, 'Material', [
    k(1, 4, [], t('Gute Umfragefragen', 'Buenas preguntas de encuesta', 'Good survey questions')),
    k(2, 5, [], t('Eine Umfrage planen', 'Planear una encuesta', 'Planning a survey')),
    k(3, 6, [], t('Strichliste und Tabelle', 'Conteo y tabla', 'Tally chart and table')),
    k(4, 7, [], t('Häufigkeitstabelle', 'Tabla de frecuencias', 'Frequency table')),
    k(5, 8, [], t('Ein Säulendiagramm zeichnen', 'Dibujar un gráfico de columnas', 'Drawing a column chart')),
    k(6, 9, [], t('Ein Balkendiagramm zeichnen', 'Dibujar un gráfico de barras horizontales', 'Drawing a bar chart')),
    k(7, 10, [], t('Ein Säulendiagramm ablesen', 'Leer un gráfico de columnas', 'Reading a column chart')),
    k(8, 11, [], t('Aussagen prüfen', 'Comprobar afirmaciones', 'Checking statements')),
    k(9, 12, [], t('Fehler im Diagramm', 'Errores en un gráfico', 'Mistakes in a chart')),
    k(10, 13, [], t('Diagramme, die täuschen', 'Gráficos que engañan', 'Misleading charts')),
    k(11, 14, [], t('Eine Umfrage auswerten', 'Analizar una encuesta', 'Evaluating a survey')),
  ]),

  heft('1758', 20, 'Mathearbeit', [
    k(1, 4, [], t('Anteile ablesen', 'Leer la fracción pintada', 'Reading fractions from pictures')),
    k(2, 5, [], t('Kürzen und gemischte Zahlen', 'Simplificar y números mixtos', 'Simplifying and mixed numbers')),
    k(3, 7, [], t('Brüche vergleichen', 'Comparar fracciones', 'Comparing fractions')),
    k(4, 8, [], t('Anteil, Teil und Ganzes', 'Fracción, parte y total', 'Fraction, part and whole')),
    k(5, 10, [], t('Anteile in einer Sachaufgabe', 'Fracciones en un problema', 'Fractions in a word problem')),
    k(6, 12, [], t('Um einen Bruchteil mehr', 'Una fracción más', 'A fraction more')),
  ]),

  heft('1778', null, 'Mathearbeit', [
    k(1, null, [], t('Einheiten umrechnen', 'Convertir unidades', 'Converting units')),
    k(2, null, [], t('Mit Größen rechnen', 'Calcular con medidas', 'Calculating with measurements')),

    k(3, null, ['grosse-zahlen'], t('Zahlen runden', 'Redondear números', 'Rounding numbers')),

    k(4, null, [], t('Beginn, Dauer und Ende', 'Inicio, duración y final', 'Start, duration and end')),
    k(5, null, [], t('Symmetrieachsen', 'Ejes de simetría', 'Lines of symmetry')),
    k(6, null, [], t('Symmetrie von Vierecken', 'Simetría de cuadriláteros', 'Symmetry of quadrilaterals')),
    k(7, null, [], t('Parallelen zeichnen', 'Dibujar paralelas', 'Drawing parallel lines')),
    k(8, null, [], t('Ein Parallelogramm spiegeln', 'Reflejar un paralelogramo', 'Reflecting a parallelogram')),
    k(9, null, [], t('Zeiger im Spiegel', 'Agujas en el espejo', 'Clock hands in a mirror')),
  ]),
];
