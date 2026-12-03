const plantilla = document.createElement('template');
plantilla.innerHTML = `
  <style>
    :host {
      position: fixed;
      z-index: 2000;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      width: min(360px, calc(100vw - 2rem));
      font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
      pointer-events: none;
    }

    :host([position="top-right"]) { top: 1rem; right: 1rem; }
    :host([position="top-left"]) { top: 1rem; left: 1rem; }
    :host([position="bottom-right"]) { bottom: 1rem; right: 1rem; flex-direction: column-reverse; }
    :host([position="bottom-left"]) { bottom: 1rem; left: 1rem; flex-direction: column-reverse; }

    .toast {
      --toast-color: #2563eb;
      position: relative;
      display: flex;
      align-items: flex-start;
      gap: 0.75rem;
      padding: 0.9rem 1rem 1.1rem;
      overflow: hidden;
      color: #0f172a;
      background-color: #ffffff;
      border-left: 5px solid var(--toast-color);
      border-radius: 10px;
      box-shadow: 0 10px 30px rgba(15, 23, 42, 0.2);
      pointer-events: auto;
      animation: entrar 300ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    .toast--success { --toast-color: #16a34a; }
    .toast--error { --toast-color: #dc2626; }
    .toast--warning { --toast-color: #d97706; }
    .toast--info { --toast-color: #2563eb; }

    .toast--saliendo {
      animation: salir 250ms ease-in forwards;
    }

    .icono {
      flex-shrink: 0;
      display: grid;
      place-items: center;
      width: 1.5rem;
      height: 1.5rem;
      font-size: 0.85rem;
      font-weight: 700;
      color: #ffffff;
      background-color: var(--toast-color);
      border-radius: 50%;
    }

    .mensaje {
      flex: 1;
      margin: 0;
      line-height: 1.4;
    }

    .cerrar {
      flex-shrink: 0;
      width: 1.75rem;
      height: 1.75rem;
      font: inherit;
      color: #475569;
      background: transparent;
      border: none;
      border-radius: 50%;
      cursor: pointer;
    }

    .cerrar:hover {
      background-color: #f1f5f9;
    }

    .cerrar:focus-visible {
      outline: 3px solid #f59e0b;
      outline-offset: 1px;
    }

    .progreso {
      position: absolute;
      left: 0;
      bottom: 0;
      width: 100%;
      height: 4px;
      background-color: var(--toast-color);
      transform-origin: left;
      animation: progreso linear forwards;
    }

    .toast:hover .progreso,
    .toast:focus-within .progreso {
      animation-play-state: paused;
    }

    @keyframes entrar {
      from {
        opacity: 0;
        transform: translateX(30px);
      }
    }

    @keyframes salir {
      to {
        opacity: 0;
        transform: translateX(30px) scale(0.95);
      }
    }

    @keyframes progreso {
      from {
        transform: scaleX(1);
      }
      to {
        transform: scaleX(0);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .toast,
      .toast--saliendo {
        animation-duration: 1ms;
      }
    }
  </style>
`;

const ICONOS = { success: '✓', error: '✕', warning: '!', info: 'i' };
const POSICIONES = ['top-right', 'top-left', 'bottom-right', 'bottom-left'];

/**
 * @element ui-toast
 * @description Sistema de notificaciones flotantes apilables invocadas mediante la API estática UIToast.show().
 * @attr {string} position - Determina la esquina de la pantalla donde se apilan las notificaciones (por ejemplo, "top-right" o "bottom-right").
 * @fires {CustomEvent} ui-toast-close - Se dispara cuando la notificación termina de cerrarse, ya sea por agotarse su duración o al pulsar el botón ✕.
 * TP-CHECK: 2.7 | CARRASCO-MARTIN
 */
class UIToast extends HTMLElement {
  static posicionPorDefecto = 'top-right';

  static show({ message = '', type = 'info', duration = 3000, position = UIToast.posicionPorDefecto } = {}) {
    const posicion = POSICIONES.includes(position) ? position : 'top-right';
    let contenedor = document.querySelector(`ui-toast[position="${posicion}"]`);
    if (!contenedor) {
      contenedor = document.createElement('ui-toast');
      contenedor.setAttribute('position', posicion);
      document.body.appendChild(contenedor);
    }
    return contenedor.agregar({ message, type, duration });
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.appendChild(plantilla.content.cloneNode(true));
  }

  connectedCallback() {
    if (!POSICIONES.includes(this.getAttribute('position'))) this.setAttribute('position', UIToast.posicionPorDefecto);
    this.setAttribute('role', 'region');
    this.setAttribute('aria-label', 'Notificaciones');
  }

  agregar({ message, type, duration }) {
    const tipo = ICONOS[type] ? type : 'info';
    const toast = document.createElement('div');
    toast.className = `toast toast--${tipo}`;
    toast.setAttribute('role', tipo === 'error' ? 'alert' : 'status');

    const icono = document.createElement('span');
    icono.className = 'icono';
    icono.setAttribute('aria-hidden', 'true');
    icono.textContent = ICONOS[tipo];

    const mensaje = document.createElement('p');
    mensaje.className = 'mensaje';
    mensaje.textContent = message;

    const cerrar = document.createElement('button');
    cerrar.className = 'cerrar';
    cerrar.type = 'button';
    cerrar.setAttribute('aria-label', 'Cerrar notificación');
    cerrar.textContent = '✕';
    cerrar.addEventListener('click', () => this.#quitar(toast, 'manual'));

    toast.append(icono, mensaje, cerrar);

    if (duration > 0) {
      const progreso = document.createElement('div');
      progreso.className = 'progreso';
      progreso.style.animationDuration = `${duration}ms`;
      progreso.addEventListener('animationend', () => this.#quitar(toast, 'tiempo'));
      toast.appendChild(progreso);
    }

    this.shadowRoot.appendChild(toast);
    return { cerrar: () => this.#quitar(toast, 'programatico') };
  }

  #quitar(toast, motivo) {
    if (toast.classList.contains('toast--saliendo')) return;
    toast.classList.add('toast--saliendo');
    toast.addEventListener('animationend', (e) => {
      if (e.target !== toast) return;
      toast.remove();
      this.dispatchEvent(new CustomEvent('ui-toast-close', { bubbles: true, composed: true, detail: { motivo } }));
      if (!this.shadowRoot.querySelector('.toast')) this.remove();
    });
  }
}

if (!customElements.get('ui-toast')) {
  customElements.define('ui-toast', UIToast);
}

export { UIToast };
