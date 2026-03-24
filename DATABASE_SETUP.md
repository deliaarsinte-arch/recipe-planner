# Database Setup Guide

## Overview

The Recipe Planner uses PostgreSQL 15+ for data storage. This guide covers local development and production setup.

## Quick Start (Docker)

The easiest way to get started:

```bash
# Start PostgreSQL container
npm run docker:up

# Run migrations
npm run db:migrate

# Optional: Seed with sample data
npm run db:seed

# View logs
npm run docker:logs

# Stop container
npm run docker:down
```

## Manual PostgreSQL Installation

### macOS (Homebrew)

```bash
brew install postgresql@15
brew services start postgresql@15

# Create database and user
psql postgres
```

### Ubuntu/Debian

```bash
sudo apt update
sudo apt install postgresql-15 postgresql-contrib-15
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

### Windows

Download from [postgresql.org](https://www.postgresql.org/download/windows/)

## Database Schema

### Core Tables

#### users
Stores user accounts and authentication data.

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### families
Family groups for shared meal planning.

```sql
CREATE TABLE families (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  created_by INTEGER REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW()
);
```

#### family_members
Junction table for users and families.

```sql
CREATE TABLE family_members (
  id SERIAL PRIMARY KEY,
  family_id INTEGER REFERENCES families(id) ON DELETE CASCADE,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  role VARCHAR(50) DEFAULT 'member',
  joined_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(family_id, user_id)
);
```

#### recipes
Recipe storage with ingredients and instructions.

```sql
CREATE TABLE recipes (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  servings INTEGER DEFAULT 4,
  prep_time_minutes INTEGER,
  cook_time_minutes INTEGER,
  ingredients JSONB NOT NULL,
  instructions JSONB NOT NULL,
  tags TEXT[],
  image_url VARCHAR(512),
  created_by INTEGER REFERENCES users(id),
  family_id INTEGER REFERENCES families(id),
  is_public BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_recipes_family ON recipes(family_id);
CREATE INDEX idx_recipes_tags ON recipes USING GIN(tags);
```

**Ingredients JSONB Format:**
```json
[
  {"item": "chicken breast", "quantity": 500, "unit": "g", "ah_product_id": null},
  {"item": "olive oil", "quantity": 2, "unit": "tbsp", "ah_product_id": null}
]
```

**Instructions JSONB Format:**
```json
[
  {"step": 1, "text": "Preheat oven to 180°C"},
  {"step": 2, "text": "Season chicken with salt and pepper"}
]
```

#### meal_plans
Weekly meal planning for families.

```sql
CREATE TABLE meal_plans (
  id SERIAL PRIMARY KEY,
  family_id INTEGER REFERENCES families(id) ON DELETE CASCADE,
  week_start_date DATE NOT NULL,
  created_by INTEGER REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(family_id, week_start_date)
);

CREATE INDEX idx_meal_plans_family_date ON meal_plans(family_id, week_start_date);
```

#### meal_plan_entries
Individual meals in a meal plan.

```sql
CREATE TABLE meal_plan_entries (
  id SERIAL PRIMARY KEY,
  meal_plan_id INTEGER REFERENCES meal_plans(id) ON DELETE CASCADE,
  recipe_id INTEGER REFERENCES recipes(id) ON DELETE SET NULL,
  day_of_week INTEGER CHECK (day_of_week BETWEEN 0 AND 6),
  meal_type VARCHAR(50) DEFAULT 'dinner',
  servings INTEGER DEFAULT 4,
  notes TEXT,
  UNIQUE(meal_plan_id, day_of_week, meal_type)
);

CREATE INDEX idx_meal_entries_plan ON meal_plan_entries(meal_plan_id);
```

#### shopping_lists
Generated shopping lists from meal plans.

```sql
CREATE TABLE shopping_lists (
  id SERIAL PRIMARY KEY,
  meal_plan_id INTEGER REFERENCES meal_plans(id) ON DELETE CASCADE,
  family_id INTEGER REFERENCES families(id),
  status VARCHAR(50) DEFAULT 'pending',
  items JSONB NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_shopping_lists_family ON shopping_lists(family_id);
```

**Items JSONB Format:**
```json
[
  {
    "ingredient": "chicken breast",
    "quantity": 1000,
    "unit": "g",
    "checked": false,
    "ah_product_id": "123456",
    "ah_product_url": "https://www.ah.nl/producten/...",
    "ah_price": 8.99
  }
]
```

#### ah_product_mappings
Manual product mappings for Albert Heijn (Phase 1).

```sql
CREATE TABLE ah_product_mappings (
  id SERIAL PRIMARY KEY,
  ingredient_name VARCHAR(255) UNIQUE NOT NULL,
  ah_product_id VARCHAR(100),
  ah_product_name VARCHAR(255),
  ah_product_url VARCHAR(512),
  unit VARCHAR(50),
  quantity_per_unit DECIMAL(10, 2),
  average_price DECIMAL(10, 2),
  last_updated TIMESTAMP DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_ah_mappings_ingredient ON ah_product_mappings(ingredient_name);
```

## Migrations

The project uses migration files in `server/migrations/`.

### Running Migrations

```bash
# Run all pending migrations
npm run db:migrate

# Rollback last migration
npm run db:migrate:down
```

### Creating a New Migration

```bash
# Generate migration file
npm run db:migrate:create add_user_preferences

# Edit generated file in server/migrations/
# Run migration
npm run db:migrate
```

## Seeding Data

For development, seed the database with sample data:

```bash
npm run db:seed
```

This creates:
- Sample user accounts
- A test family group
- ~20 common recipes
- ~50 AH product mappings for Phase 1

## Backup & Restore

### Backup

```bash
# Backup entire database
pg_dump -U recipe_user recipe_planner > backup.sql

# Backup schema only
pg_dump -U recipe_user --schema-only recipe_planner > schema.sql

# Backup data only
pg_dump -U recipe_user --data-only recipe_planner > data.sql
```

### Restore

```bash
# Restore from backup
psql -U recipe_user recipe_planner < backup.sql
```

## Production Considerations

### Managed PostgreSQL Options

- **Railway** — Automatic backups, easy scaling
- **Render** — Free tier available, good for MVP
- **AWS RDS** — Enterprise-grade, more expensive
- **Supabase** — PostgreSQL + real-time features
- **DigitalOcean** — Simple managed database

### Performance Optimization

1. **Indexes** — Already included in schema for common queries
2. **Connection Pooling** — Use `pg-pool` (configured in server)
3. **Query Optimization** — Use EXPLAIN ANALYZE for slow queries
4. **Regular Backups** — Daily automated backups

### Security

- Use strong passwords (not the defaults!)
- Enable SSL connections in production
- Restrict database access by IP
- Use read-only users for analytics
- Regular security updates

### Monitoring

Monitor these metrics:
- Connection count
- Query performance
- Disk usage
- CPU/memory usage
- Backup success/failures

## Troubleshooting

### Can't connect to database

```bash
# Check if PostgreSQL is running
docker ps  # for Docker
brew services list  # for macOS

# Check connection
psql -U recipe_user -d recipe_planner -h localhost

# Check .env file
cat .env | grep DATABASE
```

### Migration fails

```bash
# Check current migration status
npm run db:migrate:status

# Manually rollback
npm run db:migrate:down

# Re-run migrations
npm run db:migrate
```

### Reset database

```bash
# WARNING: Destroys all data!
docker-compose down -v  # Docker
dropdb recipe_planner && createdb recipe_planner  # Manual

# Then re-run migrations
npm run db:migrate
npm run db:seed
```

## Schema Diagram

```
users ──┐
        ├──> family_members ──> families ──┐
        │                                   ├──> meal_plans ──> meal_plan_entries ──> recipes
        └──────────────────────────────────┤
                                            └──> shopping_lists

ah_product_mappings (standalone lookup table)
```

## Contact

For database issues, check the Squad logs or contact the backend team (Hockney).
