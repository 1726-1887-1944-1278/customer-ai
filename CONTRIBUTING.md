# Contributing to CustomerAI

Thank you for your interest in contributing to CustomerAI! This document provides guidelines and instructions for contributing to the project.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/customer-ai.git`
3. Install dependencies: `npm install`
4. Set up your database (see [README.md](README.md) for details)
5. Run migrations: `npm run db:migrate`
6. Start the development server: `npm run dev`

## How to Run the Tests

Currently, this project does not have a test suite configured. When tests are added, they will typically be run using one of the following commands:

```bash
# Run all tests
npm test

# Run tests in watch mode (for development)
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Running Other Checks

Before submitting a pull request, make sure to run the following checks:

```bash
# Lint the code
npm run lint

# Build the project to check for TypeScript errors
npm run build
```

### Database Tests

If you're working on database-related features, ensure your local database is running and properly configured in `.env` before running tests that interact with the database.

## Submitting Changes

1. Create a new branch for your feature or bugfix: `git checkout -b feature/your-feature-name`
2. Make your changes
3. Run linting and build checks
4. Commit your changes with a clear commit message
5. Push to your fork
6. Open a pull request with a description of your changes

## Code Style

- Follow the existing code style
- Run `npm run lint` to check for linting errors
- Use TypeScript strict mode (already configured)
- Write meaningful commit messages

## Questions?

If you have questions or need help, feel free to open an issue for discussion.
