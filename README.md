# Prototype Finance

A modern accounting system prototype built with a clean monorepo architecture. This project demonstrates a full-stack application for managing Chart of Accounts with a hierarchical tree structure, featuring both a robust backend API and an intuitive frontend interface.

---

## What This Project Does

This is a **Chart of Accounts (COA)** management system for accounting purposes. It allows you to:

- View accounts in a hierarchical tree structure (Assets, Liabilities, Equity, Revenue, Expenses)
- Create, update, and delete accounts with proper validation
- Search accounts by code or name
- Protect system accounts from accidental modification
- Manage account balances

---

## Project Structure

```
prototype-finance/
├── apps/
│   ├── backend/          # Express.js API server
│   └── client/           # Next.js frontend application
├── packages/
│   ├── eslint-config/    # Shared ESLint configuration
│   └── typescript-config/# Shared TypeScript configuration
├── package.json          # Root package with workspace setup
└── turbo.json           # Turbo monorepo configuration
```

### Backend Structure (`apps/backend/`)

The backend follows a clean 4-layer architecture:

```
backend/src/
├── main.ts              # Entry point - starts the Express server
├── app.ts               # Express app factory
├── routes.ts            # Main router aggregation
├── health.ts            # Health check endpoint
│
├── core/                # Core infrastructure
│   ├── config/          # Environment, logger, swagger config
│   ├── errors/          # Custom error classes
│   ├── http/            # Middleware, response utilities
│   ├── types/           # Shared TypeScript types
│   └── utils/           # Helper functions
│
├── db/                  # Database layer (Drizzle ORM)
│   ├── connection.ts    # Database connection
│   ├── schema/          # Table definitions
│   └── seed.ts          # System accounts seeding
│
├── domain/              # Domain types and constants
│   └── types/
│
└── modules/             # Feature modules
    └── accounts/        # Chart of Accounts module
        ├── controllers/ # Request handlers
        ├── routes/      # Route definitions
        ├── schemas/     # Zod validation schemas
        ├── services/    # Business logic
        └── docs/        # Swagger documentation
```

### Frontend Structure (`apps/client/`)

The frontend is built with Next.js 16 and React 19:

```
client/src/
├── app/                 # Next.js App Router
│   ├── page.tsx        # Home page
│   ├── accounts/       # Accounts management page
│   └── layout.tsx      # Root layout
│
├── components/          # React components
│   ├── Layout.tsx      # App layout with navigation
│   ├── icons.tsx       # Icon components
│   └── accounts/       # Account-specific components
│       ├── AccountTree.tsx    # Recursive tree view
│       ├── AccountModal.tsx   # Create/edit modal
│       ├── SearchBar.tsx      # Search input
│       └── SuccessModal.tsx   # Success notification
│
├── hooks/              # Custom React hooks
│   └── useAccounts.ts  # Data fetching hooks
│
├── lib/                # Utilities and API clients
│   └── api/
│       ├── client.ts   # HTTP client
│       └── accounts.ts # Account API methods
│
└── types/              # TypeScript type definitions
    └── accounts.ts     # Account types
```

---

## Features

### Backend Features

**Core Infrastructure:**
- **Express.js** with TypeScript for type-safe API development
- **Drizzle ORM** with PostgreSQL for database operations
- **Zod** for request validation with detailed error messages
- **Helmet.js** for security headers
- **CORS** configuration for cross-origin requests
- **Compression** for response optimization
- **Structured Logging** with Pino (pretty in dev, JSON in production)
- **Comprehensive Testing** with Vitest

**Chart of Accounts Module:**
- Hierarchical account structure (parent-child relationships)
- System account protection (prevents modification of system accounts)
- Account type inheritance from parent accounts
- Automatic level calculation based on hierarchy
- Full CRUD operations with validation
- Tree view endpoint for hierarchical data
- Parent accounts endpoint for dropdowns
- Account balance history tracking
- Search and filter capabilities

