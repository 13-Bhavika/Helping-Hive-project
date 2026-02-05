// Application State
let currentUser = null;
let currentScreen = 'splash-screen';

// Sample data
const serviceCategories = [
    {id: 1, name: "Plumbing", icon: "🔧", description: "Pipe repairs, installations"},
    {id: 2, name: "Electrical", icon: "⚡", description: "Wiring, repairs, installations"},
    {id: 3, name: "Painting", icon: "🎨", description: "Interior and exterior painting"},
    {id: 4, name: "Cleaning", icon: "🧹", description: "House cleaning, deep cleaning"},
    {id: 5, name: "Carpentry", icon: "🔨", description: "Furniture repair, installations"},
    {id: 6, name: "Appliance Repair", icon: "🔧", description: "AC, refrigerator, washing machine"}
];

const sampleProviders = [
    {
        id: 1,
        name: "Rajesh Kumar",
        service: "Plumbing",
        rating: 4.8,
        reviewCount: 127,
        startingPrice: 200,
        distance: "0.5 km",
        verified: true,
        experience: "8 years",
        availability: "Available now"
    },
    {
        id: 2,
        name: "Priya Sharma",
        service: "Cleaning",
        rating: 4.9,
        reviewCount: 89,
        startingPrice: 150,
        distance: "0.8 km",
        verified: true,
        experience: "5 years",
        availability: "Available today"
    },
    {
        id: 3,
        name: "Amit Singh",
        service: "Electrical",
        rating: 4.7,
        reviewCount: 156,
        startingPrice: 250,
        distance: "1.2 km",
        verified: true,
        experience: "10 years",
        availability: "Available tomorrow"
    },
    {
        id: 4,
        name: "Sunita Devi",
        service: "Painting",
        rating: 4.6,
        reviewCount: 73,
        startingPrice: 180,
        distance: "0.3 km",
        verified: false,
        experience: "4 years",
        availability: "Available now"
    },
    {
        id: 5,
        name: "Vikram Patel",
        service: "Carpentry",
        rating: 4.9,
        reviewCount: 142,
        startingPrice: 300,
        distance: "0.7 km",
        verified: true,
        experience: "12 years",
        availability: "Busy until evening"
    }
];

let filteredProviders = [...sampleProviders];

// Core Screen Management Function
function showScreen(screenId) {
    console.log(`Switching to screen: ${screenId}`);
    
    try {
        // Hide all screens
        const allScreens = document.querySelectorAll('.screen');
        allScreens.forEach(screen => {
            screen.classList.remove('active');
            screen.style.display = 'none';
        });
        
        // Show target screen
        const targetScreen = document.getElementById(screenId);
        if (targetScreen) {
            targetScreen.style.display = 'block';
            targetScreen.classList.add('active');
            currentScreen = screenId;
            console.log(`Successfully switched to: ${screenId}`);
            
            // Initialize screen-specific content
            if (screenId === 'services-screen') {
                setTimeout(initializeServicesScreen, 200);
            }
        } else {
            console.error(`Screen not found: ${screenId}`);
        }
    } catch (error) {
        console.error(`Error switching to screen ${screenId}:`, error);
    }
}

// Navigation Functions
function showSplash() {
    console.log('Navigating to splash screen');
    showScreen('splash-screen');
}

function showUserSelection() {
    console.log('Navigating to user selection screen');
    showScreen('user-selection');
}

function showResidentRegistration() {
    console.log('Navigating to resident registration');
    showScreen('resident-registration');
}

function showProviderRegistration() {
    console.log('Navigating to provider registration');
    showScreen('provider-registration');
}

function showAdminRegistration() {
    console.log('Navigating to admin registration');
    showScreen('admin-registration');
}

function showLogin() {
    console.log('Navigating to login screen');
    showScreen('login-screen');
}

function showServices() {
    console.log('Navigating to services screen');
    showScreen('services-screen');
}

function showEmergency() {
    console.log('Navigating to emergency screen');
    showScreen('emergency-screen');
}

function showProfile() {
    console.log('Navigating to profile screen');
    showScreen('profile-screen');
    updateProfileDisplay();
}

