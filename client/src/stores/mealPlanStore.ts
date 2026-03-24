import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { MealPlan } from '../types';

interface MealPlanState {
  currentMealPlan: MealPlan | null;
  setMealPlan: (plan: MealPlan) => void;
  clearMealPlan: () => void;
}

export const useMealPlanStore = create<MealPlanState>()(
  persist(
    (set) => ({
      currentMealPlan: null,
      setMealPlan: (plan) => set({ currentMealPlan: plan }),
      clearMealPlan: () => set({ currentMealPlan: null }),
    }),
    {
      name: 'meal-plan-storage',
    }
  )
);
