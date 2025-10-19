# Deskbird Full-Stack Application

A modern full-stack monorepo application built with Angular (Frontend), NestJS (Backend), and PostgreSQL (Database), featuring user management with role-based access control and pagination.

## 🚀 Tech Stack

### Frontend
- **Angular 20** - Modern web framework with standalone components
- **PrimeNG 20** - UI component library with Aura design system
- **NgRx** - State management (Store, Effects, Actions, Reducers)
- **RxJS** - Reactive programming
- **TypeScript** - Type-safe development

### Backend
- **NestJS** - Progressive Node.js framework
- **TypeORM** - ORM for database operations
- **PostgreSQL** - Relational database
- **Passport & JWT** - Authentication & authorization
- **bcrypt** - Password hashing
- **Swagger** - API documentation

### Infrastructure
- **pnpm** - Fast, disk space efficient package manager
- **Docker Compose** - PostgreSQL containerization
- **Monorepo** - Workspace-based architecture
- **Render.com** - Cloud deployment platform
- **GitHub Actions** - CI/CD pipeline

## 📋 Features

- ✅ **User Authentication** - JWT-based authentication system
- ✅ **Role-Based Access Control** - Admin and User roles with different permissions
- ✅ **User Management** - Full CRUD operations for user management
- ✅ **Pagination** - Server-side pagination with sorting and filtering
- ✅ **Responsive UI** - Modern interface built with PrimeNG components
- ✅ **State Management** - Centralized state with NgRx
- ✅ **Protected Routes** - Route guards for authentication and authorization
- ✅ **Database Seeding** - Automated database setup with demo data
- ✅ **API Documentation** - Swagger/OpenAPI documentation
- ✅ **Type Safety** - Full TypeScript implementation

## 🏗️ Project Structure

```
deskbird/
├── apps/
│   ├── backend/              # NestJS Backend API
│   │   ├── src/
│   │   │   ├── auth/        # Authentication module
│   │   │   ├── users/       # Users module with pagination
│   │   │   ├── database/    # Database configuration & seeding
│   │   │   └── main.ts      # Application entry point
│   │   └── package.json
│   └── frontend/            # Angular Frontend
│       ├── src/
│       │   ├── app/
│       │   │   ├── components/     # UI components
│       │   │   ├── core/          # Services, guards, models
│       │   │   ├── store/         # NgRx state management
│       │   │   └── app.routes.ts  # Routing configuration
│       │   └── environments/      # Environment configurations
│       └── package.json
├── .github/workflows/       # CI/CD pipeline
├── docker-compose.yml       # PostgreSQL container
├── render.yaml             # Render.com deployment config
└── package.json            # Root package scripts
```

## 🛠️ Setup & Installation

### Prerequisites

- **Node.js** >= 20.x
- **pnpm** >= 8.x
- **Docker & Docker Compose** (for PostgreSQL)

### 1. Install pnpm (if not already installed)

```bash
npm install -g pnpm
```

### 2. Clone and Install Dependencies

```bash
git clone <repository-url>
cd deskbird
pnpm install
```

### 3. Start PostgreSQL Database

```bash
docker-compose up -d
```

This starts a PostgreSQL container on port 5432 with:
- Database: `deskbird`
- User: `deskbird`
- Password: `deskbird123`

### 4. Seed Database

```bash
pnpm db:seed
```

This creates demo users for testing.

### 5. Start Development Servers

**Option 1: Start Both Together (Recommended)**
```bash
pnpm dev
```

**Option 2: Start Separately**

**Terminal 1 - Backend:**
```bash
pnpm dev:backend
```
Backend runs on http://localhost:3000

**Terminal 2 - Frontend:**
```bash
pnpm dev:frontend
```
Frontend runs on http://localhost:4200

## 🎯 Demo Credentials

### Admin Account
- **Email**: admin@deskbird.com
- **Password**: password
- **Name**: Admin User
- **Permissions**: Full CRUD access to users

### Regular User Account
- **Email**: user@deskbird.com
- **Password**: password
- **Name**: Regular User
- **Permissions**: Read-only access to users

## 🚀 Deployment

### Automated Deployment with Render.com

This project is configured for one-click deployment to Render.com:

