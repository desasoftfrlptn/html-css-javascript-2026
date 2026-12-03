// TP-CHECK: 2.5 | CARRASCO-MARTIN | localStorage guarda datos como: pares clave-valor de tipo string; por eso el array de notas se convierte con JSON.stringify() al guardar y con JSON.parse() al leer
const CLAVE_STORAGE = 'tp-notas-app';

function formatearFechaRelativa(fechaISO, ahora = Date.now()) {
  const fecha = new Date(fechaISO);
  const diferencia = ahora - fecha.getTime();
  const MINUTO = 60 * 1000;
  const HORA = 60 * MINUTO;
  const DIA = 24 * HORA;
  const SEMANA = 7 * DIA;

  if (Number.isNaN(diferencia)) return 'fecha desconocida';
  if (diferencia < MINUTO) return 'recién creada';
  if (diferencia < HORA) {
    const minutos = Math.floor(diferencia / MINUTO);
    return minutos === 1 ? 'hace 1 minuto' : `hace ${minutos} minutos`;
  }
  if (diferencia < DIA) {
    const horas = Math.floor(diferencia / HORA);
    return horas === 1 ? 'hace 1 hora' : `hace ${horas} horas`;
  }
  if (diferencia < 2 * DIA) return 'ayer';
  if (diferencia < SEMANA) return `hace ${Math.floor(diferencia / DIA)} días`;
  if (diferencia <= 30 * DIA) {
    const semanas = Math.floor(diferencia / SEMANA);
    return semanas === 1 ? 'hace 1 semana' : `hace ${semanas} semanas`;
  }

  const dia = String(fecha.getDate()).padStart(2, '0');
  const mes = String(fecha.getMonth() + 1).padStart(2, '0');
  return `${dia}/${mes}/${fecha.getFullYear()}`;
}

