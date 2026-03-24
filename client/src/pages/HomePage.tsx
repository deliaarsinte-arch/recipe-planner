import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

const HomePage: React.FC = () => {
  return (
    <div className="home-page">
      <div className="hero">
        <h1>Recipe Planner</h1>
        <p>Plan your family meals for the week and generate shopping lists</p>
      </div>
      
      <div className="features">
        <div className="feature-card">
          <h3>📅 7-Day Meal Planning</h3>
          <p>Plan a full week of meals for your family</p>
          <Link to="/meal-planner" className="btn btn-primary">
            Start Planning
          </Link>
        </div>
        
        <div className="feature-card">
          <h3>🛒 Shopping Lists</h3>
          <p>Auto-generate shopping lists from your meal plan</p>
          <Link to="/shopping-list" className="btn btn-primary">
            View Shopping List
          </Link>
        </div>
        
        <div className="feature-card">
          <h3>🏪 Albert Heijn Integration</h3>
          <p>Direct links to items at your local Albert Heijn</p>
          <span className="badge">Coming Soon</span>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
