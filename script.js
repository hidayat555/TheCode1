  // Enhanced JavaScript for TheCode1 Website
// Beautiful animations and user-friendly interactions

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initializeNavigation();
    initializeScrollEffects();
    initializeAnimations();
    initializeModals();
    initializeServices();
    initializePortfolio();
    initializeTestimonials();
    initializeFAQ();
    initializeContact();
    initializeContactForm();
    initializeScrollToTop();
    
    console.log('🚀 TheCode1 Website initialized successfully!');
});

// Navigation System
function initializeNavigation() {
    const header = document.querySelector('.header');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Header scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });

        // Close menu when clicking on links
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        });

        // Close menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        });
    }

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// Scroll Effects and Animations
function initializeScrollEffects() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Add staggered animation delay for multiple elements
                const siblings = Array.from(entry.target.parentNode.children);
                const index = siblings.indexOf(entry.target);
                entry.target.style.animationDelay = `${index * 0.1}s`;
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.card, .service-card, .portfolio-card, .testimonial-card, .faq-item');
    animateElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });

    // Parallax effect for hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero');
        
        parallaxElements.forEach(element => {
            const rate = scrolled * -0.5;
            element.style.transform = `translateY(${rate}px)`;
        });
    });
}

// Enhanced Animations
function initializeAnimations() {
    // Create particle system
    createParticleSystem();
    
    // Add floating animation to random elements
    const floatingElements = document.querySelectorAll('.service-icon, .portfolio-card-icon');
    floatingElements.forEach((el, index) => {
        el.classList.add('float-animation');
        el.style.animationDelay = `${index * 0.5}s`;
    });

    // Add 3D effects to cards
    const cards = document.querySelectorAll('.service-card, .portfolio-card, .testimonial-card');
    cards.forEach(card => {
        card.classList.add('card-3d', 'click-effect');
        
        // Add magnetic effect
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            const rotateX = (y / rect.height - 0.5) * 20;
            const rotateY = (x / rect.width - 0.5) * -20;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
        });
    });

    // Add pulse animation to important elements
    const pulseElements = document.querySelectorAll('.btn-primary, .stat-item');
    pulseElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            el.classList.add('pulse-animation');
        });
        
        el.addEventListener('mouseleave', () => {
            el.classList.remove('pulse-animation');
        });
    });

    // Typing animation for hero title
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        
        setTimeout(typeWriter, 1000);
    }

    // Add shimmer effect to buttons
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
    buttons.forEach(button => {
        button.classList.add('shimmer');
    });

    // Add glow effect to important elements
    const glowElements = document.querySelectorAll('.nav-logo, .hero-title');
    glowElements.forEach(el => {
        el.classList.add('glow');
    });
}

// Particle System
function createParticleSystem() {
    const particleContainer = document.createElement('div');
    particleContainer.className = 'particle-container';
    document.body.appendChild(particleContainer);
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 20}s`;
        particle.style.animationDuration = `${Math.random() * 10 + 15}s`;
        particleContainer.appendChild(particle);
    }
}

// Modal System
function initializeModals() {
    // Create modal container if it doesn't exist
    if (!document.querySelector('.modal-container')) {
        const modalContainer = document.createElement('div');
        modalContainer.className = 'modal-container';
        document.body.appendChild(modalContainer);
    }

    // Close modals when clicking outside
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target);
        }
    });

    // Close modals with escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const openModal = document.querySelector('.modal.active');
            if (openModal) {
                closeModal(openModal);
            }
        }
    });
}

function openModal(content, title = '') {
    const modalContainer = document.querySelector('.modal-container');
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3 class="modal-title">${title}</h3>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                ${content}
            </div>
        </div>
    `;

    modalContainer.appendChild(modal);
    
    // Trigger animation
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);

    // Close button functionality
    modal.querySelector('.modal-close').addEventListener('click', () => {
        closeModal(modal);
    });
}

function closeModal(modal) {
    modal.classList.remove('active');
    setTimeout(() => {
        modal.remove();
    }, 300);
}

// Services System - Static (no dynamic rendering needed)
function initializeServices() {
    // Add enhanced click animations and interactions to existing service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        // Click animation with 3D effect
        card.addEventListener('click', (e) => {
            // Create ripple effect
            createRippleEffect(e, card);
            
            // 3D click animation
            card.style.transform = 'perspective(1000px) rotateX(5deg) rotateY(5deg) scale(0.95)';
            setTimeout(() => {
                card.style.transform = '';
            }, 150);
            
            // Add temporary glow effect
            card.classList.add('glow');
            setTimeout(() => {
                card.classList.remove('glow');
            }, 2000);
        });

        // Enhanced hover effects
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transition = 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        });
    });
}

