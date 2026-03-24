# Decisions

## Active Decisions

### Recipe Planner — Technical Architecture

**Decision Date:** 2026-03-24  
**Author:** Verbal (Lead)  
**Status:** Proposed (awaiting team review)  

#### Executive Summary
This document defines the technical architecture for a family-focused recipe planning application with Albert Heijn supermarket integration. The solution prioritizes simplicity, maintainability, and offline-first capability.

#### Tech Stack Decision
- **Frontend:** React 18 (TypeScript) + Zustand (state management)
- **Backend:** Node.js with Express.js, stateless & containerized
- **Database:** PostgreSQL (self-hosted or managed service)
- **External APIs:** Albert Heijn integration (phased approach)
- **Authentication:** JWT tokens (simple, family-app appropriate)

#### Architecture Pattern: Client-Server + Offline-First
- Offline capability: Family can browse/plan meals without internet
- Local state sync: Zustand + LocalStorage with backend sync
- Stateless server: Easy to scale and deploy
- Clean separation: Frontend/backend can evolve independently

#### Key Components
1. **Meal Planning Engine** — recipes, 7-day plans, constraint solver
2. **Shopping List Generator** — ingredient aggregation & AH mapping
3. **Albert Heijn Integration** — phased approach (manual → scraping → API)
4. **User & Family Management** — auth, preferences, groups
5. **Admin/Maintenance** — recipe CRUD, analytics

#### Deployment Topology
- **Development:** Local Docker PostgreSQL + Express + React HMR
- **Production:** Docker backend (Railway/Render/AWS), React static hosting, managed PostgreSQL
- **Target:** Family app, best-effort 99% uptime

#### Feature Timeline
- **MVP (Weeks 1–4):** Auth, recipe CRUD, meal plan generator, shopping list
- **v1.1 (Weeks 5–6):** AH Phase 1 (manual mapping), family groups
- **v1.2 (Weeks 7–8):** User preferences, constraint solver, analytics
- **v2 (Post-launch):** Mobile app, AH scraping/API, ML recommendations

#### Non-Functional Requirements
- Meal plan generation: <2s | Shopping list: <1s | Page load: <3s
- 99% uptime, daily backups, error monitoring (Sentry)
- Security: bcrypt, parameterized queries, CSRF protection, input validation
- Scalability: Stateless backend ready for horizontal scaling

#### Albert Heijn Integration Strategy (Phased)
- **Phase 1 (MVP):** Manual ~50 common items with hardcoded AH URLs
- **Phase 2:** Build scraper for broader catalog, fuzzy matching
- **Phase 3:** Official AH API (if available)

#### Success Metrics
✅ Family plans 7 days of meals in <10 min  
✅ Shopping list with <2 missing items  
✅ Works offline, syncs online  
✅ <3s page load time  
✅ Zero data loss (backups functional)  

#### Open Questions for Team
1. Self-hosted vs. cloud deployment preference?
2. Mobile-first (React Native) or web-only?
3. Recipe source (hardcode, user imports, scrape)?
4. Localization needs (English, Dutch, other)?
5. Legal approval for AH platform integration?

#### Next Steps
1. Team review and discussion of trade-offs
2. Create detailed API specification
3. Design precise database schema
4. Set up development environment
5. Implement authentication
6. Build MVP features

**Owner:** Verbal (Lead)  
**Reviewers:** Pending team feedback  
**Last Updated:** 2026-03-24

---

## Monorepo Workspace Setup

**Decision Date:** 2026-03-24  
**Author:** Verbal (Lead)  
**Status:** Implemented  
**Category:** Project Structure  

### Decision
Use npm workspaces for a monorepo structure with three packages:
- `@recipe-planner/client` — React frontend
- `@recipe-planner/server` — Express backend
- `@recipe-planner/shared` — Shared types and utilities

### Rationale

**Why Monorepo:**
- Single source of truth for TypeScript types (shared package)
- Coordinated versioning across frontend/backend
- Simplified dependency management
- Easier refactoring across boundaries
- Single `npm install` for entire project

**Why npm Workspaces (vs. Lerna/Turborepo):**
- Built into npm, no extra tooling
- Sufficient for our scale (3 packages)
- Fast install with workspace hoisting
- Simple mental model for the team

