export class EventEmitter {
  #listeners = new Map();

  on(evento, callback) {
    if (typeof callback !== 'function') {
      throw new TypeError('El callback tiene que ser una función.');
    }
    if (!this.#listeners.has(evento)) this.#listeners.set(evento, new Set());
    this.#listeners.get(evento).add(callback);
    return () => this.off(evento, callback);
  }

  off(evento, callback) {
    this.#listeners.get(evento)?.delete(callback);
  }

  emit(evento, datos) {
    [...(this.#listeners.get(evento) ?? [])].forEach((callback) => callback(datos));
  }
}
