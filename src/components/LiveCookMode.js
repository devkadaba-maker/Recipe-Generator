import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, Play, Pause, RotateCcw, Timer, ChefHat, CheckCircle } from 'lucide-react';

const LiveCookMode = ({ recipe, onBack }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [completedSteps, setCompletedSteps] = useState(new Set());
  const [showTimer, setShowTimer] = useState(false);
  const [customTimer, setCustomTimer] = useState(0);
  const timerRef = useRef(null);

  const totalSteps = recipe?.instructions?.length || 0;

  useEffect(() => {
    if (timerActive && timeRemaining > 0) {
      timerRef.current = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            setTimerActive(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [timerActive, timeRemaining]);

  const startTimer = (seconds) => {
    setTimeRemaining(seconds);
    setTimerActive(true);
    setShowTimer(false);
  };

  const pauseTimer = () => {
    setTimerActive(false);
  };

  const resetTimer = () => {
    setTimeRemaining(0);
    setTimerActive(false);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const nextStep = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const previousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const toggleStepCompletion = (stepIndex) => {
    const newCompleted = new Set(completedSteps);
    if (newCompleted.has(stepIndex)) {
      newCompleted.delete(stepIndex);
    } else {
      newCompleted.add(stepIndex);
    }
    setCompletedSteps(newCompleted);
  };

  const getCurrentInstruction = () => {
    return recipe?.instructions?.[currentStep];
  };

  const getProgressPercentage = () => {
    return ((currentStep + 1) / totalSteps) * 100;
  };

  if (!recipe || !recipe.instructions) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="card p-6 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Recipe Not Available</h2>
          <p className="text-gray-600 mb-6">The recipe instructions couldn't be loaded.</p>
          <button onClick={onBack} className="btn-primary">
            <ArrowLeft className="w-5 h-5 inline mr-2" />
            Back to Recipe
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors duration-200"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Recipe</span>
        </button>
        
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">{recipe.title}</h1>
          <p className="text-gray-600">Live Cooking Mode</p>
        </div>
        
        <div className="w-32"></div> {/* Spacer for centering */}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Cooking Area */}
        <div className="lg:col-span-2">
          <div className="card p-6">
            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Step {currentStep + 1} of {totalSteps}
                </span>
                <span className="text-sm text-gray-500">
                  {Math.round(getProgressPercentage())}% Complete
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-primary-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${getProgressPercentage()}%` }}
                ></div>
              </div>
            </div>

            {/* Current Step */}
            <div className="text-center mb-8">
              <div className="bg-primary-500 text-white rounded-full w-20 h-20 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                {currentStep + 1}
              </div>
              
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {getCurrentInstruction()?.instruction}
              </h2>
              
              {/* Enhanced Step Details */}
              <div className="max-w-2xl mx-auto mb-6">
                <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center justify-center space-x-2 text-gray-600 bg-gray-50 p-3 rounded-lg">
                      <Timer className="w-5 h-5 text-primary-500" />
                      <span className="font-medium">Estimated Time:</span>
                      <span className="text-lg font-bold text-primary-600">{getCurrentInstruction()?.time}</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2 text-gray-600 bg-gray-50 p-3 rounded-lg">
                      <ChefHat className="w-5 h-5 text-primary-500" />
                      <span className="font-medium">Step:</span>
                      <span className="text-lg font-bold text-primary-600">{currentStep + 1}</span>
                    </div>
                  </div>
                  
                  {/* Step Description */}
                  <div className="text-left mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2 text-center">What You'll Do:</h4>
                    <p className="text-gray-700 leading-relaxed text-center">
                      {getCurrentInstruction()?.instruction}
                    </p>
                  </div>
                </div>
              </div>

              {/* Step Tips */}
              {getCurrentInstruction()?.tips && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 max-w-2xl mx-auto">
                  <div className="flex items-start space-x-3">
                    <div className="text-blue-500 text-lg">💡</div>
                    <div className="text-left">
                      <p className="text-blue-800 font-semibold mb-1">Pro Tip for This Step:</p>
                      <p className="text-blue-700 text-sm leading-relaxed">{getCurrentInstruction()?.tips}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Timer Controls */}
              <div className="flex items-center justify-center space-x-4 mb-6">
                <button
                  onClick={() => setShowTimer(!showTimer)}
                  className="btn-secondary"
                >
                  <Timer className="w-5 h-5 mr-2" />
                  Add Timer
                </button>
                
                {timeRemaining > 0 && (
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-mono font-bold text-primary-600">
                      {formatTime(timeRemaining)}
                    </span>
                    <button
                      onClick={pauseTimer}
                      className="p-2 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors duration-200"
                    >
                      <Pause className="w-4 h-4" />
                    </button>
                    <button
                      onClick={resetTimer}
                      className="p-2 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors duration-200"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Custom Timer Input */}
              {showTimer && (
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <div className="flex items-center space-x-4">
                    <input
                      type="number"
                      min="1"
                      max="3600"
                      value={customTimer}
                      onChange={(e) => setCustomTimer(parseInt(e.target.value) || 0)}
                      placeholder="Enter seconds"
                      className="input-field w-32"
                    />
                    <button
                      onClick={() => startTimer(customTimer)}
                      disabled={customTimer <= 0}
                      className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Start
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Quick timers: 
                    <button onClick={() => startTimer(300)} className="text-primary-600 hover:underline ml-1">5 min</button>
                    <button onClick={() => startTimer(600)} className="text-primary-600 hover:underline ml-2">10 min</button>
                    <button onClick={() => startTimer(900)} className="text-primary-600 hover:underline ml-2">15 min</button>
                  </p>
                </div>
              )}

              {/* Step Completion */}
              <button
                onClick={() => toggleStepCompletion(currentStep)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-all duration-200 ${
                  completedSteps.has(currentStep)
                    ? 'bg-green-500 hover:bg-green-600 text-white'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                }`}
              >
                <CheckCircle className="w-5 h-5" />
                <span>
                  {completedSteps.has(currentStep) ? 'Step Completed' : 'Mark Complete'}
                </span>
              </button>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <button
                onClick={previousStep}
                disabled={currentStep === 0}
                className="flex items-center space-x-2 btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Previous Step</span>
              </button>
              
              <button
                onClick={nextStep}
                disabled={currentStep === totalSteps - 1}
                className="flex items-center space-x-2 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>Next Step</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar - Step Overview */}
        <div className="lg:col-span-1">
          <div className="card p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Recipe Steps</h3>
            
            <div className="space-y-3">
              {recipe.instructions?.map((instruction, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg cursor-pointer transition-all duration-200 ${
                    index === currentStep
                      ? 'bg-primary-100 border-2 border-primary-500'
                      : completedSteps.has(index)
                      ? 'bg-green-100 border border-green-300'
                      : 'bg-gray-50 border border-gray-200 hover:bg-gray-100'
                  }`}
                  onClick={() => setCurrentStep(index)}
                >
                  <div className="flex items-start space-x-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                      index === currentStep
                        ? 'bg-primary-500 text-white'
                        : completedSteps.has(index)
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-300 text-gray-600'
                    }`}>
                      {completedSteps.has(index) ? '✓' : index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium mb-1 ${
                        index === currentStep
                          ? 'text-primary-900'
                          : completedSteps.has(index)
                          ? 'text-green-800'
                          : 'text-gray-700'
                      }`}>
                        {instruction.instruction}
                      </p>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span className="flex items-center space-x-1">
                          <Timer className="w-3 h-3" />
                          <span>{instruction.time}</span>
                        </span>
                        {instruction.tips && (
                          <span className="text-primary-500">💡</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Recipe Info */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-2">Recipe Info</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Total Steps:</span>
                  <span className="font-medium">{totalSteps}</span>
                </div>
                <div className="flex justify-between">
                  <span>Completed:</span>
                  <span className="font-medium text-green-600">{completedSteps.size}</span>
                </div>
                <div className="flex justify-between">
                  <span>Remaining:</span>
                  <span className="font-medium">{totalSteps - completedSteps.size}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveCookMode;
