// Login/Signup Page JavaScript

// Global variables
let isLoginMode = true;
let isFormSubmitting = false;

// DOM elements
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const authTitle = document.getElementById('authTitle');
const authSubtitle = document.getElementById('authSubtitle');
const toggleBtn = document.getElementById('toggleBtn');
const toggleText = document.getElementById('toggleText');

// Form inputs
const loginEmail = document.getElementById('loginEmail');
const loginPassword = document.getElementById('loginPassword');
const signupName = document.getElementById('signupName');
const signupEmail = document.getElementById('signupEmail');
const signupPassword = document.getElementById('signupPassword');
const confirmPassword = document.getElementById('confirmPassword');

// Password toggle buttons
const loginPasswordToggle = document.getElementById('loginPasswordToggle');
const signupPasswordToggle = document.getElementById('signupPasswordToggle');
const confirmPasswordToggle = document.getElementById('confirmPasswordToggle');

// Error message elements
const loginEmailError = document.getElementById('loginEmailError');
const loginPasswordError = document.getElementById('loginPasswordError');
const signupNameError = document.getElementById('signupNameError');
const signupEmailError = document.getElementById('signupEmailError');
const signupPasswordError = document.getElementById('signupPasswordError');
const confirmPasswordError = document.getElementById('confirmPasswordError');

// Buttons
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    setupPasswordToggles();
    setupFormValidation();
});

// Setup event listeners
function setupEventListeners() {
    // Toggle between login and signup
    toggleBtn.addEventListener('click', toggleAuthMode);
    
    // Form submissions
    loginForm.addEventListener('submit', handleLogin);
    signupForm.addEventListener('submit', handleSignup);
    
    // Social login buttons
    document.querySelector('.google-btn').addEventListener('click', handleSocialLogin);
    document.querySelector('.facebook-btn').addEventListener('click', handleSocialLogin);
    
    // Forgot password
    document.querySelector('.forgot-password').addEventListener('click', handleForgotPassword);
}

// Setup password toggle functionality
function setupPasswordToggles() {
    const passwordToggles = [
        { button: loginPasswordToggle, input: loginPassword },
        { button: signupPasswordToggle, input: signupPassword },
        { button: confirmPasswordToggle, input: confirmPassword }
    ];

    passwordToggles.forEach(({ button, input }) => {
        button.addEventListener('click', () => togglePasswordVisibility(button, input));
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
    // Real-time validation for signup form
    signupName.addEventListener('input', () => validateName(signupName.value));
    signupEmail.addEventListener('input', () => validateEmail(signupEmail.value));
    signupPassword.addEventListener('input', () => validatePassword(signupPassword.value));
    confirmPassword.addEventListener('input', () => validateConfirmPassword(confirmPassword.value));
    
    // Real-time validation for login form
    loginEmail.addEventListener('input', () => validateEmail(loginEmail.value));
    loginPassword.addEventListener('input', () => validateRequired(loginPassword.value, 'password'));
}

// Toggle between login and signup modes
function toggleAuthMode() {
    isLoginMode = !isLoginMode;
    
    if (isLoginMode) {
        // Switch to login mode
        loginForm.classList.remove('hidden');
        signupForm.classList.add('hidden');
        authTitle.textContent = 'Welcome Back';
        authSubtitle.textContent = 'Sign in to your account to continue';
        toggleText.textContent = "Don't have an account?";
        toggleBtn.textContent = 'Sign Up';
    } else {
        // Switch to signup mode
        signupForm.classList.remove('hidden');
        loginForm.classList.add('hidden');
        authTitle.textContent = 'Create Account';
        authSubtitle.textContent = 'Join our community of food lovers';
        toggleText.textContent = 'Already have an account?';
        toggleBtn.textContent = 'Sign In';
    }
    
    // Clear all error messages
    clearAllErrors();
}

// Handle login form submission
async function handleLogin(e) {
    e.preventDefault();
    
    if (isFormSubmitting) return;
    
    // Validate form
    const emailValid = validateEmail(loginEmail.value);
    const passwordValid = validateRequired(loginPassword.value, 'password');
    
    if (!emailValid || !passwordValid) {
        return;
    }
    
    // Show loading state
    setLoadingState(loginBtn, true);
    isFormSubmitting = true;
    
    try {
        // Simulate API call
        await simulateLogin(loginEmail.value, loginPassword.value);
        
        // Success - redirect to homepage
        showSuccessMessage('Login successful! Redirecting...');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
        
    } catch (error) {
        showErrorMessage(error.message);
    } finally {
        setLoadingState(loginBtn, false);
        isFormSubmitting = false;
    }
}

// Handle signup form submission
async function handleSignup(e) {
    e.preventDefault();
    
    if (isFormSubmitting) return;
    
    // Validate form
    const nameValid = validateName(signupName.value);
    const emailValid = validateEmail(signupEmail.value);
    const passwordValid = validatePassword(signupPassword.value);
    const confirmValid = validateConfirmPassword(confirmPassword.value);
    
    if (!nameValid || !emailValid || !passwordValid || !confirmValid) {
        return;
    }
    
    // Check terms agreement
    const agreeTerms = document.getElementById('agreeTerms').checked;
    if (!agreeTerms) {
        showFieldError(confirmPasswordError, 'Please agree to the terms and conditions');
        return;
    }
    
    // Show loading state
    setLoadingState(signupBtn, true);
    isFormSubmitting = true;
    
    try {
        // Simulate API call
        await simulateSignup(signupName.value, signupEmail.value, signupPassword.value);
        
        // Success - redirect to homepage
        showSuccessMessage('Account created successfully! Redirecting...');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
        
    } catch (error) {
        showErrorMessage(error.message);
    } finally {
        setLoadingState(signupBtn, false);
        isFormSubmitting = false;
    }
}

// Validation functions
function validateName(name) {
    if (!name.trim()) {
        showFieldError(signupNameError, 'Name is required');
        return false;
    }
    if (name.trim().length < 2) {
        showFieldError(signupNameError, 'Name must be at least 2 characters');
        return false;
    }
    clearFieldError(signupNameError);
    return true;
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email.trim()) {
        showFieldError(isLoginMode ? loginEmailError : signupEmailError, 'Email is required');
        return false;
    }
    if (!emailRegex.test(email)) {
        showFieldError(isLoginMode ? loginEmailError : signupEmailError, 'Please enter a valid email address');
        return false;
    }
    clearFieldError(isLoginMode ? loginEmailError : signupEmailError);
    return true;
}

function validatePassword(password) {
    if (!password) {
        showFieldError(signupPasswordError, 'Password is required');
        return false;
    }
    if (password.length < 8) {
        showFieldError(signupPasswordError, 'Password must be at least 8 characters');
        return false;
    }
    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
        showFieldError(signupPasswordError, 'Password must contain uppercase, lowercase, and number');
        return false;
    }
    clearFieldError(signupPasswordError);
    return true;
}

