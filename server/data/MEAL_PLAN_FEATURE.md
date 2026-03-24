# Meal Plan Feature

## Overview
The meal plan feature allows families to create, manage, and generate weekly meal plans using recipes from the Thermomix TM6 dataset.

## Files Created

### Data Files
- **`server/data/weekly-meal-plan.json`** - Sample 7-day meal plan for demo purposes
  - Balanced week with variety of cuisines (Dutch, Italian, Romanian, Asian, Indian)
  - Mix of quick weeknight meals (20-35 min) and weekend projects (60+ min)
  - Includes vegetarian/vegan options (Monday, Thursday)
  - Family-friendly recipes all sized for 4 people

### Code Files
- **`server/src/controllers/mealPlanController.js`** - Business logic for meal plan operations
  - `getMealPlans(familyId)` - List all plans for a family
  - `getMealPlanById(planId, familyId)` - Get plan with all entries and recipe details
  - `createMealPlan(planData)` - Create new plan with entries
  - `updateMealPlanEntry(entryId, updates)` - Update a single meal entry
  - `deleteMealPlan(planId, familyId)` - Delete a plan
  - `generateMealPlan(preferences)` - Generate plan based on preferences

- **`server/src/routes/plans.js`** - Updated REST API endpoints
  - `GET /api/plans` - Get all meal plans
  - `GET /api/plans/:id` - Get single plan with details
  - `POST /api/plans` - Create new meal plan
  - `POST /api/plans/generate` - Generate meal plan from preferences
  - `PUT /api/plans/entries/:id` - Update meal plan entry
  - `DELETE /api/plans/:id` - Delete meal plan

- **`server/data/seed-meal-plan.js`** - Seed script to import sample meal plan

### Scripts
Added to `server/package.json`:
```json
"seed:mealplan": "node data/seed-meal-plan.js"
```

## Sample 7-Day Meal Plan

| Day | Recipe | Cuisine | Time | Notes |
|-----|--------|---------|------|-------|
| Monday | Tomatensoep met Basilicum | Dutch | 35min | Light vegetarian start to the week |
| Tuesday | Kip Teriyaki met Broccoli | Japanese | 35min | Quick protein + veggies |
| Wednesday | Spaghetti Bolognese | Italian | 50min | Classic family favorite |
| Thursday | Bloemkoolcurry met Kikkererwten | Indian | 40min | Vegan curry with bold flavors |
| Friday | Mici (Romanian Sausages) | Romanian | 30min | Fast Friday dinner |
| Saturday | Lasagne Bolognese | Italian | 80min | Weekend project meal |
| Sunday | Sarmale (Cabbage Rolls) | Romanian | 90min | Traditional Sunday family meal |

## Database Schema

The meal plan feature uses these tables:

### `meal_plans`
- `id` - Primary key
- `family_id` - Foreign key to families
- `name` - Plan name (e.g., "Week of March 24, 2026")
- `start_date` - First day of plan
- `end_date` - Last day of plan
- `created_by` - User who created the plan
- `created_at`, `updated_at` - Timestamps

### `meal_plan_entries`
- `id` - Primary key
- `meal_plan_id` - Foreign key to meal_plans
- `recipe_id` - Foreign key to recipes
- `meal_date` - Date for this meal
- `meal_type` - Type: breakfast, lunch, dinner, snack
- `servings` - Number of servings (default 4)
- `notes` - Optional notes/rationale
- `created_at` - Timestamp

## Usage

### 1. Seed the Sample Meal Plan
```bash
cd server
npm run seed:mealplan
```

This will:
- Create a "Demo Family" if it doesn't exist
- Import the 7-day meal plan
- Link recipes from the Thermomix dataset

### 2. API Endpoints

#### Get All Meal Plans
```http
GET /api/plans
Authorization: Bearer <token>
```

#### Get Specific Meal Plan
```http
GET /api/plans/1
Authorization: Bearer <token>
```

Response includes:
- Plan metadata (name, dates)
- All entries with full recipe details (name, cuisine, cook time, tags)
- Ordered by date and meal type

#### Create Custom Meal Plan
```http
POST /api/plans
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Custom Week",
  "startDate": "2026-04-01",
  "endDate": "2026-04-07",
  "entries": [
    {
      "recipeId": 3,
      "mealDate": "2026-04-01",
      "mealType": "dinner",
      "servings": 4,
      "notes": "Kids love this one"
    }
  ]
}
```

#### Generate Meal Plan
```http
POST /api/plans/generate
Authorization: Bearer <token>
Content-Type: application/json

{
  "days": 7,
  "startDate": "2026-04-01",
  "cuisines": ["Italian", "Dutch"],
  "includeVegetarian": true,
  "maxCookTime": 45
}
```

Returns suggested recipes based on preferences. Frontend can then create the plan via `POST /api/plans`.

#### Update Meal Entry
```http
PUT /api/plans/entries/5
Authorization: Bearer <token>
Content-Type: application/json

{
  "recipeId": 8,
  "notes": "Swapped for something quicker"
}
```

#### Delete Meal Plan
```http
DELETE /api/plans/1
Authorization: Bearer <token>
```

## Future Enhancements

### Smart Generation Algorithm
Current implementation uses simple random selection. Future versions could:
- **Variety Rules**: Avoid repeating cuisines/ingredients within N days
- **Nutrition Balance**: Ensure balanced macros across the week
- **Cook Time Balance**: Mix quick weeknight meals with weekend projects
- **Preference Learning**: Learn from user favorites and substitutions
- **Shopping Optimization**: Minimize unique ingredients to reduce cost
- **Seasonal Awareness**: Prefer seasonal ingredients
- **Performance Target**: Current <500ms, target remains <2s even with complex rules

### User Customization
- Drag-and-drop reordering in frontend
- Recipe substitution suggestions
- "Swap similar recipe" feature
- Save preferences (favorite cuisines, dietary restrictions)
- Family meal rating system
- Leftover tracking and suggestions

### Integration
- Generate shopping list from meal plan (already schema exists)
- Albert Heijn product mapping for direct ordering
- Meal prep instructions (batch cooking suggestions)
- Nutritional analysis of weekly plan
- Cost estimation based on AH prices

## Implementation Notes

### Controller Design
- All database operations isolated in controller
- Transaction support for multi-step operations (create plan + entries)
- Authorization checks at controller level (familyId validation)
- Efficient queries with JOINs to minimize round trips

### API Design
- RESTful endpoints following project conventions
- Consistent error handling
- Clear separation: `/generate` returns suggestions, POST creates actual plan
- Entry-level updates for granular control

### Performance
- Indexed foreign keys (recipe_id, meal_plan_id, family_id)
- Array aggregation for tags (single query vs N+1)
- No N+1 queries in plan retrieval
- Generation algorithm is O(n) where n = number of recipes

### Security
- All endpoints protected with JWT authentication
- Family ID from authenticated user (not request body)
- Plans scoped to family (can't access other families' plans)

## Testing Strategy
When implementing tests:
1. **Unit Tests**: Controller functions with mock database
2. **Integration Tests**: API endpoints with test database
3. **E2E Tests**: Full user flow (generate → create → view → update → delete)
4. **Performance Tests**: Generation speed with large recipe datasets

## Decision Log
Key decisions made during implementation:
- **Separate generation from creation**: Two-step flow gives users control before committing
- **Entry-level updates**: More flexible than replacing entire plan
- **Simple algorithm first**: Can enhance without breaking API contract
- **Notes field**: Captures user rationale for future ML training
- **Transaction safety**: Ensures meal plan + entries are atomic
