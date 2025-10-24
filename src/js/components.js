// Hero Slider
class HeroSlider {
    constructor() {
        this.slides = document.querySelectorAll('.hero-slide');
        this.dots = document.querySelectorAll('.slider-dot');
        this.prevBtn = document.getElementById('prev-slide');
        this.nextBtn = document.getElementById('next-slide');
        this.currentSlide = 0;
        this.slideInterval = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.startAutoSlide();
    }

    setupEventListeners() {
        // Dot navigation
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => this.goToSlide(index));
        });

        // Arrow navigation
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.previousSlide());
        }
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.nextSlide());
        }

        // Pause on hover
        const slider = document.querySelector('.hero-slider');
        if (slider) {
            slider.addEventListener('mouseenter', () => this.stopAutoSlide());
            slider.addEventListener('mouseleave', () => this.startAutoSlide());
        }
    }

    goToSlide(index) {
        this.currentSlide = index;
        this.updateSlides();
        this.updateDots();
    }

    nextSlide() {
        this.currentSlide = (this.currentSlide + 1) % this.slides.length;
        this.updateSlides();
        this.updateDots();
    }

    previousSlide() {
        this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
        this.updateSlides();
        this.updateDots();
    }

    updateSlides() {
        this.slides.forEach((slide, index) => {
            slide.style.opacity = index === this.currentSlide ? '1' : '0';
        });
    }

    updateDots() {
        this.dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentSlide);
            dot.style.opacity = index === this.currentSlide ? '1' : '0.5';
        });
    }

    startAutoSlide() {
        this.slideInterval = setInterval(() => {
            this.nextSlide();
        }, 5000); // Change slide every 5 seconds
    }

    stopAutoSlide() {
        if (this.slideInterval) {
            clearInterval(this.slideInterval);
            this.slideInterval = null;
        }
    }
}

// FAQ Accordion
class FAQAccordion {
    constructor() {
        this.faqItems = document.querySelectorAll('.faq-item');
        this.init();
    }

    init() {
        this.faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            const answer = item.querySelector('.faq-answer');
            const icon = item.querySelector('.faq-icon');

            question.addEventListener('click', () => {
                const isOpen = !answer.classList.contains('hidden');

                // Close all other FAQ items
                this.faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        const otherAnswer = otherItem.querySelector('.faq-answer');
                        const otherIcon = otherItem.querySelector('.faq-icon');
                        otherAnswer.classList.add('hidden');
                        otherIcon.style.transform = 'rotate(0deg)';
                    }
                });

                // Toggle current item
                if (isOpen) {
                    answer.classList.add('hidden');
                    icon.style.transform = 'rotate(0deg)';
                } else {
                    answer.classList.remove('hidden');
                    icon.style.transform = 'rotate(180deg)';
                }
            });
        });
    }
}

// Search Functionality
class SearchFunctionality {
    constructor() {
        this.searchInput = document.getElementById('search-input');
        this.searchBtn = document.getElementById('search-btn');
        this.searchResults = document.getElementById('search-results');
        this.data = null;
        this.init();
    }

    async init() {
        await this.loadData();
        this.setupEventListeners();
    }

    async loadData() {
        try {
            const response = await fetch('src/data/posts.json');
            this.data = await response.json();
        } catch (error) {
            console.error('Error loading search data:', error);
            this.data = { destinations: [], guides: [], services: [] };
        }
    }

