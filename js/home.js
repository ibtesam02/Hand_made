
// Slider Initialization

function initSlider() {
    const slider = document.querySelector('.slider');
    const slides = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    let currentSlide = 0;
    let slideInterval;
    const slideDuration = 5000; // 5 seconds

    function updateSlider() {
        slider.style.transform = `translateX(-${currentSlide * 100}%)`;

        slides.forEach((slide, index) => {
            slide.classList.toggle('active', index === currentSlide);
        });

        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === currentSlide);
        });
    }

    function goToSlide(index) {
        currentSlide = (index + slides.length) % slides.length;
        updateSlider();
        resetSlideShow();
    }

    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    function prevSlide() {
        goToSlide(currentSlide - 1);
    }

    function startSlideShow() {
        slideInterval = setInterval(nextSlide, slideDuration);
    }

    function resetSlideShow() {
        clearInterval(slideInterval);
        startSlideShow();
    }

    function handleScroll() {
        const navbar = document.getElementById('navbar');
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    }

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', prevSlide);
        nextBtn.addEventListener('click', nextSlide);
    }

    indicators.forEach(indicator => {
        indicator.addEventListener('click', function () {
            const slideIndex = parseInt(this.getAttribute('data-slide'));
            goToSlide(slideIndex);
        });
    });

    const sliderContainer = document.querySelector('.slider-container');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', () => clearInterval(slideInterval));
        sliderContainer.addEventListener('mouseleave', () => startSlideShow());
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') prevSlide();
        else if (e.key === 'ArrowRight') nextSlide();
    });

    window.addEventListener('scroll', handleScroll);

    updateSlider();
    startSlideShow();
}


// Reviews Slider Initialization

function initReviewsSlider() {
    const reviewsSlider = document.getElementById('reviewsSlider');
    if (!reviewsSlider) return;

    const reviewCards = reviews.map(review => `
        <div class="review-card">
            <div class="review-header">
                <img src="${review.avatar}" alt="${review.author}" class="review-avatar">
                <div>
                    <div class="review-author">${review.author}</div>
                    <div class="review-rating">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</div>
                </div>
            </div>
            <p class="review-text">${review.text}</p>
        </div>
    `).join('');

    reviewsSlider.innerHTML = reviewCards;

    const reviewsPrev = document.querySelector('.reviews-prev');
    const reviewsNext = document.querySelector('.reviews-next');
    let currentReview = 0;
    const cardWidth = 350;
    const cardMargin = 30;

    function updateReviewsSlider() {
        const offset = -currentReview * (cardWidth + cardMargin);
        reviewsSlider.style.transform = `translateX(${offset}px)`;
    }

    function nextReview() {
        const maxReviews = reviews.length - 3;
        currentReview = currentReview < maxReviews ? currentReview + 1 : 0;
        updateReviewsSlider();
    }

    function prevReview() {
        const maxReviews = reviews.length - 3;
        currentReview = currentReview > 0 ? currentReview - 1 : maxReviews;
        updateReviewsSlider();
    }

    let isDragging = false;
    let startPos = 0;
    let currentTranslate = 0;
    let prevTranslate = 0;
    let animationID;

    function dragStart(e) {
        startPos = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX;
        isDragging = true;
        reviewsSlider.style.cursor = 'grabbing';
        reviewsSlider.style.transition = 'none';
        animationID = requestAnimationFrame(animation);
    }

    function drag(e) {
        if (!isDragging) return;
        const currentPosition = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX;
        const diff = currentPosition - startPos;
        currentTranslate = prevTranslate + diff;
        reviewsSlider.style.transform = `translateX(${currentTranslate}px)`;
    }

    function dragEnd() {
        if (!isDragging) return;
        isDragging = false;
        cancelAnimationFrame(animationID);
        reviewsSlider.style.cursor = 'grab';
        reviewsSlider.style.transition = 'transform 0.5s ease';

        const movedBy = currentTranslate - prevTranslate;

        if (movedBy < -100) nextReview();
        else if (movedBy > 100) prevReview();

        updateReviewsSlider();
    }

    function animation() {
        reviewsSlider.style.transform = `translateX(${currentTranslate}px)`;
        animationID = requestAnimationFrame(animation);
    }

    reviewsSlider.addEventListener('mousedown', dragStart);
    reviewsSlider.addEventListener('touchstart', dragStart);
    reviewsSlider.addEventListener('mousemove', drag);
    reviewsSlider.addEventListener('touchmove', drag);
    reviewsSlider.addEventListener('mouseup', dragEnd);
    reviewsSlider.addEventListener('mouseleave', dragEnd);
    reviewsSlider.addEventListener('touchend', dragEnd);

    if (reviewsPrev) reviewsPrev.addEventListener('click', prevReview);
    if (reviewsNext) reviewsNext.addEventListener('click', nextReview);

    updateReviewsSlider();
}

//counter


  const counters = document.querySelectorAll('.counter-number');
  const speed = 100;

  counters.forEach(counter => {
    const updateCount = () => {
      const target = +counter.getAttribute('data-target');
      const count = +counter.innerText;
      const increment = target / speed;

      if (count < target) {
        counter.innerText = Math.ceil(count + increment);
        setTimeout(updateCount, 20);
      } else {
        counter.innerText = target;
      }
    };

    updateCount();
  });



// Load Featured Products
function loadFeaturedProducts() {
    const featuredGrid = document.getElementById('featuredProducts');
    if (!featuredGrid) return;

    const featuredProducts = products.filter(product => product.featured);

    featuredGrid.innerHTML = featuredProducts.map(product => `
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
    `).join('');

    setupProductEventListeners(featuredGrid);
}


// Product Event Listeners

function setupProductEventListeners(container) {
    container.addEventListener('click', function (e) {
        if (e.target.classList.contains('minus')) {
            const input = e.target.nextElementSibling;
            input.stepDown();
        } else if (e.target.classList.contains('plus')) {
            const input = e.target.previousElementSibling;
            input.stepUp();
        }
    });

    container.addEventListener('click', function (e) {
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


// Load Recent Comments

function loadRecentComments() {
    fetch('js/products.json')
        .then(response => response.json())
        .then(data => {
            const recentComments = data.comments.slice(-3).reverse();
            const commentsContainer = document.getElementById('recentComments');

            if (!commentsContainer) return;

            if (recentComments.length > 0) {
                commentsContainer.innerHTML = recentComments.map(comment => `
                    <div class="comment-card">
                        <div class="comment-header">
                            <span class="comment-author">${comment.name}</span>
                            <span class="comment-date">${new Date(comment.date).toLocaleDateString()}</span>
                        </div>
                        <p class="comment-text">${comment.comment}</p>
                        <div class="comment-rating">${'★'.repeat(comment.rating)}${'☆'.repeat(5 - comment.rating)}</div>
                    </div>
                `).join('');
            } else {
                commentsContainer.innerHTML = '<p>No comments yet. Be the first to review!</p>';
            }
        })
        .catch(error => {
            console.error('Error loading comments:', error);
        });
}


// DOM Content Loaded

document.addEventListener('DOMContentLoaded', function () {
    initSlider();
    initReviewsSlider();
    loadFeaturedProducts();
    loadRecentComments();
});
