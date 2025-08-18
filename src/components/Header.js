import React from 'react';
import { Camera, ChefHat, Home, Crown, Settings, User, LogOut } from 'lucide-react';

const Header = ({ currentView, onNewPhoto, onShowPricing, onShowSubscription, user, onLogout }) => {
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
      case 'pricing':
        return 'Pricing Plans';
      case 'subscription':
        return 'Subscription Management';
      case 'auth':
        return 'Sign In / Sign Up';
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
      case 'pricing':
        return <Crown className="w-6 h-6" />;
      case 'subscription':
        return <Settings className="w-6 h-6" />;
      case 'auth':
        return <User className="w-6 h-6" />;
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
            {user && currentView !== 'camera' && currentView !== 'pricing' && currentView !== 'subscription' && (
              <button
                onClick={onNewPhoto}
                className="flex items-center space-x-2 bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-lg transition-colors duration-200"
              >
                <Camera className="w-4 h-4" />
                <span>New Photo</span>
              </button>
            )}
            
            {user && currentView !== 'pricing' && (
              <button
                onClick={onShowPricing}
                className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors duration-200"
              >
                <Crown className="w-5 h-5" />
                <span className="hidden sm:inline">Pricing</span>
              </button>
            )}
            
            {user && currentView !== 'subscription' && (
              <button
                onClick={onShowSubscription}
                className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors duration-200"
              >
                <Settings className="w-5 h-5" />
                <span className="hidden sm:inline">Account</span>
              </button>
            )}
            
            {user && (
              <button
                onClick={onNewPhoto}
                className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors duration-200"
              >
                <Home className="w-5 h-5" />
                <span className="hidden sm:inline">Home</span>
              </button>
            )}

            {user && (
              <div className="flex items-center space-x-3 border-l border-gray-200 pl-4">
                <div className="flex items-center space-x-2">
                  <div className="bg-primary-100 p-1.5 rounded-full">
                    <User className="w-4 h-4 text-primary-600" />
                  </div>
                  <span className="text-sm font-medium text-gray-700 hidden sm:inline">
                    {user.name}
                  </span>
                </div>
                <button
                  onClick={onLogout}
                  className="flex items-center space-x-1 text-gray-500 hover:text-red-600 transition-colors duration-200"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline text-sm">Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