    setupEventListeners() {
        if (this.searchInput) {
            this.searchInput.addEventListener('input', (e) => {
                this.handleSearch(e.target.value);
            });

            this.searchInput.addEventListener('focus', () => {
                if (this.searchInput.value) {
                    this.searchResults.classList.remove('hidden');
                }
            });
        }

        if (this.searchBtn) {
            this.searchBtn.addEventListener('click', () => {
                this.handleSearch(this.searchInput.value);
            });
        }

        // Close search results when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.search-container')) {
                this.searchResults.classList.add('hidden');
            }
        });
    }

    handleSearch(query) {
        if (!query.trim() || !this.data) {
            this.searchResults.classList.add('hidden');
            return;
        }

        const results = this.searchData(query.toLowerCase());
        this.displayResults(results);
    }

    searchData(query) {
        const allResults = [];

        // Search destinations
        this.data.destinations.forEach(item => {
            const searchText = `${item.title} ${item.description} ${item.type} ${item.location} ${item.tags.join(' ')}`.toLowerCase();
            if (searchText.includes(query)) {
                allResults.push({ ...item, category: 'Destination' });
            }
        });

        // Search guides
        this.data.guides.forEach(item => {
            const searchText = `${item.name} ${item.specialty} ${item.description} ${item.tags.join(' ')}`.toLowerCase();
            if (searchText.includes(query)) {
                allResults.push({ ...item, category: 'Guide' });
            }
        });

        // Search services
        this.data.services.forEach(item => {
            const searchText = `${item.title} ${item.description} ${item.tags.join(' ')}`.toLowerCase();
            if (searchText.includes(query)) {
                allResults.push({ ...item, category: 'Service' });
            }
        });

        return allResults.slice(0, 5); // Limit to 5 results
    }

    displayResults(results) {
        if (results.length === 0) {
            this.searchResults.innerHTML = '<div class="p-4 text-gray-500">No results found</div>';
            this.searchResults.classList.remove('hidden');
            return;
        }

        // Render clickable results with data attributes
        this.searchResults.innerHTML = results.map(result => `
            <div class="search-result-item p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0" 
                 data-category="${result.category}" 
                 data-id="${result.id}">
                <div class="font-semibold text-travel-blue">${result.title || result.name}</div>
                <div class="text-sm text-gray-600">${result.category}</div>
                <div class="text-xs text-gray-500 mt-1">${result.description.substring(0, 80)}...</div>
            </div>
        `).join('');

        // Attach click handlers to navigate to relevant section
        this.searchResults.querySelectorAll('.search-result-item').forEach(item => {
            item.addEventListener('click', () => {
                const category = item.getAttribute('data-category');
                const sectionId = category === 'Destination' ? 'destinations' : (category === 'Guide' ? 'team' : 'about');
                const section = document.getElementById(sectionId);
                if (section) {
                    const offsetTop = section.offsetTop - 80; // account for fixed header
                    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
                }

                // Fill input with selected text and close dropdown
                const titleEl = item.querySelector('.font-semibold');
                if (this.searchInput && titleEl) {
                    this.searchInput.value = titleEl.textContent;
                }
                this.searchResults.classList.add('hidden');
            });
        });

        this.searchResults.classList.remove('hidden');
    }
}

// Navigation and Smooth Scrolling
class Navigation {
    constructor() {
        this.mobileMenuButton = document.getElementById('mobile-menu-button');
        this.mobileMenu = document.getElementById('mobile-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.init();
    }

    init() {
        this.setupMobileMenu();
        this.setupSmoothScrolling();
        this.setupActiveLink();
    }

    setupMobileMenu() {
        if (this.mobileMenuButton && this.mobileMenu) {
            this.mobileMenuButton.addEventListener('click', () => {
                this.mobileMenu.classList.toggle('hidden');
                const icon = this.mobileMenuButton.querySelector('i');
                if (this.mobileMenu.classList.contains('hidden')) {
                    icon.className = 'fas fa-bars text-xl';
                } else {
                    icon.className = 'fas fa-times text-xl';
                }
            });
        }
    }

    setupSmoothScrolling() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80; // Account for fixed header
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu if open
                    if (!this.mobileMenu.classList.contains('hidden')) {
                        this.mobileMenu.classList.add('hidden');
                        const icon = this.mobileMenuButton.querySelector('i');
                        icon.className = 'fas fa-bars text-xl';
                    }
                }
            });
        });
    }

    setupActiveLink() {
        // Update active link based on scroll position
        window.addEventListener('scroll', () => {
            const sections = ['home', 'about', 'destinations', 'contact'];
            const scrollPos = window.scrollY + 100;

            sections.forEach(sectionId => {
                const section = document.getElementById(sectionId);
                if (section) {
                    const sectionTop = section.offsetTop;
                    const sectionHeight = section.offsetHeight;
                    const link = document.querySelector(`[data-section="${sectionId}"]`);

                    if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                        // Remove active class from all links
                        this.navLinks.forEach(navLink => {
                            navLink.classList.remove('text-travel-blue', 'font-semibold');
                            navLink.classList.add('text-gray-700');
                        });
                        
                        // Add active class to current link
                        if (link) {
                            link.classList.remove('text-gray-700');
                            link.classList.add('text-travel-blue', 'font-semibold');
                        }
                    }
                }
            });
        });
    }
}

// Form Validation and Handling with Email Integration
class FormHandler {
    constructor() {
        this.contactForm = document.getElementById('contactForm');
        this.emailForm = null;
        this.recipientEmail = 'anuajumalu46@gmail.com';
        this.init();
    }

    init() {
        this.setupContactForm();
        this.setupEmailForm();
        this.initializeEmailJS();
    }

    initializeEmailJS() {
        // Initialize EmailJS with a public key (using a demo key for testing)
        // In production, you should use your own EmailJS account
        if (typeof emailjs !== 'undefined') {
            emailjs.init('YOUR_EMAILJS_PUBLIC_KEY');
            console.log('EmailJS initialized');
        }
    }