**API Endpoints:**
```
GET    /api/health              # Health check
GET    /api/accounts            # List accounts with filters
GET    /api/accounts/tree       # Get hierarchical tree
GET    /api/accounts/parents    # Get parent accounts
GET    /api/accounts/:id        # Get account details
POST   /api/accounts            # Create new account
PATCH  /api/accounts/:id        # Update account
DELETE /api/accounts/:id        # Delete account
GET    /api/accounts/:id/balances  # Get balance history
POST   /api/accounts/:id/balances  # Add balance entry
```

### Frontend Features

**User Interface:**
- **Next.js 16** with App Router for modern React patterns
- **Tailwind CSS v4** for utility-first styling
- **Recursive Tree View** with visual connectors showing hierarchy
- **Interactive Modal** for creating and editing accounts
- **Real-time Search** filtering by code or name
- **Expand/Collapse** functionality for tree branches
- **Success Notifications** with smooth animations
- **Loading States** with skeleton screens
- **Error Handling** with retry functionality

**Account Management:**
- View complete Chart of Accounts in tree format
- Add new accounts with parent selection
- Edit existing accounts (with protection for system accounts)
- Delete accounts (with validation for accounts with children)
- Search accounts instantly
- Visual indicators for system accounts (lock icon)
- Balance display in Indonesian Rupiah format

**Developer Experience:**
- TypeScript for type safety
- Vitest for testing
- Path aliases for clean imports
- Custom hooks for data fetching
- Reusable component architecture

---

## Getting Started

### Prerequisites

Before you begin, make sure you have:

