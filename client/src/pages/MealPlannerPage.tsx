import React from 'react';
import { useMealPlanStore } from '../stores/mealPlanStore';
import './MealPlannerPage.css';

const MealPlannerPage: React.FC = () => {
  const { currentMealPlan } = useMealPlanStore();
  
  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const mealTypes = ['breakfast', 'lunch', 'dinner'];

  return (
    <div className="meal-planner-page">
      <header className="page-header">
        <h1>7-Day Meal Planner</h1>
        <div className="header-actions">
          <button className="btn btn-secondary">Load Plan</button>
          <button className="btn btn-primary">Generate Plan</button>
        </div>
      </header>

      <div className="meal-grid">
        <div className="meal-grid-header">
          <div className="meal-grid-cell header-cell"></div>
          {mealTypes.map((type) => (
            <div key={type} className="meal-grid-cell header-cell">
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </div>
          ))}
        </div>

        {daysOfWeek.map((day) => (
          <div key={day} className="meal-grid-row">
            <div className="meal-grid-cell day-cell">{day}</div>
            {mealTypes.map((type) => (
              <div key={`${day}-${type}`} className="meal-grid-cell meal-cell">
                <div className="meal-placeholder">
                  <span>+ Add Meal</span>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      {!currentMealPlan && (
        <div className="empty-state">
          <p>No meal plan yet. Generate one to get started!</p>
        </div>
      )}
    </div>
  );
};

export default MealPlannerPage;