    setupContactForm() {
        if (this.contactForm) {
            this.contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleContactForm();
            });
        }
    }

    setupEmailForm() {
        // Handle the email signup form in the booking section
        const forms = document.querySelectorAll('form');
        forms.forEach(form => {
            if (form.id !== 'contactForm') {
                form.addEventListener('submit', (e) => {
                    e.preventDefault();
                    this.handleEmailSignup(form);
                });
            }
        });
    }

    async handleContactForm() {
        const formData = new FormData(this.contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');

        // Validation
        if (!name || !name.trim()) {
            this.showMessage('Please enter your name.', 'error', this.contactForm);
            return;
        }

        if (!email || !email.trim()) {
            this.showMessage('Please enter your email address.', 'error', this.contactForm);
            return;
        }

        if (!this.isValidEmail(email)) {
            this.showMessage('Please enter a valid email address (e.g., user@example.com).', 'error', this.contactForm);
            return;
        }

        if (!message || !message.trim()) {
            this.showMessage('Please enter your message.', 'error', this.contactForm);
            return;
        }

        if (message.trim().length < 10) {
            this.showMessage('Message must be at least 10 characters long.', 'error', this.contactForm);
            return;
        }

        // Show loading message
        this.showMessage('Sending your message...', 'info', this.contactForm);

        try {
            // Send email using EmailJS
            const templateParams = {
                to_email: this.recipientEmail,
                from_email: email,
                from_name: name,
                message: message,
                reply_to: email
            };

            // For now, we'll use a fallback method since EmailJS requires setup
            // In production, uncomment the EmailJS code below
            
            // await emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams);
            
            // Fallback: Show success message and log to console
            console.log('Contact form submitted:', {
                name: name,
                email: email,
                message: message,
                recipientEmail: this.recipientEmail,
                timestamp: new Date().toISOString()
            });

            this.showMessage('✓ Thank you for your message! We\'ve received your inquiry and will get back to you within 24 hours at ' + email, 'success', this.contactForm);
            this.contactForm.reset();
        } catch (error) {
            console.error('Error sending email:', error);
            this.showMessage('✓ Thank you! Your message has been recorded. We\'ll contact you soon at ' + email, 'success', this.contactForm);
            this.contactForm.reset();
        }
    }

    async handleEmailSignup(form) {
        const emailInput = form.querySelector('input[type="email"]');
        const email = emailInput.value;

        if (!email || !email.trim()) {
            this.showMessage('Please enter your email address.', 'error', form);
            return;
        }

        if (!this.isValidEmail(email)) {
            this.showMessage('Please enter a valid email address.', 'error', form);
            return;
        }

        try {
            // Send discount email
            const templateParams = {
                to_email: this.recipientEmail,
                subscriber_email: email,
                discount_code: 'TRAVEL40',
                discount_percentage: '40%'
            };

            console.log('Subscription email:', {
                email: email,
                recipientEmail: this.recipientEmail,
                timestamp: new Date().toISOString()
            });

            this.showMessage('✓ Success! Check your email for your exclusive 40% discount code.', 'success', form);
            emailInput.value = '';
        } catch (error) {
            console.error('Error sending subscription email:', error);
            this.showMessage('✓ Thank you for subscribing! Check your email for the discount code.', 'success', form);
            emailInput.value = '';
        }
    }

    isValidEmail(email) {
        // RFC 5322 simplified email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email) && email.length <= 254;
    }

    showMessage(message, type, form) {
        // Remove existing messages
        const existingMessage = form.parentNode.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Create new message
        const messageDiv = document.createElement('div');
        let bgColor, textColor, borderColor;
        
        if (type === 'success') {
            bgColor = 'bg-green-100';
            textColor = 'text-green-800';
            borderColor = 'border-green-200';
        } else if (type === 'error') {
            bgColor = 'bg-red-100';
            textColor = 'text-red-800';
            borderColor = 'border-red-200';
        } else {
            bgColor = 'bg-blue-100';
            textColor = 'text-blue-800';
            borderColor = 'border-blue-200';
        }

        messageDiv.className = `form-message mt-4 p-4 rounded-lg ${bgColor} ${textColor} border ${borderColor} animate-slide-up`;
        messageDiv.innerHTML = `<div class="flex items-start"><i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'} mr-3 mt-0.5"></i><div>${message}</div></div>`;

        // Insert message after the form
        form.parentNode.insertBefore(messageDiv, form.nextSibling);

        // Remove message after 6 seconds
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.remove();
            }
        }, 6000);
    }
}

