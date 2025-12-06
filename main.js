// ================================================================
// GIOIELLI ARTIGIANALI - MAIN JAVASCRIPT
// Handles all frontend interactions and e-commerce functionality
// ================================================================

// === GLOBAL STATE ===
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

// === PRODUCT DATA ===
const products = [
    {
        id: 'COLL001',
        name: 'Collana Argento Rosa Selvatica',
        category: 'Collane',
        price: 79.90,
        oldPrice: 89.90,
        image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgZmlsbD0iI0Y5RjlGOSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjgwIiBmaWxsPSIjOEI0Nzg5IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIj7wn5KOPC90ZXh0Pjwvc3ZnPg==',
        stock: 15,
        badge: 'sale',
        description: 'Elegante collana in argento 925 con pendente a forma di rosa'
    },
    {
        id: 'BRAC002',
        name: 'Bracciale Oro Giallo 18kt Treccia Veneziana',
        category: 'Bracciali',
        price: 345.00,
        image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgZmlsbD0iI0Y5RjlGOSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjgwIiBmaWxsPSIjRDRBRjM3IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIj7wn5KNPC90ZXh0Pjwvc3ZnPg==',
        stock: 8,
        description: 'Raffinato bracciale in oro giallo 18 carati con design a treccia'
    },
    {
        id: 'OREC003',
        name: 'Orecchini Pendenti Argento Perle d\'Acqua',
        category: 'Orecchini',
        price: 59.90,
        oldPrice: 65.00,
        image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgZmlsbD0iI0Y5RjlGOSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjgwIiBmaWxsPSIjQTU2OUEwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIj7wn5KPPC90ZXh0Pjwvc3ZnPg==',
        stock: 25,
        badge: 'sale',
        description: 'Orecchini pendenti in argento 925 con perle d\'acqua dolce naturali'
    },
    {
        id: 'ANEL004',
        name: 'Anello Solitario Argento Promessa Eterna',
        category: 'Anelli',
        price: 119.00,
        image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgZmlsbD0iI0Y5RjlGOSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjgwIiBmaWxsPSIjQjg3RkI1IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIj7wn5KNPC90ZXh0Pjwvc3ZnPg==',
        stock: 30,
        badge: 'new',
        description: 'Anello solitario in argento 925 con zircone cubico da 1 carato'
    },
    {
        id: 'PEND005',
        name: 'Pendente Oro Rosa Cuore',
        category: 'Collane',
        price: 89.00,
        image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgZmlsbD0iI0Y5RjlGOSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjgwIiBmaWxsPSIjQ0RBNjdCIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIj7wn5KOPC90ZXh0Pjwvc3ZnPg==',
        stock: 20,
        description: 'Elegante pendente a forma di cuore in oro rosa 18kt'
    },
    {
        id: 'SET006',
        name: 'Set Turchese Bohémien - Collana e Orecchini',
        category: 'Set',
        price: 129.90,
        oldPrice: 145.00,
        image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgZmlsbD0iI0Y5RjlGOSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjgwIiBmaWxsPSIjNDBFMEQwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIj7wn5qiPC90ZXh0Pjwvc3ZnPg==',
        stock: 12,
        badge: 'sale',
        description: 'Set coordinato in argento 925 con pietre turchesi naturali'
    }
];

// === DOM READY ===
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Update cart and wishlist counts
    updateCartCount();
    updateWishlistCount();
    
    // Initialize slider
    initSlider();
    
    // Initialize mobile menu
    initMobileMenu();
    
    // Initialize product interactions
    initProductButtons();
    
    // Initialize forms
    initForms();
    
    // Initialize language selector
    initLanguageSelector();
}

// === HERO SLIDER ===
function initSlider() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.slider-dot');
    let currentSlide = 0;
    
    if (slides.length === 0) return;
    
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }
    
    // Auto advance slides
    setInterval(nextSlide, 5000);
    
    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });
}

// === MOBILE MENU ===
function initMobileMenu() {
    const toggle = document.getElementById('mobileMenuToggle');
    const menu = document.getElementById('navMenu');
    
    if (!toggle || !menu) return;
    
    toggle.addEventListener('click', () => {
        menu.classList.toggle('active');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!toggle.contains(e.target) && !menu.contains(e.target)) {
            menu.classList.remove('active');
        }
    });
    
    // Handle dropdown toggle on mobile
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        const link = item.querySelector('.nav-link');
        if (item.querySelector('.dropdown')) {
            link.addEventListener('click', (e) => {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    item.classList.toggle('active');
                }
            });
        }
    });
}

