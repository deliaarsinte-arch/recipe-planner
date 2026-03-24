# Hockney's Project Knowledge

## Core Context

**User:** ca07xf  
**Project:** recipe-planner — Recipe planning app for families  
**My Domain:** Testing — quality assurance, edge cases, integration reliability  
**Key Test Areas:**
- 7-day planning logic correctness
- Family preferences and dietary restrictions
- Albert Heijn API integration reliability
- Shopping list accuracy

## Learnings

### Architecture Update (2026-03-24)
**From Verbal's architecture planning:**
- **Testing Strategy:** Unit tests (Jest), integration E2E with test DB, manual QA
- **Key Test Areas:** 7-day planning logic, family preferences, AH integration reliability, shopping list accuracy
- **Performance Targets:** Meal plan <2s, shopping list <1s, page load <3s
- **Quality Gates:** Feature checklists before releases, CI/CD via GitHub Actions
- **Reliability Target:** 99% uptime (best-effort), daily DB backups
- **Error Monitoring:** Sentry for production issues
- **MVP Timeline:** 4 weeks to working app with core features

*Test strategies, edge cases discovered, and quality patterns will be recorded here as work progresses.*

### Testing Infrastructure Setup (2026-03-24)
**Comprehensive test framework established for both frontend and backend:**

**Frontend (client/):**
- Vitest with React Testing Library (integrated with Vite)
- Configuration: `client/vite.config.ts` (test config), `client/vitest.setup.ts`
- Tests: `client/__tests__/mealPlanning.test.tsx`, `client/__tests__/shoppingList.test.tsx`
- Coverage thresholds: 70% across all metrics
- Test scripts: `test`, `test:watch`, `test:coverage`, `test:ui`

**Backend (server/):**
- Vitest with Supertest for API testing
- Configuration: `server/vitest.config.ts`, `server/vitest.setup.ts`
- API tests: `server/__tests__/api/mealPlans.test.ts`, `server/__tests__/api/shoppingLists.test.ts`
- Integration tests: `server/__tests__/integration/database.test.ts`
- Test database: `postgresql://test:test@localhost:5432/recipe_planner_test`
- Coverage thresholds: 70% across all metrics

**E2E (e2e/):**
- Playwright for cross-browser testing
- Configuration: `e2e/playwright.config.ts`
- Tests: `e2e/tests/mealPlanning.spec.ts`, `e2e/tests/authentication.spec.ts`
- Supports Chrome, Firefox, Safari, Mobile Chrome, Mobile Safari
- Performance validation: page load <3s, meal plan <2s, shopping list <1s

**CI/CD:**
- GitHub Actions workflow: `.github/workflows/test.yml`
- Separate jobs for client, server, E2E
- PostgreSQL service for integration tests
- Coverage reporting to Codecov

**Test Coverage:**
- 7-day meal planning logic (restrictions, family size, preferences)
- Shopping list generation (aggregation, AH mapping, accuracy)
- API endpoints (CRUD, auth, validation, performance)
- Database operations (transactions, parameterization, concurrency)
- Complete user workflows (auth, meal planning, shopping lists)
- Edge cases (empty data, conflicts, extreme values)
- Performance requirements enforcement

**Key Patterns:**
- Vitest chosen over Jest (better Vite integration, faster, modern)
- Test structure mirrors src structure
- Mock implementations included for Keaton/Fenster to replace
- All performance targets encoded in tests
- Comprehensive documentation in TESTING.md

**File Paths:**
- Frontend config: `client/vite.config.ts`, `client/vitest.setup.ts`
- Backend config: `server/vitest.config.ts`, `server/vitest.setup.ts`
- E2E config: `e2e/playwright.config.ts`
- CI: `.github/workflows/test.yml`
- Docs: `TESTING.md` (comprehensive guide)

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
