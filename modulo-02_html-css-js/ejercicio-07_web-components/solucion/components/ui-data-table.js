const plantilla = document.createElement('template');
plantilla.innerHTML = `
  <style>
    :host {
      display: block;
      overflow-x: auto;
      font-family: inherit;
      color: #0f172a;
      background-color: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
    }

    table {
      width: 100%;
      border-collapse: collapse;
    }

    th,
    td {
      padding: 0.7rem 1rem;
      text-align: left;
      border-bottom: 1px solid #e2e8f0;
    }

    th {
      font-size: 0.85rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.03em;
      color: #475569;
      background-color: #f8fafc;
    }

    tbody tr:last-child td {
      border-bottom: none;
    }

    tbody tr:hover {
      background-color: #f1f5f9;
    }

    .orden {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0;
      font: inherit;
      color: inherit;
      text-transform: inherit;
      letter-spacing: inherit;
      background: none;
      border: none;
      cursor: pointer;
    }

    .orden:hover {
      color: #4f46e5;
    }

    .orden:focus-visible {
      outline: 3px solid #f59e0b;
      outline-offset: 2px;
    }

    .flecha {
      font-size: 0.8em;
      opacity: 0.35;
    }

    th[aria-sort="ascending"] .flecha,
    th[aria-sort="descending"] .flecha {
      opacity: 1;
    }

    .vacio {
      padding: 2rem 1rem;
      text-align: center;
      color: #64748b;
    }

    .vacio[hidden],
    table[hidden] {
      display: none;
    }
  </style>
  <table part="table">
    <thead><tr></tr></thead>
    <tbody></tbody>
  </table>
  <div class="vacio" part="empty" hidden><slot name="empty">No hay datos para mostrar.</slot></div>
`;

/**
 * @element ui-data-table
 * @description Tabla de datos semántica dentro de Shadow DOM con soporte para ordenamiento por columnas.
 * @attr {string} columns - Cadena en formato JSON que define las claves, encabezados y configuración de cada columna.
 * @attr {boolean} sortable - Habilita el ordenamiento ascendente o descendente al hacer clic en los encabezados de columna.
 * @slot empty - Proyecta un mensaje o vista alternativa cuando la tabla no tiene filas de datos para mostrar.
 * @fires {CustomEvent} ui-table-sort - Se dispara al ordenar una columna, enviando { column, direction } en el detalle del evento.
 * TP-CHECK: 2.7 | CARRASCO-MARTIN
 */
class UIDataTable extends HTMLElement {
  static get observedAttributes() {
    return ['columns', 'sortable'];
  }

  #columnas = [];
  #datos = [];
  #orden = { columna: null, direccion: null };
  #tabla;
  #filaCabecera;
  #cuerpo;
  #vacio;

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.appendChild(plantilla.content.cloneNode(true));
    this.#tabla = this.shadowRoot.querySelector('table');
    this.#filaCabecera = this.shadowRoot.querySelector('thead tr');
    this.#cuerpo = this.shadowRoot.querySelector('tbody');
    this.#vacio = this.shadowRoot.querySelector('.vacio');

    this.#filaCabecera.addEventListener('click', (e) => {
      const boton = e.target.closest('.orden');
      if (boton) this.ordenarPor(boton.dataset.key);
    });
  }

  connectedCallback() {
    this.#renderizar();
  }

  attributeChangedCallback(nombre) {
    if (nombre === 'columns') this.#columnas = this.#leerColumnas();
    if (nombre === 'sortable' && !this.sortable) this.#orden = { columna: null, direccion: null };
    this.#renderizar();
  }

  get sortable() {
    return this.hasAttribute('sortable');
  }

  get data() {
    return this.#datos.map((fila) => ({ ...fila }));
  }

  setData(datos) {
    this.#datos = Array.isArray(datos) ? datos.map((fila) => ({ ...fila })) : [];
    this.#renderizar();
  }

  ordenarPor(columna, direccion) {
    if (!this.sortable || !this.#columnas.some(({ key }) => key === columna)) return;
    const siguiente = direccion ?? (this.#orden.columna === columna && this.#orden.direccion === 'asc' ? 'desc' : 'asc');
    this.#orden = { columna, direccion: siguiente };
    this.#renderizar();
    this.dispatchEvent(new CustomEvent('ui-table-sort', {
      bubbles: true,
      composed: true,
      detail: { column: columna, direction: siguiente },
    }));
  }

  #leerColumnas() {
    try {
      const columnas = JSON.parse(this.getAttribute('columns') ?? '[]');
      return Array.isArray(columnas) ? columnas.filter((c) => c && typeof c.key === 'string') : [];
    } catch (error) {
      return [];
    }
  }

  #datosOrdenados() {
    const { columna, direccion } = this.#orden;
    if (!columna) return this.#datos;
    const factor = direccion === 'asc' ? 1 : -1;
    const comparador = new Intl.Collator('es', { numeric: true, sensitivity: 'base' });
    return [...this.#datos].sort((a, b) => {
      const valorA = a[columna] ?? '';
      const valorB = b[columna] ?? '';
      if (typeof valorA === 'number' && typeof valorB === 'number') return (valorA - valorB) * factor;
      return comparador.compare(String(valorA), String(valorB)) * factor;
    });
  }

  #renderizarCabecera() {
    const celdas = this.#columnas.map(({ key, label }) => {
      const th = document.createElement('th');
      th.scope = 'col';
      const texto = label ?? key;
      if (!this.sortable) {
        th.textContent = texto;
        return th;
      }

      const activa = this.#orden.columna === key;
      const direccion = activa ? this.#orden.direccion : null;
      th.setAttribute('aria-sort', direccion === 'asc' ? 'ascending' : direccion === 'desc' ? 'descending' : 'none');

      const boton = document.createElement('button');
      boton.type = 'button';
      boton.className = 'orden';
      boton.dataset.key = key;
      const flecha = document.createElement('span');
      flecha.className = 'flecha';
      flecha.setAttribute('aria-hidden', 'true');
      flecha.textContent = direccion === 'desc' ? '▼' : '▲';
      boton.append(texto, flecha);
      th.appendChild(boton);
      return th;
    });
    this.#filaCabecera.replaceChildren(...celdas);
  }

  #renderizar() {
    this.#renderizarCabecera();
    const hayDatos = this.#datos.length > 0;
    this.#tabla.querySelector('tbody').hidden = !hayDatos;
    this.#vacio.hidden = hayDatos;

    const filas = this.#datosOrdenados().map((fila) => {
      const tr = document.createElement('tr');
      this.#columnas.forEach(({ key }) => {
        const td = document.createElement('td');
        td.textContent = fila[key] ?? '';
        tr.appendChild(td);
      });
      return tr;
    });
    this.#cuerpo.replaceChildren(...filas);
  }
}

if (!customElements.get('ui-data-table')) {
  customElements.define('ui-data-table', UIDataTable);
}

export { UIDataTable };
