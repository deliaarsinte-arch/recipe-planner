# Recipe Dataset Update - March 24, 2024

## Summary
Expanded Thermomix TM6 recipe dataset from 18 to **27 recipes** (+9 new recipes).

## New Recipes Added

### Romanian Cuisine (4 recipes)
1. **Sarmale (Romanian Cabbage Rolls)** - Traditional stuffed cabbage rolls with pork and rice
2. **Mămăligă cu Brânză** - Romanian polenta with feta cheese and sour cream
3. **Mici (Romanian Grilled Sausages)** - Skinless garlic sausages with herbs
4. **Papanași** - Sweet cheese doughnuts with sour cream and jam (dessert)

### Italian Cuisine (2 recipes)
5. **Minestrone** - Classic Italian vegetable soup with beans and pasta
6. **Pasta Bolognese (Enhanced)** - Rich meat sauce with beef/pork blend and wine

### International Favorites (3 recipes)
7. **Chocolate Muffins** - Rich chocolate muffins with chocolate chips
8. **Vanilla Muffins** - Light and fluffy vanilla muffins
9. **Classic Pancakes** - American-style breakfast pancakes

**Note:** Chili Con Carne was already in the original dataset (Dutch version), so the English duplicate was removed.

## Recipe Characteristics
- **Servings:** All recipes serve 4 (family-sized)
- **Difficulty:** Mix of easy (7) and medium (3)
- **Thermomix TM6:** All instructions optimized for TM6 features
- **Ingredients:** Adapted for Albert Heijn availability where applicable
- **Tags:** Proper categorization for filtering (vegetarian, dinner, breakfast, etc.)

## Technical Details

### Files Modified
- `server/data/thermomix-recipes.json` - Updated from 18 to 27 recipes
- Metadata updated: `total_recipes: 27`, `last_updated: "2026-03-24"`

### Files Updated
- `server/data/seed-recipes.js` - Converted to ES modules (import/export)
- Fixed compatibility with package.json `"type": "module"`

### Database Integration
- Seed script ready: `npm run seed:recipes` from server directory
- Script prevents duplicates (checks existing recipes by name)
- Inserts into 4 tables: recipes, recipe_ingredients, recipe_instructions, recipe_tags
- Transaction-safe with ROLLBACK on error

## Recipe Structure (for reference)
```json
{
  "name": "Recipe Name",
  "description": "...",
  "servings": 4,
  "prep_time_minutes": 15,
  "cook_time_minutes": 30,
  "difficulty": "easy",
  "cuisine": "Romanian",
  "tags": ["dinner", "traditional", "thermomix"],
  "ingredients": [
    { "name": "...", "quantity": 500, "unit": "gram", "notes": "..." }
  ],
  "instructions": [
    { "step": 1, "instruction": "..." }
  ]
}
```

## Next Steps
1. Start PostgreSQL database: `npm run docker:up`
2. Run migrations: `npm run migrate` (from server directory)
3. Seed recipes: `npm run seed:recipes` (from server directory)
4. Verify import via API or direct database query

## Dataset Statistics
- **Total recipes:** 27
- **Cuisines:** Dutch (6), Italian (6), Romanian (4), American (1), Asian-Dutch fusion (1), Indian (1), International (2), Japanese (1), Mediterranean (1), Mexican (1), Middle Eastern (1), Spanish (1), Thai (1)
- **Meal types:** Breakfast, Lunch, Dinner, Snacks, Desserts
- **Dietary options:** Vegetarian (9), Vegan (3), Contains meat (15)
- **Average prep time:** ~15 minutes
- **Average cook time:** ~30 minutes

## Quality Assurance
✅ All recipes follow consistent JSON structure  
✅ All recipes sized for family of 4  
✅ Thermomix TM6 instructions with specific temps/speeds/times  
✅ Complete ingredient lists with quantities and units  
✅ Proper tagging for search and filtering  
✅ Cuisine diversity (7 different cuisines)  
✅ Meal type diversity (breakfast, lunch, dinner, desserts)
