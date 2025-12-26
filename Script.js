// Restaurant Data
const restaurants = [
    {
        id: 1,
        name: "Maple Salmon Restaurant",
        cuisine: "Seafood",
        rating: 4.5,
        time: "30-40 min",
        image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop",
        discount: "40% OFF"
    },
    {
        id: 2,
        name: "Pizza Paradise",
        cuisine: "Italian",
        rating: 4.7,
        time: "25-35 min",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop",
        discount: "30% OFF"
    },
    {
        id: 3,
        name: "Burger House",
        cuisine: "American",
        rating: 4.3,
        time: "20-30 min",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
        discount: "25% OFF"
    },
    {
        id: 4,
        name: "Sushi Master",
        cuisine: "Japanese",
        rating: 4.8,
        time: "35-45 min",
        image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop",
        discount: "50% OFF"
    },
    {
        id: 5,
        name: "Tandoori Nights",
        cuisine: "Indian",
        rating: 4.6,
        time: "30-40 min",
        image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop",
        discount: "35% OFF"
    },
    {
        id: 6,
        name: "Thai Spice",
        cuisine: "Thai",
        rating: 4.4,
        time: "25-35 min",
        image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400&h=300&fit=crop",
        discount: "20% OFF"
    },
    {
        id: 7,
        name: "Mexican Fiesta",
        cuisine: "Mexican",
        rating: 4.5,
        time: "30-40 min",
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop",
        discount: "45% OFF"
    },
    {
        id: 8,
        name: "Pasta House",
        cuisine: "Italian",
        rating: 4.6,
        time: "25-35 min",
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop",
        discount: "30% OFF"
    }
];

// Global Variables
let selectedCategory = 'All';
let searchQuery = '';
let cartCount = 0;

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    renderRestaurants(restaurants);
    setupEventListeners();
    setupSmoothScroll();
    setupHeaderScroll();
}

// Setup Event Listeners
function setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('search-input');
    searchInput.addEventListener('input', handleSearch);

    // Category buttons
    const categoryButtons = document.querySelectorAll('.category-btn');
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', handleCategoryClick);
    });

    // Mobile menu
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }
}

// Handle Search
function handleSearch(e) {
    searchQuery = e.target.value.toLowerCase();
    filterAndRenderRestaurants();
}

// Handle Category Click
function handleCategoryClick(e) {
    // Remove active class from all buttons
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Add active class to clicked button
    e.target.classList.add('active');

    // Update selected category
    selectedCategory = e.target.dataset.category;

    // Filter and render restaurants
    filterAndRenderRestaurants();
}

// Filter and Render Restaurants
function filterAndRenderRestaurants() {
    const filtered = restaurants.filter(restaurant => {
        const matchesSearch = restaurant.name.toLowerCase().includes(searchQuery) ||
                            restaurant.cuisine.toLowerCase().includes(searchQuery);
        const matchesCategory = selectedCategory === 'All' || restaurant.cuisine === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    renderRestaurants(filtered);
}

// Render Restaurants
function renderRestaurants(restaurantList) {
    const grid = document.getElementById('restaurants-grid');
    
    if (restaurantList.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <i class="fas fa-search" style="font-size: 3rem; color: #9ca3af; margin-bottom: 1rem;"></i>
                <h3 style="color: #6b7280; font-size: 1.5rem;">No restaurants found</h3>
                <p style="color: #9ca3af;">Try adjusting your search or filters</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = restaurantList.map(restaurant => `
        <div class="restaurant-card" onclick="orderFromRestaurant('${restaurant.name}')">
            <div class="restaurant-image-container">
                <img src="${restaurant.image}" alt="${restaurant.name}" class="restaurant-image">
                <div class="discount-badge">${restaurant.discount}</div>
            </div>
            <div class="restaurant-info">
                <h3 class="restaurant-name">${restaurant.name}</h3>
                <p class="restaurant-cuisine">${restaurant.cuisine}</p>
                <div class="restaurant-meta">
                    <div class="rating">
                        <i class="fas fa-star"></i>
                        <span><strong>${restaurant.rating}</strong></span>
                    </div>
                    <div class="time">
                        <i class="fas fa-clock"></i>
                        <span>${restaurant.time}</span>
                    </div>
                </div>
                <button class="order-btn" onclick="event.stopPropagation(); addToCart('${restaurant.name}')">
                    <span>Order Now</span>
                    <i class="fas fa-arrow-right"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// Order from Restaurant
function orderFromRestaurant(restaurantName) {
    alert(`Opening menu for ${restaurantName}...`);
}

// Add to Cart
function addToCart(restaurantName) {
    cartCount++;
    document.getElementById('cart-count').textContent = cartCount;
    
    // Show notification
    showNotification(`Added item from ${restaurantName} to cart!`);
}

// Show Notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #10b981, #059669);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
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

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Toggle Mobile Menu
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu.style.display === 'flex') {
        navMenu.style.display = 'none';
    } else {
        navMenu.style.display = 'flex';
        navMenu.style.flexDirection = 'column';
        navMenu.style.position = 'absolute';
        navMenu.style.top = '100%';
        navMenu.style.left = '0';
        navMenu.style.right = '0';
        navMenu.style.background = 'white';
        navMenu.style.padding = '1rem';
        navMenu.style.boxShadow = '0 4px 10px rgba(0,0,0,0.1)';
    }
}

// Smooth Scroll
function setupSmoothScroll() {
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
}

// Header Scroll Effect
function setupHeaderScroll() {
    const header = document.getElementById('header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }

        lastScroll = currentScroll;
    });
}

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe restaurant cards
setTimeout(() => {
    document.querySelectorAll('.restaurant-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s ease-out';
        observer.observe(card);
    });
}, 100);