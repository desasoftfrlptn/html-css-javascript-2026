// TP-CHECK: 2.3 | CARRASCO-MARTIN | dataset me sirve para: guardar un identificador único (data-index) en cada fila del DOM para saber exactamente qué nodo borrar, sin depender de la posición que se corre al eliminar filas
document.addEventListener('DOMContentLoaded', () => {
  const ROLES = ['Organizador', 'Ponente', 'Asistente', 'Staff'];
  const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

  const form = document.querySelector('#form-evento');
  const inputEvento = document.querySelector('#evento-nombre');
  const inputFecha = document.querySelector('#evento-fecha');
  const contenedorParticipantes = document.querySelector('#participantes');
  const contadorParticipantes = document.querySelector('#contador-participantes');
  const botonAgregar = document.querySelector('#agregar-participante');
  const botonExportar = document.querySelector('#exportar-json');
  const mensajeGlobal = document.querySelector('#mensaje-global');
  const seccionResumen = document.querySelector('#resumen');
  const resumenDatos = document.querySelector('#resumen-datos');
  const resumenTabla = document.querySelector('#resumen-tabla');
  const resumenVacio = document.querySelector('#resumen-vacio');
  const inputBuscar = document.querySelector('#buscar-participante');
  const previewJSON = document.querySelector('#preview-json');

  let siguienteIndice = 0;

  function crearCampo({ etiqueta, control, idBase }) {
    const campo = document.createElement('div');
    campo.className = 'campo';

    const label = document.createElement('label');
    label.className = 'campo__label';
    label.htmlFor = control.id;
    label.textContent = etiqueta;

    const error = document.createElement('p');
    error.className = 'error-message';
    error.id = `${idBase}-error`;
    error.hidden = true;

    control.setAttribute('aria-describedby', error.id);
    campo.append(label, control, error);
    return campo;
  }

  function crearInput(tipo, id, campo) {
    const input = document.createElement('input');
    input.type = tipo;
    input.id = id;
    input.className = 'campo__input';
    input.dataset.campo = campo;
    input.required = true;
    return input;
  }

  function crearSelectRol(id) {
    const select = document.createElement('select');
    select.id = id;
    select.className = 'campo__input';
    select.dataset.campo = 'rol';
    select.required = true;

    const opcionVacia = document.createElement('option');
    opcionVacia.value = '';
    opcionVacia.textContent = 'Elegí un rol';
    select.appendChild(opcionVacia);

    ROLES.forEach((rol) => {
      const opcion = document.createElement('option');
      opcion.value = rol;
      opcion.textContent = rol;
      select.appendChild(opcion);
    });
    return select;
  }

  function agregarParticipante() {
    const index = siguienteIndice;
    siguienteIndice += 1;
    const base = `participante-${index}`;

    const fila = document.createElement('div');
    fila.className = 'participante';
    fila.dataset.index = index;

    const numero = document.createElement('span');
    numero.className = 'participante__numero';
    numero.setAttribute('aria-hidden', 'true');

    const inputNombre = crearInput('text', `${base}-nombre`, 'nombre');
    inputNombre.autocomplete = 'off';
    const inputEmail = crearInput('email', `${base}-email`, 'email');
    inputEmail.autocomplete = 'off';
    const selectRol = crearSelectRol(`${base}-rol`);

    const botonEliminar = document.createElement('button');
    botonEliminar.type = 'button';
    botonEliminar.className = 'participante__eliminar';
    botonEliminar.textContent = '✕';
    botonEliminar.dataset.index = index;

    fila.append(
      numero,
      crearCampo({ etiqueta: 'Nombre', control: inputNombre, idBase: `${base}-nombre` }),
      crearCampo({ etiqueta: 'Email', control: inputEmail, idBase: `${base}-email` }),
      crearCampo({ etiqueta: 'Rol', control: selectRol, idBase: `${base}-rol` }),
      botonEliminar
    );

    contenedorParticipantes.appendChild(fila);
    actualizarFilas();
    actualizarPreview();
    inputNombre.focus();
  }

  function eliminarParticipante(index) {
    const filas = contenedorParticipantes.querySelectorAll('.participante:not(.saliendo)');
    if (filas.length <= 1) return;

    const fila = contenedorParticipantes.querySelector(`.participante[data-index="${index}"]`);
    if (!fila || fila.classList.contains('saliendo')) return;

    const vecina = fila.nextElementSibling ?? fila.previousElementSibling;
    fila.classList.add('saliendo');
    actualizarFilas();

    const alTerminar = (e) => {
      if (e.animationName !== 'desaparecer') return;
      fila.removeEventListener('animationend', alTerminar);
      fila.remove();
      actualizarFilas();
      actualizarPreview();
      vecina?.querySelector('input')?.focus();
    };
    fila.addEventListener('animationend', alTerminar);
  }

  function actualizarFilas() {
    const filas = contenedorParticipantes.querySelectorAll('.participante:not(.saliendo)');
    filas.forEach((fila, i) => {
      fila.querySelector('.participante__numero').textContent = i + 1;
      const boton = fila.querySelector('.participante__eliminar');
      boton.disabled = filas.length === 1;
      boton.setAttribute('aria-label', `Eliminar participante ${i + 1}`);
    });
    contadorParticipantes.textContent = `(${filas.length})`;
  }

  function mensajeDeError(control) {
    const valor = control.value.trim();
    const campo = control.dataset.campo ?? control.id;

    if (campo === 'evento-nombre') {
      if (valor === '') return 'El nombre del evento es obligatorio.';
      if (valor.length < 3) return 'El nombre del evento debe tener al menos 3 caracteres.';
    }
    if (campo === 'evento-fecha' && valor === '') return 'Elegí la fecha del evento.';
    if (campo === 'nombre') {
      if (valor === '') return 'El nombre es obligatorio.';
      if (valor.length < 2) return 'El nombre debe tener al menos 2 caracteres.';
    }
    if (campo === 'email') {
      if (valor === '') return 'El email es obligatorio.';
      if (!REGEX_EMAIL.test(valor)) return 'Ingresá un email válido, por ejemplo ana@email.com.';
    }
    if (campo === 'rol' && valor === '') return 'Elegí un rol.';
    return '';
  }

  function validarCampo(control) {
    const mensaje = mensajeDeError(control);
    const error = document.getElementById(control.getAttribute('aria-describedby'));

    control.classList.toggle('campo__input--invalido', mensaje !== '');
    control.classList.toggle('campo__input--valido', mensaje === '');
    control.setAttribute('aria-invalid', String(mensaje !== ''));
    if (error) {
      error.textContent = mensaje;
      error.hidden = mensaje === '';
    }
    return mensaje === '';
  }

  function validarCampos() {
    const controles = [
      inputEvento,
      inputFecha,
      ...contenedorParticipantes.querySelectorAll('.participante:not(.saliendo) .campo__input'),
    ];
    const invalidos = controles.filter((control) => !validarCampo(control));

    if (invalidos.length > 0) {
      mensajeGlobal.textContent = `Hay ${invalidos.length} campo(s) con errores. Revisalos antes de continuar.`;
      invalidos[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
      invalidos[0].focus({ preventScroll: true });
      return false;
    }
    mensajeGlobal.textContent = '';
    return true;
  }

  function obtenerDatos() {
    const filas = contenedorParticipantes.querySelectorAll('.participante:not(.saliendo)');
    return {
      evento: inputEvento.value.trim(),
      fecha: inputFecha.value,
      participantes: [...filas].map((fila) => ({
        nombre: fila.querySelector('[data-campo="nombre"]').value.trim(),
        email: fila.querySelector('[data-campo="email"]').value.trim(),
        rol: fila.querySelector('[data-campo="rol"]').value,
      })),
    };
  }

  function formatearFecha(fechaISO) {
    if (!fechaISO) return '—';
    const [anio, mes, dia] = fechaISO.split('-');
    return `${dia}/${mes}/${anio}`;
  }

  function crearCelda(texto) {
    const td = document.createElement('td');
    td.textContent = texto;
    return td;
  }

  function renderizarTabla(participantes, filtro = '') {
    const busqueda = filtro.trim().toLowerCase();
    resumenTabla.replaceChildren();

    const visibles = participantes
      .map((p, i) => ({ ...p, numero: i + 1 }))
      .filter((p) => p.nombre.toLowerCase().includes(busqueda) || p.email.toLowerCase().includes(busqueda));

    visibles.forEach((p) => {
      const tr = document.createElement('tr');
      tr.append(crearCelda(p.numero), crearCelda(p.nombre), crearCelda(p.email), crearCelda(p.rol));
      resumenTabla.appendChild(tr);
    });
    resumenVacio.hidden = visibles.length > 0;
  }

  function generarResumen() {
    if (!validarCampos()) return;

    const datos = obtenerDatos();
    resumenDatos.replaceChildren();
    [
      ['Evento', datos.evento],
      ['Fecha', formatearFecha(datos.fecha)],
      ['Participantes', String(datos.participantes.length)],
    ].forEach(([termino, valor]) => {
      const dt = document.createElement('dt');
      dt.textContent = termino;
      const dd = document.createElement('dd');
      dd.textContent = valor;
      resumenDatos.append(dt, dd);
    });

    inputBuscar.value = '';
    renderizarTabla(datos.participantes);
    seccionResumen.hidden = false;
    seccionResumen.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function exportarJSON() {
    if (!validarCampos()) return;

    // Blob y createObjectURL sirven para: como no hay servidor, Blob empaqueta el JSON como un archivo en la memoria del navegador y createObjectURL genera una dirección temporal (blob:...) que permite descargarlo con un <a download> sin enviar datos a la red
    const datos = obtenerDatos();
    const blob = new Blob([JSON.stringify(datos, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement('a');
    const nombreArchivo = datos.evento.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'evento';

    enlace.href = url;
    enlace.download = `${nombreArchivo}.json`;
    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function actualizarPreview() {
    previewJSON.textContent = JSON.stringify(obtenerDatos(), null, 2);
  }

  botonAgregar.addEventListener('click', agregarParticipante);
  botonExportar.addEventListener('click', exportarJSON);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    generarResumen();
  });

  contenedorParticipantes.addEventListener('click', (e) => {
    const boton = e.target.closest('.participante__eliminar');
    if (boton) eliminarParticipante(Number(boton.dataset.index));
  });

  form.addEventListener('input', (e) => {
    if (e.target.classList.contains('campo__input--invalido') || e.target.classList.contains('campo__input--valido')) {
      validarCampo(e.target);
    } else if (e.target.dataset.campo === 'email' && REGEX_EMAIL.test(e.target.value.trim())) {
      validarCampo(e.target);
    }
    actualizarPreview();
  });

  form.addEventListener('change', (e) => {
    if (e.target.matches('select, input[type="date"]')) validarCampo(e.target);
    actualizarPreview();
  });

  form.addEventListener('focusout', (e) => {
    if (e.target.matches('.campo__input') && e.target.value !== '') validarCampo(e.target);
  });

  inputBuscar.addEventListener('input', () => {
    renderizarTabla(obtenerDatos().participantes, inputBuscar.value);
  });

  agregarParticipante();
  inputEvento.focus();
});
