import { store } from './src/store/store.js';
import { initTaskList } from './src/components/taskList.js';
import { initTaskForm } from './src/components/taskForm.js';
import { initFilters } from './src/components/filters.js';
import { initNotice } from './src/components/notice.js';

const $ = (selector) => document.querySelector(selector);

initNotice({ aviso: $('#aviso') });

initFilters({
  inputBusqueda: $('#busqueda'),
  contenedorFiltros: $('.filtros'),
});

initTaskForm({
  botonNueva: $('#nueva-nota'),
  editor: $('#editor'),
  editorTitulo: $('#editor-titulo'),
  form: $('#form-nota'),
  botonGuardar: $('#guardar-nota'),
  botonCancelar: $('#cancelar-nota'),
  botonCerrar: $('#cerrar-editor'),
});

initTaskList({
  grilla: $('#grilla'),
  vacio: $('#vacio'),
  modalVer: $('#modal-ver'),
  modalConfirmar: $('#modal-confirmar'),
});

store.inicializar();