// === PRODUCT INTERACTIONS ===
function initProductButtons() {
    // Add to cart buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = e.currentTarget.dataset.product;
            addToCart(productId);
        });
    });
    
    // Wishlist buttons
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const card = e.currentTarget.closest('.product-card');
            const productId = card.querySelector('.add-to-cart-btn').dataset.product;
            toggleWishlist(productId, e.currentTarget);
        });
    });
}

// === CART FUNCTIONS ===
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity: quantity
        });
    }
    
    saveCart();
    updateCartCount();
    showAlert('Prodotto aggiunto al carrello!', 'success');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    renderCartPage();
}

function updateCartQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, quantity);
        saveCart();
        renderCartPage();
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.querySelectorAll('.header-icon .cart-count').forEach(badge => {
        if (badge.closest('.header-icon').href.includes('cart')) {
            badge.textContent = count;
            badge.style.display = count > 0 ? 'flex' : 'none';
        }
    });
}

function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// === WISHLIST FUNCTIONS ===
function toggleWishlist(productId, button) {
    const index = wishlist.indexOf(productId);
    
    if (index > -1) {
        wishlist.splice(index, 1);
        button.classList.remove('active');
        button.querySelector('i').classList.remove('fas');
        button.querySelector('i').classList.add('far');
    } else {
        wishlist.push(productId);
        button.classList.add('active');
        button.querySelector('i').classList.remove('far');
        button.querySelector('i').classList.add('fas');
    }
    
    saveWishlist();
    updateWishlistCount();
}

function saveWishlist() {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

function updateWishlistCount() {
    const count = wishlist.length;
    document.querySelectorAll('.header-icon .cart-count').forEach(badge => {
        if (badge.closest('.header-icon').href.includes('wishlist')) {
            badge.textContent = count;
            badge.style.display = count > 0 ? 'flex' : 'none';
        }
    });
}

// === FORMS ===
function initForms() {
    // Newsletter form
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterForm.querySelector('input[type="email"]').value;
            console.log('Newsletter subscription:', email);
            showAlert('Grazie per esserti iscritto alla newsletter!', 'success');
            newsletterForm.reset();
        });
    }
    
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            console.log('Contact form submitted');
            showAlert('Messaggio inviato con successo! Ti risponderemo entro 24 ore.', 'success');
            contactForm.reset();
        });
    }
    
    // Checkout form
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            processCheckout();
        });
    }
}

// === LANGUAGE SELECTOR ===
function initLanguageSelector() {
    const selector = document.getElementById('language');
    if (selector) {
        selector.addEventListener('change', (e) => {
            const language = e.target.value;
            console.log('Language changed to:', language);
            // In a real app, this would trigger translation
            showAlert(`Lingua cambiata in: ${e.target.options[e.target.selectedIndex].text}`, 'success');
        });
    }
}

// === CHECKOUT PROCESS ===
function processCheckout() {
    if (cart.length === 0) {
        showAlert('Il carrello è vuoto!', 'error');
        return;
    }
    
    // Simulate order processing
    const orderNumber = 'ORD' + Date.now();
    console.log('Processing order:', orderNumber);
    
    // Clear cart
    cart = [];
    saveCart();
    updateCartCount();
    
    // Show success message and redirect
    showAlert('Ordine completato con successo! Numero ordine: ' + orderNumber, 'success');
    
    setTimeout(() => {
        window.location.href = 'thank-you.html?order=' + orderNumber;
    }, 2000);
}

// === ALERT SYSTEM ===
function showAlert(message, type = 'success') {
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Insert at top of page
    document.body.insertBefore(alert, document.body.firstChild);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        alert.style.opacity = '0';
        setTimeout(() => alert.remove(), 300);
    }, 3000);
}

