// Global variables
let currentUser = null;
let isLoggedIn = false;

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize the application
function initializeApp() {
    checkAuthStatus();
    setupEventListeners();
    updateUI();
}

// Check authentication status
function checkAuthStatus() {
    const user = localStorage.getItem('currentUser');
    if (user) {
        currentUser = JSON.parse(user);
        isLoggedIn = true;
    }
}

// Setup event listeners
function setupEventListeners() {
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }

    // Profile form
    const profileForm = document.getElementById('profileForm');
    if (profileForm) {
        profileForm.addEventListener('submit', handleProfileUpdate);
    }

    // Action buttons
    setupActionButtons();
    
    // Navigation links
    setupNavigation();
}

// Handle login
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;
    
    // Simple validation
    if (!email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    // Simulate login process
    showNotification('Logging in...', 'info');
    
    setTimeout(() => {
        // For demo purposes, accept any email/password combination
        const user = {
            id: 1,
            email: email,
            firstName: 'John',
            lastName: 'Doe',
            username: 'johndoe',
            avatar: 'JD'
        };
        
        loginUser(user, remember);
        showNotification('Login successful!', 'success');
        
        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    }, 1500);
}

// Handle logout
function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('currentUser');
        currentUser = null;
        isLoggedIn = false;
        
        showNotification('Logged out successfully', 'success');
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    }
}

// Handle profile update
function handleProfileUpdate(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const profileData = {
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        bio: formData.get('bio'),
        username: formData.get('username'),
        timezone: formData.get('timezone'),
        emailNotifications: document.getElementById('emailNotifications').checked,
        twoFactorAuth: document.getElementById('twoFactorAuth').checked
    };
    
    // Update user data
    if (currentUser) {
        currentUser = { ...currentUser, ...profileData };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        // Update avatar initials
        const avatarInitials = document.getElementById('avatarInitials');
        if (avatarInitials) {
            avatarInitials.textContent = `${profileData.firstName.charAt(0)}${profileData.lastName.charAt(0)}`;
        }
        
        showNotification('Profile updated successfully!', 'success');
    }
}

// Login user
function loginUser(user, remember) {
    currentUser = user;
    isLoggedIn = true;
    
    if (remember) {
        localStorage.setItem('currentUser', JSON.stringify(user));
    } else {
        sessionStorage.setItem('currentUser', JSON.stringify(user));
    }
}

// Setup action buttons
function setupActionButtons() {
    // Dashboard action buttons
    const actionButtons = document.querySelectorAll('.action-btn');
    actionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const action = this.textContent;
            showNotification(`${action} action triggered!`, 'info');
        });
    });
    
    // Profile sidebar action buttons
    const sidebarButtons = document.querySelectorAll('.sidebar-action-btn');
    sidebarButtons.forEach(button => {
        button.addEventListener('click', function() {
            const action = this.textContent;
            
            if (action === 'Delete Account') {
                if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
                    showNotification('Account deletion requested', 'warning');
                }
            } else {
                showNotification(`${action} action triggered!`, 'info');
            }
        });
    });
    
    // Avatar upload button
    const avatarUploadBtn = document.querySelector('.avatar-upload-btn');
    if (avatarUploadBtn) {
        avatarUploadBtn.addEventListener('click', function() {
            showNotification('Avatar upload feature coming soon!', 'info');
        });
    }
}

// Setup navigation
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            // Add active class to clicked link
            this.classList.add('active');
        });
    });
}

// Update UI based on authentication status
function updateUI() {
    const userNameElement = document.getElementById('userName');
    const logoutBtn = document.getElementById('logoutBtn');
    
    if (isLoggedIn && currentUser) {
        // Update user name in navigation
        if (userNameElement) {
            userNameElement.textContent = `${currentUser.firstName} ${currentUser.lastName}`;
        }
        
        // Show logout button
        if (logoutBtn) {
            logoutBtn.style.display = 'block';
        }
        
        // Update profile form if on profile page
        updateProfileForm();
        
    } else {
        // Hide logout button
        if (logoutBtn) {
            logoutBtn.style.display = 'none';
        }
        
        // Redirect to login if trying to access protected pages
        const protectedPages = ['dashboard.html', 'profile.html'];
        const currentPage = window.location.pathname.split('/').pop();
        
        if (protectedPages.includes(currentPage)) {
            window.location.href = 'index.html';
        }
    }
}

