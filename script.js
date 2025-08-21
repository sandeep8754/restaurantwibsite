// Recipe Data (In a real app, this would come from a backend API)
const recipes = [
    {
        id: 1,
        title: "Butter Chicken",
        cuisine: "Indian",
        type: "Main Course",
        description: "A rich and creamy Indian curry made with tender chicken pieces in a tomato-based sauce with butter and cream.",
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop",
        tags: ["Chicken", "Creamy", "Dinner", "Spicy"],
        rating: 4.8
    },
    {
        id: 2,
        title: "Margherita Pizza",
        cuisine: "Italian",
        type: "Main Course",
        description: "Classic Italian pizza with fresh mozzarella, tomato sauce, and basil leaves on a crispy crust.",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
        tags: ["Pizza", "Cheese", "Italian", "Quick"],
        rating: 4.6
    },
    {
        id: 3,
        title: "Chocolate Cake",
        cuisine: "American",
        type: "Dessert",
        description: "Moist and rich chocolate cake with a smooth chocolate frosting, perfect for celebrations.",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
        tags: ["Chocolate", "Dessert", "Sweet", "Baking"],
        rating: 4.9
    },
    {
        id: 4,
        title: "Caesar Salad",
        cuisine: "American",
        type: "Appetizer",
        description: "Fresh romaine lettuce with Caesar dressing, croutons, and parmesan cheese.",
        image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop",
        tags: ["Salad", "Healthy", "Fresh", "Light"],
        rating: 4.4
    },
    {
        id: 5,
        title: "Beef Tacos",
        cuisine: "Mexican",
        type: "Main Course",
        description: "Spicy ground beef tacos with fresh vegetables and homemade salsa in corn tortillas.",
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop",
        tags: ["Beef", "Mexican", "Spicy", "Quick"],
        rating: 4.7
    },
    {
        id: 6,
        title: "Pasta Carbonara",
        cuisine: "Italian",
        type: "Main Course",
        description: "Creamy pasta dish with eggs, cheese, pancetta, and black pepper.",
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop",
        tags: ["Pasta", "Creamy", "Italian", "Dinner"],
        rating: 4.5
    },
    {
        id: 7,
        title: "Sushi Roll",
        cuisine: "Japanese",
        type: "Main Course",
        description: "Fresh salmon and avocado roll with rice and nori, served with wasabi and soy sauce.",
        image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop",
        tags: ["Sushi", "Fish", "Japanese", "Healthy"],
        rating: 4.8
    },
    {
        id: 8,
        title: "Chicken Curry",
        cuisine: "Thai",
        type: "Main Course",
        description: "Spicy Thai curry with coconut milk, chicken, and fresh vegetables.",
        image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400&h=300&fit=crop",
        tags: ["Chicken", "Thai", "Spicy", "Coconut"],
        rating: 4.6
    },
    {
        id: 9,
        title: "Apple Pie",
        cuisine: "American",
        type: "Dessert",
        description: "Classic American pie with sweet apples, cinnamon, and a flaky crust.",
        image: "https://images.unsplash.com/photo-1535920527002-bc0c9d1b1e6b?w=400&h=300&fit=crop",
        tags: ["Apple", "Dessert", "Pie", "Sweet"],
        rating: 4.7
    },
    {
        id: 10,
        title: "Greek Salad",
        cuisine: "Greek",
        type: "Appetizer",
        description: "Fresh vegetables with feta cheese, olives, and olive oil dressing.",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
        tags: ["Salad", "Greek", "Healthy", "Fresh"],
        rating: 4.3
    },
    {
        id: 11,
        title: "Beef Burger",
        cuisine: "American",
        type: "Main Course",
        description: "Juicy beef patty with lettuce, tomato, cheese, and special sauce on a toasted bun.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
        tags: ["Beef", "Burger", "American", "Quick"],
        rating: 4.5
    },
    {
        id: 12,
        title: "Tiramisu",
        cuisine: "Italian",
        type: "Dessert",
        description: "Classic Italian dessert with coffee-soaked ladyfingers and mascarpone cream.",
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop",
        tags: ["Coffee", "Dessert", "Italian", "Creamy"],
        rating: 4.9
    },
    {
        id: 13,
        title: "Chocolate Chip Cookies",
        cuisine: "American",
        type: "Snack",
        description: "Classic homemade chocolate chip cookies with crispy edges and chewy centers.",
        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop",
        tags: ["Chocolate", "Cookies", "Baking", "Sweet"],
        rating: 4.8
    },
    {
        id: 14,
        title: "Mango Smoothie",
        cuisine: "American",
        type: "Beverage",
        description: "Refreshing tropical smoothie with fresh mango, yogurt, and a hint of honey.",
        image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400&h=300&fit=crop",
        tags: ["Mango", "Smoothie", "Tropical", "Healthy"],
        rating: 4.6
    },
    {
        id: 15,
        title: "Cheesecake",
        cuisine: "American",
        type: "Dessert",
        description: "Creamy New York style cheesecake with a graham cracker crust and berry topping.",
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=300&fit=crop",
        tags: ["Cheesecake", "Creamy", "Dessert", "Berries"],
        rating: 4.9
    },
    {
        id: 16,
        title: "Potato Chips",
        cuisine: "American",
        type: "Snack",
        description: "Homemade crispy potato chips seasoned with sea salt and herbs.",
        image: "https://images.unsplash.com/photo-1566478989037-eec170784d8b?w=400&h=300&fit=crop",
        tags: ["Potato", "Chips", "Crispy", "Snack"],
        rating: 4.4
    },
    {
        id: 17,
        title: "Iced Tea",
        cuisine: "American",
        type: "Beverage",
        description: "Refreshing iced tea with lemon and mint, perfect for hot summer days.",
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=300&fit=crop",
        tags: ["Tea", "Refreshing", "Lemon", "Mint"],
        rating: 4.3
    },
    {
        id: 18,
        title: "Chocolate Brownies",
        cuisine: "American",
        type: "Dessert",
        description: "Fudgy chocolate brownies with walnuts and a rich chocolate glaze.",
        image: "https://images.unsplash.com/photo-1606313564200-be75d5f2e383?w=400&h=300&fit=crop",
        tags: ["Chocolate", "Brownies", "Fudgy", "Walnuts"],
        rating: 4.7
    },
    {
        id: 19,
        title: "Trail Mix",
        cuisine: "American",
        type: "Snack",
        description: "Healthy trail mix with nuts, dried fruits, and dark chocolate pieces.",
        image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=400&h=300&fit=crop",
        tags: ["Nuts", "Healthy", "Trail Mix", "Dried Fruits"],
        rating: 4.5
    },
    {
        id: 20,
        title: "Hot Chocolate",
        cuisine: "American",
        type: "Beverage",
        description: "Rich and creamy hot chocolate topped with marshmallows and whipped cream.",
        image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400&h=300&fit=crop",
        tags: ["Chocolate", "Hot", "Creamy", "Marshmallows"],
        rating: 4.6
    },
    {
        id: 21,
        title: "Apple Crumble",
        cuisine: "American",
        type: "Dessert",
        description: "Warm apple crumble with cinnamon, oats, and a golden brown topping.",
        image: "https://images.unsplash.com/photo-1604335399105-a0c585fd81a2?w=400&h=300&fit=crop",
        tags: ["Apple", "Crumble", "Cinnamon", "Warm"],
        rating: 4.8
    },
    {
        id: 22,
        title: "Popcorn",
        cuisine: "American",
        type: "Snack",
        description: "Classic buttered popcorn, perfect for movie nights and casual snacking.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
        tags: ["Popcorn", "Butter", "Movie", "Snack"],
        rating: 4.2
    },
    {
        id: 23,
        title: "Lemonade",
        cuisine: "American",
        type: "Beverage",
        description: "Fresh squeezed lemonade with a perfect balance of sweet and tart flavors.",
        image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&h=300&fit=crop",
        tags: ["Lemon", "Refreshing", "Sweet", "Citrus"],
        rating: 4.4
    },
    {
        id: 24,
        title: "Ice Cream Sundae",
        cuisine: "American",
        type: "Dessert",
        description: "Classic ice cream sundae with chocolate sauce, whipped cream, and a cherry on top.",
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop",
        tags: ["Ice Cream", "Sundae", "Chocolate", "Cherry"],
        rating: 4.9
    }
];

