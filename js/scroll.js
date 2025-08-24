/**
 * Scroll animations and effects for SparkBubble portfolio
 * Handles intersection observer for fade-in animations
 */

class ScrollEffects {
    constructor() {
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        this.init();
    }

    init() {
        this.initFadeInAnimations();
        this.initParallaxEffects();
        this.initScrollToTop();
    }

    initFadeInAnimations() {
        // Check if IntersectionObserver is supported
        if (!('IntersectionObserver' in window)) {
            // Fallback: show all elements immediately
            const fadeElements = document.querySelectorAll('.fade-in');
            fadeElements.forEach(el => el.classList.add('visible'));
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target); // Stop observing once visible
                }
            });
        }, this.observerOptions);

        // Observe all fade-in elements
        const fadeElements = document.querySelectorAll('.fade-in');
        fadeElements.forEach(el => {
            observer.observe(el);
        });
    }

    initParallaxEffects() {
        // Subtle parallax effect for hero sections
        const heroSections = document.querySelectorAll('.hero, .work-hero, .about-hero, .contact-hero');
        
        if (heroSections.length === 0) return;

        const handleScroll = this.throttle(() => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;

            heroSections.forEach(section => {
                if (this.isElementInViewport(section)) {
                    section.style.transform = `translateY(${rate}px)`;
                }
            });
        }, 16); // ~60fps

        // Only add parallax on devices that support hover (non-touch devices)
        if (window.matchMedia('(hover: hover)').matches) {
            window.addEventListener('scroll', handleScroll, { passive: true });
        }
    }

    initScrollToTop() {
        // Create scroll-to-top button
        const scrollToTop = document.createElement('button');
        scrollToTop.innerHTML = '↑';
        scrollToTop.className = 'scroll-to-top';
        scrollToTop.setAttribute('aria-label', 'Scroll to top');
        
        // Add styles
        const styles = `
            .scroll-to-top {
                position: fixed;
                bottom: 2rem;
                right: 2rem;
                width: 48px;
                height: 48px;
                background: var(--color-blue-accent);
                color: white;
                border: none;
                border-radius: 50%;
                font-size: 1.2rem;
                cursor: pointer;
                opacity: 0;
                visibility: hidden;
                transform: translateY(10px);
                transition: all 0.3s ease;
                z-index: 1000;
                box-shadow: 0 4px 12px rgba(0, 122, 255, 0.3);
            }
            
            .scroll-to-top.visible {
                opacity: 1;
                visibility: visible;
                transform: translateY(0);
            }
            
            .scroll-to-top:hover {
                transform: translateY(-2px);
                box-shadow: 0 6px 16px rgba(0, 122, 255, 0.4);
            }
            
            @media (max-width: 767px) {
                .scroll-to-top {
                    bottom: 1rem;
                    right: 1rem;
                    width: 44px;
                    height: 44px;
                }
            }
        `;
        
        // Add styles to head
        const styleSheet = document.createElement('style');
        styleSheet.textContent = styles;
        document.head.appendChild(styleSheet);
        
        // Add button to body
        document.body.appendChild(scrollToTop);
        
        // Show/hide button based on scroll position
        const toggleScrollToTop = this.throttle(() => {
            if (window.pageYOffset > 300) {
                scrollToTop.classList.add('visible');
            } else {
                scrollToTop.classList.remove('visible');
            }
        }, 100);
        
        window.addEventListener('scroll', toggleScrollToTop, { passive: true });
        
        // Scroll to top functionality
        scrollToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Utility functions
    isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }

    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    debounce(func, wait, immediate) {
        let timeout;
        return function() {
            const context = this, args = arguments;
            const later = function() {
                timeout = null;
                if (!immediate) func.apply(context, args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func.apply(context, args);
        };
    }
}

// Additional scroll-based animations
class AdvancedScrollEffects {
    constructor() {
        this.init();
    }

    init() {
        this.initCounterAnimations();
        this.initProgressBars();
        this.initScrollIndicator();
    }

    initCounterAnimations() {
        const counters = document.querySelectorAll('[data-counter]');
        
        if (counters.length === 0) return;

        const animateCounter = (counter) => {
            const target = parseInt(counter.dataset.counter);
            const duration = 2000; // 2 seconds
            const steps = 60;
            const increment = target / steps;
            const stepTime = duration / steps;
            let current = 0;

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.textContent = target;
                    clearInterval(timer);
                } else {
                    counter.textContent = Math.floor(current);
                }
            }, stepTime);
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        });

        counters.forEach(counter => observer.observe(counter));
        
        // Initialize skill progress bars
        this.initSkillBars();
    }
    
    initSkillBars() {
        const skillBars = document.querySelectorAll('.skill-progress');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const progress = entry.target.dataset.progress;
                    setTimeout(() => {
                        entry.target.style.width = progress + '%';
                    }, 200);
                    observer.unobserve(entry.target);
                }
            });
        });
        
        skillBars.forEach(bar => observer.observe(bar));
    }

    initProgressBars() {
        const progressBars = document.querySelectorAll('.progress-bar');
        
        progressBars.forEach(bar => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const progress = entry.target.dataset.progress || '0';
                        entry.target.style.setProperty('--progress', `${progress}%`);
                        observer.unobserve(entry.target);
                    }
                });
            });
            
            observer.observe(bar);
        });
    }

    initScrollIndicator() {
        // Create scroll progress indicator
        const indicator = document.createElement('div');
        indicator.className = 'scroll-indicator';
        
        const styles = `
            .scroll-indicator {
                position: fixed;
                top: 0;
                left: 0;
                width: 0%;
                height: 3px;
                background: var(--color-blue-accent);
                z-index: 9999;
                transition: width 0.1s ease;
            }
        `;
        
        const styleSheet = document.createElement('style');
        styleSheet.textContent = styles;
        document.head.appendChild(styleSheet);
        document.body.appendChild(indicator);
        
        const updateIndicator = () => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            indicator.style.width = scrolled + '%';
        };
        
        window.addEventListener('scroll', updateIndicator, { passive: true });
    }
}

// Initialize scroll effects when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new ScrollEffects();
    new AdvancedScrollEffects();
});

// Handle reduced motion preference
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Disable animations for users who prefer reduced motion
    const style = document.createElement('style');
    style.textContent = `
        *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
            scroll-behavior: auto !important;
        }
    `;
    document.head.appendChild(style);
}
