# Keaton's Project Knowledge

## Core Context

**User:** ca07xf  
**Project:** recipe-planner — Recipe planning app for families  
**My Domain:** Frontend — meal planning UI, shopping list interface  
**Key Features:**
- 7-day meal planning view
- Shopping list display
- Family-friendly design (family of 4)

## Learnings

### Architecture Update (2026-03-24)
**From Verbal's architecture planning:**
- **Frontend Stack:** React 18 (TypeScript) + Zustand for state management
- **UI Focus:** Offline-first PWA, responsive for family of 4
- **Key UI Components:** Meal planner view, shopping list interface, preference settings
- **Performance Target:** Page load <3s, meal plan generation <2s
- **State Strategy:** Client-side sync with LocalStorage for offline support

### Frontend Setup Complete (2026-03-24)
**Initial React application scaffolded:**
- **Build Tool:** Vite (fast dev server, optimized builds)
- **Project Location:** `/client/` folder in project root
- **Routing:** React Router v6 with 3 initial routes (/, /meal-planner, /shopping-list)
- **HTTP Client:** Axios with JWT interceptors and auto-logout on 401
- **Styling:** CSS Modules for component-scoped styles
- **Dev Server:** Running on http://localhost:5173

**State Management Setup:**
- Created 3 Zustand stores with persist middleware:
  - `authStore` - JWT token + user session management
  - `mealPlanStore` - Current 7-day meal plan
  - `shoppingListStore` - Shopping list with check/uncheck
- All stores sync to LocalStorage for offline-first functionality

**Component Architecture:**
- `/components` - Reusable UI (Navbar with active route highlighting)
- `/pages` - Route-level components (HomePage, MealPlannerPage, ShoppingListPage)
- `/stores` - Zustand state stores with TypeScript
- `/services` - API client configuration
- `/types` - Shared TypeScript interfaces (Recipe, MealPlan, ShoppingListItem, etc.)
- `/hooks` & `/utils` - Folders created for future custom hooks and utilities

**Key Files:**
- `src/services/api.ts` - Configured Axios instance with auth interceptors
- `src/types/index.ts` - Core TypeScript interfaces for domain models
- `src/components/Navbar.tsx` - Main navigation with route highlighting
- `src/pages/MealPlannerPage.tsx` - 7-day grid view (7 days × 3 meal types)
- `src/pages/ShoppingListPage.tsx` - Checklist with AH link support

**Build & Deployment:**
- Build verified successful (239KB JS bundle gzipped to 76KB)
- Dev server starts in <1s
- TypeScript strict mode enabled with `verbatimModuleSyntax`
- Environment variables via `.env` file (VITE_API_URL)
- Test files properly excluded from production build
- Separate vitest.config.ts for test configuration

**Next Steps for Frontend:**
- Connect to backend API endpoints (when available)
- Implement meal plan generation UI
- Add recipe selection/search functionality
- Implement shopping list generation from meal plan
- Add user authentication UI (login/register pages)
- Enhance mobile responsiveness
- Add loading states and error handling

*UI patterns, component architecture, and frontend decisions will be recorded here as work progresses.*

## Architecture & Setup — Full Team Context (2026-03-24)

**Project Structure Overview:**
All agents now share the following coordinated setup:

### Monorepo Layout
```
recipe-planner/
├── client/              # Keaton (Frontend)
│   ├── src/
│   ├── vite.config.ts
│   └── vitest.config.ts
├── server/              # Fenster (Backend)
│   ├── src/
│   ├── migrations/
│   └── vitest.config.ts
├── shared/              # All agents import from here
│   ├── src/types/       # Zod schemas
│   └── src/utils/       # Shared utilities
├── e2e/                 # Hockney (Testing)
│   ├── tests/
│   └── playwright.config.ts
├── docker-compose.yml   # PostgreSQL + pgAdmin
└── package.json         # Root workspace config
```

### Integration Points Between Agents
1. **Keaton ↔ Fenster:** API at `http://localhost:3001/api/`
   - Request/response types in `shared/src/types/`
   - JWT auth tokens in Zustand store, passed via axios interceptors
   
2. **Verbal's Schema ↔ Fenster:** Database schema in `server/src/migrations/001_initial_schema.sql`
   - All tables created and indexed
   - Relationship integrity enforced at DB level
   
3. **Verbal's Types ↔ All:** Shared types in `shared/src/types/index.ts`
   - Zod schemas for runtime validation
   - TypeScript interfaces for static typing
   
4. **Hockney's Tests:** Span entire monorepo
   - Client tests: Vitest with React Testing Library
   - Server tests: Vitest with Supertest + test database
   - E2E tests: Playwright against full stack

### Development Commands (All Agents)
- `npm install` — Set up entire monorepo with workspace hoisting
- `npm run dev` — Start client (5173) + server (3001) concurrently
- `npm run build` — Build all workspaces
- `npm run test` — Run all tests (client, server, E2E)
- `npm run docker:up` — Start PostgreSQL for development

### Communication Conventions
- **Shared Types:** Any API or data model change → discuss in `.squad/decisions.md`
- **Database Changes:** Migrations require coordination (Fenster + Hockney)
- **API Contracts:** Keaton and Fenster align on endpoints before implementation
- **Test Coordination:** Hockney provides test scaffolding; Keaton/Fenster implement logic

### Key Files All Agents Should Know
- `.squad/decisions.md` — All architectural decisions
- `.squad/agents/*/history.md` — Each agent's learnings
- `DEVELOPMENT.md` — Team conventions and workflow
- `TESTING.md` — Complete testing guide
- `DATABASE_SETUP.md` — Database schema and setup
