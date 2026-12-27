# Lernportal

Sitio web de estudio en alemán, español e inglés. Cada tema tiene lo esencial, un ejemplo resuelto, errores típicos y ejercicios propios con pista, comprobación de la respuesta y solución por pasos. Hoy contiene Matemáticas de grados 2 a 13.

Es un sitio estático hecho con [Astro](https://astro.build) y [KaTeX](https://katex.org). No usa cookies ni analítica y no carga nada de otros servidores.

Si vas a cambiar algo, lee antes [AGENTS.md](AGENTS.md): reglas de contenido, revisión y publicación.

## Arrancar

Necesitas Node 22.23.4 o posterior (`.nvmrc` indica la versión usada).

```sh
npm ci
npm run dev        # http://127.0.0.1:4321
```

| Orden | Qué hace |
| --- | --- |
| `npm run check` | Recalcula respuestas y pasos, y compara los tres idiomas |
| `npm test` | Pruebas de la lectura de números, la búsqueda y la notación |
| `npm run build` | `check`, compilación en `dist/` y comprobación de enlaces |
| `npm run preview` | Sirve `dist/` |
| `npm run sync` | Copia los cuadernos PDF a `hefte-pdf/` |
| `npm run dev:pdf` | Como `dev`, con enlaces a los cuadernos |
| `npm run build:pdf` | Versión privada con PDF en `dist-pdf/` |

Para compilar como en GitHub Pages, bajo una subruta: `SITE_BASE=/nombre-del-repo npm run build`.

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub y conéctalo con `git remote add origin …`.
2. En **Settings → Pages → Build and deployment**, elige **GitHub Actions** como origen.
3. Opcional: añade los datos del Impressum (ver abajo).
4. Haz el commit y `git push -u origin main`. El workflow comprueba, compila y publica. La dirección aparece en la pestaña **Actions**.

Un pull request solo se comprueba y se compila: no publica nada ni recibe los datos del Impressum. Se publica al mezclarlo en `main`.

El nombre y el correo de tus commits son públicos si el repositorio lo es. Compruébalos antes con `git config user.name` y `git config user.email`.

Con un plan gratuito, Pages requiere un repositorio público. El sitio publicado es público en cualquier caso, salvo en GitHub Enterprise Cloud con control de acceso.

## Impressum

Nombre, dirección y correo no se guardan en git. La compilación los lee de tres variables:

- `IMPRESSUM_NAME`
- `IMPRESSUM_ADDRESS` (usa `\n` para separar líneas)
- `IMPRESSUM_EMAIL`

En GitHub: **Settings → Secrets and variables → Actions → New repository secret**, una vez por variable. En local: copia `.env.example` a `.env`, que git ignora.

Si falta alguna, la página no se crea ni se enlaza, y la compilación lo avisa. Si están las tres, **los datos quedan visibles en el sitio** para cualquiera. Este repositorio no decide si tu sitio necesita un Impressum.

## Cuadernos de soluciones (PDF)

Los cuadernos contienen enunciados resumidos de exámenes de klassenarbeit.de y son para uso privado. Por eso están apagados por defecto:

- `npm run sync` los copia a `hefte-pdf/`, **ignorada por git**. Un PDF dentro de un repositorio público ya está publicado, aunque el sitio no lo enlace. No quites esa línea de `.gitignore`.
- `npm run build` no los incluye ni los enlaza; si apareciera un PDF en `dist/`, la compilación falla. El workflow usa esta orden.
- `npm run dev:pdf` y `npm run build:pdf` activan los enlaces «Ver en el cuaderno» con la página exacta. No publiques `dist-pdf/`.

`sync` busca los PDF en `../ka-luesung`. Para otra carpeta: `npm run sync -- /ruta/a/ka-luesung`. Antes de copiar comprueba el número de páginas y la página inicial de cada ejercicio. Si cambian, actualiza el `hefte.mjs` de ese grado.

Para un cuaderno que aún no está terminado, pon `seiten: null` y `null` como página de cada ejercicio. La página «Fuentes» ya nombra el examen, pero el cuaderno no se enlaza. Cuando existan los PDF, `npm run sync` muestra los números que faltan; anótalos y repite la orden.

## Añadir contenido

Basta con crear archivos en `content/`; las páginas, el buscador y los filtros se actualizan solos.

```
content/
  mathematik/
    fach.mjs                 materia
    klasse-11/
      stufe.mjs              grado y áreas
      hefte.mjs              cuadernos y páginas (opcional)
      themen/tangente.mjs    un tema
```

- **Materia:** crea `content/<materia>/fach.mjs`.
- **Grado:** crea `content/<materia>/<grado>/stufe.mjs`.
- **Tema:** copia un archivo de `themen/` y cambia el contenido. `id` identifica el tema (el progreso guardado depende de él), `reihe` da el orden (de 10 en 10, para poder intercalar temas), `bereich` es un área de `stufe.mjs` y `farbe` es un color de `src/styles/farben.css`.

El `id` coincide con el nombre de la carpeta en materias y grados. Las materias y los grados sin temas no se muestran.

Un ejercicio de un cuaderno cuyo tema aún no existe en el sitio lleva una lista vacía: `k(2, 5, [], …)`. «Fuentes» nombra el examen, y ningún tema enlaza ese ejercicio.

Dentro de un grado, `vorher` (conocimientos previos) y los `themen` de un cuaderno nombran los temas por su `id`. Para un tema de otro grado de la misma materia se antepone la carpeta: `'klasse-11/ableitungsregeln'`. Dos grados pueden tener temas con el mismo `id`, slug y título: el progreso, el buscador y los filtros los distinguen. En cuanto hay más de un grado, el sitio añade el grado donde haga falta; con tres o más, la portada muestra una tarjeta por grado.

Si se conoce la dirección del sitio (`SITE_ORIGIN`), se crea también `sitemap.xml` con las páginas en los tres idiomas.

### Un ejercicio

Se añade a la lista `aufgaben` del tema:

```js
{ id: 'gleichung', niveau: 1, punkte: 2, rechner: false,   // niveau: 1 fácil, 2 medio, 3 difícil
  titel: t('Steigung berechnen', 'Calcular la pendiente', 'Finding the gradient'),
  aufgabe: [t(r`Gegeben ist $f(x)=x^2$. …`, r`Sea $f(x)=x^2$. …`, r`Let $f(x)=x^2$. …`)],
  felder: [
    zahl(r`$f'(2)=$`, 4, (m) => m.d((x) => x * x)(2), {
      fallen: [[2, t('…', '…', '…')]],                      // error frecuente y su explicación
    }),
  ],
  tipp: t('…', '…', '…'),
  schritte: [s(t('Ableiten', 'Derivar', 'Differentiate'), r`$$f'(x)=2x$$`, r`$$f'(2)=2\mal2=4$$`)] }
