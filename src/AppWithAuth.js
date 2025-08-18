import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import CameraCapture from './components/CameraCapture';
import RecipeGrid from './components/RecipeGrid';
import RecipeDetail from './components/RecipeDetail';
import LiveCookMode from './components/LiveCookMode';
import PricingPlans from './components/PricingPlans';
import SubscriptionManager from './components/SubscriptionManager';
import Login from './components/Login';
import Register from './components/Register';
import { useAuth } from './contexts/AuthContext';
import { generateRecipes, generateDetailedRecipe } from './services/geminiService';
import { demoDetailedRecipe } from './data/demoRecipes';
import authService from './services/authService';

function AppWithAuth() {
  const { user, login, register, logout, authLoading, isAuthenticated } = useAuth();
  const [currentView, setCurrentView] = useState('camera');
  const [authView, setAuthView] = useState('login'); // login or register
  const [capturedImage, setCapturedImage] = useState(null);
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPlan, setCurrentPlan] = useState(null);
  const [subscriptionData, setSubscriptionData] = useState(null);

  useEffect(() => {
    if (isAuthenticated) {
      loadCurrentSubscription();
    }
  }, [isAuthenticated]);

  const loadCurrentSubscription = async () => {
    try {
      const result = await authService.getUserSubscription();
      if (result.success) {
        setSubscriptionData(result);
        setCurrentPlan(result.subscription?.planId || null);
      }
    } catch (error) {
      console.error('Error loading subscription:', error);
    }
  };

  const handleImageCapture = async (imageData) => {
    if (!isAuthenticated) {
      setError('Please login to generate recipes.');
      return;
    }

    // Check if user can generate more recipes
    if (subscriptionData && !subscriptionData.canGenerateRecipe) {
      setError('You have reached your daily recipe generation limit. Please upgrade your plan or try again tomorrow.');
      return;
    }

    setCapturedImage(imageData);
    setLoading(true);
    setError(null);
    
    try {
      const generatedRecipes = await generateRecipes(imageData);
      setRecipes(generatedRecipes);
      
      // Track usage
      if (generatedRecipes.length > 0) {
        await authService.trackCookingSession('Recipe Generation');
        loadCurrentSubscription(); // Refresh limits
      }
      
      setCurrentView('recipes');
    } catch (err) {
      setError('Failed to generate recipes. Please try again.');
      console.error('Recipe generation error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRecipeSelect = async (recipe) => {
    setSelectedRecipe(recipe);
    setLoading(true);
    
    try {
      const detailedRecipe = await generateDetailedRecipe(recipe);
      setSelectedRecipe(detailedRecipe);
      
      // Save recipe to user's collection
      if (isAuthenticated) {
        await authService.saveRecipe(detailedRecipe);
      }
      
      setCurrentView('detail');
    } catch (err) {
      setError('Failed to load recipe details. Please try again.');
      console.error('Recipe detail error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCookNow = () => {
    setCurrentView('cook');
  };

  const handleBackToRecipes = () => {
    setCurrentView('recipes');
  };

  const handleNewPhoto = () => {
    setCapturedImage(null);
    setRecipes([]);
    setSelectedRecipe(null);
    setCurrentView('camera');
    setError(null);
  };

  const handleShowPricing = () => {
    setCurrentView('pricing');
  };

  const handleShowSubscription = () => {
    setCurrentView('subscription');
  };

  const handleTestRecipeDetails = () => {
    setSelectedRecipe(demoDetailedRecipe);
    setCurrentView('detail');
  };

  const handlePlanSelect = async (planId) => {
    if (!isAuthenticated) {
      setError('Please login to subscribe to a plan.');
      return;
    }

    try {
      setLoading(true);
      const result = await authService.createSubscription(planId);
      
      if (result.success) {
        alert(`Successfully subscribed to ${planId === 'basic' ? 'Basic' : 'Legend'} plan!`);
        loadCurrentSubscription(); // Refresh subscription data
        setCurrentView('subscription');
      } else {
        setError(result.error || 'Failed to create subscription.');
      }
    } catch (error) {
      console.error('Error selecting plan:', error);
      setError('Failed to create subscription. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleUpgrade = (planId) => {
    handlePlanSelect(planId);
  };

  const handleLogin = async (email, password) => {
    const result = await login(email, password);
    if (result.success) {
      setCurrentView('camera');
    }
    return result;
  };

  const handleRegister = async (name, email, password) => {
    const result = await register(name, email, password);
    if (result.success) {
      setCurrentView('camera');
    }
    return result;
  };

  const handleLogout = () => {
    logout();
    setCurrentView('camera');
    setCapturedImage(null);
    setRecipes([]);
    setSelectedRecipe(null);
    setCurrentPlan(null);
    setSubscriptionData(null);
  };

  // If not authenticated, show login/register
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
        <Header 
          currentView="auth" 
          user={null}
          onLogout={null}
        />
        <main className="container mx-auto px-4 py-8">
          {authView === 'login' ? (
            <Login 
              onLogin={handleLogin}
              onSwitchToRegister={() => setAuthView('register')}
              loading={authLoading}
            />
          ) : (
            <Register 
              onRegister={handleRegister}
              onSwitchToLogin={() => setAuthView('login')}
              loading={authLoading}
            />
          )}
        </main>
      </div>
    );
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'camera':
        return (
          <div>
            <CameraCapture 
              onImageCapture={handleImageCapture}
              loading={loading}
              error={error}
              remainingRecipes={subscriptionData?.remainingRecipes}
              currentPlan={currentPlan}
            />
            {/* Test button for demo purposes */}
            <div className="mt-8 text-center">
              <button
                onClick={handleTestRecipeDetails}
                className="btn-secondary"
              >
                🧪 Test Enhanced Recipe Details
              </button>
            </div>
          </div>
        );
      case 'recipes':
        return (
          <RecipeGrid 
            recipes={recipes}
            onRecipeSelect={handleRecipeSelect}
            onNewPhoto={handleNewPhoto}
            loading={loading}
          />
        );
      case 'detail':
        return (
          <RecipeDetail 
            recipe={selectedRecipe}
            onCookNow={handleCookNow}
            onBack={handleBackToRecipes}
            loading={loading}
          />
        );
      case 'cook':
        return (
          <LiveCookMode 
            recipe={selectedRecipe}
            onBack={() => setCurrentView('detail')}
          />
        );
      case 'pricing':
        return (
          <PricingPlans 
            onSelectPlan={handlePlanSelect}
            currentPlan={currentPlan}
            onUpgrade={handleUpgrade}
            loading={loading}
          />
        );
      case 'subscription':
        return (
          <SubscriptionManager 
            onUpgrade={handleUpgrade}
            onBack={() => setCurrentView('camera')}
            subscriptionData={subscriptionData}
            loading={loading}
          />
        );
      default:
        return (
          <CameraCapture 
            onImageCapture={handleImageCapture}
            loading={loading}
            error={error}
            remainingRecipes={subscriptionData?.remainingRecipes}
            currentPlan={currentPlan}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
      <Header 
        currentView={currentView} 
        onNewPhoto={handleNewPhoto}
        onShowPricing={handleShowPricing}
        onShowSubscription={handleShowSubscription}
        user={user}
        onLogout={handleLogout}
      />
      <main className="container mx-auto px-4 py-8">
        {renderCurrentView()}
      </main>
    </div>
  );
}

export default AppWithAuth;
