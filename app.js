const recipes = [
    {
        name: "Pancakes",
        ingredients: "Flour, Milk, Eggs",
        instructions: "Mix ingredients and cook on a pan."
    },
    {
        name: "Veg Biryani",
        ingredients: "Rice, Vegetables, Spices",
        instructions: "Cook rice and mix with vegetables."
    },
    {
        name: "Fried Rice",
        ingredients: "Rice, Soy sauce, Vegetables",
        instructions: "Stir fry rice with vegetables."
    }
];

const recipeContainer = document.getElementById("recipeContainer");

function displayRecipes() {
    recipes.forEach(recipe => {
        const card = document.createElement("div");
        card.classList.add("recipe-card");

        card.innerHTML = `
            <h3>${recipe.name}</h3>
            <p><strong>Ingredients:</strong> ${recipe.ingredients}</p>
            <p><strong>Instructions:</strong> ${recipe.instructions}</p>
        `;

        recipeContainer.appendChild(card);
    });
}

displayRecipes();