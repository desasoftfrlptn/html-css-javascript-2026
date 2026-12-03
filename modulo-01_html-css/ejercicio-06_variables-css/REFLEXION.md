# REFLEXION — Ejercicio [NÚMERO]: [NOMBRE]

> **Instrucciones:** Reemplazá `[NÚMERO]` y `[NOMBRE]` con el número y nombre del ejercicio correspondiente. Completá este archivo DESPUÉS de terminar tu solución. Escribí con tus propias palabras.

---

## Sección 1 — Explicación de mi solución

*Describí en 150–250 palabras qué hace tu solución y cuáles fueron las decisiones principales que tomaste.*

> ✏️ **Tu respuesta aquí:**
>
> La arquitectura visual del proyecto está organizada de forma modular separando el CSS en tres archivos: `tokens.css`, `base.css` y `components.css`, acompañados por `theme.js`. En `tokens.css` se centraliza todo el sistema de diseño en `:root` mediante variables CSS para colores, tipografía fluida con `clamp()`, espaciados, bordes, sombras y transiciones. Esto permite implementar los temas oscuro (`[data-theme="dark"]`) y sepia redefiniendo únicamente las variables de color, respetando además la preferencia nativa del sistema operativo mediante `@media (prefers-color-scheme: dark)` cuando no existe una selección manual (`:root:not([data-theme])`).
>
> Por su parte, `base.css` define el reset y los estilos generales, mientras que `components.css` maqueta botones, tarjetas, inputs, badges y alertas consumiendo exclusivamente `var(--...)` sin valores fijos, garantizando un contraste accesible WCAG AA (4.5:1) en los tres temas y transiciones suaves de color. Finalmente, `theme.js` se carga de forma síncrona en el `<head>` sin `defer` para leer `localStorage` y aplicar el atributo `data-theme` en `<html>` antes del primer renderizado, evitando parpadeos visuales y permitiendo rotar entre los modos claro, oscuro y sepia.

---

## Sección 2 — Preguntas conceptuales

*Las preguntas conceptuales específicas de este ejercicio están en el `SPEC.md`. Respondé cada una aquí.*

### 2.1 — ¿Por qué sin variables CSS este ejercicio sería imposible?

> ✏️ **Tu respuesta:**
>
> Sin variables CSS habría que duplicar y reescribir cada regla de color en todos los componentes por cada tema; con custom properties, basta con redefinir las variables de color en un solo bloque (`[data-theme="dark"]`) para actualizar toda la interfaz automáticamente.

### 2.2 — ¿Para qué sirve `localStorage` en este ejercicio?

> ✏️ **Tu respuesta:**
>
> `localStorage` guarda en el navegador el tema elegido por el usuario para recordarlo y aplicarlo automáticamente al recargar la página o volver a abrirla más tarde.

### 2.3 — ¿Por qué `theme.js` se carga en el `<head>` y no al final del `<body>`?

> ✏️ **Tu respuesta:**
>
> Va en el `<head>` sin `defer` para que se ejecute de forma síncrona antes de que el navegador renderice el `<body>`, evitando el parpadeo visual (flash) del tema claro antes de aplicar el oscuro guardado.

---

## Sección 3 — Decisiones técnicas

### 3.1 — ¿Qué fue lo más difícil de este ejercicio y cómo lo resolviste?

> ✏️ **Tu respuesta:**
>
> Lograr que la elección manual del usuario tuviera prioridad sobre la preferencia del sistema operativo (`prefers-color-scheme: dark`), lo cual se resolvió condicionando la media query con `:root:not([data-theme])`.

### 3.2 — ¿Qué cambiarías si tuvieras que hacerlo de nuevo?

> ✏️ **Tu respuesta:**
>
> Evitaría duplicar las variables del tema oscuro (actualmente repetidas en `[data-theme="dark"]` y dentro de `@media (prefers-color-scheme: dark)`), o usaría la función nativa `light-dark()` de CSS para simplificar la definición de paletas.

### 3.3 — ¿Qué alternativas consideraste y por qué las descartaste?

> ✏️ **Tu respuesta:**
>
> Descarté usar SASS (prohibido por la consigna y porque compila valores estáticos en lugar de dinámicos en tiempo real), usar una clase `.dark` en lugar de atributos `data-theme` (más limpio para múltiples temas como sepia) y guardar el estado en cookies (innecesario para datos que solo usa el cliente).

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
> Generé la arquitectura de tokens y el script de temas con IA, y respondí las preguntas técnicas para comprender el alcance de las variables CSS, `localStorage` y la carga en `<head>`.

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

> Coordinar la especificidad entre la preferencia automática del sistema operativo (`prefers-color-scheme`) y el cambio manual del usuario usando `:root:not([data-theme])`.
