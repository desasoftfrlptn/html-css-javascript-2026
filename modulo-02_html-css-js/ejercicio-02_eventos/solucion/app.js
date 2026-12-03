// TP-CHECK: 2.2 | CARRASCO-MARTIN | la delegación de eventos evita: asignar cientos de listeners individuales y resuelve el manejo de elementos creados dinámicamente, ya que el único listener vive en el contenedor padre (<ul>)
document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('#form-tarea');
  const input = document.querySelector('#input-tarea');
  const lista = document.querySelector('#lista-tareas');
  const contador = document.querySelector('#contador');
  const mensajeError = document.querySelector('#error-tarea');
  const contenedorFiltros = document.querySelector('.filtros');

  let filtroActual = 'todas';
  let contadorIds = 0;
  const historial = [];

  function crearTarea(texto, completada = false) {
    contadorIds += 1;
    const id = `tarea-${contadorIds}`;

    const li = document.createElement('li');
    li.className = 'tarea';
    li.dataset.id = id;
    if (completada) li.classList.add('completada');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'tarea__check';
    checkbox.id = `${id}-check`;
    checkbox.checked = completada;
    checkbox.setAttribute('aria-label', `Marcar "${texto}" como completada`);

    const span = document.createElement('span');
    span.className = 'tarea__texto';
    span.textContent = texto;

    const botonEliminar = document.createElement('button');
    botonEliminar.type = 'button';
    botonEliminar.className = 'tarea__eliminar';
    botonEliminar.textContent = '✕';
    botonEliminar.setAttribute('aria-label', `Eliminar "${texto}"`);

    li.append(checkbox, span, botonEliminar);
    return li;
  }

  function agregarTarea() {
    const texto = input.value.trim();

    if (texto === '') {
      mensajeError.textContent = 'Escribí una tarea antes de agregarla.';
      input.classList.remove('shake');
      void input.offsetWidth;
      input.classList.add('shake');
      input.focus();
      return;
    }

    const tarea = crearTarea(texto);
    lista.appendChild(tarea);
    historial.push({ tipo: 'agregar', nodo: tarea });

    mensajeError.textContent = '';
    input.value = '';
    input.focus();
    aplicarFiltro();
    actualizarContador();
  }

  function toggleCompletada(tarea) {
    const completada = tarea.classList.toggle('completada');
    tarea.querySelector('.tarea__check').checked = completada;
    aplicarFiltro();
    actualizarContador();
  }

  function eliminarTarea(tarea) {
    if (tarea.classList.contains('saliendo')) return;
    const siguiente = tarea.nextElementSibling;
    tarea.classList.add('saliendo');
    const alTerminar = (e) => {
      if (e.animationName !== 'salir') return;
      tarea.removeEventListener('animationend', alTerminar);
      tarea.remove();
      tarea.classList.remove('saliendo');
      historial.push({ tipo: 'eliminar', nodo: tarea, siguiente });
      actualizarContador();
    };
    tarea.addEventListener('animationend', alTerminar);
  }

  function editarTarea(tarea) {
    const span = tarea.querySelector('.tarea__texto');
    const editor = document.createElement('input');
    editor.type = 'text';
    editor.className = 'tarea__editor';
    editor.value = span.textContent;
    editor.setAttribute('aria-label', 'Editar tarea');

    let terminado = false;
    const terminar = (guardar) => {
      if (terminado) return;
      terminado = true;
      const nuevoTexto = editor.value.trim();
      if (guardar && nuevoTexto !== '') span.textContent = nuevoTexto;
      editor.replaceWith(span);
    };

    editor.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') terminar(true);
      if (e.key === 'Escape') terminar(false);
    });
    editor.addEventListener('blur', () => terminar(true));

    span.replaceWith(editor);
    editor.focus();
    editor.select();
  }

  function deshacer() {
    const accion = historial.pop();
    if (!accion) return;

    if (accion.tipo === 'agregar') {
      accion.nodo.remove();
    } else if (accion.siguiente && accion.siguiente.isConnected) {
      lista.insertBefore(accion.nodo, accion.siguiente);
    } else {
      lista.appendChild(accion.nodo);
    }
    aplicarFiltro();
    actualizarContador();
  }

  function actualizarContador() {
    const pendientes = lista.querySelectorAll('.tarea:not(.completada):not(.saliendo)').length;
    contador.textContent = `Pendientes: ${pendientes}`;
  }

  function aplicarFiltro() {
    lista.querySelectorAll('.tarea').forEach((tarea) => {
      const completada = tarea.classList.contains('completada');
      const ocultar = (filtroActual === 'pendientes' && completada) || (filtroActual === 'completadas' && !completada);
      tarea.classList.toggle('hidden', ocultar);
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    agregarTarea();
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      agregarTarea();
    }
  });

  input.addEventListener('input', () => {
    if (input.value.trim() !== '') mensajeError.textContent = '';
  });

  input.addEventListener('animationend', () => input.classList.remove('shake'));

  // Usé event.target para identificar el elemento exacto donde el usuario hizo clic (el botón ✕ o el <span> de la tarea) y event.currentTarget para referenciar la <ul> que tiene el listener y verificar que la tarea pertenezca a esa lista
  lista.addEventListener('click', (e) => {
    const tarea = e.target.closest('.tarea');
    if (!tarea || !e.currentTarget.contains(tarea)) return;

    if (e.target.closest('.tarea__eliminar')) {
      eliminarTarea(tarea);
    } else if (e.target.matches('.tarea__texto, .tarea__check')) {
      toggleCompletada(tarea);
    }
  });

  lista.addEventListener('dblclick', (e) => {
    const texto = e.target.closest('.tarea__texto');
    if (texto) editarTarea(texto.closest('.tarea'));
  });

  // e.stopPropagation() detiene el burbujeo del evento hacia los elementos padres; se usaría si el <li> entero tuviera un evento para abrir un detalle y necesitáramos que al hacer clic en ✕ solo se elimine la tarea sin disparar también la apertura del detalle
  contenedorFiltros.addEventListener('click', (e) => {
    const boton = e.target.closest('.filtros__boton');
    if (!boton) return;

    e.currentTarget.querySelectorAll('.filtros__boton').forEach((b) => {
      b.classList.remove('activo');
      b.setAttribute('aria-pressed', 'false');
    });
    boton.classList.add('activo');
    boton.setAttribute('aria-pressed', 'true');

    filtroActual = boton.dataset.filtro;
    aplicarFiltro();
  });

  document.addEventListener('keydown', (e) => {
    const esEditor = e.target.classList?.contains('tarea__editor') || e.target === input;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !esEditor) {
      e.preventDefault();
      deshacer();
    }
  });

  ['Encender las cafeteras', 'Revisar reservas de la noche', 'Reponer servilletas en el salón'].forEach((texto, i) => {
    lista.appendChild(crearTarea(texto, i === 0));
  });
  actualizarContador();
});
