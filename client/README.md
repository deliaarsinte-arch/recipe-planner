# Recipe Planner - Frontend

React 18 + TypeScript frontend for the Recipe Planner application.

## Tech Stack

- **Framework:** React 18 with TypeScript
- **Build Tool:** Vite
- **Routing:** React Router v6
- **State Management:** Zustand (with persist middleware for offline support)
- **HTTP Client:** Axios
- **Styling:** CSS Modules

## Architecture

### Folder Structure

```
src/
├── components/       # Reusable UI components
│   └── Navbar.tsx   # Main navigation
├── pages/           # Page-level components
│   ├── HomePage.tsx
│   ├── MealPlannerPage.tsx
│   └── ShoppingListPage.tsx
├── stores/          # Zustand state stores
│   ├── authStore.ts
│   ├── mealPlanStore.ts
│   └── shoppingListStore.ts
├── services/        # API clients and external services
│   └── api.ts       # Axios HTTP client
├── types/           # TypeScript type definitions
│   └── index.ts
├── hooks/           # Custom React hooks (to be added)
└── utils/           # Utility functions (to be added)
```

### State Management

**Zustand** is used for global state management with the following stores:

- **authStore:** User authentication and JWT token management
- **mealPlanStore:** Current 7-day meal plan
- **shoppingListStore:** Shopping list items with check/uncheck functionality

All stores use the `persist` middleware to sync with LocalStorage for offline-first capability.

### API Client

The `api.ts` service provides a configured Axios instance with:
- Automatic JWT token injection from localStorage
- 401 error handling (auto-logout on unauthorized)
- Base URL configuration via environment variables

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
VITE_API_URL=http://localhost:3000/api
```

### Development

```bash
npm run dev
```

Runs the app in development mode at `http://localhost:5173`.

### Build

```bash
npm run build
```

Builds the app for production to the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## Key Features

### 7-Day Meal Planner
- Grid view showing meals for the week (breakfast, lunch, dinner)
- Add/edit meals by day and meal type
- Visual meal plan management

### Shopping List
- Auto-generated from meal plan ingredients
- Check/uncheck items as you shop
- Albert Heijn integration links (Phase 1 planned)
- Offline support with LocalStorage persistence

### Offline-First Design
- All state persists to LocalStorage
- Meal plans and shopping lists available offline
- Sync with backend when online

## Performance Targets

- Page load: <3s
- Meal plan generation: <2s
- Shopping list generation: <1s

## Future Enhancements

- [ ] PWA support with service workers
- [ ] Mobile-optimized views
- [ ] Dark mode
- [ ] Recipe search and filtering
- [ ] User preferences and dietary restrictions
- [ ] Family group management
- [ ] Albert Heijn product scraping integration

## Contributing

This is part of the Recipe Planner project. See the main project README for team structure and contribution guidelines.
