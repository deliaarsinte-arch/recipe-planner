import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import './Navbar.css';

const Navbar: React.FC = () => {
  const location = useLocation();
  const { user, logout } = useAuthStore();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          🍽️ Recipe Planner
        </Link>
        
        <div className="navbar-links">
          <Link 
            to="/" 
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
          >
            Home
          </Link>
          <Link 
            to="/meal-planner" 
            className={`nav-link ${isActive('/meal-planner') ? 'active' : ''}`}
          >
            Meal Planner
          </Link>
          <Link 
            to="/shopping-list" 
            className={`nav-link ${isActive('/shopping-list') ? 'active' : ''}`}
          >
            Shopping List
          </Link>
        </div>

        <div className="navbar-auth">
          {user ? (
            <>
              <span className="user-name">👤 {user.name}</span>
              <button onClick={logout} className="btn-logout">
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="btn-login">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
