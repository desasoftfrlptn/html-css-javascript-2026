# REFLEXION — Ejercicio [NÚMERO]: [NOMBRE]

> **Instrucciones:** Reemplazá `[NÚMERO]` y `[NOMBRE]` con el número y nombre del ejercicio correspondiente. Completá este archivo DESPUÉS de terminar tu solución. Escribí con tus propias palabras.

---

## Sección 1 — Explicación de mi solución

*Describí en 150–250 palabras qué hace tu solución y cuáles fueron las decisiones principales que tomaste.*

> ✏️ **Tu respuesta aquí:**
>
> La página presenta una galería de proyectos de una agencia maquetada íntegramente con Flexbox. En la parte superior, un `<header>` fijo (`sticky`) utiliza `display: flex` con `justify-content: space-between` para ubicar el logo a la izquierda y el menú `<nav>` (también flexible con `gap`) a la derecha, incorporando un efecto que reduce su tamaño al hacer scroll mediante `animation-timeline: scroll()`. Debajo se ubica una sección hero centrada y una barra de filtros construida como una fila flexible con estados interactivos de `:hover`, `:focus-visible` y `.activo`.
>
> La galería principal se resuelve con `display: flex`, `flex-wrap: wrap` y `gap`. De las siete tarjetas incluidas, la primera funciona como elemento destacado ocupando el `100%` del ancho, mientras que las restantes calculan su base con `calc((100% - 2 * gap) / 3)` para distribuirse en tres columnas exactas, adaptándose luego a dos y una columna en pantallas menores. Internamente, cada tarjeta es un contenedor flex en columna donde `margin-top: auto` empuja el enlace "Ver más" hacia el borde inferior para mantener una alineación uniforme. Finalmente, las tarjetas cuentan con animación de entrada escalonada y elevación mediante `transform` y sombras al pasar el cursor.

---

## Sección 2 — Preguntas conceptuales

*Las preguntas conceptuales específicas de este ejercicio están en el `SPEC.md`. Respondé cada una aquí.*

### 2.1 — ¿Qué hace `flex-wrap: wrap` y qué pasaría sin él?

> ✏️ **Tu respuesta:**
>
> `flex-wrap: wrap` permite que los elementos salten a una nueva línea cuando superan el ancho del contenedor; sin él, las 7 tarjetas se apretarían a la fuerza en una sola fila (ignorando su ancho ideal) o desbordarían horizontalmente la pantalla.

### 2.2 — ¿Por qué la tarjeta usa `calc((100% - 2 * gap) / 3)` y no `33.33%`?

> ✏️ **Tu respuesta:**
>
> Porque si cada tarjeta midiera `33.33%`, tres tarjetas sumarían el `100%` del ancho y no quedaría lugar para los dos espacios (`gap`) entre ellas, empujando la tercera tarjeta hacia abajo.

### 2.3 — ¿Cómo logra `margin-top: auto` que el botón quede siempre abajo?

> ✏️ **Tu respuesta:**
>
> En un contenedor con `flex-direction: column`, `margin-top: auto` absorbe todo el espacio vertical sobrante de la tarjeta, empujando el enlace "Ver más" directamente contra el borde inferior.

---

## Sección 3 — Decisiones técnicas

### 3.1 — ¿Qué fue lo más difícil de este ejercicio y cómo lo resolviste?

> ✏️ **Tu respuesta:**
>
> Lograr que los botones de acción quedaran perfectamente alineados en la base de todas las tarjetas de una misma fila, sin importar que las descripciones tuvieran distinta cantidad de líneas.

### 3.2 — ¿Qué cambiarías si tuvieras que hacerlo de nuevo?

> ✏️ **Tu respuesta:**
>
> Usaría CSS Grid en lugar de Flexbox para la grilla general, ya que maneja columnas, filas y elementos destacados (`grid-column: 1 / -1`) de forma mucho más nativa y directa sin necesidad de cálculos `calc()`.

### 3.3 — ¿Qué alternativas consideraste y por qué las descartaste?

> ✏️ **Tu respuesta:**
>
> Descarté CSS Grid porque lo prohibía la consigna, los `floats` antiguos por ser frágiles y difíciles de alinear verticalmente, y los anchos fijos en píxeles (`px`) porque rompen la adaptabilidad responsiva.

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
> Generé el código base de la galería con IA y respondí las preguntas técnicas para comprender los cálculos de Flexbox, el salto de línea y la alineación.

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

> Calcular el ancho exacto descontando los `gap` con `calc()` y alinear los botones inferiores de todas las tarjetas con `margin-top: auto`.
