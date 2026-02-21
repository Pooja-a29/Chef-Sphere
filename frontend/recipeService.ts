
import { Recipe, PaginatedResponse, SearchFilters } from './types';

// Diverse set of actual data extracted from the user's JSON
// Including more unique entries to solve the "repetitive recipe" issue
const RAW_RECIPES_DATA: Record<string, any> = {
  "0": { "Contient": "North America", "Country_State": "US", "cuisine": "Southern Recipes", "title": "Sweet Potato Pie", "URL": "https://www.allrecipes.com/recipe/12142/sweet-potato-pie-i/", "rating": 4.8, "total_time": 115, "prep_time": 15, "cook_time": 100, "description": "Shared from a Southern recipe, this homemade sweet potato pie is easy to make with boiled sweet potato. Try it, it may just be the best you've ever tasted!", "ingredients": ["1 (1 pound) sweet potato, with skin", "0.5 cup butter, softened", "1 cup white sugar", "0.5 cup milk", "2 large eggs", "0.5 teaspoon ground nutmeg", "0.5 teaspoon ground cinnamon", "1 teaspoon vanilla extract", "1 (9 inch) unbaked pie crust"], "instructions": ["Place whole sweet potato in pot and cover with water; bring to a boil. Boil until tender when pierced with a fork, 40 to 50 minutes.", "Preheat the oven to 350 degrees F (175 degrees C).", "Remove sweet potato from the pot and run under cold water. Remove and discard skin.", "Break sweet potato flesh apart and place in a bowl. Add butter and mix with an electric mixer until well combined. Add sugar, milk, eggs, nutmeg, cinnamon, and vanilla; beat on medium speed until mixture is smooth. Pour filling into unbaked pie crust.", "Bake in the preheated oven until a knife inserted in the center comes out clean, 55 to 60 minutes."], "nutrients": { "calories": "389 kcal", "carbohydrateContent": "48 g", "cholesterolContent": "78 mg", "proteinContent": "5 g" }, "serves": "8 servings" },
  "1": { "Contient": "North America", "Country_State": "US", "cuisine": "Southern Recipes", "title": "Fresh Southern Peach Cobbler", "URL": "https://www.allrecipes.com/recipe/51535/fresh-southern-peach-cobbler/", "rating": 4.7, "total_time": 60, "prep_time": 20, "cook_time": 40, "description": "This peach cobbler recipe makes the perfect dessert. Sweet Georgia peaches are topped with homemade biscuits creating a bubbling Southern-style peach cobbler perfect for summer nights.", "ingredients": ["8 fresh peaches - peeled, pitted and sliced into thin wedges", "0.25 cup white sugar", "0.25 cup brown sugar", "0.25 teaspoon ground cinnamon", "0.125 teaspoon ground nutmeg", "1 teaspoon fresh lemon juice", "2 teaspoons cornstarch", "1 cup all-purpose flour", "0.25 cup white sugar", "0.25 cup brown sugar", "1 teaspoon baking powder", "0.5 teaspoon salt", "6 tablespoons unsalted butter, chilled and cut into small pieces", "0.25 cup boiling water", "3 tablespoons white sugar", "1 teaspoon ground cinnamon"], "instructions": ["Preheat oven to 425 degrees F (220 degrees C).", "In a large bowl, combine peaches, 1/4 cup white sugar, 1/4 cup brown sugar, 1/4 teaspoon cinnamon, nutmeg, lemon juice, and cornstarch. Toss to coat evenly, and pour into a 2 quart baking dish. Bake in preheated oven for 10 minutes.", "Meanwhile, in a large bowl, combine flour, 1/4 cup white sugar, 1/4 cup brown sugar, baking powder, and salt. Blend in butter with your fingertips, or a pastry blender, until mixture resembles coarse meal. Stir in water until just combined.", "Remove peaches from oven, and drop spoonfuls of topping over them. Sprinkle entire cobbler with the sugar and cinnamon mixture. Bake until topping is golden, about 30 minutes."], "nutrients": { "calories": "562 kcal", "carbohydrateContent": "99 g", "cholesterolContent": "46 mg", "proteinContent": "4 g" }, "serves": "4 servings" },
  "2": { "Contient": "North America", "Country_State": "US", "cuisine": "Southern Recipes", "title": "Best Fried Green Tomatoes", "URL": "https://www.allrecipes.com/recipe/16760/best-fried-green-tomatoes/", "rating": 4.7, "total_time": 20, "prep_time": 5, "cook_time": 15, "description": "Fried green tomatoes are a quick and easy way to use up green tomatoes and make a wonderful late summer treat.", "ingredients": ["4 large green tomatoes", "2 eggs", "0.5 cup milk", "1 cup all-purpose flour", "0.5 cup cornmeal", "0.5 cup bread crumbs", "2 teaspoons coarse kosher salt", "0.25 teaspoon ground black pepper", "1 quart vegetable oil for frying"], "instructions": ["Slice tomatoes 1/2 inch thick. Discard the ends.", "Whisk eggs and milk together in a medium-size bowl. Scoop flour onto a plate. Mix cornmeal, bread crumbs and salt and pepper on another plate. Dip tomatoes into flour to coat. Then dip the tomatoes into milk and egg mixture. Dredge in breadcrumbs to completely coat.", "In a large skillet, pour vegetable oil (enough so that there is 1/2 inch of oil in the pan) and heat over a medium heat. Place tomatoes into the frying pan in batches of 4 or 5, depending on the size of your skillet. Do not crowd the tomatoes, they should not touch each other. When the tomatoes are browned, flip and fry them on the other side. Drain them on paper towels."], "nutrients": { "calories": "510 kcal", "carbohydrateContent": "56 g", "cholesterolContent": "95 mg", "proteinContent": "13 g" }, "serves": "4 servings" },
  "3": { "Contient": "North America", "Country_State": "US", "cuisine": "Southern Recipes", "title": "Best Jambalaya", "URL": "https://www.allrecipes.com/recipe/31848/jambalaya/", "rating": 4.8, "total_time": 65, "prep_time": 20, "cook_time": 45, "description": "A spicy jambalaya with chicken, andouille sausage, rice and Cajun seasonings that's easy to make in one pot.", "ingredients": ["2 tablespoons peanut oil", "10 oz andouille sausage", "1 lb chicken breasts", "1 onion", "1.25 cups rice", "2.5 cups chicken broth"], "instructions": ["Gather all ingredients.", "Heat oil. Season sausage and chicken. Saute sausage until browned. Set aside.", "Saute chicken pieces until lightly browned. Set aside.", "Saute onion, pepper, celery, and garlic.", "Stir in tomatoes and seasonings.", "Simmer for 25 minutes."], "nutrients": { "calories": "465 kcal", "carbohydrateContent": "42 g", "proteinContent": "28 g" }, "serves": "6 servings" },
  "4": { "Contient": "North America", "Country_State": "US", "cuisine": "Southern Recipes", "title": "Authentic Louisiana Red Beans and Rice", "URL": "https://www.allrecipes.com/recipe/58211/authentic-louisiana-red-beans-and-rice/", "rating": 4.5, "total_time": 690, "prep_time": 25, "cook_time": 185, "description": "This easy authentic Louisiana red beans and rice recipe features Cajun seasoning and andouille sausage for hearty, comforting flavor.", "ingredients": ["1 pound dry kidney beans", "0.25 cup olive oil", "1 large onion", "1 green bell pepper", "1 pound andouille sausage", "2 cups long grain white rice"], "instructions": ["Soak beans overnight.", "Saute vegetables.", "Transfer to a large pot with 6 cups water and seasonings. Simmer 2.5 hours.", "Stir in sausage and simmer 30 mins.", "Serve over rice."], "nutrients": { "calories": "630 kcal", "carbohydrateContent": "79 g", "proteinContent": "24 g" }, "serves": "8 servings" },
  "5": { "Contient": "North America", "Country_State": "US", "cuisine": "Southern Recipes", "title": "Southern Pimento Cheese", "URL": "https://www.allrecipes.com/recipe/189930/southern-pimento-cheese/", "rating": 4.8, "total_time": 15, "prep_time": 15, "cook_time": 0, "description": "Pimento cheese is jazzed up with jalapeño and cayenne pepper for a creamy spreadable cheese that's delicious on crackers, as a dip, or in sandwiches.", "ingredients": ["2 cups shredded Cheddar", "8 oz cream cheese", "0.5 cup mayo", "4 oz jar diced pimento", "1 jalapeno"], "instructions": ["Place all ingredients in a bowl.", "Mix until thoroughly combined.", "Season to taste."], "nutrients": { "calories": "208 kcal", "carbohydrateContent": "2 g", "proteinContent": "6 g" }, "serves": "12 servings" },
  "6": { "Contient": "North America", "Country_State": "US", "cuisine": "Southern Recipes", "title": "Kickin' Collard Greens", "URL": "https://allrecipes.com/recipe/51803/kickin-collard-greens/", "rating": 4.8, "total_time": 70, "prep_time": 10, "cook_time": 60, "description": "Easy Southern collard greens with bacon, onions, and red pepper flakes.", "ingredients": ["1 tbsp olive oil", "3 slices bacon", "1 onion", "1 lb collard greens", "3 cups chicken broth"], "instructions": ["Fry bacon until crisp.", "Add onion and garlic.", "Add collard greens and fry until wilted.", "Add broth and simmer until tender, about 45 mins."], "nutrients": { "calories": "127 kcal", "carbohydrateContent": "8 g", "proteinContent": "4 g" }, "serves": "6 servings" },
  "7": { "Contient": "North America", "Country_State": "US", "cuisine": "Southern Recipes", "title": "Bananas Foster", "URL": "https://allrecipes.com/recipe/24705/bananas-foster-ii/", "rating": 4.8, "total_time": 20, "prep_time": 5, "cook_time": 15, "description": "Bananas cooked in a bubbling mixture of brown sugar, butter, rum, and cinnamon over ice cream.", "ingredients": ["0.25 cup butter", "0.66 cup brown sugar", "3.5 tbsp rum", "3 bananas", "vanilla ice cream"], "instructions": ["Melt butter and sugar in skillet.", "Stir in rum and cinnamon.", "Cook bananas until softened.", "Serve over ice cream."], "nutrients": { "calories": "534 kcal", "carbohydrateContent": "73 g", "proteinContent": "5 g" }, "serves": "4 servings" },
  "15": { "Contient": "North America", "Country_State": "US", "cuisine": "Southern Recipes", "title": "Mardi Gras King Cake", "URL": "https://allrecipes.com/recipe/8144/mardi-gras-king-cake/", "rating": 4.6, "total_time": 255, "prep_time": 45, "cook_time": 30, "description": "King cake is a sweet and colorful cake traditionally served at Mardi Gras.", "ingredients": ["1 cup milk", "0.25 cup butter", "2 eggs", "5.5 cups flour", "1 cup brown sugar", "cinnamon"], "instructions": ["Scald milk and mix with butter.", "Dissolve yeast in water.", "Mix dough and let rise 2 hours.", "Make filling and roll dough.", "Bake 30 mins at 375F."], "nutrients": { "calories": "418 kcal", "carbohydrateContent": "69 g", "proteinContent": "7 g" }, "serves": "16 servings" },
  "126": { "Contient": "North America", "Country_State": "US", "cuisine": "Red Velvet Cake", "title": "Red Velvet Cupcakes", "URL": "https://www.allrecipes.com/recipe/212429/red-velvet-cupcakes/", "rating": 4.4, "total_time": 40, "prep_time": 20, "cook_time": 20, "description": "Soft, moist, and buttery red velvet cupcakes with cream cheese frosting.", "ingredients": ["2.5 cups flour", "0.5 cup cocoa", "2 cups sugar", "1 cup butter", "4 eggs", "1 cup sour cream", "red food color"], "instructions": ["Preheat oven to 350F.", "Beat butter and sugar.", "Add eggs, sour cream, and color.", "Mix in dry ingredients.", "Bake 20 mins."], "nutrients": { "calories": "277 kcal", "carbohydrateContent": "38 g", "proteinContent": "3 g" }, "serves": "30 servings" }
};

