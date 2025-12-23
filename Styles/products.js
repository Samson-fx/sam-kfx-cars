// Products Page JavaScript - Fixed Version with Cart Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on the products page
    if (!document.querySelector('.products-container')) return;
    
    // Initialize cart counter
    updateCartCounter();
    
    // Elements
    const productsGrid = document.getElementById('productsGrid');
    const productSearch = document.getElementById('productSearch');
    const gridViewBtn = document.getElementById('gridView');
    const listViewBtn = document.getElementById('listView');
    const productCards = document.querySelectorAll('.product-card');
    const wishlistButtons = document.querySelectorAll('.wishlist-btn');
    const addToCartButtons = document.querySelectorAll('.product-card-actions .button');
    const buyNowButtons = document.querySelectorAll('.product-card-actions .buy');
    const quickViewButtons = document.querySelectorAll('.quick-view-btn');
    const quickViewModal = document.getElementById('quickViewModal');
    const quickViewContent = document.getElementById('quickViewContent');
    
    // View toggle functionality
    if (gridViewBtn && listViewBtn) {
        gridViewBtn.addEventListener('click', function() {
            gridViewBtn.classList.add('active');
            listViewBtn.classList.remove('active');
            productsGrid.classList.remove('list-view');
            productCards.forEach(card => {
                card.classList.remove('list-view');
                card.classList.add('grid-view');
            });
        });
        
        listViewBtn.addEventListener('click', function() {
            listViewBtn.classList.add('active');
            gridViewBtn.classList.remove('active');
            productsGrid.classList.add('list-view');
            productCards.forEach(card => {
                card.classList.remove('grid-view');
                card.classList.add('list-view');
            });
        });
    }
    
    // Search functionality
    if (productSearch) {
        productSearch.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            let hasVisibleProducts = false;
            
            productCards.forEach(product => {
                const title = product.querySelector('.product-title').textContent.toLowerCase();
                const description = product.querySelector('.product-description').textContent.toLowerCase();
                const meta = product.querySelector('.product-meta').textContent.toLowerCase();
                
                if (title.includes(searchTerm) || description.includes(searchTerm) || meta.includes(searchTerm)) {
                    product.style.display = 'block';
                    hasVisibleProducts = true;
                } else {
                    product.style.display = 'none';
                }
            });
            
            // Show no products message if needed
            showNoProductsMessage(!hasVisibleProducts);
        });
    }
    
    // Wishlist functionality
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    
    // Initialize wishlist buttons
    wishlistButtons.forEach(button => {
        const productId = button.getAttribute('data-product-id');
        const icon = button.querySelector('i');
        
        if (wishlist.includes(productId)) {
            icon.classList.remove('far');
            icon.classList.add('fas');
            button.classList.add('active');
        }
        
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-product-id');
            const icon = this.querySelector('i');
            
            if (wishlist.includes(productId)) {
                // Remove from wishlist
                wishlist = wishlist.filter(id => id !== productId);
                icon.classList.remove('fas');
                icon.classList.add('far');
                this.classList.remove('active');
                showToast('Removed from wishlist');
            } else {
                // Add to wishlist
                wishlist.push(productId);
                icon.classList.remove('far');
                icon.classList.add('fas');
                this.classList.add('active');
                showToast('Added to wishlist');
            }
            
            // Save to localStorage
            localStorage.setItem('wishlist', JSON.stringify(wishlist));
        });
    });
    
    // Add to cart functionality - FIXED VERSION
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            const productTitle = productCard.querySelector('.product-title').textContent;
            
            // Get all product details
            const productId = productCard.querySelector('.wishlist-btn').getAttribute('data-product-id');
            const priceText = productCard.querySelector('.product-price').textContent;
            const productImage = productCard.querySelector('.product-image img').src;
            const productBrand = productCard.querySelector('.product-meta span:first-child').textContent;
            const productYear = productCard.querySelector('.product-meta span:last-child').textContent;
            
            // Parse price (handle both KSH and USD)
            let price = 0;
            if (priceText.includes('KSH')) {
                price = parseFloat(priceText.replace('KSH', '').replace(/,/g, '').trim());
            } else if (priceText.includes('$')) {
                // Convert USD to KSH (approximate rate 150 KSH per USD)
                const usdPrice = parseFloat(priceText.replace('$', '').replace(/,/g, '').trim());
                price = usdPrice * 150; // Convert to KSH
            } else {
                price = parseFloat(priceText.replace(/,/g, '').trim());
            }
            
            // Extract filename from image path
            const imageFilename = productImage.split('/').pop();
            
            // Add to cart function
            addToCart(productId, productTitle, price, imageFilename, productBrand, productYear);
            
            // Add visual feedback
            this.innerHTML = '<i class="fas fa-check"></i> Added';
            this.style.backgroundColor = '#27ae60';
            
            // Reset after 2 seconds
            setTimeout(() => {
                this.innerHTML = 'Add to cart';
                this.style.backgroundColor = '';
            }, 2000);
            
            showToast(`${productTitle} added to cart`);
        });
    });
    
    // Buy now functionality
    buyNowButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            const productTitle = productCard.querySelector('.product-title').textContent;
            
            // Get all product details
            const productId = productCard.querySelector('.wishlist-btn').getAttribute('data-product-id');
            const priceText = productCard.querySelector('.product-price').textContent;
            const productImage = productCard.querySelector('.product-image img').src;
            const productBrand = productCard.querySelector('.product-meta span:first-child').textContent;
            const productYear = productCard.querySelector('.product-meta span:last-child').textContent;
            
            // Parse price
            let price = 0;
            if (priceText.includes('KSH')) {
                price = parseFloat(priceText.replace('KSH', '').replace(/,/g, '').trim());
            } else if (priceText.includes('$')) {
                const usdPrice = parseFloat(priceText.replace('$', '').replace(/,/g, '').trim());
                price = usdPrice * 150;
            } else {
                price = parseFloat(priceText.replace(/,/g, '').trim());
            }
            
            // Extract filename from image path
            const imageFilename = productImage.split('/').pop();
            
            // Add to cart first
            addToCart(productId, productTitle, price, imageFilename, productBrand, productYear);
            
            showToast(`Proceeding to purchase ${productTitle}`);
            
            // Redirect to checkout after a delay
            setTimeout(() => {
                // Save current cart for checkout
                localStorage.setItem('checkoutItems', JSON.stringify([{
                    id: productId,
                    name: productTitle,
                    price: price,
                    image: imageFilename,
                    brand: productBrand,
                    year: productYear,
                    quantity: 1
                }]));
                
                // Redirect to checkout page
                // window.location.href = 'checkout.html';
                alert('Redirecting to checkout... (checkout page not implemented yet)');
            }, 1500);
        });
    });
    
    // Quick view functionality
    quickViewButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-product-id');
            const productCard = this.closest('.product-card');
            
            const productImage = productCard.querySelector('.product-image img').src;
            const productTitle = productCard.querySelector('.product-title').textContent;
            const priceText = productCard.querySelector('.product-price').textContent;
            const productDescription = productCard.querySelector('.product-description').textContent;
            const productMeta = productCard.querySelector('.product-meta').textContent;
            
            // Extract brand and year from meta
            const metaText = productMeta.split('\n').join('').split(' ');
            const brand = metaText[0];
            const year = metaText[metaText.length - 1];
            
            // Parse price
            let price = 0;
            if (priceText.includes('KSH')) {
                price = parseFloat(priceText.replace('KSH', '').replace(/,/g, '').trim());
            } else if (priceText.includes('$')) {
                const usdPrice = parseFloat(priceText.replace('$', '').replace(/,/g, '').trim());
                price = usdPrice * 150;
            } else {
                price = parseFloat(priceText.replace(/,/g, '').trim());
            }
            
            // Create quick view content
            quickViewContent.innerHTML = `
                <div class="quick-view-content">
                    <div class="quick-view-image">
                        <img src="${productImage}" alt="${productTitle}">
                    </div>
                    <div class="quick-view-details">
                        <h2 class="quick-view-title">${productTitle}</h2>
                        <div class="quick-view-price">KSH ${price.toLocaleString()}</div>
                        <p class="quick-view-description">${productDescription}</p>
                        
                        <div class="quick-view-specs">
                            <h4>Specifications</h4>
                            <div class="specs-grid">
                                <div class="spec-item">
                                    <span class="spec-name">Brand:</span>
                                    <span class="spec-value">${brand}</span>
                                </div>
                                <div class="spec-item">
                                    <span class="spec-name">Year:</span>
                                    <span class="spec-value">${year}</span>
                                </div>
                                <div class="spec-item">
                                    <span class="spec-name">Condition:</span>
                                    <span class="spec-value">New</span>
                                </div>
                                <div class="spec-item">
                                    <span class="spec-name">Availability:</span>
                                    <span class="spec-value">In Stock</span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="quick-view-actions">
                            <button class="button" title="Add to cart">Add to cart</button>
                            <button class="buy" title="Buy now">Buy now</button>
                        </div>
                    </div>
                </div>
            `;
            
            // Open modal
            quickViewModal.style.display = 'block';
            
            // Add event listeners to quick view buttons
            const quickViewAddToCart = quickViewContent.querySelector('.quick-view-actions .button');
            const quickViewBuyNow = quickViewContent.querySelector('.quick-view-actions .buy');
            
            if (quickViewAddToCart) {
                quickViewAddToCart.addEventListener('click', function() {
                    // Extract filename from image path
                    const imageFilename = productImage.split('/').pop();
                    
                    // Add to cart
                    addToCart(productId, productTitle, price, imageFilename, brand, year);
                    
                    showToast(`${productTitle} added to cart`);
                    quickViewModal.style.display = 'none';
                });
            }
            
            if (quickViewBuyNow) {
                quickViewBuyNow.addEventListener('click', function() {
                    // Extract filename from image path
                    const imageFilename = productImage.split('/').pop();
                    
                    // Add to cart
                    addToCart(productId, productTitle, price, imageFilename, brand, year);
                    
                    showToast(`Proceeding to purchase ${productTitle}`);
                    quickViewModal.style.display = 'none';
                    
                    // Redirect to checkout after a delay
                    setTimeout(() => {
                        // Save current cart for checkout
                        localStorage.setItem('checkoutItems', JSON.stringify([{
                            id: productId,
                            name: productTitle,
                            price: price,
                            image: imageFilename,
                            brand: brand,
                            year: year,
                            quantity: 1
                        }]));
                        
                        // Redirect to checkout page
                        // window.location.href = 'checkout.html';
                        alert('Redirecting to checkout... (checkout page not implemented yet)');
                    }, 1500);
                });
            }
        });
    });
    
    // Close modal when clicking on X
    const closeModalBtn = document.querySelector('#quickViewModal .close');
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', function() {
            quickViewModal.style.display = 'none';
        });
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === quickViewModal) {
            quickViewModal.style.display = 'none';
        }
    });
    
    // Helper function to show toast messages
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
    
    // Helper function to show/hide no products message
    function showNoProductsMessage(show) {
        // Remove existing message if any
        const existingMessage = document.querySelector('.no-products');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        if (show) {
            const message = document.createElement('div');
            message.className = 'no-products';
            message.innerHTML = `
                <i class="fas fa-search"></i>
                <h3>No products found</h3>
                <p>Try adjusting your search term</p>
            `;
            productsGrid.appendChild(message);
        }
    }
});

