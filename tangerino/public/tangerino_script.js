// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect - optimized for mobile
const navbar = document.querySelector('.navbar');
let lastScroll = 0;
let ticking = false;

function updateNavbar() {
    const currentScroll = window.pageYOffset || window.scrollY;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(updateNavbar);
        ticking = true;
    }
}, { passive: true });

// Animated counter for stats
const animateCounter = (element, target, duration = 2000) => {
    let start = 0;
    const increment = target / (duration / 16);
    
    const updateCounter = () => {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };
    
    updateCounter();
};

// Intersection Observer for stats animation
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target.querySelector('.stat-number');
            const target = parseInt(statNumber.getAttribute('data-target'));
            animateCounter(statNumber, target);
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-item').forEach(item => {
    statsObserver.observe(item);
});

// Fade in animation on scroll
const fadeElements = document.querySelectorAll('.car-card, .service-card, .testimonial-card');
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, index * 100);
            fadeObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

fadeElements.forEach(element => {
    element.classList.add('fade-in');
    fadeObserver.observe(element);
});

// Button ripple effect
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Car card hover effect enhancement
document.querySelectorAll('.car-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transition = 'all 0.4s ease';
    });
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (hamburger) {
            hamburger.classList.remove('active');
        }
        if (navMenu) {
            navMenu.classList.remove('active');
        }
    });
});

// Parallax effect for hero section - disabled on mobile for better performance
let parallaxTicking = false;

function updateParallax() {
    if (window.innerWidth <= 768) {
        return; // Disable parallax on mobile
    }
    
    const scrolled = window.pageYOffset || window.scrollY;
    const hero = document.querySelector('.hero');
    if (hero) {
        const heroContent = hero.querySelector('.hero-content');
        if (heroContent && scrolled < window.innerHeight) {
            heroContent.style.transform = `translate3d(0, ${scrolled * 0.5}px, 0)`;
            heroContent.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
        }
    }
    parallaxTicking = false;
}

window.addEventListener('scroll', () => {
    if (!parallaxTicking) {
        window.requestAnimationFrame(updateParallax);
        parallaxTicking = true;
    }
}, { passive: true });

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Animate hero elements on load
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroButtons = document.querySelector('.hero-buttons');
    const heroStats = document.querySelector('.hero-stats');
    
    if (heroTitle) {
        setTimeout(() => heroTitle.style.opacity = '1', 100);
    }
    if (heroSubtitle) {
        setTimeout(() => heroSubtitle.style.opacity = '1', 300);
    }
    if (heroButtons) {
        setTimeout(() => heroButtons.style.opacity = '1', 500);
    }
    if (heroStats) {
        setTimeout(() => heroStats.style.opacity = '1', 700);
    }
});

// Smooth reveal animation for sections
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    sectionObserver.observe(section);
});

// Add ripple effect styles dynamically
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .nav-menu.active {
        display: flex;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: rgba(10, 10, 10, 0.98);
        padding: 2rem;
        border-top: 1px solid var(--border-color);
    }
    
    .hamburger.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }
    
    .hamburger.active span:nth-child(2) {
        opacity: 0;
    }
    
    .hamburger.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
    }
    
    .hamburger.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }
    
    .hamburger.active span:nth-child(2) {
        opacity: 0;
    }
    
    .hamburger.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
    }
