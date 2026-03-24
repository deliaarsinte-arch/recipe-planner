# Recipe Planner - Backend API

Backend server for family recipe planning application with Albert Heijn integration.

## Tech Stack

- **Node.js** + **Express.js** - RESTful API server
- **PostgreSQL** - Relational database
- **JWT** - Authentication tokens
- **bcrypt** - Password hashing

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL 14+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your database credentials

# Run database migrations
npm run migrate

# Start development server
npm run dev
```

### Environment Variables

See `.env.example` for required configuration:
- Database connection (PostgreSQL)
- JWT secret for authentication
- CORS origin (frontend URL)
- Albert Heijn API credentials (future)

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh JWT token

### Recipes
- `GET /api/meals` - List all recipes
- `GET /api/meals/:id` - Get single recipe
- `POST /api/meals` - Create recipe (protected)
- `PUT /api/meals/:id` - Update recipe (protected)
- `DELETE /api/meals/:id` - Delete recipe (protected)

### Meal Plans
- `GET /api/plans` - List meal plans (protected)
- `GET /api/plans/:id` - Get single meal plan (protected)
- `POST /api/plans/generate` - Generate 7-day meal plan (protected)
- `PUT /api/plans/:id` - Update meal plan (protected)
- `DELETE /api/plans/:id` - Delete meal plan (protected)

### Shopping Lists
- `GET /api/shopping` - List shopping lists (protected)
- `GET /api/shopping/:id` - Get single shopping list (protected)
- `POST /api/shopping/generate` - Generate shopping list from meal plan (protected)
- `PUT /api/shopping/:id` - Update shopping list (protected)
- `DELETE /api/shopping/:id` - Delete shopping list (protected)

### Health Check
- `GET /health` - Server health status

## Database Schema

Core tables:
- `users` - User accounts
- `families` - Family groups
- `recipes` - Recipe catalog
- `recipe_ingredients` - Ingredients per recipe
- `recipe_instructions` - Cooking steps
- `meal_plans` - Weekly meal plans
- `meal_plan_entries` - Individual meals in plans
- `shopping_lists` - Shopping lists
- `shopping_list_items` - Items per shopping list

See `src/migrations/001_initial_schema.sql` for full schema.

## Architecture Notes

- **Stateless REST API** - Ready for horizontal scaling
- **JWT Authentication** - Token-based auth, no sessions
- **PostgreSQL** - Relational data with referential integrity
- **CORS Enabled** - Frontend can communicate from different origin
- **Rate Limiting** - 100 requests per 15 minutes per IP
- **Security Headers** - Helmet.js for HTTP security

## Performance Targets

- Meal plan generation: <2 seconds
- Shopping list generation: <1 second
- API response time: <500ms (95th percentile)

## Albert Heijn Integration

Phased approach:
1. **Phase 1 (MVP)**: Manual mapping of ~50 common ingredients to AH product URLs
2. **Phase 2**: Web scraping for broader product catalog
3. **Phase 3**: Official AH API integration (if available)

## Development

```bash
# Run development server with auto-reload
npm run dev

# Run migrations
npm run migrate

# Start production server
npm start
```

## Future Enhancements

- [ ] Implement authentication controllers
- [ ] Build meal planning algorithm (constraint solver)
- [ ] Implement shopping list aggregation logic
- [ ] Add Albert Heijn product mapping
- [ ] User preferences and dietary restrictions
- [ ] Recipe recommendation engine
- [ ] Nutrition information tracking
- [ ] Mobile API optimization
