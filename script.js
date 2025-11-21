// Suits Data
const suitsData = [
    {
        id: 1,
        name: "Classic Navy Suit",
        category: "classic",
        price: "$899",
        description: "Timeless elegance in navy blue"
    },
    {
        id: 2,
        name: "Charcoal Business Suit",
        category: "classic",
        price: "$849",
        description: "Professional sophistication"
    },
    {
        id: 3,
        name: "Modern Slim Fit",
        category: "modern",
        price: "$949",
        description: "Contemporary style with perfect fit"
    },
    {
        id: 4,
        name: "Midnight Tuxedo",
        category: "luxury",
        price: "$1,299",
        description: "Ultimate luxury for special occasions"
    },
    {
        id: 5,
        name: "Herringbone Classic",
        category: "classic",
        price: "$999",
        description: "Traditional pattern, modern appeal"
    },
    {
        id: 6,
        name: "Contemporary Blazer",
        category: "modern",
        price: "$749",
        description: "Versatile and stylish"
    },
    {
        id: 7,
        name: "Platinum Collection",
        category: "luxury",
        price: "$1,599",
        description: "Premium fabrics, exceptional craftsmanship"
    },
    {
        id: 8,
        name: "Executive Power Suit",
        category: "modern",
        price: "$1,099",
        description: "Command attention in the boardroom"
    },
    {
        id: 9,
        name: "Vintage Three-Piece",
        category: "classic",
        price: "$1,199",
        description: "Classic three-piece elegance"
    }
];

// State
let cart = [];
let currentFilter = 'all';

// DOM Elements
const navMenu = document.getElementById('navMenu');
const menuToggle = document.getElementById('menuToggle');
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.querySelector('.cart-count');
const suitsGrid = document.getElementById('suitsGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const contactForm = document.getElementById('contactForm');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderSuits();
    setupEventListeners();
    updateCartCount();
});

// Event Listeners
function setupEventListeners() {
    // Mobile menu toggle
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            // Update filter
            currentFilter = btn.dataset.filter;
            renderSuits();
        });
    });

    // Smooth scroll for anchor links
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

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
        }
    });

    // Contact form submission
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }

    // Cart button
    cartBtn.addEventListener('click', () => {
        alert(`Cart: ${cart.length} item(s) selected`);
    });
}

// Render Suits
function renderSuits() {
    const filteredSuits = currentFilter === 'all' 
        ? suitsData 
        : suitsData.filter(suit => suit.category === currentFilter);

    suitsGrid.innerHTML = filteredSuits.map(suit => `
        <div class="suit-card" data-category="${suit.category}">
            <div class="suit-image">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M20 7h-4M4 7h4m0 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m-6 0h6m-6 0v10a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V7"/>
                </svg>
            </div>
            <div class="suit-info">
                <div class="suit-category">${suit.category.toUpperCase()}</div>
                <h3 class="suit-name">${suit.name}</h3>
                <div class="suit-price">${suit.price}</div>
                <button class="add-to-cart" onclick="addToCart(${suit.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');

    // Add fade-in animation
    const cards = suitsGrid.querySelectorAll('.suit-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Add to Cart
function addToCart(suitId) {
    const suit = suitsData.find(s => s.id === suitId);
    if (suit) {
        cart.push(suit);
        updateCartCount();
        
        // Show notification
        showNotification(`${suit.name} added to cart!`);
        
        // Animate cart button
        cartBtn.style.transform = 'scale(1.1)';
        setTimeout(() => {
            cartBtn.style.transform = 'scale(1)';
        }, 200);
    }
}

// Update Cart Count
function updateCartCount() {
    cartCount.textContent = cart.length;
    cartCount.style.display = cart.length > 0 ? 'flex' : 'none';
}

// Show Notification
function showNotification(message) {
    // Remove existing notification if any
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }

    // Create notification
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #1a1a1a;
        color: #d4af37;
        padding: 1rem 2rem;
        border-radius: 4px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        font-weight: 500;
    `;

    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.features, .about-section, .contact-section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'all 0.6s ease';
        observer.observe(section);
    });
});

