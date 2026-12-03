# REFLEXION — Ejercicio 1.2: Formularios Accesibles

> **Instrucciones:** Reemplazá `[NÚMERO]` y `[NOMBRE]` con el número y nombre del ejercicio correspondiente. Completá este archivo DESPUÉS de terminar tu solución. Escribí con tus propias palabras.

---

## Sección 1 — Explicación de mi solución

*Describí en 150–250 palabras qué hace tu solución y cuáles fueron las decisiones principales que tomaste.*

> ✏️ **Tu respuesta aquí:**
>
> La página implementa un formulario de contacto accesible y semántico en HTML5 puro, enmarcado entre un `<header>` con navegación `<nav>` y un `<footer>`. Para organizar los controles de forma lógica, el formulario se divide en dos bloques `<fieldset>` con sus respectivas etiquetas `<legend>`. El primero, "Datos personales", agrupa nombre, correo electrónico, teléfono y un selector de país asistido por `<datalist>` para autocompletado. El segundo, "Tu consulta", reúne botones de radio para el tipo de mensaje, un menú `<select>` de motivo, un área de texto y un campo deshabilitado con el número de ticket. Hacia el final, incluye dos casillas de verificación (términos y novedades) y el botón de envío.
>
> Toda la validación se resolvió de forma nativa sin JavaScript mediante los atributos `required`, `pattern`, `minlength`, `type="email"` y `type="tel"`. En el aspecto visual y de accesibilidad, cada entrada está vinculada a un `<label>` explícito y a su mensaje de error `.error-message` a través de `aria-describedby`. Los asteriscos de obligatoriedad llevan `aria-hidden="true"` para evitar ruido auditivo, el foco del teclado se destaca con un `outline` naranja de alto contraste y las pseudoclases `:valid` e `:invalid` controlan los bordes de estado en tiempo real.

---

## Sección 2 — Preguntas conceptuales

*Las preguntas conceptuales específicas de este ejercicio están en el `SPEC.md`. Respondé cada una aquí.*

### 2.1 — ¿Por qué cada campo necesita un `<label for="id">` y no alcanza con un `placeholder`?

> ✏️ **Tu respuesta:**
>
> El `placeholder` desaparece apenas empezás a escribir, haciendo que el usuario pierda la referencia del campo, y muchos lectores de pantalla lo ignoran. El `<label for="id">` queda siempre visible y amplía el área clicable: al hacer clic sobre el texto, enfoca automáticamente el input.

### 2.2 — ¿Qué diferencia hay entre `required` y `aria-required="true"`?

> ✏️ **Tu respuesta:**
>
> `required` es un atributo nativo de HTML5 que le habla al navegador para validar y bloquear el envío si el campo está vacío; `aria-required="true"` le habla únicamente a los lectores de pantalla para anunciar que el dato es obligatorio, sin impedir el envío.

### 2.3 — ¿Para qué sirve `aria-describedby` en los mensajes de error?

> ✏️ **Tu respuesta:**
>
> Vincula programáticamente el texto de ayuda o error con su input; así, cuando el usuario entra al campo, el lector de pantalla lee primero el label y luego el mensaje de error asociado.

---

## Sección 3 — Decisiones técnicas

### 3.1 — ¿Qué fue lo más difícil de este ejercicio y cómo lo resolviste?

> ✏️ **Tu respuesta:**
>
> Evitar que los campos obligatorios aparezcan marcados en rojo como inválidos apenas carga la página. Se resolvió combinando `:not(:placeholder-shown)` y `:user-invalid` en CSS para disparar los estilos de error recién cuando el usuario interactúa.

### 3.2 — ¿Qué cambiarías si tuvieras que hacerlo de nuevo?

> ✏️ **Tu respuesta:**
>
> Agregaria `aria-live="polite"` en los contenedores de mensajes de error para asegurar que los cambios dinámicos de estado se anuncien de inmediato, y usaría un `<select>` nativo en lugar de `<datalist>` si necesitara restringir estrictamente los países a una lista cerrada.

### 3.3 — ¿Qué alternativas consideraste y por qué las descartaste?

> ✏️ **Tu respuesta:**
>
> Se descartó validar con JavaScript porque lo prohibía la consigna, agrupar con `<div>` en lugar de `<fieldset>` (se pierde el contexto grupal en lectores de pantalla) y usar `aria-label` sin `<label>` visible (perjudica la usabilidad general).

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
> Generé el código base del formulario con IA y respondí las preguntas técnicas para comprender las reglas de validación nativa y accesibilidad.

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

> Ajustar los selectores de estado en CSS (`:invalid`, `:user-invalid`) para que los errores visuales se muestren solo después de interactuar con cada campo.
