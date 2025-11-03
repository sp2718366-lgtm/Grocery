// Fresh Market JavaScript File

// Sample product data
const products = [
    { 
        id: 1, 
        name: 'Fresh Apples', 
        price: 140, 
        icon: '🍎', 
        category: 'Fruits',
        description: 'Crisp and sweet red apples'
    },
    { 
        id: 2, 
        name: 'Organic Bananas', 
        price: 100 , 
        icon: '🍌', 
        category: 'Fruits',
        description: 'Organic yellow bananas'
    },
    { 
        id: 3, 
        name: 'Farm Carrots', 
        price: 250, 
        icon: '🥕', 
        category: 'Vegetables',
        description: 'Fresh farm carrots'
    },
    { 
        id: 4, 
        name: 'Fresh Spinach', 
        price: 240, 
        icon: '🥬', 
        category: 'Vegetables',
        description: 'Organic green spinach'
    },
    { 
        id: 5, 
        name: 'Whole Milk', 
        price: 300, 
        icon: '🥛', 
        category: 'Dairy',
        description: 'Fresh whole milk 1L'
    },
    { 
        id: 6, 
        name: 'Cheddar Cheese', 
        price: 450, 
        icon: '🧀', 
        category: 'Dairy',
        description: 'Aged cheddar cheese'
    },
    { 
        id: 7, 
        name: 'Fresh Bread', 
        price: 50, 
        icon: '🍞', 
        category: 'Bakery',
        description: 'Daily baked white bread'
    },
    { 
        id: 8, 
        name: 'Blueberry Muffins', 
        price: 200, 
        icon: '🧁', 
        category: 'Bakery',
        description: 'Fresh blueberry muffins pack'
    }
];

// Shopping cart array
let cart = [];

// DOM Elements
const cartCounter = document.getElementById('cart-counter');
const productsGrid = document.getElementById('products-grid');
const contactForm = document.getElementById('contact-form');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Main initialization function
function initializeApp() {
    renderProducts();
    setupEventListeners();
    initializeAnimations();
    handleNavbarScroll();
}

// Render products in the grid
function renderProducts() {
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';

    products.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.innerHTML += productCard;
    });
}

