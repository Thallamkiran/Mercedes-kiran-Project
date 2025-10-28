document.addEventListener('DOMContentLoaded', () => {
    // 1. Get product data saved from script.js
    const catalogString = localStorage.getItem('products_catalog');
    const allProducts = catalogString ? JSON.parse(catalogString) : []; 
    const productListContainer = document.getElementById('product-list');
    const toggleButtons = document.querySelectorAll('.sub-brand-toggles .brand-tab');

    // Helper function to format price
    const formatPrice = (amount) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(amount);
    };

    // 2. Function to Render Product Cards
    function renderProducts(filteredProducts) {
        if (!productListContainer) return;
        productListContainer.innerHTML = '';
        
        if (filteredProducts.length === 0) {
            productListContainer.innerHTML = '<p style="text-align: center; width: 100%; padding: 40px 0;">No models found in this category.</p>';
            return;
        }

        filteredProducts.forEach(product => {
            const detailUrl = `product-detail.html?id=${product.id}`;

            const cardHTML = `
                <div class="product-card">
                    <img src="${product.image}" alt="${product.name}">
                    <div class="product-details">
                        <h3 class="product-title">${product.name}</h3>
                        <p class="product-category">${product.category}</p>
                        <p class="product-price">${formatPrice(product.price)}</p>
                        
                        <a href="${detailUrl}" class="card-cta-blue">View Details</a>
                        <button 
                            class="add-to-cart-btn" 
                            onclick="addToCart('${product.id}', '${product.name}')"
                        >
                            <i class="fas fa-shopping-cart"></i> Add to Cart
                        </button>
                    </div>
                </div>
            `;
            productListContainer.innerHTML += cardHTML;
        });
    }

    // 3. Filtering and Styling Logic (Central function)
    window.filterProducts = function(category) {
        // Filter the products based on the category passed
        const filtered = (category === 'All')
            ? allProducts
            : allProducts.filter(p => p.category === category);

        renderProducts(filtered);

        // Update the active button style
        toggleButtons.forEach(button => {
            button.classList.remove('active');
            
            let buttonText = button.textContent.trim();
            
            // Logic to handle button activation based on category
            if (category === 'All' && buttonText === 'All Models') {
                 button.classList.add('active');
            } else if (category === 'Luxury' && buttonText === 'Luxury') {
                 button.classList.add('active');
            } else if (category === 'Performance' && buttonText === 'Performance') {
                button.classList.add('active');
            } else if (category === 'Electric' && buttonText === 'Electric') {
                button.classList.add('active');
            }
        });
    }
    
    // 4. Attach Event Listeners to Buttons (This makes the buttons clickable)
    toggleButtons.forEach(button => {
        button.addEventListener('click', () => {
            let categoryText = button.textContent.trim();
            let categoryFilter = 'All'; 

            // Map button text to data category (e.g., 'Luxury' to 'Luxury')
            if (categoryText === 'Luxury') {
                categoryFilter = 'Luxury';
            } else if (categoryText === 'Performance') {
                categoryFilter = 'Performance';
            } else if (categoryText === 'Electric') {
                categoryFilter = 'Electric';
            }
            
            window.filterProducts(categoryFilter);
        });
    });

    // 5. Initial Load (Show 'All Models' by default)
    // This runs the filter and renders all 15 products when the page first loads
    window.filterProducts('All');
});