1. **Push to GitHub**: `git push origin main`
2. **Connect to Render**: [Dashboard](https://dashboard.render.com) → New → Blueprint
3. **Select Repository**: Render detects `render.yaml` automatically
4. **Deploy**: Render creates database, backend, and frontend automatically

**Services Created:**
- ✅ PostgreSQL Database (Free tier)
- ✅ Backend API (Node.js)
- ✅ Frontend (Static site)

**Deployment Time**: ~5-10 minutes

### Manual Deployment

1. **Build Applications**:
   ```bash
   pnpm build:backend
   pnpm build:frontend
   ```

2. **Deploy Backend**: Upload `apps/backend/dist` to your Node.js hosting
3. **Deploy Frontend**: Upload `apps/frontend/dist/frontend/browser` to your static hosting

## 🔄 CI/CD Pipeline

The project includes a comprehensive GitHub Actions CI/CD pipeline:

### Pipeline Stages

1. **Backend Tests**
   - Unit tests with Jest
   - PostgreSQL test database
   - Code coverage reporting
   - Security audit

2. **Frontend Tests**
   - Unit tests with Karma/Jasmine
   - Code coverage reporting
   - Headless browser testing

3. **Build & Deploy**
   - Builds both applications
   - Triggers Render.com deployment
   - Runs only on main branch

4. **Security Audit**
   - Dependency vulnerability scanning
   - Audit results artifact upload

### Pipeline Triggers

- **Push to main/develop**: Full pipeline execution
- **Pull Requests**: Test execution only
- **Manual**: Can be triggered manually

## 📦 Available Scripts

### Root Level
```bash
pnpm dev                 # Start both backend & frontend together ⭐
pnpm dev:backend         # Start backend in dev mode
pnpm dev:frontend        # Start frontend in dev mode
pnpm build               # Build both backend & frontend
pnpm build:backend       # Build backend for production
pnpm build:frontend      # Build frontend for production
pnpm start:backend       # Start backend in production mode
pnpm db:seed             # Seed database with initial data
```

### Backend (apps/backend)
```bash
pnpm dev                 # Start in watch mode
pnpm build               # Build for production
pnpm start:prod          # Start production build
pnpm test                # Run unit tests
pnpm test:e2e            # Run e2e tests
```

### Frontend (apps/frontend)
```bash
pnpm start               # Start dev server
pnpm build               # Build for production
pnpm watch               # Build in watch mode
pnpm test                # Run tests
```

## 🔐 Authentication & Authorization

### Authentication Flow

1. User submits email/password on login page
2. Backend validates credentials and returns JWT token
3. Frontend stores token in localStorage
4. Token is automatically attached to subsequent API requests
5. Backend validates token on protected routes
6. User role is checked for admin-only operations

### Role-Based Access Control

- **Admin Role**: Full CRUD access to users
- **User Role**: Read-only access to users
- **Route Protection**: Guards prevent unauthorized access
- **API Protection**: JWT middleware validates requests

## 📊 API Endpoints

### Authentication
- `POST /auth/login` - Login with email/password

### Users (Protected)
- `GET /users` - Get all users (supports pagination)
- `GET /users?page=1&limit=10&sortBy=firstName&sortOrder=ASC` - Paginated users
- `GET /users/:id` - Get user by ID
- `POST /users` - Create user (Admin only)
- `PATCH /users/:id` - Update user (Admin only)
- `DELETE /users/:id` - Delete user (Admin only)

### Health Check
- `GET /health` - Application health status

## 🎨 UI Components

Built with PrimeNG components:
- **Card** - Container component
- **Table** - Data display with pagination and sorting
- **Button** - Actions and navigation
- **InputText** - Text input fields
- **Password** - Password input with toggle
- **Dropdown** - Role selection
- **Dialog** - Modal for user edit/create
- **Toast** - Success/error notifications
- **ConfirmDialog** - Delete confirmation
- **Tag** - Role badges

## 🧪 Testing

### Backend Tests
- **Unit Tests**: Jest with TypeScript
- **Coverage**: Code coverage reporting
- **Database**: PostgreSQL test database
- **Security**: Dependency audit

### Frontend Tests
- **Unit Tests**: Karma/Jasmine
- **Coverage**: Code coverage reporting
- **Headless**: Chrome headless browser

### Running Tests
```bash
# Backend tests
cd apps/backend
pnpm test

# Frontend tests
cd apps/frontend
pnpm test
```

## 🏛️ Architecture Decisions

### Frontend
- **NgRx for State Management**: Centralized state with clear patterns
- **Standalone Components**: Angular's standalone component API
- **Route Guards**: Authentication and authorization protection
- **HTTP Interceptors**: Automatic token attachment
- **Reactive Forms**: Type-safe form handling

### Backend
- **Module-based Architecture**: Clear separation of concerns
- **DTOs with Validation**: Request validation using class-validator
- **Repository Pattern**: TypeORM repositories for database operations
- **Passport Strategies**: JWT and Local strategies
- **Role-based Guards**: Endpoint protection based on roles

### Database
- **TypeORM**: Type-safe database operations
- **UUID Primary Keys**: Better security and scalability
- **Enum for Roles**: Type-safe role management
- **Pagination**: Server-side pagination for performance

## 🚧 Production Considerations

### Security
- Disable TypeORM auto-sync in production
- Use proper secrets management
- Implement rate limiting
- Add CORS whitelist
- Use HTTPS everywhere

### Performance
- Implement caching strategies
- Add database indexing
- Use CDN for static assets
- Monitor application performance

### Monitoring
- Add logging (Winston, Pino)
- Implement health checks
- Set up error tracking (Sentry)
- Monitor database performance

## 🤝 Contributing

This project demonstrates modern full-stack development practices:
- Clean architecture and code organization
- Type-safe development with TypeScript
- Proper separation of concerns
- State management patterns
- Authentication and authorization
- Responsive UI design
- CI/CD pipeline implementation

## 📄 License

This project was created as a coding challenge for deskbird.

## 🔗 Useful Links

- [Angular Documentation](https://angular.dev)
- [NestJS Documentation](https://docs.nestjs.com)
- [PrimeNG Components](https://primeng.org)
- [NgRx Documentation](https://ngrx.io)
- [TypeORM Documentation](https://typeorm.io)
- [Render.com Documentation](https://render.com/docs)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)

---

Built with ❤️ for deskbird
