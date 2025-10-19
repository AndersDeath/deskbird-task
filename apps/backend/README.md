# Deskbird Backend API

NestJS backend API with PostgreSQL, TypeORM, JWT authentication, and server-side pagination.

## 🚀 Features

- **JWT Authentication** - Secure token-based authentication
- **Role-Based Access Control** - Admin and User roles
- **User Management** - Full CRUD operations with pagination
- **Server-Side Pagination** - Efficient data loading with sorting
- **API Documentation** - Swagger/OpenAPI integration
- **Database Seeding** - Automated demo data setup
- **Type Safety** - Full TypeScript implementation

## 🛠️ Tech Stack

- **NestJS** - Progressive Node.js framework
- **TypeORM** - ORM for database operations
- **PostgreSQL** - Relational database
- **Passport & JWT** - Authentication & authorization
- **bcrypt** - Password hashing
- **Swagger** - API documentation
- **Jest** - Testing framework

## 📋 API Endpoints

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

### API Documentation
- `GET /api` - Swagger UI documentation

## 🔧 Environment Variables

Copy `.env.example` to `.env` and configure:

```env
# Database Configuration
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=deskbird
DATABASE_PASSWORD=deskbird123
DATABASE_NAME=deskbird

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=1d

# Server Configuration
PORT=3000
NODE_ENV=development
```

## 🚀 Development

### Prerequisites
- Node.js >= 20.x
- pnpm >= 8.x
- PostgreSQL (via Docker Compose)

### Setup
```bash
# Install dependencies (from root)
pnpm install

# Start PostgreSQL database
docker-compose up -d

# Seed database with demo data
pnpm db:seed

# Start in development mode
pnpm dev
```

The API will be available at http://localhost:3000

### Database Seeding

The database is automatically seeded with demo users:

**Admin User:**
- Email: admin@deskbird.com
- Password: password
- Name: Admin User
- Role: ADMIN

**Regular User:**
- Email: user@deskbird.com
- Password: password
- Name: Regular User
- Role: USER

## 🏗️ Project Structure

```
src/
├── auth/                    # Authentication module
│   ├── decorators/         # Custom decorators (@Roles)
│   ├── guards/             # Auth guards (JWT, Local, Roles)
│   ├── strategies/         # Passport strategies
│   ├── auth.controller.ts  # Auth endpoints
│   └── auth.service.ts     # Auth business logic
├── users/                  # Users module
│   ├── dto/               # Data transfer objects
│   │   ├── create-user.dto.ts
│   │   ├── update-user.dto.ts
│   │   └── pagination.dto.ts
│   ├── entities/          # TypeORM entities
│   │   └── user.entity.ts
│   ├── users.controller.ts # User endpoints
│   └── users.service.ts   # User business logic
├── database/              # Database configuration
│   └── seed.sql          # SQL seeding script
├── app.module.ts         # Root module
└── main.ts              # Application entry point
```

## 🔐 Authentication & Authorization

### JWT Authentication
- Tokens expire in 1 day (configurable)
- Stored in localStorage on frontend
- Automatically attached to API requests

### Role-Based Access Control
- **ADMIN**: Full CRUD access to users
- **USER**: Read-only access to users
- Protected by `@Roles()` decorator and `RolesGuard`

### Password Security
- Passwords hashed with bcrypt (10 salt rounds)
- Never stored in plain text
- Secure password validation

## 📊 Pagination

The users endpoint supports server-side pagination:

### Query Parameters
- `page` - Page number (1-based, default: 1)
- `limit` - Items per page (1-100, default: 10)
- `sortBy` - Sort field (firstName, lastName, email, role, createdAt, updatedAt)
- `sortOrder` - Sort direction (ASC, DESC, default: ASC)

### Example Requests
```bash
# Get first page with 10 users
GET /users?page=1&limit=10

# Get second page with 5 users, sorted by email
GET /users?page=2&limit=5&sortBy=email&sortOrder=DESC

# Get all users (no pagination)
GET /users
```

### Response Format
```json
{
  "data": [...],
  "total": 100,
  "page": 1,
  "limit": 10,
  "totalPages": 10,
  "hasNextPage": true,
  "hasPreviousPage": false
}
```

## 🧪 Testing

### Running Tests
```bash
# Unit tests
pnpm test

# E2E tests
pnpm test:e2e

# Test coverage
pnpm test:cov
```

### Test Structure
- **Unit Tests**: Individual service and controller tests
- **E2E Tests**: Full API endpoint testing
- **Mock Database**: PostgreSQL test database
- **Coverage**: Code coverage reporting

## 🚀 Production Deployment

### Environment Setup
1. Set `NODE_ENV=production`
2. Use production database credentials
3. Set secure `JWT_SECRET`
4. Disable TypeORM auto-sync
5. Use proper CORS configuration

### Security Considerations
- Use HTTPS in production
- Implement rate limiting
- Add request logging
- Use environment-specific configurations
- Regular security audits

### Performance Optimization
- Database indexing
- Connection pooling
- Caching strategies
- Monitoring and logging

## 📚 API Documentation

Swagger documentation is available at `/api` when running the application.

### Authentication
All protected endpoints require a valid JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

### Error Responses
```json
{
  "statusCode": 400,
  "message": "Validation failed",
  "error": "Bad Request"
}
```

## 🔧 Available Scripts

```bash
pnpm dev                 # Start in development mode
pnpm build               # Build for production
pnpm start:prod          # Start production build
pnpm test                # Run unit tests
pnpm test:e2e            # Run e2e tests
pnpm test:cov            # Run tests with coverage
pnpm lint                # Run ESLint
```

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Failed**
   - Ensure PostgreSQL is running
   - Check database credentials
   - Verify database exists

2. **JWT Token Invalid**
   - Check JWT_SECRET configuration
   - Verify token expiration
   - Ensure proper token format

3. **Permission Denied**
   - Verify user role
   - Check route protection
   - Ensure proper authentication

## 📄 License

This project was created as a coding challenge for deskbird.

---

Built with ❤️ for deskbird
