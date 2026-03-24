// Mock environment variables for testing
process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-secret-key-do-not-use-in-production';
process.env.DATABASE_URL = 'postgresql://test:test@localhost:5432/recipe_planner_test';
