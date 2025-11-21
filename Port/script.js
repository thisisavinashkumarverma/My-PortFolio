// ============================================
// TYPEWRITER EFFECT
// ============================================
const texts = [
    "Avinash Kumar Verma",
    "Full Stack Developer",
    "Java Developer",
    "Backend Developer",
    "Frontend Developer",
    "JavaScript Enthusiast",
    "Web Developer"
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typewriterElement = document.getElementById('typewriter');
const typingSpeed = 100;
const deletingSpeed = 50;
const pauseTime = 2000;

function typeWriter() {
    if (!typewriterElement) return;
    
    const currentText = texts[textIndex];
    
    if (isDeleting) {
        typewriterElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typewriterElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }
    
    if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        setTimeout(typeWriter, pauseTime);
        return;
    }
    
    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
    }
    
    const speed = isDeleting ? deletingSpeed : typingSpeed;
    setTimeout(typeWriter, speed);
}
// Read More Toggle Function
function toggleReadMore(descId, button) {
    const description = document.getElementById(descId);
    
    if (description.classList.contains('collapsed')) {
        description.classList.remove('collapsed');
        description.classList.add('expanded');
        button.classList.add('expanded');
        button.textContent = 'Read Less';
    } else {
        description.classList.remove('expanded');
        description.classList.add('collapsed');
        button.classList.remove('expanded');
        button.textContent = 'Read More';
        
        // Smooth scroll back to project
        description.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}



// ============================================
// SCROLL ANIMATIONS
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all hidden elements
document.querySelectorAll('.hidden').forEach(element => {
    observer.observe(element);
});

// ============================================
// BACK TO TOP BUTTON
// ============================================
const backToTopButton = document.getElementById('backToTop');

function toggleBackToTop() {
    if (window.pageYOffset > 300) {
        backToTopButton.style.display = 'block';
    } else {
        backToTopButton.style.display = 'none';
    }
}

window.addEventListener('scroll', toggleBackToTop);

backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================
// SMOOTH SCROLLING FOR NAVIGATION LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// FORM SUBMISSION HANDLER
// ============================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');
        
        // Here you can add your form submission logic
        // For now, we'll just show an alert
        alert(`Thank you ${name}! Your message has been received. I'll get back to you at ${email} soon.`);
        
        // Reset form
        this.reset();
        
        // You can replace the above with actual form submission to a backend
        // Example: fetch('/api/contact', { method: 'POST', body: formData })
    });
}

// ============================================
// NAVBAR BACKGROUND ON SCROLL
// ============================================
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.style.background = 'rgba(3,4,94,0.98)';
        navbar.style.boxShadow = '0 4px 20px rgba(0,180,216,0.4)';
    } else {
        navbar.style.background = 'rgba(3,4,94,0.97)';
        navbar.style.boxShadow = '0 2px 14px rgba(0,180,216,0.3)';
    }
    
    lastScroll = currentScroll;
});

// ============================================
// SKILL CARDS ANIMATION
// ============================================
const skillCards = document.querySelectorAll('.skill-card');

skillCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
});

// ============================================
// PROJECT CARDS HOVER EFFECT
// ============================================
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ============================================
// RESPONSIVE MENU TOGGLE (Optional Enhancement)
// ============================================
// You can add a hamburger menu for better mobile experience
function createMobileMenu() {
    if (window.innerWidth <= 768) {
        // Add mobile menu logic here if needed
        console.log('Mobile view activated');
    }
}

window.addEventListener('resize', createMobileMenu);

// ============================================
// INITIALIZE ON PAGE LOAD
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    typeWriter();
    toggleBackToTop();
    createMobileMenu();
    
    // Add loading animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s';
        document.body.style.opacity = '1';
    }, 100);
});

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================
// Lazy loading for images
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ============================================
// TOUCH DEVICE DETECTION
// ============================================
function isTouchDevice() {
    return (('ontouchstart' in window) ||
           (navigator.maxTouchPoints > 0) ||
           (navigator.msMaxTouchPoints > 0));
}

if (isTouchDevice()) {
    document.body.classList.add('touch-device');
    
    // Adjust hover effects for touch devices
    skillCards.forEach(card => {
        card.addEventListener('touchstart', function() {
            this.style.transform = 'translateY(-10px) scale(1.06)';
        });
        
        card.addEventListener('touchend', function() {
            setTimeout(() => {
                this.style.transform = 'translateY(0) scale(1)';
            }, 300);
        });
    });
}

// ============================================
// PREVENT FORM SPAM
// ============================================
let formSubmitted = false;
const SUBMIT_COOLDOWN = 5000; // 5 seconds

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        if (formSubmitted) {
            e.preventDefault();
            alert('Please wait a moment before submitting again.');
            return;
        }
        
        formSubmitted = true;
        setTimeout(() => {
            formSubmitted = false;
        }, SUBMIT_COOLDOWN);
    });
}

// ============================================
// CONSOLE MESSAGE FOR DEVELOPERS
// ============================================
console.log('%c👋 Hello Developer!', 'color: #48CAE4; font-size: 20px; font-weight: bold;');
console.log('%cLooking at the code? Feel free to reach out!', 'color: #90E0EF; font-size: 14px;');
console.log('%cEmail: Thisisavinashkumarverma@gmail.com', 'color: #CAF0F8; font-size: 12px;');




