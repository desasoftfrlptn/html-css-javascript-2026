export const CATEGORIAS = Object.freeze(['trabajo', 'personal', 'estudio', 'ideas']);
export const LARGO_MAXIMO_TITULO = 80;

// PURA: sí — porque evalúa únicamente el parámetro texto recibido sin modificarlo / no depende de ninguna variable externa, el DOM o localStorage
export function esTextoNoVacio(texto) {
  return typeof texto === 'string' && texto.trim().length > 0;
}

// PURA: sí — porque depende exclusivamente del parámetro categoria y de la constante inmutable CATEGORIAS (congelada con Object.freeze) / no depende del DOM ni altera estado externo
export function esCategoriaValida(categoria) {
  return CATEGORIAS.includes(categoria);
}

// PURA: sí — porque compone validaciones deterministas sobre los datos recibidos por parámetro y devuelve un nuevo objeto de resultado / no depende del estado global ni produce efectos secundarios
export function validarNota({ titulo, contenido, categoria } = {}) {
  const errores = {};
  if (!esTextoNoVacio(titulo)) {
    errores.titulo = 'El título es obligatorio.';
  } else if (titulo.trim().length > LARGO_MAXIMO_TITULO) {
    errores.titulo = `El título no puede superar los ${LARGO_MAXIMO_TITULO} caracteres.`;
  }
  if (!esTextoNoVacio(contenido)) errores.contenido = 'El contenido es obligatorio.';
  if (!esCategoriaValida(categoria)) errores.categoria = 'Elegí una categoría válida.';
  return { valida: Object.keys(errores).length === 0, errores };
}