// Form Handling Functions
function handleRegistration(event, userType) {
    event.preventDefault();
    console.log(`Processing registration for: ${userType}`);
    
    const form = event.target;
    const formData = new FormData(form);
    
    // Basic validation
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.style.borderColor = 'var(--color-error)';
            isValid = false;
        } else {
            field.style.borderColor = '';
        }
    });
    
    if (!isValid) {
        showToast('Please fill in all required fields.', 'error');
        return;
    }
    
    // For provider registration, check if at least one service is selected
    if (userType === 'provider') {
        const services = form.querySelectorAll('input[name="services"]:checked');
        if (services.length === 0) {
            showToast('Please select at least one service category.', 'error');
            return;
        }
    }
    
    // Simulate successful registration
    showToast(`Registration successful! Welcome to HelpingHive!`);
    
    setTimeout(() => {
        showLogin();
    }, 2000);
}

function handleLogin(event) {
    event.preventDefault();
    console.log('Processing login');
    
    const form = event.target;
    const formData = new FormData(form);
    const email = formData.get('email');
    const password = formData.get('password');
    const userType = document.getElementById('loginUserType').value;
    
    if (!email || !password) {
        showToast('Please enter both email and password.', 'error');
        return;
    }
    
    // Simulate successful login
    currentUser = {
        email: email,
        type: userType,
        name: generateNameFromEmail(email),
        loginAt: new Date().toISOString()
    };
    
    showToast(`Welcome back, ${currentUser.name}!`);
    
    setTimeout(() => {
        showServices();
    }, 1500);
}

function handleEmergency(event) {
    event.preventDefault();
    console.log('Processing emergency request');
    
    const form = event.target;
    const formData = new FormData(form);
    
    const type = formData.get('type');
    const description = formData.get('description');
    const location = formData.get('location');
    
    if (!type || !description || !location) {
        showToast('Please fill in all required fields.', 'error');
        return;
    }
    
    showToast('Emergency request sent! Available providers have been notified. You will receive a call within 5 minutes.');
    
    setTimeout(() => {
        showServices();
    }, 3000);
}

// Services Screen Functions
function initializeServicesScreen() {
    console.log('Initializing services screen');
    renderCategories();
    renderProviders();
    resetFilters();
}

function renderCategories() {
    const categoryGrid = document.getElementById('categoryGrid');
    if (!categoryGrid) return;
    
    categoryGrid.innerHTML = serviceCategories.map(category => `
        <div class="category-card" data-category="${category.name}" tabindex="0" role="button">
            <div class="category-icon">${category.icon}</div>
            <div class="category-name">${category.name}</div>
        </div>
    `).join('');
    
    // Add event listeners to category cards
    categoryGrid.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', function() {
            const category = this.dataset.category;
            filterByCategory(category);
        });
        
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
}

