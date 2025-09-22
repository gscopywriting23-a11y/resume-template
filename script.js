// Resume Template JavaScript
// Features: Theme toggle, smooth scrolling, dynamic content, animations

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initThemeToggle();
    initSmoothScrolling();
    initScrollAnimations();
    initSkillAnimations();
    initTypingEffect();
    initContactFormInteraction();
    initPrintOptimization();
});

// Theme Toggle Functionality
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    // Load saved theme preference or default to light
    const savedTheme = localStorage.getItem('theme') || 'light';
    body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    themeToggle.addEventListener('click', function() {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        // Apply theme with smooth transition
        body.style.transition = 'all 0.3s ease';
        body.setAttribute('data-theme', newTheme);
        
        // Save preference
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        
        // Add animation effect
        themeToggle.style.transform = 'scale(0.8)';
        setTimeout(() => {
            themeToggle.style.transform = 'scale(1)';
        }, 150);
    });
}

function updateThemeIcon(theme) {
    const themeToggle = document.getElementById('themeToggle');
    const icon = themeToggle.querySelector('i');
    
    if (theme === 'dark') {
        icon.className = 'fas fa-sun';
        themeToggle.setAttribute('title', 'Switch to light mode');
    } else {
        icon.className = 'fas fa-moon';
        themeToggle.setAttribute('title', 'Switch to dark mode');
    }
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.offsetTop;
                const offsetPosition = elementPosition - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Add highlight effect
                targetElement.style.transform = 'scale(1.02)';
                setTimeout(() => {
                    targetElement.style.transform = 'scale(1)';
                }, 300);
            }
        });
    });
}

// Scroll Animations - Fade in elements as they come into view
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.section, .timeline-item, .project-card, .skill-category');
    animateElements.forEach(element => {
        element.classList.add('animate-on-scroll');
        observer.observe(element);
    });
    
    // Add CSS for animations
    addScrollAnimationCSS();
}

function addScrollAnimationCSS() {
    const style = document.createElement('style');
    style.textContent = `
        .animate-on-scroll {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease;
        }
        
        .animate-on-scroll.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .timeline-item.animate-on-scroll {
            transform: translateX(-30px);
        }
        
        .timeline-item.animate-in {
            transform: translateX(0);
        }
        
        .skill-category.animate-on-scroll {
            transform: scale(0.9);
        }
        
        .skill-category.animate-in {
            transform: scale(1);
        }
    `;
    document.head.appendChild(style);
}

// Skill Tags Animation on Hover
function initSkillAnimations() {
    const skillTags = document.querySelectorAll('.skill-tag, .tech-tag');
    
    skillTags.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
            this.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
        });
        
        tag.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = 'none';
        });
    });
}

// Typing Effect for the Job Title
function initTypingEffect() {
    const titleElement = document.querySelector('.title');
    const originalText = titleElement.textContent;
    const typingSpeed = 100;
    const deletingSpeed = 50;
    const pauseTime = 2000;
    
    let currentText = '';
    let isDeleting = false;
    let charIndex = 0;
    
    function typeEffect() {
        if (isDeleting) {
            currentText = originalText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            currentText = originalText.substring(0, charIndex + 1);
            charIndex++;
        }
        
        titleElement.textContent = currentText;
        
        let timeout = isDeleting ? deletingSpeed : typingSpeed;
        
        if (!isDeleting && charIndex === originalText.length) {
            timeout = pauseTime;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
        }
        
        setTimeout(typeEffect, timeout);
    }
    
    // Start typing effect after a short delay
    setTimeout(() => {
        titleElement.textContent = '';
        typeEffect();
    }, 1000);
}

