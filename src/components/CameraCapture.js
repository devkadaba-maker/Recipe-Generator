import React, { useState, useRef, useCallback, useEffect } from 'react';
import Webcam from 'react-webcam';
import { Camera, RotateCcw, Upload, AlertCircle, Crown, Zap } from 'lucide-react';
import stripeService from '../services/stripeService';

const CameraCapture = ({ onImageCapture, loading, error }) => {
  const [capturedImage, setCapturedImage] = useState(null);
  const [facingMode, setFacingMode] = useState('environment'); // environment for back camera
  const [remainingRecipes, setRemainingRecipes] = useState(0);
  const [currentPlan, setCurrentPlan] = useState(null);
  const webcamRef = useRef(null);

  useEffect(() => {
    loadUsageInfo();
  }, []);

  const loadUsageInfo = async () => {
    try {
      const [remaining, subscription] = await Promise.all([
        stripeService.getRemainingRecipesToday(),
        stripeService.getCurrentSubscription()
      ]);
      setRemainingRecipes(remaining);
      setCurrentPlan(subscription?.planId || null);
    } catch (error) {
      console.error('Error loading usage info:', error);
    }
  };

  const videoConstraints = {
    width: 1280,
    height: 720,
    facingMode: facingMode
  };

  const capture = useCallback(() => {
    if (webcamRef.current) {
      const imageSrc = webcamRef.current.getScreenshot();
      setCapturedImage(imageSrc);
    }
  }, [webcamRef]);

  
  const retake = () => {
    setCapturedImage(null);
  };

  const confirmImage = () => {
    if (capturedImage) {
      onImageCapture(capturedImage);
    }
  };

  const switchCamera = () => {
    setFacingMode(prev => prev === 'environment' ? 'user' : 'environment');
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setCapturedImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const getPlanIcon = () => {
    if (currentPlan === 'legend') {
      return <Crown className="w-5 h-5 text-yellow-500" />;
    } else if (currentPlan === 'basic') {
      return <Zap className="w-5 h-5 text-blue-500" />;
    }
    return null;
  };

  const getPlanName = () => {
    if (currentPlan === 'legend') return 'Legend Plan';
    if (currentPlan === 'basic') return 'Basic Plan';
    return 'Free Plan';
  };

  if (capturedImage) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="card p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
            Review Your Photo
          </h2>
          
          <div className="relative mb-6">
            <img
              src={capturedImage}
              alt="Captured ingredients"
              className="w-full h-64 object-cover rounded-lg shadow-md"
            />
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={retake}
              className="flex-1 flex items-center justify-center space-x-2 bg-gray-500 hover:bg-gray-600 text-white py-3 px-6 rounded-lg transition-colors duration-200"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Retake Photo</span>
            </button>
            
            <button
              onClick={confirmImage}
              disabled={loading}
              className="flex-1 flex items-center justify-center space-x-2 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Generating Recipes...</span>
                </>
              ) : (
                <>
                  <Camera className="w-5 h-5" />
                  <span>Generate Recipes</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="card p-6">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Capture Your Ingredients
          </h2>
          <p className="text-gray-600">
            Take a photo of your ingredients and we'll generate delicious recipes for you!
          </p>
        </div>

        {/* Usage Status */}
        <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              {getPlanIcon()}
              <span className="font-semibold text-blue-900">{getPlanName()}</span>
            </div>
            <span className="text-sm text-blue-600 font-medium">
              {remainingRecipes === 'Unlimited' ? '∞' : `${remainingRecipes} remaining`}
            </span>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <span className="text-blue-700">
              {remainingRecipes === 'Unlimited' 
                ? 'Unlimited recipe generation'
                : `You can generate ${remainingRecipes} more recipe${remainingRecipes !== 1 ? 's' : ''} today`
              }
            </span>
            {remainingRecipes === 0 && (
              <span className="text-red-600 font-medium">
                Daily limit reached
              </span>
            )}
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-center space-x-2 text-red-700">
              <AlertCircle className="w-5 h-5" />
              <span>{error}</span>
            </div>
          </div>
        )}

        <div className="relative mb-6">
          <div className="relative bg-gray-100 rounded-lg overflow-hidden">
            <Webcam
              audio={false}
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              videoConstraints={videoConstraints}
              className="w-full h-64 object-cover"
            />
            
            {/* Camera overlay */}
            <div className="absolute inset-0 border-4 border-primary-500 border-dashed opacity-50 pointer-events-none"></div>
            
            {/* Camera controls */}
            <div className="absolute top-4 right-4 flex space-x-2">
              <button
                onClick={switchCamera}
                className="bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-colors duration-200"
                title="Switch Camera"
              >
                <RotateCcw className="w-5 h-5 text-gray-700" />
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <button
            onClick={capture}
            disabled={remainingRecipes === 0}
            className={`w-full text-lg py-4 rounded-lg transition-all duration-200 ${
              remainingRecipes === 0
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'btn-primary hover:shadow-lg'
            }`}
          >
            <Camera className="w-6 h-6 inline mr-2" />
            {remainingRecipes === 0 ? 'Daily Limit Reached' : 'Take Photo'}
          </button>
          
          <div className="relative">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              id="file-upload"
            />
            <label
              htmlFor="file-upload"
              className="w-full flex items-center justify-center space-x-2 bg-secondary-500 hover:bg-secondary-600 text-white py-3 px-6 rounded-lg transition-colors duration-200 cursor-pointer"
            >
              <Upload className="w-5 h-5" />
              <span>Upload Photo Instead</span>
            </label>
          </div>
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <h3 className="font-semibold text-blue-900 mb-2">Tips for best results:</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Ensure good lighting</li>
            <li>• Include all ingredients in the frame</li>
            <li>• Keep the camera steady</li>
            <li>• Avoid shadows and reflections</li>
          </ul>
        </div>

        {remainingRecipes === 0 && (
          <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-start space-x-2">
              <AlertCircle className="w-5 h-5 text-yellow-500 mt-0.5" />
              <div>
                <p className="text-yellow-800 font-medium mb-1">Daily Limit Reached</p>
                <p className="text-yellow-700 text-sm">
                  You've reached your daily recipe generation limit. 
                  {!currentPlan && ' Consider upgrading to generate more recipes!'}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CameraCapture;
