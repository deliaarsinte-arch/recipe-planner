# Verbal's Project Knowledge

## Core Context

**User:** ca07xf  
**Project:** recipe-planner — Recipe planning app for families  
**Stack:** TBD (to be defined with the team)  
**Key Features:**
- 7-day dinner planning for family of 4
- Integration with Albert Heijn Supermarket for online ordering
- Shopping list generation

## Learnings

### Architecture Decisions (2026-03-24)
- **Stack:** React 18 (TS) + Express.js + PostgreSQL
  - Single language (JS/TS) for faster iteration
  - PostgreSQL chosen for relational schema fit (recipes, meals, shopping lists)
  - Express chosen for simplicity; ecosystem larger than Fastify/Hapi
  
- **Pattern:** Stateless client-server with offline-first capability
  - Frontend state in Zustand + LocalStorage
  - Backend purely API-driven (easy to scale horizontally)
  - Enables family planning even with connectivity gaps
  
- **AH Integration - Phased Approach:**
  - Phase 1 (MVP): Manual hardcoded mapping (~50 common items)
  - Phase 2: Catalog scraping with fuzzy matching
  - Phase 3: Official API integration (if available)
  - Reasoning: Reduce launch complexity, validate demand before heavy integration
  
- **Deployment:** Docker-friendly (Express container + managed PostgreSQL or self-hosted)
  - Multiple hosting options supported (Railway, Render, AWS, home lab)
  - Frontend: Static (Netlify/Vercel or nginx)
  
- **Key Components Identified:**
  - Meal Planning Engine (constraint solver, preference application)
  - Shopping List Generator (ingredient aggregation + AH mapping)
  - Albert Heijn Service (product search, pricing)
  - User/Family Management (auth, preferences)
  
### Data Model Insights
- Recipe storage: JSON for ingredients/instructions initially (allows flexibility)
- Can normalize later if performance requires
- Simple normalization for meal plan entries (day_of_week + meal_type)
- Shopping lists denormalized with AH product URLs for easy shopping

### MVP Timeline
- Week 1–4: Core (recipes, meal planning, basic shopping list)
- Week 5–6: AH Phase 1 integration, family groups
- Week 7–8: User preferences, constraint solver polish
- Post-launch: Mobile, scraping, recommendations

### Open Questions for Team
- Self-hosted vs. cloud deployment preference?
- Mobile-first or web-only for MVP?
- Recipe source (hardcode, user imports, or scrape)?
- Localization (English only or Dutch/multilingual)?
- AH scraping/integration legal feasibility?

### Key File Paths
- Architecture doc: `.squad/decisions/inbox/verbal-architecture-plan.md`
- Will establish `/src` structure once team approves

### Project Setup (2026-03-24)
- **Monorepo Structure:** Created npm workspaces with client/, server/, shared/
  - client/ — React 18 + Vite + TypeScript
  - server/ — Express + TypeScript + PostgreSQL
  - shared/ — Shared Zod schemas and utilities
  
- **Configuration Files Created:**
  - Root package.json with workspace scripts and concurrently for parallel dev
  - .env.example with all required environment variables
  - docker-compose.yml for PostgreSQL 15 local development
  - .gitignore extended for Node.js, TypeScript, IDEs
  
- **Documentation Created:**
  - README.md — Quick start, features, deployment
  - DATABASE_SETUP.md — Complete database schema and setup guide
  - DEVELOPMENT.md — Team development workflow and conventions
  
- **Database Schema:**
  - Complete PostgreSQL schema in server/migrations/init.sql
  - Tables: users, families, family_members, recipes, meal_plans, meal_plan_entries, shopping_lists, ah_product_mappings
  - JSONB for ingredients/instructions (flexibility)
  - Proper indexes on foreign keys and common queries
  - Triggers for updated_at timestamps
  
- **Shared Types:**
  - Comprehensive Zod schemas for all entities in shared/src/types/
  - Type safety across client and server
  - Utility functions for date/week calculations and ingredient aggregation
  
- **Development Setup:**
  - npm run dev — starts both client (port 5173) and server (port 3001)
  - npm run docker:up — starts PostgreSQL in Docker
  - npm run db:migrate — runs database migrations
  - All workspaces ready for Keaton, Fenster, and Hockney to begin implementation
  
- **Team Coordination:**
  - Standard folder structure established: client/src/, server/src/, shared/src/
  - Workspace dependencies configured for easy cross-workspace imports
  - TypeScript configurations aligned across all workspaces
  - Migration and seed scripts scaffolded for Hockney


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
