// FAQs Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on the FAQs page
    if (!document.querySelector('.faqs-container')) return;
    
    // Elements
    const faqSearch = document.getElementById('faqSearch');
    const categoryButtons = document.querySelectorAll('.category-btn');
    const faqItems = document.querySelectorAll('.faq-item');
    const faqQuestions = document.querySelectorAll('.faq-question');
    const faqCategories = document.querySelectorAll('.faq-category');
    
    // Initialize FAQs
    initFAQs();
    
    // Search functionality
    if (faqSearch) {
        faqSearch.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            filterFAQs(searchTerm);
        });
    }
    
    // Category filter functionality
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            // Update active button
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter FAQs by category
            filterFAQsByCategory(category);
        });
    });
    
    // FAQ toggle functionality
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            
            // Close all other FAQs
            if (!answer.classList.contains('show')) {
                closeAllFAQs();
            }
            
            // Toggle current FAQ
            this.classList.toggle('active');
            answer.classList.toggle('show');
        });
    });
    
    // Initialize FAQs
    function initFAQs() {
        // Open first FAQ in each category by default
        faqCategories.forEach(category => {
            const firstFaq = category.querySelector('.faq-item');
            if (firstFaq) {
                const question = firstFaq.querySelector('.faq-question');
                const answer = firstFaq.querySelector('.faq-answer');
                
                question.classList.add('active');
                answer.classList.add('show');
            }
        });
    }
    
    // Filter FAQs by search term
    function filterFAQs(searchTerm) {
        let hasResults = false;
        
        if (searchTerm === '') {
            // Show all FAQs if search is empty
            faqItems.forEach(item => {
                item.style.display = 'block';
            });
            faqCategories.forEach(category => {
                category.style.display = 'block';
            });
            
            // Remove no results message if it exists
            removeNoResultsMessage();
            return;
        }
        
        // Filter FAQs
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question').textContent.toLowerCase();
            const answer = item.querySelector('.faq-answer').textContent.toLowerCase();
            
            if (question.includes(searchTerm) || answer.includes(searchTerm)) {
                item.style.display = 'block';
                hasResults = true;
                
                // Ensure the answer is visible
                item.querySelector('.faq-question').classList.add('active');
                item.querySelector('.faq-answer').classList.add('show');
            } else {
                item.style.display = 'none';
            }
        });
        
        // Show/hide categories based on visible items
        faqCategories.forEach(category => {
            const visibleItems = category.querySelectorAll('.faq-item[style="display: block"]');
            if (visibleItems.length > 0) {
                category.style.display = 'block';
                hasResults = true;
            } else {
                category.style.display = 'none';
            }
        });
        
        // Show no results message if needed
        if (!hasResults) {
            showNoResultsMessage(searchTerm);
        } else {
            removeNoResultsMessage();
        }
    }
    
    // Filter FAQs by category
    function filterFAQsByCategory(category) {
        if (category === 'all') {
            // Show all categories and items
            faqCategories.forEach(cat => {
                cat.style.display = 'block';
            });
            faqItems.forEach(item => {
                item.style.display = 'block';
            });
            removeNoResultsMessage();
            return;
        }
        
        // Filter by category
        let hasResults = false;
        
        faqCategories.forEach(cat => {
            const catType = cat.getAttribute('data-category');
            
            if (catType === category) {
                cat.style.display = 'block';
                hasResults = true;
                
                // Show all items in this category
                const items = cat.querySelectorAll('.faq-item');
                items.forEach(item => {
                    item.style.display = 'block';
                });
            } else {
                cat.style.display = 'none';
            }
        });
        
        if (!hasResults) {
            showNoResultsMessage();
        } else {
            removeNoResultsMessage();
        }
    }
    
    // Close all FAQs
    function closeAllFAQs() {
        faqQuestions.forEach(question => {
            question.classList.remove('active');
        });
        
        const answers = document.querySelectorAll('.faq-answer');
        answers.forEach(answer => {
            answer.classList.remove('show');
        });
    }
    
    // Show no results message
    function showNoResultsMessage(searchTerm = '') {
        // Remove existing message if any
        removeNoResultsMessage();
        
        const message = document.createElement('div');
        message.className = 'no-results';
        message.innerHTML = `
            <i class="fas fa-search"></i>
            <h3>No results found</h3>
            <p>${searchTerm ? `We couldn't find any results for "${searchTerm}"` : 'No FAQs found in this category'}</p>
            <p>Try different keywords or browse all categories</p>
        `;
        
        const faqsContent = document.querySelector('.faqs-content .container');
        if (faqsContent) {
            faqsContent.appendChild(message);
        }
    }
    
    // Remove no results message
    function removeNoResultsMessage() {
        const existingMessage = document.querySelector('.no-results');
        if (existingMessage) {
            existingMessage.remove();
        }
    }
    
    // Add smooth scrolling for FAQ links
    const faqLinks = document.querySelectorAll('a[href^="#"]');
    faqLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add animation to FAQ items
    faqItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, 100 * index);
    });
});