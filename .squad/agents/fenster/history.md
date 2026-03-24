# Fenster's Project Knowledge

## Core Context

**User:** ca07xf  
**Project:** recipe-planner — Recipe planning app for families  
**My Domain:** Backend — meal planning logic, Albert Heijn API integration  
**Key Features:**
- Meal planning algorithms
- Albert Heijn supermarket API integration
- Shopping list generation based on meal plans

## Learnings

### Architecture Update (2026-03-24)
**From Verbal's architecture planning:**
- **Backend Stack:** Node.js + Express.js (stateless, container-ready)
- **Database:** PostgreSQL (self-hosted or managed)
- **API Pattern:** Stateless REST endpoints with JWT auth
- **Core Services:** Meal planning engine, shopping list generator, AH integration bridge
- **Constraint Solver:** Rule engine for meal preferences, avoid repeats
- **AH Integration Phases:** Phase 1 (manual ~50 items), Phase 2 (scraping), Phase 3 (official API)
- **Performance Target:** Meal plan generation <2s, shopping list <1s
- **Deployment:** Docker containerized for Railway/Render/AWS

*API design, integration patterns, and backend decisions will be recorded here as work progresses.*

### Express Backend Setup (2024-03-24)
**Initial server infrastructure created:**
- **Directory Structure:** `server/src/{routes,controllers,models,middleware,config,migrations}`
- **Core Files:** server.js (Express app), database.js (PostgreSQL connection pool)
- **Security:** Helmet for HTTP headers, CORS for frontend access, rate limiting (100 req/15min)
- **Authentication:** JWT middleware ready (not yet implemented)
- **API Routes:** Stubbed endpoints for /api/auth, /api/meals, /api/plans, /api/shopping
- **Database Schema:** 11 core tables (users, families, recipes, meal_plans, shopping_lists, etc.)
- **Migration System:** Automated migration runner tracks executed migrations
- **Environment Config:** dotenv for secrets, default dev config provided
- **Key Patterns:** 
  - PostgreSQL connection pooling (max 20 connections)
  - Automatic updated_at triggers on relevant tables
  - Protected routes use authenticateToken middleware
  - RESTful API design with proper status codes
  - Error handling middleware with dev/prod modes
- **Performance Indexes:** Added on foreign keys and frequently queried fields
- **Albert Heijn Integration:** Schema includes ah_product_id and ah_product_url fields for Phase 1 manual mapping
- **Next Steps:** Implement auth controllers, meal planning algorithm, shopping list generator

### Recipe Dataset Creation (2024-03-24)
**Thermomix TM6 Recipe Collection:**
- **File Location:** `server/data/thermomix-recipes.json`
- **Dataset Size:** 27 comprehensive recipes designed for family of 4 (expanded from 18)
- **Recipe Categories:**
  - Dutch/European cuisine (optimized for Albert Heijn ingredients)
  - Romanian traditional dishes (Sarmale, Mămăligă, Mici, Papanași)
  - Italian favorites (Spaghetti Bolognese, Lasagne, Risotto, Minestrone variants, Enhanced Pasta Bolognese)
  - Asian cuisine (Chicken Curry, Thai Red Curry, Teriyaki Chicken)
  - American breakfast (Pancakes, Muffins)
  - Multiple difficulty levels (easy, medium)
  - Dietary variety (vegetarian: 9, vegan: 3, meat dishes: 15)
- **Recipe Structure:**
  - Complete ingredient lists with quantities and units
  - Step-by-step Thermomix TM6 instructions leveraging device features
  - Metadata: prep_time, cook_time, servings, difficulty, cuisine
  - Tags for filtering (vegetarian, vegan, dinner, lunch, soup, etc.)
  - Instructions optimized for TM6 (temps, speeds, steaming, mixing)
- **Notable Recipes:**
  - Traditional Dutch: Stamppot Boerenkool, Aardappelpuree met Gehaktballen, Tomatensoep
  - Romanian: Sarmale (cabbage rolls), Mămăligă (polenta), Mici (sausages), Papanași (dessert)
  - Italian: Spaghetti Bolognese, Lasagne, Risotto, Minestrone variants, Pasta Bolognese (enhanced)
  - Asian: Chicken Curry, Thai Red Curry, Teriyaki Chicken
  - Soups: Multiple vegetarian/vegan options (Lentil, Vegetable Bean, Cauliflower Curry, Minestrone)
  - Breakfast: Pancakes, Chocolate Muffins, Vanilla Muffins
  - Mexican: Chili Con Carne (Dutch version)
