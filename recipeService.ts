import { Recipe, PaginatedResponse, SearchFilters } from './types';

// Raw data subset from the provided JSON (cleaned to match requirements)
const RAW_RECIPES_DATA: Record<string, any> = {
  "0": { "Contient": "North America", "Country_State": "US", "cuisine": "Southern Recipes", "title": "Sweet Potato Pie", "URL": "https://www.allrecipes.com/recipe/12142/sweet-potato-pie-i/", "rating": 4.8, "total_time": 115, "prep_time": 15, "cook_time": 100, "description": "Shared from a Southern recipe, this homemade sweet potato pie is easy to make with boiled sweet potato. Try it, it may just be the best you've ever tasted!", "ingredients": ["1 (1 pound) sweet potato, with skin", "0.5 cup butter, softened", "1 cup white sugar", "0.5 cup milk", "2 large eggs", "0.5 teaspoon ground nutmeg", "0.5 teaspoon ground cinnamon", "1 teaspoon vanilla extract", "1 (9 inch) unbaked pie crust"], "instructions": ["Place whole sweet potato in pot and cover with water; bring to a boil. Boil until tender when pierced with a fork, 40 to 50 minutes.", "Preheat the oven to 350 degrees F (175 degrees C).", "Remove sweet potato from the pot and run under cold water. Remove and discard skin.", "Break sweet potato flesh apart and place in a bowl. Add butter and mix with an electric mixer until well combined. Add sugar, milk, eggs, nutmeg, cinnamon, and vanilla; beat on medium speed until mixture is smooth. Pour filling into unbaked pie crust.", "Bake in the preheated oven until a knife inserted in the center comes out clean, 55 to 60 minutes.", "Remove from the oven and let cool before serving."], "nutrients": { "calories": "389 kcal", "carbohydrateContent": "48 g", "cholesterolContent": "78 mg", "fiberContent": "3 g", "proteinContent": "5 g", "saturatedFatContent": "10 g", "sodiumContent": "254 mg", "sugarContent": "28 g", "fatContent": "21 g", "unsaturatedFatContent": "0 g" }, "serves": "8 servings" },
  "1": { "Contient": "North America", "Country_State": "US", "cuisine": "Southern Recipes", "title": "Fresh Southern Peach Cobbler", "URL": "https://www.allrecipes.com/recipe/51535/fresh-southern-peach-cobbler/", "rating": 4.7, "total_time": 60, "prep_time": 20, "cook_time": 40, "description": "This peach cobbler recipe makes the perfect dessert. Sweet Georgia peaches are topped with homemade biscuits creating a bubbling Southern-style peach cobbler perfect for summer nights.", "ingredients": ["8 fresh peaches - peeled, pitted and sliced into thin wedges", "0.25 cup white sugar", "0.25 cup brown sugar", "0.25 teaspoon ground cinnamon", "0.125 teaspoon ground nutmeg", "1 teaspoon fresh lemon juice", "2 teaspoons cornstarch", "1 cup all-purpose flour", "0.25 cup white sugar", "0.25 cup brown sugar", "1 teaspoon baking powder", "0.5 teaspoon salt", "6 tablespoons unsalted butter, chilled and cut into small pieces", "0.25 cup boiling water", "3 tablespoons white sugar", "1 teaspoon ground cinnamon"], "instructions": ["Preheat oven to 425 degrees F (220 degrees C).", "In a large bowl, combine peaches, 1/4 cup white sugar, 1/4 cup brown sugar, 1/4 teaspoon cinnamon, nutmeg, lemon juice, and cornstarch. Toss to coat evenly, and pour into a 2 quart baking dish. Bake in preheated oven for 10 minutes.", "Meanwhile, in a large bowl, combine flour, 1/4 cup white sugar, 1/4 cup brown sugar, baking powder, and salt. Blend in butter with your fingertips, or a pastry blender, until mixture resembles coarse meal. Stir in water until just combined.", "Remove peaches from oven, and drop spoonfuls of topping over them. Sprinkle entire cobbler with the sugar and cinnamon mixture. Bake until topping is golden, about 30 minutes."], "nutrients": { "calories": "562 kcal", "carbohydrateContent": "99 g", "cholesterolContent": "46 mg", "fiberContent": "1 g", "proteinContent": "4 g", "saturatedFatContent": "11 g", "sodiumContent": "400 mg", "sugarContent": "73 g", "fatContent": "18 g", "unsaturatedFatContent": "0 g" }, "serves": "4 servings" },
  "2": { "Contient": "North America", "Country_State": "US", "cuisine": "Southern Recipes", "title": "Best Fried Green Tomatoes", "URL": "https://www.allrecipes.com/recipe/16760/best-fried-green-tomatoes/", "rating": 4.7, "total_time": 20, "prep_time": 5, "cook_time": 15, "description": "Fried green tomatoes are a quick and easy way to use up green tomatoes and make a wonderful late summer treat.", "ingredients": ["4 large green tomatoes", "2 eggs", "0.5 cup milk", "1 cup all-purpose flour", "0.5 cup cornmeal", "0.5 cup bread crumbs", "2 teaspoons coarse kosher salt", "0.25 teaspoon ground black pepper", "1 quart vegetable oil for frying"], "instructions": ["Slice tomatoes 1/2 inch thick. Discard the ends.", "Whisk eggs and milk together in a medium-size bowl. Scoop flour onto a plate. Mix cornmeal, bread crumbs and salt and pepper on another plate. Dip tomatoes into flour to coat. Then dip the tomatoes into milk and egg mixture. Dredge in breadcrumbs to completely coat.", "In a large skillet, pour vegetable oil (enough so that there is 1/2 inch of oil in the pan) and heat over a medium heat. Place tomatoes into the frying pan in batches of 4 or 5, depending on the size of your skillet. Do not crowd the tomatoes, they should not touch each other. When the tomatoes are browned, flip and fry them on the other side. Drain them on paper towels."], "nutrients": { "calories": "510 kcal", "carbohydrateContent": "56 g", "cholesterolContent": "95 mg", "fiberContent": "5 g", "proteinContent": "13 g", "saturatedFatContent": "4 g", "sodiumContent": "1136 mg", "sugarContent": "10 g", "fatContent": "27 g", "unsaturatedFatContent": "0 g" }, "serves": "4 servings" }
};

