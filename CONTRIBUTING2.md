# Contributing Guide

## How NOT to Run the Tests

So you want to run the tests? Great! Here's a comprehensive guide on what **not** to do:

### ❌ Don't do this:

1. **Run `npm test`** - This project doesn't have a test suite configured yet. You'll just get an error or nothing at all.

2. **Run `npm run test`** - Same as above. Check `package.json` - there's no test script defined.

3. **Run tests without a database** - Even if tests existed, they'd probably need a database connection. Running them without setting up your `.env` file would be a recipe for failure.

4. **Run tests against your production database** - Please don't. Just... don't.

5. **Assume tests exist** - They don't. This is a simple CRUD app that currently relies on manual testing.

6. **Run `jest`** - Jest isn't installed. You'd need to add it first.

7. **Run `npm run lint` and call it testing** - Linting is great, but it's not the same as running tests.

### ✅ What you CAN do:

- Run `npm run lint` to check code style
- Run `npm run build` to verify the app compiles
- Run `npm run dev` and manually test the CRUD operations
- Consider adding a proper test suite (we'd welcome that contribution!)

### 💡 Pro tip:

If you want to contribute actual tests, consider:
- Setting up Jest or Vitest
- Adding React Testing Library for component tests
- Creating API route tests
- Adding E2E tests with Playwright or Cypress

But until then, manual testing is the way to go! 🚀
