# Recipe Data

This directory contains seed data for the Recipe Planner application.

## Files

### thermomix-recipes.json

A comprehensive collection of **18 Thermomix TM6-compatible recipes** designed for a family of 4 people.

**Recipe Categories:**
- Dutch/European cuisine (optimized for Albert Heijn ingredients)
- International favorites (Italian, Asian, Mexican, Thai, Spanish)
- Various difficulty levels (easy, medium)
- Different meal types (soups, main courses, one-pot meals)
- Dietary options (vegetarian, vegan options included)

**Each recipe includes:**
- Complete ingredient list with quantities and units
- Step-by-step Thermomix TM6 instructions
- Prep time and cook time
- Servings (4 people)
- Difficulty level
- Cuisine type
- Recipe tags for filtering
- Detailed cooking instructions optimized for TM6 features

**Recipe List:**
1. Tomatensoep met Basilicum (Tomato Soup with Basil)
2. Rijst met Kip Kerrie (Chicken Curry with Rice)
3. Spaghetti Bolognese
4. Aardappelpuree met Gehaktballen (Mashed Potatoes with Meatballs)
5. Groentesoep met Bonen (Vegetable Soup with Beans)
6. Risotto met Paddenstoelen (Mushroom Risotto)
7. Bloemkoolcurry met Kikkererwten (Cauliflower Chickpea Curry)
8. Lasagne Bolognese
9. Thaise Rode Curry met Garnalen (Thai Red Curry with Shrimp)
10. Stamppot Boerenkool met Worst (Kale Stamppot with Sausage)
11. Minestrone Soep
12. Kip Teriyaki met Broccoli (Chicken Teriyaki with Broccoli)
13. Courgettesoep met Geitenkaas (Zucchini Soup with Goat Cheese)
14. Chili Con Carne
15. Quinoa Salade met Geroosterde Groenten (Quinoa Salad with Roasted Vegetables)
16. Romige Kippensoep met Champignons (Creamy Chicken Mushroom Soup)
17. Paella met Kip en Chorizo (Paella with Chicken and Chorizo)
18. Linzensoep met Wortel (Lentil Soup with Carrots)

## Usage

### Database Import

To import these recipes into the PostgreSQL database, use the seed script:

```bash
cd server
npm run seed:recipes
```

This will:
1. Read the `thermomix-recipes.json` file
2. Create recipe entries in the `recipes` table
3. Create associated entries in `recipe_ingredients`, `recipe_instructions`, and `recipe_tags` tables
4. Handle duplicate prevention (recipes won't be imported twice)

### Manual Import

You can also use the data in your own scripts or import process. The JSON structure matches the database schema:

```javascript
const recipeData = require('./thermomix-recipes.json');

for (const recipe of recipeData.recipes) {
  // Insert into recipes table
  // Insert ingredients into recipe_ingredients
  // Insert instructions into recipe_instructions
  // Insert tags into recipe_tags
}
```

## Data Structure

### Recipe Object
```json
{
  "name": "Recipe Name",
  "description": "Description text",
  "servings": 4,
  "prep_time_minutes": 15,
  "cook_time_minutes": 30,
  "difficulty": "easy",
  "cuisine": "Italian",
  "tags": ["vegetarian", "dinner"],
  "ingredients": [...],
  "instructions": [...]
}
```

### Ingredient Object
```json
{
  "name": "ingredient name",
  "quantity": 100,
  "unit": "gram",
  "notes": "optional notes"
}
```

### Instruction Object
```json
{
  "step": 1,
  "instruction": "Detailed instruction text"
}
```

## Albert Heijn Integration

The recipes are designed with Dutch/European ingredients commonly available at Albert Heijn supermarkets. The `ah_product_id` field in the database is ready for Phase 1 manual mapping of ingredients to Albert Heijn products.

## Future Enhancements

- Add nutritional information per recipe
- Add recipe images
- Add user ratings and reviews
- Add recipe variations
- Expand to 50+ recipes
- Add seasonal recipe collections
