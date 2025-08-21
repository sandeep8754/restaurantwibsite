// Admin Dashboard JavaScript

// Global variables
let adminUsername = '';

// DOM elements
const adminWelcome = document.getElementById('adminWelcome');
const adminLogoutBtn = document.getElementById('adminLogoutBtn');
const addRecipeBtn = document.getElementById('addRecipeBtn');
const manageRecipesBtn = document.getElementById('manageRecipesBtn');
const manageUsersBtn = document.getElementById('manageUsersBtn');
const viewAnalyticsBtn = document.getElementById('viewAnalyticsBtn');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    checkAdminAuth();
    setupEventListeners();
    loadDashboardData();
});

// Check if admin is authenticated
function checkAdminAuth() {
    const isLoggedIn = sessionStorage.getItem('adminLoggedIn');
    const username = sessionStorage.getItem('adminUsername');
    
    if (!isLoggedIn || !username) {
        // Redirect to admin login if not authenticated
        window.location.href = 'admin-login.html';
        return;
    }
    
    adminUsername = username;
    adminWelcome.textContent = `Welcome, ${adminUsername}`;
}

// Setup event listeners
function setupEventListeners() {
    // Logout button
    adminLogoutBtn.addEventListener('click', handleAdminLogout);
    
    // Action buttons
    addRecipeBtn.addEventListener('click', () => navigateToAddRecipe());
    manageRecipesBtn.addEventListener('click', () => showMessage('Manage Recipes functionality would be implemented here'));
    manageUsersBtn.addEventListener('click', () => showMessage('Manage Users functionality would be implemented here'));
    viewAnalyticsBtn.addEventListener('click', () => showMessage('Analytics functionality would be implemented here'));
}

// Handle admin logout
function handleAdminLogout() {
    // Clear admin session
    sessionStorage.removeItem('adminLoggedIn');
    sessionStorage.removeItem('adminUsername');
    
    // Show logout message
    showSuccessMessage('Logged out successfully! Redirecting...');
    
    // Redirect to admin login
    setTimeout(() => {
        window.location.href = 'admin-login.html';
    }, 1500);
}

// Navigate to add recipe page
function navigateToAddRecipe() {
    window.location.href = 'add-recipe.html';
}

// Load dashboard data
function loadDashboardData() {
    // In a real application, this would fetch data from an API
    // For now, we'll use static data
    updateDashboardStats();
    updateRecentActivity();
}

// Update dashboard statistics
function updateDashboardStats() {
    // These would be fetched from an API in a real application
    const stats = {
        totalRecipes: 12,
        totalUsers: 156,
        totalViews: 2847,
        totalReviews: 89
    };
    
    document.getElementById('totalRecipes').textContent = stats.totalRecipes;
    document.getElementById('totalUsers').textContent = stats.totalUsers.toLocaleString();
    document.getElementById('totalViews').textContent = stats.totalViews.toLocaleString();
    document.getElementById('totalReviews').textContent = stats.totalReviews;
}

// Update recent activity
function updateRecentActivity() {
    // In a real application, this would fetch recent activities from an API
    // For now, the activity list is static in the HTML
}

// Show success message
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

// Show info message
function showMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'info-message';
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #FDC913;
        color: #1c1c1e;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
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
    
    .activity-list {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }
    
    .activity-item {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1rem;
        background: #F8F8F8;
        border-radius: 8px;
        border-left: 4px solid #257E4A;
    }
    
    .activity-icon {
        color: #257E4A;
        flex-shrink: 0;
    }
    
    .activity-content {
        flex: 1;
    }
    
    .activity-title {
        font-weight: 600;
        color: #333;
        margin-bottom: 0.25rem;
    }
    
    .activity-time {
        font-size: 0.8rem;
        color: #666;
    }
`;
document.head.appendChild(style);

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        // Close any modals or return to dashboard
        window.location.href = 'admin-dashboard.html';
    }
});

// Auto-refresh dashboard data (optional)
function autoRefreshDashboard() {
    // Refresh dashboard data every 5 minutes
    setInterval(() => {
        loadDashboardData();
    }, 300000);
}

// Initialize auto-refresh (uncomment if needed)
// autoRefreshDashboard(); 