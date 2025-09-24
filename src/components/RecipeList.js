import React, { useState } from "react";
import IngredientInput from "./IngredientInput";
import RecipeCard from "./RecipeCard";

function RecipeList() {
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const fetchRecipes = async (ingredient) => {
    try {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`);
      const data = await res.json();
      setRecipes(data.meals || []);
      setSelectedRecipe(null);
    } catch (err) {
      console.error(err);
      setRecipes([]);
    }
  };

  const viewRecipeDetails = async (idMeal) => {
    try {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${idMeal}`);
      const data = await res.json();
      setSelectedRecipe(data.meals[0]);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <IngredientInput onSearch={fetchRecipes} />
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
        {recipes.map((recipe) => (
          <RecipeCard
            key={recipe.idMeal}
            id={recipe.idMeal}
            title={recipe.strMeal}
            image={recipe.strMealThumb}
            onClick={viewRecipeDetails}
          />
        ))}
      </div>

      {selectedRecipe && (
        <div style={{ margin: "2rem", padding: "1rem", border: "1px solid #ccc", borderRadius: "8px" }}>
          <h2>{selectedRecipe.strMeal}</h2>
          <img src={selectedRecipe.strMealThumb} alt={selectedRecipe.strMeal} style={{ width: "300px" }} />
          <h3>Category: {selectedRecipe.strCategory}</h3>
          <h3>Instructions:</h3>
          <p>{selectedRecipe.strInstructions}</p>
        </div>
      )}
    </div>
  );
}

export default RecipeList;