- **Seed Script:** `server/data/seed-recipes.js`
  - Imports recipes into PostgreSQL database
  - Prevents duplicates (checks by recipe name)
  - Inserts into recipes, recipe_ingredients, recipe_instructions, recipe_tags tables
  - Transaction-safe (ROLLBACK on error)
  - Usage: `npm run seed:recipes` from server directory
  - **Updated:** Converted to ES modules (import/export) for compatibility with package.json "type": "module"
- **Database Integration:**
  - Ready for ah_product_id mapping (Phase 1 manual AH integration)
  - Follows existing schema from 001_initial_schema.sql
  - All recipes have servings=4 (matching family size requirement)
- **Key Files:**
  - `server/data/thermomix-recipes.json` - Recipe dataset (27 recipes)
  - `server/data/seed-recipes.js` - Import script (ES module format)
  - `server/data/README.md` - Documentation
  - `server/data/RECIPE_UPDATE_2024-03-24.md` - Update documentation
  - `server/data/RECIPE_CATALOG.md` - Browseable recipe catalog
- **Script Updates:** Added `seed:recipes` script to server/package.json
- **Last Updated:** 2026-03-24 (added 9 new recipes: 4 Romanian, 2 Italian, 3 international breakfast items)

### Meal Plan Feature Implementation (2026-03-24)
**Complete meal planning system for weekly dinner planning:**
- **Sample Meal Plan:** `server/data/weekly-meal-plan.json`
  - 7-day balanced dinner plan using Thermomix recipes
  - Mix of cuisines: Dutch, Italian, Romanian, Asian, Indian
  - Variety in cook times: quick weeknight (20-35min) + weekend projects (60-90min)
  - Vegetarian/vegan options: Monday (tomato soup), Thursday (curry)
  - All recipes sized for family of 4
- **Backend Controller:** `server/src/controllers/mealPlanController.js`
  - Full CRUD operations for meal plans
  - `getMealPlans()` - List all plans with meal counts
  - `getMealPlanById()` - Get plan with entries and full recipe details
  - `createMealPlan()` - Atomic creation with entries (transaction-safe)
  - `updateMealPlanEntry()` - Granular entry updates
  - `deleteMealPlan()` - Soft delete with cascade
  - `generateMealPlan()` - Smart generation based on preferences (cuisines, cook time, dietary)
- **API Routes:** `server/src/routes/plans.js` (converted to ES modules)
  - `GET /api/plans` - List family's meal plans
  - `GET /api/plans/:id` - Get detailed plan with entries
  - `POST /api/plans` - Create custom meal plan
  - `POST /api/plans/generate` - Generate suggestions (2-step: generate → review → create)
  - `PUT /api/plans/entries/:id` - Update single meal entry
  - `DELETE /api/plans/:id` - Delete meal plan
- **Seed Script:** `server/data/seed-meal-plan.js`
  - Imports sample meal plan to database
  - Creates "Demo Family" if needed
  - Links recipes by name (requires recipes seeded first)
  - Transaction-safe with rollback on error
  - npm script: `npm run seed:mealplan`
- **API Design Patterns:**
  - Separation of concerns: generation vs creation (user control)
  - Authorization: family_id from JWT, not request body
  - Efficient queries: JOIN with array_agg for tags (no N+1)
  - Transaction safety: plan + entries created atomically
  - Entry-level updates for flexibility
- **Performance:**
  - Current generation: <500ms (simple random selection)
  - Database indexes on foreign keys
  - Single query for plan details (no N+1)
  - Future enhancement: sophisticated constraint solver (<2s target)
- **Future Enhancements Identified:**
  - Smart generation algorithm (variety rules, nutrition balance, cost optimization)
  - Preference learning from user substitutions
  - Shopping list generation from meal plan
  - Seasonal ingredient awareness
  - Leftover tracking
- **Key Files:**
  - `server/data/weekly-meal-plan.json` - Sample 7-day plan
  - `server/data/seed-meal-plan.js` - Import script
  - `server/src/controllers/mealPlanController.js` - Business logic
  - `server/src/routes/plans.js` - REST endpoints
  - `server/data/MEAL_PLAN_FEATURE.md` - Complete documentation
- **Integration Points:**
  - Frontend (Keaton) can now fetch/display meal plans
  - Shopping list generation ready (schema exists, needs implementation)
  - Albert Heijn integration Phase 2: map ingredients to products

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
