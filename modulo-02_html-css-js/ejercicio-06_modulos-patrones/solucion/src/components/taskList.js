import { store } from '../store/store.js';
import { filtrarNotas, ordenarPorModificacion, truncar, formatearFechaRelativa } from '../utils/helpers.js';

const LARGO_RESUMEN = 100;
const NOMBRES_CATEGORIA = { trabajo: 'Trabajo', personal: 'Personal', estudio: 'Estudio', ideas: 'Ideas' };

function crearElemento(etiqueta, clase, texto) {
  const elemento = document.createElement(etiqueta);
  if (clase) elemento.className = clase;
  if (texto !== undefined) elemento.textContent = texto;
  return elemento;
}

function crearBoton(texto, accion, clase, etiqueta) {
  const boton = crearElemento('button', clase, texto);
  boton.type = 'button';
  boton.dataset.accion = accion;
  boton.setAttribute('aria-label', etiqueta);
  return boton;
}

function crearTarjeta({ id, titulo, contenido, categoria, creada, modificada }) {
  const tarjeta = crearElemento('article', `nota nota--${categoria}`);
  tarjeta.dataset.id = id;

  const fecha = crearElemento('p', 'nota__fecha');
  const time = crearElemento('time', '', formatearFechaRelativa(modificada));
  time.dateTime = modificada;
  time.title = new Date(modificada).toLocaleString('es-AR');
  fecha.append(creada === modificada ? 'Creada ' : 'Editada ', time);

  const acciones = crearElemento('div', 'nota__acciones');
  acciones.append(
    crearBoton('Ver más', 'ver', 'boton-chico', `Ver la nota ${titulo}`),
    crearBoton('Editar', 'editar', 'boton-chico', `Editar la nota ${titulo}`),
    crearBoton('Eliminar', 'eliminar', 'boton-chico boton-chico--peligro', `Eliminar la nota ${titulo}`)
  );

  tarjeta.append(
    crearElemento('p', 'nota__categoria', NOMBRES_CATEGORIA[categoria] ?? categoria),
    crearElemento('h3', 'nota__titulo', titulo),
    crearElemento('p', 'nota__contenido', truncar(contenido, LARGO_RESUMEN)),
    fecha,
    acciones
  );
  return tarjeta;
}

export function initTaskList({ grilla, vacio, modalVer, modalConfirmar }) {
  let idAEliminar = null;

  function renderizar({ notas, filtros }) {
    const visibles = ordenarPorModificacion(filtrarNotas(notas, filtros));
    grilla.replaceChildren(...visibles.map(crearTarjeta));

    vacio.textContent = notas.length === 0
      ? 'No hay notas todavía. ¡Creá tu primera nota!'
      : 'Ninguna nota coincide con la búsqueda o el filtro.';
    vacio.hidden = visibles.length > 0;
  }

  function verNota({ titulo, contenido, categoria, creada, modificada }) {
    const etiqueta = modalVer.querySelector('#modal-ver-categoria');
    etiqueta.textContent = NOMBRES_CATEGORIA[categoria] ?? categoria;
    etiqueta.className = `modal__categoria modal__categoria--${categoria}`;
    modalVer.querySelector('#modal-ver-titulo').textContent = titulo;
    modalVer.querySelector('#modal-ver-fecha').textContent =
      `Creada ${formatearFechaRelativa(creada)} · Modificada ${formatearFechaRelativa(modificada)}`;
    modalVer.querySelector('#modal-ver-contenido').textContent = contenido;
    modalVer.showModal();
  }

  function pedirConfirmacion({ id, titulo }) {
    idAEliminar = id;
    modalConfirmar.querySelector('#modal-confirmar-texto').textContent =
      `Se va a eliminar "${titulo}". Esta acción no se puede deshacer.`;
    modalConfirmar.returnValue = '';
    modalConfirmar.showModal();
  }

  function eliminarConAnimacion(id) {
    const tarjeta = grilla.querySelector(`[data-id="${CSS.escape(id)}"]`);
    if (!tarjeta) {
      store.eliminarNota(id);
      return;
    }
    tarjeta.classList.add('nota--saliendo');
    tarjeta.addEventListener('animationend', () => {
      if (!store.eliminarNota(id)) tarjeta.classList.remove('nota--saliendo');
    }, { once: true });
  }

  grilla.addEventListener('click', (e) => {
    const boton = e.target.closest('[data-accion]');
    const id = boton?.closest('.nota')?.dataset.id;
    const nota = id ? store.obtenerNota(id) : null;
    if (!nota) return;

    const acciones = {
      ver: () => verNota(nota),
      editar: () => store.abrirEditor(nota.id),
      eliminar: () => pedirConfirmacion(nota),
    };
    acciones[boton.dataset.accion]?.();
  });

  modalConfirmar.addEventListener('close', () => {
    if (modalConfirmar.returnValue === 'eliminar' && idAEliminar) eliminarConAnimacion(idAEliminar);
    idAEliminar = null;
  });

  setInterval(() => {
    grilla.querySelectorAll('time').forEach((time) => {
      time.textContent = formatearFechaRelativa(time.dateTime);
    });
  }, 60 * 1000);

  store.on('change', renderizar);
  renderizar(store.state);
}
