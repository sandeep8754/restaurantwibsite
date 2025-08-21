// Add Recipe JavaScript

// Global variables
let adminUsername = '';
let tags = [];
let isFormSubmitting = false;

// DOM elements
const addRecipeForm = document.getElementById('addRecipeForm');
const adminWelcome = document.getElementById('adminWelcome');
const adminLogoutBtn = document.getElementById('adminLogoutBtn');
const cancelBtn = document.getElementById('cancelBtn');
const saveRecipeBtn = document.getElementById('saveRecipeBtn');

// Form elements
const recipeTitle = document.getElementById('recipeTitle');
const recipeCuisine = document.getElementById('recipeCuisine');
const recipeType = document.getElementById('recipeType');
const recipeRating = document.getElementById('recipeRating');
const recipeDescription = document.getElementById('recipeDescription');
const recipeImage = document.getElementById('recipeImage');
const imagePreview = document.getElementById('imagePreview');
const tagInput = document.getElementById('tagInput');
const tagsList = document.getElementById('tagsList');

// Container elements
const ingredientsContainer = document.getElementById('ingredientsContainer');
const instructionsContainer = document.getElementById('instructionsContainer');
const reviewsContainer = document.getElementById('reviewsContainer');

// Button elements
const addIngredientBtn = document.getElementById('addIngredientBtn');
const addInstructionBtn = document.getElementById('addInstructionBtn');
const addReviewBtn = document.getElementById('addReviewBtn');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    checkAdminAuth();
    setupEventListeners();
    setupFormValidation();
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
    // Form submission
    addRecipeForm.addEventListener('submit', handleFormSubmission);
    
    // Navigation buttons
    adminLogoutBtn.addEventListener('click', handleAdminLogout);
    cancelBtn.addEventListener('click', handleCancel);
    
    // Add buttons
    addIngredientBtn.addEventListener('click', addIngredientRow);
    addInstructionBtn.addEventListener('click', addInstructionRow);
    addReviewBtn.addEventListener('click', addReviewRow);
    
    // Image preview
    recipeImage.addEventListener('input', updateImagePreview);
    
    // Tags
    tagInput.addEventListener('keypress', handleTagInput);
}

// Setup form validation
function setupFormValidation() {
    // Real-time validation for required fields
    const requiredFields = [recipeTitle, recipeCuisine, recipeType, recipeDescription, recipeImage];
    
    requiredFields.forEach(field => {
        field.addEventListener('input', () => validateRequired(field));
        field.addEventListener('blur', () => validateRequired(field));
    });
}

// Handle form submission
async function handleFormSubmission(e) {
    e.preventDefault();
    
    if (isFormSubmitting) return;
    
    // Validate form
    if (!validateForm()) {
        return;
    }
    
    // Show loading state
    setLoadingState(saveRecipeBtn, true);
    isFormSubmitting = true;
    
    try {
        // Collect form data
        const recipeData = collectFormData();
        
        // Simulate API call
        await simulateSaveRecipe(recipeData);
        
        // Success - redirect to dashboard
        showSuccessMessage('Recipe saved successfully! Redirecting to dashboard...');
        setTimeout(() => {
            window.location.href = 'admin-dashboard.html';
        }, 1500);
        
    } catch (error) {
        showErrorMessage(error.message);
    } finally {
        setLoadingState(saveRecipeBtn, false);
        isFormSubmitting = false;
    }
}

// Validate form
function validateForm() {
    const requiredFields = [recipeTitle, recipeCuisine, recipeType, recipeDescription, recipeImage];
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!validateRequired(field)) {
            isValid = false;
        }
    });
    
    // Validate ingredients
    const ingredients = getIngredients();
    if (ingredients.length === 0) {
        showErrorMessage('Please add at least one ingredient');
        isValid = false;
    }
    
    // Validate instructions
    const instructions = getInstructions();
    if (instructions.length === 0) {
        showErrorMessage('Please add at least one instruction');
        isValid = false;
    }
    
    return isValid;
}

// Validate required field
function validateRequired(field) {
    if (!field.value.trim()) {
        field.classList.add('error');
        return false;
    }
    field.classList.remove('error');
    return true;
}

