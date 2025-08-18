import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(process.env.REACT_APP_GEMINI_API_KEY);

// Recipe generation prompt - generates SHORT initial recipes
const RECIPE_GENERATION_PROMPT = `
You are a professional chef and recipe creator. Analyze the ingredients in the image and create 3 unique, delicious recipes.

IMPORTANT: Keep the initial recipes VERY SHORT and simple - just the basic concept. The detailed version will be generated separately.

For each recipe, provide:
1. A creative, appetizing title (keep it concise)
2. Cook time (in minutes)
3. Serving size (number of people)
4. A VERY brief description (1-2 sentences maximum)
5. A short list of main ingredients (3-5 items)
6. Difficulty level

Format the response as a JSON array with this structure:
[
  {
    "id": "unique-id-1",
    "title": "Recipe Title",
    "cookTime": 30,
    "servingSize": 4,
    "description": "Very brief description in 1-2 sentences",
    "ingredients": ["main ingredient 1", "main ingredient 2", "main ingredient 3"],
    "difficulty": "Easy/Medium/Hard"
  }
]

Keep it simple and concise - the detailed version will be generated when the user selects a recipe.
`;

// Simple recipe prompt - generates a simple recipe
const SIMPLE_RECIPE_PROMPT = `

You are a professional chef and recipe creator. Analyze the ingredients in the image and create a simple recipe.

IMPORTANT: Keep the recipe VERY SHORT and simple - just the basic concept. The detailed version will be generated separately.

For the recipe, provide:
1. A creative, appetizing title (keep it concise)
2. Cook time (in minutes)
3. Serving size (number of people)
4. A VERY brief description (1-2 sentences maximum) for each step of the recipe.
6. Difficulty level
`;



// Detailed recipe prompt - generates VERY comprehensive instructions
const DETAILED_RECIPE_PROMPT = `

You are a world-class professional chef creating an EXTREMELY DETAILED, comprehensive recipe guide. 

Based on the simple recipe provided, create an exhaustive cooking guide that includes:

1. A comprehensive ingredients list with exact quantities, brands, and detailed notes
2. VERY detailed step-by-step cooking instructions (aim for 8-15 steps minimum)
3. Advanced cooking tips and professional techniques for each step
4. Precise timing estimates for each step
5. Detailed serving suggestions with presentation tips
6. Multiple variations and substitutions
7. Professional kitchen tips and troubleshooting advice

Format the response as JSON with this structure:
{
  "id": "recipe-id",
  "title": "Recipe Title",
  "cookTime": 30,
  "servingSize": 4,
  "description": "Very detailed, comprehensive description explaining the dish's origins, flavor profile, and what makes it special (3-4 sentences minimum)",
  "ingredients": [
    {
      "item": "exact ingredient name",
      "amount": "precise quantity with units",
      "notes": "detailed notes about quality, alternatives, preparation tips"
    }
  ],
  "instructions": [
    {
      "step": 1,
      "instruction": "Extremely detailed step description with specific techniques, temperatures, visual cues, and what to expect",
      "time": "precise time estimate",
      "tips": "Professional tips, common mistakes to avoid, and expert techniques for this specific step"
    }
  ],
  "tips": [
    "Advanced cooking tip 1 with specific techniques",
    "Professional advice 2 with industry secrets",
    "Expert recommendation 3 with detailed explanations"
  ],
  "servingSuggestions": "Comprehensive serving and presentation guide with plating techniques, garnish suggestions, wine pairings, and complete meal recommendations"
}

Make the instructions EXTREMELY detailed:
- Include specific temperatures, timings, and visual cues
- Provide professional cooking techniques and trade secrets
- Explain the science behind each step when relevant
- Include troubleshooting tips for common problems
- Add multiple pro tips for each major step
- Be comprehensive enough for a complete beginner to follow
- Include restaurant-quality presentation advice
`;

