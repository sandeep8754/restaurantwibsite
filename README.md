# Tasty Recipes Website 🍽️

A beautiful and responsive recipe website built with vanilla HTML, CSS, and JavaScript, featuring Apple-inspired design principles and food-tech color palettes.

## 🌟 Features

### Homepage (`index.html`)
- **Responsive Recipe Grid**: Display recipes in an attractive grid layout
- **Load More Functionality**: Dynamically load additional recipes without page refresh
- **Search Functionality**: Search recipes by title, cuisine, type, tags, or description
- **Recipe Cards**: Each card displays:
  - High-quality recipe image
  - Recipe title and metadata (cuisine, type, rating)
  - Description and tags
  - "View Recipe" button
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

### Recipe Detail Page (`recipe-detail.html`)
- **Comprehensive Recipe Information**: Full recipe details with large image
- **Dynamic Content Switching**: Toggle between ingredients/reviews and step-by-step instructions
- **Ingredients List**: Detailed ingredients with quantities
- **User Reviews**: Display user reviews with ratings and dates
- **Cooking Instructions**: Numbered step-by-step instructions
- **Interactive Buttons**: "View Instructions" and "Leave Review" buttons

### Login/Signup Page (`login.html`)
- **Dual Form Interface**: Toggle between login and signup forms
- **Form Validation**: Real-time validation with error messages
- **Password Toggle**: Show/hide password functionality
- **Social Login**: Google and Facebook login options
- **Responsive Design**: Works on all device sizes
- **Loading States**: Visual feedback during form submission
- **Success/Error Messages**: Toast notifications for user feedback

### Admin System
- **Admin Login** (`admin-login.html`): Secure admin authentication
- **Admin Dashboard** (`admin-dashboard.html`): Overview with statistics and quick actions
- **Add Recipe** (`add-recipe.html`): Comprehensive form for adding new recipes
- **Demo Credentials**: Username: `admin`, Password: `admin123`

## 🎨 Design Features

### Color Palette (Zomato/Swiggy Inspired)
- **Primary**: Vibrant Red (#EF4F5F) and Orange (#FC8019)
- **Secondary**: Deep Green (#257E4A) and Warm Yellow (#FDC913)
- **Neutrals**: White (#FFFFFF), Off-White (#F8F8F8), Dark Grey (#333333), Light Grey (#E0E0E0)

### Apple-Inspired Design Principles
- **Clarity**: Highly legible text, clear icons, obvious interactive elements
- **Deference**: UI supports content (recipe cards) without distraction
- **Depth**: Subtle shadows create hierarchy and visual separation
- **Simplicity**: Clean, uncluttered layout focused on core functionality

### Typography
- **Headings**: Poppins (Bold, Semi-Bold)
- **Body Text**: Lato (Regular)
- **Fallback**: Standard sans-serif fonts

## 📁 Project Structure

```
project/
├── index.html              # Homepage
├── recipe-detail.html      # Recipe detail page
├── login.html              # Login/Signup page
├── admin-login.html        # Admin login page
├── admin-dashboard.html    # Admin dashboard
├── add-recipe.html         # Add recipe page
├── styles.css              # Main stylesheet
├── recipe-detail.css       # Recipe detail page styles
├── login.css               # Login page styles
├── admin.css               # Admin pages styles
├── script.js               # Homepage JavaScript
├── recipe-detail.js        # Recipe detail page JavaScript
├── login.js                # Login page JavaScript
├── admin-login.js          # Admin login JavaScript
├── admin-dashboard.js      # Admin dashboard JavaScript
├── add-recipe.js           # Add recipe JavaScript
└── README.md              # This file
```

## 🚀 How to Use

1. **Open the Homepage**: Open `index.html` in your web browser
2. **Browse Recipes**: Scroll through the recipe grid to see available recipes
3. **Load More**: Click "Load More" to see additional recipes
4. **Search**: Use the search bar to find specific recipes
5. **View Recipe Details**: Click "View Recipe" on any recipe card
6. **Explore Recipe Details**: 
   - View ingredients and reviews by default
   - Click "View Instructions" to see step-by-step cooking instructions
   - Toggle back to ingredients/reviews view
7. **Login/Signup**: Click "Login/Sign Up" in the navigation to access the authentication page
8. **Authentication Features**:
   - Toggle between login and signup forms
   - Use demo credentials: `demo@example.com` / `password123`
   - Try social login buttons (Google/Facebook)
   - Test form validation and error handling
9. **Admin Access**: Click "Admin" in the navigation to access admin features
10. **Admin Features**:
    - Login with admin credentials: `admin` / `admin123`
    - View dashboard with statistics and recent activity
    - Add new recipes with comprehensive form
    - Manage recipes and users (demo functionality)

## 🛠️ Technical Details

### Technology Stack
- **HTML5**: Semantic markup for accessibility
- **CSS3**: Modern styling with Flexbox and Grid
- **Vanilla JavaScript**: No frameworks or libraries
- **Google Fonts**: Poppins and Lato for typography

### Key Features
- **Responsive Design**: Mobile-first approach with breakpoints
- **Accessibility**: Semantic HTML, keyboard navigation, focus management
- **Performance**: Optimized images, efficient JavaScript
- **Cross-browser Compatibility**: Works on all modern browsers

### JavaScript Functionality
- **Dynamic Content Loading**: Load more recipes without page refresh
- **Search Filtering**: Real-time search with debouncing
- **Content Switching**: Toggle between ingredients/reviews and instructions
- **Data Management**: Session storage for recipe data persistence

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px to 1199px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## 🎯 User Stories Implemented

✅ As a user, I want to see a variety of recipes displayed clearly when I land on the homepage
✅ As a user, I want to see key information about each recipe at a glance
✅ As a user, I want to load more recipes if the initial view doesn't show what I'm looking for
✅ As a user, I want to search for specific recipes or ingredients directly from the homepage
✅ As a user, I want to easily navigate to other main sections of the site
✅ As a user, I want to click on a recipe card to view detailed information
✅ As a user, I want to switch between viewing ingredients/reviews and cooking instructions
✅ As a user, I want to read reviews from other users
✅ As a user, I want to see step-by-step cooking instructions

## 🔧 Future Enhancements

- User authentication and login system
- Recipe submission and management
- Commenting and review system
- User profiles and favorites
- Backend API integration
- Database for recipe storage
- Advanced search and filtering
- Recipe categories and tags
- Social sharing functionality
- Recipe scaling and unit conversion

## 📄 License

This project is created for educational and demonstration purposes.

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements or bug fixes.

---

**Built with ❤️ using vanilla HTML, CSS, and JavaScript** 