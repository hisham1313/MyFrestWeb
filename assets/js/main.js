/**
 * Main JavaScript File
 * Handles detailed interactions and animations
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // Selectors
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links li a');
    const cartBtns = document.querySelectorAll('.add-to-cart');
    const cartBadge = document.querySelector('.badge');
    
    // =========================================
    // 1. Sticky Navigation
    // =========================================
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // =========================================
    // 2. Mobile Menu Toggle
    // =========================================
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('mobile-active');
    });

    // Close mobile menu when a link is clicked
    navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('mobile-active');
        });
    });

    // =========================================
    // 3. Scroll Reveal Animation
    // =========================================
    const revealElements = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;

        revealElements.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    // Trigger once on load
    revealOnScroll();

    // =========================================
    // 4. Simple Cart Interaction
    // =========================================
    let cartCount = 0;

    cartBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Visual feedback
            const originalText = this.innerText;
            this.innerText = 'Added!';
            this.style.backgroundColor = '#333';
            
            // Increment counter
            cartCount++;
            cartBadge.innerText = cartCount;

            // Reset button after 1.5s
            setTimeout(() => {
                this.innerText = originalText;
                this.style.backgroundColor = '';
            }, 1500);
        });
    });

    // =========================================
    // 5. Smooth Scroll for Anchor Links
    // =========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                // Account for fixed header height
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

});
