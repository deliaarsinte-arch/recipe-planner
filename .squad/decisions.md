# Squad Decisions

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

## Governance

- All meaningful changes require team consensus
- Document architectural decisions here
- Keep history focused on work, decisions focused on direction
