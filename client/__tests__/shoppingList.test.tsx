import { render, screen } from '@testing-library/react';

describe('Shopping List Generator', () => {
  describe('Ingredient Aggregation', () => {
    it('should aggregate same ingredients across multiple recipes', () => {
      const recipes = [
        { id: 1, ingredients: [{ name: 'flour', amount: 200, unit: 'g' }] },
        { id: 2, ingredients: [{ name: 'flour', amount: 300, unit: 'g' }] }
      ];
      
      const shoppingList = generateShoppingList(recipes);
      const flourItem = shoppingList.find(item => item.name === 'flour');
      
      expect(flourItem).toBeTruthy();
      expect(flourItem?.amount).toBe(500);
      expect(flourItem?.unit).toBe('g');
    });

    it('should convert units when aggregating', () => {
      const recipes = [
        { id: 1, ingredients: [{ name: 'milk', amount: 1, unit: 'L' }] },
        { id: 2, ingredients: [{ name: 'milk', amount: 500, unit: 'ml' }] }
      ];
      
      const shoppingList = generateShoppingList(recipes);
      const milkItem = shoppingList.find(item => item.name === 'milk');
      
      expect(milkItem).toBeTruthy();
      expect(milkItem?.amount).toBe(1500);
      expect(milkItem?.unit).toBe('ml');
    });

    it('should group items by category', () => {
      const recipes = [
        { 
          id: 1, 
          ingredients: [
            { name: 'tomato', amount: 2, unit: 'pcs', category: 'vegetables' },
            { name: 'chicken', amount: 500, unit: 'g', category: 'meat' }
          ] 
        }
      ];
      
      const shoppingList = generateShoppingList(recipes);
      
      expect(shoppingList[0].category).toBeTruthy();
      expect(['vegetables', 'meat']).toContain(shoppingList[0].category);
    });

    it('should handle fractional amounts', () => {
      const recipes = [
        { id: 1, ingredients: [{ name: 'eggs', amount: 2.5, unit: 'pcs' }] },
        { id: 2, ingredients: [{ name: 'eggs', amount: 1.5, unit: 'pcs' }] }
      ];
      
      const shoppingList = generateShoppingList(recipes);
      const eggsItem = shoppingList.find(item => item.name === 'eggs');
      
      expect(eggsItem?.amount).toBe(4);
    });
  });

  describe('Albert Heijn Integration', () => {
    it('should map ingredients to AH product IDs', () => {
      const recipes = [
        { 
          id: 1, 
          ingredients: [
            { name: 'milk', amount: 1, unit: 'L' },
            { name: 'bread', amount: 1, unit: 'pcs' }
          ] 
        }
      ];
      
      const shoppingList = generateShoppingList(recipes, { mapToAH: true });
      
      shoppingList.forEach(item => {
        expect(item.ahProductId || item.ahUrl).toBeTruthy();
      });
    });

    it('should handle unmapped ingredients gracefully', () => {
      const recipes = [
        { 
          id: 1, 
          ingredients: [
            { name: 'exotic-spice-not-in-ah', amount: 10, unit: 'g' }
          ] 
        }
      ];
      
      const shoppingList = generateShoppingList(recipes, { mapToAH: true });
      
      expect(shoppingList).toHaveLength(1);
      expect(shoppingList[0].ahProductId).toBeUndefined();
      expect(shoppingList[0].unmapped).toBe(true);
    });

    it('should include AH URLs for mapped products', () => {
      const recipes = [
        { 
          id: 1, 
          ingredients: [{ name: 'milk', amount: 1, unit: 'L' }] 
        }
      ];
      
      const shoppingList = generateShoppingList(recipes, { mapToAH: true });
      const milkItem = shoppingList.find(item => item.name === 'milk');
      
      expect(milkItem?.ahUrl).toMatch(/ah\.nl/);
    });
  });

  describe('Data Accuracy', () => {
    it('should not lose ingredients during aggregation', () => {
      const recipes = [
        { 
          id: 1, 
          ingredients: [
            { name: 'tomato', amount: 2, unit: 'pcs' },
            { name: 'onion', amount: 1, unit: 'pcs' },
            { name: 'garlic', amount: 3, unit: 'cloves' }
          ] 
        },
        { 
          id: 2, 
          ingredients: [
            { name: 'pepper', amount: 1, unit: 'pcs' },
            { name: 'salt', amount: 1, unit: 'tsp' }
          ] 
        }
      ];
      
      const shoppingList = generateShoppingList(recipes);
      
      expect(shoppingList).toHaveLength(5);
    });

    it('should preserve ingredient metadata', () => {
      const recipes = [
        { 
          id: 1, 
          ingredients: [
            { 
              name: 'chicken', 
              amount: 500, 
              unit: 'g',
              notes: 'organic, free-range'
            }
          ] 
        }
      ];
      
      const shoppingList = generateShoppingList(recipes);
      
      expect(shoppingList[0].notes).toBe('organic, free-range');
    });
  });

  describe('Performance', () => {
    it('should generate shopping list in under 1 second', async () => {
      const recipes = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        ingredients: [
          { name: `ingredient-${i}`, amount: 100, unit: 'g' }
        ]
      }));
      
      const start = Date.now();
      const shoppingList = generateShoppingList(recipes);
      const duration = Date.now() - start;
      
      expect(duration).toBeLessThan(1000);
      expect(shoppingList).toHaveLength(50);
    });
  });
});

// Mock implementation - to be replaced with actual implementation
function generateShoppingList(recipes: any[], options?: any) {
  return [];
}
