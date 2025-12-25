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
    // 1. Sticky Navigation with Smooth Transition
    // =========================================
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // =========================================
    // 2. Mobile Menu Toggle with Animation
    // =========================================
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('mobile-active');

        // Prevent body scroll when menu is open
        document.body.style.overflow = navLinks.classList.contains('mobile-active') ? 'hidden' : '';
    });

    // Close mobile menu when a link is clicked
    navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('mobile-active');
            document.body.style.overflow = '';
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('mobile-active');
            document.body.style.overflow = '';
        }
    });

    // =========================================
    // 3. Enhanced Scroll Reveal Animation with Stagger
    // =========================================
    const revealElements = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;

        revealElements.forEach((reveal, index) => {
            const elementTop = reveal.getBoundingClientRect().top;

            if (elementTop < windowHeight - elementVisible) {
                // Add staggered delay for elements in the same section
                setTimeout(() => {
                    reveal.classList.add('active');
                }, index * 50); // 50ms delay between each element
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    // Trigger once on load
    setTimeout(revealOnScroll, 100);

    // =========================================
    // 4. Cart Interaction with Badge Animation
    // =========================================
    // =========================================
    // 4. Cart Interaction with Badge Animation
    // =========================================

    // Note: Global Cart logic (badge updates etc) is handled by cart-logic.js
    // This listener purely handles the "Add to Cart" button interaction on the home page

    cartBtns.forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();

            const id = parseInt(this.getAttribute('data-id'));

            // Try explicit window property first, then global variable if necessary
            let data = window.productsData;
            if (!data && typeof productsData !== 'undefined') {
                data = productsData;
            }

            const product = data ? data.find(p => p.id === id) : null;

            if (product) {
                // Check auth before action to prevent "Added!" flash on redirect
                if (!localStorage.getItem('luxe_user')) {
                    const cartSystem = window.Cart || (typeof Cart !== 'undefined' ? Cart : null);
                    if (cartSystem) cartSystem.add(product); // Triggers redirect
                    return;
                }

                // Ensure Cart is available
                const cartSystem = window.Cart || (typeof Cart !== 'undefined' ? Cart : null);
                if (cartSystem) {
                    cartSystem.add(product);
                } else {
                    console.error('Cart Logic not loaded');
                    return;
                }
            } else {
                console.warn('Product not found for ID:', id);
                return;
            }

            // Visual feedback on button
            const originalText = this.innerText;
            this.innerText = 'Added!';
            this.style.backgroundColor = '#333';
            this.style.color = '#fff';

            // Reset button after 1.5s
            setTimeout(() => {
                this.innerText = originalText;
                this.style.backgroundColor = '';
                this.style.color = '';
            }, 1500);
        });
    });

    // =========================================
    // 5. Smooth Scroll for Anchor Links
    // =========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            // Skip if it's just "#"
            if (href === '#') {
                e.preventDefault();
                return;
            }

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();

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

    // =========================================
    // 6. Parallax Effect for Hero Background
    // =========================================
    const hero = document.querySelector('.hero');

    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxSpeed = 0.5;

            if (scrolled < window.innerHeight) {
                hero.style.backgroundPositionY = `${scrolled * parallaxSpeed}px`;
            }
        });
    }

    // =========================================
    // 7. Form Validation with Animation
    // =========================================
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerText;

            // Show loading state
            submitBtn.innerText = 'Sending...';
            submitBtn.disabled = true;

            // Simulate form submission
            setTimeout(() => {
                submitBtn.innerText = '✓ Sent!';
                submitBtn.style.backgroundColor = '#00C853';

                // Reset form
                this.reset();

                // Reset button after 2s
                setTimeout(() => {
                    submitBtn.innerText = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.backgroundColor = '';
                }, 2000);
            }, 1500);
        });
    });

    // =========================================
    // 8. Lazy Loading Images (Performance)
    // =========================================
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));

    // =========================================
    // 9. Active Navigation Link on Scroll
    // =========================================
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinksItems.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

});
