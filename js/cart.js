// Initialize cart page
document.addEventListener('DOMContentLoaded', function() {
    renderCart();
    setupCartEventListeners();
});

// Render cart with optimized DOM updates
function renderCart() {
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const cartSummary = document.getElementById('cartSummary');
    
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        showEmptyCart();
        if (cartSummary) cartSummary.style.display = 'none';
        return;
    }
    
    renderCartItems();
    updateCartTotals();
    loadRecentlyViewed();
}

function showEmptyCart() {
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    cartItemsContainer.innerHTML = `
        <div class="empty-cart">
            <div class="empty-cart-icon"><i class="fas fa-shopping-cart"></i></div>
            <div class="empty-cart-message">Your cart is empty</div>
            <button class="continue-shopping" onclick="window.location.href='shop.html'">
                <i class="fas fa-arrow-left"></i> Continue Shopping
            </button>
        </div>
    `;
}

function renderCartItems() {
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item" data-id="${item.id}">
            <img src="${item.image}" alt="${item.title}" class="cart-item-img">
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.title}</h4>
                <p class="cart-item-price">${formatPrice(item.price)} each</p>
                <div class="cart-item-quantity">
                    <button class="cart-quantity-btn minus">-</button>
                    <input type="number" class="cart-quantity-input" value="${item.quantity}" min="1">
                    <button class="cart-quantity-btn plus">+</button>
                    <button class="remove-item">
                        <i class="fas fa-trash"></i> Remove
                    </button>
                </div>
            </div>
            <div class="cart-item-total">${formatPrice(item.price * item.quantity)}</div>
        </div>
    `).join('');
}

function updateCartTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 5.00;
    const taxRate = 0.1;
    const tax = subtotal * taxRate;
    const total = subtotal + shipping + tax;
    
    if (document.getElementById('cartSubtotal')) {
        document.getElementById('cartSubtotal').textContent = formatPrice(subtotal);
        document.getElementById('cartShipping').textContent = formatPrice(shipping);
        document.getElementById('cartTax').textContent = formatPrice(tax);
        document.getElementById('cartTotal').textContent = formatPrice(total);
    }
}

function setupCartEventListeners() {
    // Event delegation for cart items
    document.addEventListener('click', function(e) {
        const cartItem = e.target.closest('.cart-item');
        if (!cartItem) return;
        
        const itemId = parseInt(cartItem.dataset.id);
        const item = cart.find(item => item.id === itemId);
        if (!item) return;
        
        // Handle quantity changes
        if (e.target.classList.contains('minus')) {
            updateCartItem(itemId, item.quantity - 1);
        } 
        else if (e.target.classList.contains('plus')) {
            updateCartItem(itemId, item.quantity + 1);
        }
        // Handle remove item
        else if (e.target.closest('.remove-item')) {
            removeFromCart(itemId);
        }
    });
    
    // Handle direct input changes
    document.addEventListener('change', function(e) {
        if (e.target.classList.contains('cart-quantity-input')) {
            const cartItem = e.target.closest('.cart-item');
            const itemId = parseInt(cartItem.dataset.id);
            const newQuantity = parseInt(e.target.value) || 1;
            updateCartItem(itemId, newQuantity);
        }
    });
    
    // Proceed to checkout
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length > 0) {
                window.location.href = 'checkout.html';
            } else {
                showNotification('Your cart is empty!');
            }
        });
    }
}

function updateCartItem(itemId, newQuantity) {
    const item = cart.find(item => item.id === itemId);
    if (!item) return;
    
    newQuantity = Math.max(1, newQuantity);
    item.quantity = newQuantity;
    
    if (newQuantity <= 0) {
        cart = cart.filter(item => item.id !== itemId);
    }
    
    saveCart();
    renderCart();
    updateCartCount();
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    saveCart();
    renderCart();
    updateCartCount();
}

function loadRecentlyViewed() {
    const recentlyViewed = document.getElementById('recentlyViewed');
    if (!recentlyViewed) return;
    
    // Get products not in cart
    const cartIds = cart.map(item => item.id);
    const availableProducts = products.filter(product => !cartIds.includes(product.id));
    
    // Display 4 random products
    const randomProducts = [...availableProducts]
        .sort(() => 0.5 - Math.random())
        .slice(0, 4);
    
    recentlyViewed.innerHTML = randomProducts.map(product => `
        <div class="product-card" data-id="${product.id}">
            <img src="${product.image}" alt="${product.title}" class="product-img">
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <p class="product-price" data-price="${product.price}">${formatPrice(product.price)}</p>
                <button class="add-to-cart-btn" 
                    data-id="${product.id}"
                    data-title="${product.title.replace(/"/g, '&quot;')}"
                    data-price="${product.price}"
                    data-image="${product.image}">
                    <i class="fas fa-cart-plus"></i> Add to Cart
                </button>
            </div>
        </div>
    `).join('');
    
    // Setup event listeners for recently viewed items
    setupProductEventListeners(recentlyViewed);
}

// Setup event listeners for products
function setupProductEventListeners(container) {
    if (!container) return;
    
    container.addEventListener('click', function(e) {
        const addToCartBtn = e.target.closest('.add-to-cart-btn');
        if (!addToCartBtn) return;
        
        const productId = parseInt(addToCartBtn.dataset.id);
        const title = addToCartBtn.dataset.title;
        const price = parseFloat(addToCartBtn.dataset.price);
        const image = addToCartBtn.dataset.image;
        
        addToCart(productId, title, price, image);
    });
}