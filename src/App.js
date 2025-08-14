import React, { useState } from 'react';
import Header from './components/Header';
import CameraCapture from './components/CameraCapture';
import RecipeGrid from './components/RecipeGrid';
import RecipeDetail from './components/RecipeDetail';
import LiveCookMode from './components/LiveCookMode';
import { generateRecipes, generateDetailedRecipe } from './services/geminiService';

function App() {
  const [currentView, setCurrentView] = useState('camera'); // camera, recipes, detail, cook
  const [capturedImage, setCapturedImage] = useState(null);
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleImageCapture = async (imageData) => {
    setCapturedImage(imageData);
    setLoading(true);
    setError(null);
    
    try {
      const generatedRecipes = await generateRecipes(imageData);
      setRecipes(generatedRecipes);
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

  const renderCurrentView = () => {
    switch (currentView) {
      case 'camera':
        return (
          <CameraCapture 
            onImageCapture={handleImageCapture}
            loading={loading}
            error={error}
          />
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
      default:
        return <CameraCapture onImageCapture={handleImageCapture} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
      <Header currentView={currentView} onNewPhoto={handleNewPhoto} />
      <main className="container mx-auto px-4 py-8">
        {renderCurrentView()}
      </main>
    </div>
  );
}

export default App;
