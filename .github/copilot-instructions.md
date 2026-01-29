# AI Coding Agent Instructions - Latihan_db

## Project Overview
**Latihan_db** is a Node.js/Express REST API with MySQL database integration. It implements two main resource domains: Products (via basoController) and Users (via usersController), both using async/await patterns with parameterized queries and bcrypt for password hashing.

**Port:** 3006 (configured in [server.js](../server.js))

## Architecture & Data Flow

### MVC Pattern
- **Controllers:** [src/Controller/](../src/Controller/) contain business logic
  - [basoController.js](../src/Controller/basoController.js) - Product CRUD operations
  - [usersController.js](../src/Controller/usersController.js) - User CRUD with password hashing
- **Routers:** [src/router/](../src/router/) define endpoints
  - [router.js](../src/router/router.js) - Product endpoints (base route `/`)
  - [userRouter.js](../src/router/userRouter.js) - User endpoints (mounted at `/users`)
- **Middleware:** [src/middleware/](../src/middleware/) handles cross-cutting concerns
  - [auth.js](../src/middleware/auth.js) - Token validation (checks `Authorization` header)
  - [errorHandler.js](../src/middleware/errorHandler.js) - Global error handler
- **Config:** [src/config/db.js](../src/config/db.js) - MySQL connection pool using mysql2/promise

### Request Flow
1. Express parses JSON body → 2. Auth middleware validates token → 3. Controller executes db query → 4. Response sent (or errorHandler catches)

## Critical Patterns & Conventions

### Database Queries
- Use `db.query()` for SELECT statements → returns `[rows]` (unpacked destructuring)
- Use `db.execute()` for INSERT/UPDATE/DELETE → returns `[result]` with `affectedRows` property
- Always use parameterized queries with `?` placeholders to prevent SQL injection: `query(sql, [param1, param2])`
- **Example:** `await db.query('SELECT * FROM users WHERE id = ?', [id])`

### Response Format
Controllers return consistent JSON:
```javascript
// Success
res.status(200).json({ message: 'berhasil...', data: rows })
// Error
res.status(500).json({ error: error.message })
```
Mix of `message`, `status`, and `error` keys - standardize to one pattern when refactoring.

### Authentication
- Simple bearer token check in [auth.js](../src/middleware/auth.js) - validates presence only, no token parsing
- Applied to most endpoints via `app.use('/users', userRouter)` and per-route middleware
- **Important:** `/products/:id` GET endpoint has NO auth middleware (public read)

### Password Handling
- Passwords always hashed with `bcrypt.hash(password, 10)` before storage (seen in [usersController.js](../src/Controller/usersController.js#L42))
- Hash cost factor is 10 - maintain this for security consistency

### Error Handling
- Controllers use try-catch blocks
- Async errors propagate to errorHandler middleware
- No validation errors throw - they return 400 status instead
- **Note:** Inconsistency - some use `await` before `res.status()`, others don't; remove redundant awaits

## Environment Configuration
Database credentials loaded from `.env` via dotenv:
```
DB_HOST, DB_USER, DB_PASSWORD, DB_NAME
```
Connection pool limit: 10 connections, no queue limit.

## Development Workflow
- **Start server:** `npm start` (uses nodemon per [package.json](../package.json))
- **No test suite configured** - tests disabled in package.json
- Dependencies: express, mysql2, bcrypt, dotenv, nodemon

## Common Development Tasks

### Adding a New Endpoint
1. Create controller method in appropriate controller file (e.g., [basoController.js](../src/Controller/basoController.js))
2. Use async/await with try-catch; query database with parameterized statements
3. Register route in router file with auth middleware if protected
4. Test via HTTP client (curl, Postman) on port 3006

### Modifying Database Logic
- Change query SQL in controller method
- Update parameter order and count consistently
- Test with sample data to verify affectedRows or returned rows

### Fixing Errors
- Check errorHandler catches the issue if not caught in controller
- Look for unhandled promise rejections (rare, but async errors should propagate)
- Verify token format in auth header for 401 responses

## Known Issues & Technical Debt
1. **Response format inconsistency:** Some endpoints use `{ message, data }`, others use `{ status, message }` - standardize
2. **Redundant awaits:** `await res.status().json()` in some controllers can be removed
3. **Minimal auth:** Token validation only checks presence - no JWT parsing or role-based access control
4. **Missing validation:** Input data validation is minimal (e.g., email format, password strength)

## File Organization Quick Reference
```
server.js              ← Entry point, registers routers
src/
  config/db.js         ← MySQL pool initialization
  Controller/          ← Business logic (CRUD operations)
  middleware/          ← auth, errorHandler
  router/              ← Endpoint definitions
```
