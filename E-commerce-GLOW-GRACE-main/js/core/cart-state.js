import { storage } from '../services/storage.js';

/**
 * ============================================================
 *  cart-state.js — El estado del carrito
 * ============================================================
 *
 * Aquí vive el arreglo `cart` y todas las funciones que lo cambian.
 *
 * REGLA: modifica el arreglo EN SU LUGAR (push, splice, length = 0).
 * Nunca hagas `cart = [...]`: las otras páginas dejarían de ver los cambios.
 */

// Al cargar la página el carrito arranca con lo que había en localStorage
export const cart = storage.getCarrito();

/**
 * Agrega un producto. Si ya estaba, sólo le suma 1 a la cantidad.
 *
 * @param {Object} product - El producto tal cual viene de la API
 */
export function addToCart(product) {
    const existente = cart.find(i => i.id === product.id)
    if(existente){
        existente.quantity++
    }else {
        cart.push({...product,quantity: 1});
    }
    saveCart();
}

/** Guarda el carrito en localStorage. Se llama después de cada cambio. */
export function saveCart() {
    storage.setCarrito(cart);
}

/**
 * Quita un producto del carrito.
 *
 * @param {number} productId
 */
export function removeFromCart(productId) {
    const encontrado = cart.findIndex(item => item.id === productId);
    if(encontrado !== -1) {
        cart.splice(encontrado, 1)
    }
    saveCart()
}

/** Vacía el carrito (después de comprar). */
export function clearCart() {
    cart.length = 0
    saveCart()
}

/**
 * Total a pagar: precio × cantidad de cada producto.
 *
 * @returns {string} El total con dos decimales, ej. "45.97"
 */
export function getCartTotal() {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
}

/**
 * Cuántas piezas hay en total (no cuántos productos distintos).
 *
 * @returns {number}
 */
export function getCartUnitCount() {
    return cart.reduce((count, item) => count + item.quantity, 0);
}
