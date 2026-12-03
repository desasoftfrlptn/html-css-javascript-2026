import { store } from '../store/store.js';

export function initTaskForm({ botonNueva, editor, editorTitulo, form, botonGuardar, botonCancelar, botonCerrar }) {
  const inputTitulo = form.querySelector('#nota-titulo');
  const inputContenido = form.querySelector('#nota-contenido');
  const selectCategoria = form.querySelector('#nota-categoria');
  const campos = { titulo: inputTitulo, contenido: inputContenido };
  let estadoAnterior = { abierto: false, idEnEdicion: null };

  function mostrarErrores(errores = {}) {
    Object.entries(campos).forEach(([nombre, input]) => {
      const mensaje = errores[nombre] ?? '';
      const error = document.getElementById(input.getAttribute('aria-describedby'));
      input.classList.toggle('campo__input--error', mensaje !== '');
      input.setAttribute('aria-invalid', String(mensaje !== ''));
      error.textContent = mensaje;
      error.hidden = mensaje === '';
    });
    const primerInvalido = Object.keys(errores).map((nombre) => campos[nombre]).find(Boolean);
    primerInvalido?.focus();
  }

  function abrir({ idEnEdicion }, filtros) {
    const nota = idEnEdicion ? store.obtenerNota(idEnEdicion) : null;
    inputTitulo.value = nota?.titulo ?? '';
    inputContenido.value = nota?.contenido ?? '';
    selectCategoria.value = nota?.categoria ?? (filtros.categoria === 'todas' ? 'trabajo' : filtros.categoria);
    editorTitulo.textContent = nota ? 'Editar nota' : 'Nueva nota';
    botonGuardar.textContent = nota ? 'Actualizar' : 'Guardar';
    mostrarErrores();
    editor.hidden = false;
    editor.scrollIntoView({ behavior: 'smooth', block: 'start' });
    inputTitulo.focus({ preventScroll: true });
  }

  function cerrar() {
    editor.hidden = true;
    form.reset();
    mostrarErrores();
    botonNueva.focus();
  }

  function sincronizar({ editor: estadoEditor, filtros }) {
    const cambio = estadoEditor.abierto !== estadoAnterior.abierto || estadoEditor.idEnEdicion !== estadoAnterior.idEnEdicion;
    if (cambio && estadoEditor.abierto) abrir(estadoEditor, filtros);
    if (cambio && !estadoEditor.abierto) cerrar();
    estadoAnterior = estadoEditor;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const datos = {
      titulo: inputTitulo.value,
      contenido: inputContenido.value,
      categoria: selectCategoria.value,
    };
    const { idEnEdicion } = store.state.editor;
    const { ok, errores } = idEnEdicion ? store.editarNota(idEnEdicion, datos) : store.agregarNota(datos);
    if (!ok) mostrarErrores(errores);
  });

  botonNueva.addEventListener('click', () => store.abrirEditor());
  botonCancelar.addEventListener('click', () => store.cerrarEditor());
  botonCerrar.addEventListener('click', () => store.cerrarEditor());

  store.on('change', sincronizar);
}