function validateConfirmPassword(confirmPassword) {
    const password = signupPassword.value;
    
    if (!confirmPassword) {
        showFieldError(confirmPasswordError, 'Please confirm your password');
        return false;
    }
    if (confirmPassword !== password) {
        showFieldError(confirmPasswordError, 'Passwords do not match');
        return false;
    }
    clearFieldError(confirmPasswordError);
    return true;
}

function validateRequired(value, fieldName) {
    if (!value.trim()) {
        showFieldError(isLoginMode ? loginPasswordError : signupPasswordError, `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`);
        return false;
    }
    clearFieldError(isLoginMode ? loginPasswordError : signupPasswordError);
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
    const errorElements = [
        loginEmailError, loginPasswordError,
        signupNameError, signupEmailError, signupPasswordError, confirmPasswordError
    ];
    
    errorElements.forEach(element => {
        clearFieldError(element);
    });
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
    // Create a temporary success message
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
    // Create a temporary error message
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

// Simulate API calls
async function simulateLogin(email, password) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate validation
            if (email === 'demo@example.com' && password === 'password123') {
                resolve({ success: true, user: { email, name: 'Demo User' } });
            } else {
                reject(new Error('Invalid email or password'));
            }
        }, 1500);
    });
}

async function simulateSignup(name, email, password) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate email already exists
            if (email === 'demo@example.com') {
                reject(new Error('Email already exists'));
            } else {
                resolve({ success: true, user: { name, email } });
            }
        }, 1500);
    });
}

// Social login handlers
function handleSocialLogin(e) {
    e.preventDefault();
    const provider = e.currentTarget.textContent.trim();
    showSuccessMessage(`${provider} login functionality would be implemented here`);
}

// Forgot password handler
function handleForgotPassword(e) {
    e.preventDefault();
    
    // Get the email from the login form
    const email = loginEmail.value.trim();
    
    if (!email) {
        showErrorMessage('Please enter your email address first');
        return;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showErrorMessage('Please enter a valid email address');
        return;
    }
    
    // Show loading state
    const forgotPasswordLink = document.querySelector('.forgot-password');
    const originalText = forgotPasswordLink.textContent;
    forgotPasswordLink.textContent = 'Sending...';
    forgotPasswordLink.style.pointerEvents = 'none';
    
    // Simulate password reset email
    setTimeout(() => {
        forgotPasswordLink.textContent = originalText;
        forgotPasswordLink.style.pointerEvents = 'auto';
        
        showSuccessMessage(`Password reset link sent to ${email}. Redirecting to reset page...`);
        
        // Redirect to reset password page after a short delay
        setTimeout(() => {
            window.location.href = 'reset-password.html';
        }, 1500);
    }, 2000);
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
        // Clear any error messages
        clearAllErrors();
    }
});

// Auto-focus first input when switching forms
function focusFirstInput() {
    const firstInput = isLoginMode ? loginEmail : signupName;
    firstInput.focus();
}

// Enhanced toggle function with focus management
const originalToggleAuthMode = toggleAuthMode;
toggleAuthMode = function() {
    originalToggleAuthMode();
    setTimeout(focusFirstInput, 100);
}; 