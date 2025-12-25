/**
 * Global Cart Logic
 * Handles localStorage management and global cart events.
 */

const Cart = {
    key: 'luxe_cart',

    get() {
        return JSON.parse(localStorage.getItem(this.key)) || [];
    },

    set(cart) {
        localStorage.setItem(this.key, JSON.stringify(cart));
        this.updateBadge();
    },

    add(product, quantity = 1) {
        // Auth Check
        const user = localStorage.getItem('luxe_user');
        if (!user) {
            // Optional: Show a message before redirecting? 
            // For now, direct redirect as per standard flow.
            window.location.href = 'auth.html';
            return;
        }

        let cart = this.get();
        const existing = cart.find(item => item.id === product.id);

        if (existing) {
            existing.quantity += quantity;
        } else {
            cart.push({ ...product, quantity });
        }

        this.set(cart);
        this.showToast(`Added ${product.name} to cart`);
    },

    remove(id) {
        let cart = this.get();
        cart = cart.filter(item => item.id !== id);
        this.set(cart);
    },

    updateQuantity(id, quantity) {
        let cart = this.get();
        const item = cart.find(item => item.id === id);
        if (item) {
            item.quantity = quantity;
            if (item.quantity <= 0) {
                this.remove(id);
                return;
            }
        }
        this.set(cart);
    },

    clear() {
        localStorage.removeItem(this.key);
        this.updateBadge();
    },

    updateBadge() {
        const cart = this.get();
        const count = cart.reduce((total, item) => total + item.quantity, 0);
        const badges = document.querySelectorAll('.cart-icon .badge');

        badges.forEach(badge => {
            badge.innerText = count;
            // Pulse animation
            badge.classList.add('pulse');
            setTimeout(() => badge.classList.remove('pulse'), 600);
        });
    },

    showToast(message) {
        // Create toast element if it doesn't exist
        let toast = document.querySelector('.cart-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.className = 'cart-toast';
            document.body.appendChild(toast);
        }

        toast.innerText = message;
        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
};

// Ensure global accessibility
window.Cart = Cart;

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    Cart.updateBadge();
});
