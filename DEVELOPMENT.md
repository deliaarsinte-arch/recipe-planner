# Development Guide

## Team Coordination

This project is being built by the Squad AI team:
- **Verbal** (Lead) — Architecture and technical direction
- **Keaton** (Frontend) — React client implementation
- **Fenster** (Backend) — Express server implementation  
- **Hockney** (Database) — Database design and migrations

## Workspace Structure

```
recipe-planner/
├── client/          # Frontend (Keaton's workspace)
├── server/          # Backend (Fenster's workspace)
├── shared/          # Shared types (all team)
└── .squad/          # AI agent coordination
```

## Development Workflow

### Initial Setup

1. **Install dependencies** (run once)
   ```bash
   npm install
   ```

2. **Set up environment**
   ```bash
   cp .env.example .env
   # Edit .env with your settings
   ```

3. **Start database**
   ```bash
   npm run docker:up
   ```

4. **Run migrations**
   ```bash
   npm run db:migrate
   ```

### Daily Development

```bash
# Start both client and server
npm run dev

# Or start individually
npm run dev:client   # Frontend on :5173
npm run dev:server   # Backend on :3001
```

### Making Changes

1. **Frontend changes** → Edit files in `client/src/`
2. **Backend changes** → Edit files in `server/src/`
3. **Shared types** → Edit files in `shared/src/types/`

Changes are auto-reloaded in development mode.

### Adding Dependencies

```bash
# Frontend dependency
npm install <package> --workspace=client

# Backend dependency
npm install <package> --workspace=server

# Shared dependency
npm install <package> --workspace=shared

# Dev dependency (all workspaces)
npm install <package> -D
```

### Database Changes

```bash
# Create new migration
npm run db:migrate:create my_migration_name

# Edit: server/migrations/<timestamp>_my_migration_name.sql

# Run migration
npm run db:migrate

# Rollback if needed
npm run db:migrate:down
```

### Testing

```bash
# Run all tests
npm run test

# Run specific workspace
npm run test --workspace=client
npm run test --workspace=server

# Watch mode
npm run test -- --watch
```

### Linting

```bash
# Lint all workspaces
npm run lint

# Fix auto-fixable issues
npm run lint -- --fix
```

## Code Style

### TypeScript

- Use strict mode (enabled)
- Prefer interfaces over types for objects
- Use Zod schemas from `shared/` for validation
- No `any` types (use `unknown` if needed)

### React

- Functional components only
- Use hooks (no class components)
- Zustand for global state
- Local state with `useState` for component-specific data

### Express

- RESTful API design
- Middleware pattern for cross-cutting concerns
- Service layer for business logic
- Controllers for request/response handling

### Database

- Use parameterized queries (never string interpolation)
- Migrations for all schema changes
- JSONB for flexible data (ingredients, instructions)
- Indexes on foreign keys and commonly queried fields

## Architecture Patterns

### API Structure

```
GET    /api/recipes              # List recipes
GET    /api/recipes/:id          # Get recipe
POST   /api/recipes              # Create recipe
PUT    /api/recipes/:id          # Update recipe
DELETE /api/recipes/:id          # Delete recipe
```

### State Management

```typescript
// Client state (Zustand)
const useRecipeStore = create((set) => ({
  recipes: [],
  fetchRecipes: async () => {
    const data = await api.getRecipes();
    set({ recipes: data });
  },
}));
```

### Error Handling

```typescript
// Backend
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
  });
});

// Frontend
try {
  await api.createRecipe(data);
} catch (error) {
  toast.error(error.message);
}
```

## Common Tasks

### Add a New Entity

1. **Define type** in `shared/src/types/`
2. **Create migration** for table schema
3. **Add model** in `server/src/models/`
4. **Create service** in `server/src/services/`
5. **Add controller** in `server/src/controllers/`
6. **Define routes** in `server/src/routes/`
7. **Create API client** in `client/src/services/`
8. **Add Zustand store** in `client/src/stores/`
9. **Build UI components** in `client/src/components/`

### Add Authentication to Route

```typescript
// server/src/routes/recipes.ts
import { authenticate } from '../middleware/auth.js';

router.post('/recipes', authenticate, controller.createRecipe);
```

### Add New Environment Variable

1. Add to `.env.example` with description
2. Add to `.env` with actual value
3. Access in code: `process.env.VAR_NAME`
4. Update README if user-facing

## Debugging

### Frontend

- React DevTools browser extension
- Console logging: `console.log()`
- Network tab for API calls
- Zustand DevTools (if installed)

### Backend

- Console logging: `console.log()`
- Debugging with breakpoints: `node --inspect`
- Database queries: Check server logs
- API testing: Use Postman or curl

### Database

```bash
# Connect to database
docker exec -it recipe-planner-db psql -U recipe_user -d recipe_planner

# View tables
\dt

# Query data
SELECT * FROM recipes LIMIT 10;

# Exit
\q
```

## Performance

### Frontend Optimization

- Lazy load routes with React.lazy()
- Memoize expensive calculations with useMemo
- Debounce search inputs
- Virtual scrolling for long lists

### Backend Optimization

- Use connection pooling (already configured)
- Add indexes for slow queries
- Cache frequent queries (Redis in future)
- Paginate large result sets

### Database Optimization

```sql
-- Analyze slow query
EXPLAIN ANALYZE SELECT * FROM recipes WHERE family_id = 1;

-- Add index if needed
CREATE INDEX idx_recipes_custom ON recipes(column_name);
```

## Deployment Checklist

- [ ] Update version in package.json
- [ ] Run all tests: `npm run test`
- [ ] Run linter: `npm run lint`
- [ ] Build production: `npm run build`
- [ ] Check .env.example is up to date
- [ ] Update CHANGELOG.md
- [ ] Tag release in git
- [ ] Run database migrations on production
- [ ] Deploy backend first, then frontend
- [ ] Verify deployment health
- [ ] Monitor error logs

## Troubleshooting

### Port already in use

```bash
# Find process using port 3001
lsof -i :3001

# Kill process
kill -9 <PID>
```

### Database connection failed

```bash
# Check Docker container
docker ps

# Restart container
npm run docker:down && npm run docker:up

# Check .env file
cat .env | grep DATABASE
```

### Module not found

```bash
# Clear node_modules and reinstall
npm run clean
npm install
```

### TypeScript errors

```bash
# Check tsconfig.json is correct
# Restart TypeScript server in VS Code
# Clear build cache: rm -rf dist/
```

## Resources

- [React Docs](https://react.dev)
- [Express Docs](https://expressjs.com)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)
- [Zustand Docs](https://github.com/pmndrs/zustand)
- [Zod Docs](https://zod.dev)

## Squad AI Notes

Team members should coordinate in `.squad/` folder:
- Check `.squad/decisions.md` before major changes
- Update `.squad/agents/<name>/history.md` after work
- Write decisions to `.squad/decisions/inbox/` if needed