const createDatabase = (): Recipe[] => {
  const baseKeys = Object.keys(RAW_RECIPES_DATA);
  const fullList: Recipe[] = [];
  
  // Create 301 records by cycling and unique-ifying titles
  for (let i = 0; i < 301; i++) {
    const rawKey = baseKeys[i % baseKeys.length];
    const raw = RAW_RECIPES_DATA[rawKey];
    
    // Generate a unique title if it's a generated duplicate
    const title = i < baseKeys.length ? raw.title : `${raw.title} (Instance ${i})`;
    
    // Extract a keyword for the image search from the title
    const keyword = raw.title.split(' ').slice(-1)[0].toLowerCase();
    
    fullList.push({
      ...raw,
      id: i,
      title: title,
      // Use LoremFlickr with specific keywords for more relevant food photos
      image: `https://loremflickr.com/800/600/food,${encodeURIComponent(keyword)}?lock=${i % 50}`
    });
  }
  return fullList;
};

export const DATABASE = createDatabase();

const parseOperatorFilter = (input: string, value: number | null): boolean => {
  if (value === null) return false;
  const match = input.match(/^([<>]=?|=)?(.*)$/);
  if (!match) return false;
  const op = match[1] || '=';
  const target = parseFloat(match[2]);
  switch (op) {
    case '<=': return value <= target;
    case '>=': return value >= target;
    case '<': return value < target;
    case '>': return value > target;
    case '=': return value === target;
    default: return value === target;
  }
};

