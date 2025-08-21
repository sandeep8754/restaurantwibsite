// Admin Login JavaScript

// Global variables
let isFormSubmitting = false;

// DOM elements
const adminLoginForm = document.getElementById('adminLoginForm');
const adminUsername = document.getElementById('adminUsername');
const adminPassword = document.getElementById('adminPassword');
const adminPasswordToggle = document.getElementById('adminPasswordToggle');
const adminLoginBtn = document.getElementById('adminLoginBtn');

// Error message elements
const adminUsernameError = document.getElementById('adminUsernameError');
const adminPasswordError = document.getElementById('adminPasswordError');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    setupPasswordToggle();
});

// Setup event listeners
function setupEventListeners() {
    // Admin login form submission
    adminLoginForm.addEventListener('submit', handleAdminLogin);
    
    // Real-time validation
    adminUsername.addEventListener('input', () => validateRequired(adminUsername.value, 'username'));
    adminPassword.addEventListener('input', () => validateRequired(adminPassword.value, 'password'));
}

// Setup password toggle functionality
function setupPasswordToggle() {
    adminPasswordToggle.addEventListener('click', () => {
        togglePasswordVisibility(adminPasswordToggle, adminPassword);
    });
}

// Toggle password visibility
function togglePasswordVisibility(button, input) {
    const isVisible = input.type === 'text';
    
    if (isVisible) {
        input.type = 'password';
        button.classList.remove('show');
    } else {
        input.type = 'text';
        button.classList.add('show');
    }
}

// Handle admin login form submission
async function handleAdminLogin(e) {
    e.preventDefault();
    
    if (isFormSubmitting) return;
    
    // Validate form
    const usernameValid = validateRequired(adminUsername.value, 'username');
    const passwordValid = validateRequired(adminPassword.value, 'password');
    
    if (!usernameValid || !passwordValid) {
        return;
    }
    
    // Show loading state
    setLoadingState(adminLoginBtn, true);
    isFormSubmitting = true;
    
    try {
        // Simulate API call for admin authentication
        await simulateAdminLogin(adminUsername.value, adminPassword.value);
        
        // Store admin session
        sessionStorage.setItem('adminLoggedIn', 'true');
        sessionStorage.setItem('adminUsername', adminUsername.value);
        
        // Success - redirect to admin dashboard
        showSuccessMessage('Admin login successful! Redirecting to dashboard...');
        setTimeout(() => {
            window.location.href = 'admin-dashboard.html';
        }, 1500);
        
    } catch (error) {
        showErrorMessage(error.message);
    } finally {
        setLoadingState(adminLoginBtn, false);
        isFormSubmitting = false;
    }
}

// Validation functions
function validateRequired(value, fieldName) {
    if (!value.trim()) {
        showFieldError(
            fieldName === 'username' ? adminUsernameError : adminPasswordError, 
            `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`
        );
        return false;
    }
    clearFieldError(fieldName === 'username' ? adminUsernameError : adminPasswordError);
    return true;
}

// Error handling functions
function showFieldError(errorElement, message) {
    errorElement.textContent = message;
    errorElement.style.display = 'block';
}

function clearFieldError(errorElement) {
    errorElement.textContent = '';
    errorElement.style.display = 'none';
}

function clearAllErrors() {
    clearFieldError(adminUsernameError);
    clearFieldError(adminPasswordError);
}

// Loading state management
function setLoadingState(button, isLoading) {
    const btnText = button.querySelector('.btn-text');
    const btnLoader = button.querySelector('.btn-loader');
    
    if (isLoading) {
        button.classList.add('loading');
        btnLoader.classList.remove('hidden');
    } else {
        button.classList.remove('loading');
        btnLoader.classList.add('hidden');
    }
}

// Success/Error message display
function showSuccessMessage(message) {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.textContent = message;
    successDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #257E4A;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(successDiv);
    
    setTimeout(() => {
        successDiv.remove();
    }, 3000);
}

function showErrorMessage(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #EF4F5F;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(errorDiv);
    
    setTimeout(() => {
        errorDiv.remove();
    }, 3000);
}

// Simulate admin API call
async function simulateAdminLogin(username, password) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Demo admin credentials
            if (username === 'admin' && password === 'admin123') {
                resolve({ success: true, admin: { username, role: 'admin' } });
            } else {
                reject(new Error('Invalid admin credentials'));
            }
        }, 1500);
    });
}

// Add CSS animation for messages
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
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

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        clearAllErrors();
    }
});

// Auto-focus username field
document.addEventListener('DOMContentLoaded', function() {
    adminUsername.focus();
}); 