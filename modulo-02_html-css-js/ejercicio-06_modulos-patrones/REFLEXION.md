# REFLEXION — Ejercicio [NÚMERO]: [NOMBRE]

> **Instrucciones:** Reemplazá `[NÚMERO]` y `[NOMBRE]` con el número y nombre del ejercicio correspondiente. Completá este archivo DESPUÉS de terminar tu solución. Escribí con tus propias palabras.

---

## Sección 1 — Explicación de mi solución

*Describí en 150–250 palabras qué hace tu solución y cuáles fueron las decisiones principales que tomaste.*

> ✏️ **Tu respuesta aquí:**
>
> La aplicación refactoriza el gestor de notas hacia una arquitectura modular basada en ES Modules nativos y patrones de diseño sin dependencias externas. Desde `index.html` se carga `main.js`, que inicializa de forma independiente los componentes de interfaz (`taskList`, `taskForm`, `filters` y `notice`). El núcleo reactivo se apoya en una clase propia `EventEmitter` (con `#listeners` privados en un `Map` de `Sets`), que el `Store` utiliza internamente por composición a través de su campo privado `#emisor`. Este último actúa como única fuente de verdad mediante doble garantía Singleton (instancia estática privada `#instancia` y exportación única) y protege su estado interno `#state` exponiendo solo copias inmutables a través de un getter.
>
> Cada acción del usuario invoca un método del `Store` que genera un nuevo estado con spread y emite `'change'`, permitiendo que los componentes reaccionen sin conocerse entre sí. La persistencia queda aislada en `storageService.js`, mientras que `src/utils/` agrupa funciones puras (`validators.js` y `helpers.js`) verificadas mediante 40 pruebas unitarias con `console.assert` en `utils.test.js`.

---

## Sección 2 — Preguntas conceptuales

*Las preguntas conceptuales específicas de este ejercicio están en el `SPEC.md`. Respondé cada una aquí.*

### 2.1 — ¿Qué problema resuelve el patrón Observer?

> ✏️ **Tu respuesta:**
>
> El patrón Observer desacopla los componentes: en lugar de que `taskForm` o `taskList` se conozcan y se llamen directamente entre sí, todos se suscriben al `Store`, que notifica los cambios automáticamente mediante `emit('change')`.

### 2.2 — ¿Qué garantiza el patrón Singleton?

> ✏️ **Tu respuesta:**
>
> El patrón Singleton garantiza que exista una única instancia compartida del `Store` en toda la aplicación ("única fuente de verdad"); si cada componente creara su propia instancia, tendrían estados aislados y desincronizados.

### 2.3 — ¿Qué hace que una función sea pura? ¿Por qué lo son las de `validators.js`?

> ✏️ **Tu respuesta:**
>
> Una función es pura cuando ante los mismos argumentos devuelve siempre el mismo resultado y no produce efectos secundarios (no modifica variables externas, ni toca el DOM, ni lee/escribe en `localStorage`):
>
> - `esTextoNoVacio(texto)`: Es pura porque evalúa únicamente el parámetro `texto` recibido sin modificarlo ni depender de ninguna variable externa, el DOM o `localStorage`.
> - `esCategoriaValida(categoria)`: Es pura porque depende exclusivamente del parámetro `categoria` y de la constante inmutable `CATEGORIAS` (congelada con `Object.freeze`), sin leer el DOM ni alterar estado externo.
> - `validarNota({ titulo, contenido, categoria })`: Es pura porque compone validaciones deterministas únicamente sobre los datos recibidos por parámetro, devolviendo un nuevo objeto de resultado sin efectos secundarios ni acceso al estado global.

---

## Sección 3 — Decisiones técnicas

### 3.1 — ¿Qué fue lo más difícil de este ejercicio y cómo lo resolviste?

> ✏️ **Tu respuesta:**
>
> Lograr que acciones iniciadas en un componente (como tocar "Editar" en `taskList`) dispararan reacciones en otro (`taskForm`) sin que se importaran ni conocieran entre sí, coordinando todo mediante eventos del `Store`.

### 3.2 — ¿Qué cambiarías si tuvieras que hacerlo de nuevo?

> ✏️ **Tu respuesta:**
>
> Implementaría el historial de Deshacer/Rehacer (Undo/Redo) aplicando el patrón Command para encapsular cada mutación del estado, y agregaría tests unitarios también para los métodos del `Store`.

### 3.3 — ¿Qué alternativas consideraste y por qué las descartaste?

> ✏️ **Tu respuesta:**
>
> Descarté usar librerías de estado como Redux y bundlers como Vite (ambos prohibidos por la consigna, usando ES Modules nativos en su lugar), así como las llamadas directas entre componentes por generar alto acoplamiento.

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
> Generé la arquitectura modular con IA y respondí las preguntas técnicas para comprender el desacoplamiento con Observer, Singleton, campos privados `#` y funciones puras.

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

> Coordinar el flujo de eventos entre componentes totalmente desacoplados a través del `Store` sin generar referencias circulares.
