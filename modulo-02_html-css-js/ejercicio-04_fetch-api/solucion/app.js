// TP-CHECK: 2.4 | CARRASCO-MARTIN | async/await es mejor que .then() porque: permite escribir y leer código asíncrono como si fuera secuencial y manejar los errores con try/catch
const API_BASE_URL = 'https://rickandmortyapi.com/api';

document.addEventListener('DOMContentLoaded', () => {
  const DEBOUNCE_MS = 400;
  const CANTIDAD_SKELETONS = 20;
  const MAX_RECIENTES = 5;
  const CLAVE_RECIENTES = 'rm-vistos-recientemente';
  const MAX_EPISODIOS = 12;
  const TEXTO_ESTADO = { alive: 'Vivo', dead: 'Muerto', unknown: 'Desconocido' };

  const formFiltros = document.querySelector('#filtros');
  const inputBusqueda = document.querySelector('#busqueda');
  const selectEstado = document.querySelector('#estado');
  const grilla = document.querySelector('#grilla');
  const resultadosInfo = document.querySelector('#resultados-info');
  const mensaje = document.querySelector('#mensaje');
  const mensajeTexto = document.querySelector('#mensaje-texto');
  const mensajeBoton = document.querySelector('#mensaje-boton');
  const paginacion = document.querySelector('#paginacion');
  const botonAnterior = document.querySelector('#anterior');
  const botonSiguiente = document.querySelector('#siguiente');
  const paginaActualTexto = document.querySelector('#pagina-actual');
  const dialogo = document.querySelector('#detalle');
  const dialogoContenido = document.querySelector('#detalle-contenido');
  const dialogoCerrar = document.querySelector('#detalle-cerrar');
  const templateTarjeta = document.querySelector('#template-tarjeta');
  const seccionRecientes = document.querySelector('#recientes');
  const listaRecientes = document.querySelector('#recientes-lista');

  const estado = { pagina: 1, totalPaginas: 1, nombre: '', status: '' };
  let controladorLista = null;
  let controladorDetalle = null;
  let accionMensaje = null;

  function construirURL(ruta, params = {}) {
    const url = new URL(`${API_BASE_URL}${ruta}`);
    Object.entries(params).forEach(([clave, valor]) => {
      if (valor !== '' && valor !== null && valor !== undefined) url.searchParams.set(clave, valor);
    });
    return url;
  }

  async function fetchPersonajes(params) {
    controladorLista?.abort();
    controladorLista = new AbortController();

    try {
      const respuesta = await fetch(construirURL('/character', params), { signal: controladorLista.signal });

      if (respuesta.status === 404) {
        return { tipo: 'vacio' };
      }
      if (!respuesta.ok) {
        throw new Error(`El servidor respondió con el código ${respuesta.status}.`);
      }

      const datos = await respuesta.json();
      return { tipo: 'ok', personajes: datos.results, info: datos.info };
    } catch (error) {
      // Este catch atrapa: fallos de red o falta de conexión (TypeError), peticiones canceladas (AbortError) y los errores HTTP como 404 o 500, que fetch no rechaza solo y por eso se verifica respuesta.ok y se lanza un throw new Error()
      if (error.name === 'AbortError') {
        return { tipo: 'cancelado' };
      }
      const sinConexion = !navigator.onLine || error instanceof TypeError;
      return {
        tipo: 'error',
        mensaje: sinConexion
          ? 'No pudimos conectarnos con la API. Revisá tu conexión a internet e intentá de nuevo.'
          : `Ocurrió un problema al cargar los personajes. ${error.message}`,
      };
    }
  }

  async function fetchJSON(url, signal) {
    try {
      const respuesta = await fetch(url, { signal });
      if (!respuesta.ok) throw new Error(`Código ${respuesta.status}`);
      return await respuesta.json();
    } catch (error) {
      if (error.name === 'AbortError') throw error;
      throw new Error(`No se pudo obtener la información (${error.message}).`);
    }
  }

  function mostrarSkeletons() {
    grilla.replaceChildren();
    grilla.setAttribute('aria-busy', 'true');
    for (let i = 0; i < CANTIDAD_SKELETONS; i += 1) {
      const skeleton = document.createElement('div');
      skeleton.className = 'tarjeta tarjeta--skeleton';
      skeleton.setAttribute('aria-hidden', 'true');
      const imagen = document.createElement('div');
      imagen.className = 'skeleton skeleton--imagen';
      const cuerpo = document.createElement('div');
      cuerpo.className = 'tarjeta__cuerpo';
      ['titulo', 'linea', 'linea skeleton--corta'].forEach((variante) => {
        const linea = document.createElement('div');
        linea.className = `skeleton skeleton--${variante}`;
        cuerpo.appendChild(linea);
      });
      skeleton.append(imagen, cuerpo);
      grilla.appendChild(skeleton);
    }
    resultadosInfo.textContent = 'Cargando personajes…';
  }

  function crearTarjeta(personaje) {
    const tarjeta = templateTarjeta.content.firstElementChild.cloneNode(true);
    const status = personaje.status.toLowerCase();

    tarjeta.querySelector('.tarjeta__boton').dataset.id = personaje.id;
    tarjeta.querySelector('.tarjeta__boton').setAttribute('aria-label', `Ver detalle de ${personaje.name}`);
    const imagen = tarjeta.querySelector('.tarjeta__imagen');
    imagen.src = personaje.image;
    imagen.alt = `Retrato de ${personaje.name}`;
    tarjeta.querySelector('.tarjeta__nombre').textContent = personaje.name;
    tarjeta.querySelector('.estado-punto').classList.add(`estado-punto--${status}`);
    tarjeta.querySelector('.tarjeta__estado-texto').textContent = TEXTO_ESTADO[status] ?? personaje.status;
    tarjeta.querySelector('.tarjeta__especie').textContent = personaje.species;
    tarjeta.querySelector('.tarjeta__origen').textContent = personaje.origin.name;
    return tarjeta;
  }

  function mostrarMensaje(texto, textoBoton, accion) {
    mensajeTexto.textContent = texto;
    mensajeBoton.textContent = textoBoton;
    accionMensaje = accion;
    mensaje.hidden = false;
  }

  function actualizarPaginacion() {
    paginacion.hidden = false;
    paginaActualTexto.textContent = `Página ${estado.pagina} de ${estado.totalPaginas}`;
    botonAnterior.disabled = estado.pagina <= 1;
    botonSiguiente.disabled = estado.pagina >= estado.totalPaginas;
  }

  async function cargarPersonajes() {
    mensaje.hidden = true;
    paginacion.hidden = true;
    mostrarSkeletons();

    const resultado = await fetchPersonajes({ page: estado.pagina, name: estado.nombre, status: estado.status });
    if (resultado.tipo === 'cancelado') return;

    grilla.replaceChildren();
    grilla.setAttribute('aria-busy', 'false');

    if (resultado.tipo === 'error') {
      resultadosInfo.textContent = '';
      mostrarMensaje(resultado.mensaje, 'Reintentar', cargarPersonajes);
      return;
    }

    if (resultado.tipo === 'vacio') {
      resultadosInfo.textContent = '';
      mostrarMensaje('No se encontraron personajes con esos criterios.', 'Limpiar filtros', limpiarFiltros);
      return;
    }

    const { personajes, info } = resultado;
    estado.totalPaginas = info.pages;
    const fragmento = document.createDocumentFragment();
    personajes.forEach((personaje) => fragmento.appendChild(crearTarjeta(personaje)));
    grilla.appendChild(fragmento);
    resultadosInfo.textContent = `${info.count} personajes encontrados`;
    actualizarPaginacion();
  }

  function limpiarFiltros() {
    inputBusqueda.value = '';
    selectEstado.value = '';
    estado.nombre = '';
    estado.status = '';
    estado.pagina = 1;
    cargarPersonajes();
    inputBusqueda.focus();
  }

  function debounce(funcion, espera) {
    let temporizador;
    return (...args) => {
      clearTimeout(temporizador);
      temporizador = setTimeout(() => funcion(...args), espera);
    };
  }

  function crearElemento(etiqueta, clase, texto) {
    const elemento = document.createElement(etiqueta);
    if (clase) elemento.className = clase;
    if (texto !== undefined) elemento.textContent = texto;
    return elemento;
  }

  function renderizarDetalle(personaje, episodios) {
    const status = personaje.status.toLowerCase();
    const imagen = crearElemento('img', 'detalle__imagen');
    imagen.src = personaje.image;
    imagen.alt = `Retrato de ${personaje.name}`;
    imagen.width = 300;
    imagen.height = 300;

    const titulo = crearElemento('h2', 'detalle__nombre', personaje.name);
    titulo.id = 'detalle-nombre';

    const estadoLinea = crearElemento('p', 'tarjeta__estado');
    const punto = crearElemento('span', `estado-punto estado-punto--${status}`);
    estadoLinea.append(punto, `${TEXTO_ESTADO[status] ?? personaje.status} · ${personaje.species}`);

    const datos = crearElemento('dl', 'detalle__datos');
    [
      ['Especie', personaje.species],
      ['Tipo', personaje.type || 'Sin especificar'],
      ['Género', personaje.gender],
      ['Origen', personaje.origin.name],
      ['Última ubicación', personaje.location.name],
      ['Aparece en', `${personaje.episode.length} episodio(s)`],
    ].forEach(([termino, valor]) => {
      datos.append(crearElemento('dt', '', termino), crearElemento('dd', '', valor));
    });

    const tituloEpisodios = crearElemento('h3', 'detalle__subtitulo', 'Episodios');
    const listaEpisodios = crearElemento('ul', 'detalle__episodios');
    episodios.forEach((ep) => {
      listaEpisodios.appendChild(crearElemento('li', '', `${ep.episode} — ${ep.name}`));
    });

    const columnaTexto = crearElemento('div', 'detalle__texto');
    columnaTexto.append(titulo, estadoLinea, datos, tituloEpisodios, listaEpisodios);
    if (personaje.episode.length > episodios.length) {
      columnaTexto.appendChild(crearElemento('p', 'detalle__nota', `Y ${personaje.episode.length - episodios.length} episodio(s) más.`));
    }

    dialogoContenido.replaceChildren(imagen, columnaTexto);
  }

  async function abrirDetalle(id) {
    controladorDetalle?.abort();
    controladorDetalle = new AbortController();
    const { signal } = controladorDetalle;

    dialogoContenido.replaceChildren(crearElemento('p', 'detalle__cargando', 'Cargando detalle…'));
    if (!dialogo.open) dialogo.showModal();

    try {
      const personaje = await fetchJSON(`${API_BASE_URL}/character/${id}`, signal);
      const urlsEpisodios = personaje.episode.slice(0, MAX_EPISODIOS);
      const episodios = await Promise.all(urlsEpisodios.map((url) => fetchJSON(url, signal)));
      renderizarDetalle(personaje, episodios);
      guardarReciente(personaje);
    } catch (error) {
      if (error.name === 'AbortError') return;
      const contenedorError = crearElemento('div', 'detalle__error');
      const reintentar = crearElemento('button', 'boton', 'Reintentar');
      reintentar.type = 'button';
      reintentar.addEventListener('click', () => abrirDetalle(id));
      contenedorError.append(crearElemento('p', '', error.message), reintentar);
      dialogoContenido.replaceChildren(contenedorError);
    }
  }

  function leerRecientes() {
    try {
      const guardados = JSON.parse(localStorage.getItem(CLAVE_RECIENTES));
      return Array.isArray(guardados) ? guardados : [];
    } catch (error) {
      return [];
    }
  }

  function guardarReciente({ id, name, image }) {
    const recientes = [{ id, name, image }, ...leerRecientes().filter((p) => p.id !== id)].slice(0, MAX_RECIENTES);
    try {
      localStorage.setItem(CLAVE_RECIENTES, JSON.stringify(recientes));
    } catch (error) {
      return;
    }
    renderizarRecientes();
  }

  function renderizarRecientes() {
    const recientes = leerRecientes();
    seccionRecientes.hidden = recientes.length === 0;
    listaRecientes.replaceChildren(...recientes.map(({ id, name, image }) => {
      const item = crearElemento('li', 'recientes__item');
      const boton = crearElemento('button', 'recientes__boton');
      boton.type = 'button';
      boton.dataset.id = id;
      const img = crearElemento('img', 'recientes__imagen');
      img.src = image;
      img.alt = '';
      img.width = 40;
      img.height = 40;
      boton.append(img, crearElemento('span', '', name));
      item.appendChild(boton);
      return item;
    }));
  }

  const buscarConDebounce = debounce(() => {
    estado.nombre = inputBusqueda.value.trim();
    estado.pagina = 1;
    cargarPersonajes();
  }, DEBOUNCE_MS);

  formFiltros.addEventListener('submit', (e) => e.preventDefault());
  inputBusqueda.addEventListener('input', buscarConDebounce);

  selectEstado.addEventListener('change', () => {
    estado.status = selectEstado.value;
    estado.pagina = 1;
    cargarPersonajes();
  });

  botonAnterior.addEventListener('click', () => {
    if (estado.pagina <= 1) return;
    estado.pagina -= 1;
    cargarPersonajes();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  botonSiguiente.addEventListener('click', () => {
    if (estado.pagina >= estado.totalPaginas) return;
    estado.pagina += 1;
    cargarPersonajes();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  mensajeBoton.addEventListener('click', () => accionMensaje?.());

  grilla.addEventListener('click', (e) => {
    const boton = e.target.closest('.tarjeta__boton');
    if (boton) abrirDetalle(boton.dataset.id);
  });

  listaRecientes.addEventListener('click', (e) => {
    const boton = e.target.closest('.recientes__boton');
    if (boton) abrirDetalle(boton.dataset.id);
  });

  dialogoCerrar.addEventListener('click', () => dialogo.close());

  dialogo.addEventListener('click', (e) => {
    if (e.target === dialogo) dialogo.close();
  });

  dialogo.addEventListener('close', () => controladorDetalle?.abort());

  renderizarRecientes();
  cargarPersonajes();
});
