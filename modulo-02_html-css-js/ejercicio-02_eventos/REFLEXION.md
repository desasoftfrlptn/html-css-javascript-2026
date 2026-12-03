# REFLEXION — Ejercicio 2.2: Eventos y Delegación

> **Instrucciones:** Reemplazá `[NÚMERO]` y `[NOMBRE]` con el número y nombre del ejercicio correspondiente. Completá este archivo DESPUÉS de terminar tu solución. Escribí con tus propias palabras.

---

## Sección 1 — Explicación de mi solución

*Describí en 150–250 palabras qué hace tu solución y cuáles fueron las decisiones principales que tomaste.*

> ✏️ **Tu respuesta aquí:**
>
> La aplicación implementa una lista de tareas interactiva construida mediante manipulación directa del DOM y delegación de eventos. En el HTML se estructura un formulario de ingreso, tres botones de filtro, un contador de pendientes y una `<ul>` vacía. Al enviar el formulario, `e.preventDefault()` evita la recarga de la página y valida que el texto no esté vacío (aplicando la animación `.shake` si hay error), creando cada `<li class="tarea">` de forma segura con `createElement` y `append` sin recurrir a `innerHTML`.
>
> Para gestionar las interacciones, se colocó un único listener en la `<ul>` padre: mediante `e.target.closest('.tarea')` y `e.currentTarget.contains(tarea)` se detecta si el usuario presionó el botón `✕` para eliminar o el texto/checkbox para alternar la clase `.completada`, funcionando igual para tareas creadas dinámicamente. Al borrar, se añade `.saliendo` y se aguarda el evento `animationend` antes de remover el nodo. Los filtros ocultan ítems con `.hidden` sin alterar el contador global de pendientes, e incluye edición en línea con doble clic y deshacer acciones con `Ctrl+Z`.

---

## Sección 2 — Preguntas conceptuales

*Las preguntas conceptuales específicas de este ejercicio están en el `SPEC.md`. Respondé cada una aquí.*

### 2.1 — ¿Qué problema evita la delegación de eventos?

> ✏️ **Tu respuesta:**
>
> La delegación de eventos evita tener que asignar cientos de listeners individuales (ahorrando memoria si hay 500 tareas) y resuelve automáticamente el manejo de elementos creados dinámicamente después de cargar la página, ya que el único listener vive en el contenedor padre (`<ul>`).

### 2.2 — ¿Qué diferencia hay entre `event.target` y `event.currentTarget` en tu código?

> ✏️ **Tu respuesta:**
>
> Usé `event.target` para identificar el elemento exacto donde el usuario hizo clic (como el botón `✕` o el `<span>` de la tarea) y `event.currentTarget` para referenciar la `<ul>` que tiene el listener y verificar que la tarea pertenezca a esa lista.

### 2.3 — ¿Para qué sirve `e.stopPropagation()` y cuándo lo usarías?

> ✏️ **Tu respuesta:**
>
> `e.stopPropagation()` detiene el burbujeo del evento hacia los elementos padres; se usaría, por ejemplo, si el `<li>` entero tuviera un evento para abrir un modal de detalle y necesitáramos que al hacer clic en el botón `✕` solo se elimine la tarea sin disparar también la apertura del detalle.

---

## Sección 3 — Decisiones técnicas

### 3.1 — ¿Qué fue lo más difícil de este ejercicio y cómo lo resolviste?

> ✏️ **Tu respuesta:**
>
> Coordinar la eliminación animada para que el nodo no desapareciera de golpe antes de verse el efecto visual, lo que se resolvió aplicando la clase `.saliendo` y esperando al evento `animationend` antes de ejecutar `.remove()`.

### 3.2 — ¿Qué cambiarías si tuvieras que hacerlo de nuevo?

> ✏️ **Tu respuesta:**
>
> Agregaría persistencia en `localStorage` para guardar el arreglo de tareas y su estado, evitando que la lista se pierda cada vez que se recarga la página.

### 3.3 — ¿Qué alternativas consideraste y por qué las descartaste?

> ✏️ **Tu respuesta:**
>
> Descarté asignar un listener individual a cada tarea y construir los nodos con `innerHTML` (ambos prohibidos por la consigna, además de que `innerHTML` implica riesgos de seguridad), así como usar atributos `onclick` en el HTML por mezclar lógica con estructura.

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
> Generé el código base de la lista de tareas con IA y respondí las preguntas técnicas para comprender la delegación de eventos, la diferencia entre `target` y `currentTarget` y la sincronización con `animationend`.

---

## Sección 5 — Autoevaluación

En una escala del 1 al 5, ¿cuánto entendés ahora el concepto central de este ejercicio?

```
[ ] 1 — Muy poco, necesito repasar
[ ] 2 — Entiendo lo básico
[x] 3 — Lo entiendo bien
[ ] 4 — Lo entiendo bien y puedo explicárselo a otro
[ ] 5 — Podría dar una clase sobre esto
```

*¿Qué parte te resultó más difícil?*

> Esperar a que finalice la animación CSS de salida mediante el evento `animationend` antes de eliminar el elemento del DOM.