// Create individual product card HTML
function createProductCard(product) {
    return `
        <div class="col-lg-3 col-md-6">
            <div class="product-card" data-product-id="${product.id}">
                <div class="product-image">
                    ${product.icon}
                </div>
                <h5>${product.name}</h5>
                <p class="text-muted">${product.category}</p>
                <p class="product-description">${product.description}</p>
                <div class="d-flex justify-content-between align-items-center mt-3">
                    <span class="product-price">${product.price.toFixed(2)}</span>
                    <button class="btn add-to-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-plus"></i> Add
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        showToast('Product not found!', 'error');
        return;
    }

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
        showToast(`${product.name} quantity updated!`, 'info');
    } else {
        cart.push({ ...product, quantity: 1 });
        showToast(`${product.name} added to cart!`, 'success');
    }
    
    updateCartCounter();
    animateCartIcon();
}

// Remove product from cart
function removeFromCart(productId) {
    const productIndex = cart.findIndex(item => item.id === productId);
    
    if (productIndex > -1) {
        const product = cart[productIndex];
        cart.splice(productIndex, 1);
        showToast(`${product.name} removed from cart!`, 'info');
        updateCartCounter();
    }
}

// Update cart quantity
function updateCartQuantity(productId, newQuantity) {
    const product = cart.find(item => item.id === productId);
    
    if (product) {
        if (newQuantity <= 0) {
            removeFromCart(productId);
        } else {
            product.quantity = newQuantity;
            updateCartCounter();
        }
    }
}

// Update cart counter display
function updateCartCounter() {
    if (!cartCounter) return;
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCounter.textContent = totalItems;
    
    // Add pulse animation when items are added
    if (totalItems > 0) {
        cartCounter.classList.add('pulse-animation');
        setTimeout(() => {
            cartCounter.classList.remove('pulse-animation');
        }, 1000);
    }
}

// Animate cart icon when item is added
function animateCartIcon() {
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
        cartIcon.classList.add('bounce');
        setTimeout(() => {
            cartIcon.classList.remove('bounce');
        }, 600);
    }
}

// Get cart total
function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Get cart items count
function getCartItemsCount() {
    return cart.reduce((count, item) => count + item.quantity, 0);
}

// Clear entire cart
function clearCart() {
    cart = [];
    updateCartCounter();
    showToast('Cart cleared!', 'info');
}

// Show toast notification
function showToast(message, type = 'success') {
    const toast = createToastElement(message, type);
    document.body.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);
    
    // Remove toast after delay
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            if (document.body.contains(toast)) {
                document.body.removeChild(toast);
            }
        }, 300);
    }, 3000);
}

// Create toast element
function createToastElement(message, type) {
    const toast = document.createElement('div');
    toast.className = `toast-notification toast-${type}`;
    
    const colors = {
        success: '#2d5a27',
        error: '#dc3545',
        info: '#0dcaf0',
        warning: '#ffc107'
    };
    
    const icons = {
        success: 'fas fa-check-circle',
        error: 'fas fa-exclamation-circle',
        info: 'fas fa-info-circle',
        warning: 'fas fa-exclamation-triangle'
    };
    
    toast.style.cssText = `
        position: fixed;
        top: 100px;
        right: -400px;
        background: ${colors[type] || colors.success};
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        z-index: 9999;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        transition: all 0.3s ease;
        max-width: 350px;
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 500;
    `;
    
    toast.innerHTML = `
        <i class="${icons[type] || icons.success}"></i>
        <span>${message}</span>
    `;
    
    // Add show class style
    const style = document.createElement('style');
    style.textContent = `
        .toast-notification.show {
            right: 20px !important;
        }
        .bounce {
            animation: bounceCart 0.6s ease;
        }
        @keyframes bounceCart {
            0%, 20%, 60%, 100% { transform: translateY(0); }
            40% { transform: translateY(-10px); }
            80% { transform: translateY(-5px); }
        }
        .pulse-animation {
            animation: pulseCounter 1s ease;
        }
        @keyframes pulseCounter {
            0% { transform: scale(1); }
            50% { transform: scale(1.2); }
            100% { transform: scale(1); }
        }
    `;
    
    if (!document.querySelector('#toast-styles')) {
        style.id = 'toast-styles';
        document.head.appendChild(style);
    }
    
    return toast;
}

// Setup event listeners
function setupEventListeners() {
    // Smooth scrolling for navigation links
    setupSmoothScrolling();
    
    // Contact form submission
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    // Navbar collapse on mobile link click
    setupMobileNavigation();
    
    // Add keyboard support for cart
    document.addEventListener('keydown', handleKeyboardShortcuts);
}

// Handle contact form submission
function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const formObject = {};
    
    formData.forEach((value, key) => {
        formObject[key] = value;
    });
    
    // Simulate form submission
    setTimeout(() => {
        showToast('Thank you for your message! We\'ll get back to you soon.', 'success');
        e.target.reset();
    }, 1000);
    
    showToast('Sending message...', 'info');
}

// Setup smooth scrolling for navigation
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Setup mobile navigation
function setupMobileNavigation() {
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                bsCollapse.hide();
            }
        });
    });
}

// Handle keyboard shortcuts
function handleKeyboardShortcuts(e) {
    // Ctrl/Cmd + Shift + C to clear cart
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'C') {
        e.preventDefault();
        if (cart.length > 0) {
            clearCart();
        }
    }
    
    // Escape key to close any open modals or tooltips
    if (e.key === 'Escape') {
        // Could be extended for modal functionality
    }
}

// Initialize animations and scroll effects
function initializeAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                
                // Add staggered animation for product cards
                if (entry.target.classList.contains('product-card')) {
                    const delay = Math.random() * 300;
                    entry.target.style.animationDelay = `${delay}ms`;
                }
            }
        });
    }, observerOptions);

    // Observe all animated elements
    const animatedElements = document.querySelectorAll('.category-card, .product-card, .feature-item');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Handle navbar background change on scroll
function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 50) {
            navbar.style.background = 'linear-gradient(135deg, rgba(45, 90, 39, 0.95), rgba(74, 124, 89, 0.95))';
            navbar.style.backdropFilter = 'blur(10px)';
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.style.background = 'linear-gradient(135deg, var(--primary-green), var(--secondary-green))';
            navbar.style.backdropFilter = 'none';
            navbar.classList.remove('navbar-scrolled');
        }
        
        // Hide/show navbar on scroll (optional)
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down
            navbar.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });
}

// Utility functions
const utils = {
    // Format price
    formatPrice(price) {
        return `$${price.toFixed(2)}`;
    },
    
    // Debounce function
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    // Throttle function
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },
    
    // Local storage helpers (for future use)
    saveToStorage(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
        } catch (e) {
            console.warn('Could not save to localStorage:', e);
        }
    },
    
    loadFromStorage(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            console.warn('Could not load from localStorage:', e);
            return null;
        }
    }
};

// Export functions for global use
window.FreshMarket = {
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    getCartTotal,
    getCartItemsCount,
    cart: () => [...cart], // Return copy of cart
    products: () => [...products], // Return copy of products
    utils
};

// Console welcome message
console.log('🛒 Fresh Market - Grocery Store loaded successfully!');
console.log('Available functions:', Object.keys(window.FreshMarket));