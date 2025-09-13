import React from "react";

function RecipeCard({ recipe }) {
  return (
    <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition">
      <h4 className="text-xl font-bold text-gray-800">{recipe.title}</h4>
      <p className="text-gray-600 mt-2">{recipe.description}</p>
    </div>
  );
}

export default RecipeCard;
