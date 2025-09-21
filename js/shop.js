 // Initialize shop page
function initShopPage() {
    // Check for category in URL
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category') || 'all';
    
    renderProducts(category);
    setupCategoryTabs(category);
    setupSorting();
    setupPagination();
    setupProductEventListeners(document.getElementById('productsGrid'));
}

// Render products with filtering and sorting
function renderProducts(filter = 'all', sort = 'featured') {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    let filteredProducts = [...products];
    
    // Filter by category
    if (filter !== 'all') {
        filteredProducts = filteredProducts.filter(product => product.category === filter);
    }
    
    // Sort products
    switch (sort) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'newest':
            // Assuming newer products have higher IDs
            filteredProducts.sort((a, b) => b.id - a.id);
            break;
        case 'popular':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
        default:
            // Featured first
            filteredProducts.sort((a, b) => b.featured - a.featured);
    }
    
    // read data from json file
//     const obj = require('./products.json');
// console.log(obj);

// shop.js

// document.addEventListener('DOMContentLoaded', initShopPage);

// async function initShopPage() {
//   try {
//     // جبنا الملف كـ HTTP request
//     const response = await fetch('./products.json');
//     if (!response.ok) throw new Error('Network response was not OK');
    
//     const products = await response.json();  // حولناه لـ Array of objects
//     console.log(products);
//     renderProducts(products);
//   } catch (error) {
//     console.error('Error loading products:', error);
//   }
// }
// initShopPage()

// function renderProducts(products) {
//   const container = document.getElementById('featuredProducts');
//   container.innerHTML = ''; // نظّف الحاوية قبل العرض

//   products.forEach(p => {
//     const card = document.createElement('div');
//     card.className = 'product-card';
//     card.innerHTML = `
//       <img src="${p.image}" alt="${p.title}">
//       <h3>${p.title}</h3>
//       <p>${p.price}$</p>
//     `;
//     container.appendChild(card);
//   });
// }

    
    function fetchJSONData() {
    fetch('./products.json')
        .then(response => {
            if (!response.ok) throw new Error('Network response was not OK');
            return response.json();
        })
        .then(data => renderProducts(data))
        .catch(error => {
            if (error.name === 'SyntaxError') {
                console.error('Error parsing products.json:', error);
            } else {
                console.error('Error loading products.json:', error);
            }
        });
}

