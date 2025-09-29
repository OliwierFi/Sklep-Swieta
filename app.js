// Christmas E-commerce Store JavaScript
class ChristmasStore {
    constructor() {
        this.cart = [];
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.startChristmasTimer();
        this.createSnowfall();
        this.animateOnScroll();
    }

    setupEventListeners() {
        // Mobile menu toggle
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        const mobileNav = document.querySelector('.nav-mobile');
        
        if (mobileMenuBtn && mobileNav) {
            mobileMenuBtn.addEventListener('click', () => {
                mobileNav.classList.toggle('hidden');
            });
        }

        // Cart modal
        const cartBtn = document.querySelector('.cart-btn');
        const cartModal = document.getElementById('cart-modal');
        const modalClose = document.querySelector('.modal-close');
        
        if (cartBtn) {
            cartBtn.addEventListener('click', () => this.showCart());
        }
        
        if (modalClose) {
            modalClose.addEventListener('click', () => this.hideCart());
        }
        
        if (cartModal) {
            cartModal.addEventListener('click', (e) => {
                if (e.target === cartModal) {
                    this.hideCart();
                }
            });
        }

        // Add to cart buttons
        const addToCartBtns = document.querySelectorAll('.add-to-cart');
        addToCartBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const product = e.target.getAttribute('data-product');
                const price = parseFloat(e.target.getAttribute('data-price'));
                this.addToCart(product, price);
                this.animateAddToCart(e.target);
            });
        });

        // Filter buttons
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const category = e.target.getAttribute('data-category');
                this.filterProducts(category);
                this.updateActiveFilter(e.target);
            });
        });

        // Cart actions
        const clearCartBtn = document.getElementById('clear-cart');
        const checkoutBtn = document.getElementById('checkout');
        
        if (clearCartBtn) {
            clearCartBtn.addEventListener('click', () => this.clearCart());
        }
        
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', () => this.checkout());
        }

        // Smooth scrolling for navigation links
        const navLinks = document.querySelectorAll('a[href^="#"]');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                if (targetId !== '#') {
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        targetElement.scrollIntoView({
                            behavior: 'smooth'
                        });
                    }
                }
                // Close mobile menu if open
                if (mobileNav && !mobileNav.classList.contains('hidden')) {
                    mobileNav.classList.add('hidden');
                }
            });
        });

        // Hero CTA button
        const heroCta = document.querySelector('.hero .btn');
        if (heroCta) {
            heroCta.addEventListener('click', () => {
                document.querySelector('.featured-section').scrollIntoView({
                    behavior: 'smooth'
                });
            });
        }
    }

    // Christmas Countdown Timer
    startChristmasTimer() {
        const updateTimer = () => {
            const now = new Date();
            const currentYear = now.getFullYear();
            let christmas = new Date(currentYear, 11, 25); // December 25th
            
            // If Christmas has passed this year, set it to next year
            if (now > christmas) {
                christmas = new Date(currentYear + 1, 11, 25);
            }
            
            const timeDiff = christmas - now;
            
            const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
            
            const daysEl = document.getElementById('days');
            const hoursEl = document.getElementById('hours');
            const minutesEl = document.getElementById('minutes');
            
            if (daysEl) daysEl.textContent = days;
            if (hoursEl) hoursEl.textContent = hours;
            if (minutesEl) minutesEl.textContent = minutes;
        };
        
        updateTimer();
        setInterval(updateTimer, 60000); // Update every minute
    }

    // Snowfall Animation
    createSnowfall() {
        const snowflakes = ['❄️', '❅', '✦'];
        const createSnowflake = () => {
            const snowflake = document.createElement('div');
            snowflake.className = 'snowflake';
            snowflake.innerHTML = snowflakes[Math.floor(Math.random() * snowflakes.length)];
            snowflake.style.left = Math.random() * 100 + 'vw';
            snowflake.style.animationDuration = Math.random() * 10 + 10 + 's';
            snowflake.style.fontSize = Math.random() * 10 + 10 + 'px';
            snowflake.style.opacity = Math.random() * 0.6 + 0.4;
            
            document.body.appendChild(snowflake);
            
            setTimeout(() => {
                if (snowflake.parentNode) {
                    snowflake.parentNode.removeChild(snowflake);
                }
            }, 20000);
        };
        
        // Create snowflakes periodically
        setInterval(createSnowflake, 2000);
        
        // Create initial snowflakes
        for (let i = 0; i < 5; i++) {
            setTimeout(createSnowflake, i * 500);
        }
    }

    // Shopping Cart Functions
    addToCart(product, price) {
        const existingItem = this.cart.find(item => item.product === product);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({
                product,
                price,
                quantity: 1
            });
        }
        
        this.updateCartCount();
        this.showNotification(`${product} dodany do koszyka!`);
    }

    removeFromCart(product) {
        this.cart = this.cart.filter(item => item.product !== product);
        this.updateCartCount();
        this.updateCartDisplay();
    }

    updateCartCount() {
        const cartCount = document.querySelector('.cart-count');
        if (cartCount) {
            const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
            cartCount.textContent = totalItems;
            
            // Animate cart count
            cartCount.style.transform = 'scale(1.2)';
            setTimeout(() => {
                cartCount.style.transform = 'scale(1)';
            }, 200);
        }
    }

    showCart() {
        const cartModal = document.getElementById('cart-modal');
        if (cartModal) {
            this.updateCartDisplay();
            cartModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }
    }

    hideCart() {
        const cartModal = document.getElementById('cart-modal');
        if (cartModal) {
            cartModal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }
    }

    updateCartDisplay() {
        const cartItems = document.getElementById('cart-items');
        const cartTotal = document.getElementById('cart-total');
        
        if (!cartItems || !cartTotal) return;
        
        if (this.cart.length === 0) {
            cartItems.innerHTML = '<p style="text-align: center; color: #666; padding: 20px;">Twój koszyk jest pusty</p>';
            cartTotal.textContent = '0.00 zł';
            return;
        }
        
        cartItems.innerHTML = this.cart.map(item => `
            <div class="cart-item">
                <div>
                    <strong>${item.product}</strong><br>
                    <small>Ilość: ${item.quantity} x ${item.price.toFixed(2)} zł</small>
                </div>
                <div>
                    <strong>${(item.quantity * item.price).toFixed(2)} zł</strong>
                    <button onclick="store.removeFromCart('${item.product}')" style="
                        background: var(--christmas-red);
                        color: white;
                        border: none;
                        border-radius: 50%;
                        width: 25px;
                        height: 25px;
                        margin-left: 10px;
                        cursor: pointer;
                        font-size: 12px;
                    ">&times;</button>
                </div>
            </div>
        `).join('');
        
        const total = this.cart.reduce((sum, item) => sum + (item.quantity * item.price), 0);
        cartTotal.textContent = `${total.toFixed(2)} zł`;
    }

    clearCart() {
        this.cart = [];
        this.updateCartCount();
        this.updateCartDisplay();
        this.showNotification('Koszyk został wyczyszczony');
    }

    checkout() {
        if (this.cart.length === 0) {
            this.showNotification('Twój koszyk jest pusty!');
            return;
        }
        
        const total = this.cart.reduce((sum, item) => sum + (item.quantity * item.price), 0);
        this.showNotification(`Dziękujemy za zakup! Wartość zamówienia: ${total.toFixed(2)} zł`);
        this.clearCart();
        this.hideCart();
    }

    // Product Filtering
    filterProducts(category) {
        const products = document.querySelectorAll('.product-card');
        
        products.forEach(product => {
            const productCategory = product.getAttribute('data-category');
            
            if (category === 'all' || productCategory === category) {
                product.style.display = 'block';
                // Animate in
                product.style.opacity = '0';
                product.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    product.style.transition = 'all 0.5s ease';
                    product.style.opacity = '1';
                    product.style.transform = 'translateY(0)';
                }, 100);
            } else {
                product.style.transition = 'all 0.3s ease';
                product.style.opacity = '0';
                product.style.transform = 'translateY(-20px)';
                setTimeout(() => {
                    product.style.display = 'none';
                }, 300);
            }
        });
    }

    updateActiveFilter(activeBtn) {
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => btn.classList.remove('active'));
        activeBtn.classList.add('active');
    }

    // Animations
    animateAddToCart(button) {
        const originalText = button.textContent;
        button.textContent = '✓ Dodano!';
        button.style.background = 'var(--christmas-green)';
        
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
        }, 1500);
    }

    animateOnScroll() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);
        
        const animateElements = document.querySelectorAll('.product-card, .featured-section h2');
        animateElements.forEach(el => observer.observe(el));
    }

    // Notification System
    showNotification(message) {
        const notification = document.createElement('div');
        notification.innerHTML = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--christmas-green);
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
            z-index: 10000;
            font-weight: 500;
            max-width: 300px;
            transform: translateX(400px);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Animate out and remove
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    // Search functionality (basic implementation)
    setupSearch() {
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const searchTerm = e.target.value.toLowerCase();
                const products = document.querySelectorAll('.product-card');
                
                products.forEach(product => {
                    const productName = product.querySelector('h3').textContent.toLowerCase();
                    const productDesc = product.querySelector('p').textContent.toLowerCase();
                    
                    if (productName.includes(searchTerm) || productDesc.includes(searchTerm)) {
                        product.style.display = 'block';
                    } else {
                        product.style.display = 'none';
                    }
                });
            });
        }
    }

    // Holiday theme switcher (bonus feature)
    setupThemeSwitcher() {
        const body = document.body;
        const hours = new Date().getHours();
        
        // Add evening theme after 6 PM
        if (hours >= 18 || hours <= 6) {
            body.classList.add('evening-theme');
        }
        
        // Add special Christmas Eve theme on December 24th
        const today = new Date();
        if (today.getMonth() === 11 && today.getDate() === 24) {
            body.classList.add('christmas-eve');
            this.showNotification('🎄 Wesołego Wigilia! 🎄');
        }
        
        // Add Christmas Day theme on December 25th
        if (today.getMonth() === 11 && today.getDate() === 25) {
            body.classList.add('christmas-day');
            this.showNotification('🎅 Wesołych Świąt! 🎁');
        }
    }
}

// Initialize the store when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.store = new ChristmasStore();
    
    // Add some CSS for evening and special day themes
    const style = document.createElement('style');
    style.textContent = `
        .evening-theme {
            --christmas-green: #1B5E20;
            --christmas-red: #B71C1C;
        }
        
        .christmas-eve .hero::before {
            content: "🕯️ ⭐ 🙏 🕯️ ⭐ 🙏 🕯️ ⭐ 🙏 🕯️ ⭐ 🙏";
        }
        
        .christmas-day .hero::before {
            content: "🎅 🎁 🔔 🎅 🎁 🔔 🎅 🎁 🔔 🎅 🎁 🔔";
        }
        
        .animate-in {
            animation: slideInUp 0.6s ease forwards;
        }
        
        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
    
    // Setup theme based on date/time
    window.store.setupThemeSwitcher();
});