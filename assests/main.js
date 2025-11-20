// Product data
const products = [
    {
        id: 1,
        name: "Midnight Rose",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
        description: "A captivating blend of dark roses, patchouli, and amber. Mysterious and alluring.",
        category: "women",
        notes: ["Top: Bergamot, Black Currant", "Middle: Rose, Jasmine", "Base: Patchouli, Amber, Musk"]
    },
    {
        id: 2,
        name: "Ocean Breeze",
        price: 79.99,
        image: "https://i.pinimg.com/originals/8c/ba/b9/8cbab91bceba1747847822ed3c67047b.jpg",
        description: "Fresh aquatic notes with hints of sea salt and driftwood. Crisp and refreshing.",
        category: "unisex",
        notes: ["Top: Sea Salt, Bergamot", "Middle: Ocean Breeze, Jasmine", "Base: Driftwood, Musk"]
    },
    {
        id: 3,
        name: "Sandalwood Noir",
        price: 95.99,
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1064&q=80",
        description: "Rich sandalwood blended with leather and tobacco. Sophisticated and masculine.",
        category: "men",
        notes: ["Top: Bergamot, Cardamom", "Middle: Sandalwood, Cedar", "Base: Leather, Tobacco, Amber"]
    },
    {
        id: 4,
        name: "Velvet Orchid",
        price: 92.99,
        image: "https://th.bing.com/th?id=OIF.3GngfnKnPkgQrjJx%2fEnutA&cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
        description: "Luxurious orchid and vanilla with a hint of cognac. Opulent and sensual.",
        category: "women",
        notes: ["Top: Bergamot, Mandarin", "Middle: Orchid, Jasmine", "Base: Vanilla, Cognac, Sandalwood"]
    },
    {
        id: 5,
        name: "Citrus Splash",
        price: 75.99,
        image: "https://fraguru.com/mdimg/secundar/o.69555.jpg",
        description: "Zesty lemon and grapefruit with a green tea base. Energizing and vibrant.",
        category: "unisex",
        notes: ["Top: Lemon, Grapefruit", "Middle: Green Tea, Mint", "Base: Musk, Amber"]
    },
    {
        id: 6,
        name: "Tobacco Vanille",
        price: 99.99,
        image: "https://th.bing.com/th?id=OIF.nHkp0rsdHnv%2fS%2bqfZn2aBA&cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
        description: "Warm tobacco leaf with creamy vanilla and cocoa. Rich and comforting.",
        category: "men",
        notes: ["Top: Tobacco Leaf, Spices", "Middle: Vanilla, Tonka Bean", "Base: Cocoa, Woody Notes"]
    },
    {
        id: 7,
        name: "Jasmine Dreams",
        price: 85.99,
        image: "https://www.thelist.com/img/gallery/best-perfumes-with-jasmine-notes/jasmin-des-anges-by-christian-dior-1678221081.jpg",
        description: "Delicate jasmine and gardenia with a touch of honey. Romantic and feminine.",
        category: "women",
        notes: ["Top: Jasmine, Gardenia", "Middle: Honeysuckle, Lily", "Base: Honey, Musk, Sandalwood"]
    },
    {
        id: 8,
        name: "Oud Wood",
        price: 120.99,
        image: "https://tse4.mm.bing.net/th/id/OIP.piFi832Z3QO1NF6z_4CkRAHaHa?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
        description: "Rare oud wood with rose and saffron. Exotic and luxurious.",
        category: "unisex",
        notes: ["Top: Oud Wood, Saffron", "Middle: Rose, Amber", "Base: Sandalwood, Patchouli"]
    }
];

// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Update cart count on all pages
    updateCartCount();
    
    // Set up contact form
    setupContactForm();
});

// Update cart count in navbar
function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        
        if (totalItems > 0) {
            cartCount.textContent = totalItems;
            cartCount.classList.remove('d-none');
        } else {
            cartCount.classList.add('d-none');
        }
    }
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    
    if (!product) return;
    
    // Check if product is already in cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart count
    updateCartCount();
    
    // Show success message
    alert(`${product.name} added to cart!`);
}

// Set up contact form submission
function setupContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // In a real application, you would send this data to a server
            // For this demo, we'll just show an alert
            alert(`Thank you for your message, ${name}! We'll get back to you soon.`);
            
            // Reset form
            contactForm.reset();
        });
    }
}