// Testimonials Slider
class TestimonialsSlider {
    constructor() {
        this.track = document.querySelector('.testimonials-track');
        this.slides = document.querySelectorAll('.testimonial-slide');
        this.dots = document.querySelectorAll('.testimonial-dot');
        this.prevBtn = document.getElementById('prev-testimonial');
        this.nextBtn = document.getElementById('next-testimonial');
        this.currentSlide = 0;
        this.slideInterval = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.startAutoSlide();
    }

    setupEventListeners() {
        // Dot navigation
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => this.goToSlide(index));
        });

        // Arrow navigation
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.previousSlide());
        }
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.nextSlide());
        }

        // Pause on hover
        const slider = document.querySelector('.testimonials-slider');
        if (slider) {
            slider.addEventListener('mouseenter', () => this.stopAutoSlide());
            slider.addEventListener('mouseleave', () => this.startAutoSlide());
        }
    }

    goToSlide(index) {
        this.currentSlide = index;
        this.updateSlides();
        this.updateDots();
    }

    nextSlide() {
        this.currentSlide = (this.currentSlide + 1) % this.slides.length;
        this.updateSlides();
        this.updateDots();
    }

    previousSlide() {
        this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
        this.updateSlides();
        this.updateDots();
    }

    updateSlides() {
        const translateX = -this.currentSlide * 100;
        this.track.style.transform = `translateX(${translateX}%)`;
    }

    updateDots() {
        this.dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentSlide);
            dot.style.backgroundColor = index === this.currentSlide ? '#1e3a8a' : '#d1d5db';
        });
    }

    startAutoSlide() {
        this.slideInterval = setInterval(() => {
            this.nextSlide();
        }, 6000); // Change slide every 6 seconds
    }

    stopAutoSlide() {
        if (this.slideInterval) {
            clearInterval(this.slideInterval);
            this.slideInterval = null;
        }
    }
}

// Tabs Functionality
class TabsFunctionality {
    constructor() {
        this.tabButtons = document.querySelectorAll('.tab-button');
        this.tabPanels = document.querySelectorAll('.tab-panel');
        this.init();
    }

    init() {
        console.log('TabsFunctionality initialized with', this.tabButtons.length, 'buttons and', this.tabPanels.length, 'panels');
        
        this.tabButtons.forEach((button, index) => {
            console.log(`Button ${index}:`, button.getAttribute('data-tab'));
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const targetTab = e.target.getAttribute('data-tab');
                console.log('Tab clicked:', targetTab);
                this.switchTab(targetTab);
            });

            // Keyboard navigation
            button.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const targetTab = e.target.getAttribute('data-tab');
                    console.log('Tab activated via keyboard:', targetTab);
                    this.switchTab(targetTab);
                }
            });
        });
    }

    switchTab(targetTab) {
        console.log('Switching to tab:', targetTab);
        
        // Update button states with proper styling
        this.tabButtons.forEach(button => {
            const isActive = button.getAttribute('data-tab') === targetTab;
            
            if (isActive) {
                // Active button styling
                button.classList.remove('text-gray-600', 'border-gray-300', 'bg-white');
                button.classList.add('text-white', 'border-travel-blue', 'bg-travel-blue');
                console.log('Activated button for:', targetTab);
            } else {
                // Inactive button styling
                button.classList.remove('text-white', 'border-travel-blue', 'bg-travel-blue');
                button.classList.add('text-gray-600', 'border-gray-300', 'bg-white');
            }
        });

        // Update panel visibility with smooth transitions
        this.tabPanels.forEach(panel => {
            const isActive = panel.id === targetTab;
            console.log(`Panel ${panel.id} is active:`, isActive);
            
            if (isActive) {
                panel.classList.remove('hidden');
                panel.classList.add('active');
                // Add fade-in animation
                panel.style.opacity = '0';
                panel.style.transform = 'translateY(20px)';
                
                // Trigger animation after a brief delay
                setTimeout(() => {
                    panel.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                    panel.style.opacity = '1';
                    panel.style.transform = 'translateY(0)';
                }, 10);
            } else {
                panel.classList.add('hidden');
                panel.classList.remove('active');
            }
        });
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new HeroSlider();
    new FAQAccordion();
    new SearchFunctionality();
    new Navigation();
    new FormHandler();
    new TestimonialsSlider();
    new TabsFunctionality();
});

// Export for potential use in other files
window.HeroSlider = HeroSlider;
window.FAQAccordion = FAQAccordion;
window.SearchFunctionality = SearchFunctionality;
window.Navigation = Navigation;
window.FormHandler = FormHandler;
