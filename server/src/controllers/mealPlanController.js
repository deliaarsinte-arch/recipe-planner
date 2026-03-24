import pool from '../config/database.js';

/**
 * Get all meal plans for a family
 * @param {number} familyId - The family ID
 * @returns {Promise<Array>} Array of meal plans
 */
export async function getMealPlans(familyId) {
  const query = `
    SELECT 
      mp.id,
      mp.name,
      mp.start_date,
      mp.end_date,
      mp.created_at,
      mp.updated_at,
      COUNT(mpe.id) as meal_count
    FROM meal_plans mp
    LEFT JOIN meal_plan_entries mpe ON mp.id = mpe.meal_plan_id
    WHERE mp.family_id = $1
    GROUP BY mp.id
    ORDER BY mp.start_date DESC
  `;
  
  const result = await pool.query(query, [familyId]);
  return result.rows;
}

/**
 * Get a single meal plan with all entries
 * @param {number} planId - The meal plan ID
 * @param {number} familyId - The family ID (for authorization)
 * @returns {Promise<Object|null>} Meal plan with entries, or null if not found
 */
export async function getMealPlanById(planId, familyId) {
  // Get meal plan
  const planQuery = `
    SELECT 
      mp.id,
      mp.name,
      mp.start_date,
      mp.end_date,
      mp.family_id,
      mp.created_at,
      mp.updated_at
    FROM meal_plans mp
    WHERE mp.id = $1 AND mp.family_id = $2
  `;
  
  const planResult = await pool.query(planQuery, [planId, familyId]);
  
  if (planResult.rows.length === 0) {
    return null;
  }
  
  const plan = planResult.rows[0];
  
  // Get meal plan entries with recipe details
  const entriesQuery = `
    SELECT 
      mpe.id,
      mpe.meal_date,
      mpe.meal_type,
      mpe.servings,
      mpe.notes,
      r.id as recipe_id,
      r.name as recipe_name,
      r.description as recipe_description,
      r.cuisine,
      r.prep_time_minutes,
      r.cook_time_minutes,
      r.difficulty,
      r.image_url,
      array_agg(DISTINCT rt.tag) as tags
    FROM meal_plan_entries mpe
    INNER JOIN recipes r ON mpe.recipe_id = r.id
    LEFT JOIN recipe_tags rt ON r.id = rt.recipe_id
    WHERE mpe.meal_plan_id = $1
    GROUP BY mpe.id, r.id
    ORDER BY mpe.meal_date, mpe.meal_type
  `;
  
  const entriesResult = await pool.query(entriesQuery, [planId]);
  
  return {
    ...plan,
    entries: entriesResult.rows
  };
}

/**
 * Create a new meal plan
 * @param {Object} planData - Meal plan data
 * @param {number} planData.familyId - Family ID
 * @param {string} planData.name - Plan name
 * @param {string} planData.startDate - Start date (YYYY-MM-DD)
 * @param {string} planData.endDate - End date (YYYY-MM-DD)
 * @param {Array} planData.entries - Array of meal entries
 * @returns {Promise<Object>} Created meal plan with ID
 */
