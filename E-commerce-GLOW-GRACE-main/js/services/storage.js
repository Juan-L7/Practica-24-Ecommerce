/**
 * ============================================================
 *  storage.js — Guardar el carrito en localStorage
 * ============================================================
 *
 * localStorage sólo guarda texto, así que el carrito pasa por:
 *
 *   guardar:  arreglo → JSON.stringify → btoa (Base64) → localStorage
 *   leer:     localStorage → atob → JSON.parse → arreglo
 */
export class CarritoStorage {

    /**
     * @param {string} key - La llave con la que se guarda en localStorage
     */
    constructor(key = 'cart') {
        this.key = key;
    }

    /**
     * Guarda el carrito codificado en Base64.
     *
     * @param {Array} carrito
     */
    setCarrito(carrito) {
        const textoCarrito = JSON.stringify(carrito);
        localStorage.setItem(this.key, btoa(textoCarrito));
    }

    /**
     * Lee el carrito guardado.
     *
     * @returns {Array} El carrito, o un arreglo vacío si no hay nada guardado
     */
    getCarrito() {
        const data = localStorage.getItem(this.key);
        if(data === null) {
            return [];
        }
        return JSON.parse(atob(data));
    }
}

// Una sola instancia que comparten todas las páginas
export const storage = new CarritoStorage();
