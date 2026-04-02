// Contact Page JavaScript - Modern Interactive Features with Web3Forms Integration

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    initializeMobileMenu();
    
    // Contact Form Handler
    initializeContactForm();
    
    // Interactive Elements
    initializeInteractiveElements();
    
    // Scroll Animations
    initializeScrollAnimations();
});

// Mobile Menu Functionality
function initializeMobileMenu() {
    const mobileToggle = document.getElementById('mobileMenuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (mobileToggle && mobileMenu) {
        mobileToggle.addEventListener('click', function() {
            mobileToggle.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        });

        // Close menu when clicking on links
        const menuLinks = mobileMenu.querySelectorAll('a');
        menuLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileToggle.classList.remove('active');
                mobileMenu.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!mobileToggle.contains(e.target) && !mobileMenu.contains(e.target)) {
                mobileToggle.classList.remove('active');
                mobileMenu.classList.remove('active');
            }
        });
    }
}

// Contact Form Handler
function initializeContactForm() {
    const form = document.getElementById('contactForm');
    const submitBtn = form?.querySelector('.btn-submit');
    
    if (form && submitBtn) {
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Show loading state
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;
            
            // Collect form data
            const formData = new FormData(form);
            const data = {
                firstName: formData.get('firstName'),
                lastName: formData.get('lastName'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                message: formData.get('message'),
                botcheck: formData.get('botcheck')
            };
            
            // Validate form
            if (validateForm(data)) {
                try {
                    // Send form data to Web3Forms
                    const response = await fetch('https://api.web3forms.com/submit', {
                        method: 'POST',
                        body: formData
                    });
                    const result = await response.json();
                    
                    // Reset loading state
                    submitBtn.classList.remove('loading');
                    submitBtn.disabled = false;
                    
                    if (result.success) {
                        // Show success modal
                        showSuccessModal();
                        
                        // Reset form and floating labels
                        form.reset();
                        resetFloatingLabels();
                    } else {
                        // Show error message
                        showFormErrors([result.message || 'Failed to send message. Please try again later.']);
                        console.error('Web3Forms error:', result);
                    }
                } catch (error) {
                    // Reset loading state
                    submitBtn.classList.remove('loading');
                    submitBtn.disabled = false;
                    
                    // Show error message
                    showFormErrors(['Failed to send message. Please check your network and try again.']);
                    console.error('Web3Forms error:', error);
                }
            } else {
                // Reset loading state
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
            }
        });
    }
}

// Form Validation
function validateForm(data) {
    let isValid = true;
    const errors = [];
    
    // Check for bot submissions
    if (data.botcheck) {
        errors.push('Submission flagged as potential spam.');
        isValid = false;
    }
    
    // Required fields validation
    if (!data.firstName.trim()) {
        errors.push('First name is required');
        highlightError('firstName');
        isValid = false;
    }
    
    if (!data.lastName.trim()) {
        errors.push('Last name is required');
        highlightError('lastName');
        isValid = false;
    }
    
    if (!data.email.trim()) {
        errors.push('Email is required');
        highlightError('email');
        isValid = false;
    } else if (!isValidEmail(data.email)) {
        errors.push('Please enter a valid email');
        highlightError('email');
        isValid = false;
    }
    
    if (!data.message.trim()) {
        errors.push('Message is required');
        highlightError('message');
        isValid = false;
    }
    
    // Show errors if any
    if (!isValid) {
        showFormErrors(errors);
    }
    
    return isValid;
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Highlight form errors
function highlightError(fieldId) {
    const field = document.getElementById(fieldId);
    if (field) {
        field.style.borderColor = '#ef4444';
        field.addEventListener('input', function() {
            field.style.borderColor = '';
        }, { once: true });
    }
}

// Show form errors
function showFormErrors(errors) {
    // Create or update error message
    let errorContainer = document.querySelector('.form-errors');
    
    if (!errorContainer) {
        errorContainer = document.createElement('div');
        errorContainer.className = 'form-errors';
        errorContainer.style.cssText = `
            background: #fee2e2;
            border: 1px solid #fecaca;
            color: #dc2626;
            padding: 1rem;
            border-radius: 10px;
            margin-bottom: 1rem;
            font-size: 0.9rem;
        `;
        
        const form = document.getElementById('contactForm');
        form.insertBefore(errorContainer, form.firstChild);
    }
    
    errorContainer.innerHTML = `
        <strong>Please fix the following errors:</strong>
        <ul style="margin: 0.5rem 0 0 1rem;">
            ${errors.map(error => `<li>${error}</li>`).join('')}
        </ul>
    `;
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        if (errorContainer) {
            errorContainer.remove();
        }
    }, 5000);
}

// Show success modal
function showSuccessModal() {
    const successModal = new bootstrap.Modal(document.getElementById('successModal'));
    successModal.show();
    
    // Add confetti effect
    createConfetti();
}