- **Node.js 18 or higher** - Download from [nodejs.org](https://nodejs.org)
- **PostgreSQL** - Install locally or use a cloud service like Neon, Supabase, or Railway
- **npm** (comes with Node.js) - We'll use npm as the package manager

### Step 1: Install Dependencies

Open your terminal and run:

```bash
npm install
```

This will install all dependencies for the root project, backend, and frontend.

### Step 2: Configure Environment Variables

Create an environment file for the backend:

```bash
cp apps/backend/.env.example apps/backend/.env
```

Then edit `apps/backend/.env` with your database credentials:

```env
NODE_ENV=development
DATABASE_URL=postgresql://username:password@localhost:5432/prototype_finance
PORT=4000
LOG_LEVEL=debug
CORS_ORIGIN=http://localhost:3000
```

**Note:** Replace `username`, `password`, and `prototype_finance` with your actual PostgreSQL credentials.

### Step 3: Set Up the Database

1. Create a PostgreSQL database (if you haven't already):

```bash
# Using psql command line
psql -U postgres
CREATE DATABASE prototype_finance;
\q
```

2. Generate and run database migrations:

```bash
cd apps/backend
npm run db:generate
npm run db:push
```

3. Seed the database with system accounts:

```bash
npm run db:seed
```

This will create the initial account structure (Assets, Liabilities, Equity, Revenue, Expenses).

### Step 4: Start the Development Servers

From the root directory, you can start both backend and frontend with a single command:

```bash
npm run dev
```

Or start them separately:

**Terminal 1 - Backend:**
```bash
cd apps/backend
npm run dev
```

The backend will start at `http://localhost:4000`

**Terminal 2 - Frontend:**
```bash
cd apps/client
npm run dev
```

The frontend will start at `http://localhost:3000`

### Step 5: Open the Application

Open your browser and navigate to:

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:4000/api/health

---

## Available Scripts

### Root Project

```bash
npm run dev      # Start all apps in development mode
npm run build    # Build all apps for production
npm run test     # Run tests for all apps
npm run lint     # Lint all apps
```

### Backend (`apps/backend/`)

```bash
npm run dev              # Start development server with hot-reload
npm run build            # Build for production
npm start                # Start production server
npm run lint             # Run ESLint
npm run test             # Run tests
npm run test:coverage    # Run tests with coverage report
npm run db:generate      # Generate Drizzle migrations
npm run db:push          # Push database schema changes
npm run db:studio        # Open Drizzle Studio (GUI for database)
npm run db:seed          # Seed system accounts
```

### Frontend (`apps/client/`)

```bash
npm run dev      # Start Next.js development server
npm run build    # Build for production
npm run start    # Start production server
npm run test     # Run tests with Vitest
npm run lint     # Run ESLint
```

---

## Architecture Overview

### Backend Architecture

The backend uses a **4-layer architecture** to keep code organized and maintainable:

1. **HTTP/Transport Layer (Routes)** - Defines URL paths and wires middleware
2. **Controller Layer** - Handles HTTP requests/responses, no business logic
3. **Service Layer** - Contains all business rules and database operations
4. **Data Layer** - Database schema and connection

This separation makes the code:
- **Testable** - Each layer can be tested independently
- **Maintainable** - Changes in one layer don't affect others
- **Scalable** - Easy to add new features following the same pattern

### Frontend Architecture

The frontend uses **modern React patterns**:

- **App Router** - Next.js 16 file-based routing
- **Custom Hooks** - Encapsulate data fetching logic
- **Component Composition** - Reusable, composable components
- **Type Safety** - Full TypeScript coverage
- **API Client** - Centralized HTTP client with error handling

---

## API Response Format

All API responses follow a consistent format:

**Success:**
```json
{
  "success": true,
  "data": { ... }
}
```

**Error:**
```json
{
  "success": false,
  "error": {
    "message": "Error description",
    "field": "fieldName"  // optional, for validation errors
  }
}
```

---

## Testing

### Backend Testing

The backend includes comprehensive tests using Vitest:

```bash
cd apps/backend
npm run test              # Run all tests
npm run test:coverage     # Run with coverage report
```

Tests are organized into:
- **Unit tests** for services
- **Controller tests** for HTTP handlers
- **Integration tests** for API endpoints

### Frontend Testing

The frontend uses Vitest with React Testing Library:

```bash
cd apps/client
npm run test
```

---

## Database Schema

### Accounts Table

```sql
- id (serial, primary key)
- code (varchar, unique) - Account code (e.g., "1-1000")
- name (varchar) - Account name
- type (enum) - Asset, Liability, Equity, Revenue, Expense
- parentId (int, foreign key) - Parent account reference
- level (int) - Hierarchy level (0-5)
- isSystem (boolean) - System account flag
- isControl (boolean) - Control account flag
- isActive (boolean) - Active status
- createdAt / updatedAt (timestamps)
```

### Account Balances Table

```sql
- id (serial, primary key)
- accountId (int, foreign key) - Account reference
- balance (decimal) - Balance amount
- date (date) - Balance date
- createdAt (timestamp)
```

---

## Security Features

- **Helmet.js** - Security headers (CSP, HSTS, X-Frame-Options, etc.)
- **CORS** - Configurable cross-origin resource sharing
- **Input Validation** - All inputs validated with Zod schemas
- **SQL Injection Protection** - Parameterized queries via Drizzle ORM
- **System Account Protection** - Critical accounts cannot be modified/deleted
- **Error Sanitization** - Detailed errors in dev, generic messages in production

---

## Troubleshooting

### Database Connection Issues

If you see connection errors:
1. Check your `DATABASE_URL` in `.env`
2. Ensure PostgreSQL is running
3. Verify the database exists
4. Check username/password credentials

### Port Already in Use

If port 4000 or 3000 is busy:
- Backend: Change `PORT` in `apps/backend/.env`
- Frontend: Next.js will automatically find the next available port

### Module Not Found Errors

Run from the root directory:
```bash
npm install
npm run build
```

---

## Technologies Used

### Backend
- **Express.js** - Web framework
- **Drizzle ORM** - Type-safe database operations
- **PostgreSQL** - Relational database
- **Zod** - Schema validation
- **Pino** - Structured logging
- **Helmet** - Security headers
- **Vitest** - Testing framework
- **TypeScript** - Type safety

### Frontend
- **Next.js 16** - React framework
- **React 19** - UI library
- **Tailwind CSS v4** - Utility-first styling
- **TypeScript** - Type safety
- **Vitest** - Testing framework
- **React Testing Library** - Component testing

### DevOps
- **Turborepo** - Monorepo management
- **ESLint** - Code linting
- **Husky** - Git hooks
- **tsup** - TypeScript bundler

---

## Contributing

This is a prototype project. Feel free to fork and modify for your needs!

---

## License

ISC

---

## Author

**Muhammad Imam Rozali** - muh.imamrozali@gmail.com

---

## Support

If you encounter any issues or have questions, please check the troubleshooting section or create an issue in the repository.
