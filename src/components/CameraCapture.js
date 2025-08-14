import React, { useState, useRef, useCallback } from 'react';
import Webcam from 'react-webcam';
import { Camera, RotateCcw, Upload, AlertCircle } from 'lucide-react';

const CameraCapture = ({ onImageCapture, loading, error }) => {
  const [capturedImage, setCapturedImage] = useState(null);
  const [facingMode, setFacingMode] = useState('environment'); // environment for back camera
  const webcamRef = useRef(null);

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
            className="w-full btn-primary text-lg py-4"
          >
            <Camera className="w-6 h-6 inline mr-2" />
            Take Photo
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
      </div>
    </div>
  );
};

export default CameraCapture;
