/**
 * URL base de DummyJSON (API pública de prueba, no necesita token)
 */
const API_URL = 'https://dummyjson.com';

/**
 * ============================================================
 *  api.js — Comunicación con DummyJSON
 * ============================================================
 *
 *   GET  /products/category/beauty → { products: [...], total, skip, limit }
 *   POST /carts/add                → { userId, products: [{ id, quantity }] }
 */

/**
 * Obtiene los productos de belleza del catálogo.
 *
 * @returns {Promise<Array>} Los productos; si algo falla, un arreglo vacío
 */
export async function obtenerProductos() {
    try {
        const response = await fetch(`https://dummyjson.com/products/category/beauty`,{
            method: 'GET',
        })
        if (!response.ok) {
            return [];
        }
        const data = await response.json();
        return data.products
    }
    catch (error) {
        console.error(error);
        return [];
    }
}

/**
 * Manda el pedido a la API (DummyJSON lo simula: no guarda nada de verdad).
 *
 * @param {Array} cartData - El carrito: productos con su quantity
 * @returns {Promise<Object>} El carrito creado por la API (trae su id)
 */
export async function sendCheckout(cartData) {
    try {
        const response = await fetch(
            `https://dummyjson.com/carts/add`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    userId: 1,
                    products: cartData.map(item => ({ id: item.id, quantity: item.quantity }))
                })})

        if (!response.ok) {
            throw new Error('Ocurrió un error al procesar la compra en el servidor.');
        }
        return response.json();
    }
    catch (error) {
        console.error(error);
        throw new Error('Ocurrió un error al procesar la compra en el servidor.');
    }

}
