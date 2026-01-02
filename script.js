// ===== Typing Animation =====
const typingTexts = ['Web Developer', 'UI/UX Designer', 'Freelancer', 'Graphic Designer'];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingElement = document.querySelector('.typing-text');

function typeEffect() {
    const currentText = typingTexts[textIndex];
    
    if (isDeleting) {
        typingElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }
    
    let typeSpeed = isDeleting ? 50 : 100;
    
    if (!isDeleting && charIndex === currentText.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % typingTexts.length;
        typeSpeed = 500;
    }
    
    setTimeout(typeEffect, typeSpeed);
}

typeEffect();

// ===== Navigation =====
// ===== Advanced Navigation with Slide Animation =====
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');
let isAnimating = false;

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Prevent multiple clicks during animation
        if (isAnimating) return;
        isAnimating = true;
        
        const targetId = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        const currentSection = document.querySelector('.section.active');
        
        // If clicking same tab, do nothing
        if (currentSection && currentSection.id === targetId) {
            isAnimating = false;
            return;
        }
        
        // Update nav links
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        
        // Animate out current section
        if (currentSection) {
            currentSection.style.animation = 'slideToLeft 0.4s ease forwards';
            
            setTimeout(() => {
                currentSection.classList.remove('active');
                currentSection.style.animation = '';
                currentSection.style.display = 'none';
                
                // Animate in new section
                targetSection.style.display = targetSection.id === 'home' ? 'flex' : 'block';
                targetSection.classList.add('active');
                
                // Reset animation flag
                setTimeout(() => {
                    isAnimating = false;
                }, 600);
                
            }, 400);
        } else {
            targetSection.classList.add('active');
            isAnimating = false;
        }
    });
});



function setAnimationType(type) {
    document.documentElement.setAttribute('data-animation', type);
}



        
        
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        
        // Hide all sections and show target
        const targetId = link.getAttribute('href').substring(1);
        sections.forEach(section => {
            section.classList.remove('active');
            if (section.id === targetId) {
                section.classList.add('active');
            }
        });


// ===== Theme Toggle =====
const themeBtn = document.getElementById('theme-btn');
const body = document.body;

themeBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        themeBtn.classList.remove('bxs-moon');
        themeBtn.classList.add('bxs-sun');
        localStorage.setItem('theme', 'dark');
    } else {
        themeBtn.classList.remove('bxs-sun');
        themeBtn.classList.add('bxs-moon');
        localStorage.setItem('theme', 'light');
    }
});

// Check saved theme
if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
    themeBtn.classList.remove('bxs-moon');
    themeBtn.classList.add('bxs-sun');
}

// ===== Portfolio Filter =====
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        
        portfolioItems.forEach(item => {
            if (filter === 'all' || item.getAttribute('data-category') === filter) {
                item.style.display = 'block';
                item.style.animation = 'fadeIn 0.5s ease';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// ===== Contact Form =====
const contactForm = document.querySelector('.contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Add your form submission logic here
    alert('Message sent successfully!');
    contactForm.reset();
});

// ===== Scroll Animation =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

document.querySelectorAll('.service-card, .portfolio-item, .contact-item').forEach(el => {
    observer.observe(el);
});

// ===== Settings Menu (Optional) =====
const settingsBtn = document.getElementById('settings');

settingsBtn.addEventListener('click', () => {
    // Add settings functionality
    settingsBtn.style.animation = 'rotate 1s ease';
    setTimeout(() => {
        settingsBtn.style.animation = '';
    }, 1000);
});