**Package Structure:**
```
recipe-planner/
├── client/          # Frontend (port 5173)
├── server/          # Backend (port 3001)
├── shared/          # Types, schemas, utils
└── package.json     # Root workspace config
```

### Implementation Details

**Root Scripts**
- `npm run dev` — Start both client and server (concurrently)
- `npm run build` — Build all workspaces
- `npm run test` — Run tests in all workspaces
- `npm run docker:up` — Start PostgreSQL container

**Shared Package**
Contains Zod schemas for runtime validation + TypeScript types:
- All API request/response types
- Database entity types
- Utility functions (date handling, ingredient aggregation)

Both client and server import from `@recipe-planner/shared`.

**TypeScript Configuration**
- Each workspace has own tsconfig.json
- Shared package uses `moduleResolution: "bundler"`
- Server/client can directly import from `shared/src/`

### Alternatives Considered

**Polyrepo (separate repos):**
- ❌ Type sync complexity
- ❌ Versioning coordination overhead
- ❌ More repos to manage

**Turborepo:**
- ❌ Overkill for 3 packages
- ❌ Extra tooling to learn

**Lerna:**
- ❌ Not actively maintained
- ❌ npm workspaces covers our needs

### Consequences

**Positive:**
- Type safety across client/server boundary
- Single command to start everything
- Fast iteration on shared code
- Easy onboarding (one repo to clone)

**Negative:**
- Slightly larger initial complexity
- All packages share dependency versions (usually good, occasionally constraining)

### Team Coordination

**Keaton (Frontend):** Work in `client/src/`, import types from `shared/`
**Fenster (Backend):** Work in `server/src/`, import types from `shared/`
**Hockney (Database):** Migrations in `server/migrations/`, schema in `shared/src/types/`

**Shared Package Changes:** Coordinate with team, affects everyone.

### Files Created
- Root `package.json` with workspaces array
- `client/package.json`, `server/package.json`, `shared/package.json`
- `shared/src/types/index.ts` with all Zod schemas
- `shared/src/utils/index.ts` with utility functions
- Docker Compose for PostgreSQL
- Complete documentation (README, DATABASE_SETUP, DEVELOPMENT)

### Next Steps
1. Keaton: Set up Vite + React in client/
2. Fenster: Set up Express server in server/
3. Hockney: Implement migration runner and seed data
4. All: Run `npm install` to link workspaces

---

## Frontend Setup — Vite + CSS Modules

**Decision Date:** 2026-03-24  
**Author:** Keaton (Frontend)  
**Status:** Implemented

### Summary
Set up React 18 frontend application using Vite as the build tool and CSS Modules for styling.

### Decision Details

#### Build Tool: Vite
**Chosen:** Vite over Create React App
**Rationale:**
- Faster dev server startup (<1s vs 10-30s)
- Lightning-fast HMR with ES modules
- Optimized production builds (76KB gzipped bundle)
- Better TypeScript support out of the box
- Modern and actively maintained (CRA is deprecated)

#### Styling: CSS Modules
**Chosen:** CSS Modules over styled-components
**Rationale:**
- Zero runtime overhead (compiled at build time)
- Component-scoped styles without naming conflicts
- Familiar CSS syntax (lower learning curve for team)
- No JavaScript bundle bloat
- Better for SSR/SSG in future if needed

#### State Management: Zustand with Persist
**Implementation:**
- Created 3 stores: auth, meal plan, shopping list
- All stores persist to LocalStorage automatically
- Supports offline-first requirement from architecture
- Lightweight (no Provider wrapper needed like Context)

#### Routing: React Router v6
**Implementation:**
- Client-side routing with 3 initial routes
- Navbar component with active route highlighting
- Clean route structure ready for auth guards

### Alternatives Considered

1. **Create React App** — Deprecated, slow startup
2. **Next.js** — Overkill for this SPA, adds complexity
3. **Styled-components** — Runtime overhead, bundle size impact
4. **Tailwind CSS** — Considered but CSS Modules chosen for simplicity

### Impact

- ✅ Dev server ready at http://localhost:5173
- ✅ Production build verified (239KB → 76KB gzipped)
- ✅ TypeScript strict mode enforced
- ✅ Offline-first capability via LocalStorage persistence
- ✅ Clean component structure ready for feature development

### Integration Points

