import { esTextoNoVacio, esCategoriaValida, validarNota } from './validators.js';
import { formatearFechaRelativa, truncar, filtrarNotas, ordenarPorModificacion, contarPorCategoria } from './helpers.js';

let total = 0;
let fallidos = 0;

function test(descripcion, condicion) {
  total += 1;
  if (!condicion) fallidos += 1;
  console.assert(condicion, `FALLÓ: ${descripcion}`);
}

const AHORA = new Date('2026-05-20T12:00:00').getTime();
const haceMs = (ms) => new Date(AHORA - ms).toISOString();
const MIN = 60 * 1000;
const HORA = 60 * MIN;
const DIA = 24 * HORA;

const NOTAS = [
  { id: '1', titulo: 'Reunión de equipo', contenido: 'Llevar el informe', categoria: 'trabajo', modificada: '2026-05-01T10:00:00.000Z' },
  { id: '2', titulo: 'Comprar pan', contenido: 'Y también leche', categoria: 'personal', modificada: '2026-05-03T10:00:00.000Z' },
  { id: '3', titulo: 'Repasar JS', contenido: 'Closures y PROMESAS', categoria: 'estudio', modificada: '2026-05-02T10:00:00.000Z' },
  { id: '4', titulo: 'App de recetas', contenido: 'Idea para el informe final', categoria: 'trabajo', modificada: '2026-04-30T10:00:00.000Z' },
];

test('esTextoNoVacio acepta texto normal', esTextoNoVacio('Hola') === true);
test('esTextoNoVacio rechaza string vacío', esTextoNoVacio('') === false);
test('esTextoNoVacio rechaza solo espacios', esTextoNoVacio('   ') === false);
test('esTextoNoVacio rechaza valores que no son string', esTextoNoVacio(undefined) === false && esTextoNoVacio(42) === false);

test('esCategoriaValida acepta "trabajo"', esCategoriaValida('trabajo') === true);
test('esCategoriaValida acepta "ideas"', esCategoriaValida('ideas') === true);
test('esCategoriaValida rechaza categorías inexistentes', esCategoriaValida('deportes') === false);
test('esCategoriaValida distingue mayúsculas', esCategoriaValida('Trabajo') === false);

test('validarNota acepta una nota completa', validarNota({ titulo: 'A', contenido: 'B', categoria: 'ideas' }).valida === true);
test('validarNota detecta título vacío', validarNota({ titulo: ' ', contenido: 'B', categoria: 'ideas' }).errores.titulo !== undefined);
test('validarNota detecta contenido vacío', validarNota({ titulo: 'A', contenido: '', categoria: 'ideas' }).errores.contenido !== undefined);
test('validarNota detecta categoría inválida', validarNota({ titulo: 'A', contenido: 'B', categoria: 'x' }).errores.categoria !== undefined);
test('validarNota detecta título demasiado largo', validarNota({ titulo: 'a'.repeat(81), contenido: 'B', categoria: 'ideas' }).valida === false);
test('validarNota sin argumentos es inválida', validarNota().valida === false);

test('fecha relativa: menos de un minuto', formatearFechaRelativa(haceMs(20 * 1000), AHORA) === 'recién creada');
test('fecha relativa: 1 minuto en singular', formatearFechaRelativa(haceMs(MIN), AHORA) === 'hace 1 minuto');
test('fecha relativa: minutos', formatearFechaRelativa(haceMs(5 * MIN), AHORA) === 'hace 5 minutos');
test('fecha relativa: horas', formatearFechaRelativa(haceMs(2 * HORA), AHORA) === 'hace 2 horas');
test('fecha relativa: ayer', formatearFechaRelativa(haceMs(30 * HORA), AHORA) === 'ayer');
test('fecha relativa: días', formatearFechaRelativa(haceMs(4 * DIA), AHORA) === 'hace 4 días');
test('fecha relativa: semanas', formatearFechaRelativa(haceMs(15 * DIA), AHORA) === 'hace 2 semanas');
test('fecha relativa: más de 30 días usa DD/MM/YYYY', formatearFechaRelativa(new Date('2026-03-05T12:00:00').toISOString(), AHORA) === '05/03/2026');
test('fecha relativa: fecha inválida', formatearFechaRelativa('no es fecha', AHORA) === 'fecha desconocida');

test('truncar no modifica textos cortos', truncar('Hola', 10) === 'Hola');
test('truncar corta y agrega puntos suspensivos', truncar('abcdefghij', 5) === 'abcde…');
test('truncar respeta el largo exacto', truncar('abcde', 5) === 'abcde');
test('truncar con texto vacío', truncar('', 5) === '');

test('filtrarNotas sin filtros devuelve todas', filtrarNotas(NOTAS).length === 4);
test('filtrarNotas por categoría', filtrarNotas(NOTAS, { categoria: 'trabajo' }).length === 2);
test('filtrarNotas busca sin distinguir mayúsculas', filtrarNotas(NOTAS, { busqueda: 'promesas' }).length === 1);
test('filtrarNotas combina categoría y búsqueda', filtrarNotas(NOTAS, { categoria: 'trabajo', busqueda: 'informe' }).length === 2);
test('filtrarNotas busca en el título', filtrarNotas(NOTAS, { busqueda: 'PAN' })[0]?.id === '2');
test('filtrarNotas no muta el array original', filtrarNotas(NOTAS, { categoria: 'ideas' }) !== NOTAS && NOTAS.length === 4);

const ordenadas = ordenarPorModificacion(NOTAS);
test('ordenarPorModificacion pone primero la más reciente', ordenadas[0].id === '2');
test('ordenarPorModificacion pone última la más vieja', ordenadas[ordenadas.length - 1].id === '4');
test('ordenarPorModificacion no muta el original', NOTAS[0].id === '1' && ordenadas !== NOTAS);

const conteo = contarPorCategoria(NOTAS);
test('contarPorCategoria cuenta trabajo', conteo.trabajo === 2);
test('contarPorCategoria cuenta personal', conteo.personal === 1);
test('contarPorCategoria no incluye categorías sin notas', conteo.ideas === undefined);
test('contarPorCategoria con array vacío', Object.keys(contarPorCategoria([])).length === 0);

const resumen = `${total - fallidos}/${total} tests pasaron`;
console.log(resumen);
if (typeof document !== 'undefined') {
  const salida = document.querySelector('#resultado-tests');
  if (salida) salida.textContent = resumen;
}
