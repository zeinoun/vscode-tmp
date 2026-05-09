// Sample recipes
const sampleRecipes = [
    {
        name: "Chocolate Chip Cookies",
        description: "Classic cookies with chocolate chips\n\nIngredients:\n- 2 cups flour\n- 1 cup butter\n- 2 eggs\n- 2 cups chocolate chips\n- 1 cup sugar\n- 1 tsp vanilla extract\n\nInstructions:\n1. Cream butter and sugar\n2. Beat in eggs and vanilla\n3. Mix in flour\n4. Fold in chocolate chips\n5. Bake at 375°F for 10-12 minutes",
        favorite: true
    },
    {
        name: "Spaghetti Carbonara",
        description: "Creamy Italian pasta dish\n\nIngredients:\n- 1 lb spaghetti\n- 6 oz pancetta\n- 4 egg yolks\n- 1 cup Parmesan cheese\n- Black pepper\n- Salt\n\nInstructions:\n1. Cook pasta in salted boiling water\n2. Fry pancetta until crispy\n3. Whisk eggs with cheese and pepper\n4. Combine hot pasta with pancetta\n5. Toss with egg mixture off heat",
        favorite: false
    },
    {
        name: "Greek Salad",
        description: "Fresh and healthy Mediterranean salad\n\nIngredients:\n- 4 tomatoes, chopped\n- 1 cucumber, sliced\n- 1 red onion, sliced\n- 1 cup feta cheese\n- 1/2 cup olives\n- 3 tbsp olive oil\n- 1 tbsp lemon juice\n\nInstructions:\n1. Chop all vegetables\n2. Combine in a large bowl\n3. Top with feta and olives\n4. Drizzle with olive oil and lemon juice\n5. Season with salt and pepper to taste",
        favorite: true
    },
    {
        name: "Chicken Stir-fry",
        description: "Quick and delicious Asian-inspired dish\n\nIngredients:\n- 1.5 lbs chicken breast\n- 2 cups mixed vegetables\n- 3 tbsp soy sauce\n- 2 cloves garlic, minced\n- 1 tbsp ginger\n- 2 tbsp sesame oil\n\nInstructions:\n1. Cut chicken into bite-sized pieces\n2. Heat oil in a wok\n3. Cook chicken until done\n4. Add vegetables and garlic\n5. Pour soy sauce and cook 3-4 minutes\n6. Serve over rice",
        favorite: false
    }
];

// Recipe manager class
class RecipeManager {
    constructor() {
        this.recipes = this.loadRecipes();
        this.render();
    }

    loadRecipes() {
        const stored = localStorage.getItem('recipes');
        return stored ? JSON.parse(stored) : sampleRecipes;
    }

    saveRecipes() {
        localStorage.setItem('recipes', JSON.stringify(this.recipes));
    }

    addRecipe(name, description) {
        this.recipes.push({ name, description, favorite: false });
        this.saveRecipes();
        this.render();
        console.log(`Added recipe: ${name}`);
    }

    deleteRecipe(index) {
        this.recipes.splice(index, 1);
        this.saveRecipes();
        this.render();
    }

    toggleFavorite(index) {
        this.recipes[index].favorite = !this.recipes[index].favorite;
        this.saveRecipes();
        this.render();
    }

    render() {
        const recipesList = document.getElementById('recipesList');
        const recipeCount = document.getElementById('recipeCount');
        const favoritesInfo = document.getElementById('favoritesInfo');

        recipeCount.textContent = this.recipes.length;

        // Sort recipes: favorites first
        const sortedRecipes = [...this.recipes].sort((a, b) => {
            if (a.favorite === b.favorite) return 0;
            return a.favorite ? -1 : 1;
        });

        const favoriteCount = this.recipes.filter(r => r.favorite).length;
        if (favoriteCount > 0) {
            favoritesInfo.textContent = `⭐ ${favoriteCount} favorite${favoriteCount !== 1 ? 's' : ''}`;
            favoritesInfo.style.display = 'block';
        } else {
            favoritesInfo.style.display = 'none';
        }

        if (this.recipes.length === 0) {
            recipesList.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">📝</div>
                    <p>No recipes yet. Add your first recipe above!</p>
                </div>
            `;
            return;
        }

        recipesList.innerHTML = sortedRecipes
            .map((recipe, sortedIndex) => {
                const originalIndex = this.recipes.indexOf(recipe);
                return `
                <div class="recipe-card${recipe.favorite ? ' favorite' : ''}">
                    <div class="recipe-name">${this.escapeHtml(recipe.name)}</div>
                    <div class="recipe-description">${this.escapeHtml(recipe.description)}</div>
                    <div class="recipe-actions">
                        <button class="btn btn-favorite${recipe.favorite ? ' active' : ''}" data-index="${originalIndex}" title="Add to favorites">★</button>
                        <div class="recipe-actions-right">
                            <button class="btn btn-delete" data-index="${originalIndex}">Delete</button>
                        </div>
                    </div>
                </div>
            `;
            })
            .join('');

        // Attach event listeners
        document.querySelectorAll('.btn-favorite').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.target.dataset.index);
                this.toggleFavorite(index);
            });
        });

        document.querySelectorAll('.btn-delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.target.dataset.index);
                this.deleteRecipe(index);
            });
        });
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize app
let recipeManager;

document.addEventListener('DOMContentLoaded', () => {
    recipeManager = new RecipeManager();

    // Handle form submission
    const recipeForm = document.getElementById('recipeForm');
    recipeForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('recipeName').value.trim();
        const description = document.getElementById('recipeDescription').value.trim();

        if (name && description) {
            recipeManager.addRecipe(name, description);
            recipeForm.reset();
        }
    });
});
