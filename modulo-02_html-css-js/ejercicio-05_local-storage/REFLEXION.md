# REFLEXION — Ejercicio 2.5: Local Storage y Estado

> **Instrucciones:** Reemplazá `[NÚMERO]` y `[NOMBRE]` con el número y nombre del ejercicio correspondiente. Completá este archivo DESPUÉS de terminar tu solución. Escribí con tus propias palabras.

---

## Sección 1 — Explicación de mi solución

*Describí en 150–250 palabras qué hace tu solución y cuáles fueron las decisiones principales que tomaste.*

> ✏️ **Tu respuesta aquí:**
>
> La aplicación desarrolla un gestor de notas personales con persistencia local mediante `localStorage`. Cada nota se modela como un objeto con identificador único generado con `crypto.randomUUID()`, título, contenido, categoría y marcas de tiempo ISO (`creada` y `modificada`). Todo el conjunto se serializa con `JSON.stringify` y `JSON.parse` bajo la clave `"tp-notas-app"`, incluyendo protección ante JSON corrupto al iniciar y sincronización entre pestañas abiertas mediante el evento `storage`.
>
> Las operaciones CRUD se ejecutan sin mutar el estado original utilizando spread, `map` y `filter`. Tras cada modificación, `guardarEnStorage()` intenta persistir los cambios dentro de un bloque `try/catch`: si se dispara `QuotaExceededError`, notifica el error y revierte la lista al estado previo. En la interfaz, las notas combinan búsqueda insensible a mayúsculas con filtros por categorías codificadas por color, muestran tiempos relativos mediante la función pura `formatearFechaRelativa()`, y utilizan elementos nativos `<dialog>` tanto para visualizar el contenido completo como para confirmar eliminaciones animadas. Cada tarjeta muestra el contenido truncado a 100 caracteres junto a los botones Editar, Eliminar y Ver más.

---

## Sección 2 — Preguntas conceptuales

*Las preguntas conceptuales específicas de este ejercicio están en el `SPEC.md`. Respondé cada una aquí.*

### 2.1 — ¿Cómo guarda los datos `localStorage`?

> ✏️ **Tu respuesta:**
>
> `localStorage` únicamente almacena pares clave-valor de tipo `string`; si intentás guardar un array de objetos directamente sin `JSON.stringify()`, JavaScript lo convierte a texto plano obteniendo `"[object Object],[object Object]"`, perdiendo toda la estructura y los datos.

### 2.2 — ¿Qué pasa si `localStorage` está lleno y cómo lo manejás?

> ✏️ **Tu respuesta:**
>
> Si `localStorage` alcanza su límite de almacenamiento (usualmente ~5 MB), `setItem()` lanza una excepción `QuotaExceededError`; el bloque `catch` la captura, muestra un aviso al usuario y revierte el estado de las notas a la copia anterior para mantener sincronizada la pantalla con lo realmente persistido.

### 2.3 — ¿Por qué no mutar el array de notas (usar `map`, `filter` y spread en vez de `push` o `splice`)?

> ✏️ **Tu respuesta:**
>
> Porque trabajar de forma inmutable con `map`, `filter` y spread (`[...]`) conserva intacto el estado anterior; si `guardarEnStorage()` falla por falta de espacio, es trivial hacer rollback al array previo sin que queden modificaciones sucias en memoria.

---

## Sección 3 — Decisiones técnicas

### 3.1 — ¿Qué fue lo más difícil de este ejercicio y cómo lo resolviste?

> ✏️ **Tu respuesta:**
>
> Implementar el manejo de errores robusto en la persistencia (tanto el rollback ante `QuotaExceededError` como la recuperación segura ante un JSON corrupto al iniciar) y calcular los intervalos de `formatearFechaRelativa` como una función pura.

### 3.2 — ¿Qué cambiarías si tuvieras que hacerlo de nuevo?

> ✏️ **Tu respuesta:**
>
> Implementaría una sección de "Papelera" para permitir recuperar notas eliminadas por error antes de borrarlas definitivamente, y agregaría soporte básico de formato Markdown o fijado de notas importantes.

### 3.3 — ¿Qué alternativas consideraste y por qué las descartaste?

> ✏️ **Tu respuesta:**
>
> Descarté usar cookies (prohibidas por la consigna y con límite de 4 KB), el diálogo nativo `confirm()` (bloquea el hilo y no permite personalizar estilos frente a `<dialog>`), y guardar una clave separada en `localStorage` por cada nota (dificulta el filtrado, ordenamiento y sincronización global).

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
> Generé el código base de la aplicación de notas con IA y respondí las preguntas técnicas para comprender la serialización en `localStorage`, la inmutabilidad y el manejo de `QuotaExceededError`.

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

> Asegurar la consistencia entre el estado en memoria y `localStorage` mediante rollback ante fallos de cuota y recuperación frente a datos corruptos.