// Simple confetti effect
function createConfetti() {
    const colors = ['#1e3c72', '#4a9eff', '#10b981', '#f59e0b'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                top: -10px;
                left: ${Math.random() * 100}vw;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                z-index: 10000;
                pointer-events: none;
                transform: rotate(${Math.random() * 360}deg);
                animation: confettiFall 3s linear forwards;
            `;
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 3000);
        }, i * 50);
    }
}

// Add confetti animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes confettiFall {
        to {
            top: 100vh;
            transform: rotate(720deg);
        }
    }
`;
document.head.appendChild(style);

// Reset floating labels
function resetFloatingLabels() {
    const floatingInputs = document.querySelectorAll('.form-floating input, .form-floating textarea');
    floatingInputs.forEach(input => {
        input.value = '';
        input.classList.remove('has-value');
        input.dispatchEvent(new Event('input'));
    });
}

// Interactive Elements
function initializeInteractiveElements() {
    // Chat button functionality
    const chatBtn = document.querySelector('.chat-btn');
    if (chatBtn) {
        chatBtn.addEventListener('click', function() {
            alert('Chat feature coming soon! For now, please use our contact form or call us directly.');
        });
    }
    
    // Map directions button
    const mapBtn = document.querySelector('.map-btn');
    if (mapBtn) {
        mapBtn.addEventListener('click', function() {
            const address = "C5VX+36C, شارع, Al Mahjar, Jeddah 22412, Saudi Arabia";
            const url = `https://www.google.com/maps/search/${encodeURIComponent(address)}`;
            window.open(url, '_blank');
        });
    }
    
    // Social media links
    const socialLinks = document.querySelectorAll('.social-icon');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Social media pages coming soon!');
        });
    });
    
    // Phone and email links
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
    
    phoneLinks.forEach(link => {
        link.addEventListener('click', function() {
            console.log('Phone clicked:', link.href);
        });
    });
    
    emailLinks.forEach(link => {
        link.addEventListener('click', function() {
            console.log('Email clicked:', link.href);
        });
    });
}

// Scroll Animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    const animatedElements = document.querySelectorAll(`
        .contact-method,
        .accordion-item,
        .section-header,
        .hero-stats .stat-item
    `);
    
    animatedElements.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
}

// Add scroll animation styles
const scrollAnimationStyles = document.createElement('style');
scrollAnimationStyles.textContent = `
    .animate-on-scroll {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease-out;
    }
    
    .animate-on-scroll.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .hero-stats .stat-item.animate-on-scroll {
        transform: translateY(20px) scale(0.9);
    }
    
    .hero-stats .stat-item.animate-in {
        transform: translateY(0) scale(1);
    }
    
    .contact-method.animate-on-scroll {
        transform: translateX(-30px);
    }
    
    .contact-method.animate-in {
        transform: translateX(0);
    }
`;
document.head.appendChild(scrollAnimationStyles);

// Form field enhancements
document.addEventListener('DOMContentLoaded', function() {
    const floatingInputs = document.querySelectorAll('.form-floating input, .form-floating textarea');
    
    floatingInputs.forEach(input => {
        if (input.value.trim() !== '') {
            input.classList.add('has-value');
        }
        
        input.addEventListener('focus', function() {
            this.closest('.form-floating').classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.closest('.form-floating').classList.remove('focused');
            if (this.value.trim() !== '') {
                this.classList.add('has-value');
            } else {
                this.classList.remove('has-value');
            }
        });
        
        input.addEventListener('input', function() {
            if (this.value.trim() !== '') {
                this.classList.add('has-value');
            } else {
                this.classList.remove('has-value');
            }
        });
    });
});

// Add enhanced floating label styles
const enhancedFormStyles = document.createElement('style');
enhancedFormStyles.textContent = `
    .form-floating.focused {
        transform: scale(1.02);
    }
    
    .form-floating .form-control.has-value + label,
    .form-floating.focused label {
        top: 0.5rem;
        font-size: 0.8rem;
        color: #4a9eff;
        transform: translateY(0);
    }
    
    .form-control:valid {
        border-color: #10b981;
    }
    
    .form-control:invalid:not(:placeholder-shown) {
        border-color: #ef4444;
    }
`;
document.head.appendChild(enhancedFormStyles);

// Utility Functions
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            timeout = null;
            if (!immediate) func(...args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func(...args);
    };
}

// Performance optimized scroll handler
let ticking = false;

function updateOnScroll() {
    ticking = false;
}

document.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(updateOnScroll);
        ticking = true;
    }
});

// Error handling
window.addEventListener('error', function(e) {
    console.error('Contact page error:', e.error);
});

// Console welcome message
console.log('%c🌊 ASIA GLORY COMPANY LLC Contact Page Loaded Successfully! 🌊', 'color: #4a9eff; font-size: 16px; font-weight: bold;');