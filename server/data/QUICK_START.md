# Quick Start Guide - Thermomix Recipe Dataset

## For Developers

### Import Recipes into Database

1. **Ensure database is running:**
   ```bash
   docker-compose up -d
   ```

2. **Run migrations (if not already done):**
   ```bash
   cd server
   npm run migrate
   ```

3. **Import recipes:**
   ```bash
   cd server
   npm run seed:recipes
   ```

### Using the Recipe Data

The recipes will be available in the PostgreSQL database with the following structure:

**Query examples:**

```sql
-- Get all recipes
SELECT * FROM recipes;

-- Get recipe with ingredients
SELECT r.name, ri.ingredient_name, ri.quantity, ri.unit
FROM recipes r
JOIN recipe_ingredients ri ON r.id = ri.recipe_id
WHERE r.name = 'Spaghetti Bolognese';

-- Get recipe with instructions
SELECT r.name, rin.step_number, rin.instruction
FROM recipes r
JOIN recipe_instructions rin ON r.id = rin.recipe_id
WHERE r.name = 'Spaghetti Bolognese'
ORDER BY rin.step_number;

-- Get all vegetarian recipes
SELECT DISTINCT r.name, r.difficulty, r.prep_time_minutes, r.cook_time_minutes
FROM recipes r
JOIN recipe_tags rt ON r.id = rt.recipe_id
WHERE rt.tag = 'vegetarian';

-- Get recipes by cuisine
SELECT name, prep_time_minutes, cook_time_minutes 
FROM recipes 
WHERE cuisine = 'Dutch';
```

### API Integration

Once you build the recipe API endpoints, you can:

```javascript
// GET /api/meals - Get all recipes
// GET /api/meals/:id - Get specific recipe with ingredients and instructions
// GET /api/meals?tag=vegetarian - Filter by tag
// GET /api/meals?cuisine=Italian - Filter by cuisine
// GET /api/meals?difficulty=easy - Filter by difficulty
```

## For Users

### What's Included

This dataset provides **18 complete Thermomix TM6 recipes** optimized for:
- ✅ Family of 4 people
- ✅ Albert Heijn ingredient availability
- ✅ Thermomix TM6 features (chopping, steaming, mixing, precise temperature control)
- ✅ Varied cuisines (Dutch, Italian, Asian, Mexican, Spanish)
- ✅ Dietary options (8 vegetarian, 5 vegan recipes)
- ✅ Quick weeknight meals (most under 45 minutes)
- ✅ Weekend cooking projects (Lasagne, Paella)

### Recipe Categories

**Quick & Easy (under 40 min):**
- Tomatensoep met Basilicum (35 min)
- Thaise Rode Curry met Garnalen (35 min)
- Courgettesoep met Geitenkaas (35 min)
- Risotto met Paddenstoelen (35 min)

**Family Favorites:**
- Spaghetti Bolognese
- Stamppot Boerenkool
- Aardappelpuree met Gehaktballen
- Rijst met Kip Kerrie

**Healthy Options:**
- Quinoa Salade met Geroosterde Groenten (vegan)
- Bloemkoolcurry met Kikkererwten (vegan)
- Groentesoep met Bonen (vegan)
- Linzensoep met Wortel (vegan, budget-friendly)

**Weekend Specials:**
- Lasagne Bolognese (90 min, worth it!)
- Paella met Kip en Chorizo (festive)

### Two-Week Meal Plan Example

See `RECIPE_SUMMARY.md` for complete meal planning suggestions that cover:
- 14 different dinners (2 weeks)
- Balanced variety (cuisines, proteins, vegetables)
- Mix of cooking times (quick weeknight vs. weekend meals)
- Dietary variety (vegetarian options throughout)

### Thermomix TM6 Tips

All recipes use standard Thermomix terminology:
- **Speed settings**: 1-10, plus "soft" (reverse mode for gentle stirring)
- **Temperatures**: 90-120°C for cooking, varoma for steaming
- **Time**: Specified in minutes
- **Features**: Chopping, sautéing, cooking, blending, steaming

Example instruction: "3 min/100°C/snelheid 1" means:
- Cook for 3 minutes
- At 100 degrees Celsius
- At speed 1 (slow stir)

### Shopping Integration

The database schema includes fields for **Albert Heijn product mapping**:
- `ah_product_id` - For linking to AH product catalog
- `ah_product_url` - Direct link to product page

This enables:
- Automatic shopping list generation
- Direct links to buy ingredients online
- Price tracking and recipe cost calculation

## Next Steps

1. **For Backend Developers:**
   - Build recipe API endpoints (`/api/meals`)
   - Implement recipe search and filtering
   - Add shopping list generation from meal plans

2. **For Frontend Developers:**
   - Create recipe browsing UI
   - Implement recipe detail view
   - Add meal planner calendar
   - Shopping list management

3. **For Product:**
   - Map common ingredients to Albert Heijn products (Phase 1)
   - Test recipe accuracy with users
   - Gather feedback on recipe variety
   - Plan for recipe expansion (target: 50+ recipes)

## Support

For questions or issues with the recipe data:
- Check `README.md` for detailed documentation
- Review `RECIPE_SUMMARY.md` for recipe list
- Examine `thermomix-recipes.json` for raw data structure
- See database schema in `server/src/migrations/001_initial_schema.sql`