function showServiceDetails(serviceId) {
    const serviceData = {
        'ai-development': {
            title: 'AI Development Services',
            content: `
                <h4>Transform Your Business with AI</h4>
                <p>Our AI development services help you leverage the power of artificial intelligence to automate processes, gain insights from data, and create intelligent applications that drive business growth.</p>
                
                <h5>What We Offer:</h5>
                <ul>
                    <li>Custom Machine Learning Models</li>
                    <li>Natural Language Processing Solutions</li>
                    <li>Computer Vision Applications</li>
                    <li>Predictive Analytics Systems</li>
                    <li>AI Chatbots and Virtual Assistants</li>
                </ul>
                
                <h5>Technologies We Use:</h5>
                <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-top: 16px;">
                    <span style="background: #e3f2fd; color: #1976d2; padding: 4px 12px; border-radius: 20px; font-size: 14px;">Python</span>
                    <span style="background: #e3f2fd; color: #1976d2; padding: 4px 12px; border-radius: 20px; font-size: 14px;">TensorFlow</span>
                    <span style="background: #e3f2fd; color: #1976d2; padding: 4px 12px; border-radius: 20px; font-size: 14px;">PyTorch</span>
                    <span style="background: #e3f2fd; color: #1976d2; padding: 4px 12px; border-radius: 20px; font-size: 14px;">OpenAI</span>
                </div>
            `
        },
        'web-development': {
            title: 'Web Development Services',
            content: `
                <h4>Modern Web Solutions</h4>
                <p>We create stunning, responsive websites and web applications that deliver exceptional user experiences and drive business results.</p>
                
                <h5>Our Expertise:</h5>
                <ul>
                    <li>Responsive Web Design</li>
                    <li>E-commerce Solutions</li>
                    <li>Web Application Development</li>
                    <li>Performance Optimization</li>
                    <li>SEO & Analytics Integration</li>
                </ul>
                
                <h5>Technologies We Use:</h5>
                <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-top: 16px;">
                    <span style="background: #e8f5e8; color: #2e7d32; padding: 4px 12px; border-radius: 20px; font-size: 14px;">React</span>
                    <span style="background: #e8f5e8; color: #2e7d32; padding: 4px 12px; border-radius: 20px; font-size: 14px;">Vue.js</span>
                    <span style="background: #e8f5e8; color: #2e7d32; padding: 4px 12px; border-radius: 20px; font-size: 14px;">Node.js</span>
                    <span style="background: #e8f5e8; color: #2e7d32; padding: 4px 12px; border-radius: 20px; font-size: 14px;">Next.js</span>
                </div>
            `
        }
    };

    const service = serviceData[serviceId];
    if (service) {
        openModal(service.content, service.title);
    }
}

// Portfolio System - Static (no dynamic rendering needed)
function initializePortfolio() {
    // Portfolio content is now static in HTML
    // Add any interactive features here if needed
}

function showProjectDetails(projectId) {
    const projectData = {
        'project-1': {
            title: 'AI-Powered E-commerce Platform',
            content: `
                <h4>Project Overview</h4>
                <p>This innovative e-commerce platform leverages artificial intelligence to provide personalized shopping experiences and automated customer service.</p>
                
                <h5>Key Features:</h5>
                <ul>
                    <li>AI-powered product recommendations</li>
                    <li>Automated customer service chatbot</li>
                    <li>Real-time inventory management</li>
                    <li>Advanced analytics dashboard</li>
                    <li>Mobile-responsive design</li>
                </ul>
                
                <h5>Results:</h5>
                <ul>
                    <li>40% increase in conversion rates</li>
                    <li>60% reduction in customer service queries</li>
                    <li>25% improvement in user engagement</li>
                </ul>
            `
        }
    };

    const project = projectData[projectId];
    if (project) {
        openModal(project.content, project.title);
    }
}

// Testimonials System - Static (no dynamic rendering needed)
function initializeTestimonials() {
    // Testimonials content is now static in HTML
    // Add any interactive features here if needed
}

// FAQ System - Static (no dynamic rendering needed)
function initializeFAQ() {
    // FAQ content is now static in HTML
    // Add any interactive features here if needed
}