// === CART PAGE RENDER ===
function renderCartPage() {
    const cartContainer = document.getElementById('cartItems');
    const cartSummary = document.getElementById('cartSummary');
    
    if (!cartContainer) return;
    
    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div style="text-align: center; padding: 60px 20px;">
                <i class="fas fa-shopping-cart" style="font-size: 80px; color: var(--text-light); margin-bottom: 20px;"></i>
                <h2>Il tuo carrello è vuoto</h2>
                <p style="color: var(--text-light); margin: 20px 0;">Aggiungi alcuni prodotti per iniziare lo shopping!</p>
                <a href="../pages/shop.html" class="btn btn-primary">Vai allo Shop</a>
            </div>
        `;
        if (cartSummary) cartSummary.innerHTML = '';
        return;
    }
    
    // Render cart items
    cartContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <p class="cart-item-category">${item.category}</p>
            </div>
            <div class="cart-item-quantity">
                <button class="qty-btn" onclick="updateCartQuantity('${item.id}', ${item.quantity - 1})">-</button>
                <input type="number" value="${item.quantity}" min="1" onchange="updateCartQuantity('${item.id}', parseInt(this.value))">
                <button class="qty-btn" onclick="updateCartQuantity('${item.id}', ${item.quantity + 1})">+</button>
            </div>
            <div class="cart-item-price">€${item.price.toFixed(2)}</div>
            <div class="cart-item-total">€${(item.price * item.quantity).toFixed(2)}</div>
            <button class="cart-item-remove" onclick="removeFromCart('${item.id}')">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
    
    // Render summary
    const subtotal = getCartTotal();
    const shipping = subtotal >= 50 ? 0 : 4.90;
    const total = subtotal + shipping;
    
    if (cartSummary) {
        cartSummary.innerHTML = `
            <h3>Riepilogo Ordine</h3>
            <div class="summary-row">
                <span>Subtotale</span>
                <span>€${subtotal.toFixed(2)}</span>
            </div>
            <div class="summary-row">
                <span>Spedizione</span>
                <span>${shipping === 0 ? 'GRATUITA' : '€' + shipping.toFixed(2)}</span>
            </div>
            <div class="summary-row summary-total">
                <span>Totale</span>
                <span>€${total.toFixed(2)}</span>
            </div>
            <a href="checkout.html" class="btn btn-primary" style="width: 100%; margin-top: 20px;">Procedi al Checkout</a>
            <a href="shop.html" class="btn btn-outline" style="width: 100%; margin-top: 10px;">Continua lo Shopping</a>
        `;
    }
}

// === SHOP PAGE FUNCTIONS ===
function renderShopProducts(filteredProducts = products) {
    const container = document.getElementById('shopProducts');
    if (!container) return;
    
    if (filteredProducts.length === 0) {
        container.innerHTML = '<p style="text-align: center; padding: 40px;">Nessun prodotto trovato</p>';
        return;
    }
    
    container.innerHTML = filteredProducts.map(product => {
        const isInWishlist = wishlist.includes(product.id);
        const badgeHTML = product.badge ? `<span class="product-badge ${product.badge === 'new' ? 'new' : ''}">${product.badge === 'new' ? 'Nuovo' : '-' + Math.round((1 - product.price / product.oldPrice) * 100) + '%'}</span>` : '';
        
        return `
            <div class="product-card">
                <div class="product-image-wrapper">
                    <img src="${product.image}" alt="${product.name}" class="product-image">
                    ${badgeHTML}
                    <button class="wishlist-btn ${isInWishlist ? 'active' : ''}" onclick="toggleWishlistById('${product.id}', this)">
                        <i class="${isInWishlist ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                </div>
                <div class="product-info">
                    <div class="product-category">${product.category}</div>
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-price">
                        <span class="price-current">€${product.price.toFixed(2)}</span>
                        ${product.oldPrice ? `<span class="price-old">€${product.oldPrice.toFixed(2)}</span>` : ''}
                    </div>
                    <div class="product-actions">
                        <button class="add-to-cart-btn" onclick="addToCart('${product.id}')">
                            <i class="fas fa-cart-plus"></i> Aggiungi al Carrello
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function toggleWishlistById(productId, button) {
    toggleWishlist(productId, button);
}

// === FILTER PRODUCTS ===
function filterProducts(category = 'all', sortBy = 'default') {
    let filtered = [...products];
    
    // Filter by category
    if (category !== 'all') {
        filtered = filtered.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }
    
    // Sort
    switch(sortBy) {
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filtered.sort((a, b) => a.name.localeCompare(b.name));
            break;
    }
    
    renderShopProducts(filtered);
}

// === EXPOSE FUNCTIONS TO GLOBAL SCOPE ===
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateCartQuantity = updateCartQuantity;
window.toggleWishlistById = toggleWishlistById;
window.renderCartPage = renderCartPage;
window.renderShopProducts = renderShopProducts;
window.filterProducts = filterProducts;

// === RENDER CART ON CART PAGE ===
if (window.location.pathname.includes('cart.html')) {
    renderCartPage();
}

// === RENDER PRODUCTS ON SHOP PAGE ===
if (window.location.pathname.includes('shop.html')) {
    renderShopProducts();
}

console.log('✅ E-commerce initialized successfully');
