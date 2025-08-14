import React from 'react';
import { Clock, Users, ChefHat, ArrowLeft, Play, Timer, Utensils } from 'lucide-react';

const RecipeDetail = ({ recipe, onCookNow, onBack, loading }) => {
  if (loading) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Loading Recipe Details...</h2>
          <p className="text-gray-600">Preparing your detailed cooking guide...</p>
        </div>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="card p-6 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Recipe Not Found</h2>
          <p className="text-gray-600 mb-6">The recipe details couldn't be loaded. Please try again.</p>
          <button
            onClick={onBack}
            className="btn-primary"
          >
            <ArrowLeft className="w-5 h-5 inline mr-2" />
            Back to Recipes
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center mb-6">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors duration-200 mr-4"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Recipes</span>
        </button>
      </div>

      <div className="card overflow-hidden">
        {/* Recipe Header */}
        <div className="bg-gradient-to-r from-primary-500 to-secondary-500 p-8 text-white">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h1 className="text-4xl font-bold mb-2">{recipe.title}</h1>
              <p className="text-xl opacity-90 mb-4">{recipe.description}</p>
              
              <div className="flex items-center space-x-6 text-sm">
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5" />
                  <span>{recipe.cookTime} minutes</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-5 h-5" />
                  <span>{recipe.servingSize} servings</span>
                </div>
                <div className="flex items-center space-x-2">
                  <ChefHat className="w-5 h-5" />
                  <span>{recipe.difficulty || 'Medium'}</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white/20 p-4 rounded-lg">
              <Utensils className="w-12 h-12" />
            </div>
          </div>
        </div>

        <div className="p-8">
          {/* Ingredients Section */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <Utensils className="w-6 h-6 mr-2 text-primary-500" />
              Ingredients
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recipe.ingredients?.map((ingredient, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                  <span className="font-medium">{ingredient.item}</span>
                  <span className="text-gray-500 text-sm">{ingredient.amount}</span>
                  {ingredient.notes && (
                    <span className="text-xs text-gray-400 italic">({ingredient.notes})</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Instructions Preview */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Quick Overview</h2>
            <div className="space-y-3">
              {recipe.instructions?.slice(0, 3).map((instruction, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="bg-primary-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-700">{instruction.instruction}</p>
                    <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                      <span className="flex items-center space-x-1">
                        <Timer className="w-4 h-4" />
                        <span>{instruction.time}</span>
                      </span>
                      {instruction.tips && (
                        <span className="text-primary-600 italic">💡 {instruction.tips}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {recipe.instructions?.length > 3 && (
                <div className="text-center py-3">
                  <span className="text-gray-500 text-sm">
                    +{recipe.instructions.length - 3} more steps in live cooking mode
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Cooking Tips */}
          {recipe.tips && recipe.tips.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Pro Tips</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {recipe.tips.map((tip, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
                    <div className="text-blue-500 text-lg">💡</div>
                    <p className="text-blue-800 text-sm">{tip}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Serving Suggestions */}
          {recipe.servingSuggestions && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Serving Suggestions</h2>
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <p className="text-green-800">{recipe.servingSuggestions}</p>
              </div>
            </div>
          )}

          {/* Cook Now Button */}
          <div className="text-center pt-6 border-t border-gray-200">
            <button
              onClick={onCookNow}
              className="btn-primary text-xl py-4 px-8"
            >
              <Play className="w-6 h-6 inline mr-2" />
              Start Cooking Now
            </button>
            <p className="text-gray-500 text-sm mt-2">
              Enter live cooking mode with step-by-step guidance and timers
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;
