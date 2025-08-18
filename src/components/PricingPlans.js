import React, { useState } from 'react';
import { Check, Star, Crown, Zap, Lock } from 'lucide-react';

const PricingPlans = ({ onSelectPlan, currentPlan, onUpgrade }) => {
  const [loading, setLoading] = useState(false);

  const plans = [
    {
      id: 'basic',
      name: 'Basic',
      price: '$9.99',
      period: 'per month',
      description: 'Perfect for home cooks getting started',
      features: [
        '2 generated recipes per day',
        'Basic recipe details',
        'Standard cooking instructions',
        'Email support',
        'Access to recipe library'
      ],
      icon: Zap,
      popular: false,
      buttonText: 'Get Started',
      buttonVariant: 'secondary'
    },
    {
      id: 'legend',
      name: 'Legend',
      price: '$19.99',
      period: 'per month',
      description: 'For serious food enthusiasts and professionals',
      features: [
        'Unlimited recipe generation',
        'Detailed step-by-step instructions',
        'Pro cooking tips and techniques',
        'Priority customer support',
        'Advanced recipe customization',
        'Exclusive chef-curated content',
        'Recipe sharing and collaboration',
        'Early access to new features'
      ],
      icon: Crown,
      popular: true,
      buttonText: 'Upgrade to Legend',
      buttonVariant: 'primary'
    }
  ];

  const handlePlanSelect = async (planId) => {
    setLoading(true);
    try {
      await onSelectPlan(planId);
    } catch (error) {
      console.error('Error selecting plan:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          Choose Your Cooking Journey
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Select the perfect plan for your culinary adventures. From basic home cooking to professional-level guidance.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {plans.map((plan) => {
          const IconComponent = plan.icon;
          const isCurrentPlan = currentPlan === plan.id;
          
          return (
            <div
              key={plan.id}
              className={`relative rounded-2xl p-8 transition-all duration-300 ${
                plan.popular
                  ? 'bg-gradient-to-br from-primary-500 to-secondary-500 text-white shadow-2xl scale-105'
                  : 'bg-white border-2 border-gray-200 hover:border-primary-300 hover:shadow-xl'
              } ${isCurrentPlan ? 'ring-4 ring-primary-300' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-yellow-400 text-yellow-900 px-4 py-2 rounded-full text-sm font-bold flex items-center space-x-1">
                    <Star className="w-4 h-4" />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}

              {isCurrentPlan && (
                <div className="absolute -top-4 right-4">
                  <div className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                    Current Plan
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${
                  plan.popular 
                    ? 'bg-white/20 text-white' 
                    : 'bg-primary-100 text-primary-600'
                }`}>
                  <IconComponent className="w-8 h-8" />
                </div>
                
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className={`text-lg mb-4 ${
                  plan.popular ? 'text-white/90' : 'text-gray-600'
                }`}>
                  {plan.description}
                </p>
                
                <div className="mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className={`text-lg ${
                    plan.popular ? 'text-white/80' : 'text-gray-500'
                  }`}>
                    {plan.period}
                  </span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <Check className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                      plan.popular ? 'text-white' : 'text-green-500'
                    }`} />
                    <span className={`text-sm ${
                      plan.popular ? 'text-white/90' : 'text-gray-700'
                    }`}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <div className="text-center">
                {isCurrentPlan ? (
                  <button
                    className="w-full py-3 px-6 rounded-lg bg-gray-100 text-gray-600 font-medium cursor-not-allowed"
                    disabled
                  >
                    <Lock className="w-4 h-4 inline mr-2" />
                    Current Plan
                  </button>
                ) : (
                  <button
                    onClick={() => handlePlanSelect(plan.id)}
                    disabled={loading}
                    className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-200 ${
                      plan.buttonVariant === 'primary'
                        ? 'bg-white text-primary-600 hover:bg-gray-50 shadow-lg hover:shadow-xl'
                        : 'bg-primary-600 text-white hover:bg-primary-700 shadow-lg hover:shadow-xl'
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    {loading ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2"></div>
                        Processing...
                      </div>
                    ) : (
                      plan.buttonText
                    )}
                  </button>
                )}
              </div>

              {plan.popular && (
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-yellow-900 px-6 py-2 rounded-full text-sm font-bold">
                    Best Value
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="text-center mt-12">
        <div className="bg-gray-50 rounded-lg p-6 max-w-2xl mx-auto">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Need a Custom Plan?
          </h3>
          <p className="text-gray-600 mb-4">
            Contact us for enterprise solutions or custom pricing options.
          </p>
          <button className="text-primary-600 hover:text-primary-700 font-medium">
            Contact Sales Team
          </button>
        </div>
      </div>
    </div>
  );
};

export default PricingPlans;
