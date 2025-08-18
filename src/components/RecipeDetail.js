import React from 'react';
import { Clock, Users, ChefHat, ArrowLeft, Play, Timer, Utensils, Info, Star } from 'lucide-react';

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

          {/* Simple Instructions Preview */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <Info className="w-6 h-6 mr-2 text-primary-500" />
              Cooking Instructions
            </h2>
            <div className="space-y-6">
              {recipe.instructions?.slice(0, 5).map((instruction, index) => (
                <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                  <div className="flex items-start space-x-4">
                    <div className="bg-primary-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold flex-shrink-0">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {instruction.instruction}
                      </h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Timer className="w-4 h-4 text-primary-500" />
                          <span className="font-medium">Time:</span>
                          <span>{instruction.time}</span>
                        </div>
                        
                        {instruction.step && (
                          <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <ChefHat className="w-4 h-4 text-primary-500" />
                            <span className="font-medium">Step:</span>
                            <span>{instruction.step}</span>
                          </div>
                        )}
                      </div>
                      
                      {instruction.tips && (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                          <div className="flex items-start space-x-2">
                            <div className="text-blue-500 text-lg">💡</div>
                            <div>
                              <p className="text-blue-800 text-sm font-medium mb-1">Pro Tip:</p>
                              <p className="text-blue-700 text-sm">{instruction.tips}</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              
              {recipe.instructions?.length > 5 && (
                <div className="text-center py-6 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                  <div className="flex items-center justify-center space-x-2 text-gray-500">
                    <Star className="w-5 h-5" />
                    <span className="text-lg font-medium">
                      +{recipe.instructions.length - 5} more detailed steps in live cooking mode
                    </span>
                    <Star className="w-5 h-5" />
                  </div>
                  <p className="text-sm text-gray-400 mt-2">
                    Get step-by-step guidance with timers and interactive features
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Cooking Tips */}
          {recipe.tips && recipe.tips.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Star className="w-6 h-6 mr-2 text-primary-500" />
                Pro Tips & Techniques
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {recipe.tips.map((tip, index) => (
                  <div key={index} className="flex items-start space-x-3 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                    <div className="text-blue-500 text-lg font-bold">💡</div>
                    <div>
                      <p className="text-blue-900 font-medium mb-1">Tip {index + 1}</p>
                      <p className="text-blue-800 text-sm leading-relaxed">{tip}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Serving Suggestions */}
          {recipe.servingSuggestions && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <ChefHat className="w-6 h-6 mr-2 text-primary-500" />
                Serving & Presentation
              </h2>
              <div className="p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                <div className="flex items-start space-x-3">
                  <div className="text-green-500 text-2xl">🍽️</div>
                  <div>
                    <p className="text-green-900 font-medium mb-2">How to Serve:</p>
                    <p className="text-green-800 leading-relaxed">{recipe.servingSuggestions}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Cook Now Button */}
          <div className="text-center pt-8 border-t border-gray-200">
            <div className="bg-gradient-to-r from-primary-50 to-secondary-50 p-6 rounded-lg border border-primary-200">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Ready to Start Cooking?</h3>
              <p className="text-gray-600 mb-4">
                Enter live cooking mode for step-by-step guidance with timers, tips, and interactive features
              </p>
              <button
                onClick={onCookNow}
                className="btn-primary text-xl py-4 px-8 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Play className="w-6 h-6 inline mr-2" />
                Start Cooking Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;
