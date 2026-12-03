import { store } from '../store/store.js';

export function initNotice({ aviso }) {
  function renderizar({ error }) {
    aviso.textContent = error;
    aviso.hidden = error === '';
  }

  store.on('change', renderizar);
  renderizar(store.state);
}
