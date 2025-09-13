import React, { useState } from "react";
import RecipeCard from "./RecipeCard";

function IngredientInput() {
  const [ingredient, setIngredient] = useState("");
  const [ingredients, setIngredients] = useState([]);
  const [recipes, setRecipes] = useState([]);

  const addIngredient = () => {
    if (ingredient.trim() && !ingredients.includes(ingredient)) {
      setIngredients([...ingredients, ingredient.trim()]);
      setIngredient("");
    }
  };

  const generateRecipes = () => {
    // Dummy recipes for now
    const dummyRecipes = [
      { title: "Tomato Pasta", description: "Simple pasta with tomato sauce" },
      { title: "Chicken Curry", description: "Spicy curry with chicken & rice" },
      { title: "Spinach Omelette", description: "Healthy eggs with spinach" },
    ];
    setRecipes(dummyRecipes);
  };

  return (
    <section className="px-6 py-10 bg-white shadow-inner rounded-2xl m-6">
      <h3 className="text-2xl font-bold text-gray-800 mb-4">
        What ingredients do you have?
      </h3>
      <div className="flex gap-2 mb-4">
        <input
          value={ingredient}
          onChange={(e) => setIngredient(e.target.value)}
          type="text"
          placeholder="e.g. tomato"
          className="flex-grow px-4 py-2 border rounded-lg focus:outline-none"
        />
        <button
          onClick={addIngredient}
          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
        >
          Add
        </button>
      </div>
      <div className="flex flex-wrap gap-2 mb-6">
        {ingredients.map((ing, i) => (
          <span
            key={i}
            className="px-3 py-1 bg-red-100 text-red-700 rounded-full"
          >
            {ing}
          </span>
        ))}
      </div>
      <button
        onClick={generateRecipes}
        className="px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
      >
        Generate Recipes
      </button>

      <div className="grid md:grid-cols-3 gap-6 mt-8">
        {recipes.map((recipe, i) => (
          <RecipeCard key={i} recipe={recipe} />
        ))}
      </div>
    </section>
  );
}

export default IngredientInput;
