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

    // Mock Data (Source of Truth)
    const products = [
        {
            id: 1,
            name: "Linen Blend Jacket",
            price: 120.00,
            category: "Jackets",
            image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1936&auto=format&fit=crop"
        },
        {
            id: 2,
            name: "Essential Cotton Tee",
            price: 45.00,
            category: "Tops",
            image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1964&auto=format&fit=crop"
        },
        {
            id: 3,
            name: "Slim Fit Trousers",
            price: 95.00,
            category: "Bottoms",
            image: "https://images.unsplash.com/photo-1620799140408-ed5341cd2431?q=80&w=2072&auto=format&fit=crop"
        },
        {
            id: 4,
            name: "Summer Oxford Shirt",
            price: 85.00,
            category: "Tops",
            image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1888&auto=format&fit=crop"
        },
        {
            id: 5,
            name: "Premium Denim Jeans",
            price: 110.00,
            category: "Bottoms",
            image: "https://images.unsplash.com/photo-1542272617-08f08375810c?q=80&w=2070&auto=format&fit=crop"
        },
        {
            id: 6,
            name: "Wool Knit Sweater",
            price: 135.00,
            category: "Tops",
            image: "https://images.unsplash.com/photo-1624835655700-1dce2a59a933?q=80&w=2070&auto=format&fit=crop"
        },
        {
            id: 7,
            name: "Classic Beige Coat",
            price: 250.00,
            category: "Outerwear",
            image: "https://images.unsplash.com/photo-1544923246-77307dd654cb?q=80&w=1887&auto=format&fit=crop"
        },
        {
            id: 8,
            name: "Casual Leather Sneakers",
            price: 160.00,
            category: "Footwear",
            image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=2012&auto=format&fit=crop"
        }
    ];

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
            card.className = 'product-card reveal active'; // 'active' to skip scroll animation reliance
            card.style.animationDelay = `${index * 50}ms`; // Staggered fade in

            card.innerHTML = `
                <div class="product-img">
                    <img src="${product.image}" alt="${product.name}">
                    <button class="add-to-cart">Add to Cart</button>
                </div>
                <div class="product-info">
                    <h4>${product.name}</h4>
                    <p class="price">$${product.price.toFixed(2)}</p>
                </div>
            `;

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
