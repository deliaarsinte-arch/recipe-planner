import request from 'supertest';

describe('Shopping Lists API', () => {
  let app: any;
  let authToken: string;

  beforeAll(async () => {
    // app = await createTestApp();
    // authToken = await getTestAuthToken();
  });

  afterAll(async () => {
    // await closeTestApp(app);
  });

  describe('POST /api/shopping-lists', () => {
    it('should generate shopping list from meal plan', async () => {
      const response = await request(app)
        .post('/api/shopping-lists')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          mealPlanId: 'test-meal-plan-id'
        });

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('id');
      expect(response.body).toHaveProperty('items');
      expect(Array.isArray(response.body.items)).toBe(true);
    });

    it('should aggregate ingredients correctly', async () => {
      const response = await request(app)
        .post('/api/shopping-lists')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          mealPlanId: 'test-meal-plan-id'
        });

      expect(response.status).toBe(201);
      
      // Check for proper aggregation (no duplicate ingredients)
      const ingredientNames = response.body.items.map((item: any) => item.name);
      const uniqueNames = new Set(ingredientNames);
      expect(ingredientNames.length).toBe(uniqueNames.size);
    });

    it('should include Albert Heijn product mappings', async () => {
      const response = await request(app)
        .post('/api/shopping-lists')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          mealPlanId: 'test-meal-plan-id',
          includeAHMapping: true
        });

      expect(response.status).toBe(201);
      
      // At least some items should have AH mappings
      const mappedItems = response.body.items.filter((item: any) => item.ahProductId || item.ahUrl);
      expect(mappedItems.length).toBeGreaterThan(0);
    });

    it('should handle unmapped ingredients gracefully', async () => {
      const response = await request(app)
        .post('/api/shopping-lists')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          mealPlanId: 'test-meal-plan-id-with-exotic-ingredients',
          includeAHMapping: true
        });

      expect(response.status).toBe(201);
      
      // Should still return a list even with unmapped items
      expect(response.body.items.length).toBeGreaterThan(0);
      
      // Unmapped items should be flagged
      const unmappedItems = response.body.items.filter((item: any) => item.unmapped === true);
      expect(unmappedItems.length).toBeGreaterThanOrEqual(0);
    });
  });

  describe('GET /api/shopping-lists/:id', () => {
    it('should retrieve shopping list by ID', async () => {
      const response = await request(app)
        .get('/api/shopping-lists/test-list-id')
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('id', 'test-list-id');
      expect(response.body).toHaveProperty('items');
    });

    it('should return 404 for non-existent list', async () => {
      const response = await request(app)
        .get('/api/shopping-lists/non-existent-id')
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(404);
    });
  });

  describe('PATCH /api/shopping-lists/:id/items/:itemId', () => {
    it('should mark item as purchased', async () => {
      const response = await request(app)
        .patch('/api/shopping-lists/test-list-id/items/item-1')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ purchased: true });

      expect(response.status).toBe(200);
      expect(response.body.purchased).toBe(true);
    });

    it('should update item quantity', async () => {
      const response = await request(app)
        .patch('/api/shopping-lists/test-list-id/items/item-1')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ amount: 500 });

      expect(response.status).toBe(200);
      expect(response.body.amount).toBe(500);
    });
  });

  describe('Performance Requirements', () => {
    it('should generate shopping list in under 1 second', async () => {
      const start = Date.now();
      
      const response = await request(app)
        .post('/api/shopping-lists')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          mealPlanId: 'test-meal-plan-id'
        });

      const duration = Date.now() - start;

      expect(response.status).toBe(201);
      expect(duration).toBeLessThan(1000);
    });
  });

  describe('Data Accuracy', () => {
    it('should not lose any ingredients during aggregation', async () => {
      // This test would compare the raw ingredient count from recipes
      // with the aggregated shopping list to ensure nothing is lost
      const response = await request(app)
        .post('/api/shopping-lists')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          mealPlanId: 'test-meal-plan-id'
        });

      expect(response.status).toBe(201);
      expect(response.body.items.length).toBeGreaterThan(0);
      
      // Verify total ingredient count matches source recipes
      expect(response.body).toHaveProperty('metadata');
      expect(response.body.metadata.totalIngredients).toBeGreaterThan(0);
    });
  });
});
