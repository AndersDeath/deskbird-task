# Deskbird Frontend

Angular 20 application with PrimeNG UI components, NgRx state management, and server-side pagination.

## 🚀 Features

- **Modern UI** - Built with PrimeNG components and Aura design system
- **State Management** - NgRx for centralized state management
- **Authentication** - JWT-based authentication with route guards
- **User Management** - Full CRUD operations with pagination
- **Role-Based Access** - Different permissions for Admin and User roles
- **Responsive Design** - Mobile-friendly interface
- **Type Safety** - Full TypeScript implementation

## 🛠️ Tech Stack

- **Angular 20** - Modern web framework
- **PrimeNG 20** - UI component library
- **NgRx** - State management (Store, Effects, Actions, Reducers)
- **RxJS** - Reactive programming
- **TypeScript** - Type-safe development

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

## 🚀 Development

### Prerequisites
- Node.js >= 20.x
- pnpm >= 8.x

### Setup
```bash
# Install dependencies (from root)
pnpm install

# Start development server
pnpm start
```

The application will open at http://localhost:4200

### Build for Production
```bash
pnpm build
```

## 🏗️ Project Structure

```
src/app/
├── components/              # UI Components
│   ├── login/              # Login page component
│   ├── users-list/         # Users list with pagination
│   └── user-dialog/        # User edit/create dialog
├── core/                   # Core functionality
│   ├── guards/             # Route guards (auth, guest)
│   ├── interceptors/       # HTTP interceptors (auth token)
│   ├── models/             # TypeScript interfaces
│   └── services/           # API services
├── store/                  # NgRx state management
│   ├── auth/               # Auth state
│   │   ├── auth.actions.ts
│   │   ├── auth.effects.ts
│   │   ├── auth.reducer.ts
│   │   └── auth.selectors.ts
│   └── users/              # Users state
│       ├── users.actions.ts
│       ├── users.effects.ts
│       ├── users.reducer.ts
│       └── users.selectors.ts
├── app.config.ts           # App configuration
└── app.routes.ts           # Route configuration
```

## 🔐 Authentication & Authorization

### Authentication Flow
1. User submits credentials on login page
2. Backend validates and returns JWT token
3. Token stored in localStorage
4. Token automatically attached to API requests
5. Route guards protect authenticated routes

### Role-Based Access Control
- **Admin Role**: Full CRUD access to users
- **User Role**: Read-only access to users
- **Route Protection**: Guards prevent unauthorized access

## 📊 User Management Features

### Users List
- **Pagination** - Server-side pagination with configurable page sizes
- **Sorting** - Sort by any column (firstName, lastName, email, role)
- **Search** - Filter users by various criteria
- **Role Display** - Visual role badges with color coding

### User Operations (Admin Only)
- **Create User** - Add new users with form validation
- **Edit User** - Update existing user information
- **Delete User** - Remove users with confirmation dialog
- **Role Management** - Assign admin or user roles

### User Operations (Regular Users)
- **View Users** - Read-only access to user list
- **No Modifications** - Cannot create, edit, or delete users

## 🎨 UI Components

Built with PrimeNG components:

- **Card** - Container component for content sections
- **Table** - Data display with pagination and sorting
- **Button** - Actions and navigation buttons
- **InputText** - Text input fields with validation
- **Password** - Password input with visibility toggle
- **Dropdown** - Role selection dropdown
- **Dialog** - Modal dialogs for user operations
- **Toast** - Success/error notifications
- **ConfirmDialog** - Delete confirmation dialogs
- **Tag** - Role badges with color coding
- **Tooltip** - Helpful tooltips for actions

## 🔄 State Management

### NgRx Store Structure

#### Auth Store
- **State**: Authentication status, user info, loading states
- **Actions**: Login, logout, token refresh
- **Effects**: API calls for authentication
- **Selectors**: Current user, auth status, loading states

#### Users Store
- **State**: Users list, pagination data, loading states
- **Actions**: Load users, create, update, delete
- **Effects**: API calls for user operations
- **Selectors**: Users list, pagination info, loading states

### State Flow
1. User action triggers NgRx action
2. Effect handles API call
3. Success/error action updates state
4. Component subscribes to state changes
5. UI updates reactively

## 🛣️ Routing

### Route Configuration
- `/login` - Login page (public, guest guard)
- `/users` - Users list (protected, auth guard)
- `/` - Redirects to `/users` if authenticated, `/login` if not

### Route Guards
- **AuthGuard** - Protects authenticated routes
- **GuestGuard** - Redirects authenticated users away from login

## 🔌 API Integration

### Backend API Configuration
API URL is configured in environment files:

```typescript
// src/environments/environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000'
};
```

### HTTP Interceptors
- **Auth Interceptor** - Automatically attaches JWT token to requests
- **Error Handling** - Centralized error handling for API responses

### API Services
- **AuthService** - Authentication operations
- **UsersService** - User CRUD operations with pagination

## 📱 Responsive Design

### Mobile-First Approach
- Responsive grid system
- Touch-friendly interface
- Optimized for mobile devices
- Progressive enhancement for desktop

### Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🧪 Testing

### Test Structure
- **Unit Tests** - Component and service testing
- **Integration Tests** - Store and effect testing
- **E2E Tests** - Full user flow testing

### Running Tests
```bash
# Unit tests
pnpm test

# Test coverage
pnpm test:cov

# E2E tests
pnpm e2e
```

## 🚀 Production Build

### Build Configuration
```bash
# Development build
pnpm build

# Production build
pnpm build --configuration production
```

### Build Optimizations
- Tree shaking for smaller bundles
- AOT compilation for better performance
- Minification and compression
- Source maps for debugging

## 🔧 Available Scripts

```bash
pnpm start               # Start development server
pnpm build               # Build for production
pnpm watch               # Build in watch mode
pnpm test                # Run unit tests
pnpm test:cov            # Run tests with coverage
pnpm e2e                 # Run e2e tests
pnpm lint                # Run ESLint
```

## 🐛 Troubleshooting

### Common Issues

1. **Login Not Working**
   - Check backend API is running
   - Verify API URL in environment
   - Check browser console for errors

2. **Users Not Loading**
   - Verify authentication token
   - Check network requests in DevTools
   - Ensure backend is accessible

3. **Permission Denied**
   - Check user role in localStorage
   - Verify backend role validation
   - Clear localStorage and re-login

## 📄 License

This project was created as a coding challenge for deskbird.

---

Built with ❤️ for deskbird