export async function createMealPlan(planData) {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');
    
    // Insert meal plan
    const planQuery = `
      INSERT INTO meal_plans (family_id, name, start_date, end_date)
      VALUES ($1, $2, $3, $4)
      RETURNING id, name, start_date, end_date, created_at, updated_at
    `;
    
    const planResult = await client.query(planQuery, [
      planData.familyId,
      planData.name,
      planData.startDate,
      planData.endDate
    ]);
    
    const plan = planResult.rows[0];
    
    // Insert meal plan entries
    if (planData.entries && planData.entries.length > 0) {
      for (const entry of planData.entries) {
        const entryQuery = `
          INSERT INTO meal_plan_entries 
          (meal_plan_id, recipe_id, meal_date, meal_type, servings, notes)
          VALUES ($1, $2, $3, $4, $5, $6)
        `;
        
        await client.query(entryQuery, [
          plan.id,
          entry.recipeId,
          entry.mealDate,
          entry.mealType,
          entry.servings || 4,
          entry.notes || null
        ]);
      }
    }
    
    await client.query('COMMIT');
    return plan;
    
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

/**
 * Update a meal plan entry
 * @param {number} entryId - Meal plan entry ID
 * @param {Object} updates - Fields to update
 * @returns {Promise<Object>} Updated entry
 */
export async function updateMealPlanEntry(entryId, updates) {
  const fields = [];
  const values = [];
  let paramCount = 1;
  
  if (updates.recipeId !== undefined) {
    fields.push(`recipe_id = $${paramCount++}`);
    values.push(updates.recipeId);
  }
  
  if (updates.mealDate !== undefined) {
    fields.push(`meal_date = $${paramCount++}`);
    values.push(updates.mealDate);
  }
  
  if (updates.mealType !== undefined) {
    fields.push(`meal_type = $${paramCount++}`);
    values.push(updates.mealType);
  }
  
  if (updates.servings !== undefined) {
    fields.push(`servings = $${paramCount++}`);
    values.push(updates.servings);
  }
  
  if (updates.notes !== undefined) {
    fields.push(`notes = $${paramCount++}`);
    values.push(updates.notes);
  }
  
  if (fields.length === 0) {
    throw new Error('No fields to update');
  }
  
  values.push(entryId);
  
  const query = `
    UPDATE meal_plan_entries
    SET ${fields.join(', ')}
    WHERE id = $${paramCount}
    RETURNING *
  `;
  
  const result = await pool.query(query, values);
  return result.rows[0];
}

/**
 * Delete a meal plan
 * @param {number} planId - Meal plan ID
 * @param {number} familyId - Family ID (for authorization)
 * @returns {Promise<boolean>} True if deleted
 */
export async function deleteMealPlan(planId, familyId) {
  const query = `
    DELETE FROM meal_plans
    WHERE id = $1 AND family_id = $2
    RETURNING id
  `;
  
  const result = await pool.query(query, [planId, familyId]);
  return result.rows.length > 0;
}

/**
 * Generate a weekly meal plan based on preferences
 * This is a simple algorithm that can be enhanced with more sophisticated rules
 * 
 * @param {Object} preferences - Generation preferences
 * @param {number} preferences.familyId - Family ID
 * @param {number} preferences.days - Number of days (default 7)
 * @param {string} preferences.startDate - Start date (YYYY-MM-DD)
 * @param {Array<string>} preferences.cuisines - Preferred cuisines (optional)
 * @param {boolean} preferences.includeVegetarian - Include vegetarian meals (default true)
 * @param {number} preferences.maxCookTime - Max cook time in minutes (optional)
 * @returns {Promise<Object>} Generated meal plan data
 */
export async function generateMealPlan(preferences) {
  const {
    familyId,
    days = 7,
    startDate,
    cuisines = [],
    includeVegetarian = true,
    maxCookTime
  } = preferences;
  
  // Build recipe query with filters
  let recipeQuery = `
    SELECT DISTINCT
      r.id,
      r.name,
      r.cuisine,
      r.cook_time_minutes,
      r.prep_time_minutes,
      r.difficulty,
      array_agg(DISTINCT rt.tag) as tags
    FROM recipes r
    LEFT JOIN recipe_tags rt ON r.id = rt.recipe_id
    WHERE 1=1
  `;
  
  const queryParams = [];
  let paramCount = 1;
  
  if (maxCookTime) {
    recipeQuery += ` AND r.cook_time_minutes <= $${paramCount++}`;
    queryParams.push(maxCookTime);
  }
  
  recipeQuery += ` GROUP BY r.id ORDER BY RANDOM()`;
  
  const recipesResult = await pool.query(recipeQuery, queryParams);
  let availableRecipes = recipesResult.rows;
  
  // Filter by preferences
  if (cuisines.length > 0) {
    availableRecipes = availableRecipes.filter(r => 
      cuisines.some(c => r.cuisine?.toLowerCase().includes(c.toLowerCase()))
    );
  }
  
  // Build meal plan
  const selectedRecipes = [];
  const usedRecipes = new Set();
  
  for (let i = 0; i < days && availableRecipes.length > 0; i++) {
    // Filter out already used recipes
    const unusedRecipes = availableRecipes.filter(r => !usedRecipes.has(r.id));
    
    if (unusedRecipes.length === 0) {
      // If we've used all recipes, reset (for plans longer than recipe count)
      usedRecipes.clear();
      continue;
    }
    
    // Simple selection: pick recipes in order from randomized list
    // Future enhancement: smart algorithm based on variety, nutrition, cook time balance
    const recipe = unusedRecipes[i % unusedRecipes.length];
    selectedRecipes.push(recipe);
    usedRecipes.add(recipe.id);
  }
  
  return {
    recipes: selectedRecipes,
    familyId,
    startDate,
    days
  };
}

export default {
  getMealPlans,
  getMealPlanById,
  createMealPlan,
  updateMealPlanEntry,
  deleteMealPlan,
  generateMealPlan
};