document.addEventListener('DOMContentLoaded', () => {
  const LARGO_RESUMEN = 100;
  const NOMBRES_CATEGORIA = { trabajo: 'Trabajo', personal: 'Personal', estudio: 'Estudio', ideas: 'Ideas' };

  const botonNueva = document.querySelector('#nueva-nota');
  const editor = document.querySelector('#editor');
  const editorTitulo = document.querySelector('#editor-titulo');
  const form = document.querySelector('#form-nota');
  const inputTitulo = document.querySelector('#nota-titulo');
  const inputContenido = document.querySelector('#nota-contenido');
  const selectCategoria = document.querySelector('#nota-categoria');
  const botonGuardar = document.querySelector('#guardar-nota');
  const botonCancelar = document.querySelector('#cancelar-nota');
  const botonCerrarEditor = document.querySelector('#cerrar-editor');
  const inputBusqueda = document.querySelector('#busqueda');
  const contenedorFiltros = document.querySelector('.filtros');
  const grilla = document.querySelector('#grilla');
  const vacio = document.querySelector('#vacio');
  const aviso = document.querySelector('#aviso');
  const modalVer = document.querySelector('#modal-ver');
  const modalConfirmar = document.querySelector('#modal-confirmar');

  let notas = [];
  let idEnEdicion = null;
  let idAEliminar = null;
  let categoriaActiva = 'todas';

  function generarId() {
    return crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }

  function mostrarAviso(texto) {
    aviso.textContent = texto;
    aviso.hidden = texto === '';
  }

  function cargarDeStorage() {
    try {
      const guardado = localStorage.getItem(CLAVE_STORAGE);
      const datos = guardado ? JSON.parse(guardado) : [];
      return Array.isArray(datos) ? datos : [];
    } catch (error) {
      mostrarAviso('No se pudieron leer las notas guardadas. Se empezará con una lista vacía.');
      return [];
    }
  }

  function guardarEnStorage() {
    // Si localStorage está lleno, pasa esto: setItem() lanza una excepción QuotaExceededError; el catch la captura, muestra un aviso al usuario y actualizarNotas() revierte el estado a la copia anterior para que la pantalla coincida con lo realmente guardado
    try {
      localStorage.setItem(CLAVE_STORAGE, JSON.stringify(notas));
      return true;
    } catch (error) {
      if (error.name === 'QuotaExceededError') {
        mostrarAviso('No hay más espacio para guardar notas en este navegador. Eliminá alguna nota para liberar espacio.');
      } else {
        mostrarAviso('No se pudo guardar en este navegador (puede estar en modo privado o con el almacenamiento bloqueado).');
      }
      return false;
    }
  }

  function actualizarNotas(nuevasNotas) {
    const anteriores = notas;
    notas = nuevasNotas;
    if (!guardarEnStorage()) {
      notas = anteriores;
      return false;
    }
    mostrarAviso('');
    renderizar();
    return true;
  }

  function crearNota({ titulo, contenido, categoria }) {
    const ahora = new Date().toISOString();
    return actualizarNotas([
      ...notas,
      { id: generarId(), titulo, contenido, categoria, creada: ahora, modificada: ahora },
    ]);
  }

  function editarNota(id, cambios) {
    const ahora = new Date().toISOString();
    return actualizarNotas(notas.map((nota) => (nota.id === id ? { ...nota, ...cambios, modificada: ahora } : nota)));
  }

  function eliminarNota(id) {
    return actualizarNotas(notas.filter((nota) => nota.id !== id));
  }

  function notasVisibles() {
    const texto = inputBusqueda.value.trim().toLowerCase();
    return notas
      .filter((nota) => categoriaActiva === 'todas' || nota.categoria === categoriaActiva)
      .filter((nota) => nota.titulo.toLowerCase().includes(texto) || nota.contenido.toLowerCase().includes(texto))
      .sort((a, b) => new Date(b.modificada) - new Date(a.modificada));
  }

  function truncar(texto, largo) {
    return texto.length > largo ? `${texto.slice(0, largo).trimEnd()}…` : texto;
  }

  function crearBoton(texto, accion, clase, etiqueta) {
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = clase;
    boton.textContent = texto;
    boton.dataset.accion = accion;
    boton.setAttribute('aria-label', etiqueta);
    return boton;
  }

  function crearTarjeta(nota) {
    const tarjeta = document.createElement('article');
    tarjeta.className = `nota nota--${nota.categoria}`;
    tarjeta.dataset.id = nota.id;

    const categoria = document.createElement('p');
    categoria.className = 'nota__categoria';
    categoria.textContent = NOMBRES_CATEGORIA[nota.categoria] ?? nota.categoria;

    const titulo = document.createElement('h3');
    titulo.className = 'nota__titulo';
    titulo.textContent = nota.titulo;

    const contenido = document.createElement('p');
    contenido.className = 'nota__contenido';
    contenido.textContent = truncar(nota.contenido, LARGO_RESUMEN);

    const fecha = document.createElement('p');
    fecha.className = 'nota__fecha';
    const time = document.createElement('time');
    time.dateTime = nota.modificada;
    time.textContent = formatearFechaRelativa(nota.modificada);
    time.title = new Date(nota.modificada).toLocaleString('es-AR');
    fecha.append(nota.creada === nota.modificada ? 'Creada ' : 'Editada ', time);

    const acciones = document.createElement('div');
    acciones.className = 'nota__acciones';
    acciones.append(
      crearBoton('Ver más', 'ver', 'boton-chico', `Ver la nota ${nota.titulo}`),
      crearBoton('Editar', 'editar', 'boton-chico', `Editar la nota ${nota.titulo}`),
      crearBoton('Eliminar', 'eliminar', 'boton-chico boton-chico--peligro', `Eliminar la nota ${nota.titulo}`)
    );

    tarjeta.append(categoria, titulo, contenido, fecha, acciones);
    return tarjeta;
  }

  function renderizar() {
    const visibles = notasVisibles();
    grilla.replaceChildren(...visibles.map(crearTarjeta));

    if (notas.length === 0) {
      vacio.textContent = 'No hay notas todavía. ¡Creá tu primera nota!';
    } else if (visibles.length === 0) {
      vacio.textContent = 'Ninguna nota coincide con la búsqueda o el filtro.';
    }
    vacio.hidden = visibles.length > 0;
  }

  function limpiarErrores() {
    [inputTitulo, inputContenido].forEach((input) => {
      input.classList.remove('campo__input--error');
      input.removeAttribute('aria-invalid');
      document.getElementById(input.getAttribute('aria-describedby')).hidden = true;
    });
  }

  function abrirEditor(nota = null) {
    idEnEdicion = nota?.id ?? null;
    inputTitulo.value = nota?.titulo ?? '';
    inputContenido.value = nota?.contenido ?? '';
    selectCategoria.value = nota?.categoria ?? (categoriaActiva === 'todas' ? 'trabajo' : categoriaActiva);
    editorTitulo.textContent = nota ? 'Editar nota' : 'Nueva nota';
    botonGuardar.textContent = nota ? 'Actualizar' : 'Guardar';
    limpiarErrores();
    editor.hidden = false;
    editor.scrollIntoView({ behavior: 'smooth', block: 'start' });
    inputTitulo.focus({ preventScroll: true });
  }

  function cerrarEditor() {
    editor.hidden = true;
    idEnEdicion = null;
    form.reset();
    limpiarErrores();
    botonNueva.focus();
  }

  function validarFormulario() {
    let primerError = null;
    [inputTitulo, inputContenido].forEach((input) => {
      const invalido = input.value.trim() === '';
      input.classList.toggle('campo__input--error', invalido);
      input.setAttribute('aria-invalid', String(invalido));
      document.getElementById(input.getAttribute('aria-describedby')).hidden = !invalido;
      if (invalido && !primerError) primerError = input;
    });
    primerError?.focus();
    return primerError === null;
  }

  function verNota(nota) {
    modalVer.querySelector('#modal-ver-categoria').textContent = NOMBRES_CATEGORIA[nota.categoria];
    modalVer.querySelector('#modal-ver-categoria').className = `modal__categoria modal__categoria--${nota.categoria}`;
    modalVer.querySelector('#modal-ver-titulo').textContent = nota.titulo;
    modalVer.querySelector('#modal-ver-fecha').textContent =
      `Creada ${formatearFechaRelativa(nota.creada)} · Modificada ${formatearFechaRelativa(nota.modificada)}`;
    modalVer.querySelector('#modal-ver-contenido').textContent = nota.contenido;
    modalVer.showModal();
  }

  function pedirConfirmacion(nota) {
    idAEliminar = nota.id;
    modalConfirmar.querySelector('#modal-confirmar-texto').textContent = `Se va a eliminar "${nota.titulo}". Esta acción no se puede deshacer.`;
    modalConfirmar.returnValue = '';
    modalConfirmar.showModal();
  }

  function eliminarConAnimacion(id) {
    const tarjeta = grilla.querySelector(`[data-id="${CSS.escape(id)}"]`);
    if (!tarjeta) {
      eliminarNota(id);
      return;
    }
    tarjeta.classList.add('nota--saliendo');
    tarjeta.addEventListener('animationend', () => {
      if (!eliminarNota(id)) tarjeta.classList.remove('nota--saliendo');
    }, { once: true });
  }

  botonNueva.addEventListener('click', () => abrirEditor());
  botonCancelar.addEventListener('click', cerrarEditor);
  botonCerrarEditor.addEventListener('click', cerrarEditor);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validarFormulario()) return;

    const datos = {
      titulo: inputTitulo.value.trim(),
      contenido: inputContenido.value.trim(),
      categoria: selectCategoria.value,
    };
    const exito = idEnEdicion ? editarNota(idEnEdicion, datos) : crearNota(datos);
    if (exito) cerrarEditor();
  });

  grilla.addEventListener('click', (e) => {
    const boton = e.target.closest('[data-accion]');
    if (!boton) return;
    const nota = notas.find((n) => n.id === boton.closest('.nota').dataset.id);
    if (!nota) return;

    if (boton.dataset.accion === 'ver') verNota(nota);
    if (boton.dataset.accion === 'editar') abrirEditor(nota);
    if (boton.dataset.accion === 'eliminar') pedirConfirmacion(nota);
  });

  modalConfirmar.addEventListener('close', () => {
    if (modalConfirmar.returnValue === 'eliminar' && idAEliminar) eliminarConAnimacion(idAEliminar);
    idAEliminar = null;
  });

  inputBusqueda.addEventListener('input', renderizar);

  contenedorFiltros.addEventListener('click', (e) => {
    const pill = e.target.closest('.pill');
    if (!pill) return;
    contenedorFiltros.querySelectorAll('.pill').forEach((p) => {
      p.classList.toggle('activo', p === pill);
      p.setAttribute('aria-pressed', String(p === pill));
    });
    categoriaActiva = pill.dataset.categoria;
    renderizar();
  });

  window.addEventListener('storage', (e) => {
    if (e.key !== CLAVE_STORAGE) return;
    notas = cargarDeStorage();
    renderizar();
  });

  setInterval(() => {
    grilla.querySelectorAll('time').forEach((time) => {
      time.textContent = formatearFechaRelativa(time.dateTime);
    });
  }, 60 * 1000);

  notas = cargarDeStorage();
  renderizar();
});