// Global variables
let currentRecipes = [];
let displayedCount = 6;
let filteredRecipes = [...recipes];
let selectedCategory = 'all';
let selectedSort = 'default';

// DOM elements
const recipeGrid = document.getElementById('recipeGrid');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const sortSelect = document.getElementById('sortSelect');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    loadInitialRecipes();
    setupEventListeners();
});

// Load initial recipes
function loadInitialRecipes() {
    currentRecipes = recipes.slice(0, displayedCount);
    renderRecipes(currentRecipes);
}

// Setup event listeners
function setupEventListeners() {
    // Load more button
    loadMoreBtn.addEventListener('click', loadMoreRecipes);
    
    // Search functionality
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    // Real-time search (optional enhancement)
    searchInput.addEventListener('input', debounce(performSearch, 300));
    
    // Category filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', handleCategoryFilter);
    });
    
    // Sort functionality
    sortSelect.addEventListener('change', handleSort);
}

// Render recipes to the grid
function renderRecipes(recipesToRender) {
    recipeGrid.innerHTML = '';
    
    recipesToRender.forEach(recipe => {
        const recipeCard = createRecipeCard(recipe);
        recipeGrid.appendChild(recipeCard);
    });
}

// Create a recipe card element
function createRecipeCard(recipe) {
    const card = document.createElement('article');
    card.className = 'recipe-card';
    card.setAttribute('data-recipe-id', recipe.id);
    
    card.innerHTML = `
        <img src="${recipe.image}" alt="${recipe.title}" class="recipe-image">
        <div class="recipe-content">
            <h3 class="recipe-title">${recipe.title}</h3>
            <div class="recipe-meta">
                <span class="cuisine-type">${recipe.cuisine}</span>
                <span class="recipe-type">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
                    </svg>
                    ${recipe.type}
                </span>
                <span>★ ${recipe.rating}</span>
            </div>
            <p class="recipe-description">${recipe.description}</p>
            <div class="recipe-tags">
                ${recipe.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
            <button class="view-recipe-btn" onclick="viewRecipe(${recipe.id})">View Recipe</button>
        </div>
    `;
    
    return card;
}

