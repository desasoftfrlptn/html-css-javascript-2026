import { store } from '../store/store.js';
import { contarPorCategoria } from '../utils/helpers.js';

export function initFilters({ inputBusqueda, contenedorFiltros }) {
  const pills = [...contenedorFiltros.querySelectorAll('.pill')];
  const etiquetasOriginales = new Map(pills.map((pill) => [pill, pill.textContent]));

  function renderizar({ notas, filtros: { categoria } }) {
    const conteo = contarPorCategoria(notas);
    pills.forEach((pill) => {
      const { categoria: valor } = pill.dataset;
      const cantidad = valor === 'todas' ? notas.length : conteo[valor] ?? 0;
      pill.textContent = `${etiquetasOriginales.get(pill)} (${cantidad})`;
      pill.classList.toggle('activo', valor === categoria);
      pill.setAttribute('aria-pressed', String(valor === categoria));
    });
  }

  inputBusqueda.addEventListener('input', () => store.setFiltros({ busqueda: inputBusqueda.value }));

  contenedorFiltros.addEventListener('click', (e) => {
    const pill = e.target.closest('.pill');
    if (pill) store.setFiltros({ categoria: pill.dataset.categoria });
  });

  store.on('change', renderizar);
  renderizar(store.state);
}