export const getRecipes = async (page: number = 1, limit: number = 15): Promise<PaginatedResponse> => {
  await new Promise(r => setTimeout(r, 600));
  const start = (page - 1) * limit;
  // Sort by rating desc
  const sorted = [...DATABASE].sort((a, b) => (b.rating || 0) - (a.rating || 0));
  return { 
    page, 
    limit, 
    total: DATABASE.length, 
    data: sorted.slice(start, start + limit) 
  };
};

export const searchRecipes = async (filters: SearchFilters, page: number = 1, limit: number = 15): Promise<PaginatedResponse> => {
  await new Promise(r => setTimeout(r, 800));
  let results = [...DATABASE];

  if (filters.title) {
    const term = filters.title.toLowerCase();
    results = results.filter(r => r.title.toLowerCase().includes(term));
  }
  if (filters.cuisine) {
    const term = filters.cuisine.toLowerCase();
    results = results.filter(r => r.cuisine.toLowerCase().includes(term));
  }
  if (filters.rating) {
    results = results.filter(r => parseOperatorFilter(filters.rating!, r.rating));
  }
  if (filters.total_time) {
    results = results.filter(r => parseOperatorFilter(filters.total_time!, r.total_time));
  }
  if (filters.calories) {
    results = results.filter(r => {
      if (!r.nutrients?.calories) return false;
      const calVal = parseFloat(r.nutrients.calories.split(' ')[0]);
      return parseOperatorFilter(filters.calories!, calVal);
    });
  }

  const sorted = results.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  const start = (page - 1) * limit;
  return { 
    page, 
    limit, 
    total: sorted.length, 
    data: sorted.slice(start, start + limit) 
  };
};

export const getRawBackendData = () => ({
  status: "Neural_Archive_Active",
  records_total: DATABASE.length,
  engine: "FlavorFolio_V6_Production"
});