// Contact Information Interaction
function initContactFormInteraction() {
    const contactItems = document.querySelectorAll('.contact-item');
    
    contactItems.forEach(item => {
        item.addEventListener('click', function() {
            const emailRegex = /\S+@\S+\.\S+/;
            const phoneRegex = /[\+]?[1-9][\d]{0,15}/;
            const text = this.textContent;
            
            if (emailRegex.test(text)) {
                window.location.href = `mailto:${text.match(emailRegex)[0]}`;
            } else if (phoneRegex.test(text)) {
                window.location.href = `tel:${text.match(phoneRegex)[0]}`;
            }
            
            // Visual feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
}

// Print Optimization
function initPrintOptimization() {
    // Add print button functionality
    const printButton = createPrintButton();
    document.querySelector('.header').appendChild(printButton);
    
    // Optimize for printing
    window.addEventListener('beforeprint', function() {
        document.body.classList.add('printing');
        
        // Temporarily show all content
        const hiddenElements = document.querySelectorAll('.animate-on-scroll');
        hiddenElements.forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'none';
        });
    });
    
    window.addEventListener('afterprint', function() {
        document.body.classList.remove('printing');
    });
}

function createPrintButton() {
    const printButton = document.createElement('button');
    printButton.className = 'print-button';
    printButton.innerHTML = '<i class="fas fa-print"></i>';
    printButton.title = 'Print Resume';
    printButton.style.cssText = `
        position: absolute;
        top: 2rem;
        right: 4.5rem;
        background: rgba(255, 255, 255, 0.2);
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        color: white;
        cursor: pointer;
        transition: all 0.3s ease;
        z-index: 2;
    `;
    
    printButton.addEventListener('click', function() {
        window.print();
    });
    
    printButton.addEventListener('mouseenter', function() {
        this.style.background = 'rgba(255, 255, 255, 0.3)';
        this.style.transform = 'scale(1.1)';
    });
    
    printButton.addEventListener('mouseleave', function() {
        this.style.background = 'rgba(255, 255, 255, 0.2)';
        this.style.transform = 'scale(1)';
    });
    
    return printButton;
}

// Dynamic Content Updates (for easy customization)
function updateContent(newData) {
    if (newData.name) {
        document.querySelector('.name').textContent = newData.name;
        document.title = `${newData.name} - Resume`;
    }
    
    if (newData.title) {
        document.querySelector('.title').textContent = newData.title;
    }
    
    if (newData.about) {
        document.querySelector('.about-text').textContent = newData.about;
    }
    
    if (newData.contact) {
        updateContactInfo(newData.contact);
    }
    
    if (newData.skills) {
        updateSkills(newData.skills);
    }
}

function updateContactInfo(contactData) {
    const contactItems = document.querySelectorAll('.contact-item');
    const contactInfo = document.querySelector('.contact-info');
    
    // Clear existing items
    contactInfo.innerHTML = '';
    
    // Add new contact items
    Object.keys(contactData).forEach(key => {
        const item = document.createElement('div');
        item.className = 'contact-item';
        
        let icon = '';
        switch(key) {
            case 'email': icon = 'fas fa-envelope'; break;
            case 'phone': icon = 'fas fa-phone'; break;
            case 'location': icon = 'fas fa-map-marker-alt'; break;
            case 'linkedin': icon = 'fab fa-linkedin'; break;
            case 'github': icon = 'fab fa-github'; break;
            case 'website': icon = 'fas fa-globe'; break;
            default: icon = 'fas fa-info';
        }
        
        item.innerHTML = `
            <i class="${icon}"></i>
            <span>${contactData[key]}</span>
        `;
        
        contactInfo.appendChild(item);
    });
}

function updateSkills(skillsData) {
    const skillsGrid = document.querySelector('.skills-grid');
    skillsGrid.innerHTML = '';
    
    Object.keys(skillsData).forEach(category => {
        const skillCategory = document.createElement('div');
        skillCategory.className = 'skill-category';
        
        const skillsList = skillsData[category].map(skill => 
            `<span class="skill-tag">${skill}</span>`
        ).join('');
        
        skillCategory.innerHTML = `
            <h3>${category}</h3>
            <div class="skills-list">${skillsList}</div>
        `;
        
        skillsGrid.appendChild(skillCategory);
    });
    
    // Re-initialize animations for new elements
    initSkillAnimations();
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

// Export for potential external use
window.ResumeTemplate = {
    updateContent,
    updateContactInfo,
    updateSkills
};

// Easter egg - Console message
console.log(`
    ╔══════════════════════════════════════╗
    ║          Resume Template             ║
    ║                                      ║
    ║  Built with ♥ using vanilla JS      ║
    ║  Features: Theme toggle, animations, ║
    ║  smooth scrolling, and more!         ║
    ╚══════════════════════════════════════╝
`);