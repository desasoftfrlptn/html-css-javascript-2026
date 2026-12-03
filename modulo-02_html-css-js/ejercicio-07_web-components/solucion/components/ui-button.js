const plantilla = document.createElement('template');
plantilla.innerHTML = `
  <style>
    :host {
      --ui-button-primario: #4f46e5;
      --ui-button-primario-hover: #3730a3;
      --ui-button-secundario: #e0e7ff;
      --ui-button-peligro: #dc2626;
      --ui-button-peligro-hover: #991b1b;
      display: inline-block;
    }

    :host([hidden]) {
      display: none;
    }

    button {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5em;
      width: 100%;
      padding: 0.6em 1.2em;
      font: inherit;
      font-size: 1rem;
      font-weight: 600;
      line-height: 1.2;
      color: #ffffff;
      background-color: var(--ui-button-primario);
      border: 2px solid transparent;
      border-radius: 8px;
      cursor: pointer;
      transition: background-color 150ms ease, color 150ms ease, transform 150ms ease;
    }

    button:hover:not(:disabled) {
      background-color: var(--ui-button-primario-hover);
    }

    button:active:not(:disabled) {
      transform: scale(0.97);
    }

    button:focus-visible {
      outline: 3px solid #f59e0b;
      outline-offset: 2px;
    }

    :host([variant="secondary"]) button {
      color: var(--ui-button-primario-hover);
      background-color: var(--ui-button-secundario);
    }

    :host([variant="secondary"]) button:hover:not(:disabled) {
      color: #ffffff;
    }

    :host([variant="danger"]) button {
      background-color: var(--ui-button-peligro);
    }

    :host([variant="danger"]) button:hover:not(:disabled) {
      background-color: var(--ui-button-peligro-hover);
    }

    :host([variant="ghost"]) button {
      color: var(--ui-button-primario);
      background-color: transparent;
      border-color: currentColor;
    }

    :host([variant="ghost"]) button:hover:not(:disabled) {
      color: #ffffff;
      background-color: var(--ui-button-primario);
      border-color: var(--ui-button-primario);
    }

    :host([size="sm"]) button {
      padding: 0.35em 0.8em;
      font-size: 0.85rem;
    }

    :host([size="lg"]) button {
      padding: 0.8em 1.6em;
      font-size: 1.15rem;
    }

    button:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }

    :host([loading]) button {
      cursor: progress;
    }

    .spinner {
      display: none;
      width: 1.1em;
      height: 1.1em;
      animation: girar 800ms linear infinite;
    }

    :host([loading]) .spinner {
      display: block;
    }

    :host([loading]) .texto {
      visibility: hidden;
      width: 0;
      overflow: hidden;
    }

    @keyframes girar {
      to {
        transform: rotate(360deg);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      button {
        transition: none;
      }

      .spinner {
        animation-duration: 1500ms;
      }
    }
  </style>
  <button type="button" part="button">
    <svg class="spinner" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="3" stroke-opacity="0.3"></circle>
      <path d="M21 12a9 9 0 0 0-9-9" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"></path>
    </svg>
    <span class="texto"><slot></slot></span>
  </button>
`;

/**
 * @element ui-button
 * @description Botón encapsulado y accesible con soporte para variantes visuales, tamaños y estado de carga.
 * @attr {string} variant - Define el estilo visual del botón ("primary", "secondary", "danger" o "ghost").
 * @attr {string} size - Establece el tamaño y espaciado interno del botón ("sm", "md" o "lg").
 * @attr {boolean} disabled - Deshabilita la interacción del usuario y bloquea el disparo de eventos de clic.
 * @attr {boolean} loading - Muestra un spinner SVG animado y bloquea temporalmente los clics mientras dura una acción.
 * @fires {CustomEvent} ui-button-click - Se dispara sobre document cuando el usuario hace clic y el botón no está en estado disabled ni loading.
 * TP-CHECK: 2.7 | CARRASCO-MARTIN
 */
class UIButton extends HTMLElement {
  static VARIANTES = ['primary', 'secondary', 'danger', 'ghost'];
  static TAMANIOS = ['sm', 'md', 'lg'];

  static get observedAttributes() {
    return ['variant', 'size', 'disabled', 'loading'];
  }

  #boton;

  constructor() {
    super();
    this.attachShadow({ mode: 'open', delegatesFocus: true });
    this.shadowRoot.appendChild(plantilla.content.cloneNode(true));
    this.#boton = this.shadowRoot.querySelector('button');
    this.#boton.addEventListener('click', (e) => this.#alHacerClick(e));
  }

  connectedCallback() {
    if (!UIButton.VARIANTES.includes(this.getAttribute('variant'))) this.setAttribute('variant', 'primary');
    if (!UIButton.TAMANIOS.includes(this.getAttribute('size'))) this.setAttribute('size', 'md');
    this.#actualizarEstado();
  }

  attributeChangedCallback() {
    this.#actualizarEstado();
  }

  get disabled() {
    return this.hasAttribute('disabled');
  }

  set disabled(valor) {
    this.toggleAttribute('disabled', Boolean(valor));
  }

  get loading() {
    return this.hasAttribute('loading');
  }

  set loading(valor) {
    this.toggleAttribute('loading', Boolean(valor));
  }

  #actualizarEstado() {
    const bloqueado = this.disabled || this.loading;
    this.#boton.disabled = bloqueado;
    this.#boton.setAttribute('aria-busy', String(this.loading));
    if (this.loading) {
      this.#boton.setAttribute('aria-label', `${this.textContent.trim()} (cargando)`);
    } else {
      this.#boton.removeAttribute('aria-label');
    }
  }

  #alHacerClick(evento) {
    if (this.disabled || this.loading) {
      evento.preventDefault();
      evento.stopImmediatePropagation();
      return;
    }
    document.dispatchEvent(new CustomEvent('ui-button-click', {
      detail: {
        boton: this,
        variant: this.getAttribute('variant'),
        texto: this.textContent.trim(),
      },
    }));
  }
}

if (!customElements.get('ui-button')) {
  customElements.define('ui-button', UIButton);
}

export { UIButton };
