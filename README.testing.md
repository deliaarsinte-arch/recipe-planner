# Testing Guide

## Overview

This project uses a comprehensive testing strategy covering unit, integration, and end-to-end tests.

## Test Structure

```
recipe-planner/
├── client/                    # Frontend tests
│   ├── __tests__/            # Unit tests for React components
│   ├── jest.config.js        # Jest configuration
│   └── jest.setup.js         # Test environment setup
├── server/                    # Backend tests
│   ├── __tests__/            # API and integration tests
│   │   ├── api/              # API endpoint tests
│   │   └── integration/      # Database integration tests
│   ├── jest.config.js        # Jest configuration
│   └── jest.setup.js         # Test environment setup
└── e2e/                       # End-to-end tests
    ├── tests/                # Playwright test specs
    └── playwright.config.ts  # Playwright configuration
```

## Running Tests

### All Tests
```bash
npm test                    # Run all unit tests (client + server)
npm run test:all            # Run all tests including E2E
```

### Frontend Tests
```bash
npm run test:client         # Run client tests once
npm run test:watch          # Run client tests in watch mode
```

### Backend Tests
```bash
npm run test:server         # Run server tests once
cd server && npm run test:integration  # Run integration tests only
```

### End-to-End Tests
```bash
npm run test:e2e            # Run E2E tests
cd e2e && npm run test:ui   # Run E2E tests with UI
cd e2e && npm run test:debug # Debug E2E tests
```

### Coverage
```bash
npm run test:coverage       # Generate coverage reports for client and server
```

## Test Categories

### Unit Tests (Client)
- **Meal Planning Logic** (`client/__tests__/mealPlanning.test.tsx`)
  - 7-day plan generation
  - Dietary restrictions
  - Family size scaling
  - Recipe repetition avoidance
  - Edge cases

- **Shopping List** (`client/__tests__/shoppingList.test.tsx`)
  - Ingredient aggregation
  - Unit conversion
  - Category grouping
  - Albert Heijn mapping
  - Data accuracy

### Integration Tests (Server)
- **API Endpoints** (`server/__tests__/api/`)
  - Meal plans CRUD operations
  - Shopping list generation
  - Authentication flows
  - Error handling

- **Database** (`server/__tests__/integration/`)
  - Connection handling
  - Transaction rollback
  - Query parameterization
  - Concurrent queries

### End-to-End Tests (E2E)
- **Meal Planning Flow** (`e2e/tests/mealPlanning.spec.ts`)
  - Complete user journey from login to plan creation
  - Dietary restriction application
  - Meal editing
  - Plan saving

- **Shopping List Flow** (`e2e/tests/mealPlanning.spec.ts`)
  - Shopping list generation
  - Albert Heijn integration
  - Item purchasing
  - Offline capability

- **Authentication** (`e2e/tests/authentication.spec.ts`)
  - Login/logout
  - Registration
  - Route protection

## Test Naming Conventions

### File Names
- Unit tests: `<feature>.test.tsx` or `<feature>.test.ts`
- Integration tests: `<feature>.test.ts` in `__tests__/integration/`
- E2E tests: `<feature>.spec.ts` in `e2e/tests/`

### Test Descriptions
- Use descriptive `describe()` blocks for feature grouping
- Use "should" statements for test cases
- Example: `it('should generate a 7-day meal plan', ...)`

## Coverage Thresholds

Minimum coverage requirements (enforced by Jest):
- **Branches**: 70%
- **Functions**: 70%
- **Lines**: 70%
- **Statements**: 70%

## Performance Testing

Key performance requirements are tested in E2E:
- **Page Load**: < 3 seconds
- **Meal Plan Generation**: < 2 seconds
- **Shopping List Generation**: < 1 second

## Key Test Areas

### 1. Meal Planning Logic
- Correctness of 7-day planning algorithm
- Dietary restriction enforcement
- Family preference handling
- Recipe scaling for family size
- Edge cases (empty database, conflicting restrictions)

### 2. Shopping List Accuracy
- Ingredient aggregation correctness
- Unit conversion accuracy
- No data loss during processing
- Proper categorization

### 3. Albert Heijn Integration
- Product mapping reliability
- Handling of unmapped items
- URL generation correctness
- Fallback behavior

### 4. Family Use Cases
- Multiple dietary restrictions
- Family size variations (1-10+ people)
- Preference handling
- Recipe customization

## Test Data

Test data is managed through:
- **Mocks**: In-memory test data for unit tests
- **Fixtures**: Predefined test data in `__tests__/fixtures/`
- **Test Database**: Separate PostgreSQL database for integration tests
  - Connection string: `postgresql://test:test@localhost:5432/recipe_planner_test`
  - Automatically cleaned between test runs

## CI/CD Integration

Tests are designed to run in GitHub Actions:
- All tests run on pull requests
- Coverage reports generated
- E2E tests run on headless browsers
- Integration tests use Docker PostgreSQL

## Writing New Tests

### Frontend Test Template
```typescript
import { render, screen } from '@testing-library/react';

describe('Feature Name', () => {
  it('should do something specific', () => {
    // Arrange
    const props = { /* test props */ };
    
    // Act
    render(<Component {...props} />);
    
    // Assert
    expect(screen.getByText('Expected Text')).toBeInTheDocument();
  });
});
```

### Backend Test Template
```typescript
import request from 'supertest';

describe('API Endpoint', () => {
  it('should return expected response', async () => {
    const response = await request(app)
      .get('/api/endpoint')
      .set('Authorization', `Bearer ${token}`);
    
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('data');
  });
});
```

### E2E Test Template
```typescript
import { test, expect } from '@playwright/test';

test('should complete user flow', async ({ page }) => {
  await page.goto('/feature');
  await page.click('button:has-text("Action")');
  await expect(page.locator('.result')).toBeVisible();
});
```

## Debugging Tests

### Frontend
```bash
cd client
npm run test:debug
# Then open chrome://inspect in Chrome
```

### Backend
```bash
cd server
npm run test -- --verbose
```

### E2E
```bash
cd e2e
npm run test:debug
# Opens Playwright Inspector
```

## Best Practices

1. **Keep tests isolated** - Each test should be independent
2. **Use descriptive names** - Test names should explain what they verify
3. **Test behavior, not implementation** - Focus on user-facing functionality
4. **Mock external dependencies** - API calls, external services
5. **Clean up after tests** - Reset database, clear localStorage
6. **Test edge cases** - Empty states, large datasets, error conditions
7. **Maintain test performance** - Fast tests encourage frequent running
8. **Keep tests readable** - Use clear arrange-act-assert pattern

## Troubleshooting

### Common Issues

**Tests timing out**
- Increase timeout in jest.config.js or playwright.config.ts
- Check for unresolved promises

**Database connection errors**
- Verify PostgreSQL is running
- Check DATABASE_URL in jest.setup.js
- Ensure test database exists

**E2E tests failing**
- Verify dev server is running
- Check baseURL in playwright.config.ts
- Clear browser cache/storage

**Coverage not updating**
- Delete coverage/ directory
- Run `npm run test:coverage` fresh

## Support

For testing questions or issues, contact:
- **Hockney** (Tester) - Quality assurance and test infrastructure
