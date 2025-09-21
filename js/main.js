// Product data
const products = [
    { id: 1, category: 'pottery', title: 'Ceramic Vase', price: 45, image: 'images/fase.jfif', rating: 4.5, reviews: 24, featured: true },
    { id: 2, category: 'pottery', title: 'Handcrafted Mug', price: 25, image: 'images/mug.jfif', rating: 4.2, reviews: 18, featured: true },
    { id: 3, category: 'textiles', title: 'Woven Blanket', price: 65, image: 'images/textlie2.jfif', rating: 4.8, reviews: 32, featured: true },
    { id: 4, category: 'textiles', title: 'Embroidered Pillow', price: 35, image: 'images/textlie1.jfif', rating: 4.3, reviews: 15, featured: true },
    { id: 5, category: 'covers', title: 'Oak Coffee Tablo', price: 120, image: 'images/cov1.jfif', rating: 4.7, reviews: 28, featured:true },
    { id: 6, category: 'covers', title: 'Carved Bowl', price: 30, image: 'images/cav2.jfif', rating: 4.1, reviews: 12, featured: false },
    // { id: 7, category: 'covers', title: 'Carved Bowl', price: 30, image: 'images/cav4.jfif', rating: 4.1, reviews: 12, featured: false },
    { id: 7, category: 'jewelry', title: 'Silver Necklace', price: 55, image: 'images/f-s.jfif', rating: 4.6, reviews: 21, featured: false },
    { id: 8, category: 'jewelry', title: 'Beaded Bracelet', price: 22, image: 'images/nikle.jfif', rating: 4.0, reviews: 8, featured: false },
    { id: 9, category: 'Decoration', title: 'Decoration carbet', price: 22, image: 'images/dec1.jpeg', rating: 4.0, reviews: 8, featured: false },
    { id: 10, category: 'Decoration', title: 'Decoration table', price: 22, image: 'images/dec2.jpeg', rating: 4.0, reviews: 8, featured: false },
    { id: 11, category: 'Decoration', title: 'Decoration carbet', price: 22, image: 'images/dec3.jpeg', rating: 4.0, reviews: 8, featured: false },
    { id: 12, category: 'Decoration', title: 'Decoration vase', price: 22, image: 'images/dec4.jpeg', rating: 4.0, reviews: 8, featured: false },
    { id: 13, category: 'Decoration', title: 'Decoration carbet', price: 22, image: 'images/dec5.jpeg', rating: 4.0, reviews: 8, featured: false },
    { id: 14, category: 'Decoration', title: 'Decoration table', price: 22, image: 'images/dec6.jpeg', rating: 4.0, reviews: 8, featured: false },
    { id: 15, category: 'Decoration', title: 'Decoration table', price: 22, image: 'images/dec7.jpeg', rating: 4.0, reviews: 8, featured: false },
    { id: 16, category: 'Decoration', title: 'Decoration table', price: 22, image: 'images/dec8.jpeg', rating: 4.0, reviews: 8, featured: false },
    { id: 17, category: 'pottery', title: 'Decorative Plate', price: 28, image: 'images/e.jfif', rating: 4.4, reviews: 16, featured: false },
    { id: 18, category: 'textiles', title: 'Cotton Table Runner', price: 38, image: 'images/couler.jfif', rating: 4.2, reviews: 14, featured: false },
    { id: 19, category: 'jewelry', title: 'Walnut Cutting Board', price: 45, image: 'images/slsela.jfif', rating: 4.5, reviews: 19, featured: false },
    { id: 20, category: 'jewelry', title: 'Rings', price: 48, image: 'images/accesory.jfif', rating: 4.3, reviews: 17, featured: false },
    { id: 21, category: 'Mirror', title: 'traingle Mirror', price: 48, image: 'images/miror.jpeg', rating: 4.3, reviews: 17, featured: false },
    { id: 22, category: 'Mirror', title: 'square Earrings', price: 48, image: 'images/miror4.jpeg', rating: 4.3, reviews: 17, featured: false },
    { id: 23, category: 'Mirror', title: 'square Earrings', price: 48, image: 'images/miror2.jpeg', rating: 4.3, reviews: 17, featured: false },
    { id: 24, category: 'Mirror', title: 'square Earrings', price: 48, image: 'images/miror3.jpeg', rating: 4.3, reviews: 17, featured: false },
    { id: 25, category: 'Decoration', title: 'Gemstone Earrings', price: 48, image: 'images/dec9.jpeg', rating: 4.3, reviews: 17, featured: false }
    
];
// let products = [];

// fetch('js/products.json')
//   .then(res => res.json())
//   .then(data => {
//     products = data;
//     renderProducts(products); // مثال: دالة بتعرض المنتجات
//   });