export const generateRecipes = async (imageData) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    
    // Convert base64 image to Uint8Array for Gemini
    const imageBytes = Uint8Array.from(atob(imageData.split(',')[1]), c => c.charCodeAt(0));
    
    const result = await model.generateContent([
      RECIPE_GENERATION_PROMPT,
      {
        inlineData: {
          data: imageData.split(',')[1],
          mimeType: "image/jpeg"
        }
      }
    ]);
    
    const response = await result.response;
    const text = response.text();
    
    // Extract JSON from the response
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    } else {
      throw new Error('Invalid response format from Gemini API');
    }
  } catch (error) {
    console.error('Error generating recipes:', error);
    throw error;
  }
};

export const generateSimpleRecipe = async (recipe) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    
    const prompt = `${SIMPLE_RECIPE_PROMPT}\n\nRecipe to expand: ${JSON.stringify(recipe)}`;
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Extract JSON from the response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    } else {
      throw new Error('Invalid response format from Gemini API');
    }
  } catch (error) {
    console.error('Error generating detailed recipe:', error);
    throw error;
  }
};


export const generateDetailedRecipe = async (recipe) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    
    const prompt = `${DETAILED_RECIPE_PROMPT}\n\nRecipe to expand: ${JSON.stringify(recipe)}`;
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Extract JSON from the response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    } else {
      throw new Error('Invalid response format from Gemini API');
    }
  } catch (error) {
    console.error('Error generating detailed recipe:', error);
    throw error;
  }
};

// Mock data for development/testing when API key is not available
export const generateMockRecipes = () => {
  return [
    {
      id: "1",
      title: "Creamy Mushroom Pasta",
      cookTime: 25,
      servingSize: 4,
      description: "A rich and creamy pasta dish with sautéed mushrooms and herbs",
      imageDescription: "A beautiful plate of creamy pasta with golden brown mushrooms, garnished with fresh parsley and grated parmesan cheese",
      ingredients: ["pasta", "mushrooms", "cream", "garlic", "parmesan"],
      difficulty: "Easy"
    },
    {
      id: "2",
      title: "Grilled Vegetable Medley",
      cookTime: 20,
      servingSize: 6,
      description: "Colorful grilled vegetables with a light herb dressing",
      imageDescription: "A vibrant platter of grilled vegetables including bell peppers, zucchini, eggplant, and cherry tomatoes arranged beautifully",
      ingredients: ["bell peppers", "zucchini", "eggplant", "tomatoes", "olive oil"],
      difficulty: "Easy"
    },
    {
      id: "3",
      title: "Herb-Crusted Chicken",
      cookTime: 35,
      servingSize: 4,
      description: "Juicy chicken breast with a crispy herb and breadcrumb coating",
      imageDescription: "Golden brown chicken breast with a crispy herb crust, served on a white plate with fresh herbs and lemon wedges",
      ingredients: ["chicken breast", "breadcrumbs", "herbs", "lemon", "garlic"],
      difficulty: "Medium"
    }
  ];
};

export const generateMockDetailedRecipe = (recipe) => {
  return {
    ...recipe,
    ingredients: [
      { item: "Pasta", amount: "400g", notes: "Any type of pasta works" },
      { item: "Mushrooms", amount: "300g", notes: "Sliced" },
      { item: "Heavy cream", amount: "200ml", notes: "Full fat for best results" },
      { item: "Garlic", amount: "3 cloves", notes: "Minced" },
      { item: "Parmesan cheese", amount: "100g", notes: "Freshly grated" }
    ],
    instructions: [
      {
        step: 1,
        instruction: "Bring a large pot of salted water to boil and cook pasta according to package instructions",
        time: "10-12 minutes",
        tips: "Reserve 1 cup of pasta water for later use"
      },
      {
        step: 2,
        instruction: "While pasta cooks, heat olive oil in a large skillet over medium heat",
        time: "2 minutes",
        tips: "Use a large skillet to avoid overcrowding"
      },
      {
        step: 3,
        instruction: "Add minced garlic and sauté until fragrant, about 1 minute",
        time: "1 minute",
        tips: "Don't let garlic burn - it becomes bitter"
      }
    ],
    tips: [
      "Always salt your pasta water - it should taste like seawater",
      "Don't rinse pasta after cooking - the starch helps sauce stick",
      "Add pasta water gradually to achieve the perfect consistency"
    ],
    servingSuggestions: "Serve hot with extra parmesan cheese and fresh parsley. Pair with a crisp green salad and crusty bread."
  };
};