// Collect form data
function collectFormData() {
    return {
        title: recipeTitle.value.trim(),
        cuisine: recipeCuisine.value,
        type: recipeType.value,
        rating: parseFloat(recipeRating.value) || 4.5,
        description: recipeDescription.value.trim(),
        image: recipeImage.value.trim(),
        tags: tags,
        ingredients: getIngredients(),
        instructions: getInstructions(),
        reviews: getReviews()
    };
}

// Get ingredients from form
function getIngredients() {
    const ingredients = [];
    const rows = ingredientsContainer.querySelectorAll('.ingredient-row');
    
    rows.forEach(row => {
        const quantity = row.querySelector('.ingredient-quantity').value.trim();
        const name = row.querySelector('.ingredient-name').value.trim();
        
        if (quantity && name) {
            ingredients.push({ quantity, name });
        }
    });
    
    return ingredients;
}

// Get instructions from form
function getInstructions() {
    const instructions = [];
    const rows = instructionsContainer.querySelectorAll('.instruction-row');
    
    rows.forEach(row => {
        const text = row.querySelector('.instruction-text').value.trim();
        if (text) {
            instructions.push(text);
        }
    });
    
    return instructions;
}

// Get reviews from form
function getReviews() {
    const reviews = [];
    const rows = reviewsContainer.querySelectorAll('.review-row');
    
    rows.forEach(row => {
        const name = row.querySelector('.reviewer-name').value.trim();
        const rating = parseInt(row.querySelector('.reviewer-rating').value);
        const text = row.querySelector('.reviewer-text').value.trim();
        
        if (name && text) {
            reviews.push({
                name,
                rating,
                date: new Date().toISOString().split('T')[0],
                text
            });
        }
    });
    
    return reviews;
}

// Add ingredient row
function addIngredientRow() {
    const row = document.createElement('div');
    row.className = 'ingredient-row';
    row.innerHTML = `
        <div class="form-group">
            <label class="form-label">Quantity</label>
            <input type="text" class="form-input ingredient-quantity" placeholder="e.g., 2 cups">
        </div>
        <div class="form-group">
            <label class="form-label">Ingredient Name</label>
            <input type="text" class="form-input ingredient-name" placeholder="e.g., All-purpose flour">
        </div>
        <button type="button" class="btn-secondary remove-ingredient-btn">Remove</button>
    `;
    
    ingredientsContainer.appendChild(row);
    
    // Add event listener to remove button
    row.querySelector('.remove-ingredient-btn').addEventListener('click', () => {
        row.remove();
    });
}

// Add instruction row
function addInstructionRow() {
    const row = document.createElement('div');
    row.className = 'instruction-row';
    const stepNumber = instructionsContainer.querySelectorAll('.instruction-row').length + 1;
    
    row.innerHTML = `
        <div class="form-group">
            <label class="form-label">Step ${stepNumber}</label>
            <textarea class="form-textarea instruction-text" placeholder="Enter cooking instruction"></textarea>
        </div>
        <button type="button" class="btn-secondary remove-instruction-btn">Remove</button>
    `;
    
    instructionsContainer.appendChild(row);
    
    // Add event listener to remove button
    row.querySelector('.remove-instruction-btn').addEventListener('click', () => {
        row.remove();
        updateInstructionLabels();
    });
}

// Add review row
function addReviewRow() {
    const row = document.createElement('div');
    row.className = 'review-row';
    
    row.innerHTML = `
        <div class="form-row">
            <div class="form-group">
                <label class="form-label">Reviewer Name</label>
                <input type="text" class="form-input reviewer-name" placeholder="John Doe">
            </div>
            <div class="form-group">
                <label class="form-label">Rating</label>
                <select class="form-select reviewer-rating">
                    <option value="5">5 Stars</option>
                    <option value="4">4 Stars</option>
                    <option value="3">3 Stars</option>
                    <option value="2">2 Stars</option>
                    <option value="1">1 Star</option>
                </select>
            </div>
        </div>
        <div class="form-group">
            <label class="form-label">Review Text</label>
            <textarea class="form-textarea reviewer-text" placeholder="Enter review text"></textarea>
        </div>
        <button type="button" class="btn-secondary remove-review-btn">Remove</button>
    `;
    
    reviewsContainer.appendChild(row);
    
    // Add event listener to remove button
    row.querySelector('.remove-review-btn').addEventListener('click', () => {
        row.remove();
    });
}

