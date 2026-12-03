# REFLEXION — Ejercicio 1.1: Estructura Semántica HTML

> **Instrucciones:** Completá este archivo DESPUÉS de terminar tu solución. Escribí con tus propias palabras. Respuestas copiadas de internet o generadas por IA sin elaboración propia no son válidas.
>
> Tiempo esperado para completar esta reflexión: 20–30 minutos.

---

## Sección 1 — Explicación de mi solución

*Describí en 150–250 palabras qué hace tu archivo HTML y cuáles fueron las decisiones de estructura que tomaste. No copies el código, explicá el razonamiento.*

> ✏️ **Tu respuesta aquí:**
>
> La página está estructurada siguiendo estándares de HTML5 semántico para presentar un artículo de blog sobre la historia de la web. En la parte superior se encuentra el `<header>` principal, que contiene el logo enlazado a la página de inicio y una barra de navegación `<nav>` con los enlaces del sitio.
>
> El contenido principal está delimitado por la etiqueta `<main>`, dentro de la cual se ubica un `<article>` autocontenido. Este artículo incluye su propio `<header>` con el título principal en `<h1>`, los datos del autor y la fecha formateada con `<time>`. El desarrollo se organiza en tres bloques temáticos mediante etiquetas `<section>` con sus respectivos `<h2>`, incorporando una lista `<ul>` de tecnologías, una lista `<ol>` cronológica, una imagen contextualizada con `<figure>` y `<figcaption>`, y una cita textual con `<blockquote>`.
>
> Al final del artículo, un `<aside>` agrupa los artículos relacionados y una `<section>` independiente contiene los comentarios, donde cada aporte es un `<article>` con `<address>` para su autor. Cierra la página un `<footer>` con el copyright. Evité usar etiquetas genéricas como `<div>` para darle significado estructural real al documento, mejorando la accesibilidad y el SEO.

---

## Sección 2 — Preguntas conceptuales

Respondé cada pregunta. Las respuestas deben ser tuyas. Podés investigar, pero explicá con tus palabras.

### 2.1 — ¿Cuál es la diferencia entre `<section>` y `<article>`? ¿Cuándo usarías cada uno?

> ✏️ **Tu respuesta:**
>
> `<article>` es contenido independiente que tiene sentido por sí solo fuera de la página, mientras que `<section>` agrupa temas internos que dependen del contexto general.

---

### 2.2 — ¿Por qué es importante el atributo `datetime` en la etiqueta `<time>`? ¿Quién lo usa?

> ✏️ **Tu respuesta:**
>
> El texto visible es para que lo lea el humano y el atributo `datetime` es el formato estándar para que lo entiendan los navegadores y buscadores.

---

### 2.3 — Tu página tiene `<header>` en dos lugares: uno para la página y uno dentro del `<article>`. ¿Eso es válido? ¿Por qué?

> ✏️ **Tu respuesta:**
>
> Sí, es totalmente válido porque `<header>` no pertenece exclusivamente a toda la página, sino que funciona como el encabezado introductorio del elemento padre que lo contiene (ya sea el `<body>` general o un `<article>` específico).

---

### 2.4 — Un motor de búsqueda como Google lee tu HTML. ¿Qué ventaja le da usar etiquetas semánticas versus usar solo `<div>` con clases?

> ✏️ **Tu respuesta:**
>
> Las etiquetas semánticas le indican directamente a Google la función y jerarquía de cada bloque (qué es navegación, qué es contenido principal y qué es secundario), mientras que un `<div>` con clases es una caja genérica sin significado nativo para los rastreadores.

---

### 2.5 — Encontrá **un error semántico** en el siguiente fragmento y explicá cómo lo corregirías:

```html
<div class="navigation">
  <div class="nav-item"><a href="/home">Inicio</a></div>
  <div class="nav-item"><a href="/about">Nosotros</a></div>
</div>

<div class="main-content">
  <div class="post-title">Mi primer artículo</div>
  <div class="post-body">
    <p>Contenido del artículo...</p>
  </div>
</div>
```

> ✏️ **Tu respuesta:**
>
> El error más grave es usar un `<div>` para el título, lo que oculta su jerarquía semántica para navegadores y buscadores; se corrige reemplazando `<div class="post-title">` por un `<h1>` (y `main-content` por la etiqueta `<main>`, además de pasar la navegación a `<nav>` con `<ul>` y `<li>`).

---

## Sección 3 — Decisiones técnicas

### 3.1 — ¿Qué etiqueta usaste para el logo y por qué? ¿Hay alternativas?

> ✏️ **Tu respuesta:**
>
> Se usó una etiqueta `<img>` dentro de un enlace `<a>` porque el logo cumple una función interactiva de navegación; por eso el `alt` describe el destino ("ir a la página de inicio") para los lectores de pantalla en lugar de ser solo decorativo.
>
> Como alternativas principales se puede usar un `<svg>` en línea para que escale sin perder nitidez o directamente texto plano estilizado con CSS si se busca máxima velocidad de carga.

---

### 3.2 — ¿Elegiste `<ul>` u `<ol>` para tu lista? ¿Por qué esa y no la otra?

> ✏️ **Tu respuesta:**
>
> Se usaron ambas según la naturaleza de cada dato: `<ul>` para las tecnologías (HTML, URL, HTTP) porque son elementos sin jerarquía donde el orden no altera el sentido, y `<ol>` para la línea de tiempo porque los años siguen una secuencia cronológica estricta.

---

### 3.3 — Si alguien accede a tu página solo con un lector de pantalla (sin ver el HTML), ¿podría navegar y entender el contenido? ¿Qué cambiarías para mejorar la experiencia?

> ✏️ **Tu respuesta:**
>
> Sí, puede navegarla porque los lectores de pantalla saltan directo entre regiones (`<nav>`, `<main>`, `<footer>`) y títulos (`<h1>`, `<h2>`). Mejoraría la experiencia agregando un enlace oculto de "Saltar al contenido" al principio.

---

## Sección 4 — Declaración de uso de IA

Marcá con una `x` lo que corresponda:

```
[ ] Resolví el ejercicio completamente sin ayuda de IA
[ ] Usé IA para entender algún concepto, pero escribí el código yo
[ ] Usé IA para generar un borrador que luego modifiqué y entendí
[x] Usé IA extensamente y completé la reflexión para entender lo que hice
```

*Si usaste IA, describí brevemente cómo:*

> ✏️ **Tu respuesta (opcional si no usaste IA):**
>
> Generé el código con IA y respondí las preguntas para analizar y entender cada etiqueta.

---

## Sección 5 — Autoevaluación

En una escala del 1 al 5, ¿cuánto entendés ahora el concepto de HTML semántico?

```
[ ] 1 — Muy poco, necesito repasar
[x] 2 — Entiendo lo básico
[ ] 3 — Lo entiendo bien
[ ] 4 — Lo entiendo bien y puedo explicárselo a otro
[ ] 5 — Podría dar una clase sobre esto
```

*¿Qué parte te resultó más difícil?*

> ✏️ **Tu respuesta:**

>
> Distinguir cuándo usar `<section>` o `<article>` en bloques internos con título.