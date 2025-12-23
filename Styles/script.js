// ===== SLIDESHOW FUNCTIONALITY =====
let slideIndex = 1;
showSlides(slideIndex);
let slideInterval;

// Next/previous controls
function plusSlides(n) {
    clearInterval(slideInterval);
    showSlides(slideIndex += n);
    restartSlideInterval();
}

// Thumbnail image controls
function currentSlide(n) {
    clearInterval(slideInterval);
    showSlides(slideIndex = n);
    restartSlideInterval();
}

function showSlides(n) {
    let slides = document.getElementsByClassName("slide");
    let dots = document.getElementsByClassName("dot");
    
    if (n > slides.length) { slideIndex = 1 }
    if (n < 1) { slideIndex = slides.length }
    
    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove("active");
    }
    
    // Remove active class from all dots
    for (let i = 0; i < dots.length; i++) {
        dots[i].classList.remove("active");
    }
    
    // Show current slide and activate corresponding dot
    slides[slideIndex-1].classList.add("active");
    dots[slideIndex-1].classList.add("active");
}

// Auto-advance slides every 5 seconds
function restartSlideInterval() {
    slideInterval = setInterval(() => {
        plusSlides(1);
    }, 5000);
}

// Start the initial interval
restartSlideInterval();

// ===== MODAL FUNCTIONALITY =====
document.addEventListener('DOMContentLoaded', function() {
    // Get modal elements
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');
    const forgotPasswordModal = document.getElementById('forgotPasswordModal');
    
    // Get buttons that open modals
    const loginButton = document.querySelector('.login-button');
    const signupButton = document.querySelector('.signup-button');
    
    // Get close buttons
    const closeButtons = document.querySelectorAll('.close');
    
    // Get links that switch between modals
    const showSignupLink = document.getElementById('showSignup');
    const showLoginLink = document.getElementById('showLogin');
    const showLoginFromForgotLink = document.getElementById('showLoginFromForgot');
    const forgotPasswordLink = document.querySelector('.forgot-password');
    
    // Open login modal when login button is clicked
    if (loginButton) {
        loginButton.addEventListener('click', function() {
            loginModal.style.display = 'block';
        });
    }
    
    // Open signup modal when signup button is clicked
    if (signupButton) {
        signupButton.addEventListener('click', function() {
            signupModal.style.display = 'block';
        });
    }
    
    // Close modals when close button is clicked
    closeButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            loginModal.style.display = 'none';
            signupModal.style.display = 'none';
            forgotPasswordModal.style.display = 'none';
        });
    });
    
    // Close modal when clicking outside of it
    window.addEventListener('click', function(event) {
        if (event.target === loginModal) {
            loginModal.style.display = 'none';
        }
        if (event.target === signupModal) {
            signupModal.style.display = 'none';
        }
        if (event.target === forgotPasswordModal) {
            forgotPasswordModal.style.display = 'none';
        }
    });
    
    // Switch to signup modal from login
    if (showSignupLink) {
        showSignupLink.addEventListener('click', function(e) {
            e.preventDefault();
            loginModal.style.display = 'none';
            signupModal.style.display = 'block';
        });
    }
    
    // Switch to login modal from signup
    if (showLoginLink) {
        showLoginLink.addEventListener('click', function(e) {
            e.preventDefault();
            signupModal.style.display = 'none';
            loginModal.style.display = 'block';
        });
    }
    
    // Open forgot password modal
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', function(e) {
            e.preventDefault();
            loginModal.style.display = 'none';
            forgotPasswordModal.style.display = 'block';
        });
    }
    
    // Switch to login modal from forgot password
    if (showLoginFromForgotLink) {
        showLoginFromForgotLink.addEventListener('click', function(e) {
            e.preventDefault();
            forgotPasswordModal.style.display = 'none';
            loginModal.style.display = 'block';
        });
    }
    
    // Form submission handling
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const forgotPasswordForm = document.getElementById('forgotPasswordForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            
            // Here you would typically send this data to your server
            console.log('Login attempt:', { email, password });
            
            // Simulate successful login
            alert('Login successful! Welcome back.');
            loginModal.style.display = 'none';
            
            // Clear form
            loginForm.reset();
        });
    }
    
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('signupName').value;
            const email = document.getElementById('signupEmail').value;
            const password = document.getElementById('signupPassword').value;
            const confirmPassword = document.getElementById('signupConfirmPassword').value;
            
            // Validate passwords match
            if (password !== confirmPassword) {
                alert('Passwords do not match!');
                return;
            }
            
            // Here you would typically send this data to your server
            console.log('Signup attempt:', { name, email, password });
            
            // Simulate successful signup
            alert('Account created successfully! You can now login.');
            signupModal.style.display = 'none';
            
            // Clear form
            signupForm.reset();
        });
    }
    
    if (forgotPasswordForm) {
        forgotPasswordForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('resetEmail').value;
            
            // Here you would typically send this data to your server
            console.log('Password reset requested for:', email);
            
            // Simulate successful request
            alert('Password reset link has been sent to your email!');
            forgotPasswordModal.style.display = 'none';
            
            // Clear form
            forgotPasswordForm.reset();
        });
    }

    // ===== EXISTING FUNCTIONALITY =====
    
    // Add to cart buttons functionality
    const addToCartButtons = document.querySelectorAll('.button');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const product = this.closest('.Product');
            const productName = product.querySelector('h3').textContent;
            alert(`${productName} added to cart!`);
            
            // Add animation to button
            this.textContent = 'Added!';
            this.style.backgroundColor = '#27ae60';
            
            // Reset button after 1.5 seconds
            setTimeout(() => {
                this.textContent = 'Add to cart';
                this.style.backgroundColor = '';
            }, 1500);
        });
    });
    
    // Buy now buttons functionality
    const buyNowButtons = document.querySelectorAll('.buy');
    buyNowButtons.forEach(button => {
        button.addEventListener('click', function() {
            const product = this.closest('.Product');
            const productName = product.querySelector('h3').textContent;
            alert(`Redirecting to purchase ${productName}...`);
            
            // You can redirect to a checkout page here:
            // window.location.href = 'checkout.html';
        });
    });
    
    // Subscribe button functionality
    const subscribeButton = document.querySelector('.Subscribe');
    if (subscribeButton) {
        subscribeButton.addEventListener('click', function() {
            const email = prompt('Please enter your email to subscribe:');
            if (email) {
                alert(`Thank you for subscribing with ${email}!`);
            }
        });
    }
    
    // WhatsApp chat functionality
    const whatsappChat = document.querySelector('.whatsapp-chat');
    if (whatsappChat) {
        whatsappChat.addEventListener('click', function() {
            // Replace with your actual WhatsApp number
            const phoneNumber = '0743057426';
            window.open(`https://wa.me/${phoneNumber}`, '_blank');
        });
    }
    
    // Delete buttons in cart table
    const deleteButtons = document.querySelectorAll('td img[src="images/delete icon.png"]');
    deleteButtons.forEach(button => {
        button.addEventListener('click', function() {
            const row = this.closest('tr');
            const productName = row.querySelector('td:first-child').textContent;
            
            if (confirm(`Are you sure you want to remove ${productName} from your cart?`)) {
                row.style.opacity = '0';
                setTimeout(() => {
                    row.remove();
                    updateCartTotal();
                }, 500);
            }
        });
    });
    
    // Initialize products with slight offset for scroll animation
    const products = document.querySelectorAll('.Product');
    products.forEach(product => {
        product.style.opacity = '0';
        product.style.transform = 'translateY(20px)';
        product.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Trigger scroll event to check initial positions
    window.dispatchEvent(new Event('scroll'));
});

// Function to update cart total (if needed)
function updateCartTotal() {
    // This function would recalculate the cart total
    console.log('Cart updated - would recalculate totals here');
}

// ===== SCROLL ANIMATIONS =====
// Add subtle animations when scrolling to elements
window.addEventListener('scroll', function() {
    const products = document.querySelectorAll('.Product');
    const windowHeight = window.innerHeight;
    
    products.forEach(product => {
        const position = product.getBoundingClientRect().top;
        
        if (position < windowHeight - 100) {
            product.style.opacity = '1';
            product.style.transform = 'translateY(0)';
        }
    });
});

// ===== FORM VALIDATION (for future forms) =====
function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = 'red';
        } else {
            input.style.borderColor = '';
        }
    });
    
    return isValid;
}