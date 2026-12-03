# REFLEXION — Ejercicio 2.4: Fetch API y Programación Asíncrona

> **Instrucciones:** Completá este archivo DESPUÉS de terminar tu solución. Escribí con tus propias palabras.  
> Tiempo esperado: 30–40 minutos.

---

## Sección 1 — Explicación de mi solución

*Describí en 200–300 palabras cómo funciona tu aplicación. Explicá el flujo completo: qué pasa desde que el usuario abre la página hasta que ve los personajes. Incluí cómo manejaste los estados (cargando, error, éxito).*

> ✏️ **Tu respuesta aquí:**
>
> La aplicación desarrolla un explorador de personajes consumiendo una API REST de forma asíncrona, gestionando explícitamente los estados de carga, éxito, vacío y error. Al iniciar, `cargarPersonajes()` activa el estado de carga mostrando veinte tarjetas skeleton animadas con `aria-busy="true"` mientras `fetchPersonajes()` consulta la constante `API_BASE_URL` mediante `async/await` dentro de un bloque `try/catch`. Para optimizar las consultas y evitar condiciones de carrera al filtrar por nombre (con un debounce de 400 ms) o por estado, cada nueva solicitud aborta la anterior usando `AbortController`.
>
> Una vez recibida la respuesta, el flujo evalúa su resultado: si el servidor devuelve 404, se interpreta como ausencia de coincidencias y se renderiza el estado vacío con un botón para limpiar filtros; si ocurre un fallo HTTP distinto o una caída de red (`TypeError`), el bloque `catch` discrimina el motivo y presenta una vista de error con opción de reintento. En el camino de éxito, se dibujan las tarjetas, se actualizan los controles de paginación y se habilita la vista de detalle en un elemento `<dialog>`, el cual obtiene los episodios asociados en paralelo mediante `Promise.all` y persiste los últimos cinco personajes visitados en `localStorage`. La paginación indica la ubicación actual mediante el texto 'Página X de Y', y los botones 'Anterior' y 'Siguiente' se deshabilitan automáticamente al alcanzar los extremos de la lista.

---

## Sección 2 — Preguntas conceptuales

### 2.1 — ¿Qué significa que JavaScript sea "single-threaded"? ¿Cómo puede entonces hacer operaciones asíncronas sin "congelarse"?

*Pista: investigá sobre el Event Loop*

> ✏️ **Tu respuesta:**
>
> Single-threaded significa que JavaScript tiene un único hilo de ejecución y procesa una sola tarea a la vez en su Call Stack. Para no congelar la interfaz durante peticiones lentas, delega tareas como `fetch` a las Web APIs del navegador (que corren en segundo plano); cuando llega la respuesta, el Event Loop encola su resolución para ejecutarla apenas el hilo principal quede libre.

---

### 2.2 — Explicá la diferencia entre estas tres formas de manejar asincronismo. ¿Cuándo usarías cada una?

```js
// Forma 1: Callbacks
fetch(url, function(data) { ... })

// Forma 2: Promises
fetch(url).then(data => ...).catch(err => ...)

// Forma 3: async/await
const data = await fetch(url)
```

> ✏️ **Tu respuesta:**
>
> Los callbacks son funciones pasadas como argumento (útiles para eventos simples, pero generan callback hell si se anidan); `.then()` permite encadenar promesas de forma más limpia; y `async/await` es azúcar sintáctico sobre promesas que permite escribir y leer código asíncrono como si fuera secuencial, siendo ideal para flujos con `try/catch`.

---

### 2.3 — Tu función de fetch tiene un `try/catch`. ¿Qué tipos de errores puede atrapar? ¿Hay algún error de la Fetch API que `try/catch` NO atrapa por defecto? (Pista: ¿qué pasa con las respuestas HTTP 404 o 500?)

> ✏️ **Tu respuesta:**
>
> `fetch()` solo rechaza la promesa (cayendo al `catch`) ante fallos de red, falta de conexión (`TypeError`) o peticiones canceladas (`AbortError`). No falla automáticamente ante errores HTTP como 404 o 500; por eso el código verifica manualmente `respuesta.ok` y lanza un `throw new Error()` para que el `catch` los capture.

---

### 2.4 — Implementaste debounce en la búsqueda. Explicá con tus palabras qué es el debounce, por qué es necesario aquí, y cuál es la diferencia con "throttle".

> ✏️ **Tu respuesta:**
>
> El debounce retrasa la ejecución de una función hasta que pasen X milisegundos sin nuevos disparos (evitando hacer una petición a la API por cada letra tipeada), mientras que throttle garantiza ejecutar la función como máximo una vez cada X milisegundos de forma constante (ideal para eventos continuos como scroll).

---

### 2.5 — Analizá este código y explicá qué problema tiene. ¿Cómo lo resolverías?

```js
async function cargarDatos() {
  const personajes = await fetch('/api/characters').then(r => r.json());
  const episodios = await fetch('/api/episodes').then(r => r.json());
  const ubicaciones = await fetch('/api/locations').then(r => r.json());
  
  mostrarDatos(personajes, episodios, ubicaciones);
}
```

> ✏️ **Tu respuesta:**
>
> Tres `await` consecutivos se ejecutan en serie (uno detrás de otro), sumando innecesariamente los tiempos de latencia de red cuando las peticiones son independientes; se resuelve lanzándolas en paralelo con `Promise.all([fetch1, fetch2, fetch3])`.

