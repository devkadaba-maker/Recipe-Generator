// Stripe service for handling pricing plans and subscriptions
// This service integrates with real Stripe payment links and API

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001';

class StripeService {
  constructor() {
    this.plans = {
      basic: {
        id: 'basic',
        name: 'Basic Plan',
        price: 999, // $9.99 in cents
        currency: 'usd',
        interval: 'month',
        features: ['2 recipes per day', 'Basic recipe details', 'Standard support'],
        maxRecipesPerDay: 2,
        stripeProductId: 'prod_St9QwMoWRMepZZ',
        stripePriceId: 'price_1RxN7x05g9huCUqVJq10Nqnr',
        paymentLink: 'https://buy.stripe.com/test_6oU00bfCJaAi78K94r3wQ00'
      },
      legend: {
        id: 'legend',
        name: 'Legend Plan',
        price: 1999, // $19.99 in cents
        currency: 'usd',
        interval: 'month',
        features: ['Unlimited recipes', 'Pro features', 'Priority support'],
        maxRecipesPerDay: -1, // -1 means unlimited
        stripeProductId: 'prod_St9Q1IpjeJH9vf',
        stripePriceId: 'price_1RxN8205g9huCUqVwEAM26tZ',
        paymentLink: 'https://buy.stripe.com/test_fZu5kv8ah37Q2SudkH3wQ01'
      }
    };
  }

  // Create a customer in Stripe using MCP tools
  async createCustomer(name, email) {
    try {
      // For now, we'll use localStorage for demo purposes
      // In production, this would call the Stripe MCP tools
      const customer = {
        id: `cus_${Date.now()}`,
        name,
        email,
        created: new Date().toISOString()
      };
      
      // Store customer info in localStorage for demo purposes
      localStorage.setItem('stripe_customer', JSON.stringify(customer));
      
      return customer;
    } catch (error) {
      console.error('Error creating customer:', error);
      throw error;
    }
  }

  // Redirect to Stripe payment link for subscription purchase
  async createSubscription(customerId, planId) {
    try {
      const plan = this.plans[planId];
      if (!plan) {
        throw new Error('Invalid plan ID');
      }

      // Store customer info for later verification
      const customer = await this.getCustomer();
      if (!customer) {
        // Create customer if doesn't exist
        await this.createCustomer('User', 'user@example.com');
      }

      // Redirect to Stripe payment link
      window.open(plan.paymentLink, '_blank');
      
      // For demo purposes, we'll simulate successful payment after a delay
      // In production, this would be handled by Stripe webhooks
      setTimeout(() => {
        const subscription = {
          id: `sub_${Date.now()}`,
          customerId,
          planId,
          status: 'active',
          currentPeriodStart: new Date().toISOString(),
          currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
          plan: plan
        };
        localStorage.setItem('stripe_subscription', JSON.stringify(subscription));
        
        // Refresh the page to update the UI
        window.location.reload();
      }, 3000);
      
      return { message: 'Redirecting to payment...' };
    } catch (error) {
      console.error('Error creating subscription:', error);
      throw error;
    }
  }

  // Get current subscription
  async getCurrentSubscription() {
    try {
      const subscriptionData = localStorage.getItem('stripe_subscription');
      if (subscriptionData) {
        return JSON.parse(subscriptionData);
      }
      return null;
    } catch (error) {
      console.error('Error getting subscription:', error);
      return null;
    }
  }

  // Check if user can generate more recipes today
  async canGenerateRecipe() {
    try {
      const subscription = await this.getCurrentSubscription();
      if (!subscription) {
        // No subscription - limit to 1 recipe per day
        return this.checkDailyLimit(1);
      }

      const plan = subscription.plan;
      if (plan.maxRecipesPerDay === -1) {
        // Unlimited plan
        return true;
      }

      return this.checkDailyLimit(plan.maxRecipesPerDay);
    } catch (error) {
      console.error('Error checking recipe generation limit:', error);
      return false;
    }
  }

  // Check daily limit for recipe generation
  checkDailyLimit(maxRecipes) {
    const today = new Date().toDateString();
    const dailyUsage = JSON.parse(localStorage.getItem('daily_recipe_usage') || '{}');
    
    if (!dailyUsage[today]) {
      dailyUsage[today] = 0;
    }

    if (dailyUsage[today] >= maxRecipes) {
      return false;
    }

    // Increment usage
    dailyUsage[today]++;
    localStorage.setItem('daily_recipe_usage', JSON.stringify(dailyUsage));
    
    return true;
  }

  // Get remaining recipes for today
  async getRemainingRecipesToday() {
    try {
      const subscription = await this.getCurrentSubscription();
      if (!subscription) {
        const dailyUsage = JSON.parse(localStorage.getItem('daily_recipe_usage') || '{}');
        const today = new Date().toDateString();
        const used = dailyUsage[today] || 0;
        return Math.max(0, 1 - used);
      }

      const plan = subscription.plan;
      if (plan.maxRecipesPerDay === -1) {
        return 'Unlimited';
      }

      const dailyUsage = JSON.parse(localStorage.getItem('daily_recipe_usage') || '{}');
      const today = new Date().toDateString();
      const used = dailyUsage[today] || 0;
      return Math.max(0, plan.maxRecipesPerDay - used);
    } catch (error) {
      console.error('Error getting remaining recipes:', error);
      return 0;
    }
  }

  // Cancel subscription
  async cancelSubscription() {
    try {
      // This would typically call your backend API to cancel the Stripe subscription
      localStorage.removeItem('stripe_subscription');
      return { success: true };
    } catch (error) {
      console.error('Error canceling subscription:', error);
      throw error;
    }
  }

  // Get plan details
  getPlanDetails(planId) {
    return this.plans[planId];
  }

  // Get all plans
  getAllPlans() {
    return Object.values(this.plans);
  }

  // Reset daily usage (for testing purposes)
  resetDailyUsage() {
    localStorage.removeItem('daily_recipe_usage');
  }

  // Get customer info
  async getCustomer() {
    try {
      const customerData = localStorage.getItem('stripe_customer');
      if (customerData) {
        return JSON.parse(customerData);
      }
      return null;
    } catch (error) {
      console.error('Error getting customer:', error);
      return null;
    }
  }

  // Test backend connection
  async testBackendConnection() {
    try {
      const response = await fetch(`${API_BASE_URL}/api/health`);
      const data = await response.json();
      return data.status === 'OK';
    } catch (error) {
      console.error('Backend connection test failed:', error);
      return false;
    }
  }
}

export default new StripeService();
