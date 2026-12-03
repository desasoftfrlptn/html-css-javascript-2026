// TP-CHECK: 2.1 | CARRASCO-MARTIN | el DOM es: la representación en memoria en forma de árbol de nodos que construye el navegador a partir del HTML, que JavaScript puede leer y modificar dinámicamente.
document.addEventListener('DOMContentLoaded', () => {
  const CLAVE_PORCENTAJE = 'propinas-ultimo-porcentaje';

  const inputMonto = document.querySelector('#monto');
  const inputPersonas = document.querySelector('#personas');
  const inputCustom = document.querySelector('#porcentaje-custom');
  const campoCustom = document.querySelector('#campo-custom');
  const contenedorBotones = document.querySelector('.propinas__grilla');
  const botonesPropina = document.querySelectorAll('.propinas__boton');
  const errorPersonas = document.querySelector('#error-personas');
  const salidaPropina = document.querySelector('#propina-total');
  const salidaTotal = document.querySelector('#total');
  const salidaPorPersona = document.querySelector('#por-persona');
  const botonResetear = document.querySelector('#resetear');
  const botonCopiar = document.querySelector('#copiar');
  const mensajeCopiado = document.querySelector('#mensaje-copiado');

  let porcentajeSeleccionado = null;

  function formatearDinero(valor) {
    return `$${valor.toFixed(2)}`;
  }

  function leerNumero(input) {
    const numero = parseFloat(input.value);
    return Number.isFinite(numero) ? numero : 0;
  }

  function obtenerPorcentaje() {
    if (porcentajeSeleccionado === 'custom') {
      return Math.max(leerNumero(inputCustom), 0);
    }
    return porcentajeSeleccionado === null ? 0 : Number(porcentajeSeleccionado);
  }

  function validarPersonas() {
    const personas = leerNumero(inputPersonas);
    const esValido = personas > 0;
    errorPersonas.hidden = esValido;
    inputPersonas.classList.toggle('campo__input--error', !esValido);
    inputPersonas.setAttribute('aria-invalid', String(!esValido));
    return esValido ? Math.floor(personas) : 0;
  }

  function calcular() {
    const monto = Math.max(leerNumero(inputMonto), 0);
    const porcentaje = obtenerPorcentaje();
    const personas = validarPersonas();

    const propina = monto * (porcentaje / 100);
    const total = monto + propina;
    const porPersona = personas > 0 ? total / personas : 0;

    salidaPropina.textContent = formatearDinero(propina);
    salidaTotal.textContent = formatearDinero(total);
    salidaPorPersona.textContent = formatearDinero(porPersona);
  }

  function guardarPorcentaje(valor) {
    try {
      if (valor === null) {
        localStorage.removeItem(CLAVE_PORCENTAJE);
      } else {
        localStorage.setItem(CLAVE_PORCENTAJE, valor);
      }
    } catch (error) {
      mensajeCopiado.textContent = 'No se pudo guardar tu preferencia de propina.';
    }
  }

  function seleccionarPorcentaje(boton, conFoco = true) {
    botonesPropina.forEach((b) => {
      b.classList.remove('propinas__boton--activo');
      b.setAttribute('aria-pressed', 'false');
    });
    boton.classList.add('propinas__boton--activo');
    boton.setAttribute('aria-pressed', 'true');

    porcentajeSeleccionado = boton.dataset.porcentaje;
    const esCustom = porcentajeSeleccionado === 'custom';
    campoCustom.hidden = !esCustom;
    inputCustom.disabled = !esCustom;
    if (esCustom && conFoco) inputCustom.focus();

    guardarPorcentaje(porcentajeSeleccionado);
    calcular();
  }

  function resetear() {
    inputMonto.value = '';
    inputPersonas.value = '1';
    inputCustom.value = '';
    inputCustom.disabled = true;
    campoCustom.hidden = true;
    porcentajeSeleccionado = null;

    botonesPropina.forEach((b) => {
      b.classList.remove('propinas__boton--activo');
      b.setAttribute('aria-pressed', 'false');
    });
    inputPersonas.classList.remove('campo__input--error');
    inputPersonas.removeAttribute('aria-invalid');
    errorPersonas.hidden = true;
    mensajeCopiado.textContent = '';

    guardarPorcentaje(null);
    calcular();
  }

  async function copiarResultado() {
    const texto = `Propina: ${salidaPropina.textContent} | Total: ${salidaTotal.textContent} | Por persona: ${salidaPorPersona.textContent}`;
    try {
      await navigator.clipboard.writeText(texto);
      mensajeCopiado.textContent = 'Resultado copiado al portapapeles.';
    } catch {
      mensajeCopiado.textContent = 'No se pudo copiar. Probá seleccionando el texto manualmente.';
    }
  }

  function restaurarPorcentaje() {
    let guardado = null;
    try {
      guardado = localStorage.getItem(CLAVE_PORCENTAJE);
    } catch (error) {
      return;
    }
    const boton = guardado ? contenedorBotones.querySelector(`[data-porcentaje="${guardado}"]`) : null;
    if (boton) seleccionarPorcentaje(boton, false);
  }

  botonesPropina.forEach((boton) => {
    boton.setAttribute('aria-pressed', 'false');
    boton.addEventListener('click', () => seleccionarPorcentaje(boton));
  });

  inputMonto.addEventListener('input', calcular);
  inputPersonas.addEventListener('input', calcular);
  inputCustom.addEventListener('input', calcular);
  botonResetear.addEventListener('click', resetear);
  botonCopiar.addEventListener('click', copiarResultado);

  restaurarPorcentaje();
  calcular();
});
