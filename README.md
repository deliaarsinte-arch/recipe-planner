# Recipe Planner

A family-focused meal planning application with Albert Heijn supermarket integration. Plan your week's meals and generate shopping lists automatically.

## 🎯 Features

- **7-Day Meal Planning** — Plan dinners for the week with drag-and-drop interface
- **Recipe Management** — Browse and manage family recipes
- **Smart Shopping Lists** — Automatically generated from meal plans with AH product links
- **Family Groups** — Share plans with family members
- **Offline-First** — Plan meals without internet, sync when online

## 🏗️ Architecture

**Monorepo Structure:**
- `client/` — React 18 + TypeScript frontend (Vite)
- `server/` — Express.js + TypeScript backend
- `shared/` — Shared types and utilities

**Tech Stack:**
- Frontend: React 18, TypeScript, Zustand, TailwindCSS
- Backend: Express.js, TypeScript, PostgreSQL
- Database: PostgreSQL 15+
- Deployment: Docker-ready

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm 9+
- PostgreSQL 15+ (or use Docker)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd recipe-planner
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your database credentials
   ```

4. **Start PostgreSQL** (using Docker)
   ```bash
   npm run docker:up
   ```

5. **Run database migrations**
   ```bash
   npm run db:migrate
   ```

6. **Seed sample data** (optional)
   ```bash
   npm run db:seed
   ```

7. **Start development servers**
   ```bash
   npm run dev
   ```

The app will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

## 📦 Available Scripts

### Development
- `npm run dev` — Start both client and server in development mode
- `npm run dev:client` — Start only the frontend
- `npm run dev:server` — Start only the backend

### Build
- `npm run build` — Build all workspaces for production
- `npm run build:client` — Build frontend only
- `npm run build:server` — Build backend only

### Database
- `npm run db:migrate` — Run database migrations
- `npm run db:seed` — Seed database with sample data

### Docker
- `npm run docker:up` — Start PostgreSQL container
- `npm run docker:down` — Stop PostgreSQL container
- `npm run docker:logs` — View container logs

### Testing & Quality
- `npm run test` — Run tests in all workspaces
- `npm run lint` — Lint code in all workspaces

## 📁 Project Structure

```
recipe-planner/
├── client/               # React frontend
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── pages/        # Page components
│   │   ├── stores/       # Zustand state stores
│   │   ├── services/     # API clients
│   │   ├── hooks/        # Custom React hooks
│   │   └── utils/        # Utility functions
│   ├── public/           # Static assets
│   └── package.json
├── server/               # Express backend
│   ├── src/
│   │   ├── routes/       # API routes
│   │   ├── controllers/  # Request handlers
│   │   ├── services/     # Business logic
│   │   ├── models/       # Database models
│   │   ├── middleware/   # Express middleware
│   │   └── utils/        # Utility functions
│   ├── migrations/       # Database migrations
│   └── package.json
├── shared/               # Shared code
│   ├── src/
│   │   ├── types/        # TypeScript types
│   │   └── utils/        # Shared utilities
│   └── package.json
├── .squad/               # AI agent coordination
├── docker-compose.yml    # PostgreSQL container
├── .env.example          # Environment template
└── package.json          # Root workspace config
```

## 🗄️ Database Setup

### Using Docker (Recommended)

```bash
npm run docker:up
```

### Manual PostgreSQL Setup

1. Install PostgreSQL 15+
2. Create database and user:
   ```sql
   CREATE DATABASE recipe_planner;
   CREATE USER recipe_user WITH PASSWORD 'recipe_pass';
   GRANT ALL PRIVILEGES ON DATABASE recipe_planner TO recipe_user;
   ```
3. Update `.env` with your credentials
4. Run migrations: `npm run db:migrate`

## 🔑 Environment Variables

Copy `.env.example` to `.env` and configure:

- **DATABASE_URL** — PostgreSQL connection string
- **JWT_SECRET** — Secret for JWT token signing (change in production!)
- **SERVER_PORT** — Backend port (default: 3001)
- **VITE_API_URL** — API endpoint for frontend

See `.env.example` for all options.

## 🧪 Testing

```bash
# Run all tests
npm run test

# Run specific workspace tests
npm run test --workspace=client
npm run test --workspace=server
```

## 🚢 Deployment

### Docker Deployment

Build and run with Docker:

```bash
docker-compose -f docker-compose.prod.yml up -d
```

### Manual Deployment

1. Build all workspaces: `npm run build`
2. Deploy `client/dist` to static hosting (Netlify, Vercel)
3. Deploy `server/dist` to Node.js hosting (Railway, Render, AWS)
4. Configure environment variables
5. Run migrations on production database

## 🛣️ Roadmap

### MVP (Weeks 1-4)
- ✅ Project setup
- [ ] Authentication & user management
- [ ] Recipe CRUD operations
- [ ] 7-day meal planner
- [ ] Shopping list generation

### v1.1 (Weeks 5-6)
- [ ] Albert Heijn Phase 1 (manual product mapping)
- [ ] Family group sharing
- [ ] User preferences

### v1.2 (Weeks 7-8)
- [ ] Meal planning constraints solver
- [ ] Dietary preferences & filters
- [ ] Analytics dashboard

### v2.0 (Post-launch)
- [ ] Mobile app (React Native)
- [ ] AH catalog scraping
- [ ] ML-based recipe recommendations

## 📝 License

MIT

## 👥 Team

Built by the Squad AI team for ca07xf's family.

## 🤝 Contributing

This is a private family project. Contributions are welcome from the household!
