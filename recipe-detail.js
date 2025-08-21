// Recipe Detail Page JavaScript

// Extended recipe data with ingredients, instructions, and reviews
const recipeDetails = {
    1: {
        id: 1,
        title: "Butter Chicken",
        cuisine: "Indian",
        type: "Main Course",
        description: "A rich and creamy Indian curry made with tender chicken pieces in a tomato-based sauce with butter and cream. This classic dish is known for its smooth texture and aromatic spices.",
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&h=400&fit=crop",
        tags: ["Chicken", "Creamy", "Dinner", "Spicy"],
        rating: 4.8,
        ingredients: [
            { quantity: "500g", name: "Chicken breast, cut into pieces" },
            { quantity: "2 tbsp", name: "Butter" },
            { quantity: "1 cup", name: "Heavy cream" },
            { quantity: "2 tbsp", name: "Tomato paste" },
            { quantity: "1 tbsp", name: "Garam masala" },
            { quantity: "1 tsp", name: "Turmeric powder" },
            { quantity: "1 tsp", name: "Cumin powder" },
            { quantity: "1 tsp", name: "Coriander powder" },
            { quantity: "1", name: "Onion, finely chopped" },
            { quantity: "3 cloves", name: "Garlic, minced" },
            { quantity: "1 inch", name: "Ginger, grated" },
            { quantity: "2 tbsp", name: "Oil" },
            { quantity: "To taste", name: "Salt and pepper" }
        ],
        instructions: [
            "Marinate chicken with yogurt, garam masala, turmeric, and salt for 30 minutes.",
            "Heat oil in a large pan and cook the marinated chicken until golden brown. Remove and set aside.",
            "In the same pan, melt butter and sauté onions until translucent.",
            "Add garlic and ginger, cook for 2 minutes until fragrant.",
            "Add tomato paste and cook for 3-4 minutes until oil starts to separate.",
            "Add all the spices (garam masala, cumin, coriander) and cook for 1 minute.",
            "Add the cooked chicken back to the pan and stir well.",
            "Pour in heavy cream and simmer for 10-15 minutes until sauce thickens.",
            "Garnish with fresh cilantro and serve hot with naan bread or rice."
        ],
        reviews: [
            {
                name: "Sarah Johnson",
                rating: 5,
                date: "2024-01-15",
                text: "Absolutely delicious! The sauce was perfectly creamy and the chicken was tender. Will definitely make this again."
            },
            {
                name: "Mike Chen",
                rating: 4,
                date: "2024-01-10",
                text: "Great recipe! I added a bit more spice and it turned out perfect. The instructions were easy to follow."
            },
            {
                name: "Emma Davis",
                rating: 5,
                date: "2024-01-08",
                text: "This is now my go-to butter chicken recipe. The flavors are authentic and the texture is spot on."
            }
        ]
    },
    2: {
        id: 2,
        title: "Margherita Pizza",
        cuisine: "Italian",
        type: "Main Course",
        description: "Classic Italian pizza with fresh mozzarella, tomato sauce, and basil leaves on a crispy crust. A simple yet delicious combination of flavors.",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600&h=400&fit=crop",
        tags: ["Pizza", "Cheese", "Italian", "Quick"],
        rating: 4.6,
        ingredients: [
            { quantity: "2 cups", name: "All-purpose flour" },
            { quantity: "1 tsp", name: "Active dry yeast" },
            { quantity: "1 tsp", name: "Salt" },
            { quantity: "1 cup", name: "Warm water" },
            { quantity: "2 tbsp", name: "Olive oil" },
            { quantity: "1 cup", name: "Tomato sauce" },
            { quantity: "200g", name: "Fresh mozzarella cheese" },
            { quantity: "10-12", name: "Fresh basil leaves" },
            { quantity: "2 tbsp", name: "Olive oil for drizzling" },
            { quantity: "To taste", name: "Salt and pepper" }
        ],
        instructions: [
            "Mix flour, yeast, and salt in a large bowl. Gradually add warm water and olive oil to form a dough.",
            "Knead the dough for 10 minutes until smooth and elastic. Place in a greased bowl and let rise for 1 hour.",
            "Preheat oven to 450°F (230°C) with a pizza stone or baking sheet inside.",
            "Roll out the dough into a 12-inch circle on a floured surface.",
            "Spread tomato sauce evenly over the dough, leaving a small border for the crust.",
            "Tear mozzarella into pieces and distribute evenly over the sauce.",
            "Bake for 12-15 minutes until crust is golden and cheese is melted.",
            "Remove from oven and immediately add fresh basil leaves and drizzle with olive oil.",
            "Let rest for 2-3 minutes before slicing and serving."
        ],
        reviews: [
            {
                name: "Carlos Rodriguez",
                rating: 4,
                date: "2024-01-12",
                text: "Perfect pizza! The crust was crispy and the cheese was perfectly melted. Authentic Italian taste."
            },
            {
                name: "Lisa Thompson",
                rating: 5,
                date: "2024-01-09",
                text: "This recipe is amazing! I've tried many pizza recipes but this one is the best. The basil at the end makes all the difference."
            }
        ]
    },
    3: {
        id: 3,
        title: "Chocolate Cake",
        cuisine: "American",
        type: "Dessert",
        description: "Moist and rich chocolate cake with a smooth chocolate frosting, perfect for celebrations and special occasions.",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=400&fit=crop",
        tags: ["Chocolate", "Dessert", "Sweet", "Baking"],
        rating: 4.9,
        ingredients: [
            { quantity: "2 cups", name: "All-purpose flour" },
            { quantity: "2 cups", name: "Granulated sugar" },
            { quantity: "3/4 cup", name: "Unsweetened cocoa powder" },
            { quantity: "2 tsp", name: "Baking soda" },
            { quantity: "1 tsp", name: "Baking powder" },
            { quantity: "1 tsp", name: "Salt" },
            { quantity: "2", name: "Large eggs" },
            { quantity: "1 cup", name: "Buttermilk" },
            { quantity: "1 cup", name: "Hot coffee" },
            { quantity: "1/2 cup", name: "Vegetable oil" },
            { quantity: "2 tsp", name: "Vanilla extract" },
            { quantity: "1 cup", name: "Unsalted butter (for frosting)" },
            { quantity: "3 cups", name: "Powdered sugar (for frosting)" },
            { quantity: "1/2 cup", name: "Cocoa powder (for frosting)" },
            { quantity: "1/4 cup", name: "Milk (for frosting)" }
        ],
        instructions: [
            "Preheat oven to 350°F (175°C). Grease and flour two 9-inch round cake pans.",
            "In a large bowl, whisk together flour, sugar, cocoa powder, baking soda, baking powder, and salt.",
            "In another bowl, beat eggs, buttermilk, hot coffee, oil, and vanilla extract until well combined.",
            "Gradually add the wet ingredients to the dry ingredients, mixing until just combined.",
            "Divide batter evenly between the prepared cake pans.",
            "Bake for 30-35 minutes until a toothpick inserted in the center comes out clean.",
            "Let cakes cool in pans for 10 minutes, then transfer to wire racks to cool completely.",
            "For frosting: Beat butter until creamy, then gradually add powdered sugar and cocoa powder.",
            "Add milk as needed to achieve desired consistency.",
            "Frost the cooled cake layers and refrigerate for 30 minutes before serving."
        ],
        reviews: [
            {
                name: "Jennifer Smith",
                rating: 5,
                date: "2024-01-14",
                text: "This is the best chocolate cake I've ever made! Moist, rich, and the frosting is perfect. Everyone loved it!"
            },
            {
                name: "David Wilson",
                rating: 4,
                date: "2024-01-11",
                text: "Great recipe! The coffee really enhances the chocolate flavor. Will definitely make this again for birthdays."
            },
            {
                name: "Amanda Lee",
                rating: 5,
                date: "2024-01-07",
                text: "Perfect chocolate cake! The texture is amazing and it's not too sweet. The frosting recipe is spot on too."
            }
                    ]
        },
        13: {
            id: 13,
            title: "Chocolate Chip Cookies",
            cuisine: "American",
            type: "Snack",
            description: "Classic homemade chocolate chip cookies with crispy edges and chewy centers.",
            image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&h=400&fit=crop",
            tags: ["Chocolate", "Cookies", "Baking", "Sweet"],
            rating: 4.8,
            ingredients: [
                { quantity: "2 1/4 cups", name: "All-purpose flour" },
                { quantity: "1 tsp", name: "Baking soda" },
                { quantity: "1 tsp", name: "Salt" },
                { quantity: "1 cup", name: "Butter, softened" },
                { quantity: "3/4 cup", name: "Granulated sugar" },
                { quantity: "3/4 cup", name: "Brown sugar" },
                { quantity: "2", name: "Large eggs" },
                { quantity: "2 tsp", name: "Vanilla extract" },
                { quantity: "2 cups", name: "Chocolate chips" }
            ],
            instructions: [
                "Preheat oven to 375°F (190°C) and line baking sheets with parchment paper.",
                "In a small bowl, whisk together flour, baking soda, and salt.",
                "In a large bowl, cream butter, granulated sugar, and brown sugar until light and fluffy.",
                "Beat in eggs one at a time, then stir in vanilla extract.",
                "Gradually mix in the flour mixture until just combined.",
                "Stir in chocolate chips by hand.",
                "Drop rounded tablespoons of dough onto prepared baking sheets.",
                "Bake for 9-11 minutes until edges are golden but centers are still soft.",
                "Cool on baking sheets for 2 minutes, then transfer to wire racks."
            ],
            reviews: [
                {
                    name: "Mike Johnson",
                    rating: 5,
                    date: "2024-01-22",
                    text: "Perfect cookies! Crispy on the outside, chewy on the inside. My family loves them."
                },
                {
                    name: "Sarah Davis",
                    rating: 4,
                    date: "2024-01-20",
                    text: "Great recipe! The cookies turned out exactly as described. Will definitely make again."
                }
            ]
        },
        14: {
            id: 14,
            title: "Mango Smoothie",
            cuisine: "American",
            type: "Beverage",
            description: "Refreshing tropical smoothie with fresh mango, yogurt, and a hint of honey.",
            image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=600&h=400&fit=crop",
            tags: ["Mango", "Smoothie", "Tropical", "Healthy"],
            rating: 4.6,
            ingredients: [
                { quantity: "2 cups", name: "Fresh mango, peeled and chopped" },
                { quantity: "1 cup", name: "Greek yogurt" },
                { quantity: "1/2 cup", name: "Orange juice" },
                { quantity: "2 tbsp", name: "Honey" },
                { quantity: "1 cup", name: "Ice cubes" },
                { quantity: "1 tsp", name: "Lime juice (optional)" }
            ],
            instructions: [
                "Place all ingredients in a high-powered blender.",
                "Blend on high speed until smooth and creamy, about 1-2 minutes.",
                "If the smoothie is too thick, add more orange juice or water.",
                "If it's too thin, add more ice cubes and blend again.",
                "Taste and adjust sweetness with more honey if needed.",
                "Pour into glasses and serve immediately while cold and fresh."
            ],
            reviews: [
                {
                    name: "Emma Wilson",
                    rating: 5,
                    date: "2024-01-21",
                    text: "This smoothie is amazing! So refreshing and healthy. Perfect for breakfast."
                },
                {
                    name: "Alex Chen",
                    rating: 4,
                    date: "2024-01-19",
                    text: "Great tropical flavor! I added a bit more lime juice for extra tang."
                }
            ]
        },
        15: {
            id: 15,
            title: "Cheesecake",
            cuisine: "American",
            type: "Dessert",
            description: "Creamy New York style cheesecake with a graham cracker crust and berry topping.",
            image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600&h=400&fit=crop",
            tags: ["Cheesecake", "Creamy", "Dessert", "Berries"],
            rating: 4.9,
            ingredients: [
                { quantity: "2 cups", name: "Graham cracker crumbs" },
                { quantity: "1/4 cup", name: "Sugar" },
                { quantity: "1/2 cup", name: "Butter, melted" },
                { quantity: "4 packages", name: "Cream cheese, softened" },
                { quantity: "1 cup", name: "Sugar" },
                { quantity: "4", name: "Large eggs" },
                { quantity: "1/4 cup", name: "Sour cream" },
                { quantity: "1 tsp", name: "Vanilla extract" },
                { quantity: "2 cups", name: "Mixed berries for topping" }
            ],
            instructions: [
                "Preheat oven to 350°F (175°C) and grease a 9-inch springform pan.",
                "Mix graham cracker crumbs, 1/4 cup sugar, and melted butter. Press into pan bottom.",
                "Bake crust for 10 minutes, then cool completely.",
                "Beat cream cheese and 1 cup sugar until smooth and fluffy.",
                "Add eggs one at a time, beating well after each addition.",
                "Stir in sour cream and vanilla extract until just combined.",
                "Pour filling over cooled crust and bake for 50-60 minutes until center is set.",
                "Cool completely, then refrigerate for at least 4 hours or overnight.",
                "Top with fresh berries before serving."
            ],
            reviews: [
                {
                    name: "Rachel Green",
                    rating: 5,
                    date: "2024-01-23",
                    text: "This cheesecake is absolutely perfect! Creamy, smooth, and delicious."
                },
                {
                    name: "Tom Anderson",
                    rating: 5,
                    date: "2024-01-21",
                    text: "Best cheesecake recipe I've ever tried. The texture is incredible."
                }
            ]
        },
        16: {
            id: 16,
            title: "Potato Chips",
            cuisine: "American",
            type: "Snack",
            description: "Homemade crispy potato chips seasoned with sea salt and herbs.",
            image: "https://images.unsplash.com/photo-1566478989037-eec170784d8b?w=600&h=400&fit=crop",
            tags: ["Potato", "Chips", "Crispy", "Snack"],
            rating: 4.4,
            ingredients: [
                { quantity: "4 large", name: "Potatoes, thinly sliced" },
                { quantity: "2 tbsp", name: "Olive oil" },
                { quantity: "1 tsp", name: "Sea salt" },
                { quantity: "1/2 tsp", name: "Black pepper" },
                { quantity: "1 tsp", name: "Dried herbs (rosemary, thyme)" },
                { quantity: "1/4 tsp", name: "Garlic powder" }
            ],
            instructions: [
                "Preheat oven to 400°F (200°C) and line baking sheets with parchment paper.",
                "Wash and thinly slice potatoes using a mandoline or sharp knife.",
                "Soak potato slices in cold water for 30 minutes to remove excess starch.",
                "Drain and pat dry thoroughly with paper towels.",
                "Toss potato slices with olive oil, salt, pepper, herbs, and garlic powder.",
                "Arrange slices in a single layer on prepared baking sheets.",
                "Bake for 15-20 minutes, flipping halfway through, until golden and crispy.",
                "Cool completely before serving. Store in an airtight container."
            ],
            reviews: [
                {
                    name: "Chris Lee",
                    rating: 4,
                    date: "2024-01-20",
                    text: "Great homemade chips! Much healthier than store-bought ones."
                },
                {
                    name: "Maria Garcia",
                    rating: 5,
                    date: "2024-01-18",
                    text: "These chips are amazing! The herbs add such great flavor."
                }
            ]
        },
        17: {
            id: 17,
            title: "Iced Tea",
            cuisine: "American",
            type: "Beverage",
            description: "Refreshing iced tea with lemon and mint, perfect for hot summer days.",
            image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&h=400&fit=crop",
            tags: ["Tea", "Refreshing", "Lemon", "Mint"],
            rating: 4.3,
            ingredients: [
                { quantity: "8 cups", name: "Water" },
                { quantity: "8", name: "Black tea bags" },
                { quantity: "1/2 cup", name: "Sugar" },
                { quantity: "2", name: "Lemons, sliced" },
                { quantity: "1/4 cup", name: "Fresh mint leaves" },
                { quantity: "Ice cubes", name: "For serving" }
            ],
            instructions: [
                "Bring water to a boil in a large pot.",
                "Remove from heat and add tea bags. Let steep for 5 minutes.",
                "Remove tea bags and stir in sugar until dissolved.",
                "Add lemon slices and mint leaves to the hot tea.",
                "Let cool to room temperature, then refrigerate for at least 2 hours.",
                "Strain out lemon and mint before serving.",
                "Serve over ice with fresh lemon slices and mint sprigs for garnish."
            ],
            reviews: [
                {
                    name: "James Wilson",
                    rating: 4,
                    date: "2024-01-19",
                    text: "Perfect iced tea! Not too sweet and very refreshing."
                },
                {
                    name: "Lisa Thompson",
                    rating: 5,
                    date: "2024-01-17",
                    text: "Love this recipe! The mint and lemon make it so refreshing."
                }
            ]
        },
        18: {
            id: 18,
            title: "Chocolate Brownies",
            cuisine: "American",
            type: "Dessert",
            description: "Fudgy chocolate brownies with walnuts and a rich chocolate glaze.",
            image: "https://images.unsplash.com/photo-1606313564200-be75d5f2e383?w=600&h=400&fit=crop",
            tags: ["Chocolate", "Brownies", "Fudgy", "Walnuts"],
            rating: 4.7,
            ingredients: [
                { quantity: "1/2 cup", name: "Butter, melted" },
                { quantity: "1 cup", name: "Sugar" },
                { quantity: "2", name: "Large eggs" },
                { quantity: "1/3 cup", name: "Cocoa powder" },
                { quantity: "1/2 cup", name: "All-purpose flour" },
                { quantity: "1/4 tsp", name: "Salt" },
                { quantity: "1/4 tsp", name: "Baking powder" },
                { quantity: "1/2 cup", name: "Chocolate chips" },
                { quantity: "1/2 cup", name: "Walnuts, chopped" }
            ],
            instructions: [
                "Preheat oven to 350°F (175°C) and grease an 8x8 inch baking pan.",
                "In a large bowl, mix melted butter and sugar until well combined.",
                "Beat in eggs one at a time, then stir in vanilla extract.",
                "In a separate bowl, whisk together cocoa powder, flour, salt, and baking powder.",
                "Gradually add dry ingredients to wet ingredients, mixing until just combined.",
                "Fold in chocolate chips and walnuts.",
                "Pour batter into prepared pan and bake for 25-30 minutes.",
                "Cool completely before cutting into squares."
            ],
            reviews: [
                {
                    name: "David Brown",
                    rating: 5,
                    date: "2024-01-22",
                    text: "These brownies are perfect! Fudgy and chocolatey with great texture."
                },
                {
                    name: "Amanda White",
                    rating: 4,
                    date: "2024-01-20",
                    text: "Delicious brownies! The walnuts add a nice crunch."
                }
            ]
        },
        19: {
            id: 19,
            title: "Trail Mix",
            cuisine: "American",
            type: "Snack",
            description: "Healthy trail mix with nuts, dried fruits, and dark chocolate pieces.",
            image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=600&h=400&fit=crop",
            tags: ["Nuts", "Healthy", "Trail Mix", "Dried Fruits"],
            rating: 4.5,
            ingredients: [
                { quantity: "1 cup", name: "Almonds" },
                { quantity: "1 cup", name: "Cashews" },
                { quantity: "1/2 cup", name: "Pumpkin seeds" },
                { quantity: "1/2 cup", name: "Dried cranberries" },
                { quantity: "1/2 cup", name: "Dried apricots, chopped" },
                { quantity: "1/2 cup", name: "Dark chocolate chips" },
                { quantity: "1/4 cup", name: "Coconut flakes" }
            ],
            instructions: [
                "Preheat oven to 350°F (175°C) and line a baking sheet with parchment paper.",
                "Spread almonds, cashews, and pumpkin seeds on the baking sheet.",
                "Toast in the oven for 8-10 minutes, stirring halfway through, until lightly golden.",
                "Let cool completely.",
                "In a large bowl, combine toasted nuts and seeds with dried fruits.",
                "Add chocolate chips and coconut flakes, mixing gently to avoid breaking the chocolate.",
                "Store in an airtight container at room temperature for up to 2 weeks."
            ],
            reviews: [
                {
                    name: "Sarah Johnson",
                    rating: 5,
                    date: "2024-01-21",
                    text: "Perfect healthy snack! Great for hiking and road trips."
                },
                {
                    name: "Mike Davis",
                    rating: 4,
                    date: "2024-01-19",
                    text: "Love this trail mix! The combination of sweet and salty is perfect."
                }
            ]
        },
        20: {
            id: 20,
            title: "Hot Chocolate",
            cuisine: "American",
            type: "Beverage",
            description: "Rich and creamy hot chocolate topped with marshmallows and whipped cream.",
            image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=600&h=400&fit=crop",
            tags: ["Chocolate", "Hot", "Creamy", "Marshmallows"],
            rating: 4.6,
            ingredients: [
                { quantity: "2 cups", name: "Whole milk" },
                { quantity: "1/4 cup", name: "Heavy cream" },
                { quantity: "3 tbsp", name: "Cocoa powder" },
                { quantity: "3 tbsp", name: "Sugar" },
                { quantity: "1/4 tsp", name: "Salt" },
                { quantity: "1/2 tsp", name: "Vanilla extract" },
                { quantity: "Marshmallows", name: "For topping" },
                { quantity: "Whipped cream", name: "For topping" }
            ],
            instructions: [
                "In a medium saucepan, heat milk and cream over medium heat until steaming.",
                "In a small bowl, whisk together cocoa powder, sugar, and salt.",
                "Gradually whisk the cocoa mixture into the hot milk until smooth.",
                "Continue heating and stirring until the hot chocolate is hot and well combined.",
                "Remove from heat and stir in vanilla extract.",
                "Pour into mugs and top with marshmallows and whipped cream.",
                "Serve immediately while hot."
            ],
            reviews: [
                {
                    name: "Emily Chen",
                    rating: 5,
                    date: "2024-01-20",
                    text: "This hot chocolate is amazing! So rich and creamy, perfect for cold days."
                },
                {
                    name: "Robert Wilson",
                    rating: 4,
                    date: "2024-01-18",
                    text: "Great recipe! Much better than store-bought hot chocolate mix."
                }
            ]
        },
        21: {
            id: 21,
            title: "Apple Crumble",
            cuisine: "American",
            type: "Dessert",
            description: "Warm apple crumble with cinnamon, oats, and a golden brown topping.",
            image: "https://images.unsplash.com/photo-1604335399105-a0c585fd81a2?w=600&h=400&fit=crop",
            tags: ["Apple", "Crumble", "Cinnamon", "Warm"],
            rating: 4.8,
            ingredients: [
                { quantity: "6 cups", name: "Apples, peeled and sliced" },
                { quantity: "1/2 cup", name: "Sugar" },
                { quantity: "1 tsp", name: "Cinnamon" },
                { quantity: "1/4 tsp", name: "Nutmeg" },
                { quantity: "1 cup", name: "All-purpose flour" },
                { quantity: "1 cup", name: "Oats" },
                { quantity: "1/2 cup", name: "Brown sugar" },
                { quantity: "1/2 cup", name: "Butter, cold and cubed" },
                { quantity: "1/4 tsp", name: "Salt" }
            ],
            instructions: [
                "Preheat oven to 375°F (190°C) and grease a 9x13 inch baking dish.",
                "In a large bowl, toss apples with sugar, cinnamon, and nutmeg.",
                "Spread apple mixture evenly in the prepared baking dish.",
                "In a separate bowl, combine flour, oats, brown sugar, and salt.",
                "Cut in cold butter until mixture resembles coarse crumbs.",
                "Sprinkle crumble mixture evenly over the apples.",
                "Bake for 35-40 minutes until topping is golden brown and apples are tender.",
                "Let cool for 10 minutes before serving warm."
            ],
            reviews: [
                {
                    name: "Jessica Lee",
                    rating: 5,
                    date: "2024-01-23",
                    text: "This apple crumble is heavenly! Perfect balance of sweet and tart."
                },
                {
                    name: "Daniel Kim",
                    rating: 4,
                    date: "2024-01-21",
                    text: "Great dessert! The oats add a nice texture to the topping."
                }
            ]
        },
        22: {
            id: 22,
            title: "Popcorn",
            cuisine: "American",
            type: "Snack",
            description: "Classic buttered popcorn, perfect for movie nights and casual snacking.",
            image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop",
            tags: ["Popcorn", "Butter", "Movie", "Snack"],
            rating: 4.2,
            ingredients: [
                { quantity: "1/2 cup", name: "Popcorn kernels" },
                { quantity: "2 tbsp", name: "Vegetable oil" },
                { quantity: "3 tbsp", name: "Butter, melted" },
                { quantity: "1/2 tsp", name: "Salt" },
                { quantity: "1/4 tsp", name: "Garlic powder (optional)" }
            ],
            instructions: [
                "Heat oil in a large pot over medium-high heat.",
                "Add 3-4 popcorn kernels to test the temperature.",
                "When test kernels pop, add remaining kernels and cover with lid.",
                "Shake the pot gently as kernels begin to pop.",
                "When popping slows to 2-3 seconds between pops, remove from heat.",
                "Pour popcorn into a large bowl and drizzle with melted butter.",
                "Sprinkle with salt and garlic powder, tossing to coat evenly.",
                "Serve immediately while warm and crispy."
            ],
            reviews: [
                {
                    name: "Kevin Smith",
                    rating: 4,
                    date: "2024-01-19",
                    text: "Perfect movie night snack! Much better than microwave popcorn."
                },
                {
                    name: "Amy Johnson",
                    rating: 4,
                    date: "2024-01-17",
                    text: "Great homemade popcorn! The garlic powder adds nice flavor."
                }
            ]
        },
        23: {
            id: 23,
            title: "Lemonade",
            cuisine: "American",
            type: "Beverage",
            description: "Fresh squeezed lemonade with a perfect balance of sweet and tart flavors.",
            image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=600&h=400&fit=crop",
            tags: ["Lemon", "Refreshing", "Sweet", "Citrus"],
            rating: 4.4,
            ingredients: [
                { quantity: "1 cup", name: "Fresh lemon juice (about 6-8 lemons)" },
                { quantity: "1 cup", name: "Sugar" },
                { quantity: "6 cups", name: "Cold water" },
                { quantity: "1", name: "Lemon, sliced for garnish" },
                { quantity: "Ice cubes", name: "For serving" }
            ],
            instructions: [
                "In a small saucepan, combine sugar and 1 cup water.",
                "Heat over medium heat, stirring until sugar dissolves completely.",
                "Remove from heat and let cool to room temperature.",
                "In a large pitcher, combine lemon juice, sugar syrup, and remaining water.",
                "Stir well and refrigerate for at least 1 hour to chill.",
                "Serve over ice with lemon slices for garnish.",
                "Adjust sweetness by adding more sugar syrup if needed."
            ],
            reviews: [
                {
                    name: "Sophie Brown",
                    rating: 5,
                    date: "2024-01-20",
                    text: "Perfect lemonade! Not too sweet, not too tart. Just right!"
                },
                {
                    name: "Ryan Davis",
                    rating: 4,
                    date: "2024-01-18",
                    text: "Great refreshing drink! Perfect for hot summer days."
                }
            ]
        },
        24: {
            id: 24,
            title: "Ice Cream Sundae",
            cuisine: "American",
            type: "Dessert",
            description: "Classic ice cream sundae with chocolate sauce, whipped cream, and a cherry on top.",
            image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&h=400&fit=crop",
            tags: ["Ice Cream", "Sundae", "Chocolate", "Cherry"],
            rating: 4.9,
            ingredients: [
                { quantity: "2 scoops", name: "Vanilla ice cream" },
                { quantity: "2 tbsp", name: "Chocolate sauce" },
                { quantity: "2 tbsp", name: "Whipped cream" },
                { quantity: "1", name: "Maraschino cherry" },
                { quantity: "1 tbsp", name: "Chopped nuts (optional)" },
                { quantity: "1 tsp", name: "Sprinkles (optional)" }
            ],
            instructions: [
                "Place a scoop of vanilla ice cream in a sundae glass or bowl.",
                "Drizzle with chocolate sauce over the ice cream.",
                "Add the second scoop of ice cream on top.",
                "Drizzle more chocolate sauce over the second scoop.",
                "Top with whipped cream, spreading it evenly.",
                "Place a maraschino cherry on top of the whipped cream.",
                "Sprinkle with chopped nuts and sprinkles if desired.",
                "Serve immediately with a long spoon."
            ],
            reviews: [
                {
                    name: "Emma Wilson",
                    rating: 5,
                    date: "2024-01-22",
                    text: "This sundae is perfect! Classic and delicious, just like at an ice cream parlor."
                },
                {
                    name: "Alex Thompson",
                    rating: 5,
                    date: "2024-01-20",
                    text: "Amazing sundae! The combination of flavors is perfect."
                }
            ]
        }
    };

