/**
 * Search Functionality
 * Handles filtering and rendering of product data.
 */

document.addEventListener('DOMContentLoaded', () => {

    // Helper Selectors
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    const productsGrid = document.getElementById('products-grid');
    const noResults = document.getElementById('no-results');
    const resultsCount = document.getElementById('results-count');
    const tagBtns = document.querySelectorAll('.tag-btn');
    const clearBtn = document.getElementById('clear-search');

    // Use shared data
    const products = window.productsData || [];

    // =========================================
    // 1. Render Function
    // =========================================
    const renderProducts = (items) => {
        // Clear Grid
        productsGrid.innerHTML = '';

        // Handle No Results
        if (items.length === 0) {
            productsGrid.style.display = 'none';
            noResults.classList.remove('hidden');
            resultsCount.innerText = '0 results found';
            return;
        }

        // Show Grid, Hide No Results
        productsGrid.style.display = 'grid';
        noResults.classList.add('hidden');
        resultsCount.innerText = `Showing ${items.length} product${items.length !== 1 ? 's' : ''}`;

        // Create Cards
        items.forEach((product, index) => {
            const card = document.createElement('div');
            card.className = 'product-card reveal active';
            card.style.animationDelay = `${index * 50}ms`;

            card.innerHTML = `
                <div class="product-img">
                    <a href="product.html?id=${product.id}">
                        <img src="${product.image}" alt="${product.name}">
                    </a>
                    <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
                </div>
                <div class="product-info">
                    <h4><a href="product.html?id=${product.id}">${product.name}</a></h4>
                    <p class="price">$${product.price.toFixed(2)}</p>
                </div>
            `;

            // Add to Cart Listener
            const btn = card.querySelector('.add-to-cart');
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation(); // prevent navigation if card has a listener
                Cart.add(product);
            });

            productsGrid.appendChild(card);
        });
    };

    // =========================================
    // 2. Filter Logic
    // =========================================
    const performSearch = () => {
        const query = searchInput.value.toLowerCase().trim();

        if (query === '') {
            // Reset to show all or clear depending on preference. 
            // Lets show all for "Shopping" feel.
            renderProducts(products);
            return;
        }

        const filtered = products.filter(product => {
            return (
                product.name.toLowerCase().includes(query) ||
                product.category.toLowerCase().includes(query)
            );
        });

        renderProducts(filtered);
    };

    // =========================================
    // 3. Event Listeners
    // =========================================

    // Click Search Button
    searchBtn.addEventListener('click', performSearch);

    // Press Enter in Input
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // Optional: Real-time search (uncomment if desired)
    // searchInput.addEventListener('input', performSearch);

    // Tag Buttons
    tagBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const term = btn.getAttribute('data-term');
            searchInput.value = term;
            performSearch();
        });
    });

    // Clear Search
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            searchInput.value = '';
            renderProducts(products);
        });
    }

    // Initial Load
    renderProducts(products);

});
