# Authentication System Testing Guide

## Overview
The Recipe Generator now includes a complete authentication system with user accounts, subscriptions, and recipe tracking stored in a simple JSON database.

## Features Implemented

### 🔐 Authentication
- User registration with email/password
- Secure login with JWT tokens
- Password hashing with bcrypt
- Token-based session management
- User profile management

### 💾 Database
- Simple JSON file database (`server/database/db.json`)
- User data storage
- Recipe collection per user
- Subscription tracking
- Cooking session history

### 🔒 Security
- JWT token authentication
- Protected API routes
- Password encryption
- Input validation
- CORS protection

### 📊 User Data Management
- Personal recipe collections
- Subscription status tracking
- Daily usage limits enforcement
- Cooking session history

## Testing the Authentication System

### 1. Backend API Testing

Start the backend server:
```bash
cd server
JWT_SECRET=demo-secret-key node server.js
```

### 2. Test User Registration
```bash
curl -X POST http://localhost:5001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'
```

Expected response:
```json
{
  "success": true,
  "user": {
    "id": "1755505170331",
    "name": "Test User",
    "email": "test@example.com",
    "createdAt": "2025-08-18T08:19:30.331Z",
    "updatedAt": "2025-08-18T08:19:30.331Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "message": "User registered successfully"
}
```

### 3. Test User Login
```bash
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### 4. Test Protected Routes
Use the token from login/register responses:

```bash
# Get user profile
curl -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  http://localhost:5001/api/auth/me

# Get user subscription
curl -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  http://localhost:5001/api/user/subscription

# Create subscription
curl -X POST http://localhost:5001/api/stripe/create-subscription \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"planId":"basic"}'

# Track cooking session
curl -X POST http://localhost:5001/api/user/cooking-session \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"recipeTitle":"Test Recipe","recipeId":"123"}'
```

### 5. Frontend Testing

Start the frontend:
```bash
npm start
```

1. **Registration Flow:**
   - Visit the app (should show login/register screen)
   - Click "Sign up here" to switch to registration
   - Fill in name, email, password, confirm password
   - Click "Create Account"
   - Should automatically log you in and redirect to camera view

2. **Login Flow:**
   - If logged out, should see login screen
   - Enter email and password
   - Click "Sign In"
   - Should redirect to camera view

3. **Authenticated Features:**
   - Header shows user name and logout button
   - Camera capture tracks usage limits
   - Subscription management shows user-specific data
   - Recipe generation respects daily limits
   - All recipes are saved to user's collection

4. **Usage Limits:**
   - Free users: 1 recipe per day
   - Basic plan: 2 recipes per day
   - Legend plan: Unlimited recipes

## Database Structure

The JSON database (`server/database/db.json`) contains:

```json
{
  "users": [
    {
      "id": "unique_id",
      "name": "User Name",
      "email": "user@example.com",
      "password": "hashed_password",
      "createdAt": "ISO_date",
      "updatedAt": "ISO_date"
    }
  ],
  "recipes": [
    {
      "id": "unique_id",
      "userId": "user_id",
      "title": "Recipe Title",
      "ingredients": [...],
      "instructions": [...],
      "createdAt": "ISO_date"
    }
  ],
  "subscriptions": [
    {
      "id": "unique_id",
      "userId": "user_id",
      "planId": "basic|legend",
      "status": "active|cancelled",
      "currentPeriodStart": "ISO_date",
      "currentPeriodEnd": "ISO_date",
      "stripeCustomerId": "stripe_customer_id",
      "stripePriceId": "stripe_price_id",
      "createdAt": "ISO_date",
      "updatedAt": "ISO_date"
    }
  ],
  "cooking_sessions": [
    {
      "id": "unique_id",
      "userId": "user_id",
      "recipeTitle": "Recipe Title",
      "recipeId": "recipe_id",
      "type": "recipe_generation",
      "createdAt": "ISO_date"
    }
  ]
}
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### User Data
- `GET /api/user/recipes` - Get user's recipes (protected)
- `POST /api/user/recipes` - Save recipe (protected)
- `GET /api/user/subscription` - Get subscription info (protected)
- `POST /api/user/cooking-session` - Track usage (protected)

### Subscriptions
- `POST /api/stripe/create-subscription` - Create subscription (protected)

## Environment Variables

Backend (`server/.env`):
```bash
JWT_SECRET=your-super-secret-jwt-key-change-in-production
STRIPE_SECRET_KEY=sk_test_your_stripe_key
PORT=5001
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

Frontend (`.env`):
```bash
REACT_APP_GEMINI_API_KEY=your_gemini_api_key
REACT_APP_API_URL=http://localhost:5001
```

## Security Considerations

1. **JWT Secret:** Change the JWT secret in production
2. **Password Security:** Passwords are hashed with bcrypt (salt rounds: 10)
3. **Token Expiry:** JWT tokens expire after 7 days
4. **Input Validation:** All inputs are validated on the server
5. **CORS:** Configured for cross-origin requests
6. **Database:** JSON file is suitable for development/demo; use proper DB for production

## Production Deployment

1. **Database Migration:** Replace JSON file with PostgreSQL/MongoDB
2. **JWT Secret:** Use strong, random secret key
3. **HTTPS:** Enable SSL/TLS for all communications
4. **Environment Variables:** Secure all sensitive configuration
5. **Error Handling:** Implement comprehensive error logging
6. **Rate Limiting:** Add API rate limiting for security
7. **Validation:** Enhanced input validation and sanitization

## Next Steps

- [ ] Add password reset functionality
- [ ] Implement email verification
- [ ] Add user profile editing
- [ ] Social media authentication (Google, Facebook)
- [ ] Admin dashboard for user management
- [ ] Analytics and usage tracking
- [ ] Recipe sharing between users
- [ ] Recipe rating and review system
