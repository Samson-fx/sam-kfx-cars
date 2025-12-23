// Cart Page JavaScript - Updated with Image Display Fix
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on the cart page
    if (!document.querySelector('.cart-container')) return;
    
    // Elements
    const emptyCart = document.getElementById('emptyCart');
    const cartWithItems = document.getElementById('cartWithItems');
    const cartItemsList = document.getElementById('cartItemsList');
    const cartCount = document.getElementById('cartCount');
    const subtotalElement = document.getElementById('subtotal');
    const deliveryFeeElement = document.getElementById('deliveryFee');
    const taxElement = document.getElementById('tax');
    const discountElement = document.getElementById('discount');
    const totalElement = document.getElementById('total');
    const clearCartBtn = document.getElementById('clearCart');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const applyDiscountBtn = document.getElementById('applyDiscount');
    const discountInput = document.getElementById('discountInput');
    const discountCodeInput = document.getElementById('discountCode');
    const submitDiscountBtn = document.getElementById('submitDiscount');
    const recentItemsContainer = document.getElementById('recentItems');
    
    // Cart state
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let discount = 0;
    const TAX_RATE = 0.14; // 14% tax
    const DELIVERY_THRESHOLD = 1000000; // Free delivery over 1,000,000
    const DELIVERY_FEE = 5000; // Standard delivery fee
    
    // Sample recently viewed items
    const recentlyViewed = [
        {
            id: 4,
            name: "White Lamborghini",
            price: 508000,
            image: "images/Lamborghini.jpeg"
        },
        {
            id: 7,
            name: "SUV",
            price: 120000,
            image: "images/SUV.jpeg"
        },
        {
            id: 2,
            name: "Audi Q5",
            price: 4500000,
            image: "images/Audi.jpeg"
        }
    ];
    
    // Initialize cart
    initCart();
    
    // Event listeners
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', clearCart);
    }
    
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', proceedToCheckout);
    }
    
    if (applyDiscountBtn) {
        applyDiscountBtn.addEventListener('click', toggleDiscountInput);
    }
    
    if (submitDiscountBtn) {
        submitDiscountBtn.addEventListener('click', applyDiscountCode);
    }
    
    // Initialize cart
    function initCart() {
        console.log('Cart data loaded:', cart); // Debug
        updateCartDisplay();
        renderRecentlyViewed();
        calculateTotals();
    }
    
    // Update cart display based on items
    function updateCartDisplay() {
        if (cart.length === 0) {
            emptyCart.style.display = 'block';
            cartWithItems.style.display = 'none';
        } else {
            emptyCart.style.display = 'none';
            cartWithItems.style.display = 'block';
            renderCartItems();
        }
        
        // Update cart count
        cartCount.textContent = cart.length;
    }
    
    // Render cart items - UPDATED with image fix
    function renderCartItems() {
        cartItemsList.innerHTML = '';
        
        cart.forEach((item, index) => {
            console.log('Rendering item:', item); // Debug image path
            
            // Fix image path if needed
            let imagePath = item.image;
            if (!imagePath) {
                imagePath = 'images/default-car.jpg';
            } else if (!imagePath.includes('images/')) {
                imagePath = 'images/' + imagePath;
            }
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-image">
                    <img src="${imagePath}" alt="${item.name}" 
                         onerror="this.src='images/default-car.jpg'; this.onerror=null;">
                </div>
                <div class="cart-item-details">
                    <h3 class="cart-item-name">${item.name}</h3>
                    <div class="cart-item-meta">${item.brand || 'Car'} • ${item.year || '2023'}</div>
                    <div class="cart-item-price">KSH ${item.price.toLocaleString()}</div>
                    <div class="cart-item-actions">
                        <div class="quantity-control">
                            <button class="quantity-btn minus" data-index="${index}">-</button>
                            <input type="number" class="quantity-input" value="${item.quantity || 1}" min="1" data-index="${index}">
                            <button class="quantity-btn plus" data-index="${index}">+</button>
                        </div>
                        <button class="remove-item" data-index="${index}">
                            <i class="fas fa-trash"></i> Remove
                        </button>
                    </div>
                </div>
            `;
            
            cartItemsList.appendChild(cartItem);
        });
        
        // Add event listeners to dynamic elements
        addCartItemEventListeners();
    }
    
    // Add event listeners to cart items
    function addCartItemEventListeners() {
        // Quantity minus buttons
        document.querySelectorAll('.quantity-btn.minus').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                const currentQty = cart[index].quantity || 1;
                updateQuantity(index, currentQty - 1);
            });
        });
        
        // Quantity plus buttons
        document.querySelectorAll('.quantity-btn.plus').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                const currentQty = cart[index].quantity || 1;
                updateQuantity(index, currentQty + 1);
            });
        });
        
        // Quantity input changes
        document.querySelectorAll('.quantity-input').forEach(input => {
            input.addEventListener('change', function() {
                const index = parseInt(this.getAttribute('data-index'));
                const newQuantity = parseInt(this.value) || 1;
                updateQuantity(index, newQuantity);
            });
        });
        
        // Remove item buttons
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                removeFromCart(index);
            });
        });
    }
    
    // Update item quantity
    function updateQuantity(index, newQuantity) {
        if (newQuantity < 1) newQuantity = 1;
        
        cart[index].quantity = newQuantity;
        saveCart();
        renderCartItems();
        calculateTotals();
    }
    
    // Remove item from cart
    function removeFromCart(index) {
        cart.splice(index, 1);
        saveCart();
        updateCartDisplay();
        calculateTotals();
        
        // Show notification
        showToast('Item removed from cart');
    }
    
    // Clear entire cart
    function clearCart() {
        if (confirm('Are you sure you want to clear your cart?')) {
            cart = [];
            saveCart();
            updateCartDisplay();
            calculateTotals();
            
            // Show notification
            showToast('Cart cleared');
        }
    }
    
    // Calculate and update totals
    function calculateTotals() {
        const subtotal = cart.reduce((total, item) => {
            const quantity = item.quantity || 1;
            return total + (item.price * quantity);
        }, 0);
        const deliveryFee = subtotal >= DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
        const tax = subtotal * TAX_RATE;
        const total = subtotal + deliveryFee + tax - discount;
        
        // Update DOM
        subtotalElement.textContent = `KSH ${subtotal.toLocaleString()}`;
        deliveryFeeElement.textContent = `KSH ${deliveryFee.toLocaleString()}`;
        taxElement.textContent = `KSH ${tax.toLocaleString()}`;
        discountElement.textContent = `-KSH ${discount.toLocaleString()}`;
        totalElement.textContent = `KSH ${total.toLocaleString()}`;
    }
    
    // Toggle discount input
    function toggleDiscountInput() {
        discountInput.style.display = discountInput.style.display === 'none' ? 'flex' : 'none';
    }
    
    // Apply discount code
    function applyDiscountCode() {
        const code = discountCodeInput.value.trim();
        
        // Simple discount codes
        const discountCodes = {
            'WELCOME10': 0.1, // 10% discount
            'LUXURY15': 0.15, // 15% discount
            'PREMIUM20': 0.2  // 20% discount
        };
        
        if (discountCodes[code]) {
            const subtotal = cart.reduce((total, item) => {
                const quantity = item.quantity || 1;
                return total + (item.price * quantity);
            }, 0);
            discount = subtotal * discountCodes[code];
            calculateTotals();
            
            // Show success message
            showToast(`Discount applied: ${discountCodes[code] * 100}% off`);
            
            // Hide input
            discountInput.style.display = 'none';
            discountCodeInput.value = '';
        } else {
            // Show error message
            showToast('Invalid discount code', 'error');
        }
    }
    
    // Proceed to checkout
    function proceedToCheckout() {
        if (cart.length === 0) {
            showToast('Your cart is empty', 'error');
            return;
        }
        
        // Simulate checkout process
        checkoutBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        checkoutBtn.disabled = true;
        
        setTimeout(() => {
            // In a real app, this would redirect to a checkout page
            showToast('Proceeding to checkout...');
            
            // Reset button after delay
            setTimeout(() => {
                checkoutBtn.innerHTML = 'Proceed to Checkout';
                checkoutBtn.disabled = false;
                
                // Redirect to checkout page (would be implemented later)
                // window.location.href = 'checkout.html';
            }, 2000);
        }, 1000);
    }
    
    // Render recently viewed items
    function renderRecentlyViewed() {
        recentItemsContainer.innerHTML = '';
        
        recentlyViewed.forEach(item => {
            const recentItem = document.createElement('div');
            recentItem.className = 'recent-item';
            recentItem.innerHTML = `
                <div class="recent-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="recent-item-details">
                    <h3 class="recent-item-name">${item.name}</h3>
                    <div class="recent-item-price">KSH ${item.price.toLocaleString()}</div>
                    <button class="recent-item-action" data-id="${item.id}">Add to Cart</button>
                </div>
            `;
            
            recentItemsContainer.appendChild(recentItem);
        });
        
        // Add event listeners to recently viewed items
        document.querySelectorAll('.recent-item-action').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = parseInt(this.getAttribute('data-id'));
                addToCartFromRecent(id);
            });
        });
    }
    
    // Add to cart from recently viewed
    function addToCartFromRecent(id) {
        const product = recentlyViewed.find(item => item.id === id);
        
        if (product) {
            // Check if product already in cart
            const existingItem = cart.find(item => item.id === id);
            
            if (existingItem) {
                existingItem.quantity = (existingItem.quantity || 1) + 1;
            } else {
                cart.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    brand: product.name.split(' ')[0],
                    year: '2023',
                    quantity: 1
                });
            }
            
            saveCart();
            updateCartDisplay();
            calculateTotals();
            
            // Show notification
            showToast('Item added to cart');
        }
    }
    
    // Save cart to localStorage
    function saveCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
    }
    
    // Show toast notification
    function showToast(message, type = 'success') {
        // Remove existing toast if any
        const existingToast = document.querySelector('.toast');
        if (existingToast) {
            existingToast.remove();
        }
        
        // Create toast element
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        `;
        
        document.body.appendChild(toast);
        
        // Show toast
        setTimeout(() => {
            toast.classList.add('show');
        }, 10);
        
        // Hide toast after 3 seconds
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 3000);
    }
});

// Toast styles (add to CSS)
const toastStyles = `
.toast {
    position: fixed;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    background-color: #333;
    color: white;
    padding: 12px 20px;
    border-radius: 4px;
    z-index: 1000;
    opacity: 0;
    transition: opacity 0.3s;
    display: flex;
    align-items: center;
    gap: 10px;
}

.toast.success {
    background-color: #27ae60;
}

.toast.error {
    background-color: #e74c3c;
}

.toast.show {
    opacity: 1;
}
`;

// Add toast styles to the document
const styleSheet = document.createElement('style');
styleSheet.textContent = toastStyles;
document.head.appendChild(styleSheet);

// Debug function
function debugCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    console.log('Current cart:', cart);
    alert(`Cart has ${cart.length} items\nCheck console for details (F12)`);
}