// Load more recipes
function loadMoreRecipes() {
    loadMoreBtn.classList.add('loading');
    loadMoreBtn.textContent = 'Loading...';
    
    // Simulate loading delay
    setTimeout(() => {
        const startIndex = displayedCount;
        const endIndex = Math.min(startIndex + 6, filteredRecipes.length);
        const newRecipes = filteredRecipes.slice(startIndex, endIndex);
        
        newRecipes.forEach(recipe => {
            const recipeCard = createRecipeCard(recipe);
            recipeGrid.appendChild(recipeCard);
        });
        
        displayedCount = endIndex;
        
        // Hide load more button if all recipes are displayed
        if (displayedCount >= filteredRecipes.length) {
            loadMoreBtn.style.display = 'none';
        } else {
            loadMoreBtn.classList.remove('loading');
            loadMoreBtn.textContent = 'Load More';
        }
    }, 500);
}

// Search functionality
function performSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        // Reset to show all recipes
        filteredRecipes = [...recipes];
    } else {
        // Filter recipes based on search term
        filteredRecipes = recipes.filter(recipe => 
            recipe.title.toLowerCase().includes(searchTerm) ||
            recipe.cuisine.toLowerCase().includes(searchTerm) ||
            recipe.type.toLowerCase().includes(searchTerm) ||
            recipe.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
            recipe.description.toLowerCase().includes(searchTerm)
        );
    }
    
    // Apply category filter
    applyCategoryFilter();
    
    // Apply sorting
    applySorting();
    
    // Reset displayed count
    displayedCount = Math.min(6, filteredRecipes.length);
    renderRecipes(filteredRecipes.slice(0, displayedCount));
    
    // Show/hide load more button based on results
    if (filteredRecipes.length > 6) {
        loadMoreBtn.style.display = 'block';
        loadMoreBtn.classList.remove('loading');
        loadMoreBtn.textContent = 'Load More';
    } else {
        loadMoreBtn.style.display = 'none';
    }
}

