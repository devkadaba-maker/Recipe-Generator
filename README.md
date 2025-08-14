# Smart Cooking App 🍳

A React-based cooking application that uses Google's Gemini AI to generate personalized recipes from ingredient photos. The app provides a complete cooking experience from ingredient recognition to step-by-step cooking guidance.

## Features ✨

### 📸 **Ingredient Recognition**
- Take photos of ingredients using your device camera
- Upload existing photos as an alternative
- Switch between front and back cameras
- AI-powered ingredient analysis

### 🍽️ **Recipe Generation**
- Generate 3 unique recipes based on your ingredients
- Each recipe includes:
  - Creative title and description
  - Cook time and serving size
  - Difficulty level
  - Key ingredients list
  - Visual recipe representation

### 📖 **Recipe Details**
- Comprehensive ingredient lists with quantities
- Step-by-step cooking instructions
- Pro cooking tips and techniques
- Serving suggestions
- Estimated timing for each step

### 👨‍🍳 **Live Cooking Mode**
- Interactive step-by-step cooking guidance
- Progress tracking with visual indicators
- Customizable cooking timers
- Step completion tracking
- Navigation between steps
- Quick timer presets (5, 10, 15 minutes)

## Tech Stack 🛠️

- **Frontend**: React 18, Tailwind CSS
- **AI Integration**: Google Gemini API
- **Camera**: React Webcam
- **Icons**: Lucide React
- **Styling**: Custom CSS with Tailwind utilities

## Prerequisites 📋

- Node.js (v16 or higher)
- npm or yarn
- Google Gemini API key

## Setup Instructions 🚀

### 1. Clone and Install Dependencies

```bash
# Navigate to the project directory
cd smart-cooking-app

# Install dependencies
npm install
```

### 2. Configure Gemini API

1. Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a `.env` file in the root directory:

```env
REACT_APP_GEMINI_API_KEY=your_actual_api_key_here
```

### 3. Start the Development Server

```bash
npm start
```

The app will open in your browser at `http://localhost:3000`

## Usage Guide 📱

### Taking Photos
1. **Camera Mode**: Use your device camera to capture ingredients
2. **Upload Mode**: Upload existing photos from your device
3. **Tips**: Ensure good lighting and include all ingredients in frame

### Recipe Generation
1. After taking a photo, the AI analyzes your ingredients
2. Three unique recipes are generated with:
   - Recipe titles and descriptions
   - Cook times and serving sizes
   - Difficulty levels
   - Key ingredients

### Recipe Details
1. Click on any recipe card to view detailed information
2. Review ingredients, instructions, and cooking tips
3. Click "Start Cooking Now" to enter live cooking mode

### Live Cooking Mode
1. **Step Navigation**: Use Previous/Next buttons or click on step numbers
2. **Timers**: Add custom timers or use quick presets
3. **Progress Tracking**: Mark steps as complete and track overall progress
4. **Tips**: Each step includes helpful cooking tips and timing estimates

## API Integration 🔌

The app integrates with Google's Gemini API for:
- **Image Analysis**: Ingredient recognition from photos
- **Recipe Generation**: Creating unique recipes based on ingredients
- **Detailed Instructions**: Expanding basic recipes into comprehensive cooking guides

### API Endpoints Used
- `gemini-pro-vision`: For image analysis and recipe generation
- `gemini-pro`: For detailed recipe expansion

## Project Structure 📁

```
src/
├── components/
│   ├── CameraCapture.js      # Camera and photo capture
│   ├── Header.js             # App header and navigation
│   ├── RecipeGrid.js         # Recipe display grid
│   ├── RecipeDetail.js       # Detailed recipe view
│   └── LiveCookMode.js       # Interactive cooking mode
├── services/
│   └── geminiService.js      # Gemini API integration
├── App.js                    # Main app component
├── index.js                  # React entry point
└── index.css                 # Global styles and Tailwind
```

## Customization 🎨

### Styling
- Modify `tailwind.config.js` for color schemes and custom styles
- Update `src/index.css` for global styles and component classes
- Customize component-specific styles in individual component files

### API Prompts
- Edit prompts in `src/services/geminiService.js` to modify:
  - Recipe generation behavior
  - Instruction detail level
  - Output format preferences

## Troubleshooting 🔧

### Common Issues

1. **Camera Not Working**
   - Ensure HTTPS connection (required for camera access)
   - Check browser permissions for camera access
   - Try refreshing the page

2. **API Errors**
   - Verify your Gemini API key is correct
   - Check API quota and billing status
   - Ensure proper environment variable setup

3. **Build Issues**
   - Clear `node_modules` and reinstall dependencies
   - Check Node.js version compatibility
   - Verify all required dependencies are installed

### Performance Tips
- Use high-quality photos for better ingredient recognition
- Close other browser tabs to free up memory
- Ensure stable internet connection for API calls

## Contributing 🤝

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License 📄

This project is open source and available under the [MIT License](LICENSE).

## Support 💬

For support or questions:
- Create an issue in the GitHub repository
- Check the troubleshooting section above
- Review the API documentation for Gemini integration

---

**Happy Cooking! 🎉**

Transform your ingredients into delicious meals with the power of AI and this smart cooking companion.
# Recipe-Generator
