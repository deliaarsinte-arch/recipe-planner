import React from 'react';
import { useShoppingListStore } from '../stores/shoppingListStore';
import './ShoppingListPage.css';

const ShoppingListPage: React.FC = () => {
  const { items, toggleItem, clearList } = useShoppingListStore();

  const uncheckedCount = items.filter(item => !item.checked).length;
  const checkedCount = items.filter(item => item.checked).length;

  return (
    <div className="shopping-list-page">
      <header className="page-header">
        <div>
          <h1>Shopping List</h1>
          <p className="item-count">
            {uncheckedCount} items remaining • {checkedCount} checked
          </p>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary" onClick={clearList}>
            Clear All
          </button>
          <button className="btn btn-primary">Generate from Meal Plan</button>
        </div>
      </header>

      {items.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🛒</div>
          <h2>No items in your shopping list</h2>
          <p>Generate a shopping list from your meal plan to get started</p>
        </div>
      ) : (
        <div className="shopping-list">
          {items.map((item) => (
            <div
              key={item.id}
              className={`shopping-item ${item.checked ? 'checked' : ''}`}
              onClick={() => toggleItem(item.id)}
            >
              <input
                type="checkbox"
                checked={item.checked}
                onChange={() => toggleItem(item.id)}
                onClick={(e) => e.stopPropagation()}
              />
              <div className="item-details">
                <span className="item-name">{item.name}</span>
                <span className="item-quantity">
                  {item.quantity} {item.unit}
                </span>
              </div>
              {item.ahUrl && (
                <a
                  href={item.ahUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ah-link"
                  onClick={(e) => e.stopPropagation()}
                >
                  View at AH
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ShoppingListPage;