---

### 2.6 — CORS: tu aplicación hace un fetch desde `localhost:5500` a `rickandmortyapi.com`. ¿Por qué funciona? ¿Qué es CORS y en qué situación habrías tenido un error de CORS?

> ✏️ **Tu respuesta:**
>
> CORS (Cross-Origin Resource Sharing) es un mecanismo de seguridad del navegador que bloquea peticiones entre distintos dominios salvo que el servidor lo autorice explícitamente; funciona con esta API porque su servidor devuelve la cabecera `Access-Control-Allow-Origin: *`, permitiendo consultas desde cualquier origen.

---

## Sección 3 — Decisiones técnicas

### 3.1 — ¿Cómo implementaste el debounce? Pegá el fragmento de código y explicá cada línea.

```js
function debounce(funcion, espera) {
  let temporizador;
  return (...args) => {
    clearTimeout(temporizador);
    temporizador = setTimeout(() => funcion(...args), espera);
  };
}
```

> ✏️ **Explicación línea por línea:**
>
> - `function debounce(funcion, espera)`: recibe la función original a ejecutar y el tiempo de espera en milisegundos.
> - `let temporizador;`: crea una variable privada (por closure) para guardar el ID del reloj activo entre llamadas.
> - `return (...args) => {`: devuelve una función envolvente que captura todos los argumentos recibidos.
> - `clearTimeout(temporizador);`: cancela el temporizador anterior si el usuario volvió a escribir antes de cumplir la espera.
> - `temporizador = setTimeout(() => funcion(...args), espera);`: programa una nueva ejecución de la función original tras cumplirse los milisegundos definidos.

---

### 3.2 — ¿Cómo manejaste el estado de "cargando" en la UI? ¿Usaste variables de estado, clases CSS, o algún otro mecanismo?

> ✏️ **Tu respuesta:**
>
> Al iniciar la petición, `mostrarSkeletons()` vacía la grilla, activa `aria-busy="true"` en el contenedor para lectores de pantalla y renderiza 20 tarjetas skeleton animadas; cuando `fetchPersonajes()` devuelve su resultado, se apaga `aria-busy` y los skeletons se reemplazan por las tarjetas, el mensaje de vacío o el de error. No usé una variable `cargando`: el estado visual lo determinan los propios nodos del DOM.

---

### 3.3 — Si tuvieras que agregar un caché simple (no volver a hacer fetch si ya tenés los datos de esa página), ¿cómo lo implementarías? No tenés que hacerlo, solo describí la estrategia.

> ✏️ **Tu respuesta:**
>
> Declararía un `const cache = new Map()` usando la URL completa con parámetros como clave (`cache.has(url)`): antes de hacer fetch, si la URL ya existe en el mapa devuelvo los datos guardados al instante; si no, hago la petición y guardo la respuesta con `cache.set(url, datos)`.

---

## Sección 4 — Lo que salió mal (y cómo lo resolví)

*Describí al menos un bug o problema que encontraste durante el desarrollo y cómo lo debuggeaste y resolviste. Si todo fue perfecto a la primera, eso es sospechoso 🙂*

> ✏️ **Tu respuesta:**
>
> Uno de los comportamientos inesperados iniciales fue que, al escribir rápido en el buscador, una respuesta lenta de una búsqueda anterior podía llegar tarde y sobrescribir en pantalla los resultados de una búsqueda más reciente (race condition), además de que esta API en particular responde con un estado HTTP 404 cuando una búsqueda no tiene coincidencias en lugar de devolver un arreglo vacío. Se resolvió implementando `AbortController` para cancelar automáticamente cualquier petición pendiente antes de lanzar una nueva, y tratando el código 404 de forma explícita, devolviendo un resultado de tipo `vacio`, para mostrar el estado "No se encontraron personajes" en lugar de una pantalla de error crítico.

---

## Sección 5 — Declaración de uso de IA

```
[ ] Resolví el ejercicio completamente sin ayuda de IA
[ ] Usé IA para entender algún concepto, pero escribí el código yo
[ ] Usé IA para generar un borrador que luego modifiqué y entendí
[x] Usé IA extensamente y completé la reflexión para entender lo que hice
```

*Si usaste IA: ¿qué parte fue más difícil de entender aunque la IA te la haya generado?*

> ✏️ **Tu respuesta:**
>
> Comprender cómo interactúan `AbortController` y el manejo manual de `respuesta.ok` dentro de un flujo `async/await` para distinguir entre una cancelación intencional, un fallo de red y un 404 sin resultados.

---

## Sección 6 — Autoevaluación

En una escala del 1 al 5, ¿cuánto entendés ahora la programación asíncrona en JavaScript?

```
[ ] 1 — Muy poco
[ ] 2 — Lo básico
[ ] 3 — Lo entiendo bien
[x] 4 — Puedo explicárselo a otro
[ ] 5 — Podría dar una clase sobre esto
```

*¿Qué harías diferente si empezaras este ejercicio de nuevo?*

> ✏️ **Tu respuesta:**
>
> Implementaría el caché en memoria con `Map` para evitar repetir peticiones al retroceder de página o repetir filtros ya consultados.
