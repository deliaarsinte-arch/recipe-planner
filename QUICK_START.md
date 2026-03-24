# Quick Start Guide

## For the Squad Team

### Initial Setup (First Time Only)

```bash
# 1. Install dependencies
npm install

# 2. Copy environment file
cp .env.example .env
# Edit .env if needed (defaults work for local dev)

# 3. Start PostgreSQL
npm run docker:up

# 4. Run database migrations
npm run db:migrate

# 5. Start development servers
npm run dev
```

That's it! The app is now running:
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:3001
- **Database:** localhost:5432

### Daily Development

```bash
# Start everything
npm run dev

# Or start individually
npm run dev:client   # Frontend only
npm run dev:server   # Backend only
```

## Team Member Quick Reference

### Keaton (Frontend)
**Your workspace:** `client/src/`

```bash
# Add a frontend dependency
npm install <package> --workspace=client

# Import shared types
import { Recipe, User } from '@recipe-planner/shared';
```

**Key files:**
- `client/src/components/` — React components
- `client/src/pages/` — Page components
- `client/src/stores/` — Zustand state stores
- `client/src/services/` — API clients

### Fenster (Backend)
**Your workspace:** `server/src/`

```bash
# Add a backend dependency
npm install <package> --workspace=server

# Import shared types
import { RecipeSchema } from '@recipe-planner/shared';
```

**Key files:**
- `server/src/routes/` — API routes
- `server/src/controllers/` — Request handlers
- `server/src/services/` — Business logic
- `server/src/models/` — Database models

### Hockney (Database)
**Your workspace:** `server/migrations/`

```bash
# Create migration
npm run db:migrate:create my_migration

# Run migrations
npm run db:migrate

# Seed database
npm run db:seed
```

**Key files:**
- `server/migrations/init.sql` — Initial schema
- `server/migrations/` — Migration files
- `DATABASE_SETUP.md` — Full schema documentation

### Everyone (Shared Types)
**Shared workspace:** `shared/src/`

When you need to add/modify shared types:

1. Edit `shared/src/types/index.ts`
2. All workspaces automatically get the updates
3. Coordinate in `.squad/decisions/inbox/` if making breaking changes

## Common Commands

```bash
# Development
npm run dev                    # Start both client & server
npm run dev:client             # Frontend only
npm run dev:server             # Backend only

# Database
npm run docker:up              # Start PostgreSQL
npm run docker:down            # Stop PostgreSQL
npm run db:migrate             # Run migrations
npm run db:seed                # Seed sample data

# Building
npm run build                  # Build all workspaces
npm run build:client           # Build frontend only
npm run build:server           # Build backend only

# Testing & Quality
npm run test                   # Run all tests
npm run lint                   # Lint all code
```

## Troubleshooting

### "Port 3001 already in use"
```bash
lsof -i :3001
kill -9 <PID>
```

### "Cannot connect to database"
```bash
npm run docker:down
npm run docker:up
# Wait 5 seconds for PostgreSQL to start
npm run db:migrate
```

### "Module not found"
```bash
npm run clean
npm install
```

### "TypeScript errors everywhere"
```bash
# Restart your IDE's TypeScript server
# VS Code: Cmd+Shift+P → "TypeScript: Restart TS Server"
```

## Project Structure

```
recipe-planner/
├── client/                    # Keaton's workspace
│   └── src/
│       ├── components/        # React components
│       ├── pages/             # Page components
│       ├── stores/            # Zustand stores
│       ├── services/          # API clients
│       └── ...
├── server/                    # Fenster's workspace
│   ├── migrations/            # Hockney's SQL files
│   └── src/
│       ├── routes/            # API routes
│       ├── controllers/       # Request handlers
│       ├── services/          # Business logic
│       └── ...
├── shared/                    # Everyone's types
│   └── src/
│       ├── types/             # Zod schemas + TS types
│       └── utils/             # Shared utilities
└── .squad/                    # AI coordination
```

## Documentation

- **README.md** — Project overview and features
- **DATABASE_SETUP.md** — Complete database documentation
- **DEVELOPMENT.md** — Development workflow and conventions
- **QUICK_START.md** — This file!

## Next Steps

1. **Keaton:** Set up React components and routing
2. **Fenster:** Implement authentication and recipe API
3. **Hockney:** Create seed data and write migration runner
4. **Everyone:** Coordinate in `.squad/` folder

---

**Questions?** Check `.squad/agents/<your-name>/history.md` or write to `.squad/decisions/inbox/`
