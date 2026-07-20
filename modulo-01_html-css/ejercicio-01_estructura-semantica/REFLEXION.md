# REFLEXION — Ejercicio 1.1: Estructura Semántica HTML

> **Instrucciones:** Completá este archivo DESPUÉS de terminar tu solución. Escribí con tus propias palabras. Respuestas copiadas de internet o generadas por IA sin elaboración propia no son válidas.
>
> Tiempo esperado para completar esta reflexión: 20–30 minutos.

---

## Sección 1 — Explicación de mi solución

_Describí en 150–250 palabras qué hace tu archivo HTML y cuáles fueron las decisiones de estructura que tomaste. No copies el código, explicá el razonamiento._

> ✏️ **Tu respuesta aquí:**
>
> Muestra y estructura el contenido de forma que se entienda con solo leerlo, deciciones y obstaculos:
>
> 1. Etiquetas (Elementos): Tuve que averiguar que utilidad de cada "elemento" para poder utilizarlos de manera correcta.
> 2. Metadatos (time, autor, categoria): Tuve que profundizar más para poder aplicar etiquetas que esten orientados a los metadatos.
> 3. Tag &lt;aside&gt;: Creterio propio para organizar su posicionamiento, en base a multiples paginas de internet (lo puse depsues del main).

---

## Sección 2 — Preguntas conceptuales

Respondé cada pregunta. Las respuestas deben ser tuyas. Podés investigar, pero explicá con tus palabras.

### 2.1 — ¿Cuál es la diferencia entre `<section>` y `<article>`? ¿Cuándo usarías cada uno?

> ✏️ **Tu respuesta:**
>
> 1. La etiqueta `<article>` se usa para agrupar contenido.
> 2. La etiqueta `<section>` se usa para agrupar contenido dentro de etiquetas article.

---

### 2.2 — ¿Por qué es importante el atributo `datetime` en la etiqueta `<time>`? ¿Quién lo usa?

> ✏️ **Tu respuesta:**
>
> Facilita la busqueda a los SEO de los navegadores y detectar información relacionadad a una busqueda de manera optima.

---

### 2.3 — Tu página tiene `<header>` en dos lugares: uno para la página y uno dentro del `<article>`. ¿Eso es válido? ¿Por qué?

> ✏️ **Tu respuesta:**
> Si.
> Por que permite estructurar el contenido de manera que se entienda (relacionado a la semantica) y no tener un monton de div, por consecuencia es intuitivo entender el html.

---

### 2.4 — Un motor de búsqueda como Google lee tu HTML. ¿Qué ventaja le da usar etiquetas semánticas versus usar solo `<div>` con clases?

> ✏️ **Tu respuesta:** Identifica de manera optima el tipo de pagina debido a que las etiquetas semanticas le indican al motor de busqueda (SEO) que encierra cada etiqueta, en cambio con div, el SEO tiene que deducir que encierra cada equitee debido a que es de proposito general.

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

> ✏️ **Tu respuesta:** El uso de div, siendo este de uso general y no especifico que le indice al SEO que contiene cada tag.

---

## Sección 3 — Decisiones técnicas

### 3.1 — ¿Qué etiqueta usaste para el logo y por qué? ¿Hay alternativas?

> ✏️ **Tu respuesta:** Use `<img>`, por que permite importar img al html.

---

### 3.2 — ¿Elegiste `<ul>` u `<ol>` para tu lista? ¿Por qué esa y no la otra?

> ✏️ **Tu respuesta:**Si, use `<ul>` para el navegador dato que no necesite que sea ordenado, ul (unorder list).

---

### 3.3 — Si alguien accede a tu página solo con un lector de pantalla (sin ver el HTML), ¿podría navegar y entender el contenido? ¿Qué cambiarías para mejorar la experiencia?

> ✏️ **Tu respuesta:** Mas que cambiar, agregaria estilos para darle forma a la pagina.

---

## Sección 4 — Declaración de uso de IA

Marcá con una `x` lo que corresponda:

```
[ ] Resolví el ejercicio completamente sin ayuda de IA
[x] Usé IA para entender algún concepto, pero escribí el código yo
[ ] Usé IA para generar un borrador que luego modifiqué y entendí
[ ] Usé IA extensamente y completé la reflexión para entender lo que hice
```

_Si usaste IA, describí brevemente cómo:_

> ✏️ **Tu respuesta (opcional si no usaste IA):**

---

## Sección 5 — Autoevaluación

En una escala del 1 al 5, ¿cuánto entendés ahora el concepto de HTML semántico?

```
[ ] 1 — Muy poco, necesito repasar
[ ] 2 — Entiendo lo básico
[ ] 3 — Lo entiendo bien
[ ] 4 — Lo entiendo bien y puedo explicárselo a otro
[ ] 5 — Podría dar una clase sobre esto
```

_¿Qué parte te resultó más difícil?_

> ✏️ **Tu respuesta:**
