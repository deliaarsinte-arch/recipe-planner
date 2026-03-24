# Frontend Quick Start

## Development

```bash
cd client
npm install      # Install dependencies
npm run dev      # Start dev server at http://localhost:5173
```

## Build

```bash
npm run build    # Production build → dist/
npm run preview  # Preview production build
```

## Project Structure

```
src/
├── components/       # Reusable UI components (Navbar)
├── pages/           # Route pages (Home, MealPlanner, ShoppingList)
├── stores/          # Zustand state (auth, mealPlan, shoppingList)
├── services/        # API client (Axios)
├── types/           # TypeScript interfaces
├── hooks/           # Custom hooks (empty, ready for use)
└── utils/           # Utility functions (empty, ready for use)
```

## Key Technologies

- **React 18** + TypeScript
- **Vite** (build tool)
- **React Router** (routing)
- **Zustand** (state + offline persistence)
- **Axios** (HTTP client with JWT auth)

## Configuration

Edit `.env` to configure API endpoint:

```
VITE_API_URL=http://localhost:3000/api
```

## Current Pages

1. **/** - Home page with feature overview
2. **/meal-planner** - 7-day meal planning grid
3. **/shopping-list** - Shopping list with checkboxes

All pages are placeholder UI ready for backend integration.