- Backend API: Axios client configured at `src/services/api.ts`
- Environment: `.env` file with `VITE_API_URL` (defaults to localhost:3000)
- Auth: JWT token management in authStore with axios interceptors

### Next Steps

- Backend team (Fenster) to provide API endpoint specifications
- Implement authentication UI (login/register pages)
- Connect meal planner to backend API
- Add loading states and error boundaries

**Reviewers:** Team review requested  
**Related:** Verbal's architecture decision (React 18 + Zustand)

---

## Backend Architecture — Express + PostgreSQL

**Date:** 2024-03-24  
**Author:** Fenster (Backend Developer)  
**Status:** Implemented

### Decision

Implemented Express.js backend with PostgreSQL database using a clean layered architecture:
- **Routes** handle HTTP requests and validation
- **Controllers** implement business logic (to be added)
- **Models** define data access patterns (to be added)
- **Middleware** handles cross-cutting concerns (auth, error handling)
- **Config** manages database connections and environment variables

### Rationale

#### Express.js
- Lightweight and flexible for RESTful APIs
- Large ecosystem and community support
- Easy to containerize and deploy
- Aligns with team decision for Node.js backend

#### PostgreSQL Schema Design
- **Normalized structure:** Separate tables for recipes, ingredients, instructions, tags
- **Family-centric:** Multi-family support via user_families junction table
- **Meal planning:** meal_plans and meal_plan_entries allow flexible 7-day planning
- **Shopping lists:** Separate from meal plans for flexibility
- **Albert Heijn integration:** ah_product_id and ah_product_url fields ready for Phase 1 manual mapping
- **Performance:** Indexes on foreign keys and frequently queried fields
- **Automatic timestamps:** Triggers maintain updated_at fields

#### Security Measures
- **Helmet.js:** HTTP security headers
- **CORS:** Configured for frontend origin only
- **Rate limiting:** 100 requests per 15 minutes per IP
- **JWT authentication:** Token-based, stateless auth (implementation pending)
- **Password hashing:** bcrypt dependency installed (implementation pending)
- **Parameterized queries:** PostgreSQL pg driver uses parameterized queries by default

#### Migration System
- SQL-based migrations for version control
- Automated runner tracks executed migrations in schema_migrations table
- Idempotent - safe to run multiple times

### Implementation Details

#### Directory Structure
```
server/
├── src/
│   ├── config/
│   │   └── database.js          # PostgreSQL connection pool
│   ├── middleware/
│   │   └── auth.js              # JWT authentication middleware
│   ├── routes/
│   │   ├── auth.js              # Authentication endpoints (stubs)
│   │   ├── meals.js             # Recipe CRUD (stubs)
│   │   ├── plans.js             # Meal planning (stubs)
│   │   └── shopping.js          # Shopping lists (stubs)
│   ├── migrations/
│   │   ├── 001_initial_schema.sql  # Database schema
│   │   └── run.js               # Migration runner
│   ├── server.js                # Express app entry point
│   └── test-db.js               # Database connection test
├── package.json
├── .env                         # Environment variables (gitignored)
└── .env.example                 # Template for setup
```

#### Database Tables
1. **users** - User accounts with email/password
2. **families** - Family groups
3. **user_families** - Many-to-many user-family relationship
4. **recipes** - Recipe catalog
5. **recipe_ingredients** - Ingredients per recipe with AH mapping
6. **recipe_instructions** - Ordered cooking steps
7. **recipe_tags** - Dietary/meal type tags
8. **meal_plans** - Weekly meal plans
9. **meal_plan_entries** - Individual meals in plans
10. **shopping_lists** - Shopping lists with status tracking
11. **shopping_list_items** - Items with AH product links
12. **user_preferences** - Dietary restrictions, dislikes

#### API Endpoints (Stubbed)
- **Auth:** POST /api/auth/register, /api/auth/login, /api/auth/refresh
- **Recipes:** GET/POST/PUT/DELETE /api/meals
- **Meal Plans:** GET/POST/PUT/DELETE /api/plans, POST /api/plans/generate
- **Shopping:** GET/POST/PUT/DELETE /api/shopping, POST /api/shopping/generate

### Trade-offs

#### Pros
- Clean separation of concerns
- Easy to test and maintain
- Schema supports all MVP features
- Ready for Albert Heijn integration (Phase 1)
- Performance-optimized with indexes
- Containerization-ready