// Global variables
let currentRecipe = null;
let isShowingInstructions = false;
let isPaymentProcessing = false;

// DOM elements
const recipeImage = document.getElementById('recipeImage');
const recipeTitle = document.getElementById('recipeTitle');
const recipeMeta = document.getElementById('recipeMeta');
const recipeTags = document.getElementById('recipeTags');
const recipeDescription = document.getElementById('recipeDescription');
const ingredientsList = document.getElementById('ingredientsList');
const reviewsContainer = document.getElementById('reviewsContainer');
const instructionsList = document.getElementById('instructionsList');
const ingredientsReviewsSection = document.getElementById('ingredientsReviewsSection');
const instructionsSection = document.getElementById('instructionsSection');
const viewInstructionsBtn = document.getElementById('viewInstructionsBtn');
const leaveReviewBtn = document.getElementById('leaveReviewBtn');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    loadRecipeData();
    setupEventListeners();
});

// Load recipe data from sessionStorage or URL parameter
function loadRecipeData() {
    const storedRecipe = sessionStorage.getItem('selectedRecipe');
    let recipeId = 1; // Default recipe

    if (storedRecipe) {
        const recipe = JSON.parse(storedRecipe);
        recipeId = recipe.id;
    } else {
        // Try to get recipe ID from URL parameter
        const urlParams = new URLSearchParams(window.location.search);
        const idParam = urlParams.get('id');
        if (idParam) {
            recipeId = parseInt(idParam);
        }
    }

    currentRecipe = recipeDetails[recipeId];
    if (!currentRecipe) {
        // Fallback to first recipe if not found
        currentRecipe = recipeDetails[1];
    }

    populateRecipeDetails();
}

