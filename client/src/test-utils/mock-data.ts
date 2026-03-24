import { vi } from 'vitest';

export function createMockMealPlan(overrides = {}) {
  return {
    id: 'test-plan-id',
    familySize: 4,
    startDate: '2024-01-01',
    meals: Array.from({ length: 7 }, (_, i) => ({
      day: i + 1,
      breakfast: { id: `b${i}`, name: `Breakfast ${i}`, servings: 4 },
      lunch: { id: `l${i}`, name: `Lunch ${i}`, servings: 4 },
      dinner: { id: `d${i}`, name: `Dinner ${i}`, servings: 4 },
    })),
    ...overrides,
  };
}

export function createMockShoppingList(overrides = {}) {
  return {
    id: 'test-list-id',
    items: [
      { name: 'milk', amount: 1, unit: 'L', category: 'dairy' },
      { name: 'bread', amount: 1, unit: 'pcs', category: 'bakery' },
      { name: 'tomato', amount: 500, unit: 'g', category: 'vegetables' },
    ],
    ...overrides,
  };
}

export function createMockRecipe(overrides = {}) {
  return {
    id: 'test-recipe-id',
    name: 'Test Recipe',
    servings: 4,
    ingredients: [
      { name: 'flour', amount: 200, unit: 'g' },
      { name: 'eggs', amount: 2, unit: 'pcs' },
    ],
    instructions: ['Step 1', 'Step 2'],
    prepTime: 15,
    cookTime: 30,
    ...overrides,
  };
}

// Mock fetch for API calls
export function mockFetch(responseData: any, status = 200) {
  global.fetch = vi.fn(() =>
    Promise.resolve({
      ok: status >= 200 && status < 300,
      status,
      json: () => Promise.resolve(responseData),
    } as Response)
  );
}
