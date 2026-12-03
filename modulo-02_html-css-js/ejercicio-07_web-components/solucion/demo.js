import { UIToast } from './index.js';

const DATOS_EJEMPLO = [
  { nombre: 'Ana García', email: 'ana@email.com', rol: 'Ponente', edad: 34 },
  { nombre: 'Juan Pérez', email: 'juan@email.com', rol: 'Asistente', edad: 27 },
  { nombre: 'Lucía Fernández', email: 'lucia@email.com', rol: 'Organizadora', edad: 41 },
  { nombre: 'Bruno Díaz', email: 'bruno@email.com', rol: 'Staff', edad: 23 },
  { nombre: 'Carla Ríos', email: 'carla@email.com', rol: 'Asistente', edad: 30 },
];
const NOMBRES_EXTRA = ['Diego Sosa', 'Valentina Paz', 'Martín López', 'Sofía Herrera', 'Tomás Acosta'];

const tabla = document.querySelector('#tabla-demo');
const registroBoton = document.querySelector('#registro-boton');
const registroModal = document.querySelector('#registro-modal');
const registroTabla = document.querySelector('#registro-tabla');
const selectPosicion = document.querySelector('#toast-posicion');
const inputDuracion = document.querySelector('#toast-duracion');
let datosTabla = [...DATOS_EJEMPLO];

function mostrarToast(message, type = 'success') {
  const duracion = Number.parseInt(inputDuracion.value, 10);
  UIToast.show({
    message,
    type,
    duration: Number.isFinite(duracion) && duracion >= 0 ? duracion : 3000,
    position: selectPosicion.value,
  });
}

function simularCarga(boton) {
  boton.loading = true;
  setTimeout(() => {
    boton.loading = false;
    mostrarToast('Carga terminada', 'success');
  }, 2000);
}

const acciones = {
  'boton-simular-carga': ({ boton }) => simularCarga(boton),
  'tabla-cargar': () => {
    datosTabla = [...DATOS_EJEMPLO];
    tabla.setData(datosTabla);
  },
  'tabla-agregar': () => {
    const nombre = NOMBRES_EXTRA[datosTabla.length % NOMBRES_EXTRA.length];
    const usuario = nombre.split(' ')[0].toLowerCase();
    datosTabla = [...datosTabla, { nombre, email: `${usuario}${datosTabla.length}@email.com`, rol: 'Asistente', edad: 20 + datosTabla.length }];
    tabla.setData(datosTabla);
  },
  'tabla-vaciar': () => {
    datosTabla = [];
    tabla.setData(datosTabla);
  },
};

document.addEventListener('ui-button-click', ({ detail }) => {
  const { boton, texto, variant } = detail;
  registroBoton.textContent = `ui-button-click en "${texto}" (${variant})`;

  acciones[boton.id]?.(detail);

  if (boton.dataset.abrir) document.getElementById(boton.dataset.abrir)?.show();
  if (boton.dataset.toastTipo) mostrarToast(`Notificación de tipo ${boton.dataset.toastTipo}`, boton.dataset.toastTipo);
  if (boton.dataset.toast) mostrarToast(boton.dataset.toast, 'success');
  if (boton.dataset.cerrar) document.getElementById(boton.dataset.cerrar)?.close('accion');
});

document.addEventListener('ui-modal-close', (e) => {
  registroModal.textContent = `${e.target.id} se cerró por: ${e.detail.motivo}`;
});

tabla.addEventListener('ui-table-sort', ({ detail: { column, direction } }) => {
  registroTabla.textContent = `columna "${column}", dirección ${direction}`;
});

document.querySelectorAll('.codigo').forEach((bloque) => {
  const boton = bloque.querySelector('.codigo__copiar');
  const codigo = bloque.querySelector('code').textContent;
  boton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(codigo);
      boton.textContent = '¡Copiado!';
    } catch (error) {
      boton.textContent = 'No se pudo copiar';
    }
    setTimeout(() => {
      boton.textContent = 'Copiar';
    }, 1500);
  });
});

tabla.setData(datosTabla);
