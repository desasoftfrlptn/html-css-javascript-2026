const TEMAS = ['light', 'dark', 'sepia'];
const NOMBRES = { light: 'Claro', dark: 'Oscuro', sepia: 'Sepia' };
const guardado = localStorage.getItem('tema');
if (TEMAS.includes(guardado)) document.documentElement.dataset.theme = guardado;

document.addEventListener('DOMContentLoaded', () => {
  const boton = document.querySelector('#theme-toggle');
  const sistema = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  const actualizar = (tema) => (boton.querySelector('.theme-toggle__texto').textContent = `Tema: ${NOMBRES[tema]}`);
  actualizar(document.documentElement.dataset.theme ?? sistema);
  boton.addEventListener('click', () => {
    const actual = document.documentElement.dataset.theme ?? sistema;
    const siguiente = TEMAS[(TEMAS.indexOf(actual) + 1) % TEMAS.length];
    document.documentElement.dataset.theme = siguiente;
    localStorage.setItem('tema', siguiente);
    actualizar(siguiente);
  });
});
// localStorage sirve para: guardar en el navegador el tema elegido por el usuario para recordarlo y aplicarlo automáticamente al recargar la página o volver a abrirla más tarde.
