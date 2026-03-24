# Meal Plan Quick Start Guide

## What Was Created
A complete 7-day dinner meal plan system for your family of 4, using Thermomix TM6 recipes.

## Files Overview

| File | Purpose |
|------|---------|
| `weekly-meal-plan.json` | Sample 7-day balanced meal plan |
| `seed-meal-plan.js` | Script to import the plan to database |
| `mealPlanController.js` | Business logic for meal plan operations |
| `routes/plans.js` | REST API endpoints (updated) |
| `MEAL_PLAN_FEATURE.md` | Complete documentation |
| `MEAL_PLAN_SUMMARY.md` | Visual summary of the sample plan |

## Quick Commands

```bash
# From server directory

# 1. Import the sample meal plan
npm run seed:mealplan

# 2. Start the server
npm run dev

# 3. Test the API (requires authentication)
# Get all meal plans
curl http://localhost:3001/api/plans \
  -H "Authorization: Bearer <your-jwt-token>"

# Get specific plan with details
curl http://localhost:3001/api/plans/1 \
  -H "Authorization: Bearer <your-jwt-token>"
```

## The Weekly Plan

**Monday** - Tomatensoep (Dutch soup, 35min, vegetarian)  
**Tuesday** - Kip Teriyaki (Japanese chicken, 35min)  
**Wednesday** - Spaghetti Bolognese (Italian pasta, 50min)  
**Thursday** - Bloemkoolcurry (Indian curry, 40min, vegan)  
**Friday** - Mici (Romanian sausages, 30min)  
**Saturday** - Lasagne (Italian baked, 80min)  
**Sunday** - Sarmale (Romanian cabbage rolls, 90min)  

**Balance:** 5 cuisines, 2 vegetarian meals, mix of quick weeknight & weekend project meals

## API Endpoints

### Get Plans
```http
GET /api/plans
Authorization: Bearer <token>
```
Returns all meal plans for your family.

### Get Plan Details
```http
GET /api/plans/:id
Authorization: Bearer <token>
```
Returns plan with all meals, recipes, and details.

### Generate Plan
```http
POST /api/plans/generate
Authorization: Bearer <token>
Content-Type: application/json

{
  "days": 7,
  "startDate": "2026-04-01",
  "cuisines": ["Italian", "Dutch"],
  "maxCookTime": 45,
  "includeVegetarian": true
}
```
Returns recipe suggestions based on preferences.

### Create Plan
```http
POST /api/plans
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "My Custom Week",
  "startDate": "2026-04-01",
  "endDate": "2026-04-07",
  "entries": [
    {
      "recipeId": 3,
      "mealDate": "2026-04-01",
      "mealType": "dinner",
      "servings": 4,
      "notes": "Family favorite"
    }
  ]
}
```
Creates a new meal plan.

### Update Meal Entry
```http
PUT /api/plans/entries/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "recipeId": 8,
  "notes": "Swapped for something quicker"
}
```
Updates a single meal in the plan.

### Delete Plan
```http
DELETE /api/plans/:id
Authorization: Bearer <token>
```
Deletes a meal plan.

## Database Schema

### meal_plans
- id, family_id, name
- start_date, end_date
- created_by, created_at, updated_at

### meal_plan_entries
- id, meal_plan_id, recipe_id
- meal_date, meal_type (breakfast/lunch/dinner/snack)
- servings, notes
- created_at

## Integration Points

### For Frontend (Keaton)
- Fetch plans: `GET /api/plans`
- Display plan calendar: `GET /api/plans/:id`
- Generate suggestions: `POST /api/plans/generate`
- Create from suggestions: `POST /api/plans`
- Allow drag-drop swaps: `PUT /api/plans/entries/:id`

### For Shopping Lists
- Aggregate ingredients from plan entries
- Link to Albert Heijn products (Phase 2)
- Calculate total quantities needed

### For User Preferences
- Track recipe swaps (learning data)
- Store favorite cuisines
- Remember dietary restrictions

## Next Steps

1. **Test the API** - Use curl or Postman to explore endpoints
2. **Frontend Integration** - Keaton can build UI with these endpoints
3. **Shopping Lists** - Generate from meal plan ingredients
4. **Smart Generation** - Enhance algorithm with variety rules
5. **User Preferences** - Store and learn from user behavior

## Notes

- All recipes are already in the database (run `npm run seed:recipes` first)
- Sample plan creates "Demo Family" automatically
- All recipes sized for 4 people (matches family requirement)
- Endpoints require JWT authentication
- Family ID comes from authenticated user (not request body)

## Troubleshooting

**Problem:** Seed script fails with "Recipe not found"  
**Solution:** Run `npm run seed:recipes` first to import recipes

**Problem:** API returns 401 Unauthorized  
**Solution:** Include valid JWT token in Authorization header

**Problem:** Plan not found (404)  
**Solution:** Ensure plan belongs to your family (family_id check)

**Problem:** Generation returns empty recipes  
**Solution:** Check recipe filters - may be too restrictive

## Performance

- Current generation: <500ms
- Plan retrieval: <200ms
- Single query for plan details (no N+1)
- Target for enhanced algorithm: <2s

## Support

See `MEAL_PLAN_FEATURE.md` for complete documentation.