// Populate recipe details on the page
function populateRecipeDetails() {
    if (!currentRecipe) return;

    // Set basic recipe information
    recipeImage.src = currentRecipe.image;
    recipeImage.alt = currentRecipe.title;
    recipeTitle.textContent = currentRecipe.title;
    recipeDescription.textContent = currentRecipe.description;

    // Set meta information
    recipeMeta.innerHTML = `
        <span class="cuisine-type">${currentRecipe.cuisine}</span>
        <span class="recipe-type">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
            </svg>
            ${currentRecipe.type}
        </span>
        <span class="rating">★ ${currentRecipe.rating}</span>
    `;

    // Set tags
    recipeTags.innerHTML = currentRecipe.tags.map(tag => 
        `<span class="tag">${tag}</span>`
    ).join('');

    // Populate ingredients
    populateIngredients();

    // Populate reviews
    populateReviews();

    // Populate instructions
    populateInstructions();
}

// Populate ingredients list
function populateIngredients() {
    ingredientsList.innerHTML = '';
    currentRecipe.ingredients.forEach(ingredient => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span class="ingredient-quantity">${ingredient.quantity}</span>
            <span class="ingredient-name">${ingredient.name}</span>
        `;
        ingredientsList.appendChild(li);
    });
}

// Populate reviews
function populateReviews() {
    reviewsContainer.innerHTML = '';
    currentRecipe.reviews.forEach(review => {
        const reviewElement = document.createElement('div');
        reviewElement.className = 'review-item';
        reviewElement.innerHTML = `
            <div class="review-header">
                <span class="reviewer-name">${review.name}</span>
                <span class="review-rating">★ ${review.rating}</span>
            </div>
            <div class="review-date">${formatDate(review.date)}</div>
            <div class="review-text">${review.text}</div>
        `;
        reviewsContainer.appendChild(reviewElement);
    });
}

// Populate instructions
function populateInstructions() {
    instructionsList.innerHTML = '';
    currentRecipe.instructions.forEach(instruction => {
        const li = document.createElement('li');
        li.innerHTML = `<span class="instruction-text">${instruction}</span>`;
        instructionsList.appendChild(li);
    });
}

// Setup event listeners
function setupEventListeners() {
    // View instructions button
    viewInstructionsBtn.addEventListener('click', toggleInstructionsView);
    
    // Leave review button
    leaveReviewBtn.addEventListener('click', handleLeaveReview);
    
    // Order recipe button
    orderRecipeBtn.addEventListener('click', openPaymentModal);
    
    // Modal controls
    modalClose.addEventListener('click', closePaymentModal);
    cancelOrder.addEventListener('click', closePaymentModal);
    confirmOrder.addEventListener('click', handlePayment);
    
    // Close modal on overlay click
    paymentModal.addEventListener('click', function(e) {
        if (e.target === paymentModal) {
            closePaymentModal();
        }
    });
}

// Toggle between ingredients/reviews and instructions view
function toggleInstructionsView() {
    isShowingInstructions = !isShowingInstructions;
    
    if (isShowingInstructions) {
        // Show instructions, hide ingredients/reviews
        ingredientsReviewsSection.classList.add('hidden');
        instructionsSection.classList.remove('hidden');
        viewInstructionsBtn.textContent = 'View Ingredients & Reviews';
        viewInstructionsBtn.style.backgroundColor = '#EF4F5F';
    } else {
        // Show ingredients/reviews, hide instructions
        instructionsSection.classList.add('hidden');
        ingredientsReviewsSection.classList.remove('hidden');
        viewInstructionsBtn.textContent = 'View Instructions';
        viewInstructionsBtn.style.backgroundColor = '#257E4A';
    }
}

// Handle leave review button click
function handleLeaveReview() {
    // In a real application, this would open a review form or modal
    alert('Review functionality would be implemented here. This could open a form or modal for users to submit their reviews.');
}

// Format date for display
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Handle back navigation
function goBack() {
    window.history.back();
}

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        // Close any modals or go back
        goBack();
    }
});

// Add smooth scrolling for better UX
function smoothScrollTo(element) {
    element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Handle focus management for accessibility
function manageFocus() {
    // Ensure focus is properly managed when content switches
    if (isShowingInstructions) {
        instructionsSection.focus();
    } else {
        ingredientsReviewsSection.focus();
    }
}

// Add loading states
function showLoading() {
    document.body.classList.add('loading');
}

function hideLoading() {
    document.body.classList.remove('loading');
}

// Error handling
function handleError(error) {
    console.error('Error loading recipe:', error);
    alert('Sorry, there was an error loading the recipe. Please try again.');
}

// Payment Modal Functions
function openPaymentModal() {
    if (!currentRecipe) return;
    
    // Populate modal with recipe details
    orderRecipeImage.src = currentRecipe.image;
    orderRecipeImage.alt = currentRecipe.title;
    orderRecipeTitle.textContent = currentRecipe.title;
    orderRecipeCuisine.textContent = `${currentRecipe.cuisine} • ${currentRecipe.type}`;
    
    // Show modal
    paymentModal.classList.add('show');
    document.body.style.overflow = 'hidden';
    
    // Focus on first input
    setTimeout(() => {
        document.getElementById('cardName').focus();
    }, 100);
}

function closePaymentModal() {
    paymentModal.classList.remove('show');
    document.body.style.overflow = 'auto';
    
    // Reset form
    document.getElementById('cardName').value = '';
    document.getElementById('cardNumber').value = '';
    document.getElementById('expiryDate').value = '';
    document.getElementById('cvv').value = '';
    document.getElementById('email').value = '';
}

async function handlePayment() {
    if (isPaymentProcessing) return;
    
    // Get form data
    const cardName = document.getElementById('cardName').value.trim();
    const cardNumber = document.getElementById('cardNumber').value.trim();
    const expiryDate = document.getElementById('expiryDate').value.trim();
    const cvv = document.getElementById('cvv').value.trim();
    const email = document.getElementById('email').value.trim();
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    
    // Validate form
    if (!cardName || !cardNumber || !expiryDate || !cvv || !email) {
        showPaymentError('Please fill in all required fields');
        return;
    }
    
    if (!validateEmail(email)) {
        showPaymentError('Please enter a valid email address');
        return;
    }
    
    if (!validateCardNumber(cardNumber)) {
        showPaymentError('Please enter a valid card number');
        return;
    }
    
    if (!validateExpiryDate(expiryDate)) {
        showPaymentError('Please enter a valid expiry date (MM/YY)');
        return;
    }
    
    if (!validateCVV(cvv)) {
        showPaymentError('Please enter a valid CVV');
        return;
    }
    
    // Show loading state
    setPaymentLoading(true);
    isPaymentProcessing = true;
    
    try {
        // Simulate payment processing
        await simulatePayment({
            cardName,
            cardNumber,
            expiryDate,
            cvv,
            email,
            paymentMethod,
            amount: 9.99,
            recipe: currentRecipe.title
        });
        
        // Success
        showPaymentSuccess('Payment successful! Recipe ordered successfully.');
        setTimeout(() => {
            closePaymentModal();
        }, 2000);
        
    } catch (error) {
        showPaymentError(error.message);
    } finally {
        setPaymentLoading(false);
        isPaymentProcessing = false;
    }
}

// Validation functions
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validateCardNumber(cardNumber) {
    // Remove spaces and check if it's a valid card number
    const cleanNumber = cardNumber.replace(/\s/g, '');
    return /^\d{13,19}$/.test(cleanNumber);
}

function validateExpiryDate(expiryDate) {
    const regex = /^(0[1-9]|1[0-2])\/([0-9]{2})$/;
    if (!regex.test(expiryDate)) return false;
    
    const [month, year] = expiryDate.split('/');
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear() % 100;
    const currentMonth = currentDate.getMonth() + 1;
    
    const expYear = parseInt(year);
    const expMonth = parseInt(month);
    
    if (expYear < currentYear) return false;
    if (expYear === currentYear && expMonth < currentMonth) return false;
    
    return true;
}

function validateCVV(cvv) {
    return /^\d{3,4}$/.test(cvv);
}

// Payment simulation with email functionality
async function simulatePayment(paymentData) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate random success/failure
            const success = Math.random() > 0.1; // 90% success rate
            
            if (success) {
                const transactionId = 'TXN' + Math.random().toString(36).substr(2, 9).toUpperCase();
                
                // Send confirmation email
                sendPaymentConfirmationEmail(paymentData, transactionId);
                
                resolve({
                    success: true,
                    transactionId: transactionId,
                    amount: paymentData.amount
                });
            } else {
                reject(new Error('Payment failed. Please try again or use a different card.'));
            }
        }, 2000);
    });
}

// Email functionality
function sendPaymentConfirmationEmail(paymentData, transactionId) {
    const emailContent = generatePaymentEmail(paymentData, transactionId);
    
    // Simulate email sending
    console.log('📧 Sending payment confirmation email...');
    console.log('To:', paymentData.email);
    console.log('Subject: Payment Confirmation - Tasty Recipes');
    console.log('Content:', emailContent);
    
    // In a real application, this would use an email service like SendGrid, Mailgun, etc.
    // For demo purposes, we'll show the email content in the console
    showEmailSentMessage(paymentData.email, emailContent);
}

function generatePaymentEmail(paymentData, transactionId) {
    const currentDate = new Date().toLocaleDateString();
    const currentTime = new Date().toLocaleTimeString();
    
    return `
Dear ${paymentData.cardName},

Thank you for your order with Tasty Recipes!

📋 ORDER DETAILS:
Recipe: ${paymentData.recipe}
Amount: $${paymentData.amount}
Transaction ID: ${transactionId}
Date: ${currentDate} at ${currentTime}
Payment Method: ${paymentData.paymentMethod}

✅ Your payment has been processed successfully.

📧 You will receive the recipe details and cooking instructions in a separate email within the next 5 minutes.

🔗 You can also access your purchased recipe anytime by logging into your Tasty Recipes account.

If you have any questions about your order, please contact our support team at support@tastyrecipes.com

Thank you for choosing Tasty Recipes!

Best regards,
The Tasty Recipes Team
    `.trim();
}

function showEmailSentMessage(email, emailContent) {
    // Create a modal to show the email was sent
    const emailModal = document.createElement('div');
    emailModal.className = 'email-modal-overlay';
    emailModal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 2000;
        padding: 2rem;
    `;
    
    emailModal.innerHTML = `
        <div class="email-modal-content" style="
            background: white;
            border-radius: 12px;
            padding: 2rem;
            max-width: 600px;
            width: 100%;
            max-height: 80vh;
            overflow-y: auto;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        ">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                <h3 style="margin: 0; color: #257E4A;">📧 Email Sent Successfully!</h3>
                <button onclick="this.closest('.email-modal-overlay').remove()" style="
                    background: none;
                    border: none;
                    font-size: 1.5rem;
                    cursor: pointer;
                    color: #666;
                ">&times;</button>
            </div>
            
            <div style="margin-bottom: 1rem;">
                <p><strong>To:</strong> ${email}</p>
                <p><strong>Subject:</strong> Payment Confirmation - Tasty Recipes</p>
            </div>
            
            <div style="
                background: #f8f9fa;
                border: 1px solid #e9ecef;
                border-radius: 8px;
                padding: 1rem;
                font-family: monospace;
                font-size: 0.9rem;
                white-space: pre-wrap;
                max-height: 300px;
                overflow-y: auto;
            ">${emailContent}</div>
            
            <div style="margin-top: 1.5rem; text-align: center;">
                <button onclick="this.closest('.email-modal-overlay').remove()" style="
                    background: #257E4A;
                    color: white;
                    border: none;
                    padding: 0.8rem 2rem;
                    border-radius: 8px;
                    cursor: pointer;
                    font-weight: 600;
                ">Close</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(emailModal);
    
    // Auto-close after 10 seconds
    setTimeout(() => {
        if (emailModal.parentNode) {
            emailModal.remove();
        }
    }, 10000);
}

// UI functions
function setPaymentLoading(isLoading) {
    const btnText = confirmOrder.querySelector('.btn-text');
    const btnLoader = confirmOrder.querySelector('.btn-loader');
    
    if (isLoading) {
        confirmOrder.disabled = true;
        btnLoader.classList.remove('hidden');
    } else {
        confirmOrder.disabled = false;
        btnLoader.classList.add('hidden');
    }
}

function showPaymentSuccess(message) {
    const successDiv = document.createElement('div');
    successDiv.className = 'payment-success';
    successDiv.textContent = message;
    successDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #257E4A;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        z-index: 1001;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(successDiv);
    
    setTimeout(() => {
        successDiv.remove();
    }, 3000);
}

function showPaymentError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'payment-error';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #EF4F5F;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        z-index: 1001;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(errorDiv);
    
    setTimeout(() => {
        errorDiv.remove();
    }, 3000);
}

// Add CSS animation for payment messages
const paymentStyle = document.createElement('style');
paymentStyle.textContent = `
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
document.head.appendChild(paymentStyle); 