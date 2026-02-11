# Sistem Akuntansi Backend

## Overview

Backend API for Sistem Akuntansi (Accounting System) built with Express.js, TypeScript, Drizzle ORM and PostgreSQL.

## Architecture

The backend follows a 4-layer architecture:

```
┌─────────────────────────────────────────────────────────────┐
│  LAYER 1 — HTTP / Transport (routes/)                       │
│  • Defines URL paths                                        │
│  • Wires validateRequest middleware per endpoint            │
│  • Wires asyncHandler per controller method                 │
│  • Health check endpoint for monitoring                     │
└──────────────────────────┬──────────────────────────────────┘
                             ▼
┌─────────────────────────────────────────────────────────────┐
│  LAYER 2 — Controller (controllers/)                        │
│  • Extracts validated data from req                         │
│  • Calls ONE service method                                 │
│  • Wraps result into ApiResponse, sends res                 │
│  • Contains ZERO business logic                             │
└──────────────────────────┬──────────────────────────────────┘
                             ▼
┌─────────────────────────────────────────────────────────────┐
│  LAYER 3 — Service (services/)                              │
│  • ALL business rules live here                             │
│  • Talks to DB via drizzle                                  │
│  • Throws AppError subclasses on invalid state              │
└──────────────────────────┬──────────────────────────────────┘
                             ▼
┌─────────────────────────────────────────────────────────────┐
│  LAYER 4 — Data / Schema (db/)                              │
│  • Single source of truth for table definitions             │
│  • All modules import tables from here — no duplication     │
└─────────────────────────────────────────────────────────────┘
```

## Features

✅ **Account Protection** - System/control accounts cannot be modified/deleted  
✅ **Health Check** - Monitoring endpoint at `/api/health`  
✅ **Error Logging** - Structured logging with pino  
✅ **CORS Configuration** - Proper headers for cross-origin requests  
✅ **Input Validation** - Zod schemas with detailed error messages  
✅ **Compression** - Gzip compression for responses
✅ **Security Headers** - Helmet.js for security headers
✅ **Comprehensive Testing** - Vitest with service, controller, and integration tests
✅ **Test Utilities** - Reusable mock database and fixtures

## Folder Structure

```
apps/backend/
├── src/
│   ├── main.ts                          # Entry point — boots Express server
│   ├── app.ts                           # Express app factory
│   ├── routes.ts                        # Main router with all routes
│   ├── health.ts                        # Health check endpoint
│   │
│   ├── core/                            # Core infrastructure
│   │   ├── config/
│   │   │   ├── env.ts                   # Environment variables
│   │   │   ├── logger.ts                # Pino logger configuration
│   │   │   └── index.ts                 # Config exports
│   │   ├── errors/
│   │   │   └── AppError.ts              # Error hierarchy
│   │   ├── http/
│   │   │   ├── middleware/
│   │   │   │   ├── validateRequest.ts   # Zod validation middleware
│   │   │   │   ├── asyncHandler.ts      # Async error wrapper
│   │   │   │   ├── httpLogger.ts        # HTTP request logging
│   │   │   │   ├── errorHandler.ts      # Global error handler
│   │   │   │   └── index.ts             # Middleware exports
│   │   │   └── response.ts              # Response utility class
│   │   ├── types/
│   │   │   ├── api.ts                   # API response types
│   │   │   ├── logLevel.ts              # Log level enums
│   │   │   └── utils.ts                 # Utility types
│   │   └── utils/
│   │       └── index.ts                 # Helper functions (roundMoney, etc)
│   │
│   ├── db/
│   │   ├── connection.ts                # Drizzle instance
│   │   ├── postgres.ts                  # PostgreSQL client
│   │   ├── seed.ts                       # System accounts seed
│   │   └── schema/
│   │       ├── accounts.ts              # Accounts & account_balances
│   │       └── index.ts                 # Schema exports
│   │
│   ├── domain/                          # Domain layer (types & constants)
│   │   └── types/
│   │       └── account.ts               # Account enums
│   │
│   └── modules/                         # Domain modules
│       └── accounts/                    # Chart of Accounts
│           ├── controllers/
│           ├── routes/
│           ├── schemas/
│           └── services/
│
├── dist/                               # Compiled output
├── package.json
├── tsconfig.json
├── tsup.config.ts
├── vitest.config.ts
├── drizzle.config.ts
├── eslint.config.js
└── .env
```

## Modules

### Chart of Accounts (Daftar Akun)

Manages hierarchical account structure with system account protection.

**Endpoints:**

- `GET /api/accounts` - List accounts with filters (search, type, isSystem, isActive, parentId)
- `GET /api/accounts/tree` - Get accounts in hierarchical tree structure
- `GET /api/accounts/parents` - Get all parent accounts for dropdown
- `GET /api/accounts/:id` - Get account details
- `POST /api/accounts` - Create account (inherits type from parent, auto-calculates level)
- `PATCH /api/accounts/:id` - Update account (protected for system accounts)
- `DELETE /api/accounts/:id` - Delete account (protected for system/control accounts)
- `GET /api/accounts/:id/balances` - Get account balance history
- `POST /api/accounts/:id/balances` - Create account balance entry

**Features:**

- ✅ Hierarchical tree structure (parentId, level)
- ✅ System account protection (isSystem, isControl flags)
- ✅ Prevent deletion of accounts with children
- ✅ Search by code or name
- ✅ Get Cash & Bank accounts for dropdowns

## Database Schema

2 tables:

1. **accounts** - Chart of Accounts (code, name, type, parentId, level, isSystem, isControl)
2. **account_balances** - Account balance history



## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database

### Installation

```bash
npm install
```

### Configuration

