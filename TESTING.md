# Testing Guide

## Overview

This project uses **Vitest** for unit/integration tests and **Playwright** for end-to-end tests. All tests are configured to enforce code quality and performance requirements.

## Quick Start

```bash
# Run all tests
npm test

# Run client tests with watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e
```

## Test Structure

```
recipe-planner/
├── client/
│   ├── __tests__/                  # Frontend unit tests
│   │   ├── mealPlanning.test.tsx   # Meal planning logic tests
│   │   └── shoppingList.test.tsx   # Shopping list generation tests
│   ├── vite.config.ts              # Vitest configuration (integrated)
│   └── vitest.setup.ts             # Test environment setup
├── server/
│   ├── __tests__/                  # Backend tests
│   │   ├── api/                    # API endpoint tests
│   │   │   ├── mealPlans.test.ts
│   │   │   └── shoppingLists.test.ts
│   │   └── integration/            # Integration tests
│   │       └── database.test.ts
│   ├── vitest.config.ts            # Vitest configuration
│   └── vitest.setup.ts             # Test environment setup
└── e2e/
    ├── tests/                      # Playwright E2E tests
    │   ├── mealPlanning.spec.ts
    │   └── authentication.spec.ts
    └── playwright.config.ts        # Playwright configuration
```

## Test Categories

### 1. Client Unit Tests (Vitest + React Testing Library)

**Location**: `client/__tests__/`

**What to test**:
- Meal planning logic (7-day generation, dietary restrictions, family scaling)
- Shopping list generation (aggregation, unit conversion, categorization)
- Component behavior and user interactions
- State management (Zustand stores)
- Offline capability logic

**Example**:
```typescript
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';

describe('MealPlan Component', () => {
  it('should render 7 days', () => {
    render(<MealPlan days={7} />);
    expect(screen.getAllByRole('article')).toHaveLength(7);
  });
});
```

### 2. Server Tests (Vitest + Supertest)

**Location**: `server/__tests__/`

**API Tests** (`__tests__/api/`):
- Endpoint validation
- Request/response formats
- Authentication/authorization
- Error handling
- Performance (< 2s meal plan, < 1s shopping list)

**Integration Tests** (`__tests__/integration/`):
- Database operations
- Transaction handling
- Query performance
- Data integrity

**Example**:
```typescript
import request from 'supertest';
import { describe, it, expect } from 'vitest';

describe('POST /api/meal-plans', () => {
  it('should create meal plan', async () => {
    const response = await request(app)
      .post('/api/meal-plans')
      .send({ familySize: 4, days: 7 });
    
    expect(response.status).toBe(201);
    expect(response.body.meals).toHaveLength(7);
  });
});
```

### 3. E2E Tests (Playwright)

**Location**: `e2e/tests/`

**What to test**:
- Complete user workflows
- Cross-browser compatibility
- Performance requirements
- Authentication flows
- Offline mode

**Example**:
```typescript
import { test, expect } from '@playwright/test';

test('should create meal plan', async ({ page }) => {
  await page.goto('/meal-plans/new');
  await page.fill('input[name="familySize"]', '4');
  await page.click('button:has-text("Generate")');
  await expect(page.locator('.meal-plan')).toBeVisible();
});
```

## Running Tests

### Client Tests
```bash
cd client
npm test                    # Run once
npm run test:watch          # Watch mode
npm run test:coverage       # With coverage
npm run test:ui             # Vitest UI
```

### Server Tests
```bash
cd server
npm test                    # Run all tests
npm run test:watch          # Watch mode
npm run test:coverage       # With coverage
```

### E2E Tests
```bash
cd e2e
npm test                    # Run all E2E tests
npm run test:ui             # Interactive mode
npm run test:debug          # Debug mode
npm run test:headed         # Show browser
```

## Coverage Requirements

Minimum thresholds (enforced):
- **Branches**: 70%
- **Functions**: 70%
- **Lines**: 70%
- **Statements**: 70%

View coverage reports:
- Client: `client/coverage/index.html`
- Server: `server/coverage/index.html`

## Performance Testing

Performance requirements are validated in E2E tests:

