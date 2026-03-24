import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import * as mealPlanController from '../controllers/mealPlanController.js';

const router = express.Router();

// GET /api/plans - Get all meal plans (protected)
router.get('/', authenticateToken, async (req, res) => {
  try {
    const familyId = req.user.familyId || 1; // TODO: Get from authenticated user
    const plans = await mealPlanController.getMealPlans(familyId);
    res.status(200).json({ plans });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/plans/:id - Get single meal plan (protected)
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const planId = parseInt(req.params.id);
    const familyId = req.user.familyId || 1; // TODO: Get from authenticated user
    
    const plan = await mealPlanController.getMealPlanById(planId, familyId);
    
    if (!plan) {
      return res.status(404).json({ error: 'Meal plan not found' });
    }
    
    res.status(200).json({ plan });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/plans/generate - Generate meal plan (protected)
router.post('/generate', authenticateToken, async (req, res) => {
  try {
    const familyId = req.user.familyId || 1; // TODO: Get from authenticated user
    const preferences = {
      familyId,
      days: req.body.days || 7,
      startDate: req.body.startDate || new Date().toISOString().split('T')[0],
      cuisines: req.body.cuisines || [],
      includeVegetarian: req.body.includeVegetarian !== false,
      maxCookTime: req.body.maxCookTime
    };
    
    const generatedPlan = await mealPlanController.generateMealPlan(preferences);
    
    res.status(200).json({ 
      message: 'Meal plan generated successfully',
      plan: generatedPlan
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/plans - Create a new meal plan (protected)
router.post('/', authenticateToken, async (req, res) => {
  try {
    const familyId = req.user.familyId || 1; // TODO: Get from authenticated user
    
    const planData = {
      familyId,
      name: req.body.name,
      startDate: req.body.startDate,
      endDate: req.body.endDate,
      entries: req.body.entries
    };
    
    const plan = await mealPlanController.createMealPlan(planData);
    
    res.status(201).json({ 
      message: 'Meal plan created successfully',
      plan 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT /api/plans/entries/:id - Update meal plan entry (protected)
router.put('/entries/:id', authenticateToken, async (req, res) => {
  try {
    const entryId = parseInt(req.params.id);
    const updates = req.body;
    
    const updatedEntry = await mealPlanController.updateMealPlanEntry(entryId, updates);
    
    res.status(200).json({ 
      message: 'Meal plan entry updated successfully',
      entry: updatedEntry
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE /api/plans/:id - Delete meal plan (protected)
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const planId = parseInt(req.params.id);
    const familyId = req.user.familyId || 1; // TODO: Get from authenticated user
    
    const deleted = await mealPlanController.deleteMealPlan(planId, familyId);
    
    if (!deleted) {
      return res.status(404).json({ error: 'Meal plan not found' });
    }
    
    res.status(200).json({ 
      message: 'Meal plan deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