Create `.env` file and configure:

```env
NODE_ENV=development
DATABASE_URL=postgresql://user:password@localhost:5432/dbname
PORT=4000
LOG_LEVEL=debug
CORS_ORIGIN=*
```

**Available Log Levels:**

- `trace` - Most verbose logging
- `debug` - Detailed debugging information
- `info` - General informational messages
- `warn` - Warning messages
- `error` - Error messages
- `fatal` - Critical errors causing application termination

### Database Setup

Generate and run migrations:

```bash
npm run db:generate
npm run db:push
```

Seed system accounts:

```bash
npm run seed
```

### Development

```bash
npm run dev
```

The server will start on `http://localhost:4000` with hot-reload enabled.

### Health Check

```bash
curl http://localhost:4000/api/health
```

Response:

```json
{
  "status": "ok",
  "timestamp": "2025-02-02T00:00:00.000Z",
  "uptime": 1234
}
```

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

## Available Scripts

- `npm run dev` - Start development server with hot-reload
- `npm run build` - Build the project
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Run ESLint with auto-fix
- `npm run test` - Run tests with Vitest
- `npm run test:coverage` - Run tests with coverage report
- `npm run clean` - Remove dist folder
- `npm run db:generate` - Generate Drizzle migrations
- `npm run db:push` - Push database schema changes
- `npm run db:studio` - Open Drizzle Studio
- `npm run seed` - Seed system accounts



## API Response Format

All APIs return responses in this format:

```typescript
{
  success: boolean;
  data?: T;
  error?: {
    message: string;
    field?: string;
  };
}
```

## Error Handling

Custom error types with proper logging:

- `ValidationError` (400) - Invalid request data (logged with field)
- `NotFoundError` (404) - Resource not found (logged)
- `ConflictError` (409) - Business rule violation (logged)
- `ForbiddenError` (403) - Access denied (logged)
- `AppError` - Base error class

All errors are logged with pino logger including:

- Request URL and method
- Response status code
- Error message and stack trace
- Request duration

## Security

- **Helmet.js** - Security headers with configurable CSP
- **CORS** - Proper CORS configuration with allowed methods and headers
- **Compression** - Gzip compression for responses
- **Input Validation** - Zod schemas for all inputs
- **SQL Injection Protection** - Drizzle ORM parameterized queries
- **Account Protection** - System/control accounts cannot be modified/deleted

## Logging

Structured logging with pino:

- Development: Pretty console output with request details (using pino-pretty)
- Production: JSON logging with duration tracking
- Request/response middleware logs method, URL, status, duration
- Error handler logs full error context
- Configurable log levels via LOG_LEVEL environment variable

## Build Configuration

The project uses **tsup** for bundling with the following configuration:

- Output format: ESM
- Code minification enabled
- Bundle enabled for production builds
- External dependencies: postgres, dotenv, zod
- Clean output before build

## Testing

The project uses **Vitest** for testing with comprehensive test coverage.

### Test Structure

```
src/
├── test/
│   ├── utils/
│   │   ├── mockDb.ts          # Database mocking utilities
│   │   └── fixtures.ts        # Reusable test data
│   ├── setup.ts               # Global test setup/teardown
│   ├── setup.test.ts          # Environment validation
│   └── index.ts               # Test utilities export
└── modules/
    └── accounts/
        ├── services/index.test.ts     # Service layer tests
        ├── controllers/index.test.ts  # Controller layer tests
        └── routes/index.test.ts       # Integration tests with supertest
```

### Running Tests

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm test -- --watch
```

### Test Utilities

**Mock Database (`src/test/utils/mockDb.ts`):**
- `getMockDb()` - Returns database instance for tests
- `closeMockDb()` - Closes database connection
- `clearDatabase()` - Cleans up test data between tests
- `truncateTables()` - Truncates all tables

**Fixtures (`src/test/utils/fixtures.ts`):**
- `mockAccountData` - Mock account objects
- `mockAccountBalanceData` - Mock balance objects
- `mockErrorResponse` - Standard error responses
- `mockSearchFilters` - Search filter combinations
- `mockApiResponses` - Helper for API response formatting

### Environment Variables for Tests

Set up a test database:

```env
TEST_DATABASE_URL=postgresql://user:password@localhost:5432/test_db
```

If not set, tests will warn and skip database-dependent tests.

## Path Aliases

The project uses TypeScript path aliases for cleaner imports:

- `@/*` → `src/*`
- `@db/*` → `src/db/*`
- `@domain/*` → `src/domain/*`
- `@core/*` → `src/core/*`
- `@modules/*` → `src/modules/*`
- `@config/*` → `src/core/config/*`

## Dependencies

### Production Dependencies

- **express** (5.2.1) - Web framework
- **drizzle-orm** (0.45.1) - Database ORM
- **postgres** (3.4.8) - PostgreSQL client
- **zod** (4.3.6) - Schema validation
- **pino** (10.3.0) - Structured logging
- **pino-http** (11.0.0) - HTTP request logging
- **helmet** (8.1.0) - Security headers
- **cors** (2.8.6) - CORS middleware
- **compression** (1.8.1) - Gzip compression
- **uuid** (13.0.0) - UUID generation
- **tsup** (8.5.1) - TypeScript bundler

### Development Dependencies

- **@types/** - TypeScript type definitions
- **drizzle-kit** (0.31.8) - Drizzle CLI tools
- **vitest** (4.0.18) - Testing framework
- **supertest** (7.2.2) - HTTP assertion library
- **pino-pretty** (11.0.0) - Pretty logger for development
- **eslint** - Linting via @repo/eslint-config
- **typescript** - Type safety via @repo/typescript-config

## License

ISC
