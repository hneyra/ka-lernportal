# Guía para agentes y programadores

El [README](README.md) explica cómo arrancar el sitio, añadir contenido y publicarlo. Aquí están las reglas de trabajo.

## Lo que no se negocia
1. **Contenido propio.** El sitio es público. Los exámenes que inspiran los temas tienen dueño: no copies enunciados, números, contextos ni la misma secuencia de preguntas. Cambiar una palabra no basta.
2. **Ningún PDF.** Ni en el repositorio ni en `dist/`. La compilación falla si aparece uno.
3. **Ningún dato personal.** Ni en archivos ni en commits: usa la dirección noreply de GitHub. Los datos del Impressum solo llegan por variables de entorno.
4. **Nada externo.** Sin cookies, analítica, CDN ni peticiones a otros servidores. Si cambia algo que afecte a la privacidad, actualiza también esa página.
5. **Los `id` y slugs publicados no cambian.** El progreso guardado y los enlaces dependen de ellos. El orden (`reihe`) sí puede cambiar.
6. **Tres idiomas siempre.** Alemán, español e inglés dicen lo mismo.

## Cómo se trabaja
- `main` se publica solo. No hagas push directo: rama y pull request.
- Ramas: `inhalt/<número de examen>` para contenido, otro nombre corto para lo demás.
- Para enlazar un tema de otro grado en `vorher` o en los `themen` de un cuaderno, antepón la carpeta: `'klasse-11/ableitungsregeln'`. Dentro del mismo grado basta el `id`.
- Los títulos de `hefte.mjs` son públicos: nombran solo el tema matemático. Los términos genéricos («Tangente», «Glücksrad», «Ziehen ohne Zurücklegen») se pueden usar aunque también estén en el original; no se puede usar un título con el contexto o una formulación propia del original. Tampoco el orden de las preguntas de un ejercicio sigue el de un original.
- Cada aviso de `fallen` corresponde al número que de verdad sale con ese error. En los temas nuevos, el tercer elemento es la función que lo calcula y `check` los compara.
- Quien revisa no es quien escribió. Recalcula las respuestas con un programa propio, compara con los exámenes originales y mira las páginas.
- GitHub no deja aprobar un PR propio. La revisión se deja como comentario y, si la hizo un agente, lo dice.

## Antes de abrir un PR
```sh
npm test
SITE_BASE=/ka-lernportal npm run build
```
Después mira en el navegador cada página nueva: móvil y escritorio, claro y oscuro, y los tres idiomas. `npm run check` recalcula respuestas y pasos, pero no sabe si una explicación es buena, si una pregunta es ambigua o si una traducción suena natural.

## Idiomas
| | Registro |
|---|---|
| DE | «du» |
| ES | Neutro latinoamericano, «tú», pretérito simple. «Sea f…», no «Se da f…» |
| EN | Británico: *gradient*, *factorise*, *practise* |

## Errores que ya encontraron las revisiones
- Condiciones que faltan: m ≠ 0 en rectas perpendiculares, a ≠ 0 en el discriminante, P(B) > 0, f'(x₀) = 0 antes de usar f''.
- Preguntas de opciones con más de una respuesta cierta.
- «Máximo» donde solo es un máximo local.
- «Independiente» entendido como «sin influencia» o como «incompatible».
- Una solución que usa un resultado que solo aparece en la pista.
- Una función, una pregunta o un orden demasiado parecidos a un examen. Muchas fórmulas de los originales son imágenes: compara con las páginas a la vista, no solo buscando en el texto. También cuenta como parecida una función desplazada o multiplicada por un número. En geometría, lo mismo vale para puntos trasladados y para vectores multiplicados, con signos cambiados o con las coordenadas en otro orden, si además la tarea es la misma; un vector sencillo suelto, como (0 | 1 | 1), no es un problema.
- Un aviso de error (`fallen`) que no corresponde al error que se comete.
- Fórmulas largas que se salen de la pantalla del móvil: pártelas en líneas.

## Dónde está cada cosa
| Quieres cambiar | Archivo |
|---|---|
| Un tema o un ejercicio | `content/<materia>/<grado>/themen/*.mjs` |
| Los exámenes de referencia | `content/<materia>/<grado>/hefte.mjs` |
| Textos de la interfaz | `src/lib/ui.mjs` |
| Notación por idioma | `src/lib/rich.mjs` |
| Gráficas, árboles, figuras de probabilidad, planas y del espacio, cuentas en cuadrícula | `src/lib/plot.mjs`, `baum.mjs`, `zufall.mjs`, `figur.mjs`, `raum.mjs`, `karo.mjs` |
| Qué se recalcula | `scripts/check.mjs`, `scripts/lib/` |
| Publicación | `.github/workflows/deploy.yml` |
