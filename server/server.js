const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const database = require('./database/database');
const { generateToken, authenticate, optionalAuth } = require('./middleware/auth');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Recipe Generator API is running' });
});

// Authentication Routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, error: 'Name, email, and password are required.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ success: false, error: 'Password must be at least 6 characters long.' });
    }

    // Check if user already exists
    const existingUser = await database.findUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ success: false, error: 'User with this email already exists.' });
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create user
    const newUser = await database.createUser({
      name,
      email,
      password: hashedPassword
    });

    // Generate token
    const token = generateToken(newUser.id);

    // Remove password from response
    const { password: _, ...userWithoutPassword } = newUser;

    res.status(201).json({
      success: true,
      user: userWithoutPassword,
      token,
      message: 'User registered successfully'
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ success: false, error: 'Registration failed. Please try again.' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Email and password are required.' });
    }

    // Find user
    const user = await database.findUserByEmail(email);
    if (!user) {
      return res.status(400).json({ success: false, error: 'Invalid email or password.' });
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ success: false, error: 'Invalid email or password.' });
    }

    // Generate token
    const token = generateToken(user.id);

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;

    res.json({
      success: true,
      user: userWithoutPassword,
      token,
      message: 'Login successful'
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, error: 'Login failed. Please try again.' });
  }
});

app.get('/api/auth/me', authenticate, async (req, res) => {
  try {
    res.json({
      success: true,
      user: req.user
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ success: false, error: 'Failed to get user information.' });
  }
});

// User Data Routes
app.get('/api/user/recipes', authenticate, async (req, res) => {
  try {
    const recipes = await database.getUserRecipes(req.user.id);
    res.json({ success: true, recipes });
  } catch (error) {
    console.error('Get user recipes error:', error);
    res.status(500).json({ success: false, error: 'Failed to get user recipes.' });
  }
});

app.post('/api/user/recipes', authenticate, async (req, res) => {
  try {
    const { recipe } = req.body;
    if (!recipe) {
      return res.status(400).json({ success: false, error: 'Recipe data is required.' });
    }

    const savedRecipe = await database.saveUserRecipe(req.user.id, recipe);
    res.status(201).json({ success: true, recipe: savedRecipe });
  } catch (error) {
    console.error('Save recipe error:', error);
    res.status(500).json({ success: false, error: 'Failed to save recipe.' });
  }
});

app.get('/api/user/subscription', authenticate, async (req, res) => {
  try {
    const subscription = await database.getUserSubscription(req.user.id);
    const remainingRecipes = await database.getUserRemainingRecipes(req.user.id);
    
    res.json({ 
      success: true, 
      subscription, 
      remainingRecipes,
      canGenerateRecipe: await database.canUserGenerateRecipe(req.user.id)
    });
  } catch (error) {
    console.error('Get subscription error:', error);
    res.status(500).json({ success: false, error: 'Failed to get subscription.' });
  }
});

app.post('/api/user/cooking-session', authenticate, async (req, res) => {
  try {
    const { recipeTitle, recipeId } = req.body;
    
    // Check if user can generate recipe
    const canGenerate = await database.canUserGenerateRecipe(req.user.id);
    if (!canGenerate) {
      return res.status(403).json({ 
        success: false, 
        error: 'Daily recipe limit reached. Please upgrade your plan.' 
      });
    }

    const session = await database.saveCookingSession(req.user.id, {
      recipeTitle,
      recipeId,
      type: 'recipe_generation'
    });

    res.status(201).json({ success: true, session });
  } catch (error) {
    console.error('Save cooking session error:', error);
    res.status(500).json({ success: false, error: 'Failed to save cooking session.' });
  }
});

// Stripe Routes
app.post('/api/stripe/create-customer', async (req, res) => {
  try {
    const { name, email } = req.body;
    
    const customer = await stripe.customers.create({
      name,
      email,
    });

    res.json({ success: true, customer });
  } catch (error) {
    console.error('Error creating customer:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/stripe/create-subscription', authenticate, async (req, res) => {
  try {
    const { planId } = req.body;
    
    if (!planId || !['basic', 'legend'].includes(planId)) {
      return res.status(400).json({ success: false, error: 'Valid plan ID required (basic or legend).' });
    }

    // Save subscription to database
    const subscriptionData = {
      planId,
      status: 'active',
      currentPeriodStart: new Date().toISOString(),
      currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days
      stripeCustomerId: req.user.email, // Use email as identifier for demo
      stripePriceId: planId === 'basic' ? 'price_1RxN7x05g9huCUqVJq10Nqnr' : 'price_1RxN8205g9huCUqVwEAM26tZ'
    };

    const subscription = await database.saveUserSubscription(req.user.id, subscriptionData);

    res.json({ success: true, subscription });
  } catch (error) {
    console.error('Error creating subscription:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/stripe/subscription/:subscriptionId', async (req, res) => {
  try {
    const { subscriptionId } = req.params;
    
    const subscription = await stripe.subscriptions.retrieve(subscriptionId);
    
    res.json({ success: true, subscription });
  } catch (error) {
    console.error('Error retrieving subscription:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/stripe/cancel-subscription', async (req, res) => {
  try {
    const { subscriptionId } = req.body;
    
    const subscription = await stripe.subscriptions.cancel(subscriptionId);
    
    res.json({ success: true, subscription });
  } catch (error) {
    console.error('Error canceling subscription:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/stripe/prices', async (req, res) => {
  try {
    const prices = await stripe.prices.list({
      active: true,
      expand: ['data.product'],
    });
    
    res.json({ success: true, prices: prices.data });
  } catch (error) {
    console.error('Error retrieving prices:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Unhandled error:', error);
  res.status(500).json({ success: false, error: 'Internal server error' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ success: false, error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
});
