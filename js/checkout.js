// Load checkout items from cart
function loadCheckoutItems() {
    const checkoutItems = document.getElementById('checkoutItems');
    const checkoutSubtotal = document.getElementById('checkoutSubtotal');
    const checkoutShipping = document.getElementById('checkoutShipping');
    const checkoutTotal = document.getElementById('checkoutTotal');
    
    const savedCart = localStorage.getItem('handmadeCart');
    if (!savedCart) {
        window.location.href = 'cart.html';
        return;
    }
    
    const cart = JSON.parse(savedCart);
    let subtotal = 0;
    
    checkoutItems.innerHTML = '';
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        const itemElement = document.createElement('div');
        itemElement.className = 'summary-item';
        itemElement.innerHTML = `
            <div class="item-info">
                <span class="item-name">${item.title} × ${item.quantity}</span>
                <span class="item-price">${formatPrice(item.price)}</span>
            </div>
        `;
        checkoutItems.appendChild(itemElement);
    });
    
    const shipping = 5;
    const total = subtotal + shipping;
    
    checkoutSubtotal.textContent = formatPrice(subtotal);
    checkoutShipping.textContent = formatPrice(shipping);
    checkoutTotal.textContent = formatPrice(total);
}

// Handle payment method selection
function setupPaymentMethods() {
    const paymentMethods = document.querySelectorAll('input[name="payment"]');
    const creditCardForm = document.getElementById('creditCardForm');
    
    paymentMethods.forEach(method => {
        method.addEventListener('change', function() {
            if (this.value === 'credit') {
                creditCardForm.style.display = 'block';
            } else {
                creditCardForm.style.display = 'none';
            }
        });
    });
}

// Form validation and submission
function setupCheckoutForm() {
    const form = document.getElementById('checkoutForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate form
        const fullName = document.getElementById('fullName').value;
        const email = document.getElementById('email').value;
        const address = document.getElementById('address').value;
        
        if (!fullName || !email || !address) {
            alert('Please fill in all required fields');
            return;
        }
        
        // Process order
        processOrder();
    });
}

// Process the order
function processOrder() {
    // In a real app, you would send this to your backend
    const order = {
        items: JSON.parse(localStorage.getItem('handmadeCart')),
        shipping: {
            name: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            zip: document.getElementById('zip').value,
            country: document.getElementById('country').value
        },
        payment: document.querySelector('input[name="payment"]:checked').value,
        total: document.getElementById('checkoutTotal').textContent
    };
    
    // Clear cart
    localStorage.removeItem('handmadeCart');
    updateCartCount();
    
    // Show confirmation (in a real app, redirect to confirmation page)
    alert(`Order placed successfully! Total: ${order.total}`);
    window.location.href = 'index.html';
}

// Initialize checkout page
document.addEventListener('DOMContentLoaded', function() {
    loadCheckoutItems();
    setupPaymentMethods();
    setupCheckoutForm();
});