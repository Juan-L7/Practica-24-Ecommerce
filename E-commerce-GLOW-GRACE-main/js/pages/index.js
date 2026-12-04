import { obtenerProductos } from '../services/api.js';
import { addToCart, getCartUnitCount } from '../core/cart-state.js';
import { productCardTemplate, noResultsTemplate } from '../templates.js';

/**
 * ============================================================
 *  index.js — Controlador de index.html (el catálogo)
 * ============================================================
 */

// Todos los productos que regresó la API. El buscador filtra sobre esta lista.
let allProducts = [];

// Referencias a elementos del DOM
const productsGrid = document.getElementById('products-grid');
const searchInput = document.getElementById('product-search');
const cartCounter = document.getElementById('cart-counter');

/**
 * Punto de entrada de la página.
 */
document.addEventListener('DOMContentLoaded', async () => {
    updateCartCounter();
    setupEventListeners();
    allProducts = await obtenerProductos();
    renderProducts(allProducts);
});

/**
 * Pinta una tarjeta por producto.
 *
 * @param {Array} products - Los productos a mostrar (todos o los filtrados)
 */
function renderProducts(products) {
    if (products.length === 0) {
        productsGrid.innerHTML = noResultsTemplate();
        return;
    }
    productsGrid.innerHTML = products.map(productCardTemplate).join('');
}

/**
 * Actualiza la burbuja del carrito en el header.
 */
function updateCartCounter() {
    cartCounter.textContent = getCartUnitCount();
}

/**
 * Registra los eventos de la página.
 */
function setupEventListeners() {
    searchInput.addEventListener('input', (e) => {
        filterProducts(e.target.value);
    });

    productsGrid.addEventListener('click', (e) => {
        const btn = e.target.closest('.add-to-cart-btn');
        if (!btn) return;

        const id = Number(btn.dataset.id);
        const product = allProducts.find(item => item.id === id);
        if (product) {
            addToCart(product);
            updateCartCounter();
        }
    });
}

/**
 * Filtra por título, sin importar mayúsculas.
 *
 * @param {string} filtro - Lo que se escribió en el buscador
 */
function filterProducts(filtro) {
    const texto = filtro.trim().toLowerCase();
    const filtrados = allProducts.filter(product =>
        product.title.toLowerCase().includes(texto)
    );
    renderProducts(filtrados);
}
