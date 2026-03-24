export interface Recipe {
  id: string;
  name: string;
  description?: string;
  ingredients: Ingredient[];
  servings: number;
  prepTime?: number;
  cookTime?: number;
}

export interface Ingredient {
  id: string;
  name: string;
  quantity: number;
  unit: string;
}

export interface MealPlan {
  id: string;
  userId: string;
  startDate: string;
  endDate: string;
  meals: Meal[];
}

export interface Meal {
  id: string;
  date: string;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  recipe: Recipe;
}

export interface ShoppingListItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  checked: boolean;
  ahUrl?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
}
