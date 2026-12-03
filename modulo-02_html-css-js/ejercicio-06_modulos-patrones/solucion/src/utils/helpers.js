const MINUTO = 60 * 1000;
const HORA = 60 * MINUTO;
const DIA = 24 * HORA;
const SEMANA = 7 * DIA;

export function formatearFechaRelativa(fechaISO, ahora = Date.now()) {
  const fecha = new Date(fechaISO);
  const diferencia = ahora - fecha.getTime();

  if (Number.isNaN(diferencia)) return 'fecha desconocida';
  if (diferencia < MINUTO) return 'recién creada';
  if (diferencia < HORA) {
    const minutos = Math.floor(diferencia / MINUTO);
    return minutos === 1 ? 'hace 1 minuto' : `hace ${minutos} minutos`;
  }
  if (diferencia < DIA) {
    const horas = Math.floor(diferencia / HORA);
    return horas === 1 ? 'hace 1 hora' : `hace ${horas} horas`;
  }
  if (diferencia < 2 * DIA) return 'ayer';
  if (diferencia < SEMANA) return `hace ${Math.floor(diferencia / DIA)} días`;
  if (diferencia <= 30 * DIA) {
    const semanas = Math.floor(diferencia / SEMANA);
    return semanas === 1 ? 'hace 1 semana' : `hace ${semanas} semanas`;
  }

  const dia = String(fecha.getDate()).padStart(2, '0');
  const mes = String(fecha.getMonth() + 1).padStart(2, '0');
  return `${dia}/${mes}/${fecha.getFullYear()}`;
}

export function truncar(texto = '', largo = 100) {
  return texto.length > largo ? `${texto.slice(0, largo).trimEnd()}…` : texto;
}

export function filtrarNotas(notas, { categoria = 'todas', busqueda = '' } = {}) {
  const texto = busqueda.trim().toLowerCase();
  return notas
    .filter((nota) => categoria === 'todas' || nota.categoria === categoria)
    .filter(({ titulo, contenido }) => titulo.toLowerCase().includes(texto) || contenido.toLowerCase().includes(texto));
}

export function ordenarPorModificacion(notas) {
  return [...notas].sort((a, b) => new Date(b.modificada) - new Date(a.modificada));
}

export function contarPorCategoria(notas) {
  return notas.reduce((conteo, { categoria }) => ({ ...conteo, [categoria]: (conteo[categoria] ?? 0) + 1 }), {});
}
