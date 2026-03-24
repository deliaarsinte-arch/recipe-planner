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