fetchJSONData();

    productsGrid.innerHTML = filteredProducts.map(product => {
        return `
            <div class="product-card" data-id="${product.id}" data-category="${product.category}">
                ${product.rating >= 4.5 ? '<span class="product-badge">Popular</span>' : ''}
                <img src="${product.image}" alt="${product.title}" class="product-img">
                <div class="product-info">
                    <h3 class="product-title">${product.title}</h3>
                    <div class="product-meta">
                        <span class="product-rating">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</span>
                        <span class="product-reviews">(${product.reviews})</span>
                    </div>
                    <p class="product-price" data-price="${product.price}">${formatPrice(product.price)}</p>
                    <div class="quantity-controls">
                        <button class="quantity-btn minus">-</button>
                        <input type="number" class="quantity-input" value="1" min="1">
                        <button class="quantity-btn plus">+</button>
                    </div>
                    <button class="add-to-cart-btn" 
                            data-id="${product.id}"
                            data-title="${product.title.replace(/"/g, '&quot;')}"
                            data-price="${product.price}"
                            data-image="${product.image}">
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// Setup category tabs
function setupCategoryTabs(activeCategory = 'all') {
    const categoryTabs = document.getElementById('productCategories');
    if (!categoryTabs) return;
    
    // Get unique categories
    const categories = ['all', ...new Set(products.map(product => product.category))];
    
    categoryTabs.innerHTML = categories.map(category => {
        const displayName = category.charAt(0).toUpperCase() + category.slice(1);
        return `
            <button class="category-tab ${category === activeCategory ? 'active' : ''}" 
                    data-category="${category}" 
                    onclick="filterProducts('${category}')">
                ${displayName}
            </button>
        `;
    }).join('');
}

// Filter products by category
function filterProducts(category) {
    const sortBy = document.getElementById('sortBy').value;
    renderProducts(category, sortBy);
    
    // Update active tab
    document.querySelectorAll('.category-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.category === category);
    });
    
    // Update URL without reload
    const url = new URL(window.location);
    if (category === 'all') {
        url.searchParams.delete('category');
    } else {
        url.searchParams.set('category', category);
    }
    window.history.pushState({}, '', url);
}

// Setup sorting
function setupSorting() {
    const sortBy = document.getElementById('sortBy');
    if (!sortBy) return;
    
    sortBy.addEventListener('change', function() {
        const activeTab = document.querySelector('.category-tab.active');
        const currentCategory = activeTab ? activeTab.dataset.category : 'all';
        renderProducts(currentCategory, this.value);
    });
}

// Setup pagination (basic implementation)
function setupPagination() {
    // In a real app, this would handle pagination with server-side data
    // For this demo, we'll just show static pagination controls
    const paginationBtns = document.querySelectorAll('.pagination-btn');
    const pageNumbers = document.querySelectorAll('.page-number');
    
    paginationBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.classList.contains('prev')) {
                // Previous page logic
            } else if (this.classList.contains('next')) {
                // Next page logic
            }
        });
    });
    
    pageNumbers.forEach(number => {
        number.addEventListener('click', function() {
            document.querySelector('.page-number.active').classList.remove('active');
            this.classList.add('active');
            // Load page logic
        });
    });
}

// Setup event listeners for products
function setupProductEventListeners(container) {
    if (!container) return;
    
    // Handle quantity changes
    container.addEventListener('click', function(e) {
        if (e.target.classList.contains('minus')) {
            const input = e.target.nextElementSibling;
            input.stepDown();
        } else if (e.target.classList.contains('plus')) {
            const input = e.target.previousElementSibling;
            input.stepUp();
        }
    });
    
    // Handle add to cart
    container.addEventListener('click', function(e) {
        const addToCartBtn = e.target.closest('.add-to-cart-btn');
        if (!addToCartBtn) return;
        
        const productId = parseInt(addToCartBtn.dataset.id);
        const title = addToCartBtn.dataset.title;
        const price = parseFloat(addToCartBtn.dataset.price);
        const image = addToCartBtn.dataset.image;
        const quantity = parseInt(addToCartBtn.closest('.product-info').querySelector('.quantity-input').value) || 1;
        
        addToCart(productId, title, price, image, quantity);
    });
}

// Initialize shop page
document.addEventListener('DOMContentLoaded', initShopPage);

















// Add to product page initialization
function initProductPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (productId) {
        loadProductDetails(productId);
        setupCommentForm(productId);
    }
}

function loadProductDetails(productId) {
    fetch('js/data.json')
        .then(response => response.json())
        .then(data => {
            const product = data.products.find(p => p.id == productId);
            if (product) {
                // Display product details
                document.getElementById('productTitle').textContent = product.title;
                // ... other product details
                
                // Display comments
                const commentsContainer = document.getElementById('productComments');
                if (product.comments && product.comments.length > 0) {
                    commentsContainer.innerHTML = product.comments.map(comment => `
                        <div class="product-comment">
                            <div class="comment-meta">
                                <span class="comment-author">${comment.name}</span>
                                <span class="comment-date">${new Date(comment.date).toLocaleDateString()}</span>
                                <span class="comment-rating">${'★'.repeat(comment.rating)}${'☆'.repeat(5 - comment.rating)}</span>
                            </div>
                            <p class="comment-text">${comment.comment}</p>
                        </div>
                    `).join('');
                } else {
                    commentsContainer.innerHTML = '<p>No reviews yet. Be the first to review this product!</p>';
                }
            }
        });
}

function setupCommentForm(productId) {
    const form = document.getElementById('commentForm');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('commentName').value;
        const email = document.getElementById('commentEmail').value;
        const rating = document.querySelector('input[name="rating"]:checked').value;
        const comment = document.getElementById('commentText').value;
        
        if (!name || !comment || !rating) {
            alert('Please fill in all required fields');
            return;
        }
        
        const newComment = {
            id: Date.now(),
            name,
            email,
            rating: parseInt(rating),
            comment,
            date: new Date().toISOString().split('T')[0]
        };
        
        // In a real app, you would send this to your backend
        // For this demo, we'll update the local JSON data
        fetch('js/data.json')
            .then(response => response.json())
            .then(data => {
                const product = data.products.find(p => p.id == productId);
                if (product) {
                    product.comments = product.comments || [];
                    product.comments.push(newComment);
                    
                    // Also add to global comments
                    data.comments.push(newComment);
                    
                    // In a real app, you would save this to your database
                    // For this demo, we'll just show a success message
                    alert('Thank you for your review!');
                    form.reset();
                    loadProductDetails(productId);
                }
            });
    });
}