# Starting the CustomerAI Application

This document provides step-by-step instructions to start the CustomerAI application.

## Quick Start

```bash
# 1. Set up environment
cp .env.example .env

# 2. Install dependencies
npm install

# 3. Set up database
npm run db:migrate

# 4. Start development server
npm run dev
```

The application will be available at `http://localhost:3000`.

## Detailed Steps

### Step 1: Configure Environment

Create a `.env` file from the template:
```bash
cp .env.example .env
```

Edit `.env` and set your PostgreSQL connection string:
```
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/customer_ai
```

**Note:** If you don't have PostgreSQL running locally, you can start one with Docker:
```bash
docker run -d --name customer-ai-pg -p 5432:5432 \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=customer_ai \
  postgres:16
```

### Step 2: Install Dependencies

```bash
npm install
```

This command will:
- Download all npm dependencies
- Run the `postinstall` script which executes `prisma generate`
- Generate the typed Prisma client to `src/generated/prisma`

### Step 3: Set Up Database

Run Prisma migrations to create the database schema:
```bash
npm run db:migrate
```

This will:
- Create the `customers` table in PostgreSQL
- Set up all required columns and constraints
- Generate migration files in `prisma/migrations/`

### Step 4: Start the Development Server

```bash
npm run dev
```

The server will start on `http://localhost:3000` with hot-reload enabled.

## Verification

Once the server is running, you can verify it's working by:

1. **Open the web interface:** Navigate to `http://localhost:3000` in your browser
2. **Test the API:** Use curl or Postman to test endpoints:
   ```bash
   # List customers
   curl http://localhost:3000/api/customers
   
   # Create a customer
   curl -X POST http://localhost:3000/api/customers \
     -H "Content-Type: application/json" \
     -d '{"name":"John Doe","email":"john@example.com"}'
   ```

## Troubleshooting

### npm install fails

If you see "tarball data seems to be corrupted" errors:

```bash
# Clear npm cache
npm cache clean --force

# Try installing again
npm install
```

### Database connection error

If Prisma can't connect to the database:

1. Verify PostgreSQL is running
2. Check the `DATABASE_URL` in `.env` is correct
3. Ensure the database exists:
   ```bash
   psql -U postgres -c "CREATE DATABASE customer_ai;"
   ```

### Prisma client not found

If you get "Cannot find module '@prisma/client'":

```bash
npm run db:generate
```

### Port 3000 already in use

If port 3000 is already in use, you can specify a different port:

```bash
npm run dev -- -p 3001
```

## Available Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run ESLint
npm run db:migrate   # Run Prisma migrations
npm run db:generate  # Generate Prisma client
```

## Next Steps

Once the application is running:

1. **Create a customer:** Use the web UI to add a new customer
2. **View customers:** The home page displays all customers
3. **Edit/Delete:** Use the inline editing features
4. **API Testing:** Explore the REST API endpoints

## Additional Resources

- [README.md](./README.md) - Project overview and tech stack
- [Prisma Documentation](https://www.prisma.io/docs/)
- [Next.js Documentation](https://nextjs.org/docs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