// Category filter functionality
function handleCategoryFilter(e) {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    e.target.classList.add('active');
    
    selectedCategory = e.target.getAttribute('data-category');
    applyCategoryFilter();
    applySorting();
    
    // Reset displayed count
    displayedCount = Math.min(6, filteredRecipes.length);
    renderRecipes(filteredRecipes.slice(0, displayedCount));
    
    // Show/hide load more button
    if (filteredRecipes.length > 6) {
        loadMoreBtn.style.display = 'block';
    } else {
        loadMoreBtn.style.display = 'none';
    }
}

// Apply category filter
function applyCategoryFilter() {
    if (selectedCategory === 'all') {
        // No filtering needed, recipes are already filtered by search
        return;
    }
    
    filteredRecipes = filteredRecipes.filter(recipe => 
        recipe.type === selectedCategory
    );
}

// Sort functionality
function handleSort() {
    selectedSort = sortSelect.value;
    applySorting();
    
    // Reset displayed count
    displayedCount = Math.min(6, filteredRecipes.length);
    renderRecipes(filteredRecipes.slice(0, displayedCount));
}

// Apply sorting
function applySorting() {
    switch (selectedSort) {
        case 'name-asc':
            filteredRecipes.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case 'name-desc':
            filteredRecipes.sort((a, b) => b.title.localeCompare(a.title));
            break;
        case 'rating-high':
            filteredRecipes.sort((a, b) => b.rating - a.rating);
            break;
        case 'rating-low':
            filteredRecipes.sort((a, b) => a.rating - b.rating);
            break;
        case 'cuisine':
            filteredRecipes.sort((a, b) => a.cuisine.localeCompare(b.cuisine));
            break;
        default:
            // Keep original order
            break;
    }
}

// View recipe function (navigates to recipe detail page)
function viewRecipe(recipeId) {
    // In a real application, this would navigate to a recipe detail page
    // For now, we'll show an alert and create a basic recipe detail page
    const recipe = recipes.find(r => r.id === recipeId);
    if (recipe) {
        // Store recipe data in sessionStorage for the detail page
        sessionStorage.setItem('selectedRecipe', JSON.stringify(recipe));
        window.location.href = 'recipe-detail.html';
    }
}

// Utility function for debouncing search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add smooth scrolling for better UX
function smoothScrollTo(element) {
    element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Newsletter functionality
document.addEventListener('DOMContentLoaded', function() {
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSignup);
    }
});

function handleNewsletterSignup(e) {
    e.preventDefault();
    
    const emailInput = e.target.querySelector('.newsletter-input');
    const email = emailInput.value.trim();
    
    if (!email) {
        showNewsletterMessage('Please enter your email address', 'error');
        return;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNewsletterMessage('Please enter a valid email address', 'error');
        return;
    }
    
    // Simulate newsletter signup
    showNewsletterMessage('Subscribing...', 'info');
    
    setTimeout(() => {
        showNewsletterMessage('Thank you for subscribing! You\'ll receive our latest recipes soon.', 'success');
        emailInput.value = '';
    }, 1500);
}

function showNewsletterMessage(message, type) {
    // Remove existing message
    const existingMessage = document.querySelector('.newsletter-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `newsletter-message ${type}`;
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        margin-top: 0.5rem;
        padding: 0.5rem;
        border-radius: 4px;
        font-size: 0.85rem;
        color: ${type === 'error' ? '#EF4F5F' : type === 'success' ? '#257E4A' : '#FC8019'};
        background: ${type === 'error' ? 'rgba(239, 79, 95, 0.1)' : type === 'success' ? 'rgba(37, 126, 74, 0.1)' : 'rgba(252, 128, 25, 0.1)'};
    `;
    
    const newsletterForm = document.querySelector('.newsletter-form');
    newsletterForm.appendChild(messageDiv);
    
    // Auto-remove success/info messages after 3 seconds
    if (type !== 'error') {
        setTimeout(() => {
            messageDiv.remove();
        }, 3000);
    }
}

// Handle recipe card clicks (alternative to button click)
document.addEventListener('click', function(e) {
    if (e.target.closest('.recipe-card') && !e.target.closest('.view-recipe-btn')) {
        const recipeCard = e.target.closest('.recipe-card');
        const recipeId = parseInt(recipeCard.getAttribute('data-recipe-id'));
        viewRecipe(recipeId);
    }
}); 