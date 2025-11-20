// Load cart items and update display
function loadCart() {
    const cartItems = document.getElementById('cart-items');
    const emptyCartMessage = document.getElementById('empty-cart-message');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    if (!cartItems) return;
    
    // If cart is empty, show empty message
    if (cart.length === 0) {
        cartItems.innerHTML = '';
        cartItems.appendChild(emptyCartMessage);
        if (checkoutBtn) checkoutBtn.disabled = true;
        updateCartSummary();
        return;
    }
    
    // Otherwise, show cart items
    if (checkoutBtn) checkoutBtn.disabled = false;
    cartItems.innerHTML = '';
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        
        cartItem.innerHTML = `
            <div class="row align-items-center">
                <div class="col-md-2">
                    <img src="${item.image}" class="img-fluid rounded" alt="${item.name}">
                </div>
                <div class="col-md-4">
                    <h5>${item.name}</h5>
                    <p class="product-price">$${item.price.toFixed(2)}</p>
                </div>
                <div class="col-md-3">
                    <div class="input-group">
                        <button class="btn btn-outline-secondary decrease-quantity" type="button" data-id="${item.id}">-</button>
                        <input type="number" class="form-control text-center quantity-input" value="${item.quantity}" min="1" data-id="${item.id}">
                        <button class="btn btn-outline-secondary increase-quantity" type="button" data-id="${item.id}">+</button>
                    </div>
                </div>
                <div class="col-md-2">
                    <p class="fw-bold">$${(item.price * item.quantity).toFixed(2)}</p>
                </div>
                <div class="col-md-1">
                    <button class="btn btn-danger btn-sm remove-item" data-id="${item.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
        
        cartItems.appendChild(cartItem);
    });
    
    // Add event listeners to cart controls
    document.querySelectorAll('.decrease-quantity').forEach(button => {
        button.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            const item = cart.find(item => item.id === id);
            if (item) {
                updateQuantity(id, item.quantity - 1);
            }
        });
    });
    
    document.querySelectorAll('.increase-quantity').forEach(button => {
        button.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            const item = cart.find(item => item.id === id);
            if (item) {
                updateQuantity(id, item.quantity + 1);
            }
        });
    });
    
    document.querySelectorAll('.quantity-input').forEach(input => {
        input.addEventListener('change', function() {
            const id = parseInt(this.getAttribute('data-id'));
            const newQuantity = parseInt(this.value);
            if (!isNaN(newQuantity) && newQuantity > 0) {
                updateQuantity(id, newQuantity);
            }
        });
    });
    
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            removeFromCart(id);
        });
    });
    
    // Update cart summary
    updateCartSummary();
}

// Remove product from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart display
    loadCart();
    updateCartCount();
}

// Update product quantity in cart
function updateQuantity(productId, newQuantity) {
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }
    
    const item = cart.find(item => item.id === productId);
    
    if (item) {
        item.quantity = newQuantity;
        
        // Save to localStorage
        localStorage.setItem('cart', JSON.stringify(cart));
        
        // Update cart display
        loadCart();
        updateCartCount();
    }
}

// Update cart summary (subtotal, shipping, tax, total)
function updateCartSummary() {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = subtotal > 75 ? 0 : 2.90;
    const tax = subtotal * 0.12; // 12% tax
    const total = subtotal + shipping + tax;
    
    const cartSubtotal = document.getElementById('cart-subtotal');
    const cartShipping = document.getElementById('cart-shipping');
    const cartTax = document.getElementById('cart-tax');
    const cartTotal = document.getElementById('cart-total');
    
    if (cartSubtotal) cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    if (cartShipping) cartShipping.textContent = `$${shipping.toFixed(2)}`;
    if (cartTax) cartTax.textContent = `$${tax.toFixed(2)}`;
    if (cartTotal) cartTotal.textContent = `$${total.toFixed(2)}`;
}

// Initialize cart when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    loadCart();
});