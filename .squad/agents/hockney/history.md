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
