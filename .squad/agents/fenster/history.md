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
