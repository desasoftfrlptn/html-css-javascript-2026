const CLAVE_STORAGE = 'tp-notas-app';

export function cargarNotas() {
  try {
    const guardado = localStorage.getItem(CLAVE_STORAGE);
    const datos = guardado ? JSON.parse(guardado) : [];
    return { ok: true, notas: Array.isArray(datos) ? datos : [] };
  } catch (error) {
    return { ok: false, notas: [], error: 'No se pudieron leer las notas guardadas. Se empezará con una lista vacía.' };
  }
}

export function guardarNotas(notas) {
  try {
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(notas));
    return { ok: true };
  } catch (error) {
    const mensaje = error.name === 'QuotaExceededError'
      ? 'No hay más espacio para guardar notas en este navegador. Eliminá alguna nota para liberar espacio.'
      : 'No se pudo guardar en este navegador (puede estar en modo privado o con el almacenamiento bloqueado).';
    return { ok: false, error: mensaje };
  }
}

export function escucharCambiosExternos(callback) {
  const manejador = (e) => {
    if (e.key === CLAVE_STORAGE) callback(cargarNotas());
  };
  window.addEventListener('storage', manejador);
  return () => window.removeEventListener('storage', manejador);
}
