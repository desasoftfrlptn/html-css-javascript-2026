const plantilla = document.createElement('template');
plantilla.innerHTML = `
  <style>
    :host {
      position: fixed;
      inset: 0;
      z-index: 1000;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 1rem;
      font-family: inherit;
    }

    :host([open]) {
      display: flex;
    }

    .overlay {
      position: absolute;
      inset: 0;
      background-color: rgba(15, 23, 42, 0.6);
      animation: aparecer 200ms ease-out;
    }

    .modal {
      position: relative;
      display: flex;
      flex-direction: column;
      width: 100%;
      max-width: 520px;
      max-height: calc(100vh - 2rem);
      color: #0f172a;
      background-color: #ffffff;
      border-radius: 14px;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.3);
      animation: entrar 250ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    :host([size="sm"]) .modal {
      max-width: 360px;
    }

    :host([size="lg"]) .modal {
      max-width: 800px;
    }

    .cabecera {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      padding: 1.25rem 1.5rem 0.75rem;
    }

    .titulo {
      margin: 0;
      font-size: 1.25rem;
    }

    .cerrar {
      flex-shrink: 0;
      width: 2.25rem;
      height: 2.25rem;
      font: inherit;
      font-size: 1rem;
      color: #475569;
      background: transparent;
      border: 1px solid #cbd5e1;
      border-radius: 50%;
      cursor: pointer;
    }

    .cerrar:hover {
      color: #0f172a;
      background-color: #f1f5f9;
    }

    .cerrar:focus-visible {
      outline: 3px solid #f59e0b;
      outline-offset: 2px;
    }

    :host([closeable="false"]) .cerrar {
      display: none;
    }

    .cuerpo {
      padding: 0.5rem 1.5rem 1.25rem;
      overflow-y: auto;
      line-height: 1.5;
    }

    .pie {
      display: flex;
      justify-content: flex-end;
      gap: 0.75rem;
      padding: 1rem 1.5rem;
      border-top: 1px solid #e2e8f0;
    }

    .pie:not(.con-contenido) {
      display: none;
    }

    ::slotted([slot="footer"]) {
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-end;
      gap: 0.75rem;
    }

    @keyframes aparecer {
      from {
        opacity: 0;
      }
    }

    @keyframes entrar {
      from {
        opacity: 0;
        transform: translateY(16px) scale(0.98);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .overlay,
      .modal {
        animation: none;
      }
    }
  </style>
  <div class="overlay" part="overlay"></div>
  <div class="modal" part="modal" role="dialog" aria-modal="true" aria-labelledby="titulo">
    <header class="cabecera">
      <h2 class="titulo" id="titulo"></h2>
      <button class="cerrar" type="button" aria-label="Cerrar">✕</button>
    </header>
    <div class="cuerpo"><slot></slot></div>
    <footer class="pie"><slot name="footer"></slot></footer>
  </div>
`;

const SELECTOR_ENFOCABLES = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

/**
 * @element ui-modal
 * @description Ventana modal accesible con fondo superpuesto, atrapado de foco y gestión de cierre.
 * @attr {boolean} open - Controla la visibilidad del modal en pantalla y activa el atrapado de foco al abrirse.
 * @attr {string} title - Define el texto del encabezado principal mostrado en la parte superior del modal.
 * @attr {string} size - Ajusta el ancho máximo del cuadro de diálogo ("sm", "md" o "lg").
 * @attr {boolean} closeable - Si es "false", impide cerrar el modal presionando Escape o haciendo clic en el overlay.
 * @slot - Proyecta el contenido principal del cuerpo del modal.
 * @slot footer - Proyecta los botones o acciones ubicadas en el pie del modal.
 * @fires {CustomEvent} ui-modal-close - Se dispara al cerrarse el modal, indicando en su detalle el motivo del cierre (botón, tecla Escape u overlay).
 * TP-CHECK: 2.7 | CARRASCO-MARTIN
 */
class UIModal extends HTMLElement {
  static get observedAttributes() {
    return ['open', 'title', 'closeable'];
  }