`;
document.head.appendChild(style);

// Add smooth transitions for all interactive elements
document.querySelectorAll('button, a, .car-card, .service-card').forEach(element => {
    element.style.transition = 'all 0.3s ease';
});

// Category Filter Functionality
const filterButtons = document.querySelectorAll('.filter-btn');
const carCards = document.querySelectorAll('.car-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const category = button.getAttribute('data-category');
        const carsGridWrapper = document.querySelector('.cars-grid-wrapper');
        
        // Immediately reset scroll to start (instant, no smooth)
        if (carsGridWrapper) {
            carsGridWrapper.scrollLeft = 0;
        }
        
        // First, process all cards - hide ones that don't match, show ones that do
        carCards.forEach((card) => {
            const cardCategory = card.getAttribute('data-category');
            
            if (category === 'all' || cardCategory === category) {
                // Cards that should be shown - remove hidden class immediately
                card.classList.remove('hidden');
                // Reset styles to prepare for fade in
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                card.style.transition = 'opacity 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275), transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            } else {
                // Cards that should be hidden - fade out and hide
                card.style.opacity = '0';
                card.style.transform = 'translateY(10px)';
                card.style.transition = 'opacity 0.4s ease-in, transform 0.4s ease-in';
                setTimeout(() => {
                    card.classList.add('hidden');
                }, 400);
            }
        });
        
        // Force scroll reset immediately after DOM update
        requestAnimationFrame(() => {
            if (carsGridWrapper) {
                carsGridWrapper.scrollLeft = 0;
            }
        });
        
        // Then, show matching cards with fade in animation
        setTimeout(() => {
            let visibleIndex = 0;
            carCards.forEach((card) => {
                const cardCategory = card.getAttribute('data-category');

                if (category === 'all' || cardCategory === category) {
                    // Ensure hidden class is removed
                    card.classList.remove('hidden');
                    // Stagger the animation for smooth appearance
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, visibleIndex * 80);
                    visibleIndex++;
                }
            });
            
            // Force scroll to start multiple times to ensure it sticks
            setTimeout(() => {
                if (carsGridWrapper) {
                    carsGridWrapper.scrollLeft = 0;
                }
            }, 50);
            setTimeout(() => {
                if (carsGridWrapper) {
                    carsGridWrapper.scrollLeft = 0;
                }
            }, 150);
            setTimeout(() => {
                if (carsGridWrapper) {
                    carsGridWrapper.scrollLeft = 0;
                }
            }, 300);
        }, 200);
    });
});

// Horizontal Scroll Functionality for Cars
const carsGridWrapper = document.querySelector('.cars-grid-wrapper');
const scrollLeftBtn = document.querySelector('.scroll-btn-left');
const scrollRightBtn = document.querySelector('.scroll-btn-right');

if (carsGridWrapper && scrollLeftBtn && scrollRightBtn) {
    const scrollAmount = 320; // Scroll distance per click (1 car width + gap)
    
    // Function to update button visibility
    const updateScrollButtons = () => {
        const { scrollLeft, scrollWidth, clientWidth } = carsGridWrapper;
        
        // Show/hide left button
        if (scrollLeft <= 0) {
            scrollLeftBtn.style.opacity = '0.2';
            scrollLeftBtn.disabled = true;
        } else {
            scrollLeftBtn.style.opacity = '1';
            scrollLeftBtn.disabled = false;
        }
        
        // Show/hide right button
        if (scrollLeft >= scrollWidth - clientWidth - 5) {
            scrollRightBtn.style.opacity = '0.2';
            scrollRightBtn.disabled = true;
        } else {
            scrollRightBtn.style.opacity = '1';
            scrollRightBtn.disabled = false;
        }
    };
    
    // Scroll left
    scrollLeftBtn.addEventListener('click', () => {
        carsGridWrapper.scrollBy({
            left: -scrollAmount,
            behavior: 'smooth'
        });
    });
    
    // Scroll right
    scrollRightBtn.addEventListener('click', () => {
        carsGridWrapper.scrollBy({
            left: scrollAmount,
            behavior: 'smooth'
        });
    });
    
    // Update buttons on scroll
    carsGridWrapper.addEventListener('scroll', updateScrollButtons);
    
    // Update buttons on window resize
    window.addEventListener('resize', updateScrollButtons);
    
    // Initial button state
    updateScrollButtons();
    
    // Update buttons when category filter changes
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Wait for animations to complete, then update buttons
            setTimeout(() => {
                updateScrollButtons();
                // Scroll to start when filter changes
                carsGridWrapper.scrollTo({
                    left: 0,
                    behavior: 'smooth'
                });
            }, 500);
        });
    });
}

// Update all Rent Now buttons to link to booking page with car name
function updateRentNowButtons() {
    document.querySelectorAll('.car-footer a').forEach(button => {
        // Only update buttons that don't already have a proper booking link
        if (button.href.includes('#') || !button.href.includes('booking.html')) {
            const carCard = button.closest('.car-card');
            if (carCard) {
                const carNameElement = carCard.querySelector('.car-name');
                if (carNameElement) {
                    const carName = carNameElement.textContent.trim();
                    button.href = `booking.html?car=${encodeURIComponent(carName)}`;
                    button.classList.add('rent-now-btn');
                }
            }
        }
    });
}

// Run on page load
updateRentNowButtons();

// Also run after a short delay to catch any dynamically loaded content
setTimeout(updateRentNowButtons, 100);

console.log('Luxury Car Rental Website Loaded Successfully! 🚗✨');