// Update profile form with user data
function updateProfileForm() {
    if (!currentUser) return;
    
    const form = document.getElementById('profileForm');
    if (!form) return;
    
    // Update form fields
    const fields = ['firstName', 'lastName', 'email', 'phone', 'username'];
    fields.forEach(field => {
        const input = form.querySelector(`[name="${field}"]`);
        if (input && currentUser[field]) {
            input.value = currentUser[field];
        }
    });
    
    // Update bio if exists
    const bioField = form.querySelector('#bio');
    if (bioField && currentUser.bio) {
        bioField.value = currentUser.bio;
    }
    
    // Update avatar initials
    const avatarInitials = document.getElementById('avatarInitials');
    if (avatarInitials && currentUser.firstName && currentUser.lastName) {
        avatarInitials.textContent = `${currentUser.firstName.charAt(0)}${currentUser.lastName.charAt(0)}`;
    }
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : type === 'warning' ? '#ffc107' : '#17a2b8'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        max-width: 300px;
        animation: slideInRight 0.3s ease-out;
    `;
    
    // Add keyframe animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Add to page
    document.body.appendChild(notification);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    }, 5000);
    
    // Add slideOutRight animation
    const slideOutStyle = document.createElement('style');
    slideOutStyle.textContent = `
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(slideOutStyle);
}

// Form validation helpers
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePassword(password) {
    return password.length >= 6;
}

// Utility functions
function formatDate(date) {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }).format(date);
}

function generateRandomId() {
    return Math.random().toString(36).substr(2, 9);
}

// Page-specific functionality
function initializeDashboard() {
    if (document.querySelector('.dashboard-grid')) {
        // Add real-time updates simulation
        setInterval(() => {
            updateDashboardStats();
        }, 30000); // Update every 30 seconds
    }
}

function updateDashboardStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        const currentValue = parseInt(stat.textContent.replace(/,/g, ''));
        const newValue = currentValue + Math.floor(Math.random() * 10);
        stat.textContent = newValue.toLocaleString();
    });
}

// Initialize dashboard if on dashboard page
if (window.location.pathname.includes('dashboard.html')) {
    initializeDashboard();
}

// Add smooth scrolling for anchor links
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

// Add loading states to buttons
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', function() {
        if (this.type === 'submit' || this.classList.contains('action-btn')) {
            const originalText = this.textContent;
            this.textContent = 'Loading...';
            this.disabled = true;
            
            setTimeout(() => {
                this.textContent = originalText;
                this.disabled = false;
            }, 2000);
        }
    });
});

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + L for logout
    if ((e.ctrlKey || e.metaKey) && e.key === 'l') {
        e.preventDefault();
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.click();
        }
    }
    
    // Escape key to close notifications
    if (e.key === 'Escape') {
        const notifications = document.querySelectorAll('.notification');
        notifications.forEach(notification => notification.remove());
    }
});

// Add responsive menu toggle for mobile
function setupMobileMenu() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    const mobileMenuBtn = document.createElement('button');
    mobileMenuBtn.className = 'mobile-menu-btn';
    mobileMenuBtn.innerHTML = '☰';
    mobileMenuBtn.style.cssText = `
        display: none;
        background: none;
        border: none;
        font-size: 24px;
        color: #667eea;
        cursor: pointer;
    `;
    
    const navMenu = navbar.querySelector('.nav-menu');
    
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('mobile-active');
    });
    
    // Add mobile menu styles
    const mobileStyles = document.createElement('style');
    mobileStyles.textContent = `
        @media (max-width: 768px) {
            .mobile-menu-btn {
                display: block !important;
            }
            
            .nav-menu {
                display: none;
                position: absolute;
                top: 100%;
                left: 0;
                right: 0;
                background: white;
                box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
                flex-direction: column;
                padding: 20px;
            }
            
            .nav-menu.mobile-active {
                display: flex;
            }
            
            .navbar {
                position: relative;
            }
        }
    `;
    document.head.appendChild(mobileStyles);
    
    navbar.insertBefore(mobileMenuBtn, navbar.firstChild);
}

// Initialize mobile menu
setupMobileMenu();