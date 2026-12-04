import { cart, getCartTotal, removeFromCart, clearCart, getCartUnitCount, saveCart } from '../core/cart-state.js';
import { sendCheckout } from '../services/api.js';
import { cartItemTemplate, emptyCartTemplate } from '../templates.js';

/**
 * ============================================================
 *  cart.js — Controlador de cart.html (el carrito)
 * ============================================================
 */

// Referencias a elementos del DOM
const cartItemContainer = document.getElementById('cart-items-container');
const summaryTotal = document.getElementById('summary-total');
const summaryCount = document.getElementById('summary-count');
const checkoutForm = document.getElementById('checkout-form-page');
const confirmBtn = document.getElementById('confirm-btn');
const modal = document.getElementById('checkout-success-modal');
const overlay = document.getElementById('checkout-overlay');
const modalCloseBtn = document.getElementById('modal-close-btn');
const clearCartBtn = document.getElementById('clear-cart-btn');
/**
 * Punto de entrada de la página.
 */
document.addEventListener('DOMContentLoaded', () => {
    renderCartPage();
    setupEventListeners();
});

/**
 * Pinta los productos y el resumen. Se vuelve a llamar después de cada cambio.
 */
function renderCartPage() {
    if (cart.length === 0) {
        cartItemContainer.innerHTML = emptyCartTemplate();
    } else {
        cartItemContainer.innerHTML = cart.map(cartItemTemplate).join('');
    }
    summaryCount.textContent = getCartUnitCount();
    summaryTotal.textContent = `$${getCartTotal()}`;
    lucide.createIcons();
}

/**
 * Registra los eventos de la página.
 */
function setupEventListeners() {
    cartItemContainer.addEventListener('click', (e) => {
        const qtyBtn = e.target.closest('.qty-btn');
        if (qtyBtn) {
            handleQuantityChange(Number(qtyBtn.dataset.id), qtyBtn.classList.contains('plus'));
        }

        const deleteBtn = e.target.closest('.delete-btn');
        if (deleteBtn) {
            handleRemove(Number(deleteBtn.dataset.id));
        }

    });
    clearCartBtn.addEventListener('click', () => {
        if (cart.length === 0) return;

        if (window.confirm('¿Estás seguro que deseas vaciar todo el carrito?')) {
            clearCart();
            renderCartPage();
        }
    });

    checkoutForm.addEventListener('submit', handleCheckout);

    modalCloseBtn.addEventListener('click', () => {
        modal.classList.remove('active');
        overlay.classList.remove('active');
        window.location.href = 'index.html';
    });
}

/**
 * Suma o resta una pieza. No baja de 1: para quitarlo está Eliminar.
 *
 * @param {number} id
 * @param {boolean} isPlus
 */
function handleQuantityChange(id, isPlus) {
    const item = cart.find(i => i.id === id);
    if (!item) return;

    if (isPlus) {
        item.quantity++;
    } else if (item.quantity > 1) {
        item.quantity--;
    }

    saveCart();
    renderCartPage();
}

/**
 * Pregunta antes de quitar el producto.
 *
 * @param {number} id
 */
function handleRemove(id) {
    if (window.confirm('¿Estás seguro que deseas eliminar el producto del carrito?')) {
        removeFromCart(id);
        renderCartPage();
    }
}

/**
 * Confirma la compra: valida, manda el POST y muestra el modal.
 *
 * @param {SubmitEvent} e
 */
async function handleCheckout(e) {
    e.preventDefault();

    if (cart.length === 0) {
        alert('Tu carrito está vacío. Agrega productos antes de confirmar la compra.');
        return;
    }

    const originalText = confirmBtn.textContent;
    confirmBtn.disabled = true;
    confirmBtn.textContent = 'Procesando..';

    try {
        const result = await sendCheckout(cart);
        document.getElementById('modal-transaction-id').textContent = `#${result.id}`;
        document.getElementById('modal-products-count').textContent = getCartUnitCount();

        clearCart();
        renderCartPage();

        modal.classList.add('active');
        overlay.classList.add('active');
    } catch (error) {
        alert('Hubo un error al procesar tu compra. Por favor, intenta de nuevo.');
    } finally {
        confirmBtn.disabled = false;
        confirmBtn.textContent = originalText;
    }
}
