# REFLEXION — Ejercicio 2.3: Formulario Dinámico

> **Instrucciones:** Reemplazá `[NÚMERO]` y `[NOMBRE]` con el número y nombre del ejercicio correspondiente. Completá este archivo DESPUÉS de terminar tu solución. Escribí con tus propias palabras.

---

## Sección 1 — Explicación de mi solución

*Describí en 150–250 palabras qué hace tu solución y cuáles fueron las decisiones principales que tomaste.*

> ✏️ **Tu respuesta aquí:**
>
> La aplicación implementa un formulario dinámico de registro de participantes para eventos con validación en tiempo real y exportación de datos en cliente. El formulario inicia con dos campos fijos (nombre del evento y fecha) y una sección dinámica donde el botón "+ Agregar participante" invoca `agregarParticipante()` para construir nuevas filas mediante `createElement` (con nombre, email, rol y botón eliminar). Cada fila recibe un atributo único `data-index` mediante `dataset` y desplaza el foco automáticamente al nuevo campo de nombre. Al eliminar, `eliminarParticipante(index)` localiza el nodo exacto, aplica `.saliendo` para animar su salida y deshabilita el botón si queda un único participante.
>
> La validación en tiempo real verifica formatos como el email con expresiones regulares, mostrando alertas `.error-message` o bordes verdes de validez, y desplazando la pantalla al primer error con `scrollIntoView()` al enviar. Finalmente, `generarResumen()` construye una tabla filtrable con `createElement`, mientras que `actualizarPreview()` muestra el JSON en vivo en un `<pre>` y `exportarJSON()` empaqueta el objeto en un `Blob` descargable mediante `URL.createObjectURL()`.

---

## Sección 2 — Preguntas conceptuales

*Las preguntas conceptuales específicas de este ejercicio están en el `SPEC.md`. Respondé cada una aquí.*

### 2.1 — ¿Para qué te sirve `dataset`?

> ✏️ **Tu respuesta:**
>
> `dataset` permite guardar un identificador único (`data-index`) directamente en cada fila del DOM para que `eliminarParticipante(index)` sepa exactamente qué nodo borrar; usar la posición física (`1, 2, 3`) fallaría porque los índices se corren cada vez que se elimina una fila intermedia.

### 2.2 — ¿Para qué sirven `Blob` y `URL.createObjectURL()`, y por qué no otra cosa?

> ✏️ **Tu respuesta:**
>
> Como no hay servidor backend, `Blob` empaqueta el texto JSON en un objeto binario tipo archivo en la memoria del navegador, y `URL.createObjectURL()` genera una dirección temporal (`blob:...`) que permite descargarlo mediante un enlace `<a download>` sin enviar datos a la red.

### 2.3 — ¿Por qué se usó `createElement` y no `innerHTML` para crear las filas de participantes?

> ✏️ **Tu respuesta:**
>
> Además de estar prohibido por la consigna y presentar riesgos de seguridad (XSS), usar `innerHTML +=` sobre el contenedor destruye y vuelve a parsear todos los nodos existentes, borrando los valores que el usuario ya había escrito en los inputs y selects de las filas anteriores.

---

## Sección 3 — Decisiones técnicas

### 3.1 — ¿Qué fue lo más difícil de este ejercicio y cómo lo resolviste?

> ✏️ **Tu respuesta:**
>
> Sincronizar la validación dinámica de campos que se agregan y eliminan en tiempo real (asegurando que al quedar un solo participante se deshabilite su botón de borrado) y enfocar automáticamente el primer error con `scrollIntoView()`.

### 3.2 — ¿Qué cambiarías si tuvieras que hacerlo de nuevo?

> ✏️ **Tu respuesta:**
>
> Agregaría una validación para impedir emails duplicados entre los participantes.

### 3.3 — ¿Qué alternativas consideraste y por qué las descartaste?

> ✏️ **Tu respuesta:**
>
> Descarté usar `innerHTML` para generar las filas (prohibido y destruye el estado de los inputs previos), identificar filas por su índice de posición en un array (se desincroniza al borrar elementos del medio) y enviar los datos a un servidor para generar la descarga (innecesario al existir `Blob`).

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
> Generé el código base del formulario dinámico con IA y respondí las preguntas técnicas para comprender el uso de `dataset`, `createElement` y la descarga de archivos en memoria con `Blob`.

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

> Mantener sincronizada la validación y el estado de los botones de borrado a medida que se agregan o eliminan filas dinámicas del DOM.
