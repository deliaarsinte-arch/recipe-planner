import { z } from 'zod';

export const IngredientSchema = z.object({
  item: z.string(),
  quantity: z.number().positive(),
  unit: z.string(),
  ah_product_id: z.string().nullable().optional(),
});

export const InstructionSchema = z.object({
  step: z.number().int().positive(),
  text: z.string(),
});

export const RecipeSchema = z.object({
  id: z.number().int().optional(),
  name: z.string(),
  description: z.string().nullable().optional(),
  servings: z.number().int().positive().default(4),
  prep_time_minutes: z.number().int().positive().nullable().optional(),
  cook_time_minutes: z.number().int().positive().nullable().optional(),
  ingredients: z.array(IngredientSchema),
  instructions: z.array(InstructionSchema),
  tags: z.array(z.string()).optional(),
  image_url: z.string().url().nullable().optional(),
  created_by: z.number().int().optional(),
  family_id: z.number().int().optional(),
  is_public: z.boolean().default(false),
  created_at: z.date().optional(),
  updated_at: z.date().optional(),
});

export const UserSchema = z.object({
  id: z.number().int().optional(),
  email: z.string().email(),
  name: z.string(),
  created_at: z.date().optional(),
  updated_at: z.date().optional(),
});

export const FamilySchema = z.object({
  id: z.number().int().optional(),
  name: z.string(),
  created_by: z.number().int().optional(),
  created_at: z.date().optional(),
});

export const MealPlanSchema = z.object({
  id: z.number().int().optional(),
  family_id: z.number().int(),
  week_start_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  created_by: z.number().int().optional(),
  created_at: z.date().optional(),
  updated_at: z.date().optional(),
});

export const MealPlanEntrySchema = z.object({
  id: z.number().int().optional(),
  meal_plan_id: z.number().int(),
  recipe_id: z.number().int().nullable(),
  day_of_week: z.number().int().min(0).max(6),
  meal_type: z.enum(['breakfast', 'lunch', 'dinner', 'snack']).default('dinner'),
  servings: z.number().int().positive().default(4),
  notes: z.string().nullable().optional(),
});

export const ShoppingListItemSchema = z.object({
  ingredient: z.string(),
  quantity: z.number().positive(),
  unit: z.string(),
  checked: z.boolean().default(false),
  ah_product_id: z.string().nullable().optional(),
  ah_product_url: z.string().url().nullable().optional(),
  ah_price: z.number().nullable().optional(),
});

export const ShoppingListSchema = z.object({
  id: z.number().int().optional(),
  meal_plan_id: z.number().int(),
  family_id: z.number().int(),
  status: z.enum(['pending', 'in_progress', 'completed']).default('pending'),
  items: z.array(ShoppingListItemSchema),
  created_at: z.date().optional(),
  updated_at: z.date().optional(),
});

export type Ingredient = z.infer<typeof IngredientSchema>;
export type Instruction = z.infer<typeof InstructionSchema>;
export type Recipe = z.infer<typeof RecipeSchema>;
export type User = z.infer<typeof UserSchema>;
export type Family = z.infer<typeof FamilySchema>;
export type MealPlan = z.infer<typeof MealPlanSchema>;
export type MealPlanEntry = z.infer<typeof MealPlanEntrySchema>;
export type ShoppingListItem = z.infer<typeof ShoppingListItemSchema>;
export type ShoppingList = z.infer<typeof ShoppingListSchema>;
