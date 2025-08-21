// Reset Password JavaScript

// Global variables
let isFormSubmitting = false;

// DOM elements
const resetPasswordForm = document.getElementById('resetPasswordForm');
const newPassword = document.getElementById('newPassword');
const confirmNewPassword = document.getElementById('confirmNewPassword');
const newPasswordToggle = document.getElementById('newPasswordToggle');
const confirmNewPasswordToggle = document.getElementById('confirmNewPasswordToggle');
const resetPasswordBtn = document.getElementById('resetPasswordBtn');

// Error message elements
const newPasswordError = document.getElementById('newPasswordError');
const confirmNewPasswordError = document.getElementById('confirmNewPasswordError');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    setupPasswordToggles();
    setupFormValidation();
});

// Setup event listeners
function setupEventListeners() {
    // Reset password form submission
    resetPasswordForm.addEventListener('submit', handleResetPassword);
    
    // Real-time validation
    newPassword.addEventListener('input', () => validatePassword(newPassword.value));
    confirmNewPassword.addEventListener('input', () => validateConfirmPassword(confirmNewPassword.value));
}

// Setup password toggle functionality
function setupPasswordToggles() {
    newPasswordToggle.addEventListener('click', () => {
        togglePasswordVisibility(newPasswordToggle, newPassword);
    });
    
    confirmNewPasswordToggle.addEventListener('click', () => {
        togglePasswordVisibility(confirmNewPasswordToggle, confirmNewPassword);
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

// Setup form validation
function setupFormValidation() {
    // Real-time validation for password fields
    newPassword.addEventListener('input', () => validatePassword(newPassword.value));
    confirmNewPassword.addEventListener('input', () => validateConfirmPassword(confirmNewPassword.value));
}

// Handle reset password form submission
async function handleResetPassword(e) {
    e.preventDefault();
    
    if (isFormSubmitting) return;
    
    // Validate form
    const passwordValid = validatePassword(newPassword.value);
    const confirmValid = validateConfirmPassword(confirmNewPassword.value);
    
    if (!passwordValid || !confirmValid) {
        return;
    }
    
    // Show loading state
    setLoadingState(resetPasswordBtn, true);
    isFormSubmitting = true;
    
    try {
        // Simulate API call
        await simulateResetPassword(newPassword.value);
        
        // Success - redirect to login
        showSuccessMessage('Password reset successfully! Redirecting to login...');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1500);
        
    } catch (error) {
        showErrorMessage(error.message);
    } finally {
        setLoadingState(resetPasswordBtn, false);
        isFormSubmitting = false;
    }
}

// Validation functions
function validatePassword(password) {
    if (!password) {
        showFieldError(newPasswordError, 'Password is required');
        return false;
    }
    if (password.length < 8) {
        showFieldError(newPasswordError, 'Password must be at least 8 characters');
        return false;
    }
    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
        showFieldError(newPasswordError, 'Password must contain uppercase, lowercase, and number');
        return false;
    }
    clearFieldError(newPasswordError);
    return true;
}

function validateConfirmPassword(confirmPassword) {
    const password = newPassword.value;
    
    if (!confirmPassword) {
        showFieldError(confirmNewPasswordError, 'Please confirm your password');
        return false;
    }
    if (confirmPassword !== password) {
        showFieldError(confirmNewPasswordError, 'Passwords do not match');
        return false;
    }
    clearFieldError(confirmNewPasswordError);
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
    clearFieldError(newPasswordError);
    clearFieldError(confirmNewPasswordError);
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

// Simulate API call
async function simulateResetPassword(newPassword) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate validation
            if (!newPassword || newPassword.length < 8) {
                reject(new Error('Password must be at least 8 characters'));
                return;
            }
            
            // Simulate successful password reset
            resolve({ success: true });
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

// Auto-focus first input
document.addEventListener('DOMContentLoaded', function() {
    newPassword.focus();
}); 