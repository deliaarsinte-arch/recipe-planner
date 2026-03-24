# Backend Setup Guide

## Quick Start

1. **Install PostgreSQL** (if not already installed):
   ```bash
   # macOS
   brew install postgresql@14
   brew services start postgresql@14
   
   # Ubuntu/Debian
   sudo apt-get install postgresql-14
   sudo systemctl start postgresql
   ```

2. **Create database**:
   ```bash
   # Connect to PostgreSQL
   psql postgres
   
   # Create database and user
   CREATE DATABASE recipe_planner;
   CREATE USER postgres WITH PASSWORD 'postgres';
   GRANT ALL PRIVILEGES ON DATABASE recipe_planner TO postgres;
   \q
   ```

3. **Install dependencies** (already done if you see node_modules/):
   ```bash
   cd server
   npm install
   ```

4. **Configure environment**:
   ```bash
   # Edit .env file with your database credentials
   # Defaults are set for local PostgreSQL
   ```

5. **Run migrations**:
   ```bash
   npm run migrate
   ```

6. **Start server**:
   ```bash
   # Development (auto-reload)
   npm run dev
   
   # Production
   npm start
   ```

7. **Test health endpoint**:
   ```bash
   curl http://localhost:3001/health
   ```

## Environment Variables

- `PORT` - Server port (default: 3001)
- `DB_HOST` - PostgreSQL host
- `DB_PORT` - PostgreSQL port (default: 5432)
- `DB_NAME` - Database name
- `DB_USER` - Database user
- `DB_PASSWORD` - Database password
- `JWT_SECRET` - Secret for JWT tokens (change in production!)
- `CORS_ORIGIN` - Frontend URL (default: http://localhost:3000)

## Testing Database Connection

```bash
cd server
node src/test-db.js
```

## Next Steps (Team)

1. ☐ Set up local PostgreSQL database
2. ☐ Run migrations to create schema
3. ☐ Implement authentication controllers (Fenster)
4. ☐ Build meal planning algorithm (Fenster)
5. ☐ Create frontend API client (Keaton)
6. ☐ Implement Albert Heijn product mapping (Phase 1)
