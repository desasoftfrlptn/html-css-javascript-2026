import { EventEmitter } from '../core/EventEmitter.js';
import { cargarNotas, guardarNotas, escucharCambiosExternos } from '../services/storageService.js';
import { validarNota } from '../utils/validators.js';

// TP-CHECK: 2.6 | CARRASCO-MARTIN
// El patrón Observer resuelve el problema de: el acoplamiento entre componentes; en lugar de que taskForm o taskList se conozcan y se llamen entre sí, todos se suscriben al Store, que notifica los cambios con emit('change')
// El patrón Singleton garantiza: que exista una única instancia compartida del Store en toda la aplicación (única fuente de verdad); si cada componente creara la suya, tendrían estados aislados y desincronizados

const ESTADO_INICIAL = Object.freeze({
  notas: [],
  filtros: { categoria: 'todas', busqueda: '' },
  editor: { abierto: false, idEnEdicion: null },
  error: '',
});

function generarId() {
  return crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

class Store {
  static #instancia = null;
  #state = ESTADO_INICIAL;
  #emisor = new EventEmitter();

  constructor() {
    if (Store.#instancia) return Store.#instancia;
    Store.#instancia = this;
  }

  get state() {
    const { notas, filtros, editor } = this.#state;
    return {
      ...this.#state,
      notas: notas.map((nota) => ({ ...nota })),
      filtros: { ...filtros },
      editor: { ...editor },
    };
  }

  on(evento, callback) {
    return this.#emisor.on(evento, callback);
  }

  off(evento, callback) {
    this.#emisor.off(evento, callback);
  }

  #actualizar(cambios) {
    this.#state = { ...this.#state, ...cambios };
    this.#emisor.emit('change', this.state);
  }

  #persistir(notas, cambiosExtra = {}) {
    const resultado = guardarNotas(notas);
    if (!resultado.ok) {
      this.#actualizar({ error: resultado.error });
      return false;
    }
    this.#actualizar({ notas, error: '', ...cambiosExtra });
    return true;
  }

  inicializar() {
    const { notas, error } = cargarNotas();
    this.#actualizar({ notas, error: error ?? '' });
    escucharCambiosExternos(({ notas: externas }) => this.#actualizar({ notas: externas }));
  }

  agregarNota(datos) {
    const { valida, errores } = validarNota(datos);
    if (!valida) return { ok: false, errores };

    const ahora = new Date().toISOString();
    const nueva = {
      id: generarId(),
      titulo: datos.titulo.trim(),
      contenido: datos.contenido.trim(),
      categoria: datos.categoria,
      creada: ahora,
      modificada: ahora,
    };
    const ok = this.#persistir([...this.#state.notas, nueva], { editor: { abierto: false, idEnEdicion: null } });
    return { ok, errores: {} };
  }

  editarNota(id, datos) {
    const { valida, errores } = validarNota(datos);
    if (!valida) return { ok: false, errores };

    const ahora = new Date().toISOString();
    const notas = this.#state.notas.map((nota) => (nota.id === id
      ? { ...nota, titulo: datos.titulo.trim(), contenido: datos.contenido.trim(), categoria: datos.categoria, modificada: ahora }
      : nota));
    const ok = this.#persistir(notas, { editor: { abierto: false, idEnEdicion: null } });
    return { ok, errores: {} };
  }

  eliminarNota(id) {
    const notas = this.#state.notas.filter((nota) => nota.id !== id);
    const { idEnEdicion } = this.#state.editor;
    const editor = idEnEdicion === id ? { abierto: false, idEnEdicion: null } : this.#state.editor;
    return this.#persistir(notas, { editor });
  }

  obtenerNota(id) {
    const nota = this.#state.notas.find((n) => n.id === id);
    return nota ? { ...nota } : null;
  }

  abrirEditor(idEnEdicion = null) {
    this.#actualizar({ editor: { abierto: true, idEnEdicion } });
  }

  cerrarEditor() {
    this.#actualizar({ editor: { abierto: false, idEnEdicion: null } });
  }

  setFiltros(cambios) {
    this.#actualizar({ filtros: { ...this.#state.filtros, ...cambios } });
  }

  limpiarError() {
    this.#actualizar({ error: '' });
  }
}

export const store = new Store();
