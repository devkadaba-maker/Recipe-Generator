const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001';

class AuthService {
  constructor() {
    this.token = localStorage.getItem('auth_token');
    this.user = JSON.parse(localStorage.getItem('auth_user') || 'null');
  }

  // Get auth headers for API requests
  getAuthHeaders() {
    return {
      'Content-Type': 'application/json',
      ...(this.token && { 'Authorization': `Bearer ${this.token}` })
    };
  }

  // Register new user
  async register(name, email, password) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });

      const data = await response.json();

      if (data.success) {
        this.token = data.token;
        this.user = data.user;
        localStorage.setItem('auth_token', this.token);
        localStorage.setItem('auth_user', JSON.stringify(this.user));
        return { success: true, user: this.user };
      } else {
        return { success: false, error: data.error };
      }
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, error: 'Registration failed. Please try again.' };
    }
  }

  // Login user
  async login(email, password) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (data.success) {
        this.token = data.token;
        this.user = data.user;
        localStorage.setItem('auth_token', this.token);
        localStorage.setItem('auth_user', JSON.stringify(this.user));
        return { success: true, user: this.user };
      } else {
        return { success: false, error: data.error };
      }
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Login failed. Please try again.' };
    }
  }

  // Logout user
  logout() {
    this.token = null;
    this.user = null;
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
  }

  // Check if user is authenticated
  isAuthenticated() {
    return !!this.token && !!this.user;
  }

  // Get current user
  getCurrentUser() {
    return this.user;
  }

  // Verify token with server
  async verifyToken() {
    if (!this.token) return false;

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
        headers: this.getAuthHeaders()
      });

      const data = await response.json();

      if (data.success) {
        this.user = data.user;
        localStorage.setItem('auth_user', JSON.stringify(this.user));
        return true;
      } else {
        this.logout();
        return false;
      }
    } catch (error) {
      console.error('Token verification error:', error);
      this.logout();
      return false;
    }
  }

  // Save user recipe
  async saveRecipe(recipe) {
    if (!this.isAuthenticated()) {
      return { success: false, error: 'Not authenticated' };
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/user/recipes`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify({ recipe })
      });

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Save recipe error:', error);
      return { success: false, error: 'Failed to save recipe' };
    }
  }

  // Get user recipes
  async getUserRecipes() {
    if (!this.isAuthenticated()) {
      return { success: false, error: 'Not authenticated' };
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/user/recipes`, {
        headers: this.getAuthHeaders()
      });

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Get recipes error:', error);
      return { success: false, error: 'Failed to get recipes' };
    }
  }

  // Get user subscription
  async getUserSubscription() {
    if (!this.isAuthenticated()) {
      return { success: false, error: 'Not authenticated' };
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/user/subscription`, {
        headers: this.getAuthHeaders()
      });

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Get subscription error:', error);
      return { success: false, error: 'Failed to get subscription' };
    }
  }

  // Create subscription
  async createSubscription(planId) {
    if (!this.isAuthenticated()) {
      return { success: false, error: 'Not authenticated' };
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/stripe/create-subscription`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify({ planId })
      });

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Create subscription error:', error);
      return { success: false, error: 'Failed to create subscription' };
    }
  }

  // Track cooking session (for usage limits)
  async trackCookingSession(recipeTitle, recipeId = null) {
    if (!this.isAuthenticated()) {
      return { success: false, error: 'Not authenticated' };
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/user/cooking-session`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify({ recipeTitle, recipeId })
      });

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Track session error:', error);
      return { success: false, error: 'Failed to track session' };
    }
  }
}

export default new AuthService();