  #titulo;
  #botonCerrar;
  #pie;
  #focoPrevio = null;
  #alPresionarTecla = (e) => this.#manejarTeclado(e);

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.appendChild(plantilla.content.cloneNode(true));
    this.#titulo = this.shadowRoot.querySelector('.titulo');
    this.#botonCerrar = this.shadowRoot.querySelector('.cerrar');
    this.#pie = this.shadowRoot.querySelector('.pie');

    this.#botonCerrar.addEventListener('click', () => this.close('boton'));
    this.shadowRoot.querySelector('.overlay').addEventListener('click', () => {
      if (this.closeable) this.close('overlay');
    });
    this.shadowRoot.querySelector('slot[name="footer"]').addEventListener('slotchange', (e) => {
      this.#pie.classList.toggle('con-contenido', e.target.assignedElements().length > 0);
    });
  }

  connectedCallback() {
    this.#titulo.textContent = this.getAttribute('title') ?? '';
    if (this.open) this.#alAbrir();
  }

  disconnectedCallback() {
    document.removeEventListener('keydown', this.#alPresionarTecla);
  }

  attributeChangedCallback(nombre, anterior, nuevo) {
    if (nombre === 'title') this.#titulo.textContent = nuevo ?? '';
    if (nombre === 'open' && this.isConnected) {
      if (nuevo !== null && anterior === null) this.#alAbrir();
      if (nuevo === null && anterior !== null) this.#alCerrar();
    }
  }

  get open() {
    return this.hasAttribute('open');
  }

  set open(valor) {
    this.toggleAttribute('open', Boolean(valor));
  }

  get closeable() {
    return this.getAttribute('closeable') !== 'false';
  }

  show() {
    this.open = true;
  }

  close(motivo = 'programatico') {
    if (!this.open) return;
    this.open = false;
    this.dispatchEvent(new CustomEvent('ui-modal-close', {
      bubbles: true,
      composed: true,
      detail: { motivo },
    }));
  }

  #alAbrir() {
    this.#focoPrevio = document.activeElement;
    document.addEventListener('keydown', this.#alPresionarTecla);
    requestAnimationFrame(() => {
      const [primero] = this.#elementosEnfocables();
      primero?.focus();
    });
  }

  #alCerrar() {
    document.removeEventListener('keydown', this.#alPresionarTecla);
    if (this.#focoPrevio && typeof this.#focoPrevio.focus === 'function') this.#focoPrevio.focus();
    this.#focoPrevio = null;
  }

  #elementosEnfocables() {
    const propios = this.closeable ? [this.#botonCerrar] : [];
    const delContenido = [...this.querySelectorAll('*')].filter((el) => {
      if (el.closest('[hidden], [inert]')) return false;
      const delegaFoco = el.shadowRoot?.delegatesFocus && !el.hasAttribute('disabled');
      return delegaFoco || (el.matches(SELECTOR_ENFOCABLES) && !el.closest('[disabled]'));
    });
    return [...propios, ...delContenido].filter((el) => el.getClientRects().length > 0);
  }

  #indiceActual(enfocables) {
    if (this.shadowRoot.activeElement === this.#botonCerrar) return enfocables.indexOf(this.#botonCerrar);
    const activo = document.activeElement;
    return enfocables.findIndex((el) => el === activo || el.contains(activo));
  }

  #manejarTeclado(evento) {
    if (!this.open) return;

    if (evento.key === 'Escape' && this.closeable) {
      evento.preventDefault();
      this.close('escape');
      return;
    }

    if (evento.key !== 'Tab') return;
    const enfocables = this.#elementosEnfocables();
    evento.preventDefault();
    if (enfocables.length === 0) return;

    const actual = this.#indiceActual(enfocables);
    const paso = evento.shiftKey ? -1 : 1;
    const siguiente = actual === -1
      ? (evento.shiftKey ? enfocables.length - 1 : 0)
      : (actual + paso + enfocables.length) % enfocables.length;
    enfocables[siguiente].focus();
  }
}

if (!customElements.get('ui-modal')) {
  customElements.define('ui-modal', UIModal);
}

export { UIModal };
