# REFLEXION — Ejercicio 1.5: Diseño Responsive

> **Instrucciones:** Reemplazá `[NÚMERO]` y `[NOMBRE]` con el número y nombre del ejercicio correspondiente. Completá este archivo DESPUÉS de terminar tu solución. Escribí con tus propias palabras.

---

## Sección 1 — Explicación de mi solución

*Describí en 150–250 palabras qué hace tu solución y cuáles fueron las decisiones principales que tomaste.*

> ✏️ **Tu respuesta aquí:**
>
> La página está diseñada bajo el enfoque mobile first, donde los estilos base sin media queries resuelven la vista móvil en una sola columna, con el menú oculto y un `line-height` de `1.6` para facilitar la lectura. A partir de ahí, se definieron tres puntos de quiebre progresivos usando `min-width`: `640px` para tablet, `1024px` para escritorio y `1280px` para pantallas grandes.
>
> Para la navegación móvil se implementó un menú hamburguesa sin JavaScript mediante un `<input type="checkbox">` asociado a un `<label>` con el ícono `☰` y el selector CSS `:checked ~ .nav-menu`, que a partir de `640px` desaparece para mostrar los enlaces en línea. La estructura de dos columnas (artículo y barra lateral) se activa recién en `1024px`, mientras que la sección de tarjetas se adapta automáticamente de una a cuatro columnas usando `repeat(auto-fit, minmax(min(100%, 250px), 1fr))` y consultas `@container`. En cuanto a la tipografía e imágenes, el `<h1>` escala de forma fluida con `clamp()`, el ancho de lectura se limita a `65ch` en escritorio y se emplea `<picture>` con `srcset` para servir imágenes optimizadas según el dispositivo.

---

## Sección 2 — Preguntas conceptuales

*Las preguntas conceptuales específicas de este ejercicio están en el `SPEC.md`. Respondé cada una aquí.*

### 2.1 — ¿Qué significa *mobile first* y por qué se usa `min-width` y no `max-width`?

> ✏️ **Tu respuesta:**
>
> Mobile first significa diseñar primero los estilos base para la pantalla más chica (en una columna y sin media queries) e ir sumando complejidad a medida que crece el espacio disponible; se usa `min-width` porque cada breakpoint añade reglas progresivamente hacia pantallas más grandes en lugar de sobreescribir diseños complejos.

### 2.2 — ¿Por qué el menú hamburguesa funciona sin JavaScript?

> ✏️ **Tu respuesta:**
>
> Funciona sin JavaScript porque el `<input type="checkbox">` guarda el estado (marcado o desmarcado), el `<label>` lo alterna al hacer clic y el selector de hermanos generales (`~`) en CSS lee ese estado (`:checked`) para mostrar u ocultar el `<nav>`.

### 2.3 — ¿Qué ventaja tiene `clamp()` frente a cambiar el tamaño de fuente con media queries?

> ✏️ **Tu respuesta:**
>
> `clamp()` escala el tamaño de fuente de manera fluida y continua según el ancho de la pantalla entre un mínimo y un máximo, evitando los saltos bruscos que ocurren cuando se cambia el tamaño por escalones en cada media query.

---

## Sección 3 — Decisiones técnicas

### 3.1 — ¿Qué fue lo más difícil de este ejercicio y cómo lo resolviste?

> ✏️ **Tu respuesta:**
>
> Lograr que el menú hamburguesa funcionara solo con CSS y sin JavaScript, combinando la estructura HTML exacta para que el selector `~` alcance al `<nav>` y ocultando el ícono a partir de los 640px.

### 3.2 — ¿Qué cambiarías si tuvieras que hacerlo de nuevo?

> ✏️ **Tu respuesta:**
>
> Reemplazaría el atributo `hidden` del checkbox por una técnica de ocultamiento accesible (como `position: absolute; opacity: 0`), ya que `hidden` lo quita del flujo del teclado e impide abrir el menú usando la barra espaciadora.

### 3.3 — ¿Qué alternativas consideraste y por qué las descartaste?

> ✏️ **Tu respuesta:**
>
> Descarté controlar el menú con JavaScript (prohibido por la consigna) y maquetar en desktop first con `max-width`, ya que obliga a desarmar grillas complejas para adaptarlas al celular.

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
> Generé el código base mobile first con IA y respondí las preguntas técnicas para comprender el funcionamiento de `min-width`, `clamp()` y el menú sin JavaScript.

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

> Estructurar el HTML y los selectores CSS para que el menú hamburguesa funcione sin JavaScript y se transforme limpiamente en barra horizontal en tablet.