function renderProviders() {
    const providersGrid = document.getElementById('providersGrid');
    if (!providersGrid) return;
    
    if (filteredProviders.length === 0) {
        providersGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 2rem; color: var(--color-text-secondary);">
                <p>No service providers found matching your criteria.</p>
                <button class="btn btn--outline" onclick="resetFilters()">Clear Filters</button>
            </div>
        `;
        return;
    }
    
    providersGrid.innerHTML = filteredProviders.map(provider => `
        <div class="provider-card">
            <div class="provider-header">
                <div class="provider-avatar">${getProviderInitials(provider.name)}</div>
                <div class="provider-info">
                    <h4>${provider.name}</h4>
                    <div class="provider-service">${provider.service}</div>
                </div>
            </div>
            
            ${provider.verified ? '<div class="provider-badges"><span class="badge">Verified</span></div>' : ''}
            
            <div class="provider-details">
                <div class="provider-detail">
                    <div class="provider-detail-label">Rating</div>
                    <div class="provider-detail-value">
                        <div class="provider-rating">
                            <span class="stars">${generateStars(provider.rating)}</span>
                            <span>${provider.rating}</span>
                            <span class="provider-reviews">(${provider.reviewCount})</span>
                        </div>
                    </div>
                </div>
                <div class="provider-detail">
                    <div class="provider-detail-label">Starting Price</div>
                    <div class="provider-detail-value provider-price">₹${provider.startingPrice}</div>
                </div>
                <div class="provider-detail">
                    <div class="provider-detail-label">Distance</div>
                    <div class="provider-detail-value provider-distance">${provider.distance}</div>
                </div>
                <div class="provider-detail">
                    <div class="provider-detail-label">Availability</div>
                    <div class="provider-detail-value provider-availability">${provider.availability}</div>
                </div>
            </div>
            
            <button class="btn btn--primary btn--full-width" data-provider-id="${provider.id}">
                Book Now
            </button>
        </div>
    `).join('');
    
    // Add event listeners to book now buttons
    providersGrid.querySelectorAll('.btn[data-provider-id]').forEach(button => {
        button.addEventListener('click', function() {
            const providerId = parseInt(this.dataset.providerId);
            openBookingModal(providerId);
        });
    });
}

// Filter Functions
function filterServices() {
    const searchTerm = (document.getElementById('serviceSearch')?.value || '').toLowerCase();
    const categoryFilter = document.getElementById('categoryFilter')?.value || '';
    const ratingFilter = parseFloat(document.getElementById('ratingFilter')?.value) || 0;
    const priceFilter = document.getElementById('priceFilter')?.value || '';
    
    filteredProviders = sampleProviders.filter(provider => {
        const matchesSearch = !searchTerm || 
            provider.name.toLowerCase().includes(searchTerm) ||
            provider.service.toLowerCase().includes(searchTerm);
        
        const matchesCategory = !categoryFilter || provider.service === categoryFilter;
        const matchesRating = !ratingFilter || provider.rating >= ratingFilter;
        
        let matchesPrice = true;
        if (priceFilter) {
            const [min, max] = priceFilter.split('-');
            if (max) {
                matchesPrice = provider.startingPrice >= parseInt(min) && provider.startingPrice <= parseInt(max);
            } else {
                matchesPrice = provider.startingPrice >= parseInt(min.replace('+', ''));
            }
        }
        
        return matchesSearch && matchesCategory && matchesRating && matchesPrice;
    });
    
    renderProviders();
}

function filterByCategory(categoryName) {
    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) {
        categoryFilter.value = categoryName;
        filterServices();
    }
}

function resetFilters() {
    const filters = ['serviceSearch', 'categoryFilter', 'ratingFilter', 'priceFilter'];
    filters.forEach(id => {
        const element = document.getElementById(id);
        if (element) element.value = '';
    });
    
    filteredProviders = [...sampleProviders];
    renderProviders();
}

// Modal Functions
function openBookingModal(providerId) {
    const provider = sampleProviders.find(p => p.id === providerId);
    if (!provider) return;
    
    const modal = document.getElementById('booking-modal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <div class="booking-details">
            <div class="provider-summary">
                <div class="provider-header">
                    <div class="provider-avatar">${getProviderInitials(provider.name)}</div>
                    <div class="provider-info">
                        <h4>${provider.name}</h4>
                        <div class="provider-service">${provider.service}</div>
                        <div class="provider-rating">
                            <span class="stars">${generateStars(provider.rating)}</span>
                            <span>${provider.rating}</span>
                            <span class="provider-reviews">(${provider.reviewCount} reviews)</span>
                        </div>
                    </div>
                </div>
                ${provider.verified ? '<div class="provider-badges"><span class="badge">Verified</span></div>' : ''}
            </div>
            
            <form class="booking-form" id="booking-form-${provider.id}">
                <div class="form-group">
                    <label class="form-label">Service Required *</label>
                    <select class="form-control" name="service" required>
                        <option value="">Select Service Type</option>
                        <option>General ${provider.service}</option>
                        <option>Emergency ${provider.service}</option>
                        <option>Maintenance ${provider.service}</option>
                        <option>Installation ${provider.service}</option>
                    </select>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Preferred Date & Time *</label>
                    <input type="datetime-local" class="form-control" name="datetime" required 
                           min="${new Date().toISOString().slice(0, 16)}">
                </div>
                
                <div class="form-group">
                    <label class="form-label">Description</label>
                    <textarea class="form-control" name="description" rows="3" 
                              placeholder="Describe the issue or work required..."></textarea>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Your Address *</label>
                    <textarea class="form-control" name="address" rows="2" required
                              placeholder="Complete address including building name and flat number..."></textarea>
                </div>
                
                <div class="price-summary">
                    <div class="price-row">
                        <span>Base Service Charge:</span>
                        <span>₹${provider.startingPrice}</span>
                    </div>
                    <div class="price-row">
                        <span>Distance (${provider.distance}):</span>
                        <span>Free</span>
                    </div>
                    <div class="price-row total">
                        <span><strong>Total Estimated Cost:</strong></span>
                        <span><strong>₹${provider.startingPrice}</strong></span>
                    </div>
                    <p style="font-size: var(--font-size-xs); color: var(--color-text-secondary); margin-top: var(--space-8);">
                        *Final cost may vary based on actual work required
                    </p>
                </div>
                
                <div class="booking-actions">
                    <button type="button" class="btn btn--outline" id="cancel-booking">Cancel</button>
                    <button type="submit" class="btn btn--primary">Confirm Booking</button>
                </div>
            </form>
        </div>
    `;
    
    // Add event listeners
    const bookingForm = document.getElementById(`booking-form-${provider.id}`);
    const cancelBtn = document.getElementById('cancel-booking');
    
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        handleBooking(e, provider);
    });
    
    cancelBtn.addEventListener('click', closeModal);
    
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('booking-modal');
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
}

