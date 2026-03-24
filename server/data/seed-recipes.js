import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { pool } from '../src/config/database.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function seedRecipes() {
  const client = await pool.connect();
  
  try {
    console.log('🌱 Starting recipe seed...');
    
    // Read the recipe data
    const recipesPath = path.join(__dirname, 'thermomix-recipes.json');
    const recipeData = JSON.parse(fs.readFileSync(recipesPath, 'utf8'));
    
    console.log(`📚 Found ${recipeData.recipes.length} recipes to import`);
    
    await client.query('BEGIN');
    
    let importedCount = 0;
    let skippedCount = 0;
    
    for (const recipe of recipeData.recipes) {
      // Check if recipe already exists
      const existingRecipe = await client.query(
        'SELECT id FROM recipes WHERE name = $1',
        [recipe.name]
      );
      
      if (existingRecipe.rows.length > 0) {
        console.log(`⏭️  Skipping "${recipe.name}" (already exists)`);
        skippedCount++;
        continue;
      }
      
      // Insert recipe
      const recipeResult = await client.query(
        `INSERT INTO recipes 
         (name, description, servings, prep_time_minutes, cook_time_minutes, difficulty, cuisine)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         RETURNING id`,
        [
          recipe.name,
          recipe.description,
          recipe.servings,
          recipe.prep_time_minutes,
          recipe.cook_time_minutes,
          recipe.difficulty,
          recipe.cuisine
        ]
      );
      
      const recipeId = recipeResult.rows[0].id;
      
      // Insert ingredients
      for (const ingredient of recipe.ingredients) {
        await client.query(
          `INSERT INTO recipe_ingredients 
           (recipe_id, ingredient_name, quantity, unit, notes)
           VALUES ($1, $2, $3, $4, $5)`,
          [
            recipeId,
            ingredient.name,
            ingredient.quantity,
            ingredient.unit,
            ingredient.notes || null
          ]
        );
      }
      
      // Insert instructions
      for (const instruction of recipe.instructions) {
        await client.query(
          `INSERT INTO recipe_instructions 
           (recipe_id, step_number, instruction)
           VALUES ($1, $2, $3)`,
          [
            recipeId,
            instruction.step,
            instruction.instruction
          ]
        );
      }
      
      // Insert tags
      for (const tag of recipe.tags) {
        await client.query(
          `INSERT INTO recipe_tags 
           (recipe_id, tag)
           VALUES ($1, $2)`,
          [recipeId, tag]
        );
      }
      
      console.log(`✅ Imported "${recipe.name}"`);
      importedCount++;
    }
    
    await client.query('COMMIT');
    
    console.log('\n🎉 Recipe seed completed!');
    console.log(`   Imported: ${importedCount} recipes`);
    console.log(`   Skipped: ${skippedCount} recipes (already exist)`);
    console.log(`   Total: ${recipeData.recipes.length} recipes in dataset\n`);
    
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('❌ Error seeding recipes:', error);
    throw error;
  } finally {
    client.release();
  }
}

// Run the seed
seedRecipes()
  .then(() => {
    console.log('Database connection closed.');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exit(1);
  });
