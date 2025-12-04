// ===================================
// PORTFOLIO WEBSITE - MAIN JAVASCRIPT
// ===================================

// Strict mode for better error handling
'use strict';

// ===================================
// DARK MODE FUNCTIONALITY
// ===================================

/**
 * Dark mode toggle with localStorage persistence
 */
const darkModeToggle = document.getElementById('darkModeToggle');
const html = document.documentElement;

// Check for saved user preference, default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', currentTheme);

// Update icon based on current theme
function updateDarkModeIcon() {
    const icon = darkModeToggle.querySelector('i');
    const currentTheme = html.getAttribute('data-theme');

    if (currentTheme === 'dark') {
        icon.className = 'fas fa-sun';
    } else {
        icon.className = 'fas fa-moon';
    }
}

// Initialize icon on page load
updateDarkModeIcon();

// Toggle dark mode on button click
darkModeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateDarkModeIcon();
});

// ===================================
// MOBILE NAVIGATION
// ===================================

/**
 * Mobile menu toggle functionality
 */
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle mobile menu
mobileMenuToggle.addEventListener('click', () => {
    mobileMenuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
        mobileMenuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ===================================
// SMOOTH SCROLLING
// ===================================

/**
 * Smooth scroll for navigation links
 * Note: CSS scroll-behavior is used as primary method,
 * this is a fallback for browsers that don't support it
 */
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');

        if (targetId.startsWith('#')) {
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ===================================
// STICKY NAVBAR
// ===================================

/**
 * Add shadow to navbar on scroll
 */
const navbar = document.getElementById('navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // Add shadow when scrolled
    if (scrollTop > 50) {
        navbar.style.boxShadow = '0 4px 6px -1px var(--color-shadow)';
    } else {
        navbar.style.boxShadow = 'var(--shadow-sm)';
    }

    lastScrollTop = scrollTop;
});

// ===================================
// ACTIVE SECTION HIGHLIGHTING
// ===================================

/**
 * Highlight active navigation link based on scroll position
 */
const sections = document.querySelectorAll('section[id]');

function highlightActiveSection() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 150;
        const sectionId = section.getAttribute('id');
        const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            correspondingLink?.classList.add('active');
        } else {
            correspondingLink?.classList.remove('active');
        }
    });
}

window.addEventListener('scroll', highlightActiveSection);

// ===================================
// BACK TO TOP BUTTON
// ===================================

/**
 * Show/hide back to top button based on scroll position
 */
const backToTopButton = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopButton.classList.add('visible');
    } else {
        backToTopButton.classList.remove('visible');
    }
});

// Scroll to top on button click
backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===================================
// SKILL BARS ANIMATION
// ===================================

/**
 * Animate skill bars when they come into view
 */
const skillBars = document.querySelectorAll('.skill-bar-fill');

// Intersection Observer for skill bars
const skillBarObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const skillBar = entry.target;
            const percentage = skillBar.getAttribute('data-percentage');

            // Set CSS custom property and add animated class
            skillBar.style.setProperty('--skill-width', `${percentage}%`);
            skillBar.classList.add('animated');

            // Unobserve after animation
            skillBarObserver.unobserve(skillBar);
        }
    });
}, {
    threshold: 0.5
});

// Observe all skill bars
skillBars.forEach(bar => {
    skillBarObserver.observe(bar);
});

// ===================================
// SCROLL REVEAL ANIMATIONS
// ===================================

/**
 * Reveal elements on scroll with fade-in animation
 */
const revealElements = document.querySelectorAll('.education-item, .project-card, .certification-card, .skill-category');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Add stagger effect
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);

            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

// Set initial state and observe elements
revealElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    revealObserver.observe(element);
});

// ===================================
// CONTACT FORM HANDLING
// ===================================

/**
 * Handle contact form submission with mailto fallback
 */
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form data
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    // Create mailto link with form data
    const mailtoLink = `mailto:bhanukiran1643@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    )}`;

    // Open mailto link
    window.location.href = mailtoLink;

    // Show success message (optional)
    alert('Opening your email client... Please send the email to complete your message.');

    // Reset form
    contactForm.reset();
});

// ===================================
// TYPING ANIMATION (OPTIONAL ENHANCEMENT)
// ===================================

/**
 * Optional: Add typing animation to hero tagline
 * Uncomment to enable
 */
/*
const taglineElement = document.querySelector('.hero-tagline');
const taglineText = taglineElement.textContent;
taglineElement.textContent = '';

let charIndex = 0;
function typeWriter() {
    if (charIndex < taglineText.length) {
        taglineElement.textContent += taglineText.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, 50);
    }
}

// Start typing animation after page load
window.addEventListener('load', () => {
    setTimeout(typeWriter, 500);
});
*/

// ===================================
// PERFORMANCE OPTIMIZATIONS
// ===================================

/**
 * Lazy load images for better performance
 */
document.addEventListener('DOMContentLoaded', () => {
    const lazyImages = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    lazyImages.forEach(img => imageObserver.observe(img));
});

// ===================================
// EASTER EGG: KONAMI CODE
// ===================================

/**
 * Fun easter egg: Konami code triggers confetti or special animation
 */
const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;

        if (konamiIndex === konamiCode.length) {
            // Trigger easter egg
            document.body.style.animation = 'rainbow 2s infinite';
            setTimeout(() => {
                document.body.style.animation = '';
            }, 5000);
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

// Add rainbow animation
const style = document.createElement('style');
style.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(style);

// ===================================
// PRINT FUNCTIONALITY
// ===================================

/**
 * Optimize page for printing (resume-friendly)
 */
window.addEventListener('beforeprint', () => {
    // Hide unnecessary elements when printing
    document.querySelector('.dark-mode-toggle').style.display = 'none';
    document.querySelector('.back-to-top').style.display = 'none';
    document.querySelector('.scroll-indicator').style.display = 'none';
});

window.addEventListener('afterprint', () => {
    // Restore elements after printing
    document.querySelector('.dark-mode-toggle').style.display = 'flex';
    document.querySelector('.back-to-top').style.display = 'flex';
    document.querySelector('.scroll-indicator').style.display = 'flex';
});

// ===================================
// CONSOLE MESSAGE
// ===================================

/**
 * Fun console message for developers who inspect the site
 */
console.log('%c👋 Hello, fellow developer!', 'font-size: 20px; font-weight: bold; color: #6366f1;');
console.log('%cThanks for checking out my portfolio source code!', 'font-size: 14px; color: #10b981;');
console.log('%cFeel free to reach out if you have any questions or opportunities.', 'font-size: 12px; color: #6b7280;');
console.log('%c📧 bhanukiran1643@gmail.com', 'font-size: 12px; font-weight: bold; color: #6366f1;');

// ===================================
// INITIALIZATION
// ===================================

/**
 * Initialize all functionality when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio website initialized successfully!');

    // Add any additional initialization logic here
    highlightActiveSection();
});

// ===================================
// ERROR HANDLING
// ===================================

/**
 * Global error handler
 */
window.addEventListener('error', (e) => {
    console.error('An error occurred:', e.error);
});

// Handle promise rejections
window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled promise rejection:', e.reason);
});