```

- `t(de, es, en)` reúne los tres idiomas. Una fórmula sin palabras se escribe una sola vez.
- `zahl` pide un número, `menge` varios en cualquier orden, `wahl` una opción y `vektor` tres componentes en orden (con `{ punkt: true }`, las coordenadas de un punto). En `vektor`, cada caso de `fallen` lleva los tres valores.
- Un caso de `fallen` es `[valor, aviso, función]`. La función repite el error (`() => 4 * 2`) y `check` exige que dé ese valor, redondeado a los decimales escritos.
- El tercer argumento **vuelve a calcular la respuesta por otro camino**. Si no coincide, la compilación falla. Las funciones disponibles están en `scripts/lib/mathe.mjs`.
- Para respuestas redondeadas, añade `tol` (tolerancia).
- No cambies el `id` ni el `slug` de lo que ya está publicado: se perderían el progreso guardado y los enlaces.

### Notación

Escribe los números siempre con punto (`2.85`). El sitio los muestra como 2,85 en alemán y español, y como 2.85 en inglés. Estas órdenes de LaTeX también se adaptan al idioma:

| Orden | Alemán | Español | Inglés |
| --- | --- | --- | --- |
| `\mal` | · | · | × |
| `\pt{P}{2}{20}` | P(2 \| 20) | P(2; 20) | P(2, 20) |
| `\pd{P}{1}{2}{3}` | P(1 \| 2 \| 3) | P(1; 2; 3) | P(1, 2, 3) |
| `\pz{20}` | 20 % | 20 % | 20% |
| `\iv{1}{3}` | [1; 3] | [1; 3] | [1, 3] |

`\ve{1}{2}{3}` es un vector columna y `\vc{u}` una letra con flecha; `gerade('g', [1, 2, 3], 'r', [0, 1, 1])` escribe una recta en forma paramétrica. Entre número y vector usa `\mul`: en inglés `\mal` da ×, que se confunde con el producto vectorial. `check` recalcula las igualdades de vectores componente por componente, y las filas de un sistema que empiezan con `\text{I:}` y terminan con `\RA` y la solución. Las filas sin `\RA` no se comprueban.

El producto escalar se escribe con `\cdot` en los tres idiomas: `\ve{2}{3}{6}\cdot\ve{4}{0}{3}=26`. `check` lo recalcula, igual que la longitud `|\ve{2}{3}{6}|=7`, y rechaza `\mal` y `\mul` entre dos vectores. `\sin`, `\cos`, `\tan` y sus inversas (`\cos^{-1}`) trabajan en grados; solo si el ángulo contiene `\pi` (`\cos\frac{\pi}{3}`), en radianes. `ebene('E', [2, 3, 6], 12)` escribe la ecuación de un plano. En `pruef` hay `m.winkel(a, b)` (con `true`, el ángulo agudo), `m.ebene(A, B, C)` y `m.abstand(P, A, B, C)`. `kumuliert(20, 0.5)(13)` da `'0.9423'` para las tablas de la binomial: así ninguna cifra de una tabla se escribe a mano.

`e` es siempre el número de Euler. `\sqrt[3]{8}` se recalcula, y una igualdad entre potencias y raíces de la misma variable (`\sqrt[3]{x^2}=x^{\frac23}`) se comprueba con varios valores positivos. Los logaritmos se escriben `\log_{2}8` y, en base 10, `\lg`, que en español e inglés aparece como «log»; `check` los recalcula y comprueba las leyes con base `a`. `check` también recalcula `n!`, `\binom{n}{k}`, `\int_a^b f(x)\,dx` (numéricamente, así que comprueba la primitiva) y `\Big[F(x)\Big]_a^b`. Entre un factor y una potencia de `e` usa `\mul`.

En un gráfico, `felder: [{ von: -2, bis: 1, seite: 'unten' }]` raya una zona por la que no pasa la gráfica («Felder abstreichen»). `flaechen: [{ f, von: 0, bis: 2 }]` colorea el área entre la gráfica y el eje x, o entre `f` y `g`; con `stil: 'sek'` cambia el color. Una tabla de signos lleva los intervalos en la cabecera (`$-2<x<1$`) y la fila `$f(x)$` con `$+$` o `$-$`; `check` la recalcula.

Para comparar gráficas: `stapel: [{…}, {…}]` pone varias `plot` una debajo de otra en una sola figura, con el mismo intervalo `x`. En cada una, `marke: 'f'` es el nombre, a la izquierda, `linien: [2]` una vertical discontinua, `zeichen: [[1, '−'], [3, '+']]` los signos de la curva y `hoehe: 130` la altura. Con `folge: true`, `check` exige que cada curva sea la derivada de la de encima; los signos los comprueba siempre. Entre dos curvas: `flaechen: [{ f, g, von, bis }]`.

En la función que recalcula una respuesta, `m` tiene dos ayudas para esto: `m.steckbrief([3, 2, 1, 0], [[0, 1, 3], [1, 1, -3], …])` da los coeficientes a partir de condiciones `[orden de la derivada, x, valor]`, y `m.rollen([g1, g2, g3])` dice cuál es F, cuál f y cuál f′.

Para probabilidad hay cuatro figuras más: `binomial: { n: 6, p: 0.4, an: [2] }` (histograma del número de éxitos, calculado por la propia figura; hasta `n = 7` con los valores), `baum` (árbol de dos etapas), `rad: [{ n: 1 }, { n: 2, an: true }]` (ruleta de sectores iguales; `an` destaca) y `verteilung: { werte: [[-2, 0.8], [18, 0.2]], e: 2 }` (barras con el valor esperado; `check` revisa la suma y `e`). Para el espacio, `raum` dibuja en perspectiva ejes, rectas, vectores y puntos (formato en `src/lib/raum.mjs`); con `auf`, `check` comprueba que el punto está en la recta. También dibuja polígonos (`flaechen`, `check` exige que sean planos) y segmentos (`strecken`); con `schritt: 2`, cada marca de los ejes vale 2. Todas llevan `alt`.

Para geometría plana, `figur` dibuja a escala triángulos, círculos, sectores y contornos de cuerpos: `figur: { x: [-1, 9], y: [-1, 7], strecken: [{ von: [0, 0], nach: [8, 0], mass: 8, einheit: 'cm' }], winkel: [{ m: [0, 0], von: 0, bis: 35, mass: 35 }] }` (formato completo en `src/lib/figur.mjs`). Las coordenadas van en la unidad de los rótulos. `check` exige que cada longitud con `mass` mida en el dibujo lo que dice (salvo con `skizze: true`), que cada ángulo mida lo que dice y que de su vértice salga una línea en cada lado. Una medida escrita como texto (`n: '3 cm'`) se rechaza: usa `mass`. Para fracciones y números, `content/helfer.mjs` arma la figura: `streifen([8, 3], [16, 6])` (tiras), `kreise([4, 4], [4, 3])`, `gitter(5, 3, 4, 2)` (parte de una parte), `lupe(0, 1, 12, …)` y `zahlengerade(-5, 5, …)` (recta), `faktorbaum(…)`.

Para la primaria hay cuatro figuras que calculan solas y crean su texto alternativo (`src/lib/karo.mjs`): `karo` escribe una cuenta en papel cuadriculado, `kette` dibuja una cadena de cálculo, `mauer` un muro de números y `stellen` una tabla de valor posicional. Ejemplos: `{ karo: { plus: [2768, 1554], ueber: true } }`, `{ karo: { geteilt: [745, 5] } }`, `{ kette: [18, '· 5', '- 40'], luecken: { 2: 'A' } }`, `{ mauer: [30, 45, 20], luecken: [['A', 1, 0]] }` y `{ stellen: [264905] }` (con `plaetze: 4`, solo cuatro columnas). En `karo`, `ueber: true` muestra las llevadas (en la resta, las del método de completar), `offen: true` oculta el resultado, `falsch` muestra uno equivocado y `luecken: [['A', fila, lugar]]` tapa una cifra (lugar 0 = unidades).

`content/helfer.mjs` arma además `bloecke(2, 3, 5)` (centenas, decenas y unidades), `rechenstrich(437, [200, 50, 6])` (saltos sin escala), `malfeld(6, [10, 7])`, `gruppen(14, 4)` (repartir con resto) y `geld([500, 200, 50])` (billetes y monedas, en céntimos). `14\geteilt4=3\rest2` escribe una división con resto, y `check` la recalcula; `\square` es una casilla vacía. En un campo con la unidad `€` o `ct` también se leen `€3.50`, `3 € 50 ct` y `45 Cent`; con `komma: true` solo vale la forma con coma.

Para los primeros cursos hay ayudas que traen también su `alt` en los tres idiomas: `muenzen([500, 100, 20])` (dinero, en céntimos), `uhrbild([7, 30, 'A'])` (relojes) y `messen(10, [{ von: 2, bis: 7, n: t(…) }])` (regla solo con centímetros). Se usan como bloque entero, sin `figur:`. Con `grundschule: true` en `stufe.mjs`, el aviso de una entrada ilegible pone un ejemplo sencillo («12»).

`2\frac34` se lee como número mixto (2 + 3/4), también en `check`; en una respuesta se puede escribir `2 3/4`.

### Qué comprueba `npm run check`

Recalcula respuestas numéricas, igualdades de los pasos, funciones inversas y tablas de valores, de signos, de doble entrada y de distribución; exige las mismas piezas y los mismos números en los tres idiomas, y mide el contraste de los colores. No juzga si una explicación es buena ni si una traducción suena natural: eso hay que leerlo.

## Estructura

| Ruta | Contenido |
| --- | --- |
| `content/` | Materias, temas y ejercicios |
| `src/lib/ui.mjs` | Textos de la interfaz |
| `src/styles/` | Colores y estilos |
| `src/scripts/` | Búsqueda, filtros, comprobación y progreso |
| `site.config.mjs` | Idiomas, nombre del sitio, ruta base e interruptor de PDF |
| `scripts/` | Comprobaciones, compilación y sincronización |

Montserrat y Nunito (SIL OFL 1.1) y KaTeX (MIT) están incluidas en el repositorio, con sus licencias en `public/lizenzen/`. `npm run vendor` actualiza los archivos de KaTeX después de cambiar su versión.
