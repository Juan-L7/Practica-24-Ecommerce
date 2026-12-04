/**
 * ============================================================
 *  templates.js — El HTML de cada tarjeta de la tienda
 * ============================================================
 *
 * El HTML ya está listo. Lo que falta es INYECTAR LOS DATOS:
 * cambia cada texto en MAYÚSCULAS por el dato real usando ${ }.
 *
 *   Ejemplo:   <h3>TITULO</h3>   →   <h3>${product.title}</h3>
 *
 * Los datos vienen de DummyJSON:
 *   product → { id, title, price, thumbnail, ... }
 *   item    → el mismo producto + quantity (así se guarda en el carrito)
 */

/** Convierte 12.5 en "$12.50". Úsala para todos los PRECIOS. */
const formatPrice = (amount) => `$${amount.toFixed(2)}`;

/**
 * Tarjeta de un producto del catálogo.
 * Se inyecta en #products-grid.
 *
 */
export const productCardTemplate = (product) => `
    <div class="product-card">
        <div class="sale-badge">Oferta</div>
        <img src="${product.thumbnail}" alt="${product.title}" class="product-image">
        <div class="product-info">
            <h3>${product.title}</h3>
            <div class="price-container">
                <span class="old-price">${formatPrice(product.price * 1.25)}</span>
                <span class="product-price">${formatPrice(product.price)}</span>
            </div>
            <button class="btn-primary add-to-cart-btn" data-id="${product.id}">
                Agregar al carrito
            </button>
        </div>
    </div>
`;

/**
 * Renglón de un producto en el carrito.
 * Se inyecta en #cart-items-container.
 *
 */
export const cartItemTemplate = (item) => `
    <div class="cart-item">
        <img src="${item.thumbnail}" alt="${item.title}">
        <div class="cart-item-info">
            <h4>${item.title}</h4>
            <p>${formatPrice(item.price)} c/u</p>
            <div class="quantity-controls">
                <button class="qty-btn minus" data-id="${item.id}">-</button>
                <span class="qty-value">${item.quantity}</span>
                <button class="qty-btn plus" data-id="${item.id}">+</button>
            </div>
        </div>
        <div class="cart-item-subtotal">
            <p>Subtotal: ${formatPrice(item.price * item.quantity)}</p>
            <button class="delete-btn" data-id="${item.id}">
                <i data-lucide="trash-2"></i> Eliminar
            </button>
        </div>
    </div>
`;

/** Mensaje cuando el carrito está vacío. Úsalo tal cual. */
export const emptyCartTemplate = () => `
    <div style="text-align: center; padding: 3rem;">
        <p style="color: var(--text-muted); margin-bottom: 1.5rem;">Tu carrito está vacío.</p>
        <a href="index.html" class="btn-primary" style="text-decoration: none;">Ir a comprar</a>
    </div>
`;

/** Mensaje cuando el buscador no encuentra nada. Úsalo tal cual. */
export const noResultsTemplate = () => `
    <div class="loader">No se encontraron productos con esa búsqueda</div>
`;