function handleBooking(event, provider) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    
    // Basic validation
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.style.borderColor = 'var(--color-error)';
            isValid = false;
        } else {
            field.style.borderColor = '';
        }
    });
    
    if (!isValid) {
        showToast('Please fill in all required fields.', 'error');
        return;
    }
    
    showToast(`Booking confirmed with ${provider.name}! You will receive a confirmation call shortly.`);
    closeModal();
}

// Utility Functions
function getProviderInitials(name) {
    return name.split(' ').map(word => word[0]).join('').toUpperCase();
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '★';
    }
    if (hasHalfStar) {
        stars += '☆';
    }
    while (stars.length < 5) {
        stars += '☆';
    }
    
    return stars;
}

function generateNameFromEmail(email) {
    const names = ['Amit Sharma', 'Priya Singh', 'Rajesh Kumar', 'Sunita Patel', 'Vikram Gupta'];
    return names[Math.floor(Math.random() * names.length)];
}

function updateProfileDisplay() {
    if (currentUser) {
        const nameElement = document.getElementById('profileName');
        const typeElement = document.getElementById('profileType');
        
        if (nameElement) nameElement.textContent = currentUser.name || 'User';
        if (typeElement) typeElement.textContent = capitalizeFirst(currentUser.type || 'resident');
    }
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    const isError = type === 'error';
    
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${isError ? 'var(--color-error)' : 'var(--color-success)'};
        color: var(--color-white);
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 9999;
        max-width: 300px;
        font-weight: 500;
        animation: slideInRight 0.3s ease;
    `;
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (document.body.contains(toast)) {
                document.body.removeChild(toast);
            }
        }, 300);
    }, isError ? 6000 : 4000);
}

function logout() {
    currentUser = null;
    showSplash();
    showToast('Logged out successfully!');
}

// Main initialization function
function initializeApp() {
    console.log('Initializing HelpingHive application...');
    
    // Set up navigation button event listeners with multiple methods
    const getStartedBtn = document.getElementById('get-started-btn');
    if (getStartedBtn) {
        console.log('Found Get Started button, attaching event listeners');
        
        // Method 1: Click event listener
        getStartedBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Get Started button clicked!');
            showUserSelection();
        });
        
        // Method 2: Touch events for mobile
        getStartedBtn.addEventListener('touchstart', function(e) {
            e.preventDefault();
            console.log('Get Started button touched!');
            showUserSelection();
        });
        
        // Method 3: Keyboard events
        getStartedBtn.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                console.log('Get Started button activated via keyboard!');
                showUserSelection();
            }
        });
        
        console.log('Event listeners attached successfully to Get Started button');
    } else {
        console.error('Get Started button not found!');
    }
    
    // Set up all other navigation buttons
    const navigationButtons = [
        { id: 'back-to-splash', action: showSplash },
        { id: 'back-to-user-selection', action: showUserSelection },
        { id: 'back-to-user-selection-2', action: showUserSelection },
        { id: 'back-to-user-selection-3', action: showUserSelection },
        { id: 'back-to-user-selection-4', action: showUserSelection },
        { id: 'back-to-services', action: showServices },
        { id: 'back-to-services-2', action: showServices },
        { id: 'emergency-btn', action: showEmergency },
        { id: 'profile-btn', action: showProfile },
        { id: 'logout-btn', action: logout }
    ];
    
    navigationButtons.forEach(({ id, action }) => {
        const button = document.getElementById(id);
        if (button) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                console.log(`Navigation button ${id} clicked`);
                action();
            });
        }
    });
    
    // Set up user type cards
    const residentCard = document.getElementById('resident-card');
    const providerCard = document.getElementById('provider-card');
    const adminLink = document.getElementById('admin-registration-link');
    
    if (residentCard) {
        residentCard.addEventListener('click', function() {
            console.log('Resident card clicked');
            showResidentRegistration();
        });
    }
    
    if (providerCard) {
        providerCard.addEventListener('click', function() {
            console.log('Provider card clicked');
            showProviderRegistration();
        });
    }
    
    if (adminLink) {
        adminLink.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Admin link clicked');
            showAdminRegistration();
        });
    }
    
    // Set up login/register links
    const links = [
        { id: 'goto-login', action: showLogin },
        { id: 'goto-login-2', action: showLogin },
        { id: 'goto-login-3', action: showLogin },
        { id: 'goto-register', action: showUserSelection }
    ];
    
    links.forEach(({ id, action }) => {
        const link = document.getElementById(id);
        if (link) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                console.log(`Link ${id} clicked`);
                action();
            });
        }
    });
    
    // Set up form submissions
    const forms = [
        { id: 'resident-form', handler: (e) => handleRegistration(e, 'resident') },
        { id: 'provider-form', handler: (e) => handleRegistration(e, 'provider') },
        { id: 'admin-form', handler: (e) => handleRegistration(e, 'admin') },
        { id: 'login-form', handler: handleLogin },
        { id: 'emergency-form', handler: handleEmergency }
    ];
    
    forms.forEach(({ id, handler }) => {
        const form = document.getElementById(id);
        if (form) {
            form.addEventListener('submit', handler);
        }
    });
    
    // Set up search and filter controls
    const serviceSearch = document.getElementById('serviceSearch');
    const filters = ['categoryFilter', 'ratingFilter', 'priceFilter'];
    
    if (serviceSearch) {
        serviceSearch.addEventListener('input', filterServices);
    }
    
    filters.forEach(id => {
        const filter = document.getElementById(id);
        if (filter) {
            filter.addEventListener('change', filterServices);
        }
    });
    
    // Set up modal controls
    const modalClose = document.getElementById('modal-close');
    const modalOverlay = document.querySelector('.modal-overlay');
    
    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalOverlay) modalOverlay.addEventListener('click', closeModal);
    
    // Global keyboard shortcuts
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            const modal = document.getElementById('booking-modal');
            if (modal && !modal.classList.contains('hidden')) {
                closeModal();
            }
        }
    });
    
    // Show initial screen
    showScreen('splash-screen');
    
    console.log('HelpingHive app initialization complete!');
}

// Add CSS for animations
const styles = document.createElement('style');
styles.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(styles);

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM fully loaded');
    // Small delay to ensure all elements are ready
    setTimeout(initializeApp, 100);
});

// Backup initialization in case DOMContentLoaded already fired
if (document.readyState === 'loading') {
    // DOM hasn't loaded yet
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    // DOM has already loaded
    initializeApp();
}

// Make functions available globally for debugging
window.showUserSelection = showUserSelection;
window.showSplash = showSplash;
window.initializeApp = initializeApp;