// Contact System
function initializeContact() {
    // Contact form handling
    const contactForm = document.querySelector('#contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }

    // Newsletter subscription
    const newsletterForm = document.querySelector('.newsletter');
    if (newsletterForm) {
        const button = newsletterForm.querySelector('button');
        const input = newsletterForm.querySelector('input');
        
        button.addEventListener('click', (e) => {
            e.preventDefault();
            if (input.value.trim()) {
                showNotification('Thank you for subscribing to our newsletter!', 'success');
                input.value = '';
            } else {
                showNotification('Please enter a valid email address.', 'error');
            }
        });
    }
}

function handleContactSubmit(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Validate required fields
    if (!data.name || !data.email || !data.service || !data.message) {
        showNotification('Please fill in all required fields.', 'error');
        return;
    }
    
    // Simulate form submission
    const submitButton = e.target.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;
    
    // Create email content
    const emailContent = `
New Service Inquiry from TheCode1 Website

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone || 'Not provided'}
Company: ${data.company || 'Not provided'}
Service: ${data.service}
Budget: ${data.budget || 'Not specified'}
Timeline: ${data.timeline || 'Not specified'}

Message:
${data.message}

---
This message was sent from the contact form on TheCode1 website.
    `;
    
    // In a real implementation, you would send this to your backend
    // For now, we'll simulate the process
    setTimeout(() => {
        showNotification('Thank you for your inquiry! Muhammad Ahmad will contact you within 24 hours.', 'success');
        e.target.reset();
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        
        // Log the form data (in production, this would be sent to your server)
        console.log('Contact form submission:', data);
        console.log('Email content:', emailContent);
    }, 2000);
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;

    // Add styles if not already present
    if (!document.querySelector('#notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                background: white;
                border-radius: 12px;
                box-shadow: 0 10px 25px rgba(0,0,0,0.1);
                padding: 16px 20px;
                z-index: 3000;
                transform: translateX(400px);
                transition: transform 0.3s ease;
                border-left: 4px solid #2563eb;
                max-width: 400px;
            }
            .notification-success { border-left-color: #10b981; }
            .notification-error { border-left-color: #ef4444; }
            .notification-warning { border-left-color: #f59e0b; }
            .notification-content {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 12px;
            }
            .notification-close {
                background: none;
                border: none;
                font-size: 18px;
                cursor: pointer;
                color: #6b7280;
                padding: 0;
                width: 20px;
                height: 20px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .notification.visible {
                transform: translateX(0);
            }
        `;
        document.head.appendChild(styles);
    }

    document.body.appendChild(notification);

    // Show notification
    setTimeout(() => {
        notification.classList.add('visible');
    }, 10);

    // Close button functionality
    notification.querySelector('.notification-close').addEventListener('click', () => {
        hideNotification(notification);
    });

    // Auto-hide after 5 seconds
    setTimeout(() => {
        hideNotification(notification);
    }, 5000);
}

function hideNotification(notification) {
    notification.classList.remove('visible');
    setTimeout(() => {
        notification.remove();
    }, 300);
}

// Scroll to Top
function initializeScrollToTop() {
    // Create scroll to top button if it doesn't exist
    if (!document.querySelector('.scroll-to-top')) {
        const scrollButton = document.createElement('button');
        scrollButton.className = 'scroll-to-top';
        scrollButton.innerHTML = '↑';
        scrollButton.setAttribute('aria-label', 'Scroll to top');
        document.body.appendChild(scrollButton);

        // Show/hide button based on scroll position
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollButton.classList.add('visible');
            } else {
                scrollButton.classList.remove('visible');
            }
        });

        // Scroll to top functionality
        scrollButton.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// Open Gmail directly with company email
function openGmail() {
    const companyEmail = 'softwarehub6427980@gmail.com';
    
    // Get form data
    const form = document.getElementById('contact-form');
    const formData = new FormData(form);
    
    const name = formData.get('name') || '';
    const email = formData.get('email') || '';
    const phone = formData.get('phone') || '';
    const company = formData.get('company') || '';
    const service = formData.get('service') || '';
    const budget = formData.get('budget') || '';
    const timeline = formData.get('timeline') || '';
    const message = formData.get('message') || '';
    
    // Create email subject
    const subject = name ? `Service Inquiry from ${name} - ${service}` : 'Service Inquiry - TheCode1';
    
    // Create email body
    const emailBody = `
Hello TheCode1 Team,

I am interested in your services and would like to discuss a potential project.

Client Information:
- Name: ${name}
- Email: ${email}
- Phone: ${phone || 'Not provided'}
- Company: ${company || 'Not provided'}

Service Details:
- Service Interested In: ${service || 'Not specified'}
- Project Budget: ${budget || 'Not specified'}
- Project Timeline: ${timeline || 'Not specified'}

Project Description:
${message}

I look forward to hearing from you soon.

Best regards,
${name || 'Potential Client'}

---
This message was sent from TheCode1 website contact form.
Location: KoheNoor Phase 1, Faisalabad, Pakistan
    `;
    
    // Create Gmail URL
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(companyEmail)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;
    
    // Open Gmail in new tab
    window.open(gmailUrl, '_blank');
    
    // Show success notification
    showNotification('Gmail opened! Please send the email to contact us.', 'success');
}

// Open default email client (original functionality)
function openEmailClient() {
    const companyEmail = 'softwarehub6427980@gmail.com';
    
    // Get form data
    const form = document.getElementById('contact-form');
    const formData = new FormData(form);
    
    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const company = formData.get('company');
    const service = formData.get('service');
    const budget = formData.get('budget');
    const timeline = formData.get('timeline');
    const message = formData.get('message');
    
    // Create email content
    const emailSubject = `New Service Inquiry from ${name} - ${service}`;
    const emailBody = `
New Service Inquiry Received

Client Information:
- Name: ${name}
- Email: ${email}
- Phone: ${phone || 'Not provided'}
- Company: ${company || 'Not provided'}

Service Details:
- Service Interested In: ${service}
- Project Budget: ${budget || 'Not specified'}
- Project Timeline: ${timeline || 'Not specified'}

Project Description:
${message}

---
This message was sent from TheCode1 website contact form.
Location: KoheNoor Phase 1, Faisalabad, Pakistan
    `;
    
    // Create mailto link
    const mailtoLink = `mailto:${companyEmail}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    // Show success message
    showNotification('Email client opened! Please send the message to contact us.', 'success');
}

// Service Card Click Handler - Scroll to Contact Form
function scrollToContactForm(serviceValue) {
    // Scroll to contact form with smooth animation
    const contactSection = document.getElementById('contact');
    if (contactSection) {
        contactSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
        
        // Pre-select the service in the dropdown after a short delay
        setTimeout(() => {
            const serviceSelect = document.getElementById('service');
            if (serviceSelect) {
                serviceSelect.value = serviceValue;
                
                // Add visual feedback
                serviceSelect.style.borderColor = 'var(--primary)';
                serviceSelect.style.boxShadow = '0 0 0 3px rgba(37, 99, 235, 0.1)';
                
                // Remove highlight after 3 seconds
                setTimeout(() => {
                    serviceSelect.style.borderColor = '';
                    serviceSelect.style.boxShadow = '';
                }, 3000);
                
                // Show notification
                showNotification(`Service "${getServiceDisplayName(serviceValue)}" selected! Please fill out the form below.`, 'success');
            }
        }, 500);
    }
}

// Get display name for service
function getServiceDisplayName(serviceValue) {
    const serviceNames = {
        'ai-development': 'AI Development Services',
        'ai-chatbot': 'AI Chatbot Development',
        'chatgpt-integration': 'Chat GPT Integrations',
        'machine-learning': 'Machine Learning',
        'computer-vision': 'Computer Vision',
        'predictive-modeling': 'Predictive Modelling',
        'custom-software': 'Custom Software',
        'web-development': 'Custom Web Development',
        'mobile-app': 'Mobile App Development',
        'blockchain-development': 'Blockchain Development',
        'devops': 'DevOps',
        'nlp': 'Natural Language Processing',
        'staff-augmentation': 'Staff Augmentation',
        'ui-ux': 'UI UX Design'
    };
    return serviceNames[serviceValue] || serviceValue;
}

// Contact Form Email Functionality (Legacy - now using direct button functions)
function initializeContactForm() {
    // This function is now replaced by openGmail() and openEmailClient()
    // Keeping for backward compatibility
    console.log('Contact form initialized - use openGmail() or openEmailClient() functions');
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10B981' : type === 'error' ? '#EF4444' : '#3B82F6'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        max-width: 400px;
        animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => notification.remove(), 300);
    });
}

// Utility Functions
function debounce(func, wait) {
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

// Performance optimization
const debouncedScroll = debounce(() => {
    // Handle scroll events efficiently
}, 10);

window.addEventListener('scroll', debouncedScroll);

// Ripple Effect Function
function createRippleEffect(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: radial-gradient(circle, rgba(37, 99, 235, 0.3) 0%, transparent 70%);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
        z-index: 1000;
    `;
    
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Add ripple animation to CSS
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Enhanced Button Interactions
function enhanceButtonInteractions() {
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            createRippleEffect(e, button);
            
            // Add click animation
            button.style.transform = 'scale(0.95)';
            setTimeout(() => {
                button.style.transform = '';
            }, 150);
        });
    });
}

// Initialize enhanced interactions
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(enhanceButtonInteractions, 1000);
});

// Export functions for global access
window.showServiceDetails = showServiceDetails;
window.showProjectDetails = showProjectDetails;
window.openModal = openModal;
window.closeModal = closeModal;
window.showNotification = showNotification;
window.createRippleEffect = createRippleEffect;
