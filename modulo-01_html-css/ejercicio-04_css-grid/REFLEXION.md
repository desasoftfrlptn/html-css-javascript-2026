# REFLEXION — Ejercicio 1.4: Layout con CSS Grid

> **Instrucciones:** Reemplazá `[NÚMERO]` y `[NOMBRE]` con el número y nombre del ejercicio correspondiente. Completá este archivo DESPUÉS de terminar tu solución. Escribí con tus propias palabras.

---

## Sección 1 — Explicación de mi solución

*Describí en 150–250 palabras qué hace tu solución y cuáles fueron las decisiones principales que tomaste.*

> ✏️ **Tu respuesta aquí:**
>
> La página maqueta el diseño de una revista digital combinando CSS Grid para la estructura general y Flexbox para los componentes internos. El elemento `<body>` actúa como la grilla principal con dos columnas (`2fr 1fr`) y una distribución definida mediante `grid-template-areas` que organiza las zonas de `header`, `main-content`, `sidebar`, `quote`, `cards` y `footer`. Para mantener la semántica sin romper la jerarquía de la grilla, la etiqueta `<main>` utiliza `display: contents`, permitiendo que sus elementos hijos se ubiquen directamente en las áreas del `<body>`.
>
> El artículo principal abarca dos filas verticales, acompañado a su derecha por una barra lateral (`sidebar`) con artículos recientes, suscripción a newsletter y redes sociales. Debajo se ubica una cita destacada a ancho completo (`grid-column: 1 / -1`), demostrando la independencia entre el código y la vista al estar escrita después de las tarjetas en el HTML pero renderizarse antes en pantalla. Finalmente, la sección de tarjetas implementa una grilla fluida con `repeat(auto-fit, minmax(250px, 1fr))` y `grid-auto-flow: dense` que se adapta automáticamente sin media queries, destacando la primera tarjeta con `span 2`.

---

## Sección 2 — Preguntas conceptuales

*Las preguntas conceptuales específicas de este ejercicio están en el `SPEC.md`. Respondé cada una aquí.*

### 2.1 — ¿Qué hace `grid-template-areas`?

> ✏️ **Tu respuesta:**
>
> `grid-template-areas` permite diseñar visualmente el esquema de la página usando nombres descriptivos en una matriz de texto, asignando luego cada elemento a su zona mediante `grid-area`.

### 2.2 — ¿Qué diferencia hay entre `auto-fit` y `auto-fill`?

> ✏️ **Tu respuesta:**
>
> Cuando sobra espacio horizontal, `auto-fill` mantiene las pistas vacías reservadas (dejando huecos), mientras que `auto-fit` colapsa las columnas vacías a `0px` para que las tarjetas existentes se estiren y ocupen todo el ancho.

### 2.3 — ¿Cómo demostraste que Grid separa el orden visual del orden del HTML?

> ✏️ **Tu respuesta:**
>
> En el código HTML la cita destacada está escrita después de la sección de tarjetas, pero en pantalla se renderiza antes porque su posición en `grid-template-areas` manda sobre el orden del documento.

---

## Sección 3 — Decisiones técnicas

### 3.1 — ¿Qué fue lo más difícil de este ejercicio y cómo lo resolviste?

> ✏️ **Tu respuesta:**
>
> Evitar que la etiqueta semántica `<main>` actuara como una caja intermedia que aislara a sus hijos de la grilla principal del `<body>`; se resolvió aplicándole `display: contents` para que sus hijos participen directamente del Grid padre.

### 3.2 — ¿Qué cambiarías si tuvieras que hacerlo de nuevo?

> ✏️ **Tu respuesta:**
>
> Usaría `subgrid` (donde tenga soporte completo) o reestructuraría los contenedores para evitar `display: contents`, ya que en algunos navegadores puede afectar el árbol de accesibilidad si no se prueba con cuidado.

### 3.3 — ¿Qué alternativas consideraste y por qué las descartaste?

> ✏️ **Tu respuesta:**
>
> Descarté usar Flexbox para el esqueleto principal y media queries para las tarjetas (ambos prohibidos por la consigna), además de posicionar los bloques con números de línea (`grid-column: 1 / 3`) porque resulta mucho menos legible que las áreas nombradas.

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
> Generé el código base de la revista con IA y respondí las preguntas técnicas para comprender el funcionamiento de `grid-template-areas`, `auto-fit` y `display: contents`.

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

> Integrar los hijos de `<main>` dentro de la grilla del `<body>` usando `display: contents` y ajustar el comportamiento fluido de las tarjetas sin media queries.
