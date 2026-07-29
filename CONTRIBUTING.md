# Contributing to CustomerAI

Thank you for your interest in contributing to CustomerAI! This document provides guidelines and instructions for contributing to the project.

## Getting Started

Before you begin, make sure you have:
- Node.js 20+ installed
- A PostgreSQL database running
- Followed the setup instructions in [README.md](README.md)

## How to Run the Tests

Currently, this project does not have a test suite configured. When tests are added, they will typically be run using:

```bash
npm test
```

### Running Other Checks

While we work on adding comprehensive tests, you can run the following checks to ensure code quality:

#### Linting

Check your code for style and potential errors:

```bash
npm run lint
```

#### Build

Verify that the project builds successfully:

```bash
npm run build
```

This will:
1. Generate the Prisma client
2. Build the Next.js application

#### Development Server

Run the development server to manually test your changes:

```bash
npm run dev
```

Then open http://localhost:3000 in your browser.

### Database Migrations

If you make changes to the Prisma schema, run:

```bash
npm run db:migrate
```

This will create and apply a new migration.

## Submitting Changes

1. Fork the repository
2. Create a new branch for your feature or bugfix
3. Make your changes
4. Run linting and build checks
5. Commit your changes with clear, descriptive messages
6. Push to your fork
7. Submit a pull request

## Code Style

- Follow the existing code style
- Use TypeScript strict mode
- Run `npm run lint` before committing
- Write clear, self-documenting code with comments where necessary

## Questions?

If you have questions or need help, feel free to open an issue for discussion.
