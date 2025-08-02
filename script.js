// User database simulation
const users = {
    admin: { password: 'password', firstName: 'John', lastName: 'Doe', email: 'john.doe@example.com', role: 'admin' },
    user: { password: '123456', firstName: 'Jane', lastName: 'Smith', email: 'jane.smith@example.com', role: 'user' }
};

// Current user session
let currentUser = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializePage();
});

function initializePage() {
    const currentPage = getCurrentPage();
    
    // Check authentication for protected pages
    if (currentPage !== 'login') {
        checkAuthentication();
    }
    
    // Initialize page-specific functionality
    switch(currentPage) {
        case 'login':
            initializeLogin();
            break;
        case 'dashboard':
            initializeDashboard();
            break;
        case 'profile':
            initializeProfile();
            break;
    }
    
    // Initialize common functionality
    initializeCommon();
}

function getCurrentPage() {
    const path = window.location.pathname;
    const page = path.split('/').pop().split('.')[0];
    
    if (page === 'index' || page === '') return 'login';
    return page;
}

function checkAuthentication() {
    currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }
    
    updateUserDisplay();
}

function updateUserDisplay() {
    const welcomeElements = document.querySelectorAll('#welcomeUser');
    welcomeElements.forEach(element => {
        if (currentUser) {
            element.textContent = `Welcome, ${currentUser.firstName}!`;
        }
    });
    
    // Update avatar initials
    const avatarElement = document.getElementById('avatarInitials');
    if (avatarElement && currentUser) {
        avatarElement.textContent = `${currentUser.firstName[0]}${currentUser.lastName[0]}`;
    }
}

// Login functionality
function initializeLogin() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Clear any existing session
    localStorage.removeItem('currentUser');
}

function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('error-message');
    
    // Clear previous error
    errorMessage.textContent = '';
    
    // Validate credentials
    if (users[username] && users[username].password === password) {
        // Login successful
        currentUser = { username, ...users[username] };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        // Redirect to dashboard
        window.location.href = 'dashboard.html';
    } else {
        // Login failed
        errorMessage.textContent = 'Invalid username or password';
    }
}

// Dashboard functionality
function initializeDashboard() {
    updateUserDisplay();
    loadDashboardData();
}

function loadDashboardData() {
    // Simulate loading user-specific data
    // In a real application, this would fetch data from a server
    
    // Update stats based on user role
    if (currentUser && currentUser.role === 'admin') {
        updateStatsForAdmin();
    }
}

function updateStatsForAdmin() {
    // Update stats for admin users
    const statNumbers = document.querySelectorAll('.stat-number');
    if (statNumbers.length >= 3) {
        statNumbers[0].textContent = '47'; // Total Logins
        statNumbers[1].textContent = '12'; // Days Active
        statNumbers[2].textContent = '8';  // Profile Updates
    }
}

// Profile functionality
function initializeProfile() {
    updateUserDisplay();
    loadProfileData();
    
    const profileForm = document.getElementById('profileForm');
    if (profileForm) {
        profileForm.addEventListener('submit', handleProfileUpdate);
    }
}

function loadProfileData() {
    if (!currentUser) return;
    
    // Populate form with current user data
    const fields = {
        'firstName': currentUser.firstName,
        'lastName': currentUser.lastName,
        'email': currentUser.email,
        'usernameProfile': currentUser.username,
        'role': currentUser.role
    };
    
    Object.keys(fields).forEach(fieldId => {
        const element = document.getElementById(fieldId);
        if (element) {
            element.value = fields[fieldId];
        }
    });
}

function handleProfileUpdate(event) {
    event.preventDefault();
    
    // Get form data
    const formData = new FormData(event.target);
    const updatedData = {};
    
    for (let [key, value] of formData.entries()) {
        updatedData[key] = value;
    }
    
    // Update current user
    currentUser = { ...currentUser, ...updatedData };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    // Update the users database simulation
    users[currentUser.username] = { ...users[currentUser.username], ...updatedData };
    
    // Show success message
    showMessage('profile-message', 'Profile updated successfully!', 'success');
    
    // Update displays
    updateUserDisplay();
}

function resetForm() {
    loadProfileData();
    showMessage('profile-message', 'Form reset to saved values', 'info');
}

// Common functionality
function initializeCommon() {
    // Logout functionality
    const logoutBtns = document.querySelectorAll('#logoutBtn');
    logoutBtns.forEach(btn => {
        btn.addEventListener('click', handleLogout);
    });
}

function handleLogout(event) {
    event.preventDefault();
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Utility functions
function showMessage(elementId, message, type = 'success') {
    const messageElement = document.getElementById(elementId);
    if (messageElement) {
        messageElement.textContent = message;
        messageElement.className = type === 'success' ? 'success-message' : 'error-message';
        
        // Clear message after 3 seconds
        setTimeout(() => {
            messageElement.textContent = '';
        }, 3000);
    }
}

// Dashboard action functions
function changePassword() {
    const newPassword = prompt('Enter new password:');
    if (newPassword && newPassword.length >= 6) {
        currentUser.password = newPassword;
        users[currentUser.username].password = newPassword;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        alert('Password changed successfully!');
    } else if (newPassword !== null) {
        alert('Password must be at least 6 characters long');
    }
}

function downloadData() {
    // Simulate data download
    const userData = {
        username: currentUser.username,
        firstName: currentUser.firstName,
        lastName: currentUser.lastName,
        email: currentUser.email,
        role: currentUser.role,
        exportDate: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(userData, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = `user_data_${currentUser.username}.json`;
    link.click();
    
    alert('User data downloaded successfully!');
}

// Form validation helpers
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
}

// Enhanced form validation for profile
function validateProfileForm() {
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    
    if (!validateEmail(email)) {
        showMessage('profile-message', 'Please enter a valid email address', 'error');
        return false;
    }
    
    if (phone && !validatePhone(phone)) {
        showMessage('profile-message', 'Please enter a valid phone number', 'error');
        return false;
    }
    
    return true;
}

// Add real-time form validation
document.addEventListener('DOMContentLoaded', function() {
    const emailInput = document.getElementById('email');
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            if (this.value && !validateEmail(this.value)) {
                this.style.borderColor = '#e74c3c';
            } else {
                this.style.borderColor = '#ddd';
            }
        });
    }
    
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('blur', function() {
            if (this.value && !validatePhone(this.value)) {
                this.style.borderColor = '#e74c3c';
            } else {
                this.style.borderColor = '#ddd';
            }
        });
    }
});

// Simulate real-time data updates for dashboard
function startDashboardUpdates() {
    if (getCurrentPage() === 'dashboard') {
        setInterval(() => {
            updateLastActivity();
        }, 30000); // Update every 30 seconds
    }
}

function updateLastActivity() {
    const activityList = document.querySelector('.activity-list');
    if (activityList) {
        const newActivity = document.createElement('div');
        newActivity.className = 'activity-item';
        newActivity.innerHTML = `
            <span class="activity-time">Just now</span>
            <span class="activity-desc">Page refreshed</span>
        `;
        
        // Add to top of list
        activityList.insertBefore(newActivity, activityList.firstChild);
        
        // Remove last item if more than 5
        const items = activityList.querySelectorAll('.activity-item');
        if (items.length > 5) {
            activityList.removeChild(items[items.length - 1]);
        }
    }
}

// Start dashboard updates if on dashboard page
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(startDashboardUpdates, 1000);
});