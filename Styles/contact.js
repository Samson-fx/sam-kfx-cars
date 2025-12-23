// Contact Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on the contact page
    if (!document.querySelector('.contact-container')) return;
    
    // Contact form validation and submission
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate form
            if (validateForm()) {
                // Simulate form submission
                simulateFormSubmission();
            }
        });
        
        // Add real-time validation
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const subjectInput = document.getElementById('subject');
        const messageInput = document.getElementById('message');
        
        if (nameInput) {
            nameInput.addEventListener('blur', () => validateField(nameInput, 'nameError', 'Please enter your name'));
        }
        
        if (emailInput) {
            emailInput.addEventListener('blur', () => validateEmailField(emailInput, 'emailError'));
        }
        
        if (subjectInput) {
            subjectInput.addEventListener('change', () => validateField(subjectInput, 'subjectError', 'Please select a subject'));
        }
        
        if (messageInput) {
            messageInput.addEventListener('blur', () => validateField(messageInput, 'messageError', 'Please enter your message'));
        }
    }
    
    // Form validation functions
    function validateForm() {
        let isValid = true;
        
        // Validate name
        isValid = validateField(document.getElementById('name'), 'nameError', 'Please enter your name') && isValid;
        
        // Validate email
        isValid = validateEmailField(document.getElementById('email'), 'emailError') && isValid;
        
        // Validate subject
        isValid = validateField(document.getElementById('subject'), 'subjectError', 'Please select a subject') && isValid;
        
        // Validate message
        isValid = validateField(document.getElementById('message'), 'messageError', 'Please enter your message') && isValid;
        
        return isValid;
    }
    
    function validateField(field, errorId, errorMessage) {
        const errorElement = document.getElementById(errorId);
        
        if (!field.value.trim()) {
            if (errorElement) {
                errorElement.textContent = errorMessage;
            }
            field.style.borderColor = '#e74c3c';
            return false;
        } else {
            if (errorElement) {
                errorElement.textContent = '';
            }
            field.style.borderColor = '#ddd';
            return true;
        }
    }
    
    function validateEmailField(field, errorId) {
        const errorElement = document.getElementById(errorId);
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!field.value.trim()) {
            if (errorElement) {
                errorElement.textContent = 'Please enter your email address';
            }
            field.style.borderColor = '#e74c3c';
            return false;
        } else if (!emailPattern.test(field.value)) {
            if (errorElement) {
                errorElement.textContent = 'Please enter a valid email address';
            }
            field.style.borderColor = '#e74c3c';
            return false;
        } else {
            if (errorElement) {
                errorElement.textContent = '';
            }
            field.style.borderColor = '#ddd';
            return true;
        }
    }
    
    // Simulate form submission
    function simulateFormSubmission() {
        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;
        
        // Show loading state
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            // Show success message
            const successMessage = document.createElement('div');
            successMessage.className = 'form-success';
            successMessage.innerHTML = '<i class="fas fa-check-circle"></i> Thank you! Your message has been sent successfully. We will get back to you soon.';
            
            contactForm.prepend(successMessage);
            successMessage.style.display = 'block';
            
            // Reset form
            contactForm.reset();
            
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                successMessage.style.display = 'none';
            }, 5000);
        }, 2000);
    }
    
    // Add animation to info items
    const infoItems = document.querySelectorAll('.info-item');
    
    infoItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(20px)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, 100 * index);
    });
    
    // Add animation to form
    const formElements = contactForm.querySelectorAll('.form-group');
    
    formElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 100 * index);
    });
});