const cleanNum = (val: any): number | null => {
  if (val === "NaN" || val === null || isNaN(Number(val))) return null;
  return Number(val);
};

export const DATABASE: Recipe[] = Object.keys(RAW_RECIPES_DATA).map((key) => {
  const raw = RAW_RECIPES_DATA[key];
  return {
    id: parseInt(key),
    Contient: raw.Contient,
    Country_State: raw.Country_State,
    cuisine: raw.cuisine,
    title: raw.title === "NaN" ? "Untitled Recipe" : (raw.title || "Untitled Recipe"),
    URL: raw.URL,
    rating: cleanNum(raw.rating),
    prep_time: cleanNum(raw.prep_time),
    cook_time: cleanNum(raw.cook_time),
    total_time: cleanNum(raw.total_time),
    description: raw.description || "No description provided.",
    ingredients: raw.ingredients || [],
    instructions: raw.instructions || [],
    nutrients: raw.nutrients || null,
    serves: raw.serves || "N/A"
  };
});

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

export const getRecipes = async (
  page: number = 1,
  limit: number = 10
): Promise<PaginatedResponse> => {
  await new Promise(r => setTimeout(r, 400));
  let results = [...DATABASE].sort((a, b) => (b.rating || 0) - (a.rating || 0));
  const start = (page - 1) * limit;
  const data = results.slice(start, start + limit);
  return { page, limit, total: results.length, data };
};

export const searchRecipes = async (
  filters: SearchFilters,
  page: number = 1,
  limit: number = 10
): Promise<PaginatedResponse> => {
  await new Promise(r => setTimeout(r, 600));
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
  const start = (page - 1) * limit;
  const data = results.slice(start, start + limit);
  return { page, limit, total: results.length, data };
};

export const getRawBackendData = () => DATABASE;