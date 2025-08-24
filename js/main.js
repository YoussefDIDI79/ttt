/**
 * Main JavaScript file for SparkBubble portfolio
 * Handles navigation, mobile menu, and form interactions
 */

class SparkBubbleApp {
    constructor() {
        this.mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
        this.mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
        this.contactForm = document.getElementById('contactForm');
        this.formMessage = document.getElementById('formMessage');
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.handlePageLoad();
        this.initLazyLoading();
        this.initFAQ();
    }

    bindEvents() {
        // Mobile menu toggle
        if (this.mobileMenuToggle) {
            this.mobileMenuToggle.addEventListener('click', this.toggleMobileMenu.bind(this));
        }

        // Close mobile menu when clicking overlay
        if (this.mobileMenuOverlay) {
            this.mobileMenuOverlay.addEventListener('click', (e) => {
                if (e.target === this.mobileMenuOverlay) {
                    this.closeMobileMenu();
                }
            });
        }

        // Close mobile menu when clicking nav links
        const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', this.closeMobileMenu.bind(this));
        });

        // Contact form submission
        if (this.contactForm) {
            this.contactForm.addEventListener('submit', this.handleFormSubmit.bind(this));
        }

        // Smooth scroll for anchor links
        document.addEventListener('click', this.handleSmoothScroll.bind(this));

        // Handle escape key for mobile menu
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeMobileMenu();
            }
        });

        // Handle window resize
        window.addEventListener('resize', this.handleResize.bind(this));
    }

    toggleMobileMenu() {
        const isActive = this.mobileMenuToggle.classList.contains('active');
        
        if (isActive) {
            this.closeMobileMenu();
        } else {
            this.openMobileMenu();
        }
    }

    openMobileMenu() {
        this.mobileMenuToggle.classList.add('active');
        this.mobileMenuOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Focus trap
        const firstFocusable = this.mobileMenuOverlay.querySelector('.mobile-nav-link');
        if (firstFocusable) {
            firstFocusable.focus();
        }
    }

    closeMobileMenu() {
        this.mobileMenuToggle.classList.remove('active');
        this.mobileMenuOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    handleFormSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(this.contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const company = formData.get('company');
        const message = formData.get('message');
        
        // Form validation
        if (!name || name.trim().length < 2) {
            this.showFormMessage('Please enter your name (at least 2 characters).', 'error');
            return;
        }
        
        if (!this.validateEmail(email)) {
            this.showFormMessage('Please enter a valid email address.', 'error');
            return;
        }
        
        if (message && message.trim().length > 0 && message.trim().length < 10) {
            this.showFormMessage('Please provide more details about your project (at least 10 characters).', 'error');
            return;
        }

        // Simulate form submission
        this.showFormMessage('Sending your message...', 'loading');
        
        // In a real application, you would send this to your server
        setTimeout(() => {
            this.showFormMessage(`Thank you${name ? ', ' + name : ''}! We'll be in touch within 24 hours.`, 'success');
            this.contactForm.reset();
        }, 1500);
    }

    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    showFormMessage(message, type) {
        this.formMessage.textContent = message;
        this.formMessage.className = `form-message ${type}`;
        
        if (type === 'loading') {
            this.formMessage.classList.add('loading');
        }
        
        // Hide message after 5 seconds for success/error
        if (type === 'success' || type === 'error') {
            setTimeout(() => {
                this.formMessage.classList.remove('success', 'error', 'loading');
                this.formMessage.textContent = '';
            }, 5000);
        }
    }

    handleSmoothScroll(e) {
        const target = e.target.closest('a[href^="#"]');
        if (!target) return;

        e.preventDefault();
        const targetId = target.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }

    handlePageLoad() {
        // Remove loading states
        document.body.classList.remove('loading');
        
        // Set active navigation state
        this.setActiveNavigation();
    }

    setActiveNavigation() {
        const currentPath = window.location.pathname;
        const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
        
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href && (currentPath.includes(href) || (currentPath === '/' && href === 'index.html'))) {
                link.classList.add('active');
            }
        });
    }

    handleResize() {
        // Close mobile menu on resize to desktop
        if (window.innerWidth >= 768) {
            this.closeMobileMenu();
        }
    }

    initLazyLoading() {
        // Enhanced lazy loading for images
        const images = document.querySelectorAll('img[loading="lazy"]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.classList.add('loaded');
                        imageObserver.unobserve(img);
                    }
                });
            });

            images.forEach(img => {
                imageObserver.observe(img);
            });
        } else {
            // Fallback for older browsers
            images.forEach(img => {
                img.classList.add('loaded');
            });
        }
    }

    initFAQ() {
        const faqQuestions = document.querySelectorAll('.faq-question');
        
        faqQuestions.forEach(question => {
            question.addEventListener('click', () => {
                const answer = question.nextElementSibling;
                const isExpanded = question.getAttribute('aria-expanded') === 'true';
                
                // Close all other FAQ items
                faqQuestions.forEach(otherQuestion => {
                    if (otherQuestion !== question) {
                        otherQuestion.setAttribute('aria-expanded', 'false');
                        otherQuestion.nextElementSibling.classList.remove('active');
                    }
                });
                
                // Toggle current FAQ item
                question.setAttribute('aria-expanded', !isExpanded);
                answer.classList.toggle('active', !isExpanded);
            });
        });
    }
    
    // Utility method for debouncing
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new SparkBubbleApp();
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause any animations or timers
        console.log('Page hidden');
    } else {
        // Resume animations or timers
        console.log('Page visible');
    }
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SparkBubbleApp;
}
