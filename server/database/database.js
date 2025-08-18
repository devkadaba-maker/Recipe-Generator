const fs = require('fs-extra');
const path = require('path');

class SimpleDatabase {
  constructor() {
    this.dbPath = path.join(__dirname, 'db.json');
    this.ensureDatabase();
  }

  // Ensure database file exists with proper structure
  async ensureDatabase() {
    try {
      if (!await fs.pathExists(this.dbPath)) {
        const initialData = {
          users: [],
          recipes: [],
          subscriptions: [],
          cooking_sessions: []
        };
        await fs.writeJson(this.dbPath, initialData, { spaces: 2 });
      }
    } catch (error) {
      console.error('Error ensuring database:', error);
    }
  }

  // Read the entire database
  async read() {
    try {
      return await fs.readJson(this.dbPath);
    } catch (error) {
      console.error('Error reading database:', error);
      return { users: [], recipes: [], subscriptions: [], cooking_sessions: [] };
    }
  }

  // Write the entire database
  async write(data) {
    try {
      await fs.writeJson(this.dbPath, data, { spaces: 2 });
      return true;
    } catch (error) {
      console.error('Error writing database:', error);
      return false;
    }
  }

  // Find user by email
  async findUserByEmail(email) {
    const db = await this.read();
    return db.users.find(user => user.email === email);
  }

  // Find user by ID
  async findUserById(id) {
    const db = await this.read();
    return db.users.find(user => user.id === id);
  }

  // Create a new user
  async createUser(userData) {
    const db = await this.read();
    const newUser = {
      id: Date.now().toString(),
      ...userData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    db.users.push(newUser);
    await this.write(db);
    return newUser;
  }

  // Update user
  async updateUser(id, updates) {
    const db = await this.read();
    const userIndex = db.users.findIndex(user => user.id === id);
    if (userIndex === -1) return null;
    
    db.users[userIndex] = {
      ...db.users[userIndex],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    await this.write(db);
    return db.users[userIndex];
  }

  // Save user recipe
  async saveUserRecipe(userId, recipeData) {
    const db = await this.read();
    const newRecipe = {
      id: Date.now().toString(),
      userId,
      ...recipeData,
      createdAt: new Date().toISOString()
    };
    db.recipes.push(newRecipe);
    await this.write(db);
    return newRecipe;
  }

  // Get user recipes
  async getUserRecipes(userId) {
    const db = await this.read();
    return db.recipes.filter(recipe => recipe.userId === userId);
  }

  // Save user subscription
  async saveUserSubscription(userId, subscriptionData) {
    const db = await this.read();
    
    // Remove any existing subscription for this user
    db.subscriptions = db.subscriptions.filter(sub => sub.userId !== userId);
    
    const newSubscription = {
      id: Date.now().toString(),
      userId,
      ...subscriptionData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    db.subscriptions.push(newSubscription);
    await this.write(db);
    return newSubscription;
  }

  // Get user subscription
  async getUserSubscription(userId) {
    const db = await this.read();
    return db.subscriptions.find(sub => sub.userId === userId);
  }

  // Cancel user subscription
  async cancelUserSubscription(userId) {
    const db = await this.read();
    db.subscriptions = db.subscriptions.filter(sub => sub.userId !== userId);
    await this.write(db);
    return true;
  }

  // Save cooking session
  async saveCookingSession(userId, sessionData) {
    const db = await this.read();
    const newSession = {
      id: Date.now().toString(),
      userId,
      ...sessionData,
      createdAt: new Date().toISOString()
    };
    db.cooking_sessions.push(newSession);
    await this.write(db);
    return newSession;
  }

  // Get user cooking sessions
  async getUserCookingSessions(userId) {
    const db = await this.read();
    return db.cooking_sessions.filter(session => session.userId === userId);
  }

  // Get user daily usage (for recipe limits)
  async getUserDailyUsage(userId, date = new Date().toDateString()) {
    const sessions = await this.getUserCookingSessions(userId);
    return sessions.filter(session => 
      new Date(session.createdAt).toDateString() === date
    ).length;
  }

  // Check if user can generate recipe today
  async canUserGenerateRecipe(userId) {
    const subscription = await this.getUserSubscription(userId);
    const dailyUsage = await this.getUserDailyUsage(userId);
    
    if (!subscription) {
      // Free tier: 1 recipe per day
      return dailyUsage < 1;
    }
    
    if (subscription.planId === 'basic') {
      // Basic plan: 2 recipes per day
      return dailyUsage < 2;
    }
    
    if (subscription.planId === 'legend') {
      // Legend plan: unlimited
      return true;
    }
    
    return false;
  }

  // Get remaining recipes for user today
  async getUserRemainingRecipes(userId) {
    const subscription = await this.getUserSubscription(userId);
    const dailyUsage = await this.getUserDailyUsage(userId);
    
    if (!subscription) {
      return Math.max(0, 1 - dailyUsage);
    }
    
    if (subscription.planId === 'basic') {
      return Math.max(0, 2 - dailyUsage);
    }
    
    if (subscription.planId === 'legend') {
      return 'Unlimited';
    }
    
    return 0;
  }
}

module.exports = new SimpleDatabase();