// Update instruction step labels
function updateInstructionLabels() {
    const rows = instructionsContainer.querySelectorAll('.instruction-row');
    rows.forEach((row, index) => {
        const label = row.querySelector('.form-label');
        label.textContent = `Step ${index + 1}`;
    });
}

// Handle tag input
function handleTagInput(e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        const tag = tagInput.value.trim();
        
        if (tag && !tags.includes(tag)) {
            tags.push(tag);
            updateTagsDisplay();
            tagInput.value = '';
        }
    }
}

// Update tags display
function updateTagsDisplay() {
    tagsList.innerHTML = '';
    
    tags.forEach(tag => {
        const tagElement = document.createElement('div');
        tagElement.className = 'tag-item';
        tagElement.innerHTML = `
            ${tag}
            <button type="button" class="tag-remove" onclick="removeTag('${tag}')">×</button>
        `;
        tagsList.appendChild(tagElement);
    });
}

// Remove tag
function removeTag(tagToRemove) {
    tags = tags.filter(tag => tag !== tagToRemove);
    updateTagsDisplay();
}

// Update image preview
function updateImagePreview() {
    const imageUrl = recipeImage.value.trim();
    
    if (imageUrl) {
        imagePreview.innerHTML = `
            <img src="${imageUrl}" alt="Recipe preview" style="max-width: 100%; max-height: 200px; border-radius: 8px;">
        `;
    } else {
        imagePreview.innerHTML = '<p>Image preview will appear here</p>';
    }
}

// Handle admin logout
function handleAdminLogout() {
    sessionStorage.removeItem('adminLoggedIn');
    sessionStorage.removeItem('adminUsername');
    
    showSuccessMessage('Logged out successfully! Redirecting...');
    
    setTimeout(() => {
        window.location.href = 'admin-login.html';
    }, 1500);
}

// Handle cancel
function handleCancel() {
    if (confirm('Are you sure you want to cancel? All unsaved changes will be lost.')) {
        window.location.href = 'admin-dashboard.html';
    }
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
async function simulateSaveRecipe(recipeData) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate validation
            if (!recipeData.title || !recipeData.cuisine || !recipeData.type) {
                reject(new Error('Please fill in all required fields'));
                return;
            }
            
            // Simulate successful save
            console.log('Recipe data to save:', recipeData);
            resolve({ success: true, recipeId: Date.now() });
        }, 2000);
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
    
    .ingredient-row,
    .instruction-row,
    .review-row {
        display: grid;
        grid-template-columns: 1fr 1fr auto;
        gap: 1rem;
        align-items: end;
        margin-bottom: 1rem;
        padding: 1rem;
        background: #F8F8F8;
        border-radius: 8px;
    }
    
    .instruction-row {
        grid-template-columns: 1fr auto;
    }
    
    .review-row {
        grid-template-columns: 1fr;
        gap: 0.5rem;
    }
    
    .review-row .form-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1rem;
    }
    
    .tags-list {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        margin-top: 1rem;
    }
    
    .image-preview {
        margin-top: 1rem;
        padding: 1rem;
        background: #F8F8F8;
        border-radius: 8px;
        text-align: center;
    }
    
    .form-input.error {
        border-color: #EF4F5F;
    }
    
    @media (max-width: 768px) {
        .ingredient-row,
        .instruction-row {
            grid-template-columns: 1fr;
        }
        
        .review-row .form-row {
            grid-template-columns: 1fr;
        }
    }
`;
document.head.appendChild(style);

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        handleCancel();
    }
});

// Initialize remove buttons for existing rows
document.addEventListener('DOMContentLoaded', function() {
    // Add event listeners to existing remove buttons
    document.querySelectorAll('.remove-ingredient-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            this.closest('.ingredient-row').remove();
        });
    });
    
    document.querySelectorAll('.remove-instruction-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            this.closest('.instruction-row').remove();
            updateInstructionLabels();
        });
    });
    
    document.querySelectorAll('.remove-review-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            this.closest('.review-row').remove();
        });
    });
}); 