import React from 'react';
import { Camera, ChefHat, Home } from 'lucide-react';

const Header = ({ currentView, onNewPhoto }) => {
  const getViewTitle = () => {
    switch (currentView) {
      case 'camera':
        return 'Capture Ingredients';
      case 'recipes':
        return 'Generated Recipes';
      case 'detail':
        return 'Recipe Details';
      case 'cook':
        return 'Live Cooking';
      default:
        return 'Smart Cooking App';
    }
  };

  const getViewIcon = () => {
    switch (currentView) {
      case 'camera':
        return <Camera className="w-6 h-6" />;
      case 'recipes':
        return <ChefHat className="w-6 h-6" />;
      case 'detail':
        return <ChefHat className="w-6 h-6" />;
      case 'cook':
        return <ChefHat className="w-6 h-6" />;
      default:
        return <ChefHat className="w-6 h-6" />;
    }
  };

  return (
    <header className="bg-white shadow-lg border-b border-gray-100">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-primary-500 p-2 rounded-lg">
              {getViewIcon()}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Smart Cooking</h1>
              <p className="text-sm text-gray-600">{getViewTitle()}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {currentView !== 'camera' && (
              <button
                onClick={onNewPhoto}
                className="flex items-center space-x-2 bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-lg transition-colors duration-200"
              >
                <Camera className="w-4 h-4" />
                <span>New Photo</span>
              </button>
            )}
            
            <button
              onClick={onNewPhoto}
              className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors duration-200"
            >
              <Home className="w-5 h-5" />
              <span className="hidden sm:inline">Home</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
