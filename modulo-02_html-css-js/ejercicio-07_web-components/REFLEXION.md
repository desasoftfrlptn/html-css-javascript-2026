# REFLEXION — Ejercicio [NÚMERO]: [NOMBRE]

> **Instrucciones:** Reemplazá `[NÚMERO]` y `[NOMBRE]` con el número y nombre del ejercicio correspondiente. Completá este archivo DESPUÉS de terminar tu solución. Escribí con tus propias palabras.

---

## Sección 1 — Explicación de mi solución

*Describí en 150–250 palabras qué hace tu solución y cuáles fueron las decisiones principales que tomaste.*

> ✏️ **Tu respuesta aquí:**
>
> La librería implementa cuatro Web Components nativos reutilizables (`<ui-button>`, `<ui-modal>`, `<ui-toast>` y `<ui-data-table>`), exportados desde `index.js` y acompañados de una página de demostración interactiva con fragmentos de código copiables. Todos los componentes encapsulan su estructura y estilos mediante Shadow DOM y se comunican con el exterior a través de `CustomEvent` compuestos.
>
> `<ui-button>` soporta variantes visuales, tamaños, estado deshabilitado, indicador `loading` con spinner SVG que bloquea clics, delegación de foco (`delegatesFocus`) y emisión de `ui-button-click`. `<ui-modal>` gestiona ventanas dialogales con overlay, slots para cuerpo y pie, cierre configurable con Escape o clic externo (`closeable`), atrapado de foco con Tab incluso atravesando Shadow DOM anidados, y retorno del foco al cerrarse emitiendo `ui-modal-close`. Por su parte, `<ui-toast>` se invoca mediante `UIToast.show()`, apilando notificaciones con barra de progreso pausable al pasar el cursor y cierre manual o temporizado. Finalmente, `<ui-data-table>` renderiza tablas semánticas a partir de columnas JSON y `setData()`, soportando ordenamiento bidireccional con `aria-sort`, evento `ui-table-sort` y un slot `empty` para estados sin registros.

---

## Sección 2 — Preguntas conceptuales

*Las preguntas conceptuales específicas de este ejercicio están en el `SPEC.md`. Respondé cada una aquí.*

### 2.1 — ¿Qué es el Shadow DOM y qué problema resuelve?

> ✏️ **Tu respuesta:**
>
> El Shadow DOM crea un árbol DOM y un alcance de CSS encapsulados y aislados dentro de un elemento; resuelve las colisiones de estilos, garantizando que el CSS externo de la página no rompa el componente y que los estilos internos del componente no se filtren al resto del documento.

### 2.2 — ¿Qué es un `<slot>`?

> ✏️ **Tu respuesta:**
>
> Un `<slot>` es un marcador de posición dentro del Shadow DOM donde se proyecta el contenido HTML que el usuario escribe entre las etiquetas de apertura y cierre del componente (por ejemplo, el texto "Guardar" dentro de `<ui-button>Guardar</ui-button>`).

### 2.3 — ¿Qué es un `CustomEvent` y para qué lo usás?

> ✏️ **Tu respuesta:**
>
> Un `CustomEvent` es un evento nativo personalizado que permite pasar datos en su propiedad `detail`; se usa para que el componente notifique hacia afuera (`bubbles: true`, `composed: true`) que ocurrió una acción (como un clic o un cierre) manteniendo el componente desacoplado de la aplicación que lo consume.

---

## Sección 3 — Decisiones técnicas

### 3.1 — ¿Qué fue lo más difícil de este ejercicio y cómo lo resolviste?

> ✏️ **Tu respuesta:**
>
> Implementar el focus trap del `<ui-modal>`, ya que al proyectar componentes como `<ui-button>` dentro de los slots, sus elementos enfocables reales están ocultos dentro de sus propios Shadow DOM y no son visibles con un `querySelectorAll` común.

### 3.2 — ¿Qué cambiarías si tuvieras que hacerlo de nuevo?

> ✏️ **Tu respuesta:**
>
> Agregaría el componente `<ui-tooltip>` con posicionamiento dinámico y sumaría pruebas unitarias automatizadas para verificar los eventos y atributos de cada Web Component.

### 3.3 — ¿Qué alternativas consideraste y por qué las descartaste?

> ✏️ **Tu respuesta:**
>
> Descarté usar librerías como React o Lit (prohibidas por la consigna, usando Web Components nativos), iframes para aislar estilos (demasiado pesados e incómodos para comunicarse), y CSS global con prefijos BEM (frágil ante reglas externas agresivas).

---

## Sección 4 — Declaración de uso de IA

```
[ ] Resolví el ejercicio completamente sin ayuda de IA
[ ] Usé IA para entender algún concepto, pero escribí el código yo
[ ] Usé IA para generar un borrador que luego modifiqué y entendí
[x] Usé IA extensamente y completé la reflexión para entender lo que hice
```

*Si usaste IA, describí brevemente cómo:*

> ✏️ **Tu respuesta (opcional si no usaste IA):**
>
> Generé la librería de Web Components y su demo con IA, y respondí las preguntas técnicas para comprender Shadow DOM, `<slot>`, `CustomEvent` y el manejo de foco encapsulado.

---

## Sección 5 — Autoevaluación

En una escala del 1 al 5, ¿cuánto entendés ahora el concepto central de este ejercicio?

```
[ ] 1 — Muy poco, necesito repasar
[ ] 2 — Entiendo lo básico
[ ] 3 — Lo entiendo bien
[x] 4 — Lo entiendo bien y puedo explicárselo a otro
[ ] 5 — Podría dar una clase sobre esto
```

*¿Qué parte te resultó más difícil?*

> Hacer que el focus trap del modal detecte elementos enfocables dentro de otros componentes con Shadow DOM anidado.