#### Cons
- Authentication not yet implemented (stubbed)
- No ORM (using raw SQL) - more control but more boilerplate
- Controllers and models folders empty - logic still to be built
- No input validation yet - need to add validation middleware

### Next Actions

1. **Implement authentication** - bcrypt + JWT in auth routes
2. **Build meal planning algorithm** - constraint solver for family preferences
3. **Implement shopping list aggregation** - ingredient grouping and AH mapping
4. **Add input validation** - express-validator or joi
5. **Create seed data** - Sample recipes for development/testing
6. **Performance testing** - Verify <2s meal plan generation, <1s shopping list

### Open Questions

- Use an ORM (Sequelize/TypeORM) or stick with raw SQL?
- Where should meal planning algorithm live? (controllers/ or separate service/)
- How to handle recipe nutrition information? (add later?)

### Related Files

- `.squad/decisions.md` - Overall architecture
- `server/README.md` - API documentation
- `server/src/migrations/001_initial_schema.sql` - Database schema

---

## Testing Framework: Vitest + Playwright

**Date:** 2026-03-24  
**Author:** Hockney (Tester)  
**Status:** Implemented

### Decision
Use **Vitest** for unit/integration tests and **Playwright** for E2E testing.

### Context
Setting up testing infrastructure for React + Express stack. Need fast, modern tooling that integrates well with existing build tools (Vite for frontend).

### Rationale

#### Why Vitest (not Jest)?
- **Native Vite integration** — reuses existing Vite config, no duplication
- **Faster** — uses Vite's transformation pipeline
- **ESM native** — better compatibility with modern packages
- **Better DX** — hot module reload for tests, UI mode
- **Compatible API** — Jest-like syntax, easy migration path

#### Why Playwright (not Cypress)?
- **Multi-browser** — Chrome, Firefox, Safari, mobile
- **Faster** — parallel execution, better performance
- **Modern API** — async/await native, better TypeScript support
- **Network mocking** — built-in offline mode testing
- **CI-friendly** — better headless support

### Implementation

#### Coverage Thresholds
All packages enforce **70% minimum** across:
- Branches
- Functions
- Lines
- Statements

#### Performance Tests
Encoded in E2E tests:
- Page load: < 3s
- Meal plan generation: < 2s
- Shopping list generation: < 1s

#### Test Database
Separate test database for integration tests:
- `postgresql://test:test@localhost:5432/recipe_planner_test`
- Isolated from development data
- Cleaned between test runs

#### CI/CD
GitHub Actions workflow with:
- Separate jobs for client, server, E2E
- PostgreSQL service for integration tests
- Coverage reporting
- Artifact upload for test reports

### Consequences

#### Positive
✅ Fast test execution (Vitest is faster than Jest)  
✅ Single config for dev and test (Vite)  
✅ Cross-browser E2E coverage  
✅ Performance requirements validated automatically  
✅ Ready for Keaton/Fenster to integrate  

#### Negative
⚠️ Team needs to learn Vitest API (minimal - mostly Jest-compatible)  
⚠️ Playwright requires browser installation (handled in CI)  

### Files Created
- `client/vite.config.ts` (updated with test config)
- `client/vitest.setup.ts`
- `client/__tests__/mealPlanning.test.tsx`
- `client/__tests__/shoppingList.test.tsx`
- `server/vitest.config.ts`
- `server/vitest.setup.ts`
- `server/__tests__/api/mealPlans.test.ts`
- `server/__tests__/api/shoppingLists.test.ts`
- `server/__tests__/integration/database.test.ts`
- `e2e/playwright.config.ts`
- `e2e/package.json`
- `e2e/tests/mealPlanning.spec.ts`
- `e2e/tests/authentication.spec.ts`
- `.github/workflows/test.yml`
- `TESTING.md` (comprehensive documentation)

### Next Steps
1. Keaton/Fenster implement actual features
2. Replace mock functions with real implementations
3. Add tests as new features are built
4. Run tests continuously during development

### Reviewers
- Verbal (Lead) — for architectural alignment
- Keaton (Frontend) — for client test usability
- Fenster (Backend) — for server test usability

---

## Governance

- All meaningful changes require team consensus
- Document architectural decisions here
- Keep history focused on work, decisions focused on direction