// ============ CART FUNCTIONS ============

// Add to cart function
function addToCart(id, name, price, image, brand, year) {
    // Get existing cart from localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if item already exists in cart
    const existingItemIndex = cart.findIndex(item => item.id === id);
    
    if (existingItemIndex > -1) {
        // Item exists, increase quantity
        cart[existingItemIndex].quantity += 1;
    } else {
        // Add new item with proper structure
        const newItem = {
            id: id,
            name: name,
            price: price,
            image: image,
            brand: brand,
            year: year,
            quantity: 1
        };
        cart.push(newItem);
    }
    
    // Save back to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    console.log('Cart saved:', cart); // For debugging
    
    // Update cart counter in header
    updateCartCounter();
}

// Update cart counter in header/navigation
function updateCartCounter() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    // Update or create cart counter in navigation
    const cartLink = document.querySelector('a[href="Cart.html"]');
    if (cartLink) {
        let cartCounter = cartLink.querySelector('.cart-counter');
        if (!cartCounter) {
            cartCounter = document.createElement('span');
            cartCounter.className = 'cart-counter';
            cartLink.appendChild(cartCounter);
        }
        
        if (totalItems > 0) {
            cartCounter.textContent = `(${totalItems})`;
            cartCounter.style.backgroundColor = '#ff4444';
            cartCounter.style.color = 'white';
            cartCounter.style.borderRadius = '50%';
            cartCounter.style.padding = '2px 8px';
            cartCounter.style.marginLeft = '5px';
            cartCounter.style.fontSize = '0.8em';
            cartCounter.style.display = 'inline-block';
        } else {
            cartCounter.textContent = '';
            cartCounter.style.display = 'none';
        }
    }
}

// ============ STYLES ============

// Toast styles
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

// Debug function (optional - remove in production)
function debugCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    console.log('Current cart:', cart);
    console.log('Cart items in localStorage:', localStorage.getItem('cart'));
    alert(`Cart has ${cart.length} items\nTotal quantity: ${cart.reduce((sum, item) => sum + item.quantity, 0)}`);
}