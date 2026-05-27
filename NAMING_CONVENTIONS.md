# Variable & Identifier Naming Conventions

## General Rules
- Use **descriptive** names — no single-letter except in loops (`i`, `j`)
- Use **English** words only
- Never use reserved keywords as identifiers

## Conventions by Identifier Type

| Type | Convention | Example |
|------|-----------|---------|
| Variables | `camelCase` | `let userName = "John";` |
| Constants | `UPPER_SNAKE_CASE` | `const MAX_RETRIES = 3;` |
| Functions  | `camelCase` | `function getElementText() {}` |
| Classes    | `PascalCase` | `class LoginPage {}` |
| Objects    | `camelCase` | `const userData = {};` |
| Booleans   | `camelCase` — prefix with `is`, `has`, `should` | `isVisible`, `hasError` |
| Arrays     | `camelCase` — plural noun | `const users = [];` |
| Private    | `camelCase` — prefix with `_` | `const _cache = {};` |
| Parameters | `camelCase` | `function login(username, password)` |

## Playwright-Specific
- Page objects: `PascalCase` with `Page` suffix — `LoginPage`, `HomePage`
- Locators: `camelCase` — `submitButton`, `emailInput`
- Test names: descriptive sentence in backticks — `test('user can login with valid credentials')`

## Bad vs Good

| Bad | Good |
|-----|------|
| `let x = 5;` | `let retryCount = 5;` |
| `const data = fetch();` | `const userProfile = fetch();` |
| `function doStuff() {}` | `function processPayment() {}` |
| `let Name = "John";` | `let name = "John";` |
| `class login_page {}` | `class LoginPage {}` |
