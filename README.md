# Recipe Generator App

A smart cooking application that generates recipes from ingredient photos using AI, with integrated pricing plans and subscription management.

## Features

### 🍳 Recipe Generation
- **AI-Powered**: Uses Google Gemini AI to analyze ingredient photos and generate unique recipes
- **Smart Analysis**: Automatically identifies ingredients and suggests cooking methods
- **Multiple Recipes**: Generates 3 different recipe options per photo

### 📱 Enhanced Recipe Details
- **Comprehensive Instructions**: Detailed step-by-step cooking guidance with timing estimates
- **Pro Tips**: Expert cooking tips and techniques for each step
- **Visual Layout**: Beautiful, organized presentation of ingredients and instructions

### 🎯 Live Cooking Mode
- **Interactive Guidance**: Step-by-step cooking with progress tracking
- **Built-in Timers**: Customizable timers for each cooking step
- **Progress Tracking**: Visual progress bar and step completion tracking
- **Responsive Design**: Optimized for both desktop and mobile use

### 💳 Pricing Plans
- **Basic Plan ($9.99/month)**: 2 recipes per day with standard features
- **Legend Plan ($19.99/month)**: Unlimited recipes with premium features
- **Free Tier**: 1 recipe per day for new users

### 🔐 Subscription Management
- **Plan Management**: Easy upgrade/downgrade between plans
- **Usage Tracking**: Daily recipe generation limits and remaining counts
- **Account Dashboard**: Comprehensive subscription overview

## Tech Stack

### Frontend
- **React 18**: Modern React with hooks and functional components
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Lucide React**: Beautiful, customizable icons
- **React Webcam**: Camera integration for photo capture

### Backend
- **Node.js**: JavaScript runtime
- **Express**: Web application framework
- **Stripe**: Payment processing and subscription management
- **CORS**: Cross-origin resource sharing support

### AI Services
- **Google Gemini AI**: Advanced AI model for recipe generation
- **Image Analysis**: Computer vision for ingredient recognition

## Setup Instructions

### Prerequisites
- Node.js 16+ and npm
- Google Gemini API key
- Stripe account and API keys

### 1. Clone and Install Dependencies

```bash
git clone <repository-url>
cd Recipe-Generator

# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
```

### 2. Environment Configuration

#### Frontend (.env)
Create a `.env` file in the root directory:

```env
REACT_APP_GEMINI_API_KEY=your_gemini_api_key_here
REACT_APP_API_URL=http://localhost:5000
```

#### Backend (.env)
Create a `.env` file in the `server` directory:

```env
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key_here
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

### 3. Stripe Setup

1. **Create a Stripe Account**: Sign up at [stripe.com](https://stripe.com)
2. **Get API Keys**: Navigate to Developers > API keys in your Stripe dashboard
3. **Create Products and Prices**:
   - Basic Plan: $9.99/month
   - Legend Plan: $19.99/month
4. **Update Configuration**: Replace the placeholder keys in your `.env` file

### 4. Google Gemini Setup

1. **Get API Key**: Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. **Enable Gemini API**: Ensure the Gemini API is enabled for your project
3. **Add to Environment**: Include your API key in the frontend `.env` file

### 5. Start the Application

#### Start Backend Server
```bash
cd server
npm run dev
```

#### Start Frontend (in a new terminal)
```bash
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Usage Guide

### Getting Started
1. **Open the App**: Navigate to the camera view
2. **Take a Photo**: Capture ingredients or upload an existing image
3. **Generate Recipes**: AI will analyze and create 3 unique recipes
4. **Choose Recipe**: Select your preferred option for detailed instructions
5. **Start Cooking**: Enter live cooking mode for step-by-step guidance

### Subscription Management
1. **View Plans**: Click the Crown icon in the header
2. **Choose Plan**: Select Basic or Legend based on your needs
3. **Manage Account**: Click the Settings icon for subscription details
4. **Upgrade/Downgrade**: Change plans anytime from your account dashboard

### Daily Limits
- **Free Users**: 1 recipe per day
- **Basic Plan**: 2 recipes per day
- **Legend Plan**: Unlimited recipes
- **Reset Time**: Daily at midnight (local time)

## API Endpoints

### Health Check
- `GET /api/health` - Server status

### Stripe Integration
- `POST /api/stripe/create-customer` - Create new customer
- `POST /api/stripe/create-subscription` - Create subscription
- `GET /api/stripe/subscription/:id` - Get subscription details
- `POST /api/stripe/cancel-subscription` - Cancel subscription
- `GET /api/stripe/prices` - List available prices

## Development

### Project Structure
```
Recipe-Generator/
├── src/
│   ├── components/          # React components
│   ├── services/            # API services
│   └── App.js              # Main application
├── server/                  # Backend server
│   ├── server.js           # Express server
│   └── package.json        # Backend dependencies
├── public/                  # Static assets
└── package.json            # Frontend dependencies
```

### Key Components
- **CameraCapture**: Photo capture and upload functionality
- **RecipeGrid**: Display generated recipe options
- **RecipeDetail**: Comprehensive recipe information
- **LiveCookMode**: Interactive cooking guidance
- **PricingPlans**: Subscription plan selection
- **SubscriptionManager**: Account and usage management

### Styling
- **Tailwind CSS**: Utility-first CSS framework
- **Custom Components**: Reusable UI components with consistent styling
- **Responsive Design**: Mobile-first approach with responsive breakpoints

## Testing

### Frontend Testing
```bash
npm test
```

### Backend Testing
```bash
cd server
npm test
```

### Manual Testing
1. **Photo Capture**: Test camera functionality and image upload
2. **Recipe Generation**: Verify AI recipe creation
3. **Subscription Flow**: Test plan selection and management
4. **Daily Limits**: Verify usage tracking and restrictions

## Deployment

### Frontend (Netlify/Vercel)
1. Build the application: `npm run build`
2. Deploy the `build` folder to your hosting platform
3. Set environment variables in your hosting platform

### Backend (Heroku/Railway)
1. Set environment variables in your hosting platform
2. Deploy the `server` folder
3. Update frontend API URL to point to your deployed backend

## Troubleshooting

### Common Issues

#### Camera Not Working
- Ensure HTTPS in production (required for camera access)
   - Check browser permissions for camera access
- Try different browsers if issues persist

#### Recipe Generation Fails
- Verify Gemini API key is correct
- Check API quota and limits
- Ensure image format is supported (JPEG/PNG)

#### Stripe Integration Issues
- Verify Stripe API keys are correct
- Check Stripe dashboard for webhook configuration
- Ensure proper CORS configuration

#### Daily Limits Not Working
- Clear browser localStorage if testing
- Check server timezone configuration
- Verify subscription status in Stripe dashboard

### Support
For additional support or questions:
1. Check the troubleshooting section above
2. Review Stripe and Google Gemini documentation
3. Open an issue in the project repository

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- **Google Gemini AI** for recipe generation capabilities
- **Stripe** for payment processing and subscription management
- **Tailwind CSS** for the beautiful UI framework
- **React Community** for the excellent development tools
