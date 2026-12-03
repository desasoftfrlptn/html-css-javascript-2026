# REFLEXION — Ejercicio [NÚMERO]: [NOMBRE]

> **Instrucciones:** Reemplazá `[NÚMERO]` y `[NOMBRE]` con el número y nombre del ejercicio correspondiente. Completá este archivo DESPUÉS de terminar tu solución. Escribí con tus propias palabras.

---

## Sección 1 — Explicación de mi solución

*Describí en 150–250 palabras qué hace tu solución y cuáles fueron las decisiones principales que tomaste.*

> ✏️ **Tu respuesta aquí:**
>
> La página presenta una landing de producto para unos auriculares estructurada en cuatro archivos (`index.html`, `styles.css`, `animations.css` y `observer.js`) para separar la maquetación base de las animaciones. Para las apariciones al desplazarse, los elementos con la clase `.reveal` inician ocultos y `observer.js` utiliza `IntersectionObserver` para añadirles `.visible` al entrar en pantalla, disparando variantes como `fade-in`, `slide-up`, `slide-left` y `slide-right` (con respaldo en `<noscript>` si falla JavaScript).
>
> En el hero, el título se anima palabra por palabra mediante `<span>` con `animation-delay` escalonado y el subtítulo simula escritura con `steps()`. Más abajo, tres tarjetas de características aparecen de forma secuencial (`0 ms`, `200 ms` y `400 ms`), mientras que las microinteracciones incluyen subrayados animados con `::after` y `scaleX()`, un botón CTA con elevación en `:hover`, un spinner puro en CSS, un ícono flotante en bucle y un botón final pulsante. Como técnicas avanzadas, la imagen del producto se descubre con `clip-path` y una barra superior mide la lectura con `animation-timeline: scroll()`. Finalmente, se animan únicamente `transform` y `opacity` para optimizar el rendimiento, respetando `prefers-reduced-motion` para desactivar bucles y suavizar transiciones.

---

## Sección 2 — Preguntas conceptuales

*Las preguntas conceptuales específicas de este ejercicio están en el `SPEC.md`. Respondé cada una aquí.*

### 2.1 — ¿Por qué existe `prefers-reduced-motion`?

> ✏️ **Tu respuesta:**
>
> `prefers-reduced-motion` existe por accesibilidad para proteger a personas con trastornos vestibulares o sensibilidad al movimiento, a quienes las animaciones bruscas o en bucle en pantalla pueden provocarles mareos, náuseas o fatiga visual.

### 2.2 — ¿Por qué animar solo `transform` y `opacity`, y no `top`, `left` o `width`?

> ✏️ **Tu respuesta:**
>
> Porque `transform` y `opacity` se procesan directamente en la etapa de composición (GPU) sin alterar la geometría del documento, mientras que animar `top`, `left` o `width` obliga al navegador a recalcular el layout (reflow) y repintar toda la página en cada fotograma, degradando el rendimiento.

### 2.3 — ¿Qué ventaja tiene `IntersectionObserver` frente a escuchar el evento `scroll`?

> ✏️ **Tu respuesta:**
>
> `IntersectionObserver` detecta de forma asíncrona y nativa cuándo un elemento entra en el viewport sin bloquear el hilo principal, a diferencia del evento `scroll` que se dispara decenas de veces por segundo obligando a calcular posiciones manualmente.

---

## Sección 3 — Decisiones técnicas

### 3.1 — ¿Qué fue lo más difícil de este ejercicio y cómo lo resolviste?

> ✏️ **Tu respuesta:**
>
> Sincronizar los tiempos y retardos (`animation-delay`) de las entradas escalonadas y las técnicas avanzadas (`clip-path` y `animation-timeline: scroll()`) asegurando que todo se degrade limpiamente bajo `prefers-reduced-motion`.

### 3.2 — ¿Qué cambiarías si tuvieras que hacerlo de nuevo?

> ✏️ **Tu respuesta:**
>
> Pausaría las animaciones infinitas (como el ícono flotante y el botón pulsante) mediante `animation-play-state: paused` cuando salen del viewport para ahorrar batería en dispositivos móviles, y agregaría botones explícitos de "anterior" y "siguiente" al carrusel de testimonios para facilitar la navegación con teclado o mouse sin depender únicamente del deslizamiento táctil.

### 3.3 — ¿Qué alternativas consideraste y por qué las descartaste?

> ✏️ **Tu respuesta:**
>
> Descarté librerías externas como GSAP o Animate.css (prohibidas por la consigna) y escuchar el evento `window.onscroll` por su alto costo de rendimiento en comparación con `IntersectionObserver`.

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
> Generé el código base de la landing y las animaciones con IA, y respondí las preguntas técnicas para comprender `IntersectionObserver`, el rendimiento en GPU y `prefers-reduced-motion`.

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

> Coordinar los `@keyframes` avanzados (`clip-path` y `animation-timeline`) manteniendo una degradación accesible bajo `prefers-reduced-motion`.
