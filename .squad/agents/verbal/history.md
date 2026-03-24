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
