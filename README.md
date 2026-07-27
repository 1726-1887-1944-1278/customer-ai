# CustomerAI

A simple web app for managing customers with full CRUD (create, read, update,
delete). Built with Next.js (App Router), TypeScript, Prisma, and PostgreSQL.

## Features

- List customers (newest first)
- Add a customer (name + email required; phone, company, notes optional)
- Edit an existing customer inline via the same form
- Delete a customer
- Server-side validation, unique-email enforcement (409 on duplicates)

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| ORM | Prisma 7 (with `@prisma/adapter-pg` driver adapter) |
| Database | PostgreSQL |

## Getting started

### 1. Prerequisites

- Node.js 20+
- A PostgreSQL database

### 2. Configure the database

```bash
cp .env.example .env
```

Set `DATABASE_URL` in `.env` to your PostgreSQL connection string. The default
assumes a local database named `customer_ai`:

```
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/customer_ai
```

If you have Docker, you can start one quickly:

```bash
docker run -d --name customer-ai-pg -p 5432:5432 \
  -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=customer_ai postgres:16
```

### 3. Install and migrate

```bash
npm install
npm run db:migrate
```

`npm install` runs `prisma generate` automatically (via `postinstall`), which
emits the typed client to `src/generated/prisma` (git-ignored).

### 4. Run

```bash
npm run dev
```

Open http://localhost:3000.

## API

| Method | Route | Description |
|---|---|---|
| `GET` | `/api/customers` | List all customers |
| `POST` | `/api/customers` | Create a customer |
| `GET` | `/api/customers/:id` | Fetch one customer |
| `PUT` | `/api/customers/:id` | Update a customer |
| `DELETE` | `/api/customers/:id` | Delete a customer |

## Project structure

```
prisma/
  schema.prisma            # Customer model
src/
  app/
    page.tsx               # Home page (renders CustomerManager)
    api/customers/
      route.ts             # GET (list), POST (create)
      [id]/route.ts        # GET, PUT, DELETE by id
  components/
    CustomerManager.tsx    # Client-side CRUD UI
  lib/
    prisma.ts              # PrismaClient singleton (pg adapter)
    customers.ts           # Request validation
```
