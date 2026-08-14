# CustomerAI

A web application for managing customers with full CRUD (create, read, update, delete). Built with Next.js (App Router), TypeScript, Prisma, and PostgreSQL.

## What this is

CustomerAI provides a simple interface to manage customer records. Each customer has a name, email (unique), and optional phone, company, and notes fields. The application lists customers newest-first, validates input server-side, and enforces unique email addresses (returning 409 on duplicates).

## Running locally

### Prerequisites

- Node.js 20+
- PostgreSQL database

### Setup

1. **Configure the database**

   ```bash
   cp .env.example .env
   ```

   Edit `.env` and set `DATABASE_URL` to your PostgreSQL connection string. The default assumes a local database named `customer_ai`:

   ```
   DATABASE_URL=postgresql://postgres:postgres@localhost:5432/customer_ai
   ```

   If you have Docker, start a PostgreSQL instance:

   ```bash
   docker run -d --name customer-ai-pg -p 5432:5432 \
     -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=customer_ai postgres:16
   ```

2. **Install dependencies and migrate**

   ```bash
   npm install
   npm run db:migrate
   ```

   `npm install` runs `prisma generate` automatically via the `postinstall` script, emitting the typed client to `src/generated/prisma` (git-ignored).

3. **Start the development server**

   ```bash
   npm run dev
   ```

   Open http://localhost:3000.

### Environment variables

- `DATABASE_URL` (required): PostgreSQL connection string

## Project structure

- `prisma/` — Prisma schema and migrations
  - `schema.prisma` — Customer model definition
- `src/app/` — Next.js App Router pages and API routes
  - `page.tsx` — Home page rendering CustomerManager
  - `api/customers/route.ts` — GET (list), POST (create)
  - `api/customers/[id]/route.ts` — GET, PUT, DELETE by id
  - `api/health/route.ts` — Health check endpoint
- `src/components/` — React components
  - `CustomerManager.tsx` — Client-side CRUD UI
- `src/lib/` — Shared utilities
  - `prisma.ts` — PrismaClient singleton with pg adapter
  - `customers.ts` — Request validation and types
- `src/utils/` — Utility functions
  - `healthcheck.ts` — Application health check logic
  - `healthcheck.test.ts` — Tests for health check

## API

| Method   | Route                   | Description          |
|----------|-------------------------|----------------------|
| `GET`    | `/api/customers`        | List all customers   |
| `POST`   | `/api/customers`        | Create a customer    |
| `GET`    | `/api/customers/:id`    | Fetch one customer   |
| `PUT`    | `/api/customers/:id`    | Update a customer    |
| `DELETE` | `/api/customers/:id`    | Delete a customer    |
| `GET`    | `/api/health`           | Health check         |

## Tests

The repository includes unit tests for the health check utility in `src/utils/healthcheck.test.ts`. No test runner is currently configured in `package.json`.

## Deployment

Build the production bundle:

```bash
npm run build
```

The `build` script runs `prisma generate` before building Next.js. Start the production server:

```bash
npm start
```