// Reviews data
const reviews = [
    { id: 1, author: 'Sarah Johnson', rating: 5, text: 'The pottery pieces I purchased are absolutely stunning! The craftsmanship is exceptional and each piece has its own unique character.', avatar: 'https://randomuser.me/api/portraits/women/32.jpg' },
    { id: 2, author: 'Michael Chen', rating: 4, text: 'The wooden furniture is not only beautiful but also incredibly durable. It\'s clear that great care went into selecting the materials and crafting each piece.', avatar: 'https://randomuser.me/api/portraits/men/45.jpg' },
    { id: 3, author: 'Emma Rodriguez', rating: 5, text: 'The textiles are even more vibrant in person than in the photos. The natural dyes create such rich colors, and you can feel the quality in every thread.', avatar: 'https://randomuser.me/api/portraits/women/68.jpg' },
    { id: 4, author: 'David Wilson', rating: 5, text: 'I\'ve been collecting handmade items for years, and these are some of the finest pieces I\'ve seen. The attention to detail is remarkable.', avatar: 'https://randomuser.me/api/portraits/men/22.jpg' },
    { id: 5, author: 'Olivia Smith', rating: 4, text: 'The custom piece I ordered was made exactly to my specifications. The artisan communicated throughout the process and delivered a truly one-of-a-kind item.', avatar: 'https://randomuser.me/api/portraits/women/54.jpg' }
];

// Cart and currency management
let cart = JSON.parse(localStorage.getItem('handmadeCart')) || [];
let currentCurrency = localStorage.getItem('handmadeCurrency') || 'usd';
const exchangeRate = 50; // 1 USD = 50 EGP

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    setupMobileMenu();
    updateCartCount();
    loadCurrencyPreference();
    
    // Set active nav item based on current page
    setActiveNavItem();
});

// Mobile menu toggle
function setupMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.setAttribute('aria-expanded', navLinks.classList.contains('active'));
        });
    }
}

// Set active navigation item
function setActiveNavItem() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === currentPage) {
            item.classList.add('active');
        }
    });
}

// Format price based on current currency
function formatPrice(price) {
    if (currentCurrency === 'egp') {
        return `£${(price * exchangeRate).toFixed(2)}`;
    }
    return `$${price.toFixed(2)}`;
}

// Change currency
function changeCurrency() {
    currentCurrency = document.getElementById('currencySelector').value;
    localStorage.setItem('handmadeCurrency', currentCurrency);
    updateAllPrices();
}

// Load currency preference
function loadCurrencyPreference() {
    const currencySelector = document.getElementById('currencySelector');
    if (!currencySelector) return;
    
    const savedCurrency = localStorage.getItem('handmadeCurrency');
    if (savedCurrency) {
        currentCurrency = savedCurrency;
        currencySelector.value = currentCurrency;
    }
    
    currencySelector.addEventListener('change', changeCurrency);
}

// Update all prices on the page
function updateAllPrices() {
    // Update product prices
    document.querySelectorAll('[data-price]').forEach(el => {
        const price = parseFloat(el.dataset.price);
        el.textContent = formatPrice(price);
    });
    
    // Update cart prices if on cart or checkout page
    if (typeof updateCart === 'function') {
        updateCart();
    }
}

// Update cart count in navigation
function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = count;
    }
}

// Add item to cart
function addToCart(productId, title, price, image, quantity = 1) {
    quantity = parseInt(quantity) || 1;
    
    // Check if item already in cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ 
            id: productId, 
            title, 
            price: parseFloat(price), 
            image, 
            quantity 
        });
    }
    
    saveCart();
    updateCartCount();
    showNotification(`${quantity} ${title}(s) added to cart!`);
    
    // Update cart page if open
    if (typeof renderCart === 'function') {
        renderCart();
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('handmadeCart', JSON.stringify(cart));
    updateCartCount();
}
// Utility function to add a comment
function addComment(productId, commentData) {
    // In a real app, this would be an API call to your backend
    fetch('js/data.json')
        .then(response => response.json())
        .then(data => {
            const product = data.products.find(p => p.id == productId);
            if (product) {
                product.comments = product.comments || [];
                product.comments.push(commentData);
                
                // Also add to global comments
                data.comments.push(commentData);
                
                // Show success message
                showNotification('Thank you for your review!');
                
                // Update the UI
                if (window.location.pathname.includes('product-detail.html')) {
                    loadProductDetails(productId);
                }
            }
        });
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Handle cart icon click
document.addEventListener('click', function(e) {
    if (e.target.closest('.cart-icon')) {
        window.location.href = 'cart.html';
    }
})
/////////////////////
  const themeToggle = document.getElementById('themeToggle');
  const currentTheme = localStorage.getItem('theme');

  
  if (currentTheme === 'dark') {
      document.body.classList.add('dark-mode');
      themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
  }

  themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');

      const isDark = document.body.classList.contains('dark-mode');

    
      themeToggle.innerHTML = isDark
          ? '<i class="fas fa-sun"></i>'
          : '<i class="fas fa-moon"></i>';

      localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }

);