import React from 'react';
import { Clock, Users, ChefHat, ArrowLeft } from 'lucide-react';

const RecipeGrid = ({ recipes, onRecipeSelect, onNewPhoto, loading }) => {
  if (loading) {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Generating Recipes...</h2>
          <p className="text-gray-600">Our AI chef is analyzing your ingredients and creating delicious recipes!</p>
        </div>
      </div>
    );
  }

  if (!recipes || recipes.length === 0) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="card p-6 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">No Recipes Generated</h2>
          <p className="text-gray-600 mb-6">We couldn't generate recipes from your ingredients. Please try again with a different photo.</p>
          <button
            onClick={onNewPhoto}
            className="btn-primary"
          >
            <ArrowLeft className="w-5 h-5 inline mr-2" />
            Take New Photo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Your Personalized Recipes
        </h2>
        <p className="text-gray-600">
          Based on your ingredients, here are three delicious recipes to try!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {recipes.map((recipe, index) => (
          <RecipeCard
            key={recipe.id || index}
            recipe={recipe}
            onSelect={() => onRecipeSelect(recipe)}
            index={index}
          />
        ))}
      </div>

      <div className="text-center">
        <button
          onClick={onNewPhoto}
          className="btn-secondary"
        >
          <ArrowLeft className="w-5 h-5 inline mr-2" />
          Try Different Ingredients
        </button>
      </div>
    </div>
  );
};

const RecipeCard = ({ recipe, onSelect, index }) => {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case 'easy':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'hard':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getDifficultyText = (difficulty) => {
    return difficulty || 'Medium';
  };

  // Generate a placeholder image based on the recipe description
  const generatePlaceholderImage = (title, description) => {
    const colors = ['bg-gradient-to-br from-orange-400 to-red-500', 'bg-gradient-to-br from-green-400 to-blue-500', 'bg-gradient-to-br from-purple-400 to-pink-500'];
    const color = colors[index % colors.length];
    
    return (
      <div className={`w-full h-48 ${color} rounded-t-lg flex items-center justify-center`}>
        <div className="text-white text-center p-4">
          <ChefHat className="w-16 h-16 mx-auto mb-2 opacity-80" />
          <p className="text-lg font-semibold">{title}</p>
        </div>
      </div>
    );
  };

  return (
    <div 
      className="card overflow-hidden cursor-pointer transform hover:scale-105 transition-all duration-300 hover:shadow-2xl"
      onClick={onSelect}
    >
      {/* Recipe Image */}
      {generatePlaceholderImage(recipe.title, recipe.description)}
      
      {/* Recipe Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-bold text-gray-900 line-clamp-2">
            {recipe.title}
          </h3>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(recipe.difficulty)}`}>
            {getDifficultyText(recipe.difficulty)}
          </span>
        </div>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {recipe.description}
        </p>
        
        {/* Recipe Stats */}
        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>{recipe.cookTime} min</span>
          </div>
          <div className="flex items-center space-x-1">
            <Users className="w-4 h-4" />
            <span>{recipe.servingSize} servings</span>
          </div>
        </div>
        
        {/* Ingredients Preview */}
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-700 mb-2">Key Ingredients:</h4>
          <div className="flex flex-wrap gap-1">
            {recipe.ingredients?.slice(0, 4).map((ingredient, idx) => (
              <span
                key={idx}
                className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
              >
                {ingredient}
              </span>
            ))}
            {recipe.ingredients?.length > 4 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                +{recipe.ingredients.length - 4} more
              </span>
            )}
          </div>
        </div>
        
        {/* View Recipe Button */}
        <button className="w-full bg-primary-500 hover:bg-primary-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200">
          View Recipe
        </button>
      </div>
    </div>
  );
};

export default RecipeGrid;
