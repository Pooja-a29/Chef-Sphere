
export interface Nutrients {
  calories: string;
  carbohydrateContent: string;
  cholesterolContent: string;
  fiberContent: string;
  proteinContent: string;
  saturatedFatContent: string;
  sodiumContent: string;
  sugarContent: string;
  fatContent: string;
  unsaturatedFatContent?: string;
}

export interface Recipe {
  id: number;
  Contient: string;
  Country_State: string;
  cuisine: string;
  title: string;
  URL: string;
  rating: number | null;
  total_time: number | null;
  prep_time: number | null;
  cook_time: number | null;
  description: string;
  ingredients: string[];
  instructions: string[];
  nutrients: Nutrients | null;
  serves: string;
  image?: string;
}

export interface PaginatedResponse {
  page: number;
  limit: number;
  total: number;
  data: Recipe[];
}

export interface SearchFilters {
  calories?: string;
  title?: string;
  cuisine?: string;
  total_time?: string;
  rating?: string;
}
