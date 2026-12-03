# REFLEXION — Ejercicio [NÚMERO]: [NOMBRE]

> **Instrucciones:** Reemplazá `[NÚMERO]` y `[NOMBRE]` con el número y nombre del ejercicio correspondiente. Completá este archivo DESPUÉS de terminar tu solución. Escribí con tus propias palabras.

---

## Sección 1 — Explicación de mi solución

*Describí en 150–250 palabras qué hace tu solución y cuáles fueron las decisiones principales que tomaste.*

> ✏️ **Tu respuesta aquí:**
>
> La aplicación implementa una calculadora de propinas interactiva dividida en tres archivos: `index.html`, `styles.css` y `app.js`. En el HTML se estructuran tres campos numéricos (monto de la cuenta, porcentaje personalizado y cantidad de personas) junto a una botonera con porcentajes predefinidos (`10%`, `15%`, `18%`, `20%`) y la opción "Custom", identificados mediante atributos `data-porcentaje`.
>
> Toda la lógica en `app.js` está encapsulada dentro de `DOMContentLoaded` para evitar variables globales y selecciona los nodos con `document.querySelector`. Mediante el evento `input`, la función `calcular()` actualiza en tiempo real la propina, el total y el monto por persona formateados con `toFixed(2)` e inyectados de forma segura con `textContent`. Para prevenir errores visuales como `NaN` o `Infinity`, una función auxiliar convierte entradas vacías en `0` y muestra un mensaje de validación en línea si las personas son cero o menos. Al seleccionar un porcentaje, se gestionan las clases activas con `classList`, habilitando el campo personalizado solo cuando corresponde. Finalmente, incluye un botón de reinicio, copiado al portapapeles con `navigator.clipboard` y persistencia del último porcentaje en `localStorage`.

---

## Sección 2 — Preguntas conceptuales

*Las preguntas conceptuales específicas de este ejercicio están en el `SPEC.md`. Respondé cada una aquí.*

### 2.1 — ¿Qué es el DOM?

> ✏️ **Tu respuesta:**
>
> El DOM (Document Object Model) no es el archivo HTML estático, sino la representación en memoria en forma de árbol de nodos que construye el navegador a partir del HTML, permitiéndole a JavaScript leer y modificar dinámicamente el contenido, la estructura y los estilos de la página.

### 2.2 — ¿Por qué se usa el evento `input` y no `change`?

> ✏️ **Tu respuesta:**
>
> Porque `input` se dispara de forma instantánea cada vez que cambia el valor mientras el usuario escribe, logrando un cálculo en tiempo real; en cambio, `change` espera hasta que el usuario termina de escribir y saca el foco del campo (blur).

### 2.3 — ¿Por qué `textContent` y no `innerHTML` para mostrar los resultados?

> ✏️ **Tu respuesta:**
>
> Porque `textContent` inserta texto plano literal sin parsearlo, mientras que `innerHTML` interpreta etiquetas HTML; usar `textContent` es más rápido y previene riesgos de seguridad como ataques XSS si llegara a colarse una etiqueta `<script>`.

---

## Sección 3 — Decisiones técnicas

### 3.1 — ¿Qué fue lo más difícil de este ejercicio y cómo lo resolviste?

> ✏️ **Tu respuesta:**
>
> Manejar los casos borde de valores vacíos o cero para evitar que la interfaz mostrara `NaN` o `Infinity` al dividir por cero personas, lo que se resolvió centralizando la lectura con `leerNumero()` y validando el divisor.

### 3.2 — ¿Qué cambiarías si tuvieras que hacerlo de nuevo?

> ✏️ **Tu respuesta:**
>
> Usaría `Intl.NumberFormat` en lugar de `toFixed(2)` para formatear los importes según la moneda local con separadores de miles correctos, y aplicaría delegación de eventos en el contenedor de botones de porcentaje en lugar de asignar un listener individual a cada botón.

### 3.3 — ¿Qué alternativas consideraste y por qué las descartaste?

> ✏️ **Tu respuesta:**
>
> Descarté usar `input[type="radio"]` para los porcentajes (prohibido por la consigna), mostrar errores con `alert()` (interrumpe la experiencia del usuario) y escuchar el evento `change` (hubiera impedido el cálculo instantáneo al tipear).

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
> Generé el código base de la calculadora con IA y respondí las preguntas técnicas para comprender el funcionamiento del DOM, los eventos en tiempo real y la prevención de errores numéricos.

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

> Evitar que aparecieran `NaN` o `Infinity` en pantalla cuando los inputs quedaban vacíos o se dividía por cero personas.