| Operation | Requirement | Test Location |
|-----------|-------------|---------------|
| Page Load | < 3 seconds | `e2e/tests/mealPlanning.spec.ts` |
| Meal Plan Generation | < 2 seconds | `e2e/tests/mealPlanning.spec.ts` |
| Shopping List Generation | < 1 second | `e2e/tests/mealPlanning.spec.ts` |

## Key Test Scenarios

### Critical Paths
1. ✅ **7-Day Meal Planning**
   - Generates complete plans
   - Respects dietary restrictions
   - Scales for family size
   - Avoids recipe repetition

2. ✅ **Shopping List Accuracy**
   - Aggregates ingredients correctly
   - Converts units properly
   - Maps to Albert Heijn products
   - Handles unmapped items gracefully

3. ✅ **Albert Heijn Integration**
   - Product ID mapping
   - URL generation
   - Fallback for unmapped items
   - Data accuracy

4. ✅ **Family Preferences**
   - Multiple dietary restrictions
   - Favorite meals prioritization
   - Disliked ingredient exclusion
   - Family size variations (1-12+)

### Edge Cases Covered
- Empty recipe database
- Conflicting dietary restrictions (vegan + keto)
- Extreme family sizes (1 person, 12+ people)
- Missing Albert Heijn mappings
- Concurrent database operations
- SQL injection attempts
- Network failures
- Offline mode

## Test Database

Integration tests use a separate test database:

**Connection**: `postgresql://test:test@localhost:5432/recipe_planner_test`

**Setup**:
```bash
# Create test database
createdb recipe_planner_test

# Run migrations
cd server
DATABASE_URL="postgresql://test:test@localhost:5432/recipe_planner_test" npm run migrate
```

## CI/CD

GitHub Actions workflow (`.github/workflows/test.yml`):
- Runs on push to `main` and `develop`
- Runs on all pull requests
- Separate jobs for client, server, E2E
- PostgreSQL service for integration tests
- Coverage reports uploaded to Codecov

## Writing New Tests

### Test Template (Client)
```typescript
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';

describe('Feature', () => {
  it('should do something', () => {
    render(<Component />);
    expect(screen.getByText('Text')).toBeInTheDocument();
  });
});
```

### Test Template (Server)
```typescript
import request from 'supertest';
import { describe, it, expect } from 'vitest';

describe('GET /api/endpoint', () => {
  it('should return data', async () => {
    const response = await request(app).get('/api/endpoint');
    expect(response.status).toBe(200);
  });
});
```

### Test Template (E2E)
```typescript
import { test, expect } from '@playwright/test';

test('should complete workflow', async ({ page }) => {
  await page.goto('/feature');
  await page.click('button:has-text("Action")');
  await expect(page.locator('.result')).toBeVisible();
});
```

## Best Practices

1. **Isolation** - Each test is independent
2. **Clarity** - Test names explain what they verify
3. **Behavior focus** - Test user-facing functionality
4. **Mock external deps** - API calls, external services
5. **Clean up** - Reset state after each test
6. **Edge cases** - Empty states, large datasets, errors
7. **Fast execution** - Keep tests performant
8. **Readability** - Use arrange-act-assert pattern

## Debugging

### Client Tests
```bash
cd client
npm run test:debug          # Node debugger
npm run test:ui             # Vitest UI
```

### Server Tests
```bash
cd server
npm run test -- --reporter=verbose
```

### E2E Tests
```bash
cd e2e
npm run test:debug          # Opens Playwright Inspector
npm run test:headed         # Shows browser
```

## Common Issues

**Tests timing out**
- Check for unresolved promises
- Increase timeout if needed

**Database connection errors**
- Verify PostgreSQL is running
- Check DATABASE_URL environment variable
- Ensure test database exists

**E2E tests failing**
- Verify dev server is running (for local tests)
- Check baseURL in playwright.config.ts
- Clear browser cache

**Coverage not updating**
- Delete coverage/ directory
- Run clean test with coverage flag

## Next Steps

As Keaton (Frontend) and Fenster (Backend) implement features:
1. Tests are ready to be filled in with actual imports
2. Mock functions should be replaced with real implementations
3. Additional test cases should be added for new features
4. Integration tests should be expanded as API evolves

## Questions?

Contact **Hockney** (Tester) for:
- Test infrastructure issues
- Coverage questions
- New test scenarios
- Quality assurance guidance
