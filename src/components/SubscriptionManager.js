import React, { useState, useEffect } from 'react';
import { Crown, Zap, Calendar, RefreshCw, AlertCircle, CheckCircle } from 'lucide-react';
import stripeService from '../services/stripeService';

const SubscriptionManager = ({ onUpgrade, onBack }) => {
  const [subscription, setSubscription] = useState(null);
  const [customer, setCustomer] = useState(null);
  const [remainingRecipes, setRemainingRecipes] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  useEffect(() => {
    loadSubscriptionData();
  }, []);

  const loadSubscriptionData = async () => {
    try {
      setLoading(true);
      const [subData, customerData, remaining] = await Promise.all([
        stripeService.getCurrentSubscription(),
        stripeService.getCustomer(),
        stripeService.getRemainingRecipesToday()
      ]);
      
      setSubscription(subData);
      setCustomer(customerData);
      setRemainingRecipes(remaining);
    } catch (error) {
      console.error('Error loading subscription data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpgrade = (planId) => {
    setShowUpgradeModal(false);
    onUpgrade(planId);
  };

  const handleCancelSubscription = async () => {
    if (window.confirm('Are you sure you want to cancel your subscription? You will lose access to premium features.')) {
      try {
        await stripeService.cancelSubscription();
        await loadSubscriptionData();
      } catch (error) {
        console.error('Error canceling subscription:', error);
      }
    }
  };

  const resetDailyUsage = () => {
    if (window.confirm('Reset daily recipe usage? This is for testing purposes only.')) {
      stripeService.resetDailyUsage();
      loadSubscriptionData();
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Loading Subscription...</h2>
          <p className="text-gray-600">Please wait while we fetch your account details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Subscription Management</h1>
          <p className="text-gray-600">Manage your cooking app subscription and usage</p>
        </div>
        <button
          onClick={onBack}
          className="btn-secondary"
        >
          Back to App
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Current Plan Status */}
        <div className="card">
          <div className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              {subscription ? (
                <>
                  <Crown className="w-6 h-6 mr-2 text-yellow-500" />
                  Current Plan
                </>
              ) : (
                <>
                  <Zap className="w-6 h-6 mr-2 text-gray-500" />
                  Free Plan
                </>
              )}
            </h2>

            {subscription ? (
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-primary-50 to-secondary-50 p-4 rounded-lg border border-primary-200">
                  <h3 className="font-semibold text-primary-900 mb-2">
                    {subscription.plan.name}
                  </h3>
                  <p className="text-primary-700 text-sm">
                    Active until {new Date(subscription.currentPeriodEnd).toLocaleDateString()}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Plan Status:</span>
                    <span className="flex items-center text-green-600">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Active
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Billing Cycle:</span>
                    <span className="font-medium">Monthly</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Next Billing:</span>
                    <span className="font-medium">
                      {new Date(subscription.currentPeriodEnd).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleCancelSubscription}
                  className="w-full btn-secondary text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  Cancel Subscription
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-2">Free Plan</h3>
                  <p className="text-gray-600 text-sm">
                    Limited to 1 recipe per day
                  </p>
                </div>

                <button
                  onClick={() => setShowUpgradeModal(true)}
                  className="w-full btn-primary"
                >
                  Upgrade to Premium
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Usage Statistics */}
        <div className="card">
          <div className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Calendar className="w-6 h-6 mr-2 text-blue-500" />
              Today's Usage
            </h2>

            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-blue-900 font-medium">Recipes Remaining Today:</span>
                  <span className="text-2xl font-bold text-blue-600">
                    {remainingRecipes === 'Unlimited' ? '∞' : remainingRecipes}
                  </span>
                </div>
                <p className="text-blue-700 text-sm">
                  {remainingRecipes === 'Unlimited' 
                    ? 'You have unlimited recipe generation with your Legend plan!'
                    : `You can generate ${remainingRecipes} more recipe${remainingRecipes !== 1 ? 's' : ''} today`
                  }
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Current Plan:</span>
                  <span className="font-medium">
                    {subscription ? subscription.plan.name : 'Free'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Daily Limit:</span>
                  <span className="font-medium">
                    {subscription ? 
                      (subscription.plan.maxRecipesPerDay === -1 ? 'Unlimited' : subscription.plan.maxRecipesPerDay) 
                      : '1'
                    }
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Reset Time:</span>
                  <span className="font-medium">Daily at midnight</span>
                </div>
              </div>

              {remainingRecipes === 0 && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <div className="flex items-start space-x-2">
                    <AlertCircle className="w-5 h-5 text-yellow-500 mt-0.5" />
                    <div>
                      <p className="text-yellow-800 font-medium mb-1">Daily Limit Reached</p>
                      <p className="text-yellow-700 text-sm">
                        You've reached your daily recipe generation limit. 
                        {!subscription && ' Consider upgrading to generate more recipes!'}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <button
                onClick={resetDailyUsage}
                className="w-full btn-secondary text-sm"
              >
                <RefreshCw className="w-4 h-4 inline mr-2" />
                Reset Daily Usage (Testing)
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Upgrade Modal */}
      {showUpgradeModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Choose Your Plan</h3>
            <div className="space-y-3">
              <button
                onClick={() => handleUpgrade('basic')}
                className="w-full p-3 border border-gray-300 rounded-lg hover:bg-gray-50 text-left"
              >
                <div className="font-medium">Basic Plan - $9.99/month</div>
                <div className="text-sm text-gray-600">2 recipes per day</div>
              </button>
              <button
                onClick={() => handleUpgrade('legend')}
                className="w-full p-3 border border-primary-300 rounded-lg hover:bg-primary-50 text-left bg-primary-50"
              >
                <div className="font-medium">Legend Plan - $19.99/month</div>
                <div className="text-sm text-gray-600">Unlimited recipes</div>
              </button>
            </div>
            <div className="flex space-x-3 mt-4">
              <button
                onClick={() => setShowUpgradeModal(false)}
                className="flex-1 btn-secondary"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubscriptionManager;
