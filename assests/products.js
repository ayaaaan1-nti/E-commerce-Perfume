// Load products to the products page
function loadProducts() {
    const womensPerfumes = document.getElementById('womens-perfumes');
    const mensPerfumes = document.getElementById('mens-perfumes');
    const unisexPerfumes = document.getElementById('unisex-perfumes');
    
    if (womensPerfumes && mensPerfumes && unisexPerfumes) {
        womensPerfumes.innerHTML = '';
        mensPerfumes.innerHTML = '';
        unisexPerfumes.innerHTML = '';
        
        products.forEach(product => {
            const productCard = createProductCard(product);
            
            if (product.category === 'women') {
                womensPerfumes.appendChild(productCard);
            } else if (product.category === 'men') {
                mensPerfumes.appendChild(productCard);
            } else {
                unisexPerfumes.appendChild(productCard);
            }
        });
    }
}

// Load featured products to the home page
function loadFeaturedProducts() {
    const featuredProducts = document.getElementById('featured-products');
    
    if (featuredProducts) {
        featuredProducts.innerHTML = '';
        
        // Get first 4 products as featured
        const featured = products.slice(0, 4);
        
        featured.forEach(product => {
            const productCard = createProductCard(product);
            featuredProducts.appendChild(productCard);
        });
    }
}

// Create product card HTML
function createProductCard(product) {
    const col = document.createElement('div');
    col.className = 'col-md-6 col-lg-3';
    
    col.innerHTML = `
        <div class="card product-card h-100">
            <img src="${product.image}" class="card-img-top product-image" alt="${product.name}">
            <div class="card-body d-flex flex-column">
                <h5 class="card-title">${product.name}</h5>
                <p class="card-text flex-grow-1">${product.description}</p>
                <ul class="notes-list small text-muted">
                    ${product.notes.map(note => `<li>${note}</li>`).join('')}
                </ul>
                <div class="d-flex justify-content-between align-items-center mt-auto">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <button class="btn btn-primary add-to-cart" data-id="${product.id}">
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // Add event listener to the add to cart button
    col.querySelector('.add-to-cart').addEventListener('click', function() {
        addToCart(product.id);
    });
    
    return col;
}

// Initialize products when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    loadFeaturedProducts();
});