// Demo recipes for testing - SHORT initial versions
export const demoRecipes = [
  {
    id: "1",
    title: "Creamy Mushroom Pasta",
    cookTime: 25,
    servingSize: 4,
    description: "Quick pasta with mushrooms in cream sauce.",
    ingredients: ["pasta", "mushrooms", "cream"],
    difficulty: "Easy"
  },
  {
    id: "2",
    title: "Grilled Vegetable Medley",
    cookTime: 20,
    servingSize: 6,
    description: "Simple grilled vegetables with herbs.",
    ingredients: ["bell peppers", "zucchini", "olive oil"],
    difficulty: "Easy"
  },
  {
    id: "3",
    title: "Herb-Crusted Chicken",
    cookTime: 35,
    servingSize: 4,
    description: "Baked chicken with herb coating.",
    ingredients: ["chicken breast", "breadcrumbs", "herbs"],
    difficulty: "Medium"
  }
];

export const demoDetailedRecipe = {
  id: "1",
  title: "Creamy Mushroom Pasta",
  cookTime: 25,
  servingSize: 4,
  description: "This is an exquisite Italian-inspired pasta dish that transforms simple ingredients into a restaurant-quality meal. The combination of earthy mushrooms, rich cream, and perfectly al dente pasta creates a symphony of flavors and textures. This recipe draws from traditional Northern Italian cuisine where cream-based sauces are celebrated for their silky richness and ability to showcase seasonal ingredients.",
  ingredients: [
    { item: "Pasta (Fettuccine or Pappardelle preferred)", amount: "400g (14 oz)", notes: "Use high-quality bronze-die pasta for better sauce adhesion. Fresh pasta can be substituted (reduce cooking time to 2-3 minutes). Avoid thin pasta like angel hair as it won't hold the sauce properly." },
    { item: "Mixed Mushrooms", amount: "500g (1.1 lbs)", notes: "Combination of cremini (250g), shiitake (150g), and oyster mushrooms (100g). Clean with damp paper towel, never wash. Slice cremini 1/4 inch thick, remove shiitake stems, tear oyster mushrooms by hand." },
    { item: "Heavy Cream (35% fat)", amount: "300ml (1.25 cups)", notes: "Must be heavy cream for stability. Don't substitute with milk or light cream as it will curdle. European-style cream preferred for richness." },
    { item: "Fresh Garlic", amount: "4 large cloves", notes: "Mince finely or use a microplane for even distribution. Fresh garlic only - no powder substitutes." },
    { item: "Parmigiano-Reggiano", amount: "150g (5 oz)", notes: "Freshly grated from a wedge. Aged 24 months minimum for best flavor. Grate using fine holes of box grater or microplane." },
    { item: "Extra Virgin Olive Oil", amount: "3 tablespoons", notes: "High-quality EVOO with low acidity. Used for sautéing - don't use your best finishing oil here." },
    { item: "Unsalted European Butter", amount: "2 tablespoons", notes: "European-style butter has higher fat content and better flavor. Cut into small cubes for quick melting." },
    { item: "Fresh Italian Parsley", amount: "1/2 cup", notes: "Flat-leaf only, finely chopped. Reserve some whole leaves for garnish." },
    { item: "Dry White Wine", amount: "100ml (1/3 cup)", notes: "Pinot Grigio or Sauvignon Blanc. Must be dry - avoid cooking wines with added salt." },
    { item: "Sea Salt", amount: "To taste", notes: "Fine sea salt for seasoning. Kosher salt works but use 25% more." },
    { item: "Fresh Black Pepper", amount: "To taste", notes: "Freshly cracked from whole peppercorns. Pre-ground pepper lacks potency." },
    { item: "Fresh Thyme", amount: "1 tablespoon", notes: "Strip leaves from stems. Can substitute with 1 tsp dried thyme if necessary." }
  ],
  instructions: [
    {
      step: 1,
      instruction: "Fill a large, heavy-bottomed pot (at least 6 quarts) with 4-5 liters of water. Add 2 tablespoons of coarse salt and bring to a rolling boil over high heat. The water should taste like mild seawater.",
      time: "8-10 minutes",
      tips: "Use plenty of water to prevent pasta from sticking. Salt the water generously - this is your only chance to season the pasta itself. The pot should be large enough that pasta moves freely when stirred."
    },
    {
      step: 2,
      instruction: "While water heats, prepare your mise en place: clean and slice mushrooms, mince garlic, grate cheese, and measure all ingredients. This dish cooks quickly once started, so preparation is crucial.",
      time: "10 minutes",
      tips: "Professional tip: arrange ingredients in small bowls in order of use. Clean mushrooms with damp paper towel only - never wash as they absorb water and won't brown properly."
    },
    {
      step: 3,
      instruction: "Heat a large, heavy-bottomed skillet (12-inch minimum) or sauté pan over medium-high heat. Add olive oil and let it heat until it shimmers but doesn't smoke - approximately 350°F (175°C).",
      time: "2-3 minutes",
      tips: "The pan must be large enough to accommodate all mushrooms in a single layer. If your pan is too small, cook mushrooms in batches. Cast iron or stainless steel pans work best for browning."
    },
    {
      step: 4,
      instruction: "Add mushrooms to the hot pan in a single layer. Don't stir for the first 3-4 minutes - let them develop a deep golden-brown crust. You should hear active sizzling immediately.",
      time: "3-4 minutes",
      tips: "Resist the urge to move the mushrooms! The initial searing creates complex flavors through the Maillard reaction. Mushrooms will release moisture initially, then start browning as it evaporates."
    },
    {
      step: 5,
      instruction: "Stir mushrooms and continue cooking until all sides are golden brown and they've released most of their moisture. Season with salt and pepper. The pan should look almost dry.",
      time: "4-5 minutes",
      tips: "Mushrooms are done when they're deeply caramelized and have reduced in volume by about half. If there's excess liquid, increase heat briefly to evaporate it completely."
    },
    {
      step: 6,
      instruction: "Add minced garlic to the mushrooms and sauté for 30-60 seconds until fragrant. Add fresh thyme and stir to combine. The garlic should sizzle gently but not brown.",
      time: "30-60 seconds",
      tips: "Watch the garlic carefully - it goes from perfect to burnt very quickly. If it starts browning too fast, remove the pan from heat temporarily. The residual heat will continue cooking it gently."
    },
    {
      step: 7,
      instruction: "Pour in white wine to deglaze the pan, scraping up any browned bits from the bottom with a wooden spoon. Let the wine reduce by half, concentrating its flavor.",
      time: "2-3 minutes",
      tips: "The wine will create steam and sizzle dramatically - this is normal. The browned bits (fond) add tremendous flavor, so scrape thoroughly. The alcohol will cook off, leaving concentrated flavor."
    },
    {
      step: 8,
      instruction: "Add the pasta to the boiling water and cook according to package directions minus 1 minute (it will finish cooking in the sauce). Stir immediately to prevent sticking, then occasionally during cooking.",
      time: "Time varies by pasta type",
      tips: "Start testing pasta 1-2 minutes before package time. It should be al dente - firm to the bite with no chalky center. Reserve 1 cup of pasta water before draining."
    },
    {
      step: 9,
      instruction: "Reduce heat under the mushroom pan to medium-low. Add heavy cream and bring to a gentle simmer. The cream should bubble lightly around the edges but not boil vigorously.",
      time: "2-3 minutes",
      tips: "Don't let the cream boil hard or it may curdle. If it starts to break, remove from heat and whisk in a tablespoon of cold cream to stabilize it."
    },
    {
      step: 10,
      instruction: "Add butter to the cream sauce and swirl the pan to incorporate. This technique (monter au beurre) will give the sauce a glossy, restaurant-quality finish.",
      time: "1 minute",
      tips: "The butter should melt smoothly into the cream, creating a silky emulsion. If the butter separates, whisk vigorously or add a splash of pasta water to re-emulsify."
    },
    {
      step: 11,
      instruction: "Using tongs or a pasta fork, transfer the drained pasta directly to the sauce pan. Add half the grated Parmigiano-Reggiano and toss vigorously to combine, creating a creamy emulsion.",
      time: "1-2 minutes",
      tips: "The starch from the pasta water will help bind the sauce. If the sauce seems too thick, add pasta water 1/4 cup at a time. The pasta should be well-coated but not swimming in sauce."
    },
    {
      step: 12,
      instruction: "Remove from heat and add most of the fresh parsley, reserving some for garnish. Toss one final time and taste for seasoning. Adjust salt, pepper, and add more cheese if desired.",
      time: "1 minute",
      tips: "The pasta will continue to absorb sauce, so it should look slightly loose in the pan. Season carefully - the Parmigiano is already salty. Fresh herbs added off heat retain their bright flavor and color."
    },
    {
      step: 13,
      instruction: "Serve immediately in warmed bowls, garnishing with remaining cheese, fresh parsley, and a few cracks of black pepper. Drizzle with high-quality olive oil if desired.",
      time: "2 minutes",
      tips: "Warm the serving bowls in a 200°F oven for 5 minutes before plating. This keeps the pasta warm longer. Serve with additional cheese and pepper at the table."
    }
  ],
  tips: [
    "PASTA WATER SECRET: The starchy, salty pasta water is liquid gold for sauce making. It helps bind oil and cream into a silky emulsion while adding body to the sauce. Always reserve at least 1 cup before draining.",
    "MUSHROOM MASTERY: Never wash mushrooms as they're like sponges. Clean with damp paper towels. For maximum flavor, let them brown undisturbed first - this creates complex umami flavors through caramelization.",
    "CREAM SAUCE SCIENCE: Heavy cream can handle heat better than milk, but avoid rapid boiling which can cause separation. If your sauce breaks, remove from heat and whisk in cold cream to re-emulsify.",
    "CHEESE INCORPORATION: Add cheese off heat or on very low heat to prevent clumping. The residual heat and pasta water will melt it smoothly. Always use freshly grated cheese - pre-grated contains anti-caking agents that prevent smooth melting.",
    "TIMING IS EVERYTHING: This dish waits for no one. Have everything prepped and ready before you start cooking. The pasta should go into the sauce the moment it's drained for best texture and temperature.",
    "PROFESSIONAL FINISHING: The mantecatura (vigorous tossing with cheese and pasta water) is what creates the glossy, cohesive sauce that coats each strand of pasta perfectly - this is the secret of Italian restaurants."
  ],
  servingSuggestions: "Serve immediately in warmed ceramic bowls with additional Parmigiano-Reggiano and a pepper mill at the table. Accompany with a simple arugula salad dressed with lemon and extra virgin olive oil to cut through the richness. For wine, choose a crisp white like Soave, Pinot Grigio from Alto Adige, or a light Chardonnay. Complete the meal with crusty Italian bread and finish with a simple dessert like panna cotta or fresh berries. This dish is perfect for intimate dinners and showcases how simple ingredients, when treated with respect and proper technique, can create an extraordinary culinary experience."
};
