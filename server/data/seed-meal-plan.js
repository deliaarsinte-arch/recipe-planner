/**
 * Seed script for weekly meal plan
 * Imports the sample 7-day meal plan into the database
 * 
 * Usage: npm run seed:mealplan (from server directory)
 */

import pg from 'pg';
import dotenv from 'dotenv';
import { readFile } from 'fs/promises';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const { Pool } = pg;
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables
dotenv.config({ path: join(__dirname, '../.env') });

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'recipe_planner',
  user: process.env.DB_USER || 'recipe_user',
  password: process.env.DB_PASSWORD || 'recipe_pass',
});

async function seedMealPlan() {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');
    
    // Load meal plan data
    const mealPlanPath = join(__dirname, 'weekly-meal-plan.json');
    const fileContent = await readFile(mealPlanPath, 'utf-8');
    const data = JSON.parse(fileContent);
    const { mealPlan } = data;
    
    console.log(`Seeding meal plan: "${mealPlan.name}"`);
    
    // Check if we have a demo family; create one if not
    let familyResult = await client.query(
      'SELECT id FROM families WHERE name = $1',
      ['Demo Family']
    );
    
    let familyId;
    if (familyResult.rows.length === 0) {
      console.log('Creating demo family...');
      familyResult = await client.query(
        'INSERT INTO families (name) VALUES ($1) RETURNING id',
        ['Demo Family']
      );
      familyId = familyResult.rows[0].id;
    } else {
      familyId = familyResult.rows[0].id;
      console.log(`Using existing family ID: ${familyId}`);
    }
    
    // Check if meal plan already exists
    const existingPlan = await client.query(
      'SELECT id FROM meal_plans WHERE name = $1 AND family_id = $2',
      [mealPlan.name, familyId]
    );
    
    if (existingPlan.rows.length > 0) {
      console.log(`Meal plan "${mealPlan.name}" already exists. Deleting old version...`);
      await client.query(
        'DELETE FROM meal_plans WHERE id = $1',
        [existingPlan.rows[0].id]
      );
    }
    
    // Create meal plan
    const planResult = await client.query(
      `INSERT INTO meal_plans (family_id, name, start_date, end_date)
       VALUES ($1, $2, $3, $4)
       RETURNING id`,
      [
        familyId,
        mealPlan.name,
        mealPlan.days[0].date,
        mealPlan.days[mealPlan.days.length - 1].date
      ]
    );
    
    const mealPlanId = planResult.rows[0].id;
    console.log(`Created meal plan with ID: ${mealPlanId}`);
    
    // Insert meal plan entries
    let insertedCount = 0;
    for (const day of mealPlan.days) {
      // Find recipe by name
      const recipeResult = await client.query(
        'SELECT id FROM recipes WHERE name = $1',
        [day.recipeName]
      );
      
      if (recipeResult.rows.length === 0) {
        console.warn(`Warning: Recipe "${day.recipeName}" not found in database. Skipping...`);
        continue;
      }
      
      const recipeId = recipeResult.rows[0].id;
      
      // Insert meal plan entry
      await client.query(
        `INSERT INTO meal_plan_entries 
         (meal_plan_id, recipe_id, meal_date, meal_type, servings, notes)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [
          mealPlanId,
          recipeId,
          day.date,
          day.meal,
          mealPlan.familySize,
          day.rationale
        ]
      );
      
      insertedCount++;
      console.log(`  ✓ ${day.day} (${day.date}): ${day.recipeName}`);
    }
    
    await client.query('COMMIT');
    console.log(`\n✅ Successfully seeded meal plan with ${insertedCount} meals!`);
    console.log(`   Family ID: ${familyId}`);
    console.log(`   Meal Plan ID: ${mealPlanId}`);
    console.log(`   Date Range: ${mealPlan.days[0].date} to ${mealPlan.days[mealPlan.days.length - 1].date}`);
    
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error seeding meal plan:', error.message);
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
}

// Run the seed script
seedMealPlan()
  .then(() => {
    console.log('\n🎉 Meal plan seeding completed!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n❌ Meal plan seeding failed:', error);
    process.exit(1);
  });
